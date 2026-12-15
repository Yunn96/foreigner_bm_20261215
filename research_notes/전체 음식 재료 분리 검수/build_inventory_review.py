"""Manually adjudicated additions from the 10 successfully retrieved originals.
This table encodes the researcher reading, not automatic extraction.
"""
import json,pathlib
ROOT=pathlib.Path(__file__).resolve().parent
snap=json.loads((ROOT/'current-inventory-snapshot.json').read_text())
foods={f['id']:f for f in snap['foods']}
ledger=json.loads((ROOT/'source-retrieval-ledger.json').read_text())
sources={s['url']:s for s in ledger['sources'] if s['retrievalStatus']=='retrieved'}
out={'schemaVersion':1,'reviewedAt':'2026-11-04','sources':[],'foods':[]}
def review(fid,url,section,summary,rows,uncertainties,language='en'):
    food=foods[fid]; receipt=sources[url]; sid='R41_INV_'+fid
    out['sources'].append({'id':sid,'url':url,'status':'read','readDate':'2026-11-04','section':section,'paraphraseKo':summary,'readScope':'공개 API 추출 원문의 명시된 절을 직접 읽고 해당 구성만 대조. 인용 원자료·모든 변형·업소 레시피 검수 아님.','extractSha256':receipt['extractSha256'],'revisionId':receipt.get('revisionId')})
    assertions=[]
    for index,(raw,ko,en,presence,role,basis) in enumerate(rows,1):
        assertions.append({'id':f'R41_INV_{fid}_I{index:03d}','termId':None,'nameKo':ko,'nameEn':en,'raw':raw,'language':language,'presence':presence,'role':role,'sourceUrls':[url],'sourceIds':[sid],'status':'source_reviewed','evidenceKo':basis,'form':'원문이 명시한 조리형·변형 범위; 세부 배합 미확정'})
    out['foods'].append({'foodId':fid,'compositionId':food['compositionId'],'reviewStatus':'partial','scopeNoteKo':summary,'sourceIds':[sid],'assertions':assertions,'uncertainties':uncertainties})

review('WP7_EU_247','https://cs.wikipedia.org/wiki/%C5%A0pan%C4%9Blsk%C3%BD_pt%C3%A1%C4%8Dek','Lead paragraphs 1–2','현대 음식의 도입부에 소고기 말이 속 베이컨·절인 오이·소시지·달걀이 명시되어 기존 세 재료에 속재료 두 가지를 보완했다.',[
 ('sterilovanou okurkou','절인 오이','pickled cucumber','core','filling','도입부의 현대 소고기 말이 속재료에 명시.'),
 ('párkem','소시지','sausage','core','filling','도입부의 현대 소고기 말이 속재료에 명시.')],['소시지·베이컨·소스의 세부 제품 성분은 미확인. 곁들이는 크뇌들 또는 밥은 말이 속재료로 합치지 않음.'],language='cs')
review('WP_D915','https://de.wikipedia.org/wiki/Bratkartoffeln','Lead; Geschichte cooking/seasoning paragraphs','감자·지방·소금·후추와 여러 향신료의 기존 기록을 대조하고, 때때로 쓰는 설탕을 선택 재료로 추가했다.',[
 ('Zucker','설탕','sugar','optional','seasoning','양념 설명에서 때때로 설탕을 사용한다고 명시하며 북독일 달콤한 감자 형태도 구별함.')],['버터·라드·식물성 기름의 선택은 조리형마다 다름. 모든 감자 요리에 같은 지방을 확정하지 않음.'],language='de')
review('WP_D257','https://en.wikipedia.org/wiki/Aasmi','Lead/preparation paragraph','쌀가루·코코넛밀크·코코넛오일과 잎즙/오크라즙, 재거리/설탕 시럽을 대조하고 시럽의 식용색소를 추가했다.',[
 ('food colouring','식용색소','food colouring','typical','syrup component','원문은 재거리 또는 설탕 시럽에 식용색소를 혼합한 토핑을 설명함.')],['잎즙 대 오크라즙과 재거리 대 설탕 시럽은 대안이며 동시 필수 구성이 아님. 색소의 원료 종류 미확인.'])
