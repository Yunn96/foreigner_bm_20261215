"""New-country Asia sample. Hand-entered Wikipedia statements; no popularity inference from tradition."""
import json,hashlib
from pathlib import Path
ROOT=Path('/Users/jeongyun_shin/foreigner_bm');OUT=ROOT/'research_notes/현지 일상식 5차 재조사'
BASE=ROOT/'mvp/food-roulette/public/data/catalog.json';data=json.loads(BASE.read_text());prior=json.loads((OUT/'asia_additions.json').read_text())
countryrows=[('SG','싱가포르','Singapore','🇸🇬'),('PH','필리핀','Philippines','🇵🇭'),('KH','캄보디아','Cambodia','🇰🇭'),('LA','라오스','Laos','🇱🇦'),('MM','미얀마','Myanmar','🇲🇲'),('NP','네팔','Nepal','🇳🇵'),('BD','방글라데시','Bangladesh','🇧🇩'),('PK','파키스탄','Pakistan','🇵🇰'),('MN','몽골','Mongolia','🇲🇳'),('BT','부탄','Bhutan','🇧🇹')]
COUNTRIES=[x[0] for x in countryrows];sources=[];src={};reviews={};foods=[];terms=[];newterms={};assocs=[]
allterms={t['id']:t for t in data['terms']+prior['terms']}

def source(title,note='Wikipedia 본문을 직접 읽음. 현지 섭취 인구조사가 아니라 문서의 한정된 표현을 기록한다.',status='read'):
 url='https://en.wikipedia.org/wiki/'+title.replace(' ','_')
 if url not in src:
  sid=f'ASX5_S{len(sources)+1:03}';src[url]=sid;sources.append(dict(id=sid,url=url,title=title.replace('_',' '),accessed='2026-11-03',status=status,notesKo=note))
 return src[url],url

def rev(c,fid,title,msg,include=True,typ='explicit_popular',confidence='explicit',tier=None,roles=None):
 sid,url=source(title);reviews[c,fid]=dict(country=c,foodId=fid,include=include,tier=tier or ('everyday_meal' if include else 'usage_unverified'),mealRoles=roles if roles is not None else ['main'],usageEvidence=[dict(sourceId=sid,url=url,paraphraseKo=msg,shortQuote='',evidenceType=typ)],reasonKo=msg+(' 현지에서 매일 먹거나 전 지역에서 같은 빈도라는 뜻은 아니다.' if include else ' 미채택은 드물다는 판정이 아니다.'),confidence=confidence)

def term(raw,ko):
 exact=[t for t in allterms.values() if t.get('raw')==raw and t.get('language')=='en']
 if len(exact)==1:return exact[0]['id']
 if raw not in newterms:
  tid=f'WP5_ASX_T{len(terms)+1:03}';newterms[raw]=tid;terms.append(dict(id=tid,nameKo=ko,nameEn=raw,raw=raw,language='en',groupIds=[],conflict=False,translationPending=False))
 return newterms[raw]

core=lambda raw,ko,flag=None:(raw,ko,'core',flag)
typical=lambda raw,ko:(raw,ko,'typical',None)
variant=lambda raw,ko:(raw,ko,'variant_only',None)

def add(ko,en,cs,title,ings,msg,include=True,typ='explicit_popular',confidence='explicit',cats=None,usageTitle=None,tier=None,roles=None,scope=None):
 n=len(foods)+1;fid=f'WP5_ASX_{n:03}';cid=f'WP5_ASX_C{n:03}';sid,url=source(title);neg={};out=[]
 for j,(raw,k,p,flag) in enumerate(ings,1):
  iid=f'{cid}_I{j:03}';out.append(dict(id=iid,termId=term(raw,k),nameKo=k,nameEn=raw,raw=raw,language='en',presence=p,role='component',form='원문에 명명된 범위. 배합·세부 가공 미확인.',status='new_source_supported_not_independently_reaudited',sourceUrls=[url]))
  if p=='core' and flag:
   opts=['E001','E002','E003','E004','E005'] if flag in ['pork','beef','chicken','landmeat'] else ['E001','E002','E003','E004'] if flag=='seafood' else ['E001','E003'] if flag=='egg' else ['E001','E004'] if flag=='milk' else []
   opts+={'pork':['P001'],'beef':['P002'],'seafood':['P003'],'allium':['P008']}.get(flag,[])
   for opt in opts:neg.setdefault(opt,[]).append(iid)
 f=dict(id=fid,compositionId=cid,nameKo=ko,nameEn=en,localNames=[],countries=cs,categories=cats or ['main_dish'],scope=scope or '명명된 음식의 출처상 부분 구성. 모든 지역·업소·레시피의 완전한 구성은 아니다.',ingredients=out,uncertainties=['미기재 재료의 부재·식이 적합성·업소 교차접촉·인증을 추론하지 않는다.','복합 양념·육수·소스는 내부 재료를 임의 확장하지 않았다. 선택 재료는 모든 변형의 핵심 성분이 아니다.'],sourceUrls=[url],mapQuery=en+' '+dict((x[0],x[2]) for x in countryrows)[cs[0]],identityStatus='new_source_supported',familyId=fid,relationshipIds=[],evaluations={},negativeFindings=[dict(optionId=o,ingredientIds=ids,reasonKo='명시적 핵심 재료가 해당 제외 범위와 충돌한다. 부재·안전·통과 판정은 만들지 않는다.') for o,ids in neg.items()])
 if usageTitle and usageTitle!=title:f['sourceUrls'].append(source(usageTitle)[1])
 foods.append(f)
 for c in cs:rev(c,fid,usageTitle or title,msg,include,typ,confidence,tier,roles)
 return fid

