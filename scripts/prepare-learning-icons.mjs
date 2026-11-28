import{mkdir,writeFile}from'node:fs/promises';
const dir=new URL('../src/assets/learning/tabler/',import.meta.url);await mkdir(dir,{recursive:true});
const head=await fetch('https://api.github.com/repos/tabler/tabler-icons/commits/main',{headers:{'User-Agent':'EnglishFoundations-local-build'}});if(!head.ok)throw Error('Cannot resolve icon revision');const sha=(await head.json()).sha;
const names=['book','apple','user','users','school','clock','calendar','bus','bike','message-circle','bulb','mail','heart','map-pin','pencil','check','x','arrow-right','volume','cloud-rain'];
const license=await fetch(`https://raw.githubusercontent.com/tabler/tabler-icons/${sha}/LICENSE`);if(!license.ok)throw Error('Missing licence');await writeFile(new URL('LICENSE',dir),await license.text());
for(const name of names){const response=await fetch(`https://raw.githubusercontent.com/tabler/tabler-icons/${sha}/icons/outline/${name}.svg`);if(!response.ok)throw Error(name+' '+response.status);const svg=await response.text();if(!svg.includes('<svg')||/<script|<foreignObject|\son\w+=|(?:href|src)=/i.test(svg))throw Error('Unexpected SVG content '+name);await writeFile(new URL(name+'.svg',dir),svg);}
await writeFile(new URL('source.json',dir),JSON.stringify({project:'Tabler Icons',url:'https://github.com/tabler/tabler-icons',revision:sha,license:'MIT',copyright:'Paweł Kuna',files:names.map(name=>name+'.svg'),changes:'Unmodified icons, composed inside original lesson diagrams.'},null,2)+'\n');
console.log(`Downloaded ${names.length} Tabler outline icons at ${sha}; MIT licence saved.`);
