# Asimov Coding School — DESIGN

> Escola de programação da **Asimov FTC #21081** (Londrina, PR — Escola SESI de
> Referência Internacional de Londrina) para inspirar jovens brasileiros a
> programar e, por tabela, a entrar para a equipe de robótica FTC.
>
> O aluno chega aqui **depois** de já conhecer a Asimov e ter escolhido programar.
> Não há páginas institucionais no app: login → mapa da trilha → lições.

**Objetivo final: Java.** O robô FTC roda Java — é a linguagem que o aluno vai
usar de verdade no time. A Nebula entra só como **ponte pedagógica**: keywords
em português, roda instantâneo no browser, erros em PT-BR. Nada além disso:
ecossistema pequeno, sintaxe própria, sem mercado — não vendemos a Nebula como
"a melhor linguagem"; ela é o andaime rápido pra aprender *pensar em código*,
e o curso termina transferindo esse pensamento pro Java (ver §10.1).

Valores que viram pedagogia (não só slogan):

- **"Intensity distorts time"** — foco profundo vence velocidade vazia.
- **Esforço acima de talento** — celebramos persistência, não ranking.
- O ciclo **build → test → fail → learn → rebuild** é o loop de toda lição.

---

## 1. Visão geral

| Peça | Escolha |
|---|---|
| Frontend | Vite + React + TypeScript (SPA), PWA offline-first |
| Estilo | Tailwind v4 sobre tokens CSS (`[data-theme="light"\|"dark"]`) |
| Editor | CodeMirror 6 (leve, acessível) com gramática Nebula |
| Compilador no browser | **rustneb → WebAssembly** num Web Worker (lexer/parser/resolver/interp) |
| Backend/dados | **Supabase** (Postgres + Auth + Storage + Edge Functions) |
| Hospedagem | GitHub Pages (build estático) — repo `Asimovldn/asimov-coding-school` |
| Idioma | PT-BR em toda a UI, erros e conteúdo |

> O rustneb (Rust) é hoje mais completo que o NebForge (Nebula); por isso o
> runner do browser usa o rustneb compilado para WASM. O NebForge segue como
> compilador nativo do ecossistema — a escola só consome a engine estável.

> **Honestidade de escopo:** a Nebula é a linguagem da casa (projeto do time),
> não uma linguagem de mercado. O curso a usa como trampolim de baixo atrito
> (PT-BR, zero instalação, feedback instantâneo) rumo ao **Java da FTC** —
> os conceitos transferem; a sintaxe, não (ver §10.1, ponte).

## 2. Arquitetura

```
PWA (React)
├── telas: /login · /cadastro(código da turma) · /app (mapa da trilha)
│          /aprender/:modulo/:licao · /professor (painel, papel professor)
├── CodeMirror 6 — sintaxe Nebula, autocomplete de keywords/stdlib
├── Web Worker — timeout ~3s, memória limitada, sem rede
│     └── rustneb-wasm: run(code, stdin) → { stdout, diagnostics[] }
└── sync — fila local; envia progresso ao reconectar (servidor é a verdade)
        │
Supabase
├── Auth (e-mail sintético determinístico, ver §4)
├── Postgres + RLS (perfis, turmas, matrículas, progresso, projetos, conquistas)
├── Storage (privado): zips de projetos da fase VS Code
└── Edge Functions (fase 2+): reset de senha pelo professor,
    validação server-side de projetos zip (mesma engine WASM)
```

**Spike nº 1 (risco principal):** portar o interp do rustneb para `wasm32` —
isolar `std::process`/filesystem/rede atrás de IO virtual (stdin/stdout em
memória, FS virtual vazio). Codegen nativo/Cranelift fica fora do build wasm.

Alternativa se o spike travar: API HTTP fina rodando o binário `neb`
(timeout, rate-limit, sandbox), mesma interface `run(code, stdin)`.

## 3. Design system

Paleta oficial (derivados só por opacidade/tint):

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#ffffff` | `#000000` |
| `--surface` | `#e1d0f3` (cards com opacidade) | lavanda a 8–12% sobre preto |
| `--primary` | `#662d91` | `#662d91` (texto branco) |
| `--ink` | `#000000` | `#e1d0f3` |
| `--ink-muted` | preto 60% | lavanda 65% |
| `--border` | preto 12% / lavanda | lavanda 25% |

