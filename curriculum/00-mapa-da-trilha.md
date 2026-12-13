# Mapa da trilha

Ritmo de cada módulo: **Aulas** (conceito) → **Oficina** (projeto guiado) →
**Big Project** (entrega) → **Revisão espiral + Quiz**.

O aluno anda no próprio ritmo (sem datas). **Passar nos critérios `[auto]` do
Big Project (validador) desbloqueia o próximo módulo.** Os critérios `[prof]`
recebem feedback assíncrono do professor: não travam o avanço, mas o professor
pode marcar "pedir revisão" e a pendência aparece no painel do aluno.
Revisitar qualquer lição é sempre livre.

## As quatro fases

| Fase | Módulos | Ambiente | Ideia |
|---|---|---|---|
| 1. Fundamentos | 01–06 | Editor web, Nebula | Os conceitos de programação, com erro legível e resultado na hora |
| 2. Ambiente real | 07–12 | VS Code, Nebula | Projeto em arquivos, git, dados reais, OOP, algoritmos e grafos, **tudo em português** |
| 3. Java | 13–14 | VS Code, Java | A mesma programação, outra grafia: nenhum conceito novo |
| 4. FTC | 15–16 | OnBot Java / Android Studio | OpMode, hardware, TeleOp, autônomo |

| # | Módulo | Tema central | Big Project |
|---|--------|--------------|-------------|
| 01 | [Primeiros programas](01-primeiros-programas.md) | `falar`, variáveis, tipos, `texto()` | Diário de bordo do robô |
| 02 | [Decisões](02-decisoes.md) | `se/senão`, comparações, lógica | Sistema de alerta da arena |
| 03 | [Loops e listas](03-loops-e-listas.md) | `enquanto`, `para cada`, listas, `faixa` | Extrator de telemetria |
| 04 | [Funções](04-funcoes.md) | `funcao`, parâmetros, retorno, tipos anotados, escopo, 1º contato com recursão | Biblioteca de manobras |
| 05 | [Dados](05-dados.md) | textos, dicts, conjuntos, stdlib, JSON como texto | Inventário de peças |
| 06 | [Erros e depuração](06-erros-e-depuracao.md) | mensagens, `tentar/capturar`, `conferir`, testes | Validador robusto |
| 07 | [Transição para o VS Code](07-transicao-vscode.md) | `app.neb`, `modulos/`, zip, git básico | Kit de ferramentas do time |
| 08 | [Arquivos, JSON e regex](08-arquivos-json-regex.md) | ler/gravar arquivos, JSON em disco, expressões regulares | Analisador de logs de partida |
| 09 | [Classes e objetos](09-classes-e-objetos.md) | `classe`, `construtor(esse)`, métodos, campos | Robo-objeto simulado |
| 10 | [OOP](10-oop.md) | herança (`extende`), encapsulamento, polimorfismo, abstração | Frota de robôs |
| 11 | [Algoritmos](11-algoritmos.md) | busca, ordenação, recursão, Big O | Medidor de algoritmos |
| 12 | [Estruturas e grafos](12-estruturas-e-grafos.md) | pilha/fila/deque, grafos, BFS/DFS, DP | Rota autônoma (capstone de algoritmos) |
| 13 | [Ponte para Java I](13-ponte-java-1.md) | sintaxe, tipos obrigatórios, decisões, loops, métodos, `ArrayList` | Telemetria em Java |
| 14 | [Ponte para Java II](14-ponte-java-2.md) | arrays, classes, herança, interfaces, `HashMap`, exceções | Frota em Java |
| 15 | [FTC I: TeleOp](15-ftc-teleop.md) | OpMode, `hardwareMap`, gamepad, mecanum | TeleOp mecanum |
| 16 | [FTC II: Autônomo](16-ftc-autonomo.md) | encoders, IMU, controle P/PID, máquinas de estado, subsistemas | Autônomo completo (capstone final) |

> **Objetivo final: Java na FTC.** A Nebula é o andaime: português, roda na
> hora, erro legível. **Todos os conceitos, inclusive os difíceis (OOP,
> algoritmos, grafos), são aprendidos em Nebula, em português.** Só depois a
> ponte (M13–M14) troca a grafia para Java, sem ensinar conceito novo; e os
> módulos de FTC (M15–M16) já são em Java.

Detalhes de cada Big Project em [big-projects.md](big-projects.md).
Termos em [glossario.md](glossario.md).
O que mudou nesta revisão e o que falta confirmar: [CHANGELOG.md](CHANGELOG.md).

## Base comparada (o que tomamos de outras trilhas)

| Referência | O que tomamos dela | Como aparece aqui |
|---|---|---|
| **freeCodeCamp** (Python) | Ritmo por módulo: conceito → oficina → lab → revisão → quiz | Cada módulo: aulas → oficina → Big Project verificável → revisão espiral + quiz |
| **CS50P** (Harvard) | Ordem: funções/variáveis → condicionais → loops → exceções → bibliotecas → testes → arquivos → regex → OOP → projeto final | Exceções e testes no M06; stdlib no M05; módulos próprios no M07; arquivos e regex no M08; OOP em M09–M10; projeto final em todo módulo + capstones M12 e M16 |
| **FTC Docs** (oficial) | Progressão Blocks → OnBot Java → Android Studio/OpMode | Nebula é o degrau zero; Java em M13–M14; M15 apresenta o caminho oficial e escreve OpModes (OnBot Java primeiro, depois Android Studio) |
| **Code.org** (Hour of Code / CS Principles) | Espinha: sequências → eventos → loops → condicionais → funções → dados | M01–M05 cobrem os cinco conceitos no navegador, antes de qualquer IDE |

> Os nomes, números e a ordem exata dessas referências **não foram reverificados
> nesta revisão**: confira nas fontes antes de citá-los externamente.

## Regras de ouro da trilha

1. Um conceito novo por lição: nunca dois ao mesmo tempo.
2. Todo erro de compilador aparece antes numa aula de "erro comum".
3. Nenhuma lição termina sem o aluno **rodar** algo e ver o resultado.
4. O Big Project de cada módulo mistura tudo que o módulo ensinou.
5. Sem ranking: celebramos esforço e progresso pessoal (badges).
6. **Nada fica para trás:** todo módulo a partir do 02 fecha com uma *revisão
   espiral* (2–3 mini-desafios com conteúdo de módulos anteriores).
7. **Java não ensina conceito de programação novo:** todo conceito é
   aprendido antes em Nebula, em português; os módulos da ponte (M13–M14) só
   trocam a grafia e ligam cada novidade de Java ao que o aluno já conhece
   (por exemplo: `main` = `app.neb`, `int n` = `declarar n: inteiro`,
   `private` = `esse.__interno`). Se uma aula de Java precisa de um conceito
   novo, ele volta para a Nebula antes.

## Sugestão de uso com a temporada FTC (opcional)

A trilha não tem datas, mas uma equipe pode mapear: M01–M06 na entressafra,
M07–M10 até o kickoff, M13–M14 nas primeiras semanas de temporada e M15–M16
antes dos primeiros torneios. Equipes com pressa podem liberar a ponte
(M13–M14) logo depois de M10 e deixar algoritmos e grafos (M11–M12) para depois.
