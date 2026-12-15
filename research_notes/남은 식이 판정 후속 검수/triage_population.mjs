import fs from 'node:fs';
import crypto from 'node:crypto';
import {DEFAULT_STATE,evaluateFood,getPool} from '../../mvp/food-roulette/src/engine.js';
const old='research_notes/음식 판정 교정과 재검증',out='research_notes/남은 식이 판정 후속 검수';
const r=n=>JSON.parse(fs.readFileSync(`${old}/${n}`,'utf8'));
const data=r('runtime_after.json'), flags=r('population_pattern_review_status.json').flags.filter(x=>x.reviewStatus==='unreviewed_lexical_flag' && x.optionId);
const fresh=new Set(r('fresh_review_queue.json').cases.map(c=>c.foodId));
const corrected=new Set(JSON.parse(fs.readFileSync('mvp/food-roulette/public/data/dietary-corrections.json','utf8')).foods.map(f=>f.foodId));
const byId=new Map(data.foods.map(f=>[f.id,f])); const groups=new Map();
for(const f of flags){const k=f.foodId+'/'+f.optionId;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(f);}
const poolcache=new Map();function visible(country,opt,scope){let k=[country,opt,scope].join('/');if(!poolcache.has(k))poolcache.set(k,new Set(getPool(data,{...DEFAULT_STATE,country,selectedOptions:[opt],mode:'explore',foodScope:scope}).visible.map(x=>x.id)));return poolcache.get(k);}
const pairs=[];
for(const [key,fsx] of groups){const f=byId.get(fsx[0].foodId),o=fsx[0].optionId,e=evaluateFood(f,{...DEFAULT_STATE,selectedOptions:[o]},data);
 const cs=f.availableCountries||f.countries;const exploreCountries=cs.filter(c=>visible(c,o,'all').has(f.id)),everydayExploreCountries=cs.filter(c=>visible(c,o,'everyday').has(f.id));
 const patterns=[...new Set(fsx.map(x=>x.pattern))], structural=[];
 if(fsx.some(x=>x.choiceGroupId||x.pattern==='choice_unclassified'))structural.push('OR_or_choice');
 if(fsx.some(x=>x.pattern==='composite_unclassified'))structural.push('composite');
 if(fsx.some(x=>x.presence!=='core'))structural.push('optional_typical_variant');
 if(fsx.some(x=>x.presence==='core'&&!x.choiceGroupId&&x.pattern!=='composite_unclassified'))structural.push('recorded_direct_core');
 const lexicalFalsePositiveIngredients=fsx.filter(x=>x.pattern==='dairy'&&/coconut milk|coconut cream|cocoa butter|peanut butter|cream of tartar|almond milk|soy milk|oat milk/i.test(x.ingredientName)).map(x=>x.ingredientId);
 const onlyLexicalFalsePositive=fsx.every(x=>lexicalFalsePositiveIngredients.includes(x.ingredientId));
 const owner=fresh.has(f.id)?'fresh41_adjudication':corrected.has(f.id)?'prior39_protected':'population_followup';
 pairs.push({key,foodId:f.id,nameEn:f.nameEn,optionId:o,currentStatus:e.status,currentDisposition:e.status==='fail'?'fail':exploreCountries.length?'explore_exposed':'held',reasonTypes:e.reasons.map(x=>x.type),exploreCountries,everydayExploreCountries,patterns,structural,lexicalFalsePositiveCandidate:onlyLexicalFalsePositive,lexicalFalsePositiveIngredients,owner,sourceReviewStatus:'not_source_reviewed_in_followup',why:onlyLexicalFalsePositive?'Keyword appears in plant/fat-name context; candidate false positive only, not absence proof.':e.status==='fail'?'Current app already excludes; no new source validation implied.':exploreCountries.length?'Recorded flag still appears in actual all-food explore pool; source adjudication required.':'Current app withholds this pair; source adjudication still required for definite label.',ingredientFlags:fsx.map(x=>({id:x.ingredientId,name:x.ingredientName,presence:x.presence,pattern:x.pattern,choiceGroupId:x.choiceGroupId})),sourceUrls:[...new Set(fsx.flatMap(x=>x.sourceUrls))]});}
const count=k=>Object.fromEntries([...new Set(pairs.map(x=>x[k]))].map(v=>[v,pairs.filter(x=>x[k]===v).length]));
const counts={inputPairs:pairs.length,foods:new Set(pairs.map(x=>x.foodId)).size,byCurrentDisposition:count('currentDisposition'),byOwner:count('owner'),lexicalFalsePositiveCandidates:pairs.filter(x=>x.lexicalFalsePositiveCandidate).length,structuralNonExclusive:Object.fromEntries(['OR_or_choice','composite','optional_typical_variant','recorded_direct_core'].map(k=>[k,pairs.filter(x=>x.structural.includes(k)).length]))};
if(pairs.length!==2917)throw Error('Pair accounting differs');
fs.writeFileSync(`${out}/population_followup.json`,JSON.stringify({date:'2026-11-04',scope:'All 2917 previously unreviewed candidate pairs, mechanically triaged against frozen post-36 runtime; source validation separate.',inputSha256:crypto.createHash('sha256').update(fs.readFileSync(`${old}/runtime_after.json`)).digest('hex'),counts,pairs},null,2)+'\n');
console.log(JSON.stringify(counts,null,2));
