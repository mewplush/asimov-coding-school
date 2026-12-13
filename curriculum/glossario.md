# Glossário

Termos usados no curso (PT-BR) e seus equivalentes na linguagem.

## Termos da Nebula

| Termo no curso | Em Nebula | Notas |
|---|---|---|
| falar / mostrar | `falar(...)` | Imprime e quebra a linha |
| declarar variável | `declarar nome = valor` | |
| se / senão | `se cond entao ... senao ... fim` | `então` com acento também vale |
| enquanto | `enquanto cond faca ... fim` | `faça` com acento também vale |
| para cada | `para cada x em lista faca` | |
| função | `funcao nome usando (args)` | `função` com acento também vale |
| retornar | `retornar valor` | |
| parar de loop | `parar` | |
| pular iteração | `continuar` | |
| tentar / capturar | `tentar ... capturar erro` | `erro.mensagem`, `erro.tipo`, `erro.linha` |
| conferir (assert) | `conferir cond usando "Tipo" detalhes "..."` | |
| importar módulo | `de <modulo> importar <nomes>` | Forma antiga `importar X de modulo` também é aceita |
| classe / construtor | `classe Nome` / `construtor(esse, ...)` | Métodos estão dentro da classe |
| este objeto | `esse` | Implícito nos métodos |
| herança | `classe B extende A` | |
| lista | `[1, 2, 3]` | Índices começam em 0 |
| dicionário | `{chave: valor}` | Chaves texto nos exemplos do curso |
| texto (string) | `"..."` | Interpolação: `"${expressao}"` |
| nulo | `nulo` | Ausência de valor |
| booleano | `verdadeiro` / `falso` | |
| ponto de entrada | **`app.neb`** | Arquivo que o validador roda (fallback silencioso: `main.neb`) |

## Tradução rápida Nebula → Java (módulos 13 e 14)

| Nebula | Java (FTC) |
|---|---|
| ponto de entrada `app.neb` | `class Main { public static void main(String[] args) { ... } }` (a "moldura") |
| `falar(x)` | `System.out.println(x);` |
| `declarar n: inteiro = 0` (anotação do M04, agora obrigatória) | `int n = 0;` |
| `declarar r: real = 1.5` | `double r = 1.5;` |
| `declarar t: texto = "oi"` | `String t = "oi";` |
| `verdadeiro` / `falso` | `true` / `false` |
| `nulo` | `null` |
| `e` / `ou` / `nao` | `&&` / `\|\|` / `!` |
| `se cond entao ... fim` | `if (cond) { ... }` |
| `enquanto cond faca ... fim` | `while (cond) { ... }` |
| `para cada x em lista faca` | `for (Tipo x : lista) { ... }` |
| `faixa(0, 10)` | `for (int i = 0; i < 10; i++)` |
| `funcao dobro usando (x: inteiro) -> inteiro` | `static int dobro(int x) { ... }` |
| `retornar valor` | `return valor;` |
| `[1, 2, 3]` | `ArrayList<Integer>` (M13); `int[] a = {1, 2, 3};` se o tamanho for fixo (M14) |
| `{chave: valor}` | `HashMap<String, Integer>` |
| `tamanho(lista)` | `a.length` (array) / `lista.size()` |
| `tentar ... capturar erro` | `try { ... } catch (Exception e) { ... }` |
| `conferir cond usando "Erro de Valor" ...` | `if (!cond) throw new IllegalArgumentException("...");` |
| `esse.__interno` (convenção) | `private` (imposto pelo compilador) |
| `classe Robo` | `class Robo { ... }` |
| `construtor(esse, x)` | `Robo(int x) { this.x = x; }` |
| `esse` | `this` |
| `classe B extende A` | `class B extends A` |
| método abstrato por convenção | `abstract` / `interface` |
| `texto(s)` / método `texto` | `String.valueOf(s)` / `toString()` |
| `de modulos.x importar y` | `import pacote.Y;` |

## Termos da FTC (módulos 15 e 16)

| Termo | O que é |
|---|---|
| **OpMode** | Programa do robô; `TeleOp` (controlado) ou `Autonomous` |
| **`OpMode` / `LinearOpMode`** | Duas bases de OpMode: ciclo `init/loop` ou fluxo linear com `runOpMode` |
| **Robot Controller / Driver Station** | O app no celular/controlador do robô e o app no controle do piloto |
| **OnBot Java** | Editor Java que roda no próprio Robot Controller (teste rápido) |
| **Android Studio** | Projeto Java completo com o SDK da FTC (OpMode "real") |
| **`hardwareMap`** | Dicionário de hardware configurado (motores, servos, sensores) |
| **Mecanum** | Roda omnidirecional; permite andar de lado |
| **Deadzone** | Zona morta do stick onde a entrada é ignorada |
| **Encoder / ticks** | Sensor de posição do motor; unidade de contagem |
| **IMU / heading** | Sensor de orientação; ângulo em que o robô aponta |
| **P / PID** | Controle proporcional (/ + integral + derivativo) |
| **Máquina de estados** | Padrão de código com estados e transições, sem bloquear o `loop()` |
| **Subsistema** | Classe que encapsula uma parte do robô (tração, elevador...) |
