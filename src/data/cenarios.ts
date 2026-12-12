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
    spec: 'Leia o nome e a bateria e imprima exatamente: `Robo {nome} com {bateria}% de bateria`',
    cenarios: [
      { titulo: 'Kronos com 87%', entrada: 'Kronos\n87\n', esperado: 'Robo Kronos com 87% de bateria' },
      { titulo: 'Mini com 42%', entrada: 'Mini\n42\n', esperado: 'Robo Mini com 42% de bateria' },
    ],
  },
  m02: {
    spec: 'Leia a bateria e imprima VOLTE PARA A BASE se menor que 20, senão SIGA A MISSÃO',
    cenarios: [
      { titulo: 'Bateria 10 volta', entrada: '10\n', esperado: 'VOLTE PARA A BASE' },
      { titulo: 'Bateria 80 segue', entrada: '80\n', esperado: 'SIGA A MISSÃO' },
    ],
  },
  m03: {
    spec: 'Leia 5 leituras (uma por linha) e imprima `Total: {soma}` e `Maior: {maior}`, um por linha',
    cenarios: [
      { titulo: 'Leituras variadas', entrada: '10\n-3\n42\n0\n7\n', esperado: 'Total: 56\nMaior: 42' },
      { titulo: 'Tudo igual', entrada: '5\n5\n5\n5\n5\n', esperado: 'Total: 25\nMaior: 5' },
    ],
  },
  m04: {
    spec: 'Defina uma função soma(a, b), leia dois números e imprima a soma deles',
    cenarios: [
      { titulo: '20 + 22', entrada: '20\n22\n', esperado: '42' },
      { titulo: '7 + 8', entrada: '7\n8\n', esperado: '15' },
    ],
  },
  m05: {
    spec: 'Leia o estoque inicial de motores, gaste 1 e imprima quantos restam',
    cenarios: [
      { titulo: 'Estoque 2', entrada: '2\n', esperado: '1' },
      { titulo: 'Estoque 10', entrada: '10\n', esperado: '9' },
    ],
  },
  m06: {
    spec: 'Leia um texto, tente converter para inteiro e imprima Erro tratado se falhar; se converter, imprima o número',
    cenarios: [
      { titulo: 'Texto inválido', entrada: 'abc\n', esperado: 'Erro tratado' },
      { titulo: 'Número válido', entrada: '42\n', esperado: '42' },
    ],
  },
  m07: {
    spec: 'Crie um Robo com o nome e a bateria lidos e imprima o status no formato `Nome: Bateria%`',
    cenarios: [
      { titulo: 'Kronos 100%', entrada: 'Kronos\n100\n', esperado: 'Kronos: 100%' },
      { titulo: 'Mini 55%', entrada: 'Mini\n55\n', esperado: 'Mini: 55%' },
    ],
  },
  m08: {
    spec: 'Imprima mover() de um Robo e de um RoboMecanum, um por linha, usando a subclasse sobrescrita',
    cenarios: [
      { titulo: 'Frota mista', entrada: '', esperado: 'andando\nstrafing' },
    ],
  },
  m09: {
    spec: 'Imprima exatamente: app.neb rodando',
    cenarios: [{ titulo: 'Ponto de entrada', entrada: '', esperado: 'app.neb rodando' }],
  },
  m10: {
    spec: 'Ordene a lista [5, 2, 9, 1, 7] em ordem crescente e imprima a lista ordenada',
    cenarios: [{ titulo: 'Ordenar 5 números', entrada: '', esperado: '[1, 2, 5, 7, 9]' }],
  },
  m11: {
    spec: 'Na arena 2x2 do módulo (S na origem, X no canto oposto), imprima a distância mínima de S até X',
    cenarios: [{ titulo: 'Distância na arena', entrada: '', esperado: '2' }],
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
    codigo: 'classe Robo\n  construtor(esse, nome)\n    esse.nome = nome\n    esse.bateria = 100\n  fim\n  funcao texto usando (esse) -> texto\n    retornar "${esse.nome}: ${esse.bateria}%"\n  fim\nfim\ndeclarar r = Robo("Kronos")\nfalar(r.texto())',
    pergunta: 'O que esse programa imprime?',
    opcoes: ['Kronos: 100%', 'Robo', 'nulo'],
    correta: 0,
    explicacao: 'O método texto() monta a frase com nome e bateria do objeto criado.',
  },
  m08: {
    codigo: 'classe Robo\n  funcao mover usando (esse) -> texto\n    retornar "andando"\n  fim\nfim\nclasse RoboMecanum extende Robo\n  funcao mover usando (esse) -> texto\n    retornar "strafing"\n  fim\nfim\npara cada r em [Robo(), RoboMecanum()] faca\n  falar(r.mover())\nfim',
    pergunta: 'Qual é a SEGUNDA linha impressa?',
    opcoes: ['andando', 'strafing', 'Erro de tipo'],
    correta: 1,
    explicacao: 'Cada objeto responde com a sua versão de mover(): primeiro andando, depois strafing.',
  },
  m09: {
    codigo: 'de texto importar Texto\nfalar(Texto.maiusculo("nebula"))',
    pergunta: 'O que esse programa imprime?',
    opcoes: ['nebula', 'NEBULA', 'Texto.maiusculo'],
    correta: 1,
    explicacao: 'O método maiusculo da classe Texto converte a string inteira para maiúsculas.',
  },
  m10: {
    codigo: 'funcao buscar usando (lista: lista, alvo: inteiro) -> inteiro\n  declarar i = 0\n  enquanto i < tamanho(lista) faca\n    se lista[i] == alvo entao\n      retornar i\n    fim\n    i = i + 1\n  fim\n  retornar -1\nfim\nfalar(buscar([7, 3, 9], 9))',
    pergunta: 'O que esse programa imprime?',
    opcoes: ['9', '2', '-1'],
    correta: 1,
    explicacao: 'A busca linear acha o 9 na posição 2 (a contagem começa em 0) e retorna o índice.',
  },
  m11: {
    codigo: 'declarar grafo = {A: ["B", "C"], B: ["D"], C: ["D"], D: []}\nfalar(grafo["A"])',
    pergunta: 'O que esse programa imprime?',
    opcoes: ['["B"]', '["D"]', '["B", "C"]'],
    correta: 2,
    explicacao: 'A chave "A" guarda a lista de vizinhos diretos: B e C, a um passo de A.',
  },
  m12: {
    codigo: 'class Main {\n  public static void main(String[] args) {\n    System.out.println(7 + 2);\n  }\n}',
    pergunta: 'Em Java, o que esse programa imprime?',
    opcoes: ['72', '9', '7 + 2'],
    correta: 1,
    explicacao: 'Em Java, 7 + 2 é soma de inteiros dentro do println: imprime 9. Sem aspas, não é texto.',
  },
};
