import fs from 'node:fs/promises';
import path from 'node:path';
import {out,read,write,sha,OPTION_POLICY} from './runtime.mjs';
const allowed=new Set(['definite_conflict','possible_conflict','no_documented_conflict','unassessed']),ids=Object.keys(OPTION_POLICY);
const traces=await read('current_trace_private.json'),traceMap=new Map(traces.cases.map(r=>[r.foodId,r]));
const refs={},checks=[],freezes={},primary=new Map(),overlap=[];
for(const letter of ['a','b']){
 const fname=`reader_${letter}/reference.json`,r=await read(fname),packet=await read(`reader_${letter}_packet.json`),expected=new Map(packet.cases.map(x=>[x.caseId,x]));
 if(!Array.isArray(r.cases)||r.cases.length!==expected.size)throw Error('Wrong case count '+letter);
 const seen=new Set();
 for(const c of r.cases){const p=expected.get(c.caseId);if(!p||seen.has(c.caseId)||c.foodId!==p.foodId||c.assignmentRole!==p.assignmentRole)throw Error('Unexpected case '+letter+' '+c.caseId);seen.add(c.caseId);
  const options=Array.isArray(c.options)?c.options:Object.entries(c.options).map(([optionId,v])=>({optionId,...v}));
  if(options.length!==9||new Set(options.map(o=>o.optionId)).size!==9||options.some(o=>!ids.includes(o.optionId)||!allowed.has(o.status)))throw Error('Bad options '+c.caseId);
  const sources=new Map(c.sources.map(s=>[s.sourceId,s]));const ingredients=new Map(c.ingredients.map(i=>[i.id,i]));
  if(![...sources.values()].some(s=>s.status==='read')&&options.some(o=>o.status!=='unassessed'))throw Error('No directly read source '+c.caseId);
  for(const o of options){if(!o.rationale)throw Error('No rationale '+c.caseId+'/'+o.optionId);for(const sid of o.sourceIds||[])if(!sources.has(sid))throw Error('Unknown option source '+sid);
   for(const iid of o.evidenceIngredientIds||[])if(!ingredients.has(iid))throw Error('Unknown option ingredient '+iid);
   if(['definite_conflict','possible_conflict'].includes(o.status)&&(!(o.evidenceIngredientIds||[]).length||!(o.sourceIds||[]).some(sid=>sources.get(sid)?.status==='read')))throw Error('Unsupported conflict '+c.caseId+'/'+o.optionId);
  }
  for(const i of ingredients.values()){for(const sid of i.sourceIds||[])if(!sources.has(sid))throw Error('Unknown ingredient source '+sid);}
  const normalized={...c,options};if(c.assignmentRole==='primary')primary.set(c.foodId,{reader:letter,reference:normalized});else overlap.push({reader:letter,reference:normalized});
  checks.push({reader:letter,caseId:c.caseId,options:9,sources:sources.size,readSources:[...sources.values()].filter(s=>s.status==='read').length});
 }
 refs[letter]=r;freezes[fname]=sha(await fs.readFile(path.join(out,fname)));
 for(const name of ['source_ledger.json','notes.md']){try{freezes[`reader_${letter}/${name}`]=sha(await fs.readFile(path.join(out,`reader_${letter}/${name}`)));}catch(e){if(e.code!=='ENOENT')throw e;}}
}
if(primary.size!==35)throw Error('Expected35 primary');
const frozen={frozenAt:new Date().toISOString(),scope:'Independent AI references before app comparison and adjudication. Do not overwrite references after comparison.',files:freezes,validation:{caseReadings:checks.length,primary:primary.size,overlap:overlap.length,optionReadings:checks.length*9,checks}};
try{const existing=await read('reference_freeze.json');if(JSON.stringify(existing.files)!==JSON.stringify(freezes))throw Error('Frozen references changed');}catch(e){if(e.code==='ENOENT')await write('reference_freeze.json',frozen);else throw e;}
const rows=[];for(const [fid,p] of primary){const t=traceMap.get(fid);for(const o of p.reference.options){const before=t.outputs[o.optionId];rows.push({foodId:fid,nameEn:t.nameEn,caseId:p.reference.caseId,primaryReader:p.reader,optionId:o.optionId,reference:o,historicalApp:before.historical,currentApp:before.current,currentSelectedFullVisible:before.actualPools[`${t.selectedCountry}|explore|all`].visible,currentSelectedMealVisible:before.actualPools[`${t.selectedCountry}|explore|everyday`].visible,observedMismatch:o.status==='definite_conflict'&&before.current.status!=='fail'?'definite_reference_missing_fail':o.status==='possible_conflict'&&before.current.status==='fail'?'possible_reference_app_fail':null});}}
const disagreements=[];let overlapEqual=0;for(const r of overlap){const p=primary.get(r.reference.foodId).reference;for(const o of r.reference.options){const po=p.options.find(x=>x.optionId===o.optionId);if(po.status===o.status)overlapEqual++;else disagreements.push({foodId:r.reference.foodId,nameEn:r.reference.nameEn,optionId:o.optionId,primary:po,overlap:o});}}
const metrics={primaryFoods:35,primaryPairs:315,readings:checks.length,overlapPairs:overlap.length*9,overlapExactStatusEqual:overlapEqual,overlapStatusDisagreements:disagreements.length,definite:rows.filter(r=>r.reference.status==='definite_conflict').length,definiteMissingFail:rows.filter(r=>r.reference.status==='definite_conflict'&&r.currentApp.status!=='fail').length,definiteCurrentlyExposed:rows.filter(r=>r.reference.status==='definite_conflict'&&r.currentSelectedFullVisible).length,possibleAppFail:rows.filter(r=>r.reference.status==='possible_conflict'&&r.currentApp.status==='fail').length};
await write('reference_current_comparison_private.json',{status:'UNADJUDICATED_SELECTED_REVISIT_REFERENCE_COMPARISON',generatedAt:new Date().toISOString(),metrics,overlapDisagreements:disagreements,rows});console.log(JSON.stringify(metrics));
