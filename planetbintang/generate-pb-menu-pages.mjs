import fs from 'node:fs/promises';
const registry=JSON.parse(await fs.readFile('planetbintang/pb-menu-registry.json','utf8'));
for(const item of registry.menus){
 const content=[
  'PB-MENU/1',
  'ACCOUNT=PUTIHBIRU',
  'LABEL='+item.label,
  'CATEGORY='+item.category,
  'URI='+item.uri,
  'ROUTE='+item.route,
  'ROOT=./',
  'PROTOCOL=pb://'
 ].join('\n')+'\n';
 await fs.writeFile(item.file,content);
}
console.log('Generated '+registry.menus.length+' extensionless PB menu files in repository root.');
