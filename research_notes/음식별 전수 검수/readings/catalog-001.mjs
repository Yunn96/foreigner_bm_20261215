import {makeFood,animal,land,wiki,additions} from './record.mjs';
export const sources={
  bibimbap:wiki('Bibimbap','Lead, Ingredients, Jeonju, Jinju, Hoedeopbap and Other types','쌀밥, 나물·양념·고명, 쇠고기와 가능한 대안, 전주식 밥의 육수와 돼지고기형을 구분했다.'),
  bibimbapKo:wiki('비빔밥','정의와 지역별 종류, 거제·전주·진주·통영·안동','거제의 멍게·안동의 간장, 통영의 조개와 두부 등 조리형별 구성을 확인했다.','ko'),
  yukhoe:wiki('Yukhoe','Preparation of seasoned raw beef','육회의 마늘·참기름 양념을 확인했다. 진주형의 직접 조리 근거와 함께 대조했다.'),
  jinju:['https://www.hansik.or.kr/magazines/list/magazineDetail/98/2313?menuSn=429','ko','천년의 맛과 향기, 진주비빔밥. 재료와 만드는 법 1–3','진주형 나물·육회·파·마늘 양념과 따로 담는 선짓국의 구분.','한식진흥원 공식 한식 매거진, 해당 지역 조리형'],
  bindae:wiki('Bindaetteok','Lead, Gwangjang Market, Preparation','영어 별칭 주소로 연 본문. 고기·채소형과 구체적인 돼지고기 소, 반죽과 부침 양념을 확인했다.'),
  bindaeKo:wiki('빈대떡','첫 문단과 역사','현대 소개의 대체 고기와 조리법별 배합, 1924년형 및 앞선 감미형을 구별했다.','ko'),
  cold:wiki('Naengmyeon','Origins, Ingredients and varieties, especially mul, bibim, hoe and Jinju','면의 전분, 물·비빔 등 여러 형태에서의 국물·양념·생선·고명을 읽었다.'),
  dong:wiki('Dongchimi','Lead, Ingredients and usage with naengmyeon','동치미 국물의 냉면 사용과 파, 선택 가능한 마늘 등 김치 재료를 연결했다.'),
  sam:wiki('Samgye-tang','Lead, History and Custom','마늘·쌀·대추·녹두·인삼을 채우는 통 어린 닭 또는 메추라기 조리형, 한국 복날의 식당 이용.'),
  kong:wiki('Kong-guksu','Lead','밀국수와 간 콩의 국물, 지역별 소금·설탕.'),
  kongKo:wiki('콩국수','만들기, 역사','콩국과 밀반죽, 달걀 반숙·채소 고명, 황해 지역의 수수 경단을 확인했다.','ko'),
  hot:wiki('Hotteok','Preparation, regional and commercial variations','우유를 쓰는 반죽, 선택 가능한 견과·꿀 속, 별도의 시판 믹스와 최근 변형을 구분했다.'),
  yak:wiki('Yaksik','Lead and Preparation','꿀 또는 흑설탕을 넣는 설명과 둘을 함께 쓰는 조리 예시가 있다. 나머지 명명 부재료와 행사용 섭취를 읽었다.')
};
const variant=pairs=>additions('variant_only',pairs);
const typical=pairs=>additions('typical',pairs);
const optional=pairs=>additions('optional',pairs);
export const foods=[
makeFood({id:'WP_D001',name:'Bibimbap',scope:'비빔밥의 쌀밥·고명 조리형과 문헌에 명명된 지역 변형',country:'한국의 밥 요리, 스위스 Just Eat 2025 보고서 PDF 14쪽의 한식 주문 항목에도 나온다.',limits:'각 지역의 재료는 그 변형에 한정한다. 국그릇으로 따로 제공하는 선짓국은 비빔밥에 합산하지 않았다. 고추장 속 배합과 각 업소 선택은 미확인.',refs:['chButter'],presence:{gochujang:'typical','seasoned vegetables (namul)':'typical'},
 groups:[
 ['bibimbap','기본 쌀밥, 흔한 나물·고추장·달걀·쇠고기. 개별 고명은 서로 대체 가능.',['rice','seasoned vegetables (namul)','gochujang','egg','beef',...typical([['cucumber','오이'],['zucchini','애호박'],['radish','무'],['mushrooms','버섯'],['bellflower root','도라지'],['gim','김'],['spinach','시금치'],['soybean sprouts','콩나물'],['bracken','고사리'],['sesame oil','참기름'],['sesame seeds','참깨']]),...optional([['tofu','두부'],['lettuce','상추']])]],
 ['bibimbap','제육·닭·해산물·전주·진주형의 고명, 조리 육수와 양념.',variant([['pork','돼지고기'],['chicken','닭고기'],['raw fish','생선회'],['octopus','문어'],['beef shank broth','소 사태 육수'],['mung bean jelly','녹두묵'],['jeopjang','접장'],['botangguk','보탕국']])],
 ['bibimbapKo','거제·통영·안동·전주 지역형의 구성.',variant([['sea squirt','멍게'],['soy sauce','간장'],['clam','조개'],['hijiki','톳'],['water dropwort','미나리'],['crown daisy','쑥갓'],['shiitake','표고버섯']])],
 ['yukhoe','영어 육회 조리 절과 한식진흥원의 명명된 진주비빔밥 조리 예에서 교차 확인한 양념.',variant([['garlic','마늘']])],
 ['jinju','진주비빔밥 재료와 나물양념. 같은 절의 곁들임 국은 별도.',variant([['scallion','파'],['mung bean sprouts','숙주'],['salt','소금'],['sugar','설탕'],['black pepper','후추'],['beef fat','소기름']])]
 ],predicates:[[land,'possible','beef'],['P001','possible','pork'],['P002','possible','beef shank broth'],['P003','possible','clam'],['P008','possible','garlic']],unknown:''}),

makeFood({id:'WP_D002',name:'Bindae-tteok',scope:'평안도 기원의 간 녹두·채소·고기를 부쳐 내는 기록형. 구체적인 돼지고기 소 배합과 닭고기 변형.',country:'한국어·영어의 한반도 기원 및 영어 Gwangjang Market 절의 서울 시장 판매 근거.',limits:'역사적 팥소 전병과 현대 고기형은 별개다. 현대 배합에 1924년 조리서의 전복·달걀·쇠고기를 합산하지 않았다. 양념과 김치의 전체 원재료는 미확인.',
 groups:[['bindae','도입부의 간 녹두·고기·채소형. 육종은 일반 설명에서 미지정.',['mung beans','vegetables','meat (unspecified)']],
 ['bindae','Preparation의 돼지고기 소·녹두 반죽·부침 배합. 담근 채소는 이 배합에 한정.',variant([['pork','돼지고기'],['bracken','고사리'],['mung bean sprouts','숙주'],['napa cabbage kimchi','배추김치'],['soy sauce','간장'],['scallion','파'],['garlic','마늘'],['black pepper','후추'],['sesame oil','참기름'],['salt','소금'],['water','물'],['cooking oil','식용유']])],
 ['bindaeKo','도입부의 닭고기 대안과 고추·도라지.',variant([['chicken','닭고기'],['chili pepper','고추'],['bellflower root','도라지']])]],
 predicates:[[animal,'core','meat (unspecified)'],['E005 P001','possible','pork'],['P008','possible','scallion']],unknown:'P002 P003'}),

makeFood({id:'WP_D003',name:'Naengmyeon',scope:'냉면의 한국식 면과 물냉면·비빔냉면·회냉면·진주냉면의 구체적인 육수·고명 변형',country:'평양·함흥 등 북부 기원과 분단 후 한국 전역의 소비를 Origins에서 구분한다.',limits:'면 배합은 제각각이고 동치미는 여러 육수 중 하나다. 중국·일본의 파생 메뉴, 식사 전에 곁들이는 별도 국물이나 개인 양념은 고정 재료로 취급하지 않았다.',
 groups:[['cold','면의 재료 및 전분 대안. 메밀이 흔하다.',['buckwheat','potato starch','sweet potato starch','kudzu starch',...variant([['arrowroot starch','애로루트 전분'],['seaweed','해조'],['green tea','녹차']])]],
 ['cold','Origins와 종류에서 확인한 육수·장·고명. 조리형마다 다르다.',variant([['beef broth','소고기 육수'],['chicken broth','닭육수'],['pheasant broth','꿩 육수'],['dongchimi broth','동치미 국물'],['gochujang','고추장'],['egg','달걀'],['beef','소고기'],['cucumber','오이'],['Korean pear','배'],['pickled radish','절인 무'],['mustard','겨자'],['mustard oil','겨자기름'],['vinegar','식초'],['sugar','설탕'],['skate','홍어'],['pollock','명태'],['yeolmu kimchi','열무김치'],['abalone','전복'],['sea cucumber','해삼'],['shiitake','표고버섯'],['kimchi','김치']])],
 ['dong','냉면에 쓰이는 동치미 국물 조리형의 파류. 다른 냉면 육수에는 일반화하지 않는다.',variant([['scallion','파'],['garlic','마늘']])]],
 predicates:[[land,'possible','beef broth'],['P002','possible','beef'],['P003','possible','pollock'],['P008','possible','scallion']],unknown:'P001'}),

makeFood({id:'WP_D004',name:'Samgye-tang',scope:'삼계탕의 영어 원문 첫 문단. 통 어린 닭 또는 메추라기에 인삼과 부재료를 채워 끓이는 형.',country:'한국의 여름·복날 섭취와 삼계탕 전문점 이용을 Custom에서 확인했다.',limits:'가게별 배합은 미확인. 인삼주는 곁들임이고 특정 닭·메추라기 사용은 동일 요리 내 대안이다.',
 groups:[['sam','첫 문단의 재료와 명시된 가금류 두 대안. 원문의 or가 둘 중 하나를 요구한다.',['garlic','rice','jujube','mung bean','ginseng','whole young chicken','quail']]],
 promote:['whole young chicken','quail'],predicates:[[land,'required_any_of','whole young chicken','quail'],['P008','core','garlic']],unknown:'P001 P002 P003'}),

makeFood({id:'WP_D005',name:'Kong-guksu',scope:'한국의 찬 콩국·밀국수형, 한국어 조리 문단의 선택 고명을 포함한다.',country:'두 언어 문서에서 한국의 계절 음식, 한국 내 이용과 지역별 간을 확인했다.',limits:'콩을 간 국물은 두유다. 달걀 유무와 면·국물의 식당별 추가 원료는 미확인. 황해 수수 경단은 지역 고명에 한정한다.',
 groups:[['kong','도입부의 밀국수와 간 콩. 소금이나 설탕을 곁들인다.',['wheat flour noodles','ground soybeans',...variant([['salt','소금'],['sugar','설탕']])]],
 ['kongKo','만들기의 반숙 달걀, 토마토·오이 고명과 황해 지역 수수 경단. 불려 갈아 낸 콩물.',[...typical([['soft-boiled egg','반숙 달걀'],['tomato','토마토'],['cucumber','오이']]),...variant([['sorghum dumpling','수수 경단']]),...optional([['water','물']])]]],
 predicates:[['E001 E003','possible','soft-boiled egg']],unknown:'E002 E004 E005 P001 P002 P003 P008'}),

makeFood({id:'WP_D006',name:'Hotteok',scope:'영어 Preparation에 명시된 우유·밀가루 반죽의 달콤한 호떡.',country:'한국 겨울 길거리 간식으로 History와 Consumption을 대조했다.',limits:'녹차·채소·피자 호떡과 시판 건조 믹스는 다른 구성이다. 팬에 바르는 기름의 종류는 이 설명에서 미확인.',
 groups:[['hot','발효 반죽에 명시한 재료.',['wheat flour','water','milk','sugar','yeast']],
 ['hot','단맛 속의 선택 재료. 팬에 바른 기름은 원료 미상.',['brown sugar','honey','peanuts','walnuts','cinnamon',...typical([['cooking fat (unspecified)','부침용 유지(종류 미상)']])]]],
 predicates:[['E001 E004','core','milk']],unknown:'E002 E003 E005 P001 P002 P003 P008'}),

makeFood({id:'WP_D007',name:'Yaksik',scope:'약식·약밥의 찐 찹쌀·견과·대추형. 단맛 재료는 조리형에 따라 다르다.',country:'한국의 정월대보름·혼례·회갑 이용이 명시된다.',limits:'도입부는 꿀 또는 흑설탕, Preparation은 둘을 함께 쓴다. 모든 약식에 꿀이 필수라는 근거는 없고 간장 세부 배합은 미확인.',
 groups:[['yak','도입부와 Preparation의 찹쌀·견과·대추·간장·참기름. 계피는 선택.',['glutinous rice','chestnuts','jujubes','pine nuts','sesame oil','soy sauce','cinnamon',...variant([['honey','꿀'],['brown sugar','흑설탕']])]]],
 predicates:[['E001','possible','honey']],unknown:'E002 E003 E004 E005 P001 P002 P003 P008'})
];
