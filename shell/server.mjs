import http from "node:http";
import os from "node:os";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const HOST = process.env.PB_SHELL_HOST || "127.0.0.1";
const PORT = Number(process.env.PB_SHELL_PORT || 8787);
const TOKEN = process.env.PB_SHELL_TOKEN || "";
const ROOT = process.env.PB_REPO_ROOT || "/srv/planetbintang/.L";
const ORIGIN = process.env.PB_SHELL_ORIGIN || "https://planetbintang.github.io";
const TIMEOUT = 8000;
if (TOKEN.length < 32) {
  console.error("PB_SHELL_TOKEN wajib berupa token acak minimal 32 karakter.");
  process.exit(1);
}
const commands = {
  help: async () => "Perintah: help, status, pwd, ls, git-status, git-branch, git-log, node-version, disk, memory",
  status: async () => `host: ${os.hostname()}\nos: ${os.type()} ${os.release()}\narch: ${os.arch()}\nrepo: ${ROOT}`,
  pwd: async () => ROOT,
  ls: async () => (await execFileAsync("find", [".","-maxdepth","1","-mindepth","1","-printf","%f\\n"], {cwd:ROOT,timeout:TIMEOUT})).stdout,
  "git-status": async () => (await execFileAsync("git",["status","--short","--branch"],{cwd:ROOT,timeout:TIMEOUT})).stdout,
  "git-branch": async () => (await execFileAsync("git",["branch","--show-current"],{cwd:ROOT,timeout:TIMEOUT})).stdout,
  "git-log": async () => (await execFileAsync("git",["log","-5","--oneline","--decorate"],{cwd:ROOT,timeout:TIMEOUT})).stdout,
  "node-version": async () => (await execFileAsync("node",["--version"],{cwd:ROOT,timeout:TIMEOUT})).stdout,
  disk: async () => (await execFileAsync("df",["-h",ROOT],{cwd:ROOT,timeout:TIMEOUT})).stdout,
  memory: async () => (await execFileAsync("free",["-h"],{cwd:ROOT,timeout:TIMEOUT})).stdout
};
function send(res,status,data){res.writeHead(status,{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"});res.end(JSON.stringify(data));}
const server=http.createServer(async(req,res)=>{
  const origin=req.headers.origin||"";
  if(origin===ORIGIN){res.setHeader("Access-Control-Allow-Origin",ORIGIN);res.setHeader("Vary","Origin");}
  res.setHeader("Access-Control-Allow-Headers","Authorization,Content-Type");
  res.setHeader("Access-Control-Allow-Methods","GET,POST,OPTIONS");
  if(req.method==="OPTIONS"){res.writeHead(204);return res.end();}
  if(req.url==="/health"&&req.method==="GET")return send(res,200,{ok:true,service:"PlanetBintang restricted shell",hostname:os.hostname()});
  if(req.url!=="/api/command"||req.method!=="POST")return send(res,404,{error:"Rute tidak ditemukan."});
  const auth=req.headers.authorization||"";
  if(auth!==`Bearer ${TOKEN}`)return send(res,401,{error:"Token akses tidak valid."});
  let raw="";for await(const chunk of req){raw+=chunk;if(raw.length>2048)return send(res,413,{error:"Permintaan terlalu besar."});}
  let payload;try{payload=JSON.parse(raw||"{}");}catch{return send(res,400,{error:"JSON tidak valid."});}
  const command=payload.command;
  if(typeof command!=="string"||!Object.hasOwn(commands,command))return send(res,400,{error:"Perintah tidak diizinkan."});
  try{
    const output=await commands[command]();
    return send(res,200,{ok:true,command,output:String(output).slice(0,12000)});
  }catch(error){return send(res,500,{ok:false,error:"Perintah gagal: "+String(error.message||error).slice(0,500)});}
});
server.listen(PORT,HOST,()=>console.log(`PlanetBintang shell listening on http://${HOST}:${PORT}; origin=${ORIGIN}; repo=${ROOT}`));
