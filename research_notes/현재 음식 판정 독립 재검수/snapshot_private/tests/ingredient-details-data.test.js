import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
const root=new URL('../../../',import.meta.url);
const read=p=>JSON.parse(fs.readFileSync(new URL(p,root),'utf8'));
const snapshot=read('research_notes/전체 음식 재료 분리 검수/current-inventory-snapshot.json');
const data=read('mvp/food-roulette/public/data/ingredient-details.json');
const sourceIds=new Set(data.sources.map(s=>s.id));
const byId=new Map(data.foods.map(f=>[f.foodId,f]));
const terms=new Map(data.terms.map(t=>[t.id,t]));
test('ingredient inventory covers every current food and country without reviving foods',()=>{
  assert.equal(data.foods.length,2244); assert.equal(data.countries.length,83);
  assert.equal(byId.size,data.foods.length);
  assert.deepEqual([...byId.keys()].sort(),snapshot.foods.map(f=>f.id).sort());
  assert.deepEqual(data.countries.map(c=>c.code).sort(),snapshot.countries.map(c=>c.code).sort());
});
test('the original five data layers and all 9770 assertions stay unchanged',()=>{
  for(const [p,sha] of Object.entries(snapshot.inputHashes))assert.equal(crypto.createHash('sha256').update(fs.readFileSync(new URL(p,root))).digest('hex'),sha);
  let count=0;
  for(const original of snapshot.foods){
    const after=byId.get(original.id);
    const originals=after.assertions.filter(a=>a.provenance==='existing_catalog_assertion');
    assert.deepEqual(originals.map(a=>a.originalAssertion),original.ingredients);
    assert.equal(after.compositionId,original.compositionId);
    assert.deepEqual(after.countries,original.countries);
    count+=originals.length;
  }
  assert.equal(count,9770);
});
test('all reviewed assertions resolve exact terms and canonical approved evidence',()=>{
  const ids=new Set(); let count=0;
  for(const food of data.foods)for(const a of food.assertions){
    assert.ok(!ids.has(a.id));ids.add(a.id);
    assert.ok(terms.has(a.termId));assert.ok(a.sourceUrls.length);
    assert.ok(a.sourceIds.length);assert.ok(a.sourceIds.every(id=>sourceIds.has(id)));
    if(a.provenance==='new_source_reviewed_assertion'){
      assert.equal(a.status,'source_reviewed');assert.equal(a.exactExclusionEligible,true);
      assert.equal(terms.get(a.termId).raw,a.raw);assert.equal(terms.get(a.termId).language,a.language);
      assert.ok(a.evidenceKo);assert.ok(a.reviewReceiptIds.length);count++;
    }
  }
  assert.equal(count,data.meta.newReviewedAssertionCount);assert.ok(count>0);
});
test('every new direct claim has a read receipt for its exact source URL',()=>{
  const sourceById=new Map(data.sources.map(s=>[s.id,s]));
  const approved=new Set(data.meta.approvedIngredientSourceUrls);
  for(const food of data.foods)for(const a of food.assertions.filter(a=>a.provenance==='new_source_reviewed_assertion')){
    for(const id of a.sourceIds){
      const s=sourceById.get(id);
      assert.ok(a.sourceUrls.includes(s.url));
      assert.ok(s.reviewReceipts.some(r=>a.reviewReceiptIds.includes(r.id)&&r.status==='read'&&r.url===s.url));
      if(!new URL(s.url).hostname.endsWith('.wikipedia.org')){
        assert.ok(approved.has(s.url));assert.ok(s.publisher);assert.equal(s.authorityVerified,true);
        assert.equal(s.sourceRole,'food_ingredient_recipe');assert.ok(s.recipeScope);
      }
    }
  }
});
test('all detected grouped cases have dispositions; unresolved cases remain explicit',()=>{
  const a=read('research_notes/전체 음식 재료 분리 검수/expression_review_a_cases.json').cases;
  const b=read('research_notes/전체 음식 재료 분리 검수/expression_review_b_cases.json').cases;
  assert.equal(a.length+b.length,275);assert.equal(new Set([...a,...b].map(c=>c.assertionId)).size,275);
  assert.equal(new Set([...a,...b].map(c=>c.foodId)).size,214);
  assert.deepEqual(data.meta.expressionReview.dispositions,{split:255,unchanged:17,unresolved:3});
  assert.equal(data.meta.expressionReview.unresolvedCases.length,3);
  assert.equal(data.meta.activeDisplayAssertionCount,data.foods.flatMap(f=>f.assertions).filter(a=>a.displayActive).length);
});
test('shared modifiers and AND within an OR branch survive semantic separation',()=>{
  const newRows=id=>byId.get(id).assertions.filter(a=>a.provenance==='new_source_reviewed_assertion');
  assert.deepEqual(newRows('WP_D1131').map(a=>a.raw),['chicken eggs','duck eggs']);
  assert.deepEqual(newRows('WP_D691').map(a=>a.raw),['chicken blood cake','pork blood cake']);
  assert.deepEqual(newRows('WP_D436').map(a=>a.raw),['potato starch','arrowroot starch','maize starch','rice starch']);
  const group=byId.get('WP_D1356').alternativeGroups.find(g=>g.id==='WP_C1356_OR01');
  assert.equal(group.branches.length,3);assert.equal(group.branches[2].operator,'AND');
  assert.deepEqual(group.branches[2].ingredientIds.map(id=>byId.get('WP_D1356').assertions.find(a=>a.id===id).raw),['water','chicken soup flavoring']);
  assert.ok(byId.get('WP_D1140').assertions.find(a=>a.raw==='sweet and spicy nut sauce').displayActive);
  assert.equal(newRows('WP_D1140').length,0);
});
test('ingredient definitions are references, never dish-confirmed ingredients',()=>{
  const defs=new Map(data.compoundDefinitions.map(d=>[d.id,d]));
  assert.ok(defs.size>0);
  for(const def of defs.values()){
    assert.equal(def.inheritToDietaryEngine,false);assert.equal(def.definitionOnly,true);
    assert.ok(def.sourceIds.every(id=>sourceIds.has(id)));
    for(const child of def.components)assert.ok(child.sourceIds.every(id=>sourceIds.has(id)));
  }
  for(const food of data.foods)for(const link of food.compoundLinks){
    assert.equal(link.inheritToDietaryEngine,false);assert.equal(link.confirmInDish,false);
    assert.ok(food.assertions.some(a=>a.id===link.assertionId));
    assert.ok(link.definitionIds.every(id=>defs.has(id)));
  }
});
test('alternative branches and historical parent relationships remain addressable',()=>{
  for(const food of data.foods){const ids=new Set(food.assertions.map(a=>a.id));
    for(const g of food.alternativeGroups){assert.equal(g.operator,'OR');assert.ok(g.assertionIds.length);assert.ok(g.assertionIds.every(id=>ids.has(id)));}
    for(const a of food.assertions)if(a.parentIngredientId)assert.ok(ids.has(a.parentIngredientId));
  }
});
test('retrieval limits and semantic scope are explicit rather than marked complete',()=>{
  assert.equal(data.meta.sourceRetrievalCounts.retrieved,10);
  assert.equal(data.meta.sourceRetrievalCounts.unresolved,157);
  assert.equal(data.meta.sourceRetrievalCounts.unavailable,80);
  assert.equal(data.meta.sourceRetrievalCounts.not_attempted_host_block,1221);
  for(const food of data.foods){assert.equal(food.recipeCompleteness,'not_established');assert.equal(food.reviewCoverage.wholeRecipeComplete,false);assert.equal(food.reviewCoverage.wholeFoodFreshSemanticAudit,false);}
  assert.equal(data.meta.automaticDietaryOptionEffect,'existing_exact_rules_direct_holds_only');
  assert.equal(data.meta.exactIngredientEffect,'source_reviewed_direct_holds_only');
});
test('country coverage counts every destination independently without recipe-complete claims',()=>{
  for(const country of data.countries){
    const foods=data.foods.filter(f=>f.availableCountries.includes(country.code));
    assert.equal(country.foodCount,foods.length);
    assert.equal(country.partial+country.documented+country.unresolved,foods.length);
    assert.equal(country.activeNonempty,foods.filter(f=>f.directComponents.length>0).length);
    assert.equal(country.completeRecipes,0);
  }
});
