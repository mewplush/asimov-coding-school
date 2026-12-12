# Módulo 08 — OOP (herança, encapsulamento e polimorfismo)

**Objetivo:** reutilizar e especializar classes como times reais fazem com subsistemas do robô.

**Pré-requisitos:** Módulo 07 concluído (Big Project entregue).

## Aulas

1. **Herança** — `classe RoboBase`, `classe RoboTracao extende RoboBase`: o que sobe de graça e o que se especializa.
2. **Sobrescrever métodos** — polimorfismo na prática: mesmo chamado, comportamentos diferentes (`texto()` de cada subclasse).
3. **Encapsulamento** — campos internos (`esse.__internos`), expor só o necessário via métodos; convenção de "privado com dois underscores" é convenção da casa, não muralha.
4. **Abstração** — interface mínima: o que o resto do programa precisa saber do objeto (e nada mais).

## Oficina guiada

**Frota de robôs** (em construção): base comum + dois tipos de robô
(traçao mecanum e tanque) com o mesmo protocolo externo e `texto()` próprio.

## Erros comuns ensinados

- Herança quando composição servia ("é um" vs "tem um").
- Método sobrescrito que não chama o comportamento da base quando devia.
- Vazar detalhe interno pela API pública e quebrar todo mundo depois.

## Big Project → [Frota de robôs](big-projects.md#m08)

Sistema com base + subclasses, uso polimórfico num roteiro só, e encapsulamento
consistente — **primeiro projeto entregue como `.zip` rodando `app.neb`**
(ver módulo 09; a entrega deste projeto já usa o novo fluxo).