def assoc(fid,c,title,msg,scope,include=True,typ='explicit_popular',confidence='explicit',usageTitle=None):
 sid,url=source(title);assocs.append(dict(foodId=fid,country=c,sourceId=sid,url=url,paraphraseKo=msg,scopeCheckKo=scope));rev(c,fid,usageTitle or title,msg,include,typ,confidence)

# Singapore: common meal items, separately scoped Teochew broth and local noodle preparations.
sg='Singaporean_cuisine'
assoc('WP_D226','SG','Hainanese_chicken_rice','싱가포르에서 일상적으로 먹고 호커센터에 널리 판매되는 음식이라고 명시한다.','본문의 닭·육수·닭기름·쌀밥이 기존 네 핵심 재료와 일치한다. 구운 닭·다른 나라의 치킨라이스로 확장하지 않는다.')
add('싱가포르식 바쿠테','Singapore Teochew bak kut teh',['SG'],sg,[core('pork ribs','돼지갈비','pork'),core('broth','육수'),typical('pepper','후추'),typical('Chinese herbs and spices','중국 허브·향신료')],'흔한 음식 절의 맑고 후추 맛이 나는 돼지갈비국. 말레이시아의 진한 허브형과 구분한다.',typ='explicit_common',confidence='contextual',cats=['soup','meat'])
add('소고기 꿰띠아오','Beef kway teow',['SG'],sg,[core('flat rice noodles','납작 쌀국수'),core('beef','소고기','beef')],'흔한 음식 절의 소고기 볶음 쌀국수이며 국물형도 명시한다.',typ='explicit_common',confidence='contextual',cats=['noodles','meat'])
add('박초미','Bak chor mee',['SG'],sg,[core('egg noodles','달걀 국수'),core('minced pork','다진 돼지고기','pork'),typical('braised mushroom','졸인 버섯'),typical('pork meatball','돼지고기 완자')],'흔한 음식 절에 실린 다진 돼지고기 국수 식사.',typ='explicit_common',confidence='contextual',cats=['noodles'])
add('반미엔','Ban mian',['SG'],sg,[core('hand-made flat noodles','수제 납작 국수'),core('anchovy-based soup','멸치 기반 국물','seafood'),typical('vegetables','채소'),typical('minced meat','다진 고기'),typical('mushrooms','버섯'),typical('egg','달걀')],'흔한 음식 절에 실린 수제 국수국.',typ='explicit_common',confidence='contextual',cats=['noodles','soup'])
add('싱가포르 차퀘이탸오','Singapore char kway teow',['SG'],sg,[core('flat rice noodles','납작 쌀국수'),typical('dark soy sauce','진한 간장'),typical('shrimp','새우'),typical('eggs','달걀'),typical('beansprouts','콩나물'),typical('fish cake','어묵'),typical('cockles','새조개'),typical('Chinese sausage','중국 소시지'),typical('lard','라드')],'흔한 음식 절의 현지 볶음 쌀국수. 부재료는 일반 구성으로만 기록한다.',typ='explicit_common',confidence='contextual',cats=['noodles'])
add('싱가포르 호키엔미','Singapore Hokkien mee',['SG'],sg,[core('egg noodles','달걀 국수'),core('rice noodles','쌀국수'),typical('egg','달걀'),typical('pork','돼지고기'),typical('prawns','새우'),typical('squid','오징어'),typical('lard','라드')],'흔한 음식 절의 현지 볶음 국수. 다른 나라의 동명 요리로 일반화하지 않는다.',typ='explicit_common',confidence='contextual',cats=['noodles'])
# Philippines
add('필리핀 아도보','Filipino adobo',['PH'],'Philippine_adobo',[core('vinegar','식초'),core('garlic','마늘'),typical('oil','기름'),variant('salt','소금'),variant('soy sauce','간장'),variant('meat','고기'),variant('seafood','해산물'),variant('vegetables','채소')],'필리핀의 인기 음식이라고 명시한다. 주재료가 고기·해산물·채소로 달라지는 조리군이다.',usageTitle='Philippine_adobo',cats=['stew'])
add('시니강','Sinigang',['PH'],'Sinigang',[core('sour broth','신맛 국물'),typical('tamarind','타마린드'),typical('fish sauce','피시소스'),variant('meat','고기'),variant('seafood','해산물')],'인기 음식이며 보통 밥과 먹는 국·스튜라고 명시한다.',cats=['soup','stew'])
add('비프 파레스','Beef pares',['PH'],'Pares_(food)',[core('braised beef stew','소고기 조림','beef'),core('garlic fried rice','마늘 볶음밥'),core('clear soup','맑은 국')],'현지인용 저렴한 식당에서 흔히 제공되는 인기 있는 완전한 식사라고 명시한다.',cats=['rice','meat','meal_set'],scope='소고기 조림·마늘 볶음밥·맑은 국의 기본 파레스 세트. 다른 비안드 및 overload 변형 제외.')
add('돼지고기 시식','Pork sisig',['PH'],'Sisig',[core('pork jowl','돼지 턱살','pork'),core('pork ears','돼지 귀','pork'),typical('calamansi','칼라만시'),typical('onions','양파'),typical('chili peppers','고추')],'팜팡가 요리의 주식급 음식이며 주식사로 분류한다. 전국 빈도로 확대하지 않는다.',typ='staple',cats=['meat'],roles=['substantial_shared_meal'],scope='돼지 턱살·귀를 쓰는 현대 팜팡가 시식. 닭·참치·두부 시식 제외.')
add('닭고기 티놀라','Chicken tinola',['PH'],'Tinola',[core('chicken','닭고기','chicken'),variant('green papaya','풋파파야'),variant('chayote','차요테'),typical('chili pepper leaves','고추 잎'),typical('ginger','생강'),typical('onions','양파'),typical('fish sauce','피시소스')],'밥과 먹는 주식사 국임은 확인했으나 일반 섭취 빈도 진술은 미확인.',False,typ='meal_context',confidence='unverified',cats=['soup'],scope='닭고기 티놀라. 생선·돼지고기 대체형 제외.')
# Cambodia
add('생선 아목','Fish amok',['KH'],'Fish_amok',[core('fish','생선','seafood'),core('eggs','달걀','egg'),variant('yellow kroeung','노란 크릉'),variant('green kroeung','초록 크릉'),variant('coconut cream','코코넛 크림'),variant('coconut milk','코코넛 밀크')],'국가 문서에서 인기 커리로 명명하고 밥·면과의 식사 맥락을 설명한다.',usageTitle='Cambodian_cuisine',cats=['curry','fish'])
add('놈반쪽','Num banhchok',['KH'],'Num_banhchok',[core('rice noodles','쌀국수'),typical('prahok','프라혹'),typical('kroeung','크릉'),variant('fish','생선'),variant('coconut milk','코코넛 밀크')],'국가 문서의 인기 커리 목록과 개별 문서의 때때로 점심이라는 맥락을 함께 채택한다. 주된 아침 용도를 표시한다.',usageTitle='Cambodian_cuisine',confidence='contextual',cats=['noodles'],roles=['lunch','main'])
add('카리사치모안','Kari sach moan',['KH'],'Chicken_curry',[core('chicken','닭고기','chicken'),typical('coconut milk','코코넛 밀크'),typical('curry paste','커리 페이스트')],'국가 문서가 인기 커리로 명명한다. 개별 치킨 커리 문서의 캄보디아형에 한정한다.',usageTitle='Cambodian_cuisine',cats=['curry','poultry'])
add('꾸이띠어우','Kuyteav',['KH'],'Kuyteav',[core('rice noodles','쌀국수'),core('pork stock','돼지고기 육수','pork'),typical('herbs','허브'),typical('aromatics','향채')],'전국의 인기 아침 국수이며 점심·저녁 코스로도 명시된다. 주된 아침 용도와 종일 식사 가능성을 구분한다.',confidence='contextual',cats=['noodles','soup'],roles=['lunch','dinner','main'])
# Laos
add('카오푼','Khao poon',['LA'],'Khao_poon',[core('rice vermicelli','쌀 소면'),variant('chicken','닭고기'),variant('fish','생선'),variant('pork','돼지고기'),typical('fish sauce','피시소스'),typical('padaek','파댁'),variant('coconut milk','코코넛 밀크')],'라오스의 인기 국수국이라고 직접 명시한다.',cats=['noodles','soup'])
add('오람','Or lam',['LA'],'Or_lam',[core('lemongrass','레몬그라스'),core('chilies','고추'),core('Lao chili wood','라오 고추나무'),typical('sticky rice','찹쌀'),typical('garlic','마늘'),typical('dill','딜'),typical('onions','양파'),variant('beef','소고기'),variant('chicken','닭고기'),variant('dried buffalo skin','말린 물소 껍질')],'라오스에서 매우 인기 있는 스튜라고 명시한다.',cats=['stew'])
add('카오삐악센','Khao piak sen',['LA'],'Khao_piak_sen',[core('fresh rice noodles','생 쌀국수'),typical('chicken broth','닭 육수')],'라오스의 함께 나눠 먹는 국수국은 확인했지만 전통·단체 식사만으로 현지 빈도를 확정하지 않는다.',False,typ='meal_context',confidence='unverified',cats=['noodles','soup'])
add('핑신남똑','Ping sin nam tok',['LA'],'Larb',[variant('barbecued pork','구운 돼지고기'),variant('barbecued beef','구운 소고기'),typical('stock','육수'),typical('shallots','샬롯'),typical('roasted ground rice','볶아 빻은 쌀'),typical('chili powder','고춧가루'),typical('lime juice','라임즙'),typical('fish sauce','피시소스')],'라오스에서 인기 있는 고기 요리로 명명한다. 고기 공동 식사 후보로 한정한다.',cats=['meat','shared_meal'],roles=['substantial_shared_meal'],scope='얇게 썬 구운 돼지고기 또는 소고기를 쓰는 라오스 남똑. 다진 라프와 별도 구성.')
assoc('WP_D229','LA','Larb','현대 라오스형의 고기·생선·버섯 선택, 볶아 빻은 쌀·허브 구성과 찹쌀을 곁들이는 식사 맥락을 확인했다. 이번 빈도 진술은 미확인.','기존 핵심 볶아 빻은 쌀·허브와 선택 단백질을 유지한다. 별도 북태국 양념형·남똑 조각고기로 병합하지 않는다.',False,'meal_context','contextual')
# Myanmar
add('라카인 몬디','Rakhine mont di',['MM'],'Mont_di',[core('rice vermicelli','쌀 소면'),core('white fish','흰살생선','seafood'),core('ngapi','응아피'),typical('lemongrass','레몬그라스'),typical('garlic','마늘'),typical('coriander','고수')],'라카인주의 준주식이며 인기 있는 몬디형이라고 명시한다. 점심 맥락을 유지한다.',typ='staple',cats=['noodles'],roles=['lunch','main'])
add('돼지고기 쩨오','Pork kyay oh',['MM'],'Kyay_oh',[core('rice noodles','쌀국수'),core('pork broth','돼지고기 육수','pork'),core('egg','달걀','egg'),typical('pork bones','돼지 뼈'),typical('pork intestine','돼지 내장'),typical('marinated meatballs','양념 완자')],'돼지고기형이 가장 인기 있는 국수국 변형이라고 명시한다.',confidence='contextual',cats=['noodles','soup'],scope='돼지고기 국물형 쩨오. 닭·생선·비빔형 제외.')
add('미얀마 돼지고기 시뱐','Burmese pork sibyan',['MM'],'Burmese_cuisine',[core('fatty cuts of pork','지방 많은 돼지고기 부위','pork'),typical('aromatics','향채'),typical('oil','기름')],'가장 흔한 커리 조리형인 시뱐 절에서 돼지고기가 흔한 재료이고 돼지고기형을 직접 명명한다.',typ='explicit_common',confidence='contextual',cats=['curry'])
add('미얀마 닭고기 시뱐','Burmese chicken sibyan',['MM'],'Burmese_cuisine',[core('chicken','닭고기','chicken'),core('gravy of aromatics','향채 그레이비'),typical('oil','기름')],'가장 흔한 시뱐 절에서 닭고기를 흔한 재료로 설명하고 닭고기형을 직접 명명한다.',typ='explicit_common',confidence='contextual',cats=['curry'])
add('오노카우스웨','Ohn no khao swe',['MM'],'Burmese_cuisine',[core('curried chicken','커리 닭고기','chicken'),core('wheat noodles','밀 국수'),core('coconut milk broth','코코넛 밀크 국물')],'국가 문서에서 구성은 확인. 별도 음식 문서의 AI 작성 의심 경고 때문에 그 문서의 대중성 주장은 채택하지 않았다.',False,typ='meal_context',confidence='unverified',cats=['noodles','soup'])
add('모힝가','Mohinga',['MM'],'Mohinga',[core('rice vermicelli','쌀 소면'),core('catfish','메기','seafood'),typical('fish sauce','피시소스'),typical('fish paste','생선 페이스트'),typical('ginger','생강'),typical('banana stem','바나나 줄기')],'매우 흔한 아침 음식과 종일 아침 판매는 확인했다. 이번 점심·저녁 기본 표본에서는 아침 중심으로 분류한다.',False,typ='explicit_common',confidence='explicit',cats=['noodles','soup'],tier='snack_dessert_breakfast',roles=[])
add('난지또욱','Nan gyi thoke',['MM'],'Nan_gyi_thoke',[core('thick rice noodles','굵은 쌀국수'),core('chicken curry','치킨 커리','chicken'),typical('chili oil','고추기름'),typical('toasted chickpea flour','볶은 병아리콩 가루'),typical('hard-boiled egg','삶은 달걀'),typical('fish cake','어묵')],'점심·노점 식사 맥락은 확인했지만 직접 인기 진술이 별도 생선 변형을 가리켜 기본 닭고기형의 빈도는 보류한다.',False,typ='meal_context',confidence='unverified',cats=['noodles'])
# Nepal; dal bhat core is shared but serving variants remain optional.
dal=add('달밧','Dal bhat',['NP'],'Dal_bhat',[core('cooked rice','쌀밥'),core('dal','달 렌틸콩 수프'),typical('tarkari','채소 커리'),typical('achar','아차르')],'네팔에서 현재 널리 먹는 식사로 명시한다. 고지대에서는 딘도 전통이 강하다는 지역 차이도 남긴다.',typ='staple',cats=['rice','meal_set'])
add('모모','Momo',['NP'],'Momo_(food)',[core('white-flour-and-water dough','흰 밀가루와 물 반죽'),variant('minced meat','다진 고기'),variant('vegetables','채소'),variant('cheese','치즈')],'네팔 국가 문서가 가장 인기 있는 음식 중 하나라고 명명한다. 기본 찐만두를 식사 후보로 다룬다.',usageTitle='Nepalese_cuisine',cats=['dumplings'])
add('딘도 식사','Dhindo meal',['NP'],'Dhindo',[core('flour','곡물가루'),core('water','물'),typical('vegetables','채소')],'네팔 여러 지역, 특히 산악 지역의 주식사이며 도시 식당 메뉴에도 들어간다고 명시한다.',typ='staple',cats=['meal_set','staple'],scope='곡물가루를 끓여 만든 딘도 식사. 가루의 종·곁들임 고정 및 밀 부재를 주장하지 않는다.')
add('네팔식 툭파','Nepalese thukpa',['NP'],'Thukpa',[core('noodles','국수'),core('soup','국물'),variant('beans','콩'),variant('chickpeas','병아리콩'),variant('kidney beans','강낭콩'),variant('egg','달걀'),variant('meat','고기'),typical('coriander leaves','고수 잎')],'네팔 내 채소형·달걀형의 상대적 인기는 언급하지만 전체 식사 빈도는 미확인.',False,typ='meal_context',confidence='contextual',cats=['noodles','soup'])
# Bangladesh
add('쇼르셰 일리시','Shorshe ilish',['BD'],'Shorshe_ilish',[core('hilsa','힐사 생선','seafood'),core('mustard paste','겨자 페이스트'),typical('turmeric','강황'),typical('salt','소금')],'방글라데시 주민에게 인기 있는 주식사 생선 요리라고 명시한다.',cats=['fish','curry'])
add('마체르 졸','Machher jhol',['BD'],'Machher_jhol',[core('fish','생선','seafood'),typical('potato','감자'),typical('tomato','토마토'),typical('garlic','마늘'),typical('ginger','생강'),typical('onion','양파'),typical('spices','향신료')],'방글라데시 음식이며 밥과 먹는 생선 커리라는 사실은 확인했지만 대중성 진술은 미확인.',False,typ='meal_context',confidence='unverified',cats=['fish','curry'])
add('판타밧','Panta bhat',['BD'],'Panta_bhat',[core('cooked rice','밥'),core('water','물'),typical('salt','소금'),typical('onion','양파'),typical('chili','고추')],'방글라데시의 아침용 발효밥과 새해 인기는 확인했다. 점심·저녁 일반식 채택은 보류한다.',False,typ='meal_context',confidence='explicit',cats=['rice'],tier='snack_dessert_breakfast',roles=[])
for c in ['BD','PK','NP']:
 assoc('WP5_AS_039',c,'Khichdi','방글라데시·파키스탄·네팔을 직접 열거하며 해당 인도아대륙 음식의 대중성을 명시한다.','기존 쌀·렌틸콩 핵심의 일반 키치디 범위이다. 부나 키추리의 추가 육류·버터 조리형으로 확장하지 않는다.')
