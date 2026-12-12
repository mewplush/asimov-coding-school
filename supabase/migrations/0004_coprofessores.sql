-- Asimov Coding School — migration 0004: co-professores por turma
-- Rode no SQL Editor depois da 0001/0002/0003. Idempotente.
--
-- Modelo: o dono (turmas.professor_id) convida outro professor PELO EMAIL
-- (conta dele continua separada; nada de senha compartilhada). Co-professor
-- le alunos/projetos e baixa zips igual ao dono, mas nao apaga a turma nem
-- convida outros (convite e so do dono, via RPC security definer).

create table if not exists public.turma_professores (
  turma_id     uuid not null references public.turmas (id) on delete cascade,
  professor_id uuid not null references public.perfis (id) on delete cascade,
  desde        timestamptz not null default now(),
  primary key (turma_id, professor_id)
);

insert into public.turma_professores (turma_id, professor_id)
select id, professor_id from public.turmas
on conflict do nothing;

alter table public.turma_professores enable row level security;

drop policy if exists turma_professores_select on public.turma_professores;
create policy turma_professores_select on public.turma_professores
  for select using (
    professor_id = auth.uid()
    or public.eh_professor_da_turma(turma_id)
  );
-- Sem policies de escrita direta: escrita so pelas RPCs abaixo.

-- Helpers redefinidos incluindo co-professores (substituem os da 0003).
create or replace function public.eh_professor_da_turma(t_id uuid)
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from public.turmas t
    where t.id = t_id
      and (
        t.professor_id = auth.uid()
        or exists (
          select 1 from public.turma_professores tp
          where tp.turma_id = t.id and tp.professor_id = auth.uid()
        )
      )
  );
$$;

create or replace function public.eh_professor_do_aluno(a_id uuid)
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1
    from public.matriculas m
    join public.turmas t on t.id = m.turma_id
    where m.aluno_id = a_id
      and public.eh_professor_da_turma(t.id)
  );
$$;

grant execute on function public.eh_professor_da_turma(uuid) to anon, authenticated;
grant execute on function public.eh_professor_do_aluno(uuid) to anon, authenticated;

-- Turma visivel/atualizavel (nome) por qualquer professor membro.
drop policy if exists turmas_select_professor on public.turmas;
create policy turmas_select_professor on public.turmas
  for select using (public.eh_professor_da_turma(id));

drop policy if exists turmas_update_professor on public.turmas;
create policy turmas_update_professor on public.turmas
  for update
  using (public.eh_professor_da_turma(id))
  with check (public.eh_professor_da_turma(id));
-- Delete continua so do dono (policy da 0001 intacta).

-- RPC: dono convida professor pelo email da conta dele.
create or replace function public.convidar_professor(p_turma uuid, p_email text)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user uuid;
  v_apelido text;
  v_papel text;
begin
  if not exists (
    select 1 from public.turmas t
    where t.id = p_turma and t.professor_id = auth.uid()
  ) then
    raise exception 'somente o professor dono pode convidar';
  end if;

  select id into v_user
  from auth.users
  where lower(email) = lower(trim(p_email))
  limit 1;

  if v_user is null then
    raise exception 'nenhum professor com esse email';
  end if;

  select apelido, papel into v_apelido, v_papel
  from public.perfis where id = v_user;

  if v_papel is null or v_papel not in ('professor', 'admin') then
    raise exception 'a conta existe, mas nao e de professor';
  end if;

  insert into public.turma_professores (turma_id, professor_id)
  values (p_turma, v_user)
  on conflict do nothing;

  return v_apelido;
end;
$$;

-- RPC: lista dono + co-professores da turma (quem e membro pode ver).
create or replace function public.listar_professores_turma(p_turma uuid)
returns table (professor_id uuid, apelido text, papel text, desde timestamptz)
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.eh_professor_da_turma(p_turma) then
    raise exception 'voce nao e professor desta turma';
  end if;

  return query
    select t.professor_id, p.apelido, p.papel, t.criada_em
    from public.turmas t
    join public.perfis p on p.id = t.professor_id
    where t.id = p_turma

    union all

    select tp.professor_id, p.apelido, p.papel, tp.desde
    from public.turma_professores tp
    join public.perfis p on p.id = tp.professor_id
    where tp.turma_id = p_turma
      and tp.professor_id <> (select professor_id from public.turmas where id = p_turma)

    order by desde;
  return;
end;
$$;

-- RPC: turmas em que sou professor (dono ou co), para o painel.
create or replace function public.minhas_turmas()
returns table (id uuid, nome text, codigo_convite text, professor_id uuid)
language sql
security definer
stable
set search_path = public
as $$
  select t.id, t.nome, t.codigo_convite, t.professor_id
  from public.turmas t
  where t.professor_id = auth.uid()
     or exists (
       select 1 from public.turma_professores tp
       where tp.turma_id = t.id and tp.professor_id = auth.uid()
     )
  order by t.criada_em desc;
$$;

revoke all on function public.convidar_professor(uuid, text) from public;
revoke all on function public.listar_professores_turma(uuid) from public;
revoke all on function public.minhas_turmas() from public;
grant execute on function public.convidar_professor(uuid, text) to authenticated;
grant execute on function public.listar_professores_turma(uuid) to authenticated;
grant execute on function public.minhas_turmas() to authenticated;

-- Storage: co-professor tambem baixa zip dos alunos da turma.
drop policy if exists projetos_storage_select on storage.objects;
create policy projetos_storage_select on storage.objects
  for select to authenticated
  using (
    bucket_id = 'projetos'
    and (
      (storage.foldername(name))[1] = auth.uid()::text
      or public.eh_professor_do_aluno(((storage.foldername(name))[1])::uuid)
    )
  );

notify pgrst, 'reload schema';
