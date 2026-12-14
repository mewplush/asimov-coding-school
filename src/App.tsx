import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Icone } from './components/Icone';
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
  apagarTurma,
  minhasTurmas,
  alunosDaTurma,
  salvarProjetoEnvio,
  meusProjetos,
  projetosDaTurma,
  avaliarProjeto,
  atualizarCodigoProjeto,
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
  registrarEvento,
  eventosDaTurma,
  carregarSRS,
  salvarSRS,
  salvarMetaDiaria,
  sincronizarXP,
  registrarVersaoProjeto,
  versoesDoProjeto,
  leaderboardGlobal,
  leaderboardSemanal,
  minhaPosicaoLeaderboard,
  minhaTurmaId,
  type LinhaLeaderboard,
  type MinhaPosicao,
  type EventoRemoto,
  type ProfessorDaTurma,
  type Perfil,
  type Turma,
  type AlunoDaTurma,
  type ProjetoEnvio,
} from './lib/supabase';
import { executarNebula, type ResultadoExecucao } from './lib/runner';
import { LICOES, type Licao } from './data/licoes';
import { QUIZ } from './data/quizzes';
import { PRATICAS } from './data/pratica';
import { BIG_ESPERADO, PREVISOES } from './data/cenarios';
import { JAVA_EQUIV } from './data/javaEquiv';
import { calcularXP, nivelDoXP, NIVEIS_XP, requisitoForma, requisitoCor, requisitoAcessorio, filaRevisaoSRS, diasDesde, formatarDuracao, type CartaoSRS } from './lib/xp';
import {
  registrarEventoLocal,
  gerarDica,
  classificarErro,
  avancarSRS,
  xpDoDia,
  hojeISO,
  chaveSemana,
  contarFalhasRecentes,
  exigenciasDoDesafio,
  exigenciasFaltantes,
  type EventoAprendizagem,
} from './lib/aprendizado';
import { masteryDoAluno, conceitosFracos } from './data/conceitos';
import PraticaDoModulo from './components/PraticaDoModulo';
import VisualizacaoDoModulo, { SimuladorVariaveis } from './components/Visualizacoes';
import { GlossarioPage } from './components/Glossario';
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
type Vista = 'trilha' | 'licao' | 'aula' | 'pet' | 'professor' | 'portfolio' | 'avaliacoes' | 'leaderboard' | 'landing' | 'entrar' | 'quiz' | 'prever' | 'pratica' | 'privacidade' | 'glossario';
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

function Onboarding({ pet, aoTerminar }: { pet: PetConfig; aoTerminar: () => void }) {
  const [passo, setPasso] = useState(0);
  const telas: { humor: HumorPet; titulo: string; texto: string }[] = [
    {
      humor: 'feliz',
      titulo: 'Bem-vindo à trilha',
      texto: 'São 12 módulos no seu ritmo, sem prazo e sem pressão: cada lição libera a próxima. O botão Início, no topo, te traz de volta para cá de qualquer tela.',
    },
    {
      humor: 'pensando',
      titulo: 'Editor com rede de proteção',
      texto: 'Escreva, rode e veja o erro virar aprendizagem: o editor completa os comandos, explica o hover e, se travar, o botão Pedir dica te ajuda em 3 níveis. Tem pódio de prática rápida em cada módulo também.',
    },
    {
      humor: 'celebrando',
      titulo: 'Seu pet, seus ranks',
      texto: 'O pet desbloqueia formas, cores e acessórios conforme você ganha XP e sobe de rank, de Iniciante a Lendário. No Leaderboard dá para acompanhar o Top Global e o Top Semanal da turma.',
    },
  ];
  const tela = telas[passo];
  const ultima = passo === telas.length - 1;
  return (
    <div className="onboarding-fundo" role="dialog" aria-modal="true" aria-label="Boas-vindas ao Asimov Coding School">
      <div className="onboarding-card">
        <PetSvg config={pet} humor={tela.humor} className="pet-grande anim-bob" />
        <h2>{tela.titulo}</h2>
        <p className="muted">{tela.texto}</p>
        <div className="onboarding-pontos" aria-hidden="true">
          {telas.map((_, i) => (
            <span key={i} className={i === passo ? 'ponto-ativo' : ''} />
          ))}
        </div>
        <div className="linha-acoes onboarding-acoes">
          <button type="button" className="btn" onClick={aoTerminar}>Pular</button>
          {ultima ? (
            <button type="button" className="btn btn-primario" onClick={aoTerminar}>Entendi, bora!</button>
          ) : (
            <button type="button" className="btn btn-primario" onClick={() => setPasso(passo + 1)}>Próximo →</button>
          )}
        </div>
      </div>
    </div>
  );
}

