import test from 'node:test';
import assert from 'node:assert/strict';
import { conditionContext, cleanConditionSettings, fitsCheck, newCondition } from '../src/condition-review.js';
import { evaluateFood, DEFAULT_STATE, getPool } from '../src/engine.js';
import { applyRecipeSuitability } from '../src/recipe-suitability.js';

const food = {id:'meal',compositionId:'form',identityStatus:'supported',countries:['KE'],ingredients:[]};
const ids = ['A001','A016','D002','M004','L010','P004'];
const catalog = () => ({countries:[{code:'KE'},{code:'KR'}],options:ids.map(id=>({id})),foods:[food],terms:[],profiles:[]});
const state = (selectedOptions, conditionSettings={}) => ({...DEFAULT_STATE,country:'KE',selectedOptions,conditionSettings});
const variant = (id,checks,per100) => ({
  id,foodId:food.id,compositionId:food.compositionId,countries:['KE'],labelKo:'단품 배합',labelEn:'Test recipe',parts:[{name:'rice',type:'plant'}],
  hold:[],url:'https://www.fao.org/4/i9056en/I9056EN.pdf',passageHash:'a'.repeat(64),publisher:'Test fixture',locator:'Ingredient table',methodKo:'삶는다',methodEn:'Boil',
  mealChecks:checks,...(per100 ? {nutrition:{basis:'100g-edible-prepared',source:'https://www.fao.org/4/i9056en/I9056EN.pdf',locator:'Prepared amounts',per100}}:{})
});
test('allergy venue clearance stays held even on a documented simple recipe, in both modes', () => {
  const d=catalog();
  applyRecipeSuitability(d,{schemaVersion:1,recipes:[variant('r',[],{protein:2})]});
  for(const mode of ['strict','explore']){
    const s={...state(['A001']),mode};
    assert.equal(getPool(d,s).visible.length,0);
    assert.equal(evaluateFood(food,s,d).venueSuitability,'UNKNOWN');
  }
});
test('a personal trigger is country specific and never a venue clearance',()=>{
  const s=state(['A016'],{A016:{country:'KE',trigger:'apple'}});
  assert.deepEqual(cleanConditionSettings(s.conditionSettings,s.selectedOptions,'KE'),s.conditionSettings);
  assert.deepEqual(cleanConditionSettings(s.conditionSettings,s.selectedOptions,'KR'),{});
  assert.equal(conditionContext(s)[0].hold,'evidence');
});
test('published decimals are compared at the entered serving size, without rounding the comparison',()=>{
  const item={check:'measure:protein:range',grams:150,lower:8,target:9};
  assert.equal(fitsCheck({nutrition:{per100:{protein:5.7}}},item),true);
  assert.equal(fitsCheck({nutrition:{per100:{protein:6.0001}}},item),false);
  assert.equal(fitsCheck({nutrition:{per100:{}}}, {...item,lower:0,target:0}),false);
  assert.equal(fitsCheck({nutrition:{per100:{protein:0}}},{...item,lower:0,target:0}),true);
});
test('joint recipe rules cannot be assembled from two different publications',{skip:!newCondition('L010')},()=>{
  const d=catalog(), a=variant('screen',['noGlutenGrains']),b=variant('nutrition',[],{protein:8});
  const selected=['D002','L010'], settings={D002:{country:'KE',check:'noGlutenGrains'},L010:{country:'KE',check:'measure:protein:min',portion:'100',target:'7'}};
  applyRecipeSuitability(d,{schemaVersion:1,recipes:[a,b]});
  for(const id of selected) assert.equal(getPool(d,state([id],settings)).eligible.length,1);
  for(const mode of ['strict','explore']) assert.equal(getPool(d,{...state(selected,settings),mode}).visible.length,0);
  applyRecipeSuitability(d,{schemaVersion:1,recipes:[{...b,mealChecks:a.mealChecks}]});
  assert.equal(getPool(d,state(selected,settings)).eligible.length,1);
});
