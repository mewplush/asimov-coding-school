// Exercícios práticos curtos por módulo (além do mini-desafio):
// lacuna (completar), bug (corrigir a escolha certa) e ordenar (Parsons).
// Cada item vale 5 XP (chave `${modulo}-pr-${i}` no progresso).

export type TipoPratica = 'lacuna' | 'bug' | 'ordenar';

export interface ItemPratica {
  tipo: TipoPratica;
  titulo: string;
  explicacao: string;
  // lacuna
  codigo?: string;
  opcoes?: string[];
  correta?: number;
  // bug
  pergunta?: string;
  // ordenar
  linhasCertas?: string[];
}
export const PRATICAS: Record<string, ItemPratica[]> = {
  m01: [
    {
      tipo: 'lacuna',
      titulo: 'Complete a declaração',
      codigo: '___ nome = "Kronos"\nfalar(nome)',
      opcoes: ['declarar', 'guardar', 'var'],
      correta: 0,
      explicacao: 'Em Nebula, variável nasce com declarar nome = valor.',
    },
    {
      tipo: 'ordenar',
      titulo: 'Ordene o programa do menor para o maior',
      explicacao: 'Coloque as linhas na ordem em que o programa executa.',
      linhasCertas: ['declarar robo = "Kronos"', 'declarar bateria = 87', 'falar(robo)', 'falar(bateria)'],
    },
    {
      tipo: 'lacuna',
      titulo: 'Complete a troca de valor',
      explicacao: 'Atribuir troca o valor sem declarar de novo.',
      codigo: 'declarar bateria = 87\nbateria = ____\nfalar(bateria)',
      opcoes: ['87 de novo (erro)', '50', 'declarar 50'],
      correta: 1,
    },
    {
      tipo: 'bug',
      titulo: 'Encontre o conserto',
      explicacao: 'Interpolação cola o valor dentro do texto, sem sair dele.',
      codigo: 'falar("Robo " + nome)',
      pergunta: 'A interpolação sumiu e o nome não existe: qual é o conserto do enunciado?',
      opcoes: ['falar("Robo ${nome}")', 'falar(Robo nome)', 'declarar nome = falar'],
      correta: 0,
    },

  ],
  m02: [
    {
      tipo: 'lacuna',
      titulo: 'Complete a comparação',
      codigo: 'declarar bateria = 15\nse bateria ___ 20 entao\n  falar("VOLTE")\nfim',
      opcoes: ['<', '=', '><'],
      correta: 0,
      explicacao: 'Comparação usa <, > ou ==. O sinal = sozinho atribui valor, não compara.',
    },
    {
      tipo: 'bug',
      titulo: 'Encontre o conserto',
      codigo: 'se bateria = 20 entao\n  falar("cheia")\nfim',
      pergunta: 'O que está errado e qual é a correção?',
      opcoes: ['Nada: está certo', 'Trocar = por == (igualdade compara, atribuição não)', 'Trocar se por enquanto'],
      correta: 1,
      explicacao: 'bateria = 20 tenta atribuir dentro da condição. Comparação de igualdade é ==.',
    },
    {
      tipo: 'lacuna',
      titulo: 'Complete o senão se',
      explicacao: 'A cadeia usa senao se entre o se e o senao final.',
      codigo: 'se bateria < 20 entao\n  falar("VOLTE")\n____ bateria < 50 entao\n  falar("ATENCAO")\nfim',
      opcoes: ['senao se', 'senão', 'elif'],
      correta: 0,
    },
    {
      tipo: 'bug',
      titulo: 'Encontre o conserto',
      explicacao: 'Comparação de igualdade é ==; = sozinho atribui.',
      codigo: 'se bateria = 20 entao\n  falar("cheia")\nfim',
      pergunta: 'Qual é o conserto?',
      opcoes: ['Trocar = por ==', 'Trocar se por enquanto', 'Apagar o fim'],
      correta: 0,
    },

  ],
  m03: [
    {
      tipo: 'lacuna',
      titulo: 'Complete o laço',
      codigo: 'para cada n em [1, 2, 3] ___ \n  falar(n)\nfim',
      opcoes: ['faca', 'entao', 'repita'],
      correta: 0,
      explicacao: 'O laço para cada termina a linha do cabeçalho com a palavra faca.',
    },
    {
      tipo: 'ordenar',
      titulo: 'Ordene o acumulador',
      explicacao: 'A soma precisa começar do zero antes das voltas do laço.',
      linhasCertas: [
        'declarar total = 0',
        'para cada n em [10, 20, 30] faca',
        '  total = total + n',
        'fim',
        'falar(total)',
      ],
    },
    {
      tipo: 'lacuna',
      titulo: 'Complete a contagem',
      explicacao: 'O acumulador soma ele mesmo com o próximo elemento.',
      codigo: 'declarar total = 0\npara cada n em [10, 20, 30] faca\n  total = ____ + n\nfim',
      opcoes: ['total', 'soma', '10'],
      correta: 0,
    },
    {
      tipo: 'bug',
      titulo: 'Encontre o conserto',
      explicacao: 'A condição precisa mudar dentro do corpo, senão é loop infinito.',
      codigo: 'declarar i = 0\nenquanto i < 3 faca\n  falar(i)\nfim',
      pergunta: 'O laço nunca acaba. Qual é o conserto?',
      opcoes: ['Some i = i + 1 dentro do corpo', 'Troque enquanto por se', 'Apague o falar'],
      correta: 0,
    },

  ],
  m04: [
    {
      tipo: 'lacuna',
      titulo: 'Complete o retorno',
      codigo: 'funcao dobra usando (x: inteiro) -> inteiro\n  ___ x * 2\nfim',
      opcoes: ['retornar', 'devolver', 'falar'],
      correta: 0,
      explicacao: 'Função devolve o resultado com retornar. falar() só imprime.',
    },
    {
      tipo: 'bug',
      titulo: 'Encontre o conserto',
      codigo: 'funcao soma usando (a: inteiro, b: inteiro) -> inteiro\n  declarar r = a + b\nfim\nfalar(soma(2, 3))',
      pergunta: 'A função calcula mas imprime nulo. Qual é o conserto?',
      opcoes: ['Trocar declarar r por falar(r)', 'Trocar a segunda linha por retornar a + b', 'Apagar o parâmetro b'],
      correta: 1,
      explicacao: 'Sem retornar, a função termina e devolve nulo. Guarde ou retorne direto a conta.',
    },
    {
      tipo: 'lacuna',
      titulo: 'Complete o retorno anotado',
      explicacao: 'Retorno de função se faz com retornar; falar só imprime.',
      codigo: 'funcao dobro usando (x: inteiro) -> inteiro\n  ____ x * 2\nfim',
      opcoes: ['retornar', 'falar', 'devolver'],
      correta: 0,
    },
    {
      tipo: 'bug',
      titulo: 'Encontre o conserto',
      explicacao: 'Guardar na variável não devolve nada: falta o retornar.',
      codigo: 'funcao soma usando (a: inteiro, b: inteiro) -> inteiro\n  declarar r = a + b\nfim\nfalar(soma(2, 3))',
      pergunta: 'A função devolve nulo. Qual é o conserto?',
      opcoes: ['retornar a + b no lugar do declarar', 'falar(r) dentro da função', 'Apagar o parâmetro b'],
      correta: 0,
    },

  ],
  m05: [
    {
      tipo: 'lacuna',
      titulo: 'Complete o acesso',
      codigo: 'declarar estoque = {motor: 2, roda: 4}\nfalar(estoque[___])',
      opcoes: ['"roda"', 'roda', '4'],
      correta: 0,
      explicacao: 'Chave de dicionário em texto se acessa com estoque["roda"].',
    },
    {
      tipo: 'ordenar',
      titulo: 'Ordene a leitura do dicionário',
      explicacao: 'Primeiro declare o dicionário, depois acesse as chaves.',
      linhasCertas: [
        'declarar peca = {motor: 2, roda: 4}',
        'declarar total = peca["motor"] + peca["roda"]',
        'falar(total)',
      ],
    },
    {
      tipo: 'lacuna',
      titulo: 'Complete o acesso ao dicionário',
      explicacao: 'Chave de texto se acessa com aspas: estoque["motor"].',
      codigo: 'declarar estoque = {motor: 2}\nfalar(estoque[____])',
      opcoes: ['"motor"', 'motor', '0'],
      correta: 0,
    },
    {
      tipo: 'bug',
      titulo: 'Encontre o conserto',
      explicacao: 'Chave ausente dá erro: cheque com contem(chaves(...)) antes de acessar.',
      codigo: 'declarar estoque = {motor: 2}\nfalar(estoque["roda"])',
      pergunta: 'A chave roda não existe. Qual é o conserto robusto?',
      opcoes: ['Checar com contem(chaves(estoque), "roda") antes', 'Trocar roda por motor no print', 'Apagar o dicionário'],
      correta: 0,
    },

  ],
  m06: [
    {
      tipo: 'lacuna',
      titulo: 'Complete a proteção',
      codigo: 'tentar\n  declarar x = inteiro("abc")\n  falar(x)\n___ erro\n  falar("pegou")\nfim',
      opcoes: ['capturar', 'pegar', 'trate'],
      correta: 0,
      explicacao: 'O bloco que trata o erro abre com a palavra capturar.',
    },
    {
      tipo: 'bug',
      titulo: 'Encontre o conserto',
      codigo: 'declarar x = inteiro("abc")\nfalar(x)',
      pergunta: 'A conversão de "abc" derruba o programa. Qual é o conserto?',
      opcoes: ['Envolver a conversão num tentar/capturar', 'Escrever inteiro(abc) sem aspas', 'Trocar falar por declarar'],
      correta: 0,
      explicacao: '"abc" não vira inteiro: proteja a conversão com tentar/capturar para o programa continuar.',
    },
    {
      tipo: 'lacuna',
      titulo: 'Complete a proteção',
      explicacao: 'O bloco protegido abre com tentar; o erro cai no capturar.',
      codigo: '____\n  declarar x = inteiro(entrada())\n  falar(x)\ncapturar erro\n  falar("invalido")\nfim',
      opcoes: ['tentar', 'segurar', 'proteger'],
      correta: 0,
    },
    {
      tipo: 'bug',
      titulo: 'Encontre o conserto',
      explicacao: 'Capturar vazio engole o erro; trate imprimindo erro.mensagem.',
      codigo: 'tentar\n  declarar x = inteiro("abc")\ncapturar erro\nfim',
      pergunta: 'O capturar está vazio e o defeito some. Qual é o conserto?',
      opcoes: ['Imprimir a mensagem do erro no capturar', 'Apagar o tentar', 'Trocar capturar por senao'],
      correta: 0,
    },

  ],
  m07: [
    {
      tipo: 'lacuna',
      titulo: 'Complete a importação',
      codigo: 'de texto importar Texto\nfalar(Texto.___("nebula"))',
      opcoes: ['maiusculo', 'gritar', 'forte'],
      correta: 0,
      explicacao: 'Texto.maiusculo() é o método da stdlib que converte para maiúsculas.',
    },
    {
      tipo: 'ordenar',
      titulo: 'Ordene o ponto de entrada',
      explicacao: 'O app.neb roda de cima para baixo, como qualquer programa.',
      linhasCertas: ['de texto importar Texto', 'falar(Texto.maiusculo("frota"))'],
    },
    {
      tipo: 'lacuna',
      titulo: 'Complete o comando de rodar',
      explicacao: 'neb run app.neb executa o ponto de entrada do projeto.',
      codigo: 'neb ____ app.neb',
      opcoes: ['run', 'start', 'build'],
      correta: 0,
    },
    {
      tipo: 'bug',
      titulo: 'Encontre o conserto',
      explicacao: 'O validador procura app.neb na raiz do zip: nada de pasta aninhada.',
      codigo: 'caminho: projeto/projeto/app.neb',
      pergunta: 'O zip ficou com pasta dentro de pasta. Qual é o conserto?',
      opcoes: ['Zipar o conteúdo da pasta do projeto, com app.neb na raiz do zip', 'Renomear para principal.neb', 'Apagar o modulos/'],
      correta: 0,
    },

  ],
  m08: [
    {
      tipo: 'lacuna',
      titulo: 'Complete a leitura do arquivo',
      codigo: 'declarar texto = ____("dados/partida.log")',
      opcoes: ['ler_arquivo', 'abrir_arquivo', 'ler'],
      correta: 0,
      explicacao: 'ler_arquivo(caminho) devolve o arquivo inteiro como texto.',
    },
    {
      tipo: 'ordenar',
      titulo: 'Ordene o processamento do log',
      explicacao: 'Leia o arquivo, quebre em linhas e só trate as que têm pts.',
      linhasCertas: [
        'declarar linhas = dividir(ler_arquivo("dados/partida.log"), "\n")',
        'para cada linha em linhas faca',
        '  se regex_testar("pts=[0-9]+", linha) entao',
        '    falar(linha)',
        '  fim',
        'fim',
      ],
    },
    {
      tipo: 'lacuna',
      titulo: 'Complete a leitura linha a linha',
      explicacao: 'dividir pelo caractere de quebra de linha separa o log em linhas.',
      codigo: 'declarar linhas = dividir(ler_arquivo("dados/partida.log"), ____)',
      opcoes: ['"\n"', '","', '"linha"'],
      correta: 0,
    },
    {
      tipo: 'bug',
      titulo: 'Encontre o conserto',
      explicacao: 'Log contínuo se anexa; escrever sobrescreve do zero.',
      codigo: 'escrever_arquivo("relatorio.txt", "cabecalho\\n")',
      pergunta: 'A cada execução o relatório recomeça do zero e perde o histórico. Qual é o conserto?',
      opcoes: ['Usar anexar_arquivo para acrescentar', 'Apagar o arquivo antes', 'Trocar txt por json'],
      correta: 0,
    },

  ],
  m09: [
    {
      tipo: 'lacuna',
      titulo: 'Complete o construtor',
      codigo: 'classe Robo\n  construtor(esse, nome)\n    esse.nome = ___\n  fim\nfim',
      opcoes: ['nome', 'esse.nome', '"Robo"'],
      correta: 0,
      explicacao: 'esse.nome recebe o valor do parâmetro nome que chegou ao construtor.',
    },
    {
      tipo: 'ordenar',
      titulo: 'Ordene a criação do objeto',
      explicacao: 'A classe vem antes do objeto criado a partir dela.',
      linhasCertas: [
        'classe Robo',
        '  construtor(esse, nome)',
        '    esse.nome = nome',
        '  fim',
        'fim',
        'declarar r = Robo("Kronos")',
        'falar(r.nome)',
      ],
    },
    {
      tipo: 'lacuna',
      titulo: 'Complete o campo no método',
      explicacao: 'O campo certo é esse.bateria, com o esse. na frente.',
      codigo: 'funcao status usando (esse) -> texto\n  retornar "${esse.nome}: ${esse.____}%"\nfim',
      opcoes: ['bateria', 'nome de novo', 'status'],
      correta: 0,
    },
    {
      tipo: 'bug',
      titulo: 'Encontre o conserto',
      explicacao: 'Campo nasce no construtor: sem isso, r.bateria não tem valor.',
      codigo: 'classe Robo\n  construtor(esse, nome)\n    esse.nome = nome\n  fim\nfim\ndeclarar r = Robo("Kronos")\nfalar(r.bateria)',
      pergunta: 'bateria nunca foi inicializada. Qual é o conserto?',
      opcoes: ['Inicializar esse.bateria no construtor', 'Declarar bateria fora da classe', 'Chamar status()'],
      correta: 0,
    },

  ],
  m10: [
    {
      tipo: 'lacuna',
      titulo: 'Complete a herança',
      codigo: 'classe RoboMecanum ___ Robo\n  funcao mover usando (esse) -> texto\n    retornar "strafing"\n  fim\nfim',
      opcoes: ['extende', 'de', 'herda'],
      correta: 0,
      explicacao: 'Subclasse se declara com extende: classe Filho extende Pai.',
    },
    {
      tipo: 'bug',
      titulo: 'Encontre o conserto',
      codigo: 'declarar r = RoboMecanum()\nfalar(r.mover())',
      pergunta: 'Se RoboMecanum extende Robo mas não define mover(), o que acontece? Para strafing, qual é o conserto?',
      opcoes: ['Nada: herança copia tudo sozinha', 'Definir mover() dentro de RoboMecanum com retornar "strafing"', 'Chamar Robo.mover(r) na mão'],
      correta: 1,
      explicacao: 'Sem método na subclasse, vale o da classe-mãe. Sobrescreva mover() em RoboMecanum.',
    },
    {
      tipo: 'lacuna',
      titulo: 'Complete a herança',
      explicacao: 'Subclasse se declara com extende: classe Filho extende Pai.',
      codigo: 'classe RoboTanque ____ Robo\n  funcao mover usando (esse) -> texto\n    retornar "girando"\n  fim\nfim',
      opcoes: ['extende', 'de', 'herda'],
      correta: 0,
    },
    {
      tipo: 'bug',
      titulo: 'Encontre o conserto',
      explicacao: 'Sem sobrescrita, vale o método da base: defina mover() na subclasse.',
      codigo: 'classe Robo\n  funcao mover usando (esse) -> texto\n    retornar "andando"\n  fim\nfim\nclasse RoboTanque extende Robo\nfim\nfalar(RoboTanque().mover())',
      pergunta: 'O tanque andou em vez de girar. Qual é o conserto?',
      opcoes: ['Sobrescrever mover() no RoboTanque', 'Chamar Robo.mover() na mão', 'Apagar a base'],
      correta: 0,
    },

  ],
  m11: [
    {
      tipo: 'lacuna',
      titulo: 'Complete a busca',
      codigo: 'se lista[i] ___ alvo entao\n  retornar i\nfim',
      opcoes: ['==', '=', '><'],
      correta: 0,
      explicacao: 'Testar igualdade na busca é ==. = atribuiria o alvo por cima da lista.',
    },
    {
      tipo: 'ordenar',
      titulo: 'Ordene a busca linear',
      explicacao: 'O índice começa em 0 e só anda depois de testar.',
      linhasCertas: [
        'declarar i = 0',
        'enquanto i < tamanho(lista) faca',
        '  se lista[i] == alvo entao',
        '    retornar i',
        '  fim',
        '  i = i + 1',
        'fim',
      ],
    },
    {
      tipo: 'lacuna',
      titulo: 'Complete a busca binária',
      explicacao: 'Achou o alvo no meio: o retorno devolve o índice.',
      codigo: 'se lista[meio] == alvo entao\n  ____ meio\nfim',
      opcoes: ['retornar', 'falar', 'sair'],
      correta: 0,
    },
    {
      tipo: 'bug',
      titulo: 'Encontre o conserto',
      explicacao: 'Índices válidos vão até tamanho-1: o limite certo é <.',
      codigo: 'declarar i = 0\nenquanto i <= tamanho(l) faca\n  i = i + 1\nfim',
      pergunta: 'Com lista de 5 itens, o laço estoura no índice 5. Qual é o conserto?',
      opcoes: ['i < tamanho(l) em vez de i <= tamanho(l)', 'Trocar enquanto por se', 'Apagar o l[i]'],
      correta: 0,
    },

  ],
  m12: [
    {
      tipo: 'lacuna',
      titulo: 'Complete o acesso aos vizinhos',
      codigo: 'declarar grafo = {A: ["B", "C"], B: ["D"]}\ndeclarar vizinhos = grafo[___]',
      opcoes: ['"A"', 'A', '0'],
      correta: 0,
      explicacao: 'No dicionário do grafo, a chave "A" guarda a lista de vizinhos de A.',
    },
    {
      tipo: 'bug',
      titulo: 'Encontre o conserto',
      codigo: 'declarar fila = ["A"]\ndeclarar atual = fila[0]\nfalar(atual)',
      pergunta: 'Para montar a fila da BFS tirando o primeiro elemento, o que falta no lugar de só ler fila[0]?',
      opcoes: ['Nada, ler já remove', 'Usar uma operação que remove o primeiro e devolve quem saiu (a fila anda)', 'Apagar a lista inteira'],
      correta: 1,
      explicacao: 'Na BFS você consome a fila: tira o primeiro (quem sai), visita os vizinhos e coloca no fim.',
    },
    {
      tipo: 'lacuna',
      titulo: 'Complete a marcação da BFS',
      explicacao: 'Marca visitado ao entrar na fila, senão o nó entra duas vezes.',
      codigo: 'visitados[vizinho] = ____\nfila.colocar(vizinho)',
      opcoes: ['verdadeiro', 'falso', 'nulo'],
      correta: 0,
    },
    {
      tipo: 'bug',
      titulo: 'Encontre o conserto',
      explicacao: 'Sem marcar visitados, o grafo cíclico visita os mesmos nós eternamente.',
      codigo: 'declarar fila = ["A"]\nenquanto tamanho(fila) > 0 faca\n  declarar atual = estourar(fila, 0)\n  para cada vizinho em grafo[atual] faca\n    fila.colocar(vizinho)\n  fim\nfim',
      pergunta: 'A BFS nunca termina. Qual é o conserto?',
      opcoes: ['Marcar visitados e só enfileirar quem é novo', 'Trocar a fila por uma pilha', 'Apagar o grafo'],
      correta: 0,
    },

  ],
  m13: [
    {
      tipo: 'lacuna',
      titulo: 'Complete o Java',
      codigo: 'System.out._____("arena");',
      opcoes: ['println', 'falar', 'mostrar'],
      correta: 0,
      explicacao: 'Em Java, imprimir usa System.out.println(...).',
    },
    {
      tipo: 'bug',
      titulo: 'Encontre o conserto',
      codigo: 'class Main {\n  public static void main(String[] args) {\n    System.out.println("7 + 2");\n  }\n}',
      pergunta: 'Isso imprime o texto 7 + 2. Para imprimir o número 9, qual é o conserto?',
      opcoes: ['Trocar println por falar', 'Tirar as aspas: println(7 + 2)', 'Adicionar um ponto final'],
      correta: 1,
      explicacao: 'Com aspas é texto literal. Sem aspas, o Java calcula 7 + 2 e imprime 9.',
    },
  ],
  m14: [
    {
      tipo: 'lacuna',
      titulo: 'Complete o encapsulamento',
      codigo: 'class Robo {\n  ______ String nome;',
      opcoes: ['private', 'publico', 'escondido'],
      correta: 0,
      explicacao: 'private impede o acesso direto: de fora, só métodos públicos mexem no campo.',
    },
    {
      tipo: 'bug',
      titulo: 'Encontre o conserto',
      codigo: 'if (nome == "Kronos") {\n  System.out.println("achou");\n}',
      pergunta: 'Comparar String com == não compara o conteúdo. Qual é a correção?',
      opcoes: ['nome.equals("Kronos")', 'nome = "Kronos"', 'nome.compare("Kronos")'],
      correta: 0,
      explicacao: 'Texto em Java se compara com .equals: a == b compara endereços, não conteúdo.',
    },
  ],
  m15: [
    {
      tipo: 'lacuna',
      titulo: 'Complete a deadzone',
      codigo: 'if (Math.abs(frente) < ____) { frente = 0; }',
      opcoes: ['0.05', '50', 'true'],
      correta: 0,
      explicacao: 'Abaixo do limiar (aqui 0.05), o stick parado vira zero: é a deadzone contra ruído.',
    },
    {
      tipo: 'bug',
      titulo: 'Encontre o conserto',
      codigo: 'public void loop() {\n  Thread.sleep(1000);\n  motor.setPower(1);\n}',
      pergunta: 'O sleep dentro do loop congela o robô. Qual é o conserto?',
      opcoes: ['Aumentar o sleep', 'Tirar o sleep: comandar a cada ciclo sem bloquear', 'Repintar o motor'],
      correta: 1,
      explicacao: 'O loop roda centenas de vezes por segundo: nada de dormir ou esperar dentro dele.',
    },
  ],
  m16: [
    {
      tipo: 'lacuna',
      titulo: 'Complete o controle proporcional',
      codigo: 'double pot = ______ * erro;',
      opcoes: ['ganho', 'soma', 'tick'],
      correta: 0,
      explicacao: 'Controle P é ganho vezes erro, saturado entre -1 e 1.',
    },
    {
      tipo: 'ordenar',
      titulo: 'Ordene a máquina de estados do autônomo',
      explicacao: 'O ciclo completo da oficina, na ordem em que os estados se sucedem.',
      linhasCertas: ['ANDAR', 'GIRAR', 'ALINHAR', 'COLETAR', 'ESTACIONAR'],
    },
  ],
};
