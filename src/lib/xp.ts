// XP, níveis, desbloqueios do pet e fila de revisão espaçada (SRS).
// Tudo derivado do progresso que já existe (sem migration): lição=10, quiz=20,
// módulo=50, Big Project enviado/avaliado=50.

export function formatarDuracao(segundos: number): string {
  if (segundos < 60) return `${segundos}s`;
  const min = Math.round(segundos / 60);
  if (min < 60) return `${min}min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h}h${String(m).padStart(2, '0')}min` : `${h}h`;
}

export interface NivelXP {
  nome: string;
  min: number;
}

export const NIVEIS_XP: NivelXP[] = [
  { nome: 'Iniciante', min: 0 },
  { nome: 'Curioso', min: 100 },
  { nome: 'Aprendiz', min: 200 },
  { nome: 'Explorador', min: 300 },
  { nome: 'Criador', min: 400 },
  { nome: 'Praticante', min: 525 },
  { nome: 'Programador', min: 650 },
  { nome: 'Inventor', min: 775 },
  { nome: 'Construtor', min: 900 },
  { nome: 'Avançado', min: 1050 },
  { nome: 'Especialista', min: 1200 },
  { nome: 'Estrategista', min: 1350 },
  { nome: 'Mestre', min: 1500 },
  { nome: 'Expert', min: 1650 },
  { nome: 'Elite', min: 1800 },
  { nome: 'Gênio', min: 1950 },
  { nome: 'Super', min: 2100 },
  { nome: 'Campeão', min: 2200 },
  { nome: 'Supremo', min: 2325 },
  { nome: 'Lendário', min: 2400 },
];

export function calcularXP(
  progresso: Record<string, boolean>,
  projetosEnviados: number,
  bonus = 0,
  custoDicas = 0,
): number {
  let xp = projetosEnviados * 50 + bonus - custoDicas;
  for (const id of Object.keys(progresso)) {
    if (!progresso[id]) continue;
    if (/-a\d+$/.test(id)) xp += 10;
    else if (id.endsWith('-quiz')) xp += 20;
    else if (id.endsWith('-prever')) xp += 15;
    else if (/-pr-\d+$/.test(id) || id.endsWith('-diagnostico')) xp += 5;
    else xp += 50;
  }
  return Math.max(0, xp);
}

export function nivelDoXP(xp: number): { atual: NivelXP; proximo: NivelXP | null; restante: number } {
  let atual = NIVEIS_XP[0];
  for (const n of NIVEIS_XP) if (xp >= n.min) atual = n;
  const idx = NIVEIS_XP.indexOf(atual);
  const proximo = idx + 1 < NIVEIS_XP.length ? NIVEIS_XP[idx + 1] : null;
  return { atual, proximo, restante: proximo ? proximo.min - xp : 0 };
}

export interface ContextoDesbloqueio {
  xp: number;
  progresso: Record<string, boolean>;
  equipado: { forma: string; cor: string; acessorio: string };
}

function quizzesFeitos(progresso: Record<string, boolean>): number {
  return Object.keys(progresso).filter((id) => id.endsWith('-quiz') && progresso[id]).length;
}

/** Requisito por rank da trilha: null quando o XP atual já alcança o rank. */
function requisitoRank(ctx: ContextoDesbloqueio, nomeRank: string): string | null {
  const alvo = NIVEIS_XP.find((n) => n.nome === nomeRank);
  if (!alvo) return null;
  const atual = nivelDoXP(ctx.xp).atual;
  if (NIVEIS_XP.indexOf(atual) >= NIVEIS_XP.indexOf(alvo)) return null;
  return `Alcance o rank ${nomeRank} (${alvo.min} XP)`;
}

/** Retorna o texto do requisito quando bloqueado, ou null quando liberado. */
export function requisitoForma(forma: string, ctx: ContextoDesbloqueio): string | null {
  if (ctx.equipado.forma === forma) return null;
  if (forma === 'pill') return ctx.xp >= 120 ? null : `Desbloqueie com 120 XP (você tem ${ctx.xp})`;
  if (forma === 'nuvem') return ctx.xp >= 300 ? null : `Desbloqueie com 300 XP (você tem ${ctx.xp})`;
  if (forma === 'flor') return ctx.progresso['m09'] ? null : 'Conclua o módulo 09 (Classes e objetos)';
  if (forma === 'losango') return requisitoRank(ctx, 'Inventor');
  if (forma === 'raio') return requisitoRank(ctx, 'Mestre');
  if (forma === 'coracao') return requisitoRank(ctx, 'Super');
  return null;
}

