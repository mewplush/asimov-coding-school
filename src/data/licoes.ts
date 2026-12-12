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
        'Um programa é uma sequência de instruções que o computador executa em ordem, uma de cada vez, como uma receita que o robô obedece sem interpretar nada. Ele não entende intenção: ele só executa linha por linha, exatamente do jeito que está escrito.\n\nPara o robô mostrar um texto na tela, existe uma instrução chamada `falar()`. Você escreve `falar("algum texto")` e o computador imprime exatamente o que está entre as aspas. Nesta primeira lição você já vai usar `falar()` três vezes, uma em cada linha, na ordem em que elas aparecem no código.\n\nProgramar é escrever essa receita e depois fazer o ciclo **build → test → fail → learn → rebuild**: roda, vê o que aconteceu, aprende com o erro e reconstrói. É o nosso lema na Asimov: intensidade no processo, não pressa no resultado.\n\n• Cada linha faz uma coisa só, na ordem em que aparece\n• O computador não adivinha: se não está escrito, não acontece\n• Errar faz parte do ciclo: é assim que todo programador aprende\n\nNo código inicial, repare que cada `falar()` imprime uma única frase e que o texto entre aspas sai igualzinho na tela, sem as aspas. A ordem das três linhas no código é a ordem das frases na saída.',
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
        '`falar("...")` imprime um texto na tela. Tudo entre aspas é texto: o computador entende que `42` sem aspas é um número, mas `"42"` com aspas é um texto que só vale para mostrar. Você pode imprimir os dois com a mesma instrução.\n\nA estrutura é sempre `falar(valor)`: o nome da instrução, parênteses e dentro deles aquilo que será impresso. Esquecer um parêntese ou uma aspa é o erro número um de iniciante, e a mensagem de erro aponta exatamente a coluna onde ele está.\n\nLinhas começando com `#` são **comentários**: o computador ignora essas linhas, mas quem lê o código entende a intenção. Escreva o que o código faz e por quê, não apenas repita o código.\n\n• `falar("oi")` imprime oi\n• `falar(42)` imprime 42\n• `# isto é um comentário` é ignorado\n• Aspas abrem e fecham: `falar("oi)` sem fechar é erro\n\nNo código abaixo, a primeira linha é um comentário declarando a intenção do programa, e a segunda imprime a apresentação do robô.',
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
        'Variável é um nome que guarda um valor: `declarar nome = valor`. Depois disso, você usa o nome em vez do valor repetido, e pode trocar o valor com uma nova atribuição como `bateria = 87` mais tarde, sem precisar declarar de novo.\n\nPense na variável como uma etiqueta colada numa caixinha: a caixinha guarda o valor, e a etiqueta é como você acessa o conteúdo. Se você trocar o valor, a etiqueta continua a mesma.\n\nBons nomes contam uma história: `bateria` diz mais que `b`, e `pontosDaPartida` diz mais que `p`. Quem lê seu código um mês depois agradece.\n\n• `declarar robo = "Kronos"` cria a variável\n• `bateria = 87` troca o valor de quem já existe\n• Usar um nome que não existe é erro, e o computador avisa\n• Declarar duas vezes o mesmo nome na mesma função também é erro\n\nNo exemplo, duas variáveis são criadas e depois impressas pelos nomes. Quando o programa imprime `robo`, na verdade imprime o valor guardado ali dentro.',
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
        'Todo valor tem um tipo, e o tipo decide o que dá para fazer com aquele valor. `42` é inteiro e serve para contas exatas, `3.5` é real (número com parte fracionada) e serve para medidas, `"texto"` é texto e serve para mensagens, `verdadeiro` e `falso` são booleanos (valores de decisão) e `nulo` representa ausência de valor.\n\nMisturar tipos sem querer é fonte clássica de bug: `"42" + 1` não soma nada, porque texto não é número. A função `tipo(x)` revela o tipo de qualquer valor na hora, o que a torna sua melhor amiga quando algo não se comporta como esperado.\n\n• `tipo(7)` devolve número\n• `tipo("oi")` devolve string\n• `tipo(3.5)` também devolve número (inteiro e real são o mesmo tipo em tempo de execução)\n• `tipo(verdadeiro)` devolve booleano\n• `tipo(nulo)` devolve nulo\n\nNo código abaixo, imprimimos o tipo de três valores diferentes para você enxergar a diferença entre número, texto e booleano na saída.',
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
        'Interpolação é colar valores dentro de um texto sem sair dele: em vez de montar a frase com pedaços separados por `+`, você escreve `"${expressao}"` e o computador substitui as chaves pelo valor da expressão antes de imprimir.\n\nDentro dos `${}` pode ir qualquer expressão válida: uma variável, uma conta inteira, uma chamada de função. O texto antes e depois das chaves sai do jeito que você escreveu, inclusive símbolos como `%`.\n\n• `"Robo ${robo}"` vira Robo Kronos\n• `"${40 + 2}"` vira 42\n• Interpolação só funciona dentro de aspas duplas\n• Esqueceu de fechar a chave? Erro de sintaxe na hora\n\nNo exemplo do módulo, a frase final mistura texto fixo com duas variáveis. Repare que o `%` depois da segunda interpolação é texto comum: ele aparece na saída colado no número.',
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
        '`entrada()` lê uma linha do teclado e devolve um **texto**. No editor do app, o lugar de digitar é o campo “Entrada” abaixo do código: cada linha daquele campo alimenta uma leitura, na ordem.\n\nDetalhe importante: o que volta de `entrada()` é sempre texto, mesmo que você digite `42`. Para transformar o texto `"42"` no número 42 de verdade, use `inteiro(entrada())`. Sem essa conversão, uma conta como `entrada() + 1` vai misturar texto com número e dar erro.\n\nSe não houver mais nada para ler, `entrada()` devolve `nulo`. Isso é útil para detectar fim de entrada e perigoso se o seu programa insistir em ler para sempre sem tratar o caso.\n\n• `entrada()` devolve o texto digitado\n• `inteiro(entrada())` devolve o número digitado\n• Sem entrada restante, devolve `nulo`\n\nNo exemplo, o nome lido é guardado numa variável e depois impresso. Teste rodar duas vezes: uma digitando um nome e outra deixando o campo vazio, para ver a diferença entre texto vazio e `nulo`.',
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
        'Booleano é o tipo que só tem dois valores possíveis: `verdadeiro` e `falso`. É o tipo das decisões, porque toda pergunta de sim ou não que um programa faz (“posso avançar?”, “a bateria acabou?”) tem resposta booleana.\n\nGuardar a resposta numa variável booleana deixa o código legível: em vez de repetir a pergunta complicada em vários lugares, você pergunta uma vez, guarda em `pronto` e usa o nome curto daí em diante.\n\n• `declarar pronto = verdadeiro` guarda o estado\n• `falar(pronto)` imprime verdadeiro\n• `nao pronto` inverte o valor guardado\n• Booleano não é número: verdadeiro não vale 1 na Nebula\n\nNo exemplo, a variável `pronto` nasce verdadeira e é impressa. Nas próximas lições você vai ver booleanos nascendo de comparações, como `bateria < 20`.',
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
        'Comparações são perguntas que produzem booleanos. Os símbolos são `<` (menor), `>` (maior), `<=` (menor ou igual), `>=` (maior ou igual), `==` (igual) e `!=` (diferente). O resultado de qualquer comparação é sempre `verdadeiro` ou `falso`, nunca um número.\n\nA pegadinha clássica: `=` sozinho **atribui** valor a uma variável, não compara. Igualdade se escreve com duas barras de igual, `==`. Se você escrever `se bateria = 20`, o computador vai reclamar ou se comportar de um jeito que não é o que você queria.\n\nTextos também se comparam: `"a" == "a"` é verdadeiro e `"a" == "b"` é falso. Números com texto, `"7" == 7`, são tipos diferentes e nunca são iguais.\n\n• `10 > 5` devolve verdadeiro\n• `7 == 7` devolve verdadeiro\n• `7 != 7` devolve falso\n• `<=` e `>=` incluem o caso de igualdade\n\nNo código abaixo, três comparações são impressas: repare que imprimir uma comparação mostra o booleano dela, não os números comparados.',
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
        'A estrutura `se cond entao ... fim` executa o bloco de dentro **somente** quando a condição é verdadeira. Se for falsa, o bloco é pulado por completo, como se não existisse. O `fim` fecha a estrutura, igual a uma porta que precisa ser fechada.\n\nCom `senão se` você encadeia alternativas: o computador testa a primeira condição, se for falsa testa a segunda, e assim por diante. Só **um** bloco roda: o primeiro cuja condição for verdadeira. O `senão` final é o “em qualquer outro caso” e roda quando nenhuma condição anterior casou.\n\nOrdem importa: coloque as condições da mais específica para a mais geral, senão a primeira pode engolir as outras.\n\n• `se bateria < 20 entao ... fim` roda só com bateria baixa\n• `senão se bateria < 50 entao ...` roda no meio do caminho\n• `senao` sem condição é o resto dos casos\n• Bloco não executado não produz efeito nenhum\n\nNo exemplo, bateria 15 dispara o primeiro ramo. Mude o valor para 30 e para 80 e rode de novo para ver os outros dois caminhos.',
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
        'Uma condição simples responde uma pergunta. Para perguntas compostas, a Nebula tem três operadores lógicos:\n\n• `e`: os dois lados precisam ser verdadeiros. `bateria > 20 e ligado` só é verdade se houver bateria **e** o robô estiver ligado.\n• `ou`: basta um lado verdadeiro. `bateria < 20 ou dano > 80` é verdade se qualquer um dos dois for problema.\n• `nao`: inverte o valor. `nao pronto` é verdade quando `pronto` é falso.\n\nPrioridade: `nao` vem primeiro, depois `e`, depois `ou`. Isso significa que `a ou b e c` é lido como `a ou (b e c)`. Quando a expressão ficar longa, use parênteses para deixar a intenção explícita em vez de torcer pela precedência.\n\nNo exemplo, a missão só continua com bateria suficiente **e** robô ligado. Desligue uma das duas condições e veja o ramo do `senao` assumir.',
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
        'Curto-circuito é o nome do comportamento esperto dos operadores `e` e `ou`: em `a e b`, se `a` já é falso, o resultado já está decidido e o computador **nem avalia** `b`. Em `a ou b`, se `a` já é verdadeiro, `b` também é ignorado.\n\nIsso não é só otimização, é uma ferramenta de segurança. O uso clássico é proteger uma divisão: em `x != 0 e 10 / x > 1`, a segunda parte só é calculada quando `x` não é zero, então a divisão por zero nunca acontece.\n\nO lado perigoso: efeitos dentro do lado ignorado não acontecem. Se `b` chamasse uma função que imprime algo, esse `falar()` não rodaria quando o curto-circuito cortasse o caminho. Não coloque efeito colateral importante dentro de condição lógica.\n\n• `falso e qualquerCoisa` é falso, sem avaliar o resto\n• `verdadeiro ou qualquerCoisa` é verdadeiro, idem\n• Proteja divisões conferindo o divisor antes, com `e`\n• Não esconda `falar()` nem atribuição dentro de condição\n\nNo exemplo, `x` vale zero, então o `e` barra a divisão e o programa imprime `seguro` em vez de explodir.',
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
        'Decisão boa é decisão que dá para reler em voz alta: uma condição por linha, nomes claros e comentários curtos nos ramos que não são óbvios. Código de decisão ilegível vira bug escondido, porque ninguém percebe que a regra está errada.\n\nQuando a regra tem muitos casos com limites diferentes (bateria crítica, bateria baixa, bateria boa), prefira a cadeia `se / senão se / senão` a um emaranhado de `e` e `ou` numa condição só. Cada ramo vira uma frase da regra.\n\nDuas práticas que ajudam sempre:\n\n• Nomes que dizem a regra: `bateriaCritica`, `danoAlto`, em vez de abreviações\n• Comente o porquê (“dano alto demais para a arena”), não o quê (“se dano maior que oitenta”)\n\nNo exemplo, a decisão combina bateria baixa **ou** dano alto para mandar o robô voltar. Troque os valores e confira os dois caminhos antes de seguir.',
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
        'Lista é uma sequência ordenada de valores guardados num lugar só: `[10, 20, 30]` guarda três números em três posições. Você acessa cada posição pelo **índice**, que começa em **0**: `l[0]` é o primeiro item, `l[1]` o segundo, `l[2]` o terceiro.\n\nAtribuir por índice troca o item daquela posição: `l[1] = 99` substitui o segundo valor sem mexer nos outros. Declarar de novo a lista inteira para trocar um item é desperdício e convite ao erro.\n\nO erro mais comum de iniciante é pedir um índice que não existe, como `l[3]` numa lista de três itens. A Nebula reclama na hora, e a correção é lembrar que o último índice válido é `tamanho(l) - 1`.\n\n• `l[0]` é o primeiro item, não o “item zero” conceitual\n• `l[1] = 99` substitui o segundo item\n• `tamanho(l)` conta quantos itens existem\n• Índice fora da lista é erro em tempo de execução\n\nNo exemplo, imprimimos o segundo item, trocamos o valor dele e imprimimos de novo para ver a troca acontecer.',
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
        'Lista não é um bloco fixo: ela cresce e encolhe com três métodos que você vai usar o tempo todo.\n\n• `l.colocar(x)` adiciona `x` no fim da lista\n• `l.estourar()` remove o último item e **devolve** o valor removido (é assim que uma pilha funciona)\n• `l.contem(x)` devolve verdadeiro se `x` estiver na lista\n\nRepare no detalhe do `estourar()`: ele tem dois efeitos, tirar o item e devolver o valor. Guardar o retorno em variável (`declarar topo = l.estourar()`) é a forma segura de usar o valor removido depois.\n\nNo exemplo, começamos com três itens, colocamos o 40 e conferimos tamanho e presença. Tente também guardar o retorno de `estourar()` numa variável e imprimir os dois: o valor devolvido e o tamanho depois da remoção.',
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
        'O `enquanto cond faca ... fim` repete o bloco de dentro enquanto a condição for verdadeira. A cada volta, ele volta ao topo, testa de novo e só sai quando a condição fica falsa.\n\nA regra de ouro: quem muda a condição está **dentro** do bloco. Se você esquecer de incrementar o contador, a condição nunca fica falsa e o programa entra em **loop infinito**, girando para sempre sem terminar. No app, execuções são interrompidas em 15 segundos justamente para você reconhecer esse erro sem travar a página.\n\n• `enquanto i <= 3 faca` testa a condição antes de cada volta\n• Dentro do bloco, ande o contador: `i = i + 1`\n• Condição que começa falsa significa zero voltas (não é erro)\n• Todo loop precisa de um caminho visível para terminar\n\nNo exemplo, `i` começa em 1 e imprime 1, 2 e 3. Apague a linha do incremento, rode e veja o timeout interromper: esse é o loop infinito na prática.',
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
        'Quando o objetivo é visitar **todos** os itens de uma coleção, o `para cada x em lista faca ... fim` faz o trabalho sem índice manual: a cada volta, `x` recebe automaticamente o próximo item, e o loop termina sozinho no fim da lista.\n\nEle é melhor que o `enquanto` com contador nessa situação por três motivos: não há índice para errar, não há contador para esquecer de andar e a intenção fica óbvia para quem lê. Use `enquanto` quando a parada depende de algo além do fim da lista.\n\n• Não precisa de contador nem de `tamanho()`\n• A variável do `para cada` é local ao loop\n• Para coletar só alguns itens, use `se` dentro do loop\n• Modificar a lista durante o `para cada` pode pular itens: evite\n\nNo exemplo, cada número da lista é multiplicado por 10 e impresso. Troque a lista por textos e veja que nada no loop precisa mudar.',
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
        'Acumulador é uma variável que começa do zero e vai sendo atualizada dentro do loop: somando a telemetria, contando eventos, filtrando só o que presta. É um dos padrões mais usados em programação inteira.\n\nA estrutura tem três partes separadas:\n\n• **Onde acumula**: a variável nasce antes do loop, com o valor inicial do zero\n• **O que acumula**: dentro do loop, algo como `soma = soma + item` ou `cont = cont + 1`\n• **Quando parar**: a condição do loop (geralmente o fim da lista)\n\nO erro clássico é declarar o acumulador **dentro** do loop: ele renasce a cada volta e o total nunca acumula. Outro erro comum é inicializar com o primeiro item e somar ele de novo na primeira volta.\n\nNo exemplo, `pares` conta quantas leituras são pares. O operador `%` (resto da divisão) diz se um número é par: resto 0 ao dividir por 2.',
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
        'A função `faixa(n)` cria na hora a lista `[0, 1, ..., n-1]`: `faixa(3)` devolve `[0, 1, 2]`, e `faixa(0)` devolve a lista vazia. É a forma curta de montar sequências para loops contados, intervalos de teste e listas de índices.\n\nCombinada com `para cada`, você repete um bloco exatamente `n` vezes sem escrever contador nenhum. Se precisar começar de outro número ou com passo diferente, monte a lista com um `enquanto` e `colocar()`, como você já sabe fazer.\n\nTuplas são listas fixas de itens que andam juntos (por exemplo, posição e valor de um sensor). Para dados nomeados por chave em vez de posição, o módulo 05 traz os dicionários, que resolvem esse papel com mais clareza.\n\n• `faixa(3)` produz [0, 1, 2]\n• `faixa(0)` produz a lista vazia, sem erro\n• `tamanho(faixa(5))` é 5: conte voltas sem imprimir tudo\n• Para passo diferente de 1, construa a lista manualmente\n\nNo exemplo, imprimimos a lista inteira de `faixa(3)` e depois usamos `faixa(2)` para repetir um bloco duas vezes.',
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
        'Sem funções, cada cálculo se repete onde aparece: se amanhã você precisar corrigir a conta, terá que caçar todas as cópias dela pelo programa e torcer para não esquecer nenhuma. Função resolve isso escrevendo a tarefa **uma vez, com nome**, e chamando o nome quantas vezes precisar.\n\nPense nas manobras do robô: `virarEsquerda()`, `pegarElemento()`, `voltarParaBase()`. Cada função é uma tarefa com nome de verbo, e o programa principal vira um roteiro que dá para ler como uma história.\n\n• Escreveu a mesma conta duas vezes? Virou função\n• Nome de função começa com verbo: `somar`, `lerBateria`, `imprimirRelatorio`\n• Função boa faz uma coisa só e faz bem\n• Função não se declara dentro de outra função na Nebula\n\nNesta lição você ainda não declara função nenhuma: só imprimimos uma conta com interpolação, para sentir o desconforto da repetição que a próxima lição resolve. Repare no formato `6 x 7 = 42` montado dentro do texto.',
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
        'Declarar uma função é ensinar uma tarefa nova ao programa:\n\n• A primeira linha diz o nome e os parâmetros: `funcao saudacao usando (nome: texto) -> texto`\n• O corpo indentado é a receita da tarefa\n• O `fim` fecha a declaração\n• `retornar` entrega o resultado a quem chamou (lição 4 detalha)\n\nChamar é usar o nome seguido de parênteses com os valores: `saudacao("Kronos")`. Cada valor passado vai para o parâmetro correspondente **na ordem**: o primeiro argumento alimenta o primeiro parâmetro. Trocar a ordem troca o significado.\n\nDeclarar não executa nada: a receita só roda quando alguém chama. Você pode declarar dez funções e o programa só executar a que for chamada.\n\nNo exemplo, `saudacao` recebe um nome e devolve a frase pronta. O `falar()` de fora imprime o retorno da chamada.',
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
        'Parâmetro é a variável local que recebe o valor da chamada. Você também pode dar a um parâmetro um **valor padrão**: `ano: inteiro = 2026` significa “se ninguém passar o ano, use 2026”.\n\nIsso deixa a chamada comum curta (`ficha("Kronos")`) e a chamada especial explícita (`ficha("Kronos", 2025)`). A regra prática: parâmetros com padrão vêm **depois** dos obrigatórios, porque quem chama preenche da esquerda para a direita.\n\n• Obrigatório primeiro, com padrão depois\n• Quem passa o argumento sobrescreve o padrão\n• Padrão é uma expressão comum: número, texto, booleano\n• Padrão não é variável global: é avaliado na chamada\n\nNo exemplo, `ficha` monta nome e ano num texto só. A chamada sem ano imprime 2026; tente chamar com 2025 e compare as duas saídas.',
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
        '`retornar expressao` faz duas coisas de uma vez: devolve o valor calculado a quem chamou a função e **encerra a função naquele instante**. Nada depois do `retornar` executa naquela chamada, nem mesmo outras linhas do corpo.\n\nÉ o `retornar` que separa “mostrar” de “calcular”: uma função que só imprime com `falar()` não entrega nada a quem chamou. Quem chama pode guardar o retorno numa variável, somar com outras coisas ou imprimir, como preferir.\n\nCuidado com o **retorno nulo silencioso**: função que termina sem `retornar` devolve `nulo`. Usar esse `nulo` numa conta quebra o programa sem uma mensagem óbvia. Se a sua função calcula algo, retorne sempre, explicitamente.\n\n• `retornar a + b` entrega a soma e sai da função\n• Sem `retornar`, o resultado é `nulo`\n• Pode haver vários `retornar` em caminhos diferentes (um por `se`)\n• Quem chamou decide o que fazer com o valor recebido\n\nNo exemplo, `soma(20, 22)` devolve 42 para o `falar()` de fora imprimir.',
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
        'Escopo é o mapa de onde uma variável pode ser vista. Variável declarada **dentro** da função é local: nasce quando a função é chamada, vive só durante aquela chamada e morre no retorno. Variável declarada fora de qualquer função é global: existe o programa inteiro e pode ser lida (e, com cuidado, escrita) por qualquer função.\n\nDeclarar um nome local igual ao global **sombra** o global dentro da função: dentro, o nome significa o local; fora, continua significando o global. Isso é poderoso e uma fonte clássica de confusão, então use nomes locais claros.\n\n• Local: só existe dentro da função\n• Global: existe o programa todo\n• Parâmetro é variável local já preenchida pela chamada\n• Prefira locais: escopo pequeno, menos surpresa\n\nNo exemplo, `mostrar()` declara `estado` local como "arena" e retorna esse valor, enquanto o `estado` global continua "base" quando impresso fora. Rode e confira as duas linhas.',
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
        'Função pode chamar função, inclusive ela mesma (recursão, que você vai estudar a fundo no módulo 10). Compor tarefas pequenas é melhor que escrever uma função gigante: `dobro(x)` como `soma(x, x)` reaproveita código já testado em vez de repetir a conta.\n\nAlém das funções nomeadas, a Nebula tem dois recursos avançados:\n\n• **Lambdas**: funções anônimas passadas como valor, por exemplo para filtrar uma lista com um critério (“maior que zero”) sem declarar função nova a cada vez\n• **Variádicos**: parâmetros que recebem quantos argumentos aparecerem, como um `somarTudo(1, 2, 3, 4)` que recebe uma lista de valores\n\nVocê vai encontrar lambdas de verdade nas bibliotecas (por exemplo, `Colecoes.filtrar`) e recursão funcional no módulo 10. Por enquanto, o hábito que importa é: chamou, usou o retorno, seguiu.\n\nNo exemplo, `dobro` é construído sobre `soma`. Se a regra de `soma` mudar um dia, `dobro` muda junto sem tocar no código dele.',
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
        'Texto é uma sequência de caracteres, e quase todo programa real precisa partir, juntar e trocar pedaços dele: ler um CSV, montar uma mensagem, limpar uma entrada digitada. A stdlib concentra o canivete nessas funções:\n\n• `dividir(s, sep)` quebra o texto em lista: `dividir("a,b,c", ",")` vira `["a", "b", "c"]`. Com separador vazio, quebra em caracteres soltos\n• `juntar(partes, sep)` faz o caminho contrário: `juntar(["a", "b"], "-")` vira `a-b`\n• `substituir(s, antes, por)` troca **todas** as ocorrências do trecho\n\nPerceba o padrão: `dividir` e `juntar` são inversos um do outro, então dá para partir, mexer nos pedaços e remontar. É assim que se processa um CSV ou uma linha digitada pelo usuário.\n\nNo exemplo, `substituir` troca “voa” por “corre” dentro da frase. Teste trocar por uma palavra que aparece duas vezes, como em `"Kronos voa e voa"`, e confira que as duas ocorrências mudam.',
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
        'Dicionário guarda pares de **chave e valor**, como uma etiqueta com gaveta: `{motor: 2, roda: 4}` diz que a chave `"motor"` aponta para 2. O acesso é pela chave, não por posição: `estoque["motor"]`.\n\nCriar e trocar usam a mesma escrita: `estoque["motor"] = 3` cria a chave se ela não existir ou troca o valor se existir. Chaves podem ser textos ou números, e os **valores** podem ser de qualquer tipo, inclusive listas e outros dicionários.\n\nO cuidado principal: ler uma chave que não existe devolve `nulo` (ou erro, conforme o modo). Com dados vindos de fora, como JSON ou entrada do usuário, confira a presença da chave antes de confiar no valor.\n\n• `d["chave"]` lê o valor da chave\n• `d["chave"] = x` cria ou substitui o valor\n• `tamanho(d)` conta quantas chaves existem\n• Lista é por posição; dicionário é por nome\n\nNo exemplo, o estoque de motores é incrementado pela própria chave: lemos o valor atual, somamos 1 e guardamos de volta.',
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
        'Estruturas de dados são formas de organizar valores conforme a regra de acesso. A stdlib traz as clássicas prontas no módulo Colecoes:\n\n• `Pilha`: último a entrar é o primeiro a sair (LIFO). Tem `topo()` para espiar o topo e `tamanho()`\n• `Fila`: primeiro a entrar é o primeiro a sair (FIFO), a fila da cantina\n• `Deque`: empilha e desempilha dos dois lados\n• `FilaDePrioridade`: sai sempre o menor elemento, não o mais antigo\n• `Conjunto`: elementos únicos, sem repetição\n• `Contador`: conta ocorrências, ótimo para frequência de peças\n\nEnquanto isso, uma **lista se comporta como pilha na mão**: `colocar` empilha no fim e `estourar` desempilha devolvendo o topo. Saber fazer na mão primeiro é o que permite entender a versão pronta depois, e é esse truque que a rota autônoma do módulo 11 usa por dentro da fila.\n\nNo exemplo, desempilhamos duas vezes imprimindo cada topo. Se você guardar o retorno de `estourar()` numa variável, consegue “desfazer” uma ação, como num editor com Ctrl+Z.',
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
        'Módulo é um arquivo `.neb` com código reutilizável, e importar é trazer esse código para o seu programa com uma linha só:\n\n• `de texto importar Texto` traz a classe `Texto` da stdlib\n• `de matematica importar Matematica` traz `Matematica`\n• `de colecoes importar Colecoes` traz as estruturas da lição anterior\n\nDepois do import, você usa a classe normalmente: `Texto.maiusculo("oi")`. Sem importar, o nome simplesmente não existe no seu arquivo, e tentar usar gera erro de nome.\n\nA stdlib inteira (texto, matematica, colecoes, json, regex, arquivo, tempo e outras) segue o mesmo gesto. No navegador ela vem embutida no runner; no VS Code, os módulos moram em pastas do projeto e o import resolve igual.\n\nNo exemplo, importamos `Texto` e chamamos o método estático `maiusculo`. Experimente importar `Matematica` e chamar `Matematica.fatorial(5)` para ver outro módulo em ação.',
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
        'JSON (JavaScript Object Notation) é o formato universal de troca de dados entre sistemas: texto estruturado com chaves para objetos, `[ ]` para listas, números, textos, booleanos e nulo. É como APIs, arquivos de configuração e o Supabase conversam com o seu programa.\n\nA stdlib lê JSON com `Json.analisar(s)`, que transforma o texto em valores Nebula (dicionário, lista, texto, número), e escreve com `Json.texto_de(v)`, que faz o caminho contrário.\n\n• Depois de analisar, acesse por chave como qualquer dicionário\n• JSON válido com tipos errados continua válido: confira antes de usar\n• JSON **inválido** (vírgula faltando, aspas abertas) levanta erro na leitura\n• Trate a leitura com tentar/capturar, como você aprendeu no módulo 06\n\nNo exemplo, o texto JSON vira um dicionário e imprimimos `dados["bateria"]`. Se você tirar as aspas do nome da chave ou trocar a vírgula por ponto, o mesmo programa falha na análise, e é exatamente aí que o capturar entra.',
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
        'Expressão regular é um mini-idioma de padrões para casar pedaços de texto. Em vez de escrever dez `se` para validar um formato, você escreve o padrão uma vez: `^[0-9]+$` significa “do início ao fim, só dígitos, pelo menos um”.\n\nNa Nebula, o teste rápido é `regex_testar(padrao, texto)`, que devolve verdadeiro ou falso. A classe `Regex` vai além: guarda o padrão compilado e oferece `testar`, `buscar` (devolve a primeira correspondência, com grupos) e `substituir` (troca o que casou).\n\nSímbolos que mais aparecem:\n\n• `^` e `$`: início e fim do texto\n• `[0-9]`: qualquer dígito; `[a-z]`, qualquer letra minúscula\n• `+`: uma ou mais vezes; `*`: zero ou mais; `?`: zero ou uma\n• `.`: qualquer caractere\n\nUse regex para validar formato e extrair pedaços, não para substituir lógica que um `se` simples resolve. Regex é poderosa e ilegível em doses grandes.\n\nNo exemplo, testamos se `"21081"` é só dígitos. Teste com `"21081a"` e veja o `$` rejeitar.',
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
        'Errar faz parte de programar, e a Nebula foi desenhada para errar em voz alta: toda mensagem de erro séria diz **o quê** aconteceu (o tipo do erro), **onde** (arquivo, linha e coluna) e mostra o trecho do código com uma setinha `^` apontando o lugar exato.\n\nLeia sempre de cima para baixo: a primeira linha é o tipo e a causa provável, a posição logo abaixo diz onde olhar. O resto é contexto. Muita gente assusta com o tamanho da mensagem e desiste, quando na verdade a primeira frase costuma resolver metade do problema.\n\nTipos de erro que você já conhece:\n\n• `Erro de Sintaxe`: o código nem começou a rodar, há algo mal escrito\n• `Erro de Nome`: um nome usado não existe (variável não declarada, função esquecida)\n• `Erro de Tipo` ou `Erro de Valor`: o valor não serve para aquela operação\n\nNo exemplo, montamos uma mensagem com posição falsa de propósito, só para você fixar o formato. Na próxima vez que um erro real aparecer, procure essas três partes antes de qualquer outra coisa.',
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
        'Programador experiente não chuta: isola. Três técnicas, nesta ordem de custo crescente:\n\n• **Imprimir intermediários**: coloque `falar()` nos valores no meio do cálculo. Metade dos bugs morre aqui, porque o valor errado aparece na tela antes do estouro\n• **Isolar o defeito**: comente metade do programa. Se o erro sumir, ele está na metade comentada. Repita cortando o problema pela metade, como uma busca binária no seu próprio código\n• **Reduzir ao mínimo**: construa o menor programinha que reproduz o defeito (três linhas bastam, quase sempre). Programa mínimo reproduzível é meio caminho até a causa, e continua servindo de teste depois do conserto\n\nUma quarta técnica silenciosa ajuda muito: ler a mensagem de erro até o fim, não só a primeira linha. O caminho (stack) mostra por quais funções o erro passou.\n\nNo exemplo, isolamos o valor intermediário de uma soma imprimindo `total=` antes do uso. É o gesto completo em uma linha.',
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
        'O bloco `tentar ... capturar erro ... fim` executa o trecho vigiado normalmente. Se qualquer erro acontecer dentro dele, o programa **não cai**: a execução pula para o `capturar`, onde a variável `erro` recebe o objeto do problema, com campos como `erro.mensagem` e `erro.tipo`.\n\nUse tentar/capturar para falhas **esperadas** do mundo real: converter um texto digitado que pode não ser número, ler um arquivo que pode não existir, analisar um JSON que pode vir quebrado. Nessas horas, tratar é parte do trabalho.\n\nNão use para esconder defeito de lógica: capturar tudo e fingir que está bem transforma um erro visível em bug silencioso, muito mais difícil de achar depois.\n\n• O que está fora do tentar roda normalmente depois\n• `erro.mensagem` traz o texto do problema para você mostrar ao usuário\n• Capture o quanto baste: `tentar` pequeno, mensagem clara no tratamento\n\nNo exemplo, `inteiro("abc")` explode dentro do tentar, o capturar imprime `Tratado!` e o programa segue vivo. Rode sem o bloco para ver a diferença.',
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
        '`conferir cond usando "Tipo" detalhes "mensagem"` é a guarda de uma linha: se a condição for **falsa**, ela levanta um erro nomeado na hora, com o tipo e a mensagem que você escolheu. Se for verdadeira, o programa apenas segue, sem ruído.\n\nEla existe para acabar com o `nulo` silencioso: em vez de uma função devolver um valor inválido que quebra três chamadas depois, a fronteira da função barra a entrada errada na hora, no lugar exato da causa.\n\nO padrão de uso combina as duas lições: a função **confere** as pré-condições dela, quem chama **captura** e trata. Exemplo clássico: uma fração confere `denominador != 0` antes de dividir.\n\n• Condição verdadeira: nada acontece, o programa segue\n• Condição falsa: erro com o seu tipo e a sua mensagem\n• Use nos parâmetros de entrada das suas funções\n• Mensagem boa diz o que foi verificado, não só “erro”\n\nNo exemplo, uma idade de 15 não passa na guarda de 18, o erro é capturado e a mensagem `menor de idade` é impressa.',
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
        'Teste é um `conferir` disfarçado de garantia: você roda um caso conhecido e exige o resultado conhecido. Se um dia alguém mudar a função e quebrar o comportamento, o teste apita na hora, em vez de o bug aparecer na arena, na frente de todo mundo.\n\nTodo programa tem pelo menos três famílias de casos para testar:\n\n• **Caminho feliz**: entrada normal, resultado normal esperado\n• **Casos de borda**: zero, lista vazia, texto sem o separador esperado, número no limite\n• **Caminho triste**: entrada inválida deve cair no erro tratado, não no programa\n\nTeste que nunca falha não testa nada: se o seu teste passa com qualquer implementação, ele não está conferindo coisa nenhuma. Escreva o esperado **antes** de olhar para a saída, senão você vira refém do resultado atual.\n\nNo exemplo, testamos `soma(2, 2) == 4` imprimindo o booleano. Quebre a função de propósito (troque `+` por `-`) e veja o teste virar falso.',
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
        'Classe é a **planta** do objeto: ela define quais campos (dados) e métodos (ações) cada robô terá. Objeto é o robô montado a partir da planta, com os seus próprios valores guardados.\n\nTrês robôs da mesma classe são três objetos independentes: mexer na bateria de um não mexe nos outros, porque cada objeto carrega seu próprio estado. É a mesma ideia de várias cópias de uma forma de bolo: o molde é um só, os bolos são individuais.\n\n• `classe Robo` define a planta\n• `Robo("Kronos")` fabrica um objeto novo\n• `r1.nome` e `r2.nome` podem guardar textos diferentes\n• A classe não guarda valor nenhum: quem guarda é o objeto\n\nNo exemplo, criamos dois robôs com nomes diferentes e imprimimos cada campo. Se você trocar a bateria de um deles, o outro continua intacto: experimente para ver.',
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
        'O construtor roda **uma vez**, na criação do objeto, e é ele quem inicializa os campos com valores consistentes. A assinatura é `construtor(esse, params)`: o `esse` é o objeto que está nascendo, e cada parâmetro vira um campo com `esse.campo = param`.\n\nSem construtor, os campos começam como `nulo`, e qualquer conta com eles quebra de um jeito confuso. Construtor bem feito é a garantia de que todo objeto nasce pronto para uso: “todo Robo tem nome e bateria desde o primeiro instante”.\n\n• `esse` é o objeto sendo criado\n• Parâmetro vira campo com `esse.x = x`\n• Valor padrão pode morar no construtor (bateria 100, por exemplo)\n• Construtor não retorna valor: ele prepara o objeto\n\nNo exemplo, nome e bateria entram pelo construtor e `r.bateria` já nasce valendo 55. Tente criar um robô sem passar a bateria e veja o que acontece com o campo.',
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
        'Método é uma função que pertence à classe. A diferença para uma função comum é o primeiro parâmetro: `esse`. Dentro do método, `esse.campo` lê e escreve **o campo daquele objeto específico**, o que chamou o método.\n\nA chamada é `r.gastar(30)`: o `r` viaja escondido como o `esse`, e o 30 vira o parâmetro `q`. Duas chamadas em objetos diferentes manipulam estados diferentes, mesmo com a mesma receita.\n\n• Declarar: `funcao gastar usando (esse, q)`\n• Chamar: `r.gastar(30)`\n• Dentro, use `esse.bateria` para ler e escrever\n• Fora da classe, ninguém escreve `esse`: escreve-se `r.bateria`\n\nNo exemplo, `gastar` reduz a bateria do robô chamado e devolve o novo valor. Crie um segundo robô, gaste nele também e compare os dois estados.',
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
        'Se uma classe define o método `texto()`, imprimir, interpolar ou converter aquele objeto para texto usa esse método. Em vez de um despejo de campos internos, o objeto vira uma frase só, do jeito que você escolheu apresentar aquele robô.\n\nÉ a mesma ideia do `toString` de outras linguagens: um lugar único que define “como isto aparece quando vira texto”. Quem usa o objeto não precisa saber quais campos ele tem para mostrar uma linha legível.\n\n• `funcao texto usando (esse) -> texto`\n• `falar(r.texto())` imprime a frase; `falar(r)` também usa o método na Nebula\n• `"${r}"` interpola usando o método igualmente\n• `texto()` descreve estado: não deve modificar campo nenhum\n\nNo exemplo, o retorno é `"Kronos: 100%"` montado com interpolação dos dois campos. Troque a bateria no construtor e veja a frase mudar junto.',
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
        'Composição é ter um objeto dentro do outro: o `Robo` **tem** um `Sensor`, em vez de ser um sensor. A classe maior não precisa saber como o sensor mede: ela delega com `esse.sensor.ler()` e decide o que fazer com o número recebido.\n\nEssa é a arquitetura dos times de subsistema da FTC traduzida em código: mecânica, eletrônica e programação conversam por interfaces pequenas, e cada peça pode ser trocada sem reescrever as outras.\n\n• Campo que guarda outro objeto: `esse.sensor = Sensor()`\n• Delegar é chamar o método do objeto de dentro\n• Trocar o sensor não reescreve o robô\n• Composição (tem um) é diferente de herança (é um), que é o módulo 08\n\nNo exemplo, `distancia()` do robô simplesmente devolve o que o sensor lê. Para testar a composição, troque o retorno do sensor para outro número e veja o robô mudar sem tocar no código dele.',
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
        'Herança é reaproveitar a classe-mãe sem copiar código:\n\n• `classe RoboMecanum extende Robo` declara a filha\n• A filha nasce com todos os campos e métodos da mãe, de graça\n• A filha pode **adicionar** métodos novos só dela\n• A filha pode **sobrescrever** métodos da mãe com a versão dela (lição 2)\n\nA relação é “é um”: um RoboMecanum **é** um Robo com especialidades. Se a frase “é um” não fecha, provavelmente herança é a ferramenta errada e composição (módulo 07) é a certa.\n\nNo exemplo, `RoboEletrico` herda de `Robo` e ganha o método `carregar()` a mais. Repare que ele não precisou redefinir nada do construtor nem dos campos para funcionar.',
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
        'Polimorfismo é quando a mesma chamada roda o código da versão de cada objeto:\n\n• `r.mover()` chamado num `Robo()` anda reto\n• O mesmo `r.mover()` num `RoboMecanum()` faz strafing\n• Quem chama **não precisa saber** qual é a classe concreta\n\nÉ isso que permite percorrer uma lista mista com `para cada` e chamar `mover()` em todo mundo: cada robô responde do seu jeito. Sem polimorfismo, você precisaria de um `se` gigante perguntando o tipo de cada objeto, que é exatamente o código frágil que herança veio evitar.\n\nA regra: sobrescreva mantendo a mesma assinatura (nome e parâmetros). Se a filha mudar os parâmetros, a chamadagenérica da lista quebra.\n\nNo exemplo, a lista `[Robo(), RoboMecanum()]` imprime `andando` e depois `strafing` com o mesmo `r.mover()`.',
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
        'Encapsulamento é esconder o detalhe interno e expor só a operação certa:\n\n• Quem usa a `Conta` chama `depositar(q)` e `sacar(q)`, e pronto\n• O saldo fica guardado num campo “interno”, por convenção começando com `_`\n• A classe valida a operação antes de mexer no estado (sacar sem saldo, por exemplo)\n• Se a implementação interna mudar amanhã, quem usa nem fica sabendo\n\nA convenção do `_` não trava o acesso (a Nebula não tem `private` de verdade aqui), mas é um aviso social: “não toque daí de fora”. Código que ignora o aviso e mexe no `_saldo` direto é código que vai quebrar quando o detalhe mudar.\n\nNo exemplo, `sacar(30)` devolve o novo saldo já calculado pela classe. Quem chama só recebe o resultado, sem conhecer a conta por dentro.',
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
        'Abstração é o passo seguinte ao encapsulamento: o resto do programa conhece só os **verbos públicos** da classe (`pressionar()`, `ler()`, `mover()`) e ignora completamente como eles funcionam por dentro.\n\nUma boa abstração tem interface pequena e estável: poucos métodos, nomes que dizem o que fazem, nenhum vazamento de detalhe. Se para usar uma classe você precisa chamar dez métodos na ordem certa sabendo dos internos, a abstração vazou e a classe está mal desenhada.\n\nNa FTC isso é literal: o time de programação usa o robô pela interface que a mecânica expõe (mover, girar, pegar). Ninguém precisa saber a engrenagem interna para a estratégia funcionar.\n\n• Interface pequena: poucos verbos, todos públicos de propósito\n• Detalhe interno pode mudar sem quebrar quem usa\n• Nome do método é a promessa: `pressionar()` pressiona, e só\n\nNo exemplo, o programa só chama `pressionar()` e imprime o resultado, sem saber nada sobre o botão por dentro.',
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
        'Até aqui, tudo rodou no navegador, sem instalar nada. A transição para o VS Code é sobre onde o projeto **mora de verdade**: uma pasta no disco, com vários arquivos `.neb`, imports locais e um comando para rodar.\n\nA extensão oficial traz três coisas que mudam o jogo:\n\n• Diagnóstico em tempo real: erro aparece sublinhado antes de rodar, com linha e coluna\n• Hover e formatação: passar o mouse explica o nome, e o formatador padroniza recuo e espaçamento\n• Painel Problems: a lista clicável de tudo que está errado no projeto\n\nO CLI `neb` é o outro braço: `neb run app.neb` executa o projeto pela pasta. Ele encontra os módulos importados pelos caminhos relativos, igual ao que o runner do browser faz com a stdlib embutida.\n\nNo exemplo, o programa só confirma que a integração está viva. O trabalho de verdade começa quando você abre a pasta do projeto do módulo 08 no VS Code e tudo continua rodando igual.',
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
        'Todo projeto tem **um** ponto de entrada, e na Nebula ele se chama `app.neb`, na raiz da pasta do projeto. É esse arquivo que o `neb run` executa e que o validador da escola deszipa e roda quando você entrega o Big Project.\n\nOs outros arquivos são módulos auxiliares, importados pelo `app.neb` (ou entre si) com `de nome importar ...`. A regra de organização é simples:\n\n• `app.neb` na raiz, sempre com esse nome exato\n• Um módulo por arquivo, e o nome do arquivo é o nome do módulo\n• Subpastas de organização são procuradas nos imports, como no NebForge\n• Fallback silencioso aceito em ferramentas: `main.neb`\n\nNo exemplo, o `app.neb` é só o comentário de cabeçalho e um `falar()`. Quando o projeto crescer, esse arquivo vira o roteiro principal: importa as peças e orquestra a execução.',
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
        'O trio do dia a dia no VS Code:\n\n• `neb run`: executa o projeto. É o “rodar” definitivo, o mesmo que o validador vai fazer\n• `neb fmt`: formata o código (recuo, espaçamento, linhas). Formatar não é vaidade: é o que faz o time inteiro ler o código do mesmo jeito\n• Painel **Problems**: lista todos os diagnósticos do compilador, clicáveis até a linha exata do erro\n\nO fluxo saudável é: escreve, formata, roda, confere o Problems vazio, e só então entrega. Quando o Problems está cheio, o `neb run` vai falhar igualzinho no validador, então não adianta torcer.\n\nUm detalhe que economiza horas: rode o projeto **deszipado em outro lugar** antes de enviar. Se ele roda numa pasta nova, sem nada do seu ambiente, ele roda no validador.\n\nNo exemplo, o programa imprime `formatado!` como carimbo de “passei pelo fmt e pelo run”.',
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
        'Import local é o mesmo gesto do import da stdlib, só que apontando para um arquivo **seu**: `de manobras importar Manobras` carrega `manobras.neb` da mesma pasta (ou de subpasta de organização conhecida).\n\nAs regras que mantêm o projeto arrumado:\n\n• Um módulo por arquivo, com o nome do arquivo batendo com o import\n• Importe só o que você vai usar de fato\n• Import circular (A importa B, B importa A) é sinal de desenho errado: extraia a parte comum para um terceiro módulo\n• O `app.neb` é quem costura tudo: os módulos não precisam se conhecer todos entre si\n\nNo navegador, o runner embute a stdlib para emular esse comportamento, então o gesto de código é idêntico. A diferença aparece só no disco: no VS Code, são arquivos de verdade que você pode renomear, mover e versionar.\n\nNo exemplo, importamos `Texto` da stdlib embutida. No projeto local do módulo 08, o import equivalente aponta para o seu próprio arquivo de manobras.',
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
        'No VS Code, a stdlib de arquivos trabalha de verdade no disco:\n\n• `ler_arquivo("dados.txt")` lê o arquivo todo como texto\n• `escrever_arquivo("saida.txt", texto)` cria ou sobrescreve\n• `anexar_arquivo(...)` acrescenta no fim sem apagar o conteúdo\n• `listar_diretorio(".")` lista os arquivos de uma pasta\n• `arquivo_existe("x")` confirma antes de ler\n\nNo **browser**, por segurança, essas chamadas devolvem um erro limpo (“arquivo indisponível no browser”): a aba não tem permissão de tocar no seu disco, e é assim que deve ser. Por isso o exemplo captura o erro e imprime a confirmação.\n\nRegra de ouro: arquivo pode não existir, então trate a leitura com tentar/capturar (módulo 06) sempre que o caminho vier de fora. E nunca grave por cima de um arquivo sem saber que ele será substituído.\n\nQuando você entregar o zip no módulo 08, é este conjunto de funções que o seu projeto vai usar de verdade na máquina do validador.',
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
        'A entrega desta fase é um **zip do projeto**: a pasta com `app.neb` e os módulos, sem lixo junto. O validador deszipa numa pasta limpa, roda o `app.neb` e compara a saída com o esperado.\n\nChecklist antes de zipar:\n\n• `neb run` roda sem erro na sua máquina\n• Painel Problems vazio\n• Nada de `target/`, `node_modules/`, executáveis gigantes ou arquivos temporários dentro do zip\n• Zipar a **pasta do projeto**, não a pasta-pai (senão o caminho interno quebra)\n• Abrir o zip uma vez e conferir a estrutura por dentro\n\nDepois de enviar, o professor vê o projeto no painel, pode baixar o zip e rodar igualzinho. É o mesmo fluxo de submissão de um robô FTC: código versionado, empacotado e reproduzível em outra máquina.\n\nNo exemplo, o programa carimba o nome do artefato, `asimov-m08.zip`. Quando você zipar a frota do módulo 08, é esse arquivo que vai para o painel.',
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
        'Algoritmo é receita com **custo mensurável**: quantos passos até terminar quando a entrada cresce? Buscar um item numa lista de 10 exige olhar até 10; numa de 10 mil, até 10 mil. Essa relação entre tamanho da entrada e passos é a intuição do Big O.\n\n• **Linear** O(n): custo cresce junto com a entrada (olhar um por um)\n• **Logarítmica** O(log n): cada passo corta o problema pela metade (busca binária, módulo seguinte)\n• **Quadrática** O(n²): loops dentro de loops, como a ordenação simples\n\nA lição prática não é decorar notação: é **medir antes de otimizar**. Conte as operações do seu algoritmo para entradas de tamanhos diferentes e veja o custo real, em vez de melhorar no escuro.\n\nNo exemplo, um contador marca cada volta do loop até 100 e imprime 100. Esse número de passos é o custo real daquele algoritmo para aquela entrada.',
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
        'Buscar é responder “em que posição está o alvo?”. Há dois clássicos:\n\n• **Linear**: olha item a item do começo ao fim. Funciona com qualquer lista, custando até n comparações. Simples e honesta\n• **Binária**: exige a lista **ordenada**. Compara o meio, descarta a metade errada e repete, custando cerca de log2(n) comparações\n\nO contrato da função precisa definir o caso de não encontrar: aqui, `-1`, o índice impossível. Quem chama testa esse `-1` em vez de receber um erro surpresa no meio do programa.\n\n• Linear não pede nada da lista, só paciência\n• Binária pede ordem e paga em velocidade\n• Não encontrado é um resultado legítimo, não um erro\n\nNo exemplo, a busca linear devolve o índice 2 para o valor 9. Teste buscar um valor que não existe e confira o `-1`.',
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
        'Ordenar é arrumar a lista uma vez para buscar barato muitas vezes. Três algoritmos para conhecer:\n\n• **Seleção**: a cada volta, ache o menor item do resto e troque-o para a frente. Simples de entender, custo O(n²)\n• **Merge sort**: divida a lista pela metade, ordene as metades e intercale. Custo O(n log n), pede memória extra\n• **Quicksort**: escolha um pivô, separe menores e maiores e recursione nos dois lados. Na prática costuma ser o mais rápido em memória comum\n\nQual usar? Para listas pequenas, o simples e correto vence. Para listas grandes, O(n log n) deixa o quadrático para trás em segundos. E atenção: lista já ordenada muda o custo de alguns algoritmos, então meça com entradas variadas.\n\nNo exemplo, a ordenação por seleção arruma `[5, 2, 9, 1, 7]`. O marcador é o laço interno que procura o menor índice antes de trocar.',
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
        'Função recursiva é função que chama **a si mesma** com um problema menor. Cada chamada espera a resposta da próxima, formando uma pilha de chamadas: para responder f(5), ela precisa de f(4), que precisa de f(3), e assim por diante.\n\nToda recursão saudável tem duas partes:\n\n• **Caso-base**: o menor problema, respondido direto sem chamar a si mesma (fatorial de 0 e de 1 vale 1)\n• **Passo recursivo**: reduz o problema em direção ao caso-base (f(n) usa f(n−1))\n\nSem caso-base, a pilha cresce para sempre e o erro é estouro de pilha. Com caso-base errado, o resultado sai silenciosamente torto. A Nebula roda com pilha grande justamente para a recursão profunda virar erro legível, e não crash do processo.\n\nNo exemplo, `fatorial(5)` desce 5, 4, 3, 2 até o caso-base e multiplica na volta: 120.',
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
        'O Fibonacci recursivo ingênuo tem um defeito clássico: ele recalcula os mesmos valores milhões de vezes. Para fib(10), ele chama fib(9), que chama fib(8), que chama fib(7) de novo, e o trabalho explode exponencialmente.\n\n**Memoização** é guardar cada resposta já calculada num dicionário e consultar antes de recalcular: calculou fib(6) uma vez, guardou, todas as próximas chamadas só leem do dicionário. O custo desaba de exponencial para linear, trocando tempo por um dicionário de memória.\n\n• Sem memo: mesmo subproblema resolvido milhares de vezes\n• Com memo: cada valor calculado **uma** vez\n• A chave do dicionário é a entrada (`n`), o valor é a resposta\n• Memória do dicionário é o preço pago\n\nNo exemplo, a versão que roda é a recursão clássica sem memo para n pequeno (10), onde a explosão ainda é tolerável. O exercício de verdade é o clássico: implemente a versão com dicionário e compare quantas chamadas cada uma faz para fib(25) contando as chamadas no contador.',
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
        'Pilha, fila e deque são as mesmas listas de sempre com **regra de retirada** definida:\n\n• **Pilha** (LIFO): último a entrar é o primeiro a sair, como pratos empilhados. A stdlib expõe `Pilha` com `topo()` e `tamanho()`, e uma lista com `colocar`/`estourar` já faz esse papel na mão\n• **Fila** (FIFO): primeiro a entrar é o primeiro a sair, como a fila da cantina\n• **Deque**: empilha e retira dos dois lados\n• **Fila de prioridade**: sai o menor elemento, não o mais antigo (lição 5)\n\nA escolha da estrutura é a escolha da regra: undo de editor é pilha, fila de impressão é fila, e a busca em largura do BFS é fila (o segredo do caminho mínimo está aí).\n\nNo exemplo, empilhamos com uma lista e desempilhamos duas vezes, vendo 4 e depois 3. Na versão da stdlib, o mesmo gesto mora em `Pilha` dentro de Colecoes.',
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
        'Lista ligada é uma cadeia de nós: cada nó guarda um valor e uma **ponte** para o próximo. Não existe índice direto, então chegar ao quinto nó é atravessar quatro pontes, uma a uma.\n\nO ganho aparece nas pontas: inserir no começo ou no fim e remover do começo são operações de poucos passos, porque você só religa pontes, sem mover a lista inteira. O custo aparece no meio: acessar ou inserir na posição 500 é andar 500 pontes.\n\nPor isso fila combina tão bem com lista ligada: fila só trabalha nas duas pontas (entra no fim, sai no começo), que é exatamente onde a lista ligada é rápida. Vetor (lista por índice) é o contrário: acesso direto barato, inserção no meio cara.\n\nNo exemplo, simulamos a cabeça da fila com um índice sobre uma lista comum. A moral é a mesma: quem só precisa das pontas não precisa pagar pelo acesso aleatório.',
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
        'Um grafo é um conjunto de **vértices** (pontos: posições da arena, peças, lugares de um mapa) ligados por **arestas** (caminhos entre eles). A arena do robô, a rede de sensores e um mapa de ruas são o mesmo desenho com roupas diferentes.\n\nA forma prática de guardar um grafo em código é a **lista de adjacências**: um dicionário onde cada chave é um vértice e o valor é a lista dos seus vizinhos diretos.\n\n• `grafo["A"]` lista quem está a **um passo** de A\n• Vértice isolado tem lista vazia, o que é um dado legítimo, não um erro\n• Grafo **dirigido** tem mão única (A vai para B, mas B não volta para A)\n• Grafo **não dirigido** tem mão e contramão nas duas pontas da aresta\n\nNo exemplo, `A` enxerga `B` e `C` a um passo. Repare que `D` não está na lista de ninguém que não seja vizinho de B ou C: é a vizinhança, não a lista de vértices, que define o mapa.',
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
        'Buscar num grafo é responder “como chego lá, e por qual caminho?”. Os dois clássicos usam estruturas diferentes:\n\n• **BFS** (busca em largura): usa uma **fila**. Você visita por camadas de distância: primeiro tudo a 1 passo, depois tudo a 2, e assim por diante. Por isso o primeiro caminho que encontra até o destino é sempre o **mínimo em número de arestas**\n• **DFS** (busca em profundidade): usa uma **pilha** (ou recursão). Vai até o fundo de um caminho antes de voltar e tentar outro. Simples de escrever, sem garantia de caminho mínimo\n\nOs dois precisam da lista de **visitados**: sem marcar quem já foi visitado, o grafo vira um loop infinito de visitas repetidas.\n\nPara a rota autônoma, BFS é o algoritmo: cada camada expandida é uma fileira da arena a um passo a mais da base, e a camada em que o alvo aparece diz a distância mínima.\n\nNo exemplo, o BFS visita A, depois B e C na camada 1, e acha D na camada 2, imprimindo a distância 2.',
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
        'Fila comum atende por **ordem de chegada**. Fila de prioridade atende por **importância**: a cada retirada, sai o elemento de menor prioridade (neste desenho) que estiver na fila, não o mais antigo.\n\nA stdlib traz `FilaDePrioridade` pronta no módulo Colecoes. Por dentro, a inserção não precisa ordenar a lista inteira a cada vez; o custo se concentra na retirada do mínimo, que é exatamente o gesto que os algoritmos de caminho mínimo repetem milhares de vezes.\n\nÉ daqui que nasce o **Dijkstra**: uma fila de prioridade onde a prioridade é o custo acumulado do caminho. O nó mais barato sai primeiro, é expandido, e quando o destino sai da fila, o caminho dele é o mínimo garantido.\n\n• Retirar = sempre o mínimo atual\n• Inserir barato, retirar é o momento caro\n• Prioridade aqui é custo: menor custo sai antes\n• Sem atualizar prioridades, o Dijkstra repete trabalho à toa\n\nNo exemplo, encontramos o menor custo entre `[5, 1, 4]` com uma varredura manual, que é o gesto que a fila de prioridade automatiza.',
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
        'A travessia começa pelo “alô, mundo”, e já dá para ver todas as diferenças de uma vez: `falar("oi")` em Nebula vira `System.out.println("oi");` em Java. Pontos que vão acompanhar você o curso inteiro:\n\n• **Ponto e vírgula** encerra cada instrução. Esqueceu, o compilador reclama\n• **Chaves** `{ }` delimitam blocos, no lugar do `fim`\n• **Parênteses** em volta de condições e argumentos, sempre\n• **Maiúsculas importam**: `System` com S maiúsculo, `println` todo minúsculo\n\nO esqueleto de qualquer programa Java é uma classe com um método `main`:\n\n```java\nclass Main {\n  public static void main(String[] args) {\n    // suas instruções aqui\n  }\n}\n```\n\n• `class Nome` guarda tudo, como um arquivo\n• `main` é o ponto de entrada, o nosso `app.neb` em forma de método\n• `static` aqui significa “chamável sem criar objeto”, que você vai usar muito\n\nNo VS Code com JDK, salve como `Main.java` (o nome do arquivo precisa bater com o da classe pública) e rode. Se o compilador cuspir erro, leia a primeira linha: ela diz o que faltou, quase sempre um `;` ou uma chave.',
      codigoInicial: 'class Main {\n  public static void main(String[] args) {\n    System.out.println("oi");\n  }\n}\n',
      desafio: null,
    },
    {
      id: 'm12-a2',
      titulo: 'Tipos Java: `int`, `double`, `boolean`, `String`',
      texto:
        'A Nebula deixa você declarar `declarar bateria = 87` e o tipo é descoberto sozinho. O Java **exige o tipo na declaração**, e cobra isso em toda linha:\n\n• `int bateria = 87;` para inteiros\n• `double versao = 3.5;` para reais\n• `boolean pronto = true;` para booleanos (`true` e `false`, sem acento)\n• `String nome = "Kronos";` para textos, com **S maiúsculo**\n\nAs consequências práticas são três. Primeira: misturar `int` com `String` sem converter (`"bat: " + 87` funciona porque o Java converte o número para texto na concatenação, mas `87 + "x"` como conta isolada não faz sentido). Segunda: reassignment continua valendo, mas só com o mesmo tipo. Terceira: o compilador pega esses erros **antes** de rodar, o que no começo irrita e depois salva.\n\nNo exemplo, declaramos um `String` e um `int` e concatenamos os dois com `+` dentro do `println`. Esse `+` entre texto e número é a única mistura permitida de forma automática, e só com texto envolvido.',
      codigoInicial: 'class Main {\n  public static void main(String[] args) {\n    int bateria = 87;\n    String nome = "Kronos";\n    System.out.println(nome + ": " + bateria);\n  }\n}\n',
      desafio: null,
    },
    {
      id: 'm12-a3',
      titulo: '`if` / `while` / `for` em Java',
      texto:
        'Decisões e repetições mudam de grafia, não de ideia. O mapa completo da travessia:\n\n• `if (cond) { ... } else if (cond2) { ... } else { ... }`: parênteses na condição, chaves no bloco, e o `else if` é colado, sem `senão se`\n• `while (cond) { ... }`: igual ao nosso `enquanto`, com o incremento dentro do bloco (`i++;` soma 1 e guarda)\n• `for (int i = 0; i < n; i++) { ... }`: o for clássico com início, condição e passo na mesma linha\n• `for (String s : lista) { ... }`: o nosso `para cada`, que lê “para cada s na lista”\n\nArmadilhas de tradução:\n\n• `entao`, `faca` e `fim` não existem em Java\n• `==` continua sendo igualdade e `=` continua sendo atribuição\n• `i++` é **`i = i + 1`** em uma palavra só\n\nNo exemplo, um `while` imprime de 1 a 3 usando `i++`. O equivalente em Nebula era o seu `enquanto` com incremento manual, linha por linha.',
      codigoInicial: 'class Main {\n  public static void main(String[] args) {\n    int i = 1;\n    while (i <= 3) {\n      System.out.println(i);\n      i++;\n    }\n  }\n}\n',
      desafio: null,
    },
    {
      id: 'm12-a4',
      titulo: 'Métodos `static` e retorno explícito',
      texto:
        'Função em Java é **método**, e a assinatura carrega tudo na cara:\n\n```java\nstatic int dobro(int x) {\n  return x * 2;\n}\n```\n\n• `static` antes do tipo: o método pode ser chamado sem criar objeto (`dobro(21)` direto). Métodos de utilitário são quase sempre `static`\n• O tipo de retorno vem **antes** do nome: `int dobro(...)` devolve int, `void` não devolve nada\n• Cada parâmetro declara o seu tipo: `int x`, nunca só `x`\n• `return` encerra o método e entrega o valor, igual à Nebula\n\nA chamada não muda: `dobro(21)` dentro de qualquer lugar da classe. O que muda é o compilador conferindo tipos na chamada: passar um texto onde era `int` é erro de compilação, não erro em tempo de execução.\n\nNo exemplo, `dobro(21)` imprime 42 pelo `main`. Compare com a sua função Nebula do módulo 04: o corpo é o mesmo, só a assinatura mudou de roupa.',
      codigoInicial: 'class Main {\n  static int dobro(int x) {\n    return x * 2;\n  }\n  public static void main(String[] args) {\n    System.out.println(dobro(21));\n  }\n}\n',
      desafio: null,
    },
    {
      id: 'm12-a5',
      titulo: 'Classes Java: construtor, `this`, getters',
      texto:
        'Classe em Java guarda campos e métodos do mesmo jeito que na Nebula, com três diferenças de grafia que importam:\n\n• O construtor tem **o mesmo nome da classe** e não tem tipo de retorno: `Robo(String nome) { this.nome = nome; }`\n• `this` é o nosso `esse`: `this.campo` acessa o campo do objeto que está sendo criado ou usado\n• Criar objeto é com `new`: `Robo r = new Robo("Kronos");`, com o tipo declarado na variável\n\nA convenção profissional (e o que o ecossistema espera) é campo **privado** com acesso por método:\n\n```java\nclass Robo {\n  private String nome;\n  private int bateria = 100;\n\n  Robo(String nome) { this.nome = nome; }\n\n  void gastar(int q) { this.bateria -= q; }\n  int getBateria() { return this.bateria; }\n}\n```\n\n• `private` esconde o campo: só métodos da classe mexem nele\n• Getter expõe leitura com nome `getX()`\n• Setter e métodos de ação controlam escrita com validação\n\nNo exemplo do editor, o esqueleto mínimo já compila: campo, inicialização e construtor. A oficina traduz o seu `Robo` inteiro do módulo 07 para este formato, campo a campo.',
      codigoInicial: 'class Robo {\n  String nome;\n  int bateria = 100;\n  Robo(String nome) { this.nome = nome; }\n}\n',
      desafio: null,
    },
    {
      id: 'm12-a6',
      titulo: '`ArrayList` e `HashMap`',
      texto:
        'As coleções da Nebula têm equivalentes Java com nomes próprios e tipos declarados:\n\n• `ArrayList<T>` é a nossa lista: `add(x)` adiciona no fim (o nosso `colocar`), `get(i)` lê por índice, `size()` conta os itens (o nosso `tamanho`), `contains(x)` é o nosso `contem`\n• `HashMap<K, V>` é o nosso dicionário: `put(chave, valor)` guarda, `get(chave)` lê, `keySet()` lista as chaves\n\nO `<T>` entre colchetes é a **declaração do que a coleção guarda**: `ArrayList<Integer>` só aceita inteiros, `HashMap<String, Integer>` mapeia texto para inteiro. Se você tentar guardar um texto na lista de inteiros, o compilador barra na hora. É a checagem de tipos do módulo 05 virando regra da linguagem.\n\nPara usar, importe no topo do arquivo: `import java.util.ArrayList;` e `import java.util.HashMap;`.\n\nNo exemplo, criamos um `ArrayList<Integer>`, adicionamos 42 com `add` e lemos com `get(0)`. Compare com o gesto Nebula: `l.colocar(42)` e `l[0]`.',
      codigoInicial: 'import java.util.ArrayList;\nclass Main {\n  public static void main(String[] args) {\n    ArrayList<Integer> l = new ArrayList<>();\n    l.add(42);\n    System.out.println(l.get(0));\n  }\n}\n',
      desafio: null,
    },
    {
      id: 'm12-a7',
      titulo: 'OnBot Java: o degrau rápido antes do Android Studio',
      texto:
        'A FTC ensina a programar o robô em três degraus, e vale você conhecer o caminho inteiro antes de escolher onde testar:\n\n• **Blocks**: arrastar comandos em blocos, ótimo para o primeiro contato e para depurar lógica simples rápido\n• **OnBot Java**: Java de verdade editado direto no Driver Station, sem montar projeto. Perfeito para testar um trecho (um motor, um sensor, uma conta) em segundos\n• **Android Studio**: o projeto completo, com o FTC SDK, configuração de hardware (quem é qual motor e sensor) e o OpMode que roda de verdade na partida\n\nO Android Studio é onde o programa de competição mora: uma classe que estende `LinearOpMode` (ou uma `OpMode`), com o `runOpMode()` ligando tudo, e o `@TeleOp` marcando o botão que ela aparece no Driver Station.\n\nA Nebula foi o seu degrau zero, antes até dos blocos. Daqui para frente, o fluxo profissional é: trecho rápido no OnBot, robô inteiro no Android Studio. O pensamento (variáveis, decisões, loops, objetos) continua exatamente o que você praticou aqui.\n\nNo editor deixo só o esqueleto comentado de um OpMode, porque ele depende do SDK da FTC para compilar. A travessia completa acontece no módulo seguinte da sua jornada, com o robô real na mesa.',
      codigoInicial: '// No OnBot Java / Android Studio você escreveria algo como:\n// @TeleOp(name = "Teste") public class Teste extends LinearOpMode { ... }\n// (requer o FTC SDK: este trecho é o mapa, não o território)\n',
      desafio: null,
    },
  ],
};
