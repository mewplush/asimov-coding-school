# Módulo 04: Funções

**Objetivo:** decompor problemas em funções com parâmetros, retorno e escopo claro.

**Ambiente:** editor web. **Pré-requisitos:** Módulos 01–03.

## Aulas

1. **Por que funções**: "uma função por tarefa do robô"; não repetir código.
2. **Declarar e chamar**: `funcao nome usando (a, b)`; chamar e usar o resultado.
3. **Parâmetros x argumentos**: ordem importa; argumentos nomeados não existem: posição é contrato; valor padrão (`final: texto = "grande"`).
4. **Retorno**: `retornar`, funções sem retorno devolvem `nulo`.
5. **Tipos anotados**: `declarar n: inteiro = 0`, `funcao dobro usando (x: inteiro) -> inteiro`; o que o checker cobra quando o tipo não bate. Na Nebula a anotação é opcional; **em Java ela é obrigatória** (módulo 13), então é aqui que o aluno ganha o hábito, em português.
6. **Escopo**: variável local vs global; `declarar` dentro da função não vaza; sombreamento.
7. **Composição**: funções que chamam funções; programa principal enxuto.
8. **Retornar vários valores**: tuplas (`"a", "b"` viram lista) e desempacotamento (movido do módulo 03: só faz sentido com funções).
9. **Recursão: primeiro contato**: uma função que chama a si mesma, caso base e passo (contagem regressiva, fatorial). Só o conceito: a análise de custo e a memoização ficam para o módulo 11.

### Trilha extra (opcional, para quem quer ir além)

- **Variádicos**: `...resto` e `nome: ...Tipo`: coletar N valores em lista.
- **Funções como valores**: `mapear`/`filtrar` com lambdas `funcao(x) => ...`.

## Oficina guiada

**Biblioteca de manobras** (em construção): funções `avancar(passos)`,
`contarPontos(...)`, `classificar(desempenho)` reutilizadas no programa
principal: o aluno sente a reutilização na prática.

## Erros comuns ensinados

- Esquecer o `retornar` (função devolve `nulo` silenciosamente).
- Confundir parâmetro com variável global de mesmo nome.
- Ordem de argumentos trocada (checker pega com tipos diferentes).
- Anotar o tipo errado (`-> inteiro` devolvendo `texto`) e ler a mensagem do checker.
- Recursão sem caso base (prévia: o módulo 11 aprofunda).

## Big Project → [Biblioteca de manobras](big-projects.md#m04)

Um arquivo organizado em duas seções: **biblioteca** (funções próprias, cada
uma com docstring em comentário `#` acima da definição) e **programa
principal**. Exercita composição, escopo, tipos anotados e retorno múltiplo. No módulo 07 o
aluno separa as duas seções em arquivos de verdade.

## Revisão espiral

- (M03) Extraia a lógica do Extrator de telemetria em duas funções: `somar(lista)` e `media(lista)`.
- (M02) Transforme a cadeia `se` do Sistema de alerta numa função `classificar(leitura)`.

## Fechamento

Review + quiz do módulo.
