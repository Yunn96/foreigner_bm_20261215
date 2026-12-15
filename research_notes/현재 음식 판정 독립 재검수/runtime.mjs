import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {applyMealScope,applyDiningScope} from './snapshot_private/src/catalog.js';
import {applyDietaryCorrections} from './snapshot_private/src/corrections.js';
import {applyIngredientGuards} from './snapshot_private/src/ingredient-guards.js';
import {applyIngredientDetails} from './snapshot_private/src/ingredient-details.js';
export const out=path.dirname(fileURLToPath(import.meta.url));
export const root=path.resolve(out,'../..');
export const read=async name=>JSON.parse(await fs.readFile(path.join(out,name),'utf8'));
export const write=(name,data)=>fs.writeFile(path.join(out,name),JSON.stringify(data,null,2)+'\n');
export const sha=b=>createHash('sha256').update(b).digest('hex');
export const canonical=o=>JSON.stringify(o,(_,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort(([a],[b])=>a.localeCompare(b))):v);
export async function loadRuntime(){
 const r=n=>read('snapshot_private/public/data/'+n+'.json');
 let d=await r('catalog');d=applyMealScope(d,await r('meal-scope-country'));d=applyDiningScope(d,await r('dining-scope-census'));d=applyDietaryCorrections(d,await r('dietary-corrections'));d=applyIngredientGuards(d,await r('ingredient-guards'));return applyIngredientDetails(d,await r('ingredient-details'));
}
export {DEFAULT_STATE,evaluateFood,getPool,getDrawCandidates} from './snapshot_private/src/engine.js';
export {OPTION_POLICY} from './snapshot_private/src/policy.js';
