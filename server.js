import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
const files={'/':'index.html','/index.html':'index.html','/styles.css':'styles.css','/app.js':'app.js','/data.js':'data.js'};
const mime={html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',js:'text/javascript; charset=utf-8'};
createServer(async(req,res)=>{
const file=files[new URL(req.url,'http://localhost').pathname];
if(!file||!['GET','HEAD'].includes(req.method)){res.writeHead(404).end('Not found');return}
try{let data=await readFile(new URL(file,import.meta.url));res.writeHead(200,{'Content-Type':mime[file.split('.').pop()],'X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'","Referrer-Policy":"no-referrer",'Cache-Control':'no-store'});res.end(req.method==='HEAD'?undefined:data)}catch{res.writeHead(500).end('Unable to load')}
}).listen(Number(process.env.PORT)||4173,'0.0.0.0',()=>console.log('BankAssist: http://localhost:'+(process.env.PORT||4173)));
