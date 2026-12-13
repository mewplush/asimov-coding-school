// Mapa de conceitos por módulo: cada conceito reúne lições (faixas de índice).
// Alimenta a mastery do aluno e o mapa de calor do professor.

export interface Conceito {
  nome: string;
  de: number;
  ate: number;
}

export const CONCEITOS: Record<string, Conceito[]> = {
  m01: [
    { nome: 'Imprimir e comentar', de: 0, ate: 1 },
    { nome: 'Variáveis e tipos', de: 2, ate: 3 },
    { nome: 'Texto e interpolação', de: 4, ate: 4 },
    { nome: 'Entrada e oficina', de: 5, ate: 6 },
  ],
  m02: [
    { nome: 'Booleanos e comparações', de: 0, ate: 1 },
    { nome: 'Decisões se e senão', de: 2, ate: 3 },
    { nome: 'Lógica e curto-circuito', de: 4, ate: 5 },
    { nome: 'Oficina e revisão', de: 6, ate: 7 },
  ],
  m03: [
    { nome: 'Listas e métodos', de: 0, ate: 2 },
    { nome: 'Enquanto', de: 3, ate: 3 },
    { nome: 'Para cada e acumuladores', de: 4, ate: 5 },
    { nome: 'Faixa e valores falsy', de: 6, ate: 7 },
    { nome: 'Oficina e revisão', de: 8, ate: 9 },
  ],
  m04: [
    { nome: 'Funções e retorno', de: 0, ate: 3 },
    { nome: 'Tipos anotados', de: 4, ate: 4 },
    { nome: 'Escopo e composição', de: 5, ate: 6 },
    { nome: 'Tuplas e recursão', de: 7, ate: 8 },
    { nome: 'Oficina e revisão', de: 9, ate: 10 },
  ],
  m05: [
    { nome: 'Texto a fundo', de: 0, ate: 0 },
    { nome: 'Dicionários', de: 1, ate: 1 },
    { nome: 'Imports e conjuntos', de: 2, ate: 3 },
    { nome: 'JSON como texto', de: 4, ate: 4 },
    { nome: 'Oficina e revisão', de: 5, ate: 6 },
  ],
  m06: [
    { nome: 'Anatomia e técnicas', de: 0, ate: 1 },
    { nome: 'tentar e capturar', de: 2, ate: 2 },
    { nome: 'conferir', de: 3, ate: 3 },
    { nome: 'Testes, oficina e revisão', de: 4, ate: 6 },
  ],
  m07: [
    { nome: 'Ambiente real', de: 0, ate: 1 },
    { nome: 'Rodar e importar', de: 2, ate: 3 },
    { nome: 'Enviar e versionar', de: 4, ate: 6 },
    { nome: 'Revisão espiral', de: 7, ate: 7 },
  ],
  m08: [
    { nome: 'Arquivos de texto', de: 0, ate: 1 },
    { nome: 'Gravar e erros', de: 2, ate: 3 },
    { nome: 'JSON em arquivo', de: 4, ate: 4 },
    { nome: 'Regex', de: 5, ate: 6 },
    { nome: 'Oficina e revisão', de: 7, ate: 8 },
  ],
  m09: [
    { nome: 'Classes e construtor', de: 0, ate: 1 },
    { nome: 'Métodos e texto()', de: 2, ate: 3 },
    { nome: 'Tipos nos campos', de: 4, ate: 4 },
    { nome: 'Composição e módulos', de: 5, ate: 6 },
    { nome: 'Oficina e revisão', de: 7, ate: 8 },
  ],
  m10: [
    { nome: 'Herança', de: 0, ate: 0 },
    { nome: 'Polimorfismo', de: 1, ate: 1 },
    { nome: 'Encapsulamento e abstração', de: 2, ate: 4 },
    { nome: 'Oficina e revisão', de: 5, ate: 6 },
  ],
  m11: [
    { nome: 'Big O intuitivo', de: 0, ate: 0 },
    { nome: 'Buscas', de: 1, ate: 1 },
    { nome: 'Ordenações', de: 2, ate: 3 },
    { nome: 'Recursão e medida', de: 4, ate: 5 },
    { nome: 'Oficina e revisão', de: 6, ate: 7 },
  ],
  m12: [
    { nome: 'Pilha, fila, deque e ligadas', de: 0, ate: 1 },
    { nome: 'Grafos', de: 2, ate: 2 },
    { nome: 'BFS e DFS', de: 3, ate: 4 },
    { nome: 'DP e Dijkstra', de: 5, ate: 6 },
    { nome: 'Oficina e revisão', de: 7, ate: 8 },
  ],
  m13: [
    { nome: 'Galeria e leitura', de: 0, ate: 1 },
    { nome: 'Primeiros passos Java', de: 2, ate: 4 },
    { nome: 'Decisões, loops e métodos', de: 5, ate: 7 },
    { nome: 'Strings e ArrayList', de: 8, ate: 9 },
    { nome: 'Oficina e revisão', de: 10, ate: 11 },
  ],
  m14: [
    { nome: 'Arrays e classes', de: 0, ate: 1 },
    { nome: 'Encapsulamento e herança', de: 2, ate: 3 },
    { nome: 'Abstração e HashMap', de: 4, ate: 5 },
    { nome: 'Exceções e arquivos', de: 6, ate: 7 },
    { nome: 'Oficina e revisão', de: 8, ate: 9 },
  ],
  m15: [
    { nome: 'Caminho oficial e OpMode', de: 0, ate: 1 },
    { nome: 'Hardware e gamepad', de: 2, ate: 3 },
    { nome: 'Mecanum e telemetria', de: 4, ate: 5 },
    { nome: 'Loop e lógica pura', de: 6, ate: 7 },
    { nome: 'Oficina e revisão', de: 8, ate: 9 },
  ],
  m16: [
    { nome: 'Tempo e encoders', de: 0, ate: 1 },
    { nome: 'IMU e controle P', de: 2, ate: 3 },
    { nome: 'Máquinas de estado', de: 4, ate: 4 },
    { nome: 'Sensores e subsistemas', de: 5, ate: 6 },
    { nome: 'Oficina e revisão', de: 7, ate: 8 },
  ],
};

export interface MasteryConceito {
  moduloId: string;
  nome: string;
  feitas: number;
  total: number;
  pct: number;
}

/** Mastery por conceito de um aluno, dada a lista de lições por módulo. */
export function masteryDoAluno(
  progresso: Record<string, boolean>,
  licoesPorModulo: Record<string, { id: string }[]>,
): MasteryConceito[] {
  const saida: MasteryConceito[] = [];
  for (const [moduloId, conceitos] of Object.entries(CONCEITOS)) {
    const ls = licoesPorModulo[moduloId] ?? [];
    for (const c of conceitos) {
      const faixa = ls.slice(c.de, c.ate + 1);
      const feitas = faixa.filter((l) => progresso[l.id]).length;
      saida.push({
        moduloId,
        nome: c.nome,
        feitas,
        total: faixa.length,
        pct: faixa.length ? Math.round((feitas / faixa.length) * 100) : 0,
      });
    }
  }
  return saida;
}

/** Conceitos fracos (conceito iniciado mas não fechado) para sugerir reforço. */
export function conceitosFracos(mastery: MasteryConceito[]): MasteryConceito[] {
  return mastery.filter((m) => m.total > 0 && m.pct > 0 && m.pct < 100);
}
