// Pet do aluno: criaturinha de formas simples com olhinhos (estilo "dots").
// A expressão muda por contexto (humor) e o visual é customizável na aba Meu pet.

import { useEffect, useId, useState } from 'react';

export type HumorPet = 'normal' | 'feliz' | 'pensando' | 'celebrando' | 'sonolento' | 'ops' | 'incomodado';
export type FormaPet = 'gota' | 'triangulo' | 'nuvem' | 'bolinha' | 'pill' | 'flor' | 'losango' | 'raio' | 'coracao';
export type AcessorioPet =
  | 'nenhum'
  | 'estrela'
  | 'coracao'
  | 'oculos'
  | 'chapeu'
  | 'florzinha'
  | 'coroa'
  | 'fones'
  | 'lacinho'
  | 'livrinho'
  | 'chave'
  | 'caneca'
  | 'bruxo'
  | 'cromaticos'
  | 'radical'
  | 'estrela-grande'
  | 'trofeu';

export interface PetConfig {
  nome: string;
  forma: FormaPet;
  cor: string;
  acessorio: AcessorioPet;
}

export const PET_PADRAO: PetConfig = { nome: 'Pixel', forma: 'triangulo', cor: 'roxo', acessorio: 'nenhum' };

export const FORMAS_PET: { id: FormaPet; label: string }[] = [
  { id: 'gota', label: 'Gota' },
  { id: 'triangulo', label: 'Triângulo' },
  { id: 'nuvem', label: 'Nuvem' },
  { id: 'bolinha', label: 'Bolinha' },
  { id: 'pill', label: 'Pill' },
  { id: 'flor', label: 'Flor' },
  { id: 'losango', label: 'Losango' },
  { id: 'raio', label: 'Raio' },
  { id: 'coracao', label: 'Coração' },
];

export const CORES_PET: { id: string; label: string; hex: string }[] = [
  { id: 'roxo', label: 'Roxo Asimov', hex: '#662d91' },
  { id: 'lilas', label: 'Lilás', hex: '#9a6bc9' },
  { id: 'lavanda', label: 'Lavanda', hex: '#e1d0f3' },
  { id: 'preto', label: 'Preto tinta', hex: '#171020' },
  { id: 'branco', label: 'Branco', hex: '#ffffff' },
  { id: 'cinza', label: 'Cinza', hex: '#8f8a99' },
  { id: 'rosa', label: 'Rosa chiclete', hex: '#e7549b' },
  { id: 'azul', label: 'Azul pensado', hex: '#3b82c4' },
  { id: 'verde', label: 'Verde menta', hex: '#2fa866' },
  { id: 'laranja', label: 'Laranja sol', hex: '#e8791d' },
  { id: 'dourado', label: 'Dourado campeão', hex: '#e3a008' },
];

export const ACESSORIOS_PET: { id: AcessorioPet; label: string }[] = [
  { id: 'nenhum', label: 'Nenhum' },
  { id: 'coracao', label: 'Coração' },
  { id: 'oculos', label: 'Óculos' },
  { id: 'lacinho', label: 'Lacinho' },
  { id: 'estrela', label: 'Estrela' },
  { id: 'livrinho', label: 'Livrinho' },
  { id: 'florzinha', label: 'Florzinha' },
  { id: 'chave', label: 'Chave de boca' },
  { id: 'chapeu', label: 'Chapeuzinho' },
  { id: 'fones', label: 'Fones' },
  { id: 'caneca', label: 'Caneca' },
  { id: 'bruxo', label: 'Chapéu de bruxo' },
  { id: 'cromaticos', label: 'Óculos cromáticos' },
  { id: 'radical', label: 'Radical' },
  { id: 'estrela-grande', label: 'Estrela grande' },
  { id: 'trofeu', label: 'Troféu' },
  { id: 'coroa', label: 'Coroa daora' },
];

function ehClara(hex: string): boolean {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 150;
}

