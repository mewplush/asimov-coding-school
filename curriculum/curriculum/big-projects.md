# Big Projects: um por módulo

Cada módulo termina com um projeto que representa **tudo** que foi aprendido
nele. O aluno envia (código no editor web nos módulos 01–06; **zip de projeto**
nos módulos 07–12: `app.neb` na raiz em Nebula; projeto Java nos módulos
13–16), o validador roda e compara a saída com a esperada, e o professor recebe
tudo no painel com feedback.

## Regras gerais

- Enunciado com critérios visíveis; pelo menos um cenário de teste oculto.
- Cada critério é marcado **`[auto]`** (verificado pelo validador) ou **`[prof]`** (rubrica do professor).
- **`[auto]`**: exit 0 e saída idêntica (só normaliza fim de linha), incluindo os cenários ocultos. Passar em todos os `[auto]` desbloqueia o próximo módulo.
- **`[prof]`**: legibilidade, nomes, ausência de duplicação, uso intencional dos conceitos do módulo. Feedback assíncrono; o professor pode "pedir revisão", que não trava o avanço mas fica visível no painel.
- Pode refazer/enviar quantas vezes quiser antes do "avaliado".
- A partir do módulo 02, o fechamento inclui **revisão espiral**; o professor pode olhar se o Big Project reaproveita o que veio antes.

---

## M01: Diário de bordo do robô {#m01}

Programa que monta um relatório da partida a partir de variáveis:
nome do robô, bateria inicial/final, elementos coletados e pontos.
**Critérios:** `[auto]` relatório idêntico ao esperado; `[prof]` interpolação correta, tipos certos, nomes que contam história.

## M02: Sistema de alerta da arena {#m02}

Leituras de sensor fixas (ou via `entrada()`) classificam o estado:
`OK` / `ATENCAO` / `CRITICO`, com prioridade (crítico sobrepõe tudo).
**Critérios:** `[auto]` classificação correta nos limites (cenário oculto nos limites exatos); `[prof]` cadeia `se` legível, lógica `e`/`ou` sem redundância.

## M03: Extrator de telemetria {#m03}

Lista de leituras brutas (com lixo: negativos e zeros) → relatório com
válidas contadas, soma, média, mínimo e máximo: só com loops e listas.
**Critérios:** `[auto]` estatísticas corretas; zero/negativos fora; `[prof]` acumuladores claros.

## M04: Biblioteca de manobras {#m04}

Um arquivo em duas seções (**biblioteca** de funções próprias documentadas
por comentário acima de cada definição + **programa principal**): comandos do
robô reutilizáveis, parâmetros com padrão onde fizer sentido, pelo menos uma
função que retorna mais de um valor.
**Critérios:** `[auto]` saída idêntica; `[prof]` composição e escopo limpos, docstrings úteis, nada repetido.

## M05: Inventário de peças {#m05}

Estoque do time em memória: dicionário peça→quantidade, conjunto de peças em
falta, contador de usos, ida e volta em JSON-texto (`Json.texto_de`/`analisar`).
**Critérios:** `[auto]` relatório e JSON corretos; `[prof]` dict/conjunto usados com intenção.

## M06: Validador robusto {#m06}

Validador de código de peça que **nunca** quebra feio: entrada inválida vira
erro tratado com mensagem útil (`tentar/capturar` + `conferir ... detalhes`),
suíte de casos de borda documentada em comentários.
**Critérios:** `[auto]` zero crashes nos casos-limite (inclusive os ocultos); `[prof]` mensagens de erro com contexto, nenhum `capturar` vazio.

## M07: Kit de ferramentas do time {#m07}

Projeto **novo** em VS Code: `app.neb` + no mínimo dois módulos em `modulos/`
(por exemplo telemetria, inventário, validação), reaproveitando lógica dos
módulos 03–06. **Critérios:** `[auto]` roda via `app.neb`, saída idêntica, imports locais resolvidos;
`[prof]` `neb fmt` limpo, zero diagnósticos do LSP, histórico git com pelo menos 5 commits e mensagens que explicam o porquê.

