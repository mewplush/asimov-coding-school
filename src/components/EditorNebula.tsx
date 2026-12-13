import { useEffect, useRef, useState } from 'react';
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
import { history, defaultKeymap, historyKeymap, indentWithTab } from '@codemirror/commands';
import { foldGutter, bracketMatching, indentOnInput, foldKeymap, StreamLanguage, syntaxHighlighting, HighlightStyle } from '@codemirror/language';
import { tags as t } from '@lezer/highlight';
import { diagnosticarNebula, formatarNebula } from '../lib/runner';
import { DOCS_NEBULA } from '../data/docsNebula';
import { FUNCOES_EMBUTIDAS } from '../data/funcoesNebula';
import { Icone } from './Icone';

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
  const analise = analisarComCache(context.state.doc.toString());
  const locais: Completion[] = [
    ...analise.classes.map((c) => ({
      label: c.nome,
      type: 'class',
      detail: c.pai ? `classe que estende ${c.pai}` : 'classe',
    })),
    ...analise.funcoes.map((f) => ({ label: f.nome, type: 'function', detail: f.assinatura })),
    ...analise.variaveis.map((v) => ({ label: v.nome, type: 'variable', detail: `= ${v.init}` })),
  ];
  const vistos = new Set<string>();
  const opcoes = [...locais, ...OPCOES_COMPLETION].filter((o) => {
    if (vistos.has(o.label)) return false;
    vistos.add(o.label);
    return true;
  });
  return { from: palavra ? palavra.from : context.pos, options: opcoes, validFor: /^[\wÀ-ÿ]*$/ };
}

interface MetodoDoc {
  nome: string;
  assinatura: string;
  linha: number;
}

interface ClasseDoc {
  nome: string;
  pai: string | null;
  linha: number;
  inicio: number;
  fim: number;
  metodos: MetodoDoc[];
  campos: string[];
  construtor: string | null;
}

interface FuncaoDoc {
  nome: string;
  assinatura: string;
  linha: number;
}

interface VariavelDoc {
  nome: string;
  init: string;
  linha: number;
}

function analisarDocumento(texto: string) {
  const classes: ClasseDoc[] = [];
  const funcoes: FuncaoDoc[] = [];
  const variaveis: VariavelDoc[] = [];
  const linhas = texto.split('\n');
  let profundidade = 0;
  let classeAtual: ClasseDoc | null = null;
  let profundidadeClasse = 0;
  let offset = 0;
  const ABRE = /^\s*(se|enquanto|para cada|funcao|função|classe|construtor|tentar)\b/;
  for (let i = 0; i < linhas.length; i++) {
    const linhaTxt = linhas[i];
    const numeroLinha = i + 1;
    const mClasse = linhaTxt.match(/^\s*classe\s+([\wÀ-ÿ]+)(?:\s+extende\s+([\wÀ-ÿ]+))?/);
    const mFuncao = linhaTxt.match(
      /^\s*(?:est[aá]tico\s+)?fun[cç][aã]o\s+([\wÀ-ÿ]+)\s+usando\s*\(([^)]*)\)(?:\s*->\s*([\wÀ-ÿ]+))?/,
    );
    const mConstrutor = linhaTxt.match(/^\s*construtor\s*\(([^)]*)\)/);
    const mDeclarar = linhaTxt.match(/^\s*declarar\s+([\wÀ-ÿ]+)\s*=\s*(.+)$/);
    if (mClasse) {
      classeAtual = {
        nome: mClasse[1],
        pai: mClasse[2] ?? null,
        linha: numeroLinha,
        inicio: offset,
        fim: offset + linhaTxt.length,
        metodos: [],
        campos: [],
        construtor: null,
      };
      classes.push(classeAtual);
      profundidadeClasse = profundidade;
    }
    if (mConstrutor && classeAtual) {
      classeAtual.construtor = `construtor(${mConstrutor[1]})`;
    } else if (mFuncao) {
      const item = {
        nome: mFuncao[1],
        assinatura: `${mFuncao[1]}(${mFuncao[2]})${mFuncao[3] ? ' -> ' + mFuncao[3] : ''}`,
        linha: numeroLinha,
      };
      if (classeAtual && profundidade === profundidadeClasse + 1) classeAtual.metodos.push(item);
      else funcoes.push(item);
    }
    if (mDeclarar) {
      variaveis.push({ nome: mDeclarar[1], init: mDeclarar[2].trim().slice(0, 60), linha: numeroLinha });
    }
    if (classeAtual) {
      for (const mCampo of linhaTxt.matchAll(/esse\.([\wÀ-ÿ]+)\s*=/g)) {
        if (!classeAtual.campos.includes(mCampo[1])) classeAtual.campos.push(mCampo[1]);
      }
    }
    if (ABRE.test(linhaTxt)) profundidade++;
    if (/^\s*fim\b/.test(linhaTxt)) {
      profundidade = Math.max(0, profundidade - 1);
      if (classeAtual && profundidade === profundidadeClasse) {
        classeAtual.fim = offset + linhaTxt.length;
        classeAtual = null;
      }
    }
    offset += linhaTxt.length + 1;
  }
  if (classeAtual) classeAtual.fim = texto.length;
  return { classes, funcoes, variaveis };
}

let cacheAnalise: { texto: string; resultado: ReturnType<typeof analisarDocumento> } | null = null;

function analisarComCache(texto: string) {
  if (cacheAnalise && cacheAnalise.texto === texto) return cacheAnalise.resultado;
  const resultado = analisarDocumento(texto);
  cacheAnalise = { texto, resultado };
  return resultado;
}

