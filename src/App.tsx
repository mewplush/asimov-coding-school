import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { EditorState } from '@codemirror/state';
import {
  EditorView,
  keymap,
  hoverTooltip,
  lineNumbers,
  highlightActiveLineGutter,
  highlightSpecialChars,
  drawSelection,
  dropCursor,
  rectangularSelection,
  crosshairCursor,
  highlightActiveLine,
} from '@codemirror/view';
import { autocompletion, completionKeymap, closeBrackets, snippetCompletion, type Completion, type CompletionContext } from '@codemirror/autocomplete';
import { linter, lintKeymap, type Diagnostic as CmDiagnostic } from '@codemirror/lint';
import { searchKeymap, highlightSelectionMatches } from '@codemirror/search';
import { history, defaultKeymap, historyKeymap } from '@codemirror/commands';
import { foldGutter, bracketMatching, indentOnInput, foldKeymap } from '@codemirror/language';
import { StreamLanguage, syntaxHighlighting, HighlightStyle } from '@codemirror/language';
import { indentWithTab } from '@codemirror/commands';
import { tags as t } from '@lezer/highlight';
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
  registrarTempo,
  criarTurma,
  minhasTurmas,
  alunosDaTurma,
  salvarProjetoEnvio,
  meusProjetos,
  projetosDaTurma,
  avaliarProjeto,
  registrarConquista,
  minhasConquistas,
  salvarPetAvatar,
  enviarZipProjeto,
  urlZipProjeto,
  listarProfessoresTurma,
  convidarProfessor,
  datasProgressoCompleto,
  datasProgresso,
  apelidoValido,
  type ProfessorDaTurma,
  type Perfil,
  type Turma,
  type AlunoDaTurma,
  type ProjetoEnvio,
} from './lib/supabase';
import { executarNebula, diagnosticarNebula, formatarNebula, type ResultadoExecucao } from './lib/runner';
import { DOCS_NEBULA } from './data/docsNebula';
import { FUNCOES_EMBUTIDAS } from './data/funcoesNebula';
import { LICOES, type Licao } from './data/licoes';
import { QUIZ } from './data/quizzes';
import { BIG_ESPERADO, PREVISOES } from './data/cenarios';
import { calcularXP, nivelDoXP, requisitoForma, requisitoCor, requisitoAcessorio, filaRevisao, diasDesde, formatarDuracao } from './lib/xp';
import {
  PetSvg,
  PET_PADRAO,
  FORMAS_PET,
  CORES_PET,
  ACESSORIOS_PET,
  type PetConfig,
  type HumorPet,
} from './components/Pet';

type SessaoLocal = { apelido: string; codigo: string; papel?: 'aluno' | 'professor' };
type Progresso = Record<string, boolean>;
type Vista = 'trilha' | 'licao' | 'aula' | 'pet' | 'professor';
type ProjetoLocal = ProjetoEnvio;

const TOTAL_LICOES = Object.values(LICOES).reduce((acc, arr) => acc + arr.length, 0);

const ROTULO_BADGE: Record<string, string> = {
  'primeira-licao': ' Primeira lição',
  'primeiro-modulo': ' Primeiro módulo',
  'metade-trilha': ' Metade da trilha',
  'ponte-java': ' Ponte para o Java',
  'trilha-completa': ' Trilha completa',
};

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

function RoboMarca() {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
      <line x1="24" y1="9" x2="24" y2="14" />
      <circle cx="24" cy="7" r="2.2" fill="currentColor" stroke="none" />
      <rect x="8" y="14" width="32" height="27" rx="11" />
      <circle cx="18" cy="26" r="2.1" fill="currentColor" stroke="none" />
      <circle cx="30" cy="26" r="2.1" fill="currentColor" stroke="none" />
      <path d="M18 44c1.5-2 4-3 6-3s4.5 1 6 3" />
    </svg>
  );
}

function Icone({ nome }: { nome: string }) {
  const p = {
    play: <path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none" />,
    check: <path d="m4.5 12.5 5 5L19.5 7" />,
    lock: (
      <>
        <rect x="5" y="11" width="14" height="9" rx="2" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
        <circle cx="12" cy="15.5" r="1.3" fill="currentColor" stroke="none" />
      </>
    ),
    target: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="12" cy="12" r="4.8" />
        <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
      </>
    ),
    flame: (
      <path
        d="M12 2.8c1.1 3-2.2 4.6-2.2 7.1a2.2 2.2 0 0 0 4.4 0c1.9 1.5 3 3.4 3 5.6A5.7 5.7 0 0 1 11.5 21 5.8 5.8 0 0 1 5.7 15.5C5.7 9.4 10.8 6.9 12 2.8z"
        fill="currentColor"
        stroke="none"
      />
    ),
    trophy: (
      <>
        <path d="M8 4h8v5a4 4 0 0 1-8 0z" />
        <path d="M8 5.2H4.8a.8.8 0 0 0-.8.8c0 2 1.5 3.4 3.6 3.6M16 5.2h3.2a.8.8 0 0 1 .8.8c0 2-1.5 3.4-3.6 3.6" />
        <path d="M12 13v3M8.5 20h7M12 16v4" />
      </>
    ),
    download: (
      <>
        <path d="M12 3v11" />
        <path d="m6.5 10 5.5 5.5L17.5 10" />
        <path d="M4 20.5h16" />
      </>
    ),
    save: (
      <>
        <path d="M5 3h11l3 3v15H5z" />
        <path d="M8 3v5h7V3" />
        <rect x="8" y="13" width="8" height="8" />
      </>
    ),
    send: (
      <>
        <path d="M21.5 2.5 11 13" />
        <path d="M21.5 2.5 14.3 21.5l-3.4-6.9L4 10.7z" />
      </>
    ),
    box: (
      <>
        <path d="M3 8l9-5 9 5v8l-9 5-9-5z" />
        <path d="m3 8 9 5 9-5" />
        <path d="M12 13v8" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="8" r="3.2" />
        <path d="M3.5 19.5c.8-3.2 2.9-5 5.5-5s4.7 1.8 5.5 5" />
        <path d="M15.8 5.3a3.2 3.2 0 0 1 0 5.8M17.9 15c1.3.8 2.2 2.2 2.6 4.5" />
      </>
    ),
    printer: (
      <>
        <path d="M6 9V3h12v6" />
        <rect x="4" y="9" width="16" height="7" rx="2" />
        <path d="M6 14h12v7H6z" />
      </>
    ),
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
      </>
    ),
    moon: <path d="M20 13.8A8.2 8.2 0 1 1 10.2 4a6.6 6.6 0 0 0 9.8 9.8z" />,
  }[nome] ?? null;
  return (
    <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {p}
    </svg>
  );
}

const LOGO_ASIMOV = `${import.meta.env.BASE_URL}marca/asimov-logo.png`;
const TRIANGULO_ASIMOV = `${import.meta.env.BASE_URL}marca/asimov-triangulo.png`;

function LogoAsimov({ className }: { className?: string }) {
  return <img className={className} src={LOGO_ASIMOV} alt="Logo oficial da Asimov FTC #21081" />;
}

function Splash() {
  const [pct, setPct] = useState(0);
  const [sumiu, setSumiu] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem('asimov.splash')) {
      setSumiu(true);
      return;
    }
    const ini = Date.now();
    const iv = setInterval(() => {
      const p = Math.min(100, Math.round(((Date.now() - ini) / 850) * 100));
      setPct(p);
      if (p >= 100) {
        clearInterval(iv);
        sessionStorage.setItem('asimov.splash', '1');
        setTimeout(() => setSumiu(true), 200);
      }
    }, 40);
    return () => clearInterval(iv);
  }, []);
  if (sumiu) return null;
  return (
    <div className={`splash${pct >= 100 ? ' splash-fora' : ''}`} aria-hidden="true">
      <img className="splash-triangulo" src={TRIANGULO_ASIMOV} alt="" />
      <span className="splash-pct">{pct}%</span>
    </div>
  );
}

function PreverDoModulo({
  moduloId,
  jaFeito,
  aoConcluir,
}: {
  moduloId: string;
  jaFeito: boolean;
  aoConcluir: () => void;
}) {
  const prev = PREVISOES[moduloId];
  const [escolhida, setEscolhida] = useState<number | null>(null);
  if (!prev) return null;
  if (jaFeito && escolhida === null) {
    return (
      <section className="cartao-desafio prever">
        <h2>Prever a saída</h2>
        <p className="ok-msg">✓ Previsão já acertada neste módulo.</p>
      </section>
    );
  }
  return (
    <section className="cartao-desafio prever">
      <h2>Prever a saída</h2>
      <pre className="codigo-projeto prever-codigo">{prev.codigo}</pre>
      <p>
        <strong>{partesRicas(prev.pergunta)}</strong>
      </p>
      <div className="quiz-opcoes">
        {prev.opcoes.map((op, i) => {
          const certa = escolhida !== null && i === prev.correta;
          const errada = escolhida === i && i !== prev.correta;
          return (
            <button
              key={i}
              type="button"
              className={`quiz-opcao${certa ? ' certa' : ''}${errada ? ' errada' : ''}`}
              disabled={escolhida !== null}
              onClick={() => {
                setEscolhida(i);
                if (i === prev.correta) aoConcluir();
              }}
            >
              {partesRicas(op)}
            </button>
          );
        })}
      </div>
      {escolhida !== null && (
        <p className={escolhida === prev.correta ? 'ok-msg' : 'erro-form'}>
          {escolhida === prev.correta ? '✓ Isso aí!' : 'Não foi dessa vez.'} {partesRicas(prev.explicacao)}
        </p>
      )}
    </section>
  );
}

function QuizDoModulo({
  moduloId,
  jaConcluido,
  aoConcluir,
  pet,
}: {
  moduloId: string;
  jaConcluido: boolean;
  aoConcluir: (acertos: number) => void;
  pet: PetConfig;
}) {
  const perguntas = QUIZ[moduloId] ?? [];
  const [idx, setIdx] = useState(0);
  const [escolhida, setEscolhida] = useState<number | null>(null);
  const [acertos, setAcertos] = useState(0);
  const [terminou, setTerminou] = useState(false);
  if (!perguntas.length) return null;
  if (jaConcluido && !terminou) {
    return (
      <section className="cartao-desafio quiz">
        <div className="quiz-topo">
          <h2><Icone nome="target" /> Quiz do módulo</h2>
          <PetSvg config={pet} humor="feliz" className="pet-quiz" />
        </div>
        <p className="ok-msg">✓ Quiz concluído. Bom trabalho!</p>
      </section>
    );
  }
  const p = perguntas[idx];
  const ultima = idx + 1 === perguntas.length;
  function responder(i: number) {
    if (escolhida !== null) return;
    setEscolhida(i);
    const total = acertos + (i === p.correta ? 1 : 0);
    setAcertos(total);
    if (ultima) {
      setTerminou(true);
      aoConcluir(total);
    }
  }
  return (
    <section className="cartao-desafio quiz">
      <div className="quiz-topo">
        <h2><Icone nome="target" /> Quiz do módulo</h2>
        <PetSvg config={pet} humor={terminou ? (acertos >= 2 ? 'celebrando' : 'ops') : escolhida === null ? 'pensando' : escolhida === p.correta ? 'feliz' : 'ops'} className="pet-quiz" />
      </div>
      {!terminou ? (
        <>
          <p className="muted" style={{ marginTop: 0 }}>
            Pergunta {idx + 1} de {perguntas.length}
          </p>
          <p>
            <strong>{partesRicas(p.pergunta)}</strong>
          </p>
          <div className="quiz-opcoes">
            {p.opcoes.map((op, i) => {
              const certa = escolhida !== null && i === p.correta;
              const errada = escolhida === i && i !== p.correta;
              return (
                <button
                  key={i}
                  type="button"
                  className={`quiz-opcao${certa ? ' certa' : ''}${errada ? ' errada' : ''}`}
                  disabled={escolhida !== null}
                  onClick={() => responder(i)}
                >
                  {partesRicas(op)}
                </button>
              );
            })}
          </div>
          {escolhida !== null && (
            <>
              <p className={escolhida === p.correta ? 'ok-msg' : 'erro-form'}>
                {escolhida === p.correta ? '✓ Isso aí!' : 'Não foi dessa vez.'} {partesRicas(p.explicacao)}
              </p>
              {!ultima && (
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    setIdx(idx + 1);
                    setEscolhida(null);
                  }}
                >
                  Próxima pergunta →
                </button>
              )}
            </>
          )}
        </>
      ) : (
        <>
          <p className={acertos >= 2 ? 'ok-msg' : 'erro-form'}>
            {acertos}/{perguntas.length} acertos.{' '}
            {acertos === perguntas.length
              ? 'Perfeito!'
              : acertos >= 2
                ? 'Bom trabalho!'
                : 'Precisa de pelo menos 2 acertos para concluir.'}
          </p>
          {acertos < 2 && (
            <button
              type="button"
              className="btn"
              onClick={() => {
                setIdx(0);
                setEscolhida(null);
                setAcertos(0);
                setTerminou(false);
              }}
            >
              Tentar de novo
            </button>
          )}
        </>
      )}
    </section>
  );
}

