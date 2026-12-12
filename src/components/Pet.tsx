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

function asterisco(cx: number, cy: number, cor: string) {
  return (
    <g stroke={cor} strokeWidth="3.4" strokeLinecap="round">
      <line x1={cx - 6} y1={cy} x2={cx + 6} y2={cy} />
      <line x1={cx} y1={cy - 6} x2={cx} y2={cy + 6} />
      <line x1={cx - 4.2} y1={cy - 4.2} x2={cx + 4.2} y2={cy + 4.2} />
      <line x1={cx + 4.2} y1={cy - 4.2} x2={cx - 4.2} y2={cy + 4.2} />
    </g>
  );
}

function olhos(humor: HumorPet, cor: string) {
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
          <rect x="46" y="82" width="6" height="12" rx="3" fill={cor} />
          <rect x="72" y="82" width="6" height="12" rx="3" fill={cor} />
          <circle cx="75" cy="99" r="2.4" fill={cor} opacity="0.75" />
        </>
      );
    case 'celebrando':
      return (
        <>
          {asterisco(47, 90, cor)}
          {asterisco(73, 90, cor)}
        </>
      );
    case 'sonolento':
      return (
        <>
          <rect x="40" y="88" width="14" height="5" rx="2.5" fill={cor} />
          <rect x="66" y="88" width="14" height="5" rx="2.5" fill={cor} />
          <circle cx="47" cy="98" r="2.6" fill={cor} opacity="0.75" />
          <circle cx="73" cy="98" r="2.6" fill={cor} opacity="0.75" />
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

function acessorio(id: AcessorioPet, corAcess: string, humor: HumorPet = 'normal') {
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
    case 'oculos': {
      // Hastes acompanham o lado do olhar: centro sobe para fora, pensando
      // levanta mais o lado do olhar, sonolento derruba as duas.
      const hastes: Record<HumorPet, { e: [number, number, number, number]; d: [number, number, number, number] }> = {
        normal: { e: [35, 82, 21, 70], d: [85, 82, 99, 70] },
        feliz: { e: [35, 82, 21, 70], d: [85, 82, 99, 70] },
        pensando: { e: [35, 84, 20, 76], d: [85, 80, 101, 62] },
        celebrando: { e: [35, 82, 21, 70], d: [85, 82, 99, 70] },
        sonolento: { e: [35, 90, 21, 97], d: [85, 90, 99, 97] },
        ops: { e: [35, 82, 21, 70], d: [85, 82, 99, 70] },
      };
      const h = hastes[humor];
      return (
        <>
          <circle cx="46" cy="88" r="13" fill="none" stroke="#171020" strokeWidth="3.5" />
          <circle cx="74" cy="88" r="13" fill="none" stroke="#171020" strokeWidth="3.5" />
          <path d="M59 86h2" stroke="#171020" strokeWidth="3.5" strokeLinecap="round" />
          <line x1={h.e[0]} y1={h.e[1]} x2={h.e[2]} y2={h.e[3]} stroke="#171020" strokeWidth="3.5" strokeLinecap="round" />
          <line x1={h.d[0]} y1={h.d[1]} x2={h.d[2]} y2={h.d[3]} stroke="#171020" strokeWidth="3.5" strokeLinecap="round" />
        </>
      );
    }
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

const CENTRO_FORMA: Record<FormaPet, { dx: number; dy: number }> = {
  gota: { dx: 0, dy: 0 },
  triangulo: { dx: 0, dy: 3 },
  nuvem: { dx: -13, dy: -16 },
  bolinha: { dx: 0, dy: -18 },
  pill: { dx: 0, dy: -20 },
  flor: { dx: -3, dy: -12 },
};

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
  const { dx, dy } = CENTRO_FORMA[config.forma];
  return (
    <svg viewBox="0 0 120 140" className={className} aria-hidden="true">
      <g transform={`translate(${dx} ${dy})`}>
        {corpo(config.forma, hex)}
        {config.acessorio !== 'oculos' && acessorio(config.acessorio, corAcess, humor)}
        {olhos(humor, corOlho)}
        {config.acessorio === 'oculos' && acessorio('oculos', corAcess, humor)}
      </g>
    </svg>
  );
}
