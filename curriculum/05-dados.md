# Módulo 05 — Dados

**Objetivo:** modelar informações com textos ricos, dicionários, conjuntos e a stdlib.

**Pré-requisitos:** Módulos 01–04.

## Aulas

1. **Texto a fundo** — `subtexto`, `dividir`/`picotar`, `juntar`, `substituir`, `maiusculo`/`minusculo`, `limpar`, `encontrar`, `repetir`, `começa_com`/`termina_com`.
2. **Dicionários** — `{chave: valor}`, acesso com `[]` (chave ausente = erro com mensagem boa), `chaves()`/`valores()`, iterar pares.
3. **Conjuntos e contadores** — `Colecoes.Conjunto`, `Contador`: únicos e frequências sem reinventar a roda.
4. **Imports e módulos** — `de <modulo> importar <nomes>`; stdlib como utilitários; suas próprias funções em outro arquivo (`modulos/`).
5. **JSON** — `Json.analisar` / `Json.texto_de`: ler/gravar dados estruturados (telemetria real!).

## Oficina guiada

**Inventário de peças** (em construção): dicionário peça→quantidade, entrada
e saída de estoque, relatório ordenado, conjunto de peças em falta.

## Erros comuns ensinados

- Chave inexistente em dict: comportamento e como checar com `contem`.
- Confundir texto com caractere: `"a"` é texto de 1 letra em Nebula.
- Importar errado (nome do módulo vs nome exportado) e ler o erro do resolver.

## Big Project → [Inventário de peças](big-projects.md#m05)

Sistema completo de estoque do time: dicts, conjuntos, funções próprias,
JSON para persistir o inventário entre execuções.
