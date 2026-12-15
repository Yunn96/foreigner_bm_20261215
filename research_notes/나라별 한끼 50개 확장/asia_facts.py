from asia_build import *
for fid,p,w,reg in [
('WP_D159','Sundubu-jjigae','밥·반찬과 먹는 찌개이며 완주·함양 지역 음식으로 명시.','완주·함양'),('WP_D161','Seolleongtang','서울 향토탕이며 밥과 반찬을 곁들이는 식사로 명시.','서울'),('WP_D156','Kal-guksu','큰 그릇의 국물면이며 여름에 가장 자주 먹는 계절 음식으로 명시.',''),('WP_D157','Sujebi','오늘날 서민의 전형적인 음식이라고 명시한 수제비 국.',''),('WP_D636','Galbi-tang','갈비탕을 식사로 먹는다고 명시. 혼례 사용도 있지만 그 용도로만 한정되지 않음.',''),('WP_D1085','Chueo-tang','남원의 명물이며 서울에도 전문 식당이 존재하는 탕 식사.','남원·서울'),('WP5_AS_015','Tangsuyuk','식당·배달 주문 맥락을 본문에서 확인한 한국식 중화요리 공유 주메뉴.',''),('WP_D165','Korean_regional_cuisine','강원도의 전형적 주식으로 감자옹심이를 명시.','강원도')]:review('KR',fid,p,w,reg)
new('KR','Mak-guksu','막국수','Makguksu',['buckwheat noodles',('broth','typical')],'춘천·강원 명물 면요리이며 사계절 식용과 주문 방식을 설명.','강원·춘천')
new('KR','Agwi-jjim','아귀찜','Agujjim',['blackmouth angler',('soybean sprouts','typical')],'마산 식당에서 발전하고 인기를 얻은 지역 대표 생선찜.','마산')
new('KR','Gogi-guksu','제주 고기국수','Gogi-guksu',['wheat noodles','pork'],'1990년대 이후 인기를 얻고 제주와 널리 연결되는 국물면.','제주')
new('KR','Milmyeon','부산 밀면','Milmyeon',['wheat flour',('potato starch','typical'),('meat broth','typical')],'부산에서 여름에 흔히 먹는 지역 명물 면요리.','부산')
new('KR','Maeun-tang','매운탕','Maeun-tang',['fish',('gochujang','typical')],'생선을 고르는 전문 해산물 식당의 국물 주메뉴 맥락을 명시. 인용 부족 경고는 별도 보존.','')
# Source failures and exclusions remain separate from accepted data.
src('Don-gaseu','unavailable');reject('KR','Janchi-guksu','읽은 본문은 잔치·혼례 중심. 현대 일상 외식 근거 추가 필요.','Janchi-guksu');reject('KR','Mandu-guk','이름·구성은 확인했으나 현대 국내 친숙한 식사 맥락 부족.','Mandu-guk');reject('KR','Daechu-gom / Euneo-juk','사용자가 지적한 희귀 전통식을 숫자 목표를 위해 되살리지 않음.')
# Regional culinary conventions read in the country articles.
review('BT','WP5_ASX_042','Bhutanese_cuisine','고기·채소 수프·스튜가 겨울 선호 식사라는 맥락 안에 닭 요리 jasha maru를 설명.','부탄 산악지대')
review('BT','WP5_ASX_043','Bhutanese_cuisine','겨울 선호 고기·채소 요리 맥락의 말린 돼지고기·고추·채소 스튜.','부탄 산악지대')
reject('BT','Momo / Hoentay','본문에서 popular snacks로 명시하여 이 근거만으로 한 끼 승격하지 않음.','Bhutanese_cuisine')
review('OM','WP5_OTX_042','Omani_cuisine','오만 정오 주식 맥락의 통생선구이와 레몬밥 식사.','오만')
review('OM','WP5_OTX_039','Omani_cuisine','오만 주식인 쌀·고기를 함께 조리하는 machboos의 식사 구성.','오만')
reject('OM','Shuwaa','원문은 only on festive occasions라고 한정하므로 상시 친숙한 점심·저녁 기본 후보에서 보류.','Omani_cuisine')
new('JO','Galayet bandora','갈라예트 반도라','Jordanian_cuisine',['tomatoes','onions','olive oil'],'요르단에서 보통 빵과 먹는 토마토 요리를 주식 표에 명시.','요르단')
new('JO','Kofta b bandura','토마토 소스 코프타','Jordanian_cuisine',['ground meat','tomato sauce'],'밥과 함께 내는 요르단 주식으로 명시.','요르단')
new('JO','Kofta b tahini','타히니 코프타','Jordanian_cuisine',['ground meat','tahini',('potatoes','typical')],'밥과 함께 내는 요르단 주식으로 명시.','요르단')
review('JO','WP_D815','Jordanian_cuisine','밥·다진 고기로 채운 주키니를 닭고기와 내는 요르단 주식.','요르단')
review('JO','WP_D094','Jordanian_cuisine','렌틸·쌀 캐서롤을 요르단 main dishes에 명시.','요르단')
new('JO','Malfuf','말푸프','Jordanian_cuisine',['rice','minced meat','cabbage leaves'],'요르단 주식 표의 밥·고기 양배추말이.','요르단')
new('JO','Makmoura','마크무라','Jordanian_cuisine',['chicken','onion',('dough','core')],'요르단 주식으로 먹는 닭고기·양파 파이.','요르단')
new('JO','Mansaf','만사프','Jordanian_cuisine',['lamb','jameed',('rice','typical')],'요르단 대표 식사인 양고기·요구르트 소스와 밥의 구성.','요르단')
new('JO','Sajiyeh','사지예','Jordanian_cuisine',['bell peppers','onions','chilis','meat','olive oil'],'요르단 주식으로 명명된 철판 고기·채소 요리.','요르단')
new('IL','Hraime','흐라이메','Israeli_cuisine',['fish',('hot pepper','typical')],'저렴한 생선 버전은 시장 식당·공공식당·가정의 평일 식사로 명시.','이스라엘 북아프리카계 가정')
reject('IL','Couscous','기존 WP_D454 감사 보류 정체성을 새 ID로 우회하지 않음.')
save()
review('KR','WP5_AS_018','https://ko.wikipedia.org/wiki/돈가스_(한국_요리)','기사식당·분식집에서 밥·국과 제공하는 한국식 돈가스 외식 맥락.')
review('KR','WP5_AS_021','Korean_barbecue','차돌박이는 삼겹살과 소비 빈도를 비교하며 식당 밥·반찬과 먹는 구이로 설명.')
new('KR','Ori jumulleok','오리주물럭','Korean_barbecue',['duck',('sesame oil','typical')],'오리고기로 흔히 만드는 주물럭 구이와 식당 밥·반찬 제공 맥락.')
review('JP','WP_D167','Oyakodon','도쿄 직장인·주민의 배달 한 그릇 식사에서 전국으로 정착한 덮밥.',level='explicit_common')
review('JP','WP_D171','Hayashi_rice','일본에서 인기 있는 양식 주메뉴이며 밥 위에 쇠고기 소스를 제공.',level='explicit_common')
review('JP','WP_D176','List_of_Japanese_dishes','편의점에서도 흔한 겨울 전골 식사.')
review('JP','WP_D012','Okinawan_cuisine','현대 오키나와의 흔한 주식 중 채소·두부 볶음.','오키나와')
review('JP','WP_D642','Japanese_regional_cuisine','살아 있는 지역 명물로 나열된 채소 된장국물 면 식사.','주부')
review('JP','WP_D1096','List_of_Japanese_dishes','일본에서 쌀밥을 대신하는 면 식사의 냉중화면.')
review('JP','WP5_AS_026','Japanese_regional_cuisine','동서 일본 전역의 우동 국물 차이를 설명하는 식사 맥락.')
for name,ko,ing,why,reg in [
('Jingisukan','징기스칸',['lamb or mutton','vegetables'],'테이블에서 먹는 지역 명물 양고기·채소 구이.','홋카이도'),
('Ishikari nabe','이시카리나베',['salmon','miso',('vegetables','typical')],'홋카이도 명물인 연어·채소 된장 전골.','홋카이도'),
('Chanchan-yaki','찬찬야키',['salmon','miso',('vegetables','typical')],'어촌의 명물로 설명된 연어 된장구이 주메뉴.','홋카이도 어촌'),
('Wanko soba','완코소바',['soba noodles'],'모리오카 3대 면요리의 작은 그릇 연속 제공 식사.','모리오카'),
('Morioka reimen','모리오카 냉면',['noodles'],'모리오카 3대 면요리의 냉면 식사.','모리오카'),
('Morioka jajamen','모리오카 자자멘',['noodles'],'모리오카 3대 면요리의 자장면 계열 식사.','모리오카'),
('Imoni','이모니',['taro','meat'],'늦여름·초가을 먹는 인기 토란·고기 스튜.','야마가타·도호쿠'),
('Harako meshi','하라코메시',['rice','salmon','salmon roe'],'연어 육수에 익힌 밥과 연어알을 먹는 지역 쌀밥 요리.','도호쿠'),
('Monjayaki','몬자야키',['batter'],'도쿄 서민 지역의 향토 철판 식사이며 다시 인기를 얻는 맥락.','도쿄'),
('Jibuni','지부니',['duck or chicken',('wheat gluten','typical')],'가나자와의 닭·오리와 채소 국물 주메뉴.','가나자와'),
('Kitsune udon','기쓰네우동',['udon noodles','aburaage'],'오사카에서 인기인 유부 국물우동.','오사카'),
('Demi-katsudon','데미카쓰동',['rice','pork cutlet','demiglace sauce'],'오카야마 명물인 데미글라스 덮밥.','오카야마'),
('Dote nabe','도테나베',['oysters','tofu',('vegetables','typical')],'히로시마 명물인 굴·두부 된장전골.','히로시마'),
('Sanuki udon','사누키우동',['udon noodles'],'가가와에서 가장 인기 있는 음식 중 하나인 지역 우동.','가가와')]:new('JP',name,ko,'Japanese_regional_cuisine',ing,why,reg)
for name,ko,ing,why in [('Kishimen','기시멘',['udon noodles'],'나고야 대표 납작 국물면.'),('Miso katsu','미소카쓰',['pork cutlet','miso sauce'],'나고야를 특징짓는 된장 소스 돈가스.'),('Miso nikomi udon','미소니코미우동',['udon noodles','miso'],'나고야의 대표 된장 우동 스튜.'),('Hitsumabushi','히쓰마부시',['rice','eel'],'나고야 대표 장어밥을 세 방식으로 먹는 식사.')]:new('JP',name,ko,'Nagoya_cuisine',ing,why,'나고야')
for name,ko,ing,why in [('Okinawa soba','오키나와 소바',['wheat noodles'],'현대 오키나와의 흔한 주식인 국물면.'),('Rafute','라후테',['pork belly'],'현대 오키나와의 흔한 주식인 돼지삼겹살 조림.'),('Taco rice','타코라이스',['rice'],'현대 오키나와의 흔한 주식으로 명시한 타코라이스.')]:new('JP',name,ko,'Okinawan_cuisine',ing,why,'오키나와')
for name,ko,ing,why in [('Korokke','고로케',[('potato','typical')],'인기 일상 음식인 튀김 주메뉴로 명시.'),('Yakizakana','일본 생선구이',['fish'],'가정에서 가장 흔한 요리 중 하나인 생선구이.'),('Yasai itame','야사이이타메',['vegetables'],'가정·식당의 정착된 채소볶음 식사.'),('Champon','나가사키 짬뽕',['noodles',('seafood','typical'),('vegetables','typical')],'나가사키 학생들의 저렴한 국물면으로 발달.'),('Karaage','가라아게',[('chicken','typical')],'흔한 이자카야 요리와 편의점 판매 맥락의 튀김 주메뉴.')]:new('JP',name,ko,'List_of_Japanese_dishes',ing,why)
reject('JP','Chazuke','본문은 quick snack로도 설명. 현대 점심·저녁 역할 추가 확인 필요.','Chazuke');reject('JP','Sekihan','기존 감사 보류 WP_D170 정체성을 새 ID로 우회하지 않음.')
save()
new('JP','Naporitan','나폴리탄','Naporitan',['spaghetti','ketchup',('sausage','typical'),('bacon','typical')],'일본에서 인기 있는 현지화 파스타 식사로 명시.',level='explicit_common')
new('JP','Japanese hanbāgu','일본 함바그','Hamburg_steak',['ground meat','onion','egg','breadcrumbs'],'전문 식당과 도시락의 인기 주메뉴로 정착했다고 명시.',level='explicit_common')
new('JP','Motsunabe','모쓰나베','Motsunabe',['offal',('beef intestines','typical'),('cabbage','typical')],'후쿠오카에서 여전히 인기 있는 내장 전골이며 면을 넣어 마무리하는 식사.','후쿠오카')
new('JP','Keihan','게이한','Keihan_(dish)',['rice','chicken',('egg','typical')],'가고시마의 인기 식사이며 표준 학교 점심 메뉴로 명시.','가고시마·아마미 제도')
new('JP','Toriten','도리텐','Toriten',['chicken','tempura batter',('soy sauce','typical')],'오이타에서 매우 인기 있는 닭고기 튀김 주메뉴.','오이타')
new('KR','Kongnamul gukbap','콩나물국밥','https://ko.wikipedia.org/wiki/콩나물국밥',['soybean sprouts','rice',('salted fermented shrimp','typical')],'전국에서 널리 판매하는 콩나물 국밥 식사이며 전주식의 전국 확산을 명시.',level='explicit_common')
new('KR','Dak hanmari','닭한마리','https://ko.wikipedia.org/wiki/닭한마리',['chicken',('potato','typical'),('garlic','typical')],'동대문 시장에서 정착한 닭 전골을 먹은 뒤 국수를 끓이는 일반적인 식사법.','서울 동대문')
review('KR','WP_D005','https://ko.wikipedia.org/wiki/콩국수','여름철 콩국수 식사와 현대 확산·영양 대용식 맥락을 설명.','한국 여름철')
review('KR','WP5_AS_016','Haejang-guk','청진동의 유명한 해장국 전문 외식과 진한 국물 주메뉴 맥락.','서울 청진동')
new('KR','Galbi-jjim','갈비찜','Galbi-jjim',['short ribs'],'대구 동인동 식당 거리가 현재도 명성을 유지하는 갈비찜 주메뉴.','대구 동인동')
new('KR','Gajami hoe-deopbap','가자미 회덮밥','Hoe-deopbap',['rice','raw sole'],'강릉 일대의 명물로 명시한 가자미 회덮밥 한 그릇 식사.','강릉·인근 지역')
new('KR','Seopguk','섭국','Haejang-guk',['mussels',('chives','typical'),('mushrooms','typical'),('egg','typical')],'양양·속초 현지인이 발달시킨 계절 해장국 주메뉴.','양양·속초')
reject('KR','Gopchang / Makchang','인기 근거가 안주 역할에 치우쳐 이번 점심·저녁 판정은 보류.','Gopchang')
for fid,page,why,reg in [('WP_D198','Kung_Pao_chicken','중국 전역에서 인기 있는 주메뉴로 명시.',''),('WP_D202','Dandan_noodles','청두의 마른 비빔면과 타 지역 국물 형태가 널리 정착한 면 식사.','청두 및 중국 여러 지역'),('WP_D659','Red_braised_pork_belly','후난 식당을 통해 중국 각지에서 인기 있는 돼지고기 조림 주메뉴.','후난·상하이'),('WP_D1106','Laziji','충칭 장후 요리의 중심 메뉴로 운전자·여행자 사이 인기.','충칭')]:review('CN',fid,page,why,reg)
new('CN','Yuxiang shredded pork','위샹러우쓰','Yuxiang_shredded_pork',['pork'],'중국 여러 지역으로 확산한 쓰촨식 돼지고기 볶음 주메뉴.','쓰촨 및 중국 여러 지역')
for name,ko,ings,why in [('Laghman','라그만',['wheat noodles',('mutton','typical')],'위구르에서 흔한 손국수 고기·채소 식사.'),('Uyghur polo','위구르 폴로',['rice',('mutton or chicken','typical'),('carrot','typical')],'가정 조리 맥락이 있는 위구르의 전형적인 고기 볶음밥.'),('Dapanji','다판지',['chicken','potato','chili'],'1990년대부터 인기인 신장 닭·감자 스튜를 면과 먹는 주메뉴.'),('Suykash','수이카시',['noodles','meat','vegetables'],'인기 있는 위구르 국물 식사로 명시.')]:new('CN',name,ko,'Uyghur_cuisine',ings,why,'신장 위구르')
new('CN','Farmer pepper fried pork','농가식 고추돼지고기볶음','Hunan_cuisine',['pork belly','green pepper',('fermented black beans','typical')],'후난 가정과 식당에서 고전적인 돼지고기 볶음으로 명시.','후난')
for name,ko,ings,why in [('Sampan congee','삼판죽',['rice'],'광둥 가정·식당의 전형적 요리로 제시된 죽 식사.'),('Steamed pork patty with salted egg','짠달걀 돼지고기찜',['ground pork','salted duck egg'],'광둥 가정·식당에서 밥과 먹는 전형적인 고기 주메뉴.'),('Black bean spare ribs','검은콩소스 돼지갈비',['pork ribs','fermented black beans'],'광둥 가정·식당의 밥 반상에서 중심 갈비 요리.'),('Cantonese stewed beef brisket','광둥식 쇠고기양지찜',['beef brisket'],'광둥 가정·식당의 밥과 제공하는 전형적 쇠고기 요리.'),('Sweet and sour pork','탕수육 광둥식',['pork'],'광둥 가정·식당의 밥과 먹는 전형적 돼지고기 주메뉴.'),('Beef chow fun','간차오뉴허',['beef','ho fun noodles'],'광둥 가정·노점·식당에서 먹는 전형적 볶음면.'),('Beef brisket noodles','우남면',['noodles','beef brisket'],'광둥 가정·노점·식당에서 먹는 전형적 쇠고기 국수.')]:new('CN',name,ko,'Cantonese_cuisine',ings,why,'광둥·홍콩')
save()
# Familiar noodle/rice meals; side dishes and breakfast-only mentions are excluded.
for fid,why,reg in [('WP_D223','방콕 공동 식사 메뉴의 닭고기 코코넛 수프.','방콕'),('WP_D224','방콕에서 로티와도 먹는 그린커리 공동 주메뉴.','방콕'),('WP_D227','쌀밥과 흔히 함께 먹는 중부의 신맛 커리.','태국 중부'),('WP_D229','이산의 전형적 찹쌀밥·고기 라브 식사.','이산'),('WP_D690','중부 쌀밥 공동 식사의 생선 커리찜.','태국 중부')]:review('TH',fid,'Thai_cuisine',why,reg)
for name,ko,ings,why,reg in [('Kuaitiao nam','꾸아이띠아오 남',['rice noodles'],'하루 어느 때든 먹는 국물면으로 명시.',''),('Rat na','랏나',['rice noodles',('meat or seafood','typical')],'태국 한 그릇 음식의 고기·해산물 걸쭉한 소스 면.','태국'),('Kai phat khing','까이팟킹',['chicken','ginger'],'방콕 공동 식사의 닭고기 생강볶음.','방콕'),('Pla nueng manao','쁠라능마나오',['fish','lime juice'],'중부 쌀밥 식사와 함께 먹는 생선찜.','태국 중부'),('Pla sam rot','쁠라삼롯',['fish','tamarind sauce'],'중부 쌀밥 식사의 튀긴 생선 주메뉴.','태국 중부'),('Phat mi Khorat','팟미코랏',['rice noodles'],'태국에서 흔히 제공하는 코랏 지역 볶음면.','나콘랏차시마')]:new('TH',name,ko,'Thai_cuisine',ings,why,reg)
new('TH','Thai suki','태국 수끼','List_of_Thai_dishes',[('meat','typical'),('vegetables','typical')],'보통 그 자체로 한 끼를 먹는 태국식 전골로 명시.')
reject('TH','Som tam / Tam maak hoong','기존 보류 정체성 WP_D029을 다른 이름으로 재등록하지 않음.')
reject('TH','Khao khai chiao','이 목록은 간식 또는 아침으로 설명. 점심·저녁 보류.','List_of_Thai_dishes')
for fid,why,reg in [('WP_D034','전국 식당으로 확산한 파당식 식사의 대표 고기 주메뉴.','미낭카바우·파당'),('WP_D240','중부 자바의 이름난 잭프루트 커리 식사.','욕야카르타·중부 자바'),('WP_D242','인기 베타위 음식으로 명시한 채소 수프와 밥 식사.','자카르타'),('WP_D1146','마두라에서 인기 있는 양고기 국물 주메뉴.','마두라')]:review('ID',fid,'Indonesian_cuisine',why,reg)
for name,ko,ings,why,reg in [('Kupat tahu','쿠팟타후',['pressed rice','bean sprouts','tofu','peanut sauce'],'노점에서 즐겨 찾는 쌀떡·두부 식사.','순다'),('Nasi liwet','나시 리웻',['rice','coconut milk',('chicken or egg','typical')],'솔로의 명물 밥 식사.','수라카르타'),('Lontong kupang','론통쿠팡',['clams','rice cakes'],'동부 자바에서 인기 있는 조개국·쌀떡 식사.','동부 자바'),('Lontong balap','론통발랍',['rice cakes','bean sprouts','tofu'],'동부 자바의 인기 쌀떡·두부 식사.','동부 자바'),('Pecel lele','쁘쩰렐레',['catfish','rice','sambal'],'동부 자바에서 인기 있는 메기튀김 밥 식사.','동부 자바'),('Sate ayam Madura','마두라 닭사테',['chicken','peanut sauce'],'마두라의 인기 닭꼬치 주메뉴.','마두라'),('Soto Madura','소토마두라',['beef'],'마두라의 인기 쇠고기 국물 주메뉴.','마두라'),('Mie Aceh','미아체',['noodles'],'아체의 인기 면 식사로 명시.','아체'),('Asam padeh','아삼파데',['fish'],'파당에서 즐겨 먹는 생선 스튜 주메뉴.','서수마트라'),('Soto Padang','소토파당',['meat broth'],'파당에서 즐겨 먹는 국물 식사.','서수마트라'),('Katupek sayua','카투펙사유아',['rice cakes','vegetables'],'파당에서 즐겨 먹는 쌀떡 채소국 식사.','서수마트라')]:new('ID',name,ko,'Indonesian_cuisine',ings,why,reg)
for fid,why in [('WP_D1116','인기 음식 단락의 생선 신맛 수프이며 가족의 고기·생선 조림 밥상과 함께 먹음.'),('WP_D1119','인기 면 식사 단락의 해산물 국수.'),('WP_D1121','전통 가족식의 돼지고기 조림을 신맛 수프와 먹는 맥락.'),('WP_D1122','인기 밥 요리 단락의 깍둑쇠고기 볶음.')]:review('VN',fid,'Vietnamese_cuisine',why)
for name,ko,ings,why in [('Mì vịt tiềm','미빗띠엠',['noodles','duck'],'인기 면 식사 단락의 오리고기 국수.'),('Bún chả cá','분짜까',['rice vermicelli','fishcake'],'인기 면 식사 단락의 어묵 국수.'),('Hủ tiếu','후띠에우',['noodles',('pork bone broth','typical')],'인기 면 식사 단락의 현지화된 국물·비빔 국수.'),('Cháo lòng','짜오롱',['rice','pork offal'],'인기 음식 단락의 쌀·돼지내장 죽 식사.'),('Nhúng dấm','늉잠',['beef','seafood','rice vermicelli'],'인기 음식 단락의 쇠고기·해산물 전골 면 식사.'),('Cơm chiên cá mặn','껌찌엔까만',['rice','salted fish',('chicken','typical')],'인기 밥 요리 단락의 소금생선 볶음밥.'),('Gà xào gừng','가싸오긍',['chicken','ginger','fish sauce'],'인기 밥 요리 단락의 닭고기 생강볶음.')]:new('VN',name,ko,'Vietnamese_cuisine',ings,why)
reject('VN','Súp măng cua','연회 첫 요리로 명시; 중심 식사 아님.','Vietnamese_cuisine')
reject('VN','Bánh bột chiên','인기 근거는 방과후 간식.','Vietnamese_cuisine')
for name,ko,ings,why in [('Kare-kare','카레카레',[('oxtail or beef tripe','typical'),'peanuts','vegetables'],'잘 알려진 중심 스튜로 명시.'),('Dinuguan','디누구안',['pork blood','pork offal','pork'],'잘 알려진 중심 스튜로도 설명하여 간식 역할과 구별.'),('Lechon manok','레촌마녹',['chicken'],'작은 노점과 체인 식당에 널리 있는 통닭 주메뉴.'),('Paksiw na isda','팍시우나이스다',['fish','vinegar'],'흔한 생선·밥 식사 조리 맥락의 식초 생선 스튜.')]:new('PH',name,ko,'Filipino_cuisine',ings,why)
new('PH','Laing','라잉','Filipino_cuisine',['taro leaves','coconut milk'],'유명한 비콜의 코코넛 주식 요리.','비콜')
new('PH','Bicol express','비콜 익스프레스','Filipino_cuisine',['coconut milk'],'유명한 비콜의 코코넛 주식 요리.','비콜')
for name,ko,ings,why in [('Crab bee hoon','크랩 비훈',['rice vermicelli','mud crab'],'싱가포르의 흔한 현지화 국수 식사.'),('Duck rice','오리밥',['duck','rice'],'싱가포르에서 흔히 판매하는 오리밥 식사.'),('Fish ball noodles','피시볼 누들',['noodles','fish balls'],'싱가포르의 흔한 어묵 국수 식사.'),('Fish soup bee hoon','생선 비훈 수프',['rice vermicelli','fish','vegetables'],'싱가포르의 흔한 생선 국수 식사.'),('Hainanese curry rice','하이난 커리라이스',['rice','curry'],'싱가포르의 흔한 현지화 커리밥 식사.'),('Kway chap','꾸에짭',['rice sheets',('pork offal','typical')],'싱가포르의 흔한 쌀면·내장 국물 식사.')]:new('SG',name,ko,'Singaporean_cuisine',ings,why)
new('MY','Bean sprouts chicken','숙주닭고기','Malaysian_cuisine',['chicken','bean sprouts'],'이포의 가장 유명한 메뉴로 국수 또는 밥과 먹음.','이포')
new('MY','Cantonese fried noodles','광둥식 튀김국수','Malaysian_cuisine',['noodles','egg',('pork','typical'),('seafood','typical')],'전국 호커·식당에서 만나는 대표 현지화 면 식사.')
# Malaysian form is ingredient-scoped independently of Singapore's canonical version.
new('MY','Penang char kway teow','페낭 차퀘이테오','Malaysian_cuisine',['rice noodles','prawns','egg',('Chinese sausage','typical')],'전국적으로 먹으며 페낭식이 특히 명성 있는 볶음면.','페낭')
save()
review('IN','WP_D260','Punjabi_cuisine','펀자브의 흔한 콩 요리로 명시한 달마카니 주메뉴.','펀자브')
review('IN','WP_D261','Palak_paneer','다바 식당이 흔히 전문으로 제공하는 주메뉴.','북인도 다바 식당')
review('IN','WP_D722','Punjabi_cuisine','펀자브에서 가장 인기 있는 겨울·봄 잎채소 스튜 식사 중 하나.','펀자브')
review('IN','WP_D1149','Maharashtrian_cuisine','인기 있는 점심·저녁의 밥과 먹는 커리로 명시.','마하라슈트라')
review('IN','WP_D269','Tamil_cuisine','전형적인 점심 밥 식사의 삼바르로 명시.','타밀나두')
review('IN','WP_D1148','Tamil_cuisine','전형적인 점심 밥 식사의 라삼으로 명시.','타밀나두')
review('IN','WP_D719','Indian_regional_cuisines','케랄라에서 널리 먹는 인기 채소 스튜.','케랄라')
review('IN','WP_D1152','Indian_regional_cuisines','라자스탄 식사에서 가장 인기 있는 달바티로 명시.','라자스탄')
for name,ko,page,ings,why,reg in [('Butter chicken','버터치킨','Butter_chicken',['chicken','butter','tomato'],'델리의 정착된 주식 커리로 명시.','델리'),('Tandoori chicken','탄두리치킨','Tandoori_chicken',['chicken','yogurt'],'델리에서 대중화한 탄두르 구이 주메뉴.','펀자브·델리'),('Bisi bele bath','비시벨레바트','Bisi_bele_bath',['rice','toor dal','ghee','vegetables'],'우두피 식당에서 흔히 제공하는 쌀·콩 한 그릇 식사.','카르나타카'),('Chole bhature','촐레바투레','Chole_bhature',['chickpea curry','wheat flour'],'하루 모든 때에도 먹는 인기 패스트푸드 병아리콩·빵 식사.','북인도'),('Keema','키마','Punjabi_cuisine',['minced lamb'],'흔한 펀자브 고기 음식으로 난과 먹는 다진 양고기.','펀자브'),('Fish tikka','피시티카','Punjabi_cuisine',['fish'],'암리차르의 명물 생선 구이 주메뉴.','암리차르'),('Amti','암티','Maharashtrian_cuisine',['lentils'],'점심·저녁 쌀밥에 곁들이는 인기 렌틸 커리.','마하라슈트라'),('Usal','우살','Maharashtrian_cuisine',['legumes'],'현대 도시의 점심·저녁 식사에 들어가는 콩 주메뉴.','마하라슈트라'),('Pithale','피탈레','Maharashtrian_cuisine',['chickpea flour'],'내륙의 전형적 바크리 식사를 이루는 흔한 병아리콩가루 요리.','마하라슈트라 내륙'),('Kombdi vade','콤디바데','Maharashtrian_cuisine',['rice flour','urad flour','chicken curry'],'콩칸 지역 식당의 닭커리·튀김빵 식사.','콩칸'),('Bombay duck fry','봄베이덕 튀김','Maharashtrian_cuisine',['Bombay duck fish'],'콩칸의 인기 해산물 주메뉴.','콩칸'),('Bangada curry','방가다커리','Maharashtrian_cuisine',['mackerel'],'콩칸의 인기 고등어 커리 식사.','콩칸'),('Vindaloo','빈달루','Indian_regional_cuisines',['pork'],'고아에서 인기 있는 돼지고기 커리.','고아'),('Kerala fish curry','케랄라 생선커리','Indian_regional_cuisines',['fish'],'대부분 가정의 일상 밥상을 이루는 생선커리.','케랄라'),('Eromba','에롬바','Indian_regional_cuisines',['vegetables',('fermented fish','typical')],'마니푸르의 가장 인기 있는 채소·생선 주메뉴.','마니푸르'),('Sawhchiar','사우치아르','Indian_regional_cuisines',['rice',('pork or chicken','typical')],'미조람에서 흔한 고기·쌀 한 그릇 식사.','미조람'),('Bai','바이','Indian_regional_cuisines',['vegetables',('fermented soybeans or pork fat','typical')],'밥과 먹는 인기 미조 채소 요리.','미조람'),('Pakhala','파칼라','Indian_regional_cuisines',['rice','yogurt'],'여름 농촌에서 매우 인기 있는 발효 쌀밥 식사.','오디샤')]:new('IN',name,ko,page,ings,why,reg)
# Pakistan named kebabs: both country association and nationwide use explicit.
for name,ko,ings,why in [('Seekh kebab','시크케밥',['minced meat'],'전국에서 먹는 주식 구이로 명시.'),('Chicken tikka','치킨티카',['chicken'],'전국에서 먹는 주식 닭구이로 명시.'),('Shami kebab','샤미케밥',['meat'],'전국에서 먹는 주식 케밥으로 명시.'),('Daal chawal','달차왈',['lentils','rice'],'많은 가정의 인기 있는 일상 콩·밥 식사.'),('Tahiri','타히리',['rice','vegetables'],'인기 있는 채소 비리야니 형태로 명시.')]:new('PK',name,ko,'Pakistani_cuisine',ings,why,level='explicit_common')
review('PK','WP_D264','Pakistani_cuisine','펀자브에서 쌀밥·로티와 먹는 인기 콩 그레이비 주메뉴.','파키스탄 펀자브')
save()
new('MN','Bansh','반시','Bansh',['flour','minced meat',('onion','typical')],'몽골 전역에서 흔히 만들고 일상 식사로 먹는 물만두를 명시.',level='explicit_common')
new('MN','Guriltai shöl','구릴타이 숄','Mongolian_cuisine',['meat','noodles'],'몽골의 흔한 음식 단락에 설명된 고기 국수 식사.')
new('MN','Budaatai khuurga','부다타이 후르가','Mongolian_cuisine',['meat','rice'],'몽골의 흔한 음식 단락에 설명된 고기 볶음밥 식사.')
reject('MN','Khorkhog / Boodog','해당 가열법은 특별한 때에만 사용한다고 명시.','Mongolian_cuisine')
reject('MN','Mantuu','인기 있는 찐빵이지만 독립 중심 식사 근거 부족.','Mongolian_cuisine')
new('BT','Zow shungo','조우숭고','Bhutanese_cuisine',['rice','vegetables'],'남은 채소와 밥을 섞어 먹는 가정식 맥락.')
# Local-language page checked as well, but not used to infer further named familiar meals.
src('https://dz.wikipedia.org/wiki/འབྲུག་པའི་བཞེས་སྒོ།')
reject('BT','Puta / Bathup / Gondomaru / Noshahuentsu / Phagshaphintshom','음식 정체성 목록은 있으나 각 음식의 일상 또는 지역 친숙 식사 근거가 부족.','Bhutanese_cuisine')
reject('BT','Momo / Hoentay / Khabzey','인기 근거가 간식 단락에 있음.','Bhutanese_cuisine')
review('LA','WP_D229','Lao_cuisine','전형적인 라오스 식사의 고기 라브 주메뉴를 명시.')
for name,ko,ings,why in [('Ping gai','삥까이',['chicken'],'전형적인 라오스 식사를 이루는 명명된 닭구이 주메뉴.'),('Ping pa','삥빠',['fish'],'전형적인 라오스 식사를 이루는 명명된 생선구이 주메뉴.'),('Feu','퍼 라오스식',['rice noodles'],'중북부에서 인기 있는 국수 식사의 라오스식 퍼.'),('Kaeng sen lon','깽센론',['glass noodles','meatballs'],'중북부에서 인기 있는 면 식사의 당면 미트볼국.'),('Khua mee','쿠아미',['rice noodles','egg'],'중북부 인기 면 식사의 달걀 볶음국수.'),('Mee haeng','미행',['wheat noodles','vegetables','meat'],'중북부 인기 면 식사의 밀국수 비빔 식사.'),('Mee ka tee','미까티',['rice vermicelli','coconut milk'],'중북부 인기 면 식사의 코코넛 국수.'),('Mee nam','미남',['wheat noodles','vegetables','meat'],'중북부 인기 면 식사의 고기 채소 국수.')]:new('LA',name,ko,'Lao_cuisine',ings,why,'라오스 중북부' if name not in ['Ping gai','Ping pa'] else '')
new('LA','Rat na','랏나','Lao_cuisine',['noodles'],'중북부에서 인기 있는 국수류의 그레이비 볶음면.','라오스 중북부')
for f in BASE:
 if f['nameEn']=='Khao piak sen':review('LA',f['id'],'Lao_cuisine','중북부에서 인기 있는 면 식사의 닭 육수 쌀국수.','라오스 중북부')
