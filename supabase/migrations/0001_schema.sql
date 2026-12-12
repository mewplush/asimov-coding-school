-- Asimov Coding School — schema inicial (Supabase/Postgres)
-- Rode com: supabase db push   (ou cole no SQL Editor do projeto)

create extension if not exists pgcrypto;

-- ============================================================
-- Perfis
-- ============================================================
create table if not exists public.perfis (
  id         uuid primary key references auth.users (id) on delete cascade,
  apelido    text not null,
  papel      text not null check (papel in ('aluno', 'professor', 'admin')),
  tema       text not null default 'light',
  avatar     jsonb not null default '{}'::jsonb,
  xp         integer not null default 0,
  criado_em  timestamptz not null default now()
);

-- ============================================================
-- Turmas e matrículas
-- ============================================================
create table if not exists public.turmas (
  id             uuid primary key default gen_random_uuid(),
  professor_id   uuid not null references public.perfis (id) on delete cascade,
  nome           text not null,
  codigo_convite text not null unique,
  ativa          boolean not null default true,
  criada_em      timestamptz not null default now()
);

create table if not exists public.matriculas (
  turma_id   uuid not null references public.turmas (id) on delete cascade,
  aluno_id   uuid not null references public.perfis (id) on delete cascade,
  apelido    text not null,
  criada_em  timestamptz not null default now(),
  primary key (turma_id, aluno_id),
  unique (turma_id, apelido)
);

create index if not exists idx_turmas_professor on public.turmas (professor_id);
create index if not exists idx_matriculas_aluno on public.matriculas (aluno_id);

-- ============================================================
-- Progresso por módulo
-- ============================================================
create table if not exists public.progresso (
  aluno_id       uuid not null references public.perfis (id) on delete cascade,
  modulo_id      text not null,
  status         text not null default 'em_andamento'
                 check (status in ('nao_iniciado', 'em_andamento', 'concluido')),
  xp             integer not null default 0,
  tentativas     integer not null default 0,
  atualizado_em  timestamptz not null default now(),
  primary key (aluno_id, modulo_id)
);

-- ============================================================
-- Projetos enviados (Big Projects)
-- ============================================================
create table if not exists public.projetos_envios (
  id            uuid primary key default gen_random_uuid(),
  aluno_id      uuid not null references public.perfis (id) on delete cascade,
  modulo_id     text not null,
  titulo        text not null default '',
  codigo        text not null default '',
  saida         text not null default '',
  status        text not null default 'rascunho'
                check (status in ('rascunho', 'enviado', 'avaliado')),
  feedback      text,
  enviado_em    timestamptz,
  avaliado_em   timestamptz,
  avaliado_por  uuid references public.perfis (id),
  criado_em     timestamptz not null default now()
);

create index if not exists idx_projetos_aluno on public.projetos_envios (aluno_id, modulo_id);

-- ============================================================
-- Conquistas (badges)
-- ============================================================
create table if not exists public.conquistas (
  aluno_id        uuid not null references public.perfis (id) on delete cascade,
  badge_id        text not null,
  contexto        jsonb not null default '{}'::jsonb,
  desbloqueada_em timestamptz not null default now(),
  primary key (aluno_id, badge_id)
);

-- ============================================================
-- Row Level Security
-- ============================================================
alter table public.perfis enable row level security;
alter table public.turmas enable row level security;
alter table public.matriculas enable row level security;
alter table public.progresso enable row level security;
alter table public.projetos_envios enable row level security;
alter table public.conquistas enable row level security;

-- perfis: cada um vê o seu; professor vê os matriculados nas turmas dele
create policy perfis_select_proprio on public.perfis
  for select using (id = auth.uid());
create policy perfis_select_professor on public.perfis
  for select using (
    exists (
      select 1 from public.matriculas m
      join public.turmas t on t.id = m.turma_id
      where m.aluno_id = perfis.id and t.professor_id = auth.uid()
    )
  );
create policy perfis_insert_proprio on public.perfis
  for insert with check (id = auth.uid());
create policy perfis_update_proprio on public.perfis
  for update using (id = auth.uid()) with check (id = auth.uid());

