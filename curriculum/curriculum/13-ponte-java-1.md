# Módulo 13: Ponte para Java I (a mesma programação, outra grafia)

**Objetivo:** transferir os módulos 01–06 e 11 para a linguagem da FTC: **Java**.

> **Regra desta ponte: nenhum conceito de programação novo.** Tudo o que
> aparece aqui já foi aprendido em Nebula, em português; mudam só a grafia e
> o compilador. Onde Java exige algo que a Nebula não tinha (a moldura do
> programa, `static`, tipo obrigatório), a aula **liga explicitamente a algo
> já conhecido** e adia o resto para quando for preciso.

**Ambiente:** VS Code com JDK e extensão Java.
**Pré-requisitos:** Módulo 12 concluído (o professor pode liberar a ponte antes de M11–M12 para equipes com pressa).

## Aulas

1. **Galeria de erros do Java (só leitura, antes de escrever uma linha)**: os 4–5 erros que todo aluno vai ver (`;` faltando, tipo incompatível, `cannot find symbol`, `String` com `==`, `class` com outro nome), com a mensagem do `javac` anotada. As mensagens vêm em **inglês**: vocabulário mínimo de ~10 palavras. Cumpre a regra 2 da trilha.
2. **Ler Java lado a lado**: o Diário de bordo (M01) e o Sistema de alerta (M02) já escritos, em duas colunas Nebula | Java. O aluno só **lê** e marca cada peça com o equivalente que já conhece. Sem escrever nada ainda.
3. **Preparar o ambiente**: instalar o JDK e a extensão Java do VS Code; compilar e rodar um arquivo (o equivalente de `neb run` do módulo 07).
4. **Primeiro programa: a moldura e `System.out.println`**: a moldura `class Main { public static void main(String[] args) { ... } }` é apresentada como **o ponto de entrada**, o `app.neb` do Java: escrevemos dentro dela e copiamos a casca. Cada palavra da moldura é explicada **quando for necessária** (`static` na aula 8, `public`/`private` no módulo 14, `String[] args` só quando um programa receber argumentos). Dentro dela: `falar("oi")` vira `System.out.println("oi");`.
5. **Tipos anotados, agora obrigatórios**: o `declarar n: inteiro = 0` do módulo 04 vira `int n = 0;`; `inteiro`/`real`/`texto`/`booleano` viram `int`/`double`/`String`/`boolean`; divisão inteira (`7 / 2` é `3`).
6. **Decisões**: `if/else`, `&&`, `||`, `!` (módulo 02 em outra grafia).
7. **Loops**: `while`, `for` clássico e `for-each` (módulo 03).
8. **Métodos**: `static int dobro(int x) { ... }`, `return`. `static` aqui é só "como as funções soltas da Nebula, que não pertencem a nenhum objeto"; o `usando` some e a assinatura fica na cara (módulo 04).
9. **Strings e `.equals`**: `String` com maiúscula; comparar texto com `.equals`, não `==`.
10. **`ArrayList`**: a lista da Nebula, com o tipo dos elementos entre `<>` (a mesma anotação de tipo, agora na lista): `add`, `get`, `size`. Por enquanto só `Integer`/`Double`/`String`; a diferença para `int`/`double` fica para o módulo 14.

## Oficina guiada

**Traduzir o Diário de bordo e o Sistema de alerta** (módulos 01–02): reescrever
os dois em Java puro, com a tabela de tradução do [glossário](glossario.md)
aberta, conceito por conceito. (Primeiro leu na aula 2; agora escreve.)

## Erros comuns ensinados (os clássicos da travessia)

Todos já apareceram na galeria da aula 1:

- Esquecer `;` no fim da linha (o compilador Java é menos gentil que a Nebula).
- Esquecer `static` onde precisa (ou pôr onde não precisa).
- Confundir `String` (maiúsculo) com `string`; comparar texto com `==`.
- Misturar hábito Nebula: `faca`, `entao`, `fim` não existem em Java.
- Divisão inteira inesperada (`7 / 2` é `3`).

## Big Project → [Telemetria em Java](big-projects.md#m13)

O Extrator de telemetria (módulo 03) reescrito em Java puro, com `ArrayList`,
loops e métodos.

## Revisão espiral

- (M06) Trate o índice fora da lista com `if` e mensagem boa, como no Validador robusto.
- (M04) Reescreva a recursão do fatorial em Java.

## Fechamento

Review + quiz do módulo.
