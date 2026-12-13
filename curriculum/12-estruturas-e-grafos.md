# Módulo 12: Estruturas e grafos

**Objetivo:** estruturas clássicas da stdlib e o capstone de rota autônoma sobre grafos, ainda em Nebula.

**Ambiente:** VS Code (projeto zip). **Pré-requisitos:** Módulo 11 concluído.

## Aulas

1. **Pilha, fila e deque**: `Colecoes.Pilha`, `Fila`, `Deque`: quando cada um ganha (desfazer, fila da partida, duas pontas).
2. **Listas ligadas (conceito)**: nós e `next`; por que nossa lista indexada vence em quase tudo (honestidade de engenharia).
3. **Grafos**: vértices/arestas como lista de listas (adjacências); matriz de adjacência/grade para arenas pequenas.
4. **BFS**: visitar em camadas; caminho mais curto sem pesos.
5. **DFS**: visitar em profundidade; recursiva vs com pilha explícita.
6. **Programação dinâmica (intro)**: da recursão memoizada do módulo 11 para a tabela (degraus, caminhos numa grade).
7. **Filas de prioridade e Dijkstra (opcional)**: `FilaDePrioridade` da stdlib quando a arena "pesa" as arestas.

## Oficina guiada

**Mapa em grade** (em construção): arena como matriz de células; BFS encontra
a rota mínima do ponto A ao B; saída visual em texto (`#` parede, `*` caminho).

## Erros comuns ensinados

- BFS sem marcar visitados (loop infinito no grafo).
- Confundir o mapa (matriz) com o grafo (adjacências): converter explicitamente.
- DFS em grafo cíclico sem controle.
- DP sem definir o estado: a tabela cresce e ninguém sabe o que cada célula significa.

## Big Project (CAPSTONE DE ALGORITMOS) → [Rota autônoma](big-projects.md#m12)

O robô simulado precisa sair da base, coletar elementos e estacionar, em
arenas dadas (e uma secreta). Planejamento com BFS/grafo, execução com a
hierarquia de classes dos módulos 09–10: o ciclo completo da escola num projeto só.

## Revisão espiral

- (M11) Meça quantos nós a BFS visita em cada arena (contador, como no Medidor).
- (M10) A saída vem de `texto()` das classes, não de `falar` espalhado.

## Fechamento

Review + quiz do módulo. **Fim da trilha de CS em Nebula:** todos os
conceitos de programação já foram vistos; o próximo módulo só troca a grafia.
