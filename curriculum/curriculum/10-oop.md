# Módulo 10: OOP (herança, encapsulamento, polimorfismo e abstração)

**Objetivo:** reutilizar e especializar classes como times reais fazem com subsistemas do robô.

**Ambiente:** VS Code. **Pré-requisitos:** Módulo 09 concluído.

## Aulas

1. **Herança**: `classe RoboBase`, `classe RoboTracao extende RoboBase`: o que sobe de graça e o que se especializa.
2. **Sobrescrever métodos**: polimorfismo na prática: mesmo chamado, comportamentos diferentes (`texto()` de cada subclasse).
3. **Encapsulamento**: campos internos (`esse.__internos`), expor só o necessário via métodos; convenção de "privado com dois underscores" é convenção da casa, não muralha.
4. **Abstração**: interface mínima: o que o resto do programa precisa saber do objeto (e nada mais). Na Nebula, uma **base abstrata** é uma convenção: o método da base falha com `conferir falso usando "Erro de Valor" detalhes "sobrescreva este metodo"`, e cada subclasse é obrigada a sobrescrevê-lo.
5. **A herança que você vai usar na FTC**: um OpMode *é uma subclasse* de uma classe do SDK (`extends OpMode`). Esta aula é só o gancho: o mecanismo é o mesmo, a sintaxe vem nos módulos 14 e 15.

## Oficina guiada

**Frota de robôs** (em construção): base comum + dois tipos de robô
(tração mecanum e tanque) com o mesmo protocolo externo e `texto()` próprio.

## Erros comuns ensinados

- Herança quando composição servia ("é um" vs "tem um").
- Método sobrescrito que não chama o comportamento da base quando devia.
- Vazar detalhe interno pela API pública e quebrar todo mundo depois.
- Esquecer de sobrescrever o método abstrato e só descobrir em execução.

## Big Project → [Frota de robôs](big-projects.md#m10)

Sistema com base abstrata + subclasses, uso polimórfico num roteiro só e
encapsulamento consistente. É a classe-base **desta frota** que será
reescrita em Java no módulo 14.

## Revisão espiral

- (M09) Mude a composição de sensores do `Robo` para que a subclasse troque o tipo de sensor sem mexer na base.
- (M08) Salve o estado da frota em JSON e recarregue-o.

## Fechamento

Review + quiz do módulo. Segue a trilha de algoritmos e estruturas, ainda em Nebula (módulos 11–12).
