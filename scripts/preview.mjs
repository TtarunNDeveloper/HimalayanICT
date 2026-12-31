import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, resolve, sep } from 'node:path';
const root = resolve('out');
const port = Number(process.env.PORT || 3000);
if (!existsSync(root)) { console.error('Run npm run build first.'); process.exit(1); }
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.json':'application/json','.txt':'text/plain; charset=utf-8','.woff2':'font/woff2','.ico':'image/x-icon'};
createServer((req,res) => {
  if (!['GET','HEAD'].includes(req.method)) { res.writeHead(405); res.end(); return; }
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); } catch {res.writeHead(400);res.end();return;}
  let file = resolve(root, '.'+pathname);
  if (file !== root && !file.startsWith(root+sep)) { res.writeHead(403);res.end();return;}
  if(existsSync(file) && statSync(file).isDirectory()) file=resolve(file,'index.html');
  let code=200;
  if(!existsSync(file) || !statSync(file).isFile()){file=resolve(root,'404.html');code=404;}
  if(!existsSync(file)){res.writeHead(404);res.end('Not found');return;}
  res.writeHead(code,{'Content-Type':types[extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff'});
  if(req.method==='HEAD') res.end(); else createReadStream(file).pipe(res);
}).listen(port,'127.0.0.1',()=>console.log('Frontend available at http://localhost:'+port));
