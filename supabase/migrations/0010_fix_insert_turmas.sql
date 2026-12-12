-- Asimov Coding School: migration 0010 (fix: criar turma voltava 403)
-- Rode no SQL Editor. Idempotente.
-- Causa: a policy de SELECT de turmas (0004) consulta a própria tabela via
-- eh_professor_da_turma(id). No INSERT ... RETURNING de uma turma nova, essa
-- consulta não enxerga a linha recém-criada e o retorno viola a RLS (403).
-- Correção: a cláusula do dono avaliada na própria linha dispensa a consulta,
-- e a policy de INSERT é recriada por garantia.

drop policy if exists turmas_select_professor on public.turmas;
create policy turmas_select_professor on public.turmas
  for select using (
    professor_id = auth.uid()
    or public.eh_professor_da_turma(id)
  );

drop policy if exists turmas_insert_professor on public.turmas;
create policy turmas_insert_professor on public.turmas
  for insert with check (professor_id = auth.uid());

notify pgrst, 'reload schema';
