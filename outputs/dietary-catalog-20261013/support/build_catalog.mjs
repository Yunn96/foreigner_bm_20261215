import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import { Workbook, SpreadsheetFile } from '@oai/artifact-tool';

const root = '/Users/jeongyun_shin/foreigner_bm';
const out = `${root}/outputs/dietary-catalog-20261013`;
const support = `${out}/support`;
const masterPath = `${root}/research_notes/한국과 글로벌 식이 서비스 총람/catalog_master.json`;
const raw = await fs.readFile(masterPath, 'utf8');
const data = JSON.parse(raw);
const wb = Workbook.create();
const dark = '#23344A', muted = '#596778', light = '#F1F4F8', ink = '#1E293B';
const font = 'Arial';
const urlIndex = new Map(data.sources.map(x => [x.url, x.id]));
const expected = { catalog:155, news:33, coverage:21, excluded_candidates:18, sources:data.summary.source_url_count };
for (const [key,count] of Object.entries(expected)) if (data[key].length !== count) throw new Error(`${key}: ${data[key].length} != ${count}`);
const col = n => { let s=''; for(n++;n;n=Math.floor((n-1)/26))s=String.fromCharCode(65+(n-1)%26)+s;return s; };
const asText = x => x == null ? '' : Array.isArray(x) ? x.map(y=>typeof y==='object'?JSON.stringify(y):y).join('\n') : typeof x==='object' ? JSON.stringify(x) : String(x);
const date = s => /^\d{4}-\d{2}-\d{2}$/.test(s||'') ? new Date(`${s}T00:00:00Z`) : asText(s);
const safe = s => typeof s==='string' && s.startsWith('=') ? `'${s}` : s;
const cellSource = x => x ? `${urlIndex.get(x.url)||''} | ${x.title||''}\n열람: ${x.read_status||'미확인'}\n${x.url}` : '';
const sourceCols = Array.from({length:4},(_,i)=>({key:`source${i+1}`,label:`근거 ${i+1} · 제목 / 열람 / URL`,width:65,value:r=>cellSource((r.urls||[])[i])}));
const omitted = (r,keys) => Object.fromEntries(Object.entries(r).filter(([k])=>!keys.includes(k)));
const catalogKeys = ['id','name','inventory_group','original_inventory_group','verification','availability_class','status','diets','topic_group','category','formats','languages','scope_group','origin_scope','korea_use','description','limitation','pricing','checked_date','related_news','relationship','provenance_notes','original_ids','source_type','source_file','urls'];
const catalogCols = [
 ['id','ID',10],['name','이름',34],['inventory_group','집계 구분',23],['original_inventory_group','본래 유형',23],['verification','원문 검증',15],['availability_class','운영 분류',29],['status','운영 상태 · 기준일 현재',56],['diets','대상 식이',31],['topic_group','주제',28],['category','세부 분류',29],['formats','제공 형태',30],['languages','언어',28],['scope_group','제공 범위',30],['origin_scope','기원 / 제공 권역',43],['korea_use','한국 적용',58],['description','설명',69],['limitation','한계 / 미확인',69],['pricing','가격 / 비용',31],['checked_date','확인일',15],['related_news','관련 뉴스 ID',22],['relationship','서비스 관계',46],['provenance_notes','근거 보존 메모',56],['original_ids','원본 ID',18],['source_type','자료 성격',21],['source_file','원본 자료 파일',25]
 ].map(([key,label,width])=>({key,label,width,value:r=>key==='checked_date'?date(r[key]):asText(r[key])}));
