import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js';
import type { PetConfig } from '../components/Pet';
import { valorXPChave } from './aprendizado';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anon = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

function configValida(u?: string, k?: string): boolean {
  if (!u || !k) return false;
  if (u.includes('SEU-PROJETO') || k.includes('SUA-CHAVE')) return false;
  // Chave secreta (sb_secret_) NUNCA vai para o frontend: ela vasaria no
  // bundle. Use a publishable/anon (sb_publishable_… ou eyJ…) da mesma página.
  if (k.startsWith('sb_secret_')) {
    console.warn('[Asimov] VITE_SUPABASE_ANON_KEY parece ser a chave SECRETA (sb_secret_). Troque pela publishable/anon em Project Settings → API. App no modo local por segurança.');
    return false;
  }
  try {
    return new URL(u).hostname.endsWith('.supabase.co');
  } catch {
    return false;
  }
}

/** Só ativa o Supabase com URL real (.supabase.co) + chave publishable/anon. */
export const temSupabase = configValida(url, anon);

export const supabase: SupabaseClient | null = temSupabase
  ? createClient(url!, anon!, { auth: { persistSession: true, autoRefreshToken: true } })
  : null;

export interface Perfil {
  id: string;
  apelido: string;
  papel: 'aluno' | 'professor' | 'admin';
  avatar?: PetConfig | null;
  meta_diaria_xp?: number | null;
}

/** Apelido válido: 3–20 caracteres [a-z0-9_], já normalizado. */
export function apelidoValido(ap: string): boolean {
  return /^[a-z0-9_]{3,20}$/.test(ap);
}

