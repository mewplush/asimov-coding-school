-- Asimov Coding School: migration 0007 (aprendizado adaptativo)
-- Rode no SQL Editor depois da 0006. Idempotente.
-- Cria: eventos_aprendizagem (telemetria mínima), srs_estado (revisão
-- espaçada), projetos_historico (versões do Big Project) e
-- perfis.meta_diaria_xp. O app degrada para localStorage sem ela.

alter table public.perfis
  add column if not exists meta_diaria_xp integer not null default 20;

-- ============================================================
-- Eventos de aprendizagem: tentativas, dicas, conclusões (sem dados pessoais)
-- ============================================================
create table if not exists public.eventos_aprendizagem (
  id         uuid primary key default gen_random_uuid(),
  aluno_id   uuid not null references public.perfis (id) on delete cascade,
  tipo       text not null,
  detalhe    jsonb not null default '{}'::jsonb,
  criado_em  timestamptz not null default now()
);

create index if not exists idx_eventos_aluno_em
  on public.eventos_aprendizagem (aluno_id, criado_em desc);

-- ============================================================
-- SRS: estado da revisão espaçada por lição
-- ============================================================
create table if not exists public.srs_estado (
  aluno_id       uuid not null references public.perfis (id) on delete cascade,
  licao_id       text not null,
  nivel          integer not null default 0 check (nivel between 0 and 3),
  proxima        date not null,
  ultimo         date not null,
  atualizado_em  timestamptz not null default now(),
  primary key (aluno_id, licao_id)
);

-- ============================================================
-- Histórico de versões dos Big Projects
-- ============================================================
create table if not exists public.projetos_historico (
  id          uuid primary key default gen_random_uuid(),
  projeto_id  uuid not null references public.projetos_envios (id) on delete cascade,
  aluno_id    uuid not null references public.perfis (id) on delete cascade,
  modulo_id   text not null,
  codigo      text not null default '',
  saida       text not null default '',
  status      text not null default 'rascunho',
  criado_em   timestamptz not null default now()
);

create index if not exists idx_historico_projeto
  on public.projetos_historico (projeto_id, criado_em desc);

-- ============================================================
-- RLS (padrão da 0003: funções security definer, sem recursão)
-- ============================================================
alter table public.eventos_aprendizagem enable row level security;
alter table public.srs_estado enable row level security;
alter table public.projetos_historico enable row level security;

drop policy if exists eventos_select_proprio on public.eventos_aprendizagem;
create policy eventos_select_proprio on public.eventos_aprendizagem
  for select using (aluno_id = auth.uid());
drop policy if exists eventos_select_professor on public.eventos_aprendizagem;
create policy eventos_select_professor on public.eventos_aprendizagem
  for select using (public.eh_professor_do_aluno(aluno_id));
drop policy if exists eventos_insert_proprio on public.eventos_aprendizagem;
create policy eventos_insert_proprio on public.eventos_aprendizagem
  for insert with check (aluno_id = auth.uid());

drop policy if exists srs_select_proprio on public.srs_estado;
create policy srs_select_proprio on public.srs_estado
  for select using (aluno_id = auth.uid());
drop policy if exists srs_select_professor on public.srs_estado;
create policy srs_select_professor on public.srs_estado
  for select using (public.eh_professor_do_aluno(aluno_id));
drop policy if exists srs_insert_proprio on public.srs_estado;
create policy srs_insert_proprio on public.srs_estado
  for insert with check (aluno_id = auth.uid());
drop policy if exists srs_update_proprio on public.srs_estado;
create policy srs_update_proprio on public.srs_estado
  for update using (aluno_id = auth.uid()) with check (aluno_id = auth.uid());

drop policy if exists historico_select_proprio on public.projetos_historico;
create policy historico_select_proprio on public.projetos_historico
  for select using (aluno_id = auth.uid());
drop policy if exists historico_select_professor on public.projetos_historico;
create policy historico_select_professor on public.projetos_historico
  for select using (public.eh_professor_do_aluno(aluno_id));
drop policy if exists historico_insert_proprio on public.projetos_historico;
create policy historico_insert_proprio on public.projetos_historico
  for insert with check (aluno_id = auth.uid());

notify pgrst, 'reload schema';
