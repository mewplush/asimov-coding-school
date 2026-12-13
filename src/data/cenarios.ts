// Cenários de verificação automática dos Big Projects e previsões de saída.
// Cada cenário roda o código do aluno no WASM e compara a saída (trim) com o esperado.

export interface CenarioBig {
  titulo: string;
  entrada: string;
  esperado: string;
}

export interface BigEsperado {
  spec: string;
  cenarios: CenarioBig[];
}

export const BIG_ESPERADO: Record<string, BigEsperado> = {
  m01: {
    spec: 'Leia nome, bateria e pontos (uma por linha) e imprima exatamente: `Robo {nome}: {bateria}% de bateria, {pontos} pontos`',
    cenarios: [
      { titulo: 'Kronos 87/42', entrada: 'Kronos\n87\n42\n', esperado: 'Robo Kronos: 87% de bateria, 42 pontos' },
      { titulo: 'Mini 42/10', entrada: 'Mini\n42\n10\n', esperado: 'Robo Mini: 42% de bateria, 10 pontos' },
    ],
  },
  m02: {
    spec: 'Leia bateria e distancia do obstaculo (inteiros, um por linha). CRITICO se bateria < 20 ou distancia < 30; ATENCAO se bateria < 50 ou distancia < 100; senao OK. Imprima so a classificacao.',
    cenarios: [
      { titulo: 'Bateria baixa', entrada: '10\n200\n', esperado: 'CRITICO' },
      { titulo: 'Obstaculo perto', entrada: '80\n50\n', esperado: 'ATENCAO' },
      { titulo: 'Tudo bem', entrada: '80\n200\n', esperado: 'OK' },
    ],
  },
  m03: {
    spec: 'Leia 5 leituras (uma por linha), ignore zero e negativos, e imprima `Val: {quantas validas}` e `Soma: {soma das validas}`, um por linha.',
    cenarios: [
      { titulo: 'Leituras variadas', entrada: '10\n-3\n42\n0\n7\n', esperado: 'Val: 3\nSoma: 59' },
      { titulo: 'Todas iguais', entrada: '5\n5\n5\n5\n5\n', esperado: 'Val: 5\nSoma: 25' },
    ],
  },
  m04: {
    spec: 'Biblioteca com avancar(p) (retorna o dobro) e dobro(x), documentadas por comentario. Leia os passos e imprima `Avancar: {avancar(passos)}` e `Dobro: {dobro(passos)}`.',
    cenarios: [
      { titulo: 'Seis passos', entrada: '6\n', esperado: 'Avancar: 12\nDobro: 12' },
      { titulo: 'Vinte e um', entrada: '21\n', esperado: 'Avancar: 42\nDobro: 42' },
    ],
  },
  m05: {
    spec: 'Leia peça e quantidade duas vezes (peca, qtd, peca, qtd), guarde num dicionario, imprima `{peca}: {qtd}` por peça na ordem lida e por ultimo `Total: {soma}`.',
    cenarios: [
      { titulo: 'Motor e roda', entrada: 'motor\n2\nroda\n4\n', esperado: 'motor: 2\nroda: 4\nTotal: 6' },
      { titulo: 'Parafuso sozinho', entrada: 'parafuso\n10\nparafuso\n10\n', esperado: 'parafuso: 20\nTotal: 20' },
    ],
  },
  m06: {
    spec: 'Valide o codigo de peca lido (formato ABC-12: 3 maiusculas, hifen, 2 digitos) com tentar/conferir: valido imprime `Valido`; invalido imprime `Erro tratado: codigo invalido`.',
    cenarios: [
      { titulo: 'Codigo bom', entrada: 'ABC-12\n', esperado: 'Valido' },
      { titulo: 'Minusculas', entrada: 'abc-12\n', esperado: 'Erro tratado: codigo invalido' },
      { titulo: 'Sem hifen', entrada: 'ABC12\n', esperado: 'Erro tratado: codigo invalido' },
    ],
  },
  m07: {
    spec: 'Kit do time (no navegador, arquivo unico): leia 3 leituras e imprima `Soma: {somar(lista)}` usando a funcao somar separada da secao principal. No VS Code real: app.neb + modulos/.',
    cenarios: [
      { titulo: 'Tres leituras', entrada: '10\n20\n30\n', esperado: 'Soma: 60' },
      { titulo: 'Pequenas', entrada: '1\n2\n3\n', esperado: 'Soma: 6' },
    ],
  },
  m08: {
    spec: 'Analisador de logs (a entrada simula o arquivo): leia linhas ate acabar; conte as que tem `pts=N` e some os pontos; imprima `Eventos: {n}` e `Pontos: {soma}`. Linha sem pts nao quebra.',
    cenarios: [
      { titulo: 'Dois eventos', entrada: 'T=1s evento=COLETA pts=3\nlinha quebrada\nT=2s evento=COLETA pts=5\n', esperado: 'Eventos: 2\nPontos: 8' },
      { titulo: 'Nenhum evento', entrada: 'linha qualquer\noutra linha\n', esperado: 'Eventos: 0\nPontos: 0' },
    ],
  },
  m09: {
    spec: 'Classe Robo completa (construtor valida com conferir, bateria e status()). Leia nome e bateria, crie o Robo e imprima o status `{nome}: {bateria}%`.',
    cenarios: [
      { titulo: 'Kronos 87', entrada: 'Kronos\n87\n', esperado: 'Kronos: 87%' },
      { titulo: 'Mini 42', entrada: 'Mini\n42\n', esperado: 'Mini: 42%' },
    ],
  },
  m10: {
    spec: 'Frota: base Robo + RoboMecanum (mover: strafing) + RoboTanque (mover: girando), usadas polimorficamente. Imprima mover() de [RoboMecanum(), RoboTanque()], um por linha.',
    cenarios: [
      { titulo: 'Frota mista', entrada: '', esperado: 'strafing\ngirando' },
    ],
  },
  m11: {
    spec: 'Medidor: leia 5 numeros, ordene com insertion sort contando comparacoes (cada teste l[j] > chave conta 1) e imprima `Lista: {ordenada}` e `Comparacoes: {n}`.',
    cenarios: [
      { titulo: 'Lista variada', entrada: '5\n2\n9\n1\n7\n', esperado: 'Lista: [1, 2, 5, 7, 9]\nComparacoes: 7' },
      { titulo: 'Ja ordenada', entrada: '1\n2\n3\n4\n5\n', esperado: 'Lista: [1, 2, 3, 4, 5]\nComparacoes: 4' },
    ],
  },
  m12: {
    spec: 'Rota autonoma: leia as duas linhas da arena 2x2 (S, . e X), planeje com BFS (vizinhos direita, baixo) e imprima o caminho minimo no formato `0,0 -> 0,1 -> 1,1`.',
    cenarios: [
      { titulo: 'Arena padrao', entrada: 'S.\n.X\n', esperado: '0,0 -> 0,1 -> 1,1' },
      { titulo: 'X ao lado', entrada: 'SX\n..\n', esperado: '0,0 -> 0,1' },
    ],
  },
};

