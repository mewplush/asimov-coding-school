// Teste do currículo Asimov: roda no WASM commitado (public/nebwasm) sem navegador.
// Para cada módulo M01–M11: (1) o código inicial roda sem erro;
// (2) uma solução de referência de aluno produz exatamente a saída do desafio.
// M12 é Java (VS Code/JDK) — verificado à parte, fora deste script.
// Uso: node scripts/teste-curriculo.mjs
import { readFileSync } from 'node:fs';
import init, { executar, diagnosticar } from '../public/nebwasm/nebwasm.js';

const wasmBytes = readFileSync(new URL('../public/nebwasm/nebwasm_bg.wasm', import.meta.url));
await init({ module_or_path: wasmBytes });

function rodar(codigo, entrada = '') {
  return JSON.parse(executar(codigo, entrada));
}

// Código inicial de cada módulo (espelho de src/data/trilha.ts).
const INICIAIS = {
  m01: 'declarar robo = "Kronos"\ndeclarar bateria = 87\nfalar("Robo ${robo} voando com ${bateria}% de bateria")\n',
  m02: 'declarar bateria = 15\nse bateria < 20 entao\n  falar("VOLTE PARA A BASE")\nsenao\n  falar("SIGA A MISSÃO")\nfim\n',
  m03: 'declarar leituras = [10, -3, 42, 0, 7]\ndeclarar soma = 0\npara cada l em leituras faca\n  soma = soma + l\nfim\nfalar(soma)\n',
  m04: 'funcao dobro usando (x: inteiro) -> inteiro\n  retornar x * 2\nfim\nfalar(dobro(21))\n',
  m05: 'declarar estoque = {motor: 2, roda: 4}\nestoque["motor"] = estoque["motor"] - 1\nfalar(estoque["motor"])\n',
  m06: 'tentar\n  declarar x = inteiro("abc")\n  falar(x)\ncapturar erro\n  falar("Deu ruim: ${erro.mensagem}")\nfim\n',
  m07: 'classe Robo\n  construtor(esse, nome)\n    esse.nome = nome\n    esse.bateria = 100\n  fim\n  funcao status usando (esse) -> texto\n    retornar "${esse.nome}: ${esse.bateria}%"\n  fim\nfim\ndeclarar r = Robo("Kronos")\nfalar(r.status())\n',
  m08: 'classe Robo\n  funcao mover usando (esse)\n    retornar "andando"\n  fim\nfim\nclasse RoboMecanum extende Robo\n  funcao mover usando (esse)\n    retornar "strafing"\n  fim\nfim\nfalar(RoboMecanum().mover())\n',
  m09: 'falar("rodando no VS Code!")\n',
  m10: 'declarar l = [5, 2, 9, 1, 7]\nfalar(l)\n',
  m11: 'declarar arena = [["S", "."], [".", "X"]]\nfalar(2)\n',
};

