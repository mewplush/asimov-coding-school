# Status do MVP

Atualizado em 12 dez 2026. Site no ar: https://mewplush.github.io/asimov-coding-school/

## O que está pronto

- App Vite + React + TypeScript, tema claro/escuro na paleta oficial
  (`#662d91`, branco, preto, `#e1d0f3`), logo oficial da Asimov no header,
  login, rodapé, favicon, manifest PWA e tags sociais.
- Login do aluno por **código de turma + apelido + senha** (e-mail sintético
  `sha256(codigo.apelido)@asimov.school`, sem dados pessoais) e do professor
  por e-mail real. Sem Supabase válido, roda em modo local (mock).
- Trilha de **16 módulos e 141 lições**: 112 lições de M01 a M12 com
  mini-desafio verificável no WASM (aulas + oficina guiada + revisão espiral
  por módulo), 29 lições de leitura em Java/FTC (M13 a M16, VS Code/JDK/robô).
  Cadeado sequencial por módulo e por lição, progresso sincronizado,
  conquistas (badges) sem ranking.
- Runner Nebula no browser: rustneb compilado para WebAssembly em Web Worker
  (timeout de 15s), stdlib embutida, campo de entrada e terminal integrado.
- Big Projects: salvar rascunho, enviar código e saída ao professor, feedback
  no painel. Zip de projeto (M08 em diante) via Storage na migration 0002.
- Painel do professor: turmas e código de convite, fase de cada aluno
  (com contagem de lições), envios recebidos com código e feedback avaliativo.
  Organização em abas: a visão geral da turma e **uma aba por aluno**, com
  estatísticas (módulos, lições, quizzes), progresso módulo a módulo com barra
  por lição e os Big Projects daquele aluno para avaliar sem rolar a lista toda.
- Deploy no GitHub Pages via Actions, com URL e chave publishable do Supabase
  nas Variables do repositório.

## Testes executados

| Teste | Resultado | Evidência |
|---|---|---|
| Currículo (`node scripts/teste-curriculo.mjs`) | PASSOU | Starters de módulos e lições rodam sem diagnósticos; toda solução de referência atinge a saída esperada; erro de sintaxe limpo e nomeado |
| Build de produção (`npm run build`) | PASSOU | `tsc` + Vite verdes, assets WASM no `dist` |
| CI (GitHub Pages) | PASSOU | Workflow de deploy verde, site responde 200 |
| E2E no navegador, modo local | PASSOU | Login de aluno, trilha, lição 1 do M01 (rodar, mini-desafio, concluir, avançar), desafio do módulo e Big Project |
| API Supabase: RPC `validar_codigo_turma` | PASSOU | Código inválido volta lista vazia, sem erro |
| API Supabase: bucket `projetos` e coluna `arquivo_url` | PASSOU | Bucket existe (sonda retorna `Object not found` dentro dele); migration 0002 aplicada após o fix `nome` para `name` |
| E2E no site real (após a 0003): professor, turma, aluno, lição, Big Project, feedback e zip | PASSOU | Professor criou a turma MVP Teste (ASIMOV-5H83NK); aluno concluiu a lição 1 do M01 e enviou o Big Project; professor avaliou com feedback e o aluno viu; zip de teste subiu pelo Storage e baixou pelo botão do painel (HTTP 200, 137 bytes) |
| Quiz com nota mínima (E2E aluno) | PASSOU | 1/3 acertos barrou com "Tentar de novo" e não salvou; 3/3 salvou e persistiu após reload |
| Upgrade pesado (E2E navegador, 12 dez 2026) | PASSOU | Hero com meta diária e relâmpago rodando (pergunta, contador, fim com bônus); dica 1/3 na lição; simulador `robo = "Kronos"` passo a passo; lacuna de prática do M08 salvando 5 XP; pilha simulada (P1 topo), diagrama instanciando RoboMecanum; portfólio com 2 projetos e destaque; professor com meta coletiva, resumo semanal gerado, rubrica/templates, validador de zip real (baixou, deszipou e rodou o app.neb do envio) e mapa de conceitos com 35 linhas |

## Bloqueio resolvido e pendência nova

Resolvido em 12 dez 2026: a migration 0003 foi rodada e o E2E de produção
passou de ponta a ponta (ver a tabela acima).

Rodadas e verificadas pela API em 12 dez 2026: 0004 (co-professor convidado
pelo dono, não convida terceiros e lê matrículas) e 0005 (coluna de tempo).