reject('LA','Kaipen / Sai oua / Sai kok / Yaw dip','전채·간식·맥주 안주 단락의 음식.','Lao_cuisine')
for name,ko,ings,why in [('Goat hnat','미얀마 염소커리',['goat meat'],'흔한 고기 커리 식사 맥락의 명명된 염소 스튜.'),('Nga thalaut paung','응아탈라우파웅',['hilsa fish','tomato'],'흔한 생선 커리 식사 맥락의 명명된 힐사 스튜.'),('Burmese egg curry','미얀마 달걀커리',['egg','tamarind','tomato'],'미얀마 커리 식사의 달걀·타마린드 주메뉴.')]:new('MM',name,ko,'Burmese_cuisine',ings,why)
reject('MM','Meeshay / Kat kyi kaik / Ohn no khauk swe / Nan gyi thoke','국가 요리 문서는 면을 보통 점심 외·간식으로 먹는다고 설명; 개별 점심·저녁 근거 추가 필요.','Burmese_cuisine')
new('KH','Cha kroeung','차크릉','Chha_kroeung',['meat','vegetables','yellow kroeung'],'밥과 제공하는 인기 캄보디아 길거리 고기볶음 식사.',level='explicit_common')
new('KH','Kampot pepper crab','캄포트 후추게','Kampot_pepper_crab',['crab','green Kampot peppercorns','fish sauce'],'캄포트·켑 지역 명물이며 주메뉴로 명시.','캄포트·켑')
new('KH','Samlor machu kroeung sach ko','삼러마추크릉 쇠고기','Samlar_machu',['beef tenderloin','yellow kroeung','water spinach'],'인기 신맛 쇠고기 커리 식사 맥락.','캄보디아')
# Pair identity detail with the actual popular-curry statement.
R['reviews'][-1]['usageEvidence'].append({'sourceId':src('Cambodian_cuisine')['id'],'url':src('Cambodian_cuisine')['url'],'paraphraseKo':'인기 있는 신맛 쇠고기 커리는 밥·국수·바게트와 먹는 주식 커리 단락에 명시.','shortQuote':'','evidenceType':'explicit_common'})
reject('KH','Samlor machu variants','모든 신맛 수프를 인기 쇠고기 커리와 동일하게 확장하지 않음.','Samlar_machu')
save()
# Ingredient-source repairs: named articles were directly checked after cuisine overview.
for name,page in [('Laing','Laing_(food)'),('Soto Padang','Soto_Padang')]:
 f=next(f for f in A['foods'] if f['nameEn']==name);u=src(page)['url'];f['sourceUrls'].append(u)
 for ing in f['ingredients']:ing['sourceUrls']=[u]
