import { useMemo, useRef, useState } from 'react';
import { Icone } from './Icone';

/* ================= Ordenação animada (M10) ================= */

interface QuadroOrdenacao {
  valores: number[];
  comparando: [number, number] | null;
  ordenadosAte: number;
  texto: string;
}

function quadrosBubble(inicial: number[]): QuadroOrdenacao[] {
  const a = [...inicial];
  const quadros: QuadroOrdenacao[] = [{ valores: [...a], comparando: null, ordenadosAte: -1, texto: 'Começamos com a lista assim. O bubble sort empurra o maior para o fim, uma troca por vez.' }];
  for (let fim = a.length - 1; fim > 0; fim--) {
    for (let i = 0; i < fim; i++) {
      quadros.push({ valores: [...a], comparando: [i, i + 1], ordenadosAte: a.length - 1 - fim, texto: `Comparando ${a[i]} com ${a[i + 1]}.` });
      if (a[i] > a[i + 1]) {
        [a[i], a[i + 1]] = [a[i + 1], a[i]];
        quadros.push({ valores: [...a], comparando: [i, i + 1], ordenadosAte: a.length - 1 - fim, texto: `${a[i + 1]} é maior que ${a[i]}: trocamos. As bolhas maiores sobem.` });
      } else {
        quadros.push({ valores: [...a], comparando: [i, i + 1], ordenadosAte: a.length - 1 - fim, texto: 'Já estão em ordem aqui: nada troca.' });
      }
    }
    quadros.push({ valores: [...a], comparando: null, ordenadosAte: a.length - 1 - fim + 1, texto: `Fim da rodada: ${a[fim]} já está no lugar certo.` });
  }
  quadros.push({ valores: [...a], comparando: null, ordenadosAte: a.length, texto: 'Ordenado! Repare: cada rodada fixa um elemento no fim, por isso o código guarda o fim.' });
  return quadros;
}

function SimuladorOrdenacao() {
  const [lista, setLista] = useState<number[]>([5, 2, 9, 1, 7]);
  const [passo, setPasso] = useState(0);
  const [tocando, setTocando] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const quadros = useMemo(() => quadrosBubble(lista), [lista]);
  const q = quadros[Math.min(passo, quadros.length - 1)];
  const max = Math.max(...lista, 1);

  function tocar() {
    if (tocando) {
      setTocando(false);
      if (timer.current) clearInterval(timer.current);
      return;
    }
    setTocando(true);
    timer.current = setInterval(() => {
      setPasso((p) => {
        if (p >= quadros.length - 1) {
          if (timer.current) clearInterval(timer.current);
          setTocando(false);
          return p;
        }
        return p + 1;
      });
    }, 750);
  }

  function novaLista() {
    const nova = Array.from({ length: 6 }, () => 1 + Math.floor(Math.random() * 9));
    setLista(nova);
    setPasso(0);
    setTocando(false);
    if (timer.current) clearInterval(timer.current);
  }

  return (
    <div className="sim-caixa">
      <h3>Veja o bubble sort acontecendo</h3>
      <p className="muted" style={{ marginTop: 0 }}>Passo a passo, comparando vizinhos e trocando quando precisa. É o mesmo algoritmo do módulo, sem código.</p>
      <div className="sim-barras" role="img" aria-label={`Lista: ${q.valores.join(', ')}`}>
        {q.valores.map((v, i) => (
          <div key={i} className="sim-barra-col">
            <div
              className={`sim-barra${q.comparando && q.comparando.includes(i) ? ' comparando' : ''}${i >= q.valores.length - q.ordenadosAte && q.ordenadosAte > 0 && i >= q.valores.length - Math.max(q.ordenadosAte, q.comparando ? 0 : 0) && q.ordenadosAte >= q.valores.length - i ? ' fixa' : ''}`}
              style={{ height: `${Math.max(14, (v / max) * 120)}px` }}
            >
              <span>{v}</span>
            </div>
          </div>
        ))}
      </div>
      <p className="sim-texto" aria-live="polite">{q.texto}</p>
      <div className="linha-acoes">
        <button type="button" className="btn" onClick={() => setPasso(Math.max(0, passo - 1))} disabled={passo === 0}>← Passo</button>
        <button type="button" className="btn btn-primario" onClick={tocar}>{tocando ? 'Pausar' : 'Tocar'} ▶</button>
        <button type="button" className="btn" onClick={() => setPasso(Math.min(quadros.length - 1, passo + 1))} disabled={passo >= quadros.length - 1}>Passo →</button>
        <button type="button" className="btn" onClick={novaLista}>Nova lista</button>
      </div>
    </div>
  );
}