for c in ['BD','PK']:
 assoc('WP_D262',c,'Baingan_bharta','국가를 직접 명명해 인기 음식으로 설명하며 빵이나 밥과 먹는 식사 맥락을 제시한다.','기존 구운 가지·토마토·양파·허브·향신료의 일반 구성과 본문 정의가 일치한다. 지역별 기름·추가 채소는 고정하지 않는다.')
# Pakistan
add('알루고슈트','Aloo gosht',['PK'],'Aloo_gosht',[core('meat','고기','landmeat'),core('potato','감자'),typical('spices','향신료')],'많은 가정이 일상적으로 만드는 고기·감자 스튜의 전형으로 명시한다.',usageTitle='Pakistani_cuisine',typ='explicit_common',cats=['meat','stew'])
add('파키스탄 코르마','Pakistani chicken or mutton korma',['PK'],'Pakistani_cuisine',[variant('chicken','닭고기'),variant('mutton','양고기'),typical('naan','난')],'파키스탄에서 매우 인기 있으며 보통 빵과 먹는 닭고기 또는 양고기 요리라고 명시한다.',cats=['curry'],scope='파키스탄 본문이 명명한 닭고기 또는 양고기 코르마. 소스 세부 구성은 이번 원문 범위에서 미확인.')
add('차나 풀라오','Chana pulao',['PK'],'Pakistani_cuisine',[core('rice','쌀'),core('chickpeas','병아리콩')],'펀자브에서 흔히 제공되는 병아리콩 풀라오라고 명시한다.',typ='explicit_common',cats=['rice','legume'])
assoc(dal,'PK','Pakistani_cuisine','달 차왈은 많은 파키스탄 가정에서 인기 있는 렌틸콩·밥 식사라고 명시한다.','새 달밧의 공통 핵심 밥+달과 일치. 네팔의 선택 곁들임은 파키스탄 필수 재료로 확대하지 않는다.')
assoc('WP_D722','PK','Sarson_ka_saag','파키스탄 국가 문서가 대부분 가정에서 먹는 전형적 채소 요리로 명명한다.','개별 문서가 파키스탄·주식사·겨자 잎 핵심을 직접 명시하여 기존 구성과 일치한다.',typ='explicit_common',usageTitle='Pakistani_cuisine')
# Mongolia
add('몽골식 삶은 양고기','Mongolian boiled mutton',['MN'],'Mongolian_cuisine',[core('mutton','양고기','landmeat'),typical('potatoes','감자'),typical('carrots','당근')],'농촌에서 가장 흔한 요리라고 명시한다. 지역과 동물종을 한정하고 고유 현지 명칭은 지어내지 않는다.',typ='explicit_common',cats=['meat','shared_meal'],roles=['substantial_shared_meal'])
add('보즈','Buuz',['MN'],'Buuz',[core('dough','반죽'),variant('mutton','양고기'),variant('beef','소고기'),typical('onion','양파'),typical('garlic','마늘'),typical('caraway seeds','캐러웨이 씨')],'연중 많이 먹고 울란바토르 식당·카페에서 제공한다고 명시한다. 설날 전용으로 제한하지 않는다.',typ='explicit_common',cats=['dumplings'])
add('호쇼르','Khuushuur',['MN'],'Khuushuur',[core('wheat flour','밀가루'),core('water','물'),core('mutton mince','다진 양고기','landmeat'),typical('onion','양파'),typical('garlic','마늘'),typical('black pepper','후추')],'전국 식당·노점에서 흔하고 가정에서도 인기라고 명시한다.',cats=['dumplings','fried'],scope='양고기 소를 넣는 기본 호쇼르. 채식 대체형과 동일한 구성으로 취급하지 않는다.')
add('초이왕','Tsuivan',['MN'],'Tsuivan',[core('noodles','국수'),core('meat','고기','landmeat'),core('vegetables','채소')],'몽골에서 가장 인기 있는 음식 중 하나라고 명시하나 출처 보강 경고가 있어 근거 확신을 낮춰 둔다.',confidence='contextual',cats=['noodles'],scope='고기·채소를 넣는 수제 국수. 문서의 모호한 white butter 표현은 확정 유제품 재료로 전환하지 않았다.')
# Bhutan
add('에마다치','Ema datshi',['BT'],'Ema_datshi',[core('chili peppers','고추'),core('cheese','치즈','milk'),typical('spring onions','파'),typical('vegetable oil','식물성 기름'),typical('salt','소금')],'국가 문서는 널리 보급된 음식으로 설명하고 개별 문서는 밥과 먹는 주식사로 명시한다.',usageTitle='Bhutanese_cuisine',typ='explicit_common',cats=['stew','cheese'])
assoc(dal,'BT','Bhutanese_cuisine','특히 부탄 남부에서 인기 있는 밥·달 식사라고 직접 명시한다.','공통 핵심 쌀밥+달 범위만 공유. 네팔의 선택 곁들임을 부탄 필수 재료로 확대하지 않는다.')
add('자샤마루','Jasha maru',['BT'],'Bhutanese_cuisine',[core('chicken','닭고기','chicken'),typical('tomatoes','토마토')],'부탄의 다진 닭고기 요리로 확인했으나 일상 대중성은 미확인. 조리법 일부만 수록한다.',False,typ='meal_context',confidence='unverified',cats=['poultry'])
add('팍샤파','Phaksha paa',['BT'],'Bhutanese_cuisine',[core('dried pork','말린 돼지고기','pork'),core('chili peppers','고추'),typical('spices','향신료'),variant('turnips','순무'),variant('greens','잎채소'),variant('radishes','무')],'부탄의 돼지고기 요리라는 사실과 구성만 확인. 현지 빈도는 미확인.',False,typ='meal_context',confidence='unverified',cats=['meat'])
add('케와다치','Kewa datshi',['BT'],'Ema_datshi',[core('potatoes','감자'),core('datshi','부탄 치즈','milk')],'주식 식단의 일부지만 보통 곁들임으로 제공한다고 명시해 독립 한 끼 추첨에서 제외한다.',False,typ='staple',confidence='explicit',cats=['side','cheese'],tier='side_or_component',roles=['side'])
add('샤무다치','Shamu datshi',['BT'],'Ema_datshi',[core('mushrooms','버섯'),core('datshi','부탄 치즈','milk')],'밥과 먹는 주식사 형태는 확인했으나 독립적인 대중성 문장은 미확인.',False,typ='meal_context',confidence='unverified',cats=['cheese','stew'])
# Retrieval failures remain visible; nothing is inferred from their titles.
for title,note in [('Beef_pares','404. Pares_(food) 본문은 별도로 읽음.'),('Mok_pa','404. 국가 목록의 존재만으로 새 식사를 수록하지 않음.'),('Tehari','429 응답. 접근을 우회하지 않고 음식 세부 기록을 보류.'),('Jasha_maru','cache miss. 국가 문서의 독립적인 구성 진술만 사용.'),('Phaksha_paa','cache miss. 국가 문서의 독립적인 구성 진술만 사용.'),('Samlar_korko','cache miss. 상세 음식 수록 보류.'),('Samlor_korkor','cache miss. 상세 음식 수록 보류.')]:source(title,note,'unavailable')
source('Ohn_no_khao_swè','읽은 원문에 2026-07 AI 작성 의심 경고가 표시됨. 이 문서의 구성·대중성 문장은 채택하지 않고 Burmese_cuisine만 사용.')
for title,note in [('Dal_bhat','원문에 추가 인용 및 신뢰성 경고가 있다. 국별 연결은 국가 개요의 별도 진술로 제한.'),('Momo_(food)','원문에 인용 보강 경고가 있다. 대중성은 Nepalese_cuisine의 별도 진술 사용.'),('Tsuivan','짧은 문서이며 인용 보강 경고. 대중성은 명시됐지만 확신 contextual; 재검토 권장.'),('Bangladeshi_cuisine','직접 읽었으나 신뢰성 경고와 식품별 빈도 근거 부족으로 신규 판정에 사용하지 않음.')]:
 sid,url=source(title,note);next(s for s in sources if s['id']==sid)['notesKo']=note