Rodadas e verificadas pela API em 12 dez 2026: 0006 (listagem de professores
da turma para dono e co-professor) e 0007 (coluna `meta_diaria_xp`, escrita e
leitura de eventos, upsert de SRS, histórico de versões e leitura de eventos
pelo professor). A 0009 (nota do Big Project) e a 0010 (fix do INSERT de
turmas, que voltava 403 no RETURNING) foram rodadas em 12 dez 2026.

## Contas de teste criadas durante o teste do MVP

- Professor: `mvp.teste@asimov.local`, apelido `prof_mvp` (criada em 12 dez 2026
  no teste do MVP, já usada no E2E completo).
- Aluno: apelido `aluno_mvp` na turma MVP Teste (código `ASIMOV-5H83NK`), com
  lição 1 do M01 concluída, Big Project avaliado e um envio M08 com zip de teste.
- Segundo professor de teste: `mvp.teste2@asimov.local`, apelido `prof_mvp2`
  (criado para validar o convite da 0004; apagar junto com os demais).
- Devem ser apagados depois que a turma real entrar (ver limpeza abaixo).

Limpeza pronta na migration **`0011_apagar_contas_mvp.sql`** (rode no SQL Editor quando quiser o banco limpo; apagar as contas apaga tudo em cascata: perfis, turma, matrículas, progresso e projetos):

```sql
delete from auth.users where email in ('mvp.teste@asimov.local', 'mvp.teste2@asimov.local');
delete from auth.users where id in (select id from public.perfis where apelido = 'aluno_mvp');
delete from public.turmas where nome = 'MVP Teste';
```

O aluno de teste usa e-mail sintético `@asimov.school` (não legível), por isso a segunda linha resolve pelo apelido. Se preferir pela interface: Authentication > Users e apagar os três usuários de teste por lá.
O zip de teste fica no bucket `projetos` (pasta do aluno de teste) e pode ser
apagado em Storage junto.

## Próxima fase: piloto com turma real

1. Rodar a 0004, testar o convite de co-professor e limpar as contas de teste.
2. Cadastrar o professor real, criar a turma piloto e liberar o código.
3. Acompanhar por algumas semanas no painel: lições concluídas, gargalos
   por módulo e feedbacks dos Big Projects.
4. Coletar feedback dos alunos sobre dificuldade das lições e do editor.

## Melhorias já aplicadas nesta rodada

- Banner de erro de sessão: falha ao carregar o perfil não fica mais silenciosa.
- Fix da corrida no cadastro: o perfil é recarregado logo após signUp/login
  (antes a primeira tela pós-cadastro podia cair no login até o reload).
- Quiz de fechamento por módulo: 6 perguntas com feedback imediato (estilo
  Khan Academy), progresso salvo como `modulo-quiz`.
- Streak de dias seguidos no hero (estilo Duolingo) a partir das datas de
  progresso, e certificado de conclusão quando a trilha inteira fecha.
- Painel do professor: busca de aluno, exportar CSV da turma e convite de
  co-professor por e-mail (requer a migration 0004).
- Redesign editorial completo (referências Duolingo, Khan Academy,
  freeCodeCamp e Brilliant): fonte Nunito em tudo, botões sólidos com
  sombra de pressão, ícones SVG próprios no lugar dos emojis da interface,
  login dividido com ilustração do robô e anel de progresso no hero.
- Quiz com nota mínima (dois terços para salvar, com tentar de novo) e botão
  Revisão relâmpago no dashboard sorteando uma lição já concluída.
- Textos das 67 lições expandidos (conceito, anatomia, exemplo comentado do
  código inicial e armadilhas comuns), incluindo a explicação de `falar()`
  logo na primeira lição, antes do mini-desafio cobrar o comando.
- Direção PacificSec (pacificsec.com): hero em bloco roxo cheio sangrando
  nas bordas, títulos extra-bold em Nunito, kickers mono com
  bolinha, réguas finas entre seções, grade blueprint no painel do login e
  splash de abertura com logo e percentual mono uma vez por sessão.
- Editor das lições em estilo IDE escura (referência Replit): barra de abas
  com `app.neb`, sintaxe Nebula colorida em Cascadia Code, gutter com linha
  ativa, botão Rodar no topo do editor e painel Console com Limpar.
  Autocomplete com as 101 funções embutidas e snippets, hover com
  documentação, lint ao vivo com painel Problems clicável, formatar via
  `neb fmt` no WASM e zoom de fonte (A- e A+).
