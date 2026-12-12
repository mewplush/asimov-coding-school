# Big Projects — um por módulo

Cada módulo termina com um projeto que representa **tudo** que foi aprendido
nele. O aluno envia (código no editor web até o módulo 08; **zip com
`app.neb`** a partir do módulo 09), o validador roda e compara a saída com o
`.out` esperado, e o professor recebe tudo no painel com feedback.

Regras gerais:

- Enunciado com critérios visíveis; pelo menos um cenário de teste oculto.
- Pode refazer/enviar quantas vezes quiser antes do "avaliado".
- Entrega exige exit 0 e saída idêntica (só normaliza fim de linha).

---

## M01 — Diário de bordo do robô {#m01}

Programa que monta um relatório da partida a partir de variáveis:
nome do robô, bateria inicial/final, elementos coletados e pontos.
**Critérios:** interpolação correta, tipos certos, relatório legível formatado.

## M02 — Sistema de alerta da arena {#m02}

Leituras de sensor fixas (ou via `entrada()`) classificam o estado:
`OK` / `ATENCAO` / `CRITICO`, com prioridade (crítico sobrepõe tudo).
**Critérios:** cadeias `se` corretas nos limites, lógica `e`/`ou` certa.

## M03 — Extrator de telemetria {#m03}

Lista de leituras brutas (com lixo: negativos e zeros) → relatório com
válidas contadas, soma, média, mínimo e máximo — só com loops e listas.
**Critérios:** acumuladores corretos; zero/negativos fora das estatísticas.

## M04 — Biblioteca de manobras {#m04}

`app` principal + arquivo de biblioteca com funções próprias documentadas
(comentárioDoc acima de cada definição): comandos do robô reutilizáveis,
parâmetros com padrão onde fizer sentido. **Critérios:** composição e escopo limpos.

## M05 — Inventário de peças {#m05}

Estoque do time: dicionário peça→quantidade, conjunto de peças em falta,
contador de usos, persistência em JSON (`Json.texto_de`/`analisar`).
**Critérios:** dict/conjunto usados com intenção; JSON válido ao salvar/carregar.

## M06 — Validador robusto {#m06}

Validador de código de peça que **nunca** quebra feio: entrada inválida vira
erro tratado com mensagem útil (`tentar/capturar` + `conferir ... detalhes`),
suíte de casos de borda documentada em comentários. **Critérios:** zero crashes nos casos-limite.

## M07 — Robo-objeto simulado {#m07}

Classe `Robo` completa: posição, bateria, sensores simulados, métodos de
movimento com custo, `texto()` próprio. Roteiro dirige dois robôs.
**Critérios:** estado encapsulado por instância; `construtor` inicializa tudo.

## M08 — Frota de robôs {#m08}

Base abstrata + duas subclasses (`RoboMecanum`, `RoboTanque`) com `texto()`
próprio, usadas polimorficamente pelo mesmo roteiro. **Primeiro projeto
entregue como zip** (ver módulo 09): `app.neb` na raiz. **Critérios:** herança
sem duplicação, API mínima, saída idêntica nos dois tipos onde o roteiro é comum.

## M09 — (transição) Reentrega no VS Code {#m09}

O projeto da frota refeito como projeto VS Code real: workspace, extensão,
`neb fmt`, LSP sem diagnósticos. O zip é o artefato avaliado.

## M10 — Medidor de algoritmos {#m10}

Busca (linear e binária) + duas ordenações próprias, com contador de
operações e conclusão comentada: quando cada algoritmo vence?
**Critérios:** corretude nos casos-limite; medição honesta (contada, não achada).

## M11 — Rota autônoma (CAPSTONE) {#m11}

Robô simulado numa arena em grade: sair da base, passar pelos elementos e
estacionar, planejando com BFS sobre o grafo da arena. Arena secreta na
validação. **Critérios:** caminho mínimo válido nas três arenas; código legível;
`Robo` do módulo 07 reusada (nada de reescrever o robô).

## M12 — Robo em Java (travessia pra FTC) {#m12}

A frota de robôs do módulo 08 reescrita em **Java puro**: base + duas
subclasses, compilando e rodando no VS Code, entregue como zip de projeto
Java. **Critérios:** mesmos comportamentos do projeto Nebula, sintaxe Java
correta (ponto e vírgula, chaves, tipos), classes espelhando o design anterior
— a prova de que o que transferiu foi o *pensamento*, não o dialeto.
