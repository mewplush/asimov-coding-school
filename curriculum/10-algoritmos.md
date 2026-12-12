# Módulo 10 — Algoritmos

**Objetivo:** pensar em eficiência: buscar, ordenar e medir antes de otimizar.

**Pré-requisitos:** Módulo 09 (trabalho em VS Code daí em diante).

## Aulas

1. **Algoritmo e Big O (intuitivo)** — custo que cresce: constante vs linear vs quadrático, medindo com contadores.
2. **Busca linear e binária** — quando dividir o problema pela metade paga a conta.
3. **Ordenação** — seleção, insertion, merge sort ("dividir para conquistar") e quicksort na prática.
4. **Recursão** — caso base, avanço, pilha de chamadas; Fibonacci ingênuo vs memoizado (a famosa explosão).
5. **Medir antes de otimizar** — contar operações, não "achar que ficou rápido".

## Oficina guiada

**Corrida de ordenações** (em construção): três algoritmos sobre a mesma lista
de telemetria, contando comparações/trocas e imprimindo o placar.

## Erros comuns ensinados

- Recursão sem caso base (estoura a pilha — e o erro é legível assim).
- Binária em lista não ordenada.
- Otimizar antes de medir (e deixar o código ilegível).

## Big Project → [Medidor de algoritmos](big-projects.md#m10)

Laboratório de algoritmos: implementações próprias de busca e ordenação,
medidor de operações, conclusão escrita (em comentário) sobre quando cada um vence.