- Layout da lição em duas colunas: explicação e mini-desafio à esquerda
  (fixos e roláveis), IDE à direita com entrada e console lado a lado sob
  o editor; empilha em telas estreitas.
- Splash só com o triângulo da Asimov (recorte transparente, sem o quadrado
  nem o wordmark), branco suavizado no tema claro e robozinho fofinho no
  login (estrela na antena, bochechas e coração na barriga).
- Mascote adaptativo estilo "dots" (formas simples com olhinhos, sem copiar
  mascotes de referência): aba Meu pet para customizar forma, cor, acessório
  e nome, com persistência no perfil (`avatar` jsonb). O pet reage no login
  (sonolento), no dashboard (feliz com streak), nos desafios (pensando, ops
  ao errar, celebrando ao passar) e no quiz; olhos acompanham o cursor no
  login, no dashboard e na customização. Expressões só nos olhos, sem
  boca, no vocabulário de emoticons de traço (arcos, asteriscos, TT).
- XP e níveis derivados do progresso (lição 10, quiz 20, módulo 50, projeto
  enviado 50), formas/cores/acessórios do pet desbloqueáveis por XP ou por
  módulo concluído, e revisão espaçada de verdade: fila de lições vencidas
  (2+ dias desde a conclusão) no lugar do sorteio aleatório quando há pendentes.
- Prática com correção imediata: autosave de rascunho neste aparelho,
  autograder de Big Project com cenários de entrada/saída no WASM e
  exercício de prever a saída por módulo (15 XP, correto na primeira salva).
- Insights do professor: mapa da turma (aluno x módulo por status), alerta de
  aluno parado há 5+ dias e tempo por lição registrado no progresso
  (migration 0005), visível no detalhe de cada aluno.
- Continuar de onde parou no hero, validador local de zip (confere o
  `app.neb` antes do envio, com JSZip sob demanda), instalação PWA quando
  o navegador oferece, skip-link de acessibilidade, Escape sai do editor e
  barra de progresso de leitura no topo da lição.
- Fundação: CI roda a suíte do currículo a cada push e a IDE do editor é
  carregada sob demanda (code-split), deixando o boot inicial leve.
- Ícones de tema sol/lua minimalistas em SVG na cor da marca (roxo no claro,
  lavanda no escuro), no lugar dos emojis do botão de tema.
- Upgrade pesado em 4 blocos (plano por fases, referências freeCodeCamp,
  Khan, Duolingo, Codecademy, Exercism, CS50, Brilliant e Code.org):
  telemetria de aprendizagem local + Supabase (migration 0007), taxonomia de
  erros e dicas progressivas em 3 níveis com custo de XP, prática rápida por
  módulo (lacuna, corrigir o bug, ordenar linhas: 5 XP cada), diagnóstico
  rápido que pula lições provadas, mastery por conceito, SRS com intervalos
  1/3/7/16 dias, meta diária de XP, reparo semanal de streak e desafio
  relâmpago de 60s; visualizações (bubble sort animado, BFS na arena, pilha
  vs fila, diagrama de classes/objetos) e simulador de variáveis passo a
  passo nas lições simples; professor com fila de intervenção, mapa de
  conceitos por aluno, resumo semanal copiável, CSV completo, rubrica,
  templates de feedback, validador de zip no navegador (deszipa, roda os
  cenários do autograder) e histórico de versões; portfólio do aluno com
  destaques e impressão; service worker PWA com cache do shell e do WASM,
  foco visível reforçado, alvos de toque de 44px e smoke de build no CI.
- Aba **Avaliações** do aluno: lista única de cartões, um por Big Project, cada
  um com o próprio status (rascunho, aguardando avaliação ou avaliado), linha
  do tempo do envio, feedback em destaque quando avaliado, código na versão
  atual (já com correções do professor), filtros por status com contadores e
  bolinha de não lidas no header. O professor pode
  **editar o código do aluno** no cartão de envio e salvar a correção (fica
  no banco, entra no histórico como `correcao_professor` e o aluno a vê na
  aba). Verificado ponta a ponta com a conta de teste.