function TourPrimeiraLicao({ aoTerminar }: { aoTerminar: () => void }) {
  const [passo, setPasso] = useState(0);
  const passos: { resolver: () => Element | null; titulo: string; texto: string }[] = [
    {
      resolver: () => document.querySelector('.editor-caixa'),
      titulo: 'O editor é seu',
      texto: 'Aqui você escreve o código. Apague, teste, estrague sem medo: nada quebra de verdade, e o rascunho fica salvo neste aparelho.',
    },
    {
      resolver: () => document.querySelector('.btn-rodar-topo'),
      titulo: 'Rodar',
      texto: 'Este botão executa o programa na hora. Rode sempre que mudar qualquer linha, para ver a saída antes de verificar o desafio.',
    },
    {
      resolver: () => document.querySelector('.ide-entrada'),
      titulo: 'Entrada',
      texto: 'Quando o programa lê com entrada(), o texto vem deste campo: uma linha por leitura, na ordem. Sem entrada, a leitura devolve nulo.',
    },
    {
      resolver: () => document.querySelector('.ide-console'),
      titulo: 'Console',
      texto: 'A saída do programa aparece aqui. Se der erro, a mensagem aponta a linha, e o botão Pedir dica no desafio ajuda em 3 níveis.',
    },
    {
      resolver: () => document.querySelector('.aula-ide .cartao-desafio'),
      titulo: 'Mini-desafio ao lado do código',
      texto: 'O desafio mora sob o console: passe nele para liberar o botão de concluir. A saída precisa bater E usar a construção que o enunciado pede.',
    },
    {
      resolver: () => {
        const botoes = [...document.querySelectorAll('.pagina-aula .linha-acoes .btn-primario')];
        return botoes[botoes.length - 1] ?? null;
      },
      titulo: 'Concluir e avançar',
      texto: 'Quando o desafio passar, este botão avança para a próxima lição. Sem datas e sem pressa: a trilha anda no seu ritmo.',
    },
  ];
  const ultima = passo === passos.length - 1;

  useEffect(() => {
    const limpar = () => document.querySelectorAll('.tour-destaque').forEach((el) => el.classList.remove('tour-destaque'));
    limpar();
    const alvo = passos[passo].resolver();
    if (alvo) {
      alvo.scrollIntoView({ block: 'center', behavior: 'smooth' });
      alvo.classList.add('tour-destaque');
    }
    return limpar;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [passo]);

  const passoAtual = passos[passo];
  return (
    <div className="tour-caixa" role="dialog" aria-label={`Tour da lição: ${passoAtual.titulo}`}>
      <strong>
        {passo + 1}/{passos.length} · {passoAtual.titulo}
      </strong>
      <p>{passoAtual.texto}</p>
      <div className="linha-acoes tour-acoes">
        <button type="button" className="btn btn-mini" onClick={aoTerminar}>
          Pular tour
        </button>
        {ultima ? (
          <button type="button" className="btn btn-primario btn-mini" onClick={aoTerminar}>
            Entendi, bora programar!
          </button>
        ) : (
          <button type="button" className="btn btn-primario btn-mini" onClick={() => setPasso(passo + 1)}>
            Próximo →
          </button>
        )}
      </div>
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
  const [refazendo, setRefazendo] = useState(false);
  const [tentativaQuiz, setTentativaQuiz] = useState(0);
  const [animando, setAnimando] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);
  if (!perguntas.length) return null;
  if (jaConcluido && !terminou && !refazendo) {
    return (
      <section className="cartao-desafio quiz">
        <div className="quiz-topo">
          <h2><Icone nome="target" /> Quiz do módulo</h2>
          <PetSvg config={pet} humor="feliz" className="pet-quiz" />
        </div>
        <p className="ok-msg">✓ Quiz concluído. Bom trabalho!</p>
        <button
          type="button"
          className="btn"
          onClick={() => {
            setRefazendo(true);
            setTentativaQuiz((t) => t + 1);
            setIdx(0);
            setEscolhida(null);
            setAcertos(0);
            setTerminou(false);
          }}
        >
          Refazer quiz
        </button>
      </section>
    );
  }
  const p = perguntas[idx];
  const ordemOpcoes = useMemo(() => {
    const base = p.opcoes.map((_, i) => i);
    for (let i = base.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [base[i], base[j]] = [base[j], base[i]];
    }
    return base;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx, tentativaQuiz]);
  const ultima = idx + 1 === perguntas.length;
  const minimo = Math.ceil((perguntas.length * 2) / 3);
  function responder(i: number) {
    if (escolhida !== null || animando) return;
    setEscolhida(i);
    const certa = i === p.correta;
    const total = acertos + (certa ? 1 : 0);
    setAcertos(total);
    if (certa) {
      // Acertou: comemora um instante e avança sozinho para a próxima pergunta.
      setAnimando(true);
      timerRef.current = setTimeout(() => {
        setAnimando(false);
        if (ultima) {
          setTerminou(true);
          aoConcluir(total);
        } else {
          setIdx(idx + 1);
          setEscolhida(null);
        }
      }, 950);
    }
  }
  return (
    <section className="cartao-desafio quiz">
      <div className="quiz-topo">
        <h2><Icone nome="target" /> Quiz do módulo</h2>
        <span key={`${idx}-${animando}`} className={animando ? 'pet-pulo-wrap' : undefined}><PetSvg config={pet} humor={animando ? 'celebrando' : terminou ? (acertos >= minimo ? 'celebrando' : 'ops') : escolhida === null ? 'pensando' : escolhida === p.correta ? 'feliz' : 'ops'} className="pet-quiz" /></span>
      </div>
      {!terminou ? (
        <>
          <div className="quiz-progresso" aria-label={`Pergunta ${idx + 1} de ${perguntas.length}`}>
            {perguntas.map((_, pi) => (
              <span key={pi} className={`quiz-ponto${pi < idx ? ' feito' : pi === idx ? ' atual' : ''}${animando && pi === idx ? ' pulando' : ''}`} />
            ))}
          </div>
          <p className="muted quiz-contador">Pergunta {idx + 1} de {perguntas.length}</p>
          <p>
            <strong>{partesRicas(p.pergunta)}</strong>
          </p>
          <div className="quiz-opcoes">
            {ordemOpcoes.map((oi) => {
              const op = p.opcoes[oi];
              const certa = escolhida !== null && oi === p.correta;
              const errada = escolhida === oi && oi !== p.correta;
              return (
                <button
                  key={oi}
                  type="button"
                  className={`quiz-opcao${certa ? ' certa' : ''}${errada ? ' errada errada-treme' : ''}${certa && animando ? ' acertou-anim' : ''}`}
                  disabled={escolhida !== null}
                  onClick={() => responder(oi)}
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
              : acertos >= minimo
                ? 'Bom trabalho!'
                : `Precisa de pelo menos ${minimo} acertos para concluir.`}
          </p>
          {acertos < minimo && (
            <button
              type="button"
              className="btn"
              onClick={() => {
                setTentativaQuiz((t) => t + 1);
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

function DiagnosticoDoModulo({
  moduloId,
  jaFeito,
  aoPular,
  aoResponder,
}: {
  moduloId: string;
  jaFeito: boolean;
  aoPular: () => void;
  aoResponder: (acertos: number, total: number) => void;
}) {
  const perguntas = useMemo(() => {
    const qs = (QUIZ[moduloId] ?? []).map((q) => ({ pergunta: q.pergunta, opcoes: q.opcoes, correta: q.correta }));
    const prev = PREVISOES[moduloId];
    if (prev) {
      qs.push({
        pergunta: `Preveja a saída:\n${prev.codigo}`,
        opcoes: prev.opcoes,
        correta: prev.correta,
      });
    }
    return qs;
  }, [moduloId]);
  const [idx, setIdx] = useState(0);
  const [acertos, setAcertos] = useState(0);
  const [escolhida, setEscolhida] = useState<number | null>(null);
  const [terminou, setTerminou] = useState(false);
  const [aberto, setAberto] = useState(false);
  const [tentativaDiag, setTentativaDiag] = useState(0);
  const [restam, setRestam] = useState<number>(() => {
    try {
      const r = JSON.parse(localStorage.getItem('asimov.diagnostico-tentativas') ?? '{}') as Record<string, { restam: number; dia: string }>;
      const e = r[moduloId];
      return e?.dia === hojeISO() ? (e.restam ?? 2) : 2;
    } catch {
      return 2;
    }
  });
  if (!perguntas.length) return null;
  if (jaFeito && !terminou) {
    return (
      <section className="cartao-desafio diagnostico">
        <h2>Diagnóstico rápido</h2>
        <p className="ok-msg">✓ Diagnóstico já feito neste módulo.</p>
      </section>
    );
  }
  if (restam <= 0 && !terminou) {
    return (
      <section className="cartao-desafio diagnostico">
        <h2>Diagnóstico rápido</h2>
        <p className="muted" style={{ marginTop: 0 }}>
          Tentativas de hoje esgotadas. Termine as lições pelo caminho normal e volte amanhã para tentar pular de novo.
        </p>
      </section>
    );
  }
  if (!aberto) {
    return (
      <section className="cartao-desafio diagnostico">
        <h2>Diagnóstico rápido</h2>
        <p className="muted" style={{ marginTop: 0 }}>
          {perguntas.length} perguntas curtas, sem mostrar a resposta certa. Acertando todas, você marca as lições como concluídas e vai direto ao Big Project. Você tem {restam} tentativa(s) hoje.
        </p>
        <button type="button" className="btn" onClick={() => setAberto(true)}>Começar diagnóstico</button>
      </section>
    );
  }
  const p = perguntas[idx];
  const ordemOpcoes = [...p.opcoes.map((_, i) => i)];
  for (let i = ordemOpcoes.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ordemOpcoes[i], ordemOpcoes[j]] = [ordemOpcoes[j], ordemOpcoes[i]];
  }
  void tentativaDiag;
  const ultima = idx + 1 === perguntas.length;
  const perfeito = terminou && acertos === perguntas.length;
  return (
    <section className="cartao-desafio diagnostico">
      <h2>Diagnóstico rápido</h2>
      {!terminou ? (
        <>
          <p className="muted" style={{ marginTop: 0 }}>Pergunta {idx + 1} de {perguntas.length}</p>
          <p><strong>{partesRicas(p.pergunta)}</strong></p>
          <div className="quiz-opcoes">
            {ordemOpcoes.map((oi) => {
              const op = p.opcoes[oi];
              const errada = escolhida === oi && oi !== p.correta;
              return (
                <button
                  key={oi}
                  type="button"
                  className={`quiz-opcao${errada ? ' errada' : ''}`}
                  disabled={escolhida !== null}
                  onClick={() => {
                    setEscolhida(oi);
                    const total = acertos + (oi === p.correta ? 1 : 0);
                    setAcertos(total);
                    if (ultima) {
                      setTerminou(true);
                      aoResponder(total, perguntas.length);
                      if (total < perguntas.length) {
                        const novoRestam = Math.max(0, restam - 1);
                        setRestam(novoRestam);
                        try {
                          const r = JSON.parse(localStorage.getItem('asimov.diagnostico-tentativas') ?? '{}') as Record<string, { restam: number; dia: string }>;
                          r[moduloId] = { restam: novoRestam, dia: hojeISO() };
                          localStorage.setItem('asimov.diagnostico-tentativas', JSON.stringify(r));
                        } catch {
                          // sem localStorage, o limite vale só nesta sessão
                        }
                      }
                    }
                  }}
                >
                  {partesRicas(op)}
                </button>
              );
            })}
          </div>
          {escolhida !== null && !ultima && (
            <button type="button" className="btn" onClick={() => { setIdx(idx + 1); setEscolhida(null); }}>
              Próxima pergunta →
            </button>
          )}
        </>
      ) : (
        <>
          <p className={perfeito ? 'ok-msg' : 'erro-form'}>
            {acertos}/{perguntas.length} acertos. {perfeito ? 'Você já domina este módulo!' : 'Melhor seguir a trilha na ordem: o diagnóstico apontou o que revisar.'}
          </p>
          {perfeito ? (
            <button type="button" className="btn btn-primario" onClick={aoPular}>
              Marcar lições como concluídas e ir ao Big Project
            </button>
          ) : restam > 0 ? (
            <button
              type="button"
              className="btn"
              onClick={() => { setTentativaDiag((x) => x + 1); setIdx(0); setAcertos(0); setEscolhida(null); setTerminou(false); }}
            >
              Refazer diagnóstico (restam {restam})
            </button>
          ) : (
            <p className="muted">Tentativas de hoje esgotadas. Volte amanhã ou termine pelas lições.</p>
          )}
        </>
      )}
    </section>
  );
}

const EditorCodigo = lazy(() => import('./components/EditorNebula'));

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
    if (!moduloFeito(progresso, m.id)) {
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

/** Módulo só conta como concluído com a chave do módulo E todas as lições feitas.
 *  Registros antigos (de antes do portão anti-bypass) podem ter a chave sem as lições. */
function moduloFeito(prog: Progresso, moduloId: string): boolean {
  return !!prog[moduloId] && licoesDe(moduloId).every((l) => prog[l.id]);
}

/** Remove chaves de módulo legado sem as lições correspondentes (progresso carregado). */
function sanitizarProgresso(prog: Progresso): Progresso {
  const limpo = { ...prog };
  for (const m of MODULOS) {
    if (limpo[m.id] && !moduloFeito(limpo, m.id)) delete limpo[m.id];
  }
  return limpo;
}

/** Trechos corridos com código inline em destaque (Courier New, estilo W3Schools):
 *  `código`, "texto exato", chamadas nome(...), índices nome[...] e ${interpolação}. */
function partesRicas(t: string) {
  const regex = /(\*\*[^*]+\*\*|`[^`]+`|\$\{[^}]+\}|\{[\wÀ-ÿ]+\}|[\wÀ-ÿ]+(?:\.[\wÀ-ÿ]+)*\([^)]*\)|[\wÀ-ÿ]+\[[^\]]+\]|\[[^\]]+\]|"[^"]*"|\(ex\.:\s*[^)]*\)|\(exemplo[^)]*\))/g;
  return t.split(regex).filter(Boolean).map((parte, j) => {
    if (parte.startsWith('**') && parte.endsWith('**')) return <strong key={j}>{parte.slice(2, -2)}</strong>;
    if (parte.startsWith('`') && parte.endsWith('`')) return <code key={j} className="cod">{parte.slice(1, -1)}</code>;
    if (parte.startsWith('"') && parte.endsWith('"') && parte.length > 1) return <code key={j} className="cod">{parte}</code>;
    if (/^\(ex/i.test(parte)) return <code key={j} className="cod">{parte}</code>;
    if (/^(?:\$\{[^}]+\}|\{[\wÀ-ÿ]+\}|[\wÀ-ÿ]+(?:\.[\wÀ-ÿ]+)*\([^)]*\)|[\wÀ-ÿ]+\[[^\]]+\]|\[[^\]]+\])$/.test(parte)) return <code key={j} className="cod">{parte}</code>;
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

/** Classe CSS do rank (slug sem acento): só os ranks finais têm cor própria. */
function classeRank(nome: string): string {
  const slug = nome
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, '-');
  return `rank rank-${slug}`;
}

export default function App() {
  const { tema, alternar } = useTema();
  const [vista, setVista] = useState<Vista>('landing');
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
  const [profTela, setProfTela] = useState<'turma' | 'entregas' | 'entrega'>('turma');
  const [entregaSelId, setEntregaSelId] = useState<string | null>(null);
  const [entregaOrigem, setEntregaOrigem] = useState<'turma' | 'aluno'>('turma');
  const [filtroEntregas, setFiltroEntregas] = useState<'todas' | 'enviado' | 'avaliado' | 'rascunho'>('todas');
  const [buscaEntregas, setBuscaEntregas] = useState('');
  const [feedbacks, setFeedbacks] = useState<Record<string, string>>({});
  const [notasProf, setNotasProf] = useState<Record<string, string>>({});
  const [turmaSel, setTurmaSel] = useState<Turma | null>(null);
  const [confirmandoApagarTurma, setConfirmandoApagarTurma] = useState(false);
  const [apagandoTurma, setApagandoTurma] = useState(false);
  const [msgApagarTurma, setMsgApagarTurma] = useState('');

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
  const [progressoLeitura, setProgressoLeitura] = useState(0);
  const [instalarEvento, setInstalarEvento] = useState<{ prompt: () => void } | null>(null);
  const [validacaoZip, setValidacaoZip] = useState<string | null>(null);
  const [zipValido, setZipValido] = useState<boolean | null>(null);
  const inicioLicaoRef = useRef<number | null>(null);
  const tempoSessaoRef = useRef<Record<string, number>>({});
  const [resultadosBig, setResultadosBig] = useState<{ ok: boolean; obtido: string }[] | null>(null);
  const [bigVerificadoOk, setBigVerificadoOk] = useState(false);
  const [executandoBig, setExecutandoBig] = useState(false);
  // Aprendizado adaptativo
  const [dicasMostradas, setDicasMostradas] = useState<string[]>([]);
  const [custoDicas, setCustoDicas] = useState<number>(() => lerLS<number>('asimov.custo-dicas', 0));
  const [bonusRelampago, setBonusRelampago] = useState<Record<string, number>>(() => lerLS<Record<string, number>>('asimov.bonus-relampago', {}));
  const [srsMap, setSrsMap] = useState<Record<string, CartaoSRS>>(() => lerLS<Record<string, CartaoSRS>>('asimov.srs', {}));
  const [metaDiaria, setMetaDiaria] = useState<number>(() => lerLS<number>('asimov.meta-diaria', 20));
  const [reparos, setReparos] = useState<string[]>(() => lerLS<string[]>('asimov.reparos', []));
  const [relampago, setRelampago] = useState<null | { perguntaIdx: number; acertos: number; tempoRestante: number; ordem: string[] }>(null);
  const [relampagoFim, setRelampagoFim] = useState<string | null>(null);
  const [eventosTurma, setEventosTurma] = useState<EventoRemoto[]>([]);
  const [resumoSemanal, setResumoSemanal] = useState<string | null>(null);
  const [rubricas, setRubricas] = useState<Record<string, string[]>>({});
  const [validacoesZipProf, setValidacoesZipProf] = useState<Record<string, string>>({});
  const [versoesMapa, setVersoesMapa] = useState<Record<string, { status: string; criado_em: string }[] | 'carregando'>>({});
  const [destaques, setDestaques] = useState<string[]>(() => lerLS<string[]>('asimov.portfolio-destaques', []));
  const [avaliacoesVistas, setAvaliacoesVistas] = useState<string[]>(() => lerLS<string[]>('asimov.avaliacoes-vistas', []));
  const [filtroAvaliacoes, setFiltroAvaliacoes] = useState<'todas' | 'avaliado' | 'enviado' | 'rascunho'>('todas');
  const [abaLb, setAbaLb] = useState<'global' | 'semanal'>('global');
  const [escopoLb, setEscopoLb] = useState<'global' | 'turma'>('global');
  const [linhasLb, setLinhasLb] = useState<LinhaLeaderboard[]>([]);
  const [carregandoLb, setCarregandoLb] = useState(false);
  const [erroLb, setErroLb] = useState('');
  const [posicaoMinha, setPosicaoMinha] = useState<MinhaPosicao | null>(null);
  const [turmaPropria, setTurmaPropria] = useState<string | null>(null);
  const [onboardingFeito, setOnboardingFeito] = useState<boolean>(() => lerLS<boolean>('asimov.onboarding-visto', false));
  const [tourFeito, setTourFeito] = useState<boolean>(() => lerLS<boolean>('asimov.tour-a1', false));
  const [celebracaoRank, setCelebracaoRank] = useState<string | null>(null);
  const [msgRelato, setMsgRelato] = useState('');
  const [avisoDesafio, setAvisoDesafio] = useState('');
  const [msgAjuda, setMsgAjuda] = useState('');
  const [acordouLogin, setAcordouLogin] = useState(false);
  const [felizLogin, setFelizLogin] = useState(false);
  const [humorLanding, setHumorLanding] = useState<'feliz' | 'normal'>('feliz');
  const [puloLanding, setPuloLanding] = useState(0);
  const [puloPreview, setPuloPreview] = useState(0);
  const [puloLogin, setPuloLogin] = useState(0);
  const [estagioDesafio, setEstagioDesafio] = useState<'normal' | 'feliz' | null>(null);
  const [puloDesafio, setPuloDesafio] = useState(0);
  const jaAcordouRef = useRef(false);
  const jaDigitouRef = useRef(false);
  const timerFelizLoginRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const timersEstagioRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [editandoProf, setEditandoProf] = useState<string | null>(null);
  const [edicaoProf, setEdicaoProf] = useState<Record<string, string>>({});
  const [msgEdicaoProf, setMsgEdicaoProf] = useState<Record<string, string>>({});
  const tentativasRef = useRef<Record<string, number>>(lerLS<Record<string, number>>('asimov.tentativas', {}));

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

  /** Telemetria de aprendizagem: local sempre, Supabase quando configurado. Nunca quebra a aula. */
  function registrarEventoAluno(tipo: import('./lib/aprendizado').TipoEvento, detalhe: Record<string, unknown>) {
    const id = alunoIdAtual ?? nomeExibidoLocal() ?? 'local';
    registrarEventoLocal({ alunoId: id, tipo, detalhe });
    if (temSupabase && alunoIdAtual) void registrarEvento(alunoIdAtual, tipo, detalhe);
  }

  function nomeExibidoLocal(): string {
    return perfil?.apelido ?? sessaoLocal?.apelido ?? '';
  }

  function persistirSRS(cartao: CartaoSRS, licaoId: string) {
    setSrsMap((prev) => {
      const novo = { ...prev, [licaoId]: cartao };
      salvarLS('asimov.srs', novo);
      return novo;
    });
    if (temSupabase && alunoIdAtual) void salvarSRS(alunoIdAtual, licaoId, cartao);
  }

  function aoConcluirPratica(moduloId: string, indice: number) {
    const chave = `${moduloId}-pr-${indice}`;
    if (progresso[chave]) return;
    const novo = { ...progresso, [chave]: true };
    setProgresso(novo);
    registrarDiaHoje();
    registrarDataProgresso(chave);
    registrarEventoAluno('pratica', { modulo: moduloId, indice });
    if (temSupabase && alunoIdAtual) {
      void salvarProgresso(alunoIdAtual, chave).catch(() => undefined);
    } else if (!temSupabase) {
      salvarLS('asimov.progresso', novo);
    }
  }

  async function pularModuloPeloDiagnostico(moduloId: string) {
    const novo = { ...progresso };
    for (const l of licoesDe(moduloId)) {
      if (!novo[l.id]) {
        novo[l.id] = true;
        registrarDataProgresso(l.id);
        persistirSRS(avancarSRS(undefined), l.id);
        if (temSupabase && alunoIdAtual) await salvarProgresso(alunoIdAtual, l.id).catch(() => undefined);
      }
    }
    setProgresso(novo);
    if (!temSupabase) salvarLS('asimov.progresso', novo);
    registrarDiaHoje();
  }

  function pedirDica() {
    const desafio = licaoDetalhe?.desafio ?? moduloAtual?.desafio ?? null;
    if (!desafio) return;
    const nivel = Math.min(3, dicasMostradas.length + 1);
    const texto = gerarDica(nivel, {
      enunciado: desafio.enunciado,
      esperado: desafio.saidaEsperada,
      obtido: resultado?.stdout ?? '',
      erro: resultado?.erro ?? resultado?.stderr ?? '',
      codigoInicial: codigo,
    });
    setDicasMostradas((prev) => [...prev, texto]);
    const custo = nivel === 3 ? 2 : 1;
    setCustoDicas((prev) => {
      const novo = prev + custo;
      salvarLS('asimov.custo-dicas', novo);
      return novo;
    });
    registrarEventoAluno('dica', { nivel, licao: licaoDetalhe?.id ?? moduloAtual?.id, custo });
  }

  function iniciarRelampago() {
    const ids = Object.keys(PREVISOES).filter((id) => !['m13', 'm14', 'm15', 'm16'].includes(id));
    const ordem = [...ids].sort(() => Math.random() - 0.5);
    setRelampago({ perguntaIdx: 0, acertos: 0, tempoRestante: 60, ordem });
    setRelampagoFim(null);
  }

  function terminarRelampago(acertos: number) {
    const dia = hojeISO();
    const ganho = Math.min(20, acertos * 2);
    setBonusRelampago((prev) => {
      const novo = { ...prev, [dia]: Math.min(20, (prev[dia] ?? 0) + ganho) };
      salvarLS('asimov.bonus-relampago', novo);
      return novo;
    });
    registrarEventoAluno('relampago', { acertos, ganho });
    setRelampagoFim(`Fim do relâmpago: ${acertos} acertos, +${ganho} XP de bônus (teto de 20 XP por dia).`);
    setRelampago(null);
  }

  function responderRelampago(correta: boolean) {
    if (!relampago) return;
    const acertos = relampago.acertos + (correta ? 1 : 0);
    const proximo = relampago.perguntaIdx + 1;
    if (proximo >= relampago.ordem.length) terminarRelampago(acertos);
    else setRelampago({ ...relampago, perguntaIdx: proximo, acertos });
  }

  useEffect(() => {
    if (!relampago) return;
    if (relampago.tempoRestante <= 0) {
      terminarRelampago(relampago.acertos);
      return;
    }
    const t = setTimeout(
      () => setRelampago({ ...relampago, tempoRestante: relampago.tempoRestante - 1 }),
      1000,
    );
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [relampago]);

  useEffect(() => {
    if (vista !== 'leaderboard') return;
    let ativo = true;
    void (async () => {
      setCarregandoLb(true);
      setErroLb('');
      try {
        let tid: string | null = null;
        if (escopoLb === 'turma') {
          tid = turmaPropria;
          if (!tid && alunoIdAtual) {
            tid = await minhaTurmaId(alunoIdAtual).catch(() => null);
            if (ativo && tid) setTurmaPropria(tid);
          }
        }
        const linhas = abaLb === 'global' ? await leaderboardGlobal(tid) : await leaderboardSemanal(tid);
        if (ativo) setLinhasLb(linhas);
      } catch {
        if (ativo) {
          setLinhasLb([]);
          setErroLb('O ranking global ativa depois que o professor rodar a migration 0008 no banco. Por enquanto, o seu XP local aparece abaixo.');
        }
      }
      if (alunoIdAtual) {
        minhaPosicaoLeaderboard()
          .then((p) => { if (ativo) setPosicaoMinha(p); })
          .catch(() => undefined);
      }
      if (ativo) setCarregandoLb(false);
    })();
    return () => { ativo = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vista, abaLb, escopoLb, turmaPropria]);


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

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstalarEvento(e as unknown as { prompt: () => void });
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  useEffect(() => {
    if (vista !== 'aula') {
      setProgressoLeitura(0);
      return;
    }
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgressoLeitura(max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [vista]);

  function limparEstadoAluno() {
    setProgresso({});
    setProjetos([]);
    setConquistas([]);
    setDiasAtividade([]);
    setDatasRec({});
  }

  const carregarSessaoSupabase = useCallback(async (userId: string) => {
    try {
      const p = await carregarPerfil(userId);
      setPerfil(p);
      setErroSessao('');
      if (p?.avatar && Object.keys(p.avatar).length > 0) {
        setPetConfig((prev) => ({ ...PET_PADRAO, ...prev, ...p.avatar }));
      }
      if (p?.papel === 'aluno') {
        setBonusRelampago(lerLS<Record<string, number>>('asimov.bonus-relampago', {}));
        setCustoDicas(lerLS<number>('asimov.custo-dicas', 0));
        setSrsMap(lerLS<Record<string, CartaoSRS>>('asimov.srs', {}));
        const prog = await carregarProgresso(userId).catch(() => ({} as Progresso));
        setProgresso(sanitizarProgresso(prog));
        const [proj, conqu] = await Promise.all([
          meusProjetos(userId).catch(() => [] as ProjetoEnvio[]),
          minhasConquistas(userId).catch(() => [] as string[]),
        ]);
        setProjetos(proj);
        setConquistas(conqu);
        if (p.meta_diaria_xp) setMetaDiaria(p.meta_diaria_xp);
        carregarSRS(userId)
          .then((remoto) => {
            if (Object.keys(remoto).length) {
              setSrsMap((prev) => {
                const mesclado = { ...prev, ...remoto };
                salvarLS('asimov.srs', mesclado);
                return mesclado;
              });
            }
          })
          .catch(() => undefined);
        datasProgresso(userId)
          .then((d) => setDiasAtividade([...new Set([...d, ...lerLS<string[]>('asimov.dias-reparo', [])])]))
          .catch(() => undefined);
        datasProgressoCompleto(userId).then(setDatasRec).catch(() => undefined);
      } else {
        limparEstadoAluno();
        // Professor/admin: exploração da trilha persiste neste navegador (não é progresso de aluno no banco).
        setProgresso(sanitizarProgresso(lerLS<Progresso>('asimov.progresso.local', {})));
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
      else {
        setPerfil(null);
        limparEstadoAluno();
      }
    });
    return () => {
      ativo = false;
      listener.subscription.unsubscribe();
    };
  }, [carregarSessaoSupabase]);

  useEffect(() => {
    if (!temSupabase) {
      setProgresso(sanitizarProgresso(lerLS<Progresso>('asimov.progresso', {})));
      setProjetos(lerLS<ProjetoLocal[]>('asimov.projetos', []));
      setConquistas(lerLS<string[]>('asimov.conquistas', []));
      setDiasAtividade(lerLS<string[]>('asimov.dias', []));
      setDatasRec(lerLS<Record<string, string>>('asimov.progresso-datas', {}));
    }
  }, []);

  const alunoIdAtual = perfil?.papel === 'aluno' ? perfil.id : null;
  const concluidos = useMemo(() => MODULOS.filter((m) => moduloFeito(progresso, m.id)).length, [progresso]);
  const streakDias = diasSeguidos(diasAtividade);
  const bonusHoje = bonusRelampago[hojeISO()] ?? 0;
  const xp = calcularXP(progresso, projetos.filter((p) => p.status !== 'rascunho').length, Object.values(bonusRelampago).reduce((a, b) => a + b, 0), custoDicas);
  const xpHojeValor = xpDoDia(progresso, datasRec, hojeISO()) + bonusHoje;
  const nivel = nivelDoXP(xp);
  const proximaLicao = (() => {
    for (const m of MODULOS) {
      if (moduloFeito(progresso, m.id)) continue;
      const lista = licoesDe(m.id);
      const i = lista.findIndex((l) => !progresso[l.id]);
      return { m, l: lista[i >= 0 ? i : 0], i: i >= 0 ? i : 0 };
    }
    return null;
  })();
  const logado = temSupabase ? perfil !== null : sessaoLocal !== null;
  const avaliacoesNaoVistas = projetos.filter((p) => p.status === 'avaliado' && !avaliacoesVistas.includes(p.id)).length;
  const projetosAba = [...projetos].sort((a, b) => {
    const rank = (s: ProjetoLocal['status']) => (s === 'avaliado' ? 0 : s === 'enviado' ? 1 : 2);
    const diff = rank(a.status) - rank(b.status);
    if (diff) return diff;
    return String(b.avaliado_em ?? b.enviado_em ?? '').localeCompare(String(a.avaliado_em ?? a.enviado_em ?? ''));
  });
  const projetosFiltradosAba =
    filtroAvaliacoes === 'todas' ? projetosAba : projetosAba.filter((p) => p.status === filtroAvaliacoes);
  const contagensAba = {
    todas: projetos.length,
    avaliado: projetos.filter((p) => p.status === 'avaliado').length,
    enviado: projetos.filter((p) => p.status === 'enviado').length,
    rascunho: projetos.filter((p) => p.status === 'rascunho').length,
  };
  const nomeExibido = perfil?.apelido ?? sessaoLocal?.apelido ?? '';
  const ehProf =
    perfil?.papel === 'professor' || perfil?.papel === 'admin' || sessaoLocal?.papel === 'professor';

  // Comemoração de rank up: compara o rank atual com o último salvo neste aparelho.
  useEffect(() => {
    if (!logado) return;
    const anterior = lerLS<string | null>('asimov.rank-atual', null);
    const idxNovo = NIVEIS_XP.findIndex((n) => n.nome === nivel.atual.nome);
    const idxAnt = anterior ? NIVEIS_XP.findIndex((n) => n.nome === anterior) : -1;
    if (anterior && idxNovo > idxAnt) setCelebracaoRank(nivel.atual.nome);
    salvarLS('asimov.rank-atual', nivel.atual.nome);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nivel.atual.nome, logado]);

  useEffect(() => {
    if (!celebracaoRank) return;
    const t = setTimeout(() => setCelebracaoRank(null), 9000);
    return () => clearTimeout(t);
  }, [celebracaoRank]);

  // Mantém perfis.xp no banco sincronizado com o XP calculado (a tabela não fica parada).
  const ultimoXPSincronizadoRef = useRef<number>(-1);
  useEffect(() => {
    if (!temSupabase || !alunoIdAtual || xp <= 0) return;
    if (ultimoXPSincronizadoRef.current === xp) return;
    const t = setTimeout(() => {
      ultimoXPSincronizadoRef.current = xp;
      void sincronizarXP(alunoIdAtual, xp);
    }, 800);
    return () => clearTimeout(t);
  }, [xp, alunoIdAtual]);

  // Professor/admin explorando lições: o progresso fica salvo neste navegador (a tabela é dos alunos).
  useEffect(() => {
    if (!perfil || perfil.papel === 'aluno') return;
    salvarLS('asimov.progresso.local', sanitizarProgresso(progresso));
  }, [progresso, perfil]);

  // Sessão restaurada (ou login feito) sai da landing para a trilha.
  useEffect(() => {
    if (logado && vista === 'landing') setVista('trilha');
  }, [logado, vista]);

  // Pet da landing: alterna feliz/normal em tempos aleatórios, pulando a cada troca.
  useEffect(() => {
    if (vista !== 'landing' || logado) return;
    let vivo = true;
    let t: ReturnType<typeof setTimeout>;
    const agendar = () => {
      t = setTimeout(() => {
        if (!vivo) return;
        setHumorLanding((h) => (h === 'feliz' ? 'normal' : 'feliz'));
        setPuloLanding((n) => n + 1);
        agendar();
      }, 2600 + Math.random() * 2600);
    };
    agendar();
    return () => {
      vivo = false;
      clearTimeout(t);
    };
  }, [vista, logado]);

  async function entrarAlunoForm(e: React.FormEvent) {
    e.preventDefault();
    setErroForm('');
    setOcupado(true);
    try {
      if (temSupabase && senha.length < 6) {
        setErroForm('A senha precisa de pelo menos 6 caracteres.');
        return;
      }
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
        setProgresso(sanitizarProgresso(lerLS<Progresso>('asimov.progresso', {})));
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
      if (temSupabase && senha.length < 6) {
        setErroForm('A senha precisa de pelo menos 6 caracteres.');
        return;
      }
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
        limparEstadoAluno();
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
    limparEstadoAluno();
    setErroSessao('');
    setEhProfessor(false);
    jaAcordouRef.current = false;
    setAcordouLogin(false);
    setFelizLogin(false);
    setPuloLogin(0);
    setModoCadastro(false);
    setLicaoAtual(null);
    setModuloAtual(null);
    setVista('trilha');
  }

  /** Pet do login: dormindo → normal olhando o mouse → feliz, à primeira tecla. */
  function acordarLogin() {
    if (jaAcordouRef.current) return;
    jaAcordouRef.current = true;
    setAcordouLogin(true);
    setPuloLogin(1);
    if (timerFelizLoginRef.current) clearTimeout(timerFelizLoginRef.current);
    timerFelizLoginRef.current = setTimeout(() => setFelizLogin(true), 1100);
  }

  /** Pet do desafio: à primeira digitação, acorda normal olhando para o editor e depois fica feliz por um instante. */
  function aoMudarCodigo(v: string) {
    setCodigo(v);
    if (jaDigitouRef.current) return;
    jaDigitouRef.current = true;
    setPuloDesafio(1);
    setEstagioDesafio('normal');
    timersEstagioRef.current.forEach(clearTimeout);
    timersEstagioRef.current = [
      setTimeout(() => setEstagioDesafio('feliz'), 900),
      setTimeout(() => setEstagioDesafio(null), 2700),
    ];
  }

  /** Botão home: volta à trilha (página inicial) de qualquer tela, salvando o tempo da lição aberta. */
  function irParaHome() {
    registrarTempoLicao();
    setLicaoAtual(null);
    setModuloAtual(null);
    setVista('trilha');
    window.scrollTo({ top: 0 });
  }

  /** Reportar problema: abre o e-mail já preenchido com o contexto da sessão. */
  function reportarProblema() {
    const onde = licaoDetalhe
      ? `Licao ${licaoDetalhe.id} (${licaoAtual?.modulo.numero})`
      : moduloAtual
        ? `Modulo ${moduloAtual.numero} ${moduloAtual.titulo}`
        : vista;
    const contexto = [
      `Apelido: ${nomeExibido}`,
      `Turma: ${sessaoLocal?.codigo ?? turmaPropria ?? 'n/a'}`,
      `XP: ${xp} | Nivel: ${nivel.atual.nome}`,
      `Tela: ${vista} | Onde: ${onde}`,
      `Data: ${new Date().toLocaleString('pt-BR')}`,
      `Navegador: ${navigator.userAgent}`,
    ].join('\n');
    const assunto = encodeURIComponent('Problema no Asimov Coding School');
    const corpo = encodeURIComponent(`Descreva o problema:\n\n\n--- contexto (pode apagar) ---\n${contexto}`);
    window.location.href = `mailto:?subject=${assunto}&body=${corpo}`;
    setMsgRelato('Abrimos seu e-mail com o contexto preenchido: é só descrever o problema e enviar.');
  }

  function abrirModulo(m: Modulo) {
    registrarTempoLicao();
    jaDigitouRef.current = false;
    setEstagioDesafio(null);
    setModuloAtual(m);
    setLicaoAtual(null);
    setArquivoZip(null);
    setValidacaoZip(null);
    setZipValido(null);
    setResultadosBig(null);
    setBigVerificadoOk(false);
    setDicasMostradas([]);
    const rasc = lerRascunho(m.id);
    const temRasc = !!rasc && rasc.codigo !== m.codigoInicial;
    setCodigo(temRasc ? (rasc as { codigo: string }).codigo : m.codigoInicial);
    setEntradaTexto(temRasc ? (rasc as { entrada: string }).entrada : '');
    setResultado(null);
    setDesafioStatus('idle');
    setAvisoDesafio('');
    setMsgAjuda('');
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
    const saidaOk = !r.erro && r.stdout.trim() === moduloAtual.desafio.saidaEsperada.trim();
    const faltantes = exigenciasFaltantes(codigo, exigenciasDoDesafio(moduloAtual.desafio.enunciado, moduloAtual.desafio.entrada));
    const ok = saidaOk && faltantes.length === 0;
    setAvisoDesafio(
      saidaOk && faltantes.length
        ? `A saída bateu, mas falta usar ${faltantes.map((f) => f.rotulo).join(', ')}. O desafio pede essa construção: tente de novo do jeito do enunciado.`
        : '',
    );
    setDesafioStatus(ok ? 'passou' : 'falhou');
    const chaveTent = `mod:${moduloAtual.id}`;
    tentativasRef.current[chaveTent] = (tentativasRef.current[chaveTent] ?? 0) + 1;
    salvarLS('asimov.tentativas', tentativasRef.current);
    registrarEventoAluno('tentativa_modulo', {
      modulo: moduloAtual.id,
      ok,
      tentativa: tentativasRef.current[chaveTent],
      erro: ok ? undefined : (r.erro ?? classificarErro(r.stderr ?? '').categoria),
    });
    if (!ok) setDicasMostradas((prev) => prev); // mantém dicas já pedidas
  }

  async function aoEscolherZip(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0] ?? null;
    setArquivoZip(f);
    setValidacaoZip(null);
    setZipValido(null);
    if (!f) return;
    try {
      const JSZip = (await import('jszip')).default;
      const zip = await JSZip.loadAsync(f);
      const nomes = Object.keys(zip.files);
      const entrada =
        nomes.find((n) => /(^|\/)app\.neb$/i.test(n)) ?? nomes.find((n) => /(^|\/)main\.neb$/i.test(n));
      if (entrada) {
        setZipValido(true);
        setValidacaoZip(`Zip válido: ${entrada} encontrado (${nomes.length} arquivos).`);
      } else {
        setZipValido(false);
        setValidacaoZip('Este zip não tem app.neb (nem main.neb). Confira a estrutura do projeto antes de enviar.');
      }
    } catch {
      setZipValido(false);
      setValidacaoZip('Não consegui ler o zip: arquivo corrompido ou formato inválido.');
    }
  }

  async function salvarProjeto(enviar: boolean) {
    if (!moduloAtual) return;
    setMsgProjeto('');
    if (enviar && arquivoZip && zipValido === false) {
      setMsgProjeto(validacaoZip ?? 'Zip inválido. Corrija o arquivo antes de enviar.');
      return;
    }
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
        void registrarVersaoProjeto({
          projetoId: salvo.id,
          alunoId: alunoIdAtual,
          moduloId: moduloAtual.id,
          codigo,
          saida,
          status: salvo.status,
        }).catch(() => undefined);
        registrarEventoAluno(enviar ? 'big_enviado' : 'big_verificado', { modulo: moduloAtual.id, modo: enviar ? 'envio' : 'rascunho' });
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
    jaDigitouRef.current = false;
    setEstagioDesafio(null);
    setModuloAtual(modulo);
    setLicaoAtual({ modulo, indice });
    const rasc = lerRascunho(licao.id);
    const temRasc = !!rasc && rasc.codigo !== licao.codigoInicial;
    setCodigo(temRasc ? (rasc as { codigo: string }).codigo : licao.codigoInicial);
    setEntradaTexto(temRasc ? (rasc as { entrada: string }).entrada : '');
    setResultado(null);
    // Revisita de lição já concluída: o desafio conta como cumprido e o código da conclusão volta no editor.
    setDesafioStatus(progresso[licao.id] ? 'passou' : 'idle');
    setAvisoDesafio('');
    setMsgAjuda('');
    setDicasMostradas([]);
    setMsgProjeto('');
    setVista('aula');
    window.scrollTo({ top: 0, behavior: 'auto' });
    inicioLicaoRef.current = Date.now();
  }

  async function verificarDesafioLicao() {
    if (!licaoAtual) return;
    const licao = licoesDe(licaoAtual.modulo.id)[licaoAtual.indice];
    if (!licao?.desafio) return;
    if (licao.desafio.tokensJava) {
      // Java (M13-M14): sem JDK no navegador, verifica os trechos obrigatórios no fonte.
      const faltando = licao.desafio.tokensJava.filter((tk) => !codigo.includes(tk));
      const okJava = faltando.length === 0;
      tentativasRef.current[licao.id] = (tentativasRef.current[licao.id] ?? 0) + 1;
      salvarLS('asimov.tentativas', tentativasRef.current);
      setAvisoDesafio(
        okJava
          ? ''
          : `Faltam trechos do Java: ${faltando.join(', ')}. Complete o programa do jeito da lição (ele roda de verdade no VS Code).`,
      );
      setDesafioStatus(okJava ? 'passou' : 'falhou');
      registrarEventoAluno('tentativa_desafio', {
        licao: licao.id,
        modulo: licaoAtual.modulo.id,
        ok: okJava,
        tentativa: tentativasRef.current[licao.id],
        javaTokens: true,
      });
      return;
    }
    const r = await rodarComo(licao.desafio.entrada);
    const saidaOk = !r.erro && r.stdout.trim() === licao.desafio.saidaEsperada.trim();
    const faltantes = exigenciasFaltantes(codigo, exigenciasDoDesafio(licao.desafio.enunciado, licao.desafio.entrada));
    const ok = saidaOk && faltantes.length === 0;
    setAvisoDesafio(
      saidaOk && faltantes.length
        ? `A saída bateu, mas falta usar ${faltantes.map((f) => f.rotulo).join(', ')}. O desafio pede essa construção: tente de novo do jeito do enunciado.`
        : '',
    );
    setDesafioStatus(ok ? 'passou' : 'falhou');
    tentativasRef.current[licao.id] = (tentativasRef.current[licao.id] ?? 0) + 1;
    salvarLS('asimov.tentativas', tentativasRef.current);
    registrarEventoAluno('tentativa_desafio', {
      licao: licao.id,
      modulo: licaoAtual.modulo.id,
      ok,
      tentativa: tentativasRef.current[licao.id],
      erro: ok ? undefined : (r.erro ?? classificarErro(r.stderr ?? '').categoria),
    });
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
    let servidorOk = true;
    if (temSupabase && perfil) {
      try {
        await salvarPetAvatar(perfil.id, petConfig);
      } catch {
        servidorOk = false;
      }
    }
    setMsgPet(
      servidorOk
        ? `Pet "${petConfig.nome || 'Pixel'}" salvo! Ele já está reagindo nas lições.`
        : `Pet "${petConfig.nome || 'Pixel'}" salvo neste aparelho, mas falhou no servidor. Tente salvar de novo em alguns instantes.`,
    );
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
    setBigVerificadoOk(resultados.length > 0 && resultados.every((r) => r.ok));
    setExecutandoBig(false);
    registrarEventoAluno('big_verificado', { modulo: moduloAtual.id, acertos: resultados.filter((r) => r.ok).length, total: resultados.length });
  }

  async function salvarPrever(moduloId: string) {
    const chave = `${moduloId}-prever`;
    registrarEventoAluno('prever', { modulo: moduloId });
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
    registrarEventoAluno('quiz', { modulo: moduloId });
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
    const jaEraConcluida = !!progresso[licao.id];
    persistirSRS(avancarSRS(srsMap[licao.id]), licao.id);
    registrarEventoAluno('conclusao_licao', { licao: licao.id, modulo: licaoAtual.modulo.id, revisao: jaEraConcluida, tempoSegundos: totalTempo });
    const novo = { ...progresso, [licao.id]: true };
    setProgresso(novo);
    registrarDiaHoje();
    registrarDataProgresso(licao.id);
    // Não apaga o rascunho: ele vira a última versão do código, para a revisita abrir onde o aluno parou.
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
    const todasLicoesFeitas = licoesDe(moduloAtual.id).every((l) => progresso[l.id]);
    const projetoEnviado = projetos.some((p) => p.modulo_id === moduloAtual!.id && p.status !== 'rascunho');
    const projetoAvaliado = projetos.some((p) => p.modulo_id === moduloAtual!.id && p.status === 'avaliado');
    const autoOk = !BIG_ESPERADO[moduloAtual.id] ? projetoEnviado : bigVerificadoOk || projetoAvaliado;
    if (!(todasLicoesFeitas && autoOk)) return;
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
    if (moduloAtual.id === 'm14') await darBadge('ponte-java');
    if (total >= Math.ceil(MODULOS.length / 2)) await darBadge('metade-trilha');
    if (total === MODULOS.length) await darBadge('trilha-completa');
    setModuloAtual(null);
    setVista('trilha');
  }

  async function recarregarTurmas() {
    if (!perfil) return;
    setTurmas(await minhasTurmas(perfil.id).catch(() => []));
  }

  async function apagarTurmaAtual() {
    if (!turmaSel) return;
    setApagandoTurma(true);
    setMsgApagarTurma('');
    try {
      await apagarTurma(turmaSel.id);
      setTurmaSel(null);
      setAlunos([]);
      setEnviosTurma([]);
      setProfTela('turma');
      setConfirmandoApagarTurma(false);
      await recarregarTurmas();
    } catch (err) {
      setMsgApagarTurma(err instanceof Error ? err.message : 'Não consegui apagar a turma.');
    } finally {
      setApagandoTurma(false);
    }
  }

  async function abrirTurma(t: Turma) {
    setTurmaSel(t);
    setConfirmandoApagarTurma(false);
    setMsgApagarTurma('');
    setAlunoSelId(null);
    setProfTela('turma');
    setEntregaSelId(null);
    setFiltroEntregas('todas');
    setBuscaEntregas('');
    setBuscaAluno('');
    setMsgConvidado('');
    setResumoSemanal(null);
    const als = await alunosDaTurma(t.id).catch(() => [] as AlunoDaTurma[]);
    setAlunos(als);
    setEnviosTurma(await projetosDaTurma(t.id).catch(() => []));
    setProfessoresTurma(await listarProfessoresTurma(t.id).catch(() => []));
    setEventosTurma(await eventosDaTurma(als.map((a) => a.alunoId)).catch(() => []));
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
    const linhas = ['apelido;fase_atual;modulos_concluidos;licoes_concluidas;xp_aprox;tempo_total_segundos;ultima_atividade;parado_dias'];
    for (const a of alunos) {
      const mods = MODULOS.filter((m) => moduloFeito(a.progresso, m.id)).length;
      const lics = Object.keys(a.progresso).filter((id) => /-a\d+$/.test(id) && a.progresso[id]).length;
      const xpAluno = calcularXP(a.progresso, enviosTurma.filter((p) => p.aluno_id === a.alunoId && p.status !== 'rascunho').length);
      const tempoTotal = Object.values(a.tempos).reduce((acc, s) => acc + s, 0);
      const parado = a.ultimaAtividade ? (diasDesde(a.ultimaAtividade) ?? '') : '';
      linhas.push(`${a.apelido};${faseAtual(a.progresso)};${mods};${lics};${xpAluno};${tempoTotal};${a.ultimaAtividade?.slice(0, 10) ?? ''};${parado}`);
    }
    const blob = new Blob(['\ufeff' + linhas.join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `turma-${turmaSel.nome.replace(/\s+/g, '-').toLowerCase()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  async function salvarCorrecaoProfessor(p: ProjetoEnvio) {
    const novoCodigo = (edicaoProf[p.id] ?? p.codigo).trim();
    if (!novoCodigo) return;
    await atualizarCodigoProjeto(p.id, novoCodigo).catch(() => undefined);
    await registrarVersaoProjeto({
      projetoId: p.id,
      alunoId: p.aluno_id,
      moduloId: p.modulo_id,
      codigo: novoCodigo,
      saida: p.saida,
      status: 'correcao_professor',
    }).catch(() => undefined);
    setEnviosTurma((prev) => prev.map((x) => (x.id === p.id ? { ...x, codigo: novoCodigo } : x)));
    setMsgEdicaoProf((prev) => ({ ...prev, [p.id]: 'Correção salva. O aluno vê o código novo na aba Avaliações.' }));
    setEditandoProf(null);
  }

  async function avaliar(id: string) {
    let fb = (feedbacks[id] ?? '').trim();
    if (!fb) return;
    const itensRubrica = rubricas[id] ?? [];
    if (itensRubrica.length) {
      fb = `[Rubrica: ${itensRubrica.join(', ')}] ${fb}`;
    }
    const notaTxt = (notasProf[id] ?? '').trim();
    const nota = notaTxt === '' ? undefined : Math.max(0, Math.min(10, Math.round(Number(notaTxt) || 0)));
    await avaliarProjeto(id, fb, nota).catch(() => undefined);
    if (turmaSel) {
      const aba = alunoSelId;
      await abrirTurma(turmaSel);
      setAlunoSelId(aba);
    }
  }

  function bloqueado(idx: number) {
    if (idx === 0) return false;
    return !moduloFeito(progresso, MODULOS[idx - 1].id);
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

  const eventosConvertidos: EventoAprendizagem[] = eventosTurma.map((e) => ({
    alunoId: e.aluno_id,
    tipo: e.tipo as EventoAprendizagem['tipo'],
    detalhe: e.detalhe ?? {},
    em: e.criado_em,
  }));

  interface ItemIntervencao { aluno: AlunoDaTurma; motivo: string; pontos: number }
  const filaIntervencao: ItemIntervencao[] = alunos
    .map((a) => {
      const motivos: string[] = [];
      let pontos = 0;
      const diasParado = a.ultimaAtividade ? diasDesde(a.ultimaAtividade) : null;
      if (diasParado !== null && diasParado >= 5) { pontos += 3; motivos.push(`parado há ${diasParado} dias`); }
      const falhas = contarFalhasRecentes(eventosConvertidos, a.alunoId, 7);
      if (falhas >= 3) { pontos += 2; motivos.push(`${falhas} tentativas sem acerto na semana`); }
      const pedidosAjuda = eventosConvertidos.filter((e) => e.alunoId === a.alunoId && e.tipo === 'ajuda').length;
      if (pedidosAjuda > 0) { pontos += 2; motivos.push(`${pedidosAjuda} pedido(s) de ajuda`); }
      for (const [licaoId, seg] of Object.entries(a.tempos)) {
        if (seg > 900 && !a.progresso[licaoId]) { pontos += 2; motivos.push(`mais de 15min travado em ${licaoId}`); break; }
      }
      const pendentes = enviosTurma.filter((p) => p.aluno_id === a.alunoId && p.status === 'enviado').length;
      if (pendentes > 0) { pontos += 1; motivos.push(`${pendentes} projeto(s) aguardando avaliação`); }
      return { aluno: a, motivo: motivos.join(' · '), pontos };
    })
    .filter((i) => i.pontos > 0)
    .sort((x, y) => y.pontos - x.pontos);

  const licoesDificeis = (() => {
    const mapa = new Map<string, { falhas: number; ajudas: number }>();
    for (const ev of eventosConvertidos) {
      const lid = typeof ev.detalhe.licao === 'string' ? ev.detalhe.licao : null;
      if (!lid) continue;
      const cur = mapa.get(lid) ?? { falhas: 0, ajudas: 0 };
      if (ev.tipo === 'tentativa_desafio' && ev.detalhe.ok === false) cur.falhas++;
      if (ev.tipo === 'ajuda') cur.ajudas++;
      mapa.set(lid, cur);
    }
    const tempos = new Map<string, { soma: number; alunos: number }>();
    for (const a of alunos) {
      for (const [lid, seg] of Object.entries(a.tempos)) {
        if (a.progresso[lid]) continue;
        const cur = tempos.get(lid) ?? { soma: 0, alunos: 0 };
        cur.soma += seg;
        cur.alunos++;
        tempos.set(lid, cur);
      }
    }
    const tituloDe = (lid: string) => {
      for (const m of MODULOS) {
        const l = licoesDe(m.id).find((x) => x.id === lid);
        if (l) return `${m.numero} · ${l.titulo.replace(/`/g, '')}`;
      }
      return lid;
    };
    const ids = new Set([...mapa.keys(), ...tempos.keys()]);
    return [...ids]
      .map((lid) => {
        const f = mapa.get(lid);
        const tp = tempos.get(lid);
        return {
          lid,
          titulo: tituloDe(lid),
          falhas: f?.falhas ?? 0,
          ajudas: f?.ajudas ?? 0,
          tempoMedio: tp ? Math.round(tp.soma / Math.max(1, tp.alunos)) : 0,
        };
      })
      .filter((x) => x.falhas > 0 || x.ajudas > 0 || x.tempoMedio > 900)
      .sort((a, b) => b.falhas + b.ajudas * 2 - (a.falhas + a.ajudas * 2) || b.tempoMedio - a.tempoMedio)
      .slice(0, 5);
  })();

  function gerarResumoSemanal() {
    if (!turmaSel) return;
    const totalLicoes = alunos.reduce(
      (acc, a) => acc + Object.keys(a.progresso).filter((id) => /-a\d+$/.test(id) && a.progresso[id]).length,
      0,
    );
    let gargalo = 'nenhum módulo iniciado ainda';
    let piorPct = 101;
    for (const m of MODULOS) {
      const comecaram = alunos.filter((a) => licoesDe(m.id).some((l) => a.progresso[l.id]));
      if (!comecaram.length) continue;
      const pct = Math.round((alunos.filter((a) => moduloFeito(a.progresso, m.id)).length / Math.max(1, alunos.length)) * 100);
      if (pct < piorPct) { piorPct = pct; gargalo = `${m.numero} ${m.titulo} (só ${pct}% concluiu)`; }
    }
    const pendentes = enviosTurma.filter((p) => p.status === 'enviado').length;
    const linhas = [
      `Resumo semanal da turma ${turmaSel.nome} (${new Date().toLocaleDateString('pt-BR')})`,
      `Alunos matriculados: ${alunos.length}`,
      `Lições concluídas no total: ${totalLicoes}`,
      `Gargalo atual: ${gargalo}`,
      `Projetos aguardando avaliação: ${pendentes}`,
      filaIntervencao.length
        ? `Precisam de atenção: ${filaIntervencao.map((i) => `${i.aluno.apelido} (${i.motivo})`).join('; ')}`
        : 'Nenhum aluno em risco nesta semana.',
    ];
    setResumoSemanal(linhas.join('\n'));
  }

  async function validarZipNoNavegador(p: ProjetoEnvio) {
    setValidacoesZipProf((prev) => ({ ...prev, [p.id]: 'Baixando e conferindo o zip…' }));
    try {
      const url = await urlZipProjeto(p.arquivo_url as string);
      if (!url) throw new Error('Não consegui gerar o link do zip.');
      const resp = await fetch(url);
      if (!resp.ok) throw new Error(`Download do zip falhou (${resp.status}).`);
      const blob = await resp.blob();
      const JSZip = (await import('jszip')).default;
      const zip = await JSZip.loadAsync(blob);
      const nomes = Object.keys(zip.files);
      const entrada = nomes.find((n) => /(^|\/)app\.neb$/i.test(n)) ?? nomes.find((n) => /(^|\/)main\.neb$/i.test(n));
      if (!entrada) {
        setValidacoesZipProf((prev) => ({ ...prev, [p.id]: `Zip aberto (${nomes.length} arquivos), mas sem app.neb nem main.neb.` }));
        return;
      }
      const codigoZip = await zip.files[entrada].async('string');
      const big = BIG_ESPERADO[p.modulo_id];
      const linhas = [`Zip válido: ${entrada} conferido no seu navegador.`];
      const arvore = nomes
        .slice(0, 30)
        .map((n) => `${'  '.repeat(n.split('/').length - 1)}${n.split('/').pop()}`)
        .join('\n');
      linhas.push(`Árvore do zip (${nomes.length} ${nomes.length === 1 ? 'arquivo' : 'arquivos'}):\n${arvore}${nomes.length > 30 ? `\n(+${nomes.length - 30} mais)` : ''}`);
      linhas.push(`Ponto de entrada detectado: ${entrada}`);
      if (big) {
        for (const c of big.cenarios) {
          const r = await executarNebula(codigoZip, c.entrada);
          const ok = !r.erro && r.stdout.trim() === c.esperado.trim();
          linhas.push(`${ok ? '✓' : '✗'} ${c.titulo}: ${ok ? 'bateu com o esperado' : `veio "${(r.erro ?? r.stdout).trim().split('\n')[0] || '(nada)'}"`}`);
        }
      }
      setValidacoesZipProf((prev) => ({ ...prev, [p.id]: linhas.join('\n') }));
    } catch (err) {
      setValidacoesZipProf((prev) => ({
        ...prev,
        [p.id]: `Não consegui validar: ${err instanceof Error ? err.message : 'erro desconhecido'}`,
      }));
    }
  }

  async function carregarVersoes(id: string) {
    setVersoesMapa((prev) => ({ ...prev, [id]: 'carregando' }));
    const versoes = await versoesDoProjeto(id).catch(() => []);
    setVersoesMapa((prev) => ({ ...prev, [id]: versoes }));
  }

  const RUBRICAS_POR_MODULO: Record<string, string[]> = {
    m01: ['Interpolação correta', 'Tipos certos (inteiro para números)', 'Nomes que contam história'],
    m02: ['Cadeia se legível', 'Prioridade do CRITICO clara', 'e/ou sem redundância'],
    m03: ['Acumuladores claros', 'Válidas e inválidas separados', 'Zero/negativos fora do cálculo'],
    m04: ['Documentação por comentário em cada função', 'Composição limpa', 'Escopo sem vazamento', 'Retorno múltiplo documentado'],
    m05: ['Dict e conjunto com intenção', 'JSON ida e volta correto', 'Relatório ordenado'],
    m06: ['Mensagens com contexto', 'Nenhum capturar vazio', 'Casos de borda documentados'],
    m07: ['neb fmt limpo', 'Zero diagnósticos no LSP', 'Git com commits que explicam o porquê', 'Dois módulos próprios usados'],
    m08: ['Regex legíveis e comentadas', 'Leitura, extração e relatório separados', 'Linha quebrada vira erro tratado'],
    m09: ['Construtor inicializa e valida tudo', 'Estado independente por instância', 'Composição com sensores'],
    m10: ['Herança sem duplicação', 'API mínima e encapsulamento consistente', 'Método abstrato sobrescrito', 'Uso polimórfico num roteiro só'],
    m11: ['Contagem honesta (medida, não achada)', 'Conclusão fundamentada', 'Casos-limite cobertos'],
    m12: ['Hierarquia M09-M10 reusada', 'Planejamento BFS legível', 'Rota válida nas arenas'],
  };
  const mapaCodigosDuplicados = new Map<string, string[]>();
  for (const p of enviosTurma) {
    const norm = p.codigo.replace(/\s+/g, '').toLowerCase();
    if (norm.length < 20) continue;
    const lista = mapaCodigosDuplicados.get(norm) ?? [];
    lista.push(apelidoDe(p.aluno_id));
    mapaCodigosDuplicados.set(norm, lista);
  }

  function abrirEntrega(id: string, origem: 'turma' | 'aluno') {
    setEntregaSelId(id);
    setEntregaOrigem(origem);
    setProfTela('entrega');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
  const enviosOrdenados = [...enviosTurma].sort((a, b) =>
    (b.enviado_em ?? b.avaliado_em ?? '').localeCompare(a.enviado_em ?? a.avaliado_em ?? ''),
  );
  function nomeAvaliador(id?: string | null): string | null {
    if (!id) return null;
    if (perfil && id === perfil.id) return perfil.apelido;
    return professoresTurma.find((x) => x.professor_id === id)?.apelido ?? null;
  }
  function renderLinhaEnvio(p: ProjetoEnvio, origem: 'turma' | 'aluno') {
    const quando = p.enviado_em ?? p.avaliado_em;
    return (
      <button key={p.id} type="button" className="prof-envio-linha" onClick={() => abrirEntrega(p.id, origem)}>
        <span className="prof-envio-avatar" aria-hidden="true">{apelidoDe(p.aluno_id).charAt(0).toUpperCase()}</span>
        <span className="prof-envio-texto">
          <strong>{apelidoDe(p.aluno_id)}</strong> · {tituloModulo(p.modulo_id)}: {p.titulo}
          <small>{p.status === 'avaliado' && p.avaliado_em ? `avaliado ${p.avaliado_por ? `por ${nomeAvaliador(p.avaliado_por) ?? 'professor da turma'} ` : ''}em ${new Date(p.avaliado_em).toLocaleString('pt-BR')}` : quando ? new Date(quando).toLocaleDateString('pt-BR') : 'sem data de envio'}{p.status === 'avaliado' && p.nota != null ? ` · nota ${p.nota}/10` : ''}</small>
        </span>
        <span className={`selo-inline${p.status === 'enviado' ? ' alerta' : ''}`}>{p.status === 'avaliado' ? '✓ avaliado' : p.status === 'enviado' ? 'aguardando' : 'rascunho'}</span>
        <span className="licao-seta" aria-hidden="true">→</span>
      </button>
    );
  }

  function renderEnvio(p: ProjetoEnvio) {
    const normCodigo = p.codigo.replace(/\s+/g, '').toLowerCase();
    const outrosIguais = (mapaCodigosDuplicados.get(normCodigo) ?? []).filter((ap) => ap !== apelidoDe(p.aluno_id));
    return (
      <article key={p.id} className="cartao-envio">
        <strong>{apelidoDe(p.aluno_id)}</strong> · {tituloModulo(p.modulo_id)}: {p.titulo}{' '}
        <span className="selo-inline">
          {p.status === 'avaliado' ? '✓ avaliado' : p.status === 'enviado' ? ' enviado' : ' rascunho'}
        </span>
        {outrosIguais.length > 0 && (
          <p className="erro-form" role="alert">
            Atenção: código idêntico (ignorando espaços e maiúsculas) também enviado por {outrosIguais.join(', ')}. Confira se houve cópia.
          </p>
        )}
        {p.status === 'avaliado' && p.avaliado_em && (
          <p className="muted">
            {p.avaliado_por ? (
              <>Avaliado por <strong>{nomeAvaliador(p.avaliado_por) ?? 'professor da turma'}</strong> em {new Date(p.avaliado_em).toLocaleString('pt-BR')}</>
            ) : (
              <>Avaliado em {new Date(p.avaliado_em).toLocaleString('pt-BR')} (feito antes de o app registrar quem avaliou)</>
            )}
          </p>
        )}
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
        {p.arquivo_url && !p.arquivo_url.startsWith('local:') && (
          <div className="zip-prof">
            <button type="button" className="btn btn-mini" onClick={() => void validarZipNoNavegador(p)}>
              <Icone nome="check" /> Validar zip aqui (roda o app.neb)
            </button>
            {validacoesZipProf[p.id] && <pre className="codigo-projeto zip-resultado">{validacoesZipProf[p.id]}</pre>}
          </div>
        )}
        <div className="versoes-prof">
          <button type="button" className="btn btn-mini" onClick={() => void carregarVersoes(p.id)}>
            Histórico de versões
          </button>
          {Array.isArray(versoesMapa[p.id]) && (
            (versoesMapa[p.id] as { status: string; criado_em: string }[]).length === 0 ? (
              <span className="muted"> Sem versões registradas (migration 0007 pendente ou primeiro envio).</span>
            ) : (
              <ul className="versoes-lista">
                {(versoesMapa[p.id] as { status: string; criado_em: string }[]).map((v, i) => (
                  <li key={i}>
                    {new Date(v.criado_em).toLocaleString('pt-BR')} · {v.status}
                  </li>
                ))}
              </ul>
            )
          )}
          {versoesMapa[p.id] === 'carregando' && <span className="muted"> Carregando…</span>}
        </div>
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
        <div className="editar-prof">
          {editandoProf === p.id ? (
            <>
              <label htmlFor={`codigo-prof-${p.id}`}>Editar o código deste aluno (ele verá esta versão na aba Avaliações)</label>
              <textarea
                id={`codigo-prof-${p.id}`}
                className="codigo-editavel-prof"
                rows={10}
                value={edicaoProf[p.id] ?? p.codigo}
                onChange={(e) => setEdicaoProf((prev) => ({ ...prev, [p.id]: e.target.value }))}
                spellCheck={false}
              />
              <div className="linha-acoes">
                <button type="button" className="btn btn-primario btn-mini" onClick={() => void salvarCorrecaoProfessor(p)}>
                  <Icone nome="save" /> Salvar correção
                </button>
                <button type="button" className="btn btn-mini" onClick={() => setEditandoProf(null)}>Cancelar</button>
              </div>
            </>
          ) : (
            <button
              type="button"
              className="btn btn-mini"
              onClick={() => {
                setEdicaoProf((prev) => (prev[p.id] !== undefined ? prev : { ...prev, [p.id]: p.codigo }));
                setEditandoProf(p.id);
              }}
            >
              Editar código do aluno
            </button>
          )}
          {msgEdicaoProf[p.id] && <p className="ok-msg" aria-live="polite">{msgEdicaoProf[p.id]}</p>}
        </div>
        <div className="rubrica-prof" aria-label="Rubrica do Big Project">
          <strong>Rubrica rápida:</strong>
          {(RUBRICAS_POR_MODULO[p.modulo_id] ?? ['Código completo e legível', 'Segue o formato do enunciado', 'Usa o conceito central do módulo', 'Saída confere nos testes']).map((item) => {
            const marcadas = rubricas[p.id] ?? [];
            const marcado = marcadas.includes(item);
            return (
              <label key={item} className="rubrica-item">
                <input
                  type="checkbox"
                  checked={marcado}
                  onChange={() =>
                    setRubricas((prev) => ({
                      ...prev,
                      [p.id]: marcado ? marcadas.filter((m) => m !== item) : [...marcadas, item],
                    }))
                  }
                />
                {item}
              </label>
            );
          })}
        </div>
        <div className="linha-acoes templates-fb" aria-label="Templates de feedback">
          <span className="muted">Templates:</span>
          {[
            'Bom começo! Compare a sua saída com o formato do enunciado, linha por linha, e rode de novo.',
            'Repare no erro que o runner mostra: ele aponta a linha. Corrija uma coisa por vez.',
            'Faltou o fim de um bloco (fim) ou um parêntese: confira a estrutura do programa.',
            'Ótimo trabalho: o projeto faz o que o enunciado pede. Na próxima, capriche nos comentários.',
          ].map((tpl, i) => (
            <button
              key={i}
              type="button"
              className="btn btn-mini"
              onClick={() => setFeedbacks((prev) => ({ ...prev, [p.id]: (prev[p.id] ?? '') + (prev[p.id]?.trim() ? ' ' : '') + tpl }))}
            >
              Inserir {i + 1}
            </button>
          ))}
        </div>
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
        <div className="campo nota-campo">
          <label htmlFor={`nota-${p.id}`}>Nota (0 a 10, opcional)</label>
          <input
            id={`nota-${p.id}`}
            type="number"
            min={0}
            max={10}
            step={1}
            inputMode="numeric"
            value={notasProf[p.id] ?? ''}
            onChange={(e) => setNotasProf((prev) => ({ ...prev, [p.id]: e.target.value }))}
            placeholder={p.nota != null ? `atual: ${p.nota}` : 'ex.: 8'}
            style={{ maxWidth: '7rem' }}
          />
        </div>
        <button type="button" className="btn" onClick={() => void avaliar(p.id)}>
          ✓ Avaliar com feedback
        </button>
      </article>
    );
  }

  const ehJava = moduloAtual ? ['m13', 'm14', 'm15', 'm16'].includes(moduloAtual.id) : false;

  // Toda abertura de lição nasce no topo: título e texto primeiro, sem herdar o scroll anterior.
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  }, []);
  useEffect(() => {
    if (vista !== 'aula' || !licaoAtual) return;
    const id = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    });
    return () => cancelAnimationFrame(id);
  }, [vista, licaoAtual]);

  // Roteamento por hash: espelha a tela na URL (#/m03/a4, #/pet...) e respeita voltar/avançar e links diretos.
  const hashInicialLido = useRef(false);
  useEffect(() => {
    // Na montagem, o link direto (hash) manda: quem lê o hash roda em seguida e não pode ser sobrescrito.
    if (!hashInicialLido.current) {
      hashInicialLido.current = true;
      return;
    }
    const montar = () => {
      if (vista === 'landing') return '#/';
      if (vista === 'entrar') return '#/entrar';
      if (vista === 'aula' && licaoAtual) return `#/${licaoAtual.modulo.id}/a${licaoAtual.indice + 1}`;
      if (vista === 'quiz' && moduloAtual) return `#/${moduloAtual.id}/quiz`;
      if (vista === 'prever' && moduloAtual) return `#/${moduloAtual.id}/prever`;
      if (vista === 'pratica' && moduloAtual) return `#/${moduloAtual.id}/pratica`;
      if (vista === 'licao' && moduloAtual) return `#/${moduloAtual.id}`;
      return `#/${vista}`;
    };
    const h = montar();
    if (window.location.hash !== h) window.history.replaceState(null, '', h);
  }, [vista, moduloAtual, licaoAtual]);

  useEffect(() => {
    const aplicar = () => {
      const partes = window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
      if (partes.length === 0) {
        setVista('landing');
        return;
      }
      const [p0, p1] = partes;
      if (p0 === 'privacidade' || p0 === 'glossario' || p0 === 'entrar') {
        setVista(p0);
        return;
      }
      if (['pet', 'portfolio', 'avaliacoes', 'leaderboard', 'professor'].includes(p0)) {
        setVista(p0 as Vista);
        return;
      }
      const mod = MODULOS.find((m) => m.id === p0);
      if (mod) {
        if (p1 === 'quiz' || p1 === 'prever' || p1 === 'pratica') {
          setModuloAtual(mod);
          setLicaoAtual(null);
          setVista(p1 as Vista);
          return;
        }
        const mA = /^a(\d+)$/.exec(p1 ?? '');
        if (mA) {
          const idx = Number(mA[1]) - 1;
          const ls = licoesDe(mod.id);
          if (idx >= 0 && idx < ls.length) {
            const anterior = idx > 0 ? ls[idx - 1].id : null;
            if (anterior && !progresso[anterior]) {
              abrirModulo(mod);
            } else {
              abrirLicao(mod, idx);
            }
          }
          return;
        }
        abrirModulo(mod);
        return;
      }
      setVista('trilha');
    };
    aplicar();
    window.addEventListener('hashchange', aplicar);
    return () => window.removeEventListener('hashchange', aplicar);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const licaoDetalhe = licaoAtual ? licoesDe(licaoAtual.modulo.id)[licaoAtual.indice] : undefined;
  const humorDesafioPet: HumorPet =
    desafioStatus === 'passou'
      ? 'celebrando'
      : desafioStatus === 'falhou'
        ? 'incomodado'
        : estagioDesafio === 'normal'
          ? 'normal'
          : estagioDesafio === 'feliz'
            ? 'feliz'
            : 'pensando';
  const projetoEnviadoAtual = moduloAtual
    ? projetos.some((p) => p.modulo_id === moduloAtual.id && p.status !== 'rascunho')
    : false;
  const projetoAvaliadoAtual = moduloAtual
    ? projetos.some((p) => p.modulo_id === moduloAtual.id && p.status === 'avaliado')
    : false;
  const podeConcluirModulo = moduloAtual
    ? licoesDe(moduloAtual.id).every((l) => progresso[l.id]) &&
      (!BIG_ESPERADO[moduloAtual.id] ? projetoEnviadoAtual : bigVerificadoOk || projetoAvaliadoAtual)
    : false;
  const liberouBigProject = moduloAtual
    ? licoesDe(moduloAtual.id).every((l) => progresso[l.id])
    : false;
  const proximaLicaoModulo = moduloAtual
    ? (() => {
        const ls = licoesDe(moduloAtual.id);
        const i = ls.findIndex((l) => !progresso[l.id]);
        return i >= 0 ? { indice: i } : null;
      })()
    : null;

  return (
    <>
      <Splash />
      {logado && !onboardingFeito && (
        <Onboarding
          pet={petConfig}
          aoTerminar={() => {
            salvarLS('asimov.onboarding-visto', true);
            setOnboardingFeito(true);
          }}
        />
      )}
      {vista === 'aula' && licaoDetalhe?.id === 'm01-a1' && !tourFeito && (
        <TourPrimeiraLicao
          aoTerminar={() => {
            salvarLS('asimov.tour-a1', true);
            setTourFeito(true);
          }}
        />
      )}
      {celebracaoRank && (
        <div className="celebracao-rank" role="status">          <PetSvg config={petConfig} humor="celebrando" className="pet-mini celebracao-pet" />
          <div>
            <strong>Rank novo!</strong>
            <span> Você chegou a <span className={classeRank(celebracaoRank)}>{celebracaoRank}</span>. O pet está orgulhoso.</span>
          </div>
          <button type="button" className="btn btn-mini" onClick={() => setCelebracaoRank(null)}>Fechar</button>
        </div>
      )}
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      {vista === 'aula' && (
        <div className="barra-leitura" style={{ width: `${progressoLeitura}%` }} aria-hidden="true" />
      )}
      {logado && (
      <header className="topo">
        <button type="button" className="logo logo-btn" onClick={irParaHome} title="Página inicial" aria-label="Ir para a página inicial">
          <span className="logo-marca" aria-hidden>
            <img className="logo-triangulo" src={TRIANGULO_ASIMOV} alt="" />
          </span>
          Asimov Coding School
        </button>
        <div className="topo-acoes" style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
          <button
            type="button"
            className="btn btn-home btn-nav-rotulo"
            onClick={irParaHome}
            title="Página inicial"
            aria-label="Ir para a página inicial"
            aria-current={vista === 'trilha' && !moduloAtual && !licaoAtual ? 'page' : undefined}
          >
            <Icone nome="home" /> Início
          </button>
          {instalarEvento && (
            <button
              type="button"
              className="btn"
              onClick={async () => {
                instalarEvento.prompt();
                setInstalarEvento(null);
              }}
            >
              Instalar app
            </button>
          )}
          {!ehProf && logado && (
            <button type="button" className="btn btn-nav-rotulo" onClick={() => setVista('portfolio')}>
              Portfólio
            </button>
          )}
          {!ehProf && logado && (
            <button
              type="button"
              className="btn btn-nav-rotulo"
              onClick={() => {
                setVista('avaliacoes');
                const ids = projetos.filter((p) => p.status === 'avaliado').map((p) => p.id);
                const mesclado = [...new Set([...avaliacoesVistas, ...ids])];
                setAvaliacoesVistas(mesclado);
                salvarLS('asimov.avaliacoes-vistas', mesclado);
              }}
            >
              Avaliações
              {avaliacoesNaoVistas > 0 && <span className="selo-contador" aria-label={`${avaliacoesNaoVistas} não lidas`}>{avaliacoesNaoVistas}</span>}
            </button>
          )}
          {logado && (
            <button type="button" className="btn btn-nav-rotulo" onClick={() => setVista('leaderboard')} title="Ranking de XP">
              <Icone nome="trophy" /> Leaderboard
            </button>
          )}
          <button type="button" className="btn btn-pet-topo btn-nav-rotulo" onClick={() => setVista('pet')} aria-label="Meu pet">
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
            <button type="button" className="btn btn-sair" onClick={sair}>
              Sair ({nomeExibido})
            </button>
          )}
        </div>
      </header>
      )}

      {erroSessao && (
        <div className="banner-erro" role="alert">
          <span>{erroSessao}</span>
          <button type="button" className="btn" onClick={sair}>
            Sair
          </button>
        </div>
      )}

      {vista === 'privacidade' ? (
        <main id="conteudo" className="pagina pagina-privacidade">
          <button type="button" className="btn" onClick={() => setVista(logado ? 'trilha' : 'landing')}>
            ← Voltar
          </button>
          <h1>Privacidade</h1>
          <p className="muted">
            Resumo curto e honesto do que o Asimov Coding School guarda, para quem, e por quê. Base legal: consentimento
            no cadastro e execução do serviço contratado pela escola ou equipe (LGPD, art. 7º; dados de crianças e
            adolescentes tratados no melhor interesse do aluno, art. 14).
          </p>
          <h2>O que guardamos</h2>
          <ul>
            <li><strong>Aluno:</strong> apelido, turma, progresso nas lições e módulos, tempo gasto nas lições, tentativas e dicas pedidas, código e saída dos Big Projects enviados, feedback e notas do professor, configuração do pet e XP.</li>
            <li><strong>Professor:</strong> e-mail da conta (usado só para login e para o dono convidar co-professores), apelidos das suas turmas e os dados de progresso dos alunos delas.</li>
            <li><strong>Não guardamos:</strong> e-mail real nos cadastros de aluno (o login usa um endereço sintético derivado de código da turma + apelido), nome completo, telefone ou qualquer dado de pagamento.</li>
          </ul>
          <h2>Quem vê o quê</h2>
          <ul>
            <li>O <strong>professor da sua turma</strong> (dono ou co-professor convidado) vê seu progresso, projetos e feedback.</li>
            <li>O <strong>Leaderboard</strong> mostra só apelido, nome da turma e XP, para qualquer aluno logado. O escopo “Minha turma” é o padrão de leitura recomendado.</li>
            <li>Os dados ficam no Supabase (banco do projeto), protegidos por regras de acesso por conta (RLS): aluno só lê os próprios dados; professor só lê os das turmas dele.</li>
          </ul>
          <h2>Seus direitos</h2>
          <p>
            Você pode pedir para ver, corrigir ou apagar os seus dados a qualquer momento. Para alunos, fale com o
            professor da turma; pelo site, use o botão <strong>Reportar problema</strong> no rodapé (ele já anexa apelido, turma e
            contexto da tela). Apagar a conta apaga também progresso, projetos e eventos dela.
          </p>
          <p className="muted">Asimov Coding School · Asimov FTC #21081 · Londrina, PR</p>
        </main>
      ) : vista === 'glossario' ? (
        <GlossarioPage aoVoltar={() => setVista(logado ? 'trilha' : 'landing')} />
      ) : !logado && vista === 'landing' ? (
        <main id="conteudo" className="pagina pagina-landing">
          <div className="landing-marca">
            <img className="landing-triangulo" src={TRIANGULO_ASIMOV} alt="" aria-hidden="true" />
            <span>Asimov Coding School</span>
          </div>

          <section className="landing-hero">
            <div
              className="landing-pet"
              ref={loginPetRef}
              onMouseMove={(e) => setOlharLogin(calcularOlhar(loginPetRef.current, e))}
              onMouseLeave={() => setOlharLogin({ dx: 0, dy: 0 })}
            >
              <span key={puloLanding} className={puloLanding ? 'pet-pulo-wrap' : undefined}>
                <PetSvg config={petConfig} humor={humorLanding} olhar={olharLogin} className="pet-grande anim-bob" />
              </span>
            </div>
            <span className="landing-selo">ASIMOV FTC #21081 · LONDRINA, PR</span>
            <h1>
              Aprenda a programar.
              <br />
              <em>De verdade.</em>
            </h1>
            <p className="landing-sub">
              Da Nebula rodando no navegador ao Java do robô da FTC: 12 módulos no seu ritmo, projetos de
              verdade a cada módulo, um professor acompanhando de perto e um pet que torce (e dorme) com você.
            </p>
            <div className="landing-acoes">
              <button
                type="button"
                className="btn btn-primario landing-btn"
                onClick={() => { setEhProfessor(false); setModoCadastro(true); setVista('entrar'); }}
              >
                Começar <span aria-hidden="true">→</span>
              </button>
              <button
                type="button"
                className="btn landing-btn"
                onClick={() => { setEhProfessor(false); setModoCadastro(false); setVista('entrar'); }}
              >
                Já tenho conta <span aria-hidden="true">→</span>
              </button>
            </div>
            <p className="muted landing-micro">
              Sem instalar nada para começar. Aluno entra com código da turma + apelido + senha: sem e-mail, sem dados pessoais.
            </p>
          </section>

          <section className="landing-secao" aria-label="Como funciona">
            <h2>Como funciona</h2>
            <div className="landing-cards">
              <article className="landing-card">
                <Icone nome="play" />
                <h3>Editor no navegador</h3>
                <p>
                  {partesRicas('A primeira linha de código é um `falar("oi")` segundos depois de criar a conta. Autocomplete, hover com explicação, dicas em 3 níveis e correção imediata a cada mini-desafio.')}
                </p>
              </article>
              <article className="landing-card">
                <Icone nome="target" />
                <h3>Big Project por módulo</h3>
                <p>
                  {partesRicas('Cada módulo termina num projeto avaliado pelo professor, com nota, rubrica e feedback. Do M08 em diante, o projeto vai para o VS Code e volta como zip com o `app.neb`.')}
                </p>
              </article>
              <article className="landing-card">
                <Icone nome="trophy" />
                <h3>Pet, ranks e Leaderboard</h3>
                <p>
                  XP vira ranks de Iniciante a Lendário, o pet destrava formas e acessórios, e o ranking mostra o
                  Top Global e o Top Semanal da turma.
                </p>
              </article>
            </div>
          </section>

          <section className="landing-secao landing-ponte" aria-label="Da Nebula ao Java">
            <h2>Nebula é o começo. Java é o destino.</h2>
            <p>
              {partesRicas('A Nebula é a linguagem-escola daqui: rápida de aprender e impossível de travar no primeiro clique. Aos poucos o site assume o papel de verdade: workspace no VS Code, projeto por zip e, no último módulo, Java de verdade com `System.out.println`, a mesma sintaxe do robô da FTC no OnBot e no Android Studio. Ponte honesta: você sai daqui pronto para a linguagem que a equipe usa.')}
            </p>
          </section>

          <section className="landing-secao" aria-label="Para professores">
            <h2>Para professores</h2>
            <p>
              Crie a turma, compartilhe o código de convite e acompanhe tudo no painel: mapa de progresso aluno
              por aluno, alertas de quem parou, mapa de conceitos, resumo semanal da turma e correção de projetos
              com nota, rubrica e templates de feedback.
            </p>
            <button
              type="button"
              className="btn landing-btn"
              onClick={() => { setEhProfessor(true); setModoCadastro(true); setVista('entrar'); }}
            >
              Sou professor: começar <span aria-hidden="true">→</span>
            </button>
          </section>

          <p className="landing-rodape">
            Asimov FTC #21081 · Londrina, PR · <em>Intensity distorts time.</em>{' '}
            <button type="button" className="link-btn" onClick={() => setVista('privacidade')}>
              Privacidade
            </button>
          </p>
        </main>
      ) : !logado ? (
        <main id="conteudo" className="pagina">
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
              <span key={puloLogin} className={puloLogin ? 'pet-pulo-wrap' : undefined}>
                <PetSvg config={petConfig} humor={felizLogin ? 'feliz' : acordouLogin ? 'normal' : 'sonolento'} olhar={olharLogin} className="pet-login anim-bob" />
              </span>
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
            <button type="button" className="btn btn-mini login-voltar" onClick={() => setVista('landing')}>
              ← Início
            </button>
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
                  <input id="email" type="email" value={email} onChange={(e) => { setEmail(e.target.value); acordarLogin(); }} autoComplete="email" />
                </div>
                {modoCadastro && (
                  <div className="campo">
                    <label htmlFor="apelidoProf">Seu apelido</label>
                    <input id="apelidoProf" value={apelido} onChange={(e) => { setApelido(e.target.value); acordarLogin(); }} autoComplete="nickname" />
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="campo">
                  <label htmlFor="codigo">Código da turma</label>
                  <input id="codigo" value={codigoTurma} onChange={(e) => { setCodigoTurma(e.target.value); acordarLogin(); }} placeholder="Ex.: ASIMOV-2026" autoComplete="off" />
                </div>
                <div className="campo">
                  <label htmlFor="apelido">Apelido</label>
                  <input id="apelido" value={apelido} onChange={(e) => { setApelido(e.target.value); acordarLogin(); }} placeholder="Ex.: kronos_dev" autoComplete="username" />
                </div>
              </>
            )}
            <div className="campo">
              <label htmlFor="senha">Senha</label>
              <input id="senha" type="password" value={senha} onChange={(e) => { setSenha(e.target.value); acordarLogin(); }} autoComplete="current-password" />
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
            <p className="muted consent-line">
              {modoCadastro ? 'Ao criar a conta, você concorda com a nossa ' : 'Ao entrar, você concorda com a nossa '}
              <button type="button" className="link-btn" onClick={() => setVista('privacidade')}>
                Política de Privacidade
              </button>
              .
            </p>

            {!temSupabase && (
              <p className="muted" style={{ fontSize: '0.85rem' }}>
                Modo local (mock): configure o Supabase para contas reais: ver SUPABASE.md.
              </p>
            )}
          </div>
          </form>
        </main>
      ) : vista === 'professor' && ehProf ? (
        <main id="conteudo" className="pagina painel-prof">
          <div className="prof-cabeca">
            <div>
              <h1>Painel do professor</h1>
              <p className="prof-subtitulo">Acompanhe progresso, projetos e quem precisa de atenção, sem abrir cada aluno.</p>
            </div>
            <span className="prof-chip">{turmas.length} {turmas.length === 1 ? 'turma' : 'turmas'}</span>
          </div>
          {!temSupabase && (
            <p className="muted">
              Modo local: as turmas abaixo são só demonstração da tela. Com o Supabase
              configurado (ver SUPABASE.md), turmas, alunos e projetos são reais.
            </p>
          )}
          <form onSubmit={novaTurma} className="prof-nova-turma">
            <input
              aria-label="Nome da turma"
              value={nomeTurma}
              onChange={(e) => setNomeTurma(e.target.value)}
              placeholder="Nome da turma (ex.: Turma A: manhã)"
              className="prof-input"
            />
            <button type="submit" className="btn btn-primario">Criar turma</button>
          </form>
          <div className="prof-turmas">
            {turmas.map((t) => (
              <button key={t.id} type="button" className={`prof-turma-card${turmaSel?.id === t.id ? ' ativa' : ''}`} onClick={() => void abrirTurma(t)}>
                <h3>{t.nome}</h3>
                <p>
                  Código: <strong>{t.codigo_convite}</strong>
                </p>
                <span className="prof-turma-abrir">abrir turma →</span>
              </button>
            ))}
          </div>
          {turmas.length === 0 && <p className="muted">Nenhuma turma ainda: crie a primeira acima.</p>}
          {turmaSel && (
            <>
              <div className="prof-turma-topo"><h2>Alunos: {turmaSel.nome}</h2><span className="prof-chip">código {turmaSel.codigo_convite}</span>{perfil && turmaSel.professor_id === perfil.id && (confirmandoApagarTurma ? (
                <span className="prof-apagar-confirm">
                  <span>Apagar <strong>{turmaSel.nome}</strong>? Os alunos perdem a matrícula nesta turma (as contas deles não são apagadas).</span>
                  <button type="button" className="btn btn-perigo btn-mini" disabled={apagandoTurma} onClick={() => void apagarTurmaAtual()}>
                    {apagandoTurma ? 'Apagando…' : 'Apagar definitivamente'}
                  </button>
                  <button type="button" className="btn btn-mini" disabled={apagandoTurma} onClick={() => setConfirmandoApagarTurma(false)}>Cancelar</button>
                </span>
              ) : (
                <button type="button" className="btn btn-perigo btn-mini" onClick={() => setConfirmandoApagarTurma(true)}>Apagar turma</button>
              ))}</div>
              {msgApagarTurma && <p className="erro-form" role="alert">{msgApagarTurma}</p>}
              {alunos.length === 0 ? (
                <p className="muted">Nenhum aluno matriculado ainda. Compartilhe o código da turma.</p>
              ) : (
                <>
                  <div className="prof-corpo">
                    <div className="prof-lateral">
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
                      const mods = MODULOS.filter((m) => moduloFeito(a.progresso, m.id)).length;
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
                              {mods}/{MODULOS.length} módulos · {lics} lições
                            </small>
                          </span>
                        </button>
                      );
                    })}
                  </div>

                    </div>
                    <div className="prof-conteudo">
                  {profTela === 'entrega' ? (
                    (() => {
                      const entrega = enviosTurma.find((x) => x.id === entregaSelId) ?? null;
                      return entrega ? (
                        <>
                          <button type="button" className="btn" onClick={() => setProfTela(entregaOrigem === 'aluno' ? 'turma' : 'entregas')}>
                            {entregaOrigem === 'aluno' ? `← Voltar para ${alunoSel?.apelido ?? 'aluno'}` : '← Todas as entregas'}
                          </button>
                          {renderEnvio(entrega)}
                        </>
                      ) : (
                        <p className="muted">Entrega não encontrada.</p>
                      );
                    })()
                  ) : profTela === 'entregas' ? (
                    <div className="prof-card">
                      <button type="button" className="btn" onClick={() => setProfTela('turma')}>
                        ← Voltar à turma
                      </button>
                      <h2>Entregas da turma</h2>
                      <p className="muted">
                        Todos os Big Projects em um lugar só (estilo Classroom). Clique numa entrega para abrir código, zip, rubrica e feedback.
                      </p>
                      <div className="prof-toolbar">
                        <input
                          aria-label="Buscar entrega"
                          className="prof-input"
                          value={buscaEntregas}
                          onChange={(e) => setBuscaEntregas(e.target.value)}
                          placeholder="Buscar por aluno ou título..."
                        />
                      </div>
                      <div className="linha-acoes" role="group" aria-label="Filtrar entregas por status">
                        {([
                          ['todas', 'Todas'],
                          ['enviado', 'Aguardando'],
                          ['avaliado', 'Avaliadas'],
                          ['rascunho', 'Rascunhos'],
                        ] as const).map(([valor, rotulo]) => {
                          const n = valor === 'todas' ? enviosTurma.length : enviosTurma.filter((x) => x.status === valor).length;
                          return (
                            <button key={valor} type="button" className={`btn btn-toggle${filtroEntregas === valor ? ' ativo' : ''}`} aria-pressed={filtroEntregas === valor} onClick={() => setFiltroEntregas(valor)}>
                              {rotulo} <span className="selo-contador">{n}</span>
                            </button>
                          );
                        })}
                      </div>
                      {(() => {
                        const busca = buscaEntregas.trim().toLowerCase();
                        const lista = enviosOrdenados.filter(
                          (x) =>
                            (filtroEntregas === 'todas' || x.status === filtroEntregas) &&
                            (!busca || `${apelidoDe(x.aluno_id)} ${x.titulo} ${tituloModulo(x.modulo_id)}`.toLowerCase().includes(busca)),
                        );
                        return lista.length === 0 ? (
                          <p className="muted">Nenhuma entrega com este filtro.</p>
                        ) : (
                          <div className="prof-envios-lista">{lista.map((x) => renderLinhaEnvio(x, 'turma'))}</div>
                        );
                      })()}
                    </div>
                  ) : alunoSel ? (
                    <section className="detalhe-aluno" aria-label={`Progresso de ${alunoSel.apelido}`}>
                      <div className="stats-aluno">
                        <div className="stat-caixa">
                          <strong>
                            {MODULOS.filter((m) => moduloFeito(alunoSel.progresso, m.id)).length}/{MODULOS.length}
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

                      <details className="prof-card prof-secao">
                      <summary className="prof-secao-titulo">Mapa de conceitos</summary>
                      <div className="mapa-conceitos" aria-label={`Conceitos de ${alunoSel.apelido}`}>
                        <table>
                          <thead>
                            <tr><th>Conceito</th><th>Módulo</th><th>Lições</th><th>Domínio</th></tr>
                          </thead>
                          <tbody>
                            {masteryDoAluno(alunoSel.progresso, LICOES).filter((c) => c.total > 0).map((c) => (
                              <tr key={`${c.moduloId}-${c.nome}`}>
                                <td>{c.nome}</td>
                                <td>{tituloModulo(c.moduloId)}</td>
                                <td>{c.feitas}/{c.total}</td>
                                <td>
                                  <span className="barra-trilha pequena conceit-barra" aria-hidden="true"><span style={{ width: `${c.pct}%` }} /></span>
                                  {' '}{c.pct}%
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      </details>
                      <details className="prof-card prof-secao">
                      <summary className="prof-secao-titulo">Módulos e lições</summary>
                      <div className="grade-modulos-aluno">
                        {MODULOS.map((m) => {
                          const ls = licoesDe(m.id);
                          const feitas = ls.filter((l) => alunoSel.progresso[l.id]).length;
                          const feito = moduloFeito(alunoSel.progresso, m.id);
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
                      </details>
                      <div className="prof-card"><h3>Big Projects de {alunoSel.apelido}</h3>
                      {enviosDoAluno.length === 0 ? (
                        <p className="muted">Nenhum projeto enviado ainda.</p>
                      ) : (
                        <div className="prof-envios-lista">{enviosDoAluno.map((x) => renderLinhaEnvio(x, 'aluno'))}</div>
                      )}
                      </div>
                    </section>
                  ) : (
                    <>
                      <div className="prof-toolbar">
                        <input
                          aria-label="Buscar aluno"
                          value={buscaAluno}
                          onChange={(e) => setBuscaAluno(e.target.value)}
                          placeholder="Buscar aluno pelo apelido..."
                          className="prof-input"
                        />
                        <button type="button" className="btn" onClick={exportarCsvTurma}>
                          <Icone nome="download" /> Exportar CSV
                        </button>
                        <button type="button" className="btn btn-primario" onClick={gerarResumoSemanal}>
                          Gerar resumo semanal
                        </button>
                      </div>
                      {resumoSemanal && (
                        <div className="resumo-semanal">
                          <pre>{resumoSemanal}</pre>
                          <div className="prof-acoes-juntas">
                            <button
                              type="button"
                              className="btn btn-mini"
                              onClick={() => void navigator.clipboard?.writeText(resumoSemanal).catch(() => undefined)}
                            >
                              Copiar texto
                            </button>
                            <button
                              type="button"
                              className="btn btn-mini"
                              onClick={() => {
                                const blob = new Blob([resumoSemanal], { type: 'text/plain;charset=utf-8' });
                                const url = URL.createObjectURL(blob);
                                const link = document.createElement('a');
                                link.href = url;
                                link.download = 'resumo-semanal.txt';
                                link.click();
                                URL.revokeObjectURL(url);
                              }}
                            >
                              Baixar .txt
                            </button>
                          </div>
                        </div>
                      )}
                      <div className="prof-kpis" aria-label="Indicadores da turma">
                        <div className="prof-kpi"><strong>{alunos.length}</strong><span>alunos matriculados</span></div>
                        <div className="prof-kpi"><strong>{alunos.reduce((acc, a) => acc + Object.keys(a.progresso).filter((id) => /-a\d+$/.test(id) && a.progresso[id]).length, 0)}</strong><span>lições concluídas no total</span></div>
                        <button type="button" className="prof-kpi prof-kpi-btn" onClick={() => { setFiltroEntregas('enviado'); setProfTela('entregas'); window.scrollTo({ top: 0, behavior: 'auto' }); }}><strong>{enviosTurma.filter((x) => x.status === 'enviado').length}</strong><span>projetos aguardando avaliação · ver fila →</span></button>
                        <div className="prof-kpi"><strong>{filaIntervencao.length}</strong><span>alunos precisando de atenção</span></div>
                      </div>
                      <div className="meta-coletiva" aria-label="Meta coletiva da turma">
                        {(() => {
                          const total = alunos.length * TOTAL_LICOES;
                          const feitas = alunos.reduce(
                            (acc, a) => acc + Object.keys(a.progresso).filter((id) => /-a\d+$/.test(id) && a.progresso[id]).length,
                            0,
                          );
                          const pct = total ? Math.round((feitas / total) * 100) : 0;
                          return (
                            <>
                              <span>Meta coletiva: <strong>{feitas}</strong> de {total} lições da turma ({pct}%)</span>
                              <div className="barra-trilha" aria-hidden="true"><div style={{ width: `${pct}%` }} /></div>
                            </>
                          );
                        })()}
                      </div>
                      {licoesDificeis.length > 0 && (
                        <section className="fila-intervencao" aria-label="Lições que mais travam a turma">
                          <h3>Lições que mais travam a turma</h3>
                          <ul>
                            {licoesDificeis.map((d) => (
                              <li key={d.lid}>
                                <strong>{d.titulo}</strong>{' '}
                                <span className="selo-inline alerta">
                                  {d.falhas} tentativa(s) sem acerto{d.ajudas > 0 ? ` · ${d.ajudas} pedido(s) de ajuda` : ''}{d.tempoMedio > 0 ? ` · media ${formatarDuracao(d.tempoMedio)}` : ''}
                                </span>
                              </li>
                            ))}
                          </ul>
                          <p className="muted">Candidatas a reescrita: olhe o texto e o mini-desafio dessas lições com carinho.</p>
                        </section>
                      )}
                      {filaIntervencao.length > 0 && (
                        <section className="fila-intervencao" aria-label="Alunos que precisam de atenção">
                          <h3>Precisam da sua atenção</h3>
                          <ul>
                            {filaIntervencao.map((item) => (
                              <li key={item.aluno.alunoId}>
                                <button type="button" className="btn btn-mini" onClick={() => setAlunoSelId(item.aluno.alunoId)}>
                                  {item.aluno.apelido}
                                </button>{' '}
                                <span className="selo-inline alerta">{item.motivo}</span>
                              </li>
                            ))}
                          </ul>
                        </section>
                      )}
                      <ul className="prof-alunos-lista">
                        {alunosFiltrados.length === 0 && <li className="muted">Nenhum aluno com esse apelido.</li>}
                        {alunosFiltrados.map((a) => (
                          <li key={a.alunoId}>
                            <strong>{a.apelido}</strong>: fase atual: {faseAtual(a.progresso)} ·{' '}
                            {MODULOS.filter((m) => moduloFeito(a.progresso, m.id)).length}/{MODULOS.length} módulos
                            {a.ultimaAtividade && (diasDesde(a.ultimaAtividade) ?? 0) >= 5 && (
                              <span className="selo-inline alerta">parado há {diasDesde(a.ultimaAtividade)} dias</span>
                            )}
                            {conceitosFracos(masteryDoAluno(a.progresso, LICOES)).slice(0, 2).map((c) => (
                              <span key={`${c.moduloId}-${c.nome}`} className="selo-inline reforco" title={`${tituloModulo(c.moduloId)}: conceito em construção`}>
                                reforço: {c.nome} ({c.pct}%)
                              </span>
                            ))}
                          </li>
                        ))}
                      </ul>

                      <div className="prof-card prof-mapa-wrap"><h2>Mapa da turma</h2>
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
                              const st = moduloFeito(a.progresso, m.id)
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
                      </div></div>

                      <div className="prof-card">
                        <div className="prof-card-topo">
                          <h2>Entregas recentes</h2>
                          {enviosTurma.length > 0 && (
                            <button type="button" className="btn btn-mini" onClick={() => { setProfTela('entregas'); window.scrollTo({ top: 0, behavior: 'auto' }); }}>
                              Ver todas ({enviosTurma.length}) →
                            </button>
                          )}
                        </div>
                        {enviosTurma.length === 0 ? (
                          <p className="muted">Nenhum envio ainda. Quando um aluno enviar um Big Project, ele aparece aqui.</p>
                        ) : (
                          <div className="prof-envios-lista">{enviosOrdenados.slice(0, 8).map((x) => renderLinhaEnvio(x, 'turma'))}</div>
                        )}
                      </div>
                    </>
                  )}
                    </div>
                  </div>
                </>
              )}
                      <section className="prof-card"><h2>Professores desta turma</h2>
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
                            className="prof-input"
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
                      </section>

            </>
          )}
        </main>
      ) : vista === 'avaliacoes' ? (
        <main id="conteudo" className="pagina">
          <p className="breadcrumb">Avaliações do professor</p>
          <h1>O que o professor achou dos seus projetos</h1>
          <p className="muted">
            Todos os seus Big Projects num lugar só, cada um com o próprio status: rascunho, aguardando avaliação
            ou avaliado com o feedback do professor. Se ele corrigiu o seu código, a versão nova é a que aparece.
          </p>
          <div className="linha-acoes filtros-avaliacoes" role="group" aria-label="Filtrar projetos por status">
            {([
              ['todas', 'Todas'],
              ['avaliado', 'Avaliadas'],
              ['enviado', 'Aguardando'],
              ['rascunho', 'Rascunhos'],
            ] as const).map(([valor, rotulo]) => (
              <button
                key={valor}
                type="button"
                className={`btn btn-toggle${filtroAvaliacoes === valor ? ' ativo' : ''}`}
                aria-pressed={filtroAvaliacoes === valor}
                onClick={() => setFiltroAvaliacoes(valor)}
              >
                {rotulo} <span className="selo-contador">{contagensAba[valor]}</span>
              </button>
            ))}
          </div>

          {projetos.length === 0 ? (
            <p className="muted">
              Nenhum Big Project por aqui ainda. Abra um módulo, trabalhe no projeto e envie (ou salve o rascunho):
              ele aparece nesta aba com o próprio andamento.
            </p>
          ) : projetosFiltradosAba.length === 0 ? (
            <p className="muted">Nenhum projeto com este status agora. Toque em Todas para ver a lista completa.</p>
          ) : (
            projetosFiltradosAba.map((p) => {
              const modulo = MODULOS.find((m) => m.id === p.modulo_id);
              const diasNaFila = p.status === 'enviado' && p.enviado_em ? diasDesde(p.enviado_em) : null;
              const quandoEnviado =
                diasNaFila === null
                  ? 'enviado'
                  : diasNaFila === 0
                    ? 'enviado hoje'
                    : diasNaFila === 1
                      ? 'enviado ontem'
                      : `enviado há ${diasNaFila} dias`;
              const passos: { classe: string; icone: string; texto: string; atual?: boolean }[] =
                p.status === 'avaliado'
                  ? [
                      { classe: 'feito', icone: '✓', texto: 'Rascunho salvo' },
                      { classe: 'feito', icone: '✓', texto: 'Enviado ao professor' },
                      { classe: 'feito', icone: '✓', texto: 'Avaliação com feedback' },
                    ]
                  : p.status === 'enviado'
                    ? [
                        { classe: 'feito', icone: '✓', texto: 'Rascunho salvo' },
                        { classe: 'atual', icone: '●', texto: 'Enviado ao professor', atual: true },
                        { classe: 'pendente', icone: '○', texto: 'Avaliação com feedback' },
                      ]
                    : [
                        { classe: 'atual', icone: '●', texto: 'Rascunho salvo', atual: true },
                        { classe: 'pendente', icone: '○', texto: 'Enviar ao professor' },
                        { classe: 'pendente', icone: '○', texto: 'Avaliação com feedback' },
                      ];
              const resumoCodigo =
                p.status === 'avaliado'
                  ? 'Ver seu código (versão atual, já com correções do professor, se houver)'
                  : p.status === 'enviado'
                    ? 'Código que você enviou'
                    : 'Ver o rascunho atual';
              const rotuloModulo =
                p.status === 'rascunho'
                  ? 'Continuar no módulo'
                  : p.status === 'enviado'
                    ? 'Reabrir módulo para revisar'
                    : 'Abrir módulo';
              return (
                <article key={p.id} className={`cartao-envio avaliacao-card ${p.status}`}>
                  <div className="desafio-topo">
                    <div>
                      <strong>{tituloModulo(p.modulo_id)}: {p.titulo}</strong>{' '}
                      {p.status === 'avaliado' ? (
                        <>
                          <span className="selo-inline">
                            ✓ avaliado{p.avaliado_em ? ` em ${new Date(p.avaliado_em).toLocaleString('pt-BR')}` : ''}
                          </span>
                          {p.nota != null && <span className="selo-inline nota-selo">Nota {p.nota}/10</span>}
                        </>
                      ) : p.status === 'enviado' ? (                        <>
                          <span className="selo-inline">
                            {quandoEnviado}
                            {p.enviado_em ? ` (${new Date(p.enviado_em).toLocaleDateString('pt-BR')})` : ''}
                          </span>
                          {diasNaFila !== null && diasNaFila >= 3 && (
                            <span className="selo-inline alerta">na fila há {diasNaFila} dias</span>
                          )}
                        </>
                      ) : (
                        <span className="selo-inline">rascunho ainda não enviado</span>
                      )}
                    </div>
                  </div>

                  <ol className="passos-envio" aria-label={`Andamento: ${p.status}`}>
                    {passos.map((passo, i) => (
                      <li key={i} className={passo.classe} aria-current={passo.atual ? 'step' : undefined}>
                        <span className="passo-bolinha" aria-hidden="true">{passo.icone}</span> {passo.texto}
                      </li>
                    ))}
                  </ol>

                  {p.status === 'avaliado' &&
                    (p.feedback ? (
                      <blockquote className="feedback-professor">“{p.feedback}”</blockquote>
                    ) : (
                      <p className="muted">Avaliado sem comentário escrito.</p>
                    ))}

                  <details>
                    <summary>{resumoCodigo}</summary>
                    <pre className="codigo-projeto">{p.codigo}</pre>
                  </details>
                  {p.saida && (
                    <details>
                      <summary>{p.status === 'rascunho' ? 'Saída da última execução salva' : 'Saída registrada no envio'}</summary>
                      <pre className="codigo-projeto">{p.saida}</pre>
                    </details>
                  )}

                  <div className="linha-acoes acoes-juntinhas" style={{ marginTop: '0.6rem' }}>
                    {modulo && (
                      <button type="button" className="btn btn-mini" onClick={() => abrirModulo(modulo)}>
                        {rotuloModulo}
                      </button>
                    )}
                    {p.arquivo_url && !p.arquivo_url.startsWith('local:') && (
                      <button type="button" className="btn btn-mini" onClick={() => void abrirZip(p.arquivo_url as string)}>
                        <Icone nome="box" /> Baixar zip
                      </button>
                    )}
                    {p.arquivo_url?.startsWith('local:') && (
                      <span className="muted">Zip: {p.arquivo_url.slice(6)}</span>
                    )}
                  </div>
                </article>
              );
            })
          )}
        </main>
      ) : vista === 'leaderboard' ? (
        <main id="conteudo" className="pagina">
          <p className="breadcrumb">Leaderboard</p>
          <h1>Quem está mandando bem na trilha</h1>
          <p className="muted">
            Ranking por XP da trilha (lições, projetos, quizzes e práticas). Só apelido e turma aparecem: sem e-mail, sem dados pessoais.
          </p>

          <div className="linha-acoes lb-abas" role="tablist" aria-label="Tipo de ranking">
            <button
              type="button"
              role="tab"
              aria-selected={abaLb === 'global'}
              className={`btn btn-toggle${abaLb === 'global' ? ' ativo' : ''}`}
              onClick={() => setAbaLb('global')}
            >
              <Icone nome="trophy" /> Top Global
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={abaLb === 'semanal'}
              className={`btn btn-toggle${abaLb === 'semanal' ? ' ativo' : ''}`}
              onClick={() => setAbaLb('semanal')}
            >
              <Icone nome="flame" /> Top Semanal (7 dias)
            </button>
            <span className="lb-separador" aria-hidden="true" />
            <button
              type="button"
              className={`btn btn-toggle${escopoLb === 'global' ? ' ativo' : ''}`}
              aria-pressed={escopoLb === 'global'}
              onClick={() => setEscopoLb('global')}
            >
              Todas as turmas
            </button>
            <button
              type="button"
              className={`btn btn-toggle${escopoLb === 'turma' ? ' ativo' : ''}`}
              aria-pressed={escopoLb === 'turma'}
              disabled={!alunoIdAtual}
              title={alunoIdAtual ? 'Só a sua turma' : 'Disponível para contas de aluno'}
              onClick={() => setEscopoLb('turma')}
            >
              Minha turma
            </button>
          </div>

          {posicaoMinha && alunoIdAtual && (
            <div className="lb-voce-card" aria-live="polite">
              <strong>Sua posição</strong>
              <span>Global: <strong>#{posicaoMinha.pos_global || '·'}</strong> ({posicaoMinha.xp_global} XP)</span>
              <span>Semanal: <strong>#{posicaoMinha.pos_semanal || '·'}</strong> ({posicaoMinha.xp_semanal} XP em 7 dias)</span>
            </div>
          )}
          {!posicaoMinha && alunoIdAtual && !erroLb && (
            <p className="muted">Sua posição aparece aqui assim que o ranking carrega.</p>
          )}

          {carregandoLb && <p className="muted" aria-live="polite">Carregando o ranking…</p>}
          {erroLb && (
            <>
              <p className="erro-form" role="alert">{erroLb}</p>
              <div className="lb-voce-card">
                <strong>Seu XP local</strong>
                <span>{xp} XP · Nível {nivel.atual.nome}</span>
              </div>
            </>
          )}

          {!carregandoLb && !erroLb && linhasLb.length === 0 && (
            <p className="muted">Nenhum XP por aqui ainda neste recorte. Conclua uma lição ou envie um projeto para entrar no ranking.</p>
          )}

          {!erroLb && linhasLb.length >= 1 && (
            <>
              <div className="lb-podio" aria-label="Pódio">
                {[linhasLb[1], linhasLb[0], linhasLb[2]].filter(Boolean).map((l) => (
                  <div key={l.posicao} className={`lb-podio-item pos${l.posicao}${l.voce ? ' voce' : ''}`}>
                    <span className={`lb-medalha m${l.posicao}`}>#{l.posicao}</span>
                    <PetSvg config={l.avatar ? { ...PET_PADRAO, ...l.avatar } : PET_PADRAO} humor={l.posicao === 1 ? 'celebrando' : 'feliz'} className="pet-mini lb-pet" />
                    <strong>{l.apelido}{l.voce ? ' (você)' : ''}</strong>
                    <span className="muted lb-turma">{l.turma ?? 'turma'}</span>
                    <span className="lb-xp">{l.xp} XP</span>
                    <small className={classeRank(nivelDoXP(l.xp).atual.nome)}>{nivelDoXP(l.xp).atual.nome}</small>
                  </div>
                ))}
              </div>

              {linhasLb.length > 3 && (
                <ol className="lb-lista" aria-label="Classificação completa">
                  {linhasLb.slice(3).map((l) => (
                    <li key={l.posicao} className={`lb-linha${l.voce ? ' voce' : ''}`}>
                      <span className="lb-pos">{l.posicao}</span>
                      <PetSvg config={l.avatar ? { ...PET_PADRAO, ...l.avatar } : PET_PADRAO} humor="normal" className="pet-mini lb-pet" />
                      <span className="lb-apelido">
                        <strong>{l.apelido}</strong>
                        {l.voce && <span className="selo-inline">você</span>}
                        <small>{l.turma ?? ''}</small>
                      </span>
                      <span className={classeRank(nivelDoXP(l.xp).atual.nome)}>{nivelDoXP(l.xp).atual.nome}</span>
                      <span className="lb-xp">{l.xp} XP</span>
                    </li>
                  ))}
                </ol>
              )}
            </>
          )}

          <section className="escada-ranks" aria-label="Ranks da trilha">
            <h2>Ranks da trilha</h2>
            <p className="muted" style={{ marginTop: 0 }}>
              A escada completa, do primeiro passo ao Lendário. Os ranks finais têm cor própria nos temas claro e escuro.
            </p>
            <ol className="escada-lista">
              {NIVEIS_XP.map((n, i) => {
                const alcancado = xp >= n.min;
                const atual = nivel.atual.nome === n.nome;
                return (
                  <li key={n.nome} className={`escada-item${atual ? ' atual' : ''}${alcancado && !atual ? ' feito' : ''}`}>
                    <span className="lb-pos">{i + 1}</span>
                    <span className={classeRank(n.nome)}>{n.nome}</span>
                    <span className="escada-xp">{n.min} XP</span>
                    {atual && <span className="selo-inline">você está aqui</span>}
                    {alcancado && !atual && <span className="escada-check" aria-label="alcançado">✓</span>}
                  </li>
                );
              })}
            </ol>
          </section>
        </main>
      ) : vista === 'portfolio' ? (
        <main id="conteudo" className="pagina">
          <p className="breadcrumb">Portfólio</p>
          <h1>Meus Big Projects</h1>
          <p className="muted">
            A sua vitrine de projetos da turma. Destaque os melhores com a estrela e imprima para guardar ou mostrar na feira de robótica.
          </p>
          <div className="linha-acoes">
            <button type="button" className="btn btn-primario" onClick={() => window.print()}>
              <Icone nome="printer" /> Imprimir portfólio
            </button>
          </div>
          {projetos.filter((p) => p.status !== 'rascunho').length === 0 ? (
            <p className="muted">Nenhum projeto enviado ainda. Termine um Big Project de módulo para ele aparecer aqui.</p>
          ) : (
            [...projetos]
              .filter((p) => p.status !== 'rascunho')
              .sort((a, b) => Number(destaques.includes(b.id)) - Number(destaques.includes(a.id)))
              .map((p) => (
                <article key={p.id} className={`cartao-envio portfolio-item${destaques.includes(p.id) ? ' destacado' : ''}`}>
                  <div className="desafio-topo">
                    <div>
                      <strong>{tituloModulo(p.modulo_id)}: {p.titulo}</strong>
                      <span className="selo-inline">
                        {p.status === 'avaliado' ? '✓ avaliado' : ' enviado'}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="btn btn-mini"
                      aria-pressed={destaques.includes(p.id)}
                      aria-label={destaques.includes(p.id) ? 'Remover destaque' : 'Destacar no portfólio'}
                      onClick={() => {
                        const novo = destaques.includes(p.id) ? destaques.filter((d) => d !== p.id) : [...destaques, p.id];
                        setDestaques(novo);
                        salvarLS('asimov.portfolio-destaques', novo);
                      }}
                    >
                      {destaques.includes(p.id) ? '★ Destaque' : '☆ Destacar'}
                    </button>
                  </div>
                  {p.feedback && <p className="muted">Feedback do professor: {p.feedback}</p>}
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
                </article>
              ))
          )}
        </main>
      ) : vista === 'pet' ? (
        <main id="conteudo" className="pagina">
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
              onClick={() => setPuloPreview((n) => n + 1)}
              title="Clique para o pet pular"
            >
              <span key={puloPreview} className={puloPreview ? 'pet-pulo-wrap' : undefined}>
                <PetSvg config={petConfig} humor={humorPreview} olhar={olharPet} className="pet-grande anim-bob" />
              </span>
              <p className="pet-nome-preview">{petConfig.nome || 'Sem nome'}</p>
              <p className="muted" style={{ fontSize: '0.85rem' }}>
                Teste as expressões que ele usa nas lições:
              </p>
              <div className="pet-humores" role="group" aria-label="Testar expressões do pet">
                {(['normal', 'feliz', 'pensando', 'celebrando', 'sonolento', 'ops', 'incomodado'] as HumorPet[]).map((h) => (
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
                        if (bloqueado) setMsgPet(`Bloqueado: item "${f.label}". ${req}.`);
                        else {
                          setPetConfig((prev) => ({ ...prev, forma: f.id }));
                          setMsgPet('');
                        }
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
                        if (bloqueado) setMsgPet(`Bloqueado: item "${c.label}". ${req}.`);
                        else {
                          setPetConfig((prev) => ({ ...prev, cor: c.id }));
                          setMsgPet('');
                        }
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
                        if (bloqueado) setMsgPet(`Bloqueado: item "${a.label}". ${req}.`);
                        else {
                          setPetConfig((prev) => ({ ...prev, acessorio: a.id }));
                          setMsgPet('');
                        }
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
                <p className={msgPet.startsWith('Bloqueado') || msgPet.includes('falhou no servidor') ? 'erro-form' : 'ok-msg'} aria-live="polite">
                  {msgPet}
                </p>
              )}
            </section>
          </div>
        </main>
      ) : vista === 'quiz' && moduloAtual ? (
        <main id="conteudo" className="pagina">
          <button type="button" className="btn" onClick={() => setVista('licao')}>
            ← Voltar ao módulo
          </button>
          <p className="breadcrumb">
            {moduloAtual.numero} · Quiz do módulo
          </p>
          <h1>Quiz: {moduloAtual.titulo}</h1>
          <QuizDoModulo
            key={moduloAtual.id}
            moduloId={moduloAtual.id}
            jaConcluido={!!progresso[`${moduloAtual.id}-quiz`]}
            aoConcluir={(n) => { if (n >= Math.ceil(((QUIZ[moduloAtual.id]?.length ?? 3) * 2) / 3)) void salvarQuiz(moduloAtual.id); }}
            pet={petConfig}
          />
        </main>
      ) : vista === 'prever' && moduloAtual ? (
        <main id="conteudo" className="pagina">
          <button type="button" className="btn" onClick={() => setVista('licao')}>
            ← Voltar ao módulo
          </button>
          <p className="breadcrumb">
            {moduloAtual.numero} · Prever a saída
          </p>
          <h1>Prever a saída</h1>
          <PreverDoModulo
            key={`prever-${moduloAtual.id}`}
            moduloId={moduloAtual.id}
            jaFeito={!!progresso[`${moduloAtual.id}-prever`]}
            aoConcluir={() => void salvarPrever(moduloAtual.id)}
          />
        </main>
      ) : vista === 'pratica' && moduloAtual ? (
        <main id="conteudo" className="pagina">
          <button type="button" className="btn" onClick={() => setVista('licao')}>
            ← Voltar ao módulo
          </button>
          <p className="breadcrumb">
            {moduloAtual.numero} · Prática rápida
          </p>
          <h1>Prática rápida</h1>
          <PraticaDoModulo
            moduloId={moduloAtual.id}
            progresso={progresso}
            aoConcluir={(idx) => aoConcluirPratica(moduloAtual.id, idx)}
          />
        </main>
      ) : vista === 'aula' && licaoAtual && licaoDetalhe ? (
        <main id="conteudo" className="pagina pagina-aula">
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
              {licaoDetalhe.exemplo && (
                <section className="java-box exemplo-box" aria-label="Exemplo do módulo">
                  <h3>Exemplo do módulo</h3>
                  <pre className="codigo-projeto">{licaoDetalhe.exemplo}</pre>
                </section>
              )}
              {JAVA_EQUIV[licaoDetalhe.id] && (
                <section className="java-box" aria-label="Equivalente em Java">
                  <h3>Em Java, seria assim</h3>
                  <pre className="codigo-projeto">{JAVA_EQUIV[licaoDetalhe.id]}</pre>
                </section>
              )}

                          </div>

            <div className="aula-ide">
              {ehProf && temSupabase && (
                <p className="muted prof-aviso">
                  Você está como professor: concluir lições aqui fica salvo neste navegador, sem entrar no progresso de nenhum aluno.
                </p>
              )}
              {['m13', 'm14', 'm15', 'm16'].includes(licaoAtual.modulo.id) ? (
                <>
                  <p className="muted">
                    Esta é uma lição de Java: o editor é só rascunho: compile e rode no VS Code com JDK
                    (ou teste no OnBot Java). O mini-desafio confere os trechos obrigatórios do código.
                  </p>
                  {licaoDetalhe.desafio && (
                    <section className="cartao-desafio" style={{ marginTop: '1rem' }}>
                      <div className="desafio-topo">
                        <div>
                          <h2><Icone nome="target" /> Mini-desafio desta lição</h2>
                          <p>{partesRicas(licaoDetalhe.desafio.enunciado)}</p>
                        </div>
                        <PetSvg config={petConfig} humor={humorDesafioPet} className="pet-desafio" />
                      </div>
                      {desafioStatus === 'passou' && <p className="ok-msg">✓ Desafio cumprido! Pode concluir a lição.</p>}
                      {desafioStatus === 'falhou' && (
                        <p className="erro-form">Ainda não: complete os trechos que faltam e verifique de novo.</p>
                      )}
                      {avisoDesafio && <p className="erro-form">{avisoDesafio}</p>}
                      <div className="linha-acoes">
                        <button type="button" className="btn" disabled={executando} onClick={() => void verificarDesafioLicao()}>
                          <Icone nome="target" /> Verificar mini-desafio
                        </button>
                      </div>
                    </section>
                  )}
                  <EditorCodigo codigo={codigo} aoMudar={aoMudarCodigo} />

                </>
              ) : (
                <>
                  {licaoDetalhe.desafio && (
                <section className="cartao-desafio">
                  <div className="desafio-topo">
                    <div>
                      <h2><Icone nome="target" /> Mini-desafio desta lição</h2>
                      <p>{partesRicas(licaoDetalhe.desafio.enunciado)}</p>
                    </div>
                    <span key={puloDesafio} className={puloDesafio ? 'pet-pulo-wrap' : undefined}><PetSvg config={petConfig} humor={humorDesafioPet} olhar={estagioDesafio ? { dx: 4, dy: 2 } : undefined} className="pet-desafio" /></span>
                  </div>
                  {desafioStatus === 'passou' && <p className="ok-msg">✓ Desafio cumprido! Pode concluir a lição.</p>}
                  {desafioStatus === 'falhou' && (
                    <p className="erro-form">Ainda não: compare a saída no console com o enunciado e tente de novo.</p>
                  )}
                  {avisoDesafio && <p className="erro-form">{avisoDesafio}</p>}
                  {desafioStatus !== 'passou' && (
                    <div className="dicas-caixa">
                      {dicasMostradas.map((d, i) => (
                        <p key={i} className="dica-texto" aria-live="polite">{d}</p>
                      ))}
                      {dicasMostradas.length < 3 && (
                        <button type="button" className="btn btn-mini" onClick={pedirDica}>
                          Pedir dica {dicasMostradas.length + 1}/3{dicasMostradas.length === 2 ? ' (custa 2 XP)' : ' (custa 1 XP)'}
                        </button>
                      )}
                    </div>
                  )}
                  <div className="linha-acoes">
                    <button type="button" className="btn" disabled={executando} onClick={() => void verificarDesafioLicao()}>
                      <Icone nome="target" /> Verificar mini-desafio
                    </button>
                  </div>
                </section>
              )}
                  <Suspense fallback={<div className="editor-caixa editor-carregando">Carregando editor…</div>}><EditorCodigo codigo={codigo} aoMudar={aoMudarCodigo} onRodar={() => void rodarComo(entradaTexto)} executando={executando} /></Suspense>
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


                  <SimuladorVariaveis key={licaoDetalhe.id} codigo={codigo} />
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
              className="btn"
              onClick={() => {
                registrarEventoAluno('ajuda', { licao: licaoDetalhe.id, modulo: licaoAtual.modulo.id });
                setMsgAjuda('Pedido registrado: ele aparece no painel do professor. Continue tentando enquanto isso!');
              }}
            >
              Preciso de ajuda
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
          {msgAjuda && <p className="ok-msg" aria-live="polite">{msgAjuda}</p>}
        </main>
      ) : moduloAtual ? (
        <main id="conteudo" className="pagina">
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
            {(() => {
              const totalPr = PRATICAS[moduloAtual.id]?.length ?? 0;
              const feitasPr = PRATICAS[moduloAtual.id]?.filter((_, pi) => progresso[`${moduloAtual.id}-pr-${pi}`]).length ?? 0;
              const feitoPrever = !!progresso[`${moduloAtual.id}-prever`];
              return (
                <>
                  <button
                    type="button"
                    className={`licao-item${totalPr > 0 && feitasPr === totalPr ? ' feita' : ''}`}
                    onClick={() => {
                      setVista('pratica');
                      window.scrollTo({ top: 0, behavior: 'auto' });
                    }}
                  >
                    <span className="licao-numero">{totalPr > 0 && feitasPr === totalPr ? '✓' : 'P'}</span>
                    <span className="licao-texto">
                      <strong>Prática rápida</strong>
                      <small>{totalPr > 0 ? `${feitasPr}/${totalPr} exercícios de revisão` : 'exercícios de revisão'}</small>
                    </span>
                    <span className="licao-seta">→</span>
                  </button>
                  <button
                    type="button"
                    className={`licao-item${feitoPrever ? ' feita' : ''}`}
                    onClick={() => {
                      setVista('prever');
                      window.scrollTo({ top: 0, behavior: 'auto' });
                    }}
                  >
                    <span className="licao-numero">{feitoPrever ? '✓' : 'S'}</span>
                    <span className="licao-texto">
                      <strong>Prever a saída</strong>
                      <small>{feitoPrever ? 'concluído · refazer quando quiser' : 'leia o código e preveja a saída'}</small>
                    </span>
                    <span className="licao-seta">→</span>
                  </button>
                </>
              );
            })()}
            {(() => {
              const ls = licoesDe(moduloAtual.id);
              const liberado = ls.length > 0 && ls.every((l) => progresso[l.id]);
              const feitoQuiz = !!progresso[`${moduloAtual.id}-quiz`];
              return (
                <button
                  type="button"
                  className={`licao-item quiz-item${feitoQuiz ? ' feita' : ''}`}
                  disabled={!liberado}
                  onClick={() => {
                    setVista('quiz');
                    window.scrollTo({ top: 0, behavior: 'auto' });
                  }}
                >
                  <span className="licao-numero">{feitoQuiz ? '✓' : 'Q'}</span>
                  <span className="licao-texto">
                    <strong>Quiz do módulo</strong>
                    <small>{feitoQuiz ? 'concluído · refazer quando quiser' : liberado ? `${QUIZ[moduloAtual.id]?.length ?? 0} perguntas · acerte dois terços para passar` : 'libera quando terminar todas as lições'}</small>
                  </span>
                  <span className="licao-seta">{liberado ? '→' : <Icone nome="lock" />}</span>
                </button>
              );
            })()}
          </div>

          <div className="licao-grade">
            <div className="licao-principal">
              {liberouBigProject ? (
            <>
<h2 style={{ marginTop: '0.4rem' }}>Editor</h2>
          <Suspense fallback={<div className="editor-caixa editor-carregando">Carregando editor…</div>}><EditorCodigo codigo={codigo} aoMudar={aoMudarCodigo} onRodar={() => void rodarComo(entradaTexto)} executando={executando} /></Suspense>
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
            professor da sua turma. O Big Project é um programa novo, diferente do código das
            lições: siga o formato da Verificação automática abaixo.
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
          {['m07', 'm08', 'm09', 'm10', 'm11', 'm12'].includes(moduloAtual.id) && (
            <div className="campo">
              <label htmlFor="zip-projeto"> Zip do projeto (VS Code): anexa ao salvar/enviar</label>
              <input
                id="zip-projeto"
                type="file"
                accept=".zip"
                onChange={(e) => void aoEscolherZip(e)}
              />
              {arquivoZip && (
                <small className="muted">
                  {arquivoZip.name} ({Math.max(1, Math.round(arquivoZip.size / 1024))} KB)
                </small>
              )}
              {validacaoZip && (
                <p className={zipValido ? 'ok-msg' : 'erro-form'} style={{ marginTop: '0.4rem' }}>
                  {validacaoZip}
                </p>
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
            <button
              type="button"
              className="btn btn-primario"
              disabled={!podeConcluirModulo}
              title={podeConcluirModulo ? 'Concluir módulo' : 'Termine as lições e passe na verificação automática do Big Project'}
              onClick={() => void concluirModulo()}
            >
              <Icone nome="check" /> Concluir módulo
            </button>
          </div>
          {!podeConcluirModulo && !moduloFeito(progresso, moduloAtual.id) && (
            <p className="muted">
              Para concluir: termine todas as lições e passe na verificação automática do Big Project (ou envie o projeto).
            </p>
          )}
          {msgProjeto && <p aria-live="polite">{msgProjeto}</p>}
            </>
          ) : (
            <section className="cartao-desafio bigproject-bloqueado">
              <div className="desafio-topo">
                <div>
                  <h2><Icone nome="lock" /> Big Project bloqueado</h2>
                  <p>
                    O editor do módulo, o desafio final e o envio do projeto liberam quando você terminar a última lição
                    {proximaLicaoModulo ? ` (continua na lição ${proximaLicaoModulo.indice + 1} de ${licoesDe(moduloAtual.id).length})` : ''}.
                    Sem pressa: um passo de cada vez.
                  </p>
                </div>
                <PetSvg config={petConfig} humor="pensando" className="pet-desafio" />
              </div>
              {proximaLicaoModulo && moduloAtual && (
                <button type="button" className="btn btn-primario" onClick={() => abrirLicao(moduloAtual, proximaLicaoModulo.indice)}>
                  Continuar lição {proximaLicaoModulo.indice + 1} →
                </button>
              )}
            </section>
          )}
            </div>

            <aside className="licao-lateral">

              {liberouBigProject && moduloAtual.desafio && (
                <section className="cartao-desafio">
                  <div className="desafio-topo"><div><h2><Icone nome="target" /> Desafio do módulo</h2>
                  <p>{partesRicas(moduloAtual.desafio.enunciado)}</p></div><span key={puloDesafio} className={puloDesafio ? 'pet-pulo-wrap' : undefined}><PetSvg config={petConfig} humor={humorDesafioPet} olhar={estagioDesafio ? { dx: 4, dy: 2 } : undefined} className="pet-desafio" /></span></div>
                  {desafioStatus === 'passou' && <p className="ok-msg">✓ Desafio cumprido! Pode concluir o módulo.</p>}
                  {desafioStatus === 'falhou' && (
                    <p className="erro-form">Ainda não: compare a saída abaixo com o enunciado e tente de novo.</p>
                  )}
                  {avisoDesafio && <p className="erro-form">{avisoDesafio}</p>}
                  {desafioStatus !== 'passou' && (
                    <div className="dicas-caixa">
                      {dicasMostradas.map((d, i) => (
                        <p key={i} className="dica-texto" aria-live="polite">{d}</p>
                      ))}
                      {dicasMostradas.length < 3 && (
                        <button type="button" className="btn btn-mini" onClick={pedirDica}>
                          Pedir dica {dicasMostradas.length + 1}/3{dicasMostradas.length === 2 ? ' (custa 2 XP)' : ' (custa 1 XP)'}
                        </button>
                      )}
                    </div>
                  )}
                </section>
              )}
              <DiagnosticoDoModulo
                key={`diag-${moduloAtual.id}`}
                moduloId={moduloAtual.id}
                jaFeito={!!progresso[`${moduloAtual.id}-diagnostico`]}
                aoResponder={(acertos, total) => {
                  registrarEventoAluno('diagnostico', { modulo: moduloAtual.id, acertos, total });
                  if (acertos !== total) return;
                  const chave = `${moduloAtual.id}-diagnostico`;
                  if (!progresso[chave]) {
                    const novo = { ...progresso, [chave]: true };
                    setProgresso(novo);
                    registrarDataProgresso(chave);
                    if (temSupabase && alunoIdAtual) void salvarProgresso(alunoIdAtual, chave).catch(() => undefined);
                    else if (!temSupabase) salvarLS('asimov.progresso', novo);
                  }
                }}
                aoPular={() => void pularModuloPeloDiagnostico(moduloAtual.id)}
              />
              {moduloFeito(progresso, moduloAtual.id) && (
                <section className="cartao-certificado cert-modulo">
                  <div className="cert-robo" aria-hidden>
                    <RoboMarca />
                  </div>
                  <div>
                    <h2 style={{ marginTop: 0 }}><Icone nome="trophy" /> Módulo concluído!</h2>
                    <p>
                      Certificado de <strong>{nomeExibido}</strong> no módulo {moduloAtual.numero}: {moduloAtual.titulo}, em{' '}
                      {new Date().toLocaleDateString('pt-BR')}.
                    </p>
                    <button type="button" className="btn btn-primario" onClick={() => window.print()}>
                      <Icone nome="printer" /> Imprimir certificado
                    </button>
                  </div>
                </section>
              )}
            </aside>
          </div>
          <VisualizacaoDoModulo moduloId={moduloAtual.id} />
        </main>
      ) : (
        <main id="conteudo" className="pagina">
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
                  <p className="hero-xp">XP {xp} · Nível <span className={classeRank(nivel.atual.nome)}>{nivel.atual.nome}</span></p>
                  {nivel.proximo && (
                    <div className="barra-trilha pequena" aria-hidden="true">
                      <div
                        style={{
                          width: `${Math.min(100, ((xp - nivel.atual.min) / (nivel.proximo.min - nivel.atual.min)) * 100)}%`,
                        }}
                      />
                    </div>
                  )}
                  {nivel.proximo && <p className="hero-xp-sub">Faltam {nivel.restante} XP para <span className={classeRank(nivel.proximo.nome)}>{nivel.proximo.nome}</span></p>}
                  <div className="meta-diaria" aria-label="Meta diária de XP">
                    <span>
                      Meta de hoje: <strong>{xpHojeValor}/{metaDiaria} XP</strong>
                      {xpHojeValor >= metaDiaria ? ' · meta batida ✓' : ''}
                    </span>
                    <div className="barra-trilha pequena" aria-hidden="true">
                      <div style={{ width: `${Math.min(100, metaDiaria ? (xpHojeValor / metaDiaria) * 100 : 0)}%` }} />
                    </div>
                    <div className="linha-acoes meta-opcoes" role="group" aria-label="Escolher meta diária">
                      {[10, 20, 30, 50].map((m) => (
                        <button
                          key={m}
                          type="button"
                          className={`btn btn-mini btn-toggle${metaDiaria === m ? ' ativo' : ''}`}
                          aria-pressed={metaDiaria === m}
                          onClick={() => {
                            setMetaDiaria(m);
                            salvarLS('asimov.meta-diaria', m);
                            if (temSupabase && alunoIdAtual) void salvarMetaDiaria(alunoIdAtual, m);
                          }}
                        >
                          {m} XP
                        </button>
                      ))}
                    </div>
                  </div>
                  {(() => {
                    const ontem = hojeISO(new Date(Date.now() - 86400000));
                    const anteontem = hojeISO(new Date(Date.now() - 2 * 86400000));
                    const semana = chaveSemana();
                    const perdeuOntem = !diasAtividade.includes(ontem) && diasAtividade.includes(anteontem);
                    if (!perdeuOntem || reparos.includes(semana)) return null;
                    return (
                      <button
                        type="button"
                        className="btn btn-reparo"
                        onClick={() => {
                          setDiasAtividade((prev) => [...prev, ontem]);
                          const rep = [...lerLS<string[]>('asimov.dias-reparo', []), ontem];
                          salvarLS('asimov.dias-reparo', rep);
                          setReparos((prev) => [...prev, semana]);
                          salvarLS('asimov.reparos', [...reparos, semana]);
                          registrarEventoAluno('reparo', { diaPerdido: ontem });
                        }}
                      >
                        <Icone nome="flame" /> Usar reparo da semana: salvar sua sequência de {streakDias} dias
                      </button>
                    );
                  })()}
                  {proximaLicao && (
                    <button
                      type="button"
                      className="btn btn-continuar"
                      onClick={() => abrirLicao(proximaLicao.m, proximaLicao.i)}
                    >
                      <Icone nome="play" /> Continuar: {proximaLicao.m.numero} · {partesRicas(proximaLicao.l.titulo)}
                    </button>
                  )}
                  {(() => {
                    const todas = MODULOS.flatMap((m) =>
                      licoesDe(m.id).map((l, i) => ({ m, l, i })),
                    );
                    const vencidas = filaRevisaoSRS(progresso, datasRec, srsMap, todas.map((x) => x.l.id));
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
                  {!relampago && !relampagoFim && (
                    <button type="button" className="btn btn-relampago" onClick={iniciarRelampago}>
                      <Icone nome="flame" /> Desafio relâmpago: prever saídas em 60s
                    </button>
                  )}
                  {relampagoFim && <p className="ok-msg" aria-live="polite">{relampagoFim}</p>}
                  {relampago && (
                    <div className="relampago-caixa" role="group" aria-label="Desafio relâmpago">
                      <div className="relampago-topo">
                        <strong>Relâmpago: {relampago.tempoRestante}s</strong>
                        <span className="muted">Acertos: {relampago.acertos}</span>
                        <button type="button" className="btn btn-mini" onClick={() => terminarRelampago(relampago.acertos)}>Encerrar</button>
                      </div>
                      {(() => {
                        const mod = relampago.ordem[relampago.perguntaIdx];
                        const prev = PREVISOES[mod];
                        if (!prev) return null;
                        return (
                          <>
                            <pre className="codigo-projeto">{prev.codigo}</pre>
                            <div className="quiz-opcoes">
                              {prev.opcoes.map((op, i) => (
                                <button
                                  key={i}
                                  type="button"
                                  className="quiz-opcao"
                                  onClick={() => responderRelampago(i === prev.correta)}
                                >
                                  {partesRicas(op)}
                                </button>
                              ))}
                            </div>
                          </>
                        );
                      })()}
                    </div>
                  )}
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
            <PetSvg config={petConfig} humor={xpHojeValor >= metaDiaria && xpHojeValor > 0 ? 'celebrando' : streakDias >= 2 ? 'feliz' : 'normal'} olhar={olharHero} className="pet-hero anim-bob" />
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
          {!(ehProf && !ehAlunoLocal) && (
            <section className="conceitos-trilha" aria-label="Domínio por conceito">
              <h2>Seus conceitos</h2>
              <p className="muted" style={{ marginTop: 0 }}>Cada barrinha é um conceito: fechar 100% dele destrava o próximo nível de prática.</p>
              <div className="conceitos-grade">
                {masteryDoAluno(progresso, LICOES).filter((c) => c.total > 0).map((c) => (
                  <div key={`${c.moduloId}-${c.nome}`} className={`conceito-chip${c.pct === 100 ? ' fechado' : ''}`} title={`${tituloModulo(c.moduloId)}: ${c.feitas}/${c.total} lições`}>
                    <span className="conceito-nome">{c.nome}</span>
                    <span className="barra-trilha pequena conceit-barra" aria-hidden="true">
                      <span style={{ width: `${c.pct}%` }} />
                    </span>
                    <span className="conceito-pct">{c.pct}%</span>
                  </div>
                ))}
              </div>
            </section>
          )}
          <div className="grade-modulos">
            {MODULOS.map((m, idx) => {
              const feito = moduloFeito(progresso, m.id);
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
          <button type="button" className="btn btn-mini" onClick={reportarProblema}>
            Reportar problema
          </button>{' '}
          <button type="button" className="btn btn-mini" onClick={() => setVista('privacidade')}>
            Privacidade
          </button>
          {msgRelato && <p className="muted" aria-live="polite">{msgRelato}</p>}
        </footer>
      )}
    </>
  );
}
