// Teste do currículo Asimov: roda no WASM commitado (public/nebwasm) sem navegador.
// Para cada módulo M01–M12: (1) o código inicial roda sem erro;
// (2) uma solução de referência de aluno produz exatamente a saída do desafio.
// M13–M16 são Java/FTC (VS Code/JDK) — fora do runner Nebula.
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
  m01: '# Big Project: Diário de bordo do robô\n# Escreva o programa deste módulo aqui.\n',
  m02: '# Big Project: Sistema de alerta da arena\n# Escreva o programa deste módulo aqui.\n',
  m03: '# Big Project: Extrator de telemetria\n# Escreva o programa deste módulo aqui.\n',
  m04: '# Big Project: Biblioteca de manobras\n# Escreva o programa deste módulo aqui.\n',
  m05: '# Big Project: Inventário de peças\n# Escreva o programa deste módulo aqui.\n',
  m06: '# Big Project: Validador robusto\n# Escreva o programa deste módulo aqui.\n',
  m07: '# Big Project: Kit de ferramentas do time\n# Escreva o programa deste módulo aqui.\n',
  m08: '# Big Project: Analisador de logs de partida\n# Escreva o programa deste módulo aqui.\n',
  m09: '# Big Project: Robo-objeto simulado\n# Escreva o programa deste módulo aqui.\n',
  m10: '# Big Project: Frota de robôs\n# Escreva o programa deste módulo aqui.\n',
  m11: '# Big Project: Medidor de algoritmos\n# Escreva o programa deste módulo aqui.\n',
  m12: '# Big Project: Rota autônoma\n# Escreva o programa deste módulo aqui.\n',
};

