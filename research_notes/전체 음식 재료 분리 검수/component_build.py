import json,re,hashlib
from pathlib import Path
from collections import Counter,defaultdict
P=Path('research_notes/전체 음식 재료 분리 검수')
snapshot=json.loads((P/'current-inventory-snapshot.json').read_text())
S=[]; D=[]
def source(key,page,section,summary,quality=None):
 d={'id':'R41_COMPONENT_SRC_'+key,'url':'https://en.wikipedia.org/wiki/'+page,'status':'read','readDate':'2026-11-04','section':section,'paraphraseKo':summary,'readScope':'이번 조사에서 Wikipedia의 명시 구간을 직접 재판독한 재료 일반 정의. 개별 음식 조리형의 재판독은 아님.'}
 if quality:d['qualityCaveatKo']=quality
 S.append(d);return d

def definition(key,ko,en,raws,s,items,limits,groups=None):
 d={'id':'R41_COMPONENT_'+key,'nameKo':ko,'nameEn':en,'exactRawNames':raws,'language':'en','sourceIds':[s['id']],'sourceUrls':[s['url']],'status':'source_reviewed','components':[],'uncertainties':limits,'scopeNoteKo':'이 재료의 일반 정의와 문헌에 나온 변형이다. 음식에 들어간 구체 제품·레시피의 구성은 별도 확인해야 한다. 하위 재료를 음식의 확정 재료로 자동 승계하지 않는다.','definitionOnly':True,'inheritToDietaryEngine':False,'recipeCompleteness':'not_established'}
 for i,it in enumerate(items,1):
  k,n,p=it[:3];c={'id':d['id']+'_C'+str(i).zfill(3),'nameKo':k,'nameEn':n,'raw':n,'language':'en','presence':p,'role':'component','sourceIds':[s['id']],'sourceUrls':[s['url']],'evidenceKo':s['paraphraseKo'],'definitionOnly':True}
  if len(it)>3:c['choiceGroupId']=d['id']+'_'+it[3];c['choiceOperator']='OR'
  d['components'].append(c)
 if groups:
  d['alternativeGroups']=[{'id':d['id']+'_'+g[0],'operator':'OR','required':g[1],'exhaustive':g[2],'componentIds':[c['id'] for c in d['components'] if c.get('choiceGroupId')==d['id']+'_'+g[0]],'sourceIds':[s['id']],'scopeNoteKo':g[3]} for g in groups]
 D.append(d);return d

