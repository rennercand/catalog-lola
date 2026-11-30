import {readFile} from 'node:fs/promises';
import {authorized} from '../lib/auth.js';
export default async function handler(req,res){
  res.setHeader('Cache-Control','private, no-store');
  res.setHeader('X-Robots-Tag','noindex, nofollow, noarchive');
  res.setHeader('Referrer-Policy','no-referrer');
  const route=process.env.ADMIN_PANEL_PATH;
  if(!route)return res.status(404).end('Not found');
  if(req.method!=='GET'||req.query.entry!==route.slice(1))return res.status(404).end('Not found');
  if(req.query.asset==='script'){
    res.setHeader('Content-Type','text/javascript; charset=utf-8');
    if(!authorized(req))return res.status(200).send(`document.querySelector('#login-form').onsubmit=async e=>{e.preventDefault();const b=e.submitter;b.disabled=true;const status=document.querySelector('#status');try{const r=await fetch('/api/auth',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key:document.querySelector('#key').value})});const data=await r.json();if(!r.ok)throw Error(data.error);location.reload()}catch(error){status.textContent=error.message}finally{b.disabled=false}};`);
    return res.status(200).send(await readFile(new URL('../admin.js',import.meta.url),'utf8'));
  }
  res.setHeader('Content-Type','text/html; charset=utf-8');
  let html=await readFile(new URL('../acesspanel.html',import.meta.url),'utf8');
  // Only the sign-in screen is delivered before authentication.
  if(!authorized(req))html=html.replace(/<section id="dashboard"[\s\S]*?<\/section>/,'').replace(/<dialog[\s\S]*<\/dialog>/,'');
  return res.status(200).send(html);
}
