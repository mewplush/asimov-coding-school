import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { EditorState } from '@codemirror/state';
import { EditorView, basicSetup } from 'codemirror';
import { MODULOS, type Modulo } from './data/trilha';
import {
  temSupabase,
  supabase,
  cadastrarAluno,
  entrarAluno,
  cadastrarProfessor,
  entrarProfessor,
  sair as sairSupabase,
  carregarPerfil,
  carregarProgresso,
  salvarProgresso,
  criarTurma,
  minhasTurmas,
  alunosDaTurma,
  apelidoValido,
  type Perfil,
  type Turma,
  type AlunoDaTurma,
} from './lib/supabase';

type SessaoLocal = { apelido: string; codigo: string };
type Progresso = Record<string, boolean>;
type Vista = 'trilha' | 'licao' | 'professor';

function lerLS<T>(chave: string, padrao: T): T {
  try {
    const v = localStorage.getItem(chave);
    return v ? (JSON.parse(v) as T) : padrao;
  } catch {
    return padrao;
  }
}

function salvarLS(chave: string, valor: unknown) {
  localStorage.setItem(chave, JSON.stringify(valor));
}

function useTema() {
  const [tema, setTema] = useState<string>(() =>
    document.documentElement.dataset.tema === 'dark' ? 'dark' : 'light',
  );
  useEffect(() => {
    document.documentElement.dataset.tema = tema;
    localStorage.setItem('asimov.tema', tema);
  }, [tema]);
  return { tema, alternar: () => setTema((t) => (t === 'dark' ? 'light' : 'dark')) };
}

function EditorCodigo({ codigo, aoMudar }: { codigo: string; aoMudar: (c: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    const view = new EditorView({
      parent: ref.current,
      state: EditorState.create({
        doc: codigo,
        extensions: [
          basicSetup,
          EditorView.updateListener.of((u) => {
            if (u.docChanged) aoMudar(u.state.doc.toString());
          }),
        ],
      }),
    });
    viewRef.current = view;
    return () => view.destroy();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const view = viewRef.current;
    if (view && view.state.doc.toString() !== codigo) {
      view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: codigo } });
    }
  }, [codigo]);

  return <div ref={ref} className="editor-caixa" aria-label="Editor de código Nebula" />;
}

function faseAtual(progresso: Progresso): string {
  for (const m of MODULOS) if (!progresso[m.id]) return `${m.numero} — ${m.titulo}`;
  return 'Trilha concluída 🎉';
}