s=source('SOY','Soy_sauce','Brewed / Blended / Japanese / Korean, lines442–460,495–507,536–545','간장은 콩·염수로 만들며 많은 조리형에서 밀을 사용한다. 한식 간장과 일본 간장 유형에 따라 곡물 구성이 다르다. 진한 간장의 색·당 첨가도 변형이다.')
definition('SOY','간장','soy sauce',['soy sauce'],s,[('대두','soybeans','core'),('소금','salt','core'),('물','water','core'),('밀','wheat','typical')],['밀은 모든 간장에 공통인 필수 재료가 아니다.','국가 선택만으로 간장 품종이나 제품을 확정하지 않는다.'])
definition('LIGHTSOY','연한 간장','light soy sauce',['light soy sauce'],s,[('대두','soybeans','core'),('밀','wheat','typical'),('소금','salt','core'),('물','water','core')],['중국식 light soy 문맥을 우선한 일반 정의이며 제품 원료는 별도 확인한다.'])
definition('DARKSOY','진한 간장','dark soy sauce',['dark soy sauce'],s,[('간장','soy sauce','core'),('캐러멜 색소','caramel colour','optional'),('당밀','molasses','optional')],['색·당 첨가는 제품별로 달라 필수로 승계하지 않는다.'])
s=source('FISHSAUCE','Fish_sauce','Ingredients and manufacture, lines286–288','액젓은 어류 또는 패류와 소금을 발효해 만든다. 종과 첨가물은 달라지며 일부는 허브·향신료·당밀·쌀 등을 첨가한다.')
definition('FISHSAUCE','액젓','fish sauce',['fish sauce','fermented fish sauce'],s,[('어류','fish','variant_only','animal'),('패류·갑각류','shellfish','variant_only','animal'),('소금','salt','core'),('허브','herbs','optional'),('향신료','spices','optional')],['종 미상: fish sauce만으로 멸치·새우 중 어느 종인지 확정하지 않는다.','희석·당 첨가·2차 추출 제품의 상세 배합 미확인.'],[('animal',True,False,'문헌의 원료 범주이며 해당 음식에 사용한 수산물 종을 특정하지 못한다.')])
s=source('GOCHUJANG','Gochujang','Lead162; Ingredients183–186','고추장은 고춧가루·쌀·발효 대두·소금이 주요 구성이고 보리 맥아를 쓰는 조리형이 설명된다. 곡물 대체와 꿀 등 감미료 첨가 변형이 있다.','Ingredients 절에 출처 부족 표시가 있어 변형 세부를 제품의 필수 성분으로 취급하지 않는다.')
definition('GOCHUJANG','고추장','gochujang',['gochujang'],s,[('고춧가루','red chili powder','core'),('발효 대두 가루','fermented soybean powder','core'),('소금','salt','core'),('찹쌀','glutinous rice','typical'),('보리 맥아','barley malt','typical'),('밀','wheat','variant_only'),('꿀','honey','optional'),('설탕','sugar','optional')],['보리·밀·꿀의 유무는 실제 제품과 조리형을 확인해야 한다.','고추장 기반 소스는 고추장 자체와 동일한 완성 배합이 아니다.'])
s=source('MAYO','Mayonnaise','Lead209–216; Preparation249–250','전통 마요네즈는 기름·달걀노른자·식초 또는 레몬즙의 유화물이다. 머스터드를 더하기도 하며 달걀 없는 상업적 대체품도 존재한다.')
definition('MAYO','마요네즈','mayonnaise',['mayonnaise'],s,[('기름','oil','core'),('달걀노른자','egg yolk','typical'),('식초','vinegar','variant_only','acid'),('레몬즙','lemon juice','variant_only','acid'),('머스터드','mustard','optional')],['달걀 없는 제품이 있어 일반명만으로 모든 조리형의 달걀을 필수로 확정하지 않는다.','기름 종류·머스터드 유무·제품 첨가물 미확인.'],[('acid',True,False,'문헌의 대표 산미 재료 대안; 제품의 실제 산미제는 미확인.')])
s=source('TOMATOSAUCE','Tomato_sauce','Lead159–166','토마토소스는 토마토가 주원료인 여러 소스의 통칭이다. 국가에 따라 요리 소스 또는 조미료를 뜻하며 토마토 페이스트·퓌레도 사용할 수 있다.')
definition('TOMATOSAUCE','토마토소스','tomato sauce',['tomato sauce'],s,[('토마토','tomatoes','core')],['양파·마늘·기름·육류 유무를 이름만으로 확정할 수 없다.','일부 국가의 tomato sauce는 케첩을 뜻하므로 음식 문맥 확인이 필요하다.'])
s=source('TOMATOPASTE','Tomato_paste','Lead139–140','토마토 페이스트는 토마토를 끓이고 씨·껍질을 거른 뒤 농축한 것이다.')
definition('TOMATOPASTE','토마토 페이스트','tomato paste',['tomato paste'],s,[('토마토','tomatoes','core')],['제조 상품의 소금·첨가물 유무는 확인되지 않았다.'])
s=source('DASHI','Dashi','Preparation158–159; Variations164–166','다시는 육수의 한 계열이다. 흔한 조합은 다시마와 가쓰오부시이며 다시마만, 말린 정어리, 표고버섯을 사용하는 유형도 있다.')
definition('DASHI','다시 육수','dashi',['dashi','dashi stock','dashi broth'],s,[('물','water','core'),('다시마','kombu','variant_only','base'),('가쓰오부시','katsuobushi','variant_only','base'),('말린 정어리','dried sardines','variant_only','base'),('표고버섯','shiitake','variant_only','base')],['다시라는 이름만으로 생선 포함·불포함을 확정하지 않는다.','대안 구성은 조합도 가능하며 선택집합은 완전한 레시피 목록이 아니다.'],[('base',True,False,'다시 종류에 따라 하나 이상을 사용한다. OR는 상호 배타적 XOR가 아니다.')])
s=source('MISO','Miso','Lead172–177','미소는 대두·소금·누룩으로 발효한 장이며 쌀·보리·해조류 등을 더하는 유형이 있다.')
definition('MISO','미소','miso',['miso','miso (fermented soybeans)'],s,[('대두','soybeans','core'),('소금','salt','core'),('누룩','koji','core'),('쌀','rice','optional'),('보리','barley','optional'),('해조류','seaweed','optional')],['누룩의 곡물과 제품별 배합 미확인.','미소 소스·미소국은 미소 자체보다 추가 구성 확인이 필요하다.'])
s=source('OYSTER','Oyster_sauce','Lead183–184; Varieties213–220; European229–230','흔한 현대 굴소스는 굴 추출물·설탕·소금·물에 전분을 넣는다. 버섯으로 만든 채식 대체품과 우유·버터를 쓰는 역사적 유럽형도 구별된다.')
definition('OYSTER','굴소스','oyster sauce',['oyster sauce','Chinese oyster sauce'],s,[('굴 추출물','oyster extract','typical'),('설탕','sugar','typical'),('소금','salt','typical'),('물','water','typical'),('옥수수 전분','corn starch','typical'),('버섯','mushrooms','variant_only')],['버섯 대체품의 존재가 특정 음식에 쓰인 굴소스가 채식이라는 증거는 아니다.','전통 환원형과 상업형의 전분·당 사용은 다르다.'])
s=source('WORCESTER','Worcestershire_sauce','Ingredients200–203','우스터소스의 원료는 제조사별로 다르다. 식초·염분·감미료·향채·생선류가 흔하며 앤초비 없는 제품도 존재한다.')
definition('WORCESTER','우스터소스','Worcestershire sauce',['Worcestershire sauce'],s,[('식초','vinegar','typical'),('소금','salt','typical'),('설탕','sugar','variant_only','sweet'),('당밀','molasses','variant_only','sweet'),('마늘','garlic','optional'),('양파','onion','optional'),('앤초비','anchovies','typical'),('타마린드','tamarind','optional'),('간장','soy sauce','optional')],['브랜드·국가별 배합이 달라 앤초비·간장을 공통 필수 재료로 승계하지 않는다.','Worcestershire-style sauce는 이 정확 일치 연결에서 제외한다.'],[('sweet',False,False,'제조사별 감미료 예시이며 전체 가능 대안이 아니다.')])
s=source('SHRIMPPASTE','Shrimp_paste','Infobox161; Lead216','새우 페이스트는 새우 또는 크릴을 소금과 섞어 발효한다. 건조·습식 등 지역별 형태가 있다.')
definition('SHRIMPPASTE','새우 페이스트','shrimp paste',['shrimp paste','dried shrimp paste'],s,[('새우','shrimp','variant_only','animal'),('크릴','krill','variant_only','animal'),('소금','salt','core')],['새우와 크릴의 정확한 종 및 지역 제품 첨가물 미확인.'],[('animal',True,True,'원문이 명시한 기본 원료 대안이며 개별 제품의 종 확정은 아니다.')])
s=source('PEANUTSAUCE','Peanut_sauce','Ingredients136–137','땅콩소스는 볶아 간 땅콩이 기본이다. 코코넛밀크·간장·타마린드·갈랑갈·마늘·향신료가 흔하며 고추·설탕·양파·레몬그라스는 가능한 추가 재료다.')
definition('PEANUTSAUCE','땅콩소스','peanut sauce',['peanut sauce'],s,[('땅콩','peanuts','core'),('코코넛밀크','coconut milk','typical'),('간장','soy sauce','typical'),('타마린드','tamarind','typical'),('갈랑갈','galangal','typical'),('마늘','garlic','typical'),('향신료','spices','typical'),('고추','chili peppers','optional'),('설탕','sugar','optional'),('양파','onion','optional'),('레몬그라스','lemongrass','optional')],['땅콩 이외 재료는 모든 나라·제품에 공통인 필수가 아니다.'])
s=source('CURRYPASTE','Curry_paste','Lead120; Southeast Asian129–130','커리 페이스트는 지역과 같은 요리권 안에서도 다른 배합을 가리킨다. 향신료를 기름·물 또는 코코넛밀크 등과 섞는 유형이 설명된다.')
definition('CURRYPASTE','커리 페이스트','curry paste',['curry paste'],s,[('향신료','spices','typical'),('기름','oil','optional'),('물','water','optional'),('코코넛밀크','coconut milk','optional')],['일반명만으로 태국 레드커리나 새우 페이스트를 확정하지 않는다.','구체 지역·제품·커리 종류를 확인해야 한다.'])
s=source('REDCURRY','Red_curry','Red curry paste151–152','태국 레드커리 페이스트의 대표 구성으로 말린 붉은 고추·마늘·샬롯·갈랑갈·새우 페이스트·소금·라임잎·고수·커민·후추·레몬그라스를 명시한다.')
definition('REDCURRY','태국 레드커리 페이스트','Thai red curry paste',['red curry paste'],s,[(ko,en,'typical') for ko,en in [('말린 붉은 고추','dried red chilies'),('마늘','garlic'),('샬롯','shallots'),('갈랑갈','galangal'),('새우 페이스트','shrimp paste'),('소금','salt'),('마크루트 라임 잎','makrut lime leaves'),('고수 뿌리','coriander root'),('고수 씨','coriander seeds'),('커민','cumin'),('후추','peppercorns'),('레몬그라스','lemongrass')]],['태국의 대표 배합이며 제품·채식 변형은 별도 확인한다.','Southern Thai red curry paste는 문맥이 더 좁아 동일 배합으로 자동 연결하지 않는다.'])
s=source('BUTTER','Butter','Lead277–279','버터는 우유나 크림을 저어 유지방을 분리해 만든 유제품이다. 소금·색소는 추가될 수 있고 원유 동물 종류도 다를 수 있다.')
definition('BUTTER','버터','butter',['butter'],s,[('동물성 유즙에서 얻은 유지방','milk-derived fat','core'),('소금','salt','optional'),('색소','colouring','optional')],['원유 종·가염 여부·제품 첨가물을 확인하지 않았다.','땅콩버터 등 식물성 이름에 이 정의를 부분문자열로 적용하지 않는다.'])
s=source('GHEE','Ghee','Lead187; Description192','기는 보통 소 또는 물소의 버터를 가열해 맑은 지방을 분리한 것이다. 향신료가 추가될 수 있다.')
definition('GHEE','기','ghee',['ghee'],s,[('버터','butter','core'),('향신료','spices','optional')],['정제 과정으로 우유 성분 부재나 알레르기 적합성을 보장하지 않는다.','제품 원유의 종과 가공 정도 미확인.'])
s=source('CLARIFIED','Clarified_butter','Lead143–151','정제버터는 버터를 가열하거나 분리해 물과 고형분을 제거하고 유지방을 얻는 가공 형태다.')
definition('CLARIFIED','정제버터','clarified butter',['clarified butter'],s,[('버터','butter','core')],['가공 방식 설명을 해당 음식의 잔류 단백질·유당 부재 판정으로 사용하지 않는다.'])
s=source('CHEESE','Cheese','Lead316–324','치즈는 우유를 응고시킨 유제품이다. 보통 소·염소·양 등의 우유를 쓰며 레닛 또는 유사한 작용의 효소로 응고하는 유형을 설명한다.')
definition('CHEESE','치즈','cheese',['cheese','grated cheese','melted cheese'],s,[('동물성 유즙','dairy milk','core'),('응고 효소','coagulating enzymes','typical')],['원유 종·치즈 종류·레닛의 동물성/미생물성 출처 미확인.','grated/melted는 모양·가열 상태일 뿐 특정 치즈 배합을 확정하지 않는다.'])
s=source('CREAM','Cream','Lead227–230','유크림은 우유에서 분리한 고지방층이다. 유지방 비율과 발효 상태가 다른 제품이 있다.')
definition('CREAM','유크림','cream',['cream','fresh cream','double cream'],s,[('동물성 유즙','dairy milk','core')],['원유 종·유지방 등급·상업적 첨가물 미확인.','coconut cream 및 cream sauce를 동일한 재료로 연결하지 않는다.'])
s=source('SOURCREAM','Sour_cream','Lead152; Traditional157','사워크림은 크림을 유산균으로 발효시킨 유제품이다.')
definition('SOURCREAM','사워크림','sour cream',['sour cream'],s,[('유크림','dairy cream','core'),('유산균 배양물','lactic acid bacteria culture','core')],['증점제 및 상업적 첨가물은 제조 제품별 확인이 필요하다.'])
s=source('COCONUTMILK','Coconut_milk','Lead202–208','코코넛밀크는 성숙한 코코넛 과육에서 얻는 식물성 액체다. 크림·밀크 등 지방 함량이 다른 형태가 있다.')
definition('COCONUTMILK','코코넛밀크','coconut milk',['coconut milk','coconut cream'],s,[('코코넛 과육','coconut flesh','core')],['첨가하는 물·안정제·제품의 구체 배합 미확인.','일반 우유와 동일하게 연결하지 않는다.'])
s=source('BROTH','Broth','Lead170–171','육수는 물에 고기·생선 또는 채소를 끓인 액체를 말한다. 일반명은 육류 사용이나 종류를 확정하지 않는다.')
definition('BROTH','국물·육수','broth',['broth','soup broth'],s,[('물','water','core'),('고기','meat','variant_only','base'),('생선','fish','variant_only','base'),('채소','vegetables','variant_only','base')],['일반 육수만으로 육류 포함·불포함 또는 동물 종을 확정하지 않는다.'],[('base',True,False,'하나 이상을 쓸 수 있는 종류 예시이며 혼합형도 가능하다.')])
s=source('STOCK','Stock_(food)','Lead132; Preparation137–140','스톡은 동물 뼈·고기·수산물·채소 등을 물이나 와인에 끓인 액체다. 향채나 미르푸아를 추가할 수 있다.')
definition('STOCK','스톡','stock',['stock','soup stock'],s,[('물','water','typical'),('와인','wine','variant_only'),('동물 뼈','animal bones','variant_only'),('고기','meat','variant_only'),('수산물','seafood','variant_only'),('채소','vegetables','variant_only')],['소·닭·돼지 등 동물 종과 미르푸아의 실제 사용 여부는 별도 확인한다.','일반 스톡 정의의 가능한 재료들을 한 음식의 필수 목록으로 합치지 않는다.'])
s=source('SAUSAGE','Sausage','Lead251–253','소시지는 보통 간 고기·소금·향신료로 만들며 곡물·빵가루를 넣을 수 있다. 고기 종과 케이싱 소재가 달라진다.')
definition('SAUSAGE','소시지','sausage',['sausage','sausages','sausage meat'],s,[('간 고기','ground meat','typical'),('소금','salt','typical'),('향신료','spices','typical'),('곡물','grains','optional'),('빵가루','breadcrumbs','optional')],['돼지·소·가금류의 실제 종류 또는 혼합 비율 미확인.','케이싱의 동물 종·합성 여부 미확인.','고기 대체 소시지 및 개별 명명 소시지는 별도 정의가 필요하다.'])
s=source('DOUGH','Dough','Lead193–194','반죽은 주로 가루와 물 또는 다른 액체를 섞은 것으로 효모·팽창제·지방·향료가 추가될 수 있다.')
definition('DOUGH','반죽','dough',['dough','bread dough','flour dough','thin dough'],s,[('가루','flour','typical'),('물 또는 다른 액체','water or other liquid','typical'),('효모','yeast','optional'),('지방','fat','optional')],['곡물 종류·달걀·유제품·지방 종류 미확인.','unleavened dough에는 효모 일반예시를 실제 성분으로 적용하지 않는다.'])
s=source('BATTER','Batter_(cooking)','Lead146; Methods151–152','묽은 반죽은 가루와 액체를 섞으며 물·우유·달걀을 쓰거나 곡물을 불려 갈 수 있다. 설탕·소금·팽창제·맥주 등은 유형에 따른다.')
definition('BATTER','묽은 반죽','batter',['batter','flour batter'],s,[('가루','flour','typical'),('물','water','variant_only'),('우유','milk','variant_only'),('달걀','eggs','variant_only'),('설탕','sugar','optional'),('소금','salt','optional'),('팽창제','leavening agent','optional'),('맥주','beer','variant_only')],['달걀·우유·밀·맥주를 모든 튀김옷/반죽의 필수로 적용하지 않는다.','지역별·음식별 구체 반죽 조리형 미확인.'])
s=source('KIMCHI','Kimchi','Lead240; Ingredients339–351','김치는 다양한 채소와 양념을 쓴다. 배추·무가 흔하고 고춧가루·파·마늘·생강·젓갈·액젓 등은 흔한 양념이나 변형에 따라 달라진다.')
definition('KIMCHI','김치','kimchi',['kimchi','sliced kimchi'],s,[('채소','vegetables','core'),('소금','salt','core'),('배추','napa cabbage','typical'),('무','radish','typical'),('고춧가루','red chili powder','typical'),('파','scallion','typical'),('마늘','garlic','typical'),('생강','ginger','typical'),('젓갈','salted seafood','typical'),('액젓','fish sauce','typical'),('설탕','sugar','optional')],['김치 유형 미상: 배추·무·젓갈 등 예시를 전부 동시에 넣는 것으로 확정하지 않는다.','흰김치·지역형·채식형 등 실제 사용 김치의 문맥 확인이 필요하다.'])
s=source('YOGURT','Yogurt','Lead258–262','요구르트는 우유를 세균으로 발효해 만든다. 소젖이 흔하나 다른 포유동물의 젖도 사용한다.')
definition('YOGURT','요구르트','yogurt',['yogurt','yoghurt'],s,[('동물성 유즙','dairy milk','core'),('발효 배양균','bacterial culture','core')],['원유 종·향료·감미료 미확인.','식물성 요구르트 대체품은 별도 제품 확인이 필요하다.'])
s=source('BECHAMEL','B%C3%A9chamel_sauce','Lead164–169','베샤멜은 버터·가루 루에 우유 또는 크림을 더하고 육두구로 맛낸 흰 소스다.')
definition('BECHAMEL','베샤멜소스','béchamel sauce',['bechamel sauce','béchamel sauce'],s,[('버터','butter','core'),('가루','flour','core'),('우유','milk','variant_only','liquid'),('크림','cream','variant_only','liquid'),('육두구','nutmeg','typical')],['가루 종류·제품 대체 배합 미확인.','white sauce는 다른 소스도 가리키므로 연결하지 않는다.'],[('liquid',True,False,'우유/크림의 조합 가능; 특정 제품 레시피 미확인.')])
s=source('CONDENSED','Condensed_milk','Lead174–176','연유는 수분을 줄인 우유이며 오늘날 설탕을 넣는 가당 연유를 가리키는 일이 흔하다. 무가당 농축유는 구별해야 한다.')
definition('CONDENSED','연유','condensed milk',['condensed milk'],s,[('우유','cow milk','core'),('설탕','sugar','typical')],['condensed milk 일반명만으로 가당 여부를 확정하지 않는다.'])
definition('SWEETCONDENSED','가당 연유','sweetened condensed milk',['sweetened condensed milk'],s,[('우유','cow milk','core'),('설탕','sugar','core')],['제품의 안정제·추가 성분 미확인.'])
s=source('EVAPORATED','Evaporated_milk','Lead144–145','무가당 농축유는 우유의 수분을 줄여 보존 처리한 것으로 가당 연유와 구별된다.')
definition('EVAPORATED','무가당 농축유','evaporated milk',['evaporated milk'],s,[('우유','cow milk','core')],['제조사별 첨가물과 지방 함량은 확인되지 않았다.'])
s=source('BREAD','Bread','Lead351–355','빵은 가루와 물을 기본으로 만들며 효모를 흔히 사용한다.')
definition('BREAD','빵','bread',['bread'],s,[('가루','flour','core'),('물','water','core'),('효모','yeast','typical')],['곡물 종류와 달걀·유제품·지방·설탕의 첨가는 음식별 빵 종류를 확인해야 한다.','일반 정의는 빵의 전체 레시피가 아니다.'])
s=source('NOODLE','Noodle','Lead212–215','국수는 흔히 무발효 반죽을 길게 잘라 만들며 다양한 형태와 종류가 있다.')
definition('NOODLE','국수','noodles',['noodles'],s,[('무발효 반죽','unleavened dough','typical')],['가루·전분 종류·달걀 첨가 여부 미확인.','국수라는 일반명만으로 밀국수나 달걀국수로 확정하지 않는다.'])
s=source('PASTA','Pasta','Lead245–251','파스타는 보통 밀가루 반죽에 물 또는 달걀을 섞는다. 쌀가루나 콩류 등 대체 원료 파스타도 있다.')
definition('PASTA','파스타','pasta',['pasta'],s,[('밀가루','wheat flour','typical'),('물','water','variant_only','liquid'),('달걀','eggs','variant_only','liquid'),('쌀가루','rice flour','variant_only'),('콩류','legumes','variant_only')],['모든 파스타의 밀·달걀을 필수로 간주하지 않는다.','건조·생면 및 제품 종류 미확인.'],[('liquid',True,False,'문헌의 대표 반죽 액체 대안, 혼합도 가능하다.')])
s=source('TOFU','Tofu','Lead262–266','두부는 두유를 응고시켜 나온 응유를 누른 식품이다.')
definition('TOFU','두부','tofu',['tofu','bean curd'],s,[('두유','soy milk','core'),('응고제','coagulant','core')],['응고제의 구체 종류와 첨가물 미확인.','달걀두부 등 다른 명명 제품을 tofu 정확명으로 치환하지 않는다.'])
s=source('SWEETSOY','Sweet_soy_sauce','Ingredients137–138','케찹 마니스는 콩·곡물·염수로 발효한 소스에 야자당을 더하며 향신료가 추가되기도 한다.')
definition('SWEETSOY','단 간장','sweet soy sauce',['sweet soy sauce','kecap manis'],s,[('대두','soybeans','core'),('곡물','grain','typical'),('소금','salt','core'),('야자당','palm sugar','typical'),('향신료','spices','optional')],['케찹 마니스 기준 일반 정의이며 다른 문화권 단 간장은 별도 확인한다.','곡물의 종류·밀 사용 여부 미확인.'])
s=source('TAHINI','Tahini','Lead177–181','타히니는 참깨를 간 페이스트이며 볶음·생참깨, 껍질 유무의 변형이 있다.')
definition('TAHINI','타히니','tahini',['tahini'],s,[('참깨','sesame seeds','core')],['타히니 소스는 레몬·마늘 등 추가 배합이 있을 수 있어 타히니 자체와 구별한다.'])
s=source('HOISIN','Hoisin_sauce','Lead159; Name165','호이신은 지역별 변형이 있고 흔히 대두·회향·고추·마늘을 쓰며 식초·오향분·설탕도 첨가한다. 이름의 해산물 의미만으로 수산물을 연결하지 않는다.')
definition('HOISIN','호이신소스','hoisin sauce',['hoisin sauce'],s,[('대두','soybeans','typical'),('회향','fennel','typical'),('붉은 고추','red chili peppers','typical'),('마늘','garlic','typical'),('식초','vinegar','optional'),('오향분','five-spice powder','optional'),('설탕','sugar','optional')],['제조 제품의 세부 원료와 오향분의 배합 미확인.','어원은 식이 성분 근거가 아니다.'])
s=source('ROUX','Roux','Lead146; Ingredients152–153','루는 가루와 지방을 익혀 만든 증점 재료다. 버터·베이컨 지방·라드·식물성 기름 등 여러 지방이 사용된다.')
definition('ROUX','루','roux',['roux'],s,[('가루','flour','core'),('버터','butter','variant_only','fat'),('라드','lard','variant_only','fat'),('식물성 기름','vegetable oil','variant_only','fat'),('베이컨 지방','bacon drippings','variant_only','fat')],['가루와 지방의 실제 종류를 음식별로 확인한다.'],[('fat',True,False,'문헌의 예시 지방들로 전체 가능 대안은 아니다.')])
s=source('REDBEAN','Red_bean_paste','Infobox148–152','팥 페이스트는 팥을 기본으로 하고 설탕 또는 꿀로 단맛을 낸 형태를 설명한다.','문서에 출처 보강 요청이 있어 지역별 상세 배합은 보류한다.')
definition('REDBEAN','팥 페이스트','red bean paste',['red bean paste','adzuki bean paste','azuki bean paste','sweetened azuki bean paste'],s,[('팥','adzuki beans','core'),('설탕','sugar','variant_only','sweet'),('꿀','honey','variant_only','sweet')],['무가당·지역형·지방 첨가 여부는 개별 페이스트 확인이 필요하다.'],[('sweet',False,False,'달게 만드는 형태에 대한 대안이며 모든 팥앙금의 감미료 필수 확정은 아니다.')])
s=source('SOYMILK','Soy_milk','Lead210','두유는 대두를 불려 갈고 끓인 뒤 고형물을 거른 식물성 음료다.')
definition('SOYMILK','두유','soy milk',['soy milk'],s,[('대두','soybeans','core'),('물','water','core')],['설탕·향료·유화제 등 제품 첨가물 미확인.'])
s=source('PEANUTBUTTER','Peanut_butter','Lead191–205','땅콩버터는 볶아 간 땅콩으로 만들며 소금·감미료·유화제가 추가되기도 한다.')
definition('PEANUTBUTTER','땅콩버터','peanut butter',['peanut butter'],s,[('땅콩','peanuts','core'),('소금','salt','optional'),('감미료','sweetener','optional'),('유화제','emulsifier','optional')],['감미료와 유화제의 구체 원료 미확인.'])
s=source('CHILI','Chili_sauce_and_paste','Lead170–173','칠리소스와 칠리 페이스트는 고추를 사용하며 단맛·토마토·발효콩 등의 변형이 있다.','문서에 출처 보강 요청이 있어 개별 제품의 배합은 별도 확인한다.')
definition('CHILI','칠리소스·페이스트','chili sauce / paste',['chili sauce','chili pepper sauce','chili paste'],s,[('고추','chili peppers','core'),('설탕','sugar','optional'),('토마토','tomatoes','variant_only'),('발효 콩','fermented beans','variant_only')],['고추장·두반장 등 구체 장의 배합을 일반 칠리소스에 자동 적용하지 않는다.'])
s=source('BBQ','Barbecue_sauce','Lead144–150','바비큐소스는 지역에 따라 식초·토마토 페이스트 등의 베이스와 향신료·감미료가 달라진다.','문서는 미국 중심이라는 범위 경고가 있다.')
definition('BBQ','바비큐소스','barbecue sauce',['barbecue sauce'],s,[('식초','vinegar','variant_only'),('토마토 페이스트','tomato paste','variant_only'),('양파 가루','onion powder','typical'),('향신료','spices','typical'),('설탕','sugar','variant_only'),('당밀','molasses','variant_only')],['국가·지역·브랜드별 배합을 확인해야 한다.','마요네즈형 등 변형이 있어 이 목록을 완전 구성으로 쓰지 않는다.'])
s=source('GARLICSAUCE','Garlic_sauce','Lead141','마늘소스는 마늘이 주재료이며 기름·버터·마요네즈 등으로 유화하는 유형이 있다.')
definition('GARLICSAUCE','마늘소스','garlic sauce',['garlic sauce'],s,[('마늘','garlic','core'),('기름','oil','variant_only','base'),('버터','butter','variant_only','base'),('마요네즈','mayonnaise','variant_only','base')],['마늘소스라는 이름만으로 달걀·유제품 포함 여부를 확정하지 않는다.'],[('base',False,False,'문헌의 예시 베이스이며 다른 배합도 가능하다.')])

