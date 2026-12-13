import { useEffect, useMemo, useRef, useState } from 'react';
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

function valorTipoSim(v: unknown): string {
  if (v === null || v === undefined) return 'nulo';
  if (typeof v === 'boolean') return 'booleano';
  if (typeof v === 'number') return 'número';
  if (typeof v === 'string') return 'string';
  if (Array.isArray(v)) return 'lista';
  return 'dicionário';
}

function formatarSaidaSim(v: unknown): string {
  if (v === null || v === undefined) return 'nulo';
  if (typeof v === 'boolean') return v ? 'verdadeiro' : 'falso';
  if (Array.isArray(v)) return `[${v.map((x) => formatarSaidaSim(x)).join(', ')}]`;
  return String(v);
}

/**
 * Simula programas simples linha a linha: declarar, atribuir, falar(),
 * se/senao, enquanto e para cada. Fora disso, para e avisa para rodar no console.
 */
export function simularSimples(codigo: string): { passos: PassoSim[]; erro: string | null } {
  const linhas = codigo.split('\n').map((texto, i) => ({ n: i + 1, texto, limpa: texto.trim() }));
  const casa = new Map<number, number>();
  const senaoDe = new Map<number, number>();
  const pilhaAberta: { idx: number; tipo: string }[] = [];
  for (let i = 0; i < linhas.length; i++) {
    const l = linhas[i].limpa;
    if (/^se\b/.test(l)) pilhaAberta.push({ idx: i, tipo: 'se' });
    else if (/^enquanto\b/.test(l)) pilhaAberta.push({ idx: i, tipo: 'enquanto' });
    else if (/^para cada\b/.test(l)) pilhaAberta.push({ idx: i, tipo: 'para' });
    else if (/^senao\b/.test(l)) {
      const topo = pilhaAberta[pilhaAberta.length - 1];
      if (topo && topo.tipo === 'se') senaoDe.set(topo.idx, i);
    } else if (/^fim\b/.test(l)) {
      const topo = pilhaAberta.pop();
      if (topo) {
        casa.set(topo.idx, i);
        casa.set(i, topo.idx);
        const sn = senaoDe.get(topo.idx);
        if (sn !== undefined) casa.set(sn, i);
      }
    }
  }

  const vars: Record<string, unknown> = {};
  const saidas: string[] = [];
  const passos: PassoSim[] = [{ linha: 0, texto: 'Estado inicial', env: {}, saidas: [] }];
  const snapshot = (idx: number) => {
    passos.push({
      linha: linhas[idx].n,
      texto: linhas[idx].texto,
      env: Object.fromEntries(Object.entries(vars).map(([k, v]) => [k, formatarValor(v)])),
      saidas: [...saidas],
    });
  };
  const helpers: Record<string, unknown> = {
    tamanho: (a: unknown) => (Array.isArray(a) || typeof a === 'string' ? a.length : 0),
    tipo: valorTipoSim,
    inteiro: (v: unknown) => {
      const n = parseInt(String(v), 10);
      if (Number.isNaN(n)) throw new Error(`inteiro(${formatarValor(v)}) não é um número inteiro`);
      return n;
    },
    texto: (v: unknown) => (v === null || v === undefined ? '' : String(v)),
  };
  const avaliar = (expr: string): unknown => {
    const env = { ...helpers, ...vars };
    return avaliarExpr(expr, env);
  };

  interface QuadroLaco { tipo: 'enquanto' | 'para'; cabeca: number; fim: number; varNome?: string; itens?: unknown[]; proximo?: number }
  const lacos: QuadroLaco[] = [];
  let pc = 0;
  let guarda = 0;

  while (pc < linhas.length) {
    if (++guarda > 3000 || passos.length > 400) {
      return { passos, erro: 'Programa longo demais para acompanhar aqui passo a passo. Rode no console para ver a saída completa.' };
    }
    const linha = linhas[pc];
    const l = linha.limpa;
    if (!l || l.startsWith('#')) { pc++; continue; }

    const mSe = l.match(/^se\s+(.+?)\s+entao\s*$/);
    const mEnquanto = l.match(/^enquanto\s+(.+?)\s+faca\s*$/);
    const mPara = l.match(/^para cada\s+([\wÀ-ÿ]+)\s+em\s+(.+?)\s+faca\s*$/);
    const mDecl = l.match(/^declarar\s+([\wÀ-ÿ]+)\s*=\s*(.+)$/);
    const mFalar = l.match(/^falar\((.*)\)$/);
    const mAtrib = l.match(/^([\wÀ-ÿ]+)\s*=\s*(.+)$/);

    try {
      if (mSe) {
        const cond = Boolean(avaliar(mSe[1]));
        snapshot(pc);
        if (cond) pc++;
        else {
          const sn = senaoDe.get(pc);
          pc = sn !== undefined ? sn + 1 : (casa.get(pc) ?? pc) + 1;
        }
        continue;
      }
      if (/^senao\b/.test(l)) {
        pc = (casa.get(pc) ?? pc) + 1;
        continue;
      }
      if (mEnquanto) {
        const cond = Boolean(avaliar(mEnquanto[1]));
        snapshot(pc);
        const topo = lacos[lacos.length - 1];
        if (cond) {
          if (!topo || topo.cabeca !== pc) lacos.push({ tipo: 'enquanto', cabeca: pc, fim: casa.get(pc) ?? -1 });
          pc++;
        } else {
          if (topo && topo.cabeca === pc) lacos.pop();
          pc = (casa.get(pc) ?? pc) + 1;
        }
        continue;
      }
      if (mPara) {
        let quadro = lacos[lacos.length - 1];
        if (!quadro || quadro.cabeca !== pc || quadro.tipo !== 'para') {
          const itens = avaliar(mPara[2]);
          if (!Array.isArray(itens)) {
            return { passos, erro: `Linha ${linha.n}: "${mPara[2]}" não é uma lista para o para cada percorrer.` };
          }
          quadro = { tipo: 'para', cabeca: pc, fim: casa.get(pc) ?? -1, varNome: mPara[1], itens, proximo: 0 };
          lacos.push(quadro);
        }
        if (quadro.proximo !== undefined && quadro.itens && quadro.proximo < quadro.itens.length) {
          vars[quadro.varNome as string] = quadro.itens[quadro.proximo++];
          snapshot(pc);
          pc++;
        } else {
          lacos.pop();
          pc = (casa.get(pc) ?? pc) + 1;
        }
        continue;
      }
      if (/^fim\b/.test(l)) {
        const topo = lacos[lacos.length - 1];
        if (topo && topo.fim === pc) pc = topo.cabeca;
        else pc++;
        continue;
      }
      if (mDecl) {
        vars[mDecl[1]] = avaliar(mDecl[2]);
        snapshot(pc);
        pc++;
        continue;
      }
      if (mFalar) {
        saidas.push(formatarSaidaSim(avaliar(mFalar[1])));
        snapshot(pc);
        pc++;
        continue;
      }
      if (mAtrib) {
        if (!(mAtrib[1] in vars)) {
          return { passos, erro: `Linha ${linha.n}: "${mAtrib[1]}" ainda não foi declarada. No simulador, declarar vem antes de atribuir.` };
        }
        vars[mAtrib[1]] = avaliar(mAtrib[2]);
        snapshot(pc);
        pc++;
        continue;
      }
      return {
        passos,
        erro: `Linha ${linha.n} usa estrutura que este simulador ainda não acompanha. Rode o programa de verdade no console: a saída é a mesma, linha por linha você vê nas lições simples.`,
      };
    } catch (e) {
      return { passos, erro: `Linha ${linha.n}: ${e instanceof Error ? e.message.split('\n')[0] : 'não consegui avaliar'}.` };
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
        Para programas simples (declarar, atribuir, falar, se, enquanto e para cada). Avance e veja as variáveis e o que já saiu.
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

/* ================= Simulador mecanum (M15) ================= */

function SimuladorMecanum() {
  const [frente, setFrente] = useState(0);
  const [lateral, setLateral] = useState(0);
  const [giro, setGiro] = useState(0);
  const [deadzone, setDeadzone] = useState(true);
  const [rodando, setRodando] = useState(false);
  const campoRef = useRef<HTMLDivElement>(null);
  const roboRef = useRef<HTMLDivElement>(null);
  const poseRef = useRef({ x: 120, y: 80, a: 0 });
  const potenciasRef = useRef({ f: 0, s: 0, r: 0 });

  const potencias = useMemo(() => {
    const dz = (v: number) => (deadzone && Math.abs(v) < 5 ? 0 : v / 100);
    const f = dz(frente);
    const s = dz(lateral);
    const r = dz(giro);
    let fl = f + s + r;
    let fr = f - s + r;
    let bl = f - s + r;
    let br = f + s + r;
    const maior = Math.max(1, ...[fl, fr, bl, br].map(Math.abs));
    fl /= maior; fr /= maior; bl /= maior; br /= maior;
    return { fl, fr, bl, br, f, s, r };
  }, [frente, lateral, giro, deadzone]);

  useEffect(() => {
    potenciasRef.current = potencias;
  }, [potencias]);

  useEffect(() => {
    if (!rodando) return;
    let raf = 0;
    let ultimo = performance.now();
    const passo = (agoraMs: number) => {
      const dt = Math.min(0.05, (agoraMs - ultimo) / 1000);
      ultimo = agoraMs;
      const { f, s, r } = potenciasRef.current;
      const campo = campoRef.current;
      const robo = roboRef.current;
      if (campo && robo) {
        const pose = poseRef.current;
        pose.x += s * 90 * dt + Math.sin((pose.a * Math.PI) / 180) * f * 20 * dt;
        pose.y += -f * 90 * dt * Math.cos((pose.a * Math.PI) / 180);
        pose.a += r * 120 * dt;
        const w = campo.clientWidth;
        const h = campo.clientHeight;
        pose.x = Math.max(28, Math.min(w - 28, pose.x));
        pose.y = Math.max(28, Math.min(h - 28, pose.y));
        robo.style.transform = `translate(${pose.x}px, ${pose.y}px) translate(-50%, -50%) rotate(${pose.a}deg)`;
      }
      raf = requestAnimationFrame(passo);
    };
    raf = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(raf);
  }, [rodando]);

  const barras = [
    ['Frente esquerda', potencias.fl],
    ['Frente direita', potencias.fr],
    ['Trás esquerda', potencias.bl],
    ['Trás direita', potencias.br],
  ] as const;

  return (
    <div className="sim-caixa">
      <h3>Simule a tração mecanum</h3>
      <p className="muted" style={{ marginTop: 0 }}>
        Frente, lateral e giro viram quatro potências normalizadas (nenhuma passa de 1.0). Mexa nos sliders e veja o robô reagir no campo.
      </p>
      <div className="sim-mecanum-controles">
        {([
          ['Frente', frente, setFrente],
          ['Lateral', lateral, setLateral],
          ['Giro', giro, setGiro],
        ] as const).map(([rotulo, valor, setter]) => (
          <label key={rotulo} className="sim-slider-linha">
            <span>{rotulo}</span>
            <input
              type="range"
              min={-100}
              max={100}
              value={valor}
              aria-label={rotulo}
              onChange={(e) => setter(Number(e.target.value))}
            />
            <code className="cod">{valor}</code>
          </label>
        ))}
        <label className="sim-slider-linha">
          <input type="checkbox" checked={deadzone} onChange={(e) => setDeadzone(e.target.checked)} />
          <span>Deadzone (ignora menos de 5)</span>
        </label>
      </div>
      <div className="sim-campo" ref={campoRef}>
        <div className="sim-robo" ref={roboRef} style={{ transform: 'translate(120px, 80px) translate(-50%, -50%)' }} aria-hidden="true">
          <span className="sim-robo-frente" />
        </div>
        <span className="sim-campo-rotulo">campo de treino</span>
      </div>
      <div className="sim-potencias" aria-live="polite">
        {barras.map(([rotulo, valor]) => (
          <div key={rotulo} className="sim-potencia-linha">
            <span>{rotulo}</span>
            <span className="sim-potencia-trilha">
              <span
                className="sim-potencia-barra"
                style={{ width: `${Math.round(Math.abs(valor) * 100)}%`, transform: valor < 0 ? 'scaleX(-1)' : undefined, transformOrigin: valor < 0 ? 'right' : 'left' }}
              />
            </span>
            <code className="cod">{valor.toFixed(2)}</code>
          </div>
        ))}
      </div>
      <div className="linha-acoes">
        <button type="button" className="btn btn-primario" onClick={() => setRodando((v) => !v)}>
          {rodando ? 'Pausar robô' : 'Rodar robô'}
        </button>
        <button
          type="button"
          className="btn"
          onClick={() => {
            poseRef.current = { x: 120, y: 80, a: 0 };
            if (roboRef.current) roboRef.current.style.transform = 'translate(120px, 80px) translate(-50%, -50%)';
          }}
        >
          Voltar à base
        </button>
      </div>
    </div>
  );
}

/* ================= Controle P (M16) ================= */

function SimuladorControleP() {
  const [alvo, setAlvo] = useState(75);
  const [kp, setKp] = useState(0.03);
  const [rodando, setRodando] = useState(false);
  const [pos, setPos] = useState(5);
  const estado = useRef({ pos: 5, vel: 0 });
  const params = useRef({ alvo, kp });
  params.current = { alvo, kp };

  useEffect(() => {
    if (!rodando) return;
    const id = setInterval(() => {
      const { alvo: a, kp: k } = params.current;
      const s = estado.current;
      const erro = a - s.pos;
      const potencia = Math.max(-1, Math.min(1, k * erro));
      s.vel += potencia * 0.55;
      s.vel *= 0.84;
      s.pos = Math.max(0, Math.min(100, s.pos + s.vel));
      setPos(s.pos);
    }, 50);
    return () => clearInterval(id);
  }, [rodando]);

  function reiniciar() {
    estado.current = { pos: 5, vel: 0 };
    setPos(5);
  }

  const erro = alvo - pos;
  const potencia = Math.max(-1, Math.min(1, kp * erro));
  const oscilando = Math.abs(kp) >= 0.07;
  return (
    <div className="sim-caixa">
      <h3>Controle P funcionando: potência = ganho × erro</h3>
      <p className="muted" style={{ marginTop: 0 }}>
        O robô lê a posição, calcula o erro (alvo menos posição) e aplica potência proporcional. Ganho baixo anda
        devagar; ganho alto demais passa do alvo e oscila. Ajuste e rode.
      </p>
      <div className="sim-controle-trilha" role="img" aria-label={`Robô em ${pos.toFixed(0)} centímetros, alvo em ${alvo} centímetros`}>
        <span className="sim-controle-alvo" style={{ left: `${alvo}%` }}>alvo</span>
        <span className="sim-controle-robo" style={{ left: `${pos}%` }}>robô</span>
      </div>
      <div className="sim-mecanum-controles">
        <label className="sim-slider-linha">
          <span>Alvo (cm)</span>
          <input type="range" min={5} max={95} value={alvo} aria-label="Alvo em centímetros" onChange={(e) => setAlvo(Number(e.target.value))} />
          <code className="cod">{alvo}</code>
        </label>
        <label className="sim-slider-linha">
          <span>Ganho Kp</span>
          <input type="range" min={1} max={12} value={Math.round(kp * 100)} aria-label="Ganho proporcional" onChange={(e) => setKp(Number(e.target.value) / 100)} />
          <code className="cod">{kp.toFixed(2)}</code>
        </label>
      </div>
      <p className="sim-texto" aria-live="polite">
        erra por <code className="cod">{erro.toFixed(1)} cm</code> · potência <code className="cod">{potencia.toFixed(2)}</code>
        {Math.abs(erro) < 1.5 ? ' · chegou! Desligue perto do alvo e veja parar.' : oscilando && Math.abs(erro) < 20 ? ' · ganho alto: passou do alvo e está oscilando, como no robô real.' : ''}
      </p>
      <div className="linha-acoes">
        <button type="button" className="btn btn-primario" onClick={() => setRodando((v) => !v)}>{rodando ? 'Parar' : 'Rodar robô'}</button>
        <button type="button" className="btn" onClick={reiniciar}>Voltar ao início</button>
      </div>
    </div>
  );
}

/* ================= Seleção por módulo ================= */

export default function VisualizacaoDoModulo({ moduloId }: { moduloId: string }) {
  if (moduloId === 'm11') return <SimuladorOrdenacao />;
  if (moduloId === 'm15') return <SimuladorMecanum />;
  if (moduloId === 'm16') return <SimuladorControleP />;
  if (moduloId === 'm12')
    return (
      <>
        <SimuladorPilhaFila />
        <SimuladorBFS />
      </>
    );
  if (moduloId === 'm09' || moduloId === 'm10') return <DiagramaObjetos />;
  return null;
}
