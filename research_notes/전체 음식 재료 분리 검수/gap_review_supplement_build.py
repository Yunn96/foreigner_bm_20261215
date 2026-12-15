import json
from pathlib import Path
P=Path(__file__).parent
snapshot=json.loads((P/'current-inventory-snapshot.json').read_text())
foods={f['id']:f for f in snapshot['foods']}
DATE='2026-11-05'
U1='https://www.gobatumi.com/en/news/rogor-gavertot-qobuletshi-plajs-mighma-%E2%80%93-turistuli-gzamkvlevi'
U2='https://www.visitgreece.gr/en/experiences/gastronomy/greek-wines/traditional-wintertime-dishes'
sources=[dict(id='R41_SUPP_S01',url=U1,status='read',readDate=DATE,section='Having fun in Kobuleti: local cuisine paragraph',paraphraseKo='코불레티·므티랄라·킨트리시 식당 문맥에서 이아크니를 삶은 송아지고기에 호두와 향신료를 더한 음식으로 설명한다.',readScope='해당 음식 설명 문단 직접 판독. 전체 조리법 아님.',publisher='Department of Tourism and Resorts of Ajara Autonomous Republic',institutionType='public_institution',sourceRole='food_ingredient_recipe',recipeScope='Kobuleti Iakhni preparation described by GoBatumi; partial composition only',authorityVerified=True,authorityUrls=['https://www.gobatumi.com/en/about-the-department','https://www.gobatumi.com/en/about-gobatumi-com'],authorityEvidenceKo='부서 소개는 조지아 아자라 자치공화국 정부기관임을 명시하고 웹사이트 소개는 부서 소유 공식 안내임을 명시한다.'),dict(id='R41_SUPP_S02',url=U2,status='read',readDate=DATE,section='Epirus / Metsovo paragraph',paraphraseKo='메초보의 콘토수블리를 꼬치에 끼워 바비큐한 고기 조각으로 설명한다. 축종·양념은 특정하지 않는다.',readScope='메초보 음식 설명 및 GNTO 공식 사이트 표시 직접 판독. 전체 조리법 아님.',publisher='Greek National Tourism Organisation',institutionType='public_institution',sourceRole='food_ingredient_recipe',recipeScope='Metsovo kontosouvli described by Visit Greece; unspecified meat only',authorityVerified=True,authorityUrls=['https://www.visitgreece.gr/en'],authorityEvidenceKo='읽은 페이지와 홈페이지가 Greek National Tourism Organisation 공식 웹사이트라고 명시한다.')]
out=[]
def record(fid,src,parts,note):
 f=foods[fid]; sid=src['id'] if src else None
 assertions=[]
 for n,(raw,ko,role) in enumerate(parts,1):
  assertions.append(dict(id=f'R41_SUPP_{fid}_I{n:03}',termId=None,nameKo=ko,nameEn=raw,raw=raw,language='en',presence='variant_only',role=role,sourceUrls=[src['url']],sourceIds=[sid],status='source_reviewed',evidenceKo=src['paraphraseKo'],recipeScope=src['recipeScope']))
 out.append(dict(foodId=fid,compositionId=f['compositionId'],reviewStatus='partial' if parts else 'unresolved',scopeNoteKo=note,sourceIds=[sid] if sid else [],assertions=assertions,alternativeGroups=[],uncertainties=['전체 조리법·모든 지역 변형의 재료는 미확인. 읽지 못한 출처와 다른 음식의 성분으로 빈칸을 채우지 않음.'],recipeCompleteness='not_established',dietaryEffect='none'))
record('WP7_EU_194',sources[0],[('veal','송아지고기','main'),('walnut','호두','seasoning'),('spices','향신료(종류 미상)','seasoning')],'코불레티 이아크니에 한정된 공공 관광기관의 부분 구성 설명. 이아크니라는 이름의 모든 조리형에 일반화하지 않음.')
record('WP7_EU_288',sources[1],[('meat','고기(축종 미상)','main')],'메초보 콘토수블리라는 이름의 구성에서 고기 사용만 확인. 돼지·양·염소 등 축종은 확인 못함.')
record('WP_D967',None,[],'Maasa: University of Ghana 저장소의 조리 설명 검색 결과를 찾았으나 원문 API는 400 OK 오류, 다운로드 주소는 로그인 화면이었다. 검색 스니펫을 직접 판독 근거로 승격하지 않음.')
record('WP9_OT_008',None,[],'Costa Rican chop suey: INA·문화부·문화정보시스템 범위를 탐색했으나 해당 지역 음식의 판독 가능한 기관 조리법 미확보. INA 상표와 동명이인 레시피는 요리기관으로 보지 않음. arroz cantonés나 일반 중국 chop suey의 재료를 이식하지 않음.')
record('WP9_OT_014',None,[],'Khanz u-bnin: 관광기관·요리기관 및 아랍어 명칭으로 탐색했으나 검증 가능한 기관 조리법 미확보. 상업 광고·잡지·포럼의 주장이나 모로코 일반 식재료를 해당 샌드위치의 구성으로 쓰지 않음.')
result=dict(schemaVersion=1,reviewedAt=DATE,sources=sources,foods=out,meta=dict(reviewedFoods=5,supplementedFoods=2,stillNoDefensibleCompositionFoods=3,newAssertions=4,completeRecipes=0,previousGapFilePreserved=True))
(P/'gap_review_supplement.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
registry=json.loads((P/'ingredient-recipe-source-policy.json').read_text())
for s in sources:
 if not any(x['url']==s['url'] for x in registry['sources']):
  registry['sources'].append({k:s[k] for k in ['url','publisher','institutionType','sourceRole','recipeScope','authorityVerified','authorityUrls','authorityEvidenceKo']})
(P/'ingredient-recipe-source-policy.json').write_text(json.dumps(registry,ensure_ascii=False,indent=2)+'\n')
attempts=[dict(foodId='WP_D967',url='https://ugspace.ug.edu.gh/server/api/core/bitstreams/fa04d4c4-d03d-411f-ae99-36e83ebe4042/content',status='unavailable',accessNote='400 OK retrieval failure; only search snippet available'),dict(foodId='WP_D967',url='https://ugspace.ug.edu.gh/bitstreams/fa04d4c4-d03d-411f-ae99-36e83ebe4042/download',status='unavailable',accessNote='Direct open returns UGSpace login instead of thesis; no bypass attempted'),dict(foodId='WP7_EU_288',url='https://www.visitgreece.gr/en/experiences/gastronomy/beverages/flavours-from-grevena',status='unavailable',accessNote='Timeout on direct open; pork/lamb mention exists only in search snippet and not adopted'),dict(foodId='WP7_EU_288',url='https://www.visitgreece.gr/en/experiences/gastronomy/greek-wines/a-flavourful-journey-to-arachova',status='unavailable',accessNote='Only navigation/footer rendered; lamb mention in search snippet not adopted')]
(P/'gap_review_supplement_source_ledger.json').write_text(json.dumps(dict(readDate=DATE,sources=sources,attempts=attempts,searchesWithoutEligibleRecipe=[dict(foodId='WP9_OT_008',queries=['chop suey receta site:ina.ac.cr','chop suey receta site:mcj.go.cr','chop suey receta site:sicultura.go.cr']),dict(foodId='WP9_OT_014',queries=['khanz site:visitmorocco.com','khanz culinary institute','khanz u-bnin ingredients tourism','خنز وبنين وصفة معهد'])]),ensure_ascii=False,indent=2)+'\n')
print(result['meta'])