# Exact links, never inferred by substrings or country selection.
occ=defaultdict(list)
for f in snapshot['foods']:
 for a in f['ingredients']:
  occ[(a.get('raw',''),a.get('language',''))].append({'foodId':f['id'],'compositionId':f.get('compositionId'),'assertionId':a['id'],'termId':a.get('termId'),'raw':a.get('raw'),'language':a.get('language'),'presence':a.get('presence'),'role':a.get('role'),'sourceUrls':a.get('sourceUrls',[])})
bykey={}
for d in D:
 # Keep explicit list of observed strings only; unobserved names may remain as reviewed aliases but not counted as linked.
 d['exactTerms']=[]
 for n in d['exactRawNames']:
  k=(n,d['language'])
  assert k not in bykey,k
  bykey[k]=d
  d['exactTerms'] += [dict(termId=t,raw=n,language=d['language']) for t in sorted({a['termId'] for a in occ.get(k,[]) if a['termId']})]
 d['linkedAssertionCount']=sum(len(occ.get((n,d['language']),[])) for n in d['exactRawNames'])
 d['linkedFoodCount']=len({a['foodId'] for n in d['exactRawNames'] for a in occ.get((n,d['language']),[])})
 # Pointers enable a tree while preserving no-inheritance contract.
for d in D:
 for c in d['components']:
  target=bykey.get((c['raw'],'en'))
  if target and target['id']!=d['id']:c['componentDefinitionId']=target['id']

