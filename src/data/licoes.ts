export interface DesafioLicao {
  enunciado: string;
  entrada: string;
  saidaEsperada: string;
  /** Java (M13-M14): trechos obrigatórios no fonte, sem execução no navegador. */
  tokensJava?: string[];
}

export interface Licao {
  id: string;
  titulo: string;
  texto: string;
  exemplo?: string;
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
      exemplo: '# meu primeiro programa\nfalar("Eu sou o Kronos")\n',
      codigoInicial: '# Primeiro programa com falar()\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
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
      exemplo: 'declarar robo = "Kronos"\ndeclarar bateria = 87\nfalar(robo)\nfalar(bateria)\n',
      codigoInicial: '# Variáveis com declarar\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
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
      exemplo: 'falar(tipo(7))\nfalar(tipo("Kronos"))\nfalar(tipo(verdadeiro))\n',
      codigoInicial: '# Tipos: inteiro, real, texto, booleano, nulo\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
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
      exemplo: 'declarar robo = "Kronos"\ndeclarar bateria = 87\nfalar("Robo ${robo} voando com ${bateria}% de bateria")\n',
      codigoInicial: '# Interpolação "${nome}"\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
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
      exemplo: 'declarar nome = entrada()\nfalar("Bem-vindo, ${nome}")\n',
      codigoInicial: '# Entrada com entrada()\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Leia uma palavra com entrada() e imprima exatamente o que foi lido.',
        entrada: 'Kronos\n',
        saidaEsperada: 'Kronos',
      },
    },
    {
      id: 'm01-a7',
      titulo: 'Oficina: boletim do robô',
      texto:
        'Hora de juntar tudo: declare três variáveis (nome do robô, bateria e pontos), leia os valores e monte o relatório final com interpolação, tudo num `falar` só.\n\n• Leia na ordem: nome (texto), bateria (inteiro) e pontos (inteiro)\n• Monte a frase com `"${}"` em vez de concatenar com `+`\n• Rode com dois conjuntos de valores diferentes para ver a frase mudar',
      codigoInicial: '# Oficina: boletim do robô\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Monte o boletim: leia nome, bateria e pontos (nessa ordem) e imprima exatamente `Robo {nome}: {bateria}% de bateria, {pontos} pontos`, usando interpolação.',
        entrada: 'Kronos\n87\n42\n',
        saidaEsperada: 'Robo Kronos: 87% de bateria, 42 pontos',
      },
    },
  ],
  m02: [
    {
      id: 'm02-a1',
      titulo: 'Booleanos',
      texto:
        'Booleano é o tipo que só tem dois valores possíveis: `verdadeiro` e `falso`. É o tipo das decisões, porque toda pergunta de sim ou não que um programa faz (“posso avançar?”, “a bateria acabou?”) tem resposta booleana.\n\nGuardar a resposta numa variável booleana deixa o código legível: em vez de repetir a pergunta complicada em vários lugares, você pergunta uma vez, guarda em `pronto` e usa o nome curto daí em diante.\n\n• `declarar pronto = verdadeiro` guarda o estado\n• `falar(pronto)` imprime verdadeiro\n• `nao pronto` inverte o valor guardado\n• Booleano não é número: verdadeiro não vale 1 na Nebula\n\nNo exemplo, a variável `pronto` nasce verdadeira e é impressa. Nas próximas lições você vai ver booleanos nascendo de comparações, como `bateria < 20`.',
      exemplo: 'declarar pronto = verdadeiro\nfalar(pronto)\n',
      codigoInicial: '# Booleanos\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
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
      codigoInicial: '# Comparações\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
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
      exemplo: 'declarar bateria = 15\nse bateria < 20 entao\n  falar("VOLTE PARA A BASE")\nsenao se bateria < 50 entao\n  falar("OPERE COM CUIDADO")\nsenao\n  falar("SIGA A MISSÃO")\nfim\n',
      codigoInicial: '# se / senão se / senão\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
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
      exemplo: 'declarar bateria = 65\ndeclarar ligado = verdadeiro\nse bateria > 20 e ligado entao\n  falar("SIGA A MISSÃO")\nsenao\n  falar("SEGURE A POSIÇÃO")\nfim\n',
      codigoInicial: '# Lógica e / ou / nao\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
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
      exemplo: 'declarar x = 0\nse x != 0 e 10 / x > 1 entao\n  falar("arriscado")\nsenao\n  falar("seguro")\nfim\n',
      codigoInicial: '# Curto-circuito\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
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
      exemplo: 'declarar bateria = 80\ndeclarar dano = 90\nse bateria < 20 ou dano > 80 entao\n  falar("VOLTE PARA A BASE")\nsenao\n  falar("SIGA A MISSÃO")\nfim\n',
      codigoInicial: '# Decisões encadeadas legíveis\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Com bateria = 80 e dano = 90, decida com ou e imprima a ordem correta do exemplo.',
        entrada: '',
        saidaEsperada: 'VOLTE PARA A BASE',
      },
    },
    {
      id: 'm02-a7',
      titulo: 'Oficina: calculadora de pontuação FTC',
      texto:
        'Passo a passo: leia os pontos da aliança e classifique o desempenho em faixas, como uma tabela de torneio.\n\n• Abaixo de 50 pontos: `Abaixo do alvo`\n• De 50 a 99: `Na meta`\n• 100 ou mais: `Acima da meta`\n• `entrada()` lê texto: para comparar com números, converta com `inteiro(entrada())`\n• A cadeia `se`/`senao se`/`senao` testa as faixas em ordem',
      exemplo: 'declarar bateria = inteiro(entrada())\nse bateria < 20 entao\n  falar("CRITICO")\nsenao se bateria < 50 entao\n  falar("ATENCAO")\nsenao\n  falar("OK")\nfim\n',
      codigoInicial: '# Oficina: calculadora de pontuação FTC\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Leia os pontos da aliança (um inteiro). Se menor que 50, imprima `Abaixo do alvo`; se menor que 100, imprima `Na meta`; senão, imprima `Acima da meta`.',
        entrada: '75\n',
        saidaEsperada: 'Na meta',
      },
    },
    {
      id: 'm02-a8',
      titulo: 'Revisão espiral: relatório com interpolação',
      texto:
        'Revisão do módulo 01 com decisões do módulo 02: leia nome e bateria e monte o relatório usando interpolação, com um aviso se a bateria estiver baixa.\n\n• A primeira linha sai da interpolação com nome e bateria\n• Se a bateria for menor que 20, a segunda linha é o alerta\n• Juntando declaração, entrada e decisão num programa só\n• A bateria precisa virar número com `inteiro(entrada())`; o nome é texto, sem conversão',
      exemplo: 'declarar nome = entrada()\ndeclarar bateria = inteiro(entrada())\nfalar("${nome}: ${bateria}%")\nse bateria < 20 entao\n  falar("VOLTE PARA A BASE")\nfim\n',
      codigoInicial: '# Revisão espiral: relatório com interpolação\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Leia nome (texto) e bateria (inteiro). Imprima `Robo {nome}: {bateria}% de bateria`. Se a bateria for menor que 20, imprima também `VOLTE PARA A BASE` na segunda linha.',
        entrada: 'Kronos\n15\n',
        saidaEsperada: 'Robo Kronos: 15% de bateria\nVOLTE PARA A BASE',
      },
    },
  ],
  m03: [
    {
      id: 'm03-a1',
      titulo: 'Listas: criar, acessar e atribuir por índice',
      texto:
        'Lista é uma sequência ordenada de valores guardados num lugar só: `[10, 20, 30]` guarda três números em três posições. Você acessa cada posição pelo **índice**, que começa em **0**: `l[0]` é o primeiro item, `l[1]` o segundo, `l[2]` o terceiro.\n\nAtribuir por índice troca o item daquela posição: `l[1] = 99` substitui o segundo valor sem mexer nos outros. Declarar de novo a lista inteira para trocar um item é desperdício e convite ao erro.\n\nO erro mais comum de iniciante é pedir um índice que não existe, como `l[3]` numa lista de três itens. A Nebula reclama na hora, e a correção é lembrar que o último índice válido é `tamanho(l) - 1`.\n\n• `l[0]` é o primeiro item, não o “item zero” conceitual\n• `l[1] = 99` substitui o segundo item\n• `tamanho(l)` conta quantos itens existem\n• Índice fora da lista é erro em tempo de execução\n\nNo exemplo, imprimimos o segundo item, trocamos o valor dele e imprimimos de novo para ver a troca acontecer.',
      exemplo: 'declarar l = [10, 20, 30]\nfalar(l[1])\nl[1] = 99\nfalar(l[1])\n',
      codigoInicial: '# Listas: criar, acessar e atribuir por índice\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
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
      exemplo: 'declarar l = [10, 20, 30]\nl.colocar(40)\nfalar(tamanho(l))\nfalar(l.contem(40))\n',
      codigoInicial: '# Métodos de lista: colocar, estourar, contem\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Comece com [10, 20, 30], coloque 40 no fim e imprima o tamanho da lista.',
        entrada: '',
        saidaEsperada: '4',
      },
    },
    {
      id: 'm03-a3',
      titulo: 'Fatiar: pedaços de lista e de texto',
      texto:
        '`fatiar(lista, inicio, fim)` devolve o pedaço entre o início (incluso) e o fim (excluso), como um recorte de papel: índices negativos contam do fim para trás.\n\n• `fatiar([10, 20, 30, 40], 0, 3)` → `[10, 20, 30]`\n• Em texto, `subtexto("Kronos", 0, 3)` → `"Kro"`\n• Fatiar não estraga a lista original: devolve outra',
      codigoInicial: '# Fatiar: pedaços de lista e de texto\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Imprima os três primeiros números de [10, 20, 30, 40] usando fatiar.',
        entrada: '',
        saidaEsperada: '[10, 20, 30]',
      },
    },
    {
      id: 'm03-a4',
      titulo: '`enquanto ... faca` (e o loop infinito)',
      texto:
        'O `enquanto cond faca ... fim` repete o bloco de dentro enquanto a condição for verdadeira. A cada volta, ele volta ao topo, testa de novo e só sai quando a condição fica falsa.\n\nA regra de ouro: quem muda a condição está **dentro** do bloco. Se você esquecer de incrementar o contador, a condição nunca fica falsa e o programa entra em **loop infinito**, girando para sempre sem terminar. No app, execuções são interrompidas em 15 segundos justamente para você reconhecer esse erro sem travar a página.\n\n• `enquanto i <= 3 faca` testa a condição antes de cada volta\n• Dentro do bloco, ande o contador: `i = i + 1`\n• Condição que começa falsa significa zero voltas (não é erro)\n• Todo loop precisa de um caminho visível para terminar\n\nNo exemplo, `i` começa em 1 e imprime 1, 2 e 3. Apague a linha do incremento, rode e veja o timeout interromper: esse é o loop infinito na prática.',
      exemplo: 'declarar i = 1\nenquanto i <= 3 faca\n  falar(i)\n  i = i + 1\nfim\n',
      codigoInicial: '# enquanto ... faca (e o loop infinito)\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Use enquanto para imprimir os números de 1 até 3, um por linha.',
        entrada: '',
        saidaEsperada: '1\n2\n3',
      },
    },
    {
      id: 'm03-a5',
      titulo: '`para cada x em lista faca`',
      texto:
        'Quando o objetivo é visitar **todos** os itens de uma coleção, o `para cada x em lista faca ... fim` faz o trabalho sem índice manual: a cada volta, `x` recebe automaticamente o próximo item, e o loop termina sozinho no fim da lista.\n\nAtenção à diferença entre a lista e a variável do laço: em `para cada l em números faca`, `números` é a lista inteira, guardada do lado de fora. O `l` é outra variável, separada: a cada volta ele recebe **um** item tirado de dentro da lista, o próximo da fila. É sobre esse item que você opera dentro do bloco (`l % 2`, `l * 10`, `falar(l)`). Se você operar sobre `números` dentro do bloco, estará tentando fazer conta com a lista inteira de uma vez, e a Nebula vai reclamar.\n\nEle é melhor que o `enquanto` com contador nessa situação por três motivos: não há índice para errar, não há contador para esquecer de andar e a intenção fica óbvia para quem lê. Use `enquanto` quando a parada depende de algo além do fim da lista.\n\n• Não precisa de contador nem de `tamanho()`\n• A variável do `para cada` é local ao loop\n• Para coletar só alguns itens, use `se` dentro do loop\n• Modificar a lista durante o `para cada` pode pular itens: evite\n\nNo exemplo, cada número da lista é multiplicado por 10 e impresso. Troque a lista por textos e veja que nada no loop precisa mudar.',
      exemplo: 'para cada n em [10, 20, 30] faca\n  falar(n * 10)\nfim\n',
      codigoInicial: '# para cada x em lista faca\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Para cada número de [1, 2, 3], imprima o número multiplicado por 10.',
        entrada: '',
        saidaEsperada: '10\n20\n30',
      },
    },
    {
      id: 'm03-a6',
      titulo: 'Acumuladores: somar, contar, filtrar',
      texto:
        'Acumulador é uma variável que começa do zero e vai sendo atualizada dentro do loop: somando a telemetria, contando eventos, filtrando só o que presta. É um dos padrões mais usados em programação inteira.\n\nA estrutura tem três partes separadas:\n\n• **Onde acumula**: a variável nasce antes do loop, com o valor inicial do zero\n• **O que acumula**: dentro do loop, algo como `soma = soma + item` ou `cont = cont + 1`\n• **Quando parar**: a condição do loop (geralmente o fim da lista)\n• Dentro do `para cada`, opere sobre a variável do laço (`l % 2`), nunca sobre a lista inteira (`leituras % 2`): a lista é o conjunto todo, o `l` é o item da vez\n\nO erro clássico é declarar o acumulador **dentro** do loop: ele renasce a cada volta e o total nunca acumula. Outro erro comum é inicializar com o primeiro item e somar ele de novo na primeira volta.\n\nNo exemplo, `pares` conta quantas leituras são pares. O operador `%` (resto da divisão) diz se um número é par: resto 0 ao dividir por 2.',
      exemplo: 'declarar leituras = [2, 5, 8, 11, 14]\ndeclarar pares = 0\npara cada l em leituras faca\n  se l % 2 == 0 entao\n    pares = pares + 1\n  fim\nfim\nfalar(pares)\n',
      codigoInicial: '# Acumuladores: somar, contar, filtrar\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Conte quantas leituras pares existem em [2, 5, 8, 11, 14] e imprima a contagem.',
        entrada: '',
        saidaEsperada: '3',
      },
    },
    {
      id: 'm03-a7',
      titulo: '`faixa(inicio, fim, passo)` e contagens com passo',
      texto:
        '`faixa(inicio, fim, passo)` gera a sequência de contagem: começa, anda de passo em passo e para antes do fim. É um `para cada` com números prontos.\n\n• `faixa(1, 10, 3)` → `[1, 4, 7]`\n• Passo negativo conta para trás: `faixa(5, 0, -2)`\n• Junto com `para cada`, substitui muita contagem manual com `enquanto`',
      codigoInicial: '# faixa(inicio, fim, passo) e contagens com passo\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Imprima cada número de faixa(1, 10, 3), um por linha.',
        entrada: '',
        saidaEsperada: '1\n4\n7',
      },
    },
    {
      id: 'm03-a8',
      titulo: 'Valores que agem como falso',
      texto:
        'Alguns valores são tratados como falso quando aparecem numa condição: `0`, `""` (texto vazio), `nulo` e lista vazia. Todo o resto age como verdadeiro.\n\n• `se [] entao` não entra no bloco; `se [1] entao` entra\n• Isso serve para detectar lista vazia sem comparar com `tamanho()` toda hora\n• Cuidado: `0` como falso pode esconder bug quando 0 é um valor legítimo (como uma leitura de sensor zerada)',
      codigoInicial: '# Valores que agem como falso\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Declare vazia = [] e imprima "vazia" se ela agir como falso, senão imprima "cheia".',
        entrada: '',
        saidaEsperada: 'vazia',
      },
    },
    {
      id: 'm03-a9',
      titulo: 'Oficina: extrator de telemetria guiado',
      texto:
        'Passo a passo: leia 5 leituras, ignore as que não são positivas (zero e negativos são lixo do sensor), some as válidas e imprima o resumo.\n\n• Acumulador de soma e contador de válidas, um para cada tarefa\n• O `se l > 0 entao` decide antes de somar\n• No fim, imprima `Val:` com a contagem e `Soma:` com o total',
      codigoInicial: '# Oficina: extrator de telemetria guiado\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Leia 5 leituras (uma por linha). Ignore zero e negativos. Imprima exatamente duas linhas: `Val: {quantas validas}` e `Soma: {soma das validas}`.',
        entrada: '10\n-3\n42\n0\n7\n',
        saidaEsperada: 'Val: 3\nSoma: 59',
      },
    },
    {
      id: 'm03-a10',
      titulo: 'Revisão espiral: classificando leituras',
      texto:
        'Semana de revisão: junte o módulo 02 (decisões) com as listas do módulo 03. Leia 3 temperaturas e classifique cada uma na sua linha.\n\n• 40 ou mais: `CRITICO`\n• 25 ou mais: `ATENCAO`\n• Abaixo disso: `OK`\n• A cadeia `se`/`senao se`/`senao` resolve uma leitura por volta do laço',
      codigoInicial: '# Revisão espiral: classificando leituras\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Leia 3 temperaturas (uma por linha) e imprima a classificação de cada uma, uma por linha: CRITICO se maior ou igual a 40, ATENCAO se maior ou igual a 25, senão OK.',
        entrada: '10\n30\n50\n',
        saidaEsperada: 'OK\nATENCAO\nCRITICO',
      },
    },
  ],
  m04: [
    {
      id: 'm04-a1',
      titulo: 'Por que funções?',
      texto:
        'Até aqui, cada programa seu era uma lista de instruções executadas em ordem, do início ao fim, uma única vez. Isso funciona enquanto o programa é curto. Mas repare: se você precisasse imprimir a tabuada inteira, escreveria dez linhas de `falar` quase iguais. E se a conta mudasse (de 6 para 7), teria que caçar e trocar as dez.\n\nFunção é a resposta para isso: escrever a tarefa **uma vez, com nome**, e chamar esse nome quantas vezes precisar. A receita fica guardada no programa; cada chamada executa a receita de novo, com os valores daquela chamada.\n\n• Escreveu a mesma conta duas vezes? Ela é candidata a virar função\n• Nome de função é um verbo no infinitivo: `somar`, `dobrar`, `imprimirRelatorio`\n• Quem chama só precisa saber o nome e o que a função devolve, não como ela funciona por dentro\n• Nesta lição você ainda não declara função nenhuma: o desafio é a conta repetida que a próxima lição resolve',
            exemplo: '# a conta escrita à mão, uma vez só no desafio\nfalar("6 x 7 = ${6 * 7}")\n',
codigoInicial: '# Por que funções?\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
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
        'Declarar uma função é ensinar uma tarefa nova ao programa. A declaração tem quatro partes, e vale decorar a forma:\n\n• A primeira linha: `funcao nome usando (parâmetros)`. O `funcao` abre a declaração, o nome é o verbo da tarefa, e entre parênteses vão os **parâmetros**: os nomes das informações que a função vai receber. Parâmetro é só um nome ainda sem valor, como a etiqueta nome numa caixa vazia\n• O corpo, indentado: a receita passo a passo, usando os parâmetros como se fossem variáveis\n• O `retornar valor`: a linha que entrega o resultado para quem chamou (a próxima lição detalha)\n• O `fim`: fecha a declaração, igual ao `fim` do `se` e do `enquanto`\n\nChamar a função é outra coisa, diferente de declarar: é escrever o nome seguido de parênteses **com os valores**: `saudacao("Kronos")`. Nesse momento, cada valor passado ocupa o parâmetro correspondente, **na ordem**: o primeiro argumento alimenta o primeiro parâmetro. Trocar a ordem troca o significado.\n\nA distinção mais importante desta lição: **declarar não executa nada**. A receita fica guardada e só roda quando alguém chama. Por isso você pode declarar dez funções e o programa executar só as chamadas. E chamar um nome que você nunca declarou com `funcao` dá erro de nome: o computador não conhece aquela tarefa.\n\nNo exemplo, `saudacao` recebe um nome, monta a frase com interpolação e devolve. O `falar()` de fora imprime o retorno da chamada: repare que o `falar` fica **fora** da função, porque imprimir é tarefa de quem chamou, não da receita.',
      exemplo: '# declaração: ensina a tarefa, não executa nada\nfuncao saudacao usando (nome: texto) -> texto\n  retornar "Oi, ${nome}"\nfim\n# chamada: o valor "Kronos" ocupa o parâmetro nome\nfalar(saudacao("Kronos"))\n',
      codigoInicial: '# Declarar e chamar: funcao nome usando (...)\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: null,
    },
    {
      id: 'm04-a3',
      titulo: 'Parâmetros, ordem e valores padrão',
      texto:
        'Lembra da caixa com etiqueta do módulo 01? Parâmetro é exatamente isso: uma variável local que nasce vazia na declaração e ganha o valor da chamada. Quando você escreve `ficha("Kronos")`, o texto entre aspas é copiado para dentro do parâmetro `nome`, e é esse nome que o corpo usa daí em diante.\n\nE dá para dar um **valor padrão** a um parâmetro ao declará-lo: `ano: inteiro = 2026` significa “se a chamada não passar o ano, use 2026”. Isso deixa a chamada comum curta (`ficha("Kronos")` usa o padrão) e a especial explícita (`ficha("Kronos", 2025)` sobrescreve).\n\n• Obrigatório primeiro, com padrão depois: quem chama preenche os argumentos da esquerda para a direita, então um parâmetro com padrão nunca pode vir antes de um obrigatório\n• Argumento passado na chamada sempre vence o padrão\n• O valor padrão é uma expressão comum (número, texto, booleano) e é avaliado na hora da chamada\n• Parâmetro sem valor correspondente (e sem padrão) é erro: a caixa chega vazia\n\nUm detalhe que confunde todo mundo: na declaração, `inteiro` depois dos dois-pontos **não é uma instrução**, é só o nome do tipo anotado ao lado do parâmetro (`ano: inteiro` lê-se “o parâmetro ano é um número inteiro”). Ele não aparece na chamada: na chamada vão só os **valores**, como `ficha("Kronos", 2025)`. Escrever `inteiro(2026)` na chamada seria chamar a função de conversão `inteiro()` passando 2026, o que não tem nada a ver com o padrão.\n\nO outro erro clássico é confundir declarar com chamar: escrever `ficha(nomeFicha, 2026)` sozinho, sem a linha `funcao ficha usando (...)` antes, não declara nada. É uma chamada a uma função que não existe, e o computador responde “Nome \'ficha\' não está definido”. A linha de declaração vem primeiro, sempre; a chamada vem depois, com valores de verdade nos parênteses.\n\nNo exemplo, `ficha` monta nome e ano num texto só. A chamada sem ano imprime 2026; tente chamar com 2025 e compare.',
            exemplo: '# declaração: nome é obrigatório, ano tem padrão 2026\nfuncao ficha usando (nome: texto, ano: inteiro = 2026) -> texto\n  retornar "${nome} (${ano})"\nfim\n# chamada sem o ano: vale o padrão\nfalar(ficha("Kronos"))\n',
codigoInicial: '# Parâmetros, ordem e valores padrão\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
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
        'O `retornar` é a linha mais importante de uma função, porque ela faz duas coisas de uma vez: entrega o valor calculado para quem chamou **e encerra a função naquele instante**. Nada depois do `retornar` executa naquela chamada, nem mesmo outras linhas do corpo.\n\nÉ o `retornar` que separa “calcular” de “mostrar”. Uma função que só imprime com `falar()` por dentro não entrega nada para fora: quem chamou fica sem o resultado para usar. A divisão saudável é: a função **calcula e devolve**, quem chamou decide o que fazer com o valor (imprimir, guardar numa variável, somar com outro).\n\nCuidado com o **retorno nulo silencioso**: se o corpo termina sem chegar a nenhum `retornar`, a função devolve `nulo` em silêncio. Usar esse `nulo` numa conta quebra o programa longe da causa, sem mensagem óbvia. Se a sua função calcula algo, retorne sempre, explicitamente.\n\n• `retornar a + b` entrega a soma e sai da função na hora\n• Sem `retornar`, o resultado da chamada é `nulo`\n• Pode haver vários `retornar` em caminhos diferentes (um por ramo de `se`): o primeiro alcançado encerra a chamada\n• O chamador decide: imprimir o retorno, guardar numa variável ou operar com ele são todos válidos\n\nNo exemplo, `soma(20, 22)` devolve 42 para o `falar()` de fora imprimir. Repare: o `falar` está fora da função.',
      exemplo: 'funcao soma usando (a: inteiro, b: inteiro) -> inteiro\n  retornar a + b\nfim\n# o retorno vai para o falar de fora, que imprime\nfalar(soma(20, 22))\n',
      codigoInicial: '# Retornar (e o retorno nulo silencioso)\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Crie soma(a, b) retornando a + b e imprima soma(20, 22).',
        entrada: '',
        saidaEsperada: '42',
      },
    },
    {
      id: 'm04-a5',
      titulo: 'Tipos anotados: o hábito que o Java cobra',
      texto:
        'Na Nebula, anotar tipo é opcional: o programa roda igual com ou sem anotação. Mesmo assim, vale anotar, por dois motivos. Primeiro, a anotação **documenta**: quem lê a declaração de uma função com tipos sabe na hora o que entra e o que sai, sem precisar abrir o corpo. Segundo, o verificador **cobra** quando o tipo não bate: se a anotação diz que o retorno é `inteiro` mas o corpo devolve um texto, o erro aparece na definição, não no meio do programa.\n\nAs três anotações que você vai usar:\n\n• Na variável: `declarar n: inteiro = 21`\n• No parâmetro: `x: inteiro` dentro dos parênteses da declaração\n• No retorno: o `-> inteiro` depois dos parênteses diz o tipo do valor devolvido\n\nE há um terceiro motivo, olhando para a ponte: em Java (módulo 13) nada disso é opcional, o compilador exige tipo em tudo. Anotar aqui é treinar o hábito em português, onde errar custa barato. Repare que a anotação aparece só na **declaração**; na chamada vão valores, sem tipo nenhum.\n\nNo desafio, note a ordem das três coisas: primeiro declara `n` já anotada, depois declara a função com parâmetro e retorno anotados, e só então chama passando a variável como argumento.',
            exemplo: 'declarar n: inteiro = 21\nfuncao dobro2 usando (x: inteiro) -> inteiro\n  retornar x * 2\nfim\nfalar(dobro2(n))\n',
codigoInicial: '# Tipos anotados: o hábito que o Java cobra\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Declare n: inteiro = 21, crie a função dobro2(x: inteiro) -> inteiro que retorna o dobro, e imprima dobro2(n).',
        entrada: '',
        saidaEsperada: '42',
      },
    },
    {
      id: 'm04-a6',
      titulo: 'Escopo local vs global',
      texto:
        'Escopo é o mapa de onde uma variável pode ser vista, e ele se decide **onde a variável é declarada**:\n\n• Declarar **dentro** da função cria variável **local**: ela nasce quando a função é chamada, vive só durante aquela chamada e morre no `retornar`. Fora da função, esse nome simplesmente não existe\n• Declarar **fora** de qualquer função cria variável **global**: existe o programa inteiro, pode ser lida por qualquer função (e escrita também, com cuidado)\n• Parâmetro é uma variável local já preenchida pela chamada: nasce com o valor do argumento\n\nDeclarar um nome local igual ao global **sombra** o global dentro da função: dentro, o nome significa o local; fora, continua significando o global. É poderoso e é a fonte clássica de confusão. A regra prática continua: prefira locais, com escopo pequeno e nomes claros.\n\nNo exemplo, a função `mostrar()` declara `estado` local valendo arena e retorna esse valor, enquanto o `estado` global continua base quando impresso fora. Rode e confira as duas linhas: é a sombra acontecendo na sua frente.',
      exemplo: 'declarar estado = "base"\nfuncao mostrar usando () -> texto\n  declarar estado = "arena"\n  retornar estado\nfim\nfalar(mostrar())\nfalar(estado)\n',
      codigoInicial: '# Escopo local vs global\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Com estado global "base" e mostrar() declarando estado local "arena", imprima mostrar() e depois o estado global.',
        entrada: '',
        saidaEsperada: 'arena\nbase',
      },
    },
    {
      id: 'm04-a7',
      titulo: 'Composição: funções chamando funções',
      texto:
        'Uma função pode chamar outra função. Isso parece óbvio, mas muda tudo: em vez de escrever uma função gigante que faz tudo, você quebra o problema em tarefas pequenas e as compõe. `dobro(x)` como `soma(x, x)` reaproveita a soma já testada em vez de repetir a conta: se a regra da soma mudar um dia, o dobro muda junto sem tocar no código dele.\n\nA ordem de leitura é a chave para não se perder: quando o programa chama `dobro(21)`, ele entra em `dobro`, encontra a chamada `soma(x, x)` no corpo, entra em `soma` com os dois argumentos, calcula, volta para `dobro` com o resultado, e `dobro` devolve esse mesmo valor para quem chamou. Cada função entra e sai com o seu `retornar`.\n\nAlém das funções nomeadas, a Nebula tem dois recursos avançados que você vai encontrar nas bibliotecas:\n\n• **Lambdas**: funções anônimas passadas como valor, por exemplo para filtrar uma lista com um critério (maior que zero) sem declarar função nova a cada vez, como em `Colecoes.filtrar`\n• **Variádicos**: parâmetros que recebem quantos argumentos aparecerem, como um `somarTudo(1, 2, 3, 4)` que recebe uma lista de valores\n\nUma função também pode chamar a si mesma (**recursão**), que você estuda na lição de recursão deste módulo. Por enquanto, o hábito que importa é: chamou, usou o retorno, seguiu.\n\nNo exemplo, `dobro` é construído sobre `soma`: repare que `soma` é declarada primeiro, porque `dobro` vai chamá-la.',
      exemplo: 'funcao soma usando (a: inteiro, b: inteiro) -> inteiro\n  retornar a + b\nfim\nfuncao dobro usando (x: inteiro) -> inteiro\n  retornar soma(x, x)\nfim\nfalar(dobro(21))\n',
      codigoInicial: '# Funções chamando funções; lambdas e variádicos\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Defina dobro(x) usando soma(x, x) e imprima dobro(21).',
        entrada: '',
        saidaEsperada: '42',
      },
    },
    {
      id: 'm04-a8',
      titulo: 'Retornar vários valores: tuplas',
      texto:
        'Uma função pode devolver mais de um valor de uma vez: devolva os valores entre parênteses, separados por vírgula, como em `retornar ("Mini", 55)`. O que a chamada entrega para quem chamou é uma **tupla**: uma lista com esses valores, na ordem escrita.\n\nQuem chama então guarda a lista numa variável (ou usa direto) e pega cada parte pelo índice, como qualquer lista: a parte 0 é o primeiro valor, a parte 1, o segundo. Os índices começam em 0, como sempre.\n\n• A ordem é contrato: quem chama precisa saber qual parte é qual\n• Documente essa ordem num comentário acima da função, senão ninguém adivinha depois\n• É o retorno múltiplo antes de existirem objetos de verdade (módulo 09)\n\nNo exemplo do desafio, a função devolve nome e bateria juntos, e o programa principal imprime só a primeira parte.',
      exemplo: '# devolve nome e bateria juntos, nessa ordem\nfuncao ficha usando () -> lista\n  retornar ("Mini", 55)\nfim\ndeclarar f = ficha()\nfalar(f[0])\nfalar(f[1])\n',
codigoInicial: '# Retornar vários valores: tuplas\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Crie a função ficha() que retorna a tupla ("Mini", 55) (nessa ordem) e imprima só o primeiro valor retornado.',
        entrada: '',
        saidaEsperada: 'Mini',
      },
    },
    {
      id: 'm04-a9',
      titulo: 'Recursão: primeiro contato',
      texto:
        'Recursão é uma função que chama a si mesma. Parece truque, mas é só uma função chamando outra função, com a diferença de que a outra é ela mesma, com um problema menor. Para funcionar, toda recursão precisa de duas peças:\n\n• O **caso base**: a condição de parada, o problema tão pequeno que a resposta é direta, sem nova chamada\n• O **passo**: a chamada recursiva com um problema **menor**, que caminha em direção ao caso base\n\nPense na contagem regressiva: `contar(3)` imprime 3 e chama `contar(2)`, que imprime 2 e chama `contar(1)`, que imprime 1 e chama `contar(0)`, que é o caso base: não imprime nada e retorna. Aí as chamadas vão voltando, uma a uma, até a primeira terminar.\n\nO fatorial segue a mesma ideia: `fat(0)` vale 1 por definição (caso base, sem chamada nova); `fat(n)` vale `n * fat(n - 1)`, porque o problema de `n` contém o de `n - 1`.\n\n• Sem caso base, a função chama a si mesma para sempre e a pilha de chamadas estoura\n• O passo precisa encolher o problema a cada volta, senão nunca chega ao caso base\n• Cada chamada guarda seus próprios parâmetros: `fat(3)`, `fat(2)` e `fat(1)` coexistem, cada um com o seu `n`\n\nNo desafio, monte o fatorial exatamente assim: primeiro o `se n == 0` com o retorno 1, depois o retorno com a chamada menor.',
            exemplo: 'funcao fatorial usando (n: inteiro) -> inteiro\n  se n == 0 entao\n    retornar 1\n  fim\n  retornar n * fatorial(n - 1)\nfim\nfalar(fatorial(5))\n',
codigoInicial: '# Recursão: primeiro contato\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Escreva fatorial(n) recursivo com caso base fat(0) = 1 e imprima fatorial(5).',
        entrada: '',
        saidaEsperada: '120',
      },
    },
    {
      id: 'm04-a10',
      titulo: 'Oficina: biblioteca de manobras',
      texto:
        'Chegou a hora de juntar tudo num programa só, com cara de biblioteca de verdade. A estrutura é sempre a mesma:\n\n• **Primeiro as declarações**: as funções da biblioteca, cada uma com seu comentário de uma linha dizendo o que faz. Declarar não executa nada, então elas podem vir no topo com calma\n• **Depois o programa principal**: lê as entradas, **chama** as funções da biblioteca com os valores lidos e imprime os retornos. O principal não repete conta nenhuma: só orquestra\n\nA armadilha clássica desta oficina é confundir as duas partes: escrever a chamada antes da declaração (a função ainda não existe quando o programa lê a linha e reclama), ou tentar declarar escrevendo só a chamada com nomes no lugar dos valores. Declaração tem a palavra `funcao` na frente e nomes de parâmetro entre parênteses; chamada tem só o nome e valores de verdade.\n\nNo desafio: declare `avancar(p)` devolvendo o dobro e `dobro(x)`, leia os passos com `inteiro(entrada())`, e imprima as duas linhas no formato exato do enunciado, usando interpolação com as chamadas dentro das chaves.',
            exemplo: '# avancar(p): devolve o dobro dos passos\nfuncao avancar usando (p: inteiro) -> inteiro\n  retornar p * 2\nfim\n# dobro(x): devolve o dobro de x\nfuncao dobro usando (x: inteiro) -> inteiro\n  retornar x * 2\nfim\ndeclarar passos = inteiro(entrada())\nfalar("Avancar: ${avancar(passos)}")\nfalar("Dobro: ${dobro(passos)}")\n',
codigoInicial: '# Oficina: biblioteca de manobras\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Leia um número de passos. Usando funções avancar(p) (retorna o dobro de p) e dobro(x), imprima exatamente duas linhas: `Avancar: {avancar(passos)}` e `Dobro: {dobro(passos)}`.',
        entrada: '6\n',
        saidaEsperada: 'Avancar: 12\nDobro: 12',
      },
    },
    {
      id: 'm04-a11',
      titulo: 'Revisão espiral: somar e mediar',
      texto:
        'Esta revisão fecha o módulo transformando o Extrator de Telemetria (módulo 03) em funções reutilizáveis. A lógica é a mesma que você já escreveu com acumulador e `para cada`; o que muda é o embrulho:\n\n• `somar(lista)` recebe a lista como parâmetro e devolve o total: por dentro, o acumulador e o `para cada` de sempre, agora operando sobre o parâmetro (a lista que chegou na chamada)\n• `media(lista)` chama `somar(lista)` e divide o retorno pelo `tamanho(lista)`: composição, como na lição da `dobro`\n• O programa principal só lê os três valores, monta a lista com eles e imprime a média usando a função\n\nRepare no padrão que se repete em todas as funções deste módulo: a função **recebe** o que precisa por parâmetro, **calcula e retorna**, e quem chama decide o que fazer com o resultado. Se você decorar esse ciclo, declarar, chamar e compor funções novas vira rotina.\n\nNo desafio, cuidado com a ordem das três partes: declare `somar`, declare `media` (que chama `somar`), e só então leia as entradas e chame `media`.',
            exemplo: '# somar(lista): soma todos os itens da lista\nfuncao somar usando (lista) -> inteiro\n  declarar total = 0\n  para cada v em lista faca\n    total = total + v\n  fim\n  retornar total\nfim\n# media(lista): soma dividida pela quantidade de itens\nfuncao media usando (lista) -> inteiro\n  retornar somar(lista) / tamanho(lista)\nfim\ndeclarar lista = [10, 20, 30]\nfalar("Media: ${media(lista)}")\n',
codigoInicial: '# Revisão espiral: somar e mediar\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Leia 3 valores (um por linha). Usando as funções somar(lista) e media(lista), imprima exatamente `Media: {media}`.',
        entrada: '10\n20\n30\n',
        saidaEsperada: 'Media: 20',
      },
    },
  ],
  m05: [
    {
      id: 'm05-a1',
      titulo: 'Texto a fundo: dividir, juntar, substituir',
      texto:
        'Texto é uma sequência de caracteres, e quase todo programa real precisa partir, juntar e trocar pedaços dele: ler um CSV, montar uma mensagem, limpar uma entrada digitada. A stdlib concentra o canivete nessas funções:\n\n• `dividir(s, sep)` quebra o texto em lista: `dividir("a,b,c", ",")` vira `["a", "b", "c"]`. Com separador vazio, quebra em caracteres soltos\n• `juntar(partes, sep)` faz o caminho contrário: `juntar(["a", "b"], "-")` vira `a-b`\n• `substituir(s, antes, por)` troca **todas** as ocorrências do trecho\n\nPerceba o padrão: `dividir` e `juntar` são inversos um do outro, então dá para partir, mexer nos pedaços e remontar. É assim que se processa um CSV ou uma linha digitada pelo usuário.\n\nNo exemplo, `substituir` troca “voa” por “corre” dentro da frase. Teste trocar por uma palavra que aparece duas vezes, como em `"Kronos voa e voa"`, e confira que as duas ocorrências mudam.',
      exemplo: 'falar(substituir("Kronos voa e voa", "voa", "corre"))\n',
      codigoInicial: '# Texto a fundo: dividir, juntar, substituir\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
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
      exemplo: 'declarar estoque = {motor: 2, roda: 4}\nestoque["motor"] = estoque["motor"] + 1\nfalar(estoque["motor"])\n',
      codigoInicial: '# Dicionários {chave: valor}\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Estoque começa com motor: 2. Some 1 ao estoque["motor"] e imprima o novo total.',
        entrada: '',
        saidaEsperada: '3',
      },
    },
    {
      id: 'm05-a3',
      titulo: 'Imports: `de modulo importar nomes`',
      texto:
        'Módulo é um arquivo `.neb` com código reutilizável, e importar é trazer esse código para o seu programa com uma linha só:\n\n• `de texto importar Texto` traz a classe `Texto` da stdlib\n• `de matematica importar Matematica` traz `Matematica`\n• `de colecoes importar Colecoes` traz as estruturas da lição anterior\n\nDepois do import, você usa a classe normalmente: `Texto.maiusculo("oi")`. Sem importar, o nome simplesmente não existe no seu arquivo, e tentar usar gera erro de nome.\n\nA stdlib inteira (texto, matematica, colecoes, json, regex, arquivo, tempo e outras) segue o mesmo gesto. No navegador ela vem embutida no runner; no VS Code, os módulos moram em pastas do projeto e o import resolve igual.\n\nNo exemplo, importamos `Texto` e chamamos o método estático `maiusculo`. Experimente importar `Matematica` e chamar `Matematica.fatorial(5)` para ver outro módulo em ação.',
      exemplo: 'de texto importar Texto\nfalar(Texto.maiusculo("oi"))\n',
      codigoInicial: '# Imports: de modulo importar nomes\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Importe Texto e imprima Texto.maiusculo("oi").',
        entrada: '',
        saidaEsperada: 'OI',
      },
    },
    {
      id: 'm05-a4',
      titulo: 'Conjuntos e contadores (Colecoes)',
      texto:
        'Estruturas de dados são formas de organizar valores conforme a regra de acesso. A stdlib traz as clássicas prontas no módulo Colecoes:\n\n• `Pilha`: último a entrar é o primeiro a sair (LIFO). Tem `topo()` para espiar o topo e `tamanho()`\n• `Fila`: primeiro a entrar é o primeiro a sair (FIFO), a fila da cantina\n• `Deque`: empilha e desempilha dos dois lados\n• `FilaDePrioridade`: sai sempre o menor elemento, não o mais antigo\n• `Conjunto`: elementos únicos, sem repetição\n• `Contador`: conta ocorrências, ótimo para frequência de peças\n\nEnquanto isso, uma **lista se comporta como pilha na mão**: `colocar` empilha no fim e `estourar` desempilha devolvendo o topo. Saber fazer na mão primeiro é o que permite entender a versão pronta depois, e é esse truque que a rota autônoma do módulo 11 usa por dentro da fila.\n\nNo exemplo, desempilhamos duas vezes imprimindo cada topo. Se você guardar o retorno de `estourar()` numa variável, consegue “desfazer” uma ação, como num editor com Ctrl+Z.',
      exemplo: 'declarar pilha = [1, 2, 3]\npilha.colocar(4)\nfalar(pilha.estourar())\nfalar(pilha.estourar())\n',
      codigoInicial: '# Conjuntos e contadores (Colecoes)\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Com pilha [1, 2, 3, 4], desempilhe duas vezes imprimindo cada topo (4, depois 3).',
        entrada: '',
        saidaEsperada: '4\n3',
      },
    },
    {
      id: 'm05-a5',
      titulo: 'JSON: analisar e gerar',
      texto:
        'JSON (JavaScript Object Notation) é o formato universal de troca de dados entre sistemas: texto estruturado com chaves para objetos, `[ ]` para listas, números, textos, booleanos e nulo. É como APIs, arquivos de configuração e o Supabase conversam com o seu programa.\n\nA stdlib lê JSON com `Json.analisar(s)`, que transforma o texto em valores Nebula (dicionário, lista, texto, número), e escreve com `Json.texto_de(v)`, que faz o caminho contrário.\n\n• Depois de analisar, acesse por chave como qualquer dicionário\n• JSON válido com tipos errados continua válido: confira antes de usar\n• JSON **inválido** (vírgula faltando, aspas abertas) levanta erro na leitura\n• Trate a leitura com tentar/capturar, como você aprendeu no módulo 06\n\nNo exemplo, o texto JSON vira um dicionário e imprimimos `dados["bateria"]`. Se você tirar as aspas do nome da chave ou trocar a vírgula por ponto, o mesmo programa falha na análise, e é exatamente aí que o capturar entra.',
      exemplo: 'de json importar Json\ndeclarar dados = Json.analisar("{\\"bateria\\": 87}")\nfalar(dados["bateria"])\n',
      codigoInicial: '# JSON: analisar e gerar\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: null,
    },
    {
      id: 'm05-a6',
      titulo: 'Oficina: inventário de peças',
      texto:
        'Passo a passo com dicionário: leia peça e quantidade duas vezes, guarde no estoque, e imprima o relatório com o total de itens.\n\n• Cada par vira uma entrada do dicionário: `estoque[peca] = qtd`\n• O relatório percorre `chaves(estoque)` na ordem de inserção\n• No fim, some tudo: é o total em estoque',
      codigoInicial: '# Oficina: inventário de peças\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Leia peça e quantidade duas vezes (peça, quantidade, peça, quantidade). Imprima o relatório: uma linha `{peca}: {qtd}` por peça, na ordem lida, e por último `Total: {soma}`.',
        entrada: 'motor\n2\nroda\n4\n',
        saidaEsperada: 'motor: 2\nroda: 4\nTotal: 6',
      },
    },
    {
      id: 'm05-a7',
      titulo: 'Revisão espiral: média do estoque',
      texto:
        'Revisão com cara de módulo 03: some as quantidades do inventário com um acumulador e tire a média.\n\n• Leia 3 quantidades e acumule a soma\n• A média é a soma dividida por 3\n• Imprima no formato `Media: {media}`',
      codigoInicial: '# Revisão espiral: média do estoque\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Leia 3 quantidades (uma por linha) e imprima exatamente `Media: {media}` usando um acumulador.',
        entrada: '10\n20\n30\n',
        saidaEsperada: 'Media: 20',
      },
    },
  ],
  m06: [
    {
      id: 'm06-a1',
      titulo: 'Anatomia de um erro (arquivo/linha/coluna)',
      texto:
        'Errar faz parte de programar, e a Nebula foi desenhada para errar em voz alta: toda mensagem de erro séria diz **o quê** aconteceu (o tipo do erro), **onde** (arquivo, linha e coluna) e mostra o trecho do código com uma setinha `^` apontando o lugar exato.\n\nLeia sempre de cima para baixo: a primeira linha é o tipo e a causa provável, a posição logo abaixo diz onde olhar. O resto é contexto. Muita gente assusta com o tamanho da mensagem e desiste, quando na verdade a primeira frase costuma resolver metade do problema.\n\nTipos de erro que você já conhece:\n\n• `Erro de Sintaxe`: o código nem começou a rodar, há algo mal escrito\n• `Erro de Nome`: um nome usado não existe (variável não declarada, função esquecida)\n• `Erro de Tipo` ou `Erro de Valor`: o valor não serve para aquela operação\n\nNo exemplo, montamos uma mensagem com posição falsa de propósito, só para você fixar o formato. Na próxima vez que um erro real aparecer, procure essas três partes antes de qualquer outra coisa.',
      exemplo: 'declarar onde = "linha 3, coluna 7"\nfalar("Erro em ${onde}: Expressão inesperada")\n',
      codigoInicial: '# Anatomia de um erro (arquivo/linha/coluna)\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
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
      exemplo: 'declarar total = 20 + 22\nfalar("total=${total}")\n',
      codigoInicial: '# Técnicas: isolar, imprimir, reduzir ao mínimo\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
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
      exemplo: 'tentar\n  declarar x = inteiro("abc")\n  falar(x)\ncapturar erro\n  falar("Tratado!")\nfim\n',
      codigoInicial: '# tentar/capturar erro\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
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
      exemplo: 'tentar\n  declarar idade = 15\n  conferir idade >= 18 usando "Erro de Valor" detalhes "menor de idade"\n  falar("pode dirigir")\ncapturar erro\n  falar(erro.mensagem)\nfim\n',
      codigoInicial: '# conferir ... usando "Tipo" detalhes "..."\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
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
      exemplo: 'funcao soma usando (a: inteiro, b: inteiro) -> inteiro\n  retornar a + b\nfim\nfalar(soma(2, 2) == 4)\n',
      codigoInicial: '# Testar o próprio programa: casos de borda viram testes\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Teste sua soma: imprima se soma(2, 2) == 4 é verdadeiro.',
        entrada: '',
        saidaEsperada: 'verdadeiro',
      },
    },
    {
      id: 'm06-a6',
      titulo: 'Oficina: debug de validador',
      texto:
        'Um validador de código de peça chegou com defeitos. O formato certo é 3 letras maiúsculas, um hífen e 2 dígitos (ex.: `ABC-12`).\n\n• Use `regex_testar` para conferir o formato de uma vez\n• Nada de mostrar erro cru: código inválido vira `Erro tratado` com mensagem útil\n• Prove com os dois casos: válido e inválido',
      codigoInicial: '# Oficina: debug de validador\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Leia um código de peça. Se estiver no formato ABC-12 (3 maiúsculas, hífen, 2 dígitos), imprima `Valido`. Senão, imprima exatamente `Erro tratado: codigo invalido`. Use tentar/capturar com conferir.',
        entrada: 'ABC-12\n',
        saidaEsperada: 'Valido',
      },
    },
    {
      id: 'm06-a7',
      titulo: 'Revisão espiral: função com conferir',
      texto:
        'Revisão de funções com rede de segurança: crie `dobro` que valida a própria pré-condição com `conferir` antes de calcular.\n\n• Número negativo não faz sentido aqui: vire erro tipado com detalhes\n• O `capturar` transforma o erro em mensagem tratada para o usuário\n• Leia o número e imprima o dobro, ou o erro tratado',
      codigoInicial: '# Revisão espiral: função com conferir\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Leia um inteiro. Se for negativo, imprima exatamente `Erro tratado: numero negativo` (via tentar/capturar com conferir). Senão, imprima o dobro do número.',
        entrada: '21\n',
        saidaEsperada: '42',
      },
    },
  ],
  m07: [
    {
      id: 'm07-a1',
      titulo: 'Extensão vscode-nebula e o CLI `neb`',
      texto:
        'Até aqui, tudo rodou no navegador, sem instalar nada. A transição para o VS Code é sobre onde o projeto **mora de verdade**: uma pasta no disco, com vários arquivos `.neb`, imports locais e um comando para rodar.\n\nA extensão oficial traz três coisas que mudam o jogo:\n\n• Diagnóstico em tempo real: erro aparece sublinhado antes de rodar, com linha e coluna\n• Hover e formatação: passar o mouse explica o nome, e o formatador padroniza recuo e espaçamento\n• Painel Problems: a lista clicável de tudo que está errado no projeto\n\nO CLI `neb` é o outro braço: `neb run app.neb` executa o projeto pela pasta. Ele encontra os módulos importados pelos caminhos relativos, igual ao que o runner do browser faz com a stdlib embutida.\n\nNo exemplo, o programa só confirma que a integração está viva. O trabalho de verdade começa quando você abre a pasta do projeto do módulo 08 no VS Code e tudo continua rodando igual.',
      exemplo: 'falar("VS Code + Nebula prontos")\n',
      codigoInicial: '# Extensão vscode-nebula e o CLI neb\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Imprima a confirmação de que a extensão está ativa: extensão Nebula ativa',
        entrada: '',
        saidaEsperada: 'extensão Nebula ativa',
      },
    },
    {
      id: 'm07-a2',
      titulo: 'Anatomia do projeto (`app.neb`)',
      texto:
        'Todo projeto tem **um** ponto de entrada, e na Nebula ele se chama `app.neb`, na raiz da pasta do projeto. É esse arquivo que o `neb run` executa e que o validador da escola deszipa e roda quando você entrega o Big Project.\n\nOs outros arquivos são módulos auxiliares, importados pelo `app.neb` (ou entre si) com `de nome importar ...`. A regra de organização é simples:\n\n• `app.neb` na raiz, sempre com esse nome exato\n• Um módulo por arquivo, e o nome do arquivo é o nome do módulo\n• Subpastas de organização são procuradas nos imports, como no NebForge\n• Fallback silencioso aceito em ferramentas: `main.neb`\n\nNo exemplo, o `app.neb` é só o comentário de cabeçalho e um `falar()`. Quando o projeto crescer, esse arquivo vira o roteiro principal: importa as peças e orquestra a execução.',
      exemplo: '# app.neb: ponto de entrada do projeto\nfalar("app.neb pronto")\n',
      codigoInicial: '# Anatomia do projeto (app.neb)\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Seu app.neb deve imprimir exatamente: "app.neb rodando"',
        entrada: '',
        saidaEsperada: 'app.neb rodando',
      },
    },
    {
      id: 'm07-a3',
      titulo: '`neb run` / `neb fmt` / painel Problems',
      texto:
        'O trio do dia a dia no VS Code:\n\n• `neb run`: executa o projeto. É o “rodar” definitivo, o mesmo que o validador vai fazer\n• `neb fmt`: formata o código (recuo, espaçamento, linhas). Formatar não é vaidade: é o que faz o time inteiro ler o código do mesmo jeito\n• Painel **Problems**: lista todos os diagnósticos do compilador, clicáveis até a linha exata do erro\n\nO fluxo saudável é: escreve, formata, roda, confere o Problems vazio, e só então entrega. Quando o Problems está cheio, o `neb run` vai falhar igualzinho no validador, então não adianta torcer.\n\nUm detalhe que economiza horas: rode o projeto **deszipado em outro lugar** antes de enviar. Se ele roda numa pasta nova, sem nada do seu ambiente, ele roda no validador.\n\nNo exemplo, o programa imprime `formatado!` como carimbo de “passei pelo fmt e pelo run”.',
      exemplo: 'falar("formatado!")\n',
      codigoInicial: '# neb run / neb fmt / painel Problems\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Depois de formatar, o programa deve imprimir: formatado!',
        entrada: '',
        saidaEsperada: 'formatado!',
      },
    },
    {
      id: 'm07-a4',
      titulo: 'Imports locais',
      texto:
        'Import local é o mesmo gesto do import da stdlib, só que apontando para um arquivo **seu**: `de manobras importar Manobras` carrega `manobras.neb` da mesma pasta (ou de subpasta de organização conhecida).\n\nAs regras que mantêm o projeto arrumado:\n\n• Um módulo por arquivo, com o nome do arquivo batendo com o import\n• Importe só o que você vai usar de fato\n• Import circular (A importa B, B importa A) é sinal de desenho errado: extraia a parte comum para um terceiro módulo\n• O `app.neb` é quem costura tudo: os módulos não precisam se conhecer todos entre si\n\nNo navegador, o runner embute a stdlib para emular esse comportamento, então o gesto de código é idêntico. A diferença aparece só no disco: no VS Code, são arquivos de verdade que você pode renomear, mover e versionar.\n\nNo exemplo, importamos `Texto` da stdlib embutida. No projeto local do módulo 08, o import equivalente aponta para o seu próprio arquivo de manobras.',
      exemplo: 'de texto importar Texto\nfalar(Texto.maiusculo("oi"))\n',
      codigoInicial: '# Imports locais\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Importe Texto (stdlib embutida aqui; arquivo local no VS Code) e imprima Texto.maiusculo("oi").',
        entrada: '',
        saidaEsperada: 'OI',
      },
    },
    {
      id: 'm07-a5',
      titulo: 'Zipar, enviar e validar a saída',
      texto:
        'A entrega desta fase é um **zip do projeto**: a pasta com `app.neb` e os módulos, sem lixo junto. O validador deszipa numa pasta limpa, roda o `app.neb` e compara a saída com o esperado.\n\nChecklist antes de zipar:\n\n• `neb run` roda sem erro na sua máquina\n• Painel Problems vazio\n• Nada de `target/`, `node_modules/`, executáveis gigantes ou arquivos temporários dentro do zip\n• Zipar a **pasta do projeto**, não a pasta-pai (senão o caminho interno quebra)\n• Abrir o zip uma vez e conferir a estrutura por dentro\n\nDepois de enviar, o professor vê o projeto no painel, pode baixar o zip e rodar igualzinho. É o mesmo fluxo de submissão de um robô FTC: código versionado, empacotado e reproduzível em outra máquina.\n\nNo exemplo, o programa carimba o nome do artefato, `asimov-m08.zip`. Quando você zipar a frota do módulo 08, é esse arquivo que vai para o painel.',
      exemplo: 'falar("artefato: asimov-m08.zip")\n',
      codigoInicial: '# Zipar, enviar e validar a saída\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Confirme o artefato de entrega imprimindo: projeto zipado: asimov-m08.zip',
        entrada: '',
        saidaEsperada: 'projeto zipado: asimov-m08.zip',
      },
    },
    {
      id: 'm07-a6',
      titulo: 'Git básico: histórico do projeto',
      texto:
        'Trabalho em equipe FTC é feito com git: cada mudança vira um commit pequeno com mensagem que diz o porquê. Os comandos do dia a dia são poucos.\n\n• `git init` cria o histórico; `git status` mostra o que mudou\n• `git add .` prepara os arquivos; `git commit -m "..."` grava a foto\n• `git log` revisita o caminho; `.gitignore` deixa de fora lixo como o `.zip` gerado e a pasta `.git` do envio',
      codigoInicial: '# Git básico: histórico do projeto\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: null,
    },
    {
      id: 'm07-a7',
      titulo: 'Oficina: dividir a biblioteca de manobras',
      texto:
        'A oficina é no VS Code: pegue o Big Project do módulo 04 (um arquivo só), crie o projeto com `app.neb` + `modulos/manobras.neb`, mova as funções para o módulo e importe no programa principal.\n\n• Rode com `neb run app.neb` e confira a mesma saída de antes\n• Formate com `neb fmt .` e zere o painel Problems\n• Primeiro commit: "separa biblioteca do programa principal"',
      codigoInicial: '# Oficina: dividir a biblioteca de manobras\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: null,
    },
    {
      id: 'm07-a8',
      titulo: 'Revisão espiral: somar com módulo próprio',
      texto:
        'Revisão separando responsabilidades: crie a função `somar` (que recebe uma lista) simulando o módulo próprio do projeto, e use-a no programa principal.\n\n• A função mora na seção de biblioteca, o programa só chama\n• Leia 3 valores, monte a lista e imprima `Soma: {total}`\n• No VS Code real, essa função moraria em `modulos/` (aula 4)',
      codigoInicial: '# Revisão espiral: somar com módulo próprio\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Leia 3 valores (um por linha). Usando uma função somar(lista) separada, imprima exatamente `Soma: {total}`.',
        entrada: '10\n20\n30\n',
        saidaEsperada: 'Soma: 60',
      },
    },
  ],
  m08: [
    {
      id: 'm08-a1',
      titulo: 'Caminhos e arquivos de texto',
      texto:
        'No VS Code, a stdlib de arquivos trabalha de verdade no disco:\n\n• `ler_arquivo("dados.txt")` lê o arquivo todo como texto\n• `escrever_arquivo("saida.txt", texto)` cria ou sobrescreve\n• `anexar_arquivo(...)` acrescenta no fim sem apagar o conteúdo\n• `listar_diretorio(".")` lista os arquivos de uma pasta\n• `arquivo_existe("x")` confirma antes de ler\n\nNo **browser**, por segurança, essas chamadas devolvem um erro limpo (“arquivo indisponível no browser”): a aba não tem permissão de tocar no seu disco, e é assim que deve ser. Por isso o exemplo captura o erro e imprime a confirmação.\n\nRegra de ouro: arquivo pode não existir, então trate a leitura com tentar/capturar (módulo 06) sempre que o caminho vier de fora. E nunca grave por cima de um arquivo sem saber que ele será substituído.\n\nQuando você entregar o zip no módulo 08, é este conjunto de funções que o seu projeto vai usar de verdade na máquina do validador.',
      codigoInicial: '# Arquivos na stdlib: ler_arquivo/escrever_arquivo\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Capture o erro de ler_arquivo no browser e imprima exatamente: "sem arquivo no browser"',
        entrada: '',
        saidaEsperada: 'sem arquivo no browser',
      },
    },
    {
      id: 'm08-a2',
      titulo: 'Ler linha a linha',
      texto:
        'Log de partida pode ser gigante: nada de carregar o arquivo inteiro. A leitura linha a linha processa cada registro assim que ele chega e descarta o que já foi.\n\n• No VS Code: `ler_arquivo` traz o texto; `dividir` quebra em linhas\n• Aqui no navegador, a entrada() faz o papel das linhas do arquivo\n• Conte até a entrada acabar (volta `nulo`) para saber quantas linhas vieram',
      codigoInicial: '# Ler linha a linha\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Leia linhas até a entrada acabar e imprima exatamente `Linhas: {quantas linhas vieram}`.',
        entrada: 'linha1\nlinha2\nlinha3\n',
        saidaEsperada: 'Linhas: 3',
      },
    },
    {
      id: 'm08-a3',
      titulo: 'Gravar e acrescentar',
      texto:
        'Duas formas de escrever: `escrever_arquivo(caminho, texto)` sobrescreve tudo e `anexar_arquivo(caminho, texto)` acrescenta no fim (cria o arquivo se precisar).\n\n• Relatório novo a cada execução? Sobrescreva\n• Log contínuo da partida? Anexe, senão você apaga o histórico\n• No navegador não há disco: simulamos gravando a contagem do que seria escrito',
      codigoInicial: '# Gravar e acrescentar\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Leia tudo até a entrada acabar contando as linhas; depois imprima exatamente `Gravado: {n} linhas` (é o que o anexar gravaria no arquivo).',
        entrada: 'primeira\nsegunda\n',
        saidaEsperada: 'Gravado: 2 linhas',
      },
    },
    {
      id: 'm08-a4',
      titulo: 'Erros de arquivo viram erro tratado',
      texto:
        'Arquivo que não existe derruba programa ingênuo. A saída é a mesma do módulo 06, agora com falha real: `tentar` em volta da leitura e `conferir` com o tipo `Erro de Arquivo`.\n\n• `arquivo_existe(caminho)` pergunta antes de ler\n• Rode este exemplo no navegador: a leitura falha e o `capturar` responde\n• Mensagem boa diz qual arquivo faltou, não só “deu erro”',
      codigoInicial: '# Erros de arquivo viram erro tratado\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Tente ler o arquivo "nada.txt" com ler_arquivo. Se falhar, capture e imprima exatamente `Erro tratado: arquivo nao encontrado`. (No navegador a leitura sempre falha: é o comportamento esperado aqui.)',
        entrada: '',
        saidaEsperada: 'Erro tratado: arquivo nao encontrado',
      },
    },
    {
      id: 'm08-a5',
      titulo: 'JSON em arquivo: gravar e recarregar',
      texto:
        'A ida e volta do módulo 05 vira persistência de verdade: `Json.texto_de(estoque)` grava o estado, e na próxima execução `Json.analisar` recarrega. O programa sobrevive fechando e abrindo.\n\n• Grave sempre no fim, recarregue sempre no começo\n• Arquivo ausente na primeira vez é estado vazio, não erro (aula 4)\n• Aqui no navegador, a entrada faz o papel do arquivo JSON',
      codigoInicial: '# JSON em arquivo: gravar e recarregar\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Leia_um JSON de inventário (uma linha, ex.: {"motor": 2}). Recarregue com Json.analisar e imprima exatamente `motor: {quantidade}`.',
        entrada: '{"motor": 2}\n',
        saidaEsperada: 'motor: 2',
      },
    },
    {
      id: 'm08-a6',
      titulo: 'Regex: padrões simples',
      texto:
        'Expressão regular é um mini-idioma de padrões para casar pedaços de texto. Em vez de escrever dez `se` para validar um formato, você escreve o padrão uma vez: `^[0-9]+$` significa “do início ao fim, só dígitos, pelo menos um”.\n\nNa Nebula, o teste rápido é `regex_testar(padrao, texto)`, que devolve verdadeiro ou falso. A classe `Regex` vai além: guarda o padrão compilado e oferece `testar`, `buscar` (devolve a primeira correspondência, com grupos) e `substituir` (troca o que casou).\n\nSímbolos que mais aparecem:\n\n• `^` e `$`: início e fim do texto\n• `[0-9]`: qualquer dígito; `[a-z]`, qualquer letra minúscula\n• `+`: uma ou mais vezes; `*`: zero ou mais; `?`: zero ou uma\n• `.`: qualquer caractere\n\nUse regex para validar formato e extrair pedaços, não para substituir lógica que um `se` simples resolve. Regex é poderosa e ilegível em doses grandes.\n\nNo exemplo, testamos se `"21081"` é só dígitos. Teste com `"21081a"` e veja o `$` rejeitar.',
      exemplo: 'falar(regex_testar("^[0-9]+$", "21081"))\n',
      codigoInicial: '# Expressões regulares (extensão)\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Teste se "21081" casa com o padrão ^[0-9]+$ usando regex_testar e imprima o resultado.',
        entrada: '',
        saidaEsperada: 'verdadeiro',
      },
    },
    {
      id: 'm08-a7',
      titulo: 'Regex: grupos e extração',
      texto:
        '`regex_buscar(padrao, texto)` devolve o primeiro casamento como dicionário: `inicio`, `fim`, `texto` e `grupos` (os trechos entre parênteses do padrão).\n\n• No padrão `pts=([0-9]+)`, o grupo 1 é só o número\n• Linha de log vira dado quando o padrão captura as partes certas\n• Padrão sem grupo nenhum devolve a lista de grupos vazia',
      codigoInicial: '# Regex: grupos e extração\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Leia uma linha de log no formato `T=12.5s evento=COLETA pts=3`. Usando regex_buscar com o padrão `pts=([0-9]+)`, imprima só o grupo capturado.',
        entrada: 'T=12.5s evento=COLETA pts=3\n',
        saidaEsperada: '3',
      },
    },
    {
      id: 'm08-a8',
      titulo: 'Oficina: persistir o inventário',
      texto:
        'Junte tudo: leia o JSON do inventário (o arquivo da última execução), some o que entrou e imprima o novo estado.\n\n• `Json.analisar` recarrega o dicionário\n• Atualize a chave e o relatório sai do dicionário recarregado\n• No projeto real, o passo seguinte é gravar o novo estado de volta',
      codigoInicial: '# Oficina: persistir o inventário\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Leia o JSON do inventário numa linha e um nome de peça na segunda. Recarregue com Json.analisar, some 1 à quantidade da peça e imprima `{peca}: {nova quantidade}`.',
        entrada: '{"motor": 2}\nmotor\n',
        saidaEsperada: 'motor: 3',
      },
    },
    {
      id: 'm08-a9',
      titulo: 'Revisão espiral: linha quebrada não derruba',
      texto:
        'Revisão com o espírito do módulo 06: leia 3 linhas, valide cada uma com regex e, na primeira quebrada, pare e diga qual é a linha do problema.\n\n• O padrão esperado é `chave=valor`\n• Valide com `regex_testar("^[a-z]+=[0-9]+$", linha)`\n• Linha inválida vira mensagem com o número dela, nunca erro cru',
      codigoInicial: '# Revisão espiral: linha quebrada não derruba\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Leia 3 linhas. Se a linha i (1, 2 ou 3) não casar com `chave=valor` (minúsculas, igual, dígitos), imprima exatamente `Linha {i} invalida` e pare. Se as três valerem, imprima `Todas validas`.',
        entrada: 'a=1\nquebrada\nb=2\n',
        saidaEsperada: 'Linha 2 invalida',
      },
    },
  ],
  m09: [
    {
      id: 'm09-a1',
      titulo: 'Classes vs objetos',
      texto:
        'Classe é a **planta** do objeto: ela define quais campos (dados) e métodos (ações) cada robô terá. Objeto é o robô montado a partir da planta, com os seus próprios valores guardados.\n\nTrês robôs da mesma classe são três objetos independentes: mexer na bateria de um não mexe nos outros, porque cada objeto carrega seu próprio estado. É a mesma ideia de várias cópias de uma forma de bolo: o molde é um só, os bolos são individuais.\n\n• `classe Robo` define a planta\n• `Robo("Kronos")` fabrica um objeto novo\n• `r1.nome` e `r2.nome` podem guardar textos diferentes\n• A classe não guarda valor nenhum: quem guarda é o objeto\n\nNo exemplo, criamos dois robôs com nomes diferentes e imprimimos cada campo. Se você trocar a bateria de um deles, o outro continua intacto: experimente para ver.',
      exemplo: 'classe Robo\n  construtor(esse, nome)\n    esse.nome = nome\n  fim\nfim\ndeclarar r1 = Robo("Kronos")\ndeclarar r2 = Robo("Mini")\nfalar(r1.nome)\nfalar(r2.nome)\n',
      codigoInicial: '# Classes vs objetos\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Crie r1 ("Kronos") e r2 ("Mini") e imprima o nome de r2.',
        entrada: '',
        saidaEsperada: 'Mini',
      },
    },
    {
      id: 'm09-a2',
      titulo: '`construtor(esse, ...)` e estado inicial',
      texto:
        'O construtor roda **uma vez**, na criação do objeto, e é ele quem inicializa os campos com valores consistentes. A assinatura é `construtor(esse, params)`: o `esse` é o objeto que está nascendo, e cada parâmetro vira um campo com `esse.campo = param`.\n\nSem construtor, os campos começam como `nulo`, e qualquer conta com eles quebra de um jeito confuso. Construtor bem feito é a garantia de que todo objeto nasce pronto para uso: “todo Robo tem nome e bateria desde o primeiro instante”.\n\n• `esse` é o objeto sendo criado\n• Parâmetro vira campo com `esse.x = x`\n• Valor padrão pode morar no construtor (bateria 100, por exemplo)\n• Construtor não retorna valor: ele prepara o objeto\n\nNo exemplo, nome e bateria entram pelo construtor e `r.bateria` já nasce valendo 55. Tente criar um robô sem passar a bateria e veja o que acontece com o campo.',
      exemplo: 'classe Robo\n  construtor(esse, nome, bateria)\n    esse.nome = nome\n    esse.bateria = bateria\n  fim\nfim\ndeclarar r = Robo("Kronos", 55)\nfalar(r.bateria)\n',
      codigoInicial: '# construtor(esse, ...) e estado inicial\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Crie um Robo com bateria inicial 55 pelo construtor e imprima r.bateria.',
        entrada: '',
        saidaEsperada: '55',
      },
    },
    {
      id: 'm09-a3',
      titulo: 'Métodos e campos com `esse`.',
      texto:
        'Método é uma função que pertence à classe. A diferença para uma função comum é o primeiro parâmetro: `esse`. Dentro do método, `esse.campo` lê e escreve **o campo daquele objeto específico**, o que chamou o método.\n\nA chamada é `r.gastar(30)`: o `r` viaja escondido como o `esse`, e o 30 vira o parâmetro `q`. Duas chamadas em objetos diferentes manipulam estados diferentes, mesmo com a mesma receita.\n\n• Declarar: `funcao gastar usando (esse, q)`\n• Chamar: `r.gastar(30)`\n• Dentro, use `esse.bateria` para ler e escrever\n• Fora da classe, ninguém escreve `esse`: escreve-se `r.bateria`\n\nNo exemplo, `gastar` reduz a bateria do robô chamado e devolve o novo valor. Crie um segundo robô, gaste nele também e compare os dois estados.',
      exemplo: 'classe Robo\n  construtor(esse, nome, bateria)\n    esse.nome = nome\n    esse.bateria = bateria\n  fim\n  funcao gastar usando (esse, q: inteiro) -> inteiro\n    esse.bateria = esse.bateria - q\n    retornar esse.bateria\n  fim\nfim\ndeclarar r = Robo("Kronos", 100)\nfalar(r.gastar(30))\n',
      codigoInicial: '# Métodos e campos com esse.\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Com bateria 100, gaste(30) deve devolver a bateria restante. Imprima o retorno.',
        entrada: '',
        saidaEsperada: '70',
      },
    },
    {
      id: 'm09-a4',
      titulo: 'Método `texto()`: objeto virando texto',
      texto:
        'Se uma classe define o método `texto()`, imprimir, interpolar ou converter aquele objeto para texto usa esse método. Em vez de um despejo de campos internos, o objeto vira uma frase só, do jeito que você escolheu apresentar aquele robô.\n\nÉ a mesma ideia do `toString` de outras linguagens: um lugar único que define “como isto aparece quando vira texto”. Quem usa o objeto não precisa saber quais campos ele tem para mostrar uma linha legível.\n\n• `funcao texto usando (esse) -> texto`\n• `falar(r.texto())` imprime a frase; `falar(r)` também usa o método na Nebula\n• `"${r}"` interpola usando o método igualmente\n• `texto()` descreve estado: não deve modificar campo nenhum\n\nNo exemplo, o retorno é `"Kronos: 100%"` montado com interpolação dos dois campos. Troque a bateria no construtor e veja a frase mudar junto.',
      exemplo: 'classe Robo\n  construtor(esse, nome, bateria)\n    esse.nome = nome\n    esse.bateria = bateria\n  fim\n  funcao texto usando (esse) -> texto\n    retornar "${esse.nome}: ${esse.bateria}%"\n  fim\nfim\ndeclarar r = Robo("Kronos", 100)\nfalar(r.texto())\n',
      codigoInicial: '# Método texto(): objeto virando texto\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Defina texto() retornando "Kronos: 100%" para o robô criado e imprima r.texto().',
        entrada: '',
        saidaEsperada: 'Kronos: 100%',
      },
    },
    {
      id: 'm09-a5',
      titulo: 'Tipos anotados nos campos',
      texto:
        'A anotação do módulo 04 agora mora nos campos: `esse.bateria: inteiro` cobra o tipo na hora de guardar e na chamada do construtor.\n\n• Campo anotado errado é pego pelo verificador, não em tempo de execução silencioso\n• Parâmetros do construtor também podem ser anotados: `nome: texto`\n• É o mesmo hábito que o Java cobra na aula de classes (módulo 14)',
      codigoInicial: '# Tipos anotados nos campos\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Crie a classe Robo com construtor(esse, nome: texto, bateria: inteiro) guardando os campos anotados, um método status() -> texto no formato `{nome}: {bateria}%`, crie Robo("Kronos", 87) e imprima o status.',
        entrada: '',
        saidaEsperada: 'Kronos: 87%',
      },
    },
    {
      id: 'm09-a6',
      titulo: 'Composição: robô que tem sensores',
      texto:
        'Composição é ter um objeto dentro do outro: o `Robo` **tem** um `Sensor`, em vez de ser um sensor. A classe maior não precisa saber como o sensor mede: ela delega com `esse.sensor.ler()` e decide o que fazer com o número recebido.\n\nEssa é a arquitetura dos times de subsistema da FTC traduzida em código: mecânica, eletrônica e programação conversam por interfaces pequenas, e cada peça pode ser trocada sem reescrever as outras.\n\n• Campo que guarda outro objeto: `esse.sensor = Sensor()`\n• Delegar é chamar o método do objeto de dentro\n• Trocar o sensor não reescreve o robô\n• Composição (tem um) é diferente de herança (é um), que é o módulo 08\n\nNo exemplo, `distancia()` do robô simplesmente devolve o que o sensor lê. Para testar a composição, troque o retorno do sensor para outro número e veja o robô mudar sem tocar no código dele.',
      exemplo: 'classe Sensor\n  funcao ler usando (esse) -> inteiro\n    retornar 42\n  fim\nfim\nclasse Robo\n  construtor(esse)\n    esse.sensor = Sensor()\n  fim\n  funcao distancia usando (esse) -> inteiro\n    retornar esse.sensor.ler()\n  fim\nfim\ndeclarar r = Robo()\nfalar(r.distancia())\n',
      codigoInicial: '# Composição: robô que tem sensores\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Faça Robo delegar ao Sensor (que lê 42) e imprima r.distancia().',
        entrada: '',
        saidaEsperada: '42',
      },
    },
    {
      id: 'm09-a7',
      titulo: 'Uma classe, um módulo',
      texto:
        'Organização de projeto (aula do módulo 07 aplicada a classes): a classe mora no seu próprio arquivo em `modulos/` e o `app.neb` importa o que precisa.\n\n• `de modulos.robo importar Robo` no programa principal\n• Quem usa a classe não precisa saber como ela é por dentro\n• Aqui no navegador trabalhamos num arquivo só: a classe e o programa juntos, separados por comentário',
      codigoInicial: '# Uma classe, um módulo\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Crie a classe Robo (construtor com nome e bateria 100, método status() -> texto `{nome}: {bateria}%`) e imprima o status de Robo("Mini"), como se viesse de outro módulo importado.',
        entrada: '',
        saidaEsperada: 'Mini: 100%',
      },
    },
    {
      id: 'm09-a8',
      titulo: 'Oficina: dois robôs, uma classe',
      texto:
        'A oficina é a prova de que instâncias são separadas: leia dois nomes, crie dois `Robo` com a mesma classe e imprima o status dos dois.\n\n• Cada `Robo(...)` chama o construtor e ganha o próprio estado\n• Mudar um campo de um não mexe no outro\n• O `para cada` sobre a lista de nomes cria os dois sem repetir código',
      codigoInicial: '# Oficina: dois robôs, uma classe\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Leia dois nomes (um por linha). Crie um Robo para cada um (bateria inicial 100) e imprima o status dos dois, um por linha, no formato `{nome}: {bateria}%`.',
        entrada: 'Kronos\nMini\n',
        saidaEsperada: 'Kronos: 100%\nMini: 100%',
      },
    },
    {
      id: 'm09-a9',
      titulo: 'Revisão espiral: histórico em dicionário',
      texto:
        'Revisão de dados com objetos: conte os movimentos do robô num dicionário, como o inventário do módulo 05.\n\n• Cada comando soma 1 em `historico[nome]`\n• Chave ausente começa do zero (o `se contem` evita o erro)\n• Imprima `Nome: X movimentos` com X embutido no texto',
      codigoInicial: '# Revisão espiral: histórico em dicionário\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Leia um nome. Simule 2 movimentos desse robô guardando a contagem num dicionário e imprima exatamente `{nome}: 2 movimentos`.',
        entrada: 'Kronos\n',
        saidaEsperada: 'Kronos: 2 movimentos',
      },
    },
  ],
  m10: [
    {
      id: 'm10-a1',
      titulo: 'Herança com `extende`',
      texto:
        'Herança é reaproveitar a classe-mãe sem copiar código:\n\n• `classe RoboMecanum extende Robo` declara a filha\n• A filha nasce com todos os campos e métodos da mãe, de graça\n• A filha pode **adicionar** métodos novos só dela\n• A filha pode **sobrescrever** métodos da mãe com a versão dela (lição 2)\n\nA relação é “é um”: um RoboMecanum **é** um Robo com especialidades. Se a frase “é um” não fecha, provavelmente herança é a ferramenta errada e composição (módulo 07) é a certa.\n\nNo exemplo, `RoboEletrico` herda de `Robo` e ganha o método `carregar()` a mais. Repare que ele não precisou redefinir nada do construtor nem dos campos para funcionar.',
      exemplo: 'classe Robo\n  construtor(esse, nome)\n    esse.nome = nome\n  fim\nfim\nclasse RoboEletrico extende Robo\n  funcao carregar usando (esse) -> texto\n    retornar "carregando"\n  fim\nfim\ndeclarar r = RoboEletrico("Volt")\nfalar(r.carregar())\n',
      codigoInicial: '# Herança com extende\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Crie RoboEletrico estendendo Robo, com carregar() retornando "carregando", e imprima o resultado.',
        entrada: '',
        saidaEsperada: 'carregando',
      },
    },
    {
      id: 'm10-a2',
      titulo: 'Sobrescrever métodos (polimorfismo)',
      texto:
        'Polimorfismo é quando a mesma chamada roda o código da versão de cada objeto:\n\n• `r.mover()` chamado num `Robo()` anda reto\n• O mesmo `r.mover()` num `RoboMecanum()` faz strafing\n• Quem chama **não precisa saber** qual é a classe concreta\n\nÉ isso que permite percorrer uma lista mista com `para cada` e chamar `mover()` em todo mundo: cada robô responde do seu jeito. Sem polimorfismo, você precisaria de um `se` gigante perguntando o tipo de cada objeto, que é exatamente o código frágil que herança veio evitar.\n\nA regra: sobrescreva mantendo a mesma assinatura (nome e parâmetros). Se a filha mudar os parâmetros, a chamadagenérica da lista quebra.\n\nNo exemplo, a lista `[Robo(), RoboMecanum()]` imprime `andando` e depois `strafing` com o mesmo `r.mover()`.',
      exemplo: 'classe Robo\n  funcao mover usando (esse) -> texto\n    retornar "andando"\n  fim\nfim\nclasse RoboMecanum extende Robo\n  funcao mover usando (esse) -> texto\n    retornar "strafing"\n  fim\nfim\npara cada r em [Robo(), RoboMecanum()] faca\n  falar(r.mover())\nfim\n',
      codigoInicial: '# Sobrescrever métodos (polimorfismo)\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Percorra [Robo(), RoboMecanum()] chamando mover() em cada um e imprima os dois resultados.',
        entrada: '',
        saidaEsperada: 'andando\nstrafing',
      },
    },
    {
      id: 'm10-a3',
      titulo: 'Encapsulamento: API mínima, detalhe interno',
      texto:
        'Encapsulamento é esconder o detalhe interno e expor só a operação certa:\n\n• Quem usa a `Conta` chama `depositar(q)` e `sacar(q)`, e pronto\n• O saldo fica guardado num campo “interno”, por convenção começando com `_`\n• A classe valida a operação antes de mexer no estado (sacar sem saldo, por exemplo)\n• Se a implementação interna mudar amanhã, quem usa nem fica sabendo\n\nA convenção do `_` não trava o acesso (a Nebula não tem `private` de verdade aqui), mas é um aviso social: “não toque daí de fora”. Código que ignora o aviso e mexe no `_saldo` direto é código que vai quebrar quando o detalhe mudar.\n\nNo exemplo, `sacar(30)` devolve o novo saldo já calculado pela classe. Quem chama só recebe o resultado, sem conhecer a conta por dentro.',
      exemplo: 'classe Conta\n  construtor(esse, saldo)\n    esse._saldo = saldo\n  fim\n  funcao sacar usando (esse, q: inteiro) -> inteiro\n    esse._saldo = esse._saldo - q\n    retornar esse._saldo\n  fim\nfim\ndeclarar c = Conta(100)\nfalar(c.sacar(30))\n',
      codigoInicial: '# Encapsulamento: API mínima, detalhe interno\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Com Conta(100) e sacar(q) devolvendo _saldo, imprima c.sacar(30).',
        entrada: '',
        saidaEsperada: '70',
      },
    },
    {
      id: 'm10-a4',
      titulo: 'Abstração: o que o resto do programa precisa saber',
      texto:
        'Abstração é o passo seguinte ao encapsulamento: o resto do programa conhece só os **verbos públicos** da classe (`pressionar()`, `ler()`, `mover()`) e ignora completamente como eles funcionam por dentro.\n\nUma boa abstração tem interface pequena e estável: poucos métodos, nomes que dizem o que fazem, nenhum vazamento de detalhe. Se para usar uma classe você precisa chamar dez métodos na ordem certa sabendo dos internos, a abstração vazou e a classe está mal desenhada.\n\nNa FTC isso é literal: o time de programação usa o robô pela interface que a mecânica expõe (mover, girar, pegar). Ninguém precisa saber a engrenagem interna para a estratégia funcionar.\n\n• Interface pequena: poucos verbos, todos públicos de propósito\n• Detalhe interno pode mudar sem quebrar quem usa\n• Nome do método é a promessa: `pressionar()` pressiona, e só\n\nNo exemplo, o programa só chama `pressionar()` e imprime o resultado, sem saber nada sobre o botão por dentro.',
      exemplo: 'classe Botao\n  funcao pressionar usando (esse) -> texto\n    retornar "pressionado"\n  fim\nfim\ndeclarar b = Botao()\nfalar(b.pressionar())\n',
      codigoInicial: '# Abstração: o que o resto do programa precisa saber\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Crie Botao com pressionar() retornando "pressionado" e imprima o resultado usando só a API pública.',
        entrada: '',
        saidaEsperada: 'pressionado',
      },
    },
    {
      id: 'm10-a5',
      titulo: 'A herança que você vai usar na FTC',
      texto:
        'Gancho para o futuro: um OpMode de TeleOp **é** uma subclasse de uma classe do SDK da FTC (`extends OpMode`). O mecanismo é exatamente o `extende` desta aula; a sintaxe Java e o SDK chegam nos módulos 14 e 15.\n\n• A base do SDK define o ciclo de vida (`init`, `loop`)\n• Sua subclasse sobrescreve só o que precisa, como as subclasses RoboMecanum e RoboTanque\n• Entender herança aqui é entender a estrutura inteira de um robô FTC',
      codigoInicial: '# A herança que você vai usar na FTC\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: null,
    },
    {
      id: 'm10-a6',
      titulo: 'Oficina: frota de robôs',
      texto:
        'A oficina monta a frota: base comum `Robo` com `mover()`, duas subclasses com comportamentos próprios e um roteiro único que trata os dois do mesmo jeito.\n\n• `RoboMecanum` anda de lado: `strafing`\n• `RoboTanque` gira no lugar: `girando`\n• O `para cada` chama o mesmo `mover()` nos dois; quem muda é o objeto',
      codigoInicial: '# Oficina: frota de robôs\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Crie a base Robo com mover() retornando "andando", RoboMecanum extende Robo com mover() retornando "strafing" e RoboTanque extende Robo com mover() retornando "girando". Para cada robô da lista [RoboMecanum(), RoboTanque()], imprima mover(), um por linha.',
        entrada: '',
        saidaEsperada: 'strafing\ngirando',
      },
    },
    {
      id: 'm10-a7',
      titulo: 'Revisão espiral: frota em JSON',
      texto:
        'Revisão de dados com a frota: conte quantos robôs de cada tipo existem num dicionário e imprima o total.\n\n• A lista da frota vira contagem com `tipo()` de cada objeto? Não: conte pelas classes que você criou\n• Guarde os tipos como texto no dicionário: mecanum e tanque\n• Imprima `Frota: {total} robôs`',
      codigoInicial: '# Revisão espiral: frota em JSON\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Crie RoboMecanum e RoboTanque (herdando de Robo), monte a lista [RoboMecanum(), RoboTanque()], conte os robôs num dicionário pela chave "frota" e imprima exatamente `Frota: {total} robôs`.',
        entrada: '',
        saidaEsperada: 'Frota: 2 robôs',
      },
    },
  ],
  m11: [
    {
      id: 'm11-a1',
      titulo: 'Algoritmo e Big O intuitivo',
      texto:
        'Algoritmo é receita com **custo mensurável**: quantos passos até terminar quando a entrada cresce? Buscar um item numa lista de 10 exige olhar até 10; numa de 10 mil, até 10 mil. Essa relação entre tamanho da entrada e passos é a intuição do Big O.\n\n• **Linear** O(n): custo cresce junto com a entrada (olhar um por um)\n• **Logarítmica** O(log n): cada passo corta o problema pela metade (busca binária, módulo seguinte)\n• **Quadrática** O(n²): loops dentro de loops, como a ordenação simples\n\nA lição prática não é decorar notação: é **medir antes de otimizar**. Conte as operações do seu algoritmo para entradas de tamanhos diferentes e veja o custo real, em vez de melhorar no escuro.\n\nNo exemplo, um contador marca cada volta do loop até 100 e imprime 100. Esse número de passos é o custo real daquele algoritmo para aquela entrada.',
      exemplo: 'declarar passos = 0\ndeclarar i = 1\nenquanto i <= 100 faca\n  passos = passos + 1\n  i = i + 1\nfim\nfalar(passos)\n',
      codigoInicial: '# Algoritmo e Big O intuitivo\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Conte os passos de um loop linear até 100 e imprima o total de passos.',
        entrada: '',
        saidaEsperada: '100',
      },
    },
    {
      id: 'm11-a2',
      titulo: 'Busca linear e binária',
      texto:
        'Buscar é responder “em que posição está o alvo?”. Há dois clássicos:\n\n• **Linear**: olha item a item do começo ao fim. Funciona com qualquer lista, custando até n comparações. Simples e honesta\n• **Binária**: exige a lista **ordenada**. Compara o meio, descarta a metade errada e repete, custando cerca de log2(n) comparações\n\nO contrato da função precisa definir o caso de não encontrar: aqui, `-1`, o índice impossível. Quem chama testa esse `-1` em vez de receber um erro surpresa no meio do programa.\n\n• Linear não pede nada da lista, só paciência\n• Binária pede ordem e paga em velocidade\n• Não encontrado é um resultado legítimo, não um erro\n\nNo exemplo, a busca linear devolve o índice 2 para o valor 9. Teste buscar um valor que não existe e confira o `-1`.',
      exemplo: 'declarar lista = [7, 3, 9]\ndeclarar i = 0\nenquanto i < tamanho(lista) faca\n  se lista[i] == 9 entao\n    falar(i)\n    parar\n  fim\n  i = i + 1\nfim\n',
      codigoInicial: '# Busca linear e binária\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Com busca linear, encontre o índice de 9 em [7, 3, 9] e imprima o índice.',
        entrada: '',
        saidaEsperada: '2',
      },
    },
    {
      id: 'm11-a3',
      titulo: 'Ordenação simples: seleção e insertion',
      texto:
        'Duas formas de trocar a ordem bagunçada sem perder a calma:\n\n• **Seleção**: a cada volta, ache o menor e coloque na frente\n• **Insertion**: pegue cada elemento um por um e encaixe no lugar certo entre os já ordenados\n• As duas são quadráticas (aula 1), mas contam comparações de jeitos diferentes',
      codigoInicial: '# Ordenação simples: seleção e insertion\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Leia 5 números (um por linha), ordene com insertion sort e imprima a lista ordenada no formato `[1, 2, 5, 7, 9]`.',
        entrada: '5\n2\n9\n1\n7\n',
        saidaEsperada: '[1, 2, 5, 7, 9]',
      },
    },
    {
      id: 'm11-a4',
      titulo: 'Merge sort: dividir para conquistar',
      texto:
        'O merge sort divide a lista ao meio, ordena cada metade (chamando a si mesmo: recursão do módulo 04) e junta as metades já prontas.\n\n• Dividir até cada pedaço ter um elemento\n• Intercalar é comparar os primeiros elementos das duas metades\n• O custo cresce bem mais devagar que o quadrático (quicksort fica como leitura opcional)',
      codigoInicial: '# Merge sort: dividir para conquistar\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Leia 4 números (um por linha), ordene com merge sort e imprima a lista ordenada no formato `[1, 3, 5, 9]`.',
        entrada: '9\n3\n5\n1\n',
        saidaEsperada: '[1, 3, 5, 9]',
      },
    },
    {
      id: 'm11-a5',
      titulo: 'Recursão a fundo: Fibonacci sem explodir',
      texto:
        'A recursão do módulo 04 madura: Fibonacci ingênuo chama a si mesmo duas vezes e explode em chamadas repetidas; a memoização guarda cada resposta num dicionário e nunca recalcula.\n\n• Caso base: fib(0) = 0, fib(1) = 1\n• Passo: fib(n) = fib(n-1) + fib(n-2), mas com memória\n• A pilha de chamadas é a mesma do módulo 12: DFS é recursão disfarçada',
      codigoInicial: '# Recursão a fundo: Fibonacci sem explodir\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Leia n. Calcule fib(n) com memoização (dicionário de respostas já calculadas) e imprima o resultado. fib(0)=0, fib(1)=1.',
        entrada: '10\n',
        saidaEsperada: '55',
      },
    },
    {
      id: 'm11-a6',
      titulo: 'Medir antes de otimizar',
      texto:
        'Intuição não é medida: conte as comparações que o insertion sort faz de verdade e compare com o crescimento quadrático da aula 1.\n\n• Cada teste `l[j] > chave` é uma comparação contada\n• Para [5, 2, 9, 1, 7], o insertion faz comparações bem definidas\n• Otimizar antes de medir é chutar: meça, depois decida',
      codigoInicial: '# Medir antes de otimizar\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Leia 5 números, ordene com insertion sort contando cada comparação (cada vez que você testa `l[j] > chave`) e imprima exatamente `Comparacoes: {total}`.',
        entrada: '5\n2\n9\n1\n7\n',
        saidaEsperada: 'Comparacoes: 7',
      },
    },
    {
      id: 'm11-a7',
      titulo: 'Oficina: corrida de ordenações',
      texto:
        'A oficina põe as três disputando a mesma lista: seleção, insertion e merge imprimem o resultado ordenado e quantas comparações fizeram.\n\n• A mesma entrada para as três: medição justa\n• Insertion e seleção terão contagens diferentes\n• O placar sai em três linhas, uma por algoritmo',
      codigoInicial: '# Oficina: corrida de ordenações\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Leia 5 números, ordene com insertion sort contando comparações e imprima exatamente duas linhas: `Lista: {ordenada}` e `Comparacoes: {total}`.',
        entrada: '5\n2\n9\n1\n7\n',
        saidaEsperada: 'Lista: [1, 2, 5, 7, 9]\nComparacoes: 7',
      },
    },
    {
      id: 'm11-a8',
      titulo: 'Revisão espiral: telemetria ordenada',
      texto:
        'Revisão do módulo 03 com ferramenta nova: as leituras do Extrator entram, o insertion sort ordena, e o relatório final é a lista pronta.\n\n• Leia as 5 leituras como no Extrator\n• Ordene com o insertion da oficina\n• Imprima só a lista ordenada, no formato `[1, 2, 5, 7, 9]`',
      codigoInicial: '# Revisão espiral: telemetria ordenada\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Leia 5 leituras (uma por linha) e imprima a lista ordenada no formato `[1, 2, 5, 7, 9]`.',
        entrada: '5\n2\n9\n1\n7\n',
        saidaEsperada: '[1, 2, 5, 7, 9]',
      },
    },
  ],
  m12: [
    {
      id: 'm12-a1',
      titulo: 'Pilha, fila e deque (`Colecoes`)',
      texto:
        'Pilha, fila e deque são as mesmas listas de sempre com **regra de retirada** definida:\n\n• **Pilha** (LIFO): último a entrar é o primeiro a sair, como pratos empilhados. A stdlib expõe `Pilha` com `topo()` e `tamanho()`, e uma lista com `colocar`/`estourar` já faz esse papel na mão\n• **Fila** (FIFO): primeiro a entrar é o primeiro a sair, como a fila da cantina\n• **Deque**: empilha e retira dos dois lados\n• **Fila de prioridade**: sai o menor elemento, não o mais antigo (lição 5)\n\nA escolha da estrutura é a escolha da regra: undo de editor é pilha, fila de impressão é fila, e a busca em largura do BFS é fila (o segredo do caminho mínimo está aí).\n\nNo exemplo, empilhamos com uma lista e desempilhamos duas vezes, vendo 4 e depois 3. Na versão da stdlib, o mesmo gesto mora em `Pilha` dentro de Colecoes.',
      exemplo: 'declarar pilha = [1, 2, 3]\npilha.colocar(4)\nfalar(pilha.estourar())\nfalar(pilha.estourar())\n',
      codigoInicial: '# Pilha, fila e deque (Colecoes)\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Empilhe 4 em [1, 2, 3] e desempilhe duas vezes, imprimindo 4 e depois 3.',
        entrada: '',
        saidaEsperada: '4\n3',
      },
    },
    {
      id: 'm12-a2',
      titulo: 'Listas ligadas: conceito',
      texto:
        'Lista ligada é uma cadeia de nós: cada nó guarda um valor e uma **ponte** para o próximo. Não existe índice direto, então chegar ao quinto nó é atravessar quatro pontes, uma a uma.\n\nO ganho aparece nas pontas: inserir no começo ou no fim e remover do começo são operações de poucos passos, porque você só religa pontes, sem mover a lista inteira. O custo aparece no meio: acessar ou inserir na posição 500 é andar 500 pontes.\n\nPor isso fila combina tão bem com lista ligada: fila só trabalha nas duas pontas (entra no fim, sai no começo), que é exatamente onde a lista ligada é rápida. Vetor (lista por índice) é o contrário: acesso direto barato, inserção no meio cara.\n\nNo exemplo, simulamos a cabeça da fila com um índice sobre uma lista comum. A moral é a mesma: quem só precisa das pontas não precisa pagar pelo acesso aleatório.',
      exemplo: 'declarar fila = ["primeiro", "segundo", "terceiro"]\nfalar(fila[0])\n',
      codigoInicial: '# Listas ligadas: conceito\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Com a fila de exemplo, imprima quem está na cabeça (índice 0).',
        entrada: '',
        saidaEsperada: 'primeiro',
      },
    },
    {
      id: 'm12-a3',
      titulo: 'Grafos: vértices, arestas, adjacências',
      texto:
        'Um grafo é um conjunto de **vértices** (pontos: posições da arena, peças, lugares de um mapa) ligados por **arestas** (caminhos entre eles). A arena do robô, a rede de sensores e um mapa de ruas são o mesmo desenho com roupas diferentes.\n\nA forma prática de guardar um grafo em código é a **lista de adjacências**: um dicionário onde cada chave é um vértice e o valor é a lista dos seus vizinhos diretos.\n\n• `grafo["A"]` lista quem está a **um passo** de A\n• Vértice isolado tem lista vazia, o que é um dado legítimo, não um erro\n• Grafo **dirigido** tem mão única (A vai para B, mas B não volta para A)\n• Grafo **não dirigido** tem mão e contramão nas duas pontas da aresta\n\nNo exemplo, `A` enxerga `B` e `C` a um passo. Repare que `D` não está na lista de ninguém que não seja vizinho de B ou C: é a vizinhança, não a lista de vértices, que define o mapa.',
      exemplo: 'declarar grafo = {A: ["B", "C"], B: ["A", "D"], C: ["A", "D"], D: ["B", "C"]}\npara cada vizinho em grafo["A"] faca\n  falar(vizinho)\nfim\n',
      codigoInicial: '# Grafos: vértices, arestas, adjacências\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Imprima os vizinhos de "A" no grafo do exemplo.',
        entrada: '',
        saidaEsperada: '["B", "C"]',
      },
    },
    {
      id: 'm12-a4',
      titulo: 'BFS: visitar em camadas',
      texto:
        'Busca em largura (BFS) explora o grafo por anéis de distância usando uma fila: sai da origem, visita os vizinhos, depois os vizinhos dos vizinhos.\n\n• Marcar visitado na hora de entrar na fila, senão o mesmo nó entra duas vezes\n• O primeiro caminho até o alvo é o mais curto (sem pesos)\n• A fila é a alma do algoritmo: entrou por último, sai por último só na fila errada',
      codigoInicial: '# BFS: visitar em camadas\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'No grafo A:[B,C], B:[D], C:[D], D:[], rode BFS a partir de A e imprima a distancia (em arestas) ate D.',
        entrada: '',
        saidaEsperada: '2',
      },
    },
    {
      id: 'm12-a5',
      titulo: 'DFS: visitar em profundidade',
      texto:
        'Busca em profundidade (DFS) mergulha por um caminho até o fim antes de voltar: é a recursão do módulo 11 disfarçada de pilha.\n\n• Com pilha explícita: tire do topo, visite, empilhe os vizinhos\n• Com recursão: chame a si mesma para cada vizinho não visitado\n• A ordem de visita muda com a ordem em que os vizinhos entram na pilha',
      codigoInicial: '# DFS: visitar em profundidade\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'No grafo A:[B,C], B:[D], C:[D], D:[], rode DFS com pilha explicita a partir de A (empilhe os vizinhos na ordem da lista) e imprima a ordem de visita separada por espacos. Marque visitado ao desempilhar.',
        entrada: '',
        saidaEsperada: 'A C D B',
      },
    },
    {
      id: 'm12-a6',
      titulo: 'Programação dinâmica: da recursão à tabela',
      texto:
        'DP é recursão com memória organizada: em vez de guardar cada resposta num dicionário solto, você preenche uma tabela em ordem e cada célula depende de células já prontas.\n\n• Defina o estado antes de codar: aqui, `escada[i]` = jeitos de subir i degraus\n• Transição: `escada[i] = escada[i-1] + escada[i-2]`\n• Sem estado claro, a tabela cresce e ninguém sabe o que cada célula significa',
      codigoInicial: '# Programação dinâmica: da recursão à tabela\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Leia n (degraus). Cada vez sobe 1 ou 2 degraus. Usando tabela de programação dinâmica, imprima quantos jeitos existem de subir n degraus.',
        entrada: '5\n',
        saidaEsperada: '8',
      },
    },
    {
      id: 'm12-a7',
      titulo: 'Filas de prioridade e Dijkstra (opcional)',
      texto:
        'Fila comum atende por **ordem de chegada**. Fila de prioridade atende por **importância**: a cada retirada, sai o elemento de menor prioridade (neste desenho) que estiver na fila, não o mais antigo.\n\nA stdlib traz `FilaDePrioridade` pronta no módulo Colecoes. Por dentro, a inserção não precisa ordenar a lista inteira a cada vez; o custo se concentra na retirada do mínimo, que é exatamente o gesto que os algoritmos de caminho mínimo repetem milhares de vezes.\n\nÉ daqui que nasce o **Dijkstra**: uma fila de prioridade onde a prioridade é o custo acumulado do caminho. O nó mais barato sai primeiro, é expandido, e quando o destino sai da fila, o caminho dele é o mínimo garantido.\n\n• Retirar = sempre o mínimo atual\n• Inserir barato, retirar é o momento caro\n• Prioridade aqui é custo: menor custo sai antes\n• Sem atualizar prioridades, o Dijkstra repete trabalho à toa\n\nNo exemplo, encontramos o menor custo entre `[5, 1, 4]` com uma varredura manual, que é o gesto que a fila de prioridade automatiza.',
      exemplo: 'declarar custos = [5, 1, 4]\ndeclarar menor = custos[0]\npara cada c em custos faca\n  se c < menor entao\n    menor = c\n  fim\nfim\nfalar(menor)\n',
      codigoInicial: '# Filas de prioridade\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Entre os custos [5, 1, 4], imprima o menor (o próximo a sair da fila de prioridade).',
        entrada: '',
        saidaEsperada: '1',
      },
    },
    {
      id: 'm12-a8',
      titulo: 'Oficina: mapa em grade',
      texto:
        'A oficina transforma arena em mapa: grade de células com `S` (saída), `.` (livre) e `X` (chegada). A BFS descobre a rota mínima e você imprime o caminho.\n\n• Vizinhos explorados na ordem: direita, baixo (fixo, para o caminho ser determinístico)\n• Coordenadas no formato `linha,coluna`, separadas por ` -> `\n• A matriz vira grafo: converter explicitamente, como manda a aula 3',
      codigoInicial: '# Oficina: mapa em grade\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Leia duas linhas da arena 2x2 (ex.: `S.` e `.X`). Usando BFS (vizinhos na ordem direita, baixo), imprima o caminho minimo de S ate X no formato `0,0 -> 0,1 -> 1,1`.',
        entrada: 'S.\n.X\n',
        saidaEsperada: '0,0 -> 0,1 -> 1,1',
      },
    },
    {
      id: 'm12-a9',
      titulo: 'Revisão espiral: contando visitas da BFS',
      texto:
        'Revisão do Medidor (módulo 11) sobre grafos: rode a BFS da oficina contando quantos nós ela visita até achar o alvo.\n\n• O contador sobe a cada visita nova\n• A arena é a mesma da oficina: S, dois livres e X\n• Imprima `Visitados: {total}`',
      codigoInicial: '# Revisão espiral: contando visitas da BFS\n# Escreva seu código para cumprir o mini-desafio desta lição.\n',
      desafio: {
        enunciado: 'Leia duas linhas da arena 2x2 (`S.` e `.X`). Rode a BFS (vizinhos direita, baixo) marcando visitados e imprima exatamente `Visitados: {quantos nos visitados}` ao achar o X.',
        entrada: 'S.\n.X\n',
        saidaEsperada: 'Visitados: 4',
      },
    },
  ],
  m13: [
    {
      id: 'm13-a1',
      titulo: 'Galeria de erros do Java (só leitura)',
      texto:
        'Antes de escrever uma linha de Java, conheça os 4–5 erros que todo mundo vê primeiro: ponto e vírgula faltando, tipo incompatível, `cannot find symbol`, comparar `String` com `==` e classe com nome diferente do arquivo.\n\n• As mensagens do `javac` vêm em inglês: são umas 10 palavras de vocabulário, não um exame de inglês\n• Cada mensagem aponta arquivo, linha e o trecho: leia as três coisas antes de mexer no código\n• Todo erro de compilador desta trilha aparece antes numa aula como esta (regra 2)',
      codigoInicial: '// Galeria de erros do Java (só leitura)\n// Escreva seu código aqui.\n',
      desafio: null,
    },
    {
      id: 'm13-a2',
      titulo: 'Ler Java lado a lado com a Nebula',
      texto:
        'Abra o Diário de bordo (M01) e o Sistema de alerta (M02) já escritos em Java, lado a lado com o original em Nebula. A tarefa é só de leitura: marcar cada peça com o equivalente que você já conhece.\n\n• `falar(x)` vira `System.out.println(x);`\n• `se cond entao` vira `if (cond) { ... }`\n• Nada de conceito novo: se aparecer algo que você não reconhece, é grafia, não ideia nova',
      codigoInicial: '// Ler Java lado a lado com a Nebula\n// Escreva seu código aqui.\n',
      desafio: null,
    },
    {
      id: 'm13-a3',
      titulo: 'Preparar o ambiente Java',
      texto:
        'Instale o JDK e a extensão Java do VS Code, crie um arquivo `Main.java` e compile e rode com o botão de executar (o equivalente ao `neb run` do módulo 07).\n\n• O nome do arquivo público precisa ser igual ao da classe: `Main.java` para `class Main`\n• O botão de play compila e roda: dois passos que a Nebula escondia num só\n• Se o `javac` reclamar, volte à galeria da aula 1',
      codigoInicial: '// Preparar o ambiente Java\n// Escreva seu código aqui.\n',
      desafio: null,
    },
    {
      id: 'm13-a4',
      titulo: 'Primeiro programa: a moldura e println',
      texto:
        'Todo programa Java mora na moldura `class Main { public static void main(String[] args) { ... } }`. Pense nela como o `app.neb` do Java: o ponto de entrada, uma casca que você copia e escreve dentro.\n\n• Cada palavra da moldura é explicada só quando for necessária (`static` na aula 8)\n• Dentro dela, `falar("oi")` vira `System.out.println("oi");` com ponto e vírgula no fim',
      codigoInicial: '// Primeiro programa: a moldura e println\n// Escreva seu código aqui.\n',
      desafio: {
        enunciado: 'Escreva o primeiro programa Java: a moldura completa (class Main com public static void main) imprimindo oi com System.out.println.',
        entrada: '',
        saidaEsperada: '',
        tokensJava: ['class Main', 'public static void main', 'System.out.println'],
      },
    },
    {
      id: 'm13-a5',
      titulo: 'Tipos anotados, agora obrigatórios',
      texto:
        'O `declarar n: inteiro = 0` do módulo 04 vira `int n = 0;`. Os quatro tipos mudam de nome: `int`, `double`, `String`, `boolean`.\n\n• Em Java, toda variável nasce com tipo, sem exceção\n• Divisão de inteiros trunca: `7 / 2` é `3`, não `3.5`\n• Trocar o tipo da variável é reescrever a declaração inteira',
      codigoInicial: '// Tipos anotados, agora obrigatórios\n// Escreva seu código aqui.\n',
      desafio: {
        enunciado: 'Declare uma variável de cada tipo (int, double, String, boolean) e imprima uma delas com System.out.println.',
        entrada: '',
        saidaEsperada: '',
        tokensJava: ['int ', 'double ', 'String ', 'boolean '],
      },
    },
    {
      id: 'm13-a6',
      titulo: 'Decisões em Java: if/else',
      texto:
        'O `se/senao` do módulo 02 com outra grafia: `if (cond) { ... } else if (...) { ... } else { ... }`.\n\n• `e` vira `&&`, `ou` vira `||`, `nao` vira `!`\n• A condição vai entre parênteses e os blocos entre chaves\n• Curto-circuito existe igual: a ordem dos operandos continua importando',
      codigoInicial: '// Decisões em Java: if/else\n// Escreva seu código aqui.\n',
      desafio: {
        enunciado: 'Escreva um if/else em Java comparando um número (ex.: nota) e imprimindo mensagens diferentes em cada ramo.',
        entrada: '',
        saidaEsperada: '',
        tokensJava: ['if (', 'else'],
      },
    },
    {
      id: 'm13-a7',
      titulo: 'Loops em Java: while e for',
      texto:
        'O `enquanto` vira `while (cond) { ... }` e o `para cada` vira `for (Tipo x : lista)`. O `for` clássico `for (int i = 0; i < n; i++)` é o nosso `enquanto` com contador embutido.\n\n• `break` sai do loop, `continue` pula para a próxima volta (como `parar`/`continuar`)\n• Loop infinito em Java também existe: a condição precisa mudar dentro do corpo',
      codigoInicial: '// Loops em Java: while e for\n// Escreva seu código aqui.\n',
      desafio: {
        enunciado: 'Escreva um while e um for clássico em Java contando de 0 a 2 e imprimindo cada número.',
        entrada: '',
        saidaEsperada: '',
        tokensJava: ['while', 'for ('],
      },
    },
    {
      id: 'm13-a8',
      titulo: 'Métodos static e retorno explícito',
      texto:
        '`funcao dobro usando (x: inteiro) -> inteiro` vira `static int dobro(int x) { return x * 2; }`. O `static` aqui é só isto: como as funções soltas da Nebula, que não pertencem a nenhum objeto.\n\n• O tipo do retorno vai antes do nome, junto da assinatura\n• `return` encerra a função na hora, como o `retornar`\n• Esquecer o `static` num método chamado do `main` é o erro clássico da travessia',
      codigoInicial: '// Métodos static e retorno explícito\n// Escreva seu código aqui.\n',
      desafio: {
        enunciado: 'Escreva o método static dobro(int x) com return e use-o dentro do main imprimindo o resultado.',
        entrada: '',
        saidaEsperada: '',
        tokensJava: ['static', 'return'],
      },
    },
    {
      id: 'm13-a9',
      titulo: 'Strings e .equals',
      texto:
        '`String` é texto em Java, com inicial maiúscula. Comparar texto com `==` compara o endereço do objeto, não o conteúdo: use `a.equals(b)`.\n\n• `==` continua valendo para números e booleanos\n• `.equals` lê como frase: “a é igual a b?”\n• Concatenar com `+` funciona igual à Nebula',
      codigoInicial: '// Strings e .equals\n// Escreva seu código aqui.\n',
      desafio: {
        enunciado: 'Compare um texto com .equals (nada de == para String) e imprima o resultado da comparação.',
        entrada: '',
        saidaEsperada: '',
        tokensJava: ['.equals('],
      },
    },
    {
      id: 'm13-a10',
      titulo: 'ArrayList: a lista com tipo',
      texto:
        '`ArrayList<Integer>` é a lista do módulo 03 com o tipo dos elementos entre `<>`: `add` acrescenta, `get(i)` lê, `size()` conta.\n\n• Por enquanto só tipos embalados: `Integer`, `Double`, `String`\n• A diferença entre `int` e `Integer` é assunto do módulo 14\n• Índice fora da lista continua sendo erro (aula de revisão espiral)',
      codigoInicial: '// ArrayList: a lista com tipo\n// Escreva seu código aqui.\n',
      desafio: {
        enunciado: 'Crie um ArrayList, adicione três valores com add e imprima o primeiro com get(0).',
        entrada: '',
        saidaEsperada: '',
        tokensJava: ['ArrayList', '.add(', '.get('],
      },
    },
    {
      id: 'm13-a11',
      titulo: 'Oficina: traduzir Diário e Alerta',
      texto:
        'A oficina é tradução com a tabela do glossário aberta: reescreva o Diário de bordo (M01) e o Sistema de alerta (M02) em Java puro, conceito por conceito.\n\n• Primeiro leu na aula 2; agora escreve\n• Rode os dois e compare as saídas com as do projeto Nebula\n• Cada erro do `javac` é lido com o vocabulário da galeria',
      codigoInicial: '// Oficina: traduzir Diário e Alerta\n// Escreva seu código aqui.\n',
      desafio: {
        enunciado: 'Oficina: traduza o Diário de bordo para Java com a moldura completa e pelo menos um System.out.println.',
        entrada: '',
        saidaEsperada: '',
        tokensJava: ['class Main', 'System.out.println'],
      },
    },
    {
      id: 'm13-a12',
      titulo: 'Revisão espiral: erros e fatorial em Java',
      texto:
        'Revisão dupla: trate índice fora da lista com `if` e mensagem boa (espírito do Validador Robustomódulo 06) e reescreva o fatorial recursivo do módulo 04 em Java.\n\n• `ArrayList.get` fora do limite lança exceção: cheque antes com o tamanho\n• A recursão é a mesma; muda a assinatura `static int fatorial(int n)`\n• Caso base continua sendo a peça mais importante',
      codigoInicial: '// Revisão espiral: erros e fatorial em Java\n// Escreva seu código aqui.\n',
      desafio: {
        enunciado: 'Revisão: escreva o fatorial recursivo em Java (static com return) e trate índice de lista com if antes do get.',
        entrada: '',
        saidaEsperada: '',
        tokensJava: ['static', 'return', 'ArrayList'],
      },
    },
  ],
  m14: [
    {
      id: 'm14-a1',
      titulo: 'Arrays: lista de tamanho fixo',
      texto:
        '`int[] notas = {10, 7, 9};` é a lista de tamanho fixo e tipo único. O tamanho vem de `.length`, e o índice fora do limite lança exceção.\n\n• Array não cresce: precisou de espaço novo, use `ArrayList`\n• `for (int n : notas)` percorre sem índice, como o `para cada`\n• Na FTC, arrays aparecem em configurações e tabelas pequenas',
      codigoInicial: '// Arrays: lista de tamanho fixo\n// Escreva seu código aqui.\n',
      desafio: {
        enunciado: 'Declare um array int[] com três notas, imprima o tamanho com .length e o primeiro elemento.',
        entrada: '',
        saidaEsperada: '',
        tokensJava: ['int[]', '.length'],
      },
    },
    {
      id: 'm14-a2',
      titulo: 'Classes em Java: objeto com this',
      texto:
        'A classe `Robo` do módulo 09 em Java: campos, construtor com o mesmo nome da classe e `this` no lugar de `esse`.\n\n• `Robo(String nome)` inicializa os campos\n• Método `status()` monta o texto como o `texto()` da Nebula\n• No Java, isso vira `toString()` (aula de Oficina)',
      codigoInicial: '// Classes em Java: objeto com this\n// Escreva seu código aqui.\n',
      desafio: {
        enunciado: 'Escreva a classe Robo em Java com campo nome, construtor Robo(String) usando this.nome e um método que devolve o nome.',
        entrada: '',
        saidaEsperada: '',
        tokensJava: ['class Robo', 'this.'],
      },
    },
    {
      id: 'm14-a3',
      titulo: 'Encapsulamento de verdade: private',
      texto:
        'O `esse.__interno` do módulo 10 era convenção da casa; em Java, `private` é imposto pelo compilador: campo privado só é acessado pela própria classe.\n\n• Getter expõe leitura, setter expõe escrita controlada\n• O resto do programa usa a API pública, não o campo\n• É a mesma ideia de antes, agora com muro de verdade',
      codigoInicial: '// Encapsulamento de verdade: private\n// Escreva seu código aqui.\n',
      desafio: {
        enunciado: 'Escreva a classe Robo com o campo nome private e um getter getNome() público.',
        entrada: '',
        saidaEsperada: '',
        tokensJava: ['private', 'get'],
      },
    },
    {
      id: 'm14-a4',
      titulo: 'Herança em Java: extends e super',
      texto:
        '`class RoboMecanum extends Robo` é o `extende` com outra grafia. `super(...)` chama o construtor da base e o `@Override` marca o método sobrescrito.\n\n• Sobrescrever sem `@Override` compila, mas um erro de digitação cria método novo em silêncio\n• O `@Override` transforma esse erro em aviso do compilador\n• `super(...)` vem sempre primeiro no construtor',
      codigoInicial: '// Herança em Java: extends e super\n// Escreva seu código aqui.\n',
      desafio: {
        enunciado: 'Escreva RoboMecanum extends Robo chamando super(...) no construtor e sobrescrevendo mover().',
        entrada: '',
        saidaEsperada: '',
        tokensJava: ['extends', 'super('],
      },
    },
    {
      id: 'm14-a5',
      titulo: 'Classes abstratas e interfaces',
      texto:
        'Na Nebula, a base abstrata era convenção: método que falha com `conferir` até a subclasse sobrescrever. Em Java, `abstract` impõe isso no compilador, e `interface` declara o contrato sem corpo.\n\n• Classe abstrata não é instanciada diretamente\n• Quem herda é obrigado a implementar o método abstrato\n• É o mesmo contrato do módulo 10, agora cobrado pelo compilador',
      codigoInicial: '// Classes abstratas e interfaces\n// Escreva seu código aqui.\n',
      desafio: {
        enunciado: 'Escreva uma classe abstract (com método abstract) em Java.',
        entrada: '',
        saidaEsperada: '',
        tokensJava: ['abstract'],
      },
    },
    {
      id: 'm14-a6',
      titulo: 'HashMap e int × Integer',
      texto:
        'O dicionário do módulo 05 vira `HashMap<String, Integer>`: `put` guarda, `get` lê, `containsKey` pergunta.\n\n• `int` é o número primitivo; `Integer` é o objeto que cabe no `<>`\n• Esquecer essa diferença é o erro clássico `ArrayList<int>`\n• Chave ausente devolve `nulo` no HashMap: cheque antes de usar',
      codigoInicial: '// HashMap e int × Integer\n// Escreva seu código aqui.\n',
      desafio: {
        enunciado: 'Crie um HashMap, guarde um valor com put e imprima lendo com get.',
        entrada: '',
        saidaEsperada: '',
        tokensJava: ['HashMap', '.put(', '.get('],
      },
    },
    {
      id: 'm14-a7',
      titulo: 'Exceções em Java: try/catch e throw',
      texto:
        'O `tentar/capturar` vira `try/catch`, e o `conferir` vira `if (!cond) throw new IllegalArgumentException("...");`.\n\n• Capturar `Exception` genérica “para não quebrar” é o `capturar` vazio do módulo 06 em Java\n• `throws` na assinatura avisa quem chama sobre o erro possível\n• A mensagem do `throw` é a mesma mensagem boa do validador robusto',
      codigoInicial: '// Exceções em Java: try/catch e throw\n// Escreva seu código aqui.\n',
      desafio: {
        enunciado: 'Escreva um try/catch em Java que lança (throw) quando um número é negativo e captura imprimindo a mensagem.',
        entrada: '',
        saidaEsperada: '',
        tokensJava: ['try', 'catch', 'throw'],
      },
    },
    {
      id: 'm14-a8',
      titulo: 'Vários arquivos e pacotes',
      texto:
        'Uma classe pública por arquivo, com o mesmo nome do arquivo: `Robo.java` mora em `Robo.java`. `package` organiza pastas e `import` traz o que está fora, como os `modulos/` da Nebula.\n\n• Nome trocado entre arquivo e classe pública não compila\n• O `import` é o `de modulos.x importar y` com outra grafia\n• Na FTC, cada subsistema vira um arquivo do projeto',
      codigoInicial: '// Vários arquivos e pacotes\n// Escreva seu código aqui.\n',
      desafio: {
        enunciado: 'Escreva o cabeçalho com package e um import em Java (uma linha de cada).',
        entrada: '',
        saidaEsperada: '',
        tokensJava: ['package ', 'import '],
      },
    },
    {
      id: 'm14-a9',
      titulo: 'Oficina: traduzir o Robo-objeto',
      texto:
        'Pegue a classe `Robo` do módulo 09 (em Nebula) e reescreva em Java puro no VS Code, conceito por conceito, com o glossário aberto.\n\n• Campos viram campos com tipo; métodos viram métodos com retorno\n• `texto()` vira `toString()`; `esse` vira `this`\n• Rode o mesmo roteiro e compare as saídas',
      codigoInicial: '// Oficina: traduzir o Robo-objeto\n// Escreva seu código aqui.\n',
      desafio: {
        enunciado: 'Oficina: traduza o Robo-objeto do módulo 09 para Java (class Robo com this no construtor).',
        entrada: '',
        saidaEsperada: '',
        tokensJava: ['class Robo', 'this.'],
      },
    },
    {
      id: 'm14-a10',
      titulo: 'Revisão espiral: estado em arquivo e HashMap',
      texto:
        'Revisão dupla: grave o estado da frota num arquivo e recarregue (API de arquivos em Java), e conte robôs por tipo com `HashMap`.\n\n• Serializar é transformar o objeto em texto, como o `Json.texto_de` da Nebula\n• O `HashMap` conta tipos sem variáveis separadas por classe\n• Fim da ponte: os próximos módulos aplicam tudo ao robô FTC de verdade',
      codigoInicial: '// Revisão espiral: estado em arquivo e HashMap\n// Escreva seu código aqui.\n',
      desafio: {
        enunciado: 'Revisão: conte robôs por tipo com HashMap (put) e imprima um total.',
        entrada: '',
        saidaEsperada: '',
        tokensJava: ['HashMap', '.put('],
      },
    },
  ],
  m15: [
    {
      id: 'm15-a1',
      titulo: 'O caminho oficial da FTC',
      texto:
        'A FTC programa em Java por dois degraus oficiais: **Blocks** (arrastar e soltar), **OnBot Java** (editor que roda no Robot Controller, teste rápido pelo Driver Station) e **Android Studio** (o projeto real, com SDK e configuração de hardware).\n\n• Robot Controller é o app que roda no robô; Driver Station é o controle do piloto\n• A Nebula foi o degrau zero desta trilha; aqui você sobe os degraus oficiais\n• OnBot serve para testar rápido; projeto de equipe mora no Android Studio',
      codigoInicial: '// O caminho oficial da FTC\n// Escreva seu código aqui.\n',
      desafio: null,
    },
    {
      id: 'm15-a2',
      titulo: 'Anatomia de um OpMode',
      texto:
        'Um programa de robô FTC é um **OpMode**: ou o ciclo de vida `init`, `init_loop`, `start`, `loop`, `stop` (herdando de `OpMode`), ou o fluxo linear do `LinearOpMode` com `runOpMode` e `waitForStart`.\n\n• `@TeleOp` marca o controlado pelo piloto; `@Autonomous` marca o autônomo (módulo 16)\n• É a herança do módulo 10 em ação: sua classe é subclasse de uma do SDK\n• O `loop()` roda centenas de vezes por segundo: ele é o programa inteiro repetido',
      codigoInicial: '// Anatomia de um OpMode\n// Escreva seu código aqui.\n',
      desafio: null,
    },
    {
      id: 'm15-a3',
      titulo: 'hardwareMap e configuração',
      texto:
        'O `hardwareMap` é o dicionário entre o código e o robô físico: `hardwareMap.get(DcMotor.class, "motorFrenteEsq")` busca o motor pelo nome da configuração.\n\n• Nome no código diferente do nome na configuração é o erro número um de bancada\n• `setDirection` corrige motor montado ao contrário; `setPower` vai de -1 a 1\n• Servo se comanda por posição, de 0 a 1',
      codigoInicial: '// hardwareMap e configuração\n// Escreva seu código aqui.\n',
      desafio: null,
    },
    {
      id: 'm15-a4',
      titulo: 'Gamepad: sticks, botões e deadzone',
      texto:
        'O controle do piloto entrega eixos e botões: o eixo Y do stick é invertido (para cima é valor negativo), e ruído perto do centro vira movimento fantasma sem **deadzone**.\n\n• Aplique a deadzone antes de comandar: abaixo do limiar, trate como zero\n• Ler botão é booleano, como tudo no módulo 02\n• O gamepad é lido todo ciclo do `loop()`: estado atual, não evento',
      codigoInicial: '// Gamepad: sticks, botões e deadzone\n// Escreva seu código aqui.\n',
      desafio: null,
    },
    {
      id: 'm15-a5',
      titulo: 'Tração mecanum: o vetor vira quatro potências',
      texto:
        'A roda mecanum anda de lado: frente, lateral e giro se somam em quatro potências (frente-esquerda, frente-direita, trás-esquerda, trás-direita).\n\n• Se qualquer potência passar de 1.0, normalize dividindo pelo maior valor\n• Sem normalizar, o robô anda torto em vez de diagonal\n• A matemática é pura e testável sem robô (aula 8)',
      codigoInicial: '// Tração mecanum: o vetor vira quatro potências\n// Escreva seu código aqui.\n',
      desafio: null,
    },
    {
      id: 'm15-a6',
      titulo: 'Telemetria ao vivo',
      texto:
        '`telemetry.addData("chave", valor)` prepara e `telemetry.update()` envia para a Driver Station: é o Diário de bordo do módulo 01, agora transmitido ao vivo.\n\n• Mostre potências, heading e estado dos subsistemas\n• Telemetria é sua janela para dentro do robô durante o teste\n• Atualizar é barato no ciclo certo; encher o loop de texto custa ciclo',
      codigoInicial: '// Telemetria ao vivo\n// Escreva seu código aqui.\n',
      desafio: null,
    },
    {
      id: 'm15-a7',
      titulo: 'O loop não pode bloquear',
      texto:
        'O `loop()` roda centenas de vezes por segundo. Um `while` ou um `sleep` dentro dele congela o robô inteiro, gamepad incluso.\n\n• Nada de esperar dentro do loop: leia, decida, comande, saia\n• Medir o tempo do ciclo mostra se o código está saudável\n• É o erro clássico de quem traz o hábito sequencial para dentro do ciclo',
      codigoInicial: '// O loop não pode bloquear\n// Escreva seu código aqui.\n',
      desafio: null,
    },
    {
      id: 'm15-a8',
      titulo: 'Separar lógica de hardware: MecanumMath',
      texto:
        'A matemática mecanum mora numa classe pura, `MecanumMath`, sem `DcMotor`: entrada (frente, lateral, giro), saída (quatro potências normalizadas).\n\n• Testável no VS Code sem robô, como as funções do módulo 04\n• O OpMode só traduz matemática para hardware\n• Separar assim é o que permite testar antes de ir para a bancada',
      codigoInicial: '// Separar lógica de hardware: MecanumMath\n// Escreva seu código aqui.\n',
      desafio: null,
    },
    {
      id: 'm15-a9',
      titulo: 'Oficina: TeleOp mecanum em passos',
      texto:
        'A oficina sobe um degrau de cada vez: (1) um motor pelo stick, (2) quatro motores, (3) mecanum com deadzone, (4) telemetria de potências e (5) botão de modo precisão que reduz a velocidade.\n\n• Cada passo roda no OnBot Java antes de ir para o projeto completo\n• A matemática fica na `MecanumMath` testada na aula 8\n• No fim, o mesmo OpMode roda no Android Studio',
      codigoInicial: '// Oficina: TeleOp mecanum em passos\n// Escreva seu código aqui.\n',
      desafio: null,
    },
    {
      id: 'm15-a10',
      titulo: 'Revisão espiral: o OpMode como subclasse',
      texto:
        'Revisão de herança aplicada: explique o que cada método sobrescrito do seu OpMode faz no ciclo de vida, e teste a `MecanumMath` com casos de borda.\n\n• Tudo zero, só giro e entrada máxima são os três casos obrigatórios\n• A normalização aparece quando alguma potência passaria de 1.0\n• Herança aqui não é exercício: é a estrutura do programa do robô',
      codigoInicial: '// Revisão espiral: o OpMode como subclasse\n// Escreva seu código aqui.\n',
      desafio: null,
    },
  ],
  m16: [
    {
      id: 'm16-a1',
      titulo: 'Autônomo por tempo (e por que é frágil)',
      texto:
        'O autônomo mais simples liga os motores por N segundos e desliga. Funciona na bancada e quebra no torneio: bateria fraca muda a velocidade, e o robô anda distâncias diferentes com o mesmo código.\n\n• Tempo não é posição: é palpite com cronômetro\n• Serve de ponto de partida e de contraexemplo\n• A correção é medir o mundo (encoders, IMU) em vez de torcer pelo relógio',
      codigoInicial: '// Autônomo por tempo (e por que é frágil)\n// Escreva seu código aqui.\n',
      desafio: null,
    },
    {
      id: 'm16-a2',
      titulo: 'Encoders: posição em ticks',
      texto:
        'Encoder conta voltas do motor: `getCurrentPosition` devolve ticks, e `RUN_TO_POSITION` manda o motor andar até um alvo em ticks.\n\n• Converter ticks para distância exige saber quantos ticks por polegada (ou por metro)\n• Ir até um alvo em ticks é repetir a mesma distância com qualquer bateria\n• Posição medida vence posição cronometrada',
      codigoInicial: '// Encoders: posição em ticks\n// Escreva seu código aqui.\n',
      desafio: null,
    },
    {
      id: 'm16-a3',
      titulo: 'IMU e ângulos: o salto entre 359° e 0°',
      texto:
        'A IMU mede a orientação (heading). Ângulos vivem num círculo: a diferença entre 359° e 0° é 1°, não 359°.\n\n• Normalizar o erro para o intervalo de -180° a 180° evita girar quase a volta inteira\n• Girar até um heading é controle de posição angular, como encoder no giro\n• Esquecer de normalizar é o erro que faz o robô dar a volta longa',
      codigoInicial: '// IMU e ângulos: o salto entre 359° e 0°\n// Escreva seu código aqui.\n',
      desafio: null,
    },
    {
      id: 'm16-a4',
      titulo: 'Controle proporcional (P) e introdução ao PID',
      texto:
        'Controle P: potência = ganho × erro, saturada entre -1 e 1. Perto do alvo, potência pequena; longe, potência cheia.\n\n• Ganho alto demais oscila em volta do alvo; baixo demais demora e erra no fim\n• I e D são só conceito aqui: integral acumula o erro passado, derivativo freia a aproximação\n• O `clamp` (limitar) faz parte do controle, não é detalhe',
      codigoInicial: '// Controle proporcional (P) e introdução ao PID\n// Escreva seu código aqui.\n',
      desafio: null,
    },
    {
      id: 'm16-a5',
      titulo: 'Máquinas de estado sem bloquear',
      texto:
        'O autônomo de verdade é uma máquina de estados: um `enum` com os estados (`ANDAR`, `GIRAR`, `ALINHAR`, `COLETAR`, `ESTACIONAR`) e um `switch` que roda todo ciclo do `loop()`.\n\n• Cada estado tem condição de saída e, de preferência, tempo limite\n• Nada de `while` esperando dentro do estado: o loop continua girando\n• É o padrão de código de autônomo mais usado em FTC',
      codigoInicial: '// Máquinas de estado sem bloquear\n// Escreva seu código aqui.\n',
      desafio: null,
    },
    {
      id: 'm16-a6',
      titulo: 'Sensores: distância, cor e toque',
      texto:
        'Sensores fecham o laço com o mundo: distância, cor e toque viram decisões por limiar.\n\n• Limiar se escolhe com medição na bancada, não no chute\n• Ruído pede média de leituras ou confirmação em dois ciclos\n• Calibrar é anotar os valores reais com o robô no cenário de prova',
      codigoInicial: '// Sensores: distância, cor e toque\n// Escreva seu código aqui.\n',
      desafio: null,
    },
    {
      id: 'm16-a7',
      titulo: 'Subsistemas como classes',
      texto:
        'O OOP do módulo 10 organiza o robô: `Drivetrain`, `Lift` e a classe `Robot` que guarda os subsistemas e os apresenta ao OpMode.\n\n• Cada subsistema expõe poucos métodos públicos (a API mínima da aula de encapsulamento)\n• O OpMode comanda subsistemas, não motores soltos\n• Acoplamento baixo: subsistema não conhece o OpMode',
      codigoInicial: '// Subsistemas como classes\n// Escreva seu código aqui.\n',
      desafio: null,
    },
    {
      id: 'm16-a8',
      titulo: 'Oficina: autônomo em camadas',
      texto:
        'A oficina constrói em camadas: (1) andar por tempo, (2) andar por encoder, (3) girar com IMU, (4) corrigir com controle P e (5) reescrever tudo como máquina de estados.\n\n• Cada camada troca um palpite por uma medição\n• A última camada organiza as anteriores em estados nomeados\n• O resultado é o esqueleto do autônomo completo',
      codigoInicial: '// Oficina: autônomo em camadas\n// Escreva seu código aqui.\n',
      desafio: null,
    },
    {
      id: 'm16-a9',
      titulo: 'Revisão espiral: ciclo lento e plano de rota',
      texto:
        'Revisão dupla de encerramento: meça o tempo de ciclo do `loop()` e discuta o que um ciclo lento faz com o controle P; depois, reaproveite o planejamento BFS do capstone de algoritmos (M12) para gerar a sequência de estados.\n\n• Controle P pensado para um ciclo rápido pode oscilar se o ciclo engrossa\n• A rota planejada vira a lista de estados do autônomo\n• É a trilha inteira se encontrando num projeto só',
      codigoInicial: '// Revisão espiral: ciclo lento e plano de rota\n// Escreva seu código aqui.\n',
      desafio: null,
    },
  ],
};
