import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
const here=path.dirname(fileURLToPath(import.meta.url));
const root=path.resolve(here,"../..");
const ignored=new Set([".git","node_modules","vendor","dist","build","coverage","cache","tmp","_site"]);
const targets=[];
async function walk(dir,depth=0){
 if(depth>3)return;
 for(const child of await fs.readdir(dir,{withFileTypes:true})){
  if(child.isDirectory()){
   if(ignored.has(child.name)||(child.name.startsWith(".")&&child.name!==".github"))continue;
   await walk(path.join(dir,child.name),depth+1);
  }else if(child.isFile()&&["index.html","dashboard.html","app.html"].includes(child.name.toLowerCase())){
   targets.push(path.join(dir,child.name));
  }else if(depth===0&&child.isFile()&&child.name.toLowerCase().endsWith(".html")){
   targets.push(path.join(dir,child.name));
  }
 }
}
await walk(root);
const aireberPublic=path.join(root,"aireber","public");
await fs.mkdir(aireberPublic,{recursive:true});
for(const asset of ["planetbintang-config.js","planetbintang-config-client.js","planetbintang-config-bridge.js"]){
 const source=path.join(root,asset);
 await fs.copyFile(source,path.join(root,"aireber",asset));
 await fs.copyFile(source,path.join(aireberPublic,asset));
}
let changed=0,skipped=0;
const newline=String.fromCharCode(10);
for(const file of targets){
 const relative=path.relative(root,file).split(path.sep).join("/");
 if(relative==="planetbintang-config.html")continue;
 let html=await fs.readFile(file,"utf8");
 const prefix=relative==="aireber/index.html"?"./":"../".repeat(relative.split("/").length-1);
 const tags=[];
 if(!html.toLowerCase().includes("planetbintang-config.js"))tags.push('<script src="'+prefix+'planetbintang-config.js" defer></script>');
 if(!html.toLowerCase().includes("planetbintang-config-client.js"))tags.push('<script src="'+prefix+'planetbintang-config-client.js" defer></script>');
 if(!html.toLowerCase().includes("planetbintang-config-bridge.js"))tags.push('<script src="'+prefix+'planetbintang-config-bridge.js" defer></script>');
 if(!tags.length){skipped++;continue;}
 const lower=html.toLowerCase();
 let at=lower.lastIndexOf("</body>");
 if(at<0)at=lower.lastIndexOf("</html>");
 if(at<0){skipped++;continue;}
 html=html.slice(0,at)+newline+tags.join(newline)+newline+html.slice(at);
 await fs.writeFile(file,html);
 changed++;
}
console.log(JSON.stringify({scanned:targets.length,changed,skipped}));
