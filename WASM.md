# Runner WASM (rustneb no browser)

O botão **Rodar** executa Nebula de verdade no navegador: o interpretador
rustneb compilado para WebAssembly (`public/nebwasm/nebwasm_bg.wasm`),
rodando num **Web Worker** — loop infinito do aluno não trava a página
(timeout de 15s mata e recria o worker). A stdlib Nebula vai embutida no
módulo (build.rs do crate `nebwasm`).

## Reconstruir depois de mexer no rustneb

Pré-requisitos: Rust com o target `wasm32-unknown-unknown` e o
`wasm-bindgen-cli` na **mesma versão** do crate (`0.2.100`).

No Windows, com este repo e o NebulaPY lado a lado (ou defina `$env:NEBULA_DIR`):

```powershell
.\scripts\build-wasm.ps1
```

O script faz, a partir de `NebulaPY/nebwasm`:

```powershell
cargo build --release --target wasm32-unknown-unknown
wasm-bindgen --target web --out-dir <Asimov>\public\nebwasm `
  --out-name nebwasm <...\target\wasm32-unknown-unknown\release\nebwasm.wasm
```

⚠️ `public/nebwasm/worker.js` é escrito à mão e mora no mesmo diretório —
o wasm-bindgen só sobrescreve `nebwasm.js`/`nebwasm_bg.wasm`, não apague a pasta.

## Limitações no browser (de propósito)

- Sem filesystem, sem processos externos, sem `janela`: essas chamadas
  retornam um erro Nebula limpo em vez de tocar o sistema.
- `entrada()`/`entrada_bytes()` leem das linhas digitadas no campo de entrada.
- `sair(n)` vira o campo `exit` do resultado, não fecha aba nenhuma.
- Aleatoriedade usa semente estável no wasm (sem relógio/pid disponíveis).
