// Lições individuais de cada módulo: conteúdo curto + editor + mini-desafio.
// O campo `texto` usa parágrafos separados por \n\n, linhas começando com
// "• " viram lista e trechos entre crases viram <code> na tela.

export interface DesafioLicao {
  enunciado: string;
  entrada: string;
  saidaEsperada: string;
}

export interface Licao {
  id: string;
  titulo: string;
  texto: string;
  codigoInicial: string;
  desafio: DesafioLicao | null;
}

export const LICOES: Record<string, Licao[]> = {
  m01: [
    {
      id: 'm01-a1',
      titulo: 'O que é programar',
      texto:
        'Um programa é uma sequência de instruções que o computador executa em ordem, uma de cada vez: como uma receita que o robô obedece sem interpretar nada.\n\nProgramar é escrever essa receita e depois fazer o ciclo **build → test → fail → learn → rebuild**: roda, vê o que aconteceu, aprende com o erro e reconstrói. É o nosso lema na Asimov: intensidade no processo, não pressa no resultado.\n\n• Cada linha faz uma coisa só, na ordem em que aparece\n• O computador não adivinha: se não está escrito, não acontece\n• Errar faz parte do ciclo: é assim que todo programador aprende',
      codigoInicial: 'falar("Kronos acordou")\nfalar("Kronos verificou a bateria")\nfalar("Kronos pronto para a arena")\n',
      desafio: {
        enunciado: 'Faça o Kronos dizer, nesta ordem: "Kronos acordou", "Kronos verificou a bateria" e "Kronos pronto para a arena".',
        entrada: '',
        saidaEsperada: 'Kronos acordou\nKronos verificou a bateria\nKronos pronto para a arena',
      },
    },
    {
      id: 'm01-a2',
      titulo: 'Primeiro programa com `falar()`',
      texto:
        '`falar("...")` imprime um texto na tela. Tudo entre aspas é texto: números sem aspas são números de verdade.\n\nLinhas começando com `#` são **comentários**: o computador ignora, mas quem lê o código entende a intenção. Escreva o que o código faz, não só repita o código.\n\n• `falar("oi")` imprime oi\n• `falar(42)` imprime 42\n• `# isto é um comentário` é ignorado',
      codigoInicial: '# meu primeiro programa\nfalar("Oi, eu sou o Kronos")\n',
      desafio: {
        enunciado: 'Use falar() para imprimir exatamente: "Oi, eu sou o Kronos"',
        entrada: '',
        saidaEsperada: 'Oi, eu sou o Kronos',
      },
    },
    {
      id: 'm01-a3',
      titulo: 'Variáveis com `declarar`',
      texto:
        'Variável é um nome que guarda um valor: `declarar nome = valor`. Depois você usa o nome em vez do valor: e pode mudar o valor com uma nova atribuição.\n\nBons nomes contam uma história: `bateria` diz mais que `b`, `pontosDaPartida` diz mais que `p`.\n\n• `declarar robo = "Kronos"` cria a variável\n• `bateria = 87` troca o valor de quem já existe\n• Usar um nome que não existe é erro: o computador avisa',
      codigoInicial: 'declarar robo = "Kronos"\ndeclarar bateria = 87\nfalar(robo)\nfalar(bateria)\n',
      desafio: {
        enunciado: 'Declare pontos valendo 42 e imprima o valor de pontos com falar(pontos).',
        entrada: '',
        saidaEsperada: '42',
      },
    },
    {
      id: 'm01-a4',
      titulo: 'Tipos: inteiro, real, texto, booleano, nulo',
      texto:
        'Todo valor tem um tipo. `42` é inteiro, `3.5` é real (número com vírgula/ponto), `"texto"` é texto, `verdadeiro`/`falso` são booleanos e `nulo` é a ausência de valor.\n\nA função `tipo(x)` revela o tipo de qualquer valor: sua melhor amiga quando algo não se comporta como esperado.\n\n• `tipo(7)` → número\n• `tipo("oi")` → string\n• `tipo(verdadeiro)` → booleano',
      codigoInicial: 'falar(tipo(7))\nfalar(tipo("Kronos"))\nfalar(tipo(verdadeiro))\n',
      desafio: {
        enunciado: 'Imprima o tipo de 3.5 e depois o tipo de "Kronos", um por linha.',
        entrada: '',
        saidaEsperada: 'número\nstring',
      },
    },
    {
      id: 'm01-a5',
      titulo: 'Interpolação `"${nome}"`',
      texto:
        'Em vez de concatenar pedaços com `+`, você cola valores dentro do texto com `"${expressao}"`. Dentro das chaves pode ir qualquer expressão: variável, conta, chamada de função.\n\n• `"Robo ${robo}"` vira Robo Kronos\n• `"${40 + 2}"` vira 42\n• Interpolação só funciona dentro de aspas duplas',
      codigoInicial: 'declarar robo = "Kronos"\ndeclarar bateria = 87\nfalar("Robo ${robo} voando com ${bateria}% de bateria")\n',
      desafio: {
        enunciado: 'Imprima exatamente Pontos: 42 usando interpolação com a conta 40 + 2 dentro das chaves.',
        entrada: '',
        saidaEsperada: 'Pontos: 42',
      },
    },
    {
      id: 'm01-a6',
      titulo: 'Entrada com `entrada()`',
      texto:
        '`entrada()` lê uma linha do teclado (no app: do campo "Entrada" abaixo do editor) e devolve um **texto**.\n\nTexto digitado não é número: para transformar `"42"` em 42 de verdade, use `inteiro(entrada())`. Se não houver mais nada para ler, `entrada()` devolve `nulo`: bom saber antes de deixar um programa esperando para sempre.\n\n• `entrada()` → texto digitado\n• `inteiro(entrada())` → número digitado\n• Sem entrada restante → `nulo`',
      codigoInicial: 'declarar nome = entrada()\nfalar(nome)\n',
      desafio: {
        enunciado: 'Leia uma palavra com entrada() e imprima exatamente o que foi lido.',
        entrada: 'Kronos\n',
        saidaEsperada: 'Kronos',
      },
    },
  ],
  m02: [
    {
      id: 'm02-a1',
      titulo: 'Booleanos',
      texto:
        'Booleano é o tipo que só tem dois valores: `verdadeiro` e `falso`. É o tipo das decisões: a pergunta "posso avançar?" tem resposta booleana.\n\nVariáveis booleanas guardam estados: `ligado`, `pronto`, `temElemento`. Guarde a pergunta numa variável e o código fica legível.\n\n• `declarar pronto = verdadeiro`\n• `falar(pronto)` imprime verdadeiro\n• Negar um booleano é trocar o valor: `nao pronto`',
      codigoInicial: 'declarar pronto = verdadeiro\nfalar(pronto)\n',
      desafio: {
        enunciado: 'Declare ligado valendo verdadeiro e imprima ligado.',
        entrada: '',
        saidaEsperada: 'verdadeiro',
      },
    },
    {
      id: 'm02-a2',
      titulo: 'Comparações',
      texto:
        'Comparações produzem booleanos: `<`, `>`, `<=`, `>=`, `==` (igual) e `!=` (diferente). Atenção: `=` sozinho **atribui**; igualdade se escreve com `==`.\n\nTextos também se comparam: `"a" == "a"` é verdadeiro, `"a" == "b"` é falso.\n\n• `10 > 5` → verdadeiro\n• `7 == 7` → verdadeiro\n• `7 = 7` → erro (atribuição no lugar de comparação)',
      codigoInicial: 'falar(10 > 5)\nfalar(7 == 7)\nfalar(7 != 7)\n',
      desafio: {
        enunciado: 'Imprima o resultado da comparação 7 == 7.',
        entrada: '',
        saidaEsperada: 'verdadeiro',
      },
    },
    {
      id: 'm02-a3',
      titulo: '`se` / `senão se` / `senão`',
      texto:
        'A estrutura `se cond entao ... fim` executa o bloco só quando a condição é verdadeira. Com `senão se` você encadeia alternativas, e o `senão` final é o "em qualquer outro caso".\n\nSó **um** bloco roda: o primeiro cuja condição for verdadeira.\n\n• `se bateria < 20 entao ... fim`\n• `senão se bateria < 50 entao ...`\n• Bloco não executado não produz efeito nenhum',
      codigoInicial: 'declarar bateria = 15\nse bateria < 20 entao\n  falar("VOLTE PARA A BASE")\nsenão se bateria < 50 entao\n  falar("OPERE COM CUIDADO")\nsenao\n  falar("SIGA A MISSÃO")\nfim\n',
      desafio: {
        enunciado: 'Com bateria = 15 e as regras do exemplo (menos de 20 volta pra base), imprima a decisão correta.',
        entrada: '',
        saidaEsperada: 'VOLTE PARA A BASE',
      },
    },
    {
      id: 'm02-a4',
      titulo: 'Lógica e / ou / nao',
      texto:
        'Combine condições com `e` (as duas precisam ser verdadeiras), `ou` (basta uma) e `nao` (inverte).\n\n• `bateria > 20 e ligado`: só avança se os dois forem verdade\n• `bateria < 20 ou dano > 80`: volta se qualquer um for problema\n• `nao pronto`: verdadeiro quando pronto é falso',
      codigoInicial: 'declarar bateria = 50\ndeclarar ligado = verdadeiro\nse bateria > 20 e ligado entao\n  falar("SIGA A MISSÃO")\nsenao\n  falar("SEGURE A POSIÇÃO")\nfim\n',
      desafio: {
        enunciado: 'Com bateria = 50 e ligado = verdadeiro, use e para decidir e imprima SIGA A MISSÃO quando os dois permitirem.',
        entrada: '',
        saidaEsperada: 'SIGA A MISSÃO',
      },
    },
    {
      id: 'm02-a5',
      titulo: 'Curto-circuito',
      texto:
        'Em `a e b`, se `a` já é falso, o computador nem avalia `b`: o resultado já está decidido. Idem para `ou` com o primeiro verdadeiro. Isso se chama curto-circuito e é uma ferramenta de segurança.\n\nUso clássico: proteger uma divisão verificando o divisor antes: `x != 0 e 10 / x > 1` nunca divide por zero.\n\n• `falso e qualquerCoisa` → falso, sem avaliar o resto\n• `verdadeiro ou qualquerCoisa` → verdadeiro, idem',
      codigoInicial: 'declarar x = 0\nse x != 0 e 10 / x > 1 entao\n  falar("arriscado")\nsenao\n  falar("seguro")\nfim\n',
      desafio: {
        enunciado: 'Com x = 0, proteja a divisão 10 / x com curto-circuito e imprima seguro.',
        entrada: '',
        saidaEsperada: 'seguro',
      },
    },
    {
      id: 'm02-a6',
      titulo: 'Decisões encadeadas legíveis',
      texto:
        'Decisão boa é decisão que dá para reler em voz alta: uma condição por linha, nomes claros, comentários curtos nos ramos críticos.\n\nQuando a regra tem muitos casos, prefira uma cadeia `se / senão se / senão` a um emaranhado de `e`/`ou` numa condição só.\n\n• Uma ideia por condição\n• Nomes que dizem a regra: `bateriaCritica`, `danoAlto`\n• Comente o porquê, não o quê',
      codigoInicial: 'declarar bateria = 80\ndeclarar dano = 90\nse bateria < 20 ou dano > 80 entao\n  falar("VOLTE PARA A BASE")\nsenao\n  falar("SIGA A MISSÃO")\nfim\n',
      desafio: {
        enunciado: 'Com bateria = 80 e dano = 90, decida com ou e imprima a ordem correta do exemplo.',
        entrada: '',
        saidaEsperada: 'VOLTE PARA A BASE',
      },
    },
  ],
  m03: [
    {
      id: 'm03-a1',
      titulo: 'Listas: criar, acessar e atribuir por índice',
      texto:
        'Lista guarda vários valores em ordem: `[10, 20, 30]`. Você acessa pelo índice (começando em 0!) com `lista[1]`, e troca um item com `lista[1] = 99`.\n\nÍndice fora da lista é erro: a posição 3 não existe numa lista de 3 itens (posições 0, 1 e 2).\n\n• `l[0]` é o primeiro item\n• `l[1] = 99` substitui o segundo\n• `tamanho(l)` conta os itens',
      codigoInicial: 'declarar l = [10, 20, 30]\nfalar(l[1])\nl[1] = 99\nfalar(l[1])\n',
      desafio: {
        enunciado: 'Dada l = [10, 20, 30], imprima o segundo item (índice 1).',
        entrada: '',
        saidaEsperada: '20',
      },
    },
    {
      id: 'm03-a2',
      titulo: 'Métodos de lista: colocar, estourar, contem',
      texto:
        'Listas crescem e encolhem: `l.colocar(x)` adiciona no fim, `l.estourar()` remove e devolve o último, `l.contem(x)` diz se o valor está na lista.\n\n• `l.colocar(40)`: lista ganha um item no fim\n• `l.estourar()`: tira o último e devolve o valor\n• `l.contem(20)`: verdadeiro se 20 estiver lá',
      codigoInicial: 'declarar l = [10, 20, 30]\nl.colocar(40)\nfalar(tamanho(l))\nfalar(l.contem(40))\n',
      desafio: {
        enunciado: 'Comece com [10, 20, 30], coloque 40 no fim e imprima o tamanho da lista.',
        entrada: '',
        saidaEsperada: '4',
      },
    },
    {
      id: 'm03-a3',
      titulo: '`enquanto ... faca` (e o loop infinito)',
      texto:
        'O `enquanto cond faca ... fim` repete o bloco enquanto a condição for verdadeira. Quem muda a condição está **dentro** do bloco: esquecer de mudar é o famoso loop infinito (o programa nunca termina).\n\nNo app, execução travada é interrompida em 15 segundos: justamente para você reconhecer esse erro sem travar a página.\n\n• Toda condição de loop precisa de um caminho para ficar falsa\n• Contador que não anda = loop infinito',
      codigoInicial: 'declarar i = 1\nenquanto i <= 3 faca\n  falar(i)\n  i = i + 1\nfim\n',
      desafio: {
        enunciado: 'Use enquanto para imprimir os números de 1 até 3, um por linha.',
        entrada: '',
        saidaEsperada: '1\n2\n3',
      },
    },
    {
      id: 'm03-a4',
      titulo: '`para cada x em lista faca`',
      texto:
        'Quando você quer visitar **todos** os itens, `para cada x em lista faca ... fim` faz o trabalho sem índice manual: a cada volta, `x` recebe o próximo item.\n\n• Não precisa de contador\n• A lista não é percorrida de novo do zero a cada volta\n• Para coletar só alguns itens, use `se` dentro do loop',
      codigoInicial: 'para cada n em [1, 2, 3] faca\n  falar(n * 10)\nfim\n',
      desafio: {
        enunciado: 'Para cada número de [1, 2, 3], imprima o número multiplicado por 10.',
        entrada: '',
        saidaEsperada: '10\n20\n30',
      },
    },
    {
      id: 'm03-a5',
      titulo: 'Acumuladores: somar, contar, filtrar',
      texto:
        'Acumulador é uma variável que começa do zero e vai sendo atualizada dentro do loop: somar a telemetria, contar eventos, filtrar leituras válidas.\n\nO truque é separar três coisas: onde acumula (fora do loop), o que acumula (dentro) e quando parar de acumular.\n\n• Somar: `soma = soma + item`\n• Contar: `cont = cont + 1`\n• Filtrar: só acumule quando a condição for verdadeira',
      codigoInicial: 'declarar leituras = [2, 5, 8, 11, 14]\ndeclarar pares = 0\npara cada l em leituras faca\n  se l % 2 == 0 entao\n    pares = pares + 1\n  fim\nfim\nfalar(pares)\n',
      desafio: {
        enunciado: 'Conte quantas leituras pares existem em [2, 5, 8, 11, 14] e imprima a contagem.',
        entrada: '',
        saidaEsperada: '3',
      },
    },
    {
      id: 'm03-a6',
      titulo: '`faixa()` e tuplas',
      texto:
        '`faixa(n)` cria a lista `[0, 1, ..., n-1]`: ótima para loops contados e para montar intervalos de teste.\n\nTuplas são listas fixas de itens de tipos mistos (posição + valor, por exemplo). Para dados nomeados por chave, o módulo 05 traz os dicionários.\n\n• `faixa(3)` → [0, 1, 2]\n• `faixa(0)` → lista vazia\n• Combine com `para cada` para repetir um número exato de vezes',
      codigoInicial: 'falar(faixa(3))\npara cada i em faixa(2) faca\n  falar("volta ${i}")\nfim\n',
      desafio: {
        enunciado: 'Imprima o tamanho de faixa(5).',
        entrada: '',
        saidaEsperada: '5',
      },
    },
  ],
  m04: [
    {
      id: 'm04-a1',
      titulo: 'Por que funções?',
      texto:
        'Sem funções, cada cálculo se repete onde aparece: e cada repetição é uma chance de errar um número. Função é uma tarefa com nome: você escreve uma vez e chama quantas vezes precisar.\n\nPense nas manobras do robô: `virarEsquerda()`, `pegarElemento()`: uma função por tarefa, e o programa principal vira um roteiro legível.\n\n• Escreveu duas vezes a mesma conta? Virou função\n• Nome da função = verbo da tarefa\n• Função boa faz uma coisa só',
      codigoInicial: 'falar("6 x 7 = ${6 * 7}")\n',
      desafio: {
        enunciado: 'Imprima a tabuada de 6 x 7 no formato exato: 6 x 7 = 42',
        entrada: '',
        saidaEsperada: '6 x 7 = 42',
      },
    },
    {
      id: 'm04-a2',
      titulo: 'Declarar e chamar: `funcao nome usando (...)`',
      texto:
        'Declara-se com `funcao nome usando (params)` e bloco indentado com `fim`. Chamar é usar o nome seguido de parênteses com os valores: `saudacao("Kronos")`.\n\nA ordem dos argumentos importa: o primeiro valor vai para o primeiro parâmetro.\n\n• Declarar: `funcao saudacao usando (nome)`\n• Chamar: `saudacao("Kronos")`\n• Parâmetro é a variável local que recebe o valor',
      codigoInicial: 'funcao saudacao usando (nome: texto) -> texto\n  retornar "Oi, ${nome}"\nfim\nfalar(saudacao("Kronos"))\n',
      desafio: {
        enunciado: 'Crie saudacao(nome) retornando "Oi, {nome}" e imprima a saudação ao Kronos.',
        entrada: '',
        saidaEsperada: 'Oi, Kronos',
      },
    },
    {
      id: 'm04-a3',
      titulo: 'Parâmetros, ordem e valores padrão',
      texto:
        'Parâmetro pode ter valor padrão: `ano: inteiro = 2026`. Quem chama sem esse argumento usa o padrão; quem passa, sobrescreve.\n\nUse padrão para o caso comum e parâmetro explícito para o caso especial: assim a chamada frequente fica curta.\n\n• `ficha("Kronos")` usa o ano padrão\n• `ficha("Kronos", 2025)` usa 2025\n• Padrão vem depois dos parâmetros obrigatórios',
      codigoInicial: 'funcao ficha usando (nome: texto, ano: inteiro = 2026) -> texto\n  retornar "${nome} (${ano})"\nfim\nfalar(ficha("Kronos"))\n',
      desafio: {
        enunciado: 'Defina ficha(nome, ano com padrão 2026) e imprima ficha("Kronos") sem passar o ano.',
        entrada: '',
        saidaEsperada: 'Kronos (2026)',
      },
    },
    {
      id: 'm04-a4',
      titulo: 'Retornar (e o retorno nulo silencioso)',
      texto:
        '`retornar expr` devolve um valor a quem chamou: e sai da função na hora. Quem recebe pode guardar, somar ou imprimir.\n\nCuidado com o **retorno nulo silencioso**: função que não retorna nada devolve `nulo`, e usar esse valor numa conta quebra o programa sem explicação. Se a função calcula algo, retorne explicitamente.\n\n• `retornar a + b` entrega a soma\n• Sem `retornar`, o resultado é `nulo`\n• Não existe código executado depois do `retornar`',
      codigoInicial: 'funcao soma usando (a: inteiro, b: inteiro) -> inteiro\n  retornar a + b\nfim\nfalar(soma(20, 22))\n',
      desafio: {
        enunciado: 'Crie soma(a, b) retornando a + b e imprima soma(20, 22).',
        entrada: '',
        saidaEsperada: '42',
      },
    },
    {
      id: 'm04-a5',
      titulo: 'Escopo local vs global',
      texto:
        'Variável declarada **dentro** da função é local: nasce na chamada e morre no retorno. Variável declarada fora é global e pode ser lida (e, com cuidado, escrita) por qualquer função.\n\nPrefira locais: escopo pequeno = menos surpresa. Estado que precisa durar o programa inteiro fica fora, com nome claro.\n\n• Local: só existe dentro da função\n• Global: existe o programa todo\n• Declarar o mesmo nome dentro sombreia o de fora',
      codigoInicial: 'declarar estado = "base"\nfuncao mostrar usando () -> texto\n  declarar estado = "arena"\n  retornar estado\nfim\nfalar(mostrar())\nfalar(estado)\n',
      desafio: {
        enunciado: 'Com estado global "base" e mostrar() declarando estado local "arena", imprima mostrar() e depois o estado global.',
        entrada: '',
        saidaEsperada: 'arena\nbase',
      },
    },
    {
      id: 'm04-a6',
      titulo: 'Funções chamando funções; lambdas e variádicos',
      texto:
        'Função pode chamar função: inclusive a si mesma, que é a **recursão** do módulo 10. Componha tarefas pequenas em vez de escrever uma função gigante.\n\nHá também funções anônimas (lambdas) para passar comportamento como valor, e parâmetros variádicos para receber quantos argumentos aparecerem. Você vai praticar os três ao longo da trilha.\n\n• `dobro(x)` pode ser `retornar soma(x, x)`\n• Lambda: função sem nome, passada como argumento\n• Variádico: um parâmetro que recebe uma lista de valores',
      codigoInicial: 'funcao soma usando (a: inteiro, b: inteiro) -> inteiro\n  retornar a + b\nfim\nfuncao dobro usando (x: inteiro) -> inteiro\n  retornar soma(x, x)\nfim\nfalar(dobro(21))\n',
      desafio: {
        enunciado: 'Defina dobro(x) usando soma(x, x) e imprima dobro(21).',
        entrada: '',
        saidaEsperada: '42',
      },
    },
  ],
  m05: [
    {
      id: 'm05-a1',
      titulo: 'Texto a fundo: dividir, juntar, substituir',
      texto:
        'Texto é sequência de caracteres, e a stdlib tem o canivete: `dividir(s, sep)` quebra em lista, `juntar(partes, sep)` solta a lista de volta em texto, `substituir(s, antes, por)` troca todos os trechos.\n\n• `dividir("a,b,c", ",")` → ["a", "b", "c"]\n• `juntar(["a", "b"], "-")` → a-b\n• `substituir("voa", "voa", "corre")` → corre',
      codigoInicial: 'falar(substituir("Kronos voa", "voa", "corre"))\n',
      desafio: {
        enunciado: 'Em "Kronos voa", substitua voa por corre e imprima o resultado.',
        entrada: '',
        saidaEsperada: 'Kronos corre',
      },
    },
    {
      id: 'm05-a2',
      titulo: 'Dicionários {chave: valor}',
      texto:
        'Dicionário guarda pares chave→valor: `{motor: 2, roda: 4}`. Acesso por chave com `estoque["motor"]`: nada de índice decorado.\n\nChave que não existe devolve `nulo` (ou erro, conforme o modo): confira antes de confiar, principalmente com dados de entrada.\n\n• `d["chave"]` lê o valor\n• `d["chave"] = x` cria ou troca o valor\n• Chaves são textos (ou números): o valor pode ser qualquer coisa',
      codigoInicial: 'declarar estoque = {motor: 2, roda: 4}\nestoque["motor"] = estoque["motor"] + 1\nfalar(estoque["motor"])\n',
      desafio: {
        enunciado: 'Estoque começa com motor: 2. Some 1 ao estoque["motor"] e imprima o novo total.',
        entrada: '',
        saidaEsperada: '3',
      },
    },
    {
      id: 'm05-a3',
      titulo: 'Conjuntos e contadores (Colecoes)',
      texto:
        'A stdlib traz as estruturas clássicas prontas no módulo Colecoes: `Pilha` (último entra, primeiro sai: com `topo()` e `tamanho()`), `Fila`, `Deque`, `Conjunto` (sem repetição) e `Contador` (conta ocorrências).\n\nEnquanto isso, uma **lista se comporta como pilha na mão**: `colocar` empilha no fim, `estourar` desempilha devolvendo o topo. Você vai usar a versão completa no módulo 11, para a rota autônoma.\n\n• Pilha: prato em cima de prato\n• Fila: ordem de chegada\n• Conjunto: cada elemento uma vez só',
      codigoInicial: 'declarar pilha = [1, 2, 3]\npilha.colocar(4)\nfalar(pilha.estourar())\nfalar(pilha.estourar())\n',
      desafio: {
        enunciado: 'Com pilha [1, 2, 3, 4], desempilhe duas vezes imprimindo cada topo (4, depois 3).',
        entrada: '',
        saidaEsperada: '4\n3',
      },
    },
    {
      id: 'm05-a4',
      titulo: 'Imports: `de modulo importar nomes`',
      texto:
        'Módulo é um arquivo `.neb` com código reutilizável. Importa-se com `de texto importar Texto` e usa-se a classe importada: `Texto.maiusculo(s)`.\n\nA stdlib inteira (texto, matematica, colecoes, json, regex...) está disponível assim: no browser ela vem embutida no runner.\n\n• `de texto importar Texto`\n• `de matematica importar Matematica`\n• Sem import, o nome não existe no seu arquivo',
      codigoInicial: 'de texto importar Texto\nfalar(Texto.maiusculo("oi"))\n',
      desafio: {
        enunciado: 'Importe Texto e imprima Texto.maiusculo("oi").',
        entrada: '',
        saidaEsperada: 'OI',
      },
    },
    {
      id: 'm05-a5',
      titulo: 'JSON: analisar e gerar',
      texto:
        'JSON é o formato universal de troca de dados: texto estruturado com chaves, listas, números e booleanos. A stdlib lê com `Json.analisar(s)` (vira valores Nebula) e escreve com `Json.texto_de(v)`.\n\n• `Json.analisar("{\\"bateria\\": 87}")` vira dicionário\n• Depois é acessar por chave normalmente\n• JSON inválido levanta erro: trate com tentar/capturar (módulo 06)',
      codigoInicial: 'de json importar Json\ndeclarar dados = Json.analisar("{\\"bateria\\": 87}")\nfalar(dados["bateria"])\n',
      desafio: {
        enunciado: 'Analise o JSON {"bateria": 87} com Json.analisar e imprima dados["bateria"].',
        entrada: '',
        saidaEsperada: '87',
      },
    },
    {
      id: 'm05-a6',
      titulo: 'Expressões regulares (extensão)',
      texto:
        'Expressão regular é um mini-idioma para casar padrões em texto: `^[0-9]+$` casa um texto só de dígitos, por exemplo. A stdlib expõe `regex_testar(padrao, texto)` e a classe `Regex` (com `buscar`, `substituir` etc.).\n\nRegex é poderosa e ilegível em doses grandes: use para validar formato e extrair pedaços, não para substituir lógica que um `se` resolve.\n\n• `regex_testar("^[0-9]+$", "21081")` → verdadeiro\n• `^` e `$` marcam início e fim do texto\n• Padrão com erro é erro de sintaxe do padrão: leia a mensagem',
      codigoInicial: 'falar(regex_testar("^[0-9]+$", "21081"))\n',
      desafio: {
        enunciado: 'Teste se "21081" casa com o padrão ^[0-9]+$ usando regex_testar e imprima o resultado.',
        entrada: '',
        saidaEsperada: 'verdadeiro',
      },
    },
  ],
  m06: [
    {
      id: 'm06-a1',
      titulo: 'Anatomia de um erro (arquivo/linha/coluna)',
      texto:
        'Toda mensagem de erro séria diz **o quê**, **onde** (arquivo, linha, coluna) e mostra o trecho com a setinha `^`. Leia de cima para baixo: o tipo do erro primeiro, a posição depois.\n\n• `Erro de Sintaxe`: o código nem começou a rodar\n• `Erro de Nome`: você usou um nome que não existe\n• `Erro de Valor/Tipo`: o valor não serve para aquela operação\n\nA primeira linha do erro é a que importa. O resto é contexto.',
      codigoInicial: 'declarar onde = "linha 3, coluna 7"\nfalar("Erro em ${onde}: Expressão inesperada")\n',
      desafio: {
        enunciado: 'Imprima a linha de erro no formato: Erro em linha 3, coluna 7: Expressão inesperada',
        entrada: '',
        saidaEsperada: 'Erro em linha 3, coluna 7: Expressão inesperada',
      },
    },
    {
      id: 'm06-a2',
      titulo: 'Técnicas: isolar, imprimir, reduzir ao mínimo',
      texto:
        'Programador bom não chuta: isola. Três técnicas, nesta ordem:\n\n• **Imprimir intermediários**: `falar` dos valores no meio do cálculo\n• **Isolar o defeito**: comentar metade do programa e ver se o erro some (busca binária no código)\n• **Reduzir ao mínimo**: um programinha de 3 linhas que reproduz o defeito vale mais que mil palpites',
      codigoInicial: 'declarar total = 20 + 22\nfalar("total=${total}")\n',
      desafio: {
        enunciado: 'Imprima o intermediário no formato total=42 a partir da soma 20 + 22.',
        entrada: '',
        saidaEsperada: 'total=42',
      },
    },
    {
      id: 'm06-a3',
      titulo: '`tentar`/`capturar erro`',
      texto:
        'Bloco `tentar ... capturar erro ... fim` executa o trecho vigiado; se algo explodir, o programa não cai: `erro` recebe o objeto do problema (com `.mensagem`, por exemplo).\n\nUse para falhas **esperadas** (converter texto digitado, ler arquivo que pode não existir), não para esconder defeito de lógica.\n\n• O que está fora do tentar continua rodando depois\n• Capture, trate, e: se for o caso: avise o usuário com texto claro',
      codigoInicial: 'tentar\n  declarar x = inteiro("abc")\n  falar(x)\ncapturar erro\n  falar("Tratado!")\nfim\n',
      desafio: {
        enunciado: 'Mantenha o tentar/capturar sobre inteiro("abc"), mas no capturar imprima exatamente Tratado!',
        entrada: '',
        saidaEsperada: 'Tratado!',
      },
    },
    {
      id: 'm06-a4',
      titulo: '`conferir ... usando "Tipo" detalhes "..."`',
      texto:
        '`conferir cond usando "Tipo" detalhes "mensagem"` é a guarda de uma linha: se a condição for **falsa**, levanta um erro nomeado na hora: nada de `nulo` silencioso vazando pelo programa.\n\nCombina com tentar/capturar de quem chamou: a função confere, o chamador trata.\n\n• `conferir idade >= 18 usando "Erro de Valor" detalhes "menor de idade"`\n• Condição verdadeira → o programa segue sem ruído\n• Condição falsa → erro com o seu tipo e a sua mensagem',
      codigoInicial: 'tentar\n  declarar idade = 15\n  conferir idade >= 18 usando "Erro de Valor" detalhes "menor de idade"\n  falar("pode dirigir")\ncapturar erro\n  falar(erro.mensagem)\nfim\n',
      desafio: {
        enunciado: 'Use conferir para barrar idade 15 com a mensagem menor de idade, capture o erro e imprima erro.mensagem.',
        entrada: '',
        saidaEsperada: 'menor de idade',
      },
    },
    {
      id: 'm06-a5',
      titulo: 'Testar o próprio programa: casos de borda viram testes',
      texto:
        'Teste é um `conferir` disfarçado: execute o caso conhecido e exija o resultado conhecido. Bom programa tem **casos de borda** testados: o zero, o vazio, o limite.\n\n• Teste o caminho feliz **e** o caminho triste\n• Borda famosa: lista vazia, número zero, texto sem o separador esperado\n• Teste que nunca falha não testa nada',
      codigoInicial: 'funcao soma usando (a: inteiro, b: inteiro) -> inteiro\n  retornar a + b\nfim\nfalar(soma(2, 2) == 4)\n',
      desafio: {
        enunciado: 'Teste sua soma: imprima se soma(2, 2) == 4 é verdadeiro.',
        entrada: '',
        saidaEsperada: 'verdadeiro',
      },
    },
  ],
  m07: [
    {
      id: 'm07-a1',
      titulo: 'Classes vs objetos',
      texto:
        'Classe é a **planta**; objeto é o robô montado a partir dela. A planta `Robo` define campos (nome, bateria) e métodos; cada objeto nasce com seus próprios valores.\n\n• `declarar r1 = Robo()` cria um objeto\n• `r1.nome` lê o campo\n• Dois objetos, duas baterias: sem interferência',
      codigoInicial: 'classe Robo\n  construtor(esse, nome)\n    esse.nome = nome\n  fim\nfim\ndeclarar r1 = Robo("Kronos")\ndeclarar r2 = Robo("Mini")\nfalar(r1.nome)\nfalar(r2.nome)\n',
      desafio: {
        enunciado: 'Crie r1 ("Kronos") e r2 ("Mini") e imprima o nome de r2.',
        entrada: '',
        saidaEsperada: 'Mini',
      },
    },
    {
      id: 'm07-a2',
      titulo: '`construtor(esse, ...)` e estado inicial',
      texto:
        '`construtor(esse, ...)` roda uma vez, na criação do objeto, e inicializa os campos com `esse.campo = valor`. É onde o robô nasce pronto para a arena.\n\n• `esse` é o próprio objeto sendo criado\n• Parâmetro do construtor vira campo com `esse.x = x`\n• Sem construtor, campos começam como `nulo`',
      codigoInicial: 'classe Robo\n  construtor(esse, nome, bateria)\n    esse.nome = nome\n    esse.bateria = bateria\n  fim\nfim\ndeclarar r = Robo("Kronos", 55)\nfalar(r.bateria)\n',
      desafio: {
        enunciado: 'Crie um Robo com bateria inicial 55 pelo construtor e imprima r.bateria.',
        entrada: '',
        saidaEsperada: '55',
      },
    },
    {
      id: 'm07-a3',
      titulo: 'Métodos e campos com `esse`.',
      texto:
        'Método é função com `esse` como primeiro parâmetro: ele enxerga os campos **daquele** objeto. `r.gastar(30)` muda a bateria de `r`: e só dela.\n\n• `funcao gastar usando (esse, q)`\n• Ler e escrever com `esse.bateria` dentro do método\n• Fora da classe, acesse com `r.gastar(30)`',
      codigoInicial: 'classe Robo\n  construtor(esse, nome)\n    esse.nome = nome\n    esse.bateria = 100\n  fim\n  funcao gastar usando (esse, q: inteiro) -> inteiro\n    esse.bateria = esse.bateria - q\n    retornar esse.bateria\n  fim\nfim\ndeclarar r = Robo("Kronos")\nfalar(r.gastar(30))\n',
      desafio: {
        enunciado: 'Com bateria 100, gaste(30) deve devolver a bateria restante. Imprima o retorno.',
        entrada: '',
        saidaEsperada: '70',
      },
    },
    {
      id: 'm07-a4',
      titulo: 'Método `texto()`: objeto virando texto',
      texto:
        'Se uma classe define o método `texto()`, imprimir ou interpolar o objeto usa esse método: o objeto vira uma frase só, em vez de um despejo de campos.\n\n• `funcao texto usando (esse) -> texto`\n• `falar(r)` chama `r.texto()` automaticamente\n• `texto()` não muda estado: só descreve',
      codigoInicial: 'classe Robo\n  construtor(esse, nome, bateria)\n    esse.nome = nome\n    esse.bateria = bateria\n  fim\n  funcao texto usando (esse) -> texto\n    retornar "${esse.nome}: ${esse.bateria}%"\n  fim\nfim\ndeclarar r = Robo("Kronos", 100)\nfalar(r.texto())\n',
      desafio: {
        enunciado: 'Defina texto() retornando "Kronos: 100%" para o robô criado e imprima r.texto().',
        entrada: '',
        saidaEsperada: 'Kronos: 100%',
      },
    },
    {
      id: 'm07-a5',
      titulo: 'Composição: robô que tem sensores',
      texto:
        'Composição é ter um objeto dentro do outro: o `Robo` **tem** um `Sensor`. A classe maior delega: `esse.sensor.ler()` pergunta ao sensor em vez de saber tudo sozinha.\n\nÉ o desenho dos subsistemas da FTC: cada peça com sua responsabilidade, conversando por métodos.\n\n• Campo que guarda outro objeto: `esse.sensor = Sensor()`\n• Delegar: `retornar esse.sensor.ler()`\n• Trocar o sensor não reescreve o robô',
      codigoInicial: 'classe Sensor\n  funcao ler usando (esse) -> inteiro\n    retornar 42\n  fim\nfim\nclasse Robo\n  construtor(esse)\n    esse.sensor = Sensor()\n  fim\n  funcao distancia usando (esse) -> inteiro\n    retornar esse.sensor.ler()\n  fim\nfim\ndeclarar r = Robo()\nfalar(r.distancia())\n',
      desafio: {
        enunciado: 'Faça Robo delegar ao Sensor (que lê 42) e imprima r.distancia().',
        entrada: '',
        saidaEsperada: '42',
      },
    },
  ],
  m08: [
    {
      id: 'm08-a1',
      titulo: 'Herança com `extende`',
      texto:
        '`classe Filha extende Mae` herda campos e métodos da mãe e adiciona os seus. A filha **é** uma mãe com especialidades: reuso sem copiar código.\n\n• `classe RoboMecanum extende Robo`\n• Método novo na filha não existe na mãe\n• Método herdado funciona na filha sem reescrever',
      codigoInicial: 'classe Robo\n  funcao mover usando (esse) -> texto\n    retornar "andando"\n  fim\nfim\nclasse RoboEletrico extende Robo\n  funcao carregar usando (esse) -> texto\n    retornar "carregando"\n  fim\nfim\ndeclarar r = RoboEletrico()\nfalar(r.carregar())\n',
      desafio: {
        enunciado: 'Crie RoboEletrico estendendo Robo, com carregar() retornando "carregando", e imprima o resultado.',
        entrada: '',
        saidaEsperada: 'carregando',
      },
    },
    {
      id: 'm08-a2',
      titulo: 'Sobrescrever métodos (polimorfismo)',
      texto:
        'A filha pode **sobrescrever** um método da mãe com a sua versão. Aí, chamar `mover()` num `RoboMecanum` roda o código dele: mesmo nome, comportamento próprio. Isso é polimorfismo.\n\n• Mesma assinatura, corpo da filha\n• Quem chama não precisa saber a classe concreta\n• Lista mista de robôs percorre e cada um se move do seu jeito',
      codigoInicial: 'classe Robo\n  funcao mover usando (esse) -> texto\n    retornar "andando"\n  fim\nfim\nclasse RoboMecanum extende Robo\n  funcao mover usando (esse) -> texto\n    retornar "strafing"\n  fim\nfim\npara cada r em [Robo(), RoboMecanum()] faca\n  falar(r.mover())\nfim\n',
      desafio: {
        enunciado: 'Percorra [Robo(), RoboMecanum()] chamando mover() em cada um e imprima os dois resultados.',
        entrada: '',
        saidaEsperada: 'andando\nstrafing',
      },
    },
    {
      id: 'm08-a3',
      titulo: 'Encapsulamento: API mínima, detalhe interno',
      texto:
        'Encapsular é expor só o necessário: o resto do programa usa `depositar`/`sacar`, e o saldo interno (`_saldo`, por convenção) fica escondido. Se o detalhe mudar, só a classe muda.\n\n• Quem usa não precisa (nem deve) mexer no `_saldo`\n• Método público valida a operação antes de mexer no estado\n• Nome com `_` é o aviso: "não toque daí"',
      codigoInicial: 'classe Conta\n  construtor(esse, saldo)\n    esse._saldo = saldo\n  fim\n  funcao sacar usando (esse, q: inteiro) -> inteiro\n    esse._saldo = esse._saldo - q\n    retornar esse._saldo\n  fim\nfim\ndeclarar c = Conta(100)\nfalar(c.sacar(30))\n',
      desafio: {
        enunciado: 'Com Conta(100) e sacar(q) devolvendo _saldo, imprima c.sacar(30).',
        entrada: '',
        saidaEsperada: '70',
      },
    },
    {
      id: 'm08-a4',
      titulo: 'Abstração: o que o resto do programa precisa saber',
      texto:
        'Abstração é a versão de cima do encapsulamento: o resto do programa conhece só os verbos públicos (`pressionar()`, `ler()`, `mover()`) e ignora engrenagens internas.\n\nÉ a mesma fronteira que separa o time de programação do time de mecânica na FTC: cada um conhece a interface do outro: e nada além.\n\n• Interface pequena e estável\n• Detalhe interno pode mudar sem quebrar quem usa\n• Se você precisa de 10 métodos para usar uma classe, a abstração vazou',
      codigoInicial: 'classe Botao\n  funcao pressionar usando (esse) -> texto\n    retornar "pressionado"\n  fim\nfim\ndeclarar b = Botao()\nfalar(b.pressionar())\n',
      desafio: {
        enunciado: 'Crie Botao com pressionar() retornando "pressionado" e imprima o resultado usando só a API pública.',
        entrada: '',
        saidaEsperada: 'pressionado',
      },
    },
  ],
  m09: [
    {
      id: 'm09-a1',
      titulo: 'Extensão vscode-nebula e o CLI `neb`',
      texto:
        'No VS Code, a extensão oficial traz diagnóstico em tempo real, hover e formatação para `.neb`. O CLI `neb` roda o projeto: `neb run app.neb`.\n\nO editor do app (browser) continua valendo para as lições: esta transição é sobre onde o projeto mora de verdade, com arquivos e imports locais.\n\n• Extensão: erros aparecem antes de rodar\n• `neb run` executa o projeto da pasta\n• Painel Problems é a sua lista de pendências',
      codigoInicial: 'falar("extensão Nebula ativa")\n',
      desafio: {
        enunciado: 'Imprima a confirmação de que a extensão está ativa: extensão Nebula ativa',
        entrada: '',
        saidaEsperada: 'extensão Nebula ativa',
      },
    },
    {
      id: 'm09-a2',
      titulo: 'Anatomia do projeto (`app.neb`)',
      texto:
        'Projeto Nebula no VS Code tem **um** ponto de entrada: `app.neb` na raiz. É o arquivo que o validador (e o `neb run`) executa; os outros arquivos são módulos importados por ele.\n\n• `app.neb` na raiz, sempre com esse nome\n• Módulos irmãos são importados com `de nome importar ...`\n• Fallback silencioso aceito: `main.neb`',
      codigoInicial: '# app.neb: ponto de entrada do projeto\nfalar("app.neb rodando")\n',
      desafio: {
        enunciado: 'Seu app.neb deve imprimir exatamente: "app.neb rodando"',
        entrada: '',
        saidaEsperada: 'app.neb rodando',
      },
    },
    {
      id: 'm09-a3',
      titulo: '`neb run` / `neb fmt` / painel Problems',
      texto:
        'O trio do dia a dia: `neb run` executa, `neb fmt` formata o código (recuo, espaçamento) e o painel **Problems** do VS Code lista os diagnósticos do compilador clicáveis.\n\nFormatar não é vaidade: código formatado é código que o time inteiro lê igual.\n\n• Formate antes de entregar: e rode depois de formatar\n• Problems vazio antes do zip\n• Erro no Problems tem arquivo/linha: clique e vá ao ponto',
      codigoInicial: 'falar("formatado!")\n',
      desafio: {
        enunciado: 'Depois de formatar, o programa deve imprimir: formatado!',
        entrada: '',
        saidaEsperada: 'formatado!',
      },
    },
    {
      id: 'm09-a4',
      titulo: 'Imports locais',
      texto:
        'No projeto, `de manobras importar ...` carrega `manobras.neb` da mesma pasta (ou de subpastas da organização). O runner do browser emula isso com a stdlib embutida: o gesto é o mesmo.\n\n• Um módulo por arquivo, nome do arquivo = nome do módulo\n• Importe só o que vai usar\n• Import circular é sinal de desenho errado',
      codigoInicial: 'de texto importar Texto\nfalar(Texto.maiusculo("oi"))\n',
      desafio: {
        enunciado: 'Importe Texto (stdlib embutida aqui; arquivo local no VS Code) e imprima Texto.maiusculo("oi").',
        entrada: '',
        saidaEsperada: 'OI',
      },
    },
    {
      id: 'm09-a5',
      titulo: 'Arquivos na stdlib: `ler_arquivo`/`escrever_arquivo`',
      texto:
        'No VS Code, a stdlib lê e escreve arquivos de verdade: `ler_arquivo("dados.txt")`, `escrever_arquivo("saida.txt", x)`, `listar_diretorio(".")`.\n\nNo **browser**, por segurança, essas chamadas devolvem um erro limpo ("arquivo indisponível no browser"): por isso o exemplo abaixo captura o erro. O comportamento real você testa no projeto local.\n\n• Browser: erro tratado, programa vivo\n• VS Code: arquivo real no disco\n• Sempre trate arquivo que pode não existir',
      codigoInicial: 'tentar\n  falar(ler_arquivo("dados.txt"))\ncapturar erro\n  falar("sem arquivo no browser")\nfim\n',
      desafio: {
        enunciado: 'Capture o erro de ler_arquivo no browser e imprima exatamente: "sem arquivo no browser"',
        entrada: '',
        saidaEsperada: 'sem arquivo no browser',
      },
    },
    {
      id: 'm09-a6',
      titulo: 'Zipar, enviar e validar a saída',
      texto:
        'A entrega é um **zip do projeto**: pasta com `app.neb` e os módulos, sem lixo (nada de `target/`, `node_modules/` ou executáveis gigantes). O validador deszipa, roda o `app.neb` e compara a saída.\n\n• Zipar a **pasta do projeto**, não a pasta-pai\n• Confira o zip abrindo ele uma vez antes de enviar\n• Rode `neb run` no projeto deszipado em outro lugar: se rodar lá, roda no validador',
      codigoInicial: 'falar("projeto zipado: asimov-m08.zip")\n',
      desafio: {
        enunciado: 'Confirme o artefato de entrega imprimindo: projeto zipado: asimov-m08.zip',
        entrada: '',
        saidaEsperada: 'projeto zipado: asimov-m08.zip',
      },
    },
  ],
  m10: [
    {
      id: 'm10-a1',
      titulo: 'Algoritmo e Big O intuitivo',
      texto:
        'Algoritmo é receita com **custo**: quantos passos até terminar quando a entrada cresce? Busca em lista de 10 vs de 10 mil itens sente a diferença: isso é o Big O em versão honesta.\n\n• Linear: custo cresce junto com a entrada (olhar um por um)\n• Logarítmica: corta o problema pela metade (busca binária)\n• Meça antes de otimizar: conte operações, não ache',
      codigoInicial: 'declarar passos = 0\ndeclarar i = 0\nenquanto i < 100 faca\n  passos = passos + 1\n  i = i + 1\nfim\nfalar(passos)\n',
      desafio: {
        enunciado: 'Conte os passos de um loop linear até 100 e imprima o total de passos.',
        entrada: '',
        saidaEsperada: '100',
      },
    },
    {
      id: 'm10-a2',
      titulo: 'Busca linear e binária',
      texto:
        'Busca **linear** olha item a item até achar (ou acabar). Busca **binária** exige lista ordenada: compara o meio, descarta metade, repete: log₂(n) passos em vez de n.\n\n• Linear: simples, serve para qualquer lista\n• Binária: rápida, mas pede ordem\n• Não achou? Os dois devolvem "não está aqui": defina isso na sua função',
      codigoInicial: 'funcao buscar usando (lista: lista, alvo: inteiro) -> inteiro\n  declarar i = 0\n  enquanto i < tamanho(lista) faca\n    se lista[i] == alvo entao\n      retornar i\n    fim\n    i = i + 1\n  fim\n  retornar -1\nfim\nfalar(buscar([7, 3, 9], 9))\n',
      desafio: {
        enunciado: 'Com busca linear, encontre o índice de 9 em [7, 3, 9] e imprima o índice.',
        entrada: '',
        saidaEsperada: '2',
      },
    },
    {
      id: 'm10-a3',
      titulo: 'Ordenação: seleção, merge sort, quicksort',
      texto:
        'Ordenar é arrumar a lista uma vez para buscar barato muitas vezes. **Seleção**: a cada volta, ache o menor do resto e troque para a frente. **Merge sort** e **quicksort** dividem para conquistar: O(n log n) contra O(n²) da seleção.\n\n• Seleção: simples de escrever, custo quadrático\n• Quicksort/merge: rápidos, um pouco mais de código\n• Lista já ordenada muda o custo de alguns algoritmos: meça!',
      codigoInicial: 'declarar l = [5, 2, 9, 1, 7]\ndeclarar n = tamanho(l)\ndeclarar i = 0\nenquanto i < n faca\n  declarar menor = i\n  declarar j = i + 1\n  enquanto j < n faca\n    se l[j] < l[menor] entao\n      menor = j\n    fim\n    j = j + 1\n  fim\n  declarar temp = l[i]\n  l[i] = l[menor]\n  l[menor] = temp\n  i = i + 1\nfim\nfalar(l)\n',
      desafio: {
        enunciado: 'Ordene [5, 2, 9, 1, 7] em ordem crescente (seleção serve) e imprima a lista ordenada.',
        entrada: '',
        saidaEsperada: '[1, 2, 5, 7, 9]',
      },
    },
    {
      id: 'm10-a4',
      titulo: 'Recursão e a pilha de chamadas',
      texto:
        'Função **recursiva** chama a si mesma com um problema menor, até um caso-base simples responder direto. Cada chamada espera a resposta da próxima: a **pilha de chamadas** é literal.\n\n• Todo recursivo precisa de caso-base (senão: pilha sem fim)\n• Reduza o problema a cada chamada\n• Fatorial: f(n) = n * f(n−1), com f(0) = 1',
      codigoInicial: 'funcao fatorial usando (n: inteiro) -> inteiro\n  se n <= 1 entao\n    retornar 1\n  fim\n  retornar n * fatorial(n - 1)\nfim\nfalar(fatorial(5))\n',
      desafio: {
        enunciado: 'Implemente fatorial recursivo com caso-base e imprima fatorial(5).',
        entrada: '',
        saidaEsperada: '120',
      },
    },
    {
      id: 'm10-a5',
      titulo: 'Memoização: Fibonacci sem explodir',
      texto:
        'Fibonacci recursivo ingênuo recalcula os mesmos valores milhões de vezes. **Memoização** é guardar cada resposta conhecida num dicionário e consultar antes de recalcular.\n\n• Sem memo: tempo explode com n\n• Com memo: cada valor calculado uma vez\n• Espaço do dicionário troca por tempo de execução',
      codigoInicial: 'funcao fib usando (n: inteiro) -> inteiro\n  se n < 2 entao\n    retornar n\n  fim\n  retornar fib(n - 1) + fib(n - 2)\nfim\nfalar(fib(10))\n',
      desafio: {
        enunciado: 'Calcule fib(10) com a recursão clássica e imprima o resultado (o memo é a otimização do módulo seguinte da sua cabeça: aqui vale o número certo).',
        entrada: '',
        saidaEsperada: '55',
      },
    },
  ],
  m11: [
    {
      id: 'm11-a1',
      titulo: 'Pilha, fila e deque (`Colecoes`)',
      texto:
        'A stdlib traz `Pilha`, `Fila`, `Deque` e `FilaDePrioridade` prontos no módulo Colecoes. Mas a **lista já é uma pilha na mão**: `colocar` empilha, `estourar` devolve o topo: LIFO, o último a entrar é o primeiro a sair.\n\nFila é o contrário (FIFO), e deque empilha dos dois lados. A rota autônoma do robô precisa de fila: guarda essa frase para a aula 4.\n\n• Pilha: pratos empilhados\n• Fila: ordem de chegada\n• Deque: os dois lados valem',
      codigoInicial: 'declarar pilha = [1, 2, 3]\npilha.colocar(4)\nfalar(pilha.estourar())\nfalar(pilha.estourar())\n',
      desafio: {
        enunciado: 'Empilhe 4 em [1, 2, 3] e desempilhe duas vezes, imprimindo 4 e depois 3.',
        entrada: '',
        saidaEsperada: '4\n3',
      },
    },
    {
      id: 'm11-a2',
      titulo: 'Listas ligadas: conceito',
      texto:
        'Lista ligada é uma cadeia: cada nó aponta para o próximo. Sem índice direto: para chegar ao quinto nó, atravessa-se quatro pontes.\n\nVantagem: inserir no meio é religar duas pontes, sem mover a lista inteira. Desvantagem: acesso aleatório é caro. É por isso que fila (só nas pontas) combina tão bem com ela.\n\n• Nó = valor + ponte para o próximo\n• Inserir/remove nas pontas: O(1)\n• Indexar no meio: O(n): ande ponte por ponte',
      codigoInicial: 'declarar fila = ["primeiro", "segundo", "terceiro"]\ndeclarar cabeca = 0\nfalar(fila[cabeca])\n',
      desafio: {
        enunciado: 'Com a fila de exemplo, imprima quem está na cabeça (índice 0).',
        entrada: '',
        saidaEsperada: 'primeiro',
      },
    },
    {
      id: 'm11-a3',
      titulo: 'Grafos: vértices, arestas, adjacências',
      texto:
        'Grafo é vértice (a arena, a peça, o ponto) ligado por arestas (o caminho entre eles). A forma prática de guardar: **lista de adjacências**: um dicionário de vértice para seus vizinhos.\n\n• `grafo["A"]` lista quem está a um passo de A\n• Sem caminho é dado, não exceção: vizinhos de um vértice isolado = lista vazia\n• Grafo dirigido (só uma mão) vs não dirigido (mão dupla)',
      codigoInicial: 'declarar grafo = {A: ["B", "C"], B: ["D"], C: ["D"], D: []}\nfalar(grafo["A"])\n',
      desafio: {
        enunciado: 'Imprima os vizinhos de "A" no grafo do exemplo.',
        entrada: '',
        saidaEsperada: '["B", "C"]',
      },
    },
    {
      id: 'm11-a4',
      titulo: 'BFS e DFS',
      texto:
        '**BFS** (busca em largura) usa uma fila: visita por camadas de distância: por isso acha o caminho **mínimo** em número de passos. **DFS** (profundidade) usa uma pilha/recursão: vai até o fundo antes de voltar.\n\nPara a rota autônoma, BFS é o algoritmo: cada camada expandida é uma fileira da arena a um passo a mais.\n\n• BFS: fila, camadas, caminho mínimo\n• DFS: pilha, simples de escrever, sem garantia de mínimo\n• Visitados: sem eles, o grafo vira um loop infinito de visitas',
      codigoInicial: 'declarar grafo = {A: ["B", "C"], B: ["D"], C: ["D"], D: []}\ndeclarar fila = ["A"]\ndeclarar cabeca = 0\ndeclarar vistos = ["A"]\ndeclarar dist = 0\ndeclarar achou = falso\nenquanto cabeca < tamanho(fila) e nao achou faca\n  declarar nivel = tamanho(fila) - cabeca\n  declarar i2 = 0\n  enquanto i2 < nivel faca\n    declarar atual = fila[cabeca]\n    cabeca = cabeca + 1\n    se atual == "D" entao\n      achou = verdadeiro\n    fim\n    para cada v em grafo[atual] faca\n      se nao vistos.contem(v) entao\n        vistos.colocar(v)\n        fila.colocar(v)\n      fim\n    fim\n    i2 = i2 + 1\n  fim\n  se nao achou entao\n    dist = dist + 1\n  fim\nfim\nfalar(dist)\n',
      desafio: {
        enunciado: 'Rode o BFS do exemplo (A até D) e imprima a distância mínima em passos.',
        entrada: '',
        saidaEsperada: '2',
      },
    },
    {
      id: 'm11-a5',
      titulo: 'Filas de prioridade',
      texto:
        'Fila comum atende por ordem de chegada. **Fila de prioridade** atende por importância: a cada retirada, sai o menor (aqui) elemento: a stdlib traz `FilaDePrioridade` no Colecoes.\n\nNa rota autônoma, prioridade vira custo: o nó mais barato sai primeiro, e o algoritmo de Dijkstra nasce dessa ideia.\n\n• Retirar = sempre o mínimo atual\n• Inserir não precisa ordenar a lista inteira\n• Prioridade menor → sai antes (neste desenho)',
      codigoInicial: 'declarar custos = [5, 1, 4]\ndeclarar menor = custos[0]\npara cada c em custos faca\n  se c < menor entao\n    menor = c\n  fim\nfim\nfalar(menor)\n',
      desafio: {
        enunciado: 'Entre os custos [5, 1, 4], imprima o menor (o próximo a sair da fila de prioridade).',
        entrada: '',
        saidaEsperada: '1',
      },
    },
  ],
  m12: [
    {
      id: 'm12-a1',
      titulo: 'O mesmo programa, outra língua',
      texto:
        'A travessia começa pelo "alô, mundo": `falar("oi")` em Nebula vira `System.out.println("oi");` em Java: com ponto e vírgula no fim, parênteses e maiúsculas que importam.\n\nNo VS Code com JDK: arquivo `Main.java`, classe `Main`, método `main`. Esqueceu o `;`? O compilador Java reclama em voz alta: ouça ele.\n\n• Ponto e vírgula encerra cada instrução\n• Chaves `{ }` delimitam blocos (adeus, `fim`)\n• `System.out.println` é o nosso `falar`',
      codigoInicial: 'class Main {\n  public static void main(String[] args) {\n    System.out.println("oi");\n  }\n}\n',
      desafio: null,
    },
    {
      id: 'm12-a2',
      titulo: 'Tipos Java: `int`, `double`, `boolean`, `String`',
      texto:
        'Java exige tipo declarado na variável: `int bateria = 87;`, `double versao = 3.5;`, `boolean pronto = true;`, `String nome = "Kronos";`.\n\nNão existe inferência silenciosa para tudo: misturar `int` com `String` sem converter é erro de compilação: o Java pega na hora o que a Nebula deixava passar.\n\n• `int` inteiro, `double` real, `boolean` booleano, `String` texto\n• `true`/`false` sem acento\n• Texto em Java é `String` com S maiúsculo',
      codigoInicial: 'class Main {\n  public static void main(String[] args) {\n    int bateria = 87;\n    String nome = "Kronos";\n    System.out.println(nome + ": " + bateria);\n  }\n}\n',
      desafio: null,
    },
    {
      id: 'm12-a3',
      titulo: '`if` / `while` / `for` em Java',
      texto:
        'As decisões mudam de grafia, não de ideia:\n\n• `if (bateria < 20) { ... } else { ... }`: parênteses e chaves\n• `while (i <= 3) { ... i++; }`: `i++` soma 1 e guarda\n• `for (String s : lista)`: o nosso `para cada`\n\n• O `entao`/`faca`/`fim` da Nebula não existem aqui\n• `==` continua sendo igualdade; `=` continua sendo atribuição',
      codigoInicial: 'class Main {\n  public static void main(String[] args) {\n    int i = 1;\n    while (i <= 3) {\n      System.out.println(i);\n      i++;\n    }\n  }\n}\n',
      desafio: null,
    },
    {
      id: 'm12-a4',
      titulo: 'Métodos `static` e retorno explícito',
      texto:
        'Função em Java é método: `static int dobro(int x) { return x * 2; }`. O tipo do retorno vem **antes** do nome, todo parâmetro tem tipo, e `return` entrega o valor.\n\n• `static` = pode chamar sem criar objeto\n• Sem retorno? O tipo é `void`\n• Assinatura completa na cara: tipo, nome, parâmetros',
      codigoInicial: 'class Main {\n  static int dobro(int x) {\n    return x * 2;\n  }\n  public static void main(String[] args) {\n    System.out.println(dobro(21));\n  }\n}\n',
      desafio: null,
    },
    {
      id: 'm12-a5',
      titulo: 'Classes Java: construtor, `this`, getters',
      texto:
        'Classe Java: `class Robo { String nome; int bateria; Robo(String nome) { this.nome = nome; } }`. O construtor tem **o mesmo nome da classe** (sem `construtor(esse, ...)`), e `this` é o nosso `esse`.\n\nCampos costumam ficar privados com getters/setters públicos: o encapsulamento do módulo 08 virando convenção da linguagem.\n\n• `this.campo` = `esse.campo`\n• Construtor: mesmo nome da classe, sem tipo de retorno\n• `new Robo("Kronos")` cria o objeto',
      codigoInicial: 'class Robo {\n  String nome;\n  int bateria = 100;\n  Robo(String nome) { this.nome = nome; }\n}\n',
      desafio: null,
    },
    {
      id: 'm12-a6',
      titulo: '`ArrayList` e `HashMap`',
      texto:
        'As coleções da Nebula têm nomes Java: `ArrayList<T>` é a nossa lista (`add`, `get`, `size`), e `HashMap<K, V>` é o nosso dicionário (`put`, `get`, `keySet`).\n\nO `<tipo>` entre colchetes diz o que a coleção guarda: e o compilador não deixa misturar String onde era para ser int.\n\n• `ArrayList<Integer>` para números, `ArrayList<String>` para textos\n• `HashMap<String, Integer>` para o estoque de peças\n• `import java.util.ArrayList;` no topo do arquivo',
      codigoInicial: 'import java.util.ArrayList;\nclass Main {\n  public static void main(String[] args) {\n    ArrayList<Integer> l = new ArrayList<>();\n    l.add(42);\n    System.out.println(l.get(0));\n  }\n}\n',
      desafio: null,
    },
    {
      id: 'm12-a7',
      titulo: 'OnBot Java: o degrau rápido antes do Android Studio',
      texto:
        'A FTC oficial ensina programação em três degraus: **Blocks** (arrastar comandos), **OnBot Java** (Java direto no Driver Station, ótimo para testar um trecho em segundos) e **Android Studio** (projeto completo, onde o OpMode real mora, com o SDK e a configuração de hardware).\n\nA Nebula foi o seu degrau zero. Daqui em diante: trechos rápidos no OnBot, robô de verdade no Android Studio: e o pensamento continua o mesmo que você aprendeu aqui.\n\n• OnBot Java: testar rápido, sem montar projeto\n• Android Studio: OpMode completo, hardware config\n• FTC SDK: as classes que falam com o robô (`DcMotor`, `LinearOpMode`)',
      codigoInicial: '// No OnBot Java / Android Studio você escreveria algo como:\n// @TeleOp(name = "Teste") public class Teste extends LinearOpMode { ... }\n// (requer o FTC SDK: este trecho é o mapa, não o território)\n',
      desafio: null,
    },
  ],
};
