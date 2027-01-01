// Autentikasi lokal √OS. Untuk produksi, ganti penyimpanan lokal dengan API server.
const USERS_KEY="sqrtos.users.v1";
const SESSION_KEY="sqrtos.session.v1";
const encoder=new TextEncoder();
const readUsers=()=>{try{return JSON.parse(localStorage.getItem(USERS_KEY)||"[]")}catch{return []}};
const writeUsers=users=>localStorage.setItem(USERS_KEY,JSON.stringify(users));
const toHex=bytes=>[...new Uint8Array(bytes)].map(x=>x.toString(16).padStart(2,"0")).join("");
const randomHex=n=>{const b=crypto.getRandomValues(new Uint8Array(n));return toHex(b)};
async function derive(password,salt){
  if(!crypto?.subtle)throw new Error("Browser tidak menyediakan Web Crypto. Buka melalui HTTPS.");
  const key=await crypto.subtle.importKey("raw",encoder.encode(password),"PBKDF2",false,["deriveBits"]);
  const bits=await crypto.subtle.deriveBits({name:"PBKDF2",salt:Uint8Array.from(salt.match(/.{2}/g),x=>parseInt(x,16)),iterations:210000,hash:"SHA-256"},key,256);
  return toHex(bits);
}
export async function register({username,email,password}){
  username=String(username||"").trim();email=String(email||"").trim().toLowerCase();
  if(username.length<3)throw new Error("Nama pengguna minimal 3 karakter.");
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))throw new Error("Alamat email belum valid.");
  if(String(password||"").length<8)throw new Error("Kata sandi minimal 8 karakter.");
  const users=readUsers();
  if(users.some(u=>u.email===email||u.username.toLowerCase()===username.toLowerCase()))throw new Error("Nama pengguna atau email sudah terdaftar pada browser ini.");
  const salt=randomHex(16),passwordHash=await derive(password,salt);
  const user={id:crypto.randomUUID(),username,email,salt,passwordHash,createdAt:new Date().toISOString()};
  users.push(user);writeUsers(users);
  return {id:user.id,username:user.username,email:user.email};
}
export async function login({identity,password}){
  const value=String(identity||"").trim().toLowerCase();
  const user=readUsers().find(u=>u.email===value||u.username.toLowerCase()===value);
  if(!user)throw new Error("Akun tidak ditemukan. Daftar terlebih dahulu pada perangkat ini.");
  const candidate=await derive(String(password||""),user.salt);
  if(candidate!==user.passwordHash)throw new Error("Kata sandi tidak sesuai.");
  const session={userId:user.id,username:user.username,startedAt:new Date().toISOString()};
  sessionStorage.setItem(SESSION_KEY,JSON.stringify(session));
  return session;
}
export function currentSession(){
  try{const s=JSON.parse(sessionStorage.getItem(SESSION_KEY)||"null");if(!s)return null;const u=readUsers().find(x=>x.id===s.userId);return u?{...s,email:u.email}:null}catch{return null}
}
export function logout(){sessionStorage.removeItem(SESSION_KEY)}
