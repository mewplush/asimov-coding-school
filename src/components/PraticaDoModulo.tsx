import { useMemo, useState } from 'react';
import { PRATICAS } from '../data/pratica';
import { Icone } from './Icone';

function embaralhar<T>(arr: T[], semente: number): T[] {
  const copia = [...arr];
  let s = semente * 2654435761 % 4294967296;
  const rand = () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  if (copia.join('|') === arr.join('|') && copia.length > 1) {
    [copia[0], copia[1]] = [copia[1], copia[0]];
  }
  return copia;
}

function ItemOrdenar({
  linhasCertas,
  explicacao,
  semente,
  feito,
  aoTerminar,
}: {
  linhasCertas: string[];
  explicacao: string;
  semente: number;
  feito: boolean;
  aoTerminar: () => void;
}) {
  const disponiveis = useMemo(() => embaralhar(linhasCertas, semente + 3), [linhasCertas, semente]);
  const [montadas, setMontadas] = useState<string[]>([]);
  const [veredito, setVeredito] = useState<'ok' | 'nao' | null>(null);
  const certas = montadas.join('\n') === linhasCertas.join('\n');

  function conferir() {
    if (certas) {
      setVeredito('ok');
      aoTerminar();
    } else {
      setVeredito('nao');
    }
  }

  return (
    <div className="pratica-item">
      <p className="muted" style={{ marginTop: 0 }}>{explicacao}</p>
      <div className="parsons-montado" aria-label="Linhas na sua ordem">
        {montadas.length === 0 && <span className="muted">Clique nas linhas abaixo para montar o programa…</span>}
        {montadas.map((l, i) => (
          <button
            key={`m-${i}`}
            type="button"
            className="parsons-linha montada"
            onClick={() => { setMontadas(montadas.filter((_, j) => j !== i)); setVeredito(null); }}
          >
            <code className="cod">{l}</code>
          </button>
        ))}
      </div>
      <div className="parsons-banco">
        {disponiveis
          .filter((l) => {
            const usados = montadas.filter((m) => m === l).length;
            const total = disponiveis.filter((d) => d === l).length;
            return usados < total;
          })
          .map((l, i) => (
            <button
              key={`b-${i}`}
              type="button"
              className="parsons-linha"
              disabled={feito}
              onClick={() => setMontadas([...montadas, l])}
            >
              <code className="cod">{l}</code>
            </button>
          ))}
      </div>
      <div className="linha-acoes" style={{ marginTop: '0.5rem' }}>
        <button type="button" className="btn" onClick={conferir} disabled={montadas.length !== linhasCertas.length || feito}>
          Conferir ordem
        </button>
        {veredito === 'ok' && <span className="ok-msg">Ordem certa, valeu 5 XP.</span>}
        {veredito === 'nao' && <span className="erro-form">Quase: alguma linha trocou de lugar. Tente de novo.</span>}
      </div>
    </div>
  );
}

export default function PraticaDoModulo({
  moduloId,
  progresso,
  aoConcluir,
}: {
  moduloId: string;
  progresso: Record<string, boolean>;
  aoConcluir: (indice: number) => void;
}) {
  const itens = PRATICAS[moduloId] ?? [];
  const [escolhas, setEscolhas] = useState<Record<string, number | null>>({});
  if (!itens.length) return null;

  const ROTULO: Record<string, string> = { lacuna: 'Complete a lacuna', bug: 'Corrija o bug', ordenar: 'Ordene as linhas' };

  return (
    <section className="cartao-desafio pratica" aria-label="Prática extra do módulo">
      <h2><Icone nome="target" /> Prática rápida</h2>
      <p className="muted" style={{ marginTop: 0 }}>Curta e com correção na hora. Cada acerto vale 5 XP.</p>
      {itens.map((item, idx) => {
        const chave = `${moduloId}-pr-${idx}`;
        const feito = !!progresso[chave];
        const escolha = escolhas[`${moduloId}:${idx}`] ?? null;
        const acertou = escolha !== null && item.correta !== undefined && escolha === item.correta;
        return (
          <div key={idx} className="pratica-bloco">
            <h3>
              {ROTULO[item.tipo]}: {item.titulo} {feito && <span className="selo-inline">✓ feito</span>}
            </h3>
            {item.tipo === 'ordenar' && item.linhasCertas ? (
              <ItemOrdenar
                linhasCertas={item.linhasCertas}
                explicacao={item.explicacao}
                semente={idx + moduloId.length}
                feito={feito}
                aoTerminar={() => aoConcluir(idx)}
              />
            ) : (
              <>
                {item.codigo && <pre className="codigo-projeto">{item.codigo}</pre>}
                {item.pergunta && <p><strong>{item.pergunta}</strong></p>}
                <div className="quiz-opcoes">
                  {(item.opcoes ?? []).map((op, i) => {
                    const certa = escolha !== null && item.correta === i;
                    const errada = escolha === i && item.correta !== i;
                    return (
                      <button
                        key={i}
                        type="button"
                        className={`quiz-opcao${certa ? ' certa' : ''}${errada ? ' errada' : ''}`}
                        disabled={feito && acertou}
                        onClick={() => {
                          setEscolhas((prev) => ({ ...prev, [`${moduloId}:${idx}`]: i }));
                          if (item.correta === i) aoConcluir(idx);
                        }}
                      >
                        <code className="cod">{op}</code>
                      </button>
                    );
                  })}
                </div>
                {escolhidaMsg(escolha, item.correta, item.explicacao)}
              </>
            )}
          </div>
        );
      })}
    </section>
  );
}

function escolhidaMsg(escolha: number | null, correta: number | undefined, explicacao: string) {
  if (escolha === null) return null;
  const ok = escolha === correta;
  return (
    <p className={ok ? 'ok-msg' : 'erro-form'}>
      {ok ? '✓ Isso aí, valeu 5 XP. ' : 'Não foi dessa vez. '}
      {explicacao}
    </p>
  );
}