-- turmas: professor dono total; aluno matriculado lê (nome p/ dashboard)
create policy turmas_select_professor on public.turmas
  for select using (professor_id = auth.uid());
create policy turmas_select_aluno on public.turmas
  for select using (
    exists (select 1 from public.matriculas m where m.turma_id = turmas.id and m.aluno_id = auth.uid())
  );
create policy turmas_insert_professor on public.turmas
  for insert with check (professor_id = auth.uid());
create policy turmas_update_professor on public.turmas
  for update using (professor_id = auth.uid()) with check (professor_id = auth.uid());
create policy turmas_delete_professor on public.turmas
  for delete using (professor_id = auth.uid());

-- matriculas: aluno insere a sua; professor da turma lê/gerencia
create policy matriculas_select_proprio on public.matriculas
  for select using (aluno_id = auth.uid());
create policy matriculas_select_professor on public.matriculas
  for select using (
    exists (select 1 from public.turmas t where t.id = matriculas.turma_id and t.professor_id = auth.uid())
  );
create policy matriculas_insert_proprio on public.matriculas
  for insert with check (aluno_id = auth.uid());
create policy matriculas_delete_professor on public.matriculas
  for delete using (
    exists (select 1 from public.turmas t where t.id = matriculas.turma_id and t.professor_id = auth.uid())
  );

-- progresso: aluno dono; professor lê dos matriculados
create policy progresso_select_proprio on public.progresso
  for select using (aluno_id = auth.uid());
create policy progresso_select_professor on public.progresso
  for select using (
    exists (
      select 1 from public.matriculas m
      join public.turmas t on t.id = m.turma_id
      where m.aluno_id = progresso.aluno_id and t.professor_id = auth.uid()
    )
  );
create policy progresso_insert_proprio on public.progresso
  for insert with check (aluno_id = auth.uid());
create policy progresso_update_proprio on public.progresso
  for update using (aluno_id = auth.uid()) with check (aluno_id = auth.uid());

-- projetos: aluno dono (cria/edita até enviar); professor lê e avalia
create policy projetos_select_proprio on public.projetos_envios
  for select using (aluno_id = auth.uid());
create policy projetos_select_professor on public.projetos_envios
  for select using (
    exists (
      select 1 from public.matriculas m
      join public.turmas t on t.id = m.turma_id
      where m.aluno_id = projetos_envios.aluno_id and t.professor_id = auth.uid()
    )
  );
create policy projetos_insert_proprio on public.projetos_envios
  for insert with check (aluno_id = auth.uid());
create policy projetos_update_proprio on public.projetos_envios
  for update using (aluno_id = auth.uid()) with check (aluno_id = auth.uid());
create policy projetos_update_professor on public.projetos_envios
  for update using (
    exists (
      select 1 from public.matriculas m
      join public.turmas t on t.id = m.turma_id
      where m.aluno_id = projetos_envios.aluno_id and t.professor_id = auth.uid()
    )
  ) with check (
    exists (
      select 1 from public.matriculas m
      join public.turmas t on t.id = m.turma_id
      where m.aluno_id = projetos_envios.aluno_id and t.professor_id = auth.uid()
    )
  );

-- conquistas: aluno próprio; professor lê dos matriculados
create policy conquistas_select_proprio on public.conquistas
  for select using (aluno_id = auth.uid());
create policy conquistas_select_professor on public.conquistas
  for select using (
    exists (
      select 1 from public.matriculas m
      join public.turmas t on t.id = m.turma_id
      where m.aluno_id = conquistas.aluno_id and t.professor_id = auth.uid()
    )
  );
create policy conquistas_insert_proprio on public.conquistas
  for insert with check (aluno_id = auth.uid());

-- ============================================================
-- RPC: validar código de turma (não vaza a tabela inteira)
-- ============================================================
create or replace function public.validar_codigo_turma(p_codigo text)
returns table (turma_id uuid, nome text)
language sql
security definer
stable
set search_path = public
as $$
  select t.id, t.nome
  from public.turmas t
  where t.codigo_convite = upper(trim(p_codigo)) and t.ativa
  limit 1;
$$;

revoke all on function public.validar_codigo_turma(text) from public;
grant execute on function public.validar_codigo_turma(text) to anon, authenticated;
