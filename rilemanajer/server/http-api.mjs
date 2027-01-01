import http from 'node:http';
import { randomUUID } from 'node:crypto';
import { URL } from 'node:url';
import { inspectCapacity, listObjects, getObject, putObject, deleteObject, listNamespaces } from '../core/storage-engine.mjs';
const API='/api/rilemanajer/v1',MAX_BODY=Number(process.env.RILEMANAJER_HTTP_MAX_BODY||52*1024*1024),WRITE_TOKEN=process.env.RILEMANAJER_WRITE_TOKEN||'';
const send=(res,status,data,headers={})=>{res.writeHead(status,{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff',...headers});res.end(JSON.stringify(data));};
const statusOf=e=>Number.isInteger(e?.status)?e.status:e?.code==='ENOENT'?404:e?.code==='EEXIST'?409:400;
async function body(req,limit=MAX_BODY){const chunks=[];let size=0;for await(const c of req){size+=c.length;if(size>limit)throw Object.assign(new Error('Permintaan melewati batas ukuran.'),{status:413});chunks.push(c);}return Buffer.concat(chunks);}
function multipart(buf,boundary){const mark=Buffer.from('--'+boundary),out=[];let p=0;while((p=buf.indexOf(mark,p))!==-1){p+=mark.length;if(buf.subarray(p,p+2).toString()==='--')break;if(buf.subarray(p,p+2).toString()==='\r\n')p+=2;const h=buf.indexOf(Buffer.from('\r\n\r\n'),p);if(h<0)break;const headers=buf.subarray(p,h).toString();const start=h+4,next=buf.indexOf(mark,start);if(next<0)break;const d=headers.match(/content-disposition:\s*form-data;([^\r\n]+)/i)?.[1]||'';out.push({name:d.match(/name="([^"]+)"/)?.[1]||'',filename:d.match(/filename="([^"]*)"/)?.[1],type:headers.match(/content-type:\s*([^\r\n]+)/i)?.[1]?.trim()||'application/octet-stream',data:buf.subarray(start,Math.max(start,next-2))});p=next;}return out;}
function writeAllowed(req,res){if(!WRITE_TOKEN){send(res,503,{error:'Operasi tulis nonaktif: konfigurasikan RILEMANAJER_WRITE_TOKEN.'});return false;}if(req.headers.authorization!==`Bearer ${WRITE_TOKEN}`){send(res,401,{error:'Token tulis RILEMANAJER diperlukan.'});return false;}return true;}
function entries(records,prefix){const base=prefix?prefix.replace(/\/$/,'')+'/':'',map=new Map();for(const x of records){if(!x.key.startsWith(base))continue;const rest=x.key.slice(base.length);if(!rest)continue;const i=rest.indexOf('/');if(i<0)map.set(rest,{key:x.key,name:rest,type:'file',bytes:x.bytes,contentType:x.contentType,updatedAt:x.storedAt});else{const n=rest.slice(0,i);map.set(n,{key:base+n,name:n,type:'directory',bytes:0,updatedAt:x.storedAt});}}return [...map.values()].sort((a,b)=>a.type===b.type?a.name.localeCompare(b.name):a.type==='directory'?-1:1);}
export function createRilemanajerServer(){return http.createServer(async(req,res)=>{const url=new URL(req.url,'http://localhost');if(req.method==='OPTIONS'){res.writeHead(204,{'access-control-allow-methods':'GET,POST,DELETE,OPTIONS','access-control-allow-headers':'content-type,authorization'});return res.end();}if(!url.pathname.startsWith(API)){send(res,404,{error:'Endpoint tidak ditemukan.'});return;}const route=url.pathname.slice(API.length)||'/';try{

if(req.method==='POST'&&route==='/forms/autofill'){
 const b=JSON.parse((await body(req,262144)).toString()||'{}');
 if(!Array.isArray(b.fields)||b.fields.length>100){send(res,400,{error:'fields harus berupa array maksimal 100 kolom.'});return;}
 const today=new Date().toISOString().slice(0,10);
 const known={project:'PlanetBintang',brand:'PlanetBintang',organization:'PlanetBintang',perusahaan:'PlanetBintang',repository:'planetbintang/.L',repo:'planetbintang/.L',branch:'io',cabang:'io',website:'https://planetbintang.github.io/.L/',url:'https://planetbintang.github.io/.L/',namespace:String(b.namespace||'planetbintang'),ruang:String(b.namespace||'planetbintang'),date:today,tanggal:today,today,platform:'GitHub Pages'};
 const items=b.fields.map((field,index)=>{
  if(!field||typeof field!=='object'||Array.isArray(field))throw new Error('Format kolom formulir tidak valid.');
  const name=String(field.name||field.key||'').trim(),label=String(field.label||name).trim(),type=String(field.type||'text').toLowerCase(),current=field.value??'';
  if(/password|secret|token|credential|otp|pin/i.test(name+' '+label)||type==='password')return {...field,index,suggestedValue:'',filled:false,reason:'Kolom sensitif tidak diisi otomatis.'};
  if(String(current).trim())return {...field,index,suggestedValue:current,filled:false,reason:'Nilai yang sudah ada dipertahankan.'};
  const normalized=(name+' '+label).toLowerCase();
  let value='';
  for(const [key,candidate] of Object.entries(known)){if(new RegExp('(^|[^a-z])'+key+'([^a-z]|$)','i').test(normalized)){value=candidate;break;}}
  if(!value&&/(status|state)/i.test(normalized))value='Draft';
  if(!value&&/(description|deskripsi|keterangan)/i.test(normalized))value='Data diisi melalui sistem AUTO ISI FORM PlanetBintang.';
  return {...field,index,suggestedValue:value,filled:Boolean(value),reason:value?'Diisi dari identitas dan konfigurasi sistem yang tersedia.':'Tidak ada sumber data tepercaya; biarkan kosong.'};
 });
 send(res,200,{service:'AUTO ISI FORM',namespace:b.namespace||'planetbintang',items,filled:items.filter(x=>x.filled).length,skipped:items.filter(x=>!x.filled).length,generatedAt:new Date().toISOString()});return;
}

if(req.method==='POST'&&route==='/forms/autofill-regex'){
 const b=JSON.parse((await body(req,262144)).toString()||'{}');
 if(!Array.isArray(b.fields)||b.fields.length>100){send(res,400,{error:'fields harus berupa array maksimal 100 kolom.'});return;}
 if(b.rules!==undefined&&(!Array.isArray(b.rules)||b.rules.length>60)){send(res,400,{error:'rules harus berupa array maksimal 60 pola.'});return;}
 const today=new Date().toISOString().slice(0,10);
 const defaults=[
  {pattern:'(^|[^a-z])(?:project|projectname|nama.?proyek|brand|organization|perusahaan)([^a-z]|$)',value:'PlanetBintang'},
  {pattern:'(^|[^a-z])(?:repository|repo|repositori)([^a-z]|$)',value:'planetbintang/.L'},
  {pattern:'(^|[^a-z])(?:branch|cabang)([^a-z]|$)',value:'io'},
  {pattern:'(^|[^a-z])(?:website|homepage|siteurl|url)([^a-z]|$)',value:'https://planetbintang.github.io/.L/'},
  {pattern:'(^|[^a-z])(?:date|tanggal|today)([^a-z]|$)',value:today},
  {pattern:'(^|[^a-z])(?:namespace|ruang)([^a-z]|$)',value:String(b.namespace||'planetbintang')},
  {pattern:'(^|[^a-z])(?:platform|hosting)([^a-z]|$)',value:'GitHub Pages'}
 ];
 const rules=[...defaults,...(b.rules||[])],compiled=[];
 for(const rule of rules){
  if(!rule||typeof rule.pattern!=='string'||rule.pattern.length>160||typeof rule.value!=='string'||rule.value.length>2000)continue;
  if(/\\[1-9]|\(\?|\([^)]*[+*][^)]*\)[+*{]|(?:\+\+|\*\*|\+\*|\*\+)/.test(rule.pattern))continue;
  try{compiled.push({regex:new RegExp(rule.pattern,'i'),value:rule.value,source:String(rule.source||'aturan regex').slice(0,80)});}catch{}
 }
 const items=b.fields.map((field,index)=>{
  if(!field||typeof field!=='object'||Array.isArray(field))throw new Error('Format kolom formulir tidak valid.');
  const name=String(field.name||field.key||''),label=String(field.label||''),type=String(field.type||'text').toLowerCase(),current=field.value??'';
  const descriptor=[name,label,field.id,field.placeholder,field.autocomplete,field.ariaLabel].filter(Boolean).join(' ');
  if(/password|secret|token|credential|authorization|otp|pin|card.?number|cvv/i.test(descriptor)||['password','hidden','file'].includes(type))return {...field,index,suggestedValue:'',filled:false,reason:'Kolom sensitif atau nonteks dikecualikan.'};
  if(String(current).trim())return {...field,index,suggestedValue:current,filled:false,reason:'Nilai yang sudah ada dipertahankan.'};
  const match=compiled.find(rule=>rule.regex.test(descriptor));
  const value=match?match.value:(/(status|state)/i.test(descriptor)?'Draft':/(description|deskripsi|keterangan)/i.test(descriptor)?'Data diisi melalui sistem AUTO ISI FORM PlanetBintang.':'');
  return {...field,index,suggestedValue:value,filled:Boolean(value),matchedRule:match?.source||null,reason:value?'Cocok dengan pola regex yang diizinkan.':'Tidak ada pola yang cocok; kolom dibiarkan kosong.'};
 });
 send(res,200,{service:'AUTO ISI FORM REGEX',namespace:b.namespace||'planetbintang',items,filled:items.filter(x=>x.filled).length,skipped:items.filter(x=>!x.filled).length,ruleCount:compiled.length,generatedAt:new Date().toISOString()});return;
}
if(req.method==='POST'&&route==='/forms/records'){
 if(!writeAllowed(req,res))return;
 const b=JSON.parse((await body(req,262144)).toString()||'{}');
 const formName=String(b.formName||'Formulir PlanetBintang').trim().slice(0,160);
 if(!Array.isArray(b.fields)||!b.fields.length||b.fields.length>100){send(res,400,{error:'Formulir harus memiliki 1–100 kolom.'});return;}
 const clean=b.fields.map(f=>({name:String(f.name||f.key||'').slice(0,120),label:String(f.label||f.name||'').slice(0,160),type:String(f.type||'text').slice(0,40),value:String(f.value??'').slice(0,10000)}));
 if(clean.some(f=>/password|secret|token|credential|otp|pin/i.test(f.name+' '+f.label)||f.type==='password')){send(res,400,{error:'Kolom kredensial atau rahasia tidak boleh disimpan melalui AUTO ISI FORM.'});return;}
 const id=randomUUID(),storedAt=new Date().toISOString(),year=storedAt.slice(0,4),month=storedAt.slice(5,7),namespace=String(b.namespace||'applications');
 const record={schemaVersion:1,id,formName,namespace,source:'planetbintang-auto-isi-form',branch:'io',fields:clean,fieldCount:clean.length,storedAt};
 const key='forms/'+year+'/'+month+'/'+id+'.json';
 const saved=await putObject({namespace,key,data:Buffer.from(JSON.stringify(record,null,2)+'\n'),contentType:'application/vnd.planetbintang.form+json',metadata:{recordId:id,formName,source:record.source}});
 send(res,201,{...record,storage:{namespace:saved.namespace,key:saved.key,bytes:saved.bytes,sha256:saved.sha256}});return;
}
if(req.method==='GET'&&route==='/forms/records'){
 const namespace=url.searchParams.get('namespace')||'applications',records=await listObjects({namespace,prefix:'forms'}),items=[];
 for(const item of records.slice(0,100)){if(!item.key.endsWith('.json'))continue;try{const obj=await getObject({namespace,key:item.key});items.push(JSON.parse(obj.data.toString('utf8')));}catch{/* Keep listing resilient to malformed records. */}}
 send(res,200,{namespace,total:items.length,items});return;
}

if(req.method==='GET'&&route==='/health'){send(res,200,{service:'RILEMANAJER',status:'ready',time:new Date().toISOString()});return;}
if(req.method==='GET'&&route==='/namespaces'){send(res,200,{items:await listNamespaces()});return;}
if(req.method==='GET'&&route==='/capacity'){send(res,200,await inspectCapacity(url.searchParams.get('namespace')||'planetbintang'));return;}
if(req.method==='GET'&&route==='/objects'){const namespace=url.searchParams.get('namespace')||'planetbintang',prefix=url.searchParams.get('path')||'',records=await listObjects({namespace,prefix});send(res,200,{namespace,path:prefix,items:entries(records,prefix),total:records.length});return;}
if(req.method==='GET'&&route==='/object'){const namespace=url.searchParams.get('namespace'),key=url.searchParams.get('key');if(!key){send(res,400,{error:'Parameter key wajib diisi.'});return;}const item=await getObject({namespace,key});res.writeHead(200,{'content-type':'application/octet-stream','content-length':item.bytes,'etag':item.sha256,'cache-control':'private, no-store'});res.end(item.data);return;}
if(req.method==='POST'&&route==='/objects'){if(!writeAllowed(req,res))return;const ct=req.headers['content-type']||'',m=ct.match(/multipart\/form-data;\s*boundary=(?:"([^"]+)"|([^;]+))/i);if(!m){send(res,415,{error:'Gunakan multipart/form-data.'});return;}const parts=multipart(await body(req),m[1]||m[2]),field=n=>parts.find(p=>p.name===n)?.data.toString()||'',file=parts.find(p=>p.name==='file'&&p.filename!==undefined);if(!file){send(res,400,{error:'Bagian file tidak ditemukan.'});return;}const record=await putObject({namespace:field('namespace')||'planetbintang',key:field('path')||file.filename,data:file.data,contentType:file.type,metadata:{originalName:file.filename}});send(res,201,record);return;}
if(req.method==='POST'&&route==='/directories'){if(!writeAllowed(req,res))return;const b=JSON.parse((await body(req,65536)).toString()||'{}'),key=String(b.path||'').replace(/\/$/,'')+'/.rile-directory',record=await putObject({namespace:b.namespace,key,data:Buffer.from('RILEMANAJER directory marker v1\n'),contentType:'application/vnd.planetbintang.directory'});send(res,201,{directory:b.path,record});return;}
if(req.method==='DELETE'&&route==='/objects'){if(!writeAllowed(req,res))return;const b=JSON.parse((await body(req,65536)).toString()||'{}');send(res,200,await deleteObject({namespace:b.namespace,key:b.key}));return;}
send(res,404,{error:'Endpoint tidak ditemukan.'});
}catch(e){send(res,statusOf(e),{error:e.message||'Kesalahan internal RILEMANAJER.'});}});}
