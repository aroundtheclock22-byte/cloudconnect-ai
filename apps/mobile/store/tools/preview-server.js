// Serves the exported web preview (dist/) with sample data (default) or proxied to a real API.
// Usage: node store/tools/preview-server.js [port] [fixtures|https://api-origin]
const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const port = Number(process.argv[2] ?? 8790);
const target = process.argv[3] ?? 'fixtures';
const api = target === 'fixtures' ? null : new URL(target);
const { route } = require('./fixtures');
const dist = path.resolve(__dirname, '../../dist');
const types = { '.html': 'text/html', '.js': 'application/javascript', '.png': 'image/png', '.ttf': 'font/ttf', '.json': 'application/json', '.ico': 'image/x-icon' };

http.createServer((req, res) => {
  if (req.url.startsWith('/v1/') && !api) {
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify(route(req.method, req.url)));
    return;
  }
  if (req.url.startsWith('/v1/')) {
    const up = https.request({ host: api.host, path: req.url, method: req.method, headers: { ...req.headers, host: api.host } }, (r) => { res.writeHead(r.statusCode, r.headers); r.pipe(res); });
    up.on('error', (e) => { res.writeHead(502); res.end(String(e)); });
    req.pipe(up);
    return;
  }
  let file = path.join(dist, decodeURIComponent(req.url.split('?')[0]));
  if (!file.startsWith(dist) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(dist, 'index.html');
  res.writeHead(200, { 'content-type': types[path.extname(file)] ?? 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}).listen(port, () => console.log(`preview on http://localhost:${port} → ${api ? api.origin : 'sample data'}`));