## M08: Analisador de logs de partida {#m08}

Lê um log (`dados/partida.log`), extrai eventos com regex, resume em
dicts/contadores, tolera linhas corrompidas e grava um relatório JSON.
**Critérios:** `[auto]` relatório idêntico em dois logs (um oculto, com linhas
quebradas); arquivo ausente vira erro tratado; `[prof]` regex legíveis e comentadas, leitura/extração/relatório em módulos separados.

## M09: Robo-objeto simulado {#m09}

Classe `Robo` completa em `modulos/robo.neb`: posição, bateria, sensores
simulados, métodos de movimento com custo, `texto()` próprio. Roteiro dirige dois robôs.
**Critérios:** `[auto]` saída idêntica; estado independente por instância; `[prof]` `construtor` inicializa e valida tudo.

## M10: Frota de robôs {#m10}

Base abstrata + duas subclasses (`RoboMecanum`, `RoboTanque`) com `texto()`
próprio, usadas polimorficamente pelo mesmo roteiro.
**Critérios:** `[auto]` saída idêntica nos dois tipos onde o roteiro é comum; método abstrato não sobrescrito falha com mensagem boa; `[prof]` herança sem duplicação, API mínima, encapsulamento consistente.

## M11: Medidor de algoritmos {#m11}

Busca (linear e binária) + duas ordenações próprias (insertion e merge), em Nebula, com
contador de operações e conclusão comentada: quando cada algoritmo vence?
**Critérios:** `[auto]` corretude nos casos-limite (vazio, um elemento, repetidos); contagens esperadas; `[prof]` medição honesta (contada, não achada), conclusão fundamentada.

## M12: Rota autônoma (CAPSTONE DE ALGORITMOS) {#m12}

Robô simulado numa arena em grade: sair da base, passar pelos elementos e
estacionar, planejando com BFS sobre o grafo da arena. Arena secreta na
validação. **Critérios:** `[auto]` caminho mínimo válido nas três arenas; `[prof]` código legível; hierarquia dos módulos 09–10 reusada (nada de reescrever o robô).

## M13: Telemetria em Java {#m13}

O Extrator de telemetria do módulo 03 reescrito em Java puro, com `ArrayList`,
loops e métodos; zip de projeto Java com `Main.java` na raiz.
**Critérios:** `[auto]` mesma saída do projeto Nebula nos mesmos cenários; `[prof]` tipos corretos, métodos curtos, sem hábito Nebula (`;`, chaves, `.equals`).

## M14: Frota em Java {#m14}

A frota de robôs do módulo 10 reescrita em **Java puro**: base abstrata +
duas subclasses, em arquivos separados, `toString()` próprio.
**Critérios:** `[auto]` mesmos comportamentos e saída do projeto Nebula; `[prof]` classes espelhando o design anterior, `private`/getters coerentes, `@Override` onde cabe: a prova de que o que transferiu foi o *pensamento*, não o dialeto.

## M15: TeleOp mecanum {#m15}

Um OpMode TeleOp com tração mecanum, deadzone, modo precisão e telemetria, com
a matemática isolada em `MecanumMath` (função pura: frente, lateral, giro → quatro potências normalizadas).
**Critérios:** `[auto]` testes ocultos da `MecanumMath` (zero, só giro, entrada máxima, saturação); `[prof]` OpMode revisado: `hardwareMap` correto, `loop()` sem bloqueio, nomes de hardware coerentes. Bônus: rodar o mesmo OpMode via OnBot Java no Driver Station.

## M16: Autônomo completo (CAPSTONE FINAL) {#m16}

Autônomo de pontuação: máquina de estados, controle P, subsistemas e telemetria.
A lógica de controle (`PController`, normalização de ângulo) e a máquina de
estados ficam em classes puras, testadas contra um robô simulado.
**Critérios:** `[auto]` o controle P converge para o alvo dentro da tolerância e a máquina de estados visita os estados na ordem certa no simulador (cenários ocultos); `[prof]` subsistemas coesos, nenhum bloqueio no `loop()`, telemetria útil; demonstração no robô quando a equipe tiver um.
