# Módulo 09 — Transição para o VS Code

**Objetivo:** sair do editor da plataforma e trabalhar como programador:
projeto em arquivos, `app.neb`, imports locais, submissão por zip.

**Pré-requisitos:** Módulo 08 concluído (Big Project entregue).

## Aulas

1. **O ambiente real** — instalar o VS Code, a extensão `vscode-nebula` (sintaxe, LSP com hover/completion/lint/formatter) e o CLI `neb` portátil.
2. **Anatomia de um projeto** — a árvore canônica:

   ```
   meu-projeto/
   ├── app.neb          ← ponto de entrada (obrigatório)
   ├── modulos/         ← seus próprios módulos
   └── dados.txt        ← entradas, se o projeto usar arquivos
   ```

3. **Rodar e formatar** — `neb run app.neb`, `neb fmt .`, painel Problems com os diagnósticos do LSP em tempo real.
4. **Imports locais** — `de modulos.meu_modulo importar ...` a partir de `app.neb`; relativo à pasta do projeto.
5. **Enviar e validar** — zipar a pasta, subir na plataforma; o validador roda no servidor e compara a saída com o `.out` esperado (pode haver cenários extras invisíveis).

## Oficina guiada

**Migrar o Robo-objeto**: baixar o projeto do módulo 07 como zip, abrir no
VS Code, evoluir para a frota do módulo 08 e reenviar como zip válido.

## Erros comuns ensinados

- Esquecer o `app.neb` (ou nomear `principal.neb`): o validador procura `app.neb` primeiro (aceita `main.neb` em fallback silencioso).
- Caminhos absolutos da máquina do aluno (`C:\Users\...`) dentro do código.
- Zipar a pasta errada (subpasta `projeto/projeto/app.neb`).

## Big Project → [Reentrega OOP no VS Code](big-projects.md#m09)

O projeto de frota (módulo 08) refeito/entregue **como zip de projeto VS Code**
com `app.neb` na raiz — é o marco "agora você programa no ambiente real".
