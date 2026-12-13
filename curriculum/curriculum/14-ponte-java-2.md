# Módulo 14: Ponte para Java II (objetos, herança e coleções)

**Objetivo:** transferir os módulos 05, 06, 08, 09 e 10 (dados, erros e OOP)
para Java e chegar ao estilo de código que a FTC espera.

> Mesma regra do módulo 13: **sem conceito novo de programação**. O que Java
> acrescenta (`private` imposto pelo compilador, `abstract`/`interface`,
> exceções checadas) são **mecanismos que a Nebula já simulava por convenção**:
> `esse.__interno`, método-base que falha com `conferir`, `tentar/capturar`.

**Ambiente:** VS Code (projeto Java). **Pré-requisitos:** Módulo 13 concluído.

## Aulas

1. **Arrays**: a lista de tamanho fixo e tipo único (`int[]`, `double[]`), `.length`; por que `ArrayList` existe.
2. **Classes em Java**: `class Robo { Robo(...) { ... } }`, campos, `this`, construtor com o mesmo nome da classe (módulo 09).
3. **Encapsulamento de verdade**: `private`, getters/setters quando fizer sentido: o que era "convenção da casa" agora o compilador impõe.
4. **Herança**: `extends`, `super(...)`, `@Override` (módulo 10).
5. **Classes abstratas e interfaces**: `abstract`, `interface`: o mecanismo que na Nebula era a convenção do `conferir`.
6. **`HashMap`**: o dicionário do módulo 05 (`put`, `get`, `containsKey`); e a diferença `int` × `Integer`, adiada no módulo 13.
7. **Exceções**: `try/catch`, `throw`, `throws`; o `tentar/capturar` e o `conferir` do módulo 06.
8. **Vários arquivos e pacotes**: uma classe pública por arquivo, `package`, `import`; o equivalente de `modulos/` (módulo 07).

## Oficina guiada

**Traduzir o Robo-objeto**: pegar a classe `Robo` do módulo 09 (em Nebula) e
reescrevê-la em Java puro no VS Code, conceito por conceito, com a tabela de
tradução do [glossário](glossario.md) aberta.

## Erros comuns ensinados

- Chamar método de instância num contexto `static` (e o inverso).
- Esquecer `@Override` (e sobrescrever sem querer um método com assinatura levemente diferente).
- `ArrayList<int>` (tipo primitivo como argumento genérico).
- Capturar `Exception` genérica "para não quebrar" (o `capturar` vazio do módulo 06, versão Java).
- Arquivo `Robo.java` com a classe pública com outro nome.

## Big Project → [Frota em Java](big-projects.md#m14)

A frota do módulo 10 reimplementada em Java puro (base abstrata + 2 subclasses),
compilando e rodando no VS Code. É o **certificado de travessia**: o que
transferiu foi o *pensamento*, não o dialeto.

## Revisão espiral

- (M08) Grave o estado da frota num arquivo e recarregue-o (a API de arquivos em Java).
- (M05) Conte quantos robôs de cada tipo existem usando `HashMap`.

## Fechamento

Review + quiz do módulo. **Fim da ponte:** os módulos 15–16 aplicam tudo ao robô FTC de verdade.
