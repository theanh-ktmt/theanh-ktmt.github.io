import fs from 'node:fs';
const file='src/data/english-pronunciation.json';
const data=JSON.parse(fs.readFileSync(file,'utf8'));
// Editorial broad transcriptions for phrases / entries absent from the API.
// Accent and connected speech vary; these are not attributed to Oxford or Wiktionary.
const additions={Monday:'/ˈmʌndeɪ/', 'wake up':'/weɪk ʌp/', 'artificial intelligence':'/ˌɑːtɪˈfɪʃəl ɪnˈtelɪdʒəns/',education:'/ˌedʒʊˈkeɪʃən/',impact:'/ˈɪmpækt/', 'make a mistake':'/meɪk ə mɪˈsteɪk/', 'do homework':'/duː ˈhəʊmwɜːk/', 'take a break':'/teɪk ə breɪk/', 'pay attention':'/peɪ əˈtenʃən/', 'catch a bus':'/kætʃ ə bʌs/', 'make a decision':'/meɪk ə dɪˈsɪʒən/', 'look up':'/lʊk ʌp/', 'find out':'/faɪnd aʊt/', 'give up':'/ɡɪv ʌp/', 'look after':'/lʊk ˈɑːftə/', 'in addition':'/ɪn əˈdɪʃən/', 'for example':'/fər ɪɡˈzɑːmpəl/', 'as a result':'/æz ə rɪˈzʌlt/', 'in contrast':'/ɪn ˈkɒntrɑːst/',analyse:'/ˈænəlaɪz/',summarise:'/ˈsʌməraɪz/',memorise:'/ˈmeməraɪz/',organise:'/ˈɔːɡənaɪz/',repeat:'/rɪˈpiːt/',progress:'/ˈprəʊɡres/',confidence:'/ˈkɒnfɪdəns/',respond:'/rɪˈspɒnd/',project:'/ˈprɒdʒekt/',appropriate:'/əˈprəʊpriət/',complex:'/ˈkɒmpleks/',particular:'/pəˈtɪkjələ/',practical:'/ˈpræktɪkəl/',renewable:'/rɪˈnjuːəbəl/'};
for(const [term,ipa]of Object.entries(additions)) if(!data[term]) data[term]={ipa,source:'English Foundations · editorial IPA',sourceUrl:null,license:null};
data.record = {ipa:'/rɪˈkɔːd/',source:'English Foundations · editorial IPA (verb)',sourceUrl:null,referenceUrl:'https://dictionary.cambridge.org/pronunciation/english/record',license:null};
data.contrast = {ipa:'/kənˈtrɑːst/',source:'English Foundations · editorial IPA (verb)',sourceUrl:null,referenceUrl:'https://dictionary.cambridge.org/pronunciation/english/contrast',license:null};
fs.writeFileSync(file,JSON.stringify(data,null,2)+'\n');
console.log('Pronunciation entries:',Object.keys(data).length);