export default function App() {
  const { tema, alternar } = useTema();
  const [vista, setVista] = useState<Vista>('trilha');
  const [moduloAtual, setModuloAtual] = useState<Modulo | null>(null);
  const [codigo, setCodigo] = useState('');
  const [saida, setSaida] = useState('');
  const [progresso, setProgresso] = useState<Progresso>({});
  const [ocupado, setOcupado] = useState(false);

  // sessão local (mock sem Supabase configurado)
  const [sessaoLocal, setSessaoLocal] = useState<SessaoLocal | null>(() =>
    temSupabase ? null : lerLS<SessaoLocal | null>('asimov.sessao', null),
  );
  // sessão Supabase
  const [perfil, setPerfil] = useState<Perfil | null>(null);

  const [ehProfessor, setEhProfessor] = useState(false);
  const [modoCadastro, setModoCadastro] = useState(false);
  const [codigoTurma, setCodigoTurma] = useState('');
  const [apelido, setApelido] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erroForm, setErroForm] = useState('');

  const [turmas, setTurmas] = useState<Turma[]>([]);
  const [nomeTurma, setNomeTurma] = useState('');
  const [alunos, setAlunos] = useState<AlunoDaTurma[]>([]);
  const [turmaSel, setTurmaSel] = useState<Turma | null>(null);

  const carregarSessaoSupabase = useCallback(async (userId: string) => {
    const p = await carregarPerfil(userId);
    setPerfil(p);
    if (p?.papel === 'aluno') {
      const prog = await carregarProgresso(userId).catch(() => ({} as Progresso));
      setProgresso(prog);
    }
  }, []);

  useEffect(() => {
    if (!temSupabase || !supabase) return;
    let ativo = true;
    supabase.auth.getSession().then(({ data }) => {
      if (ativo && data.session?.user) void carregarSessaoSupabase(data.session.user.id);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_ev, sessao) => {
      if (!ativo) return;
      if (sessao?.user) void carregarSessaoSupabase(sessao.user.id);
      else setPerfil(null);
    });
    return () => {
      ativo = false;
      listener.subscription.unsubscribe();
    };
  }, [carregarSessaoSupabase]);

  useEffect(() => {
    if (!temSupabase) setProgresso(lerLS<Progresso>('asimov.progresso', {}));
  }, []);

  const concluidos = useMemo(() => Object.values(progresso).filter(Boolean).length, [progresso]);
  const logado = temSupabase ? perfil !== null : sessaoLocal !== null;
  const nomeExibido = perfil?.apelido ?? sessaoLocal?.apelido ?? '';
  const ehProf = perfil?.papel === 'professor' || perfil?.papel === 'admin';

  async function entrarAlunoForm(e: React.FormEvent) {
    e.preventDefault();
    setErroForm('');
    setOcupado(true);
    try {
      if (temSupabase) {
        if (modoCadastro) await cadastrarAluno(codigoTurma, apelido, senha);
        else await entrarAluno(codigoTurma, apelido, senha);
      } else {
        const cod = codigoTurma.trim().toUpperCase();
        const ap = apelido.trim().toLowerCase();
        if (!cod || !apelidoValido(ap) || senha.length < 4) {
          setErroForm('Confira código da turma, apelido (minúsculas, números, _) e senha com 4+ caracteres.');
          return;
        }
        const s = { apelido: ap, codigo: cod };
        salvarLS('asimov.sessao', s);
        setSessaoLocal(s);
      }
    } catch (err) {
      setErroForm(err instanceof Error ? err.message : 'Não foi possível entrar.');
    } finally {
      setOcupado(false);
    }
  }

  async function entrarProfessorForm(e: React.FormEvent) {
    e.preventDefault();
    setErroForm('');
    setOcupado(true);
    try {
      if (ehProfessor && modoCadastro) await cadastrarProfessor(email, senha, apelido);
      else await entrarProfessor(email, senha);
    } catch (err) {
      setErroForm(err instanceof Error ? err.message : 'Não foi possível entrar.');
    } finally {
      setOcupado(false);
    }
  }

  async function sair() {
    if (temSupabase) await sairSupabase();
    localStorage.removeItem('asimov.sessao');
    setSessaoLocal(null);
    setPerfil(null);
    setModuloAtual(null);
    setVista('trilha');
  }

  function abrirModulo(m: Modulo) {
    setModuloAtual(m);
    setCodigo(m.codigoInicial);
    setSaida('');
    setVista('licao');
  }

  async function concluirModulo() {
    if (!moduloAtual) return;
    const novo = { ...progresso, [moduloAtual.id]: true };
    setProgresso(novo);
    if (temSupabase && perfil?.papel === 'aluno') {
      await salvarProgresso(perfil.id, moduloAtual.id).catch(() => undefined);
    } else if (!temSupabase) {
      salvarLS('asimov.progresso', novo);
    }
    setModuloAtual(null);
    setVista('trilha');
  }

  async function recarregarTurmas() {
    if (!perfil) return;
    setTurmas(await minhasTurmas(perfil.id).catch(() => []));
  }

  async function abrirTurma(t: Turma) {
    setTurmaSel(t);
    setAlunos(await alunosDaTurma(t.id).catch(() => []));
  }

  async function novaTurma(e: React.FormEvent) {
    e.preventDefault();
    if (!perfil || !nomeTurma.trim()) return;
    const t = await criarTurma(perfil.id, nomeTurma.trim()).catch(() => null);
    if (t) {
      setNomeTurma('');
      await recarregarTurmas();
    }
  }

  function bloqueado(idx: number) {
    if (idx === 0) return false;
    return !progresso[MODULOS[idx - 1].id];
  }

  useEffect(() => {
    if (ehProf && vista === 'professor') void recarregarTurmas();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vista, ehProf]);

  return (
    <>
      <header className="topo">
        <div className="logo">
          <span className="logo-marca" aria-hidden>A</span>
          Asimov Coding School
        </div>
        <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
          <button type="button" className="btn" onClick={alternar} aria-label="Alternar tema claro/escuro">
            {tema === 'dark' ? '☀️ Claro' : '🌙 Escuro'}
          </button>
          {ehProf && (
            <button
              type="button"
              className="btn"
              onClick={() => setVista(vista === 'professor' ? 'trilha' : 'professor')}
            >
              {vista === 'professor' ? '← Trilha' : 'Painel do professor'}
            </button>
          )}
          {logado && (
            <button type="button" className="btn" onClick={sair}>
              Sair ({nomeExibido})
            </button>
          )}
        </div>
      </header>

      {!logado ? (
        <main className="pagina">
          <form
            className="cartao-login"
            onSubmit={(e) => void (ehProfessor ? entrarProfessorForm(e) : entrarAlunoForm(e))}
          >
            <h1 style={{ marginTop: 0 }}>{ehProfessor ? 'Área do professor' : 'Entrar'}</h1>
            <p className="muted">
              {ehProfessor
                ? 'Professor: entre com seu e-mail para gerenciar turmas e projetos.'
                : 'Use o código da sua turma e o seu apelido. Sem e-mail, sem dados pessoais.'}
            </p>
            <div className="linha-acoes" role="tablist" aria-label="Tipo de conta">
              <button type="button" className="btn" onClick={() => setEhProfessor(false)} aria-pressed={!ehProfessor}>
                Sou aluno
              </button>
              <button type="button" className="btn" onClick={() => setEhProfessor(true)} aria-pressed={ehProfessor}>
                Sou professor
              </button>
            </div>
            {erroForm && (
              <p className="erro-form" role="alert">
                {erroForm}
              </p>
            )}
            {ehProfessor ? (
              <>
                <div className="campo">
                  <label htmlFor="email">E-mail</label>
                  <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
                </div>
                {modoCadastro && (
                  <div className="campo">
                    <label htmlFor="apelidoProf">Seu apelido</label>
                    <input id="apelidoProf" value={apelido} onChange={(e) => setApelido(e.target.value)} autoComplete="nickname" />
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="campo">
                  <label htmlFor="codigo">Código da turma</label>
                  <input id="codigo" value={codigoTurma} onChange={(e) => setCodigoTurma(e.target.value)} placeholder="Ex.: ASIMOV-2026" autoComplete="off" />
                </div>
                <div className="campo">
                  <label htmlFor="apelido">Apelido</label>
                  <input id="apelido" value={apelido} onChange={(e) => setApelido(e.target.value)} placeholder="Ex.: kronos_dev" autoComplete="username" />
                </div>
              </>
            )}
            <div className="campo">
              <label htmlFor="senha">Senha</label>
              <input id="senha" type="password" value={senha} onChange={(e) => setSenha(e.target.value)} autoComplete="current-password" />
            </div>
            <button type="submit" className="btn btn-primario" style={{ width: '100%' }} disabled={ocupado}>
              {ocupado ? 'Um instante…' : modoCadastro ? 'Criar conta' : 'Entrar →'}
            </button>
            <button
              type="button"
              className="btn"
              style={{ width: '100%', marginTop: '0.6rem' }}
              onClick={() => setModoCadastro((v) => !v)}
            >
              {modoCadastro ? 'Já tenho conta — entrar' : 'Primeira vez? Criar conta'}
            </button>
            {!temSupabase && (
              <p className="muted" style={{ fontSize: '0.85rem' }}>
                Modo local (mock): configure o Supabase para contas reais — ver SUPABASE.md.
              </p>
            )}
          </form>
        </main>
      ) : vista === 'professor' && ehProf ? (
        <main className="pagina">
          <h1>Painel do professor</h1>
          <form onSubmit={novaTurma} className="linha-acoes">
            <input
              aria-label="Nome da turma"
              value={nomeTurma}
              onChange={(e) => setNomeTurma(e.target.value)}
              placeholder="Nome da turma (ex.: Turma A — manhã)"
              style={{ padding: '0.55rem 0.8rem', borderRadius: '0.6rem', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--fg)' }}
            />
            <button type="submit" className="btn btn-primario">Criar turma</button>
          </form>
          <div className="grade-modulos">
            {turmas.map((t) => (
              <button key={t.id} type="button" className="cartao-modulo" onClick={() => void abrirTurma(t)}>
                <h3>{t.nome}</h3>
                <p>
                  Código: <strong>{t.codigo_convite}</strong>
                </p>
              </button>
            ))}
          </div>
          {turmas.length === 0 && <p className="muted">Nenhuma turma ainda — crie a primeira acima.</p>}
          {turmaSel && (
            <>
              <h2>Alunos — {turmaSel.nome}</h2>
              {alunos.length === 0 ? (
                <p className="muted">Nenhum aluno matriculado ainda. Compartilhe o código da turma.</p>
              ) : (
                <ul>
                  {alunos.map((a) => (
                    <li key={a.alunoId}>
                      <strong>{a.apelido}</strong> — fase atual: {faseAtual(a.progresso)} ·{' '}
                      {Object.values(a.progresso).filter(Boolean).length}/{MODULOS.length} módulos
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
        </main>
      ) : moduloAtual ? (
        <main className="pagina">
          <button type="button" className="btn" onClick={() => { setModuloAtual(null); setVista('trilha'); }}>
            ← Voltar à trilha
          </button>
          <h1>
            {moduloAtual.numero} — {moduloAtual.titulo}
          </h1>
          <p className="muted">{moduloAtual.descricao}</p>
          <h2>Nesta aula</h2>
          <ol>
            {moduloAtual.aulas.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ol>
          <h2>Editor</h2>
          <EditorCodigo codigo={codigo} aoMudar={setCodigo} />
          <div className="linha-acoes">
            <button
              type="button"
              className="btn btn-primario"
              onClick={() =>
                setSaida('🚧 Runner em breve: o compilador rustneb será embutido via WASM (spike da próxima fase).')
              }
            >
              ▶ Rodar
            </button>
            <button type="button" className="btn" onClick={() => void concluirModulo()}>
              ✓ Concluir módulo
            </button>
          </div>
          <div className="saida" aria-live="polite">
            {saida || 'A saída do seu programa aparece aqui.'}
          </div>
          <p className="muted">
            Big Project do módulo: <strong>{moduloAtual.projetoFinal}</strong> — envio ao professor
            entra na fase de projetos.
          </p>
        </main>
      ) : (
        <main className="pagina">
          <h1>Olá, {nomeExibido}! 👋</h1>
          <p className="muted">
            {perfil?.papel === 'professor'
              ? 'Você entrou como professor. Use o Painel do professor para criar turmas e acompanhar o progresso.'
              : `${concluidos}/${MODULOS.length} módulos concluídos. No seu ritmo — sem datas, sem pressa: build, test, fail, learn, rebuild.`}
          </p>
          <div className="grade-modulos">
            {MODULOS.map((m, idx) => {
              const feito = !!progresso[m.id];
              const travado = bloqueado(idx);
              return (
                <button
                  key={m.id}
                  type="button"
                  className={`cartao-modulo${travado ? ' bloqueado' : ''}`}
                  disabled={travado}
                  onClick={() => abrirModulo(m)}
                >
                  <span className="mod-numero">{m.numero}</span>
                  <h3>{m.titulo}</h3>
                  <p>{m.descricao}</p>
                  <span className="selo">
                    {feito ? '✅ concluído' : travado ? '🔒 conclua o anterior' : '▶ continuar'}
                  </span>
                </button>
              );
            })}
          </div>
        </main>
      )}
    </>
  );
}