- Tema inicial por `prefers-color-scheme`, persistido no perfil (sincroniza entre dispositivos).
- Tipografia: display (Sora/Archivo), texto legível, mono para código.
- Acessibilidade: foco visível sempre, contraste AA, editor navegável por teclado.

## 4. Contas de estudante (login obrigatório)

Sem dados pessoais: só **apelido + senha + progresso**. O aluno não informa
nome, e-mail, idade ou foto.

- **Entrada**: código da turma (dado pelo professor) + apelido + senha.
- **E-mail sintético determinístico**: `sha256(codigo_turma + "." + apelido_normalizado)@asimov.school`
  — o frontend monta o mesmo e-mail no cadastro e no login; não precisa de RPC de descoberta.
- Apelido: 3–20 chars `[a-z0-9_]`, único **por turma**.
- Papéis: `aluno`, `professor`, `admin`.
- Professor reseta senha via Edge Function (`service_role` só no servidor) — fase 2.
- RLS: aluno só enxerga/escreve o próprio; professor só enxerga matriculados nas turmas dele.

### Modelo de dados (núcleo)

- `perfis` — id (= auth uid), apelido, papel, tema, avatar cosmético, xp
- `turmas` — professor_id, nome, `codigo_convite` único, ativa
- `matriculas` — turma × aluno
- `progresso` — aluno × lição: status, xp, tentativas, último código, atualizado_em (monotônico: concluída nunca regride)
- `projetos_envios` — aluno × módulo: código, saída, status (`rascunho`/`enviado`/`avaliado`), feedback, criado/enviado/avaliado_em
- `conquistas` — aluno × badge, desbloqueada_em

## 5. Painel do professor

Pergunta central: **"em que fase cada aluno está?"**

- Cards por turma: alunos por módulo, projetos aguardando leitura, inativos há N dias.
- Lista: apelido, módulo/lição atual, % da trilha, XP, último acesso, selo de projeto pendente.
- Detalhe do aluno: mapa da trilha dele, timeline de tentativas, projetos com código + saída + checks, baixar `.neb`/`.zip`, feedback + rubrica, selo "avaliado".
- Gestão: criar turma, gerar/rotacionar/revogar código de convite.

## 6. Ritmo do aluno (self-paced)

- Sem datas, sem lockstep: entra/sai quando quiser, retoma de onde parou (inclusive outro dispositivo).
- Desbloqueio por pré-requisito de conteúdo; **revisitar qualquer lição/projeto é sempre livre**.
- O painel mostra *onde* cada aluno está — nunca "atraso".

## 7. Gamificação (for the funsies, sem ranking)

- XP por lição/projeto; títulos por faixa (Recruta → Piloto → Engenheiro → Estrategista Asimov).
- Badges de esforço: persistência ("debugou sozinho"), rebuilds, primeiro projeto enviado…
- Avatar-robô cosmético destravável (cor, antenna, adesivos).
- Confete discreto ao enviar Big Project. **Sem leaderboard público** (ritmos diferentes tornariam ranking injusto/inútil).

## 8. Estrutura de ensino (o "script")

Padrão por módulo, inspirado no freeCodeCamp v9 (lecture → workshop → lab → review → quiz):

1. **Aula** (lecture) — um conceito por vez, em linguagem simples
2. **Oficina** (workshop) — projeto guiado passo a passo, tema robótica/FTC
3. **Big Project** — entregável do módulo (§9), enviado ao professor
4. **Revisão + Quiz** — consolidação curta

Template de lição: gancho (situação de robótica) → conceito → exemplo executável → prática guiada → exercício com checker → **erro comum** (mensagem real do compilador explicada) → desafio extra → recap no ciclo build/test/fail/learn/rebuild.

Currículo completo em [`curriculum/`](curriculum/00-mapa-da-trilha.md).

## 9. Big Projects (um por módulo)

Cada módulo termina com um projeto que representa tudo que foi aprendido e é **enviado ao professor** (código + saída + checks automáticos). Premissas:

- Enunciado com critérios visíveis; pelo menos um cenário de teste não visível (anti-hardcode).
- Antes do VS Code: código colado/enviado pelo editor web. Depois: zip (§10).
- Rubrica do professor: checks automáticos herdados + comentário livre + conquista.

