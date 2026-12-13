// Smoke E2E (modo local, sem Supabase): login de aluno, trilha, lição com
// editor real (WASM), mini-desafio e conclusão. Rode com o preview no ar:
//   npm run build   (sem VITE_SUPABASE_* para cair no modo local)
//   npm run preview -- --port 4173 --host 127.0.0.1
//   node tests/e2e/smoke.mjs
import { chromium } from 'playwright';

const BASE = process.env.E2E_BASE_URL ?? 'http://127.0.0.1:4173/';

function afirmar(condicao, mensagem) {
  if (!condicao) throw new Error(`E2E FALHOU: ${mensagem}`);
  console.log(`PASS ${mensagem}`);
}

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(30000);
  await page.goto(BASE, { waitUntil: 'domcontentloaded' });

  // Landing pública: sem barra de app; "Começar" leva ao cadastro
  afirmar((await page.locator('header.topo').count()) === 0, 'landing abre sem a barra do app');
  await page.getByRole('button', { name: /Começar/ }).click();
  await page.waitForSelector('#codigo');

  // Login de aluno em modo local
  await page.fill('#codigo', 'TURMA-SMOKE');
  await page.fill('#apelido', 'smoke_tester');
  await page.fill('#senha', '1234');
  await page.click('form button[type="submit"]');
  await page.getByText('smoke_tester', { exact: false }).first().waitFor();
  afirmar(true, 'login de aluno (modo local) cai no hero da trilha');

  // Onboarding de primeira vez, se aparecer: pula
  const pular = page.getByRole('button', { name: 'Pular' });
  if (await pular.isVisible().catch(() => false)) {
    await pular.click();
    afirmar(true, 'onboarding de primeira vez dispensado pelo Pular');
  }

  // Abre o M01 e a primeira lição
  await page.getByRole('button', { name: /Primeiros programas/ }).first().click();
  await page.getByRole('heading', { name: 'Lições do módulo' }).waitFor();
  afirmar(true, 'módulo M01 abre com a lista de lições');
  await page.locator('.licao-item:not([disabled])').first().click();
  await page.locator('.cm-editor').waitFor();
  afirmar(true, 'editor da lição carrega (chunk lazy)');

  // Roda o código inicial no WASM pelo botão do topo do editor (com nova tentativa se o worker demorar)
  let rodou = false;
  for (let tentativa = 1; tentativa <= 3 && !rodou; tentativa++) {
    await page.locator('.btn-rodar-topo').click();
    try {
      await page.locator('.ide-console pre', { hasText: 'Kronos pronto para a arena' }).waitFor({ timeout: 35000 });
      rodou = true;
    } catch {
      // worker ainda acordando no CI: tenta de novo
    }
  }
  afirmar(rodou, 'código roda no WASM e imprime a saída esperada');

  // Mini-desafio e conclusão avançam para a próxima lição
  await page.getByRole('button', { name: /Verificar mini-desafio/ }).click();
  await page.getByText('Desafio cumprido').waitFor();
  afirmar(true, 'mini-desafio verificado');
  await page.getByRole('button', { name: /Concluir/ }).first().click();
  await page.getByText(/Lição 2 de/).waitFor();
  afirmar(true, 'concluir avança para a próxima lição');

  console.log('\nSMOKE E2E PASSOU');
} finally {
  await browser.close();
}