export function requisitoCor(cor: string, ctx: ContextoDesbloqueio): string | null {
  if (ctx.equipado.cor === cor) return null;
  if (cor === 'lilas') return ctx.xp >= 80 ? null : `Desbloqueie com 80 XP (você tem ${ctx.xp})`;
  if (cor === 'cinza') return ctx.progresso['m03'] ? null : 'Conclua o módulo 03 (Loops e listas)';
  if (cor === 'preto') return ctx.xp >= 200 ? null : `Desbloqueie com 200 XP (você tem ${ctx.xp})`;
  if (cor === 'branco') return ctx.xp >= 600 ? null : `Desbloqueie com 600 XP (você tem ${ctx.xp})`;
  if (cor === 'rosa') return requisitoRank(ctx, 'Criador');
  if (cor === 'azul') return requisitoRank(ctx, 'Programador');
  if (cor === 'verde') return requisitoRank(ctx, 'Estrategista');
  if (cor === 'laranja') return requisitoRank(ctx, 'Elite');
  if (cor === 'dourado') return requisitoRank(ctx, 'Lendário');
  return null;
}

export function requisitoAcessorio(acessorio: string, ctx: ContextoDesbloqueio): string | null {
  if (ctx.equipado.acessorio === acessorio) return null;
  if (acessorio === 'oculos') return requisitoRank(ctx, 'Curioso');
  if (acessorio === 'lacinho') return requisitoRank(ctx, 'Aprendiz');
  if (acessorio === 'estrela') return requisitoRank(ctx, 'Explorador');
  if (acessorio === 'livrinho') return requisitoRank(ctx, 'Criador');
  if (acessorio === 'chave') return requisitoRank(ctx, 'Inventor');
  if (acessorio === 'caneca') return requisitoRank(ctx, 'Avançado');
  if (acessorio === 'bruxo') return requisitoRank(ctx, 'Mestre');
  if (acessorio === 'cromaticos') return requisitoRank(ctx, 'Elite');
  if (acessorio === 'radical') return requisitoRank(ctx, 'Super');
  if (acessorio === 'estrela-grande') return requisitoRank(ctx, 'Campeão');
  if (acessorio === 'trofeu') return requisitoRank(ctx, 'Supremo');
  if (acessorio === 'coroa') return requisitoRank(ctx, 'Lendário');
  if (acessorio === 'chapeu') return ctx.progresso['m10'] ? null : 'Conclua o módulo 10 (OOP)';
  if (acessorio === 'fones') return requisitoRank(ctx, 'Construtor');
  if (acessorio === 'florzinha') {
    const q = quizzesFeitos(ctx.progresso);
    return q >= 3 ? null : `Faça 3 quizzes (você fez ${q})`;
  }
  // coracao: rank 1 (Iniciante), liberado desde o começo
  return null;
}

// ---------- Revisão espaçada (SRS) ----------
// Sem estado SRS registrado, vale a regra antiga: vencida após 2 dias.
// Com estado (aprendizado.ts), os intervalos crescem: 1, 3, 7, 16 dias.

export const INTERVALO_REVISAO_DIAS = 2;

export interface CartaoSRS {
  nivel: number;
  proxima: string;
  ultimo: string;
}

export function filaRevisaoSRS(
  progresso: Record<string, boolean>,
  datas: Record<string, string>,
  srs: Record<string, CartaoSRS>,
  idsLicoes: string[],
  hoje = new Date(),
): { id: string; dias: number }[] {
  const hojeStr = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, '0')}-${String(hoje.getDate()).padStart(2, '0')}`;
  const itens: { id: string; dias: number }[] = [];
  for (const id of idsLicoes) {
    if (!progresso[id]) continue;
    const cartao = srs[id];
    if (cartao) {
      if (cartao.proxima <= hojeStr) {
        const dias = diasDesde(cartao.ultimo, hoje) ?? 0;
        itens.push({ id, dias });
      }
    } else {
      const dias = diasDesde(datas[id], hoje);
      if (dias === null || dias >= INTERVALO_REVISAO_DIAS) itens.push({ id, dias: dias ?? 999 });
    }
  }
  itens.sort((a, b) => b.dias - a.dias);
  return itens;
}

export function diasDesde(dataISO: string | null | undefined, hoje = new Date()): number | null {
  if (!dataISO) return null;
  const partes = dataISO.slice(0, 10).split('-').map(Number);
  if (partes.length !== 3 || partes.some(Number.isNaN)) return null;
  const data = new Date(partes[0], partes[1] - 1, partes[2]);
  const diaHoje = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
  return Math.floor((diaHoje.getTime() - data.getTime()) / 86400000);
}

/**
 * Fila de revisão: lições concluídas cuja última conclusão foi há pelo menos
 * INTERVALO_REVISAO_DIAS dias (sem data registrada conta como vencida).
 * Retorna os ids da mais antiga para a mais recente.
 */
export function filaRevisao(
  progresso: Record<string, boolean>,
  datas: Record<string, string>,
  idsLicoes: string[],
  hoje = new Date(),
): { id: string; dias: number }[] {
  const itens: { id: string; dias: number }[] = [];
  for (const id of idsLicoes) {
    if (!progresso[id]) continue;
    const dias = diasDesde(datas[id], hoje);
    if (dias === null || dias >= INTERVALO_REVISAO_DIAS) {
      itens.push({ id, dias: dias ?? 999 });
    }
  }
  itens.sort((a, b) => b.dias - a.dias);
  return itens;
}
