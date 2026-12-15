import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {createHash} from 'node:crypto';
const out=path.dirname(fileURLToPath(import.meta.url)),root=path.resolve(out,'../..'), app=path.join(root,'mvp/food-roulette');
const hash=b=>createHash('sha256').update(b).digest('hex');
const write=(name,obj)=>fs.writeFile(path.join(out,name),JSON.stringify(obj,null,2)+'\n');
const snap=path.join(out,'snapshot_private');
try{await fs.access(path.join(out,'freeze_manifest.json'));throw Error('Already frozen; do not overwrite.');}catch(e){if(e.code!=='ENOENT')throw e;}
const inputs={};
for(const sub of ['src','public/data','tests','scripts']){await fs.mkdir(path.join(snap,sub),{recursive:true});for(const name of await fs.readdir(path.join(app,sub))){if(!/\.(js|mjs|py|json|css)$/.test(name))continue;const rel=path.join(sub,name),b=await fs.readFile(path.join(app,rel));await fs.writeFile(path.join(snap,rel),b);inputs[rel]={sha256:hash(b),bytes:b.length};}}
for(const name of ['package.json','index.html','server.mjs']){const b=await fs.readFile(path.join(app,name));await fs.writeFile(path.join(snap,name),b);inputs[name]={sha256:hash(b),bytes:b.length};}
const historical={};
async function inventory(dir){for(const e of await fs.readdir(dir,{withFileTypes:true})){if(e.name==='__pycache__'||e.name==='현재 음식 판정 독립 재검수')continue;const p=path.join(dir,e.name);if(e.isDirectory())await inventory(p);else {const b=await fs.readFile(p);historical[path.relative(root,p)]={sha256:hash(b),bytes:b.length};}}}
await inventory(path.join(root,'research_notes'));await inventory(path.join(root,'research'));
await write('historical_hashes.json',{algorithm:'SHA256',files:historical});
for(const [rel,h] of Object.entries(inputs))if(hash(await fs.readFile(path.join(app,rel)))!==h.sha256)throw Error('Live changed while freezing:'+rel);
const frozenAt=new Date().toISOString();await write('freeze_manifest.json',{auditId:'food-audit42-2026-11-10-v1',frozenAt,liveApp:'mvp/food-roulette',snapshot:'snapshot_private',inputs,policy:'No live app/data edits. Candidate only. Historical files unchanged, records compared temporally.'});
const load=async n=>JSON.parse(await fs.readFile(path.join(snap,'public/data/'+n+'.json'),'utf8'));
const cat=await import(pathToFileURL(path.join(snap,'src/catalog.js'))),cor=await import(pathToFileURL(path.join(snap,'src/corrections.js'))),guard=await import(pathToFileURL(path.join(snap,'src/ingredient-guards.js'))),details=await import(pathToFileURL(path.join(snap,'src/ingredient-details.js')));
let data=await load('catalog');data=cat.applyMealScope(data,await load('meal-scope-country'));data=cat.applyDiningScope(data,await load('dining-scope-census'));data=cor.applyDietaryCorrections(data,await load('dietary-corrections'));data=guard.applyIngredientGuards(data,await load('ingredient-guards'));data=details.applyIngredientDetails(data,await load('ingredient-details'));
await write('runtime_current_private.json',data);
const {OPTION_POLICY}=await import(pathToFileURL(path.join(snap,'src/policy.js')));
const options=Object.entries(OPTION_POLICY).map(([optionId,p])=>({optionId,definitionEn:p.selectionScopeEn,definitionKo:p.selectionScopeKo}));
const queue=JSON.parse(await fs.readFile(path.join(root,'research_notes/식이 판정 안정화와 사용시험 준비/fresh_review_queue.json'),'utf8'));
const gate=JSON.parse(await fs.readFile(path.join(root,'research_notes/식이 판정 안정화와 사용시험 준비/readiness_assessment.json'),'utf8'));
const overlapIds=new Set(gate.unadjudicatedGateSignals.map(x=>x.foodId));
const sorted=[...queue.cases].sort((a,b)=>a.foodId.localeCompare(b.foodId));
const byId=new Map(data.foods.map(x=>[x.id,x]));
const packets={a:[],b:[]},assignment=[];
for(const [i,q] of sorted.entries()){const letter=i%2?'b':'a',f=byId.get(q.foodId),other=letter==='a'?'b':'a';const row={caseId:'R42_'+q.foodId,foodId:f.id,nameEn:f.nameEn,nameKo:f.nameKo,localNames:f.localNames,country:q.country,namedScope:'Exact named dish and any geographic/form qualifier in its name. Country is a context, not a recipe selection. Keep optional, typical, regional and alternative forms separate. If the title does not identify the described form, mark scope unresolved.',sourceUrls:[...new Set(f.sourceUrls||[])]};packets[letter].push({...row,assignmentRole:'primary'});if(overlapIds.has(f.id))packets[other].push({...row,assignmentRole:'overlap_quality_check'});assignment.push({caseId:row.caseId,foodId:f.id,primary:letter,overlap:overlapIds.has(f.id)?other:null,historicalCaseId:q.caseId});}
for(const letter of ['a','b'])await write('reader_'+letter+'_packet.json',{auditId:'food-audit42-2026-11-10-v1',packet:letter,createdAt:frozenAt,options,instructionsFile:'protocol_blind.md',outputSchema:'reference_schema.json',cases:packets[letter].sort((a,b)=>a.caseId.localeCompare(b.caseId))});
await write('assignments_private.json',{caseCount:35,doubleRead:overlapIds.size,selection:'All35 prior queue cases. The8 foods carrying26 historical gate signals double-read. These are a selected revisit arm, not fresh estimates.',assignments:assignment});
console.log(JSON.stringify({frozenAt,foods:data.foods.length,countries:data.countries.length,historicalFiles:Object.keys(historical).length,semanticFiles:Object.keys(inputs).length,packets:Object.fromEntries(Object.entries(packets).map(([k,v])=>[k,{primary:v.filter(x=>x.assignmentRole==='primary').length,overlap:v.filter(x=>x.assignmentRole!=='primary').length}]))}));
