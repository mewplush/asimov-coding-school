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

## 3. Variáveis de ambiente — onde ficam URL e chave

Tudo na mesma tela do projeto, no painel do Supabase:

1. Abra o projeto (ex.: o dashboard em
   `https://supabase.com/dashboard/project/<ref-do-projeto>`).
2. **Engrenagem (Project Settings) → API** — ou o botão **Connect** no topo.
3. **Project URL**: algo como `https://abcdefghijk.supabase.co` →
   é o `VITE_SUPABASE_URL`. (O `<ref>` também aparece na URL do dashboard.)
4. **Project API keys**: copie a chave **publishable**
   (`sb_publishable_…`; nos projetos antigos, a `anon` `eyJ…`) →
   é o `VITE_SUPABASE_ANON_KEY`.

> ⚠️ **Nunca** use a chave `sb_secret_…` no frontend. Ela ignora a RLS e
> vazaria embutida no bundle público. O app detecta esse caso e volta ao
> modo local por segurança. A publishable/anon é segura pra browser
> justamente porque a RLS protege os dados.

Copie [`.env.example`](.env.example) para `.env.local` e preencha as duas.
Sem configuração válida, o app roda em **modo local** (mock em
`localStorage`). Para o GitHub Pages, cadastre as mesmas duas como
**Variables** do repositório (Settings → Secrets and variables → Actions
→ Variables) — ver `.github/workflows/deploy.yml`.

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