function corpo(forma: FormaPet, cor: string) {
  switch (forma) {
    case 'gota':
      return <path d="M60 14 C60 14 26 56 26 86 a34 34 0 0 0 68 0 C94 56 60 14 60 14 Z" fill={cor} />;
    case 'triangulo':
      return <path d="M60 22 L104 104 Q107 112 98 112 H22 Q13 112 16 104 Z" fill={cor} />;
    case 'nuvem':
      return (
        <>
          <circle cx="48" cy="88" r="20" fill={cor} />
          <circle cx="72" cy="70" r="26" fill={cor} />
          <circle cx="98" cy="86" r="20" fill={cor} />
          <circle cx="84" cy="104" r="24" fill={cor} />
          <circle cx="58" cy="106" r="18" fill={cor} />
        </>
      );
    case 'pill':
      return <rect x="20" y="64" width="80" height="52" rx="26" fill={cor} />;
    case 'losango':
      return <path d="M60 14 Q64 14 68 22 L100 66 Q104 74 96 78 L68 112 Q60 120 52 112 L24 78 Q16 74 20 66 L52 22 Q56 14 60 14 Z" fill={cor} />;
    case 'raio':
      return <path d="M68 10 L26 76 Q22 84 30 84 L50 84 L40 118 Q38 126 46 120 L94 54 Q98 46 88 46 L66 46 Z" fill={cor} />;
    case 'coracao':
      return (
        <path
          d="M60 112 C18 80 14 46 36 30 C48 21 60 30 60 44 C60 30 72 21 84 30 C106 46 102 80 60 112 Z"
          fill={cor}
        />
      );
    case 'flor':
      return (
        <>
          <circle cx="60" cy="60" r="20" fill={cor} />
          <circle cx="86" cy="78" r="18" fill={cor} />
          <circle cx="78" cy="104" r="20" fill={cor} />
          <circle cx="50" cy="106" r="18" fill={cor} />
          <circle cx="38" cy="82" r="16" fill={cor} />
        </>
      );
    default:
      return <circle cx="60" cy="88" r="42" fill={cor} />;
  }
}

function estrela(cx: number, cy: number, r: number, cor: string) {
  const i = r * 0.38;
  return (
    <path
      d={`M${cx} ${cy - r} L${cx + i} ${cy - i} L${cx + r} ${cy} L${cx + i} ${cy + i} L${cx} ${cy + r} L${cx - i} ${cy + i} L${cx - r} ${cy} L${cx - i} ${cy - i} Z`}
      fill={cor}
    />
  );
}

function olhos(humor: HumorPet, cor: string, piscando = false) {
  if (piscando && (humor === 'normal' || humor === 'feliz' || humor === 'pensando' || humor === 'incomodado')) {
    return (
      <>
        <path d="M40 88q7 8 14 0" fill="none" stroke={cor} strokeWidth="4.5" strokeLinecap="round" />
        <path d="M66 88q7 8 14 0" fill="none" stroke={cor} strokeWidth="4.5" strokeLinecap="round" />
      </>
    );
  }
  switch (humor) {
    case 'feliz':
      return (
        <>
          <path d="M41 94q6-9 12 0" fill="none" stroke={cor} strokeWidth="4.5" strokeLinecap="round" />
          <path d="M67 94q6-9 12 0" fill="none" stroke={cor} strokeWidth="4.5" strokeLinecap="round" />
        </>
      );
    case 'pensando':
      return (
        <>
          <rect x="41" y="76" width="10" height="15" rx="5" fill={cor} />
          <rect x="69" y="76" width="10" height="15" rx="5" fill={cor} />
          <circle cx="90" cy="72" r="3" fill={cor} />
          <circle cx="98" cy="63" r="2" fill={cor} opacity="0.7" />
        </>
      );
    case 'celebrando':
      return (
        <>
          {estrela(47, 90, 11, cor)}
          {estrela(73, 90, 11, cor)}
          {estrela(99, 62, 5, cor)}
          {estrela(21, 62, 4, cor)}
        </>
      );
    case 'sonolento':
      return (
        <>
          <path d="M40 88q7 8 14 0" fill="none" stroke={cor} strokeWidth="4.5" strokeLinecap="round" />
          <path d="M66 88q7 8 14 0" fill="none" stroke={cor} strokeWidth="4.5" strokeLinecap="round" />
          <text x="88" y="66" fontSize="10" fontWeight="900" fill={cor} className="pet-zzz">z</text>
          <text x="97" y="54" fontSize="13" fontWeight="900" fill={cor} className="pet-zzz">z</text>
          <text x="107" y="40" fontSize="16" fontWeight="900" fill={cor} className="pet-zzz">Z</text>
        </>
      );
    case 'incomodado':
      return (
        <>
          <rect x="40" y="88" width="14" height="5" rx="2.5" fill={cor} />
          <rect x="66" y="88" width="14" height="5" rx="2.5" fill={cor} />
          <circle cx="47" cy="99" r="2.6" fill={cor} opacity="0.8" />
          <circle cx="73" cy="99" r="2.6" fill={cor} opacity="0.8" />
        </>
      );
    case 'ops':
      return (
        <>
          <path d="M42 82h12v5h-4.5v11h-3V87H42z" fill={cor} />
          <path d="M66 82h12v5h-4.5v11h-3V87H66z" fill={cor} />
        </>
      );
    default:
      return (
        <>
          <rect x="41" y="78" width="10" height="18" rx="5" fill={cor} />
          <rect x="69" y="78" width="10" height="18" rx="5" fill={cor} />
        </>
      );
  }
}

