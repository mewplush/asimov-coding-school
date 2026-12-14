-- Asimov Coding School: migration 0012 (apagar contas de teste de QA)
-- Rode no SQL Editor do Supabase. Apaga os professores de QA (e-mail
-- qa.*@asimov.local, ex.: qa.prof.lote3.*, qa.pet.*) e os alunos de QA
-- (apelido qa_*), com turmas de QA junto. As cascatas cuidam de perfis,
-- turmas, matrículas, progresso, projetos, eventos e SRS.
-- ATENÇÃO: destrutivo só para contas qa_*; não toca em contas reais
-- (ex.: aluno mateo) nem em professores/alunos com outros apelidos.

delete from auth.users
where email like 'qa.%@asimov.local';

delete from auth.users
where id in (
  select id from public.perfis
  where apelido like 'qa\_%' escape '\'
     or apelido = 'SalvaTeste'
);

-- Por garantia, turmas de QA órfãs com estes nomes exatos:
delete from public.turmas
where nome in (
  'Turma QA Lote3',
  'Turma Entregas QA',
  'Turma Aval QA',
  'Turma Legado QA',
  'Turma Secoes QA',
  'Turma Dbg'
);

notify pgrst, 'reload schema';

-- Nota: zips de teste no bucket `projetos` podem ficar órfãos no Storage;
-- dá para apagar pela interface em Storage > projetos, se incomodar.
