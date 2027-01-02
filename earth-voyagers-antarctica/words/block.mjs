// Change the word filter without writing a bad word into any file.
//   node words/block.mjs check "a whole line"     what happens to it, in a party and on the public server
//   node words/block.mjs add   "word" ["word"...] block these words from now on
//   node words/block.mjs free  "word" ["word"...] stop blocking them
//   node words/block.mjs allow "word" ["word"...] let them through on the public server as well
import fs from 'node:fs';import N from '../server/shared.js';
const F=f=>new URL(f,import.meta.url),bin=fs.readFileSync(F('words.bin')),[how,...L]=process.argv.slice(2);let text=fs.readFileSync(F('friendly.txt'),'utf8');
N.setWords(bin,text);const {bare,likes,fnv,chk}=N.filter,W=N.WL;
if(how==='check')for(const l of L){const a=N.cleanChat(l),b=N.cleanChat(l,true);console.log(JSON.stringify(l),'| party:',a.ok?'goes through':'blocked ('+a.why+')','| public server:',b.ok?'goes through':'blocked ('+b.why+(b.word?': '+b.word:'')+')');}
else if(how==='add'||how==='free'){const P={b:pairs(W.b),p:pairs(W.p),s:pairs(W.s)};
  for(const l of L){const many=l.trim().split(/\s+/).length>1;for(const k of new Set([bare(l),likes(l)]))if(k){const q=fnv(k)+','+chk(k);if(how==='add')P[many?'p':'b'].add(q);else for(const s of Object.values(P))s.delete(q);}}
  const S=Object.values(P).map(s=>[...s].map(x=>x.split(',').map(Number)).sort((a,b)=>a[0]-b[0])),n=S.reduce((a,s)=>a+s.length,0),out=Buffer.alloc(16+5*n);out.write('EVW2',0);S.forEach((s,i)=>out.writeUInt32LE(s.length,4+4*i));let o=16;for(const s of S){for(const v of s){out.writeUInt32LE(v[0],o);o+=4;}for(const v of s)out[o++]=v[1];}fs.writeFileSync(F('words.bin'),out);console.log('done, the list has',n,'entries');}
else if(how==='allow'){const [f,k]=text.split('\n');fs.writeFileSync(F('friendly.txt'),[...new Set([...f.split(' '),...L.map(w=>w.toLowerCase())])].filter(Boolean).sort().join(' ')+'\n'+k+'\n');console.log('done');}
else console.log('Use: check, add, free or allow. See the top of this file.');
function pairs(a){const s=new Set();for(let i=0;i<a.h.length;i++)s.add(a.h[i]+','+a.c[i]);return s;}