Lista completa em [`curriculum/big-projects.md`](curriculum/big-projects.md).

## 10. Fase VS Code (após o módulo de OOP)

- Aula-ponte: instalar extensão `vscode-nebula` + CLI `neb` portátil; workspace template; `neb run`, `neb fmt`, painel Problems/LSP.
- Convenção de projeto do aluno:

```
meu-projeto/
├── app.neb          ← ponto de entrada (obrigatório)
├── modulos/         ← imports relativos
└── dados.txt        ← entradas, se houver
```

- **`app.neb`** é o nome canônico (curto, em português). O validador aceita `main.neb` em fallback silencioso, mas templates e o botão "Baixar projeto" geram `app.neb`.
- Submissão = `.zip` → Supabase Storage (privado) → Edge Function: unzip seguro (anti zip-slip, limites), roda `app.neb` no sandbox WASM com FS virtual do zip, compara stdout com o `.out` esperado por cenário (normaliza só fim-de-linha), exige exit 0.
- Daí em diante a trilha avançada (algoritmos/estruturas/capstone) acontece no VS Code; a plataforma mantém teoria, quiz, envios e o painel.

### 10.1 Ponte para o Java (o destino)

A FTC usa **Java** — é a linguagem do robô. Depois do OOP + VS Code, o curso
ensina a *mesma* programação na sintaxe Java (módulo 12). O que transfere é o
**pensamento** (sequência, decisão, loop, função/método, classe, estado,
algoritmo); o que **não** transfere é o hábito de sintaxe Nebula — e o módulo
assume isso explicitamente, sem romantizar a Nebula:

| Nebula (ponte) | Java (destino) |
|---|---|
| `falar(x)` | `System.out.println(x);` |
| `declarar nome: inteiro = 0` | `int nome = 0;` |
| `se cond entao ... fim` | `if (cond) { ... }` |
| `enquanto cond faca` | `while (cond) { ... }` |
| `para cada x em lista faca` | `for (Tipo x : lista)` / laço clássico |
| `funcao dobro usando (x: inteiro) -> inteiro` | `static int dobro(int x) { ... }` |
| `classe Robo` + `construtor(esse, ...)` | `class Robo { Robo(...) { ... } }` |
| `esse` | `this` |

Ambiente real da FTC é o **Android Studio** (OpMode Java); o VS Code cobre os
exercícios de Java puro do curso, e o módulo ponte prepara a travessia.
Validação de projetos Java no servidor entra como variante do pipeline de zip
(`javac`/`java` em sandbox) quando a trilha avançada migrar de vez.

## 11. Fases de execução

0. Referências + este design (em andamento)
1. Spike WASM do rustneb no worker
2. Supabase: schema, auth por código+apelido, RLS
3. Design system + shell logado (mapa da trilha, tema)
4. Lesson player: MDX, editor, checker, dicas, sync de progresso
5. Painel do professor (MVP): turmas, fases, caixa de projetos
6. Conteúdo: Módulos 1–3 + Big Projects (piloto com turma)
7. Módulos 4–8 (OOP) → transição VS Code → **ponte para o Java** → trilha avançada (em Java, no VS Code)
8. Polimento: PWA/offline, acessibilidade, reset de senha, validação server-side

## 12. Decisões travadas

- ✅ Supabase; **código de turma + apelido/senha**; login obrigatório; sem dados pessoais.
- ✅ Painel do professor com fase por aluno + recebimento de projetos.
- ✅ Big Project ao fim de cada módulo (gate suave pro próximo).
- ✅ Ritmo livre do aluno (sem datas/lockstep), gamificação sem ranking.
- ✅ Entrada de projeto VS Code = **`app.neb`** (fallback silencioso `main.neb`).
- ✅ Paleta oficial `#662d91` / `#ffffff` / `#000000` / `#e1d0f3`, light+dark.
- ✅ freeCodeCamp v9 como referência de formato (lecture→workshop→lab→review→quiz), conteúdo reescrito em Nebula/PT-BR com temas FTC — nada copiado.
- ✅ **Nebula é ponte, Java é o destino** (pilha real da FTC): honestidade de escopo no material — conceitos transferem, sintaxe/hábitos não; módulo 12 faz a travessia explícita.