f=next(f for f in A['foods'] if f['id']=='WP7_AS_116');f['nameEn']='Goan pork vindalho';f['nameKo']='고아식 돼지고기 빈달루';f['scope']='Wikipedia의 고아식 돼지고기 vindalho에 한정. 선택 고기·조리법이 다른 영국식 vindaloo의 구성으로 전파하지 않음.';f['sourceUrls'].append(src('Vindaloo')['url'])
# Lebanese main-dish familiarity is regional when the article states a local centre.
for fid,why,reg in [('WP_D1244','밥·빵과 먹는 스튜 중 가장 인기 있는 것 중 하나로 명시한 오크라 스튜.',''),('WP_D818','바스킨타에서 인기 있는 곡물·콩 스튜 식사.','바스킨타'),('WP_D819','라샤야에서 인기 있는 콩·렌틸 스튜 식사.','라샤야'),('WP_D420','바알베크에서 인기 있는 고기 토핑 반죽 식사.','바알베크')]:review('LB',fid,'Lebanese_cuisine',why,reg)
new('LB','Deleh mehshi','델레메시','Lebanese_cuisine',['lamb ribs'],'브룸마나에서 인기 있는 속채운 양갈비 주메뉴.','브룸마나')
reject('LB',"Mloukhiye b'zeit",'인기 근거가 여름 반찬 역할을 명시하여 한끼로 승격하지 않음.','Lebanese_cuisine')
new('IR','Kabab barg','케밥바르그','Kabab_barg',[('beef tenderloin or lamb sirloin','typical'),'onion','olive oil'],'이란식 식당에서 가장 인기 있는 요리군이며 밥·빵과 먹는 구이 주메뉴.',level='explicit_common')
new('IR','Kabab tabei','케밥타베이','Iranian_cuisine',['meat'],'이란 주식 케밥 단락에서 가정용 팬구이로 설명하는 밥·빵과 먹는 고기 식사.')
new('IR','Mahi doodi','마히두디','Iranian_cuisine',['smoked fish','rice'],'길란에서 인기 있는 훈제생선을 밥과 함께 찌는 식사.','길란')
review('IR','WP_D433','Abgoosht','이란 전통식 식당의 중심 메뉴이며 빵과 먹는 디지 식사 맥락.')
review('IR','WP_D435','Baghali_ghatogh','길란 등 북부에서 통상 밥과 제공하는 현지 콩 스튜 주메뉴.','길란·북이란')
# Israel: locality-specific preparations stay separate from country associations of different recipes.
new('IL','Israeli turkey schnitzel','이스라엘 칠면조 슈니첼','Israeli_cuisine',['turkey','breadcrumbs'],'현지에서 미리 빵가루 입힌 제품을 사서 빠른 주식으로 제공하는 관행 명시.')
new('IL','Jerusalem mixed grill','예루살렘 믹스드그릴','Israeli_cuisine',['chicken giblets','lamb','onion','garlic'],'예루살렘에서 매우 인기 있고 전국 도시로 확산한 거리 고기 식사.','예루살렘·이스라엘 도시')
new('IL','Israeli turkey shawarma','이스라엘 칠면조 샤와르마','Israeli_cuisine',['turkey',('lamb fat','typical'),'pita'],'현지 거리에서 흔히 먹는 칠면조 샤와르마 피타 식사.')
review('IL','WP_D414','Israeli_cuisine','현지의 흔한 거리 음식으로 피타에 채워 먹는 팔라펠 식사.',level='explicit_common')
review('IL','WP_D418','Israeli_cuisine','전문 소규모 식당이 다수 있는 흔한 숯불 닭꼬치 주메뉴.',level='explicit_common')
new('SA','Matazeez','마타지즈','Saudi_Arabian_cuisine',['whole wheat','meat','vegetables'],'중부의 유명하고 포만감 있는 주메뉴이며 전국적으로 인기라고 명시.','사우디 중부·전국')
new('SA','Jareesh','자리시','Saudi_Arabian_cuisine',['crushed wheat','yogurt',('chicken or other meat','typical'),'onion'],'특히 중부에서 잘 알려진 밀·고기 한 그릇 식사.','사우디 중부')
reject('SA','Mufattah','본문은 큰 축하연의 접대 방식. 일반 점심·저녁 빈도로 전환하지 않음.','Saudi_Arabian_cuisine')
reject('AE','frseeah / fireed / jisheid / mashwi','흔히 먹는 이름은 있으나 해당 철자와 기존 정체성·재료 연결 미검증. 동의어 또는 임의 번역으로 증량하지 않음.','Emirati_cuisine')
reject('OM','Shuwa / Sakhana','특별식·라마단 맥락만으로 평소 한끼를 확정하지 않음.','Omani_cuisine')
save()
# Named Taiwanese household/restaurant mains, not every popular night-market snack.
new('TW','Taiwanese mala hotpot','대만 마라훠궈','Taiwanese_cuisine',['spiced broth'],'특히 타이베이에서 인기 상승을 명시한 식탁 공동 전골.','타이베이')
new('TW','Pineapple shrimp balls','펑리샤추','Taiwanese_cuisine',['shrimp','pineapple','mayonnaise'],'현지 열초 식당에서 흔히 제공하는 새우 주메뉴.')
for name,ko,ings,why in [('Hakka stir-fry','하카샤오차오',['squid','pork belly','tofu'],'직장인 저녁·밥 식사인 열초의 인기 주메뉴로 명시.'),('Wu geng chang wang','우겅창왕',['duck blood','intestines'],'열초의 인기 고기·선지 주메뉴로 명시.'),('Taiwanese scallion beef','대만 파소고기볶음',['beef','scallions'],'열초의 인기 쇠고기 주메뉴로 명시.'),('Taiwanese garlic stir-fried clams','대만 마늘조개볶음',['clams','garlic'],'열초의 인기 해산물 주메뉴로 명시.')]:new('TW',name,ko,'Rechao',ings,why)
review('TW','WP_D675','Rechao','직장인 저녁·쌀밥을 동반하는 열초의 인기 달걀 요리로 명시.')
# Wikipedia appetizer infobox conflicts with its own body; the body explicitly describes a meal.
review('VN','WP_D1120','Bún_ốc','본문이 여름에 인기 있는 달팽이 국수 한 끼라고 설명. 요약상자 appetizer와 구별.','하노이')
review('VN','WP_D680','Chả_cá_Lã_Vọng','현재도 이어지는 하노이 전문 식당의 생선·국수 중심 식사.','하노이')
review('VN','WP_D209','Vietnamese_cuisine','베트남의 돼지고기 국수 정체성; 현지 점심 이용은 관광청 근거로 분리.')
usage('VN','WP_D209','https://vietnam.travel/things-to-do/21-must-try-vietnamese-dishes/','Viet Nam National Authority of Tourism','하노이 주민에게 오래 인기 있었고 점심시간 거리에서 먹는 식사로 명시.','하노이')
review('VN','WP_D210','Vietnamese_cuisine','호이안 국수 정체성; 지역 외식 이용은 관광청 근거로 분리.')
usage('VN','WP_D210','https://vietnam.travel/node/863','Viet Nam National Authority of Tourism','호이안 구시가지 전역에서 현재 찾아 먹는 국수 식사로 설명.','호이안')
review('TH','WP_D1129','Street_food_of_Thailand','커리와 제공하는 쌀국수가 인기 단일 접시 식사라고 명시.')
new('TH','Pla duk phat phet','쁘라둑팟펫','Street_food_of_Thailand',['catfish','red curry paste'],'직장·집에서 밥과 먹으려 주문하는 빠른 조리 주메뉴의 예시.')
reject('TW','Ginger duck / Mutton hot pot individual English paths','개별 영어 경로 404; 대만 요리 문서 구성만 있고 현지 친숙성 추가 검증 대기.','Taiwanese_cuisine')
reject('TW','Nabeyaki egg noodles / Neritic squid rice noodles','대만 요리 표의 영문·한자명이 서로 뒤바뀐 정황. 개별 정체성 대조 전 추가하지 않음.','Taiwanese_cuisine')
reject('VN','Miến xào lươn','관광청 본문에서 일상 끼니에서는 흔치 않은 재료라고 한정. 지역 정착 근거 추가 확인 대기.','https://vietnam.travel/things-to-do/ha-noi-food-guide-best-street-food-dishes-sample/')
save()
for fid,page,why,reg in [('WP_D265','Pav_bhaji','공장 노동자의 점심으로 시작하여 현재 노점·식당에서 먹는 주식으로 명시.','마하라슈트라'),('WP_D046','Litti_(cuisine)','초카와 함께 인기 있는 완전한 식사로 명시.','마가다'),('WP_D270','Hyderabadi_biryani','하이데라바드와 동의어처럼 유명한 중심 쌀밥 식사.','하이데라바드'),('WP_D271','Rogan_josh','카슈미르 요리의 정착된 staple 고기 주메뉴. 연회 이용도 있으며 전국 일상 빈도는 주장하지 않음.','카슈미르')]:review('IN',fid,page,why,reg)
new('IN','Chitranna','치트란나','Chitranna',['rice','lemon juice',('peanuts','typical')],'카르나타카의 일상 식단에 포함되는 인기 쌀밥이며 점심·저녁 동반 역할 명시.','카르나타카')
new('IN','Ragi mudde meal','라기무데 식사','Ragi_mudde',['finger millet',('pulse or meat saaru','typical')],'남부 카르나타카에서 거의 매일 국물과 먹는 중심 곡물 식사.','남부 카르나타카')
new('IN','Chicken Chettinad','치킨체티나드','Chicken_Chettinad',['chicken','yogurt',('coconut','typical')],'체티나드의 정착된 닭요리로 밥·파로타와 먹는 주메뉴.','체티나드')
new('IN','Cafreal','카프레알','Cafreal',['chicken'],'고아에서 널리 먹고 선술집에서 인기인 닭다리·감자 주메뉴.','고아')
new('IN','Kati roll','카티롤','Kati_roll',['paratha',('kebab meat','typical')],'콜카타에서 흔해진 휴대형 고기·빵 식사.','콜카타')
new('IN','Rezala','레잘라','Bengali_cuisine',['meat','yogurt','cardamom'],'서벵골 주민과 요리사의 정착된 주식 조리 맥락에 포함된 고기 커리.','서벵골')
for c,reg in [('IN','벵골·오디샤'),('BD','벵골'),('NP','마이틸·보지푸리')]:review(c,'WP5_ASX_032','Machher_jhol','해당 문화권의 밥과 먹는 생선 주메뉴이며 벵골·오디샤 가정 조리 설명. 지역 정착 맥락으로만 판정.',reg)
new('IN','Matar paneer','마타르파니르','Mattar_paneer',['paneer','peas','tomato sauce'],'북인도의 현대 식당식으로 밥·빵과 자주 제공하는 콩·치즈 주메뉴.','북인도')
review('IN','WP_D044','Aloo_gobi','인도 전역에서 매우 인기 있는 감자·콜리플라워 주메뉴.',level='explicit_common')
for s in R['sources']:
 if 'vietnam.travel' in s['url']:s.update({'sourcePurpose':'meal_usage_only','publisher':'Viet Nam National Authority of Tourism','sourceType':'official_tourism','reliabilityNoteKo':'본문 말미가 베트남 국가관광청 공식 웹사이트로 명시. 식사 이용 검증 또는 보류에만 사용; 재료·국가 귀속은 Wikipedia 유지.'})
