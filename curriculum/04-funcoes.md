# Módulo 04 — Funções

**Objetivo:** decompor problemas em funções com parâmetros, retorno e escopo claro.

**Pré-requisitos:** Módulos 01–03.

## Aulas

1. **Por que funções** — "uma função por tarefa do robô"; não repetir código.
2. **Declarar e chamar** — `funcao nome usando (a, b)`, `retornar`, valor padrão (`final: texto = "grande"`).
3. **Parâmetros x argumentos** — ordem importa; argumentos nomeados não existem: posição é contrato.
4. **Escopo** — variável local vs global; `declarar` dentro da função não vaza; sombreamento.
5. **Funções que chamam funções** — composição; funções como valores (bound methods de primitivas, `mapear`/`filtrar` com lambdas `funcao(x) => ...`).
6. **Variádicos** — `...resto` e `nome: ...Tipo`: coletar N valores em lista.

## Oficina guiada

**Biblioteca de manobras** (em construção): funções `avancar(passos)`,
`contarPontos(...)`, `classificar(desempenho)` reutilizadas no programa
principal — o aluno sente a reutilização na prática.

## Erros comuns ensinados

- Esquecer o `retornar` (função devolve `nulo` silenciosamente).
- Confundir parâmetro com variável global de mesmo nome.
- Ordem de argumentos trocada (checker pega com tipos diferentes).

## Big Project → [Biblioteca de manobras](big-projects.md#m04)

Um programa principal + biblioteca de funções próprias (com docstring em
comentário `#` acima da definição), exercitando composição e escopo.