const PALAVRAS_NEBULA = new Set([
  'declarar', 'se', 'senão', 'senao', 'então', 'entao', 'enquanto', 'para', 'cada', 'em', 'faca', 'faça', 'fim',
  'funcao', 'função', 'retornar', 'classe', 'extende', 'construtor', 'esse', 'estatico', 'estático', 'importar', 'de',
  'tentar', 'capturar', 'conferir', 'verdadeiro', 'falso', 'e', 'ou', 'nao', 'não', 'como',
]);
const TIPOS_NEBULA = new Set(['inteiro', 'texto', 'real', 'booleano', 'lista', 'dicionario', 'número', 'numero', 'qualquer']);

const modoNebula = StreamLanguage.define({
  name: 'nebula',
  token(stream): string | null {
    if (stream.sol() && stream.peek() === '#') {
      stream.skipToEnd();
      return 'comment';
    }
    if (stream.peek() === '"') {
      stream.next();
      while (!stream.eol()) {
        const c = stream.next();
        if (c === '"') break;
        if (c === '\\') stream.next();
      }
      return 'string';
    }
    if (/[0-9]/.test(stream.peek() ?? '')) {
      stream.eatWhile(/[0-9.]/);
      return 'number';
    }
    const m = stream.match(/^[\wÀ-ÿ]+/) as string[] | null;
    if (m) {
      const w = m[0];
      if (PALAVRAS_NEBULA.has(w)) return 'keyword';
      if (TIPOS_NEBULA.has(w)) return 'typeName';
      return stream.peek() === '(' ? 'function' : 'variableName';
    }
    stream.next();
    return null;
  },
});

const destaqueNebula = HighlightStyle.define([
  { tag: t.keyword, color: '#c9a3e8', fontWeight: '700' },
  { tag: t.string, color: '#f3e8ff' },
  { tag: t.number, color: '#ffffff', fontWeight: '700' },
  { tag: t.comment, color: 'rgb(225 208 243 / 0.45)', fontStyle: 'italic' },
  { tag: t.typeName, color: '#9a6bc9', fontWeight: '700' },
  { tag: t.function(t.variableName), color: '#ffffff', fontWeight: '700' },
  { tag: t.variableName, color: '#e1d0f3' },
]);

const temaEditorEscuro = EditorView.theme(
  {
    '&': { backgroundColor: '#120a1f', color: '#e1d0f3' },
    '.cm-gutters': {
      backgroundColor: '#0d0716',
      borderRight: '1px solid rgb(225 208 243 / 0.14)',
      color: 'rgb(225 208 243 / 0.4)',
    },
    '.cm-activeLineGutter': { backgroundColor: 'rgb(102 45 145 / 0.25)', color: '#e1d0f3' },
    '.cm-activeLine': { backgroundColor: 'rgb(102 45 145 / 0.16)' },
    '.cm-selectionBackground': { backgroundColor: 'rgb(102 45 145 / 0.45)' },
    '.cm-cursor': { borderLeftColor: '#e1d0f3' },
  },
  { dark: true },
);

const EXTENSOES_BASE = [
  lineNumbers(),
  highlightActiveLineGutter(),
  highlightSpecialChars(),
  history(),
  foldGutter(),
  drawSelection(),
  dropCursor(),
  EditorState.allowMultipleSelections.of(true),
  indentOnInput(),
  bracketMatching(),
  closeBrackets(),
  rectangularSelection(),
  crosshairCursor(),
  highlightActiveLine(),
  highlightSelectionMatches(),
  keymap.of([...defaultKeymap, ...searchKeymap, ...historyKeymap, ...foldKeymap, ...completionKeymap, ...lintKeymap]),
];

const OPCOES_COMPLETION: Completion[] = [
  ...Object.entries(DOCS_NEBULA).map(([label, doc]) => ({
    label,
    type: PALAVRAS_NEBULA.has(label) ? 'keyword' : 'function',
    detail: doc.assinatura,
    info: doc.texto,
  })),
  ...FUNCOES_EMBUTIDAS.filter((f) => !(f in DOCS_NEBULA)).map((f) => ({
    label: f,
    type: 'function',
    detail: 'função embutida',
  })),
  snippetCompletion('se ${1:condicao} entao\n\t${2}\nfim', {
    label: 'se ... entao',
    type: 'snippet',
    detail: 'estrutura condicional',
  }),
  snippetCompletion('enquanto ${1:condicao} faca\n\t${2}\nfim', {
    label: 'enquanto ... faca',
    type: 'snippet',
    detail: 'repetição enquanto',
  }),
  snippetCompletion('para cada ${1:item} em ${2:lista} faca\n\t${3}\nfim', {
    label: 'para cada ... em ... faca',
    type: 'snippet',
    detail: 'percorrer lista',
  }),
  snippetCompletion('funcao ${1:nome} usando (${2}) -> ${3:tipo}\n\t${4}\nfim', {
    label: 'funcao ... usando (...)',
    type: 'snippet',
    detail: 'declarar função',
  }),
  snippetCompletion('classe ${1:Nome}\n\tconstrutor(esse)\n\t\t${2}\n\tfim\nfim', {
    label: 'classe ...',
    type: 'snippet',
    detail: 'declarar classe',
  }),
  snippetCompletion('declarar ${1:nome} = ${2:valor}', {
    label: 'declarar ... = ...',
    type: 'snippet',
    detail: 'criar variável',
  }),
];

function fonteCompletar(context: CompletionContext) {
  const palavra = context.matchBefore(/[\wÀ-ÿ]+/);
  if (!palavra && !context.explicit) return null;
  return { from: palavra ? palavra.from : context.pos, options: OPCOES_COMPLETION, validFor: /^[\wÀ-ÿ]*$/ };
}

const hoverNebula = hoverTooltip((view, pos) => {
  const linha = view.state.doc.lineAt(pos);
  const textoLinha = linha.text;
  let a = pos - linha.from;
  let b = a;
  while (a > 0 && /[\wÀ-ÿ]/.test(textoLinha[a - 1])) a--;
  while (b < textoLinha.length && /[\wÀ-ÿ]/.test(textoLinha[b])) b++;
  const nome = textoLinha.slice(a, b);
  const doc =
    DOCS_NEBULA[nome] ??
    DOCS_NEBULA[nome.toLowerCase()] ??
    (FUNCOES_EMBUTIDAS.includes(nome)
      ? { assinatura: `${nome}(...)`, texto: 'Função embutida da linguagem Nebula, disponível em todo programa.' }
      : null);
  if (!doc) return null;
  return {
    pos: linha.from + a,
    end: linha.from + b,
    above: true,
    create() {
      const dom = document.createElement('div');
      dom.className = 'hover-doc';
      const titulo = document.createElement('strong');
      titulo.textContent = doc.assinatura;
      const corpo = document.createElement('p');
      corpo.textContent = doc.texto;
      dom.append(titulo, corpo);
      return { dom };
    },
  };
});

