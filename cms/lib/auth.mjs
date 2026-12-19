import { randomBytes, scryptSync, timingSafeEqual, randomUUID } from 'node:crypto';
import { database, transaction } from './db.mjs';
import { hash } from './content.mjs';
export function passwordHash(password) {
  if(typeof password!=='string'||password.length<12||password.length>256) throw new Error('Use a password between 12 and 256 characters.');
  const salt=randomBytes(16).toString('hex');return `scrypt:${salt}:${scryptSync(password,salt,64,{N:32768,r:8,p:1,maxmem:64*1024*1024}).toString('hex')}`;
}
export function passwordMatches(password,encoded) {
  if(typeof password!=='string'||password.length>256) return false;
  const [algorithm,salt,key]=encoded.split(':');if(algorithm!=='scrypt'||!salt||!key)return false;
  const derived=scryptSync(password,salt,64,{N:32768,r:8,p:1,maxmem:64*1024*1024}),expected=Buffer.from(key,'hex');
  return derived.length===expected.length && timingSafeEqual(derived,expected);
}
export const roleActions={owner:['read','edit','publish','users','backup','restore','media'],admin:['read','edit','publish','users','backup','media'],editor:['read','edit','media'],publisher:['read','publish'],viewer:['read']};
export function permits(role,action) { return roleActions[role]?.includes(action) ?? false; }
export function requirePermission(user,action) { if(!permits(user.role,action)) { const e=new Error('Your role cannot perform this action.');e.status=403;throw e; } }
export function cleanUser(row) { return {id:row.id,email:row.email,displayName:row.display_name,role:row.role,active:row.active}; }
export async function createUser({email,displayName,role,password}, actor=null) {
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>254) throw new Error('Enter a valid email.');
  if(!displayName?.trim()||displayName.length>100||!Object.hasOwn(roleActions,role))throw new Error('Invalid name or role.');
  const result=await transaction(async c=> {
    const row=(await c.query('INSERT INTO users(id,email,display_name,role,password_hash) VALUES($1,$2,$3,$4,$5) RETURNING *',[randomUUID(),email.toLowerCase().trim(),displayName.trim(),role,passwordHash(password)])).rows[0];
    await c.query('INSERT INTO activity(actor_id,action,detail) VALUES($1,$2,$3)',[actor,'user.create',JSON.stringify({id:row.id,role})]);return row;
  });return cleanUser(result);
}
export async function login(email,password) {
  const row=(await database().query('SELECT * FROM users WHERE email=$1 AND active=true',[String(email).trim().toLowerCase()])).rows[0];
  // Same expensive password operation for unknown accounts.
  const encoded=row?.password_hash ?? 'scrypt:00000000000000000000000000000000:'+ '00'.repeat(64);
  const match=passwordMatches(password,encoded); if(!row||!match) { const e=new Error('Email or password is incorrect.');e.status=401;throw e; }
  const token=randomBytes(32).toString('hex'),csrf=randomBytes(32).toString('hex');
  await transaction(async c=>{
    await c.query('DELETE FROM sessions WHERE expires_at < now()');
    await c.query("INSERT INTO sessions(token_hash,user_id,csrf,expires_at) VALUES($1,$2,$3,now()+interval '8 hours')",[hash(token),row.id,csrf]);
    await c.query('INSERT INTO activity(actor_id,action) VALUES($1,$2)',[row.id,'auth.login']);
  });return {user:cleanUser(row),token,csrf};
}
export async function authenticate(request) {
  const token=request.headers.get('cookie')?.match(/(?:^|;\s*)nataa_cms_session=([a-f0-9]{64})(?:;|$)/)?.[1];
  if(!token) { const e=new Error('Please sign in.');e.status=401;throw e; }
  const row=(await database().query('SELECT u.*,s.csrf FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=$1 AND s.expires_at>now() AND u.active=true',[hash(token)])).rows[0];
  if(!row) { const e=new Error('Session expired. Please sign in.');e.status=401;throw e; }
  if(!['GET','HEAD'].includes(request.method) && request.headers.get('x-csrf-token')!==row.csrf) {const e=new Error('Security token is missing. Refresh and try again.');e.status=403;throw e;}
  return { ...cleanUser(row),csrf:row.csrf,tokenHash:hash(token) };
}
export function cookie(token,origin,maxAge=28800) { const secure=new URL(origin).protocol==='https:'; return `nataa_cms_session=${token}; HttpOnly; SameSite=Lax; Path=/api/cms; Max-Age=${maxAge}${secure?'; Secure':''}`; }
