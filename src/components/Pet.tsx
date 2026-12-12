// Pet do aluno: criaturinha de formas simples com olhinhos (estilo "dots").
// A expressão muda por contexto (humor) e o visual é customizável na aba Meu pet.

export type HumorPet = 'normal' | 'feliz' | 'pensando' | 'celebrando' | 'sonolento' | 'ops';
export type FormaPet = 'gota' | 'triangulo' | 'nuvem' | 'bolinha' | 'pill' | 'flor';
export type AcessorioPet = 'nenhum' | 'estrela' | 'coracao' | 'oculos' | 'chapeu' | 'florzinha';

export interface PetConfig {
  nome: string;
  forma: FormaPet;
  cor: string;
  acessorio: AcessorioPet;
}

export const PET_PADRAO: PetConfig = { nome: 'Pixel', forma: 'triangulo', cor: 'roxo', acessorio: 'estrela' };

export const FORMAS_PET: { id: FormaPet; label: string }[] = [
  { id: 'gota', label: 'Gota' },
  { id: 'triangulo', label: 'Triângulo' },
  { id: 'nuvem', label: 'Nuvem' },
  { id: 'bolinha', label: 'Bolinha' },
  { id: 'pill', label: 'Pill' },
  { id: 'flor', label: 'Flor' },
];

export const CORES_PET: { id: string; label: string; hex: string }[] = [
  { id: 'roxo', label: 'Roxo Asimov', hex: '#662d91' },
  { id: 'lilas', label: 'Lilás', hex: '#9a6bc9' },
  { id: 'lavanda', label: 'Lavanda', hex: '#e1d0f3' },
  { id: 'preto', label: 'Preto tinta', hex: '#171020' },
  { id: 'branco', label: 'Branco', hex: '#ffffff' },
  { id: 'cinza', label: 'Cinza', hex: '#8f8a99' },
];

export const ACESSORIOS_PET: { id: AcessorioPet; label: string }[] = [
  { id: 'nenhum', label: 'Nenhum' },
  { id: 'estrela', label: 'Estrela' },
  { id: 'coracao', label: 'Coração' },
  { id: 'oculos', label: 'Óculos' },
  { id: 'chapeu', label: 'Chapeuzinho' },
  { id: 'florzinha', label: 'Florzinha' },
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

function olhos(humor: HumorPet, cor: string) {
  switch (humor) {
    case 'feliz':
      return (
        <>
          <path d="M41 92q6-8 12 0" fill="none" stroke={cor} strokeWidth="4" strokeLinecap="round" />
          <path d="M67 92q6-8 12 0" fill="none" stroke={cor} strokeWidth="4" strokeLinecap="round" />
          <path d="M53 106q7 6 14 0" fill="none" stroke={cor} strokeWidth="3.5" strokeLinecap="round" />
        </>
      );
    case 'pensando':
      return (
        <>
          <rect x="42" y="80" width="9" height="13" rx="4.5" fill={cor} />
          <rect x="69" y="80" width="9" height="13" rx="4.5" fill={cor} />
          <path d="M54 108h12" stroke={cor} strokeWidth="3.5" strokeLinecap="round" />
        </>
      );
    case 'celebrando':
      return (
        <>
          {estrela(47, 88, 9, cor)}
          {estrela(73, 88, 9, cor)}
          <path d="M50 106q10 9 20 0" fill="none" stroke={cor} strokeWidth="4" strokeLinecap="round" />
        </>
      );
    case 'sonolento':
      return (
        <>
          <rect x="40" y="90" width="14" height="5" rx="2.5" fill={cor} />
          <rect x="66" y="90" width="14" height="5" rx="2.5" fill={cor} />
          <circle cx="86" cy="70" r="3" fill={cor} opacity="0.7" />
          <circle cx="94" cy="60" r="2.2" fill={cor} opacity="0.5" />
        </>
      );
    case 'ops':
      return (
        <>
          <rect x="41" y="78" width="10" height="18" rx="5" fill={cor} />
          <rect x="65" y="85" width="14" height="5" rx="2.5" fill={cor} transform="rotate(24 72 88)" />
          <path d="M52 110q4-4 8 0q4 4 8 0" fill="none" stroke={cor} strokeWidth="3.5" strokeLinecap="round" />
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

function acessorio(id: AcessorioPet, corAcess: string) {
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
          <path d="M59 86h2M33 84 22 78M87 84l11-6" fill="none" stroke="#171020" strokeWidth="3.5" strokeLinecap="round" />
        </>
      );
    case 'chapeu':
      return (
        <>
          <path d="M40 52a20 16 0 0 1 40 0 Z" fill={corAcess} />
          <rect x="34" y="50" width="52" height="7" rx="3.5" fill={corAcess} />
        </>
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

export function PetSvg({
  config,
  humor = 'normal',
  className,
}: {
  config: PetConfig;
  humor?: HumorPet;
  className?: string;
}) {
  const hex = CORES_PET.find((c) => c.id === config.cor)?.hex ?? '#662d91';
  const clara = ehClara(hex);
  const corOlho = clara ? '#171020' : '#ffffff';
  const corAcess = clara ? '#662d91' : '#e1d0f3';
  return (
    <svg viewBox="0 0 120 140" className={className} aria-hidden="true">
      {corpo(config.forma, hex)}
      {config.acessorio !== 'oculos' && acessorio(config.acessorio, corAcess)}
      {olhos(humor, corOlho)}
      {config.acessorio === 'oculos' && acessorio('oculos', corAcess)}
    </svg>
  );
}