// Solução de referência (como um aluno que concluiu) + entrada/saída do desafio.
const REFERENCIAS = {
  m01: { codigo: 'declarar nome = entrada()\ndeclarar bateria = inteiro(entrada())\ndeclarar pontos = inteiro(entrada())\nfalar("Robo ${nome}: ${bateria}% de bateria, ${pontos} pontos")\n', entrada: 'Kronos\n87\n42\n', esperado: 'Robo Kronos: 87% de bateria, 42 pontos' },
  m02: { codigo: 'declarar pontos = inteiro(entrada())\nse pontos < 50 entao\n  falar("Abaixo do alvo")\nsenao se pontos < 100 entao\n  falar("Na meta")\nsenao\n  falar("Acima da meta")\nfim\n', entrada: '75\n', esperado: 'Na meta' },
  m03: { codigo: 'declarar soma = 0\ndeclarar validas = 0\npara cada i em faixa(0, 5) faca\n  declarar l = inteiro(entrada())\n  se l > 0 entao\n    soma = soma + l\n    validas = validas + 1\n  fim\nfim\nfalar("Val: ${validas}")\nfalar("Soma: ${soma}")\n', entrada: '10\n-3\n42\n0\n7\n', esperado: 'Val: 3\nSoma: 59' },
  m04: { codigo: 'funcao avancar usando (p: inteiro) -> inteiro\n  retornar p * 2\nfim\nfuncao dobro usando (x: inteiro) -> inteiro\n  retornar x * 2\nfim\ndeclarar passos = inteiro(entrada())\nfalar("Avancar: ${avancar(passos)}")\nfalar("Dobro: ${dobro(passos)}")\n', entrada: '6\n', esperado: 'Avancar: 12\nDobro: 12' },
  m05: { codigo: 'declarar estoque = {}\npara cada i em faixa(0, 2) faca\n  declarar peca = entrada()\n  declarar qtd = inteiro(entrada())\n  estoque[peca] = qtd\nfim\ndeclarar total = 0\npara cada peca em chaves(estoque) faca\n  falar("${peca}: ${estoque[peca]}")\n  total = total + estoque[peca]\nfim\nfalar("Total: ${total}")\n', entrada: 'motor\n2\nroda\n4\n', esperado: 'motor: 2\nroda: 4\nTotal: 6' },
  m06: { codigo: 'declarar codigo = entrada()\ntentar\n  conferir regex_testar("^[A-Z]{3}-[0-9]{2}$", codigo) usando "Erro de Valor" detalhes "formato ABC-12"\n  falar("Valido")\ncapturar erro\n  falar("Erro tratado: codigo invalido")\nfim\n', entrada: 'ABC-12\n', esperado: 'Valido' },
  m08: { codigo: 'de json importar Json\ndeclarar d = Json.analisar(entrada())\ndeclarar peca = entrada()\nd[peca] = d[peca] + 1\nfalar("${peca}: ${d[peca]}")\n', entrada: '{"motor": 2}\nmotor\n', esperado: 'motor: 3' },
  m09: { codigo: 'classe Robo\n  construtor(esse, nome)\n    esse.nome = nome\n    esse.bateria = 100\n  fim\n  funcao status usando (esse) -> texto\n    retornar "${esse.nome}: ${esse.bateria}%"\n  fim\nfim\npara cada i em faixa(0, 2) faca\n  declarar r = Robo(entrada())\n  falar(r.status())\nfim\n', entrada: 'Kronos\nMini\n', esperado: 'Kronos: 100%\nMini: 100%' },
  m10: { codigo: 'classe Robo\n  funcao mover usando (esse) -> texto\n    retornar "andando"\n  fim\nfim\nclasse RoboMecanum extende Robo\n  funcao mover usando (esse) -> texto\n    retornar "strafing"\n  fim\nfim\nclasse RoboTanque extende Robo\n  funcao mover usando (esse) -> texto\n    retornar "girando"\n  fim\nfim\npara cada r em [RoboMecanum(), RoboTanque()] faca\n  falar(r.mover())\nfim\n', entrada: '', esperado: 'strafing\ngirando' },
  m11: { codigo: 'declarar l = []\npara cada i em faixa(0, 5) faca\n  l.colocar(inteiro(entrada()))\nfim\ndeclarar comp = 0\ndeclarar i = 1\nenquanto i < tamanho(l) faca\n  declarar chave = l[i]\n  declarar j = i - 1\n  declarar parou = falso\n  enquanto j >= 0 e nao parou faca\n    comp = comp + 1\n    se l[j] > chave entao\n      l[j + 1] = l[j]\n      j = j - 1\n    senao\n      parou = verdadeiro\n    fim\n  fim\n  l[j + 1] = chave\n  i = i + 1\nfim\nfalar("Lista: ${l}")\nfalar("Comparacoes: ${comp}")\n', entrada: '5\n2\n9\n1\n7\n', esperado: 'Lista: [1, 2, 5, 7, 9]\nComparacoes: 7' },
  m12: { codigo: 'declarar arena = [entrada(), entrada()]\ndeclarar fila = [[0, 0]]\ndeclarar visitados = {"0,0": verdadeiro}\ndeclarar pai = {}\ndeclarar achou = falso\nenquanto tamanho(fila) > 0 e nao achou faca\n  declarar atual = estourar(fila, 0)\n  declarar l = atual[0]\n  declarar c = atual[1]\n  para cada passo em [[0, 1], [1, 0]] faca\n    declarar nl = l + passo[0]\n    declarar nc = c + passo[1]\n    declarar chave = "${nl},${nc}"\n    se nl <= 1 e nc <= 1 e nao contem(chaves(visitados), chave) entao\n      visitados[chave] = verdadeiro\n      pai[chave] = "${l},${c}"\n      se arena[nl][nc] == "X" entao\n        achou = verdadeiro\n      fim\n      fila.colocar([nl, nc])\n    fim\n  fim\nfim\ndeclarar caminho = []\ndeclarar atual2 = "1,1"\ncaminho.colocar(atual2)\npara cada i em faixa(0, 4) faca\n  se contem(chaves(pai), atual2) entao\n    atual2 = pai[atual2]\n    caminho.colocar(atual2)\n  fim\nfim\ncaminho = fatiar(caminho, 0, 3)\ncaminho.inverter()\nfalar(juntar(caminho, " -> "))\n', entrada: 'S.\n.X\n', esperado: '0,0 -> 0,1 -> 1,1' },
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
  'm01-a1': 'STARTER',
  'm01-a2': '# meu primeiro programa\nfalar("Oi, eu sou o Kronos")\n',
  'm01-a3': 'declarar pontos = 42\nfalar(pontos)\n',
  'm01-a4': 'falar(tipo(3.5))\nfalar(tipo("Kronos"))\n',
  'm01-a5': 'falar("Pontos: ${40 + 2}")\n',
  'm01-a6': 'declarar nome = entrada()\nfalar(nome)\n',
  'm01-a7': 'declarar nome = entrada()\ndeclarar bateria = inteiro(entrada())\ndeclarar pontos = inteiro(entrada())\nfalar("Robo ${nome}: ${bateria}% de bateria, ${pontos} pontos")\n',
  'm02-a1': 'declarar pronto = verdadeiro\nfalar(pronto)\n',
  'm02-a2': 'falar(7 == 7)\n',
  'm02-a3': 'declarar bateria = 15\nse bateria < 20 entao\n  falar("VOLTE PARA A BASE")\nsenão se bateria < 50 entao\n  falar("OPERE COM CUIDADO")\nsenao\n  falar("SIGA A MISSÃO")\nfim\n',
  'm02-a4': 'declarar bateria = 50\ndeclarar ligado = verdadeiro\nse bateria > 20 e ligado entao\n  falar("SIGA A MISSÃO")\nsenao\n  falar("SEGURE A POSIÇÃO")\nfim\n',
  'm02-a5': 'declarar x = 0\nse x != 0 e 10 / x > 1 entao\n  falar("arriscado")\nsenao\n  falar("seguro")\nfim\n',
  'm02-a6': 'declarar bateria = 80\ndeclarar dano = 90\nse bateria < 20 ou dano > 80 entao\n  falar("VOLTE PARA A BASE")\nsenao\n  falar("SIGA A MISSÃO")\nfim\n',
  'm02-a7': 'declarar pontos = inteiro(entrada())\nse pontos < 50 entao\n  falar("Abaixo do alvo")\nsenao se pontos < 100 entao\n  falar("Na meta")\nsenao\n  falar("Acima da meta")\nfim\n',
  'm02-a8': 'declarar nome = entrada()\ndeclarar bateria = inteiro(entrada())\nfalar("Robo ${nome}: ${bateria}% de bateria")\nse bateria < 20 entao\n  falar("VOLTE PARA A BASE")\nfim\n',
  'm03-a1': 'declarar l = [10, 20, 30]\nfalar(l[1])\n',
  'm03-a2': 'declarar l = [10, 20, 30]\nl.colocar(40)\nfalar(tamanho(l))\n',
  'm03-a3': 'declarar l = [10, 20, 30, 40]\nfalar(fatiar(l, 0, 3))\n',
  'm03-a4': 'declarar i = 1\nenquanto i <= 3 faca\n  falar(i)\n  i = i + 1\nfim\n',
  'm03-a5': 'para cada n em [1, 2, 3] faca\n  falar(n * 10)\nfim\n',
  'm03-a6': 'declarar leituras = [2, 5, 8, 11, 14]\ndeclarar pares = 0\npara cada l em leituras faca\n  se l % 2 == 0 entao\n    pares = pares + 1\n  fim\nfim\nfalar(pares)\n',
  'm03-a7': 'para cada n em faixa(1, 10, 3) faca\n  falar(n)\nfim\n',
  'm03-a8': 'declarar vazia = []\nse vazia entao\n  falar("cheia")\nsenao\n  falar("vazia")\nfim\n',
  'm03-a9': 'declarar soma = 0\ndeclarar validas = 0\npara cada i em faixa(0, 5) faca\n  declarar l = inteiro(entrada())\n  se l > 0 entao\n    soma = soma + l\n    validas = validas + 1\n  fim\nfim\nfalar("Val: ${validas}")\nfalar("Soma: ${soma}")\n',
  'm03-a10': 'para cada i em faixa(0, 3) faca\n  declarar t = inteiro(entrada())\n  se t >= 40 entao\n    falar("CRITICO")\n  senao se t >= 25 entao\n    falar("ATENCAO")\n  senao\n    falar("OK")\n  fim\nfim\n',
  'm04-a1': 'falar("6 x 7 = ${6 * 7}")\n',
  'm04-a3': 'funcao ficha usando (nome: texto, ano: inteiro = 2026) -> texto\n  retornar "${nome} (${ano})"\nfim\nfalar(ficha("Kronos"))\n',
  'm04-a4': 'funcao soma usando (a: inteiro, b: inteiro) -> inteiro\n  retornar a + b\nfim\nfalar(soma(20, 22))\n',
  'm04-a5': 'funcao dobro2 usando (x: inteiro) -> inteiro\n  retornar x * 2\nfim\ndeclarar n: inteiro = 21\nfalar(dobro2(n))\n',
  'm04-a6': 'declarar estado = "base"\nfuncao mostrar usando () -> texto\n  declarar estado = "arena"\n  retornar estado\nfim\nfalar(mostrar())\nfalar(estado)\n',
  'm04-a7': 'funcao soma usando (a: inteiro, b: inteiro) -> inteiro\n  retornar a + b\nfim\nfuncao dobro usando (x: inteiro) -> inteiro\n  retornar soma(x, x)\nfim\nfalar(dobro(21))\n',
  'm04-a8': 'funcao ficha usando ()\n  retornar ["Mini", 55]\nfim\ndeclarar f = ficha()\nfalar(f[0])\n',
  'm04-a9': 'funcao fatorial usando (n: inteiro) -> inteiro\n  se n == 0 entao\n    retornar 1\n  fim\n  retornar n * fatorial(n - 1)\nfim\nfalar(fatorial(5))\n',
  'm04-a10': 'funcao avancar usando (p: inteiro) -> inteiro\n  retornar p * 2\nfim\nfuncao dobro usando (x: inteiro) -> inteiro\n  retornar x * 2\nfim\ndeclarar passos = inteiro(entrada())\nfalar("Avancar: ${avancar(passos)}")\nfalar("Dobro: ${dobro(passos)}")\n',
  'm04-a11': 'funcao somar usando (lista: lista) -> inteiro\n  declarar total = 0\n  para cada n em lista faca\n    total = total + n\n  fim\n  retornar total\nfim\nfuncao media usando (lista: lista) -> inteiro\n  retornar inteiro(somar(lista) / tamanho(lista))\nfim\ndeclarar l = [inteiro(entrada()), inteiro(entrada()), inteiro(entrada())]\nfalar("Media: ${media(l)}")\n',
  'm05-a1': 'falar(substituir("Kronos voa", "voa", "corre"))\n',
  'm05-a2': 'declarar estoque = {motor: 2, roda: 4}\nestoque["motor"] = estoque["motor"] + 1\nfalar(estoque["motor"])\n',
  'm05-a3': 'de texto importar Texto\nfalar(Texto.maiusculo("oi"))\n',
  'm05-a4': 'declarar pilha = [1, 2, 3]\npilha.colocar(4)\nfalar(pilha.estourar())\nfalar(pilha.estourar())\n',
  'm05-a6': 'declarar estoque = {}\npara cada i em faixa(0, 2) faca\n  declarar peca = entrada()\n  declarar qtd = inteiro(entrada())\n  estoque[peca] = qtd\nfim\ndeclarar total = 0\npara cada peca em chaves(estoque) faca\n  falar("${peca}: ${estoque[peca]}")\n  total = total + estoque[peca]\nfim\nfalar("Total: ${total}")\n',
  'm05-a7': 'declarar soma = 0\npara cada i em faixa(0, 3) faca\n  soma = soma + inteiro(entrada())\nfim\nfalar("Media: ${soma / 3}")\n',
  'm06-a1': 'declarar onde = "linha 3, coluna 7"\nfalar("Erro em ${onde}: Expressão inesperada")\n',
  'm06-a2': 'declarar total = 20 + 22\nfalar("total=${total}")\n',
  'm06-a3': 'tentar\n  declarar x = inteiro("abc")\n  falar(x)\ncapturar erro\n  falar("Tratado!")\nfim\n',
  'm06-a4': 'tentar\n  declarar idade = 15\n  conferir idade >= 18 usando "Erro de Valor" detalhes "menor de idade"\n  falar("pode dirigir")\ncapturar erro\n  falar(erro.mensagem)\nfim\n',
  'm06-a5': 'funcao soma usando (a: inteiro, b: inteiro) -> inteiro\n  retornar a + b\nfim\nfalar(soma(2, 2) == 4)\n',
  'm06-a6': 'declarar codigo = entrada()\ntentar\n  conferir regex_testar("^[A-Z]{3}-[0-9]{2}$", codigo) usando "Erro de Valor" detalhes "formato ABC-12"\n  falar("Valido")\ncapturar erro\n  falar("Erro tratado: codigo invalido")\nfim\n',
  'm06-a7': 'funcao dobro usando (n: inteiro) -> inteiro\n  conferir n >= 0 usando "Erro de Valor" detalhes "numero negativo"\n  retornar n * 2\nfim\ntentar\n  falar(dobro(inteiro(entrada())))\ncapturar erro\n  falar("Erro tratado: numero negativo")\nfim\n',
  'm07-a1': 'falar("extensão Nebula ativa")\n',
  'm07-a2': '# app.neb: ponto de entrada do projeto\nfalar("app.neb rodando")\n',
  'm07-a3': 'falar("formatado!")\n',
  'm07-a4': 'de texto importar Texto\nfalar(Texto.maiusculo("oi"))\n',
  'm07-a5': 'falar("projeto zipado: asimov-m08.zip")\n',
  'm07-a8': 'funcao somar usando (lista: lista) -> inteiro\n  declarar total = 0\n  para cada n em lista faca\n    total = total + n\n  fim\n  retornar total\nfim\ndeclarar l = [inteiro(entrada()), inteiro(entrada()), inteiro(entrada())]\nfalar("Soma: ${somar(l)}")\n',
  'm08-a1': 'tentar\n  falar(ler_arquivo("dados.txt"))\ncapturar erro\n  falar("sem arquivo no browser")\nfim\n',
  'm08-a2': 'declarar total = 0\ndeclarar linha = entrada()\nenquanto linha != nulo faca\n  total = total + 1\n  linha = entrada()\nfim\nfalar("Linhas: ${total}")\n',
  'm08-a3': 'declarar total = 0\ndeclarar linha = entrada()\nenquanto linha != nulo faca\n  total = total + 1\n  linha = entrada()\nfim\nfalar("Gravado: ${total} linhas")\n',
  'm08-a4': 'tentar\n  conferir arquivo_existe("nada.txt") usando "Erro de Arquivo" detalhes "nada.txt nao encontrado"\n  declarar texto = ler_arquivo("nada.txt")\n  falar(texto)\ncapturar erro\n  falar("Erro tratado: arquivo nao encontrado")\nfim\n',
  'm08-a5': 'de json importar Json\ndeclarar d = Json.analisar(entrada())\ndeclarar q = d["motor"]\nfalar("motor: ${q}")\n',
  'm08-a6': 'falar(regex_testar("^[0-9]+$", "21081"))\n',
  'm08-a7': 'declarar linha = entrada()\ndeclarar casamento = regex_buscar("pts=([0-9]+)", linha)\nfalar(casamento["grupos"][1])\n',
  'm08-a8': 'de json importar Json\ndeclarar d = Json.analisar(entrada())\ndeclarar peca = entrada()\nd[peca] = d[peca] + 1\nfalar("${peca}: ${d[peca]}")\n',
  'm08-a9': 'declarar i = 1\ndeclarar problema = 0\npara cada x em faixa(0, 3) faca\n  declarar linha = entrada()\n  se problema == 0 e nao regex_testar("^[a-z]+=[0-9]+$", linha) entao\n    problema = i\n  fim\n  i = i + 1\nfim\nse problema > 0 entao\n  falar("Linha ${problema} invalida")\nsenao\n  falar("Todas validas")\nfim\n',
  'm09-a1': 'classe Robo\n  construtor(esse, nome)\n    esse.nome = nome\n  fim\nfim\ndeclarar r1 = Robo("Kronos")\ndeclarar r2 = Robo("Mini")\nfalar(r2.nome)\n',
  'm09-a2': 'classe Robo\n  construtor(esse, nome, bateria)\n    esse.nome = nome\n    esse.bateria = bateria\n  fim\nfim\ndeclarar r = Robo("Kronos", 55)\nfalar(r.bateria)\n',
  'm09-a3': 'classe Robo\n  construtor(esse, nome)\n    esse.nome = nome\n    esse.bateria = 100\n  fim\n  funcao gastar usando (esse, q: inteiro) -> inteiro\n    esse.bateria = esse.bateria - q\n    retornar esse.bateria\n  fim\nfim\ndeclarar r = Robo("Kronos")\nfalar(r.gastar(30))\n',
  'm09-a4': 'classe Robo\n  construtor(esse, nome, bateria)\n    esse.nome = nome\n    esse.bateria = bateria\n  fim\n  funcao texto usando (esse) -> texto\n    retornar "${esse.nome}: ${esse.bateria}%"\n  fim\nfim\ndeclarar r = Robo("Kronos", 100)\nfalar(r.texto())\n',
  'm09-a5': 'classe Robo\n  construtor(esse, nome: texto, bateria: inteiro)\n    esse.nome = nome\n    esse.bateria = bateria\n  fim\n  funcao status usando (esse) -> texto\n    retornar "${esse.nome}: ${esse.bateria}%"\n  fim\nfim\ndeclarar r = Robo("Kronos", 87)\nfalar(r.status())\n',
  'm09-a6': 'classe Sensor\n  funcao ler usando (esse) -> inteiro\n    retornar 42\n  fim\nfim\nclasse Robo\n  construtor(esse)\n    esse.sensor = Sensor()\n  fim\n  funcao distancia usando (esse) -> inteiro\n    retornar esse.sensor.ler()\n  fim\nfim\ndeclarar r = Robo()\nfalar(r.distancia())\n',
  'm09-a7': 'classe Robo\n  construtor(esse, nome)\n    esse.nome = nome\n    esse.bateria = 100\n  fim\n  funcao status usando (esse) -> texto\n    retornar "${esse.nome}: ${esse.bateria}%"\n  fim\nfim\nfalar(Robo("Mini").status())\n',
  'm09-a8': 'classe Robo\n  construtor(esse, nome)\n    esse.nome = nome\n    esse.bateria = 100\n  fim\n  funcao status usando (esse) -> texto\n    retornar "${esse.nome}: ${esse.bateria}%"\n  fim\nfim\npara cada i em faixa(0, 2) faca\n  declarar r = Robo(entrada())\n  falar(r.status())\nfim\n',
  'm09-a9': 'declarar nome = entrada()\ndeclarar historico = {}\npara cada i em faixa(0, 2) faca\n  se contem(chaves(historico), nome) entao\n    historico[nome] = historico[nome] + 1\n  senao\n    historico[nome] = 1\n  fim\nfim\ndeclarar total = historico[nome]\nfalar("${nome}: ${total} movimentos")\n',
  'm10-a1': 'classe Robo\n  funcao mover usando (esse) -> texto\n    retornar "andando"\n  fim\nfim\nclasse RoboEletrico extende Robo\n  funcao carregar usando (esse) -> texto\n    retornar "carregando"\n  fim\nfim\ndeclarar r = RoboEletrico()\nfalar(r.carregar())\n',
  'm10-a2': 'classe Robo\n  funcao mover usando (esse) -> texto\n    retornar "andando"\n  fim\nfim\nclasse RoboMecanum extende Robo\n  funcao mover usando (esse) -> texto\n    retornar "strafing"\n  fim\nfim\npara cada r em [Robo(), RoboMecanum()] faca\n  falar(r.mover())\nfim\n',
  'm10-a3': 'classe Conta\n  construtor(esse, saldo)\n    esse._saldo = saldo\n  fim\n  funcao sacar usando (esse, q: inteiro) -> inteiro\n    esse._saldo = esse._saldo - q\n    retornar esse._saldo\n  fim\nfim\ndeclarar c = Conta(100)\nfalar(c.sacar(30))\n',
  'm10-a4': 'classe Botao\n  funcao pressionar usando (esse) -> texto\n    retornar "pressionado"\n  fim\nfim\ndeclarar b = Botao()\nfalar(b.pressionar())\n',
  'm10-a6': 'classe Robo\n  funcao mover usando (esse) -> texto\n    retornar "andando"\n  fim\nfim\nclasse RoboMecanum extende Robo\n  funcao mover usando (esse) -> texto\n    retornar "strafing"\n  fim\nfim\nclasse RoboTanque extende Robo\n  funcao mover usando (esse) -> texto\n    retornar "girando"\n  fim\nfim\npara cada r em [RoboMecanum(), RoboTanque()] faca\n  falar(r.mover())\nfim\n',
  'm10-a7': 'classe Robo\n  funcao mover usando (esse) -> texto\n    retornar "andando"\n  fim\nfim\nclasse RoboMecanum extende Robo\n  funcao mover usando (esse) -> texto\n    retornar "strafing"\n  fim\nfim\nclasse RoboTanque extende Robo\n  funcao mover usando (esse) -> texto\n    retornar "girando"\n  fim\nfim\ndeclarar frota = {"frota": 0}\npara cada r em [RoboMecanum(), RoboTanque()] faca\n  frota["frota"] = frota["frota"] + 1\nfim\ndeclarar totalFrota = frota["frota"]\nfalar("Frota: ${totalFrota} robôs")\n',
  'm11-a1': 'declarar passos = 0\ndeclarar i = 0\nenquanto i < 100 faca\n  passos = passos + 1\n  i = i + 1\nfim\nfalar(passos)\n',
  'm11-a2': 'funcao buscar usando (lista: lista, alvo: inteiro) -> inteiro\n  declarar i = 0\n  enquanto i < tamanho(lista) faca\n    se lista[i] == alvo entao\n      retornar i\n    fim\n    i = i + 1\n  fim\n  retornar -1\nfim\nfalar(buscar([7, 3, 9], 9))\n',
  'm11-a3': 'declarar l = []\npara cada i em faixa(0, 5) faca\n  l.colocar(inteiro(entrada()))\nfim\ndeclarar i = 1\nenquanto i < tamanho(l) faca\n  declarar chave = l[i]\n  declarar j = i - 1\n  enquanto j >= 0 e l[j] > chave faca\n    l[j + 1] = l[j]\n    j = j - 1\n  fim\n  l[j + 1] = chave\n  i = i + 1\nfim\nfalar(l)\n',
  'm11-a4': 'funcao intercalar usando (a: lista, b: lista) -> lista\n  declarar r = []\n  declarar i = 0\n  declarar j = 0\n  enquanto i < tamanho(a) e j < tamanho(b) faca\n    se a[i] <= b[j] entao\n      r.colocar(a[i])\n      i = i + 1\n    senao\n      r.colocar(b[j])\n      j = j + 1\n    fim\n  fim\n  enquanto i < tamanho(a) faca\n    r.colocar(a[i])\n    i = i + 1\n  fim\n  enquanto j < tamanho(b) faca\n    r.colocar(b[j])\n    j = j + 1\n  fim\n  retornar r\nfim\nfuncao merge usando (l: lista) -> lista\n  se tamanho(l) <= 1 entao\n    retornar l\n  fim\n  declarar meio = inteiro(tamanho(l) / 2)\n  retornar intercalar(merge(fatiar(l, 0, meio)), merge(fatiar(l, meio, tamanho(l))))\nfim\ndeclarar vals = []\npara cada i em faixa(0, 4) faca\n  vals.colocar(inteiro(entrada()))\nfim\nfalar(merge(vals))\n',
  'm11-a5': 'declarar memo = {}\nfuncao fib usando (n: inteiro) -> inteiro\n  se contem(chaves(memo), n) entao\n    retornar memo[n]\n  fim\n  declarar r = 0\n  se n <= 1 entao\n    r = n\n  senao\n    r = fib(n - 1) + fib(n - 2)\n  fim\n  memo[n] = r\n  retornar r\nfim\nfalar(fib(inteiro(entrada())))\n',
  'm11-a6': 'declarar l = []\npara cada i em faixa(0, 5) faca\n  l.colocar(inteiro(entrada()))\nfim\ndeclarar comp = 0\ndeclarar i = 1\nenquanto i < tamanho(l) faca\n  declarar chave = l[i]\n  declarar j = i - 1\n  declarar parou = falso\n  enquanto j >= 0 e nao parou faca\n    comp = comp + 1\n    se l[j] > chave entao\n      l[j + 1] = l[j]\n      j = j - 1\n    senao\n      parou = verdadeiro\n    fim\n  fim\n  l[j + 1] = chave\n  i = i + 1\nfim\nfalar("Comparacoes: ${comp}")\n',
  'm11-a7': 'declarar l = []\npara cada i em faixa(0, 5) faca\n  l.colocar(inteiro(entrada()))\nfim\ndeclarar comp = 0\ndeclarar i = 1\nenquanto i < tamanho(l) faca\n  declarar chave = l[i]\n  declarar j = i - 1\n  declarar parou = falso\n  enquanto j >= 0 e nao parou faca\n    comp = comp + 1\n    se l[j] > chave entao\n      l[j + 1] = l[j]\n      j = j - 1\n    senao\n      parou = verdadeiro\n    fim\n  fim\n  l[j + 1] = chave\n  i = i + 1\nfim\nfalar("Lista: ${l}")\nfalar("Comparacoes: ${comp}")\n',
  'm11-a8': 'declarar l = []\npara cada i em faixa(0, 5) faca\n  l.colocar(inteiro(entrada()))\nfim\ndeclarar i = 1\nenquanto i < tamanho(l) faca\n  declarar chave = l[i]\n  declarar j = i - 1\n  enquanto j >= 0 e l[j] > chave faca\n    l[j + 1] = l[j]\n    j = j - 1\n  fim\n  l[j + 1] = chave\n  i = i + 1\nfim\nfalar(l)\n',
  'm12-a1': 'declarar pilha = [1, 2, 3]\npilha.colocar(4)\nfalar(pilha.estourar())\nfalar(pilha.estourar())\n',
  'm12-a2': 'declarar fila = ["primeiro", "segundo", "terceiro"]\ndeclarar cabeca = 0\nfalar(fila[cabeca])\n',
  'm12-a3': 'declarar grafo = {A: ["B", "C"], B: ["D"], C: ["D"], D: []}\nfalar(grafo["A"])\n',
  'm12-a4': 'declarar fila = ["A"]\ndeclarar visitados = {"A": verdadeiro}\ndeclarar dist = {"A": 0}\ndeclarar grafo = {"A": ["B", "C"], "B": ["D"], "C": ["D"], "D": []}\nenquanto tamanho(fila) > 0 faca\n  declarar atual = estourar(fila, 0)\n  para cada vizinho em grafo[atual] faca\n    se nao contem(chaves(visitados), vizinho) entao\n      visitados[vizinho] = verdadeiro\n      dist[vizinho] = dist[atual] + 1\n      fila.colocar(vizinho)\n    fim\n  fim\nfim\nfalar(dist["D"])\n',
  'm12-a5': 'declarar grafo = {"A": ["B", "C"], "B": ["D"], "C": ["D"], "D": []}\ndeclarar pilha = ["A"]\ndeclarar visitados = {}\ndeclarar ordem = []\nenquanto tamanho(pilha) > 0 faca\n  declarar atual = estourar(pilha)\n  se nao contem(chaves(visitados), atual) entao\n    visitados[atual] = verdadeiro\n    ordem.colocar(atual)\n    para cada vizinho em grafo[atual] faca\n      pilha.colocar(vizinho)\n    fim\n  fim\nfim\nfalar(juntar(ordem, " "))\n',
  'm12-a6': 'declarar n = inteiro(entrada())\ndeclarar escada = [1, 1]\npara cada i em faixa(2, n + 1) faca\n  escada.colocar(escada[i - 1] + escada[i - 2])\nfim\nfalar(escada[n])\n',
  'm12-a7': 'declarar custos = [5, 1, 4]\ndeclarar menor = custos[0]\npara cada c em custos faca\n  se c < menor entao\n    menor = c\n  fim\nfim\nfalar(menor)\n',
  'm12-a8': 'declarar arena = [entrada(), entrada()]\ndeclarar fila = [[0, 0]]\ndeclarar visitados = {"0,0": verdadeiro}\ndeclarar pai = {}\ndeclarar achou = falso\nenquanto tamanho(fila) > 0 e nao achou faca\n  declarar atual = estourar(fila, 0)\n  declarar l = atual[0]\n  declarar c = atual[1]\n  para cada passo em [[0, 1], [1, 0]] faca\n    declarar nl = l + passo[0]\n    declarar nc = c + passo[1]\n    declarar chave = "${nl},${nc}"\n    se nl <= 1 e nc <= 1 e nao contem(chaves(visitados), chave) entao\n      visitados[chave] = verdadeiro\n      pai[chave] = "${l},${c}"\n      se arena[nl][nc] == "X" entao\n        achou = verdadeiro\n      fim\n      fila.colocar([nl, nc])\n    fim\n  fim\nfim\ndeclarar caminho = []\ndeclarar atual2 = "1,1"\ncaminho.colocar(atual2)\npara cada i em faixa(0, 4) faca\n  se contem(chaves(pai), atual2) entao\n    atual2 = pai[atual2]\n    caminho.colocar(atual2)\n  fim\nfim\ncaminho = fatiar(caminho, 0, 3)\ncaminho.inverter()\nfalar(juntar(caminho, " -> "))\n',
  'm12-a9': 'declarar arena = [entrada(), entrada()]\ndeclarar fila = [[0, 0]]\ndeclarar visitados = {"0,0": verdadeiro}\ndeclarar total = 1\ndeclarar achou = falso\nenquanto tamanho(fila) > 0 e nao achou faca\n  declarar atual = estourar(fila, 0)\n  declarar l = atual[0]\n  declarar c = atual[1]\n  para cada passo em [[0, 1], [1, 0]] faca\n    declarar nl = l + passo[0]\n    declarar nc = c + passo[1]\n    declarar chave = "${nl},${nc}"\n    se nl <= 1 e nc <= 1 e nao contem(chaves(visitados), chave) entao\n      visitados[chave] = verdadeiro\n      total = total + 1\n      se arena[nl][nc] == "X" entao\n        achou = verdadeiro\n      fim\n      fila.colocar([nl, nc])\n    fim\n  fim\nfim\nfalar("Visitados: ${total}")\n',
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
  if (/^m1[3456]-/.test(id)) continue; // Java: acontece no VS Code/JDK, fora do runner.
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
  ? `\nCURRÍCULO INTEIRO PASSOU (módulos M01–M12 + ${totalLicoes} lições; M12 é Java no VS Code)`
  : `\n${falhas} FALHA(S)`);
process.exit(falhas === 0 ? 0 : 1);