- **Leaderboard** (migration 0008): Top Global e Top Semanal (7 dias) por RPC
  agregadora que devolve só apelido, turma, XP e pet; pódio top 3 com
  medalhas, lista completa, sua posição global/semanal, escopo todas as
  turmas ou a sua turma e XP local de reserva enquanto a migration não roda.
  Ranks da trilha em 20 níveis (Iniciante a Lendário, 3600 XP) e os oito
  finais coloridos nos temas claro e escuro (Mestre violeta, Expert teal,
  Elite vermelho, Gênio azul,
  Super verde, Campeão laranja, Supremo em gradiente, Lendário em gradiente
  amarelo e branco com brilho no escuro e dourado profundo no claro).
- Currículo novo de 16 módulos (arquivo `curriculum.zip` do usuário):
  fases Fundamentos (M01-06), Ambiente real (M07-12, VS Code com zip desde o
  M07 e arquivos/JSON/regex no M08), Ponte Java (M13-14, sem conceito novo)
  e FTC (M15-16). Cada módulo: aulas, oficina guiada, Big Project com
  critérios `[auto]` do validador que destravam o próximo módulo e `[prof]`
  assíncronos, e revisão espiral do M02 em diante. Quiz e Big Project só
  aparecem depois de terminar as lições; mini-desafios exigem a construção
  que o enunciado pede; starters vazios exceto a lição 1 do M01.
- Landing pública sem a barra do app: página inicial explicando o site
  (trilha, Big Projects, pet/ranks/Leaderboard e a ponte Nebula para Java)
  com botões Começar (cadastro) e Já tenho conta (login), e o header some
  enquanto deslogado.
- Sprint dos testers (7 itens): nota de 0 a 10 no Big Project com selo na aba
  Avaliações (migration 0009), onboarding de primeira vez em 3 telas, botão
  Reportar problema no rodapé abrindo e-mail com o contexto da sessão,
  comemoração de rank up com o pet, certificado imprimível por módulo
  concluído, smoke E2E com Playwright no CI (job e2e em modo local) e
  simulador passo a passo estendido para se/senao, enquanto e para cada.
- Pets expandidos: sonolento de olhos fechados com Zzz e respiração suave
  (sem seguir o mouse enquanto dorme), acordar em estágios ao digitar
  (normal olhando em volta, depois feliz, com pulinho) no login e no editor, formas Losango (rank Inventor),
  Raio (Mestre) e Coração (Super), cores Rosa, Azul, Verde, Laranja e
  Dourado destravadas por rank, acessórios Fones (Construtor) e Coroa
  (Lendário) e pulinhos de comemoração no humor celebrando, com cara de
  incomodado quando o código do aluno erra, piscadinhas aleatórias em todos
  os pets, alternância feliz/normal com pulinho na landing e pulinho ao
  tocar no pet da personalização.
- Resposta à revisão (lote 2): quizzes de 6 perguntas por módulo e práticas
  rápidas com 4 itens nos módulos Nebula, caixinha "Em Java, seria assim" nas
  lições de M01 a M06 (mesma ideia, outra grafia), botão "Preciso de ajuda"
  com reflexo na fila de intervenção, mapa das lições que mais travam a
  turma, árvore do zip e rubrica por módulo no painel do professor, alerta
  de código idêntico entre alunos, simulador de controle P no M16, barra de
  símbolos no editor para telas de toque, glossário pesquisável extraído
  para componente próprio, roteamento por hash com links diretos corrigido
  (a primeira tela não sobrescreve mais o hash da abertura), toast de
  atualização do PWA (a versão nova espera o aluno decidir) e ícones PWA
  192/512 com variante maskable.
- Lote 3 (ajustes pedidos direto do uso): mini-desafio acima da IDE com o
  botão Verificar junto, toda abertura de lição nasce no topo (título
  primeiro, sem herdar o scroll), quiz vira o último item da lista de
  lições do módulo (tela só com a pergunta, acerto anima e avança sozinho,
  erro treme e mostra a explicação), prever a saída e a prática rápida
  também saíram da lateral para a lista de lições com telas próprias,
  dashboard (cabeçalho, cartões de turma, sidebar de alunos, KPIs, cartões
  de seção e botões agrupados sem espalhar), exemplos trabalhados de volta
  às 50 lições cujo texto prometia um (caixa "Exemplo do módulo", validada
  no WASM), revisita a lição concluída abre com o código da conclusão e o
  desafio já cumprido (nada de perda aparente de progresso), módulo só
  conta como concluído com todas as lições (registros legados de antes do
  portão anti-bypass são higienizados ao carregar), professor explorando
  lições salva o progresso neste navegador com aviso na tela, e senha
  mínima de 6 caracteres validada no app (o Supabase rejeitava com erro
  em inglês as senhas de 4 e 5 aceitas pela validação antiga).

