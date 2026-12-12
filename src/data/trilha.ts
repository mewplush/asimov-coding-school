export interface Desafio {
  enunciado: string;
  /** Linhas que alimentam entrada() durante a verificação. */
  entrada: string;
  /** Saída esperada (stdout aparado) para passar. */
  saidaEsperada: string;
}

export interface Modulo {
  id: string;
  numero: string;
  titulo: string;
  descricao: string;
  resumo: string;
  projetoFinal: string;
  aulas: string[];
  codigoInicial: string;
  desafio: Desafio | null;
}

export const MODULOS: Modulo[] = [
  {
    id: 'm01',
    numero: 'M01',
    titulo: 'Primeiros programas',
    descricao: 'falar, variáveis, tipos e interpolação — seu primeiro programa rodando.',
    resumo:
      'Um programa é uma sequência de instruções que o computador executa em ordem. Você vai declarar variáveis com tipos (inteiro, real, texto, booleano, nulo), imprimir com falar() e ler o teclado com entrada(). A interpolação "${nome}" cola valores dentro do texto.',
    projetoFinal: 'Diário de bordo do robô',
    aulas: [
      'O que é programar (e o ciclo build → test → fail → learn → rebuild)',
      'Primeiro programa com falar()',
      'Variáveis com declarar',
      'Tipos: inteiro, real, texto, booleano, nulo',
      'Interpolação "${nome}"',
      'Entrada com entrada()',
    ],
    codigoInicial: '# Módulo 01 — seu primeiro programa: aperte Rodar\ndeclarar robo = "Kronos"\ndeclarar bateria = 87\nfalar("Robo ${robo} voando com ${bateria}% de bateria")\n',
    desafio: {
      enunciado: 'Leia um nome com entrada() e fale exatamente "Ola, ${nome}!" usando interpolação (ex.: Ola, Kronos!).',
      entrada: 'Kronos\n',
      saidaEsperada: 'Ola, Kronos!',
    },
  },
  {
    id: 'm02',
    numero: 'M02',
    titulo: 'Decisões',
    descricao: 'se/senão, comparações e lógica booleana para o programa escolher caminhos.',
    resumo:
      'Programas precisam escolher caminhos. Com se / senão se / senão e comparações (<, >, <=, >=, ==, !=) o robô só avança quando a bateria permite. Combine condições com e, ou, nao — a Nebula avalia da esquerda pra direita com curto-circuito.',
    projetoFinal: 'Sistema de alerta da arena',
    aulas: [
      'Booleanos e valores verdadeiros/falsos',
      'Comparações < > <= >= == !=',
      'se / senão se / senão',
      'Lógica e / ou / nao',
      'Curto-circuito',
      'Decisões encadeadas legíveis',
    ],
    codigoInicial: 'declarar bateria = 15\nse bateria < 20 entao\n  falar("VOLTE PARA A BASE")\nsenao\n  falar("SIGA A MISSÃO")\nfim\n',
    desafio: {
      enunciado:
        'Leia a bateria da entrada (inteiro(entrada())), com menos de 20 fale "VOLTE PARA A BASE"; senão, "SIGA A MISSÃO". Teste: a verificação envia 10.',
      entrada: '10\n',
      saidaEsperada: 'VOLTE PARA A BASE',
    },
  },
  {
    id: 'm03',
    numero: 'M03',
    titulo: 'Loops e listas',
    descricao: 'enquanto, para cada, listas e acumuladores — repetir sem cansar.',
    resumo:
      'Repetir é o superpoder do computador. enquanto repete até a condição falhar (cuidado com o loop infinito!), para cada percorre uma lista item a item. Listas guardam vários valores: acesse por índice, some com colocar(), remova com estourar(). Acumulador = variável que vai somando no caminho.',
    projetoFinal: 'Extrator de telemetria',
    aulas: [
      'Listas: criar, acessar e atribuir por índice',
      'Métodos de lista: colocar, estourar, contem',
      'enquanto ... faca (e o loop infinito)',
      'para cada x em lista faca',
      'Acumuladores: somar, contar, filtrar',
      'faixa() e tuplas',
    ],
    codigoInicial: 'declarar leituras = [10, -3, 42, 0, 7]\ndeclarar soma = 0\npara cada l em leituras faca\n  soma = soma + l\nfim\nfalar(soma)\n',
    desafio: {
      enunciado: 'Some apenas as leituras positivas da lista e fale o total (10 + 42 + 7 = 59).',
      entrada: '',
      saidaEsperada: '59',
    },
  },
  {
    id: 'm04',
    numero: 'M04',
    titulo: 'Funções',
    descricao: 'funcao, parâmetros, retorno e escopo — uma função por tarefa do robô.',
    resumo:
      'Função é uma tarefa com nome: declara com funcao nome usando (params), e quem chama passa valores e recebe o retorno. Uma função por tarefa, escopo local pras variáveis de dentro — e funções podem chamar funções.',
    projetoFinal: 'Biblioteca de manobras',
    aulas: [
      'Por que funções?',
      'Declarar e chamar: funcao nome usando (...)',
      'Parâmetros, ordem e valores padrão',
      'Retornar (e o retorno nulo silencioso)',
      'Escopo local vs global',
      'Funções chamando funções; lambdas e variádicos',
    ],
    codigoInicial: 'funcao dobro usando (x: inteiro) -> inteiro\n  retornar x * 2\nfim\nfalar(dobro(21))\n',
    desafio: {
      enunciado: 'Defina funcao triplo usando (x) que retorna x * 3 e fale triplo(14).',
      entrada: '',
      saidaEsperada: '42',
    },
  },
  {
    id: 'm05',
    numero: 'M05',
    titulo: 'Dados',
    descricao: 'textos, dicionários, conjuntos e imports da stdlib Nebula.',
    resumo:
      'Texto, lista e dicionário são os três jeitos de guardar dados. Dicionário {chave: valor} busca por chave, não por posição. A stdlib junta métodos de texto (dividir, juntar, substituir) e módulos como Colecoes e JSON via de modulo importar nomes.',
    projetoFinal: 'Inventário de peças',
    aulas: [
      'Texto a fundo: subtexto, dividir, juntar, substituir',
      'Dicionários {chave: valor}',
      'Conjuntos e contadores (Colecoes)',
      'Imports: de modulo importar nomes',
      'JSON: analisar e gerar',
      'Expressões regulares com Regex (extensão da stdlib)',
    ],
    codigoInicial: 'declarar estoque = {motor: 2, roda: 4}\nestoque["motor"] = estoque["motor"] - 1\nfalar(estoque["motor"])\n',
    desafio: {
      enunciado: 'Depois de gastar 1 motor, fale quantos motores restam no estoque (estoque["motor"]).',
      entrada: '',
      saidaEsperada: '1',
    },
  },
  {
    id: 'm06',
    numero: 'M06',
    titulo: 'Erros e depuração',
    descricao: 'Ler mensagens, isolar defeitos e tratar falhas com tentar/capturar.',
    resumo:
      'Errar faz parte: a mensagem de erro diz arquivo, linha e coluna — leia a primeira linha com calma. Isole o defeito (imprima valores, reduza o programa ao mínimo) e trate o previsível com tentar/capturar erro, como converter um texto que pode não ser número.',
    projetoFinal: 'Validador robusto',
    aulas: [
      'Anatomia de um erro (arquivo/linha/coluna)',
      'Técnicas: isolar, imprimir, reduzir ao mínimo',
      'tentar/capturar erro',
      'conferir ... usando "Tipo" detalhes "..."',
      'Testar o próprio programa: casos de borda viram testes',
    ],
    codigoInicial: 'tentar\n  declarar x = inteiro("abc")\n  falar(x)\ncapturar erro\n  falar("Deu ruim: ${erro.mensagem}")\nfim\n',
    desafio: {
      enunciado: 'Mantenha o tentar/capturar, mas no capturar fale exatamente "Tratado!" (sem a mensagem).',
      entrada: '',
      saidaEsperada: 'Tratado!',
    },
  },
  {
    id: 'm07',
    numero: 'M07',
    titulo: 'Classes e objetos',
    descricao: 'classe, construtor(esse), métodos e campos — o robô como objeto.',
    resumo:
      'Classe é a planta; objeto é o robô montado a partir dela. construtor(esse, ...) inicializa os campos, métodos são funções com esse como primeiro parâmetro, e esse.campo acessa o estado de cada objeto. Um objeto por robô, cada um com sua bateria.',
    projetoFinal: 'Robo-objeto simulado',
    aulas: [
      'Classes vs objetos',
      'construtor(esse, ...) e estado inicial',
      'Métodos e campos com esse.',
      'Método texto(): objeto virando texto',
      'Composição: robô que tem sensores',
    ],
    codigoInicial: 'classe Robo\n  construtor(esse, nome)\n    esse.nome = nome\n    esse.bateria = 100\n  fim\n  funcao status usando (esse) -> texto\n    retornar "${esse.nome}: ${esse.bateria}%"\n  fim\nfim\ndeclarar r = Robo("Kronos")\nfalar(r.status())\n',
    desafio: {
      enunciado: 'O código inicial já cria um Robo chamado Kronos — faça o status() dele sair exatamente "Kronos: 100%".',
      entrada: '',
      saidaEsperada: 'Kronos: 100%',
    },
  },
  {
    id: 'm08',
    numero: 'M08',
    titulo: 'OOP',
    descricao: 'Herança, encapsulamento e polimorfismo — subsistemas como times reais.',
    resumo:
      'Herança (extende) reaproveita a classe-mãe e sobrescreve só o que muda: chamar mover() num RoboMecanum executa a versão dele — polimorfismo. Encapsulamento: exponha a API mínima e esconda o detalhe interno, como os times de subsistema da FTC fazem.',
    projetoFinal: 'Frota de robôs (primeiro zip)',
    aulas: [
      'Herança com extende',
      'Sobrescrever métodos (polimorfismo)',
      'Encapsulamento: API mínima, detalhe interno',
      'Abstração: o que o resto do programa precisa saber',
    ],
    codigoInicial: 'classe Robo\n  funcao mover usando (esse)\n    retornar "andando"\n  fim\nfim\nclasse RoboMecanum extende Robo\n  funcao mover usando (esse)\n    retornar "strafing"\n  fim\nfim\nfalar(RoboMecanum().mover())\n',
    desafio: {
      enunciado: 'Chame mover() num RoboMecanum e fale o resultado (a versão sobrescrita, não a da classe-mãe).',
      entrada: '',
      saidaEsperada: 'strafing',
    },
  },
  {
    id: 'm09',
    numero: 'M09',
    titulo: 'Transição VS Code',
    descricao: 'Ambiente real: extensão, workspace, app.neb e submissão por zip.',
    resumo:
      'A partir daqui o trabalho sai do browser: VS Code com a extensão Nebula, CLI neb, e o projeto organizado com o arquivo de entrada app.neb na raiz. O Big Project vira zip do projeto — é esse o fluxo real de entrega (e o mesmo espírito do envio pra FTC).',
    projetoFinal: 'Reentrega OOP no VS Code',
    aulas: [
      'Extensão vscode-nebula e o CLI neb',
      'Anatomia do projeto (app.neb)',
      'neb run / neb fmt / painel Problems',
      'Imports locais',
      'Arquivos pela stdlib no VS Code: ler_arquivo/escrever_arquivo',
      'Zipar, enviar e validar a saída',
    ],
    codigoInicial: '# app.neb — ponto de entrada do projeto\nfalar("rodando no VS Code!")\n',
    desafio: {
      enunciado: 'Seu app.neb deve falar exatamente "rodando no VS Code!". Depois, zip o projeto no VS Code e anexe na entrega.',
      entrada: '',
      saidaEsperada: 'rodando no VS Code!',
    },
  },
  {
    id: 'm10',
    numero: 'M10',
    titulo: 'Algoritmos',
    descricao: 'Busca, ordenação e recursão — medir antes de otimizar.',
    resumo:
      'Algoritmo é receita com custo: busca linear olha um por um, binária corta o problema pela metade (exige lista ordenada). Ordenar, recursar e memoizar são as ferramentas clássicas — meça antes de otimizar, sempre.',
    projetoFinal: 'Medidor de algoritmos',
    aulas: [
      'Algoritmo e Big O intuitivo',
      'Busca linear e binária',
      'Ordenação: seleção, merge sort, quicksort',
      'Recursao e a pilha de chamadas',
      'Memoização: Fibonacci sem explodir',
    ],
    codigoInicial: 'declarar l = [5, 2, 9, 1, 7]\n// ordene esta lista com o seu algoritmo favorito\nfalar(l)\n',
    desafio: {
      enunciado: 'Ordene a lista em ordem crescente e fale o resultado: [1, 2, 5, 7, 9].',
      entrada: '',
      saidaEsperada: '[1, 2, 5, 7, 9]',
    },
  },
  {
    id: 'm11',
    numero: 'M11',
    titulo: 'Estruturas e grafos',
    descricao: 'Pilha, fila, deque e a rota autônoma com BFS sobre grafos.',
    resumo:
      'Pilha empilha/desempilha (LIFO), fila atende em ordem (FIFO) e grafos ligam vértices por arestas — a arena do robô é um grafo disfarçado. BFS explora por camadas e acha o caminho mínimo; é assim que a rota autônoma é planejada.',
    projetoFinal: 'Rota autônoma (capstone)',
    aulas: [
      'Pilha, fila e deque (Colecoes)',
      'Listas ligadas: conceito',
      'Grafos: vértices, arestas, adjacências',
      'BFS e DFS',
      'Filas de prioridade',
    ],
    codigoInicial: '// arena 2x2: S na origem, X no canto oposto\ndeclarar arena = [["S", "."], [".", "X"]]\nfalar(2)\n',
    desafio: {
      enunciado: 'Na arena 2x2, o menor caminho de S até X tem quantos passos? Fale só o número (distância Manhattan).',
      entrada: '',
      saidaEsperada: '2',
    },
  },
  {
    id: 'm12',
    numero: 'M12',
    titulo: 'Ponte para o Java',
    descricao: 'A mesma programação, na sintaxe da FTC: destino final da trilha.',
    resumo:
      'A FTC roda Java — a Nebula foi a ponte rápida e em português pra você chegar aqui. Os conceitos transferem 100% (variáveis, decisões, loops, funções, objetos), a sintaxe não: ponto e vírgula, chaves, tipos declarados, String com S maiúsculo. Este módulo acontece no VS Code, com JDK, sem runner do browser.',
    projetoFinal: 'Robo em Java (travessia)',
    aulas: [
      'O mesmo programa em Java (ponto e vírgulo, chaves)',
      'Tipos Java: int, double, boolean, String',
      'if / while / for em Java',
      'Métodos static e retorno explícito',
      'Classes Java: construtor, this, getters',
      'ArrayList e HashMap',
      'OnBot Java: o degrau rápido antes do Android Studio',
    ],
    codigoInicial: '// Robo.java (trecho) — a travessia acontece no VS Code\nclass Robo {\n  String nome;\n  int bateria = 100;\n  Robo(String nome) { this.nome = nome; }\n}\n',
    desafio: null,
  },
];
