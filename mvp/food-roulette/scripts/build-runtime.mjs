// Build the delivery files from the same reviewed layers used by the full catalogue.
import {readFileSync,writeFileSync,mkdirSync,renameSync,existsSync,mkdtempSync,rmSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {join,resolve} from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
const here=fileURLToPath(new URL('../',import.meta.url));
const [app=here, output=join(app,'public/runtime'), artFile=join(app,'public/data/food-art.json'), ui=app]=process.argv.slice(2).map(p=>resolve(p));
const mod=(root,name)=>import(pathToFileURL(join(root,'src',name+'.js')));
const {applyMealScope,applyDiningScope}=await mod(app,'catalog');
const {applyDietaryCorrections}=await mod(app,'corrections');
const {applyIngredientGuards}=await mod(app,'ingredient-guards');
const {applyIngredientDetails}=await mod(app,'ingredient-details');
const {applyRegionalIngredientReviews}=await mod(app,'regional-ingredient-reviews');
const {applyRecipeSuitability}=await mod(app,'recipe-suitability');
const {indexFoodArt}=await mod(app,'food-art');
const {dishIntroduction}=await mod(ui,'dish-intro');
const read=name=>JSON.parse(readFileSync(join(app,'public/data',name+'.json')));
const meals=applyDiningScope(applyMealScope(read('catalog'),read('meal-scope-country')),read('dining-scope-census'),read('meal-enrichment'),read('meal-expansion-45'),read('meal-expansion-46'),read('meal-usage-updates'));
const {foods,...base}=applyIngredientGuards(applyDietaryCorrections(meals,read('dietary-corrections')),read('ingredient-guards'));
const {foods:detailsRows,...details}=read('ingredient-details');
const {foods:regionalRows,...regional}=read('ingredient-reviews-47');
const layer=read('recipe-suitability-48');
const detailed=applyIngredientDetails({...base,foods},{...details,foods:detailsRows});
const validated=applyRegionalIngredientReviews(detailed,{...regional,foods:regionalRows});
applyRecipeSuitability(validated,layer);
const art=indexFoodArt(JSON.parse(readFileSync(artFile)),foods);
const terms=new Map(validated.terms.map(t=>[t.id,t]));
const records=new Map(foods.map((f,i)=>{
  const final=validated.foods[i];
  if (!/^[\w-]+$/.test(f.id) || final.id!==f.id) throw new Error('Invalid food '+f.id);
  const country=(f.availableCountries||f.countries)[0];
  const intro=['ko','en'].map(lang=>dishIntroduction(final,lang,terms,country));
  return [f.id,{food:{...f,intro},art:art.get(f.id)}];
}));
for (const row of detailsRows) { if (records.has(row.foodId)) records.get(row.foodId).details=row; }
for (const row of regionalRows) records.get(row.foodId).regional=row;
for (const row of layer.recipes) (records.get(row.foodId).recipes??=[]).push(row);
for (const row of layer.seafoodFindings||[]) (records.get(row.foodId).seafood??=[]).push(row);
const baseTermIds=new Set(base.terms.map(term=>term.id));
const categories=[...new Set(foods.flatMap(food=>food.categories))];
const common={base:{...base,knownCategories:categories,mealSources:base.mealSources.map(({url,publisher,title,status,sourcePurpose})=>({url,publisher,title,status,sourcePurpose}))},
  details,regional,extraTerms:detailed.terms.filter(term=>!baseTermIds.has(term.id)),ids:[...records.keys()]};
mkdirSync(output,{recursive:true});
const stage=mkdtempSync(join(output,'.build-')); const hash=createHash('sha256');
function write(name,value){
  const body=JSON.stringify(value);
  hash.update(name).update('\0').update(body).update('\0');
  writeFileSync(join(stage,name),body);
  writeFileSync(join(stage,name+'.gz'),gzipSync(body,{level:6}));
}
try {
  mkdirSync(join(stage,'country'));mkdirSync(join(stage,'food'));
  write('common.json',common);
  write('shelf.json',{countries:base.countries.map(({code,nameKo,nameEn})=>({code,nameKo,nameEn})),
    knownCategories:categories, mealScopeAvailable:base.mealScopeAvailable, ids:common.ids, options:base.options.map(({id})=>({id})),
    terms:validated.terms.map(({id})=>({id}))});
  for (const row of records.values()) write('food/'+row.food.id+'.json',row);
  for (const {code} of base.countries) write('country/'+code+'.json',[...records.values()].filter(row=>(row.food.availableCountries||row.food.countries).includes(code)));
  const version=hash.digest('hex').slice(0,20);
  if (!existsSync(join(output,version))) renameSync(stage,join(output,version));
  const tmp=join(output,'.index-'+process.pid);
  writeFileSync(tmp,JSON.stringify({version,countries:base.countries.map(country=>country.code)}));renameSync(tmp,join(output,'index.json'));
  console.log(version,records.size,'foods,',base.countries.length,'countries');
} finally {rmSync(stage,{force:true,recursive:true});}
