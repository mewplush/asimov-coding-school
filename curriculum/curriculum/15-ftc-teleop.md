# Módulo 15: FTC I: TeleOp

**Objetivo:** escrever o primeiro OpMode de verdade: ler o gamepad, comandar motores
e mostrar telemetria, com a tração mecanum no centro.

**Ambiente:** OnBot Java (teste rápido no Driver Station) e Android Studio (OpMode real); a lógica pura roda no VS Code.
**Pré-requisitos:** Módulo 14 concluído (herança e interfaces em Java).

> Os nomes do SDK (`OpMode`, `hardwareMap`, `DcMotor`...) seguem o SDK da FTC
> da temporada corrente: confira na documentação oficial antes de publicar as
> lições.

## Aulas

1. **O caminho oficial da FTC**: Blocks → **OnBot Java** → Android Studio. O OnBot Java é o degrau de teste rápido (roda direto do Driver Station, sem montar projeto); o Android Studio é onde o projeto real vive (SDK, configuração de hardware). A Nebula foi o degrau zero; aqui você sobe os dois degraus oficiais. Robot Controller, Driver Station e o que cada um faz.
2. **Anatomia de um OpMode**: `OpMode` (`init`, `init_loop`, `start`, `loop`, `stop`) vs `LinearOpMode` (`runOpMode`, `waitForStart`, `opModeIsActive`); `@TeleOp` e `@Autonomous`. É a herança do módulo 10 em ação.
3. **`hardwareMap` e configuração**: `DcMotor`, `Servo`; nomes do hardware config; `setDirection`, `setPower`.
4. **Gamepad**: sticks e botões; o eixo Y invertido (cima é negativo); *deadzone*.
5. **Tração mecanum**: vetor de entrada (frente, lateral, giro) → quatro potências; normalização para que nenhuma passe de 1.0.
6. **Telemetria**: `telemetry.addData` / `telemetry.update`: o Diário de bordo do módulo 01 agora ao vivo.
7. **O loop não pode bloquear**: o `loop()` roda centenas de vezes por segundo; nada de `sleep` dentro dele; medir o tempo de ciclo.
8. **Separar lógica de hardware**: a matemática mecanum numa classe pura (`MecanumMath`), sem `DcMotor`, testável no VS Code sem robô.

## Oficina guiada

**TeleOp mecanum em passos**: (1) mover um motor com o stick, (2) quatro
motores, (3) mecanum com deadzone, (4) telemetria de potências, (5) botão de
"modo precisão" que reduz a velocidade. O mesmo código roda no OnBot Java.

## Erros comuns ensinados

- Motor invertido num lado (o robô gira em vez de andar): `setDirection`.
- Eixo Y do stick invertido.
- `Thread.sleep` ou `while` dentro do `loop()` travando o robô (e o gamepad).
- Nome do hardware no código diferente do hardware config.
- Potência fora de `[-1, 1]` (esquecer de normalizar).

## Big Project → [TeleOp mecanum](big-projects.md#m15)

Um TeleOp completo com tração mecanum, deadzone, modo precisão e telemetria,
com a matemática isolada em `MecanumMath` para poder ser testada sem robô.

## Revisão espiral

- (M10/M14) O OpMode herda de uma classe do SDK e sobrescreve o ciclo de vida; explique o que cada método sobrescrito faz.
- (M06) Teste `MecanumMath` com casos de borda: tudo zero, só giro, entrada máxima.

## Fechamento

Review + quiz do módulo.