// Solução de referência (como um aluno que concluiu) + entrada/saída do desafio.
const REFERENCIAS = {
  m01: { codigo: 'declarar nome = entrada()\nfalar("Ola, ${nome}!")\n', entrada: 'Kronos\n', esperado: 'Ola, Kronos!' },
  m02: { codigo: 'declarar bateria = inteiro(entrada())\nse bateria < 20 entao\n  falar("VOLTE PARA A BASE")\nsenao\n  falar("SIGA A MISSÃO")\nfim\n', entrada: '10\n', esperado: 'VOLTE PARA A BASE' },
  m03: { codigo: 'declarar leituras = [10, -3, 42, 0, 7]\ndeclarar soma = 0\npara cada l em leituras faca\n  se l > 0 entao\n    soma = soma + l\n  fim\nfim\nfalar(soma)\n', entrada: '', esperado: '59' },
  m04: { codigo: 'funcao triplo usando (x: inteiro) -> inteiro\n  retornar x * 3\nfim\nfalar(triplo(14))\n', entrada: '', esperado: '42' },
  m05: { codigo: INICIAIS.m05, entrada: '', esperado: '1' },
  m06: { codigo: 'tentar\n  declarar x = inteiro("abc")\n  falar(x)\ncapturar erro\n  falar("Tratado!")\nfim\n', entrada: '', esperado: 'Tratado!' },
  m07: { codigo: INICIAIS.m07, entrada: '', esperado: 'Kronos: 100%' },
  m08: { codigo: INICIAIS.m08, entrada: '', esperado: 'strafing' },
  m09: { codigo: INICIAIS.m09, entrada: '', esperado: 'rodando no VS Code!' },
  m10: {
    codigo: [
      'declarar l = [5, 2, 9, 1, 7]',
      'declarar n = tamanho(l)',
      'declarar i = 0',
      'enquanto i < n faca',
      '  declarar menor = i',
      '  declarar j = i + 1',
      '  enquanto j < n faca',
      '    se l[j] < l[menor] entao',
      '      menor = j',
      '    fim',
      '    j = j + 1',
      '  fim',
      '  declarar temp = l[i]',
      '  l[i] = l[menor]',
      '  l[menor] = temp',
      '  i = i + 1',
      'fim',
      'falar(l)',
      '',
    ].join('\n'),
    entrada: '',
    esperado: '[1, 2, 5, 7, 9]',
  },
  m11: {
    codigo: 'declarar arena = [["S", "."], [".", "X"]]\ndeclarar ls = 0\ndeclarar cs = 0\ndeclarar lx = 1\ndeclarar cx = 1\nfalar(absoluto(lx - ls) + absoluto(cx - cs))\n',
    entrada: '',
    esperado: '2',
  },
};

let falhas = 0;
function verificar(nome, cond, detalhe = '') {
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${nome}${detalhe ? `  (${detalhe})` : ''}`);
  if (!cond) falhas++;
}

for (const [id, codigo] of Object.entries(INICIAIS)) {
  const r = rodar(codigo);
  verificar(`${id.toUpperCase()} código inicial roda`, !r.erro, r.erro ?? `stdout=${JSON.stringify(r.stdout.trim())}`);
  const diags = JSON.parse(diagnosticar(codigo));
  const semErros = Array.isArray(diags) && diags.length === 0;
  verificar(`${id.toUpperCase()} código inicial sem diagnósticos`, semErros, JSON.stringify(diags).slice(0, 120));
}

for (const [id, ref] of Object.entries(REFERENCIAS)) {
  const r = rodar(ref.codigo, ref.entrada);
  const ok = !r.erro && r.stdout.trim() === ref.esperado;
  verificar(`${id.toUpperCase()} desafio: referência atinge "${ref.esperado}"`, ok, `stdout=${JSON.stringify(r.stdout.trim())} erro=${JSON.stringify(r.erro)}`);
}

// Sanidade: erro limpo continua limpo (módulo 06 depende disso).
const sintaxe = rodar('falar(');
verificar('erro de sintaxe é limpo e nomeado', !!sintaxe.erro && sintaxe.erro.includes('Erro de Sintaxe'), (sintaxe.erro ?? '').split('\n')[0]);

// ---- Lições individuais (src/data/licoes.ts): starters rodam + desafios têm solução ----
const REFS_LICOES = {
  // 'STARTER' = o código inicial da lição já cumpre o desafio (lição de confirmação).
  'm01-a1': 'STARTER', 'm01-a2': 'STARTER',
  'm01-a3': 'declarar pontos = 42\nfalar(pontos)\n',
  'm01-a4': 'falar(tipo(3.5))\nfalar(tipo("Kronos"))\n',
  'm01-a5': 'falar("Pontos: ${40 + 2}")\n',
  'm01-a6': 'STARTER',
  'm02-a1': 'STARTER',
  'm02-a2': 'falar(7 == 7)\n',
  'm02-a3': 'STARTER', 'm02-a4': 'STARTER', 'm02-a5': 'STARTER', 'm02-a6': 'STARTER',
  'm03-a1': 'declarar l = [10, 20, 30]\nfalar(l[1])\n',
  'm03-a2': 'declarar l = [10, 20, 30]\nl.colocar(40)\nfalar(tamanho(l))\n',
  'm03-a3': 'STARTER', 'm03-a4': 'STARTER', 'm03-a5': 'STARTER',
  'm03-a6': 'falar(tamanho(faixa(5)))\n',
  'm04-a1': 'STARTER', 'm04-a2': 'STARTER', 'm04-a3': 'STARTER', 'm04-a4': 'STARTER', 'm04-a5': 'STARTER', 'm04-a6': 'STARTER',
  'm05-a1': 'STARTER', 'm05-a2': 'STARTER', 'm05-a3': 'STARTER', 'm05-a4': 'STARTER', 'm05-a5': 'STARTER', 'm05-a6': 'STARTER',
  'm06-a1': 'STARTER', 'm06-a2': 'STARTER', 'm06-a3': 'STARTER', 'm06-a4': 'STARTER', 'm06-a5': 'STARTER',
  'm07-a1': 'classe Robo\n  construtor(esse, nome)\n    esse.nome = nome\n  fim\nfim\ndeclarar r1 = Robo("Kronos")\ndeclarar r2 = Robo("Mini")\nfalar(r2.nome)\n',
  'm07-a2': 'STARTER', 'm07-a3': 'STARTER', 'm07-a4': 'STARTER', 'm07-a5': 'STARTER',
  'm08-a1': 'STARTER', 'm08-a2': 'STARTER', 'm08-a3': 'STARTER', 'm08-a4': 'STARTER',
  'm09-a1': 'STARTER', 'm09-a2': 'STARTER', 'm09-a3': 'STARTER', 'm09-a4': 'STARTER', 'm09-a5': 'STARTER', 'm09-a6': 'STARTER',
  'm10-a1': 'STARTER', 'm10-a2': 'STARTER', 'm10-a3': 'STARTER', 'm10-a4': 'STARTER', 'm10-a5': 'STARTER',
  'm11-a1': 'STARTER', 'm11-a2': 'STARTER', 'm11-a3': 'STARTER', 'm11-a4': 'STARTER', 'm11-a5': 'STARTER',
};

const fonteLicoes = readFileSync(new URL('../src/data/licoes.ts', import.meta.url), 'utf8');
const desescapar = (raw) => Function(`return ('${raw}');`)();
function extrairLit(corpo, campo) {
  const m = corpo.match(new RegExp(`${campo}:\\s*'((?:\\\\.|[^'\\\\])*)'`, 's'));
  return m ? desescapar(m[1]) : null;
}

