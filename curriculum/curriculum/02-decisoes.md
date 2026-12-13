# Módulo 02: Decisões

**Objetivo:** o programa passa a *escolher* caminhos com `se/senão` e lógica booleana.

**Ambiente:** editor web. **Pré-requisitos:** Módulo 01.

## Aulas

1. **Booleanos**: `verdadeiro`/`falso`, `tipo()` de novo, o resultado de uma comparação é um booleano.
2. **Comparações**: `<`, `>`, `<=`, `>=`, `==`, `!=` em inteiros, textos e reais.
3. **`se` / `senão se` / `senão`**: blocos com `fim`, indentação como estrutura.
4. **Lógica**: `e`, `ou`, `nao` e tabelas-verdade pequenas.
5. **Curto-circuito**: por que `x != 0 e 10 / x > 1` é seguro e a ordem dos operandos importa.
6. **Decisões encadeadas legíveis**: cadeias `se` longas sem virar bagunça; quando extrair uma função auxiliar (prévia do módulo 04).

> "Valores que agem como falso" (`0`, `""`, `nulo`, lista vazia) ficam para o
> módulo 03, quando o aluno já conhece listas.

## Oficina guiada

**Calculadora de pontuação FTC** (passo a passo): recebe pontos por elemento e
classifica a aliança (perdeu/ganhou, faixas de desempenho).

## Erros comuns ensinados

- `se x = 5` (atribuição no lugar de comparação).
- Esquecer o `fim`: e ler a mensagem de erro que aponta a linha.
- Condição sempre verdadeira/falsa por engano de limites (`>` vs `>=`).

## Big Project → [Sistema de alerta da arena](big-projects.md#m02)

Programa que lê leituras de sensores (fixas ou via `entrada()`) e classifica o
estado do robô com mensagens priorizadas (OK / atenção / crítico).

## Revisão espiral

- (M01) Reescreva o relatório do Diário de bordo usando interpolação em vez de `+`.
- (M01) Que `tipo()` tem `10 / 4`? E `"10" + "4"`? Preveja antes de rodar.

## Fechamento

Review + quiz do módulo.
