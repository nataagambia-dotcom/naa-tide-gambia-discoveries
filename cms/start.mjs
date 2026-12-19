// Stand-alone private service for your own server (VPS). Hosts that embed the handler import server.mjs directly.
import http from 'node:http';import {Readable} from 'node:stream';import {handle} from './server.mjs';
  if(!process.env.CMS_DATABASE_URL)throw new Error('Set CMS_DATABASE_URL before starting.');
  const server=http.createServer(async(req,res)=>{try{const chunks=[];let length=0;for await(const chunk of req){length+=chunk.length;if(length>36*1024*1024){res.writeHead(413);res.end('Request too large.');return;}chunks.push(chunk);}
    const request=new Request(`http://${req.headers.host||'localhost'}${req.url}`,{method:req.method,headers:req.headers,...(!['GET','HEAD'].includes(req.method)?{body:Buffer.concat(chunks)}:{})});
    const response=await handle(request);res.writeHead(response.status,Object.fromEntries(response.headers.entries()));if(response.body)Readable.fromWeb(response.body).pipe(res);else res.end();
  }catch{res.writeHead(500,{'content-type':'application/json'});res.end(JSON.stringify({message:'CMS request failed.'}));}});
  server.requestTimeout=30000;server.headersTimeout=15000;server.listen(Number(process.env.CMS_PORT||8090),process.env.CMS_HOST||'127.0.0.1',()=>console.log('NaTAA CMS ready on private service port '+(process.env.CMS_PORT||8090)));
