import { useEffect, useMemo, useRef, useState } from 'react';
import { EditorState } from '@codemirror/state';
import { EditorView, basicSetup } from 'codemirror';
import { MODULOS, type Modulo } from './data/trilha';

type Sessao = { apelido: string; codigo: string };
type Progresso = Record<string, boolean>;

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
      view.dispatch({
        changes: { from: 0, to: view.state.doc.length, insert: codigo },
      });
    }
  }, [codigo]);

  return <div ref={ref} className="editor-caixa" aria-label="Editor de código Nebula" />;
}

export default function App() {
  const { tema, alternar } = useTema();
  const [sessao, setSessao] = useState<Sessao | null>(() => lerLS<Sessao | null>('asimov.sessao', null));
  const [progresso, setProgresso] = useState<Progresso>(() => lerLS<Progresso>('asimov.progresso', {}));
  const [moduloAtual, setModuloAtual] = useState<Modulo | null>(null);
  const [codigo, setCodigo] = useState('');
  const [saida, setSaida] = useState('');

  const [codigoTurma, setCodigoTurma] = useState('');
  const [apelido, setApelido] = useState('');
  const [senha, setSenha] = useState('');
  const [erroForm, setErroForm] = useState('');

  const concluidos = useMemo(() => Object.values(progresso).filter(Boolean).length, [progresso]);

  function entrar(e: React.FormEvent) {
    e.preventDefault();
    const cod = codigoTurma.trim().toUpperCase();
    const ap = apelido.trim().toLowerCase();
    if (!cod || !/^[a-z0-9_]{3,20}$/.test(ap) || senha.length < 4) {
      setErroForm('Confira código da turma, apelido (sem acento/espaço) e senha com 4+ caracteres.');
      return;
    }
    // TODO(fase Supabase): resolver o e-mail sintético do código+apelido e autenticar.
    const s = { apelido: ap, codigo: cod };
    salvarLS('asimov.sessao', s);
    setSessao(s);
    setErroForm('');
  }

  function sair() {
    localStorage.removeItem('asimov.sessao');
    setSessao(null);
    setModuloAtual(null);
  }

  function abrirModulo(m: Modulo) {
    setModuloAtual(m);
    setCodigo(m.codigoInicial);
    setSaida('');
  }

  function concluirModulo() {
    if (!moduloAtual) return;
    const novo = { ...progresso, [moduloAtual.id]: true };
    salvarLS('asimov.progresso', novo);
    setProgresso(novo);
    setModuloAtual(null);
  }

  function bloqueado(idx: number) {
    if (idx === 0) return false;
    return !progresso[MODULOS[idx - 1].id];
  }

  return (
    <>
      <header className="topo">
        <div className="logo">
          <span className="logo-marca" aria-hidden> A </span>
          Asimov Coding School
        </div>
        <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
          <button type="button" className="btn" onClick={alternar} aria-label="Alternar tema claro/escuro">
            {tema === 'dark' ? '☀️ Claro' : '🌙 Escuro'}
          </button>
          {sessao && (
            <button type="button" className="btn" onClick={sair}>
              Sair ({sessao.apelido})
            </button>
          )}
        </div>
      </header>

      {!sessao ? (
        <main className="pagina">
          <form className="cartao-login" onSubmit={entrar}>
            <h1 style={{ marginTop: 0 }}>Entrar</h1>
            <p className="muted">
              Use o código da sua turma e o seu apelido. Sem conta, sem cadastro de
              e-mail: é só código + apelido + senha.
            </p>
            {erroForm && <p className="erro-form" role="alert">{erroForm}</p>}
            <div className="campo">
              <label htmlFor="codigo">Código da turma</label>
              <input
                id="codigo"
                value={codigoTurma}
                onChange={(e) => setCodigoTurma(e.target.value)}
                placeholder="Ex.: ASIMOV-2026"
                autoComplete="off"
              />
            </div>
            <div className="campo">
              <label htmlFor="apelido">Apelido</label>
              <input
                id="apelido"
                value={apelido}
                onChange={(e) => setApelido(e.target.value)}
                placeholder="Ex.: kronos_dev"
                autoComplete="username"
              />
            </div>
            <div className="campo">
              <label htmlFor="senha">Senha</label>
              <input
                id="senha"
                type="password"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                autoComplete="current-password"
              />
            </div>
            <button type="submit" className="btn btn-primario" style={{ width: '100%' }}>
              Entrar →
            </button>
            <p className="muted" style={{ fontSize: '0.85rem' }}>
              Protótipo local: a autenticação real (Supabase) entra na próxima fase.
            </p>
          </form>
        </main>
      ) : moduloAtual ? (
        <main className="pagina">
          <button type="button" className="btn" onClick={() => setModuloAtual(null)}>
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
                setSaida(
                  '🚧 Runner em breve: o compilador rustneb será embutido via WASM (spike da próxima fase).',
                )
              }
            >
              ▶ Rodar
            </button>
            <button type="button" className="btn" onClick={concluirModulo}>
              ✓ Concluir módulo (mock local)
            </button>
          </div>
          <div className="saida" aria-live="polite">
            {saida || 'A saída do seu programa aparece aqui.'}
          </div>
          <p className="muted">
            Big Project do módulo: <strong>{moduloAtual.projetoFinal}</strong> — envio ao
            professor entra na fase de projetos.
          </p>
        </main>
      ) : (
        <main className="pagina">
          <h1>Olá, {sessao.apelido}! 👋</h1>
          <p className="muted">
            Turma <strong>{sessao.codigo}</strong> · {concluidos}/{MODULOS.length} módulos
            concluídos. No seu ritmo — sem datas, sem pressa: build, test, fail, learn, rebuild.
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