save()
review('IN','WP_D041','Indian_regional_cuisines','타밀 지역의 인기 음식이며 아침·저녁 tiffin 및 두 번째 식사로 먹는 도사.','타밀나두')
review('IN','WP_D042','Indian_regional_cuisines','타밀 지역의 인기 음식이며 저녁 tiffin과 두 번째 식사에 포함되는 이들리.','타밀나두')
review('IN','WP5_ASX_027','Indian_regional_cuisines','시킴에서 네팔식 달바트가 인기 있는 중심 밥·콩 식사라고 명시.','시킴')
for name,ko,page,ings,why,reg in [('Ayam geprek','아얌게프렉','Ayam_geprek',['chicken','batter','sambal'],'전국 도시에서 인기인 바삭한 닭고기·밥 주메뉴.',''),('Ayam bakar','아얌바카르','Ayam_bakar',['chicken'],'자바·수마트라 등 지역별로 인기 있는 숯불 닭구이 주메뉴.','자바·수마트라'),('Ikan bakar','이칸바카르','Ikan_bakar',['fish'],'전국에서 매우 인기 있고 밥과 흔히 먹는 생선구이 주메뉴.',''),('Iga penyet','이가페녯','Iga_penyet',['beef ribs','sambal'],'수라바야에서 인기 후 전국 확산한 갈비·밥 식사.','수라바야·전국'),('Empal gepuk','엠팔게푹','Empal_gepuk',['beef'],'자바에서 인기 있고 밥과 제공하는 쇠고기 주메뉴.','자바'),('Ayam kecap','아얌케찹','Ayam_kecap',['chicken','sweet soy sauce'],'인도네시아에서 흔한 간장 닭고기 주메뉴.',''),('Mie celor','미쯜러','Mie_celor',['wheat noodles','coconut milk','shrimp'],'팔렘방의 여러 전문 식당이 대를 이어 제공하는 명물 면 식사.','팔렘방')]:new('ID',name,ko,page,ings,why,reg)
review('ID','WP_D1133','Papeda_(food)','동인도네시아 원주민의 중심 주식으로 명시된 사고죽 식사.','술라웨시·말루쿠·파푸아')
new('MY','Ayam kecap','아얌케찹','Ayam_kecap',['chicken','sweet soy sauce'],'말레이시아에서 흔히 제공하는 같은 이름의 간장 닭고기 주메뉴.')
for name,ko,ings,why,reg in [('Hakka mee','하카미',['noodles','ground meat'],'인기 호커 음식인 하카계 고기 국수.',''),('Penang Hokkien mee','페낭 호키엔미',['egg noodles','rice noodles','prawns',('pork broth','typical')],'페낭에서 흔하고 가장 유명한 지역 면 식사 중 하나.','페낭'),('Hokkien char mee','호키엔차미',['yellow noodles','dark soy sauce',('lardons','typical')],'클랑밸리에서 흔한 현지 발달 볶음면.','클랑밸리'),('Claypot chicken rice','클레이폿 치킨라이스',['rice','chicken'],'유명하고 흔한 닭고기 솥밥 식사로 명시.','이포·말레이시아'),('Chilli pan mee','칠리판미',['noodles','minced pork','egg','anchovies','chilli flakes'],'클랑밸리에서 인기 있는 국물을 곁들인 비빔면.','클랑밸리')]:new('MY',name,ko,'Malaysian_cuisine',ings,why,reg)
for name,ko,ings,why in [('Frog leg porridge','개구리다리죽',['frog legs','rice porridge'],'흔한 현지 요리 단락에서 따로 담은 솥죽과 함께 먹는 개구리 주메뉴.'),('Shredded chicken noodles','닭고기채국수',['noodles','chicken',('fish dumpling','typical')],'흔한 현지 음식으로 제시된 닭고기 면 식사.'),('Teochew porridge','테오추죽',['rice'],'현지 반찬을 골라 함께 먹는 흔한 테오추 죽 정식.'),('Vegetarian bee hoon','채식 비훈',['rice vermicelli',('vegetables','typical'),('beancurd','typical')],'흔한 음식 중 두부·채소 등을 선택해 얹는 비훈 식사.'),('Singapore fish head curry','싱가포르 생선머리커리',['red snapper head',('coconut milk','typical'),('tamarind juice','typical')],'싱가포르에서 발달한 다문화 대표 커리이며 밥·빵과 먹는 주메뉴.')]:new('SG',name,ko,'Singaporean_cuisine',ings,why)
save()
# Named noodle and chicken meals; popular regional use read on individual articles.
new('CN','Paomo','파오모','Paomo',['wheat flatbread',('lamb or beef','typical')],'시안·관중에서 흔하고 인기 있는 빵·고기 국물 식사.','시안·관중')
new('CN','Biangbiang noodles','뱡뱡면','Biangbiang_noodles',['noodles'],'시안 노동자들이 빠른 끼니로 먹던 지역 면 식사이며 현재 전국으로 알려짐.','시안')
new('CN','Knife-cut noodle soup','다오샤오면','Knife-cut_noodles',['flour','water','oil',('broth','typical')],'산시의 국물 면 식사이며 다퉁 방식이 가장 유명하다고 명시.','산시·다퉁')
new('CN','Wenchang chicken','원창지','Wenchang_chicken',['chicken'],'하이난 전역에 알려졌고 중국 본토에서도 인기라고 명시한 닭 주메뉴.','하이난')
review('CN','WP_D1105','Luosifen','류저우 노점·식당에 널리 정착했고 전국 가정식으로도 확산한 한 그릇 국수.','류저우·전국')
review('CN','WP_D656','Mala_xiang_guo','전국에서 인기 있고 밥·면과 먹는 주메뉴 또는 반찬. 주메뉴 역할로 한정.')
reject('CN','Hot dry noodles / Chongqing noodles','인기 설명은 확인했으나 확인 단락은 주로 아침 이용. 점심·저녁 이용을 별도 확인하지 못해 현재 추가하지 않음.')
reject('CN','Hui mian','국수 한 그릇 구성과 대중성은 있으나 원문이 반복적으로 snack으로 역할을 한정. 점심·저녁 맥락을 더 확인해야 함.','Huimian')
save()
for name,ko,page,ings,why,reg in [
 ('Indonesian sop buntut','솝분뚯','Sop_buntut',['oxtail','beef broth','potatoes','carrots'],'밥과 흔히 먹으며 전문점이 있는 인도네시아 꼬리곰탕 식사.',''),
 ('Tongseng','통셍','Tongseng',[('goat, mutton or beef','typical'),'sweet soy sauce','cabbage'],'중부 자바에서 흔하고 뜨거운 밥과 보통 제공하는 고기 주메뉴.','중부 자바'),
 ('Pallubasa','팔루바사','Pallubasa',[('beef or buffalo meat','typical'),'coconut milk','grated coconut'],'마카사르 노동자층에서 대중화되었고 밥과 먹는 고기 국물 식사.','마카사르'),
 ('Sop saudara','솝사우다라','Sop_saudara',[('beef or buffalo','typical'),'rice vermicelli',('cow lung','typical')],'마카사르의 정착된 전문점 국물 주메뉴이며 통상 밥·생선구이와 먹음.','마카사르'),
 ("Se'i",'세이',"Se%27i",[('pork or beef','typical')],'쿠팡에서 인기 있고 식당·와룽에서 쉽게 찾으며 밥과 먹는 훈제 고기.','쿠팡·티모르'),
 ('Semur','스무르','Semur_(Indonesian_stew)',['sweet soy sauce',('beef','typical')],'인도네시아 가정의 매일 식사로 명시된 스튜이며 밥·론통과 먹음.',''),
 ('Mie ayam','미아얌','Mie_ayam',['wheat noodles','chicken','soy sauce'],'전국 식당·와룽·주거지 이동 노점에서 인기인 닭고기 면 주메뉴.',''),
 ('Nasi tim','나시팀','Nasi_tim',['rice',('chicken','typical'),('mushrooms','typical'),('egg','typical')],'인도네시아 화교의 익숙한 위안식으로 알려진 뜨거운 찜밥 주메뉴.','인도네시아 화교'),
 ('Mie aceh','미아체','Mie_aceh',['noodles','curry spices',('meat or seafood','typical')],'아체에서 유래한 면 주식이며 현재 인도네시아 주요 도시 대부분에 전문 식당이 있음.','아체·전국'),
 ('Soto Lamongan','소토라몽안','Soto_(food)',['broth','prawn cracker powder'],'여러 대도시의 인기 노점 주메뉴로 명시된 소토 지역형.','라몽안·전국 도시'),
 ('Soto babat','소토바밧','Soto_(food)',['tripe','coconut milk','vermicelli'],'전국에서 흔하며 밥과 먹는 양곱창 소토 주메뉴.',''),
 ('Soto ceker','소토체케르','Soto_(food)',['chicken feet','rice noodles','broth'],'자카르타·발리·자바 주요 도시의 인기 노점 닭발 국수 식사.','자카르타·발리·자바')]:new('ID',name,ko,page,ings,why,reg)
