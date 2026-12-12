# Glossário

Termos usados no curso (PT-BR) e seus equivalentes na linguagem.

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
| ponto de entrada | **`app.neb`** | Arquivo que o validador roda (fallback silencioso: `main.neb`) |
| lista Java | `ArrayList<T>` | Equivalente no módulo 12 |
| dicionário Java | `HashMap<K,V>` | Equivalente no módulo 12 |

## Tradução rápida Nebula → Java (módulo 12)

| Nebula (ponte) | Java (FTC) |
|---|---|
| `falar(x)` | `System.out.println(x);` |
| `declarar n: inteiro = 0` | `int n = 0;` |
| `se cond entao ... fim` | `if (cond) { ... }` |
| `enquanto cond faca ... fim` | `while (cond) { ... }` |
| `para cada x em lista faca` | `for (Tipo x : lista) { ... }` |
| `funcao dobro usando (x: inteiro) -> inteiro` | `static int dobro(int x) { ... }` |
| `esse` | `this` |
| `texto(s)` | `String.valueOf(s)` / `s.toString()` |
| dicionário | `{chave: valor}` | Chaves texto nos exemplos do curso |
| lista | `[1, 2, 3]` | Índices começam em 0 |
| texto (string) | `"..."` | Interpolação: `"${expressao}"` |
| nulo | `nulo` | Ausência de valor (`variavel_ambiente` sem a variável, `fatiar` fora...) |
| booleano | `verdadeiro` / `falso` | |
