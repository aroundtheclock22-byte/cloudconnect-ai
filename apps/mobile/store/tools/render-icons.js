// Renders every icon/graphic the stores and the build need. Usage: node store/tools/render-icons.js
const path = require('path');
const { chromium } = require('playwright');
const { mark, GRADIENT, svg } = require('./brand');

const root = path.resolve(__dirname, '../..');
const out = (p) => path.join(root, p);
const jobs = [
  // iOS + Expo base icon: opaque, full-bleed square (iOS applies the rounded mask).
  { file: 'assets/icon.png', w: 1024, h: 1024, alpha: false, body: svg(1024, 1024, `${GRADIENT}<rect width="1024" height="1024" fill="url(#g)"/>${mark({ s: 0.86 })}`) },
  // Android adaptive icon: transparent foreground kept inside the 66% safe zone; background colour comes from app config.
  { file: 'assets/adaptive-icon.png', w: 1024, h: 1024, alpha: true, body: svg(1024, 1024, mark({ s: 0.56 })) },
  { file: 'assets/adaptive-icon-monochrome.png', w: 1024, h: 1024, alpha: true, body: svg(1024, 1024, mark({ s: 0.56, spark: '#fff' })) },
  // Splash: rounded app tile on a transparent canvas.
  { file: 'assets/splash-icon.png', w: 1024, h: 1024, alpha: true, body: svg(1024, 1024, `${GRADIENT}<rect x="112" y="112" width="800" height="800" rx="180" fill="url(#g)"/>${mark({ s: 0.68 })}`) },
  // Android status-bar notification icon: white silhouette only.
  { file: 'assets/notification-icon.png', w: 96, h: 96, alpha: true, scale: 96 / 1024, body: svg(1024, 1024, mark({ s: 0.95, spark: '#fff' })) },
  // Google Play store icon 512x512.
  { file: 'store/graphics/play-icon-512.png', w: 512, h: 512, alpha: false, scale: 0.5, body: svg(1024, 1024, `${GRADIENT}<rect width="1024" height="1024" fill="url(#g)"/>${mark({ s: 0.86 })}`) },
  // App Store marketing icon is taken from the build; this copy is for the listing/website.
  { file: 'store/graphics/app-store-icon-1024.png', w: 1024, h: 1024, alpha: false, body: svg(1024, 1024, `${GRADIENT}<rect width="1024" height="1024" fill="url(#g)"/>${mark({ s: 0.86 })}`) },
];

const feature = `<!doctype html><html><head><style>
  body{margin:0;width:1024px;height:500px;font-family:-apple-system,"Segoe UI",Roboto,Inter,Arial,sans-serif;overflow:hidden}
  .bg{position:absolute;inset:0;background:linear-gradient(120deg,#3B6BFF 0%,#2550EB 50%,#5B21B6 100%)}
  .tile{position:absolute;left:84px;top:110px;width:280px;height:280px;border-radius:64px;background:rgba(255,255,255,.12);box-shadow:0 20px 60px rgba(15,23,42,.35)}
  .txt{position:absolute;left:420px;top:128px;right:60px;color:#fff}
  h1{margin:0;font-size:64px;font-weight:800;letter-spacing:-1.5px}
  p{margin:18px 0 0;font-size:30px;line-height:1.35;color:rgba(255,255,255,.92);font-weight:500}
</style></head><body><div class="bg"></div>
<div class="tile">${svg(280, 280, `<g transform="scale(${280 / 1024})">${mark({ s: 0.82 })}</g>`)}</div>
<div class="txt"><h1>CloudConnect AI</h1><p>Your business phone number, texts and voicemail — with AI summaries — on your phone.</p></div>
</body></html>`;

(async () => {
  const browser = await chromium.launch();
  for (const j of jobs) {
    const page = await browser.newPage({ viewport: { width: j.w, height: j.h }, deviceScaleFactor: 1 });
    const scaled = j.scale ? j.body.replace(/^<svg ([^>]*)width="\d+" height="\d+"/, `<svg $1width="${j.w}" height="${j.h}"`) : j.body;
    await page.setContent(`<!doctype html><html><body style="margin:0;background:transparent">${scaled}</body></html>`);
    await page.screenshot({ path: out(j.file), omitBackground: j.alpha, clip: { x: 0, y: 0, width: j.w, height: j.h } });
    await page.close();
    console.log('wrote', j.file);
  }
  const page = await browser.newPage({ viewport: { width: 1024, height: 500 }, deviceScaleFactor: 1 });
  await page.setContent(feature);
  await page.screenshot({ path: out('store/graphics/play-feature-graphic-1024x500.png') });
  console.log('wrote store/graphics/play-feature-graphic-1024x500.png');
  await browser.close();
})();
