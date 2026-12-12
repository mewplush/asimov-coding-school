# Módulo 01 — Primeiros programas

**Objetivo:** escrever e rodar os primeiros programas em Nebula, entendendo
saída, comentários, variáveis e tipos básicos.

**Pré-requisitos:** nenhum (módulo de entrada).

## Aulas

1. **O que é programar / por que robôs obedecem código** — sequência de instruções; o ciclo build→test→fail→learn→rebuild.
2. **Primeiro programa** — `falar("...")`, comentários `#`, rodar no editor.
3. **Variáveis** — `declarar nome = valor`, nomear bem (teleporte de `x` proibido: nomes contam história).
4. **Tipos básicos** — `inteiro`, `real`, `texto`, `booleano`, `nulo`; `tipo()` como detector.
5. **Texto e interpolação** — concatenação com `+` e `"${nome} ${a + b}"`.
6. **Entrada de dados** — `entrada()`.

## Oficina guiada

**Boletim do robô** (passo a passo): variáveis de telemetria (nome do robô, bateria, pontos), interpolação no relatório final impresso com `falar`.

## Erros comuns ensinados

- Esquecer aspas num texto (`falar(oi)` → nome não declarado).
- `=` (atribuição) vs `==` (comparação) — prévia do módulo 02.
- Nome com acento/espaço inválido; acentos funcionam nos *valores*, identificadores são ASCII.

## Big Project → [Diário de bordo do robô](big-projects.md#m01)

Programa que coleta (via variáveis fixas ou `entrada()`) nome do robô, bateria
e pontos da partida e imprime um relatório formatado com interpolação.

## Fechamento

Review do módulo + quiz curto (5–8 perguntas).
