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
  'm01-a1': 'STARTER', 'm01-a2': '# meu primeiro programa\nfalar("Oi, eu sou o Kronos")\n',
  'm01-a3': 'declarar pontos = 42\nfalar(pontos)\n',
  'm01-a4': 'falar(tipo(3.5))\nfalar(tipo("Kronos"))\n',
  'm01-a5': 'falar("Pontos: ${40 + 2}")\n',
  'm01-a6': 'declarar nome = entrada()\nfalar(nome)\n',
  'm02-a1': 'declarar pronto = verdadeiro\nfalar(pronto)\n',
  'm02-a2': 'falar(7 == 7)\n',
  'm02-a3': 'declarar bateria = 15\nse bateria < 20 entao\n  falar("VOLTE PARA A BASE")\nsenão se bateria < 50 entao\n  falar("OPERE COM CUIDADO")\nsenao\n  falar("SIGA A MISSÃO")\nfim\n', 'm02-a4': 'declarar bateria = 50\ndeclarar ligado = verdadeiro\nse bateria > 20 e ligado entao\n  falar("SIGA A MISSÃO")\nsenao\n  falar("SEGURE A POSIÇÃO")\nfim\n', 'm02-a5': 'declarar x = 0\nse x != 0 e 10 / x > 1 entao\n  falar("arriscado")\nsenao\n  falar("seguro")\nfim\n', 'm02-a6': 'declarar bateria = 80\ndeclarar dano = 90\nse bateria < 20 ou dano > 80 entao\n  falar("VOLTE PARA A BASE")\nsenao\n  falar("SIGA A MISSÃO")\nfim\n',
  'm03-a1': 'declarar l = [10, 20, 30]\nfalar(l[1])\n',
  'm03-a2': 'declarar l = [10, 20, 30]\nl.colocar(40)\nfalar(tamanho(l))\n',
  'm03-a3': 'declarar i = 1\nenquanto i <= 3 faca\n  falar(i)\n  i = i + 1\nfim\n', 'm03-a4': 'para cada n em [1, 2, 3] faca\n  falar(n * 10)\nfim\n', 'm03-a5': 'declarar leituras = [2, 5, 8, 11, 14]\ndeclarar pares = 0\npara cada l em leituras faca\n  se l % 2 == 0 entao\n    pares = pares + 1\n  fim\nfim\nfalar(pares)\n',
  'm03-a6': 'falar(tamanho(faixa(5)))\n',
  'm04-a1': 'falar("6 x 7 = ${6 * 7}")\n', 'm04-a2': 'funcao saudacao usando (nome: texto) -> texto\n  retornar "Oi, ${nome}"\nfim\nfalar(saudacao("Kronos"))\n', 'm04-a3': 'funcao ficha usando (nome: texto, ano: inteiro = 2026) -> texto\n  retornar "${nome} (${ano})"\nfim\nfalar(ficha("Kronos"))\n', 'm04-a4': 'funcao soma usando (a: inteiro, b: inteiro) -> inteiro\n  retornar a + b\nfim\nfalar(soma(20, 22))\n', 'm04-a5': 'declarar estado = "base"\nfuncao mostrar usando () -> texto\n  declarar estado = "arena"\n  retornar estado\nfim\nfalar(mostrar())\nfalar(estado)\n', 'm04-a6': 'funcao soma usando (a: inteiro, b: inteiro) -> inteiro\n  retornar a + b\nfim\nfuncao dobro usando (x: inteiro) -> inteiro\n  retornar soma(x, x)\nfim\nfalar(dobro(21))\n',
  'm05-a1': 'falar(substituir("Kronos voa", "voa", "corre"))\n', 'm05-a2': 'declarar estoque = {motor: 2, roda: 4}\nestoque["motor"] = estoque["motor"] + 1\nfalar(estoque["motor"])\n', 'm05-a3': 'declarar pilha = [1, 2, 3]\npilha.colocar(4)\nfalar(pilha.estourar())\nfalar(pilha.estourar())\n', 'm05-a4': 'de texto importar Texto\nfalar(Texto.maiusculo("oi"))\n', 'm05-a5': 'de json importar Json\ndeclarar dados = Json.analisar("{\\"bateria\\": 87}")\nfalar(dados["bateria"])\n', 'm05-a6': 'falar(regex_testar("^[0-9]+$", "21081"))\n',
  'm06-a1': 'declarar onde = "linha 3, coluna 7"\nfalar("Erro em ${onde}: Expressão inesperada")\n', 'm06-a2': 'declarar total = 20 + 22\nfalar("total=${total}")\n', 'm06-a3': 'tentar\n  declarar x = inteiro("abc")\n  falar(x)\ncapturar erro\n  falar("Tratado!")\nfim\n', 'm06-a4': 'tentar\n  declarar idade = 15\n  conferir idade >= 18 usando "Erro de Valor" detalhes "menor de idade"\n  falar("pode dirigir")\ncapturar erro\n  falar(erro.mensagem)\nfim\n', 'm06-a5': 'funcao soma usando (a: inteiro, b: inteiro) -> inteiro\n  retornar a + b\nfim\nfalar(soma(2, 2) == 4)\n',
  'm07-a1': 'classe Robo\n  construtor(esse, nome)\n    esse.nome = nome\n  fim\nfim\ndeclarar r1 = Robo("Kronos")\ndeclarar r2 = Robo("Mini")\nfalar(r2.nome)\n',
  'm07-a2': 'classe Robo\n  construtor(esse, nome, bateria)\n    esse.nome = nome\n    esse.bateria = bateria\n  fim\nfim\ndeclarar r = Robo("Kronos", 55)\nfalar(r.bateria)\n', 'm07-a3': 'classe Robo\n  construtor(esse, nome)\n    esse.nome = nome\n    esse.bateria = 100\n  fim\n  funcao gastar usando (esse, q: inteiro) -> inteiro\n    esse.bateria = esse.bateria - q\n    retornar esse.bateria\n  fim\nfim\ndeclarar r = Robo("Kronos")\nfalar(r.gastar(30))\n', 'm07-a4': 'classe Robo\n  construtor(esse, nome, bateria)\n    esse.nome = nome\n    esse.bateria = bateria\n  fim\n  funcao texto usando (esse) -> texto\n    retornar "${esse.nome}: ${esse.bateria}%"\n  fim\nfim\ndeclarar r = Robo("Kronos", 100)\nfalar(r.texto())\n', 'm07-a5': 'classe Sensor\n  funcao ler usando (esse) -> inteiro\n    retornar 42\n  fim\nfim\nclasse Robo\n  construtor(esse)\n    esse.sensor = Sensor()\n  fim\n  funcao distancia usando (esse) -> inteiro\n    retornar esse.sensor.ler()\n  fim\nfim\ndeclarar r = Robo()\nfalar(r.distancia())\n',
  'm08-a1': 'classe Robo\n  funcao mover usando (esse) -> texto\n    retornar "andando"\n  fim\nfim\nclasse RoboEletrico extende Robo\n  funcao carregar usando (esse) -> texto\n    retornar "carregando"\n  fim\nfim\ndeclarar r = RoboEletrico()\nfalar(r.carregar())\n', 'm08-a2': 'classe Robo\n  funcao mover usando (esse) -> texto\n    retornar "andando"\n  fim\nfim\nclasse RoboMecanum extende Robo\n  funcao mover usando (esse) -> texto\n    retornar "strafing"\n  fim\nfim\npara cada r em [Robo(), RoboMecanum()] faca\n  falar(r.mover())\nfim\n', 'm08-a3': 'classe Conta\n  construtor(esse, saldo)\n    esse._saldo = saldo\n  fim\n  funcao sacar usando (esse, q: inteiro) -> inteiro\n    esse._saldo = esse._saldo - q\n    retornar esse._saldo\n  fim\nfim\ndeclarar c = Conta(100)\nfalar(c.sacar(30))\n', 'm08-a4': 'classe Botao\n  funcao pressionar usando (esse) -> texto\n    retornar "pressionado"\n  fim\nfim\ndeclarar b = Botao()\nfalar(b.pressionar())\n',
  'm09-a1': 'falar("extensão Nebula ativa")\n', 'm09-a2': '# app.neb: ponto de entrada do projeto\nfalar("app.neb rodando")\n', 'm09-a3': 'falar("formatado!")\n', 'm09-a4': 'de texto importar Texto\nfalar(Texto.maiusculo("oi"))\n', 'm09-a5': 'tentar\n  falar(ler_arquivo("dados.txt"))\ncapturar erro\n  falar("sem arquivo no browser")\nfim\n', 'm09-a6': 'falar("projeto zipado: asimov-m08.zip")\n',
  'm10-a1': 'declarar passos = 0\ndeclarar i = 0\nenquanto i < 100 faca\n  passos = passos + 1\n  i = i + 1\nfim\nfalar(passos)\n', 'm10-a2': 'funcao buscar usando (lista: lista, alvo: inteiro) -> inteiro\n  declarar i = 0\n  enquanto i < tamanho(lista) faca\n    se lista[i] == alvo entao\n      retornar i\n    fim\n    i = i + 1\n  fim\n  retornar -1\nfim\nfalar(buscar([7, 3, 9], 9))\n', 'm10-a3': 'declarar l = [5, 2, 9, 1, 7]\ndeclarar n = tamanho(l)\ndeclarar i = 0\nenquanto i < n faca\n  declarar menor = i\n  declarar j = i + 1\n  enquanto j < n faca\n    se l[j] < l[menor] entao\n      menor = j\n    fim\n    j = j + 1\n  fim\n  declarar temp = l[i]\n  l[i] = l[menor]\n  l[menor] = temp\n  i = i + 1\nfim\nfalar(l)\n', 'm10-a4': 'funcao fatorial usando (n: inteiro) -> inteiro\n  se n <= 1 entao\n    retornar 1\n  fim\n  retornar n * fatorial(n - 1)\nfim\nfalar(fatorial(5))\n', 'm10-a5': 'funcao fib usando (n: inteiro) -> inteiro\n  se n < 2 entao\n    retornar n\n  fim\n  retornar fib(n - 1) + fib(n - 2)\nfim\nfalar(fib(10))\n',
  'm11-a1': 'declarar pilha = [1, 2, 3]\npilha.colocar(4)\nfalar(pilha.estourar())\nfalar(pilha.estourar())\n', 'm11-a2': 'declarar fila = ["primeiro", "segundo", "terceiro"]\ndeclarar cabeca = 0\nfalar(fila[cabeca])\n', 'm11-a3': 'declarar grafo = {A: ["B", "C"], B: ["D"], C: ["D"], D: []}\nfalar(grafo["A"])\n', 'm11-a4': 'declarar grafo = {A: ["B", "C"], B: ["D"], C: ["D"], D: []}\ndeclarar fila = ["A"]\ndeclarar cabeca = 0\ndeclarar vistos = ["A"]\ndeclarar dist = 0\ndeclarar achou = falso\nenquanto cabeca < tamanho(fila) e nao achou faca\n  declarar nivel = tamanho(fila) - cabeca\n  declarar i2 = 0\n  enquanto i2 < nivel faca\n    declarar atual = fila[cabeca]\n    cabeca = cabeca + 1\n    se atual == "D" entao\n      achou = verdadeiro\n    fim\n    para cada v em grafo[atual] faca\n      se nao vistos.contem(v) entao\n        vistos.colocar(v)\n        fila.colocar(v)\n      fim\n    fim\n    i2 = i2 + 1\n  fim\n  se nao achou entao\n    dist = dist + 1\n  fim\nfim\nfalar(dist)\n', 'm11-a5': 'declarar custos = [5, 1, 4]\ndeclarar menor = custos[0]\npara cada c em custos faca\n  se c < menor entao\n    menor = c\n  fim\nfim\nfalar(menor)\n',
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