function acessorio(id: AcessorioPet, corAcess: string, gradId = 'grad-cromatico') {
  switch (id) {
    case 'estrela':
      return estrela(90, 34, 12, corAcess);
    case 'coracao':
      return (
        <path
          d="M92 126c-8-6-11.5-9.8-11.5-14.5a6 6 0 0 1 11.5-3.4A6 6 0 0 1 103.5 111.5c0 4.7-3.5 8.5-11.5 14.5z"
          fill={corAcess}
        />
      );
    case 'oculos':
      return (
        <>
          <circle cx="46" cy="88" r="13" fill="none" stroke="#171020" strokeWidth="3.5" />
          <circle cx="74" cy="88" r="13" fill="none" stroke="#171020" strokeWidth="3.5" />
          <path d="M59 86h2" stroke="#171020" strokeWidth="3.5" strokeLinecap="round" />
        </>
      );
    case 'chapeu':
      return (
        <>
          <path d="M40 52a20 16 0 0 1 40 0 Z" fill={corAcess} />
          <rect x="34" y="50" width="52" height="7" rx="3.5" fill={corAcess} />
        </>
      );
    case 'fones':
      return (
        <>
          <path d="M28 82a32 32 0 0 1 64 0" fill="none" stroke={corAcess} strokeWidth="7" strokeLinecap="round" />
          <rect x="20" y="76" width="13" height="22" rx="6.5" fill={corAcess} />
          <rect x="87" y="76" width="13" height="22" rx="6.5" fill={corAcess} />
        </>
      );
    case 'coroa':
      return (
        <g transform="translate(60 38) scale(0.78) translate(-60 -30)">
          <path d="M36 38 L42 16 L55 30 L60 12 L65 30 L78 16 L84 38 Z" fill="#f59e0b" stroke="#92400e" strokeWidth="2" strokeLinejoin="round" />
          <rect x="36" y="38" width="48" height="8" rx="3" fill="#fbbf24" stroke="#92400e" strokeWidth="2" />
          <circle cx="60" cy="42" r="2.6" fill="#662d91" />
        </g>
      );
    case 'lacinho':
      return (
        <g fill={corAcess}>
          <path d="M88 36 L73 27 Q69 36 73 45 Z" />
          <path d="M88 36 L103 27 Q107 36 103 45 Z" />
          <circle cx="88" cy="36" r="4.5" />
        </g>
      );
    case 'livrinho':
      return (
        <g transform="rotate(-8 86 100)">
          <rect x="76" y="88" width="20" height="25" rx="3" fill={corAcess} />
          <rect x="80" y="92" width="12" height="17" rx="2" fill="#ffffff" opacity="0.85" />
          <path d="M83 97h6M83 101h6" stroke="#171020" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      );
    case 'chave':
      return (
        <g transform="rotate(35 92 36)">
          <path fillRule="evenodd" fill={corAcess} d="M92 22a11 11 0 1 0 0.01 0Z M92 22 L102 29 L92 36 Z" />
          <rect x="88.5" y="33" width="7" height="24" rx="3.5" fill={corAcess} />
        </g>
      );
    case 'caneca':
      return (
        <>
          <rect x="76" y="80" width="20" height="23" rx="4" fill={corAcess} />
          <path d="M96 86h4a6 6 0 0 1 0 12h-4" fill="none" stroke={corAcess} strokeWidth="3.5" />
          <ellipse cx="86" cy="81" rx="9" ry="2.6" fill="#171020" opacity="0.75" />
        </>
      );
    case 'bruxo':
      return (
        <>
          <path d="M60 2 C68 8 70 16 66 24 L76 40 Q60 32 44 40 Z" fill={corAcess} />
          <ellipse cx="60" cy="43" rx="34" ry="7" fill={corAcess} />
          <rect x="47" y="33" width="26" height="5" rx="2.5" fill="#f59e0b" />
        </>
      );
    case 'cromaticos':
      return (
        <>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f472b6" />
              <stop offset="0.5" stopColor="#38bdf8" />
              <stop offset="1" stopColor="#facc15" />
            </linearGradient>
          </defs>
          <circle cx="46" cy="88" r="13" fill={`url(#${gradId})`} fillOpacity="0.45" stroke="#171020" strokeWidth="3.5" />
          <circle cx="74" cy="88" r="13" fill={`url(#${gradId})`} fillOpacity="0.45" stroke="#171020" strokeWidth="3.5" />
          <path d="M59 86h2" stroke="#171020" strokeWidth="3.5" strokeLinecap="round" />
        </>
      );
    case 'radical':
      return (
        <>
          <path d="M28 64a32 27 0 0 1 64 0Z" fill={corAcess} />
          <path d="M84 60q16 2 20 10-10 4-22 1Z" fill={corAcess} />
          <rect x="33" y="79" width="23" height="16" rx="6" fill="#171020" fillOpacity="0.5" stroke="#171020" strokeOpacity="0.8" strokeWidth="3" />
          <rect x="64" y="79" width="23" height="16" rx="6" fill="#171020" fillOpacity="0.5" stroke="#171020" strokeOpacity="0.8" strokeWidth="3" />
          <path d="M56 85h8" stroke="#171020" strokeWidth="3.5" strokeLinecap="round" />
        </>
      );
    case 'estrela-grande': {
      const pts = Array.from({ length: 12 }, (_, i) => {
        const a = (Math.PI / 6) * i - Math.PI / 2;
        const r = i % 2 === 0 ? 16 : 7.5;
        return `${(90 + r * Math.cos(a)).toFixed(1)},${(30 + r * Math.sin(a)).toFixed(1)}`;
      }).join(' ');
      return <polygon points={pts} fill="#facc15" stroke="#92400e" strokeWidth="1.8" strokeLinejoin="round" />;
    }
    case 'trofeu':
      return (
        <g transform="translate(88 44) scale(0.72) translate(-88 -44)">
          <path d="M76 26h24v12a12 12 0 0 1-24 0Z" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
          <path d="M76 30h-6a6 6 0 0 0 6 10M100 30h6a6 6 0 0 1-6 10" fill="none" stroke="#92400e" strokeWidth="2.5" />
          <rect x="85" y="48" width="6" height="8" fill="#f59e0b" stroke="#92400e" strokeWidth="1.6" />
          <rect x="79" y="56" width="18" height="5" rx="2" fill="#fbbf24" stroke="#92400e" strokeWidth="1.6" />
        </g>
      );
    case 'florzinha':
      return (
        <>
          {[0, 72, 144, 216, 288].map((a) => {
            const rad = (a * Math.PI) / 180;
            return (
              <circle
                key={a}
                cx={88 + 8 * Math.cos(rad)}
                cy={36 + 8 * Math.sin(rad)}
                r="6"
                fill={corAcess}
              />
            );
          })}
          <circle cx="88" cy="36" r="4" fill="#ffffff" />
        </>
      );
    default:
      return null;
  }
}

