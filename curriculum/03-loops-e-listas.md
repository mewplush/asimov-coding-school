# Módulo 03: Loops e listas

**Objetivo:** repetir ações com `enquanto` e `para cada`, e guardar coleções em listas.

**Ambiente:** editor web. **Pré-requisitos:** Módulos 01–02.

## Aulas

1. **Listas**: literal `[1, 2, 3]`, índices (começa em 0), `tamanho()`, acesso e atribuição por índice.
2. **Métodos de lista**: `colocar`, `estourar()`, `contem`, `procurar`.
3. **Fatiar**: `fatiar()`/`subtexto` em listas e textos.
4. **`enquanto ... faca`**: condição, corpo, e o erro clássico do loop infinito (saída com `parar`, pular com `continuar`).
5. **`para cada x em lista faca`**: iterar sem índice; acumuladores (somar, contar, filtrar manualmente).
6. **`faixa(inicio, fim, passo)`** e contagens com passo.
7. **Valores que agem como falso**: `0`, `""`, `nulo` e lista vazia numa condição (volta ao módulo 02 com listas na mão).

## Oficina guiada

**Extrator de telemetria** (passo a passo): recebe uma lista de leituras de
sensor (números crus), separa válidas de inválidas, imprime resumo
(mínimo, máximo, média) com loops e acumuladores.

## Erros comuns ensinados

- Loop infinito: condição nunca muda dentro do corpo.
- Índice fora da lista (`lista[99]`): mensagem e como evitar com `tamanho()`.
- Modificar a lista enquanto itera sobre ela.

## Big Project → [Extrator de telemetria](big-projects.md#m03)

Versão completa e autônoma da oficina: lista de leituras entra, relatório
estatístico sai, usando loops, listas e acumuladores, sem funções ainda.

## Revisão espiral

- (M02) Classifique cada leitura da lista como OK/ATENCAO/CRITICO usando a cadeia `se` do Sistema de alerta.
- (M01) Imprima o relatório final com interpolação, incluindo o `tipo()` de cada estatística.

## Fechamento

Review + quiz do módulo.