function cadeiaConstrutor(classe: ClasseDoc, classes: ClasseDoc[]): string | null {
  let atual: ClasseDoc | undefined = classe;
  const vistos = new Set<string>();
  while (atual && !vistos.has(atual.nome)) {
    vistos.add(atual.nome);
    if (atual.construtor) {
      return atual.nome === classe.nome ? atual.construtor : `${atual.construtor} (herdado de ${atual.nome})`;
    }
    atual = atual.pai ? classes.find((c) => c.nome === atual!.pai) : undefined;
  }
  return null;
}

function cartaoHover(titulo: string, linhas: string[]) {
  const dom = document.createElement('div');
  dom.className = 'hover-doc';
  const tEl = document.createElement('strong');
  tEl.textContent = titulo;
  dom.append(tEl);
  for (const linha of linhas) {
    const pEl = document.createElement('p');
    pEl.textContent = linha;
    dom.append(pEl);
  }
  return dom;
}

const hoverNebula = hoverTooltip((view, pos) => {
  const linha = view.state.doc.lineAt(pos);
  const textoLinha = linha.text;
  let a = pos - linha.from;
  let b = a;
  while (a > 0 && /[\wÀ-ÿ]/.test(textoLinha[a - 1])) a--;
  while (b < textoLinha.length && /[\wÀ-ÿ]/.test(textoLinha[b])) b++;
  const nome = textoLinha.slice(a, b);
  if (!nome) return null;
  const ini = linha.from + a;
  const fimPos = linha.from + b;
  const analise = analisarComCache(view.state.doc.toString());

  // esse.campo dentro de uma classe
  if (/esse\.$/.test(textoLinha.slice(0, a))) {
    const classe = [...analise.classes].reverse().find((c) => pos >= c.inicio && pos <= c.fim);
    if (classe && classe.campos.includes(nome)) {
      return {
        pos: ini,
        end: fimPos,
        above: true,
        create: () => ({
          dom: cartaoHover(`esse.${nome}`, [
            `Campo da classe ${classe.nome}, declarado na linha ${classe.linha}.`,
            'O valor é definido no construtor e atualizado pelos métodos.',
          ]),
        }),
      };
    }
  }

  const classe = analise.classes.find((c) => c.nome === nome);
  if (classe) {
    const linhasCard = [
      `Declarada na linha ${classe.linha}${classe.pai ? `, herda de ${classe.pai}` : ''}.`,
    ];
    const constr = cadeiaConstrutor(classe, analise.classes);
    linhasCard.push(constr ? `Construtor: ${constr}` : 'Construtor padrão, sem parâmetros explícitos.');
    if (classe.metodos.length) linhasCard.push(`Métodos: ${classe.metodos.map((m) => m.nome).join(', ')}`);
    if (classe.campos.length) linhasCard.push(`Campos: ${classe.campos.join(', ')}`);
    const titulo = `classe ${classe.nome}${classe.pai ? ` extende ${classe.pai}` : ''}`;
    return { pos: ini, end: fimPos, above: true, create: () => ({ dom: cartaoHover(titulo, linhasCard) }) };
  }

  const metodos = analise.classes.flatMap((c) =>
    c.metodos.filter((m) => m.nome === nome).map((m) => ({ ...m, classe: c.nome })),
  );
  if (metodos.length) {
    return {
      pos: ini,
      end: fimPos,
      above: true,
      create: () => ({
        dom: cartaoHover(
          `${nome}()`,
          metodos.slice(0, 3).map((m) => `${m.classe}.${m.assinatura} (linha ${m.linha})`),
        ),
      }),
    };
  }

  const funcao = analise.funcoes.find((f) => f.nome === nome);
  if (funcao) {
    return {
      pos: ini,
      end: fimPos,
      above: true,
      create: () => ({
        dom: cartaoHover(funcao.assinatura, [`Função declarada neste arquivo, linha ${funcao.linha}.`]),
      }),
    };
  }

  const doc = DOCS_NEBULA[nome] ?? DOCS_NEBULA[nome.toLowerCase()];
  if (doc) {
    return {
      pos: ini,
      end: fimPos,
      above: true,
      create: () => ({ dom: cartaoHover(doc.assinatura, [doc.texto]) }),
    };
  }

  const variavel = [...analise.variaveis].reverse().find((v) => v.nome === nome);
  if (variavel) {
    return {
      pos: ini,
      end: fimPos,
      above: true,
      create: () => ({
        dom: cartaoHover(`variável ${nome}`, [`= ${variavel.init} (declarada na linha ${variavel.linha})`]),
      }),
    };
  }

  if (FUNCOES_EMBUTIDAS.includes(nome)) {
    return {
      pos: ini,
      end: fimPos,
      above: true,
      create: () => ({
        dom: cartaoHover(
          `${nome}(...)`,
          ['Função embutida da linguagem Nebula, disponível em todo programa.'],
        ),
      }),
    };
  }

  return null;
});

export default function EditorCodigo({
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
          keymap.of([
            {
              key: 'Escape',
              run: () => {
                (document.activeElement as HTMLElement | null)?.blur();
                return true;
              },
            },
            indentWithTab,
          ]),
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
      <div className="simbolos-bar" aria-label="Barra de símbolos">
        {['(', ')', '{', '}', '[', ']', '"', '#', '=', ':', ';', '->'].map((s) => (
          <button
            key={s}
            type="button"
            className="simbolo-btn"
            aria-label={`Inserir ${s}`}
            onMouseDown={(e) => {
              e.preventDefault();
              const v = viewRef.current;
              if (!v) return;
              const { from, to } = v.state.selection.main;
              v.dispatch({ changes: { from, to, insert: s }, selection: { anchor: from + s.length } });
              v.focus();
            }}
          >
            {s}
          </button>
        ))}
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
