// Preview the site on this computer:  node serve.mjs   then open http://localhost:4173
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const T = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.xml': 'text/xml', '.txt': 'text/plain' };
const root = path.resolve('docs');
http.createServer((q, s) => {
  let f = path.join(root, decodeURIComponent(q.url.split('?')[0])); let code = 200;
  if (!f.startsWith(root)) { s.writeHead(403); return s.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { f = path.join(root, '404.html'); code = 404; }
  s.writeHead(code, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s);
}).listen(4173, '127.0.0.1');