# QA: generic meat does not prove a land-animal scope without named alternatives.
for f in foods:
 if f['id']=='WP5_ASX_034':
  for finding in f['negativeFindings']:
   if finding['optionId']=='E005': finding['scopeEvidenceKo']='Aloo gosht 본문은 lamb/mutton 또는 beef를 일반형으로, chicken을 대체형으로 명시한다. 이 육류형 범위의 대안은 육상동물이며 특정 종 하나를 필수 재료로 확정하지 않는다.'
 if f['id']=='WP5_ASX_040':
  f['unresolvedNegativeFindings']=[dict(n,reasonKo='Tsuivan 본문은 meat만 명명하고 육상동물 대안을 명시하지 않는다. 육상동물만을 제외하는 E005 범위는 확인되지 않아 보류한다.') for n in f['negativeFindings'] if n['optionId']=='E005']
  f['negativeFindings']=[n for n in f['negativeFindings'] if n['optionId']!='E005']

family_specs=[
 ('ASX5_R001',['WP5_AS_038','WP5_ASX_001'],'WP5_AS_038','Singaporean_cuisine','싱가포르의 테오추 후추형과 말레이시아의 허브형 바쿠테를 대비해 직접 명명한다.'),
 ('ASX5_R002',['WP_D229','WP5_ASX_019'],'WP_D229','Larb','남똑을 표준 라프의 변형으로 직접 설명한다.'),
 ('ASX5_R003',['WP5_ASX_020','WP5_ASX_026'],'WP5_ASX_020','Mont_di','몬디라는 집합의 라카인형과 만달레이형을 별도 지역 변형으로 직접 설명한다. 재료 합병은 하지 않는다.'),
 ('ASX5_R004',['WP5_ASX_022','WP5_ASX_023'],'WP5_ASX_022','Burmese_cuisine','시뱐 조리형의 돼지고기형과 닭고기형을 명명한다.'),
 ('ASX5_R005',['WP5_ASX_041','WP5_ASX_044','WP5_ASX_045'],'WP5_ASX_041','Ema_datshi','케와·샤무 다치를 에마다치의 감자·버섯 변형으로 명명한다.')]
