# Módulo 11 — Estruturas e grafos

**Objetivo:** estruturas clássicas da stdlib e o capstone de rota autônoma sobre grafos.

**Pré-requisitos:** Módulo 10.

## Aulas

1. **Pilha, fila e deque** — `Colecoes.Pilha`, `Fila`, `Deque`: quando cada um ganha (desfazer, fila da partida, duas pontas).
2. **Listas ligadas (conceito)** — nós e_next; por que nossa lista indexada vence em quase tudo (honestidade de engenharia).
3. **Grafos** — vértices/arestas como lista de listas (adjacências); matriz de adjacência para arenas pequenas.
4. **BFS e DFS** — visitar em camadas vs em profundidade; caminho mais curto sem pesos (BFS).
5. **Árvores e filas de prioridade** — `FilaDePrioridade` da stdlib; heaps quando a arena "pesa" as arestas.

## Oficina guiada

**Mapa em grade** (em construção): arena como matriz de células; BFS encontra
a rota mínima do ponto A ao B; saída visual em texto (`#` parede, `*` caminho).

## Erros comuns ensinados

- BFS sem marcar visitados (loop infinito no grafo).
- Confundir o mapa (matriz) com o grafo (adjacências) — converter explicitamente.
- DFS em grafo cíclico sem controle.

## Big Project (CAPSTONE) → [Rota autônoma](big-projects.md#m11)

O robô simulado precisa sair da base, coletar elementos e estacionar — em
arenas dadas (e uma secreta). Planejamento com BFS/grafo, execução com a
classe `Robo` do módulo 07: o ciclo completo da escola num projeto só.
