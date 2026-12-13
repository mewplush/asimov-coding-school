# Módulo 06: Erros e depuração

**Objetivo:** ler mensagens do compilador, depurar com método e tratar falhas com `tentar/capturar` e `conferir`.

**Ambiente:** editor web. **Pré-requisitos:** Módulos 01–05.

## Aulas

1. **Anatomia de um erro**: arquivo/linha/coluna, o que cada parte da mensagem quer dizer; erros de sintaxe vs de execução.
2. **Técnicas de depuração**: isolar trecho, imprimir valores intermediários, reduzir ao mínimo que reproduz (o famoso "menor caso").
3. **`tentar/capturar erro`**: campos `mensagem`, `tipo`, `linha`; capturar, tratar e continuar.
4. **`conferir ... usando "Tipo" detalhes "..."`**: pré-condições com mensagem boa; erros tipados (`Erro de Valor`, `Erro de Arquivo`...).
5. **Testar o próprio programa**: casos de borda (vazio, zero, negativo, gigante), tabela de casos.

## Oficina guiada

**Debug de validador** (estilo "ache o defeito"): um validador de código de
peça com 3 defeitos plantados: o aluno usa as técnicas do módulo para
encontrá-los, corrigi-los e provar com casos de teste.

## Erros comuns ensinados

- Engolir erro com `capturar` vazio (o defeito some... e volta pior).
- Mensagem de erro sem contexto (`conferir x usando "erro"` inútil).
- Corrigir o sintoma em vez da causa (e o ciclo de teste que prova isso).

## Big Project → [Validador robusto](big-projects.md#m06)

Validador completo de um formato de código do time: entradas quebradas viram
erros bons e tratados (nunca crash feio), com suíte de casos de borda.

## Revisão espiral

- (M05) Valide o dicionário do inventário: chave ausente e quantidade negativa viram erros tipados.
- (M04) Escreva uma função com `conferir` nas pré-condições e teste os três casos de borda.

## Fechamento

Review + quiz do módulo. **Fim da fase 1:** a partir do próximo módulo o
trabalho acontece no VS Code.
