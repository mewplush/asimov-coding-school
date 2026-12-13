# Módulo 09: Classes e objetos

**Objetivo:** modelar entidades do robô como classes com estado e comportamento.

**Ambiente:** VS Code (projeto zip com `app.neb`). **Pré-requisitos:** Módulos 01–08.

## Aulas

1. **Classes vs objetos**: a planta vs o robô construído; `classe Robo`.
2. **`construtor(esse, ...)`**: inicializar estado; `esse` implícito nos métodos.
3. **Métodos e campos**: `esse.posicao`, `esse.bateria`; ler/escrever campo é `esse.campo`.
4. **Método especial de texto**: `funcao texto usando (esse) -> texto`: converter objeto em texto com `falar()` e `"${robo}"`.
5. **Tipos anotados em campos**: `: inteiro`, `: texto`... a mesma anotação do módulo 04, agora nos campos, e o que ela cobra na chamada.
6. **Composição**: um `Robo` que *tem* sensores (objetos dentro de objetos).
7. **Uma classe, um módulo**: `modulos/robo.neb` importada pelo `app.neb` (módulo 07 aplicado a classes).

## Oficina guiada

**Robô-objeto** (em construção): classe `Robo` com posição, bateria e motores;
métodos `avancar`, `virar`, `status`; o programa principal dirige dois robôs
diferentes com a mesma classe.

## Erros comuns ensinados

- Esquecer `esse.` no campo (vira variável nova: e o LSP aponta).
- Método que lê campo sem passar pelo `esse.` do objeto certo.
- Esperar que dois objetos dividam estado (são instâncias separadas!).

## Big Project → [Robo-objeto simulado](big-projects.md#m09)

Mini-simulador orientado a objetos: classe `Robo` completa (estado, sensores
simulados, movimento com gasto de bateria) dirigida por um roteiro de comandos.
Entregue como **zip de projeto** com `app.neb` na raiz.

## Revisão espiral

- (M06) O construtor valida bateria e posição com `conferir` e mensagens boas.
- (M05) Guarde o histórico de movimentos do robô num dicionário e imprima um resumo.

## Fechamento

Review + quiz do módulo.