- Central de entregas do professor (estilo Classroom): a visão geral mostra
  só as 8 entregas mais recentes em linhas compactas, a página de entregas
  lista todas com filtros por status e busca, e o código/rubrica/feedback
  completo só abre na página da entrega (também a partir do detalhe do
  aluno, que virou linhas clicáveis). Botão "Apagar turma" visível só para
  o dono, com confirmação; matrículas caem em cascata (policy e FKs já
  existiam na migration 0001, sem migration nova).
- Enviar o Big Project passou a liberar a conclusão do módulo na hora
  (aluno não fica esperando o professor; a avaliação vira revisão
  assíncrona na central de entregas). Migration 0012 apaga as contas de
  QA (rodar no SQL Editor).
- No detalhe do aluno, "Mapa de conceitos" e "Módulos e lições" viraram
  seções expansíveis (details fechados por padrão, abre/fecha independente).
- Big Projects avaliados mostram quem avaliou e o horário: o app agora
  grava `avaliado_por` (coluna que já existia na 0001) ao avaliar e exibe
  "Avaliado por {apelido} em {data e hora}" no painel; na aba Avaliações
  do aluno o selo ganhou o horário (o nome não resolve para o aluno por
  causa do RLS de perfis).

- Erro de comparação texto × número agora ensina a conversão: o runtime
  (nebrt/WASM e PyNeb) nomeia os dois tipos e sugere `inteiro(...)`/`real(...)`
  quando um lado é texto, e a Oficina do M02 ganhou aviso no texto e exemplo
  trabalhado com `inteiro(entrada())`. `inteiro()`/`número()` recebendo nulo
  (entrada esgotada) também nomeiam a causa e apontam o campo Entrada.
  Índice fora da faixa agora diz o índice pedido e quantos itens há (lista
  e texto), chave ausente nomeia a chave, nome não definido sugere declarar,
  resto/operações com lista inteira dentro de `para cada` sugerem operar
  sobre a variável do laço, e a lição do `para cada` (M03 a5/a6) ganhou
  explicação explícita de que a variável do laço é um item extraído por vez.
  Erro de sintaxe por dois valores colados sem operador/vírgula também
  nomeia o problema em vez de só dizer “esperava-se ')'”. Módulo 04
  (Funções) reescrito por inteiro: cada lição agora abre com a ideia em
  linguagem simples, separa declarar de chamar, anotações só na declaração
  (o `inteiro(2026)` do print virou exemplo explícito do que não fazer) e
  exemplos trabalhados novos nas 11 lições, validados no WASM.

## Melhorias sugeridas (priorizadas)

- **P1 Convite de co-professor ponta a ponta**: após rodar a 0004, testar com
  uma segunda conta de professor (convite, listagem, leitura e download de zip).
- **P1 CI com testes**: rodar `scripts/teste-curriculo.mjs` e um smoke de build
  a cada push, além do deploy atual.
- **P1 Avatar cosmético do robô**: a coluna `avatar` (jsonb) já existe no schema;
  desbloquear acessórios com conquistas/XP.
- **P2 Validador de zip**: Edge Function deszipa o projeto, confere o `app.neb`
  e roda uma saída esperada, marcando o envio no painel. Hoje o zip é só anexo.
- **P2 Painel do professor**: exportar CSV da turma, buscar aluno, detalhe de
  progresso por lição e selo de "feedback novo" para o aluno.
- **P2 Teste de zip ponta a ponta**: exercitar o upload real (M08+) com arquivo
  de verdade; bucket e policies já foram conferidos por API.
- **P3 Acessibilidade**: auditoria Lighthouse, navegação por teclado no editor
  e revisão de contraste do tema claro.
- **P3 PWA**: ícone e manifest prontos; falta só o prompt de instalação.
- **P3 Governança**: transferir o repo para a org `Asimovldn` (aguarda admin da
  org) e rotacionar a antiga chave secreta `sb_secret_` que já apareceu num
  `.env.local`; o frontend usa só a publishable (o app ignora `sb_secret_`).

## Convenções de texto

Textos do app e dos documentos: sem travessão. Usar dois-pontos, ponto médio
ou vírgula no lugar.