/* ================= BFS na arena (M11) ================= */

interface QuadroBFS {
  visitados: string[];
  fila: string[];
  atual: string | null;
  texto: string;
}

const ARENA_GRAFO: Record<string, string[]> = {
  S: ['A', 'B'],
  A: ['S', 'C'],
  B: ['S', 'D'],
  C: ['A', 'D', 'X'],
  D: ['B', 'C', 'X'],
  X: ['C', 'D'],
};
const POSICAO: Record<string, [number, number]> = {
  S: [0, 0], A: [1, 0], B: [2, 0],
  C: [0, 1], D: [1, 1], X: [2, 1],
};

function quadrosBFS(): QuadroBFS[] {
  const quadros: QuadroBFS[] = [];
  const visitados: string[] = ['S'];
  const fila: string[] = ['S'];
  quadros.push({ visitados: [], fila: ['S'], atual: null, texto: 'A fila nasce com S, a origem. Visitado marca quem já entrou na fila.' });
  while (fila.length) {
    const atual = fila.shift() as string;
    quadros.push({ visitados: [...visitados], fila: [...fila], atual, texto: `Saiu ${atual} da fila: agora visitamos os vizinhos dele.` });
    for (const v of ARENA_GRAFO[atual]) {
      if (!visitados.includes(v)) {
        visitados.push(v);
        fila.push(v);
        quadros.push({ visitados: [...visitados], fila: [...fila], atual, texto: `${v} é vizinho novo de ${atual}: entra no fim da fila e recebe marca de visitado.` });
      }
    }
  }
  quadros.push({ visitados: [...visitados], fila: [], atual: 'X', texto: 'X foi alcançado em 3 passos: S, A ou B, C ou D, X. Na BFS, quem é achado primeiro está na menor distância.' });
  return quadros;
}

function SimuladorBFS() {
  const quadros = useMemo(quadrosBFS, []);
  const [passo, setPasso] = useState(0);
  const q = quadros[passo];
  const grade: (string | null)[][] = [[null, null, null], [null, null, null]];
  for (const [nome, [x, y]] of Object.entries(POSICAO)) grade[y][x] = nome;

  return (
    <div className="sim-caixa">
      <h3>Busca em largura (BFS) na arena</h3>
      <p className="muted" style={{ marginTop: 0 }}>De S até X, a BFS explora por anéis de distância usando uma fila. Avance os passos e veja a fila andar.</p>
      <div className="sim-arena">
        <div className="sim-grade" role="img" aria-label="Arena 3 por 2 com S na origem e X no canto">
          {grade.flatMap((linha, y) =>
            linha.map((cel, x) => {
              const nome = cel as string;
              const estado = !q.visitados.includes(nome) ? '' : nome === q.atual ? 'atual' : q.fila.includes(nome) ? 'na-fila' : 'visitado';
              return (
                <div key={`${x}-${y}`} className={`sim-celula ${estado}`}>
                  <strong>{nome}</strong>
                  <small>{nome === 'S' ? 'origem' : nome === 'X' ? 'alvo' : ARENA_GRAFO[nome].join(' ')}</small>
                </div>
              );
            }),
          )}
        </div>
        <div className="sim-fila-caixa">
          <span className="muted">Fila (sai pela esquerda):</span>
          <div className="sim-fila">
            {q.fila.length === 0 && <span className="muted">(vazia)</span>}
            {q.fila.map((n, i) => <span key={i} className="sim-fila-item">{n}</span>)}
          </div>
          <span className="muted">Visitados:</span>
          <div className="sim-fila">
            {q.visitados.map((n, i) => <span key={i} className="sim-fila-item vis">{n}</span>)}
          </div>
        </div>
      </div>
      <p className="sim-texto" aria-live="polite">{q.texto}</p>
      <div className="linha-acoes">
        <button type="button" className="btn" onClick={() => setPasso(Math.max(0, passo - 1))} disabled={passo === 0}>← Passo</button>
        <button type="button" className="btn btn-primario" onClick={() => setPasso(Math.min(quadros.length - 1, passo + 1))} disabled={passo >= quadros.length - 1}>Passo →</button>
        <button type="button" className="btn" onClick={() => setPasso(0)}>Recomeçar</button>
      </div>
    </div>
  );
}

