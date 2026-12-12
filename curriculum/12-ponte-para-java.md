# Módulo 12 — Ponte para o Java

**Objetivo:** transferir tudo que foi aprendido em Nebula para a linguagem da
FTC de verdade: **Java**. Os conceitos são os mesmos; a sintaxe, não — e este
módulo assume isso sem enrolação.

> A Nebula foi o andaime: português, roda na hora, erro legível. O robô FTC
> roda Java (Android Studio, OpMode). Daqui pra frente, Java é a casa.

**Pré-requisitos:** Módulo 09 (VS Code) concluído; Módulo 08 (OOP) entregue.

## Aulas

1. **O mesmo programa, outra língua** — `falar("oi")` vira `System.out.println("oi");`: ponto e vírgula, chaves, maiúsculas importam.
2. **Tipos de verdade** — `int`, `double`, `boolean`, `String`; `inteiro`/`texto` da Nebula não existem aqui. Tipo é obrigatório e estático.
3. **Decisões e loops em Java** — `if/else`, `while`, `for` clássico e `for-each`; mesmo raciocínio do módulo 02/03, outra grafia.
4. **Métodos** — `static int dobro(int x) { ... }`, retorno explícito, `return` — o "usando" some, a assinatura fica na cara.
5. **Classes em Java** — `class Robo { Robo(...) { ... } }`, campos, `this`, construtor com o mesmo nome da classe; getters/setters quando fizer sentido.
6. **Coleções Java** — `ArrayList`, `HashMap`: os mesmos dicts/listas com outro nome e métodos (`add`, `size`, `get`).
7. **O caminho oficial da FTC** — Blocks → **OnBot Java** → Android Studio: o OnBot Java é o degrau de teste rápido (roda direto do Driver Station, ótimo pra testar um trecho sem montar projeto); o Android Studio é onde o OpMode real vive (SDK, hardware config). A Nebula ocupou o degrau zero — agora você sobe os dois degraus oficiais.

## Oficina guiada

**Traduzir o Robo-objeto**: pegar a classe `Robo` do módulo 07 (em Nebula) e
reescrevê-la em Java puro no VS Code, lado a lado — conceito por conceito,
com a tabela de tradução aberta.

## Erros comuns ensinados (os clássicos da travessia)

- Esquecer `;` no fim da linha (o compilador Java é menos gentil que a Nebula).
- Esquecer `static` onde precisa (ou pôr onde não precisa).
- Confundir `String` (maiúsculo) com `string` — e `==` de texto (usar `.equals`).
- Misturar hábito Nebula: `faca`, `entao`, `fim` não existem em Java.

## Big Project → [Robo em Java](big-projects.md#m12)

A frota do módulo 08 reimplementada em Java puro (3 classes), compilando e
rodando no VS Code — entregue como zip de projeto Java. Bônus honesto: antes de
entregar, rode a mesma lógica num OpMode de teste via **OnBot Java** no Driver
Station — é assim que a FTC testa rápido no dia a dia. É o certificado de
travessia: daqui em diante, a trilha avançada (módulos 10–11) continua **em Java**.