# All exact raw+language inventory entries get a classification. Flags are triage, not semantic adjudication.
generic_exact=set('meat|meats|minced meat|ground meat|meat (unspecified)|seafood|fish|vegetables|spices|herbs|oil|fat|fats|flour|nuts|beans|legumes|fruits|fruit|berries|greens|sauce|sauces|seasoning|seasonings|filling|fillings|offal|poultry|red meat|white meat|other cheese|assorted meat|mixed vegetables|green vegetables|leafy greens|aromatics|condiments|seeds|starch|grain|grains'.split('|'))
compound_pattern=re.compile(r'\b(sauces?|pastes?|broths?|stocks?|dough|batters?|cheeses?|milk|cream|butter|ghee|mayonnaise|dashi|miso|kimchi|sausages?|roux|bread|breadcrumbs|noodles?|pasta|tofu|yog[uh]urt|yoghourt|tempeh|chutney|sambal|marinade|dressing|margarine|ham|bacon|salami|chorizo|ketchup|mustard|bouillon|pickle|pickles|cured|fermented|smoked|dumplings?|fishcakes?|fishballs?|meatballs?|custard|syrup|jam|jelly|stockfish)\b',re.I)
flags=Counter(); inv=[]; links=[]; queue=[]
for idx,(k,uses) in enumerate(sorted(occ.items(),key=lambda kv:(-len(kv[1]),kv[0])),1):
 raw,lang=k; ff=[]
 if re.search(r'\bor\b|/',raw,re.I):ff.append('choice_expression_needs_scope_review')
 if re.search(r'\band\b|,|;' ,raw,re.I):ff.append('grouped_expression_needs_scope_review')
 if raw.lower() in generic_exact or re.search(r'\b(unspecified|assorted|mixed|other|various|etc)\b',raw,re.I):ff.append('category_or_open_ended_component')
 if compound_pattern.search(raw):ff.append('compound_or_processed_name_candidate')
 d=bykey.get(k)
 status='definition_source_reviewed_exact_link' if d else ('mechanical_review_candidate' if ff else 'no_mechanical_flag_not_semantically_cleared')
 row={'inventoryId':'R41_COMPONENT_TERM_'+str(idx).zfill(4),'raw':raw,'language':lang,'termIds':sorted({a['termId'] for a in uses if a['termId']}),'assertionCount':len(uses),'foodCount':len({a['foodId'] for a in uses}),'foodIds':sorted({a['foodId'] for a in uses}),'flags':ff,'classificationStatus':status,'definitionIds':[d['id']] if d else [],'foodAssertionsNewlyReviewed':False}
 inv.append(row);flags.update(ff)
 for a in uses:
  if d:links.append({**a,'definitionId':d['id'],'definitionReviewStatus':'source_reviewed','dishComponentsConfirmed':False,'inheritToDietaryEngine':False})
  if ff:
   queue.append({**a,'flags':ff,'termDefinitionIds':[d['id']] if d else [],'resolution':'term_definition_available_dish_recipe_unresolved' if d else 'unresolved','requiredNextActionKo':'해당 음식·조리형의 원문에서 구체 재료/선택 관계를 확인한다. 일반 정의나 국가만으로 빈칸을 채우지 않는다.'})