/* ================= Pilha e fila (M03/M05) ================= */

function SimuladorPilhaFila() {
  const [itens, setItens] = useState<string[]>([]);
  const [modo, setModo] = useState<'pilha' | 'fila'>('pilha');
  const [msg, setMsg] = useState('A pilha guarda no topo e tira do topo (o último que entrou sai primeiro). A fila tira de onde entrou primeiro.');
  let proximo = useRef(1);

  function entrar() {
    const nome = `P${proximo.current++}`;
    const novos = modo === 'pilha' ? [...itens, nome] : [...itens, nome];
    setItens(novos);
    setMsg(`${nome} entrou ${modo === 'pilha' ? 'no topo da pilha' : 'no fim da fila'}.`);
  }
  function sair() {
    if (!itens.length) { setMsg('Está vazio: nada para sair.'); return; }
    if (modo === 'pilha') {
      const sai = itens[itens.length - 1];
      setItens(itens.slice(0, -1));
      setMsg(`${sai} saiu do topo: era o último que entrou.`);
    } else {
      const [sai, ...resto] = itens;
      setItens(resto);
      setMsg(`${sai} saiu pela frente: foi o primeiro que entrou.`);
    }
  }

  return (
    <div className="sim-caixa">
      <h3>Pilha ou fila? Teste os dois</h3>
      <div className="linha-acoes" role="group" aria-label="Modo da simulação">
        <button type="button" className={`btn btn-toggle${modo === 'pilha' ? ' ativo' : ''}`} aria-pressed={modo === 'pilha'} onClick={() => setModo('pilha')}>Pilha</button>
        <button type="button" className={`btn btn-toggle${modo === 'fila' ? ' ativo' : ''}`} aria-pressed={modo === 'fila'} onClick={() => setModo('fila')}>Fila</button>
      </div>
      <div className={`sim-pilha ${modo}`} aria-label={`${modo} com ${itens.join(', ')}`}>
        {modo === 'pilha' ? (
          [...itens].reverse().map((item, i) => <div key={i} className="sim-item-pilha">{item}{i === 0 && <small> ← topo</small>}</div>)
        ) : (
          itens.map((item, i) => <div key={i} className="sim-item-pilha">{item}{i === 0 && <small> ← sai primeiro</small>}</div>)
        )}
        {itens.length === 0 && <p className="muted">Vazia. Coloque o primeiro item.</p>}
      </div>
      <p className="sim-texto" aria-live="polite">{msg}</p>
      <div className="linha-acoes">
        <button type="button" className="btn btn-primario" onClick={entrar}><Icone nome="send" /> Problema entra</button>
        <button type="button" className="btn" onClick={sair}>Sai um problema</button>
        <button type="button" className="btn" onClick={() => { setItens([]); proximo.current = 1; }}>Zerar</button>
      </div>
    </div>
  );
}

/* ================= Diagrama de objetos (M07/M08) ================= */

