# Módulo 11: Algoritmos

**Objetivo:** pensar em eficiência: buscar, ordenar e medir antes de otimizar,
**em Nebula, em português**: o aluno se concentra só no conceito, sem brigar
com a sintaxe de outra linguagem.

**Ambiente:** VS Code (projeto zip). **Pré-requisitos:** Módulo 10 concluído.

## Aulas

1. **Algoritmo e Big O (intuitivo)**: custo que cresce: constante vs linear vs quadrático, medindo com contadores.
2. **Busca linear e binária**: quando dividir o problema pela metade paga a conta.
3. **Ordenação simples**: seleção e insertion sort; contar comparações e trocas.
4. **Merge sort**: "dividir para conquistar" (quicksort fica como leitura opcional).
5. **Recursão a fundo**: caso base, avanço, pilha de chamadas; Fibonacci ingênuo vs memoizado (a famosa explosão), retomando o primeiro contato do módulo 04.
6. **Medir antes de otimizar**: contar operações, não "achar que ficou rápido".

## Oficina guiada

**Corrida de ordenações** (em construção): três algoritmos (seleção, insertion
e merge) sobre a mesma lista de telemetria, contando comparações/trocas e
imprimindo o placar.

## Erros comuns ensinados

- Recursão sem caso base (estoura a pilha: e o erro é legível assim).
- Binária em lista não ordenada.
- Otimizar antes de medir (e deixar o código ilegível).
- Erro de índice por um (`<` vs `<=`) no meio da busca binária.

## Big Project → [Medidor de algoritmos](big-projects.md#m11)

Laboratório de algoritmos: busca linear e binária, duas ordenações próprias
(insertion e merge), medidor de operações e conclusão escrita (em comentário)
sobre quando cada um vence.

## Revisão espiral

- (M03) Reuse o Extrator de telemetria como entrada dos benchmarks.
- (M10) Encapsule o contador de operações numa classe própria.

## Fechamento

Review + quiz do módulo.
