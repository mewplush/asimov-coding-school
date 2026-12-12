// Worker do runner Nebula (servido como está, em public/nebwasm/).
// O glue nebwasm.js + nebwasm_bg.wasm são gerados pelo crate nebwasm
// (wasm-bindgen --target web) — ver WASM.md na raiz do repo.
import init, { executar as nebExecutar, diagnosticar as nebDiagnosticar, formatar as nebFormatar } from './nebwasm.js';

let pronto = null;

onmessage = async (e) => {
  const { id, tipo, codigo, entrada } = e.data;
  try {
    if (!pronto) pronto = init();
    await pronto;
    const resultado =
      tipo === 'diagnosticar'
        ? nebDiagnosticar(codigo)
        : tipo === 'formatar'
          ? nebFormatar(codigo)
          : nebExecutar(codigo, entrada ?? '');
    postMessage({ id, tipo, resultado });
  } catch (err) {
    postMessage({ id, tipo, erroFalha: String(err) });
  }
};
