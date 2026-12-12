# Mapa da trilha

Ritmo de cada módulo: **Aulas** (conceito) → **Oficina** (projeto guiado) →
**Big Project** (entrega ao professor) → **Revisão + Quiz**.
O aluno anda no próprio ritmo (sem datas); concluir o Big Project de um módulo
desbloqueia o próximo. Revisitar qualquer lição é sempre livre.

| # | Módulo | Tema central | Big Project |
|---|--------|--------------|-------------|
| 01 | [Primeiros programas](01-primeiros-programas.md) | `falar`, variáveis, tipos, `texto()` | Diário de bordo do robô |
| 02 | [Decisões](02-decisoes.md) | `se/senão`, comparações, lógica | Sistema de alerta da arena |
| 03 | [Loops e listas](03-loops-e-listas.md) | `enquanto`, `para cada`, listas, `faixa` | Extrator de telemetria |
| 04 | [Funções](04-funcoes.md) | `funcao`, parâmetros, retorno, escopo | Biblioteca de manobras |
| 05 | [Dados](05-dados.md) | textos, dicts, conjuntos, imports | Inventário de peças |
| 06 | [Erros e depuração](06-erros-e-depuracao.md) | mensagens, `tentar/capturar`, `conferir`, testes | Validador robusto |
| 07 | [Classes e objetos](07-classes-e-objetos.md) | `classe`, `construtor(esse)`, métodos, campos | Robo-objeto simulado |
| 08 | [OOP](08-oop.md) | herança (`extende`), encapsulamento, polimorfismo | Frota de robôs (1º projeto VS Code) |
| 09 | [Transição VS Code](09-transicao-vscode.md) | extensão, workspace, `app.neb`, zip | Reentrega do projeto do módulo 08 no VS Code |
| 10 | [Algoritmos](10-algoritmos.md) | busca, ordenação, recursão | Corrida de ordenação / medidor |
| 11 | [Estruturas e grafos](11-estruturas-e-grafos.md) | pilha/fila/deque, grafos, BFS/DFS, DP | Rota autônoma (capstone) |
| 12 | [Ponte para o Java](12-ponte-para-java.md) | a mesma programação na sintaxe da FTC | Robo em Java (travessia) |

> **Objetivo final: Java.** A FTC roda Java — a Nebula é a ponte rápida e em
> português pra chegar lá (conceitos transferem; sintaxe, não). Os módulos
> 10–11 podem ser cursados já em Java depois da ponte, a critério da turma.

Detalhes de cada Big Project em [big-projects.md](big-projects.md).
Termos em [glossario.md](glossario.md).

## Base comparada (o que tomamos de outras trilhas)

Conferido contra as referências reais em dez/2026:

| Referência | O que tomamos dela | Como aparece aqui |
|---|---|---|
| **freeCodeCamp** Python v9 (18 módulos, 594 desafios) | Ritmo por módulo: aula/conceito → oficina → lab → revisão → quiz | Cada módulo: resumo + aulas → editor com oficina → **desafio verificável** → Big Project → revisão livre |
| **CS50P** (Harvard, semanas 0–9) | Ordem: funções/variáveis → condicionais (+sequências) → loops → exceções → bibliotecas → testes → arquivos → regex → OOP → projeto final | Exceções antecipadas pro M06 (o aluno erra no dia 1); testes do próprio programa no M06; bibliotecas/imports no M05; arquivos só no M09 (browser é sandbox); regex como extensão do M05; OOP em M07–M08; projeto final em todo módulo + capstone no M11 |
| **FTC Docs** (oficial) | Progressão Blocks → OnBot Java → Android Studio/OpMode | M12 em dois degraus: **OnBot Java** (teste rápido no Driver Station) depois Android Studio (OpMode real). A Nebula é o degrau zero, antes do Java |
| **Code.org** (Hour of Code / CS Principles) | Espinha: sequências → eventos → loops → condicionais → funções → dados | M01–M05 cobrem os cinco conceitos no browser, antes de qualquer IDE |

**Lacunas adotadas nesta revisão:** testes explícitos com casos de borda (M06),
expressões regulares (M05), arquivos pela stdlib no VS Code (M09) e o degrau
OnBot Java (M12).

**Verificação automática:** `node scripts/teste-curriculo.mjs` roda o código
inicial e uma solução de referência de cada desafio (M01–M11) no interprete
WASM — 33 verificações. Rode depois de qualquer edição na trilha.

## Regras de ouro da trilha

1. Um conceito novo por lição — nunca dois ao mesmo tempo.
2. Todo erro de compilador aparece antes numa aula de "erro comum".
3. Nenhuma lição termina sem o aluno **rodar** algo e ver o resultado.
4. O Big Project de cada módulo mistura tudo que o módulo ensinou.
5. Sem ranking: celebramos esforço e progresso pessoal (badges).