summary={'foodCount':len(snapshot['foods']),'assertionCount':sum(len(f['ingredients']) for f in snapshot['foods']),'exactNameLanguageCount':len(inv),'termIdCount':len({t for r in inv for t in r['termIds']}),'newlyReadDefinitionSources':len(S),'definitions':len(D),'linkedExactNameLanguageCount':sum(bool(r['definitionIds']) for r in inv),'linkedAssertions':len(links),'linkedFoods':len({r['foodId'] for r in links}),'registryTermCount':len(snapshot['terms']),'unusedRegistryTermCount':len({t['id'] for t in snapshot['terms']}-{t for r in inv for t in r['termIds']}),'flaggedExactNames':sum(bool(r['flags']) for r in inv),'flaggedAssertions':len(queue),'flaggedFoods':len({r['foodId'] for r in queue}),'flagsByExactName':dict(flags),'dishRecipesNewlyReviewedByThisComponentTask':0,'recipeCompleteness':'not_established'}
policy={'definitionScope':'ingredient definition only; never every dish recipe','matching':'exact raw + language; reviewed explicit name list only','noFlagMeansComplete':False,'alternativeSemantics':'OR is inclusive; examples not exhaustive unless source explicitly bounded; no automatic dish assertion split','dietaryEffect':'none','inheritToDietaryEngine':False,'priorDefinitionSourcesReusedAsNewReads':0}
for fname,obj in [('component_definitions.json',{'schemaVersion':1,'reviewedAt':'2026-11-04','policy':policy,'sources':S,'definitions':D,'meta':summary}),('component_inventory.json',{'schemaVersion':1,'reviewedAt':'2026-11-04','inputHashes':snapshot['inputHashes'],'policy':policy,'meta':summary,'inventory':inv}),('component_links.json',{'schemaVersion':1,'reviewedAt':'2026-11-04','policy':policy,'meta':summary,'links':links,'unresolvedQueue':queue})]:
 (P/fname).write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(summary,ensure_ascii=False,indent=2))

