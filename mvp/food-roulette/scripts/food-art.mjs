import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { applyMealScope, applyDiningScope } from '../src/catalog.js';
import { applyDietaryCorrections } from '../src/corrections.js';
import { applyIngredientGuards } from '../src/ingredient-guards.js';
import { applyIngredientDetails } from '../src/ingredient-details.js';

const app = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const project = path.resolve(app, '../..');
const output = path.join(project, 'outputs/food-illustrations/warm-paper-v1');
const assetDir = path.join(app, 'public/illustrations/warm-paper-v1');
const manifestPath = path.join(output, 'manifest.json');
const jobsPath = path.join(output, 'prompts.json');
const stylePath = path.join(project, 'outputs/food-illustration-styles/retro-refinement/b-warm-print.png');
const digest = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const write = (file, value) => { fs.writeFileSync(file + '.tmp', JSON.stringify(value, null, 2) + '\n'); fs.renameSync(file + '.tmp', file); };
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const style = 'Use case: stylized-concept. Create ONE standalone food illustration for BiteTrip. Style reference only: attached warm-paper board. Use soft gouache brushwork, fine paper grain inside objects, warm ivory ceramics where appropriate, natural appetizing colors, friendly rounded shapes and refined editorial clarity. Do not copy its four-panel layout or unrelated foods. No text, flags, logos, hands, faces, utensils or decorative ingredients. Single whole food/serving centered in a square canvas, 15 percent clear padding, transparent background with no paper rectangle or circle. Three-quarter overhead view; characteristic silhouette and preparation must read at 96px. No photograph, heavy outlines or shiny 3D. Do not make different foods into the same generic bowl. The art is one representative preparation, not proof of ingredients, absence, completeness or dietary suitability.';
const directions = {
  WP_D001: 'One ivory bowl of bibimbap: visible rice, separated colored cooked vegetable namul, a red gochujang dollop and a single sunny-side-up egg. These are representative choices. No invented meat garnish.',
  WP_D002: 'Korean bindae-tteok: two rustic round golden mung-bean pancakes, crisp uneven edges and small vegetables embedded in the batter, one slightly overlapping the other on a plain ivory plate. Not a stack of sweet breakfast pancakes, no syrup.',
  WP_D003: 'Korean mul-naengmyeon as a representative cold-broth preparation: fine grey-brown buckwheat noodles coiled in a round bowl of clear cold broth, a few slender cucumber strips and half a boiled egg. Show long fine noodles, not spaghetti or rice. The serving and garnish are illustration choices, not universal recipe facts.',
  WP_D004: 'Korean samgye-tang, choose the whole young CHICKEN alternative, not quail: one small pale cooked chicken nestled in milky-clear soup in an ivory bowl, visible jujube and ginseng root; rice stuffing only subtly visible at the cavity. No noodles, no red chili soup, no floating raw ingredients.'
};
function refresh(manifest) {
  manifest.updatedAt = new Date().toISOString();
  manifest.counts = {total: manifest.foods.length, generated: manifest.foods.filter(f => f.status === 'generated').length,
    visuallyReviewed: manifest.foods.filter(f => f.visualReview === 'passed').length,
    pending: manifest.foods.filter(f => f.status === 'pending').length,
    failed: manifest.foods.filter(f => f.status === 'failed').length};
  write(manifestPath, manifest);
  publish(manifest);
}
function activeInventory(original) {
  const additions = read(path.join(output, 'meal-enrichment-art.json'));
  const expansion = read(path.join(output, 'meal-expansion-art.json'));
  const regionalMeals = read(path.join(output, 'meal-expansion-46-art.json'));
  const foods = [...original.foods, ...additions, ...expansion, ...regionalMeals];
  if (new Set(foods.map(food => food.id)).size !== foods.length) throw Error('Duplicate artwork identity');
  return { foods, counts: {
    total: foods.length,
    generated: foods.filter(food => food.status === 'generated').length,
    visuallyReviewed: foods.filter(food => food.visualReview === 'passed').length,
    pending: foods.filter(food => food.status === 'pending').length,
    failed: foods.filter(food => food.status === 'failed').length
  } };
}
function publish(original) {
  const manifest = activeInventory(original);
  write(path.join(app, 'public/data/food-art.json'), {schemaVersion:1, style:'warm-paper-v1', counts:manifest.counts,
    foods:manifest.foods.filter(f => f.status === 'generated').map(({id,url,sha256,width,height,visualReview}) => ({id,url,sha256,width,height,visualReview}))});
  const cards = manifest.foods.map(f => `<article data-state="${f.status}"><div class="art">${f.status === 'generated' ? `<img loading="lazy" src="/public/illustrations/warm-paper-v1/${encodeURIComponent(f.id)}.png" alt="${escape(f.nameKo || f.nameEn)}">` : `<span>${f.status === 'failed' ? '재시도 필요' : '제작 대기'}</span>`}</div><h2>${escape(f.nameKo || f.nameEn)}</h2><p>${escape(f.nameEn)}</p><small>${escape(f.id)} · ${f.status === 'generated' ? (f.visualReview === 'passed' ? '생성·시각 확인' : '생성됨 · 시각 확인 대기') : (f.status === 'failed' ? '생성 실패 · 재시도 필요' : '아직 생성되지 않음')}</small></article>`).join('');
  fs.writeFileSync(path.join(app, 'public/illustrations/warm-paper-v1/index.html'), `<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>BiteTrip 웜 페이퍼 음식 이미지</title><style>*{box-sizing:border-box}body{margin:0;background:#f5efe3;color:#28392f;font:15px system-ui,sans-serif}header{padding:32px;max-width:1450px;margin:auto}h1{font-size:30px;margin:0 0 14px}input{padding:12px 16px;border:1px solid #c8cbbf;border-radius:10px;width:min(480px,100%);font:inherit}main{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:18px;padding:0 32px 40px;max-width:1450px;margin:auto}article{padding:16px;background:#fffcf4;border-radius:18px;min-width:0}article[hidden]{display:none}.art{aspect-ratio:1;display:grid;place-items:center;background:#ede2cb;border-radius:50%;color:#8a8c7e}.art img{width:100%;height:100%;object-fit:contain}h2{font-size:17px;margin:16px 0 6px}p{margin:5px 0 12px;line-height:1.5}small{color:#72786b}button{margin:12px 5px 0 0;padding:9px;border:1px solid #c8cbbf;background:#fffaf0;border-radius:8px}</style><header><h1>세계의 다음 한 입</h1><p>웜 페이퍼 · 생성 ${manifest.counts.generated} / 전체 ${manifest.counts.total} · 시각 확인 ${manifest.counts.visuallyReviewed}<br>대표 조리형을 그린 일러스트이며 재료와 식이 적합성을 증명하지 않습니다.</p><input id="search" type="search" placeholder="음식 이름 또는 ID 검색"><div><button data-filter="all">전체 목록</button><button data-filter="generated">생성된 이미지</button><button data-filter="pending">미완료 확인</button></div></header><main>${cards}</main><script>let filter='all';const search=document.querySelector('#search');function render(){const q=search.value.toLowerCase();document.querySelectorAll('article').forEach(el=>el.hidden=!(el.textContent.toLowerCase().includes(q)&&(filter==='all'||(filter==='pending'?el.dataset.state!=='generated':el.dataset.state===filter))))}search.addEventListener('input',render);document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;render()});</script></html>`);
  // Match the app's script-src 'self' policy without weakening its headers.
  const galleryPath = path.join(assetDir, 'index.html');
  const gallery = fs.readFileSync(galleryPath, 'utf8');
  const inline = gallery.match(/<script>([\s\S]*?)<\/script>/);
  if (inline) {
    fs.writeFileSync(path.join(assetDir, 'gallery.js'), inline[1]);
    fs.writeFileSync(galleryPath, gallery.replace(inline[0], '<script src="gallery.js" defer></script>'));
  }
}
const [command, ...args] = process.argv.slice(2);
// Generation registration and visual review may arrive independently.
// Serialize manifest writes so a review cannot discard a newly returned asset.
if (['register','review','failure','revise'].includes(command)) {
  const lockPath=path.join(output,'.manifest.lock');
  const deadline=Date.now()+30000;
  while(true){
    try { const fd=fs.openSync(lockPath,'wx');fs.writeFileSync(fd,String(process.pid));fs.closeSync(fd);break; }
    catch(error){if(error.code!=='EEXIST'||Date.now()>deadline)throw error;await new Promise(resolve=>setTimeout(resolve,100));}
  }
  process.on('exit',()=>{try{fs.unlinkSync(lockPath);}catch{}});
}
if (command === 'prepare') {
  fs.mkdirSync(output, {recursive:true}); fs.mkdirSync(assetDir, {recursive:true});
  if (fs.existsSync(manifestPath) || fs.existsSync(jobsPath)) throw Error('Existing production queue preserved. Use next/status instead.');
  const inputHashes = {};
  const docs = ['catalog','meal-scope-country','dining-scope-census','dietary-corrections','ingredient-guards','ingredient-details'].map(name => {
    const file=path.join(app,`public/data/${name}.json`),bytes=fs.readFileSync(file); inputHashes[name]=digest(bytes); return JSON.parse(bytes);
  });
  const data=applyIngredientDetails(applyIngredientGuards(applyDietaryCorrections(applyDiningScope(applyMealScope(docs[0],docs[1]),docs[2]),docs[3]),docs[4]),docs[5]);
  if (data.foods.length !== 2244 || new Set(data.foods.map(f=>f.id)).size !== 2244) throw Error('Unexpected inventory; do not silently omit foods');
  const jobs=data.foods.map(food => {
    const rows=(food.ingredientDetails?.assertions || food.ingredients).filter(row=>row.displayActive!==false);
    const groups={};for(const row of rows){const key=row.presence || 'unknown';(groups[key] ||= []).push(row.nameEn || row.raw);}
    const prompt=`${style}\nSubject identity: ${food.nameEn} (${food.nameKo || ''}). Local names: ${(food.localNames || []).map(n=>n.text).join(' / ')}. Cultural context: ${food.countries.join(', ')}. Food categories: ${food.categories.join(', ')}.\n${directions[food.id] || 'Depict the recognizable traditional serving shape of this specifically named food. Choose ONE coherent representative preparation. Preserve its distinct texture, silhouette, cooking method and serving form. Do not turn bread/pastry/grilled food into a soup bowl. Keep accompaniments minimal.'}\nExisting partial ingredient evidence for context (do not place every ingredient visibly; optional and regional alternatives are NOT all simultaneously present): ${JSON.stringify(groups)}.\n${rows.length ? 'Use the documented central ingredients as context. Do not invent ingredient absence or dietary labels. Where versions vary, choose one visually coherent form rather than combining all versions.' : 'No verified ingredient breakdown is available for this record. Create a representative visual of the named food only; mark no dietary claims. Do not present invented ingredients as verified facts.'}\nOnly create this ONE food image; no collage. Reproduce the warm-paper reference art direction, not any unrelated dish in it.`;
    return {id:food.id,nameKo:food.nameKo,nameEn:food.nameEn,compositionId:food.compositionId,countries:food.countries,sourceUrls:food.sourceUrls,ingredientEvidenceCount:rows.length,representativeForm:directions[food.id] || 'One representative preparation; requires food-specific visual review',prompt,referenced_image_paths:[stylePath],transparent_background:true};
  });
  write(jobsPath,jobs);
  const manifest={schemaVersion:1,createdAt:new Date().toISOString(),style:'warm-paper-v1',mode:'built-in-imagegen',styleReference:stylePath,styleReferenceSha256:digest(fs.readFileSync(stylePath)),inputHashes,promptSetSha256:digest(fs.readFileSync(jobsPath)),foods:jobs.map(j=>({id:j.id,nameKo:j.nameKo,nameEn:j.nameEn,compositionId:j.compositionId,countries:j.countries,status:'pending',visualReview:'not_generated',promptSha256:digest(j.prompt),representativeForm:j.representativeForm,sourceUrls:j.sourceUrls}))};
  refresh(manifest);console.log(JSON.stringify(manifest.counts));
} else if (command === 'next') {
  const manifest=read(manifestPath), pending=new Set(manifest.foods.filter(f=>f.status==='pending').map(f=>f.id));
  console.log(JSON.stringify(read(jobsPath).filter(j=>pending.has(j.id)).slice(0,Math.max(1,Math.min(100,Number(args[0] || 4))))));
} else if (command === 'register') {
  const [id,source,review='pending',receiptPath]=args;
  const manifest=read(manifestPath),row=manifest.foods.find(f=>f.id===id);
  if(!row || row.status==='generated')throw Error('Unknown food or existing asset; refusing overwrite');
  const receipt=receiptPath ? read(receiptPath) : null;
  if(receipt && (receipt.id!==id || typeof receipt.prompt!=='string' || !receipt.prompt.trim() || receipt.basePromptSha256!==row.promptSha256 || receipt.transparent_background!==true))throw Error('Generation receipt must match the food and frozen base prompt');
  if(!path.isAbsolute(source)||!source.includes('/.codex/generated_images/'))throw Error('Use observed built-in output path');
  const bytes=fs.readFileSync(source);
  if(bytes.subarray(0,8).toString('hex')!=='89504e470d0a1a0a')throw Error('Not a PNG');
  const target=path.join(assetDir,id+'.png');fs.copyFileSync(source,target,fs.constants.COPYFILE_EXCL);
  Object.assign(row,{status:'generated',sourceFile:source,file:target,url:`/public/illustrations/warm-paper-v1/${id}.png`,sha256:digest(bytes),width:bytes.readUInt32BE(16),height:bytes.readUInt32BE(20),pngColorType:bytes[25],visualReview:review==='passed'?'passed':'pending',generatedAt:new Date().toISOString()});
  if(receipt)Object.assign(row,{generationReceipt:path.resolve(receiptPath),generationReceiptSha256:digest(fs.readFileSync(receiptPath)),generationPromptSha256:digest(receipt.prompt)});
  refresh(manifest);console.log(JSON.stringify({id,counts:manifest.counts,file:target}));
} else if (command === 'revise') {
  const [id,source,receiptPath]=args,manifest=read(manifestPath),row=manifest.foods.find(f=>f.id===id),receipt=read(receiptPath);
  if(!row||row.status!=='generated'||receipt.id!==id||typeof receipt.prompt!=='string'||!receipt.prompt.trim())throw Error('Revision requires an existing asset and exact prompt receipt');
  if(!path.isAbsolute(source)||!source.includes('/.codex/generated_images/'))throw Error('Use observed built-in output path');
  const bytes=fs.readFileSync(source);
  if(bytes.subarray(0,8).toString('hex')!=='89504e470d0a1a0a')throw Error('Not a PNG');
  const archiveDir=path.join(output,'revisions');fs.mkdirSync(archiveDir,{recursive:true});
  const archivedFile=path.join(archiveDir,`${id}-${row.sha256.slice(0,12)}.png`);
  if(!fs.existsSync(archivedFile))fs.copyFileSync(row.file,archivedFile,fs.constants.COPYFILE_EXCL);
  (row.revisions ||= []).push({previousSha256:row.sha256,previousSourceFile:row.sourceFile,archivedFile,editPrompt:receipt.prompt,referenced_image_paths:receipt.referenced_image_paths,revisedAt:new Date().toISOString()});
  fs.writeFileSync(row.file+'.tmp',bytes);fs.renameSync(row.file+'.tmp',row.file);
  Object.assign(row,{sourceFile:source,sha256:digest(bytes),width:bytes.readUInt32BE(16),height:bytes.readUInt32BE(20),pngColorType:bytes[25],visualReview:'pending'});
  delete row.visualReviewedAt;delete row.visualReviewScope;
  refresh(manifest);console.log(JSON.stringify({id,counts:manifest.counts,file:row.file}));
} else if (command === 'failure') {
  const [id,...message]=args,manifest=read(manifestPath),row=manifest.foods.find(f=>f.id===id);
  if(!row || row.status==='generated')throw Error('Unknown/completed food');
  row.status='failed';row.failure=message.join(' ');row.attemptedAt=new Date().toISOString();refresh(manifest);console.log(JSON.stringify({id,counts:manifest.counts}));
} else if (command === 'review') {
  const manifest=read(manifestPath);
  for(const id of args){const row=manifest.foods.find(f=>f.id===id);if(!row||row.status!=='generated')throw Error('Review requires an existing generated image');row.visualReview='passed';row.visualReviewedAt=new Date().toISOString();row.visualReviewScope='Assistant visually inspected dish silhouette, warm-paper style and whole-object framing. This does not verify recipes or dietary suitability.';}
  refresh(manifest);console.log(JSON.stringify(manifest.counts));
} else if (command === 'publish') {
  publish(read(manifestPath));
} else if (command === 'status') {
  console.log(JSON.stringify(activeInventory(read(manifestPath)).counts));
} else throw Error('Use prepare | next [count] | register ID SOURCE [pending|passed] [RECEIPT] | revise ID SOURCE RECEIPT | review ID... | failure ID REASON | publish | status');
