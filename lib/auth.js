import {createHmac,timingSafeEqual,randomBytes} from 'node:crypto';
export const key=()=>process.env.ADMIN_ACCESS_KEY;
export function equal(a,b){const x=Buffer.from(a||''),y=Buffer.from(b||'');return x.length===y.length&&timingSafeEqual(x,y)}
export function token(){const payload=Buffer.from(JSON.stringify({exp:Date.now()+8*3600000,nonce:randomBytes(16).toString('hex')})).toString('base64url');return payload+'.'+createHmac('sha256',key()).update(payload).digest('base64url')}
export function authorized(req){if(!key())return false;const raw=(req.headers.cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith('lola_session='))?.slice(13);if(!raw)return false;try{const [p,s]=raw.split('.');return equal(s,createHmac('sha256',key()).update(p).digest('base64url'))&&JSON.parse(Buffer.from(p,'base64url')).exp>Date.now()}catch{return false}}
export function sameOrigin(req){try{return new URL(req.headers.origin).host===req.headers.host}catch{return false}}
export function guard(req,res){if(!authorized(req)){res.status(401).json({error:'Entre no painel para continuar.'});return false}if(!sameOrigin(req)){res.status(403).json({error:'Origem inválida.'});return false}return true}
export const cookie=t=>`lola_session=${t}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${t?28800:0}`;