review('WP_D397','https://en.wikipedia.org/wiki/Ajapsandali','Lead composition paragraph','양파·가지·토마토·피망·식물성 기름과 향초, 선택 감자·고추·당근의 기존 기록을 원문과 대조했다.',[],['원문이 말하는 기타 양념은 세부 목록이 없음. 열거된 추가 채소를 모든 조리법의 필수 재료로 해석하지 않음.'])
review('WP_D561','https://en.wikipedia.org/wiki/Anticucho','Lead; Anticuchos in the Andes / Cooking / Bolivia','일반 고기 꼬치, 흔한 소심장, 조리용 인기 소스와 볼리비아 곁들임을 구분해 추가했다.',[
 ('beef heart','소 심장','beef heart','typical','meat','일반 음식은 여러 고기가 가능하나 소심장 구성이 가장 인기 있는 형태라고 설명함.'),
 ('boiled potato','삶은 감자','boiled potato','typical','accompaniment','꼬치 끝에 보통 삶은 감자를 함께 낸다고 명시함.'),
 ('onion','양파','onion','variant_only','sauce component','Cooking의 인기 바르는 소스에 명시된 재료. 모든 안티쿠초 소스의 필수 재료로 확대하지 않음.'),
 ('aji panca','아히 판카 고추','aji panca','variant_only','sauce component','Cooking의 인기 바르는 소스에 명시된 재료.'),
 ('black pepper','후추','black pepper','variant_only','sauce component','Cooking의 인기 바르는 소스에 명시된 재료.'),
 ('beer','맥주','beer','variant_only','sauce component','Cooking의 인기 바르는 소스에 명시된 재료.'),
 ('peanut llajua','땅콩 야후아 소스','peanut llajua','variant_only','accompaniment','Bolivia 절의 특정 곁들임 소스이며 모든 국가 형태에 적용하지 않음.')],['인기 소스의 재료를 기본 고기 꼬치 전체의 필수 재료로 확정하지 않음. 일반 고기에는 축종 대안이 남음.'])
review('WP_D719','https://en.wikipedia.org/wiki/Avial','Lead; Ingredients','일반 채소라는 기록을 원문이 열거하는 흔한 채소와 지역 변형으로 세분화했다. 모두를 동시에 필수로 하지 않는다.',[
 ('elephant foot yam','코끼리발마','elephant foot yam','typical','vegetable','Ingredients에서 흔히 쓰는 채소 목록에 포함됨.'),
 ('plantain','플랜틴','plantain','typical','vegetable','Ingredients에서 흔히 쓰는 채소 목록에 포함됨.'),
 ('ash melon','동아','ash melon','typical','vegetable','Ingredients에서 wax gourd와 함께 명명한 흔한 채소.'),
 ('carrots','당근','carrots','typical','vegetable','Ingredients에서 흔히 쓰는 채소 목록에 포함됨.'),
 ('beans','콩','beans','typical','vegetable','Ingredients에서 흔히 쓰는 채소 목록에 포함됨. 종·부위 미지정.'),
 ('brinjal','가지','brinjal','typical','vegetable','Ingredients에서 aubergine과 함께 명명한 흔한 채소.'),
 ('cucumber','오이','cucumber','typical','vegetable','Ingredients에서 흔히 쓰는 채소 목록에 포함됨.'),
 ('drumstick pods','모링가 꼬투리','drumstick pods','typical','vegetable','Ingredients에서 흔히 쓰는 채소 목록에 포함됨.'),
 ('snake gourd','뱀오이','snake gourd','typical','vegetable','Ingredients에서 흔히 쓰는 채소 목록에 포함됨.'),
 ('broad bean','잠두','broad bean','typical','vegetable','Ingredients에서 흔히 쓰는 채소 목록에 포함됨.'),
 ('bitter gourd','여주','bitter gourd','variant_only','vegetable','Kozhikode 지역 변형에 포함된다고 명시.'),
 ('tomato','토마토','tomato','variant_only','vegetable','Kollam 지역 변형에 포함된다고 명시.')],['채소 목록은 흔한 선택지이며 12개 모두 필수라는 뜻이 아님. 커드는 생략하거나 생망고·타마린드로 바꿀 수 있음.'])
review('WP7_EU_233','https://en.wikipedia.org/wiki/BLT','Lead; Ingredients and preparation / Variations','기본 베이컨·상추·토마토·빵과 선택 마요네즈, 치환·추가 변형을 분리했다.',[
 ('mayonnaise','마요네즈','mayonnaise','optional','spread','도입부에서 마요네즈 추가를 간단한 선택 변형으로 명시함.'),
 ('turkey bacon','칠면조 베이컨','turkey bacon','variant_only','meat replacement','일반 베이컨을 대체하는 변형으로 명시함.'),
 ('tofu','두부','tofu','variant_only','bacon replacement','일반 베이컨을 대체하는 변형으로 명시함.'),
 ('fried egg','프라이드 에그','fried egg','variant_only','additional filling','별도 추가 변형 재료로 명시함.'),
 ('avocado','아보카도','avocado','variant_only','additional filling','BLAT 형태의 별도 추가 변형 재료로 명시함.'),
 ('sprouts','새싹채소','sprouts','variant_only','additional filling','별도 추가 변형 재료로 명시함. 식물 종 미확정.')],['기본 BLT와 베이컨 대체형을 하나의 필수 재료 목록으로 합치지 않음. 빵·마요네즈·베이컨 제품 배합은 별도 확인.'])