catalogCols.push({key:'extra',label:'그 밖의 원본 필드',width:64,value:r=>asText(omitted(r,catalogKeys))});
catalogCols.push({key:'primary',label:'주출처 열기',width:20,value:()=>''},...sourceCols);
const comparisonOrder=['id','name','diets','description','korea_use','formats','status','verification','languages','scope_group','origin_scope','category','topic_group','limitation','pricing','checked_date','related_news','inventory_group','original_inventory_group','availability_class','relationship','provenance_notes','original_ids','source_type','source_file','extra','primary','source1','source2','source3','source4'];
catalogCols.sort((a,b)=>comparisonOrder.indexOf(a.key)-comparisonOrder.indexOf(b.key));
const catalogLayout={name:30,diets:24,description:60,korea_use:46,formats:24,status:46};
for(const c of catalogCols){if(catalogLayout[c.key])c.width=catalogLayout[c.key];if(c.key==='description')c.label='핵심 기능 / 설명';if(c.key==='korea_use')c.label='한국 이용 범위';}
const newsKeys=['id','title','region_group','verification','publication_date','event_date','status','summary','limitation','related_catalog_ids','diets','formats','languages','origin_scope','korea_use','checked_date','source_type','category','original_ids','source_file','inventory_group','urls'];
const newsCols=[
 ['id','ID',12],['title','기사 / 발표 제목',54],['region_group','지역',13],['verification','원문 검증',15],['publication_date','발행일',17],['event_date','사건일 / 적용일',42],['status','현재 상태 / 단계',48],['summary','요약',71],['limitation','한계 / 미확인',69],['related_catalog_ids','관련 목록 ID',24],['diets','대상 식이',31],['formats','형태',23],['languages','언어',22],['origin_scope','관련 권역',32],['korea_use','한국 관련성',55],['checked_date','확인일',15],['source_type','자료 성격',21],['category','분류',28],['original_ids','원본 ID',18],['source_file','원본 자료 파일',26],['inventory_group','원본 집계 구분',24]
].map(([key,label,width])=>({key,label,width,value:r=>['publication_date','checked_date'].includes(key)?date(r[key]):asText(r[key])}));
newsCols.push({key:'extra',label:'그 밖의 원본 필드',width:70,value:r=>asText(omitted(r,newsKeys))});
newsCols.push({key:'primary',label:'기사 / 발표 열기',width:21,value:()=>''},...sourceCols);
const manifest={master_sha256:crypto.createHash('sha256').update(raw).digest('hex'),counts:{},tables:[],renders:[],native_excel_tested:false,urls:[],hyperlinks:[]};
const weighted = t => [...String(t)].reduce((n,c)=>n+(c.charCodeAt(0)>255?1.85:1),0);
function rowHeight(values,columns){
 let lines=1;
 values.forEach((v,i)=>{if(v instanceof Date)return; const len=columns[i].width-2; lines=Math.max(lines,String(v??'').split('\n').reduce((n,s)=>n+Math.max(1,Math.ceil(weighted(s)/len)),0));});
 return Math.min(405,Math.max(44,lines*13.5+14));
}
function setupSheet(name,title,note,lastCol){
 const sheet=wb.worksheets.add(name);sheet.showGridLines=false;
 sheet.getRange(`A1:${lastCol}4`).format.font={name:font,size:10,color:ink};
 sheet.getRange('A2').values=[[title]];sheet.getRange('A2').format.font={name:font,size:15,bold:true,color:dark};
 sheet.getRange('A3').values=[[note]];sheet.getRange('A3').format.font={name:font,size:10,color:muted};
 sheet.getRange(`A2:${lastCol}2`).format.rowHeight=25;
 sheet.getRange(`A3:${lastCol}3`).format.rowHeight=22;
 sheet.getRange(`A4:${lastCol}4`).format.rowHeight=9;
 sheet.freezePanes.freezeRows(5);sheet.freezePanes.freezeColumns(2);
 return sheet;
}
function writeTable(sheet,name,rows,columns,start=5){
 const end=start+rows.length,last=col(columns.length-1);
 const matrix=[columns.map(x=>x.label),...rows.map(r=>columns.map(c=>safe(c.value?c.value(r):asText(r[c.key]))))];
 const range=sheet.getRange(`A${start}:${last}${end}`);range.values=matrix;
 range.format.font={name:font,size:10,color:ink};range.format.wrapText=true;range.format.verticalAlignment='top';
 columns.forEach((c,i)=>sheet.getRange(`${col(i)}${start}:${col(i)}${end}`).format.columnWidth=c.width);
 for(let i=0;i<rows.length;i++)sheet.getRange(`A${start+i+1}:${last}${start+i+1}`).format.rowHeight=rowHeight(matrix[i+1],columns);
 const table=sheet.tables.add(`A${start}:${last}${end}`,true,name);table.showFilterButton=true;table.showTotals=false;
 const header=sheet.getRange(`A${start}:${last}${start}`);header.format.fill=dark;header.format.font={name:font,size:10,bold:true,color:'#FFFFFF'};header.format.horizontalAlignment='center';header.format.verticalAlignment='center';header.format.rowHeight=34;
 for(let i=0;i<rows.length;i++)sheet.getRange(`A${start+i+1}:${last}${start+i+1}`).format.fill=i%2===1?light:'#FFFFFF';
 columns.forEach((c,j)=>{
  if(['checked_date','publication_date'].includes(c.key))sheet.getRange(`${col(j)}${start+1}:${col(j)}${end}`).setNumberFormat('yyyy-mm-dd');
  if(c.key==='verification'){
   const vr=sheet.getRange(`${col(j)}${start+1}:${col(j)}${end}`);
   vr.conditionalFormats.add('containsText',{text:'불가',format:{fill:'#FCE7E7',font:{color:'#9B1C1C',bold:true}}});
   vr.conditionalFormats.add('containsText',{text:'존재만',format:{fill:'#FFF0CC',font:{color:'#79500F'}}});
   vr.conditionalFormats.add('containsText',{text:'부분',format:{fill:'#FFF0CC',font:{color:'#79500F'}}});
  }
  if(c.key==='primary')rows.forEach((r,i)=>{const u=r.urls?.[0]?.url;if(u){const ref=`${col(j)}${start+1+i}`;sheet.getRange(ref).values=[['원문 열기']];sheet.getRange(ref).format.font={name:font,size:10,color:'#245D9C'};manifest.hyperlinks.push({sheet:sheet.name,ref,url:u});}});
 });
 manifest.tables.push({sheet:sheet.name,name,range:`A${start}:${last}${end}`,data_count:rows.length,ids:rows.map(r=>r.id).filter(Boolean),headers:columns.map(c=>c.label)});
 return {start,end,last,matrix,columns};
}
const kr=data.catalog.filter(x=>x.region_group==='한국'), global=data.catalog.filter(x=>x.region_group==='국외');
if(kr.length!==48||global.length!==107)throw new Error('Region count mismatch');
const sK=setupSheet('한국','한국 식이 서비스·자료 목록',`기준 ${data.as_of} · ${kr.length}개 항목 · 필터로 식이·유형·검증 상태를 선택하세요.`,col(catalogCols.length-1));
const sG=setupSheet('국외','국외 식이 서비스·자료 목록',`기준 ${data.as_of} · ${global.length}개 항목 · 지역 중심 서비스는 제공 범위와 한국 적용을 확인하세요.`,col(catalogCols.length-1));
const sN=setupSheet('뉴스','식이 분야 뉴스·정책·서비스 변화',`기준 ${data.as_of} · ${data.news.length}건 · 발행일과 사건일·시행일은 별도 열로 보존했습니다.`,col(newsCols.length-1));
writeTable(sK,'KoreaCatalog',kr,catalogCols);writeTable(sG,'GlobalCatalog',global,catalogCols);writeTable(sN,'DietaryNews',data.news,newsCols);
sK.tabColor=dark;sG.tabColor='#425A75';sN.tabColor='#726444';
const sC=setupSheet('조사범위','조사범위와 미검토 후보',`기준 ${data.as_of} · 조사범위 ${data.coverage.length}행 · 미검토·제외 후보 ${data.excluded_candidates.length}개`, 'K');
sC.tabColor='#78816F';sC.freezePanes.freezeRows(7);sC.freezePanes.freezeColumns(2);
const ccols=[['id','ID',11],['condition','식이 조건',30],['region','지역',23],['type','자료 / 서비스 유형',30],['searched','실제 검색 범위',57],['missing','미확보 범위',57],['limitations','조사 한계',57],['catalog_ids','관련 목록 ID',33],['count','연결 항목 수',16]].map(([key,label,width])=>({key,label,width,value:r=>key==='count'?r[key]:key==='catalog_ids'?(r[key]||[]).join(', '):asText(r[key])}));
const cov=writeTable(sC,'CoverageMatrix',data.coverage,ccols,7);
const exStart=cov.end+5;
sC.getRange(`A${exStart-2}`).values=[['미검토·제외 후보 · 카탈로그 155개에 합산하지 않음']];sC.getRange(`A${exStart-2}`).format.font={name:font,size:13,bold:true,color:dark};
const ecols=[['id','ID',11],['name','후보 이름',30],['region_group','지역',23],['verification','원문 검증',30],['reason','미검토 / 제외 사유',57],['source_file','출발 자료',57],['counted_in_catalog','카탈로그 집계 여부',57]].map(([key,label,width])=>({key,label,width,value:r=>key==='counted_in_catalog'?(r[key]?'포함':'제외'):asText(r[key])}));
ecols.push({key:'primary',label:'주출처 열기',width:33,value:()=>''},{key:'url1',label:'근거 1 · 제목 / 열람 / URL',width:65,value:r=>cellSource(r.urls?.[0])},{key:'url2',label:'근거 2 · 제목 / 열람 / URL',width:65,value:r=>cellSource(r.urls?.[1])});
const ex=writeTable(sC,'ExcludedCandidates',data.excluded_candidates,ecols,exStart);
const deStart=ex.end+5;sC.getRange(`A${deStart-2}`).values=[['명칭·운영 주체·자료 관계의 통합 기준']];sC.getRange(`A${deStart-2}`).format.font={name:font,size:13,bold:true,color:dark};
const dedupRows=data.dedup_notes.map((x,i)=>({id:`D${String(i+1).padStart(3,'0')}`,ids:x.ids,relationship:x.relationship}));
writeTable(sC,'DedupNotes',dedupRows,[{key:'id',label:'ID',width:11},{key:'ids',label:'관련 목록 ID',width:30},{key:'relationship',label:'관계·중복 판단',width:90}],deStart);
const noteStart=deStart+dedupRows.length+5;sC.getRange(`A${noteStart-2}`).values=[['집계와 검증을 읽는 기준']];sC.getRange(`A${noteStart-2}`).format.font={name:font,size:13,bold:true,color:dark};
const noteRows=[{id:'범위',detail:data.scope_note},{id:'검증',detail:data.verification_note},{id:'집계',detail:data.inventory_note},{id:'스키마',detail:data.schema_version},{id:'시간대',detail:data.timezone},{id:'고유 URL',detail:String(data.sources.length)},{id:'기준일',detail:data.as_of}];
writeTable(sC,'ReadingNotes',noteRows,[{key:'id',label:'구분',width:11},{key:'topic',label:'기준',width:34,value:()=>data.as_of+' 조사대장'},{key:'detail',label:'설명',width:48}],noteStart);
// Final scope column widths are shared by all bounded blocks; update heights to match them.
const scopeWidths=[11,34,48,30,57,57,57,33,65,65];
scopeWidths.forEach((w,i)=>sC.getRange(`${col(i)}7:${col(i)}${noteStart+noteRows.length}`).format.columnWidth=w);
for (const t of manifest.tables.filter(t=>t.sheet==='조사범위')){
 const start=Number(t.range.match(/A(\d+)/)[1]),end=Number(t.range.match(/:(?:[A-Z]+)(\d+)/)[1]);
 const values=sC.getRange(t.range).values;
 for(let i=1;i<values.length;i++)sC.getRange(`A${start+i}:${col(t.headers.length-1)}${start+i}`).format.rowHeight=rowHeight(values[i],scopeWidths.slice(0,t.headers.length).map(width=>({width})));
}
manifest.counts={catalog:kr.length+global.length,korea:kr.length,global:global.length,news:data.news.length,coverage:data.coverage.length,excluded_candidates:data.excluded_candidates.length,source_urls:data.sources.length};
const allRows=[...data.catalog,...data.news,...data.excluded_candidates];
const includedUrls=[...new Set(allRows.flatMap(r=>(r.urls||[]).map(x=>x.url)))];
const missingUrls=data.sources.map(x=>x.url).filter(u=>!includedUrls.includes(u));
if(missingUrls.length)throw new Error(`Source URLs not carried into rows: ${missingUrls}`);
manifest.urls=includedUrls;
wb.recalculate();
const inspections=[];
for(const sheet of [sK,sG,sN,sC])inspections.push(await wb.inspect({kind:'table',range:`'${sheet.name}'!A5:J9`,include:'values,formulas',tableMaxRows:5,tableMaxCols:10,maxChars:3500}));
inspections.push(await wb.inspect({kind:'match',searchTerm:'#REF!|#DIV/0!|#VALUE!|#N/A|#NAME\\?|#NUM!',options:{useRegex:true,maxResults:30},maxChars:4000}));
await fs.writeFile(`${support}/inspection.ndjson`,inspections.map(x=>x.ndjson).join('\n'));
await fs.rm(`${support}/inspection.json`,{force:true});
const renderSpecs=[['한국','A2:H8','한국_앞부분'],['한국','C5:H8','한국_설명'],['국외','A2:H8','국외_앞부분'],['국외','C5:H8','국외_설명'],['뉴스','A2:I8','뉴스_앞부분'],['조사범위','A2:G10','조사범위_앞부분'],['조사범위',`A${exStart-2}:G${exStart+3}`,'미검토_후보'],['한국','AA5:AC7','근거_링크']];
for(const [sheetName,range,file] of renderSpecs){const img=await wb.render({sheetName,range,scale:1.3,format:'png'});await fs.writeFile(`${support}/${file}.png`,new Uint8Array(await img.arrayBuffer()));manifest.renders.push({sheet:sheetName,range,file:`${file}.png`});}
const exported=await SpreadsheetFile.exportXlsx(wb);await exported.save(`${out}/한국과 글로벌 식이 서비스 총람.xlsx`);
try {await fs.rename(`${out}/한국과 글로벌 식이 서비스 총람.xlsx.inspect.ndjson`,`${support}/export.inspect.ndjson`);}catch(e){if(e.code!=='ENOENT')throw e;}
await fs.writeFile(`${support}/manifest.json`,JSON.stringify(manifest,null,2));
console.log(JSON.stringify({output:`${out}/한국과 글로벌 식이 서비스 총람.xlsx`,counts:manifest.counts,tables:manifest.tables.map(({name,range,data_count})=>({name,range,data_count})),render_count:manifest.renders.length},null,2));
