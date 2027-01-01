import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
const here=path.dirname(fileURLToPath(import.meta.url));
const root=path.resolve(here,"../..");
const output=path.join(root,"aireber/system/registry.json");
const ignored=new Set([".git","node_modules","vendor","dist","build","coverage","cache","tmp","_site"]);
const known={aireber:"platform",galeri:"content",vmdesktopreic:"virtualization",vendordomain:"domain",webaplikasi:"application",rilemanajer:"storage",osmedia:"virtualization",ai:"artificial-intelligence",aircloud:"cloud",ptlelektronik:"commerce",rile:"application",airz:"infrastructure",".github":"automation"};
const entries=[];
for(const item of await fs.readdir(root,{withFileTypes:true})){
 if(item.isFile()&&item.name.toLowerCase().endsWith(".html")){
  const name=item.name.replace(/\.html$/i,""),key=name.toLowerCase().replace(/[^a-z0-9._/-]+/g,"-");
  entries.push({serviceKey:"page/"+key,serviceName:name,category:"dashboard-page",path:item.name,entryPoint:item.name,metadata:{detectedBy:"root-html-scan"}});
  continue;
 }
 if(!item.isDirectory()||ignored.has(item.name)||(item.name.startsWith(".")&&item.name!==".github"))continue;
 const children=await fs.readdir(path.join(root,item.name),{withFileTypes:true}),names=new Set(children.map(x=>x.name));
 const signals=["index.html","index.htm","package.json","netlify.toml","README.md"];
 if(!signals.some(x=>names.has(x))&&!known[item.name.toLowerCase()])continue;
 const entryPoint=["index.html","index.htm","package.json","netlify.toml"].find(x=>names.has(x))||null;
 const key=item.name.toLowerCase().replace(/[^a-z0-9._/-]+/g,"-");
 entries.push({serviceKey:"service/"+key,serviceName:item.name,category:known[item.name.toLowerCase()]||"application",path:item.name,entryPoint:entryPoint?item.name+"/"+entryPoint:null,metadata:{detectedBy:"repository-root-scan",signals:children.filter(x=>x.isFile()).slice(0,20).map(x=>x.name)}});
}
entries.sort((a,b)=>a.category.localeCompare(b.category)||a.serviceName.localeCompare(b.serviceName));
await fs.mkdir(path.dirname(output),{recursive:true});
await fs.writeFile(output,JSON.stringify({product:"PlanetBintang",schemaVersion:1,generatedAt:new Date().toISOString(),source:"repository-root-scan",count:entries.length,services:entries},null,2)+"\n");
console.log("PlanetBintang registry generated:",entries.length);
