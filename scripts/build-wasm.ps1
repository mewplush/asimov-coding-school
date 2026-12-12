# Reconstrói o runner WASM do NebulaPY/nebwasm para public/nebwasm/.
# Uso: defina $env:NEBULA_DIR se o NebulaPY não estiver ao lado deste repo.
param([string]$NebulaDir = $env:NEBULA_DIR)
$ErrorActionPreference = 'Stop'

if (-not $NebulaDir) {
  $NebulaDir = Join-Path (Split-Path $PSScriptRoot -Parent) '..\NebulaPY'
}
$crate = Join-Path $NebulaDir 'nebwasm'
$saida = Join-Path $PSScriptRoot '..\public\nebwasm'
$wasm = Join-Path $crate 'target\wasm32-unknown-unknown\release\nebwasm.wasm'

Push-Location $crate
try {
  rustup target add wasm32-unknown-unknown
  cargo build --release --target wasm32-unknown-unknown
  wasm-bindgen --target web --out-dir $saida --out-name nebwasm $wasm
} finally {
  Pop-Location
}
Write-Host "Runner atualizado em $saida (worker.js preservado)."