const CENTRO_FORMA: Record<FormaPet, { dx: number; dy: number }> = {
  gota: { dx: 0, dy: 0 },
  triangulo: { dx: 0, dy: 3 },
  nuvem: { dx: -13, dy: -16 },
  bolinha: { dx: 0, dy: -18 },
  pill: { dx: 0, dy: -20 },
  flor: { dx: -3, dy: -12 },
  losango: { dx: 0, dy: -6 },
  raio: { dx: -2, dy: -6 },
  coracao: { dx: 0, dy: 4 },
};

const CENTRO_ESCALA: Record<FormaPet, [number, number]> = {
  gota: [60, 70],
  triangulo: [60, 67],
  nuvem: [73, 86],
  bolinha: [60, 88],
  pill: [60, 90],
  flor: [63, 82],
  losango: [60, 68],
  raio: [60, 64],
  coracao: [60, 66],
};

/** Ajuste fino dos olhos por forma: deslocamento e escala em torno do centro dos olhos (60, 88). */
const OLHO_FORMA: Record<FormaPet, { dx: number; dy: number; s: number }> = {
  gota: { dx: 0, dy: 0, s: 1 },
  triangulo: { dx: 0, dy: 2, s: 1 },
  nuvem: { dx: -8, dy: -10, s: 0.92 },
  bolinha: { dx: 0, dy: -4, s: 1 },
  pill: { dx: 0, dy: -6, s: 0.95 },
  flor: { dx: -3, dy: -8, s: 0.92 },
  losango: { dx: 0, dy: -4, s: 0.82 },
  raio: { dx: -8, dy: -18, s: 0.75 },
  coracao: { dx: 0, dy: -14, s: 0.85 },
};

