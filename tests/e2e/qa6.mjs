import { chromium } from 'playwright';
const browser = await chromium.launch();
const page = await browser.newPage();
page.setDefaultTimeout(30000);
await page.goto('http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded' });
await page.getByRole('button', { name: /Já tenho conta/ }).click();
await page.fill('#codigo', 'ASIMOV-5H83NK');
await page.fill('#apelido', 'aluno_mvp');
await page.fill('#senha', 'mvp1234');
await page.click('form button[type="submit"]');
await page.getByText('SUA TRILHA').waitFor();
const pular = page.getByRole('button', { name: 'Pular' });
if (await pular.isVisible().catch(() => false)) await pular.click();
await page.getByRole('button', { name: /Meu pet/ }).first().click();
await page.getByText('Seu pet, seu estilo').waitFor();
await page.getByRole('button', { name: 'pensando' }).click();
await page.waitForTimeout(500);
const info = await page.evaluate(() => {
  const svg = document.querySelector('.pet-preview svg');
  if (!svg) return 'sem svg';
  return {
    olhosParaCima: svg.innerHTML.includes('x="41"') && svg.innerHTML.includes('y="76"'),
    faiscas: svg.innerHTML.includes('cx="90"'),
    semLagrima: !svg.innerHTML.includes('cy="99"'),
  };
});
await page.locator('.pet-preview').screenshot({ path: 'C:/Users/Pc-Ryzen3/AppData/Local/Temp/opencode/qa-pensando.png' });
console.log(JSON.stringify(info));
await browser.close();
