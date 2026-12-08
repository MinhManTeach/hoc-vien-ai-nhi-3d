// Local development helper: accepts GLB portraits rendered by model-studio.
import http from 'node:http';
import fs from 'node:fs/promises';
http.createServer(async(req,res)=>{
 res.setHeader('Access-Control-Allow-Origin','http://127.0.0.1:5174');
 res.setHeader('Access-Control-Allow-Methods','POST,OPTIONS');
 if(req.method==='OPTIONS'){res.end();return;}
 const id=req.url.slice(1);
 if(req.method!=='POST'||! /^(g[2-5]-)?bai-([1-9]|1[0-2])$/.test(id)){res.writeHead(400).end();return;}
 const parts=[];for await(const chunk of req)parts.push(chunk);
 await fs.writeFile(`public/assets/robots/${id}.webp`,Buffer.concat(parts));res.end('saved');
}).listen(5175,'127.0.0.1');