review('ID','WP_D702','Sayur_lodeh','자바에 널리 알려진 채소·코코넛 국물 식사. 밥 또는 론통과 먹는 주메뉴 역할에 한정.','자바')
reject('ID','Coto Makassar / Nasi kuning','현지 인기·일상 이용은 확인했으나 현재 원문은 아침·축하연 맥락 중심. 일반 점심·저녁 식사 근거 추가 필요.')
reject('ID','Mie kocok / Konro','지역 정체성·구성과 주식 동반은 확인. 익숙한 현지 외식·가정 이용을 보여 주는 추가 근거 대기.')
save()
new('ID','Cap cai','차프차이','Cap_cai',['mixed vegetables',('oyster sauce','typical')],'전국에 알려진 인기 화교계 가정 채소 주메뉴. 고기·해산물 추가 가능하여 채식 적합 미확정.')
fid=new('ID','Ayam Taliwang','아얌탈리왕','Ayam_Taliwang',['chicken','shrimp paste','garlic','chilli'],'롬복 사삭 사람들이 즐겨 먹는 매운 닭구이 주메뉴.','롬복')
s=src('Indonesian_cuisine');rows['ID',fid]['usageEvidence']=[{'sourceId':s['id'],'url':s['url'],'paraphraseKo':'롬복 사삭 사람들이 즐기는 닭구이 식사로 명시.','shortQuote':'','evidenceType':'regional_familiar'}]
new('ID','Soto mie Bogor','소토미보고르','Soto_mie',['beef broth','noodles',('beef or cow trotters','typical')],'업무·주거 지역을 도는 수레에서 파는 인기 보고르 국수 식사.','보고르·자카르타')
for c in ['MY','SG']:new(c,'Mee soto ayam','미소토아얌','Soto_mie',['chicken broth','yellow noodles'],'조호르·싱가포르에서 인기 있는 닭육수 노란 면 식사.','조호르' if c=='MY' else '싱가포르')
save()
for name,ko,page,ings,why,reg in [
 ('Chicken inasal','치킨이나살','Chicken_inasal',['chicken','calamansi','coconut vinegar','annatto'],'비사야에 흔하며 바콜로드의 인기 닭구이·밥 식사.','비사야·바콜로드'),
 ('Kaldereta','칼데레타','Kaldereta',[('beef, chicken, pork or goat','typical'),'vegetables',('liver paste','typical')],'축제에도 먹지만 평소에도 먹는 일상 고기 스튜라고 명시.',''),
 ('Filipino menudo','필리핀 메누도','Menudo_(stew)',['pork','liver','tomato sauce','potatoes'],'주민 대상 저렴한 식당인 카린데리아의 가장 흔한 식사 메뉴 중 하나.',''),
 ('Tortang talong','토르탕탈롱','Tortang_talong',['eggplant','eggs'],'필리핀에서 인기 있는 점심이며 쌀밥과 먹는 가지 달걀 주메뉴.',''),
 ('Afritada','아프리타다','Afritada',['tomato sauce','carrots','potatoes',('chicken or pork','typical')],'밥 위에 제공하는 흔한 필리핀 식사라고 명시.',''),
 ('La Paz batchoy','라파즈바초이','Batchoy',['noodles','pork offal','pork cracklings',('chicken stock','typical'),('beef','typical')],'일로일로에서 가장 인기 있는 음식으로 발전한 시장·전문점 한 그릇 국수.','일로일로'),
 ('Pinakbet','피나크벳','Pinakbet',['vegetables',('fermented fish sauce','typical')],'일로카노의 주식이며 보통 쌀밥과 먹는 채소 주메뉴.','일로코스'),
 ('Lomi','로미','Lomi',['egg noodles','broth',('pork or chicken','typical')],'동부 바탕가스의 인기로 식당마다 조리법이 있는 두꺼운 국수 한 그릇.','동부 바탕가스'),
 ('Bistek tagalog','비스텍타갈로그','Bistek',['beef','soy sauce','calamansi','onion'],'타갈로그·서부 비사야에서 흔한 주식이며 밥 위에 먹음.','타갈로그·서부 비사야'),
 ('Pancit bihon guisado','판싯비혼기사도','Pancit',['rice vermicelli','soy sauce',('meat and vegetables','typical')],'일상 주식인 판싯의 가장 일반적인 의미로 쓰이는 볶음 쌀국수.','')]:new('PH',name,ko,page,ings,why,reg)
