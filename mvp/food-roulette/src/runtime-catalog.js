import { applyIngredientDetails } from './ingredient-details.js';
import { applyRegionalIngredientReviews } from './regional-ingredient-reviews.js';
import { applyRecipeSuitability } from './recipe-suitability.js';

export function hydrateCatalog(common, records) {
  // Run the existing evidence validators so their per-food proof indexes are populated.
  const base = {...common.base, foods:records.map(row => row.food)};
  const details = applyIngredientDetails(base, {...common.details, foods:records.flatMap(row => row.details || [])});
  details.terms = [...base.terms,...common.extraTerms];
  const data = applyRegionalIngredientReviews(details, {...common.regional, foods:records.flatMap(row => row.regional || [])});
  applyRecipeSuitability(data, {schemaVersion:1, recipes:records.flatMap(row => row.recipes || []),
    seafoodFindings:records.flatMap(row => row.seafood || [])});
  data.knownFoodIds = new Set(common.ids);
  return {data, art: new Map(records.filter(row => row.art).map(row => [row.food.id,row.art]))};
}

// The iOS build ships the catalogue as .gz files only (about a tenth of the size) and says so in
// its manifest; the page inflates them itself because local app files carry no Content-Encoding.
export async function readJson(url, encoding = null, request = fetch) {
  const gzip = encoding === 'gzip';
  const response = await request(gzip ? url + '.gz' : url);
  if (!response.ok) throw Object.assign(new Error('Catalogue request failed: '+response.status), {status:response.status});
  if (!gzip) return response.json();
  const packed = new Blob([await response.arrayBuffer()]);
  return new Response(packed.stream().pipeThrough(new DecompressionStream('gzip'))).json();
}
const json = (url, encoding) => readJson(url, encoding, (...args) => fetch(...args));

let manifestRequest;
const metadata = new Map();

export async function loadCatalog(country, ids, frozen = false, retry = true) {
  manifestRequest ??= json('./public/runtime/index.json').catch(error => { manifestRequest = null; throw error; });
  const manifest = await manifestRequest;
  if (!/^[a-f0-9]{20}$/.test(manifest.version)) throw new Error('Invalid catalogue version');
  const prefix = './public/runtime/'+manifest.version+'/';
  try {
    return await loadVersion(prefix, manifest, country, ids, frozen);
  } catch (error) {
    if (error.status !== 404 || !retry) throw error;
    // A release can change between opening a page and choosing a new country.
    manifestRequest = null;
    metadata.clear();
    return loadCatalog(country, ids, frozen, false);
  }
}

async function loadVersion(prefix, manifest, country, ids, frozen) {
  const encoding = manifest.encoding === 'gzip' ? 'gzip' : null;
  const url = prefix + (frozen ? 'shelf.json' : 'common.json');
  if (!metadata.has(url)) metadata.set(url, json(url, encoding).catch(error => { metadata.delete(url); throw error; }));
  const commonRequest = metadata.get(url);
  const code = manifest.countries.includes(country) ? country : 'KR';
  const recordsRequest = ids ? commonRequest.then(common => {
    const known = new Set(common.ids);
    return Promise.all([...new Set(ids)].filter(id => known.has(id)).map(id => json(prefix+'food/'+encodeURIComponent(id)+'.json', encoding)));
  }) : json(prefix+'country/'+code+'.json', encoding);
  const [common, records] = await Promise.all([commonRequest, recordsRequest]);
  if (!frozen) return hydrateCatalog(common, records);
  const data = {...common, knownFoodIds:new Set(common.ids), foods:records.map(row=>row.food)};
  applyRecipeSuitability(data, {schemaVersion:1, recipes:records.flatMap(row=>row.recipes||[]),
    seafoodFindings:records.flatMap(row=>row.seafood||[])});
  return {data, art:new Map(records.filter(row=>row.art).map(row=>[row.food.id,row.art]))};
}
