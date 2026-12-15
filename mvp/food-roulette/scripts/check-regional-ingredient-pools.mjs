import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {applyMealScope,applyDiningScope} from '../src/catalog.js';
import {applyDietaryCorrections} from '../src/corrections.js';
import {applyIngredientGuards} from '../src/ingredient-guards.js';
import {applyIngredientDetails} from '../src/ingredient-details.js';
import {applyRegionalIngredientReviews,REGIONAL_OPTIONS} from '../src/regional-ingredient-reviews.js';
import {DEFAULT_STATE,getPool,getDrawCandidates} from '../src/engine.js';

const load = name => JSON.parse(readFileSync(new URL('../public/data/'+name+'.json',import.meta.url)));
const expansion = load('meal-expansion-46'), layer = load('ingredient-reviews-47');
const base = applyIngredientDetails(applyIngredientGuards(applyDietaryCorrections(applyDiningScope(
  applyMealScope(load('catalog'),load('meal-scope-country')),load('dining-scope-census'),load('meal-enrichment'),
  load('meal-expansion-45'),expansion),load('dietary-corrections')),load('ingredient-guards')),load('ingredient-details'));
const data = applyRegionalIngredientReviews(base,layer), ids = new Set(expansion.foods.map(f=>f.id));
const reviews = new Map(layer.foods.map(x=>[x.foodId,x]));
const counts = Object.fromEntries(REGIONAL_OPTIONS.map(id=>[id,{FALSE:0,UNKNOWN:0}]));
const checked = new Set(), associations = new Set();
const observed = Object.fromEntries([...ids].map(id=>[id,{withoutConditions:{everyday:[],all:[]},decisions:{},enteredStrict:[],enteredExplore:[]}]));
let poolRuns=0, unfilteredRuns=0, filteredAdmissions=0, pairCountryChecks=0;
for (const {code:country} of data.countries) {
  for (const foodScope of ['everyday','all']) {
    const s={...DEFAULT_STATE,country,foodScope};
    const plain=getPool(data,s), before=getPool(base,s);
    const newIds=getDrawCandidates(plain).map(f=>f.id).filter(id=>ids.has(id));
    assert.deepEqual(new Set(getDrawCandidates(plain).map(f=>f.id)),new Set(getDrawCandidates(before).map(f=>f.id)));
    for (const id of newIds) {
      observed[id].withoutConditions[foodScope].push(country);
      associations.add(country+'|'+id);
    }
    unfilteredRuns++;
    for (const opt of REGIONAL_OPTIONS) for (const mode of ['strict','explore']) {
      const p=getPool(data,{...s,mode,selectedOptions:[opt]});
      const draw=new Set(getDrawCandidates(p).map(f=>f.id));
      for (const id of newIds) {
        const expected=reviews.get(id).decisions[opt].result, entry=p.evaluationById[id];
        assert.equal(entry.requirements.find(row=>row.optionId===opt)?.result,expected,id+' '+opt);
        assert.equal(entry.status,expected==='FALSE'?'fail':'unknown');
        assert.ok(p.excluded.some(f=>f.id===id)); assert.ok(!draw.has(id),id+' '+mode);
        if (draw.has(id)) {
          filteredAdmissions++;
          observed[id][mode==='strict'?'enteredStrict':'enteredExplore'].push(opt);
        }
        observed[id].decisions[opt] = entry.status;
        pairCountryChecks++;
        const key=id+'|'+opt;
        if(!checked.has(key)){checked.add(key);counts[opt][expected]++;}
      }
      poolRuns++;
    }
  }
}
assert.equal(checked.size,ids.size*REGIONAL_OPTIONS.length);
const allOptions = Object.values(counts).reduce((a,b)=>({FALSE:a.FALSE+b.FALSE,UNKNOWN:a.UNKNOWN+b.UNKNOWN}),{FALSE:0,UNKNOWN:0});
if (process.argv[2]) writeFileSync(process.argv[2],JSON.stringify(observed));
console.log(JSON.stringify({countries:data.countries.length,foods:ids.size,conditions:REGIONAL_OPTIONS.length,
  uniqueDecisions:checked.size,allOptions,counts,unfilteredRuns,filteredPoolRuns:poolRuns,
  unfilteredCountryFoodPairs:associations.size,pairCountryChecks,filteredAdmissions},null,2));
