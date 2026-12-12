# Asimov Coding School

Escola de programação da **Asimov FTC #21081** (Londrina, PR) para jovens
brasileiros aprenderem a programar: começando em **Nebula** (rápido, em
português, roda no browser) e **transferindo pro Java**, a linguagem real dos
robôs FTC. A Nebula é a ponte; o destino é o código que vai pro robô.

> *"Intensity distorts time."*: quando estamos totalmente comprometidos com um
> processo, horas viram minutos. Talento é só parte da equação: o que
> controlamos é o esforço. Construímos, testamos, falhamos, aprendemos,
> reconstruímos: com intensidade e propósito.

O aluno chega aqui depois de já conhecer a Asimov e escolher a área de
programação. Sem páginas institucionais: **conta → mapa da trilha → lições**,
no seu ritmo, com Big Projects enviados ao professor ao fim de cada módulo.

## Repositório

- [`DESIGN.md`](DESIGN.md): arquitetura do app (stack, design system, contas Supabase,
  painel do professor, fases VS Code)
- [`curriculum/`](curriculum/00-mapa-da-trilha.md): o roteiro do curso, módulo a módulo
- [`STATUS.md`](STATUS.md): estado do MVP, testes executados, bloqueio atual (migration 0003) e roadmap

## Status

🚧 App em construção: já no ar no repo:

- **App web** (Vite + React + TypeScript): login por código de turma +
  apelido/senha, trilha M01–M12 em **67 lições** com mini-desafios verificáveis
  e cadeado sequencial, editor CodeMirror,
  tema claro/escuro, conquistas.
- **Runner Nebula no browser**: rustneb compilado para WebAssembly num Web
  Worker (ver [`WASM.md`](WASM.md)), com entrada via campo de texto,
  verificação do desafio de cada módulo e a stdlib embutida.
- **Supabase** (ver [`SUPABASE.md`](SUPABASE.md)): schema+RLS, turmas,
  progresso sincronizado, Big Projects com feedback do professor no painel.
  Sem configuração, roda em modo local (mock em `localStorage`).
- **Currículo testado**: `scripts/teste-curriculo.mjs` roda o código inicial e a
  solução de referência de cada desafio (M01–M11) no WASM: suíte completa verde.
- **Publicação**: GitHub Pages via Actions (`.github/workflows/deploy.yml`);
  URL/chave publishable do Supabase entram pelas Variables do repo.

Supabase: migrations 0001 a 0005 rodadas e verificadas (E2E de produção verde);
**0006 e 0007 pendentes** (fix de professores e aprendizado adaptativo, ver STATUS.md).
Variables do GitHub cadastradas. Próximo passo: rodar a 0006 e a 0007, testar o
convite com uma segunda conta de professor e abrir a turma piloto.

Valores: intensidade, disciplina e melhoria contínua: esforço acima de talento.