export function PetSvg({
  config,
  humor = 'normal',
  olhar,
  className,
}: {
  config: PetConfig;
  humor?: HumorPet;
  olhar?: { dx: number; dy: number };
  className?: string;
}) {
  const hex = CORES_PET.find((c) => c.id === config.cor)?.hex ?? '#662d91';
  const clara = ehClara(hex);
  const corOlho = clara ? '#171020' : '#ffffff';
  const corAcess = clara ? '#662d91' : '#e1d0f3';
  const gradId = `grad-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  // Piscadinhas aleatórias nos humores de olho aberto (dormindo/celebrando ficam de fora).
  const [piscando, setPiscando] = useState(false);
  const piscavel = humor === 'normal' || humor === 'feliz' || humor === 'pensando' || humor === 'incomodado';
  useEffect(() => {
    if (!piscavel) return;
    let vivo = true;
    let t1: ReturnType<typeof setTimeout>;
    let t2: ReturnType<typeof setTimeout>;
    const agendar = () => {
      t1 = setTimeout(() => {
        if (!vivo) return;
        setPiscando(true);
        t2 = setTimeout(() => {
          if (!vivo) return;
          setPiscando(false);
          agendar();
        }, 150);
      }, 2200 + Math.random() * 2800);
    };
    agendar();
    return () => {
      vivo = false;
      clearTimeout(t1);
      clearTimeout(t2);
      setPiscando(false);
    };
  }, [piscavel]);
  const { dx, dy } = CENTRO_FORMA[config.forma];
  const [ecx, ecy] = CENTRO_ESCALA[config.forma];
  const classeFinal = [
    className ?? '',
    humor === 'celebrando' ? 'pet-celebrando-anim' : '',
    humor === 'sonolento' ? 'pet-sonolento-anim' : '',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <svg viewBox="0 0 120 140" className={classeFinal} aria-hidden="true">
      <g transform={`translate(${dx} ${dy})`}>
        {/* Contorno (halo): cópia escalada atrás para a silhueta não sumir
            quando a cor do pet coincide com o fundo (ex.: roxo no login). */}
        <g transform={`translate(${ecx} ${ecy}) scale(1.07) translate(${-ecx} ${-ecy})`} aria-hidden="true">
          {corpo(config.forma, '#171020')}
        </g>
        {corpo(config.forma, hex)}
        {!['oculos', 'cromaticos', 'radical'].includes(config.acessorio) && acessorio(config.acessorio, corAcess, gradId)}
        <g
          style={
            olhar && humor !== 'sonolento'
              ? { transform: `translate(${olhar.dx}px, ${olhar.dy}px)`, transition: 'transform 120ms ease-out' }
              : undefined
          }
        >
          <g
            transform={`translate(${60 + OLHO_FORMA[config.forma].dx} ${88 + OLHO_FORMA[config.forma].dy}) scale(${OLHO_FORMA[config.forma].s}) translate(-60 -88)`}
          >
            {olhos(humor, corOlho, piscando)}
            {['oculos', 'cromaticos', 'radical'].includes(config.acessorio) && acessorio(config.acessorio, corAcess, gradId)}
          </g>
        </g>
      </g>
    </svg>
  );
}
