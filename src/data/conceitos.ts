// Mapa de conceitos por módulo: cada conceito reúne lições (faixas de índice).
// Alimenta a mastery do aluno e o mapa de calor do professor.

export interface Conceito {
  nome: string;
  de: number; // índice da primeira lição (base 0)
  ate: number; // índice da última lição (base 0, inclusive)
}

export const CONCEITOS: Record<string, Conceito[]> = {
  m01: [
    { nome: 'Imprimir e comentar', de: 0, ate: 1 },
    { nome: 'Variáveis e tipos', de: 2, ate: 3 },
    { nome: 'Texto e interpolação', de: 4, ate: 4 },
    { nome: 'Entrada de dados', de: 5, ate: 5 },
  ],
  m02: [
    { nome: 'Booleanos e comparações', de: 0, ate: 1 },
    { nome: 'Decisões se e senao', de: 2, ate: 4 },
    { nome: 'Lógica e aninhamento', de: 5, ate: 5 },
  ],
  m03: [
    { nome: 'Laço enquanto', de: 0, ate: 1 },
    { nome: 'Laço para cada', de: 2, ate: 3 },
    { nome: 'Acumuladores e listas', de: 4, ate: 5 },
  ],
  m04: [
    { nome: 'Funções e retorno', de: 0, ate: 2 },
    { nome: 'Parâmetros e escopo', de: 3, ate: 4 },
    { nome: 'Recursão', de: 5, ate: 5 },
  ],
  m05: [
    { nome: 'Dicionários', de: 0, ate: 2 },
    { nome: 'Listas e acesso', de: 3, ate: 4 },
    { nome: 'Combinando coleções', de: 5, ate: 5 },
  ],
  m06: [
    { nome: 'Erros e diagnóstico', de: 0, ate: 1 },
    { nome: 'tentar e capturar', de: 2, ate: 3 },
    { nome: 'Depurar com método', de: 4, ate: 4 },
  ],
  m07: [
    { nome: 'Classes e construtor', de: 0, ate: 2 },
    { nome: 'Métodos e esse', de: 3, ate: 4 },
    { nome: 'Composição', de: 5, ate: 6 },
  ],
  m08: [
    { nome: 'Herança extende', de: 0, ate: 1 },
    { nome: 'Polimorfismo', de: 2, ate: 3 },
    { nome: 'Encapsulamento', de: 4, ate: 5 },
  ],
  m09: [
    { nome: 'Módulos da stdlib', de: 0, ate: 2 },
    { nome: 'Trabalhar com texto', de: 3, ate: 4 },
    { nome: 'Projeto no VS Code', de: 5, ate: 6 },
  ],
  m10: [
    { nome: 'Busca linear', de: 0, ate: 1 },
    { nome: 'Ordenação', de: 2, ate: 3 },
    { nome: 'Complexidade', de: 4, ate: 5 },
  ],
  m11: [
    { nome: 'Grafos e vizinhos', de: 0, ate: 1 },
    { nome: 'BFS e distância', de: 2, ate: 3 },
    { nome: 'DFS e caminhos', de: 4, ate: 5 },
  ],
  m12: [
    { nome: 'Java: ponto de entrada', de: 0, ate: 1 },
    { nome: 'Tipos e decisões em Java', de: 2, ate: 3 },
    { nome: 'OnBot e FTC', de: 4, ate: 6 },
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
