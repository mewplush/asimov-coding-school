# Módulo 03 — Loops e listas

**Objetivo:** repetir ações com `enquanto` e `para cada`, e guardar coleções em listas.

**Pré-requisitos:** Módulos 01–02.

## Aulas

1. **Listas** — literal `[1, 2, 3]`, índices (começa em 0), `tamanho()`, acesso e atribuição por índice.
2. **Métodos de lista** — `colocar`, `estourar()`, `contem`, `procurar`, fatiar com `fatiar()`/`subtexto`.
3. **`enquanto ... faca`** — condição, corpo, e o erro clássico do loop infinito (break com `parar`).
4. **`para cada x em lista faca`** — iterar sem índice; acumuladores (somar, contar, filtrar manualmente).
5. **`faixa(inicio, fim, passo)`** e contagens com passo.
6. **Tuplas** — `"a", "b"` viram lista; desempacotamento múltiplo de retorno.

## Oficina guiada

**Extrator de telemetria** (passo a passo): recebe uma lista de leituras de
sensor (números crus), separa válidas de inválidas, imprime resumo
(mínimos, máximos, média) com loops e acumuladores.

## Erros comuns ensinados

- Loop infinito: condição nunca muda dentro do corpo.
- Índice fora da lista (`lista[99]`) — mensagem e como evitar com `tamanho()`.
- Modificar a lista enquanto itera sobre ela.

## Big Project → [Extrator de telemetria](big-projects.md#m03)

Versão completa e autônoma da oficina: lista de leituras entra, relatório
estatístico sai — usando loops, listas e acumuladores, sem funções ainda.

## Fechamento

Review + quiz do módulo.