review('PH','WP5_ASX_011','Tinola','보통 흰밥과 함께 주메뉴로 제공하는 정착된 필리핀 닭국 식사.')
reject('PH','Arroz caldo','일상 위안식은 확인되지만 확인 단락의 주 이용은 아침. 점심·저녁 근거 추가 필요.','Arroz_caldo')
reject('PH','Mechado / Ginisang munggo / Bulalo / Pancit Malabon / Crispy pata / Lechon kawali','구성·주메뉴 역할은 확인했으나 읽은 개별 본문만으로 현지 일상·지역 친숙성 근거 충분하지 않아 추가 자료 대기.')
save()
for name,ko,page,ings,why,reg in [
 ('Bami mu daeng','바미무댕','List_of_Thai_dishes',['egg noodles','red roast pork'],'현재 태국에서 흔한 돼지구이 달걀국수 한 그릇.',''),
 ('Boat noodles','보트누들','Boat_noodles',['noodles','dark soy sauce',('meat and blood broth','typical')],'아유타야·랑싯·승전기념탑 주변에 식당군이 정착한 작은 그릇 국수. 한끼는 여러 그릇 주문 맥락.','태국 중부'),
 ('Mu kratha','무끄라타','Mu_kratha',['broth',('pork or other meats','typical'),('vegetables','typical')],'태국에서 대중화된 식탁 구이·전골 뷔페 식사 방식.',''),
 ('Chim chum','찜쭘','Chim_chum',['herbs','vermicelli',('chicken or pork','typical')],'태국에서 인기 있고 가정·식당에서 먹는 고기·채소·당면 냄비 식사.',''),
 ('Drunken noodles','팟키마오','Drunken_noodles',['rice noodles',('fish sauce','typical'),('meat or seafood','typical')],'태국 식당과 노점에서 널리 제공하는 볶음면 주식.','')]:new('TH',name,ko,page,ings,why,reg)
