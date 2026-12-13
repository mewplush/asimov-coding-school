// Quiz de fechamento por módulo (3 perguntas cada, estilo Khan Academy/freeCodeCamp).
export interface PerguntaQuiz {
  pergunta: string;
  opcoes: string[];
  correta: number;
  explicacao: string;
}
export const QUIZ: Record<string, PerguntaQuiz[]> = {
  m01: [
    {
      pergunta: 'O que `falar("oi")` faz?',
      opcoes: ['Guarda oi numa variável', 'Imprime oi na tela', 'Termina o programa'],
      correta: 1,
      explicacao: 'falar() imprime o valor na saída do programa.',
    },
    {
      pergunta: 'Como se cria a variável robo guardando "Kronos"?',
      opcoes: ['declarar robo = "Kronos"', 'robo := "Kronos"', 'var robo "Kronos"'],
      correta: 0,
      explicacao: 'Em Nebula: declarar nome = valor.',
    },
    {
      pergunta: 'Para que serve `entrada()`?',
      opcoes: ['Imprimir um texto', 'Ler uma linha digitada', 'Criar uma variável'],
      correta: 1,
      explicacao: 'entrada() lê uma linha e devolve um texto (ou nulo no fim).',
    },
    {
      pergunta: 'O que falar("42") imprime na tela?',
      opcoes: ['42, como número', '42, como texto (as aspas não aparecem)', 'Erro de sintaxe'],
      correta: 1,
      explicacao: 'Aspas marcam texto: o 42 sai como texto, sem as aspas.',
    },
    {
      pergunta: 'declarar bateria = 87, depois bateria = 50. Quanto vale bateria no fim?',
      opcoes: ['87', '50', 'Erro: declarar duas vezes'],
      correta: 1,
      explicacao: 'Atribuir de novo troca o valor da variável já declarada.',
    },
    {
      pergunta: 'A interpolação "${...}" funciona:',
      opcoes: ['dentro de qualquer texto', 'só dentro de aspas duplas', 'só com números'],
      correta: 1,
      explicacao: 'Interpolação só existe dentro de aspas duplas.',
    },

  ],
  m02: [
    {
      pergunta: 'Qual símbolo testa igualdade em Nebula?',
      opcoes: ['=', '==', '==='],
      correta: 1,
      explicacao: '= atribui valor; == compara igualdade.',
    },
    {
      pergunta: 'Com bateria = 15, o que imprime? se bateria < 20 entao falar("VOLTE") senao falar("SIGA") fim',
      opcoes: ['VOLTE', 'SIGA', 'Erro de sintaxe'],
      correta: 0,
      explicacao: '15 < 20 é verdadeiro, então roda o bloco do se.',
    },
    {
      pergunta: 'Qual é o resultado de `verdadeiro e falso`?',
      opcoes: ['verdadeiro', 'nulo', 'falso'],
      correta: 2,
      explicacao: 'No e, os dois precisam ser verdadeiros.',
    },
    {
      pergunta: 'Com bateria = 20, a comparação bateria < 20 vale:',
      opcoes: ['verdadeiro', 'falso', 'erro'],
      correta: 1,
      explicacao: '20 não é menor que 20: vale falso.',
    },
    {
      pergunta: 'Com bateria = 15, a condição (bateria < 20 ou bateria > 90) vale:',
      opcoes: ['verdadeiro', 'falso', 'erro'],
      correta: 0,
      explicacao: 'Basta um lado ser verdadeiro para o ou ser verdadeiro (curto-circuito).',
    },
    {
      pergunta: 'Escrever se x = 5 usa atribuição quando a intenção era comparar. O correto é:',
      opcoes: ['se x == 5 entao', 'se x := 5 entao', 'se x igual 5 entao'],
      correta: 0,
      explicacao: 'Igualdade se escreve com duas barras de igual: ==.',
    },

  ],
  m03: [
    {
      pergunta: 'Em [10, 20, 30], qual índice guarda o 20?',
      opcoes: ['l[2]', 'l[1]', 'l[20]'],
      correta: 1,
      explicacao: 'Índices começam em 0: l[0]=10, l[1]=20, l[2]=30.',
    },
    {
      pergunta: 'O que `l.colocar(40)` faz?',
      opcoes: ['Adiciona 40 no fim da lista', 'Troca o primeiro item por 40', 'Conta quantos itens são 40'],
      correta: 0,
      explicacao: 'colocar() anexa o valor no fim da lista.',
    },
    {
      pergunta: 'Um `enquanto` cuja condição nunca muda vira:',
      opcoes: ['Um loop infinito', 'Um loop executado uma vez', 'Um erro de sintaxe'],
      correta: 0,
      explicacao: 'Sem caminho para a condição ficar falsa, o loop nunca termina.',
    },
    {
      pergunta: 'Em [10, 20, 30], l[0] vale:',
      opcoes: ['20', '10', '0'],
      correta: 1,
      explicacao: 'Índices começam em 0: l[0] é o primeiro elemento.',
    },
    {
      pergunta: 'O laço para cada roda quantas vezes numa lista de 4 elementos?',
      opcoes: ['3', '4', 'Quantidade de elementos mais 1'],
      correta: 1,
      explicacao: 'Uma volta por elemento da lista.',
    },
    {
      pergunta: 'Um enquanto cuja condição nunca muda dentro do corpo vira:',
      opcoes: ['Um erro de sintaxe', 'Um loop infinito', 'Um laço que roda uma vez'],
      correta: 1,
      explicacao: 'A condição continua verdadeira para sempre: loop infinito.',
    },

  ],
  m04: [
    {
      pergunta: 'Uma função sem nenhum `retornar` devolve:',
      opcoes: ['0', 'O último valor calculado', 'nulo'],
      correta: 2,
      explicacao: 'Sem retornar explícito, o resultado é nulo silencioso.',
    },
    {
      pergunta: 'Para que serve um parâmetro com valor padrão, como `ano: inteiro = 2026`?',
      opcoes: ['Obrigatório em toda chamada', 'Usado quando a chamada omite o argumento', 'Torna a função recursiva'],
      correta: 1,
      explicacao: 'Quem chama sem o argumento usa o valor padrão.',
    },
    {
      pergunta: 'Variável declarada dentro da função é:',
      opcoes: ['Global', 'Local: só existe durante a chamada', 'Compartilhada com todo o programa'],
      correta: 1,
      explicacao: 'Escopo local nasce na chamada e morre no retorno.',
    },
    {
      pergunta: 'Uma função sem retornar nada devolve:',
      opcoes: ['0', 'nulo', 'A última variável'],
      correta: 1,
      explicacao: 'Sem retornar, a função devolve nulo silenciosamente.',
    },
    {
      pergunta: 'funcao soma usando (a, b) chamada como soma(2, 3): aqui a vale:',
      opcoes: ['3', '2', '5'],
      correta: 1,
      explicacao: 'Argumentos são posicionais: o primeiro vai para a, o segundo para b.',
    },
    {
      pergunta: 'Uma variável declarada dentro de uma função é visível fora dela?',
      opcoes: ['Sim, sempre', 'Não: o escopo dela é a função', 'Só se for global'],
      correta: 1,
      explicacao: 'Declarar dentro da função cria variável local, que não vaza.',
    },

  ],
  m05: [
    {
      pergunta: 'Como se lê o valor da chave "motor" num dicionário estoque?',
      opcoes: ['estoque.motor', 'estoque(0)', 'estoque["motor"]'],
      correta: 2,
      explicacao: 'Dicionário se acessa por chave: d["chave"].',
    },
    {
      pergunta: 'O que faz `Json.analisar(s)`?',
      opcoes: ['Transforma texto JSON em valores Nebula', 'Imprime o texto formatado', 'Apaga as chaves do JSON'],
      correta: 0,
      explicacao: 'analisar() converte o texto JSON em dicionários, listas e textos.',
    },
    {
      pergunta: 'Para usar a classe Texto da stdlib, é preciso:',
      opcoes: ['Copiar o código de texto.neb para o seu arquivo', 'Importar com de texto importar Texto', 'Declarar a classe de novo no seu programa'],
      correta: 1,
      explicacao: 'Importação traz o nome do módulo para o seu arquivo.',
    },
    {
      pergunta: 'estoque = {motor: 2, roda: 4}. estoque["motor"] vale:',
      opcoes: ['2', 'motor', 'Erro'],
      correta: 0,
      explicacao: 'A chave "motor" guarda o valor 2.',
    },
    {
      pergunta: 'chaves(d) devolve:',
      opcoes: ['Os valores', 'Uma lista com as chaves do dicionário', 'O tamanho'],
      correta: 1,
      explicacao: 'chaves() lista as chaves; valores() lista os valores.',
    },
    {
      pergunta: 'Json.analisar(texto) faz o caminho contrário do texto_de: ela',
      opcoes: ['apaga o JSON', 'transforma texto JSON em dicionário/lista', 'imprime o texto'],
      correta: 1,
      explicacao: 'analisar lê o texto JSON e reconstrói os dados.',
    },

  ],
  m06: [
    {
      pergunta: 'O que a primeira linha de uma mensagem de erro indica?',
      opcoes: ['O tipo do erro e onde aconteceu', 'A solução completa do problema', 'Quantas linhas o programa tem'],
      correta: 0,
      explicacao: 'Arquivo, linha e coluna vêm logo no começo da mensagem.',
    },
    {
      pergunta: 'Para que serve o bloco capturar num tentar/capturar?',
      opcoes: ['Repetir o bloco até funcionar', 'Tratar a falha sem derrubar o programa', 'Apagar o erro do histórico'],
      correta: 1,
      explicacao: 'capturar recebe o erro para o programa tratar e seguir.',
    },
    {
      pergunta: 'Reduzir o problema a um programinha mínimo que reproduz o defeito é:',
      opcoes: ['Uma técnica de depuração', 'Uma forma de esconder o erro', 'Só para programas grandes'],
      correta: 0,
      explicacao: 'Problema mínimo reproduzível é o caminho mais rápido até a causa.',
    },
    {
      pergunta: 'Um capturar vazio (sem tratar) é problema porque:',
      opcoes: ['Gasta memória', 'Engole o erro: o defeito some e volta pior', 'Proíbe o programa de rodar'],
      correta: 1,
      explicacao: 'Capturar sem tratar esconde o defeito em vez de corrigi-lo.',
    },
    {
      pergunta: 'conferir cond usando "Tipo" detalhes "..." serve para:',
      opcoes: ['Imprimir a condição', 'Declarar pré-condição com erro tipado e mensagem boa', 'Pular a função'],
      correta: 1,
      explicacao: 'É a pré-condição: se falhar, levanta o Tipo com os detalhes.',
    },
    {
      pergunta: 'Bug intermitente: o primeiro passo de depuração mais útil é:',
      opcoes: ['Reescrever tudo', 'Reduzir ao menor caso que reproduz', 'Trocar de editor'],
      correta: 1,
      explicacao: 'Isolar o menor caso que reproduz acelera qualquer caça ao defeito.',
    },

  ],
  m07: [
    {
      pergunta: 'Qual é o ponto de entrada de um projeto Nebula no VS Code?',
      opcoes: ['projeto.neb', 'main.go', 'app.neb na raiz'],
      correta: 2,
      explicacao: 'O validador e o neb run executam o app.neb (fallback main.neb).',
    },
    {
      pergunta: 'O que vai dentro do zip de entrega?',
      opcoes: ['A pasta do projeto, sem lixo como target/', 'Só o executável gerado', 'Todos os arquivos do computador'],
      correta: 0,
      explicacao: 'Zipa a pasta do projeto limpa: app.neb e os módulos.',
    },
    {
      pergunta: 'Para que serve o painel Problems do VS Code?',
      opcoes: ['Listar diagnósticos do compilador clicáveis', 'Mostrar a saída do programa', 'Baixar a extensão Nebula'],
      correta: 0,
      explicacao: 'Problems reúne os erros com arquivo e linha para corrigir.',
    },
    {
      pergunta: 'O arquivo obrigatório na raiz de um projeto Nebula é:',
      opcoes: ['principal.neb', 'app.neb', 'main.java'],
      correta: 1,
      explicacao: 'app.neb é o ponto de entrada que o validador procura (main.neb é fallback).',
    },
    {
      pergunta: 'Uma mensagem de commit boa diz:',
      opcoes: ['asdf', 'tudo junto', 'O porquê da mudança'],
      correta: 2,
      explicacao: 'Mensagem que explica o porquê: é assim que equipes trabalham em duas pessoas no mesmo código.',
    },
    {
      pergunta: 'de modulos.manobras importar avancar significa:',
      opcoes: ['Importar a biblioteca padrão', 'Importar avancar do módulo próprio manobras', 'Rodar o módulo'],
      correta: 1,
      explicacao: 'É o import local: a função vive em modulos/manobras.neb.',
    },

  ],
  m08: [
    {
      pergunta: 'Para ler um arquivo de texto inteiro em Nebula, qual é a chamada certa?',
      opcoes: ['ler_arquivo("dados/partida.log")', ' ler("partida.log")', 'arquivo.ler("partida.log")'],
      correta: 0,
      explicacao: 'ler_arquivo(caminho) devolve o texto inteiro; o caminho é relativo à pasta do projeto.',
    },
    {
      pergunta: 'Qual a diferença entre escrever_arquivo e anexar_arquivo?',
      opcoes: ['Nenhuma', 'escrever sobrescreve tudo; anexar acrescenta no fim', 'anexar apaga o arquivo antes'],
      correta: 1,
      explicacao: 'Sobrescrever apaga o conteúdo anterior; anexar acrescenta ao final, criando o arquivo se precisar.',
    },
    {
      pergunta: 'regex_buscar("pts=([0-9]+)", "T=1s pts=42") devolve, no campo grupos, o quê?',
      opcoes: ['"pts=42"', '"42"', '42 (número)'],
      correta: 1,
      explicacao: 'O grupo 1 é só o que está entre parênteses: o texto "42".',
    },
    {
      pergunta: 'Para acrescentar ao fim de um relatório sem apagar o anterior, usa-se:',
      opcoes: ['escrever_arquivo', 'anexar_arquivo', 'ler_arquivo'],
      correta: 1,
      explicacao: 'anexar_arquivo acrescenta ao fim (criando se preciso); escrever sobrescreve.',
    },
    {
      pergunta: 'Ler um log gigante linha a linha serve para:',
      opcoes: ['Economizar memória processando um registro por vez', 'Apagar o arquivo', 'Ordenar o log'],
      correta: 0,
      explicacao: 'Processar em fluxo evita carregar tudo de uma vez.',
    },
    {
      pergunta: 'Uma regex gananciosa demais pode:',
      opcoes: ['Comer texto além do desejado', 'Apagar o arquivo', 'Travar o editor'],
      correta: 0,
      explicacao: 'Quantificadores gulosos casam o máximo possível: comente e teste o padrão.',
    },

  ],
  m09: [
    {
      pergunta: 'Qual é a diferença entre classe e objeto?',
      opcoes: ['São a mesma coisa', 'Objeto é uma instância da classe, com seus próprios valores', 'Classe roda, objeto só imprime'],
      correta: 1,
      explicacao: 'A classe é a planta; cada objeto nasce com seu estado.',
    },
    {
      pergunta: 'Dentro de um método, o que é `esse`?',
      opcoes: ['O nome da classe', 'O próprio objeto da chamada', 'Uma variável global especial'],
      correta: 1,
      explicacao: 'esse é o objeto sendo manipulado, como em esse.bateria.',
    },
    {
      pergunta: 'Quando o construtor(esse, ...) roda?',
      opcoes: ['Toda vez que um método é chamado', 'Uma vez, na criação do objeto', 'Só no fim do programa'],
      correta: 1,
      explicacao: 'O construtor inicializa os campos na criação.',
    },
    {
      pergunta: 'Duas instâncias da mesma classe dividem a bateria?',
      opcoes: ['Sim, é a mesma variável', 'Não: cada instância tem o próprio estado', 'Só se tiverem o mesmo nome'],
      correta: 1,
      explicacao: 'Cada objeto nasce do construtor com o próprio estado.',
    },
    {
      pergunta: 'esse.bateria dentro de um método se refere a:',
      opcoes: ['À bateria da classe inteira', 'Ao campo bateria do objeto que recebeu a chamada', 'A uma variável global'],
      correta: 1,
      explicacao: 'esse é o objeto da chamada; o campo é dele.',
    },
    {
      pergunta: 'O método texto() serve para:',
      opcoes: ['Apagar o objeto', 'Converter o objeto em texto (falar e interpolação usam)', 'Contar objetos'],
      correta: 1,
      explicacao: 'texto() devolve a representação do objeto como string.',
    },

  ],
  m10: [
    {
      pergunta: 'O que `classe RoboMecanum extende Robo` significa?',
      opcoes: ['RoboMecanum substitui Robo no programa', 'RoboMecanum herda campos e métodos de Robo', 'As duas classes ficam iguais'],
      correta: 1,
      explicacao: 'A filha herda da mãe e especializa o que precisa.',
    },
    {
      pergunta: 'Polimorfismo é:',
      opcoes: ['Ter várias classes com o mesmo nome', 'A mesma chamada correr a versão de cada subclasse', 'Um método que nunca é chamado'],
      correta: 1,
      explicacao: 'mover() chamado num RoboMecanum roda a versão dele.',
    },
    {
      pergunta: 'Encapsular um campo como _saldo significa:',
      opcoes: ['Esconder o detalhe atrás de métodos públicos', 'Apagar o campo quando o programa acaba', 'Tornar o campo global'],
      correta: 0,
      explicacao: 'Quem usa só enxerga depositar/sacar; o interno é da classe.',
    },
    {
      pergunta: 'Uma subclasse com extende recebe de graça da base:',
      opcoes: ['Só o nome', 'Campos e métodos não sobrescritos', 'Os arquivos da base'],
      correta: 1,
      explicacao: 'O que não é sobrescrito vem herdado da base.',
    },
    {
      pergunta: 'Polimorfismo na frota significa:',
      opcoes: ['Robôs com cores diferentes', 'O mesmo chamado mover() com comportamentos diferentes por subclasse', 'Vários construtores iguais'],
      correta: 1,
      explicacao: 'Mesmo chamado, comportamento da subclasse: strombing no mecanum, girando no tanque.',
    },
    {
      pergunta: 'Se a escola declara um método abstrato na base (conferir falso) e a subclasse não sobrescreve, o que acontece ao chamar?',
      opcoes: ['Usa o da base sem reclamar', 'Falha com a mensagem pedindo para sobrescrever', 'Cria um método vazio'],
      correta: 1,
      explicacao: 'A base abstrata cobra a implementação: sem sobrescrever, o conferir falha com mensagem boa.',
    },

  ],
  m11: [
    {
      pergunta: 'A busca binária exige o quê da lista?',
      opcoes: ['Que esteja vazia', 'Que esteja ordenada', 'Que tenha só números'],
      correta: 1,
      explicacao: 'Sem ordem, descartar metades não funciona.',
    },
    {
      pergunta: 'Toda função recursiva precisa de:',
      opcoes: ['Um caso-base que responde sem chamar a si mesma', 'Um loop enquanto junto', 'Um parâmetro global'],
      correta: 0,
      explicacao: 'Sem caso-base, a pilha de chamadas nunca termina.',
    },
    {
      pergunta: 'O que a memoização faz no Fibonacci recursivo?',
      opcoes: ['Apaga os resultados antigos', 'Guarda resultados já calculados para não recalcular', 'Transforma recursão em loop infinito'],
      correta: 1,
      explicacao: 'Guardar cada fib conhecido troca espaço por tempo.',
    },
    {
      pergunta: 'Para a busca binária funcionar, a lista precisa estar:',
      opcoes: ['Cheia', 'Ordenada', 'Sem repetidos'],
      correta: 1,
      explicacao: 'Dividir pela metade só vale em lista ordenada.',
    },
    {
      pergunta: 'No insertion sort, o que se conta como comparação?',
      opcoes: ['Cada troca', 'Cada teste l[j] > chave', 'Cada volta do laço externo'],
      correta: 1,
      explicacao: 'Contagem honesta: cada comparação elemento a elemento.',
    },
    {
      pergunta: 'Crescimento quadrático (n²) significa que:',
      opcoes: ['Dobrar a entrada dobra o custo', 'Dobrar a entrada quadruplica o custo', 'O custo não muda'],
      correta: 1,
      explicacao: 'Quadrático: n=20 custa quatro vezes n=10.',
    },

  ],
  m12: [
    {
      pergunta: 'Qual estrutura o BFS usa e por que acha o caminho mínimo?',
      opcoes: ['Pilha, porque visita fundo primeiro', 'Fila, porque visita por camadas de distância', 'Dicionário, porque ordena os vértices'],
      correta: 1,
      explicacao: 'Fila por camadas garante o menor número de passos.',
    },
    {
      pergunta: 'Numa pilha, a ordem de retirada é:',
      opcoes: ['O primeiro a entrar é o primeiro a sair', 'O último a entrar é o primeiro a sair', 'Sempre o menor elemento'],
      correta: 1,
      explicacao: 'Pilha é LIFO: pratos empilhados, tira o de cima.',
    },
    {
      pergunta: 'A lista de adjacências de um grafo guarda:',
      opcoes: ['A distância de cada vértice à base', 'Para cada vértice, seus vizinhos diretos', 'A ordem de visita do DFS'],
      correta: 1,
      explicacao: 'É um dicionário de vértice para vizinhos.',
    },
    {
      pergunta: 'A BFS garante, em grafo sem pesos:',
      opcoes: ['O caminho mais longo', 'O caminho mais curto em arestas', 'Visitar tudo mais rápido sempre'],
      correta: 1,
      explicacao: 'Camadas de distância: o primeiro encontro com o alvo é o mais curto.',
    },
    {
      pergunta: 'DFS com pilha explícita tira o próximo nó de:',
      opcoes: ['Fim da fila', 'Topo da pilha (último que entrou)', 'Do meio da lista'],
      correta: 1,
      explicacao: 'DFS mergulha: desempilha o último vizinho colocado.',
    },
    {
      pergunta: 'Em programação dinâmica, antes de codar você precisa definir:',
      opcoes: ['O nome das variáveis', 'O estado: o que cada célula da tabela significa', 'A cor do robô'],
      correta: 1,
      explicacao: 'Sem estado claro, a tabela cresce e ninguém sabe o que cada célula significa.',
    },

  ],
  m13: [
    {
      pergunta: 'O que é a moldura class Main { public static void main(String[] args) { ... } }?',
      opcoes: ['Uma função qualquer', 'O ponto de entrada do programa, como o app.neb', 'Uma classe abstrata'],
      correta: 1,
      explicacao: 'É a casca copiada para todo programa Java: o main é onde a JVM começa.',
    },
    {
      pergunta: 'Em Java, 7 / 2 imprime:',
      opcoes: ['3.5', '3', 'Erro de tipo'],
      correta: 1,
      explicacao: 'Divisão de inteiros trunca em Java: 7 / 2 é 3.',
    },
    {
      pergunta: 'Para comparar textos em Java, o certo é:',
      opcoes: ['a == b', 'a.equals(b)', 'a.compare(b)'],
      correta: 1,
      explicacao: '== compara referências de objeto; .equals compara o conteúdo.',
    },
    {
      pergunta: 'O que o compilador Java reclama se faltar ; no fim de uma linha?',
      opcoes: ['Nada', 'Erro de sintaxe apontando a linha', 'Imprime sem ponto'],
      correta: 1,
      explicacao: 'O javac aponta a linha em inglês: leia as palavras-chave da mensagem.',
    },
    {
      pergunta: 'static num método Java significa, nesta ponte:',
      opcoes: ['Que é privado', 'Como as funções soltas da Nebula, sem objeto', 'Que roda no servidor'],
      correta: 1,
      explicacao: 'static = função que não pertence a nenhuma instância.',
    },
    {
      pergunta: 'String em Java é:',
      opcoes: ['Um vetor de char', 'Um objeto texto (maiúsculo, sempre)', 'Só um apelido de char[]'],
      correta: 1,
      explicacao: 'String com maiúscula: texto é objeto, por isso .equals.',
    },

  ],
  m14: [
    {
      pergunta: 'Um campo private pode ser escrito de fora da classe?',
      opcoes: ['Sim, com ponto', 'Não: o compilador barra; só via métodos da classe', 'Só se for int'],
      correta: 1,
      explicacao: 'private é imposto pelo compilador: de fora, só getters e setters públicos mexem.',
    },
    {
      pergunta: 'Qual é o erro clássico de genéricos em Java?',
      opcoes: ['ArrayList<int>', 'ArrayList<Integer>', 'int[]'],
      correta: 0,
      explicacao: 'Generics usam tipos embalados: ArrayList<Integer>, nunca ArrayList<int>.',
    },
    {
      pergunta: 'Para que serve o @Override?',
      opcoes: ['Acelerar o método', 'Marcar que o método sobrescreve o da base (o compilador confere)', 'Esconder o método'],
      correta: 1,
      explicacao: 'Sem @Override, um erro de digitação cria um método novo em silêncio em vez de sobrescrever.',
    },
    {
      pergunta: 'ArrayList<Integer> usa Integer porque:',
      opcoes: ['Generics só aceitam objetos embalados', 'int é mais rápido', 'Por estética'],
      correta: 0,
      explicacao: 'Tipos primitivos não cabem em <>: usa-se Integer/Double/String.',
    },
    {
      pergunta: 'super(...) no construtor da subclasse serve para:',
      opcoes: ['Pular a base', 'Chamar o construtor da base primeiro', 'Apagar a herança'],
      correta: 1,
      explicacao: 'super(...) inicializa a parte herdada antes do resto.',
    },
    {
      pergunta: 'throw new IllegalArgumentException("...") é o equivalente Java de:',
      opcoes: ['falar("...")', 'conferir falso usando "Erro de Valor" detalhes "..."', 'retornar "..."'],
      correta: 1,
      explicacao: 'Lançar exceção tipada com mensagem é o conferir do módulo 06 em Java.',
    },

  ],
  m15: [
    {
      pergunta: 'Onde o loop() de um TeleOp pode esperar (sleep/while)?',
      opcoes: ['Em lugar nenhum: o loop nunca pode bloquear', 'Só no init', 'Só com stick parado'],
      correta: 0,
      explicacao: 'O loop roda centenas de vezes por segundo; bloquear congela robô e gamepad.',
    },
    {
      pergunta: 'Se uma potência mecanum passa de 1.0, o que se faz?',
      opcoes: ['Deixa, o motor aguenta', 'Normaliza dividindo todas pelo maior valor', 'Troca o motor'],
      correta: 1,
      explicacao: 'Normalizar mantém a proporção do vetor sem estourar o limite de nenhum motor.',
    },
    {
      pergunta: 'O OnBot Java é:',
      opcoes: ['O projeto final da equipe', 'O degrau rápido de teste no Driver Station, antes do Android Studio', 'Um simulador de navegador'],
      correta: 1,
      explicacao: 'OnBot testa rápido sem montar projeto; o projeto real vive no Android Studio.',
    },
    {
      pergunta: 'Configurar hardwareMap errado (nome diferente do config) causa:',
      opcoes: ['Erro imediato ao buscar o hardware', 'Nada, o robô ignora', 'Mais velocidade'],
      correta: 0,
      explicacao: 'O nome no código precisa ser igual ao da configuração, senão a busca falha.',
    },
    {
      pergunta: 'Deadzone no gamepad serve para:',
      opcoes: ['Aumentar a potência', 'Ignorar o ruído do stick perto do centro', 'Virar o eixo Y'],
      correta: 1,
      explicacao: 'Abaixo do limiar, trate como zero: o robô não anda fantasma parado.',
    },
    {
      pergunta: 'A matemática mecanum vira quatro potências e depois:',
      opcoes: ['Imprime no console', 'Normaliza para nenhuma passar de 1.0', 'Sempre divide por dois'],
      correta: 1,
      explicacao: 'Normalizar pelo maior valor mantém a proporção do vetor.',
    },

  ],
  m16: [
    {
      pergunta: 'Por que andar por tempo é frágil no autônomo?',
      opcoes: ['Porque demora', 'Porque bateria fraca muda a velocidade e a distância muda', 'Porque o relógio para'],
      correta: 1,
      explicacao: 'Tempo não é posição: com bateria fraca, o mesmo tempo anda menos. Encoders medem o real.',
    },
    {
      pergunta: 'Erro angular entre 359° e 0° é:',
      opcoes: ['359°', '1° (normalizando para -180..180)', '0°'],
      correta: 1,
      explicacao: 'Normalizar o erro evita girar quase a volta inteira por um salto de 1 grau.',
    },
    {
      pergunta: 'Uma máquina de estados boa para autônomo tem:',
      opcoes: ['Um while gigante esperando', 'Estados com condição de saída e timeout, sem bloquear o loop()', 'Um sleep entre estados'],
      correta: 1,
      explicacao: 'Cada estado roda um ciclo, decide a transição e sai: nada de bloquear esperando.',
    },
    {
      pergunta: 'Encoder mede:',
      opcoes: ['Tempo', 'Posição do motor em ticks', 'Temperatura'],
      correta: 1,
      explicacao: 'Ticks são a posição acumulada do eixo do motor.',
    },
    {
      pergunta: 'Se o ganho P for alto demais, o robô tende a:',
      opcoes: ['Andar mais devagar', 'Oscilar em volta do alvo', 'Parar de ler sensor'],
      correta: 1,
      explicacao: 'Ganho alto demais passa do alvo e volta, oscilando.',
    },
    {
      pergunta: 'Uma máquina de estados de autônomo NÃO deve:',
      opcoes: ['Ter timeout nos estados', 'Bloquear dentro do loop() com while', 'Usar enum para os estados'],
      correta: 1,
      explicacao: 'Bloquear no loop congela tudo: cada estado roda um ciclo e sai.',
    },

  ],
};