async function sha256Hex(texto: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/** E-mail sintético determinístico (nunca exibido nem usado para contato). */
export async function emailSintetico(codigoTurma: string, apelido: string): Promise<string> {
  const base = `${codigoTurma.trim().toUpperCase()}.${apelido.trim().toLowerCase()}`;
  return `${await sha256Hex(base)}@asimov.school`;
}

function exigirCliente(): SupabaseClient {
  if (!supabase) throw new Error('Supabase não configurado (VITE_SUPABASE_URL/VITE_SUPABASE_ANON_KEY).');
  return supabase;
}

export async function validarCodigoTurma(codigo: string) {
  const sb = exigirCliente();
  const { data, error } = await sb.rpc('validar_codigo_turma', { p_codigo: codigo.trim().toUpperCase() });
  if (error) throw error;
  const linha = (data as { turma_id: string; nome: string }[] | null)?.[0];
  return linha ?? null;
}

async function garantirPerfil(user: User, apelido: string, papel: Perfil['papel']) {
  const sb = exigirCliente();
  const { data } = await sb.from('perfis').select('id,papel').eq('id', user.id).maybeSingle();
  if (!data) {
    const { error } = await sb.from('perfis').insert({ id: user.id, apelido, papel });
    if (error) throw error;
  }
}

/** Cadastro de aluno por código de turma + apelido + senha. */
export async function cadastrarAluno(codigo: string, apelido: string, senha: string) {
  const sb = exigirCliente();
  const turma = await validarCodigoTurma(codigo);
  if (!turma) throw new Error('Código de turma inválido. Confira com o professor.');
  const ap = apelido.trim().toLowerCase();
  if (!apelidoValido(ap)) throw new Error('Apelido inválido: use 3–20 letras minúsculas, números ou _.');
  const email = await emailSintetico(codigo, ap);
  const { data, error } = await sb.auth.signUp({ email, password: senha });
  if (error) throw error;
  if (!data.user) throw new Error('Não foi possível criar a conta.');
  await garantirPerfil(data.user, ap, 'aluno');
  const { error: erroMat } = await sb
    .from('matriculas')
    .insert({ turma_id: turma.turma_id, aluno_id: data.user.id, apelido: ap });
  if (erroMat) throw erroMat;
  return data.user;
}

/** Login de aluno por código de turma + apelido + senha. */
export async function entrarAluno(codigo: string, apelido: string, senha: string) {
  const sb = exigirCliente();
  const email = await emailSintetico(codigo, apelido);
  const { data, error } = await sb.auth.signInWithPassword({ email, password: senha });
  if (error) throw error;
  return data.user;
}

/** Cadastro/login de professor com e-mail real. */
export async function cadastrarProfessor(email: string, senha: string, apelido: string) {
  const sb = exigirCliente();
  const { data, error } = await sb.auth.signUp({ email, password: senha });
  if (error) throw error;
  if (!data.user) throw new Error('Não foi possível criar a conta.');
  await garantirPerfil(data.user, apelido.trim() || email.split('@')[0], 'professor');
  return data.user;
}

export async function entrarProfessor(email: string, senha: string) {
  const sb = exigirCliente();
  const { data, error } = await sb.auth.signInWithPassword({ email, password: senha });
  if (error) throw error;
  return data.user;
}

export async function sair() {
  await supabase?.auth.signOut();
}

export async function carregarPerfil(userId: string): Promise<Perfil | null> {
  const sb = exigirCliente();
  const comMeta = await sb
    .from('perfis')
    .select('id,apelido,papel,avatar,meta_diaria_xp')
    .eq('id', userId)
    .maybeSingle();
  if (!comMeta.error) return (comMeta.data as Perfil | null) ?? null;
  // Coluna meta_diaria_xp pode não existir ainda (migration 0007 pendente).
  const { data, error } = await sb.from('perfis').select('id,apelido,papel,avatar').eq('id', userId).maybeSingle();
  if (error) throw error;
  return (data as Perfil | null) ?? null;
}

/** Salva a configuração do pet no perfil (coluna avatar jsonb). */
export async function salvarPetAvatar(alunoId: string, config: PetConfig): Promise<void> {
  const sb = exigirCliente();
  const { error } = await sb.from('perfis').update({ avatar: config }).eq('id', alunoId);
  if (error) throw error;
}

export async function carregarProgresso(alunoId: string): Promise<Record<string, boolean>> {
  const sb = exigirCliente();
  const { data, error } = await sb.from('progresso').select('modulo_id,status').eq('aluno_id', alunoId);
  if (error) throw error;
  const out: Record<string, boolean> = {};
  for (const linha of (data ?? []) as { modulo_id: string; status: string }[]) {
    out[linha.modulo_id] = linha.status === 'concluido';
  }
  return out;
}

/** Datas de conclusão por item de progresso (para XP/SRS e insights). */
export async function datasProgressoCompleto(alunoId: string): Promise<Record<string, string>> {
  const sb = exigirCliente();
  const { data, error } = await sb
    .from('progresso')
    .select('modulo_id,atualizado_em')
    .eq('aluno_id', alunoId)
    .eq('status', 'concluido');
  if (error) throw error;
  const out: Record<string, string> = {};
  for (const linha of (data ?? []) as { modulo_id: string; atualizado_em: string }[]) {
    if (linha.atualizado_em) out[linha.modulo_id] = linha.atualizado_em.slice(0, 10);
  }
  return out;
}

/** Progresso completo com última atividade e tempos (para o painel do professor). */
export async function progressoCompleto(
  alunoId: string,
): Promise<{ mapa: Record<string, boolean>; ultimaAtividade: string | null; tempos: Record<string, number> }> {
  const sb = exigirCliente();
  let data: unknown[] | null = null;
  let error: { message: string } | null = null;
  const comTempo = await sb
    .from('progresso')
    .select('modulo_id,status,atualizado_em,tempo_segundos')
    .eq('aluno_id', alunoId);
  data = comTempo.data as unknown[] | null;
  error = comTempo.error as { message: string } | null;
  if (error) {
    // Sem a migration 0005 a coluna não existe: busca sem ela.
    const semTempo = await sb
      .from('progresso')
      .select('modulo_id,status,atualizado_em')
      .eq('aluno_id', alunoId);
    data = semTempo.data as unknown[] | null;
    error = semTempo.error as { message: string } | null;
  }
  if (error) throw error;
  const mapa: Record<string, boolean> = {};
  const tempos: Record<string, number> = {};
  let ultima: string | null = null;
  for (const linha of (data ?? []) as { modulo_id: string; status: string; atualizado_em: string; tempo_segundos?: number }[]) {
    mapa[linha.modulo_id] = linha.status === 'concluido';
    if (linha.tempo_segundos) tempos[linha.modulo_id] = linha.tempo_segundos;
    if (linha.atualizado_em && (!ultima || linha.atualizado_em > ultima)) ultima = linha.atualizado_em;
  }
  return { mapa, ultimaAtividade: ultima, tempos };
}

export async function salvarProgresso(alunoId: string, moduloId: string, tempoSegundos?: number) {
  const sb = exigirCliente();
  const base = {
    aluno_id: alunoId,
    modulo_id: moduloId,
    status: 'concluido',
    xp: valorXPChave(moduloId),
    atualizado_em: new Date().toISOString(),
  };
  const montar = (comTempo: boolean) =>
    comTempo && tempoSegundos !== undefined ? { ...base, tempo_segundos: Math.round(tempoSegundos) } : base;
  let { error } = await sb
    .from('progresso')
    .upsert(montar(true), { onConflict: 'aluno_id,modulo_id' });
  if (error && tempoSegundos !== undefined) {
    // Coluna pode não existir ainda (migration 0005 pendente): tenta sem ela.
    ({ error } = await sb.from('progresso').upsert(montar(false), { onConflict: 'aluno_id,modulo_id' }));
  }
  if (error) throw error;
}

/** Registra tempo gasto numa lição sem concluir nada (upsert parcial). */
export async function registrarTempo(alunoId: string, moduloId: string, segundos: number): Promise<void> {
  const sb = exigirCliente();
  const { error } = await sb
    .from('progresso')
    .upsert(
      { aluno_id: alunoId, modulo_id: moduloId, tempo_segundos: Math.round(segundos), atualizado_em: new Date().toISOString() },
      { onConflict: 'aluno_id,modulo_id' },
    );
  if (error) throw error;
}

export interface Turma {
  id: string;
  nome: string;
  codigo_convite: string;
  professor_id: string;
}

export async function criarTurma(professorId: string, nome: string): Promise<Turma> {
  const sb = exigirCliente();
  const codigo = `ASIMOV-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  const linha = { professor_id: professorId, nome, codigo_convite: codigo };
  const { data, error } = await sb
    .from('turmas')
    .insert(linha)
    .select('id,nome,codigo_convite,professor_id')
    .single();
  if (!error && data) return data as Turma;
  // Fallback: o INSERT ... RETURNING pode falhar na policy de SELECT enquanto
  // a 0010 não roda. Insere sem retorno e busca pelo código (único).
  const { error: erroInsert } = await sb.from('turmas').insert(linha);
  if (erroInsert) throw error ?? erroInsert;
  const { data: buscada, error: erroBusca } = await sb
    .from('turmas')
    .select('id,nome,codigo_convite,professor_id')
    .eq('codigo_convite', codigo)
    .maybeSingle();
  if (erroBusca || !buscada) throw error ?? erroBusca;
  return buscada as Turma;
}

/** Apaga a turma (só o dono, via RLS); matrículas e co-professores caem em cascata. */
export async function apagarTurma(id: string): Promise<void> {
  const sb = exigirCliente();
  const { error } = await sb.from('turmas').delete().eq('id', id);
  if (error) throw error;
}

export async function minhasTurmas(professorId: string): Promise<Turma[]> {
  const sb = exigirCliente();
  // RPC da migration 0004 enxerga turmas onde sou dono OU co-professor.
  const { data: rpcData, error: rpcErr } = await sb.rpc('minhas_turmas');
  if (!rpcErr && rpcData) return rpcData as Turma[];
  const { data, error } = await sb
    .from('turmas')
    .select('id,nome,codigo_convite,professor_id')
    .eq('professor_id', professorId)
    .order('criada_em', { ascending: false });
  if (error) throw error;
  return (data ?? []) as Turma[];
}

export interface ProfessorDaTurma {
  professor_id: string;
  apelido: string;
  papel: string;
  desde: string;
}

/** Dono + co-professores da turma (RPC da migration 0004). */
export async function listarProfessoresTurma(turmaId: string): Promise<ProfessorDaTurma[]> {
  const sb = exigirCliente();
  const { data, error } = await sb.rpc('listar_professores_turma', { p_turma: turmaId });
  if (error) throw error;
  return (data ?? []) as ProfessorDaTurma[];
}

/** Dono convida outro professor pelo e-mail da conta dele. Retorna o apelido do convidado. */
export async function convidarProfessor(turmaId: string, email: string): Promise<string> {
  const sb = exigirCliente();
  const { data, error } = await sb.rpc('convidar_professor', { p_turma: turmaId, p_email: email.trim() });
  if (error) throw error;
  return String(data ?? '');
}

/** Datas (YYYY-MM-DD) de atividade do aluno a partir de progresso.atualizado_em. */
export async function datasProgresso(alunoId: string): Promise<string[]> {
  const sb = exigirCliente();
  const { data, error } = await sb.from('progresso').select('atualizado_em').eq('aluno_id', alunoId);
  if (error) throw error;
  const dias = new Set<string>();
  for (const linha of (data ?? []) as { atualizado_em: string }[]) {
    if (linha.atualizado_em) dias.add(linha.atualizado_em.slice(0, 10));
  }
  return [...dias];
}

export interface AlunoDaTurma {
  alunoId: string;
  apelido: string;
  progresso: Record<string, boolean>;
  ultimaAtividade: string | null;
  tempos: Record<string, number>;
}

/** Roster da turma com o progresso de cada aluno (RLS permite ao professor dono). */
export async function alunosDaTurma(turmaId: string): Promise<AlunoDaTurma[]> {
  const sb = exigirCliente();
  const { data, error } = await sb.from('matriculas').select('aluno_id,apelido').eq('turma_id', turmaId);
  if (error) throw error;
  const mats = (data ?? []) as { aluno_id: string; apelido: string }[];
  const saida: AlunoDaTurma[] = [];
  for (const m of mats) {
    const pc = await progressoCompleto(m.aluno_id).catch(() => ({
      mapa: {} as Record<string, boolean>,
      ultimaAtividade: null as string | null,
      tempos: {} as Record<string, number>,
    }));
    saida.push({
      alunoId: m.aluno_id,
      apelido: m.apelido,
      progresso: pc.mapa,
      ultimaAtividade: pc.ultimaAtividade,
      tempos: pc.tempos,
    });
  }
  return saida;
}

// ============================================================
// Projetos (Big Projects por módulo)
// ============================================================

export interface ProjetoEnvio {
  id: string;
  aluno_id: string;
  modulo_id: string;
  titulo: string;
  codigo: string;
  saida: string;
  status: 'rascunho' | 'enviado' | 'avaliado';
  feedback: string | null;
  nota?: number | null;
  arquivo_url: string | null;
  enviado_em: string | null;
  avaliado_em: string | null;
  avaliado_por?: string | null;
}

/** Salva (rascunho) ou envia o Big Project do módulo; atualiza o envio existente do par aluno+módulo. */
export async function salvarProjetoEnvio(p: {
  alunoId: string;
  moduloId: string;
  titulo: string;
  codigo: string;
  saida: string;
  enviar: boolean;
  arquivoUrl?: string | null;
}): Promise<ProjetoEnvio> {
  const sb = exigirCliente();
  const { data: existente } = await sb
    .from('projetos_envios')
    .select('id')
    .eq('aluno_id', p.alunoId)
    .eq('modulo_id', p.moduloId)
    .order('criado_em', { ascending: false })
    .limit(1)
    .maybeSingle();
  const base = {
    titulo: p.titulo,
    codigo: p.codigo,
    saida: p.saida,
    status: p.enviar ? 'enviado' : 'rascunho',
    ...(p.enviar ? { enviado_em: new Date().toISOString() } : {}),
  };
  // arquivo_url só existe depois da migration 0002; sem ela, salva sem o zip.
  async function gravar(comArquivo: boolean): Promise<ProjetoEnvio> {
    const campos = comArquivo && p.arquivoUrl ? { ...base, arquivo_url: p.arquivoUrl } : base;
    if (existente) {
      const { data, error } = await sb
        .from('projetos_envios')
        .update(campos)
        .eq('id', (existente as { id: string }).id)
        .select('*')
        .single();
      if (error) throw error;
      return data as ProjetoEnvio;
    }
    const { data, error } = await sb
      .from('projetos_envios')
      .insert({ aluno_id: p.alunoId, modulo_id: p.moduloId, ...campos })
      .select('*')
      .single();
    if (error) throw error;
    return data as ProjetoEnvio;
  }
  try {
    return await gravar(true);
  } catch (err) {
    if (p.arquivoUrl && /arquivo_url/.test(err instanceof Error ? err.message : String(err))) {
      return gravar(false);
    }
    throw err;
  }
}

export async function meusProjetos(alunoId: string): Promise<ProjetoEnvio[]> {
  const sb = exigirCliente();
  const { data, error } = await sb
    .from('projetos_envios')
    .select('*')
    .eq('aluno_id', alunoId)
    .order('criado_em', { ascending: false });
  if (error) throw error;
  return (data ?? []) as ProjetoEnvio[];
}

/** Envios dos alunos de uma turma (para o painel do professor; RLS autoriza o dono da turma). */
export async function projetosDaTurma(turmaId: string): Promise<ProjetoEnvio[]> {
  const sb = exigirCliente();
  const alunos = await alunosDaTurma(turmaId);
  if (alunos.length === 0) return [];
  const { data, error } = await sb
    .from('projetos_envios')
    .select('*')
    .in('aluno_id', alunos.map((a) => a.alunoId))
    .order('enviado_em', { ascending: false, nullsFirst: false });
  if (error) throw error;
  return (data ?? []) as ProjetoEnvio[];
}

/** Sobe o zip do projeto (VS Code) para o bucket `projetos` e devolve a URL pública-assinada via path. */
export async function enviarZipProjeto(alunoId: string, moduloId: string, arquivo: File): Promise<string> {
  const sb = exigirCliente();
  const caminho = `${alunoId}/${moduloId}-${Date.now()}.zip`;
  const { error } = await sb.storage.from('projetos').upload(caminho, arquivo, { upsert: true });
  if (error) throw error;
  return caminho;
}

export async function urlZipProjeto(caminho: string): Promise<string | null> {
  const sb = exigirCliente();
  const { data, error } = await sb.storage.from('projetos').createSignedUrl(caminho, 60 * 60);
  if (error) return null;
  return data.signedUrl;
}

export async function avaliarProjeto(id: string, feedback: string, nota?: number | null): Promise<void> {
  const sb = exigirCliente();
  const { data: userData } = await sb.auth.getUser();
  const base = {
    feedback,
    status: 'avaliado',
    avaliado_em: new Date().toISOString(),
    ...(userData.user ? { avaliado_por: userData.user.id } : {}),
  };
  if (nota !== undefined && nota !== null) {
    const comNota = await sb.from('projetos_envios').update({ ...base, nota }).eq('id', id);
    if (!comNota.error) return;
    // Coluna nota pode não existir ainda (migration 0009 pendente): salva sem ela.
  }
  const { error } = await sb.from('projetos_envios').update(base).eq('id', id);
  if (error) throw error;
}

/** Professor corrige o código do aluno direto no painel (RLS permite ao professor da turma). */
export async function atualizarCodigoProjeto(id: string, codigo: string): Promise<void> {
  const sb = exigirCliente();
  const { error } = await sb.from('projetos_envios').update({ codigo }).eq('id', id);
  if (error) throw error;
}

export async function registrarConquista(alunoId: string, badgeId: string): Promise<void> {
  const sb = exigirCliente();
  await sb.from('conquistas').upsert({ aluno_id: alunoId, badge_id: badgeId }, { onConflict: 'aluno_id,badge_id', ignoreDuplicates: true });
}

/** Mantém perfis.xp sincronizado com o XP calculado no app (best-effort). */
export async function sincronizarXP(alunoId: string, xp: number): Promise<void> {
  if (!supabase) return;
  try {
    await supabase.from('perfis').update({ xp }).eq('id', alunoId);
  } catch {
    // coluna ou permissão divergente: o XP continua derivado do progresso
  }
}

export async function minhasConquistas(alunoId: string): Promise<string[]> {
  const sb = exigirCliente();
  const { data } = await sb.from('conquistas').select('badge_id').eq('aluno_id', alunoId);
  return ((data ?? []) as { badge_id: string }[]).map((c) => c.badge_id);
}

// ============================================================
// Aprendizado adaptativo (migration 0007): eventos, SRS, versões, meta
// Tudo aqui é best-effort: sem a migration, falha em silêncio e o app
// continua com o estado local.
// ============================================================

export interface EventoRemoto {
  aluno_id: string;
  tipo: string;
  detalhe: Record<string, unknown>;
  criado_em: string;
}

/** Registra um evento de aprendizagem. Nunca lança. */
export async function registrarEvento(alunoId: string, tipo: string, detalhe: Record<string, unknown>): Promise<void> {
  if (!supabase) return;
  try {
    await supabase.from('eventos_aprendizagem').insert({ aluno_id: alunoId, tipo, detalhe });
  } catch {
    // tabela pode não existir ainda (0007 pendente): o local já guardou
  }
}

/** Eventos recentes dos alunos de uma turma (para o painel do professor). */
export async function eventosDaTurma(alunoIds: string[]): Promise<EventoRemoto[]> {
  if (!supabase || alunoIds.length === 0) return [];
  try {
    const corte = new Date(Date.now() - 21 * 86400000).toISOString();
    const { data, error } = await supabase
      .from('eventos_aprendizagem')
      .select('aluno_id,tipo,detalhe,criado_em')
      .in('aluno_id', alunoIds)
      .gte('criado_em', corte)
      .order('criado_em', { ascending: false })
      .limit(2000);
    if (error) return [];
    return (data ?? []) as EventoRemoto[];
  } catch {
    return [];
  }
}

export interface CartaoSRSRemoto {
  licao_id: string;
  nivel: number;
  proxima: string;
  ultimo: string;
}

export async function carregarSRS(alunoId: string): Promise<Record<string, CartaoSRSRemoto>> {
  if (!supabase) return {};
  try {
    const { data, error } = await supabase
      .from('srs_estado')
      .select('licao_id,nivel,proxima,ultimo')
      .eq('aluno_id', alunoId);
    if (error) return {};
    const out: Record<string, CartaoSRSRemoto> = {};
    for (const c of (data ?? []) as CartaoSRSRemoto[]) out[c.licao_id] = c;
    return out;
  } catch {
    return {};
  }
}

export async function salvarSRS(alunoId: string, licaoId: string, cartao: { nivel: number; proxima: string; ultimo: string }): Promise<void> {
  if (!supabase) return;
  try {
    await supabase.from('srs_estado').upsert(
      { aluno_id: alunoId, licao_id: licaoId, ...cartao, atualizado_em: new Date().toISOString() },
      { onConflict: 'aluno_id,licao_id' },
    );
  } catch {
    // sem a 0007 fica só no aparelho
  }
}

export async function salvarMetaDiaria(alunoId: string, metaXP: number): Promise<void> {
  if (!supabase) return;
  try {
    await supabase.from('perfis').update({ meta_diaria_xp: metaXP }).eq('id', alunoId);
  } catch {
    // coluna pode não existir ainda
  }
}

export interface VersaoProjeto {
  id: string;
  projeto_id: string;
  status: string;
  criado_em: string;
}

/** Guarda uma versão do Big Project a cada salvar/enviar. Nunca lança. */
export async function registrarVersaoProjeto(p: {
  projetoId: string;
  alunoId: string;
  moduloId: string;
  codigo: string;
  saida: string;
  status: string;
}): Promise<void> {
  if (!supabase) return;
  try {
    await supabase.from('projetos_historico').insert({
      projeto_id: p.projetoId,
      aluno_id: p.alunoId,
      modulo_id: p.moduloId,
      codigo: p.codigo,
      saida: p.saida,
      status: p.status,
    });
  } catch {
    // sem a 0007 o histórico fica só no rascunho local
  }
}

export async function versoesDoProjeto(projetoId: string): Promise<VersaoProjeto[]> {
  if (!supabase) return [];
  try {
    const { data, error } = await supabase
      .from('projetos_historico')
      .select('id,projeto_id,status,criado_em')
      .eq('projeto_id', projetoId)
      .order('criado_em', { ascending: false })
      .limit(20);
    if (error) return [];
    return (data ?? []) as VersaoProjeto[];
  } catch {
    return [];
  }
}

// ============================================================
// Leaderboard (migration 0008): RPCs agregadoras de XP
// ============================================================

export interface LinhaLeaderboard {
  posicao: number;
  apelido: string;
  turma: string | null;
  xp: number;
  avatar: PetConfig | null;
  voce: boolean;
}

export async function leaderboardGlobal(turmaId: string | null): Promise<LinhaLeaderboard[]> {
  const sb = exigirCliente();
  const { data, error } = await sb.rpc('leaderboard_global', { p_turma: turmaId, p_limite: 100 });
  if (error) throw error;
  return (data ?? []) as LinhaLeaderboard[];
}

export async function leaderboardSemanal(turmaId: string | null): Promise<LinhaLeaderboard[]> {
  const sb = exigirCliente();
  const { data, error } = await sb.rpc('leaderboard_semanal', { p_turma: turmaId, p_limite: 100 });
  if (error) throw error;
  return (data ?? []) as LinhaLeaderboard[];
}

export interface MinhaPosicao {
  pos_global: number;
  xp_global: number;
  pos_semanal: number;
  xp_semanal: number;
}

export async function minhaPosicaoLeaderboard(): Promise<MinhaPosicao> {
  const sb = exigirCliente();
  const { data, error } = await sb.rpc('minha_posicao_leaderboard');
  if (error) throw error;
  const linha = (data as MinhaPosicao[] | null)?.[0];
  if (!linha) throw new Error('minha_posicao_leaderboard sem retorno');
  return linha;
}

export async function minhaTurmaId(alunoId: string): Promise<string | null> {
  const sb = exigirCliente();
  const { data } = await sb.from('matriculas').select('turma_id').eq('aluno_id', alunoId).maybeSingle();
  return (data as { turma_id: string } | null)?.turma_id ?? null;
}