new('TH','Ping gai','핑까이','Kai_yang',['chicken'],'라오·태국에서 흔히 먹고 항상 구할 수 있는 노점 닭구이·찹쌀 식사.','라오·태국 문화권')
review('TH','WP_D689','Kaeng_tai_pla','팟탈룽의 유명한 음식으로 남부 여러 도시에 정착. 밥과 먹는 점심·저녁 커리.','태국 남부')
review('TH','WP_D1126','Kaeng_hang_le','북부의 매우 인기 있는 밥 동반 돼지 커리이며 치앙마이 여러 식당에서 제공. 축제용 외 외식 맥락.','태국 북부')
review('TH','WP_D691','Nam_ngiao','프래 이북 주민에게 매우 인기인 정착된 국수 식사. 연회에도 쓰인다고 구별.','프래 이북')
save()
# Final open-source follow-up: no further broad collection after this block.
review('BT','WP5_ASX_027','Bhutanese_cuisine','부탄 특히 남부에서 인기 있는 달바트의 밥·콩 중심 식사.','부탄 남부')
fid=new('BT','Puta','푸타','Bhutanese_cuisine',['buckwheat noodles'],'부탄의 메밀국수 정체성; 범탕 주민의 메밀 식사 이용은 별도 관광청 근거로 한정.','범탕')
usage('BT',fid,'https://bhutan.travel/experiences-foodanddrink','Bhutan Department of Tourism','범탕 주민이 즐기는 메밀 음식으로 푸타 국수를 직접 명명하며 지역 식사 맥락을 설명.','범탕')
s=src('https://bhutan.travel/experiences-foodanddrink');s['reliabilityNoteKo']='부탄 공식 여행 사이트의 Department of Tourism 표기 및 정부 관광·비자 서비스 연결을 확인. 현지 이용만 보강하고 음식 사실은 Wikipedia에 한정.'
fid=new('NP','Taas','타스','https://fr.wikipedia.org/wiki/Cuisine_n%C3%A9palaise',['goat meat',('puffed rice','typical')],'치트완 나라양가르에서 빠르게 대중화한 염소고기와 쌀 동반 식사.','치트완')
usage('NP',fid,'https://ntb.gov.np/en/local-cuisine','Nepal Tourism Board','치트완 지역 노변 식당의 식사 안내에서 타스를 지역에 가면 먹는 염소고기·쌀 요리로 설명.','치트완')
s=src('https://ntb.gov.np/en/local-cuisine');s['reliabilityNoteKo']='페이지 하단이 Nepal Tourism Board를 의회법에 의해 설립된 국가 관광 기관으로 명시. 용도는 지역 식사 이용에 한정.'
review('LK','WP_D1158','Hot_butter_cuttlefish','스리랑카 전역에서 즐기며 널리 판매. 밥과 다른 요리를 함께 먹는 주식 역할에 한정하고 전채·술안주 역할도 별도 인정.')
s=src('https://srilanka.travel/food');s.update({'sourcePurpose':'meal_usage_only','publisher':'Sri Lanka Tourism Promotion Bureau','sourceType':'official_tourism','reliabilityNoteKo':'하단 Sri Lanka Tourism Promotion Bureau 저작권과 SLTDA ICT 개발 표기 확인. 추가 후보 보류 판단에만 사용. 음식 정체성·재료에는 미사용.'})
reject('LK','Pittu / Lamprais','관광청은 pittu를 staple로 명명하지만 Wikipedia 개별 본문은 아침 이용 중심. Lamprais는 식사 정체성은 있으나 읽은 관광청 본문은 네덜란드계 유산만 설명하여 친숙성 미확정.','https://srilanka.travel/food')
reject('BT','Khurle / Jangbuli / Chogdan','관광청의 범탕 친숙성은 확인했으나 개별 Wikipedia 정체성·재료 연결을 이번에 완료하지 못함.','https://bhutan.travel/experiences-foodanddrink')
# Source languages reflect the original page, not English ingredient normalization.
for f in A['foods']:
 if f['nameEn']=='Taas':
  for ing in f['ingredients']:ing['derivedTranslation']=True
  for t in A['terms']:
   if t['id'] in {i['termId'] for i in f['ingredients']}:t['derivedTranslation']=True
# Helpers for explicit QA withdrawals. Original catalog records remain untouched.
def withdraw(c,fid,why,page,keep_new=True):
 r=rows.get((c,fid));p=PREV.get((c,fid))
 if r and fid in BYID and not (p and p['include']):
  R['reviews'].remove(r);del rows[c,fid]
  R['countryAssociationAdditions'][:]=[x for x in R['countryAssociationAdditions'] if not(x['country']==c and x['foodId']==fid)]
 else:
  if r:
   r.update({'include':False,'tier':'usage_unverified','mealRoles':[],'reasonKo':why,'mealRoleBasisKo':why,'familiarityBasisKo':why,'popularityEvidenceLevel':'insufficient_for_inclusion'})
   s=src(page);r['usageEvidence']=[{'sourceId':s['id'],'url':s['url'],'paraphraseKo':why,'shortQuote':'','evidenceType':'regional_familiar' if r.get('region') else 'contextual_common'}]
  else:review(c,fid,page,why,include=False)
 name=next((f['nameEn'] for f in BASE+A['foods'] if f['id']==fid),fid);reject(c,name,why,page)
withdraw('KR','WP5_AS_019','현재 돼지불고기 원문도 고추장·고춧가루 돼지고기여서 제육볶음과 범위가 겹침. 간장식과 별도라고 확인하지 못해 기본 한끼는 제육볶음 한 행만 유지. 음식 원본은 보존.','Korean_barbecue')
reject('KR','Beef galbi-gui / Galbisal-gui / Deungsim-gui / Chadolbaegi-gui 재검수','거절 아님: 양념 소갈비, 무양념 뼈 없는 갈비살, 등심, 얇은 차돌박이는 원문이 구이 메뉴로 구별. 갈빗살·등심은 인기 선택, 차돌은 삼겹살과 이용 비교가 있어 별도 주문 선택지로 유지.','Korean_barbecue')
withdraw('IN','WP_D044','Aloo gobi의 근거가 Dhokla ID에 연결된 작성 오류를 제거. 실제 Aloo gobi WP_D263은 이미 포함되어 있으며 Dhokla의 점심·저녁 친숙성은 이 자료로 판정하지 않음.','Aloo_gobi')
withdraw('ID','WP_D1146','기존 Mamak식 sup kambing과 인도네시아 일반 sup kambing의 조리 범위 동일성을 확인하지 못함. 국가 간 재료 전파를 막기 위해 이번 승격과 국가 연결을 철회.','Indonesian_cuisine')
withdraw('NP','WP5_ASX_032','네팔 마이틸·보지푸리의 정체성 연관은 있으나 일상 가정식 문장은 벵골·오디샤 범위. 이를 네팔의 친숙성으로 자동 전파하지 않고 이번 승격을 철회.','Machher_jhol')
withdraw('PH','WP5_ASX_011','밥과 먹는 주메뉴 역할은 확인했지만 읽은 개별 본문만으로 현지 친숙성·일상 외식 근거를 충분히 확보하지 못해 기존 보류 유지.','Tinola')
for fid in ['WP7_AS_022','WP7_AS_024','WP7_AS_027']:
 withdraw('JP',fid,'지역 식사 정체성과 구성은 확인. 지역 목록에 등장한 사실 외 현재 주민 친숙성·외식·가정 이용 근거가 부족하여 기본 한끼는 보류.','Japanese_regional_cuisine')
# Remove a paraphrase not supported by the page (multiple bowls claim).
r=rows['TH','WP7_AS_215'];why='아유타야·랑싯·방콕 승전기념탑 주변에 식당이 정착한 국수 요리. 작은 그릇 제공을 명시하므로 한 그릇의 양이 한 끼라는 의미는 아님.'
r.update({'reasonKo':why,'mealRoleBasisKo':'국수·고기·국물의 식당 주메뉴 맥락. 작은 그릇 크기와 식사량은 구별.','familiarityBasisKo':'중부의 명명된 지역에 정착한 전문 식당 맥락.'});r['usageEvidence'][0]['paraphraseKo']=why
f=next(x for x in A['foods'] if x['id']=='WP7_AS_131');f['sourceUrls'].append(src('Kai_yang')['url'])
# Strengthen existing selections using the directly re-read named pages.
for fid,page,why,reg in [('WP7_AS_036','Korokke','전국 슈퍼·편의점에서 찾는 저렴하고 친숙한 고로케. 도시락·밥·미소국을 동반하는 식사 역할로 한정.',''),('WP7_AS_039','Champon','오늘날 나가사키의 인기 명물이며 저렴하고 든든한 식사로 발달한 국물면.','나가사키'),('WP7_AS_040','Karaage','가정에서 대중화되고 전국에서 파는 닭 가라아게. 밥·채 썬 양배추를 동반하는 식사 역할로 한정.','')]:
 s=src(page);r=rows['JP',fid];r['usageEvidence']=[{'sourceId':s['id'],'url':s['url'],'paraphraseKo':why,'shortQuote':'','evidenceType':'regional_familiar' if reg else 'contextual_common'}];r.update({'reasonKo':why,'mealRoleBasisKo':why,'familiarityBasisKo':why,'region':reg,'countryLocality':reg or 'JP'})