function DiagramaObjetos() {
  const [instanciado, setInstanciado] = useState(false);
  return (
    <div className="sim-caixa">
      <h3>Do código ao desenho: classes viram caixas</h3>
      <p className="muted" style={{ marginTop: 0 }}>A seta de herança sobe de RoboMecanum para Robo. Instancie e veja o objeto ganhar os campos da classe-mãe.</p>
      <div className="sim-classes">
        <div className="sim-classe mae">
          <strong>classe Robo</strong>
          <span>campo: nome</span>
          <span>campo: bateria</span>
          <span>método: mover() → "andando"</span>
          <span>método: texto()</span>
        </div>
        <div className="sim-seta" aria-hidden="true">▲ extende</div>
        <div className="sim-classe filha">
          <strong>classe RoboMecanum</strong>
          <span>campo: nome (herdado)</span>
          <span>campo: bateria (herdado)</span>
          <span>método: mover() → "strafing" (sobrescrito)</span>
        </div>
        {instanciado && (
          <div className="sim-objeto">
            <strong>objeto: mecanum1</strong>
            <span>nome = "Mecanum-1"</span>
            <span>bateria = 100</span>
            <span>mecanum1.mover() → "strafing"</span>
          </div>
        )}
      </div>
      <div className="linha-acoes">
        <button type="button" className="btn btn-primario" onClick={() => setInstanciado(true)} disabled={instanciado}>
          Instanciar RoboMecanum()
        </button>
        <button type="button" className="btn" onClick={() => setInstanciado(false)} disabled={!instanciado}>Desfazer</button>
      </div>
    </div>
  );
}

/* ================= Simulador de variáveis (passo a passo) ================= */

interface PassoSim {
  linha: number;
  texto: string;
  env: Record<string, string>;
  saidas: string[];
}

function formatarValor(v: unknown): string {
  if (v === null || v === undefined) return 'nulo';
  if (typeof v === 'boolean') return v ? 'verdadeiro' : 'falso';
  if (typeof v === 'string') return `"${v}"`;
  return String(v);
}

function avaliarExpr(expr: string, env: Record<string, unknown>): unknown {
  let js = expr
    .replace(/\bverdadeiro\b/g, 'true')
    .replace(/\bfalso\b/g, 'false')
    .replace(/\bnulo\b/g, 'null')
    .replace(/\bnao\s+/g, '!')
    .replace(/\be\s+/g, ' && ')
    .replace(/\bou\s+/g, ' || ');
  const fn = new Function('env', `with (env) { return (${js}); }`);
  return fn(env);
}

/** Simula subconjunto simples: declarar, atribuir e falar() linha a linha. */
export function simularSimples(codigo: string): { passos: PassoSim[]; erro: string | null } {
  const linhas = codigo.split('\n');
  const env: Record<string, unknown> = {};
  const saidas: string[] = [];
  const passos: PassoSim[] = [{ linha: 0, texto: 'Estado inicial', env: {}, saidas: [] }];
  const snapshot = (linha: number, texto: string): PassoSim => ({
    linha,
    texto,
    env: Object.fromEntries(Object.entries(env).map(([k, v]) => [k, formatarValor(v)])),
    saidas: [...saidas],
  });
  for (let i = 0; i < linhas.length; i++) {
    const bruta = linhas[i];
    const linha = bruta.trim();
    if (!linha || linha.startsWith('#')) continue;
    try {
      const mDecl = linha.match(/^declarar\s+([\wÀ-ÿ]+)\s*=\s*(.+)$/);
      const mFalar = linha.match(/^falar\((.*)\)$/);
      const mAtrib = linha.match(/^([\wÀ-ÿ]+)\s*=\s*(.+)$/);
      if (/^(se|enquanto|para|funcao|função|classe|tentar|capturar|fim|senao)\b/.test(linha)) {
        return { passos, erro: `A linha ${i + 1} usa estrutura que este simulador ainda não acompanha. Rode o programa de verdade no console acima: o resultado é o mesmo caminho com as variáveis.` };
      }
      if (mDecl) {
        env[mDecl[1]] = avaliarExpr(mDecl[2], env);
      } else if (mFalar) {
        const v = avaliarExpr(mFalar[1], env);
        saidas.push(v === null || v === undefined ? 'nulo' : typeof v === 'boolean' ? (v ? 'verdadeiro' : 'falso') : String(v));
      } else if (mAtrib) {
        if (!(mAtrib[1] in env)) return { passos, erro: `Linha ${i + 1}: "${mAtrib[1]}" ainda não foi declarada. No simulador, declarar vem antes de atribuir.` };
        env[mAtrib[1]] = avaliarExpr(mAtrib[2], env);
      } else {
        return { passos, erro: `Linha ${i + 1} fora do subconjunto deste simulador. Rode no console para ver a saída real.` };
      }
      passos.push(snapshot(i + 1, bruta));
    } catch (e) {
      return { passos, erro: `Linha ${i + 1}: ${e instanceof Error ? e.message.split('\n')[0] : 'não consegui avaliar'}.` };
    }
  }
  return { passos, erro: null };
}