family_relationships=[]
for rid,members,family,title,msg in family_specs:
 sid,url=source(title)
 family_relationships.append(dict(id=rid,foodIds=members,familyId=family,type='explicit_variant_family',sourceUrls=[url],evidenceKo=msg))
 for f in foods:
  if f['id'] in members:f['familyId']=family;f['relationshipIds'].append(rid)

report=dict(region='asia_expansion',date='2026-11-03',countries=COUNTRIES,newCountries=[dict(code=c,nameKo=k,nameEn=e,flag=f) for c,k,e,f in countryrows],baselineSha256=hashlib.sha256(BASE.read_bytes()).hexdigest(),sources=sources,reviews=list(reviews.values()),countryAssociationAdditions=assocs,policyNotesKo=['현지 정착 음식은 공유 기원을 허용하며 단독 원산지나 독점 문화를 주장하지 않는다.','include=true는 일반 식사 후보 선정이며 식이 안전·부재·업소 적합성 확인이 아니다.','기존 보류 음식은 되살리지 않는다. 국가 연결은 직접 명명과 구성 범위를 따로 점검한다.'])
(OUT/'asia_expansion_review.json').write_text(json.dumps(dict(report,familyRelationships=family_relationships),ensure_ascii=False,indent=2)+'\n');(OUT/'asia_expansion_additions.json').write_text(json.dumps(dict(region='asia_expansion',foods=foods,terms=terms),ensure_ascii=False,indent=2)+'\n')
ids={f['id'] for f in data['foods']+prior['foods']+foods}; tids=set(allterms)|{t['id'] for t in terms};sids={s['id'] for s in sources}
assert len({f['id'] for f in foods})==len(foods)
assert all(r['foodId'] in ids and r['country'] in COUNTRIES for r in reviews.values())
assert all(e['sourceId'] in sids for r in reviews.values() for e in r['usageEvidence'])
assert all(i['termId'] in tids for f in foods for i in f['ingredients'])
assert all(set(n['ingredientIds'])<={i['id'] for i in f['ingredients']} for f in foods for n in f['negativeFindings'])
assert all(not f['evaluations'] for f in foods)
assert all(not any(t.get('raw')==n['raw'] and t.get('language')==n['language'] for t in allterms.values()) for n in terms)
summary={c:dict(newFoods=sum(c in f['countries'] for f in foods),countryAssociations=sum(a['country']==c for a in assocs),included=sum(r['country']==c and r['include'] for r in reviews.values()),reviewed=sum(r['country']==c for r in reviews.values())) for c in COUNTRIES}
print(json.dumps(dict(foods=len(foods),terms=len(terms),sources=len(sources),reviews=len(reviews),associations=len(assocs),summary=summary),ensure_ascii=False,indent=2))
