# Supabase — setup

O app usa Supabase (Postgres + Auth + RLS) para contas de estudante,
turmas, progresso e envios de projeto. Sem configuração, ele roda em
**modo local** (mock em `localStorage`) — bom pra desenvolver a UI.

## 1. Criar o projeto

1. Crie um projeto em [supabase.com](https://supabase.com) (região mais
   próxima do Brasil).
2. **Authentication → Providers → Email**: desative "Confirm email"
   (as contas de aluno usam e-mail sintético, sem caixa de entrada).

## 2. Schema

Rode o SQL de [`supabase/migrations/0001_schema.sql`](supabase/migrations/0001_schema.sql)
no SQL Editor do projeto (ou `supabase db push` com a CLI linkada).

Ele cria: `perfis`, `turmas`, `matriculas`, `progresso`,
`projetos_envios`, `conquistas`, as policies de RLS e a RPC
`validar_codigo_turma`.

## 3. Variáveis de ambiente

Copie [`.env.example`](.env.example) para `.env.local` e preencha
`VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` (Project Settings → API).

## 4. Como o login do aluno funciona

- O aluno digita **código da turma + apelido + senha**.
- O frontend monta o e-mail sintético determinístico
  `sha256(codigo.apelido)@asimov.school` e autentica com ele.
- A unicidade apelido-por-turma é garantida pela PK de `matriculas`.
- Professores usam e-mail real (cadastro separado na tela de login).

## 5. Verificação rápida

1. `npm run dev`
2. Cadastrar como professor → criar turma → copiar o código gerado.
3. Abrir janela anônima → cadastrar aluno com esse código + apelido.
4. Concluir um módulo como aluno → painel do professor deve mostrar o progresso.
