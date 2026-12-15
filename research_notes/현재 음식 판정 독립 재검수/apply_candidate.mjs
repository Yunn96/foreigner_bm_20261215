import {canonical,sha,loadRuntime,read} from './runtime.mjs';
import {validCorrection,CORRECTION_POLICY_VERSION} from './snapshot_private/src/corrections.js';
/** Candidate audit only. Mutates a freshly composed isolated runtime in memory,
 * preserving ingredient-detail WeakMap proof identity. Never writes live files. */
export function applyCandidate(data,overlay){
 if(overlay?.schemaVersion!==1||overlay.status!=='SOURCE_ADJUDICATED_CANDIDATE_NOT_LIVE'||!Array.isArray(overlay.foods))throw Error('Invalid candidate');
 const byId=new Map(data.foods.map(f=>[f.id,f])),terms=new Set(data.terms.map(t=>t.id));
 for(const t of overlay.terms){if(terms.has(t.id))throw Error('Duplicate candidate term');data.terms.push(t);terms.add(t.id);}
 for(const patch of overlay.foods){const food=byId.get(patch.foodId);if(!food||food.nameEn!==patch.expectedNameEn||food.compositionId!==patch.compositionId||sha(canonical(food))!==patch.expectedFoodSha256)throw Error('Stale candidate '+patch.foodId);
  const existing=new Map(food.ingredients.map(i=>[i.id,i]));
  for(const i of patch.addIngredients){if(existing.has(i.id)||!terms.has(i.termId))throw Error('Invalid candidate ingredient');food.ingredients.push(i);existing.set(i.id,i);}
  food.reviewedExclusions={...(food.reviewedExclusions||{})};
  for(const r of patch.decisions){const decision={...r,compositionId:food.compositionId,policyVersion:CORRECTION_POLICY_VERSION};
   if(food.reviewedExclusions[r.optionId])throw Error('Existing food-specific correction overwrite forbidden '+food.id+'/'+r.optionId);
   if(!validCorrection(food,decision))throw Error('Invalid candidate proof '+food.id+'/'+r.optionId);
   decision.ingredientSnapshot=structuredClone(decision.ingredientIds.map(id=>existing.get(id)));food.reviewedExclusions[r.optionId]=decision;
  }
  food.sourceUrls=[...new Set([...food.sourceUrls,...patch.decisions.flatMap(d=>d.evidenceUrls)])];
  food.candidateReview={status:'proposed_not_live',audit:'42',scope:patch.scopeNote,adjudicationIds:patch.adjudicationIds};
 }
 return data;
}
export async function loadCandidate(){return applyCandidate(await loadRuntime(),await read('candidate_corrections.json'));}
