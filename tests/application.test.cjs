// Contrat fonctionnel exécuté dans un DOM simulé, sans dépendance.
const {readFileSync}=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
class Element {
  constructor(tag='div'){this.tag=tag;this.children=[];this.value='';this.dataset={};this.textContent='';}
  append(...items){this.children.push(...items);if(this.tag==='select'&&!this.value)this.value=items[0].value;}
  replaceChildren(){this.children=[];}
  click(){if(this.tag==='a') downloads.push({name:this.download,blob:blobs.get(this.href)});}
  remove(){} focus(){this.focused=true;} select(){this.selected=true;}
}
let downloads=[],blobs=new Map(),store=new Map(),confirmResult=true,broken=false,copyDenied=false,copied='';
const ids={};
for(const id of ['team','cards','prompt-filter','progress','status','storage-status','import','import-status','backup','ep','er','reset'])ids[id]=new Element(id==='team'||id==='prompt-filter'?'select':'div');
ids['prompt-filter'].value='all';
const context={window:{},document:{getElementById:id=>ids[id],createElement:tag=>new Element(tag),body:new Element()},
 localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>{if(broken)throw Error();store.set(k,v);},removeItem:k=>store.delete(k)},
 navigator:{clipboard:{writeText:async t=>{if(copyDenied)throw Error();copied=t;}}},
 URL:{createObjectURL:b=>{const k='blob:'+blobs.size;blobs.set(k,b);return k;},revokeObjectURL:()=>{}},
 Blob,Date,confirm:()=>confirmResult,setTimeout:fn=>fn()};
vm.createContext(context);
const source=readFileSync('assets/js/atelier.js','utf8');
vm.runInContext(readFileSync('assets/js/prompts.js','utf8'),context);
vm.runInContext(source,context);
const input=(field)=>ids.cards.children[0].children.find(e=>e.tag==='label'&&e.children[0]?.id==='P01-'+field).children[0];
const change=(field,value)=>{const e=input(field);e.value=value;e.oninput();};
const team=t=>{ids.team.value=t;ids.team.onchange();};
async function run(){
 assert.equal(ids.team.children.length,6);assert.equal(ids.cards.children.length,10);
 assert.equal(context.window.LNIA_PROMPTS.length,10);
 for(const p of context.window.LNIA_PROMPTS)assert.ok(readFileSync('prompts/'+p.id+'.md','utf8').replace(/\r\n/g,'\n').includes(p.prompt));
 change('response','Réponse fictive\n<img src=x onerror=alert(1)>');change('review','Relu : corrigé');
 assert.equal(ids.progress.value,1);assert.equal(input('response').value.includes('<img'),true);
 team('B02');assert.equal(input('response').value,'');change('response','B02 seulement');team('B01');assert.ok(input('response').value.startsWith('Réponse'));
 vm.runInContext(source,context);assert.ok(input('review').value.includes('corrigé'));
 ids['prompt-filter'].value='P01';ids['prompt-filter'].onchange();assert.equal(ids.cards.children.length,1);
 const copy=ids.cards.children[0].children.find(e=>e.tag==='button');await copy.onclick();assert.equal(copied,input('prompt').value);
 copyDenied=true;await copy.onclick();assert.equal(input('prompt').selected,true);
 ids.ep.onclick();ids.er.onclick();assert.equal(downloads[0].name,'B01-prompt.md');assert.equal(downloads[1].name,'B01-response.md');
 const prompts=await downloads[0].blob.text(),responses=await downloads[1].blob.text();
 assert.ok(prompts.includes('P10'));assert.ok(!prompts.includes('Réponse fictive'));assert.ok(responses.includes('Réponse fictive'));assert.ok(responses.includes('Relecture humaine'));assert.ok(responses.includes('[Non renseigné]'));assert.ok(!responses.includes('B02 seulement'));
 ids.backup.onclick();const backup=await downloads.at(-1).blob.text();assert.equal(downloads.at(-1).name,'B01-sauvegarde.json');
 confirmResult=false;ids.reset.onclick();assert.ok(input('response').value);confirmResult=true;ids.reset.onclick();assert.equal(input('response').value,'');team('B02');assert.equal(input('response').value,'B02 seulement');
 const restore=async text=>ids.import.onchange({target:{files:[{text:async()=>text}],value:'x'}});
 await restore(backup);assert.ok(ids['import-status'].textContent.startsWith('Import refusé'));assert.equal(input('response').value,'B02 seulement');
 team('B01');await restore('{bad');assert.equal(input('response').value,'');await restore(backup);assert.ok(input('response').value.startsWith('Réponse'));
 confirmResult=false;await restore(backup);confirmResult=true;
 broken=true;change('review','sans stockage');assert.ok(ids['storage-status'].textContent.includes('indisponible'));confirmResult=false;team('B02');assert.equal(ids.team.value,'B01');confirmResult=true;broken=false;
 store.set('lnia-comptable-B03','{bad');team('B03');assert.ok(ids['storage-status'].textContent.includes('invalide'));assert.equal(input('response').value,'');
 store.set('lnia-comptable-B04',JSON.stringify({P01:{response:42}}));team('B04');assert.equal(input('response').value,'');
 console.log('PASS : 10 prompts synchronisés, 6 binômes, édition, progression, isolation, rechargement, filtre, copie et repli, 2 exports, JSON restauration/refus, reset/annulation, stockage indisponible/corrompu. DOM simulé ; navigateur réel à tester.');
}
run().catch(e=>{console.error(e);process.exitCode=1;});
