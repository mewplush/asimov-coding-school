-- Asimov Coding School — migration 0003: corrige recursao infinita de RLS (42P17)
-- Rode no SQL Editor depois da 0001 (e da 0002). Idempotente.
--
-- Causa: turmas_select_aluno consulta matriculas, cuja policy consulta turmas
-- (consultar matriculas/projetos como professor/aluno devolvia HTTP 500).
-- Correcao padrao Supabase: funcoes security definer (dono ignora RLS nas
-- tabelas referenciadas) para as tres perguntas de autorizacao.

create or replace function public.eh_professor_da_turma(t_id uuid)
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from public.turmas t
    where t.id = t_id and t.professor_id = auth.uid()
  );
$$;

create or replace function public.esta_matriculado(t_id uuid)
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from public.matriculas m
    where m.turma_id = t_id and m.aluno_id = auth.uid()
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
    where m.aluno_id = a_id and t.professor_id = auth.uid()
  );
$$;

revoke all on function public.eh_professor_da_turma(uuid) from public;
revoke all on function public.esta_matriculado(uuid) from public;
revoke all on function public.eh_professor_do_aluno(uuid) from public;
grant execute on function public.eh_professor_da_turma(uuid) to anon, authenticated;
grant execute on function public.esta_matriculado(uuid) to anon, authenticated;
grant execute on function public.eh_professor_do_aluno(uuid) to anon, authenticated;

-- turmas: aluno matriculado le a sua turma
drop policy if exists turmas_select_aluno on public.turmas;
create policy turmas_select_aluno on public.turmas
  for select using (public.esta_matriculado(id));

-- matriculas: professor da turma le os matriculados
drop policy if exists matriculas_select_professor on public.matriculas;
create policy matriculas_select_professor on public.matriculas
  for select using (public.eh_professor_da_turma(turma_id));

-- perfis: professor ve os alunos das suas turmas
drop policy if exists perfis_select_professor on public.perfis;
create policy perfis_select_professor on public.perfis
  for select using (public.eh_professor_do_aluno(id));

-- progresso: professor le o dos matriculados
drop policy if exists progresso_select_professor on public.progresso;
create policy progresso_select_professor on public.progresso
  for select using (public.eh_professor_do_aluno(aluno_id));

-- projetos: professor le e avalia os dos matriculados
drop policy if exists projetos_select_professor on public.projetos_envios;
create policy projetos_select_professor on public.projetos_envios
  for select using (public.eh_professor_do_aluno(aluno_id));

drop policy if exists projetos_update_professor on public.projetos_envios;
create policy projetos_update_professor on public.projetos_envios
  for update
  using (public.eh_professor_do_aluno(aluno_id))
  with check (public.eh_professor_do_aluno(aluno_id));

-- conquistas: professor le as dos matriculados
drop policy if exists conquistas_select_professor on public.conquistas;
create policy conquistas_select_professor on public.conquistas
  for select using (public.eh_professor_do_aluno(aluno_id));

notify pgrst, 'reload schema';
