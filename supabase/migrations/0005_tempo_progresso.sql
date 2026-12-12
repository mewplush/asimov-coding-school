-- Asimov Coding School — migration 0005: tempo por lição no progresso
-- Rode no SQL Editor depois da 0001-0004. O app degrada sem ela (ignora o tempo).

alter table public.progresso
  add column if not exists tempo_segundos integer not null default 0;
