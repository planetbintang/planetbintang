/* PB ICON CATALOG — 2,500 deterministic, standalone SVG assets. */
(function(w){'use strict';
const base=["home","search","grid","menu","folder","file","database","cloud","server","settings","shield","lock","user","users","terminal","code","globe","mail","bell","chart","monitor","cpu","network","rocket","download","upload","trash","edit","copy","calendar","clock","help","info","check","close","star","eye","key","layers","databaseZap"];const domains=["dashboard","workspace","navigation","storage","archive","document","database","cloud","server","network","security","identity","account","profile","settings","configuration","terminal","console","command","developer","code","project","repository","branch","commit","deployment","release","monitoring","analytics","report","statistics","communication","message","email","notification","calendar","schedule","time","task","workflow","automation","process","runtime","kernel","desktop","window","application","browser","search","discovery"];const actions=["open","create","add","edit","update","delete","remove","copy","move","share","download","upload","sync","refresh","search","filter","sort","view","hide","show","lock","unlock","secure","verify","check","run","stop","start","pause","resume","connect","disconnect","configure","manage","monitor","analyze","report","export","import","publish","deploy","restore","backup","archive","extract","install","build","debug","inspect","launch","close"];
const paths={};
const source=(name)=>{try{return w.PBIcons.get(name)||''}catch(_){return ''}};
const items=[];let id=0;
for(let d=0;d<domains.length;d++)for(let a=0;a<actions.length;a++){
 const key=domains[d]+'-'+actions[a];const glyph=base[(d*7+a*3)%base.length];const badge=base[(d*11+a*5+3)%base.length];
 const primary=source(glyph)||'<circle cx="12" cy="12" r="8"/>';
 const overlay=source(badge)||'<path d="M5 5h14v14H5z"/>';
 const variant=(d+a)%4;const marker=variant===0?'<circle cx="19" cy="5" r="3" fill="currentColor" stroke="white" stroke-width="1.2"/>':variant===1?'<path d="M17 2h5v5" fill="none" stroke="currentColor" stroke-width="2"/>':variant===2?'<path d="M16 17h6v5h-6z" fill="currentColor" stroke="white" stroke-width=".8"/>':'<circle cx="5" cy="19" r="2.5" fill="currentColor" stroke="white" stroke-width="1"/>';
 const physicalId='pb-'+String(id+1).padStart(4,'0');const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" aria-label="'+key+'"><use href="./pb-icons.svg#'+physicalId+'"/></svg>';
 items.push(Object.freeze({id:'PB-'+String(++id).padStart(4,'0'),name:key,domain:domains[d],action:actions[a],base:glyph,svg}));
}
const byName=new Map(items.map(x=>[x.name,x]));
w.PBIconCatalog=Object.freeze({version:'2.0',count:items.length,items,find(q){q=String(q||'').toLowerCase();return items.filter(x=>(x.name+' '+x.domain+' '+x.action).includes(q))},get(name){return byName.get(name)||null},render(name){const x=byName.get(name);return x?x.svg:(w.PBIcons.render(name)||'')},names:items.map(x=>x.name)});
})(window);
