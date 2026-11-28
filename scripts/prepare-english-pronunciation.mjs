import{readFile,writeFile,mkdir}from'node:fs/promises';
import{vocabulary}from'../drafts/english-foundations/english-content.mjs';
const file=new URL('../src/data/english-pronunciation.json',import.meta.url);await mkdir(new URL('../src/data/',import.meta.url),{recursive:true});
let cache={};try{cache=JSON.parse(await readFile(file,'utf8'));}catch{}
const queue=vocabulary.filter(w=>!cache[w.term]?.ipa);let cursor=0,found=0;
function cleanIpa(value){if(typeof value!=='string'||!value.trim())return null;return value.trim();}
async function get(word){for(let attempt=0;attempt<3;attempt++){
 try{const response=await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/'+encodeURIComponent(word.term),{signal:AbortSignal.timeout(12000)});
 if(response.status===429){await new Promise(r=>setTimeout(r,2000*(attempt+1)));continue;}if(!response.ok)return null;
 const data=await response.json();if(!Array.isArray(data))return null;
 const phonetics=data.flatMap(entry=>entry.phonetics||[]);const ipa=phonetics.map(p=>cleanIpa(p.text)).find(Boolean)||data.map(entry=>cleanIpa(entry.phonetic)).find(Boolean);if(!ipa)return null;
 const entry=data.find(entry=>entry.phonetic||entry.phonetics?.some(p=>p.text))||data[0];
 return {ipa,source:'Free Dictionary API / Wiktionary',sourceUrl:entry.sourceUrls?.find(u=>/^https:\/\//.test(u))||'https://dictionaryapi.dev/',license:entry.license||null};
 }catch{if(attempt===2)return null;}}
 return null;}
await Promise.all(Array.from({length:3},async()=>{while(cursor<queue.length){const word=queue[cursor++];const result=await get(word);if(result){cache[word.term]=result;found++;}if(cursor%30===0)await writeFile(file,JSON.stringify(cache,null,2)+'\n');await new Promise(r=>setTimeout(r,180));}}));
await writeFile(file,JSON.stringify(cache,null,2)+'\n');const missing=vocabulary.filter(word=>!cache[word.term]?.ipa).map(word=>word.term);
console.log(JSON.stringify({total:vocabulary.length,cached:Object.keys(cache).length,added:found,missing},null,2));
