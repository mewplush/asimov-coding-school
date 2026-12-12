# Módulo 02 — Decisões

**Objetivo:** o programa passa a *escolher* caminhos com `se/senão` e lógica booleana.

**Pré-requisitos:** Módulo 01.

## Aulas

1. **Booleanos** — `verdadeiro`/`falso`, `tipo()` de novo, valores que "agem como falso" (`0`, `""`, `nulo`, lista vazia).
2. **Comparações** — `<`, `>`, `<=`, `>=`, `==`, `!=` em inteiros, textos e reais.
3. **`se` / `senão se` / `senão`** — blocos com `fim`, indentação como estrutura.
4. **Lógica** — `e`, `ou`, `nao`; curto-circuito (por que `x != 0 e 10 / x > 1` é seguro).
5. **Decisões encadeadas e casos** — cadeias `se` longas legíveis; quando usar função auxiliar (prévia do módulo 04).

## Oficina guiada

**Calculadora de pontuação FTC** (passo a passo): recebe pontos por elemento e
classifica a aliança (perdeu/ganhou, faixas de desempenho).

## Erros comuns ensinados

- `se x = 5` (atribuição no lugar de comparação).
- Esquecer o `fim` — e ler a mensagem de erro que aponta a linha.
- Condição sempre verdadeira/falsa por engano de limites (`>` vs `>=`).

## Big Project → [Sistema de alerta da arena](big-projects.md#m02)

Programa que lê leituras de sensores (fixas ou via `entrada()`) e classifica o
estado do robô com mensagens priorizadas (OK / atenção / crítico).

## Fechamento

Review + quiz do módulo.
