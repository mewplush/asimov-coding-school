-- Asimov Coding School: migration 0009 (nota do Big Project)
-- Rode no SQL Editor depois da 0008. Idempotente.
-- Adiciona projetos_envios.nota (0 a 10, opcional). As policies existentes
-- de leitura/escrita já cobrem a coluna (aluno lê o próprio, professor da
-- turma lê e avalia). O app degrada sem ela (salva só o feedback).

alter table public.projetos_envios
  add column if not exists nota integer check (nota is null or (nota >= 0 and nota <= 10));

notify pgrst, 'reload schema';
