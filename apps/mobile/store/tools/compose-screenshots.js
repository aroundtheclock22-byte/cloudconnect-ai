// Composes store screenshots (caption + device frame + real app screen) from store/screenshots/raw.
// Usage: node store/tools/compose-screenshots.js
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const dir = path.resolve(__dirname, '../screenshots');
const shots = [
  ['1-recents', 'light', 'Your business line, in your pocket', 'Calls to your company number ring on your phone — with names, history and AI call insights.'],
  ['2-thread', 'light', 'Text customers from your business number', 'Two-way SMS and team chat, synced with the web and desktop apps.'],
  ['3-voicemail', 'dark', 'Every voicemail, summarized by AI', 'Read the gist in a second. Play it or call back with one tap.'],
  ['4-contacts', 'light', 'Your whole company directory', 'Shared and personal contacts — tap any name to call.'],
  ['5-keypad', 'light', 'Call from your business number', 'Clear, encrypted calls over Wi-Fi or cellular data.'],
];
const targets = [
  { store: 'app-store-6.9in', raw: 'ios', W: 1320, H: 2868, phoneW: 1010 },
  { store: 'google-play-phone', raw: 'android', W: 1080, H: 1920, phoneW: 560 },
];

const html = (t, img, scheme, title, sub, rawW, rawH) => {
  const s = t.W / 1320; // type scale
  const bezel = Math.round(t.phoneW * 0.035);
  const screenW = t.phoneW - bezel * 2;
  const statusH = Math.round(screenW * 0.11);
  const screenH = Math.round(screenW * rawH / rawW);
  const top = Math.round(t.H * (t.store.startsWith('app') ? 0.205 : 0.225));
  const dark = scheme === 'dark';
  return `<!doctype html><html><head><style>
  *{box-sizing:border-box} body{margin:0;width:${t.W}px;height:${t.H}px;overflow:hidden;font-family:-apple-system,"SF Pro Display","Segoe UI",Roboto,Inter,Arial,sans-serif;
    background:linear-gradient(160deg,#3B6BFF 0%,#2550EB 45%,#4C1D95 100%);color:#fff}
  .cap{position:absolute;left:${80 * s}px;right:${80 * s}px;top:${110 * s}px;text-align:center}
  h1{margin:0;font-size:${92 * s}px;line-height:1.08;font-weight:800;letter-spacing:${-1.5 * s}px}
  p{margin:${28 * s}px auto 0;max-width:${1040 * s}px;font-size:${44 * s}px;line-height:1.3;color:rgba(255,255,255,.88);font-weight:500}
  .phone{position:absolute;left:${(t.W - t.phoneW) / 2}px;top:${top}px;width:${t.phoneW}px;padding:${bezel}px;border-radius:${t.phoneW * 0.14}px;background:#0B0F19;
    box-shadow:0 ${40 * s}px ${120 * s}px rgba(8,12,30,.55), inset 0 0 0 ${3 * s}px #2A3142}
  .screen{position:relative;border-radius:${t.phoneW * 0.11}px;overflow:hidden;background:${dark ? '#0B1220' : '#fff'}}
  .status{height:${statusH}px;display:flex;align-items:center;justify-content:space-between;padding:0 ${screenW * 0.09}px;color:${dark ? '#fff' : '#0F172A'};font-weight:600;font-size:${statusH * 0.42}px}
  .island{position:absolute;left:50%;top:${statusH * 0.2}px;transform:translateX(-50%);width:${screenW * 0.3}px;height:${statusH * 0.62}px;border-radius:999px;background:#000}
  .icons{display:flex;gap:${statusH * 0.14}px;align-items:center}
  .bars{display:flex;gap:${statusH * 0.05}px;align-items:flex-end;height:${statusH * 0.32}px}.bars i{display:block;width:${statusH * 0.07}px;background:currentColor;border-radius:2px}
  .bat{width:${statusH * 0.5}px;height:${statusH * 0.26}px;border:${statusH * 0.03}px solid currentColor;border-radius:${statusH * 0.08}px;padding:${statusH * 0.025}px}.bat b{display:block;height:100%;width:80%;background:currentColor;border-radius:2px}
  img{display:block;width:${screenW}px;height:${screenH}px}
  </style></head><body>
  <div class="cap"><h1>${title}</h1><p>${sub}</p></div>
  <div class="phone"><div class="screen">
    <div class="status"><span>9:41</span><span class="icons"><span class="bars"><i style="height:40%"></i><i style="height:60%"></i><i style="height:80%"></i><i style="height:100%"></i></span><span class="bat"><b></b></span></span></div>
    ${t.raw === 'ios' ? '<div class="island"></div>' : ''}
    <img src="data:image/png;base64,${img.toString('base64')}"/>
  </div></div></body></html>`;
};

(async () => {
  const browser = await chromium.launch();
  for (const t of targets) {
    const outDir = path.join(dir, t.store);
    fs.mkdirSync(outDir, { recursive: true });
    const page = await browser.newPage({ viewport: { width: t.W, height: t.H }, deviceScaleFactor: 1 });
    for (const [name, scheme, title, sub] of shots) {
      const raw = path.join(dir, 'raw', `${t.raw}-${scheme}`, `${name}.png`);
      const img = fs.readFileSync(raw);
      const [rawW, rawH] = [img.readUInt32BE(16), img.readUInt32BE(20)];
      await page.setContent(html(t, img, scheme, title, sub, rawW, rawH));
      await page.screenshot({ path: path.join(outDir, `${name}.png`) });
      console.log(t.store, name);
    }
    await page.close();
  }
  await browser.close();
})();
