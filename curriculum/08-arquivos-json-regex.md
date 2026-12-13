# Módulo 08: Arquivos, JSON e regex

**Objetivo:** trabalhar com dados que vivem fora do programa: arquivos de texto,
JSON em disco e extração com expressões regulares.

**Ambiente:** VS Code. **Pré-requisitos:** Módulo 07 concluído.

> Os nomes exatos das funções de arquivo e de regex vêm da stdlib da Nebula:
> confirme na referência da stdlib antes de publicar as lições (ver
> [CHANGELOG.md](CHANGELOG.md)).

## Aulas

1. **Caminhos e arquivos de texto**: caminho relativo à pasta do projeto, ler um arquivo inteiro.
2. **Ler linha a linha**: processar logs grandes sem carregar tudo de uma vez; `dividir` e `limpar` do módulo 05 em ação.
3. **Gravar e acrescentar**: criar saída, sobrescrever vs acrescentar.
4. **Erros de arquivo**: arquivo ausente, sem permissão; `tentar/capturar` e `conferir ... "Erro de Arquivo"` (módulo 06, agora com falha real).
5. **JSON em arquivo**: gravar o inventário e recarregá-lo na próxima execução (a persistência do módulo 05, enfim completa).
6. **Regex: padrões simples**: classes de caracteres, quantificadores, âncoras; testar um padrão antes de usar.
7. **Regex: grupos e extração**: capturar partes de uma linha (`T=12.5s evento=COLETA pts=3`) e transformá-las em dados.

## Oficina guiada

**Persistir o Inventário**: pegar o módulo `inventario` do módulo 07, gravar o
estado em JSON ao sair e recarregá-lo ao iniciar (e sobreviver ao arquivo
ausente na primeira execução).

## Erros comuns ensinados

- Caminho absoluto da máquina (de novo, agora com consequência real).
- Arquivo inexistente derrubando o programa em vez de virar erro tratado.
- Sobrescrever quando era para acrescentar (e perder dados).
- Regex gananciosa que come mais do que devia; regex ilegível sem comentário.
- JSON inválido ao gravar à mão: ler a mensagem do `Json.analisar`.

## Big Project → [Analisador de logs de partida](big-projects.md#m08)

Lê um log de partida, extrai eventos com regex, resume estatísticas em dicts/
contadores, trata linhas corrompidas sem quebrar e grava um relatório JSON.

## Revisão espiral

- (M06) Linhas fora do padrão viram erro tratado com número da linha, nunca crash.
- (M07) Cada responsabilidade (leitura, extração, relatório) em seu próprio módulo, com commits separados.

## Fechamento

Review + quiz do módulo.