# Named recipe families only; no ingredient or dietary finding inheritance.
def family(anchor,child,page,why):
 s=src(page);rid=f'AS7_R{len(R["familyRelationships"])+1:03}'
 f=next(f for f in A['foods'] if f['id']==child);f['familyId']=anchor;f['relationshipIds'].append(rid)
 R['familyRelationships'].append({'id':rid,'type':'regional_variant','foodIds':[anchor,child],'familyId':anchor,'sourceId':s['id'],'sourceUrls':[s['url']],'basisKo':why+' 계열의 대표 ID일 뿐 재료·식이 판정은 상속하지 않음.','inheritDietFindings':False})
for child in ['WP7_AS_025','WP7_AS_028','WP7_AS_029','WP7_AS_031']:family('WP5_AS_026',child,'Udon','우동 문서가 가케·기쓰네·사누키·기시멘·미소니코미를 같은 우동 조리 계열의 명명된 형태로 구별. 가케 ID를 기존 대표로 사용하며 자식 조리법이라는 뜻은 아님.')
family('WP5_AS_027','WP7_AS_018','Japanese_regional_cuisine','완코소바는 소바를 작은 그릇에 반복 제공하는 모리오카 명명 식사.')
family('WP5_AS_028','WP7_AS_026','Japanese_regional_cuisine','데미카쓰동은 데미글라스 소스를 쓰는 오카야마 카쓰동 명물.')
family('WP_D010','WP7_AS_030','Nagoya_cuisine','미소카쓰는 된장 소스를 쓰는 돈가스의 나고야 형태.')
for child in ['WP7_AS_077','WP7_AS_080','WP7_AS_197','WP7_AS_198','WP7_AS_199','WP7_AS_202','WP7_AS_203']:family('WP_D035',child,'Soto_(food)' if child not in ['WP7_AS_202','WP7_AS_203'] else 'Soto_mie','소토 문서의 지역형·명명 구성 변형이며 각 음식의 육수·고기 범위는 독립 유지.')
family('WP7_AS_169','WP7_AS_201','Ayam_Taliwang','원문이 아얌탈리왕을 ayam bakar 닭구이로 직접 명명.')
family('WP7_AS_091','WP7_AS_204','Chicken_inasal','원문이 치킨이나살을 레촌마녹의 비사야 변형으로 직접 명명.')
family('WP5_AS_016','WP7_AS_050','Haejang-guk','해장국 문서가 양양·속초의 홍합 해장국 섭국을 지역형으로 설명.')
# Hoe-deopbap has no existing generic catalog record; keep the sole named variant as its representative.
reject('KR','Gajami hoe-deopbap 계열 감사','거절 아님: 원문은 회덮밥의 가자미 변형이라고 명시. 기존 앱에 일반 회덮밥 ID가 없어 단일 현존 가자미 ID를 계열 대표로 유지하며 일반 비빔밥과 임의 통합하지 않음.','Hoe-deopbap')
save()
# Same standard for countries with small pools: a main-dish table alone is insufficient.
for fid in ['WP7_AS_007','WP7_AS_008','WP7_AS_012']:withdraw('JO',fid,'요르단 주메뉴 목록은 정체성과 식사 역할만 확인. 해당 이름의 현재 친숙성·지역 외식·가정 이용 근거를 별도로 확보하지 못해 한끼 기본 후보 보류.','Jordanian_cuisine')
withdraw('JO','WP7_AS_010','북부 이르비드의 정착된 음식이지만 개별 본문 이용 설명은 축하·가족행사·축제 중심. 평소 점심·저녁이나 현재 지역 외식 근거 추가 필요.','Makmoura')
for fid,page,why in [('WP7_AS_006','Galayet_bandora','요르단에서 특히 인기인 토마토 요리이며 점심·저녁 주메뉴, 빵·밥 동반 및 식당·간편 한 냄비 식사로 설명.'),('WP7_AS_011','Mansaf','레반트의 인기 식사이자 요르단 점심·가족 단위 조리·현대 소량 외식이 확인됨. 행사 이용도 있지만 그 용도만으로 한정되지 않음.'),('WP_D094','Mujaddara','레반트·아랍권에서 인기인 렌틸 쌀 주메뉴. 요르단 연결은 별도 요르단 요리 본문의 같은 구성을 대조함.')]:
 r=rows['JO',fid];s=src(page);r['usageEvidence'].append({'sourceId':s['id'],'url':s['url'],'paraphraseKo':why,'shortQuote':'','evidenceType':'regional_familiar'});r.update({'reasonKo':why,'mealRoleBasisKo':why,'familiarityBasisKo':why})
for fid in ['WP_D815','WP7_AS_009']:
 r=rows['JO',fid];r['familiarityBasisKo']='요르단 요리 도입부가 속 채운 채소를 흔한 식사 방식으로 명시하고 주메뉴 표가 해당 채소말이의 구성·동반식을 명명.'
# Exact explicit core terms only. No keyword classifier, recipe-name inheritance, TRUE, or OR inference.
land={'pork','ground pork','minced pork','pork belly','pork ribs','pork cutlet','red roast pork','pork blood','pork offal','pork cracklings','beef','beef brisket','beef ribs','beef tenderloin','beef broth','oxtail','chicken','chicken feet','chicken giblets','chicken broth','duck','duck blood','lamb','lamb ribs','minced lamb','goat meat','turkey','chicken curry'}
porcine={'pork','ground pork','minced pork','pork belly','pork ribs','pork cutlet','red roast pork','pork blood','pork offal','pork cracklings'}
bovine={'beef','beef brisket','beef ribs','beef tenderloin','beef broth','oxtail'}
sea={'fish','catfish','blackmouth angler','raw sole','salmon','hilsa fish','mackerel','Bombay duck fish','eel','red snapper head','anchovies','salted fish','smoked fish','crab','mud crab','shrimp','prawns','clams','oysters','mussels','squid','fish balls','fishcake'}
unknown_animal={'meat','ground meat','minced meat','meat broth','meatballs','offal','intestines','tripe','liver','short ribs','frog legs','seafood','fish sauce','shrimp paste'}
egg={'egg','eggs','salted duck egg','egg noodles'};dairy={'butter','ghee','paneer','yogurt','jameed'};allium={'garlic','onion','onions','scallions'}
for f in A['foods']:
 neg={};un=[]
 for i in f['ingredients']:
  x=i['raw']
  if i['presence']!='core':continue
  opts=[]
  if ' or ' in x or '/' in x:
   un.append({'optionId':'E001','ingredientIds':[i['id']],'reasonKo':'OR·복수 대안 구성은 단일 확정 재료로 바꾸지 않음. 별도 변형 판정 대기.'});continue
  if x in land|sea|unknown_animal:opts+=['E001','E002','E003','E004']
  if x in land:opts+=['E005']
  if x in porcine:opts+=['P001']
  if x in bovine:opts+=['P002']
  if x in sea:opts+=['P003']
  if x in egg:opts+=['E001','E003']
  if x=='salmon roe':opts+=['E001']
  if x in {'fish sauce','shrimp paste'}:un.append({'optionId':'P003','ingredientIds':[i['id']],'reasonKo':'복합 발효 소스·페이스트의 가공 구성과 fish flesh 참조 범위 연결은 미확정. 이 단계에서는 해산물 제외 확정 finding을 만들지 않음.'})
  if x in dairy:opts+=['E001','E004']
  if x in allium:opts+=['P008']
  if x in unknown_animal:un.append({'optionId':'E005','ingredientIds':[i['id']],'reasonKo':'동물성 몸체는 명시되지만 육상 동물종을 확정하지 않아 페스코 제외를 추론하지 않음.'})
  for opt in opts:neg.setdefault(opt,[]).append(i['id'])
 f['negativeFindings']=[{'optionId':opt,'ingredientIds':ids,'reasonKo':'원문에 명시한 core 재료와 앱의 고정 원료 제외 범위 충돌. 완전한 레시피·업소 적합성 또는 인증 판정은 아님.'} for opt,ids in neg.items()]
 f['unresolvedNegativeFindings']=un
R['dietaryAudit']={'scope':'앱 지원 9개 원료 제외 조건 E001~E005,P001~P003,P008','basis':'정확히 열거한 Wikipedia core 재료만. typical/optional/OR는 확정 충돌에 미사용. 미상 동물종 E005 보류.','unsupportedConditions':'알레르기·할랄·코셔·기타 개인 매개변수·양·업소 적합은 UNKNOWN 유지','positiveFindings':0,'newFoodNegativeFindingCount':sum(len(f['negativeFindings']) for f in A['foods'])}
save()
# Fish flesh composition is directly documented, without propagating other recipe components.
for f in A['foods']:
 for i in f['ingredients']:
  if i['presence']=='core' and i['raw'] in {'fish balls','fishcake'}:
   u=src('Fish_ball' if i['raw']=='fish balls' else 'Fishcake')['url']
   if u not in i['sourceUrls']:i['sourceUrls'].append(u)
   i['compositionBasisKo']='정의 본문이 다진 생선살·어육 성분을 명시. 다른 전분·달걀 등의 일반 변형은 상속하지 않음.'
R['dietaryAudit']['sourceChecksKo']='Chicken curry와 egg noodles는 해당 음식 원문에 명시. fishcake/fish balls는 개별 Wikipedia 정의의 어육을 추가 대조. fish sauce/shrimp paste의 P003는 unresolved. P008 참조 범위는 통합기 REF2_044.'
f=next(x for x in A['foods'] if x['id']=='WP7_AS_065');f['sourceUrls'].append(src('Lao_cuisine')['url'])
# Requested final Korean held-candidate check; no new identity or speculative promotion.
reject('KR','WP5_AS_013 Dak-bokkeum-tang','이번에 확보한 출처 중 이 기존 음식의 명시 일상 점심·저녁 이용을 추가로 확인한 근거가 없어 기존 보류 유지. 실제 비인기라는 판단이 아님.')
reject('KR','WP5_AS_017 Mandu-guk','이미 읽은 본문은 이름·구성과 전통 이용 중심. 현재 국내 일상 외식·점심·저녁 친숙성 추가 확인이 필요하여 기존 보류 유지.','Mandu-guk')
reject('KR','WP5_AS_020 Moksal-gui','읽은 Korean barbecue 본문은 목살을 무양념 돼지고기 구이 표에 명명하나 해당 부위의 현지 인기·일상 선택은 직접 설명하지 않음. 일반 구이 인기만으로 승격하지 않고 기존 보류 유지.','Korean_barbecue')
considered['KR'].update(['WP5_AS_013','WP5_AS_017','WP5_AS_020'])
save()
from asia_finalize import finalize
finalize(R,A,BASE,PREV,OUT,src)
