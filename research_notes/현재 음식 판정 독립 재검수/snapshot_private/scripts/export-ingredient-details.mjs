/** Evidence/display overlay: never mutates historical assertions; only conservative direct-evidence holds are permitted. */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../../..');
const dir=path.join(root,'research_notes/전체 음식 재료 분리 검수');
const read=(p,fallback)=>fs.existsSync(p)?JSON.parse(fs.readFileSync(p,'utf8')):fallback;
const write=(p,x)=>fs.writeFileSync(p,JSON.stringify(x,null,2)+'\n');
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const uniq=xs=>[...new Set(xs)];
const compact=xs=>xs.filter(Boolean);
const snapshot=read(path.join(dir,'current-inventory-snapshot.json'));
if(!snapshot) throw Error('Missing frozen inventory');
for(const [name,expected] of Object.entries(snapshot.inputHashes)) if(hash(fs.readFileSync(path.join(root,name)))!==expected) throw Error('Historical input changed: '+name);
const reviewFiles=['gap_review_additions.json','gap_review_supplement.json','inventory_review.json','expression_review_a.json','expression_review_b.json'];
const gapFiles=reviewFiles.map(name=>read(path.join(dir,name),{foods:[],sources:[]}));
const currentNotes=new Map(read(path.join(dir,'ingredient-current-notes.json'),{foods:[]}).foods.map(f=>[f.foodId,f]));
const gaps={foods:gapFiles.flatMap(d=>d.foods||[]),sources:gapFiles.flatMap(d=>d.sources||[])};
const sourcePolicy=read(path.join(dir,'ingredient-recipe-source-policy.json'),{schemaVersion:1,approvedAt:'2026-11-04',userScope:'Public institutions and professional culinary institutions are permitted for named recipe ingredient evidence; exact URL approval required.',sources:[]});
const recipeSourceByURL=new Map();
for(const s of sourcePolicy.sources||[]){
  if(recipeSourceByURL.has(s.url)||new URL(s.url).protocol!=='https:'||!s.publisher||!['public_institution','professional_culinary_institution'].includes(s.institutionType)||s.sourceRole!=='food_ingredient_recipe'||!s.recipeScope||s.authorityVerified!==true)throw Error('Unapproved institutional source '+s.url);
  recipeSourceByURL.set(s.url,s);
}
const compoundDoc=read(path.join(dir,'component_definitions.json'),{definitions:[],sources:[]});
const retrieval=read(path.join(dir,'source-retrieval-ledger.json'),{sources:[],counts:{}});
const correction=read(path.join(root,'mvp/food-roulette/public/data/dietary-corrections.json'));
const allowedPresence=new Set(['core','typical','optional','variant_only','unknown']);
const foodsById=new Map(snapshot.foods.map(f=>[f.id,f]));
const sourceMap=new Map();
for(const s of retrieval.sources) sourceMap.set(s.url,{...s,reviewReceipts:[]});
for(const [historical,docs] of [[true,(correction.foods||[]).flatMap(f=>(f.sourceReads||[]).map(s=>({...s,foodId:f.foodId})))],[false,[...(gaps.sources||[]),...(compoundDoc.sources||[])]]]) for(const s of docs){
  if(!s.url) throw Error('Source missing URL');
  if(!sourceMap.has(s.url)) sourceMap.set(s.url,{id:'R41_SRC_'+hash(s.url).slice(0,12),url:s.url,retrievalStatus:'not_bulk_retrieved',semanticReviewStatus:'not_semantically_reviewed',reviewReceipts:[]});
  const target=sourceMap.get(s.url);
  const receipt={...s,provenance:historical?'prior_dietary_correction_review':'new_component_review',wholeArticleReviewed:false};
  if(!target.reviewReceipts.some(r=>JSON.stringify(r)===JSON.stringify(receipt))) target.reviewReceipts.push(receipt);
  if(s.status==='read') target.semanticReviewStatus=historical&&target.semanticReviewStatus!=='new_specific_sections_reviewed'?'prior_specific_sections_reviewed':'new_specific_sections_reviewed';
}
const sourceIdByURL=new Map([...sourceMap].map(([u,s])=>[u,s.id]));
for(const s of sourceMap.values()){
  s.reviewReceiptIds=uniq(s.reviewReceipts.map(r=>r.id).filter(Boolean));
  const approval=recipeSourceByURL.get(s.url);if(approval)Object.assign(s,approval);
}
const textByURL=new Map(retrieval.sources.filter(s=>s.retrievalStatus==='retrieved'&&s.extractPath).map(s=>[s.url,fs.readFileSync(path.join(dir,s.extractPath),'utf8')]));
const terms=snapshot.terms.map(t=>({...t,provenance:'existing_catalog'}));
const termById=new Map(terms.map(t=>[t.id,t]));
const exactTerms=new Map();
for(const t of terms){ const key=JSON.stringify([t.language,t.raw]); if(!exactTerms.has(key)) exactTerms.set(key,[]); exactTerms.get(key).push(t); }
const patches=new Map();
for(const p of gaps.foods||[]){
  if(!foodsById.has(p.foodId)||foodsById.get(p.foodId).compositionId!==p.compositionId) throw Error('Unknown reviewed food scope');
  if(!patches.has(p.foodId)){patches.set(p.foodId,p);continue;}
  const previous=patches.get(p.foodId);
  patches.set(p.foodId,{...previous,reviewStatus:previous.reviewStatus==='unresolved'&&p.reviewStatus==='unresolved'?'unresolved':'partial',scopeNoteKo:uniq([previous.scopeNoteKo,p.scopeNoteKo].filter(Boolean)).join(' '),sourceIds:uniq([...(previous.sourceIds||[]),...(p.sourceIds||[])]),assertions:[...(previous.assertions||[]),...(p.assertions||[])],uncertainties:uniq([...(previous.uncertainties||[]),...(p.uncertainties||[])]),alternativeGroups:[...(previous.alternativeGroups||[]),...(p.alternativeGroups||[])]});
}
const canonicalSources=item=>({...item,reviewReceiptIds:item.sourceIds||[],sourceIds:uniq((item.sourceUrls||[]).map(u=>sourceIdByURL.get(u)).filter(Boolean))});
const definitions=(compoundDoc.definitions||[]).map(d=>({...canonicalSources(d),components:d.components.map(canonicalSources)}));
const defByKey=new Map();
for(const d of definitions){
  if(!d.id||d.status!=='source_reviewed'||!d.sourceUrls?.length||!d.components?.length) throw Error('Invalid compound definition '+d.id);
  for(const raw of d.exactRawNames||[]){const key=JSON.stringify([d.language||'en',raw]);if(!defByKey.has(key))defByKey.set(key,[]);defByKey.get(key).push(d.id);}
  for(const t of d.exactTerms||[]){const key=JSON.stringify([t.language,t.raw]);if(!defByKey.has(key))defByKey.set(key,[]);if(!defByKey.get(key).includes(d.id))defByKey.get(key).push(d.id);}
}
const counters={};
const flag=(code,details={})=>{counters[code]=(counters[code]||0)+1;return {code,...details};};
const auditRows=[],candidates=[];
const normal=s=>s.normalize('NFKC').toLocaleLowerCase().replace(/\s+/g,' ').trim();
const broad=/^(?:meat|fish|seafood|vegetables?|herbs?|spices?|seasonings?|flour|oil|fat|stock|broth|sauce|filling|noodles?|cheese|beans|nuts|milk|cream)$/i;
const compound=/\b(?:sauce|paste|broth|stock|dressing|sausage|curry|dough|batter|marinade|mayonnaise|pesto|gochujang|gochugaru|miso|kimchi|namul|roux|cream|cheese|bread|noodles?|pastry|seasoning|chutney|salsa|relish|masala|sambal|tahini|harissa)\b/i;
const checkURL=u=>{try{const x=new URL(u);return x.protocol==='https:'&&(/(^|\.)wikipedia\.org$/.test(x.hostname)||recipeSourceByURL.has(u))}catch{return false}};
const resultFoods=snapshot.foods.map(food=>{
  const patch=patches.get(food.id);
  const assertions=food.ingredients.map(i=>({...i,assertionId:i.id,foodId:food.id,compositionId:food.compositionId,provenance:'existing_catalog_assertion',semanticReviewStatus:'not_newly_reread',sourceIds:(i.sourceUrls||[]).map(u=>sourceIdByURL.get(u)).filter(Boolean),exactExclusionEligible:false,originalAssertion:structuredClone(i)}));
  const beforeIds=new Set(assertions.map(a=>a.id));
  for(const a of patch?.assertions||[]){
    if(!a.id||beforeIds.has(a.id)||a.status!=='source_reviewed'||!allowedPresence.has(a.presence)||!a.raw||!a.language||!a.sourceUrls?.length||a.sourceUrls.some(u=>!checkURL(u))) throw Error('Invalid reviewed assertion '+a.id);
    let termId=a.termId; const key=JSON.stringify([a.language,a.raw]); const matches=exactTerms.get(key)||[];
    if(termId&&!termById.has(termId))throw Error('Unresolved supplied term '+termId);
    if(termId){const term=termById.get(termId);if(term.raw!==a.raw||term.language!==a.language)throw Error('Supplied term is not exact raw/language '+a.id);}
    if(!termId&&matches.length===1)termId=matches[0].id;
    if(!termId){termId='R41_TERM_'+hash(key).slice(0,12);if(!termById.has(termId)){const term={id:termId,raw:a.raw,language:a.language,nameKo:a.nameKo,nameEn:a.nameEn,groupIds:[],conflict:false,translationPending:!a.nameKo,provenance:'new_source_reviewed_scoped_term',aliasStatus:matches.length?'ambiguous_existing_ids':'not_merged'};terms.push(term);termById.set(termId,term);}}
    assertions.push({...a,termId,assertionId:a.id,foodId:food.id,compositionId:food.compositionId,provenance:'new_source_reviewed_assertion',semanticReviewStatus:'new_specific_composition_reviewed',exactExclusionEligible:true,reviewReceiptIds:a.sourceIds||[],sourceIds:uniq(a.sourceUrls.map(u=>sourceIdByURL.get(u)).filter(Boolean))});
    beforeIds.add(a.id);
  }
  const superseded=new Set(assertions.flatMap(a=>a.replacesAssertionIds||[]));
  for(const id of superseded)if(!food.ingredients.some(i=>i.id===id))throw Error('Unknown superseded historical assertion '+id);
  const issues=[];
  if(!food.ingredients.length)issues.push(flag('no_historical_ingredient_assertions'));
  const explicit=new Map();
  for(const a of assertions){
    const flags=[];
    for(const required of ['id','termId','raw','nameEn','nameKo','language','presence','role'])if(!a[required])flags.push(flag('missing_'+required,{assertionId:a.id}));
    const term=termById.get(a.termId);
    if(!term)flags.push(flag('unresolved_term_id',{assertionId:a.id}));
    if(term&&(term.raw!==a.raw||term.language!==a.language))flags.push(flag('term_name_or_language_differs',{assertionId:a.id,termRaw:term.raw,termLanguage:term.language,note:'Existing approved aliases may differ; not automatically an error.'}));
    if(!allowedPresence.has(a.presence))flags.push(flag('unrecognized_presence',{assertionId:a.id}));
    if(!a.sourceUrls?.length)flags.push(flag('missing_source_url',{assertionId:a.id}));
    for(const u of a.sourceUrls||[])if(!checkURL(u))flags.push(flag('unapproved_ingredient_source_url',{assertionId:a.id,url:u}));
    if(/\b(?:or|and\/or)\b|\s\/\s/i.test(a.raw)&&!a.choiceGroupId)flags.push(flag('unresolved_textual_alternative',{assertionId:a.id}));
    if(a.unresolvedAlternatives)flags.push(flag('previously_unresolved_alternatives',{assertionId:a.id}));
    if(broad.test(a.raw))flags.push(flag('generic_ingredient_identity',{assertionId:a.id}));
    const defs=uniq(defByKey.get(JSON.stringify([a.language,a.raw]))||[]);
    if(compound.test(a.raw)||term?.groupIds?.includes('composite_sauces_and_seasonings'))flags.push(flag(defs.length?'compound_definition_linked':'compound_definition_unresolved',{assertionId:a.id}));
    if(a.translationPending)flags.push(flag('translation_pending',{assertionId:a.id}));
    if(a.parentIngredientId&&!beforeIds.has(a.parentIngredientId))flags.push(flag('unresolved_parent_assertion',{assertionId:a.id}));
    a.displayActive=!superseded.has(a.id);
    a.displayNameKo=a.nameKo||term?.nameKo||a.raw;
    a.translationStatus=a.nameKo?'existing_or_reviewed_label':term?.nameKo?'existing_term_label':'original_language_pending';
    a.definitionIds=defs;
    a.definitionLinkScope=defs.length?'Ingredient definition only; subcomponents are not established in this dish.':null;
    a.sourceChecks=(a.sourceUrls||[]).map(url=>{const s=sourceMap.get(url);const txt=textByURL.get(url);return {sourceId:s?.id||null,url,retrievalStatus:s?.retrievalStatus||'not_retrieved',lexicalOccurrence:txt?(normal(txt).includes(normal(a.raw))?'found':'not_found'):'not_checked',semanticSupport: a.provenance==='new_source_reviewed_assertion'?'reviewed_specific_claim':'not_newly_established',bounds:'Text occurrence does not prove inclusion, presence level or this exact food scope.'};});
    a.auditFlags=flags;
    for(const groupId of uniq([a.choiceGroupId,...(a.choiceGroupIds||[])].filter(Boolean))){if(!explicit.has(groupId))explicit.set(groupId,[]);explicit.get(groupId).push(a.id);}
    auditRows.push({foodId:food.id,compositionId:food.compositionId,assertionId:a.id,raw:a.raw,termId:a.termId,sourceChecks:a.sourceChecks,flags});
  }
  const alternatives=[...explicit].map(([id,assertionIds])=>({id,operator:'OR',required:null,exhaustive:null,assertionIds,scopeNoteKo:'기존 대안 연결을 보존함. 필요성·선택지 완전성은 개별 근거 확인 전 미확정.'}));
  for(const decision of correction.foods.find(f=>f.foodId===food.id)?.decisions||[]){const g=decision.choiceGroup;if(decision.kind!=='required_any_of'||!g)continue;const group={id:g.id,operator:'OR',required:g.required,exhaustive:g.exhaustive,branches:g.alternatives,assertionIds:uniq(g.alternatives.flatMap(a=>a.ingredientIds)),sourceUrls:decision.evidenceUrls,scopeNoteKo:decision.scopeKo||'기존 교정에서 검토한 필수 대안 구성; 해당 음식 범위만 적용.',provenance:'prior_validated_dietary_correction'};const index=alternatives.findIndex(x=>x.id===g.id);if(index<0)alternatives.push(group);else alternatives[index]=group;}
  for(const rawGroup of patch?.alternativeGroups||[]){const g=rawGroup.sourceUrls?.length?canonicalSources(rawGroup):rawGroup;const i=alternatives.findIndex(x=>x.id===g.id);if(i<0)alternatives.push(g);else alternatives[i]=g;}
  const directReviewed=assertions.filter(a=>a.provenance==='new_source_reviewed_assertion').length;
  const active=assertions.filter(a=>a.displayActive);
  const status=patch?.reviewStatus||(active.length?'partial':'unresolved');
  if(!['documented','partial','unresolved'].includes(status))throw Error('Invalid review status');
  const urls=uniq([...food.sourceUrls,...assertions.flatMap(a=>a.sourceUrls||[])]);
  const retrieved=urls.filter(u=>textByURL.has(u));
  for(const url of retrieved){
    const text=textByURL.get(url); const source=sourceMap.get(url); const title=normal(source.resolvedTitle||'');
    const names=uniq([food.nameEn,...(food.localNames||[]).map(n=>n.text)]).filter(x=>x?.length>2);
    const standalone=names.some(name=>normal(name)===title);
    const paragraphs=text.split(/\n\s*\n/).filter(p=>p.trim());
    const relevant=paragraphs.filter(p=>(standalone||names.some(n=>normal(p).includes(normal(n))))&&/\b(?:ingredient|made|consist|prepared|contains?|with|filled|served|topped)\b/i.test(p)).slice(0,8);
    if(relevant.length)candidates.push({foodId:food.id,compositionId:food.compositionId,url,sourceId:source.id,scopeMatch:standalone?'article_title_exact':'food_name_lexical_mention',status:'unreviewed_source_context',candidateParagraphs:relevant.map(p=>p.slice(0,3000)),bounds:'Automated English lexical selection only; not new ingredient assertions, not complete extraction, not semantic evidence.'});
  }
  return {foodId:food.id,compositionId:food.compositionId,nameKo:food.nameKo,nameEn:food.nameEn,countries:food.countries,availableCountries:food.availableCountries||food.countries,everydayCountries:food.everydayCountries||[],scope:food.scope,scopeNoteKo:patch?.scopeNoteKo||'기존 Wikipedia의 부분 구성 기록을 출처·재료별로 구조화함. 이번에 모든 문장의 의미를 새로 재판독한 것은 아님.',reviewStatus:status,recipeCompleteness:'not_established',automaticDietaryOptionEffect:'existing_exact_rules_direct_holds_only',exactIngredientEffect:'source_reviewed_direct_holds_only',assertions,alternativeGroups:alternatives,uncertainties:uniq([...food.uncertainties,...(patch?.uncertainties||[]),'완전한 레시피·모든 변형·제품 배합·미기재 성분 부재·실제 업소 구성은 확정되지 않음.']),auditFlags:issues,sourceIds:urls.map(u=>sourceIdByURL.get(u)).filter(Boolean),sourceUrls:urls,reviewCoverage:{historicalAssertionCount:food.ingredients.length,newDirectReviewedAssertionCount:directReviewed,sourceUrlCount:urls.length,freshExtractCount:retrieved.length,freshCompositionReview:!!patch,wholeFoodFreshSemanticAudit:false,wholeRecipeComplete:false,sourceRetrievalComplete:retrieved.length===urls.length&&urls.length>0},directComponents:active.map(a=>a.id),compoundLinks:active.filter(a=>a.definitionIds.length).map(a=>({assertionId:a.id,definitionIds:a.definitionIds,status:'definition_reference_only',inheritToDietaryEngine:false,confirmInDish:false}))};
});
const countries=snapshot.countries.map(c=>{const scoped=resultFoods.filter(f=>f.availableCountries.includes(c.code));const count=status=>scoped.filter(f=>f.reviewStatus===status).length;return {code:c.code,nameKo:c.nameKo,nameEn:c.nameEn,foodCount:scoped.length,historicalNonempty:scoped.filter(f=>f.reviewCoverage.historicalAssertionCount>0).length,activeNonempty:scoped.filter(f=>f.directComponents.length>0).length,documented:count('documented'),partial:count('partial'),unresolved:count('unresolved'),freshlyReviewedFoods:scoped.filter(f=>f.reviewCoverage.freshCompositionReview).length,completeRecipes:0,scope:'Current application destinations; no new country/food collection.'};});
const all=resultFoods.flatMap(f=>f.assertions);
for(const f of resultFoods){const patch=patches.get(f.foodId);for(const key of ['userScopeNoteKo','userScopeNoteEn','userUncertaintiesKo','userUncertaintiesEn'])if(patch?.[key])f[key]=patch[key];const note=currentNotes.get(f.foodId);if(note)for(const [key,value] of Object.entries(note))if(key!=='foodId')f[key]=value;}
const meta={foodCount:resultFoods.length,countryCount:countries.length,historicalAssertionCount:snapshot.foods.reduce((n,f)=>n+f.ingredients.length,0),assertionCount:all.length,newReviewedAssertionCount:all.filter(a=>a.provenance==='new_source_reviewed_assertion').length,nonemptyFoods:resultFoods.filter(f=>f.directComponents.length).length,emptyFoods:resultFoods.filter(f=>!f.directComponents.length).length,newlyReviewedFoods:patches.size,compoundDefinitionCount:definitions.length,linkedCompoundAssertions:all.filter(a=>a.definitionIds.length).length,sourceCount:sourceMap.size,sourceRetrievalCounts:retrieval.counts,sourceReviewScope:'New specific sections and inherited prior review receipts are distinguished from fresh machine retrieval. Full 2244-food semantic re-audit is not complete.',recipeCompleteness:'not_established_for_all_foods',automaticDietaryOptionEffect:'existing_exact_rules_direct_holds_only',exactIngredientEffect:'source_reviewed_direct_holds_only',auditFlagCounts:counters,unreviewedContextCandidates:candidates.length};
// Preserve old audit findings as history; they are not the current unresolved-case count.
delete meta.auditFlagCounts;
meta.allPreservedAssertionAuditFlagCounts=counters;
meta.auditScope='All original and new assertions, including superseded display rows. Automated flags are candidates, not confirmed defects or unresolved semantic-case counts.';
const activeAssertions=all.filter(a=>a.displayActive!==false);
const countFlags=rows=>{const counts={};for(const row of rows)for(const f of row.auditFlags||[])counts[f.code]=(counts[f.code]||0)+1;return counts;};
meta.activeAssertionAuditFlagCounts=countFlags(activeAssertions);
meta.historicalAssertionAuditFlagCounts=countFlags(all.filter(a=>a.provenance==='existing_catalog_assertion'));
meta.activeDisplayAssertionCount=activeAssertions.length;
meta.supersededHistoricalAssertionCount=all.filter(a=>a.provenance==='existing_catalog_assertion'&&a.displayActive===false).length;
meta.newDirectAssertionFoods=resultFoods.filter(f=>f.assertions.some(a=>a.provenance==='new_source_reviewed_assertion')).length;
meta.focusedReviewFoodCount=patches.size;
meta.focusedReviewFoodCountScope='Foods with a recorded review disposition; includes inaccessible, name-only, unchanged and unresolved cases. Not a count of fully source-supported recipes.';
const directSources=gapFiles.flatMap(d=>d.sources||[]);
meta.newFoodSourceReadReceiptCount=directSources.filter(s=>s.status==='read').length;
meta.newFoodSourceReadUniqueUrlCount=uniq(directSources.filter(s=>s.status==='read').map(s=>s.url)).length;
meta.newDefinitionSourceReadUniqueUrlCount=uniq((compoundDoc.sources||[]).filter(s=>s.status==='read').map(s=>s.url)).length;
meta.newAllSourceReadUniqueUrlCount=uniq([...directSources,...(compoundDoc.sources||[])].filter(s=>s.status==='read').map(s=>s.url)).length;
meta.newSourceReadScope='Exact URL union of read receipts for specific sections. Some receipts concern names or unresolved composition; this is not full article verification or all-food completeness.';
const expressionA=read(path.join(dir,'expression_review_a_cases.json'),{cases:[]});
const expressionB=read(path.join(dir,'expression_review_b_cases.json'),{cases:[]});
const expressionCases=[...expressionA.cases.map(c=>({...c,normalizedDisposition:c.decision==='split'?'split':c.decision==='supported_no_change'?'unchanged':'unresolved'})),...expressionB.cases.map(c=>({...c,normalizedDisposition:c.disposition==='split_source_supported'?'split':c.disposition==='scope_unresolved'?'unresolved':'unchanged'}))];
const expressionCounts={};for(const c of expressionCases)expressionCounts[c.normalizedDisposition]=(expressionCounts[c.normalizedDisposition]||0)+1;
meta.expressionReview={foodCount:uniq(expressionCases.map(c=>c.foodId)).length,caseCount:expressionCases.length,dispositions:expressionCounts,unresolvedCases:expressionCases.filter(c=>c.normalizedDisposition==='unresolved').map(c=>({foodId:c.foodId,assertionId:c.assertionId,reasonKo:c.reasonKo||c.evidenceKo,sourceRead:c.sourceRead??c.sourceReadStatus==='read'})),scope:'All 275 detected historical grouped-expression assertions, not all ingredient sentences or all recipe variants.'};
meta.remainingEmptyFoods=resultFoods.filter(f=>!f.directComponents.length).map(f=>({foodId:f.foodId,nameEn:f.nameEn,nameKo:f.nameKo}));
// The eight machine-selected contexts remain traceable artefacts, not eight separate outstanding food reviews.
meta.machineContextCandidateCount=candidates.length;delete meta.unreviewedContextCandidates;
for(const c of candidates){c.status='machine_context_only';c.relatedReviewReceiptIds=(sourceMap.get(c.url)?.reviewReceipts||[]).filter(s=>s.status==='read'&&s.provenance==='new_component_review').map(s=>s.id).filter(Boolean);c.reviewDisposition=c.relatedReviewReceiptIds.length?'Related specific source sections were reviewed separately; this automated excerpt is not an independently accepted ingredient claim.':'Not semantically reviewed.';}
meta.approvedIngredientSourceUrls=[...recipeSourceByURL.keys()];
meta.approvedIngredientSourceHosts=uniq([...recipeSourceByURL.keys()].map(u=>new URL(u).hostname));
const out={schemaVersion:1,policyVersion:'ingredient-details-evidence-only-2026-11-04-v1',reviewDate:'2026-11-05',inputHashes:snapshot.inputHashes,meta,sourcePolicy,countries,terms,sources:[...sourceMap.values()],compoundDefinitions:definitions,foods:resultFoods};
const destination=path.join(root,'mvp/food-roulette/public/data/ingredient-details.json');
write(destination,out);
write(path.join(dir,'systematic-audit.json'),{schemaVersion:1,scope:'All preserved original and new assertions, including superseded rows; use activeAssertionAuditFlagCounts for current display candidates and expressionReview for semantically unresolved grouped cases.',meta,assertions:auditRows.map(a=>({...a,displayActive:all.find(row=>row.id===a.assertionId)?.displayActive!==false}))});
write(path.join(dir,'unreviewed-source-contexts.json'),{schemaVersion:1,candidates});
write(path.join(dir,'country-coverage.json'),countries);
const evidenceNames=[...reviewFiles,'component_definitions.json','ingredient-recipe-source-policy.json','ingredient-current-notes.json','expression_review_a_cases.json','expression_review_b_cases.json','source-retrieval-ledger.json','gap_review_before_peer_qc.json','gap_review_peer_qc_receipt.json'];
const evidenceHashes=Object.fromEntries(evidenceNames.filter(name=>fs.existsSync(path.join(dir,name))).map(name=>[name,hash(fs.readFileSync(path.join(dir,name)))]));
write(path.join(dir,'ingredient-details-manifest.json'),{schemaVersion:1,inputHashes:snapshot.inputHashes,evidenceHashes,outputPath:path.relative(root,destination),outputSha256:hash(fs.readFileSync(destination)),snapshotSha256:hash(fs.readFileSync(path.join(dir,'current-inventory-snapshot.json'))),meta});
console.log(JSON.stringify(meta,null,2));