# Full registry 2,422 terms: every ID gets a disposition, including unused IDs.
byterm=defaultdict(list)
for row in inv:
 for tid in row['termIds']:byterm[tid].append(row)
registry=[]
for term in snapshot['terms']:
 rr=byterm.get(term['id'],[])
 registry.append({'termId':term['id'],'registryRaw':term.get('raw'),'registryLanguage':term.get('language'),'linkedRawInventoryIds':[r['inventoryId'] for r in rr],'activeAssertionCount':sum(r['assertionCount'] for r in rr if term['id'] in r['termIds']),'activeUsageStatus':'active' if rr else 'no_active_assertion','classificationStatus':'mechanical_registry_crosswalk_not_semantic_clearance','candidateFlags':sorted({flag for r in rr for flag in r['flags']}),'definitionIds':sorted({did for r in rr for did in r['definitionIds']})})
# Count by actual ID, not raw-name count shared by aliases.
counts=Counter(a.get('termId') for f in snapshot['foods'] for a in f['ingredients'])
for row in registry:row['activeAssertionCount']=counts[row['termId']]
(P/'component_registry.json').write_text(json.dumps({'schemaVersion':1,'reviewedAt':'2026-11-04','policy':policy,'meta':summary,'terms':registry},ensure_ascii=False,indent=2)+'\n')
expressions=[]
for row in inv:
 if any(x in row['flags'] for x in ['choice_expression_needs_scope_review','grouped_expression_needs_scope_review']):
  raw=row['raw']; tokens=[x.strip(' ,;') for x in re.split(r'\band/or\b|\bor\b|\band\b|/|,|;',raw) if x.strip(' ,;')]
  expressions.append({'inventoryId':row['inventoryId'],'raw':raw,'language':row['language'],'termIds':row['termIds'],'foodIds':row['foodIds'],'flags':row['flags'],'tokensForReviewerOnly':tokens,'parseStatus':'syntax_candidate_not_semantic_split','required':None,'exhaustive':None,'inheritToDietaryEngine':False,'cautionKo':'and/or·단위·괄호·고유명·공유 수식어가 있어 이 토큰을 확정 재료 목록으로 사용하지 않는다. 원문의 조리형과 선택 범위를 검수해야 한다.'})
(P/'component_expression_candidates.json').write_text(json.dumps({'schemaVersion':1,'reviewedAt':'2026-11-04','meta':{'expressions':len(expressions),'automaticSemanticSplits':0},'candidates':expressions},ensure_ascii=False,indent=2)+'\n')