review('WP_D262','https://en.wikipedia.org/wiki/Baingan_bharta','Lead paragraphs 1–3; Variants','기본 가지 요리의 흔한 토핑·산미 재료와 문서에 명시된 지역별 변형을 구분했다.',[
 ('lime juice','라임즙','lime juice','optional','acid seasoning','Lead에서 라임 또는 레몬즙을 얹는 형태를 설명함. 두 가지 동시 필수 아님.'),
 ('lemon juice','레몬즙','lemon juice','optional','acid seasoning','Lead에서 라임 또는 레몬즙을 얹는 형태를 설명함. 두 가지 동시 필수 아님.'),
 ('cilantro','고수 잎','cilantro','typical','herb topping','Lead의 흔한 준비형에서 신선한 고수 잎 토핑을 설명함.'),
 ('green chili pepper','풋고추','green chili pepper','typical','vegetable topping','Lead의 흔한 준비형에서 썬 신선한 풋고추를 설명함.'),
 ('pumpkin','호박','pumpkin','variant_only','thickening vegetable','일부 조리자가 계절 호박 등을 으깨 추가한다고 명시함.'),
 ('squash','스쿼시류 호박','squash','variant_only','thickening vegetable','일부 조리자가 계절 스쿼시 등을 으깨 추가한다고 명시함.'),
 ('sweet potato','고구마','sweet potato','variant_only','thickening vegetable','일부 조리자가 고구마 등을 으깨 추가한다고 명시함.'),
 ('yogurt','요구르트','yogurt','variant_only','regional addition','Tamil Nadu의 유사 지역 조리형에 요구르트를 마지막에 섞는다고 설명함.'),
 ('linseed oil','아마씨유','linseed oil','variant_only','regional oil','Vidarbha/Khandesh의 kachha bharit 형태에서 아마씨유 또는 땅콩기름을 설명함.'),
 ('peanut oil','땅콩기름','peanut oil','variant_only','regional oil','Vidarbha/Khandesh의 kachha bharit 형태에서 아마씨유 또는 땅콩기름을 설명함.')],['지역 변형의 요구르트·견과 기름을 모든 가지 요리의 핵심 재료로 확대하지 않음. 곁들임 raita는 음식 내부 재료로 합치지 않음.'])
review('WP7_AS_166','https://en.wikipedia.org/wiki/Bengali_cuisine','Culinary influences / Mughal influence','Rezala를 고기·묽은 요구르트·카다멈 그레이비로 직접 명명한 문장을 대조했다.',[],['국가 요리 문서의 짧은 설명만으로 고기 축종과 전체 그레이비 성분을 확정할 수 없음.'])
review('WP7_EU_083','https://en.wikipedia.org/wiki/Blanquette_de_veau','Lead; Definition; Ingredients','고전적 송아지고기 스튜에 명시된 흰 육수·벨루테를 기존 크림·달걀과 구분하여 보완했다.',[
 ('white stock','흰 육수','white stock','core','cooking liquid','고전적 형태의 고기를 흰 육수에서 끓인다고 명시함.'),
 ('sauce velouté','벨루테 소스','sauce velouté','core','sauce','고전적 형태의 소스로 크림·달걀을 더한 벨루테를 명시함.'),
 ('carrots','당근','carrots','optional','aromatic vegetable','일부 조리자는 넣고 다른 조리자는 제외하며 서빙 전 제거하기도 함.'),
 ('mushrooms','버섯','mushrooms','variant_only','historical recipe addition','Acton의 1858 조리형에서 버터에 살짝 볶은 버섯을 설명함.'),
 ('butter','버터','butter','variant_only','historical recipe fat','Acton의 1858 버섯 조리형에 사용한다고 명시함.')],['소스의 세부 구성과 흰 육수 원료는 별도 정의 확인이 필요. 기본 곁들임 쌀·파스타·감자는 스튜 내부 재료로 합치지 않음.'])
(ROOT/'inventory_review.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
print({'reviewedFoods':len(out['foods']),'newAssertions':sum(len(f['assertions']) for f in out['foods'])})