export interface Previsao {
  codigo: string;
  pergunta: string;
  opcoes: string[];
  correta: number;
  explicacao: string;
}
export const PREVISOES: Record<string, Previsao> = {

  m01: {
    codigo: 'declarar x = 2\ndeclarar y = 3\nfalar(x + y)',
    pergunta: 'O que esse programa imprime?',
    opcoes: ['5', '23', 'x + y'],
    correta: 0,
    explicacao: 'x guarda 2 e y guarda 3. A soma imprime 5, como número, sem aspas.',
  },

  m02: {
    codigo: 'se 10 < 5 entao\n  falar("a")\nsenao\n  falar("b")\nfim',
    pergunta: 'O que esse programa imprime?',
    opcoes: ['a', 'b', 'Nada'],
    correta: 1,
    explicacao: '10 < 5 é falso, então o ramo do se é pulado e roda o senao: imprime b.',
  },

  m03: {
    codigo: 'para cada n em [1, 2, 3] faca\n  falar(n * 2)\nfim',
    pergunta: 'Quais linhas esse programa imprime?',
    opcoes: ['1, 2, 3', '2, 4, 6', '246'],
    correta: 1,
    explicacao: 'Cada volta imprime um falar() separado: 2, depois 4, depois 6, um por linha.',
  },

  m04: {
    codigo: 'funcao dobra usando (x: inteiro) -> inteiro\n  retornar x * 2\nfim\nfalar(dobra(4))',
    pergunta: 'O que esse programa imprime?',
    opcoes: ['4', '2', '8'],
    correta: 2,
    explicacao: 'dobra(4) devolve 4 * 2 = 8, e o falar de fora imprime o retorno.',
  },

  m05: {
    codigo: 'declarar estoque = {motor: 2, roda: 4}\nfalar(estoque["roda"] + estoque["motor"])',
    pergunta: 'O que esse programa imprime?',
    opcoes: ['24', '6', '2'],
    correta: 1,
    explicacao: 'As chaves guardam 2 e 4. A soma das duas é 6.',
  },

  m06: {
    codigo: 'tentar\n  declarar x = inteiro("abc")\n  falar(x)\ncapturar erro\n  falar("pegou")\nfim',
    pergunta: 'O que esse programa imprime?',
    opcoes: ['abc', 'Erro e o programa para', 'pegou'],
    correta: 2,
    explicacao: 'A conversão falha dentro do tentar, o capturar roda e imprime pegou. O programa continua vivo.',
  },
  m07: {
    codigo: 'de modulos.manobras importar avancar\nfalar(avancar(3))',
    pergunta: 'O que esse programa imprime (supondo avancar(p) = dobro de p)?',
    opcoes: ['3', '6', 'Erro: modulo nao encontrado'],
    correta: 1,
    explicacao: 'O import traz avancar do módulo manobras; avancar(3) devolve 6 e o falar imprime 6.',
  },
  m08: {
    codigo: 'declarar linha = "T=12.5s evento=COLETA pts=3"\nse regex_testar("pts=[0-9]+", linha) entao\n  falar("tem pontos")\nfim',
    pergunta: 'O que esse programa imprime?',
    opcoes: ['tem pontos', 'Nada', 'Erro de regex'],
    correta: 0,
    explicacao: 'regex_testar padrao pts= seguido de dígitos casa no texto, então o se entra e imprime tem pontos.',
  },

  m09: {
    codigo: 'classe Robo\n  construtor(esse, nome)\n    esse.nome = nome\n    esse.bateria = 100\n  fim\n  funcao texto usando (esse) -> texto\n    retornar "${esse.nome}: ${esse.bateria}%"\n  fim\nfim\ndeclarar r = Robo("Kronos")\nfalar(r.texto())',
    pergunta: 'O que esse programa imprime?',
    opcoes: ['Kronos: 100%', 'Robo', 'nulo'],
    correta: 0,
    explicacao: 'O método texto() monta a frase com nome e bateria do objeto criado.',
  },

  m10: {
    codigo: 'classe Robo\n  funcao mover usando (esse) -> texto\n    retornar "andando"\n  fim\nfim\nclasse RoboMecanum extende Robo\n  funcao mover usando (esse) -> texto\n    retornar "strafing"\n  fim\nfim\npara cada r em [Robo(), RoboMecanum()] faca\n  falar(r.mover())\nfim',
    pergunta: 'Qual é a SEGUNDA linha impressa?',
    opcoes: ['andando', 'strafing', 'Erro de tipo'],
    correta: 1,
    explicacao: 'Cada objeto responde com a sua versão de mover(): primeiro andando, depois strafing.',
  },

  m11: {
    codigo: 'funcao buscar usando (lista: lista, alvo: inteiro) -> inteiro\n  declarar i = 0\n  enquanto i < tamanho(lista) faca\n    se lista[i] == alvo entao\n      retornar i\n    fim\n    i = i + 1\n  fim\n  retornar -1\nfim\nfalar(buscar([7, 3, 9], 9))',
    pergunta: 'O que esse programa imprime?',
    opcoes: ['9', '2', '-1'],
    correta: 1,
    explicacao: 'A busca linear acha o 9 na posição 2 (a contagem começa em 0) e retorna o índice.',
  },

  m12: {
    codigo: 'declarar grafo = {A: ["B", "C"], B: ["D"], C: ["D"], D: []}\nfalar(grafo["A"])',
    pergunta: 'O que esse programa imprime?',
    opcoes: ['["B"]', '["D"]', '["B", "C"]'],
    correta: 2,
    explicacao: 'A chave "A" guarda a lista de vizinhos diretos: B e C, a um passo de A.',
  },
  m13: {
    codigo: 'class Main {\n  public static void main(String[] args) {\n    System.out.println(7 + 2);\n  }\n}',
    pergunta: 'Em Java, o que esse programa imprime?',
    opcoes: ['72', '9', '7 + 2'],
    correta: 1,
    explicacao: 'println(7 + 2) soma inteiros e imprime 9. Com aspas seria o texto 7 + 2.',
  },
  m14: {
    codigo: 'class Robo {\n  private String nome;\n  Robo(String n) { this.nome = n; }\n  String status() { return nome; }\n}',
    pergunta: 'O que acontece se outro código tentar escrever robo.nome = "X" direto?',
    opcoes: ['Funciona normal', 'O compilador barra: campo private', 'Imprime nulo'],
    correta: 1,
    explicacao: 'private só deixa a própria classe mexer no campo; de fora, só os métodos públicos mandam.',
  },
  m15: {
    codigo: 'double frente = -gamepad1.left_stick_y;\nif (Math.abs(frente) < 0.05) { frente = 0; }',
    pergunta: 'Para que serve o segundo trecho?',
    opcoes: ['Acelerar o robô', 'Deadzone: ignorar o ruído do stick perto do centro', 'Inverter o eixo Y'],
    correta: 1,
    explicacao: 'Valores pequenos demais viram zero: é a deadzone contra o ruído do stick no centro.',
  },
  m16: {
    codigo: 'double erro = normalizar(alvo - atual); // normalizar: -180..180\ndouble pot = 0.02 * erro;',
    pergunta: 'O que acontece se você esquecer de normalizar o erro angular?',
    opcoes: ['Nada', 'O robô pode girar 350 graus em vez de 10 para chegar ao alvo', 'O encoder para de funcionar'],
    correta: 1,
    explicacao: 'Sem normalizar, o salto de 359 para 0 parece um erro gigante, e o robô dá a volta longa.',
  },
};