export function SimuladorVariaveis({ codigo }: { codigo: string }) {
  const sim = useMemo(() => simularSimples(codigo), [codigo]);
  const [passo, setPasso] = useState(0);
  // Programa fora do subconjunto logo na primeira linha: nem aparece.
  if (sim.erro && sim.passos.length <= 1) return null;
  const atual = sim.passos[Math.min(passo, sim.passos.length - 1)];
  if (!sim.passos.length) return null;
  return (
    <section className="sim-caixa sim-variaveis" aria-label="Simulador de variáveis passo a passo">
      <h3>Passo a passo: o que cada linha muda</h3>
      <p className="muted" style={{ marginTop: 0 }}>
        Só para programas simples (declarar, atribuir, falar). Avance e veja as variáveis e o que já saiu.
      </p>
      <div className="sim-vars">
        <div>
          <strong>Variáveis agora</strong>
          {Object.keys(atual.env).length === 0 ? <p className="muted">Nenhuma ainda.</p> : (
            <ul className="sim-var-lista">
              {Object.entries(atual.env).map(([k, v]) => (
                <li key={k}><code className="cod">{k}</code> = <code className="cod">{v}</code></li>
              ))}
            </ul>
          )}
        </div>
        <div>
          <strong>Saída até aqui</strong>
          {atual.saidas.length === 0 ? <p className="muted">Nada impresso.</p> : (
            <pre className="codigo-projeto">{atual.saidas.join('\n')}</pre>
          )}
        </div>
      </div>
      {atual.linha > 0 && <p className="muted">Última linha executada ({atual.linha}): <code className="cod">{atual.texto.trim()}</code></p>}
      {sim.erro && passo >= sim.passos.length - 1 && <p className="erro-form">{sim.erro}</p>}
      <div className="linha-acoes">
        <button type="button" className="btn" onClick={() => setPasso((p) => Math.max(0, p - 1))} disabled={passo === 0}>← Voltar</button>
        <button type="button" className="btn btn-primario" onClick={() => setPasso((p) => Math.min(sim.passos.length - 1, p + 1))} disabled={passo >= sim.passos.length - 1}>Executar linha →</button>
        <button type="button" className="btn" onClick={() => setPasso(0)}>Recomeçar</button>
      </div>
    </section>
  );
}

/* ================= Seleção por módulo ================= */

export default function VisualizacaoDoModulo({ moduloId }: { moduloId: string }) {
  if (moduloId === 'm10') return <SimuladorOrdenacao />;
  if (moduloId === 'm11') return <SimuladorBFS />;
  if (moduloId === 'm03' || moduloId === 'm05') return <SimuladorPilhaFila />;
  if (moduloId === 'm07' || moduloId === 'm08') return <DiagramaObjetos />;
  return null;
}