const partes = fonteLicoes.split(/id: '((?:m\d+-a\d+))'/);
let totalLicoes = 0;
for (let i = 1; i < partes.length; i += 2) {
  const id = partes[i];
  const corpo = partes[i + 1] ?? '';
  totalLicoes++;
  if (id.startsWith('m12')) continue; // Java: acontece no VS Code/JDK, fora do runner.
  const codigoInicial = extrairLit(corpo, 'codigoInicial');
  if (!codigoInicial) {
    verificar(`${id} tem código inicial extraível`, false);
    continue;
  }
  const r0 = rodar(codigoInicial);
  verificar(`${id} código inicial roda`, !r0.erro, r0.erro ?? '');
  if (corpo.includes('desafio: null')) continue;
  const entrada = extrairLit(corpo, 'entrada') ?? '';
  const esperado = extrairLit(corpo, 'saidaEsperada');
  const ref = REFS_LICOES[id];
  if (!ref || !esperado) {
    verificar(`${id} tem referência de desafio no teste`, false, `ref=${typeof ref} esperado=${JSON.stringify(esperado)}`);
    continue;
  }
  const r = rodar(ref === 'STARTER' ? codigoInicial : ref, entrada);
  verificar(`${id} desafio: referência atinge ${JSON.stringify(esperado)}`, !r.erro && r.stdout.trim() === esperado.trim(), `stdout=${JSON.stringify(r.stdout.trim())} erro=${JSON.stringify(r.erro)}`);
}

console.log(falhas === 0
  ? `\nCURRÍCULO INTEIRO PASSOU (módulos M01–M11 + ${totalLicoes} lições; M12 é Java no VS Code)`
  : `\n${falhas} FALHA(S)`);
process.exit(falhas === 0 ? 0 : 1);