function EditorCodigo({
  codigo,
  aoMudar,
  onRodar,
  executando,
}: {
  codigo: string;
  aoMudar: (c: string) => void;
  onRodar?: () => void;
  executando?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const [fonte, setFonte] = useState(15);
  const [problemasAberto, setProblemasAberto] = useState(false);
  const [diagnosticos, setDiagnosticos] = useState<
    { de: number; ate: number; linha: number; coluna: number; mensagem: string }[]
  >([]);

  const lintNebula = linter(
    async (view) => {
      try {
        const bruto = await diagnosticarNebula(view.state.doc.toString());
        const lista = (
          Array.isArray(bruto) ? bruto : []
        ) as { line: number; column: number; end_line?: number; end_column?: number; code?: string; severity?: string; message?: string }[];
        const doc = view.state.doc;
        const itens = lista.map((d) => {
          const linha = Math.max(1, Math.min(d.line || 1, doc.lines));
          const de = Math.min(doc.length, doc.line(linha).from + Math.max(0, (d.column || 1) - 1));
          const linhaFim = Math.max(linha, Math.min(d.end_line || linha, doc.lines));
          const ate = Math.max(
            de + 1,
            Math.min(doc.length, doc.line(linhaFim).from + Math.max(0, (d.end_column || (d.column || 1) + 1) - 1)),
          );
          return {
            de,
            ate,
            linha,
            coluna: d.column || 1,
            severa: d.severity ?? 'erro',
            mensagem: `${d.code ?? 'NEB'}: ${d.message ?? 'erro'}`,
          };
        });
        setDiagnosticos(itens.map(({ de, ate, linha, coluna, mensagem }) => ({ de, ate, linha, coluna, mensagem })));
        const cm: CmDiagnostic[] = itens.map((i) => ({
          from: i.de,
          to: i.ate,
          severity: i.severa === 'aviso' ? 'warning' : 'error',
          message: i.mensagem,
        }));
        return cm;
      } catch {
        return [];
      }
    },
    { delay: 400 },
  );

  async function formatarEditor() {
    const view = viewRef.current;
    if (!view) return;
    try {
      const atual = view.state.doc.toString();
      const novo = await formatarNebula(atual);
      if (novo !== atual) {
        const cursor = Math.min(view.state.selection.main.anchor, novo.length);
        view.dispatch({ changes: { from: 0, to: atual.length, insert: novo }, selection: { anchor: cursor } });
        aoMudar(novo);
      }
    } catch {
      // Se a formatação falhar, mantém o código como está.
    }
  }

  useEffect(() => {
    if (!ref.current) return;
    const view = new EditorView({
      parent: ref.current,
      state: EditorState.create({
        doc: codigo,
        extensions: [
          ...EXTENSOES_BASE,
          keymap.of([indentWithTab]),
          modoNebula,
          syntaxHighlighting(destaqueNebula),
          temaEditorEscuro,
          autocompletion({ override: [fonteCompletar] }),
          hoverNebula,
          lintNebula,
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

  return (
    <div className="editor-caixa">
      <div className="editor-abas">
        <span className="editor-aba">app.neb</span>
        <span className="editor-aba-dir">
          <span className="editor-linguagem">Nebula · WASM</span>
          <button type="button" className="btn btn-mini" onClick={() => void formatarEditor()} title="Formatar com neb fmt">
            Formatar
          </button>
          <button
            type="button"
            className={`btn btn-mini btn-toggle${problemasAberto ? ' ativo' : ''}`}
            aria-pressed={problemasAberto}
            onClick={() => setProblemasAberto((v) => !v)}
          >
            Problems{diagnosticos.length ? ` (${diagnosticos.length})` : ''}
          </button>
          <button type="button" className="btn btn-mini" onClick={() => setFonte((f) => Math.max(11, f - 1))} aria-label="Diminuir fonte do editor">
            A-
          </button>
          <button type="button" className="btn btn-mini" onClick={() => setFonte((f) => Math.min(22, f + 1))} aria-label="Aumentar fonte do editor">
            A+
          </button>
          {onRodar && (
            <button
              type="button"
              className="btn btn-primario btn-rodar-topo"
              disabled={executando}
              onClick={onRodar}
            >
              {executando ? 'Rodando…' : (
                <>
                  <Icone nome="play" /> Rodar
                </>
              )}
            </button>
          )}
        </span>
      </div>
      <div ref={ref} style={{ fontSize: fonte }} aria-label="Editor de código Nebula" />
      {problemasAberto && (
        <div className="problemas-lista">
          {diagnosticos.length === 0 ? (
            <p className="problema-ok">Nenhum problema. Código limpo.</p>
          ) : (
            diagnosticos.map((d, i) => (
              <button
                key={i}
                type="button"
                className="problema-item"
                onClick={() => {
                  const v = viewRef.current;
                  if (v) {
                    v.dispatch({ selection: { anchor: d.de }, scrollIntoView: true });
                    v.focus();
                  }
                }}
              >
                L{d.linha}:{d.coluna} · {d.mensagem}
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}

/** Dias seguidos de atividade (estilo Duolingo): conta para trás de hoje (ou ontem). */
function diasSeguidos(datas: string[]): number {
  const conjunto = new Set(datas);
  const hoje = new Date();
  const chave = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const cursor = new Date(hoje);
  if (!conjunto.has(chave(cursor))) cursor.setDate(cursor.getDate() - 1);
  let total = 0;
  while (conjunto.has(chave(cursor))) {
    total++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return total;
}

function faseAtual(progresso: Progresso): string {
  for (const m of MODULOS) {
    if (!progresso[m.id]) {
      const ls = LICOES[m.id] ?? [];
      const feitas = ls.filter((l) => progresso[l.id]).length;
      const sufixo = feitas > 0 ? ` (${feitas}/${ls.length} lições)` : '';
      return `${m.numero}: ${m.titulo}${sufixo}`;
    }
  }
  return 'Trilha concluída 🎉';
}

function licoesDe(moduloId: string): Licao[] {
  return LICOES[moduloId] ?? [];
}

/** Trechos corridos com código inline em destaque (Courier New, estilo W3Schools):
 *  `código`, "texto exato", chamadas nome(...), índices nome[...] e ${interpolação}. */
function partesRicas(t: string) {
  const regex = /(\*\*[^*]+\*\*|`[^`]+`|\$\{[^}]+\}|[\wÀ-ÿ]+(?:\.[\wÀ-ÿ]+)*\([^)]*\)|[\wÀ-ÿ]+\[[^\]]+\]|"[^"]*"|\(ex\.:\s*[^)]*\)|\(exemplo[^)]*\))/g;
  return t.split(regex).filter(Boolean).map((parte, j) => {
    if (parte.startsWith('**') && parte.endsWith('**')) return <strong key={j}>{parte.slice(2, -2)}</strong>;
    if (parte.startsWith('`') && parte.endsWith('`')) return <code key={j} className="cod">{parte.slice(1, -1)}</code>;
    if (parte.startsWith('"') && parte.endsWith('"') && parte.length > 1) return <code key={j} className="cod">{parte}</code>;
    if (/^\(ex/i.test(parte)) return <code key={j} className="cod">{parte}</code>;
    if (/^(?:\$\{[^}]+\}|[\wÀ-ÿ]+(?:\.[\wÀ-ÿ]+)*\([^)]*\)|[\wÀ-ÿ]+\[[^\]]+\])$/.test(parte)) return <code key={j} className="cod">{parte}</code>;
    return <span key={j}>{parte}</span>;
  });
}

/** Texto da lição: parágrafos, bullets "•" e trechos `código`/**negrito**. */
function renderTextoLicao(texto: string) {
  const rico = partesRicas;
  return texto.split('\n\n').map((p, i) => {
    const linhas = p.split('\n');
    if (linhas.every((l) => l.trim().startsWith('•'))) {
      return (
        <ul key={i}>
          {linhas.map((l, j) => (
            <li key={j}>{rico(l.trim().slice(1).trim())}</li>
          ))}
        </ul>
      );
    }
    return (
      <p key={i}>
        {linhas.map((l, j) => (
          <span key={j}>
            {j > 0 && <br />}
            {rico(l)}
          </span>
        ))}
      </p>
    );
  });
}

function tituloModulo(moduloId: string): string {
  const m = MODULOS.find((x) => x.id === moduloId);
  return m ? `${m.numero}: ${m.titulo}` : moduloId;
}

export default function App() {
  const { tema, alternar } = useTema();
  const [vista, setVista] = useState<Vista>('trilha');
  const [moduloAtual, setModuloAtual] = useState<Modulo | null>(null);
  const [licaoAtual, setLicaoAtual] = useState<{ modulo: Modulo; indice: number } | null>(null);
  const [arquivoZip, setArquivoZip] = useState<File | null>(null);
  const [urlsZip, setUrlsZip] = useState<Record<string, string>>({});
  const [codigo, setCodigo] = useState('');
  const [entradaTexto, setEntradaTexto] = useState('');
  const [resultado, setResultado] = useState<ResultadoExecucao | null>(null);
  const [executando, setExecutando] = useState(false);
  const [desafioStatus, setDesafioStatus] = useState<'idle' | 'passou' | 'falhou'>('idle');
  const [msgProjeto, setMsgProjeto] = useState('');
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
  const [erroSessao, setErroSessao] = useState('');

  const [turmas, setTurmas] = useState<Turma[]>([]);
  const [nomeTurma, setNomeTurma] = useState('');
  const [alunos, setAlunos] = useState<AlunoDaTurma[]>([]);
  const [enviosTurma, setEnviosTurma] = useState<ProjetoEnvio[]>([]);
  const [feedbacks, setFeedbacks] = useState<Record<string, string>>({});
  const [turmaSel, setTurmaSel] = useState<Turma | null>(null);

  const [projetos, setProjetos] = useState<ProjetoLocal[]>([]);
  const [conquistas, setConquistas] = useState<string[]>([]);
  const [diasAtividade, setDiasAtividade] = useState<string[]>([]);
  const [professoresTurma, setProfessoresTurma] = useState<ProfessorDaTurma[]>([]);
  const [emailConvidado, setEmailConvidado] = useState('');
  const [msgConvidado, setMsgConvidado] = useState('');
  const [buscaAluno, setBuscaAluno] = useState('');
  const [alunoSelId, setAlunoSelId] = useState<string | null>(null);
  const [petConfig, setPetConfig] = useState<PetConfig>(() => {
    try {
      const salvo = localStorage.getItem('asimov.pet');
      return salvo ? { ...PET_PADRAO, ...(JSON.parse(salvo) as Partial<PetConfig>) } : PET_PADRAO;
    } catch {
      return PET_PADRAO;
    }
  });
  const [humorPreview, setHumorPreview] = useState<HumorPet>('normal');
  const [msgPet, setMsgPet] = useState('');
  const [msgRascunho, setMsgRascunho] = useState('');
  const inicioLicaoRef = useRef<number | null>(null);
  const tempoSessaoRef = useRef<Record<string, number>>({});
  const [resultadosBig, setResultadosBig] = useState<{ ok: boolean; obtido: string }[] | null>(null);
  const [executandoBig, setExecutandoBig] = useState(false);

  function lerRascunho(chave: string): { codigo: string; entrada: string; salvoEm: string } | null {
    try {
      const v = localStorage.getItem(`asimov.rascunho:${chave}`);
      return v ? (JSON.parse(v) as { codigo: string; entrada: string; salvoEm: string }) : null;
    } catch {
      return null;
    }
  }

  function limparRascunho(chave: string) {
    localStorage.removeItem(`asimov.rascunho:${chave}`);
  }

  // Autosave do rascunho (lição ou capstone) neste aparelho, com debounce.
  useEffect(() => {
    if (!moduloAtual) return;
    if (!licaoAtual && vista !== 'licao') return;
    const chave = licaoAtual ? licaoAtual.modulo.id + '/' + licaoAtual.modulo.id + '-' + (licaoAtual.indice + 1) : moduloAtual.id;
    const idLicao = licaoAtual ? licoesDe(licaoAtual.modulo.id)[licaoAtual.indice]?.id : undefined;
    const chaveFinal = idLicao ?? chave;
    const inicial = licaoAtual
      ? (licoesDe(licaoAtual.modulo.id)[licaoAtual.indice]?.codigoInicial ?? '')
      : moduloAtual.codigoInicial;
    if (codigo === inicial && entradaTexto === '') return;
    const timer = setTimeout(() => {
      const salvoEm = new Date().toISOString();
      salvarLS(`asimov.rascunho:${chaveFinal}`, { codigo, entrada: entradaTexto, salvoEm });
      setMsgRascunho(
        `Rascunho salvo neste aparelho às ${new Date(salvoEm).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`,
      );
    }, 900);
    return () => clearTimeout(timer);
  }, [codigo, entradaTexto, vista, moduloAtual, licaoAtual]);
  const [datasRec, setDatasRec] = useState<Record<string, string>>({});
  const [olharHero, setOlharHero] = useState({ dx: 0, dy: 0 });
  const [olharPet, setOlharPet] = useState({ dx: 0, dy: 0 });
  const [olharLogin, setOlharLogin] = useState({ dx: 0, dy: 0 });
  const heroPetRef = useRef<HTMLButtonElement>(null);
  const petPreviewRef = useRef<HTMLDivElement>(null);
  const loginPetRef = useRef<HTMLDivElement>(null);

  const ehAlunoLocal = !temSupabase && sessaoLocal?.papel !== 'professor';

  const carregarSessaoSupabase = useCallback(async (userId: string) => {
    try {
      const p = await carregarPerfil(userId);
      setPerfil(p);
      setErroSessao('');
      if (p?.avatar) setPetConfig({ ...PET_PADRAO, ...p.avatar });
      if (p?.papel === 'aluno') {
        const prog = await carregarProgresso(userId).catch(() => ({} as Progresso));
        setProgresso(prog);
        const [proj, conqu] = await Promise.all([
          meusProjetos(userId).catch(() => [] as ProjetoEnvio[]),
          minhasConquistas(userId).catch(() => [] as string[]),
        ]);
        setProjetos(proj);
        setConquistas(conqu);
        datasProgresso(userId).then(setDiasAtividade).catch(() => undefined);
        datasProgressoCompleto(userId).then(setDatasRec).catch(() => undefined);
      }
    } catch (err) {
      console.error('[Asimov] falha ao carregar sessão:', err);
      setErroSessao(
        'Não consegui carregar seu perfil no servidor (erro de conexão ou de permissão no banco). Seus dados locais estão salvos no aparelho: tente sair e entrar de novo.',
      );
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
    if (!temSupabase) {
      setProgresso(lerLS<Progresso>('asimov.progresso', {}));
      setProjetos(lerLS<ProjetoLocal[]>('asimov.projetos', []));
      setConquistas(lerLS<string[]>('asimov.conquistas', []));
      setDiasAtividade(lerLS<string[]>('asimov.dias', []));
      setDatasRec(lerLS<Record<string, string>>('asimov.progresso-datas', {}));
    }
  }, []);

  const alunoIdAtual = perfil?.papel === 'aluno' ? perfil.id : null;
  const concluidos = useMemo(() => MODULOS.filter((m) => progresso[m.id]).length, [progresso]);
  const streakDias = diasSeguidos(diasAtividade);
  const xp = calcularXP(progresso, projetos.filter((p) => p.status !== 'rascunho').length);
  const nivel = nivelDoXP(xp);
  const logado = temSupabase ? perfil !== null : sessaoLocal !== null;
  const nomeExibido = perfil?.apelido ?? sessaoLocal?.apelido ?? '';
  const ehProf =
    perfil?.papel === 'professor' || perfil?.papel === 'admin' || sessaoLocal?.papel === 'professor';

  async function entrarAlunoForm(e: React.FormEvent) {
    e.preventDefault();
    setErroForm('');
    setOcupado(true);
    try {
      if (temSupabase) {
        const u = modoCadastro
          ? await cadastrarAluno(codigoTurma, apelido, senha)
          : await entrarAluno(codigoTurma, apelido, senha);
        // Recarrega o perfil explicitamente: o evento de auth pode disparar
        // antes de perfil/matrícula existirem no cadastro novo.
        if (u) await carregarSessaoSupabase(u.id);
      } else {
        const cod = codigoTurma.trim().toUpperCase();
        const ap = apelido.trim().toLowerCase();
        if (!cod || !apelidoValido(ap) || senha.length < 4) {
          setErroForm('Confira código da turma, apelido (minúsculas, números, _) e senha com 4+ caracteres.');
          return;
        }
        const s: SessaoLocal = { apelido: ap, codigo: cod, papel: 'aluno' };
        salvarLS('asimov.sessao', s);
        setSessaoLocal(s);
        setProgresso(lerLS<Progresso>('asimov.progresso', {}));
        setProjetos(lerLS<ProjetoLocal[]>('asimov.projetos', []));
        setConquistas(lerLS<string[]>('asimov.conquistas', []));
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
      if (temSupabase) {
        const u =
          ehProfessor && modoCadastro
            ? await cadastrarProfessor(email, senha, apelido)
            : await entrarProfessor(email, senha);
        if (u) await carregarSessaoSupabase(u.id);
      } else {
        // Modo local: painel vazio só pra demo da UI (turmas reais exigem Supabase).
        const nome = (apelido.trim() || email.split('@')[0] || 'professor').toLowerCase();
        if (senha.length < 4) {
          setErroForm('Senha com 4+ caracteres (modo local).');
          return;
        }
        const s: SessaoLocal = { apelido: nome, codigo: 'PROFESSOR', papel: 'professor' };
        salvarLS('asimov.sessao', s);
        setSessaoLocal(s);
      }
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
    setErroSessao('');
    setEhProfessor(false);
    setModoCadastro(false);
    setLicaoAtual(null);
    setModuloAtual(null);
    setVista('trilha');
  }

  function abrirModulo(m: Modulo) {
    registrarTempoLicao();
    setModuloAtual(m);
    setLicaoAtual(null);
    setArquivoZip(null);
    setResultadosBig(null);
    const rasc = lerRascunho(m.id);
    const temRasc = !!rasc && rasc.codigo !== m.codigoInicial;
    setCodigo(temRasc ? (rasc as { codigo: string }).codigo : m.codigoInicial);
    setEntradaTexto(temRasc ? (rasc as { entrada: string }).entrada : '');
    setResultado(null);
    setDesafioStatus('idle');
    setMsgProjeto('');
    setVista('licao');
  }

  async function rodarComo(entrada: string): Promise<ResultadoExecucao> {
    setExecutando(true);
    try {
      const r = await executarNebula(codigo, entrada);
      setResultado(r);
      return r;
    } catch (err) {
      const r: ResultadoExecucao = {
        stdout: '',
        stderr: '',
        erro: err instanceof Error ? err.message : String(err),
        exit: null,
      };
      setResultado(r);
      return r;
    } finally {
      setExecutando(false);
    }
  }

  async function verificarDesafio() {
    if (!moduloAtual?.desafio) return;
    const r = await rodarComo(moduloAtual.desafio.entrada);
    const ok = !r.erro && r.stdout.trim() === moduloAtual.desafio.saidaEsperada.trim();
    setDesafioStatus(ok ? 'passou' : 'falhou');
  }

  async function salvarProjeto(enviar: boolean) {
    if (!moduloAtual) return;
    setMsgProjeto('');
    const titulo = moduloAtual.projetoFinal;
    const saida = resultado?.stdout ?? '';
    let zipMsg = '';
    try {
      let salvo: ProjetoLocal;
      if (temSupabase && alunoIdAtual) {
        let caminhoZip: string | null = null;
        if (arquivoZip) {
          try {
            caminhoZip = await enviarZipProjeto(alunoIdAtual, moduloAtual.id, arquivoZip);
            zipMsg = `  ${arquivoZip.name} anexado.`;
          } catch {
            zipMsg = ' ⚠️ Não consegui anexar o zip (bucket/migration 0002 pendente): salvei só o código.';
          }
        }
        salvo = await salvarProjetoEnvio({
          alunoId: alunoIdAtual,
          moduloId: moduloAtual.id,
          titulo,
          codigo,
          saida,
          enviar,
          arquivoUrl: caminhoZip,
        });
        setProjetos((prev) => [salvo, ...prev.filter((p) => p.id !== salvo.id)]);
      } else {
        salvo = {
          id: `local-${moduloAtual.id}`,
          aluno_id: 'local',
          modulo_id: moduloAtual.id,
          titulo,
          codigo,
          saida,
          status: enviar ? 'enviado' : 'rascunho',
          feedback: null,
          arquivo_url: arquivoZip ? `local:${arquivoZip.name}` : null,
          enviado_em: enviar ? new Date().toISOString() : null,
          avaliado_em: null,
        };
        if (arquivoZip) zipMsg = `  ${arquivoZip.name} anexado (modo local: só o nome fica guardado).`;
        const nova = [salvo, ...lerLS<ProjetoLocal[]>('asimov.projetos', []).filter((p) => p.modulo_id !== moduloAtual.id)];
        salvarLS('asimov.projetos', nova);
        setProjetos(nova);
      }
      setMsgProjeto((enviar ? `Big Project "${titulo}" enviado ao professor ✓` : 'Rascunho salvo ✓') + zipMsg);
      if (enviar) {
        limparRascunho(moduloAtual.id);
        setMsgRascunho('');
      }
    } catch (err) {
      setMsgProjeto(err instanceof Error ? err.message : 'Não foi possível salvar.');
    }
  }

  function abrirLicao(modulo: Modulo, indice: number) {
    const licao = licoesDe(modulo.id)[indice];
    if (!licao) return;
    registrarTempoLicao();
    setModuloAtual(modulo);
    setLicaoAtual({ modulo, indice });
    const rasc = lerRascunho(licao.id);
    const temRasc = !!rasc && rasc.codigo !== licao.codigoInicial;
    setCodigo(temRasc ? (rasc as { codigo: string }).codigo : licao.codigoInicial);
    setEntradaTexto(temRasc ? (rasc as { entrada: string }).entrada : '');
    setResultado(null);
    setDesafioStatus('idle');
    setMsgProjeto('');
    setVista('aula');
    inicioLicaoRef.current = Date.now();
  }

  async function verificarDesafioLicao() {
    if (!licaoAtual) return;
    const licao = licoesDe(licaoAtual.modulo.id)[licaoAtual.indice];
    if (!licao?.desafio) return;
    const r = await rodarComo(licao.desafio.entrada);
    const ok = !r.erro && r.stdout.trim() === licao.desafio.saidaEsperada.trim();
    setDesafioStatus(ok ? 'passou' : 'falhou');
  }

  function calcularOlhar(el: HTMLElement | null, e: React.MouseEvent) {
    if (!el) return { dx: 0, dy: 0 };
    const r = el.getBoundingClientRect();
    return {
      dx: Math.max(-6, Math.min(6, (e.clientX - (r.left + r.width / 2)) / 28)),
      dy: Math.max(-4, Math.min(4, (e.clientY - (r.top + r.height / 2)) / 28)),
    };
  }

  function registrarDataProgresso(chave: string) {
    const agora = new Date();
    const hoje = `${agora.getFullYear()}-${String(agora.getMonth() + 1).padStart(2, '0')}-${String(agora.getDate()).padStart(2, '0')}`;
    setDatasRec((prev) => ({ ...prev, [chave]: hoje }));
    if (!temSupabase) {
      const mapa = lerLS<Record<string, string>>('asimov.progresso-datas', {});
      salvarLS('asimov.progresso-datas', { ...mapa, [chave]: hoje });
    }
  }

  function registrarDiaHoje() {
    const agora = new Date();
    const chave = `${agora.getFullYear()}-${String(agora.getMonth() + 1).padStart(2, '0')}-${String(agora.getDate()).padStart(2, '0')}`;
    setDiasAtividade((prev) => (prev.includes(chave) ? prev : [...prev, chave]));
    if (!temSupabase) {
      const dias = lerLS<string[]>('asimov.dias', []);
      if (!dias.includes(chave)) salvarLS('asimov.dias', [...dias, chave]);
    }
  }

  async function salvarPet() {
    salvarLS('asimov.pet', petConfig);
    if (temSupabase && alunoIdAtual) {
      await salvarPetAvatar(alunoIdAtual, petConfig).catch(() => undefined);
    }
    setMsgPet(`Pet "${petConfig.nome || 'Pixel'}" salvo! Ele já está reagindo nas lições.`);
  }

  async function verificarBig() {
    if (!moduloAtual) return;
    const big = BIG_ESPERADO[moduloAtual.id];
    if (!big) return;
    setExecutandoBig(true);
    const resultados: { ok: boolean; obtido: string }[] = [];
    for (const c of big.cenarios) {
      try {
        const r = await executarNebula(codigo, c.entrada);
        resultados.push({
          ok: !r.erro && r.stdout.trim() === c.esperado.trim(),
          obtido: r.erro ? `Erro: ${r.erro.split('\n')[0]}` : r.stdout.trim(),
        });
      } catch (err) {
        resultados.push({ ok: false, obtido: err instanceof Error ? err.message : 'erro ao executar' });
      }
    }
    setResultadosBig(resultados);
    setExecutandoBig(false);
  }

  async function salvarPrever(moduloId: string) {
    const chave = `${moduloId}-prever`;
    const novo = { ...progresso, [chave]: true };
    setProgresso(novo);
    registrarDataProgresso(chave);
    if (temSupabase && alunoIdAtual) {
      await salvarProgresso(alunoIdAtual, chave).catch(() => undefined);
    } else if (!temSupabase) {
      salvarLS('asimov.progresso', novo);
    }
  }

  async function salvarQuiz(moduloId: string) {
    const chave = `${moduloId}-quiz`;
    const novo = { ...progresso, [chave]: true };
    setProgresso(novo);
    registrarDiaHoje();
    registrarDataProgresso(chave);
    if (temSupabase && alunoIdAtual) {
      await salvarProgresso(alunoIdAtual, chave).catch(() => undefined);
    } else if (!temSupabase) {
      salvarLS('asimov.progresso', novo);
    }
  }

  function registrarTempoLicao(): number {
    if (!licaoAtual || !inicioLicaoRef.current) return 0;
    const secs = Math.max(0, Math.round((Date.now() - inicioLicaoRef.current) / 1000));
    inicioLicaoRef.current = Date.now();
    if (secs < 5) return 0;
    const id = licoesDe(licaoAtual.modulo.id)[licaoAtual.indice]?.id;
    if (!id) return 0;
    const total = (tempoSessaoRef.current[id] ?? 0) + secs;
    tempoSessaoRef.current[id] = total;
    if (temSupabase && alunoIdAtual) {
      void registrarTempo(alunoIdAtual, id, total).catch(() => undefined);
    }
    return total;
  }

  async function concluirLicao() {
    if (!licaoAtual) return;
    const licao = licoesDe(licaoAtual.modulo.id)[licaoAtual.indice];
    if (!licao) return;
    const totalTempo = registrarTempoLicao();
    const novo = { ...progresso, [licao.id]: true };
    setProgresso(novo);
    registrarDiaHoje();
    registrarDataProgresso(licao.id);
    limparRascunho(licao.id);
    setMsgRascunho('');
    if (temSupabase && alunoIdAtual) {
      await salvarProgresso(alunoIdAtual, licao.id, totalTempo || undefined).catch(() => undefined);
    } else if (!temSupabase) {
      salvarLS('asimov.progresso', novo);
    }
    const totalLicoes = Object.keys(novo).filter((id) =>/-a\d+$/.test(id) && novo[id]).length;
    if (totalLicoes === 1) await darBadge('primeira-licao');
    const total = licoesDe(licaoAtual.modulo.id).length;
    if (licaoAtual.indice + 1 < total) {
      abrirLicao(licaoAtual.modulo, licaoAtual.indice + 1);
    } else {
      setLicaoAtual(null);
      setVista('licao');
    }
  }

  async function abrirZip(caminho: string) {
    if (urlsZip[caminho]) {
      window.open(urlsZip[caminho], '_blank');
      return;
    }
    const url = await urlZipProjeto(caminho).catch(() => null);
    if (url) {
      setUrlsZip((prev) => ({ ...prev, [caminho]: url }));
      window.open(url, '_blank');
    }
  }

  async function darBadge(badge: string) {
    if (conquistas.includes(badge)) return;
    setConquistas((prev) => [...prev, badge]);
    if (temSupabase && alunoIdAtual) {
      await registrarConquista(alunoIdAtual, badge).catch(() => undefined);
    } else if (!temSupabase) {
      salvarLS('asimov.conquistas', [...lerLS<string[]>('asimov.conquistas', []), badge]);
    }
  }

  async function concluirModulo() {
    if (!moduloAtual) return;
    const novo = { ...progresso, [moduloAtual.id]: true };
    setProgresso(novo);
    registrarDiaHoje();
    registrarDataProgresso(moduloAtual.id);
    limparRascunho(moduloAtual.id);
    setMsgRascunho('');
    if (temSupabase && alunoIdAtual) {
      await salvarProgresso(alunoIdAtual, moduloAtual.id).catch(() => undefined);
    } else if (!temSupabase) {
      salvarLS('asimov.progresso', novo);
    }
    const total = Object.values(novo).filter(Boolean).length;
    if (total === 1) await darBadge('primeiro-modulo');
    if (moduloAtual.id === 'm12') await darBadge('ponte-java');
    if (total >= Math.ceil(MODULOS.length / 2)) await darBadge('metade-trilha');
    if (total === MODULOS.length) await darBadge('trilha-completa');
    setModuloAtual(null);
    setVista('trilha');
  }

  async function recarregarTurmas() {
    if (!perfil) return;
    setTurmas(await minhasTurmas(perfil.id).catch(() => []));
  }

  async function abrirTurma(t: Turma) {
    setTurmaSel(t);
    setAlunoSelId(null);
    setBuscaAluno('');
    setMsgConvidado('');
    setAlunos(await alunosDaTurma(t.id).catch(() => []));
    setEnviosTurma(await projetosDaTurma(t.id).catch(() => []));
    setProfessoresTurma(await listarProfessoresTurma(t.id).catch(() => []));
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

  async function convidarProf(e: React.FormEvent) {
    e.preventDefault();
    if (!turmaSel || !emailConvidado.trim()) return;
    setMsgConvidado('');
    try {
      const apelidoNovo = await convidarProfessor(turmaSel.id, emailConvidado);
      setEmailConvidado('');
      setMsgConvidado(`✓ ${apelidoNovo} agora é co-professor desta turma.`);
      setProfessoresTurma(await listarProfessoresTurma(turmaSel.id).catch(() => professoresTurma));
    } catch (err) {
      setMsgConvidado(err instanceof Error ? err.message : 'Não consegui convidar.');
    }
  }

  function exportarCsvTurma() {
    if (!turmaSel) return;
    const linhas = ['apelido;fase_atual;modulos_concluidos;licoes_concluidas'];
    for (const a of alunos) {
      const mods = MODULOS.filter((m) => a.progresso[m.id]).length;
      const lics = Object.keys(a.progresso).filter((id) => /-a\d+$/.test(id) && a.progresso[id]).length;
      linhas.push(`${a.apelido};${faseAtual(a.progresso)};${mods};${lics}`);
    }
    const blob = new Blob(['\ufeff' + linhas.join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `turma-${turmaSel.nome.replace(/\s+/g, '-').toLowerCase()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  async function avaliar(id: string) {
    const fb = (feedbacks[id] ?? '').trim();
    if (!fb) return;
    await avaliarProjeto(id, fb).catch(() => undefined);
    if (turmaSel) {
      const aba = alunoSelId;
      await abrirTurma(turmaSel);
      setAlunoSelId(aba);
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

  const alunosFiltrados = alunos.filter((a) =>
    a.apelido.toLowerCase().includes(buscaAluno.trim().toLowerCase()),
  );

  const apelidoDe = useCallback(
    (alunoId: string) => alunos.find((a) => a.alunoId === alunoId)?.apelido ?? alunoId.slice(0, 8),
    [alunos],
  );

  const alunoSel = alunoSelId ? alunos.find((a) => a.alunoId === alunoSelId) ?? null : null;
  const enviosDoAluno = alunoSel ? enviosTurma.filter((p) => p.aluno_id === alunoSel.alunoId) : [];

  function renderEnvio(p: ProjetoEnvio) {
    return (
      <article key={p.id} className="cartao-envio">
        <strong>{apelidoDe(p.aluno_id)}</strong> · {tituloModulo(p.modulo_id)}: {p.titulo}{' '}
        <span className="selo-inline">
          {p.status === 'avaliado' ? '✓ avaliado' : p.status === 'enviado' ? ' enviado' : ' rascunho'}
        </span>
        {p.feedback && <p className="muted">Feedback: {p.feedback}</p>}
        {p.arquivo_url && !p.arquivo_url.startsWith('local:') && (
          <p>
            <button type="button" className="btn" onClick={() => void abrirZip(p.arquivo_url as string)}>
              <Icone nome="box" /> Baixar zip do projeto
            </button>
          </p>
        )}
        {p.arquivo_url?.startsWith('local:') && (
          <p className="muted"> Zip: {p.arquivo_url.slice(6)} (enviado em modo local)</p>
        )}
        <details>
          <summary>Ver código</summary>
          <pre className="codigo-projeto">{p.codigo}</pre>
        </details>
        {p.saida && (
          <details>
            <summary>Saída registrada</summary>
            <pre className="codigo-projeto">{p.saida}</pre>
          </details>
        )}
        <div className="campo" style={{ marginTop: '0.6rem' }}>
          <label htmlFor={`fb-${p.id}`}>Feedback</label>
          <textarea
            id={`fb-${p.id}`}
            value={feedbacks[p.id] ?? ''}
            onChange={(e) => setFeedbacks((prev) => ({ ...prev, [p.id]: e.target.value }))}
            rows={2}
            placeholder="Escreva um feedback e marque como avaliado…"
          />
        </div>
        <button type="button" className="btn" onClick={() => void avaliar(p.id)}>
          ✓ Avaliar com feedback
        </button>
      </article>
    );
  }

  const ehJava = moduloAtual?.id === 'm12';
  const licaoDetalhe = licaoAtual ? licoesDe(licaoAtual.modulo.id)[licaoAtual.indice] : undefined;

  return (
    <>
      <Splash />
      <header className="topo">
        <div className="logo">
          <span className="logo-marca" aria-hidden>
            <img className="logo-triangulo" src={TRIANGULO_ASIMOV} alt="" />
          </span>
          Asimov Coding School
        </div>
        <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
          <button type="button" className="btn btn-pet-topo" onClick={() => setVista('pet')} aria-label="Meu pet">
            <PetSvg config={petConfig} humor="feliz" className="pet-mini" /> Meu pet
          </button>
          <button
            type="button"
            className="btn btn-tema"
            onClick={alternar}
            aria-label="Alternar tema claro/escuro"
            title="Alternar tema claro/escuro"
          >
            {tema === 'dark' ? <Icone nome="sun" /> : <Icone nome="moon" />}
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

      {erroSessao && (
        <div className="banner-erro" role="alert">
          <span>{erroSessao}</span>
          <button type="button" className="btn" onClick={sair}>
            Sair
          </button>
        </div>
      )}

      {!logado ? (
        <main className="pagina">
          <form
            className="cartao-login"
            onSubmit={(e) => void (ehProfessor ? entrarProfessorForm(e) : entrarAlunoForm(e))}
          >
            <div
              className="login-lado"
              ref={loginPetRef}
              onMouseMove={(e) => setOlharLogin(calcularOlhar(loginPetRef.current, e))}
              onMouseLeave={() => setOlharLogin({ dx: 0, dy: 0 })}
            >
              <PetSvg config={petConfig} humor="sonolento" olhar={olharLogin} className="pet-login anim-bob" />
              <h2 className="login-chamada">
                Aprenda a programar.
                <br />
                <em>De verdade.</em>
              </h2>
              <p className="login-sub">
                Da Nebula no navegador ao Java do robô, no seu ritmo e com projetos de verdade.
              </p>
              <div className="login-logo-time">
                <LogoAsimov />
              </div>
            </div>
            <div className="login-form">
            <div className="login-cabeca">
              <span className="login-selo">ASIMOV FTC #21081</span>
              <h1 style={{ marginTop: '0.8rem' }}>{ehProfessor ? 'Área do professor' : 'Entrar'}</h1>
              <p className="muted">
                {ehProfessor
                  ? 'Professor: entre com seu e-mail para gerenciar turmas e projetos.'
                  : 'Use o código da sua turma e o seu apelido. Sem e-mail, sem dados pessoais.'}
              </p>
            </div>
            <div className="linha-acoes" role="tablist" aria-label="Tipo de conta">
              <button type="button" className={`btn btn-toggle${!ehProfessor ? ' ativo' : ''}`} onClick={() => setEhProfessor(false)} aria-pressed={!ehProfessor}>
                Sou aluno
              </button>
              <button type="button" className={`btn btn-toggle${ehProfessor ? ' ativo' : ''}`} onClick={() => setEhProfessor(true)} aria-pressed={ehProfessor}>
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
              {modoCadastro ? 'Já tenho conta: entrar' : 'Primeira vez? Criar conta'}
            </button>
            
            {!temSupabase && (
              <p className="muted" style={{ fontSize: '0.85rem' }}>
                Modo local (mock): configure o Supabase para contas reais: ver SUPABASE.md.
              </p>
            )}
          </div>
          </form>
        </main>
      ) : vista === 'professor' && ehProf ? (
        <main className="pagina">
          <h1>Painel do professor</h1>
          {!temSupabase && (
            <p className="muted">
              Modo local: as turmas abaixo são só demonstração da tela. Com o Supabase
              configurado (ver SUPABASE.md), turmas, alunos e projetos são reais.
            </p>
          )}
          <form onSubmit={novaTurma} className="linha-acoes">
            <input
              aria-label="Nome da turma"
              value={nomeTurma}
              onChange={(e) => setNomeTurma(e.target.value)}
              placeholder="Nome da turma (ex.: Turma A: manhã)"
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
          {turmas.length === 0 && <p className="muted">Nenhuma turma ainda: crie a primeira acima.</p>}
          {turmaSel && (
            <>
              <h2>Alunos: {turmaSel.nome}</h2>
              {alunos.length === 0 ? (
                <p className="muted">Nenhum aluno matriculado ainda. Compartilhe o código da turma.</p>
              ) : (
                <>
                  <div className="abas-alunos" role="tablist" aria-label="Alunos da turma">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={!alunoSelId}
                      className={`aba-aluno${!alunoSelId ? ' ativa' : ''}`}
                      onClick={() => setAlunoSelId(null)}
                    >
                      <span className="aba-avatar"><Icone nome="users" /></span>
                      <span className="aba-texto">
                        <strong>Visão geral</strong>
                        <small>turma toda</small>
                      </span>
                    </button>
                    {alunosFiltrados.map((a) => {
                      const mods = MODULOS.filter((m) => a.progresso[m.id]).length;
                      const lics = Object.keys(a.progresso).filter(
                        (id) => /-a\d+$/.test(id) && a.progresso[id],
                      ).length;
                      return (
                        <button
                          key={a.alunoId}
                          type="button"
                          role="tab"
                          aria-selected={alunoSelId === a.alunoId}
                          className={`aba-aluno${alunoSelId === a.alunoId ? ' ativa' : ''}`}
                          onClick={() => setAlunoSelId(a.alunoId)}
                        >
                          <span className="aba-avatar">{a.apelido.charAt(0).toUpperCase()}</span>
                          <span className="aba-texto">
                            <strong>{a.apelido}</strong>
                            <small>
                              {mods}/12 módulos · {lics} lições
                            </small>
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {alunoSel ? (
                    <section className="detalhe-aluno" aria-label={`Progresso de ${alunoSel.apelido}`}>
                      <div className="stats-aluno">
                        <div className="stat-caixa">
                          <strong>
                            {MODULOS.filter((m) => alunoSel.progresso[m.id]).length}/{MODULOS.length}
                          </strong>
                          <span>módulos concluídos</span>
                        </div>
                        <div className="stat-caixa">
                          <strong>
                            {
                              Object.keys(alunoSel.progresso).filter(
                                (id) => /-a\d+$/.test(id) && alunoSel.progresso[id],
                              ).length
                            }
                            /{TOTAL_LICOES}
                          </strong>
                          <span>lições concluídas</span>
                        </div>
                        <div className="stat-caixa">
                          <strong>
                            {
                              Object.keys(alunoSel.progresso).filter(
                                (id) => id.endsWith('-quiz') && alunoSel.progresso[id],
                              ).length
                            }
                            /{MODULOS.length}
                          </strong>
                          <span>quizzes feitos</span>
                        </div>
                      </div>

                      <h3>Módulos e lições</h3>
                      <div className="grade-modulos-aluno">
                        {MODULOS.map((m) => {
                          const ls = licoesDe(m.id);
                          const feitas = ls.filter((l) => alunoSel.progresso[l.id]).length;
                          const feito = !!alunoSel.progresso[m.id];
                          return (
                            <div key={m.id} className="modulo-aluno">
                              <span className="mod-numero">{m.numero}</span>
                              <span className="modulo-aluno-titulo">{m.titulo}</span>
                              {(() => {
                                const seg = ls.reduce((acc, l) => acc + (alunoSel.tempos[l.id] ?? 0), 0);
                                return seg > 0 ? <span className="modulo-tempo">{formatarDuracao(seg)}</span> : null;
                              })()}
                              <span className="barra-licoes">
                                <span style={{ width: `${ls.length ? (feitas / ls.length) * 100 : 0}%` }} />
                              </span>
                              <span className="selo-inline">
                                {feito ? (<><Icone nome="check" /> concluído</>) : feitas > 0 ? `${feitas}/${ls.length} lições` : 'não iniciado'}
                              </span>
                              {!!alunoSel.progresso[`${m.id}-quiz`] && (
                                <span className="selo-inline" title="Quiz concluído">
                                  Quiz ✓
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      <h3>Big Projects de {alunoSel.apelido}</h3>
                      {enviosDoAluno.length === 0 ? (
                        <p className="muted">Nenhum projeto enviado ainda.</p>
                      ) : (
                        enviosDoAluno.map(renderEnvio)
                      )}
                    </section>
                  ) : (
                    <>
                      <div className="linha-acoes">
                        <input
                          aria-label="Buscar aluno"
                          value={buscaAluno}
                          onChange={(e) => setBuscaAluno(e.target.value)}
                          placeholder="Buscar aluno pelo apelido..."
                          style={{ padding: '0.55rem 0.8rem', borderRadius: '0.6rem', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--fg)' }}
                        />
                        <button type="button" className="btn" onClick={exportarCsvTurma}>
                          <Icone nome="download" /> Exportar CSV
                        </button>
                      </div>
                      <ul>
                        {alunosFiltrados.length === 0 && <li className="muted">Nenhum aluno com esse apelido.</li>}
                        {alunosFiltrados.map((a) => (
                          <li key={a.alunoId}>
                            <strong>{a.apelido}</strong>: fase atual: {faseAtual(a.progresso)} ·{' '}
                            {MODULOS.filter((m) => a.progresso[m.id]).length}/{MODULOS.length} módulos
                            {a.ultimaAtividade && (diasDesde(a.ultimaAtividade) ?? 0) >= 5 && (
                              <span className="selo-inline alerta">parado há {diasDesde(a.ultimaAtividade)} dias</span>
                            )}
                          </li>
                        ))}
                      </ul>

                      <h2>Mapa da turma</h2>
                      <div className="mapa-turma" role="table" aria-label="Mapa de progresso da turma">
                        <div className="mapa-linha mapa-cabeca" role="row">
                          <span className="mapa-aluno-cel">Aluno</span>
                          {MODULOS.map((m) => (
                            <span key={m.id} title={m.titulo}>
                              {m.numero.slice(1)}
                            </span>
                          ))}
                        </div>
                        {alunos.map((a) => (
                          <div className="mapa-linha" key={a.alunoId} role="row">
                            <span className="mapa-aluno-cel" title={a.apelido}>
                              {a.apelido}
                            </span>
                            {MODULOS.map((m) => {
                              const st = a.progresso[m.id]
                                ? 'feito'
                                : licoesDe(m.id).some((l) => a.progresso[l.id]) || a.progresso[`${m.id}-quiz`]
                                  ? 'andamento'
                                  : 'pendente';
                              return (
                                <span
                                  key={m.id}
                                  className={`mapa-cel ${st}`}
                                  title={`${a.apelido} · ${m.titulo}: ${st === 'feito' ? 'concluído' : st === 'andamento' ? 'em andamento' : 'não iniciado'}`}
                                >
                                  {st === 'feito' ? '✓' : ''}
                                </span>
                              );
                            })}
                          </div>
                        ))}
                      </div>

                      <h2>Professores desta turma</h2>
                      {professoresTurma.length === 0 ? (
                        <p className="muted">Só o dono por enquanto. Rode a migration 0004 para liberar convites de co-professor.</p>
                      ) : (
                        <ul>
                          {professoresTurma.map((p) => (
                            <li key={p.professor_id}>
                              <strong>{p.apelido}</strong>:{' '}
                              {p.professor_id === turmaSel.professor_id ? 'dono' : 'co-professor'}
                            </li>
                          ))}
                        </ul>
                      )}
                      {perfil && turmaSel.professor_id === perfil.id && (
                        <form onSubmit={convidarProf} className="linha-acoes">
                          <input
                            aria-label="Email do co-professor"
                            type="email"
                            value={emailConvidado}
                            onChange={(e) => setEmailConvidado(e.target.value)}
                            placeholder="Email do co-professor (conta já cadastrada)"
                            style={{ padding: '0.55rem 0.8rem', borderRadius: '0.6rem', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--fg)' }}
                          />
                          <button type="submit" className="btn">
                            Convidar professor
                          </button>
                        </form>
                      )}
                      {msgConvidado && <p aria-live="polite">{msgConvidado}</p>}
                      <p className="muted">
                        Co-professor vê alunos e projetos igual ao dono, mas só o dono convida e apaga a turma.
                      </p>

                      <h2>Big Projects recebidos</h2>
                      {enviosTurma.length === 0 ? (
                        <p className="muted">Nenhum envio ainda.</p>
                      ) : (
                        enviosTurma.map(renderEnvio)
                      )}
                    </>
                  )}
                </>
              )}
            </>
          )}
        </main>
      ) : vista === 'pet' ? (
        <main className="pagina">
          <button type="button" className="btn" onClick={() => setVista('trilha')}>
            ← Voltar à trilha
          </button>
          <p className="breadcrumb">Meu pet</p>
          <h1>Seu pet, seu estilo</h1>
          <p className="muted">
            O pet acompanha seu aprendizado: ele reage nas lições, nos desafios e no quiz. Escolha forma, cor e
            acessório, dê um nome e salve. No login ele aparece sonolento, esperando você chegar.
          </p>
          <div className="pet-editor">
            <section
              className="pet-preview"
              ref={petPreviewRef}
              onMouseMove={(e) => setOlharPet(calcularOlhar(petPreviewRef.current, e))}
              onMouseLeave={() => setOlharPet({ dx: 0, dy: 0 })}
            >
              <PetSvg config={petConfig} humor={humorPreview} olhar={olharPet} className="pet-grande anim-bob" />
              <p className="pet-nome-preview">{petConfig.nome || 'Sem nome'}</p>
              <p className="muted" style={{ fontSize: '0.85rem' }}>
                Teste as expressões que ele usa nas lições:
              </p>
              <div className="pet-humores" role="group" aria-label="Testar expressões do pet">
                {(['normal', 'feliz', 'pensando', 'celebrando', 'sonolento', 'ops'] as HumorPet[]).map((h) => (
                  <button
                    key={h}
                    type="button"
                    className={`btn btn-toggle${humorPreview === h ? ' ativo' : ''}`}
                    aria-pressed={humorPreview === h}
                    onClick={() => setHumorPreview(h)}
                  >
                    {h}
                  </button>
                ))}
              </div>
            </section>
            <section className="pet-opcoes">
              <div className="campo">
                <label htmlFor="nome-pet">Nome do pet</label>
                <input
                  id="nome-pet"
                  value={petConfig.nome}
                  onChange={(e) => setPetConfig((prev) => ({ ...prev, nome: e.target.value }))}
                  maxLength={16}
                  placeholder="Ex.: Pixel"
                />
              </div>
              <h3>Forma</h3>
              <div className="pet-formas">
                {FORMAS_PET.map((f) => {
                  const req = requisitoForma(f.id, { xp, progresso, equipado: petConfig });
                  const bloqueado = !!req;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      className={`pet-forma-btn${petConfig.forma === f.id ? ' sel' : ''}${bloqueado ? ' bloqueado' : ''}`}
                      aria-pressed={petConfig.forma === f.id}
                      title={req ?? f.label}
                      onClick={() => {
                        if (bloqueado) setMsgPet(`Bloqueado: ${req}.`);
                        else setPetConfig((prev) => ({ ...prev, forma: f.id }));
                      }}
                    >
                      <PetSvg config={{ ...petConfig, forma: f.id }} humor="feliz" className="pet-mini-forma" />
                      <span>{f.label}</span>
                      {bloqueado && (
                        <small className="pet-req">
                          <Icone nome="lock" /> {req}
                        </small>
                      )}
                    </button>
                  );
                })}
              </div>
              <h3>Cor</h3>
              <div className="pet-cores">
                {CORES_PET.map((c) => {
                  const req = requisitoCor(c.id, { xp, progresso, equipado: petConfig });
                  const bloqueado = !!req;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      className={`pet-cor${petConfig.cor === c.id ? ' sel' : ''}${bloqueado ? ' bloqueado' : ''}`}
                      style={{ background: c.hex }}
                      title={req ?? c.label}
                      aria-label={`Cor ${c.label}`}
                      aria-pressed={petConfig.cor === c.id}
                      onClick={() => {
                        if (bloqueado) setMsgPet(`Bloqueado: ${req}.`);
                        else setPetConfig((prev) => ({ ...prev, cor: c.id }));
                      }}
                    />
                  );
                })}
              </div>
              <h3>Acessório</h3>
              <div className="pet-acessorios">
                {ACESSORIOS_PET.map((a) => {
                  const req = requisitoAcessorio(a.id, { xp, progresso, equipado: petConfig });
                  const bloqueado = !!req;
                  return (
                    <button
                      key={a.id}
                      type="button"
                      className={`btn btn-toggle${petConfig.acessorio === a.id ? ' ativo' : ''}`}
                      aria-pressed={petConfig.acessorio === a.id}
                      title={req ?? a.label}
                      onClick={() => {
                        if (bloqueado) setMsgPet(`Bloqueado: ${req}.`);
                        else setPetConfig((prev) => ({ ...prev, acessorio: a.id }));
                      }}
                    >
                      {bloqueado && <Icone nome="lock" />} {a.label}
                    </button>
                  );
                })}
              </div>
              <div className="linha-acoes">
                <button type="button" className="btn btn-primario" onClick={() => void salvarPet()}>
                  Salvar pet
                </button>
              </div>
              {msgPet && (
                <p className="ok-msg" aria-live="polite">
                  {msgPet}
                </p>
              )}
            </section>
          </div>
        </main>
      ) : vista === 'aula' && licaoAtual && licaoDetalhe ? (
        <main className="pagina pagina-aula">
          <button
            type="button"
            className="btn"
            onClick={() => {
              registrarTempoLicao();
              setVista('licao');
            }}
          >
            ← Voltar ao módulo
          </button>
          <p className="breadcrumb">
            {licaoAtual.modulo.numero} · Lição {licaoAtual.indice + 1} de {licoesDe(licaoAtual.modulo.id).length}{' · '}
            {licaoAtual.modulo.titulo}
          </p>
          <h1>{partesRicas(licaoDetalhe.titulo)}</h1>

          <div className="aula-grade">
            <div className="aula-explica">
              <div className="texto-licao">{renderTextoLicao(licaoDetalhe.texto)}</div>

              {licaoDetalhe.desafio && (
                <section className="cartao-desafio">
                  <div className="desafio-topo">
                    <div>
                      <h2><Icone nome="target" /> Mini-desafio desta lição</h2>
                      <p>{partesRicas(licaoDetalhe.desafio.enunciado)}</p>
                    </div>
                    <PetSvg config={petConfig} humor={desafioStatus === 'passou' ? 'celebrando' : desafioStatus === 'falhou' ? 'ops' : 'pensando'} className="pet-desafio" />
                  </div>
                  {desafioStatus === 'passou' && <p className="ok-msg">✓ Desafio cumprido! Pode concluir a lição.</p>}
                  {desafioStatus === 'falhou' && (
                    <p className="erro-form">Ainda não: compare a saída no console com o enunciado e tente de novo.</p>
                  )}
                </section>
              )}
            </div>

            <div className="aula-ide">
              {licaoAtual.modulo.id === 'm12' ? (
                <>
                  <p className="muted">
                    Esta é uma lição de Java: o editor é só rascunho: compile e rode no VS Code com JDK
                    (ou teste no OnBot Java). Conclua a lição quando tiver traduzido no seu ambiente.
                  </p>
                  <EditorCodigo codigo={codigo} aoMudar={setCodigo} />
                </>
              ) : (
                <>
                  <EditorCodigo codigo={codigo} aoMudar={setCodigo} onRodar={() => void rodarComo(entradaTexto)} executando={executando} />
                  {msgRascunho && <p className="rascunho-aviso">{msgRascunho}</p>}
                  <div className="ide-baixo">
                    <div className="campo ide-entrada">
                      <label htmlFor="entrada-licao">Entrada (uma linha por leitura de <code className="cod">entrada()</code>)</label>
                      <textarea
                        id="entrada-licao"
                        value={entradaTexto}
                        onChange={(e) => setEntradaTexto(e.target.value)}
                        rows={3}
                        placeholder={'Ex.:\nKronos'}
                      />
                    </div>
                    <div className="saida ide-console" aria-live="polite">
                      <div className="terminal-topo">
                        <span className="ponto p1" />
                        <span className="ponto p2" />
                        <span className="ponto p3" />
                        <span className="terminal-rotulo">Console</span>{resultado && (<button type="button" className="btn btn-mini" onClick={() => setResultado(null)}>Limpar</button>)}
                      </div>
                      {resultado ? (
                        <>
                          {resultado.stdout && <pre>{resultado.stdout}</pre>}
                          {resultado.stderr && <pre className="erro-form">{resultado.stderr}</pre>}
                          {resultado.erro && <pre className="erro-form">Erro: {resultado.erro}</pre>}
                          {!resultado.stdout && !resultado.stderr && !resultado.erro && 'O programa rodou sem saída.'}
                          {resultado.exit !== null && !resultado.erro && (
                            <span className="muted"> (exit {resultado.exit})</span>
                          )}
                        </>
                      ) : (
                        <p className="terminal-vazio">A saída do seu programa aparece aqui.</p>
                      )}
                    </div>
                  </div>
                  {licaoDetalhe.desafio && (
                    <div className="linha-acoes">
                      <button type="button" className="btn" disabled={executando} onClick={() => void verificarDesafioLicao()}>
                        <Icone nome="target" /> Verificar mini-desafio
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          <div className="linha-acoes" style={{ justifyContent: 'space-between', marginTop: '1.4rem' }}>
            <button
              type="button"
              className="btn"
              disabled={licaoAtual.indice === 0}
              onClick={() => abrirLicao(licaoAtual.modulo, licaoAtual.indice - 1)}
            >
              ← Lição anterior
            </button>
            <button
              type="button"
              className="btn btn-primario"
              disabled={executando || (!!licaoDetalhe.desafio && desafioStatus !== 'passou')}
              onClick={() => void concluirLicao()}
            >
              {licaoAtual.indice + 1 < licoesDe(licaoAtual.modulo.id).length
                ? 'Concluir e ir para a próxima →'
                : 'Concluir lição ✓'}
            </button>
          </div>
          {!!licaoDetalhe.desafio && desafioStatus !== 'passou' && (
            <p className="muted">Concluir libera depois que o mini-desafio passar.</p>
          )}
        </main>
      ) : moduloAtual ? (
        <main className="pagina">
          <button type="button" className="btn" onClick={() => { setModuloAtual(null); setVista('trilha'); }}>
            ← Voltar à trilha
          </button>
          <h1>
            {moduloAtual.numero}: {moduloAtual.titulo}
          </h1>
          <p className="muted">{partesRicas(moduloAtual.descricao)}</p>
          <p>{partesRicas(moduloAtual.resumo)}</p>

          <h2>Lições do módulo</h2>
          <div className="trilha-licoes">
            {licoesDe(moduloAtual.id).map((l, idx, arr) => {
              const feita = !!progresso[l.id];
              const travada = idx > 0 && !progresso[arr[idx - 1].id];
              return (
                <button
                  key={l.id}
                  type="button"
                  className={`licao-item${feita ? ' feita' : ''}`}
                  disabled={travada}
                  onClick={() => abrirLicao(moduloAtual, idx)}
                >
                  <span className="licao-numero">{feita ? '✓' : idx + 1}</span>
                  <span className="licao-texto">
                    <strong>{partesRicas(l.titulo)}</strong>
                    <small>{l.desafio ? ' com mini-desafio verificável' : 'leitura + prática no editor'}</small>
                  </span>
                  <span className="licao-seta">{travada ? <Icone nome="lock" /> : '→'}</span>
                </button>
              );
            })}
          </div>

          <div className="licao-grade">
            <div className="licao-principal">
              <h2 style={{ marginTop: '0.4rem' }}>Editor</h2>
          <EditorCodigo codigo={codigo} aoMudar={setCodigo} onRodar={() => void rodarComo(entradaTexto)} executando={executando} />
                  {msgRascunho && <p className="rascunho-aviso">{msgRascunho}</p>}

          {ehJava ? (
            <p className="muted">
              Este módulo é Java de verdade: compile e rode no VS Code com JDK (o runner do
              browser é Nebula). Salve/envie o código aqui como Big Project da travessia.
            </p>
          ) : (
            <>
              <div className="campo" style={{ marginTop: '1rem' }}>
                <label htmlFor="entrada">Entrada (uma linha por leitura de <code className="cod">entrada()</code>)</label>
                <textarea
                  id="entrada"
                  value={entradaTexto}
                  onChange={(e) => setEntradaTexto(e.target.value)}
                  rows={3}
                  placeholder={'Ex.:\nKronos\n42'}
                />
              </div>
              <div className="linha-acoes">
                {moduloAtual.desafio && (
                  <button type="button" className="btn" disabled={executando} onClick={() => void verificarDesafio()}>
                    <Icone nome="target" /> Verificar desafio
                  </button>
                )}
              </div>
            </>
          )}

          {!ehJava && (
            <div className="saida" aria-live="polite">
              <div className="terminal-topo">
                <span className="ponto p1" />
                <span className="ponto p2" />
                <span className="ponto p3" />
                <span className="terminal-rotulo">Console</span>{resultado && (<button type="button" className="btn btn-mini" onClick={() => setResultado(null)}>Limpar</button>)}
              </div>
              {resultado ? (
                <>
                  {resultado.stdout && <pre>{resultado.stdout}</pre>}
                  {resultado.stderr && <pre className="erro-form">{resultado.stderr}</pre>}
                  {resultado.erro && <pre className="erro-form">Erro: {resultado.erro}</pre>}
                  {!resultado.stdout && !resultado.stderr && !resultado.erro && 'O programa rodou sem saída.'}
                  {resultado.exit !== null && !resultado.erro && <span className="muted"> (exit {resultado.exit})</span>}
                </>
              ) : (
                <p className="terminal-vazio">A saída do seu programa aparece aqui.</p>
              )}
            </div>
          )}

          <h2>Big Project: {moduloAtual.projetoFinal}</h2>
          <p className="muted">
            Salve o rascunho enquanto trabalha e envie quando terminar: cai direto no painel do
            professor da sua turma.
          </p>
          {BIG_ESPERADO[moduloAtual.id] && (
            <div className="auto-caixa">
              <h3>Verificação automática</h3>
              <p className="muted">Formato esperado: {partesRicas(BIG_ESPERADO[moduloAtual.id].spec)}</p>
              <div className="linha-acoes">
                <button type="button" className="btn" disabled={executandoBig} onClick={() => void verificarBig()}>
                  {executandoBig ? 'Verificando…' : 'Verificar meu código'}
                </button>
              </div>
              {resultadosBig && (
                <ul className="auto-lista">
                  {BIG_ESPERADO[moduloAtual.id].cenarios.map((c, i) => (
                    <li key={i} className={resultadosBig[i]?.ok ? 'ok' : 'erro'}>
                      {resultadosBig[i]?.ok ? <Icone nome="check" /> : '✗'} {c.titulo}: esperado <code className="cod">{c.esperado}</code>
                      {!resultadosBig[i]?.ok && (
                        <>
                          {' '}· você imprimiu <code className="cod">{resultadosBig[i]?.obtido || '(nada)'}</code>
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
          {['m08', 'm09', 'm10', 'm11', 'm12'].includes(moduloAtual.id) && (
            <div className="campo">
              <label htmlFor="zip-projeto"> Zip do projeto (VS Code): anexa ao salvar/enviar</label>
              <input
                id="zip-projeto"
                type="file"
                accept=".zip"
                onChange={(e) => setArquivoZip(e.target.files?.[0] ?? null)}
              />
              {arquivoZip && (
                <small className="muted">
                  {arquivoZip.name} ({Math.max(1, Math.round(arquivoZip.size / 1024))} KB)
                </small>
              )}
            </div>
          )}
          <div className="linha-acoes">
            <button type="button" className="btn" onClick={() => void salvarProjeto(false)}>
              <Icone nome="save" /> Salvar rascunho
            </button>
            <button type="button" className="btn" onClick={() => void salvarProjeto(true)}>
              <Icone nome="send" /> Enviar Big Project
            </button>
            <button type="button" className="btn btn-primario" onClick={() => void concluirModulo()}>
              <Icone nome="check" /> Concluir módulo
            </button>
          </div>
          {msgProjeto && <p aria-live="polite">{msgProjeto}</p>}
            </div>

            <aside className="licao-lateral">

              {moduloAtual.desafio && (
                <section className="cartao-desafio">
                  <div className="desafio-topo"><div><h2><Icone nome="target" /> Desafio do módulo</h2>
                  <p>{partesRicas(moduloAtual.desafio.enunciado)}</p></div><PetSvg config={petConfig} humor={desafioStatus === 'passou' ? 'celebrando' : desafioStatus === 'falhou' ? 'ops' : 'pensando'} className="pet-desafio" /></div>
                  {desafioStatus === 'passou' && <p className="ok-msg">✓ Desafio cumprido! Pode concluir o módulo.</p>}
                  {desafioStatus === 'falhou' && (
                    <p className="erro-form">Ainda não: compare a saída abaixo com o enunciado e tente de novo.</p>
                  )}
                </section>
              )}
              <QuizDoModulo
                key={moduloAtual.id}
                moduloId={moduloAtual.id}
                jaConcluido={!!progresso[`${moduloAtual.id}-quiz`]}
                aoConcluir={(n) => { if (n >= 2) void salvarQuiz(moduloAtual.id); }}
                pet={petConfig}
              />
              <PreverDoModulo
                key={`prever-${moduloAtual.id}`}
                moduloId={moduloAtual.id}
                jaFeito={!!progresso[`${moduloAtual.id}-prever`]}
                aoConcluir={() => void salvarPrever(moduloAtual.id)}
              />
            </aside>
          </div>
        </main>
      ) : (
        <main className="pagina">
          <section
            className="hero"
            onMouseMove={(e) => setOlharHero(calcularOlhar(heroPetRef.current, e))}
            onMouseLeave={() => setOlharHero({ dx: 0, dy: 0 })}
          >
            <div className="hero-texto">
              <span className="hero-selo">SUA TRILHA · NO SEU RITMO</span>
              <h1>
                Olá, <em>{nomeExibido}</em>!
              </h1>
              <p>
                {ehProf && !ehAlunoLocal
                  ? 'Você entrou como professor. Use o Painel do professor para criar turmas e acompanhar o progresso.'
                  : 'Sem datas, sem pressa: build, test, fail, learn, rebuild: cada módulo libera o próximo.'}
              </p>
              {!(ehProf && !ehAlunoLocal) && (
                <>
                  <p style={{ marginTop: '0.9rem', fontSize: '0.92rem', fontWeight: 800 }}>
                    {concluidos}/{MODULOS.length} módulos concluídos
                  </p>
                  {streakDias >= 2 && <p className="hero-streak"><Icone nome="flame" /> {streakDias} dias seguidos de atividade</p>}
                  <p className="hero-xp">XP {xp} · Nível {nivel.atual.nome}</p>
                  {nivel.proximo && (
                    <div className="barra-trilha pequena" aria-hidden="true">
                      <div
                        style={{
                          width: `${Math.min(100, ((xp - nivel.atual.min) / (nivel.proximo.min - nivel.atual.min)) * 100)}%`,
                        }}
                      />
                    </div>
                  )}
                  {nivel.proximo && <p className="hero-xp-sub">Faltam {nivel.restante} XP para {nivel.proximo.nome}</p>}
                  {(() => {
                    const todas = MODULOS.flatMap((m) =>
                      licoesDe(m.id).map((l, i) => ({ m, l, i })),
                    );
                    const vencidas = filaRevisao(progresso, datasRec, todas.map((x) => x.l.id));
                    if (vencidas.length) {
                      const alvo = todas.find((x) => x.l.id === vencidas[0].id);
                      if (alvo) {
                        return (
                          <button
                            type="button"
                            className="btn btn-revisao"
                            onClick={() => abrirLicao(alvo.m, alvo.i)}
                          >
                            ↻ Revisar pendentes ({vencidas.length})
                          </button>
                        );
                      }
                    }
                    const feitas = todas.filter((x) => progresso[x.l.id]);
                    if (!feitas.length) return null;
                    return (
                      <button
                        type="button"
                        className="btn btn-revisao"
                        onClick={() => {
                          const s = feitas[Math.floor(Math.random() * feitas.length)];
                          abrirLicao(s.m, s.i);
                        }}
                      >
                        ↻ Revisão relâmpago
                      </button>
                    );
                  })()}
                </>
              )}
              {conquistas.length > 0 && (
                <div className="chips-conquistas">
                  {conquistas.map((c) => (
                    <span key={c} className="chip-conquista">
                      {ROTULO_BADGE[c] ?? c}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <button type="button" ref={heroPetRef} className="hero-pet" onClick={() => setVista('pet')} title="Customizar meu pet" aria-label="Customizar meu pet">
            <PetSvg config={petConfig} humor={streakDias >= 2 ? 'feliz' : 'normal'} olhar={olharHero} className="pet-hero anim-bob" />
          </button>
          <div className="anel-caixa" aria-hidden="true">
            <svg className="anel" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="52" className="anel-trilho" />
              <circle
                cx="60"
                cy="60"
                r="52"
                className="anel-valor"
                strokeDasharray={2 * Math.PI * 52}
                strokeDashoffset={2 * Math.PI * 52 * (1 - (MODULOS.length ? concluidos / MODULOS.length : 0))}
              />
            </svg>
            <span className="anel-texto">{MODULOS.length ? Math.round((concluidos / MODULOS.length) * 100) : 0}%</span>
          </div></section>
          <div className="faixa-marquee" aria-hidden="true">
            <div className="marquee-faixa">
              <span>
                {'BUILD · TEST · FAIL · LEARN · REBUILD · INTENSITY DISTORTS TIME · ASIMOV FTC #21081 · '.repeat(3)}
              </span>
              <span>
                {'BUILD · TEST · FAIL · LEARN · REBUILD · INTENSITY DISTORTS TIME · ASIMOV FTC #21081 · '.repeat(3)}
              </span>
            </div>
          </div>
          {concluidos === MODULOS.length && MODULOS.length > 0 && (
            <section className="cartao-certificado">
              <div className="cert-robo" aria-hidden>
                <RoboMarca />
              </div>
              <div>
                <h2 style={{ marginTop: 0 }}><Icone nome="trophy" /> Trilha concluída!</h2>
                <p>
                  Certificado de conclusão da trilha Nebula (M01 a M12) para <strong>{nomeExibido}</strong>, em{' '}
                  {new Date().toLocaleDateString('pt-BR')}.
                </p>
                <p className="muted">Da Nebula ao Java da FTC: build, test, fail, learn, rebuild.</p>
                <button type="button" className="btn btn-primario" onClick={() => window.print()}>
                  <Icone nome="printer" /> Imprimir certificado
                </button>
              </div>
            </section>
          )}
          <div className="grade-modulos">
            {MODULOS.map((m, idx) => {
              const feito = !!progresso[m.id];
              const travado = bloqueado(idx);
              const licoesTotal = licoesDe(m.id).length;
              const licoesFeitas = licoesDe(m.id).filter((l) => progresso[l.id]).length;
              return (
                <button
                  key={m.id}
                  type="button"
                  className={`cartao-modulo${travado ? ' bloqueado' : ''}${feito ? ' feito' : ''}`}
                  disabled={travado}
                  onClick={() => abrirModulo(m)}
                >
                  <span className="mod-numero">{m.numero}</span>
                  <h3>{m.titulo}</h3>
                  <p>{partesRicas(m.descricao)}</p>
                  <span className="mod-projeto">🏁 Big Project: {m.projetoFinal}</span>
                  {licoesFeitas > 0 && (
                    <span className="mod-licoes">
                      {licoesFeitas}/{licoesTotal} lições concluídas
                    </span>
                  )}
                  <span className="selo">
                    {feito ? (<><Icone nome="check" /> concluído</>) : travado ? (<><Icone nome="lock" /> conclua o anterior</>) : (<><Icone nome="play" /> continuar</>)}
                  </span>
                </button>
              );
            })}
          </div>

          {projetos.length > 0 && (
            <>
              <h2>Meus Big Projects</h2>
              <ul>
                {projetos.map((p) => (
                  <li key={p.id}>
                    <strong>{tituloModulo(p.modulo_id)}</strong>: {p.titulo}:{' '}
                    {p.status === 'avaliado' ? '✓ avaliado' : p.status === 'enviado' ? ' enviado' : ' rascunho'}
                    {p.feedback ? ` · Professor: “${p.feedback}”` : ''}
                    {p.arquivo_url
                      ? ` ·  ${p.arquivo_url.startsWith('local:') ? p.arquivo_url.slice(6) : 'zip anexado'}`
                      : ''}
                  </li>
                ))}
              </ul>
            </>
          )}
        </main>
      )}

      {logado && (
        <footer className="rodape">
          <LogoAsimov />
          <p>
            <strong>Asimov Coding School</strong> · Asimov FTC #21081 · Londrina, PR
            <br />
            <em>Intensity distorts time.</em>
          </p>
        </footer>
      )}
    </>
  );
}
