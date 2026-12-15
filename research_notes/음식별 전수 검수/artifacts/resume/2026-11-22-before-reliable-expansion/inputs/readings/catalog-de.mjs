import {makeFood,land,wiki,additions} from './record.mjs';
export const sources={
 germanList:wiki('List_of_German_dishes','Named dish rows under Savory, regional and main dish tables','각 행의 명칭·독일 지역·끼니 범위를 대조했다. 상세 재료는 아래 개별 문서와 함께 읽었다.'),
 pfeffer:wiki('Pfefferpotthast','Description, traditional preparation','쇠고기와 돼지기름에 볶는 양파, 향신료, 빵가루로 농도를 내는 조리형.'),
 lard:wiki('Lard','Lead, source of the fat','돼지 지방에서 얻는 라드의 정의.'),
 pinkel:wiki('Pinkel','Lead, Composition and Usage','북서부 독일 케일·핑켈 스튜와 곡물 소시지의 전통 지방·육류·양념. 마을별 조성이 달라진다고 한다.'),
 steck:wiki('Steckrübeneintopf','Definition and northern regional names','순무·당근·감자와 훈제·염장육이나 소시지가 흔하고 뤼베크·함부르크 재료가 다르다.','de'),
 knipp:wiki('Knipp','Lead and Lüneburg Heath variation','브레멘의 곡물·고기 소시지, 돼지고기 배합과 뤼네부르크의 지역형을 구분했다.'),
 gais:wiki('Gaisburger_Marsch','Lead and broth/topping','슈투트가르트 지역명과 쇠고기·육수·감자·슈페츨레, 버터에 볶은 양파 고명.'),
 spaetzle:wiki('Spätzle','Lead, history and ingredients','보통 달걀 반죽을 사용하는 면. 달걀 없이 만든 역사적 배합도 있어 면의 하위 원료를 모든 경우 필수로 놓지 않는다.'),
 linsen:wiki('Linsen_mit_Spätzle','Lead, Origin and current use','슈바벤 식사의 렌틸·슈페츨레, 식당·구내식당·가정의 이용과 흔한 소시지 곁들임.'),
 linsenDe:wiki('Linsen_mit_Spätzle','Zubereitung, Luise Haarer household preparation','향채·밀가루·양파·베이컨, 가능한 육수·채소국물·마늘·식초와 선택 소시지.','de'),
 wiener:wiki('Vienna_sausage','Lead and Europe','전통 돼지·소고기 조합과 소시지별 변형.'),
 mutz:wiki('Mutzbraten','Original Schmöllner Mutzbraten, Zubereitung','슈묄른식은 돼지 목살 또는 어깨, 소금·후추·마조람을 써서 굽는다.','de'),
 schmoelln:['https://www.schmoelln.de/stadt-und-rathaus/knopf-und-mutzbratenstadt/schmoelln-die-mutzbratenstadt','de','Stadt Schmölln, local standard for Original Schmöllner Mutzbraten','슈묄른시가 기록한 원조 지역형은 돼지 목 또는 어깨 구이이며 양고기가 아니다.','슈묄른 시청 공식 사이트, 명명된 지역 원형의 조리 규정'],
 kohl:wiki('Kohlroulade','In Deutschland verbreitete Varianten, preparation','독일의 양배추·다진 고기·양파 배합, 일부 조리법의 쌀·토마토 페이스트·베이컨.','de'),
 weiss:wiki('Weisswurst','Lead and traditional Bavarian sausage','송아지고기와 돼지 등지방, 돼지 케이싱, 보통 쓰는 향신채, 가열·제공법을 구분한다.')
};
const v=pairs=>additions('variant_only',pairs), t=pairs=>additions('typical',pairs), c=pairs=>additions('core',pairs), o=pairs=>additions('optional',pairs);
export const foods=[
 makeFood({id:'WP_D1193',name:'Pfefferpotthast',scope:'베스트팔렌식 전통 쇠고기·라드·양파 후추 스튜.',country:'독일 베스트팔렌, 도르트문트의 지역 행사에서도 음식 이름이 확인된다.',limits:'계절별 곁들임인 감자·샐러드·피클·비트는 본체에서 구분했다. 모든 식당의 조리 지방은 미확인.',refs:['germanList','lard'],groups:[
 ['pfeffer','전통 조리법의 소고기·후추, 라드·양파, 빵가루 농후제.',['beef','pepper',...c([['lard','돼지기름'],['onion','양파'],['pumpernickel breadcrumbs','품퍼니켈 빵가루']]),...t([['bay leaf','월계수잎'],['cloves','정향']]),...o([['capers','케이퍼'],['lemon juice','레몬즙']])]]],predicates:[[land+' P002','core','beef'],['P001','core','lard'],['P008','core','onion']],unknown:'P003'}),
 makeFood({id:'WP_D1195',name:'Pinkel mit Grünkohl',scope:'독일 북서부 케일·핑켈 소시지 스튜. 일반명과 핑켈 안의 지방·곡물·양념.',country:'브레멘·올덴부르크 등 북서부에서 겨울 도보 여행 후 먹는 조리형을 Pinkel의 이용 문단에서 확인했다.',limits:'정육점 배합에 따라 소기름·돼지기름과 곡물 비율, 천연·인공 케이싱이 달라진다. 곁들임 슈납스는 제외했다.',groups:[
 ['germanList','지역 식사 행의 케일과 핑켈 소시지.',['kale','Pinkel sausage']],
 ['pinkel','Composition과 Usage의 소시지 하위 성분 및 스튜 재료. 마을별 차이가 있다.',[...c([['animal meat sausage','육류 소시지']]),...t([['bacon','베이컨'],['beef suet','소 신장지방'],['pork lard','돼지기름'],['onion','양파'],['salt','소금'],['pepper','후추']]),...v([['oat groats','귀리 낟알'],['barley groats','보리 낟알'],['pork casing','돼지 창자 케이싱'],['pork belly','돼지 삼겹살']])]]],
 predicates:[[land,'core','animal meat sausage'],['P001','possible','pork lard'],['P002','possible','beef suet'],['P008','possible','onion']],unknown:'P003'}),
 makeFood({id:'WP_D1196',name:'Steckrübeneintopf',scope:'북독일 순무 스튜, 뤼베크·함부르크·하델른식 배합을 구분한다.',country:'독일어 설명이 북독일 농가 및 명명된 지역별 이용을 열거한다.',limits:'육류 배합은 여러 종류다. 하델른형의 밀가루 경단은 감자를 대체한다. 크림·밀가루 농후제도 조리형에 따라 다르다.',refs:['germanList'],presence:{potatoes:'typical'},groups:[
 ['steck','주재료와 하델른식 감자 대안.',['rutabagas','carrots','potatoes',...v([['wheat flour dumplings','밀가루 경단']])]],
 ['steck','도입과 지역형의 고기·소시지, 양념·농후제.',[...t([['meat or sausage','고기 또는 소시지']]),...v([['pork','돼지고기'],['beef','소고기'],['chicken','닭고기'],['bacon','베이컨'],['cream','크림'],['flour','밀가루(종류 미상)'],['onion','양파']]),...o([['cooking pear','조리용 배'],['salt','소금'],['pepper','후추'],['mustard','겨자'],['horseradish','서양고추냉이'],['celery','셀러리'],['leek','리크'],['parsley','파슬리']])]]],predicates:[[land+' P001','possible','pork'],['P002','possible','beef'],['P008','possible','leek']],unknown:'P003'}),
 makeFood({id:'WP7_EU_064',name:'Knipp',scope:'브레멘·니더작센의 고기와 곡물 소시지. 돼지고기형과 뤼네부르크 하이데의 양고기형.',country:'독일 개별 음식 문서에서 브레멘·니더작센을 명시한다.',limits:'간과 육수의 축종은 개별적으로 미상. 곁들임인 빵·감자·사과소스·별도 소시지는 합산하지 않았다.',refs:['germanList'],groups:[
 ['knipp','도입부의 고기·곡물 소시지.',['groats',...c([['land-animal meat','육상 동물의 고기']]),...t([['oat groats','귀리 낟알'],['liver','간(축종 미상)'],['broth','육수(원료 미상)'],['salt','소금'],['allspice','올스파이스'],['pepper','후추']]),...v([['pork head','돼지 머리고기'],['pork belly','돼지 삼겹살'],['pork rind','돼지껍데기'],['mutton','양고기']])]]],
 predicates:[[land,'core','land-animal meat'],['P001','possible','pork belly']],unknown:'P002 P003 P008'}),
 makeFood({id:'WP7_EU_057',name:'Gaisburger Marsch',scope:'슈투트가르트 가이스부르크의 쇠고기·감자·슈페츨레 스튜.',country:'독일 슈바벤 지역 음식이며 현지 축제에서도 다룬다.',limits:'당근은 지역 목록의 채소 예다. 면의 이름만으로 모든 배합에 달걀이 들어간다고 단정하지 않았다.',presence:{carrot:'typical'},groups:[
 ['germanList','지역 목록의 고기·감자·면, 예시 채소.',['meat','potato','Spätzle','carrot']],
 ['gais','개별 문서의 쇠고기 국물과 버터에 볶아 얹는 양파.',c([['beef','소고기'],['beef broth','소고기 육수'],['onion','양파'],['butter','버터']])],
 ['spaetzle','면의 보통 구성. 역사적 달걀 없는 반죽이 있다.',t([['egg','달걀'],['wheat flour','밀가루']])]],
 predicates:[[land+' P002','core','beef'],['P008','core','onion']],unknown:'P001 P003'}),
 makeFood({id:'WP7_EU_056',name:'Linsen mit Spätzle',scope:'슈바벤식 렌틸·슈페츨레. 소시지·베이컨 추가와 채소국물형을 구별했다.',country:'독일 남서부 식당·구내식당·가정의 겨울 식사를 개별 문서에서 확인했다.',limits:'비엔나소시지는 흔한 제공 방식이며 모든 렌틸 배합에 필수로 들어가지 않는다. 소시지 하위 육류와 면의 달걀은 배합에 한정한다.',refs:['germanList'],presence:{'Vienna sausages':'typical'},groups:[
 ['linsen','스튜의 렌틸과 슈페츨레, 흔한 소시지.',['lentils','Spätzle','Vienna sausages']],
 ['linsenDe','독일어 배합 문단의 채소·루·스톡과 양념.',[...t([['soup vegetables','수프용 채소'],['bay leaf','월계수잎'],['wheat flour','밀가루'],['cooking fat','조리용 유지'],['onion','양파']]),...v([['stock from meat','고기 육수'],['vegetable stock','채소 국물'],['bacon','베이컨'],['garlic','마늘'],['vinegar','식초'],['salt','소금']])]],
 ['spaetzle','보통의 면 반죽. 특정 배합은 달걀 없이도 만든다.',t([['egg','달걀']])],
 ['wiener','비엔나소시지 전통 배합. 다른 축종을 쓰는 제품도 있다.',v([['pork','돼지고기'],['beef','소고기'],['sheep casing','양 창자 케이싱']])]],
 predicates:[[land,'possible','Vienna sausages'],['P001','possible','pork'],['P002','possible','beef'],['P008','possible','onion']],unknown:'P003'}),
 makeFood({id:'WP7_EU_078',name:'Kohlroulade',scope:'독일 양배추말이 일반명과 독일어 문서의 다진 고기·양파 소를 넣은 흔한 조리형.',country:'독일 전역 목록과 독일어 Deutschland 조리 문단에서 해당 요리를 확인했다.',limits:'속재료의 축종은 미지정이다. 다른 나라의 돼지·소 조합을 복사하지 않았다. 독일형 소스에는 베이컨이 들어가기도 한다.',groups:[
 ['germanList','독일의 양배추말이 행.',['cabbage']],
 ['kohl','독일에서 흔한 양배추 종류·속 양념과 추가 가능한 소스 재료.',[...t([['minced meat','다진 고기'],['onion','양파'],['salt','소금'],['pepper','후추']]),...v([['savoy cabbage','사보이양배추'],['white cabbage','흰 양배추'],['red cabbage','적양배추'],['rice','쌀'],['tomato paste','토마토 페이스트'],['bacon','베이컨']])]]],
 predicates:[[land+' P001','possible','bacon'],['P008','possible','onion']],unknown:'P002 P003'}),
 makeFood({id:'WP7_EU_082',name:'Weißwurst',scope:'바이에른 전통 송아지고기·돼지 등지방 흰소시지.',country:'뮌헨·바이에른의 간식과 점심 이용이 확인된다.',limits:'돼지 케이싱은 먹기 전 벗기는 경우가 있지만 속 자체에 돼지 등지방이 들어간다. 폴란드 흰소시지는 별도다. 단겨자·프레첼·맥주는 곁들임이다.',refs:['germanList'],promote:['veal','pork fatback','onions'],groups:[
 ['weiss','독일형의 속과 케이싱, 보통 쓰는 향신료.',['veal','pork fatback','pork casings','parsley','lemon','mace','onions','ginger','cardamom']]],predicates:[[land+' P002','core','veal'],['P001','core','pork fatback'],['P008','possible','onions']],unknown:'P003'}),
 makeFood({id:'WP7_EU_075',name:'Mutzbraten',scope:'튀링겐 무츠브라텐 일반명과 시청이 규정한 슈묄른 원형. 축종의 출처 불일치를 기록한다.',country:'독일 튀링겐의 지역 구이. 슈묄른 시청이 지역 원형과 실제 조리 기준을 명시한다.',limits:'영어 국가 목록의 양고기 진술을 다른 독립 근거에서 확인하지 못했다. 돼지고기는 슈묄른식에서 확정되며 넓은 이름에 대한 돼지 제외는 가능성 보류다. 자작나무 장작은 재료가 아니다.',refs:['schmoelln'],presence:{mutton:'unknown'},groups:[
 ['germanList','영어 지역 표가 양고기라고 하나 개별 독일어 설명과 지역 기준은 돼지이다. 단일 필수 표기를 철회했다.',['mutton']],
 ['mutz','육상 동물의 고기를 굽는 요리. 슈묄른식 목살·어깨와 명시된 양념.',[...c([['land-animal meat','육상 동물의 고기']]),...v([['pork','돼지고기'],['pork shoulder','돼지 어깨살'],['pork neck','돼지 목살'],['salt','소금'],['black pepper','후추'],['marjoram','마조람']])]]],
 predicates:[[land,'core','land-animal meat'],['P001','possible','pork']],unknown:'P002 P003 P008'})
];
