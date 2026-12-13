# Revisão da trilha: o que mudou e o que falta confirmar

## O que mudou

1. **Java no fim da trilha de conceitos, em português até o último conceito.**
   Algoritmos (M11) e estruturas/grafos (M12) ficam em **Nebula**; a ponte para Java
   vem depois (M13–M14), seguida pelos módulos de FTC (M15–M16), que já são em Java.
   O capstone de grafos reutiliza a hierarquia `Robo` dos módulos 09–10.
2. **A ponte não ensina conceito novo.** O módulo 12 antigo foi dividido em Java I (M13) e
   Java II (M14). A primeira aula é uma **galeria de erros só de leitura** (regra 2 da trilha),
   a segunda é **ler Java lado a lado** com programas que o aluno já escreveu, e a moldura
   `class Main { public static void main(...) }` é apresentada como o *ponto de entrada*
   (o `app.neb` do Java), com `static`/`public`/`String[] args` explicados só quando necessários.
   Para o tipo obrigatório não ser novidade, o M04 ganhou uma lição de **tipos anotados**
   (variáveis, parâmetros, retorno); `private`, `abstract` e `try/catch` são apresentados
   como o mecanismo real do que a Nebula já fazia por convenção.
3. **Conteúdo FTC de verdade**: módulos 15 (TeleOp: OpMode, `hardwareMap`, gamepad,
   mecanum, telemetria, loop não bloqueante) e 16 (autônomo: encoders, IMU, controle P/PID,
   máquinas de estado, subsistemas). O OnBot Java → Android Studio foi para o
   módulo 15. Git básico entrou no módulo 07.
4. **Ciclo M08/M09 desfeito**: a transição para o VS Code (agora módulo 07) vem
   antes de classes e OOP, e tem Big Project novo (Kit de ferramentas do
   time) em vez de reentrega.
5. **Promessas do mapa agora têm aula**: regex e arquivos (módulo 08),
   programação dinâmica (módulo 12). A persistência em JSON foi dividida: M05 faz a
   ida e volta em texto (sem arquivo); M08 grava em disco.
6. **Densidade e ordem**: "valores que agem como falso" foi para o M03 (depois de
   listas); tuplas/retorno múltiplo foi para o M04 (depois de funções);
   curto-circuito e "fatiar" viraram lições próprias; recursão tem um primeiro
   contato no M04 e fica a fundo no M11; M05 perdeu módulos próprios e JSON em
   arquivo; M04 ganhou trilha extra opcional (variádicos, funções como valores);
   M11 trocou quicksort por leitura opcional.
7. **Avaliação**: critérios marcados `[auto]`/`[prof]`; desbloqueio por validador, revisão
   do professor assíncrona; **revisão espiral** em todo módulo a partir do 02.
8. **Pequenas correções**: "traçao" → "tração", "nós e_next" → "nós e `next`";
   tabela de tradução do glossário separada em Nebula/Java/FTC com colunas
   corretas; afirmações de comparação com outras trilhas deixaram de citar
   números que não foram reverificados.

## Pendências para a equipe do curso (não inventei estas partes)

- **Stdlib de arquivos e regex da Nebula (M08):** os nomes exatos das funções
  não aparecem no material original; as aulas descrevem conceitos e pedem
  confirmação na referência.
- **Arquivos de apoio no editor web:** o original sugeria `modulos/` desde o M04/M05.
  Assumi que o editor web aceita um arquivo só, então o M04 usa seções
  e a separação em arquivos acontece no M07.
- **Validador Java (M13–M16):** assumi zip de projeto Java com `Main.java` na raiz, JDK no
  servidor e comparação de saída. Para M15–M16, a validação `[auto]` assume testes
  sobre classes puras (`MecanumMath`, `PController`, simulador); é preciso criar o
  simulador de robô e as classes de teste.
- **`.git/` dentro do zip:** o professor revisa o histórico; confirmar se o validador ignora a pasta.
- **SDK da FTC:** nomes e versões dos métodos devem ser conferidos com a
  documentação da temporada corrente.
- **Script de verificação:** `scripts/teste-curriculo.mjs` não fazia parte do pacote
  recebido e cobria só M01–M11 com a numeração antiga. Precisa ser atualizado para
  a nova ordem (M07–M08 novos; classes/OOP em M09–M10; algoritmos e grafos em M11–M12) e estendido para Java (M13–M16).
- **Quizzes e revisão espiral:** as perguntas em si ainda precisam ser escritas.
