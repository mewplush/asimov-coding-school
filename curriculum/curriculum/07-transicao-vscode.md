# Módulo 07: Transição para o VS Code

**Objetivo:** sair do editor da plataforma e trabalhar como programador:
projeto em arquivos, `app.neb`, módulos próprios, git e submissão por zip.

**Ambiente:** VS Code. **Pré-requisitos:** Módulo 06 concluído.

> Este módulo vem **antes** de classes e OOP de propósito: todo projeto
> daqui em diante (inclusive o primeiro de OOP) já nasce como projeto de
> verdade, entregue em zip.

## Aulas

1. **O ambiente real**: instalar o VS Code, a extensão `vscode-nebula` (sintaxe, LSP com hover/completion/lint/formatter) e o CLI `neb` portátil.
2. **Anatomia de um projeto**: a árvore canônica:

   ```
   meu-projeto/
   ├── app.neb          ← ponto de entrada (obrigatório)
   ├── modulos/         ← seus próprios módulos
   └── dados.txt        ← entradas, se o projeto usar arquivos
   ```

3. **Rodar e formatar**: `neb run app.neb`, `neb fmt .`, painel Problems com os diagnósticos do LSP em tempo real.
4. **Módulos próprios**: `de modulos.meu_modulo importar ...` a partir de `app.neb`; relativo à pasta do projeto.
5. **Enviar e validar**: zipar a pasta, subir na plataforma; o validador roda no servidor e compara a saída com o `.out` esperado (pode haver cenários extras invisíveis).
6. **Git básico**: `git init`, `status`, `add`, `commit`, `log`; commits pequenos com mensagem que diz o *porquê*; `.gitignore`; (opcional) repositório remoto. É assim que equipes de FTC trabalham em duas pessoas no mesmo código.

## Oficina guiada

**Dividir a Biblioteca de manobras**: pegar o Big Project do módulo 04 (um
arquivo só), criar o projeto no VS Code, separar a seção de biblioteca em
`modulos/manobras.neb`, deixar só o programa principal no `app.neb`, rodar,
formatar e fazer o primeiro commit.

## Erros comuns ensinados

- Esquecer o `app.neb` (ou nomear `principal.neb`): o validador procura `app.neb` primeiro (aceita `main.neb` em fallback silencioso).
- Caminhos absolutos da máquina do aluno (`C:\Users\...`) dentro do código.
- Zipar a pasta errada (subpasta `projeto/projeto/app.neb`).
- Commit gigante "tudo junto" e mensagem `asdf`; `git add .` incluindo o `.zip` gerado.

## Big Project → [Kit de ferramentas do time](big-projects.md#m07)

Projeto novo (não é reentrega): um kit com `app.neb` + pelo menos dois
módulos em `modulos/` reaproveitando lógica dos módulos 03–06 (telemetria,
inventário, validação), `neb fmt` limpo, zero diagnósticos no LSP e
histórico git com commits significativos.

## Revisão espiral

- (M05) Mova o inventário de peças para `modulos/inventario.neb`.
- (M06) Cada módulo novo expõe pelo menos uma função com `conferir` nas pré-condições.

## Fechamento

Review + quiz do módulo.
