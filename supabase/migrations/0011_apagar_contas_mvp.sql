-- Asimov Coding School: migration 0011 (apagar as contas de teste do MVP)
-- Rode no SQL Editor quando a turma real entrar (ou agora, se quiser o banco limpo).
-- Apaga os dois professores de teste e o aluno de teste; as cascatas de
-- auth.users -> perfis cuidam de turmas, matrículas, progresso, projetos,
-- eventos, SRS e histórico. A turma "MVP Teste" some junto com o dono.
-- ATENÇÃO: isto é destrutivo para essas três contas; não rode em produção com dados reais nestes apelidos/e-mails.

delete from auth.users
where email in ('mvp.teste@asimov.local', 'mvp.teste2@asimov.local');

delete from auth.users
where id in (select id from public.perfis where apelido = 'aluno_mvp');

-- Por garantia, se sobrar alguma turma órfã com o nome do MVP:
delete from public.turmas where nome = 'MVP Teste';

notify pgrst, 'reload schema';

-- Nota: o zip de teste no bucket `projetos` (pasta do aluno_mvp) fica órfão
-- no Storage e pode ser apagado pela interface em Storage > projetos.
