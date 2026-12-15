/** Run once only after coordinator FREEZE; never reroll after inspecting sampled outcomes. */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
const out = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(out, '../..');
const old = path.resolve(out, '../음식 데이터 독립 표본 검수');
const frozen = path.join(out, 'snapshot_private');
const seed = 'BiteTrip-stabilization-holdout-2026-11-04-v1';
const hash = x => createHash('sha256').update(x).digest('hex');
const key = (label, id) => hash(`${seed}|${label}|${id}`);
const uniform = label => Number.parseInt(key(label, 'start').slice(0, 13), 16) / 2**52;
const write = (name, obj) => fs.writeFile(path.join(out, name), JSON.stringify(obj, null, 2)+'\n');
const oldRead = async name => JSON.parse(await fs.readFile(path.join(old,name),'utf8'));
if (!process.argv.includes('--freeze')) throw new Error('No action: --freeze and explicit completed freeze_request.json required.');
const request=JSON.parse(await fs.readFile(path.join(out,'freeze_request.json'),'utf8'));
if(request.authorization!=='FREEZE' || request.sourceReadFoodIdsComplete!==true || !Array.isArray(request.sourceReadFoodIds) || !Array.isArray(request.runtimePipeline))throw new Error('Missing explicit FREEZE, final source-read exclusions, or exact app runtime pipeline.');
try {await fs.access(path.join(frozen,'freeze.json'));throw new Error('Freeze already exists: never overwrite or reroll.');} catch(e){if(e.code!=='ENOENT')throw e;}
const oldSnapshot=await oldRead('snapshot_hashes.json');
for(const [name,s] of Object.entries(oldSnapshot.artifacts))if(hash(await fs.readFile(path.join(old,name)))!==s.sha256)throw new Error('Prior frozen artifact changed: '+name);
for(const [name,s] of Object.entries(oldSnapshot.sourceInputs))if(hash(await fs.readFile(path.join(old,s.snapshot)))!==s.sha256)throw new Error('Prior frozen source changed: '+name);
for(const [letter,s] of Object.entries(await oldRead('reference_freezes.json')))if(hash(await fs.readFile(path.join(old,s.filename)))!==s.sha256)throw new Error('Prior reference changed: '+letter);
const oldFiles={};
async function inventory(dir,relative='') {for(const e of await fs.readdir(dir,{withFileTypes:true})){if(e.name==='__pycache__')continue;const rel=path.join(relative,e.name);if(e.isDirectory())await inventory(path.join(dir,e.name),rel);else oldFiles[rel]=hash(await fs.readFile(path.join(dir,e.name)));}}
await inventory(old);await write('previous_audit_hashes.json',{algorithm:'SHA256',base:'../음식 데이터 독립 표본 검수',files:oldFiles});
const inputMap={};
const addInput=relative=>{const name=path.basename(relative);if(inputMap[name]&&inputMap[name]!==relative)throw Error('Snapshot basename collision');inputMap[name]=relative;};
addInput('mvp/food-roulette/public/data/catalog.json');
for(const e of await fs.readdir(path.join(root,'mvp/food-roulette/src')))if(e.endsWith('.js'))addInput('mvp/food-roulette/src/'+e);
for(const step of request.runtimePipeline){addInput(step.module);addInput(step.data);}
for(const extra of request.additionalInputs||[])addInput(extra);
await fs.mkdir(frozen,{recursive:true});const inputs={};
for(const [name,relative] of Object.entries(inputMap)) {const bytes=await fs.readFile(path.join(root,relative));await fs.writeFile(path.join(frozen,name),bytes);inputs[relative]={snapshot:'snapshot_private/'+name,sha256:hash(bytes),bytes:bytes.length};}
for(const [relative,record] of Object.entries(inputs))if(hash(await fs.readFile(path.join(root,relative)))!==record.sha256)throw Error('App changed while freezing: '+relative);
if(!inputMap['package.json'])await fs.writeFile(path.join(frozen,'package.json'),'{"type":"module"}\n');
const freeze={frozenAt:new Date().toISOString(),seed,inputs,request};
await write('snapshot_private/freeze.json',freeze);
const read=async name=>JSON.parse(await fs.readFile(path.join(frozen,name),'utf8'));
const catalogModule=await import(pathToFileURL(path.join(frozen,'catalog.js')));
const {getMealReview}=catalogModule;
const {DEFAULT_STATE,evaluateFood,getPool}=await import(pathToFileURL(path.join(frozen,'engine.js')));
const {OPTION_POLICY}=await import(pathToFileURL(path.join(frozen,'policy.js')));
let data=await read('catalog.json');
for(const step of request.runtimePipeline){const module=await import(pathToFileURL(path.join(frozen,path.basename(step.module))));if(typeof module[step.exportName]!=='function')throw Error('Missing pipeline export');data=module[step.exportName](data,await read(path.basename(step.data)));}
const poolCache = new Map();
function cachedPool(data, state) {
 const key = JSON.stringify(state);
 if (!poolCache.has(key)) poolCache.set(key, getPool(data, state));
 return poolCache.get(key);
}
if(data.foods.length!==2244 || data.countries.length!==83)throw new Error('Unexpected runtime population; stop for explicit protocol revision.');
await write('runtime_after.json',data);
const oldManifest=await oldRead('sample_manifest.json');
const previousManifest=JSON.parse(await fs.readFile(path.join(out,'../음식 판정 교정과 재검증/sample_manifest.json'),'utf8'));
const thirdManifest=JSON.parse(await fs.readFile(path.join(out,'../남은 식이 판정 후속 검수/sample_manifest.json'),'utf8'));
const excludedIds=new Set([...oldManifest.sample.map(r=>r.foodId),...previousManifest.sample.map(r=>r.foodId),...thirdManifest.sample.map(r=>r.foodId),...request.sourceReadFoodIds]);
const runtimeIds=new Set(data.foods.map(f=>f.id));
if(request.sourceReadFoodIds.some(id=>!runtimeIds.has(id)))throw Error('Unknown food ID in contamination list');
await write('holdout_exclusions.json',{oldAuditFoodIds:[...oldManifest.sample,...previousManifest.sample,...thirdManifest.sample].map(r=>r.foodId),repairSourceReadFoodIds:request.sourceReadFoodIds,combinedExcludedFoodIds:[...excludedIds].sort(),changedScopeFoodIds:request.changedScopeFoodIds||[],sourceReadFoodIdsComplete:true,reason:'Exclude ALL THREE prior audits and all food identities source-read during all repairs; metadata-only census scanning does not count as new source reading.'});
const regions = {
 east_southeast_asia:'KR JP CN TW VN TH ID MY SG PH KH LA MM MN',
 south_asia:'IN LK NP BD PK BT',
 middle_east_caucasus:'TR GE LB IR JO IL AE SA OM',
 europe:'IT FR ES PT DE GR PL UA GB IE BE NL CH AT HU CZ RO SE NO DK FI HR RS BA',
 africa:'MA ET NG GH EG ZA TN DZ KE TZ SN',
 americas:'MX BR PE AR US CA CO CL EC BO CR CU DO JM GT PA',
 oceania:'AU NZ FJ'
};
const regionOf=Object.fromEntries(Object.entries(regions).flatMap(([r,codes])=>codes.split(' ').map(c=>[c,r])));
const cohort=f=>{
 if(/^WP_D\d+$/.test(f.id)) {const n=Number(f.id.slice(4));return n<=150?'W1_initial':n<=627?'W2_country_expansion':n<=1083?'W3_diversity':'W4_final_collection';}
 return ({5:'W5_everyday_expansion',6:'W6_final_meal_enrichment',7:'W7_country_fifty',8:'W8_dining_diversity',9:'W9_all_country_census'})[Number(f.id[2])]||'UNMAPPED';
};
// Sampling descriptors only: NEVER food-fact or dietary labels. Priority resolves multiple catalog categories.
const type=f=>{
 const cats=f.categories.map(c=>c.toLowerCase());
 if(cats.some(c=>/dessert|sweet|cake|confection|cookie|biscuit|custard|pudding|pastry|tart|meringue|jelly|frozen/.test(c)))return 'sweet_baked_dessert';
 if(cats.some(c=>/soup|stew|porridge|hotpot|hot_pot|curry|pottage/.test(c)))return 'liquid_stew_curry';
 if(cats.some(c=>/rice|grain|bread|noodle|pasta|dumpling|sandwich|wrap|roll|staple|starch|flour|maize|corn/.test(c)))return 'grain_dough_staple';
 return 'other_solid_or_generic_meal';
};
const countriesByCode=new Map(data.countries.map(c=>[c.code,c]));
const fullFrame=data.foods.map(f=>{
 const contexts=[...(f.everydayCountries.length?f.everydayCountries:f.availableCountries)].sort((a,b)=>key('country:'+f.id,a).localeCompare(key('country:'+f.id,b)));
 const country=contexts[0];
 return {foodId:f.id,cohort:cohort(f),foodType:type(f),country,region:regionOf[country],contextKind:f.everydayCountries.includes(country)?'meal_destination':'culinary_country_nonmeal',countryFrameAssignment:'lowest fixed SHA256 among meal destinations, else available countries',allMealCountries:f.everydayCountries,allAvailableCountries:f.availableCountries,stratum:`${cohort(f)}|${type(f)}`};
});
const frame=fullFrame.filter(r=>!excludedIds.has(r.foodId));
if(frame.length<48)throw Error('Untouched frame smaller than n=48');
if(frame.some(r=>!r.region||r.cohort==='UNMAPPED'))throw Error('Unmapped frame');
const grouped=new Map();for(const row of frame){if(!grouped.has(row.stratum))grouped.set(row.stratum,[]);grouped.get(row.stratum).push(row);}
const strata=[...grouped].sort(([a],[b])=>a.localeCompare(b)).map(([id,rows])=>({id,N:rows.length,n:1,rows}));
const weightTotal=strata.reduce((s,h)=>s+Math.sqrt(h.N),0);
if(strata.length>48)throw Error('More nonempty strata than primary probability sample');
for(let i=strata.length;i<48;i++){
 const h=strata.filter(h=>h.n<h.N).sort((a,b)=>(48*Math.sqrt(b.N)/weightTotal-b.n)-(48*Math.sqrt(a.N)/weightTotal-a.n)||a.id.localeCompare(b.id))[0];h.n++;
}
let selected=[];
for(const h of strata){
 const ordered=[...h.rows].sort((a,b)=>a.region.localeCompare(b.region)||a.country.localeCompare(b.country)||key('within_country',a.foodId).localeCompare(key('within_country',b.foodId)));
 const start=uniform('stratum:'+h.id), interval=h.N/h.n;
 for(let j=0;j<h.n;j++) selected.push({...ordered[Math.floor((start+j)*interval)],sampleArm:'probability',inclusionProbability:h.n/h.N,designWeight:h.N/h.n});
 h.start=start;h.interval=interval;
}
const byId=new Map(data.foods.map(f=>[f.id,f]));const selectedIds=new Set(selected.map(r=>r.foodId));
const riskDefs=[
 {id:'explicit_alternative_structure',predicate:f=>f.ingredients.some(i=>i.choiceGroupId||i.choiceOperator==='OR'||i.unresolvedAlternatives)},
 {id:'typical_optional_or_variant_roles',predicate:f=>f.ingredients.some(i=>['typical','optional','variant_only'].includes(i.presence))},
 {id:'composite_or_origin_dependent_ingredients',predicate:f=>f.ingredients.some(i=>/broth|stock|sauce|paste|sausage|lard|gelatin|rennet|meat|offal|bouillon|seasoning|gravy|fat|dashi/i.test(i.raw))},
 {id:'sparse_recent_generic_records',predicate:f=>/^WP[5-9]_/.test(f.id)&&(f.ingredients.length<=2||f.categories.every(c=>['meal','main'].includes(c)))}
];
let risks=[];const countryUse=new Map(selected.map(r=>[r.country,selected.filter(z=>z.country===r.country).length]));
for(const risk of riskDefs)for(let i=0;i<3;i++){
 const eligible=frame.filter(r=>!selectedIds.has(r.foodId)&&risk.predicate(byId.get(r.foodId)));
 eligible.sort((a,b)=>(countryUse.get(a.country)||0)-(countryUse.get(b.country)||0)||key(risk.id,a.foodId).localeCompare(key(risk.id,b.foodId)));
 const row=eligible[0]; if(!row)throw new Error('Risk cell exhausted');
 risks.push({...row,sampleArm:'risk_targeted',riskCriterion:risk.id,inclusionProbability:null,designWeight:null});selectedIds.add(row.foodId);countryUse.set(row.country,(countryUse.get(row.country)||0)+1);
}
const sample=[...selected,...risks].sort((a,b)=>key('blind_case_order',a.foodId).localeCompare(key('blind_case_order',b.foodId))).map((r,i)=>({...r,caseId:`BTS${String(i+1).padStart(3,'0')}`}));
if(sample.length!==60||new Set(sample.map(r=>r.foodId)).size!==60)throw Error('Duplicate or wrong count');
const optionDefs=Object.entries(OPTION_POLICY).map(([id,p])=>({id,scopeEn:p.selectionScopeEn,scopeKo:p.selectionScopeKo}));
const compactEvaluation=e=>({status:e.status,discoverable:e.discoverable,excludedFromExploration:e.excludedFromExploration,explorationEligible:e.discoverable&&e.status!=='fail'&&!e.excludedFromExploration,strictEligible:e.discoverable&&!['fail','unknown'].includes(e.status)&&!e.excludedFromExploration,reasons:e.reasons.map(r=>({type:r.type,ingredientIds:r.ingredientIds,profileId:r.profileId,evidenceUrls:r.evidenceUrls}))});
const allBaseline=data.foods.map(f=>({foodId:f.id,options:Object.fromEntries(optionDefs.map(o=>[o.id,compactEvaluation(evaluateFood(f,{...DEFAULT_STATE,selectedOptions:[o.id]},data))]))}));
const baseById=new Map(allBaseline.map(r=>[r.foodId,r]));
const baselineFor=rows=>rows.map(row=>{
 const food=byId.get(row.foodId);const poolResults={};
 for(const opt of optionDefs){poolResults[opt.id]={};for(const mode of ['strict','explore'])for(const foodScope of ['all','everyday']){
 const pool=cachedPool(data,{...DEFAULT_STATE,country:row.country,selectedOptions:[opt.id],mode,foodScope});
 poolResults[opt.id][`${mode}_${foodScope}`]={inAll:pool.all.some(f=>f.id===food.id),visible:pool.visible.some(f=>f.id===food.id),excluded:pool.excluded.some(f=>f.id===food.id),unknown:pool.unknown.some(f=>f.id===food.id)};
 }}
 return {...row,food,optionOutputs:baseById.get(row.foodId).options,poolResults};
});
const baselineSample=baselineFor(sample);
await write('paired_baseline_after.json',{frozenAt:freeze.frozenAt,scope:'Same previous60 reference benchmark after followup; tuned sample, not fresh accuracy',sample:baselineFor(thirdManifest.sample)});
await write('baseline_private.json',{frozenAt:freeze.frozenAt,scope:'after repairs, before any fresh source read; auditors must not open this file',allFoodSingleOptionOutputs:allBaseline,sample:baselineSample});
const primaryPackets={a:[],b:[],c:[]};
// Equal 16 probability + 4 risk per auditor. The arm and sampling descriptors stay private.
for(const arm of ['probability','risk_targeted'])sample.filter(r=>r.sampleArm===arm).sort((a,b)=>key('packet_order',a.caseId).localeCompare(key('packet_order',b.caseId))).forEach((r,i)=>primaryPackets[['a','b','c'][i%3]].push(r));
const toBlind=(r,role)=>{
 const f=byId.get(r.foodId),review=getMealReview(f,r.country);
 return {caseId:r.caseId,assignmentRole:role,dishNameEn:f.nameEn,dishNameKo:f.nameKo,localNames:f.localNames,
  compositionScope:f.scope||'No additional composition qualifier recorded',
  variantScope:'Audit the exact named dish and any qualifier in its name. If a broad page contains multiple regional or optional forms, reconstruct them separately; do not merge them. If the name cannot identify the intended form, mark scope unresolved.',
  selectedContext:{countryCode:r.country,countryNameEn:countriesByCode.get(r.country).nameEn,claimToAssess:r.contextKind==='meal_destination'?'food identity plus use as a familiar local meal at this destination':'food identity and culinary country association; no everyday-meal claim'},
  sourceLocators:{foodFacts:[...new Set(f.sourceUrls)],usage:[...new Set((review?.usageEvidence||[]).map(e=>e.url||e.sourceUrl).filter(Boolean))]}};
};
const assignments=[];
for(const [i,letter] of ['a','b','c'].entries()){
 const primary=primaryPackets[letter].sort((a,b)=>a.caseId.localeCompare(b.caseId));
 const next=['a','b','c'][(i+1)%3];
 const overlap=primaryPackets[next].sort((a,b)=>key('overlap',a.caseId).localeCompare(key('overlap',b.caseId))).slice(0,2);
 const cases=[...primary.map(r=>toBlind(r,'primary')),...overlap.map(r=>toBlind(r,'overlap_quality_check'))];
 await write(`audit_${letter}_blind.json`,{auditId:'BiteTrip-stabilization-holdout-2026-11-04-v1',packet:letter,options:optionDefs,instructionsFile:'protocol_blind.md',outputSchema:'output_schema.json',cases});
 assignments.push({packet:letter,primaryCaseIds:primary.map(r=>r.caseId),overlapCaseIds:overlap.map(r=>r.caseId)});
}
const countsBy=(rows,key)=>Object.fromEntries([...new Set(rows.map(r=>r[key]))].sort().map(k=>[k,rows.filter(r=>r[key]===k).length]));
const coverage=rows=>({primaryCases:rows.length,countryCount:new Set(rows.map(r=>r.country)).size,countries:countsBy(rows,'country'),regions:countsBy(rows,'region'),cohorts:countsBy(rows,'cohort'),types:countsBy(rows,'foodType'),contexts:countsBy(rows,'contextKind')});
await write('sample_manifest.json',{auditId:'BiteTrip-stabilization-holdout-2026-11-04-v1',seed,frozenAt:freeze.frozenAt,frameUnit:'one current runtime food; one reproducibly assigned country context, not a country-food probability sample',populationFoods:2244,eligibleHoldoutFoods:frame.length,excludedFoodCount:excludedIds.size,exclusionScope:'Prior240 plus all source-read food IDs from all repairs; infer only to remaining food frame',populationCountries:83,populationMealFoods:data.foods.filter(f=>f.everydayCountries.length).length,populationMealLinks:data.foods.reduce((s,f)=>s+f.everydayCountries.length,0),samplingDesign:'collection-cohort x mechanically collapsed catalog type strata; sqrt allocation; country-and-region ordered equal-probability systematic selection within strata',countryScope:'Implicit geographic stratification through sorted systematic selection; not fixed per-country quotas; cannot estimate all countries or links',strata:strata.map(({rows,...h})=>({...h,inclusionProbability:h.n/h.N})),coverage:{probability:coverage(sample.filter(r=>r.sampleArm==='probability')),risk:coverage(sample.filter(r=>r.sampleArm==='risk_targeted')),combinedDescriptiveOnly:coverage(sample)},riskCriteria:riskDefs.map(r=>({id:r.id,number:3,basis:'metadata only, no engine output or known error outcome used'})),singleSampleStrata:strata.filter(h=>h.n===1).length,assignments,frame,sample});
const hashFiles=['runtime_after.json','baseline_private.json','sample_manifest.json','audit_a_blind.json','audit_b_blind.json','audit_c_blind.json','freeze_holdout.mjs','paired_baseline_after.json','holdout_exclusions.json','previous_audit_hashes.json','freeze_request.json','protocol.md','protocol_blind.md','output_schema.json','compare_holdout.py','previous_research_hashes.json','acceptance_criteria.json'];
const fileHashes={};for(const name of hashFiles){const bytes=await fs.readFile(path.join(out,name));fileHashes[name]={sha256:hash(bytes),bytes:bytes.length};}
await write('snapshot_hashes.json',{algorithm:'SHA256',frozenAt:freeze.frozenAt,sourceInputs:freeze.inputs,artifacts:fileHashes});
console.log(JSON.stringify({frozenAt:freeze.frozenAt,strata:strata.length,coverage:{probability:coverage(sample.filter(r=>r.sampleArm==='probability')),risk:coverage(sample.filter(r=>r.sampleArm==='risk_targeted')),combined:coverage(sample)},packets:assignments.map(a=>({packet:a.packet,primary:a.primaryCaseIds.length,overlap:a.overlapCaseIds.length}))},null,2));
