// Aprendizado adaptativo: telemetria local, taxonomia de erros, dicas
// progressivas, SRS com intervalos crescentes e mapa de conceitos.
// Sem migration obrigatória: tudo degrada para localStorage.

export type CategoriaErro = 'sintaxe' | 'nome' | 'tipo' | 'execucao' | 'saida' | 'timeout' | 'desconhecido';

export interface ClassificacaoErro {
  categoria: CategoriaErro;
  titulo: string;
  orientacao: string;
}

export function classificarErro(texto: string): ClassificacaoErro {
  const t = texto.toLowerCase();
  if (/tempo limite|loop infinito/.test(t)) {
    return {
      categoria: 'timeout',
      titulo: 'Tempo limite: provável loop infinito',
      orientacao: 'Algum enquanto nunca termina. Confira a condição do laço e se a variável de controle muda dentro dele.',
    };
  }
  if (/não definido|nao definido|variável.*não|nome.*não|undefined|unknown variable|not defined/.test(t) || /declarar/.test(t) && /nome/.test(t)) {
    return {
      categoria: 'nome',
      titulo: 'Nome não existe neste ponto do programa',
      orientacao: 'O programa usou um nome que nunca foi declarado com declarar(). Confira a escrita do nome e se a declaração vem antes do uso.',
    };
  }
  if (/tipo|type|inteiro\(|converter/.test(t)) {
    return {
      categoria: 'tipo',
      titulo: 'Problema de tipo',
      orientacao: 'Texto não é número: use inteiro() para converter o que veio de entrada() antes de fazer contas, e tipo(x) para descobrir o tipo de um valor.',
    };
  }
  if (/sintaxe|syntax|esperado|unexpected|fim|parêntese|parentese|aspas/.test(t)) {
    return {
      categoria: 'sintaxe',
      titulo: 'Erro de sintaxe: o programa não montou',
      orientacao: 'Falta parêntese, aspa ou a palavra fim de um bloco. O painel Problems do editor aponta a linha: abra lá e compare com o exemplo da lição.',
    };
  }
  if (/divis|zero|indice|índice|index|lista/.test(t)) {
    return {
      categoria: 'execucao',
      titulo: 'Erro em tempo de execução',
      orientacao: 'O programa montou, mas tropeçou rodando. Confira divisões por zero e índices fora da lista (a contagem começa em 0).',
    };
  }
  if (texto.trim()) {
    return {
      categoria: 'execucao',
      titulo: 'O programa parou com erro',
      orientacao: 'Leia a primeira linha da mensagem: ela costuma dizer o que aconteceu e onde. Corrija uma coisa por vez e rode de novo.',
    };
  }
  return {
    categoria: 'desconhecido',
    titulo: 'Ainda não bateu com o esperado',
    orientacao: 'Compare a sua saída no console com o enunciado, linha por linha: texto a mais, a menos ou fora de ordem já é a pista.',
  };
}

export interface DiferencaSaida {
  linha: number;
  esperado: string;
  obtido: string;
}

export function primeiraDiferenca(esperado: string, obtido: string): DiferencaSaida | null {
  const e = esperado.trim().split('\n');
  const o = obtido.trim().split('\n');
  const max = Math.max(e.length, o.length);
  for (let i = 0; i < max; i++) {
    const ev = (e[i] ?? '').trim();
    const ov = (o[i] ?? '').trim();
    if (ev !== ov) return { linha: i + 1, esperado: ev || '(nada)', obtido: ov || '(nada)' };
  }
  return null;
}

/** Dica progressiva: nível 1 orienta, nível 2 aponta a diferença, nível 3 dá o esqueleto. */
export function gerarDica(nivel: number, ctx: { enunciado: string; esperado: string; obtido: string; erro: string; codigoInicial?: string }): string {
  if (nivel <= 1) {
    const c = ctx.erro ? classificarErro(ctx.erro) : null;
    const base = c && ctx.erro
      ? `${c.titulo}. ${c.orientacao}`
      : 'Rode o código e compare a saída com o enunciado. Se nada sai, confira se existe falar() no caminho que roda.';
    return `Dica 1: ${base}`;
  }
  if (nivel === 2) {
    const d = primeiraDiferenca(ctx.esperado, ctx.obtido);
    if (d) {
      return `Dica 2: a primeira diferença está na linha ${d.linha} da saída: era para vir "${d.esperado}" e veio "${d.obtido}". Ajuste só essa parte e rode de novo.`;
    }
    return 'Dica 2: a saída está igual, então o problema está antes: rode o código (o Verificar executa com a entrada do desafio) e observe o console.';
  }
  const nomes = Array.from(ctx.enunciado.matchAll(/`([^`]+)`/g)).map((m) => m[1]);
  const partes = nomes.length ? `Nomes que o enunciado cita: ${nomes.join(', ')}.` : 'Use os mesmos nomes do enunciado no seu código.';
  return `Dica 3: monte o esqueleto assim: ${partes} Saída esperada, linha a linha: ${ctx.esperado.trim().split('\n').join(' / ')}. Escreva a lógica que produz cada linha nessa ordem.`;
}

// ---------- Telemetria de aprendizagem (local, limitada) ----------

export type TipoEvento =
  | 'tentativa_desafio'
  | 'tentativa_modulo'
  | 'dica'
  | 'conclusao_licao'
  | 'quiz'
  | 'prever'
  | 'pratica'
  | 'big_verificado'
  | 'big_enviado'
  | 'diagnostico'
  | 'relampago'
  | 'reparo'
  | 'ajuda';

export interface EventoAprendizagem {
  alunoId: string;
  tipo: TipoEvento;
  detalhe: Record<string, unknown>;
  em: string;
}

const CHAVE_EVENTOS = 'asimov.eventos';

export function lerEventosLocais(): EventoAprendizagem[] {
  try {
    const v = localStorage.getItem(CHAVE_EVENTOS);
    return v ? (JSON.parse(v) as EventoAprendizagem[]) : [];
  } catch {
    return [];
  }
}

export function registrarEventoLocal(ev: Omit<EventoAprendizagem, 'em'>): EventoAprendizagem {
  const completo: EventoAprendizagem = { ...ev, em: new Date().toISOString() };
  try {
    const lista = [...lerEventosLocais(), completo].slice(-600);
    localStorage.setItem(CHAVE_EVENTOS, JSON.stringify(lista));
  } catch {
    // telemetria nunca pode quebrar a aula
  }
  return completo;
}

export function contarFalhasRecentes(eventos: EventoAprendizagem[], alunoId: string, dias = 7): number {
  const corte = Date.now() - dias * 86400000;
  return eventos.filter(
    (e) =>
      e.alunoId === alunoId &&
      (e.tipo === 'tentativa_desafio' || e.tipo === 'tentativa_modulo') &&
      e.detalhe.ok === false &&
      new Date(e.em).getTime() >= corte,
  ).length;
}

// ---------- SRS com intervalos crescentes (1, 3, 7, 16 dias) ----------

export const INTERVALOS_SRS = [1, 3, 7, 16];

export interface EstadoSRS {
  nivel: number;
  proxima: string; // YYYY-MM-DD
  ultimo: string; // YYYY-MM-DD
}

export function proximaDataSRS(nivel: number, hoje = new Date()): string {
  const dias = INTERVALOS_SRS[Math.min(nivel, INTERVALOS_SRS.length - 1)];
  const d = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() + dias);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function avancarSRS(atual: EstadoSRS | undefined, hoje = new Date()): EstadoSRS {
  const hojeISO = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, '0')}-${String(hoje.getDate()).padStart(2, '0')}`;
  const nivel = atual ? Math.min(atual.nivel + 1, INTERVALOS_SRS.length - 1) : 0;
  return { nivel, proxima: proximaDataSRS(nivel, hoje), ultimo: hojeISO };
}

// ---------- XP por chave (fonte única) e meta diária ----------

export function valorXPChave(id: string): number {
  if (/-a\d+$/.test(id)) return 10;
  if (id.endsWith('-quiz')) return 20;
  if (id.endsWith('-prever')) return 15;
  if (/-pr-\d+$/.test(id) || /-diagnostico$/.test(id)) return 5;
  return 50;
}

export function xpEfetivo(base: number, bonus: number, custoDicas: number): number {
  return Math.max(0, base + bonus - custoDicas);
}

export function xpDoDia(progresso: Record<string, boolean>, datas: Record<string, string>, diaISO: string): number {
  let total = 0;
  for (const [id, feita] of Object.entries(progresso)) {
    if (feita && datas[id] === diaISO) total += valorXPChave(id);
  }
  return total;
}

export function hojeISO(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Reparo de streak: um por semana ISO. Retorna a chave da semana atual. */
export function chaveSemana(d = new Date()): string {
  const copia = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const dia = (copia.getDay() + 6) % 7; // segunda = 0
  copia.setDate(copia.getDate() - dia);
  return hojeISO(copia);
}

// ---------- Anti-bypass: construções que o enunciado pede ----------

export interface ExigenciaDesafio {
  rotulo: string;
  ok: (codigo: string) => boolean;
}

/**
 * Construções obrigatórias derivadas do enunciado. Sem isto, o aluno pode
 * colar a saída esperada num falar() seco e passar sem usar o conceito
 * (ex.: imprimir "Pontos: 42" em vez de interpolar ${40 + 2}).
 */
export function exigenciasDoDesafio(enunciado: string, entrada: string): ExigenciaDesafio[] {
  const reqs: ExigenciaDesafio[] = [];
  const add = (rotulo: string, ok: (codigo: string) => boolean) => {
    if (!reqs.some((r) => r.rotulo === rotulo)) reqs.push({ rotulo, ok });
  };
  if (entrada.trim()) add('entrada()', (c) => c.includes('entrada('));
  if (/interpol/i.test(enunciado)) add('interpolação (${})', (c) => c.includes('${'));
  if (/\bdeclarar\b/i.test(enunciado)) add('declarar', (c) => /\bdeclarar\b/.test(c));
  if (/enquanto/i.test(enunciado)) add('enquanto', (c) => /\benquanto\b/.test(c));
  if (/para cada/i.test(enunciado)) add('para cada', (c) => /para cada/.test(c));
  if (/fun[cç][aã]o/i.test(enunciado)) add('função', (c) => /fun[cç][aã]o\b/.test(c));
  if (/\bclasse\b/i.test(enunciado)) add('classe', (c) => /\bclasse\b/.test(c));
  if (/extende|heran/i.test(enunciado)) add('extende', (c) => /\bextende\b/.test(c));
  if (/tentar|capturar/i.test(enunciado)) add('tentar', (c) => /\btentar\b/.test(c));
  if (/retornar/i.test(enunciado)) add('retornar', (c) => /\bretornar\b/.test(c));
  return reqs;
}

export function exigenciasFaltantes(codigo: string, reqs: ExigenciaDesafio[]): ExigenciaDesafio[] {
  return reqs.filter((r) => !r.ok(codigo));
}
