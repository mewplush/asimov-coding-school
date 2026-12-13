# Módulo 16: FTC II: Autônomo

**Objetivo:** fazer o robô agir sozinho com precisão: sensores, controle e máquinas de estado,
organizados em subsistemas reutilizáveis.

**Ambiente:** OnBot Java / Android Studio; lógica pura testável no VS Code. **Pré-requisitos:** Módulo 15 concluído.

## Aulas

1. **Autônomo por tempo (e por que é frágil)**: ligar os motores por N segundos; bateria fraca muda tudo. Servir de ponto de partida e de contraexemplo.
2. **Encoders**: `getCurrentPosition`, `RUN_TO_POSITION`, ticks por polegada; unidades e conversão.
3. **IMU e ângulos**: *heading*, giro até um ângulo, normalizar ângulo (o salto entre 359° e 0°).
4. **Controle proporcional (P)**: erro, ganho, saturação (*clamp*), oscilação; PID como introdução (I e D só conceito).
5. **Máquinas de estado**: `enum` de estados + `switch`; o autônomo não bloqueante (o padrão de código de autônomo mais usado em FTC).
6. **Sensores**: distância, cor, toque; limiares, ruído, calibração.
7. **Subsistemas como classes**: `Drivetrain`, `Lift`, `Robot`; o OOP do módulo 10 organizando o código da equipe.

### Para ir além (fora da trilha)

Odometria com rodas passivas, bibliotecas de trajetória (Road Runner, Pedro
Pathing etc.), visão computacional / AprilTags. Cada uma merece um módulo
próprio quando a equipe precisar.

## Oficina guiada

**Autônomo em camadas**: (1) andar por tempo, (2) andar por encoder, (3) girar com IMU,
(4) corrigir com controle P, (5) reescrever como máquina de estados
(`ANDAR → GIRAR → ALINHAR → COLETAR → ESTACIONAR`).

## Erros comuns ensinados

- Ganho P alto demais: o robô oscila em volta do alvo.
- Esquecer de normalizar o ângulo (gira 350° em vez de 10°).
- Estado que nunca termina (falta condição de saída ou *timeout*).
- Máquina de estados com `while` bloqueando (volta ao erro do módulo 15).
- Subsistema que conhece demais do OpMode (acoplamento).

## Big Project (CAPSTONE FINAL) → [Autônomo completo](big-projects.md#m16)

Um autônomo de pontuação completo: máquina de estados, controle P, subsistemas
e telemetria, com a lógica de controle e a máquina de estados testáveis fora do robô.

## Revisão espiral

- (M11) Meça o tempo de ciclo do `loop()` e discuta o que acontece com o controle P se ele for lento.
- (M12) Reaproveite o planejamento do capstone de algoritmos para gerar a sequência de estados do autônomo.

## Fechamento

Review + quiz do módulo. **Fim da trilha.**
