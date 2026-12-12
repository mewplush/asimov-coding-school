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
  ],
  m07: [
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
  ],
  m08: [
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
  ],
  m09: [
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
  ],
  m10: [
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
  ],
  m11: [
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
  ],
  m12: [
    {
      pergunta: 'Como se imprime "oi" em Java?',
      opcoes: ['falar("oi")', 'System.out.println("oi");', 'print "oi"'],
      correta: 1,
      explicacao: 'System.out.println com ponto e vírgula no fim.',
    },
    {
      pergunta: 'Em Java, o nosso `esse` se escreve:',
      opcoes: ['esse', 'this', 'self'],
      correta: 1,
      explicacao: 'this é o objeto atual em Java.',
    },
    {
      pergunta: 'Qual é o caminho de testes rápidos antes do Android Studio na FTC?',
      opcoes: ['Blocks, depois OnBot Java, depois Android Studio', 'Só Android Studio, sempre', 'Nebula direto no robô'],
      correta: 0,
      explicacao: 'OnBot Java testa trechos rápido no Driver Station; o OpMode completo mora no Android Studio.',
    },
  ],
};
