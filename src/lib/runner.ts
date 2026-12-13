// Runner Nebula no browser: Web Worker + rustneb compilado para WebAssembly
// (public/nebwasm/, gerado do crate nebwasm: ver WASM.md). O worker roda
// fora da thread principal: loop infinito do aluno não trava a página:
// o timeout mata o worker e um novo é criado na próxima execução.

export interface ResultadoExecucao {
  stdout: string;
  stderr: string;
  erro: string | null;
  exit: number | null;
}

interface MensagemResposta {
  id: number;
  resultado?: string;
  erroFalha?: string;
}

let worker: Worker | null = null;
let proximoId = 1;
let pendente: {
  id: number;
  resolver: (r: string) => void;
  rejeitar: (e: Error) => void;
  timer: ReturnType<typeof setTimeout>;
} | null = null;

function criarWorker(): Worker {
  const url = `${import.meta.env.BASE_URL}nebwasm/worker.js`;
  const w = new Worker(url, { type: 'module' });
  w.onmessage = (e: MessageEvent<MensagemResposta>) => {
    if (!pendente || e.data.id !== pendente.id) return;
    const p = pendente;
    pendente = null;
    clearTimeout(p.timer);
    if (e.data.erroFalha) p.rejeitar(new Error(e.data.erroFalha));
    else p.resolver(e.data.resultado ?? '');
  };
  w.onerror = () => {
    if (!pendente) return;
    const p = pendente;
    pendente = null;
    clearTimeout(p.timer);
    p.rejeitar(new Error('O worker do runner falhou. Tente rodar de novo.'));
  };
  return w;
}

function chamar(tipo: 'executar' | 'diagnosticar' | 'formatar', codigo: string, entrada = '', timeoutMs = 15000): Promise<string> {
  if (pendente) return Promise.reject(new Error('Já há uma execução em andamento.'));
  const w = worker ?? (worker = criarWorker());
  const id = proximoId++;
  return new Promise<string>((resolver, rejeitar) => {
    const timer = setTimeout(() => {
      if (pendente?.id !== id) return;
      pendente = null;
      // Loop infinito: mata o worker travado e o recria na próxima chamada.
      worker?.terminate();
      worker = null;
      rejeitar(new Error(`Tempo limite excedido (${Math.round(timeoutMs / 1000)}s): provável loop infinito. Execução interrompida.`));
    }, timeoutMs);
    pendente = { id, resolver, rejeitar, timer };
    w.postMessage({ id, tipo, codigo, entrada });
  }).catch((e: unknown) => {
    if (worker && pendente === null && e instanceof Error && e.message.includes('Tempo limite')) {
      worker = null;
    }
    throw e;
  });
}

/** Executa o programa; `entrada` são as linhas para entrada()/entrada_bytes(). */
export async function executarNebula(codigo: string, entrada = ''): Promise<ResultadoExecucao> {
  const texto = await chamar('executar', codigo, entrada, 30000);
  return JSON.parse(texto) as ResultadoExecucao;
}

/** Diagnósticos do compilador (JSON de check_diagnostics) ou objeto com erro. */
export async function diagnosticarNebula(codigo: string): Promise<unknown> {
  const texto = await chamar('diagnosticar', codigo, '', 15000);
  return JSON.parse(texto) as unknown;
}

/** Formata o código com o formatador do rustneb (o mesmo do `neb fmt`). */
export async function formatarNebula(codigo: string): Promise<string> {
  const texto = await chamar('formatar', codigo, '', 15000);
  const obj = JSON.parse(texto) as { formatado?: string; erro?: string };
  if (obj.erro) throw new Error(obj.erro);
  return obj.formatado ?? codigo;
}
