# Módulo 05: Dados

**Objetivo:** modelar informações com textos ricos, dicionários, conjuntos e a stdlib.

**Ambiente:** editor web. **Pré-requisitos:** Módulos 01–04.

## Aulas

1. **Texto a fundo**: `subtexto`, `dividir`/`picotar`, `juntar`, `substituir`, `maiusculo`/`minusculo`, `limpar`, `encontrar`, `repetir`, `começa_com`/`termina_com`.
2. **Dicionários**: `{chave: valor}`, acesso com `[]` (chave ausente = erro com mensagem boa), `chaves()`/`valores()`, iterar pares.
3. **Importar da stdlib**: `de <modulo> importar <nomes>`; ler o erro do resolver quando o nome está errado.
4. **Conjuntos e contadores**: `Colecoes.Conjunto`, `Contador`: únicos e frequências sem reinventar a roda.
5. **JSON como texto**: `Json.texto_de` e `Json.analisar`: transformar dados em texto e de volta (a gravação em arquivo chega no módulo 08).

> Módulos próprios em outros arquivos (`modulos/`) ficam para o módulo 07, no
> VS Code; regex e arquivos, para o módulo 08.

## Oficina guiada

**Inventário de peças** (em construção): dicionário peça→quantidade, entrada
e saída de estoque, relatório ordenado, conjunto de peças em falta.

## Erros comuns ensinados

- Chave inexistente em dict: comportamento e como checar com `contem`.
- Confundir texto com caractere: `"a"` é texto de 1 letra em Nebula.
- Importar errado (nome do módulo vs nome exportado) e ler o erro do resolver.

## Big Project → [Inventário de peças](big-projects.md#m05)

Sistema de estoque do time, em memória: dicts, conjuntos, contador, funções
próprias e **ida e volta em JSON** (o estado vira texto e é recarregado a
partir dele). A persistência em arquivo é tema do módulo 08.

## Revisão espiral

- (M03) Calcule a média das quantidades do estoque com um acumulador.
- (M04) Escreva `repor(estoque, peca, n)` com valor padrão `n = 1` e documente-a.

## Fechamento

Review + quiz do módulo.
