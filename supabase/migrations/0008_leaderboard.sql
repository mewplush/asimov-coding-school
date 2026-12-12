-- Asimov Coding School: migration 0008 (leaderboard global e semanal)
-- Rode no SQL Editor depois da 0007. Idempotente.
-- RPCs security definer: agregam o XP da trilha por aluno sem expor e-mails
-- nem ids. O XP segue a mesma tabela do app (xp.ts/valorXPChave):
-- lição 10, quiz 20, prever 15, prática/diagnóstico 5, módulo 50,
-- Big Project enviado/avaliado 50.

create or replace function public.leaderboard_global(p_turma uuid default null, p_limite integer default 100)
returns table (posicao bigint, apelido text, turma text, xp bigint, avatar jsonb, voce boolean)
language sql
security definer
stable
set search_path = public
as $$
  with base as (
    select
      p.id as aluno_id,
      p.apelido,
      p.avatar,
      coalesce(sum(case
        when pr.modulo_id ~ '-a[0-9]+$' then 10
        when pr.modulo_id like '%-quiz' then 20
        when pr.modulo_id like '%-prever' then 15
        when pr.modulo_id ~ '-pr-[0-9]+$' or pr.modulo_id like '%-diagnostico' then 5
        else 50
      end), 0)
      + coalesce((
          select count(*) from public.projetos_envios pe
          where pe.aluno_id = p.id and pe.status <> 'rascunho'
        ), 0) * 50 as total_xp
    from public.perfis p
    left join public.progresso pr
      on pr.aluno_id = p.id and pr.status = 'concluido'
    where p.papel = 'aluno'
    group by p.id, p.apelido, p.avatar
  ),
  filtrado as (
    select * from base
    where total_xp > 0
      and (p_turma is null or exists (
        select 1 from public.matriculas m
        where m.aluno_id = base.aluno_id and m.turma_id = p_turma
      ))
  )
  select
    row_number() over (order by total_xp desc, apelido asc),
    apelido,
    (select t.nome from public.matriculas m
     join public.turmas t on t.id = m.turma_id
     where m.aluno_id = filtrado.aluno_id
     order by m.criada_em limit 1),
    total_xp,
    avatar,
    aluno_id = auth.uid()
  from filtrado
  order by total_xp desc, apelido asc
  limit greatest(1, least(coalesce(p_limite, 100), 100));
$$;

create or replace function public.leaderboard_semanal(p_turma uuid default null, p_limite integer default 100)
returns table (posicao bigint, apelido text, turma text, xp bigint, avatar jsonb, voce boolean)
language sql
security definer
stable
set search_path = public
as $$
  with base as (
    select
      p.id as aluno_id,
      p.apelido,
      p.avatar,
      coalesce(sum(case
        when pr.modulo_id ~ '-a[0-9]+$' then 10
        when pr.modulo_id like '%-quiz' then 20
        when pr.modulo_id like '%-prever' then 15
        when pr.modulo_id ~ '-pr-[0-9]+$' or pr.modulo_id like '%-diagnostico' then 5
        else 50
      end), 0)
      + coalesce((
          select count(*) from public.projetos_envios pe
          where pe.aluno_id = p.id and pe.status <> 'rascunho'
            and pe.enviado_em >= now() - interval '7 days'
        ), 0) * 50 as total_xp
    from public.perfis p
    left join public.progresso pr
      on pr.aluno_id = p.id and pr.status = 'concluido'
     and pr.atualizado_em >= now() - interval '7 days'
    where p.papel = 'aluno'
    group by p.id, p.apelido, p.avatar
  ),
  filtrado as (
    select * from base
    where total_xp > 0
      and (p_turma is null or exists (
        select 1 from public.matriculas m
        where m.aluno_id = base.aluno_id and m.turma_id = p_turma
      ))
  )
  select
    row_number() over (order by total_xp desc, apelido asc),
    apelido,
    (select t.nome from public.matriculas m
     join public.turmas t on t.id = m.turma_id
     where m.aluno_id = filtrado.aluno_id
     order by m.criada_em limit 1),
    total_xp,
    avatar,
    aluno_id = auth.uid()
  from filtrado
  order by total_xp desc, apelido asc
  limit greatest(1, least(coalesce(p_limite, 100), 100));
$$;

create or replace function public.minha_posicao_leaderboard()
returns table (pos_global bigint, xp_global bigint, pos_semanal bigint, xp_semanal bigint)
language sql
security definer
stable
set search_path = public
as $$
  with glob as (
    select
      p.id as aluno_id,
      p.apelido,
      coalesce(sum(case
        when pr.modulo_id ~ '-a[0-9]+$' then 10
        when pr.modulo_id like '%-quiz' then 20
        when pr.modulo_id like '%-prever' then 15
        when pr.modulo_id ~ '-pr-[0-9]+$' or pr.modulo_id like '%-diagnostico' then 5
        else 50
      end), 0)
      + coalesce((
          select count(*) from public.projetos_envios pe
          where pe.aluno_id = p.id and pe.status <> 'rascunho'
        ), 0) * 50 as total
    from public.perfis p
    left join public.progresso pr
      on pr.aluno_id = p.id and pr.status = 'concluido'
    where p.papel = 'aluno'
    group by p.id, p.apelido
  ),
  sem as (
    select
      p.id as aluno_id,
      p.apelido,
      coalesce(sum(case
        when pr.modulo_id ~ '-a[0-9]+$' then 10
        when pr.modulo_id like '%-quiz' then 20
        when pr.modulo_id like '%-prever' then 15
        when pr.modulo_id ~ '-pr-[0-9]+$' or pr.modulo_id like '%-diagnostico' then 5
        else 50
      end), 0)
      + coalesce((
          select count(*) from public.projetos_envios pe
          where pe.aluno_id = p.id and pe.status <> 'rascunho'
            and pe.enviado_em >= now() - interval '7 days'
        ), 0) * 50 as total
    from public.perfis p
    left join public.progresso pr
      on pr.aluno_id = p.id and pr.status = 'concluido'
     and pr.atualizado_em >= now() - interval '7 days'
    where p.papel = 'aluno'
    group by p.id, p.apelido
  ),
  rank_glob as (
    select aluno_id,
           row_number() over (order by total desc, apelido asc) as pos,
           total
    from glob where total > 0
  ),
  rank_sem as (
    select aluno_id,
           row_number() over (order by total desc, apelido asc) as pos,
           total
    from sem where total > 0
  )
  select
    coalesce((select pos from rank_glob where aluno_id = auth.uid()), 0),
    coalesce((select total from rank_glob where aluno_id = auth.uid()), 0),
    coalesce((select pos from rank_sem where aluno_id = auth.uid()), 0),
    coalesce((select total from rank_sem where aluno_id = auth.uid()), 0);
$$;

revoke all on function public.leaderboard_global(uuid, integer) from public;
revoke all on function public.leaderboard_semanal(uuid, integer) from public;
revoke all on function public.minha_posicao_leaderboard() from public;
grant execute on function public.leaderboard_global(uuid, integer) to authenticated;
grant execute on function public.leaderboard_semanal(uuid, integer) to authenticated;
grant execute on function public.minha_posicao_leaderboard() to authenticated;

notify pgrst, 'reload schema';
