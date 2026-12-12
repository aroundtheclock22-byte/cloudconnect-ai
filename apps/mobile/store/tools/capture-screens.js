// Captures raw app screens from the web preview (run preview-server.js first).
// Usage: node store/tools/capture-screens.js [baseUrl]
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const base = process.argv[2] ?? 'http://localhost:8790';
const outDir = path.resolve(__dirname, '../screenshots/raw');
const devices = {
  ios: { width: 440, height: 956, deviceScaleFactor: 3 },      // 1320x2868 — App Store 6.9" iPhone
  android: { width: 360, height: 800, deviceScaleFactor: 3 },  // 1080x2400 — Google Play phone
};

async function shoot(browser, name, vp, scheme) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: vp.deviceScaleFactor, colorScheme: scheme, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  const dir = path.join(outDir, `${name}-${scheme}`);
  fs.mkdirSync(dir, { recursive: true });
  const snap = async (file) => { await page.waitForTimeout(700); await page.screenshot({ path: path.join(dir, `${file}.png`) }); console.log(name, scheme, file); };
  const vis = (text) => page.getByText(text, { exact: false }).filter({ visible: true }).last();
  const tab = (label) => page.getByRole('tab', { name: label }).or(page.getByRole('button', { name: label })).or(page.getByText(label, { exact: true })).last().click();

  await page.goto(base);
  await page.getByPlaceholder('Work email').waitFor();
  await snap('0-login');
  await page.getByPlaceholder('Work email').fill('avery@northwind.example');
  await page.getByPlaceholder('Password').fill('••••••••••');
  await page.getByText('Sign in', { exact: true }).click();
  await vis('Olivia Park').waitFor();
  await snap('1-recents');
  await tab('Messages'); await vis('Sales team').waitFor(); await snap('2b-messages');
  await vis('Olivia Park').click(); await vis('Looking forward').waitFor(); await snap('2-thread');
  await page.getByRole('button').first().click().catch(() => undefined);
  await tab('Voicemail'); await vis('AI summary').waitFor(); await snap('3-voicemail');
  await tab('Contacts'); await vis('Sophia Nguyen').waitFor(); await snap('4-contacts');
  await tab('Keypad');
  for (const d of '8454479837') await page.getByText(d, { exact: true }).filter({ visible: true }).first().click();
  await snap('5-keypad');
  await page.getByLabel('Settings').filter({ visible: true }).last().click({ force: true }); await vis('Delete account').waitFor(); await snap('6-settings');
  await ctx.close();
}

(async () => {
  const browser = await chromium.launch();
  for (const [name, vp] of Object.entries(devices)) for (const scheme of ['light', 'dark']) await shoot(browser, name, vp, scheme);
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
