"""Build the manually reviewed fourth-wave Europe/West Asia research delta.
Only brief paraphrases and structured observations are retained, not article text.
"""
import json, re, unicodedata
from pathlib import Path
from collections import Counter
from urllib.parse import quote, unquote

OUT=Path(__file__).parent
ROOT=OUT.parent.parent
BASE=json.loads((ROOT/'research_notes/위키백과 음식 3차 다양성 확장/food_catalog.json').read_text())
AUDIT=json.loads((ROOT/'research_notes/위키백과 음식 정확성 재검토/audit_catalog.json').read_text())
NAMES={'IT':'이탈리아','FR':'프랑스','ES':'스페인','PT':'포르투갈','DE':'독일','GR':'그리스','PL':'폴란드','UA':'우크라이나','TR':'튀르키예','GE':'조지아','LB':'레바논','IR':'이란'}
SOURCES={}
def source(key,title,language='en',revision=None):
    url='https://'+language+'.wikipedia.org/wiki/'+quote(title.replace(' ','_'),safe="()'_")
    SOURCES[key]={'title':title,'url':url,'language':language,'revision_id':revision}
for key,title in [('IT','Italian cuisine'),('FR','French cuisine'),('FL','List of French dishes'),('ES','Spanish cuisine'),('PT','Portuguese cuisine'),('PLIST','List of Portuguese dishes'),('DE','German cuisine'),('DL','List of German dishes'),('GR','Greek cuisine'),('PL','Polish cuisine'),('UA','Ukrainian cuisine'),('TR','Turkish cuisine'),('GE','Georgian cuisine'),('LB','Lebanese cuisine'),('IR','Iranian cuisine')]: source(key,title)
source('piperade','Piperade',revision='1367396971')
source('ficelle','Ficelle picarde',revision='1324749971')
source('flamiche','Flamiche')
source('baeckeoffe','Baeckeoffe')
source('empadao','Empadão',revision='1292882362')
source('milho','Milho frito',revision='1355677990')
source('clams','Amêijoas à Bulhão Pato',revision='1369470758')
source('cebolada','Cebolada',revision='1329358274')
source('xerem','Xerém (culinária)','pt')
source('bolo','Bolo de arroz',revision='1365988722')
source('knish','Knish',revision='1378024230')
source('kulish','Куліш (страва)','uk')
source('teteria','Тетеря (страва)','uk','44848954')
source('palianytsia','Palianytsia')
source('pa','Pa amb tomàquet')
source('muhammara','Muhammara')

rows=[]
def add(cc,name,ko,src,loc,desc,cats,core='',typ='',opt='',scope=None,local=None):
    r=dict(cc=cc,name=name,ko=ko,src=src,loc=loc,desc=desc,cats=cats.split(','),core=core,typ=typ,opt=opt,scope=scope,local=local,choices=[],relations=[])
    rows.append(r); return r

# IT: explicit named regional preparations, not pasta-shape-only entries.
add('IT','Virtù','비르투','IT','Regional cuisines > Abruzzo and Molise, L433','테라모 지역의 콩류·채소·돼지고기 수프.','soup,legumes,vegetables','legumes~콩류;vegetables~채소;pork meat~돼지고기')
add('IT','Mazzarelle','마차렐레','IT','Regional cuisines > Abruzzo and Molise, L433','양 창자에 마늘·마조람·상추·향신료를 채운 테라모 음식.','meat,stuffed dish','lamb intestines~양 창자;garlic~마늘;marjoram~마조람;lettuce~상추;spices~향신료')
add('IT','Cozze allo zafferano','코체 알로 차페라노','IT','Regional cuisines > Abruzzo and Molise, L434','아브루초의 사프란 소스를 곁들인 홍합 조리.','molluscs','mussels~홍합;parsley~파슬리;onion~양파;bay leaf~월계수잎;white wine~화이트 와인;olive oil~올리브유;saffron sauce~사프란 소스')
add('IT','Rustico (Salento pastry)','루스티코 살렌토 페이스트리','IT','Regional cuisines > Apulia, L456','레체·살렌토의 토마토·베샤멜·모차렐라 퍼프 페이스트리.','pastry,snack','puff pastry~퍼프 페이스트리;tomato~토마토;bechamel~베샤멜;mozzarella cheese~모차렐라 치즈')
add('IT','Pasta con i peperoni cruschi','파스타 콘 이 페페로니 크루스키','IT','Regional cuisines > Basilicata, L463–470','바실리카타에서 말려 바삭해진 고추와 빵가루를 곁들이는 파스타.','pasta,vegetables','pasta~파스타;dried crunchy pepper~말린 바삭한 고추;breadcrumbs~빵가루')
add('IT','Ciaudedda','차우데다','IT','Regional cuisines > Basilicata, L470','아티초크·감자·잠두·판체타로 만든 바실리카타 스튜.','stew,vegetables,legumes','artichokes~아티초크;potatoes~감자;broad beans~잠두;pancetta~판체타')
add('IT','Cassoeula','카쇠울라','IT','Regional cuisines > Lombardy, L570','롬바르디아의 겨울철 양배추·돼지고기 요리.','stew,meat,vegetables','cabbage~양배추;pork~돼지고기')
add('IT','Pizzoccheri (Valtellina prepared dish)','피초케리 발텔리나 조리형','IT','Regional cuisines > Lombardy, L570','메밀·밀 파스타를 채소·감자와 익히고 카세라 치즈를 층으로 넣는 구성.','pasta,vegetables','buckwheat flour~메밀가루;wheat flour~밀가루;greens~녹색 채소;potatoes~감자;Valtellina Casera cheese~발텔리나 카세라 치즈',scope='Lombardy 문단의 80% 메밀가루·20% 밀가루 리본 파스타에 채소·감자·카세라 치즈를 조리한 형태. 생 파스타 모양 전체와 구별.')
add('IT',"Olive all'ascolana",'올리베 알라스콜라나','IT','Regional cuisines > Marche, L577–580','아스콜리의 올리브에 다진 고기·달걀·파르미자노를 채워 튀긴 음식.','appetizer,stuffed dish','olives~올리브;minced meats~다진 고기;egg~달걀;Parmigiano Reggiano cheese~파르미자노 레자노 치즈')
add('IT','Panettone','파네토네','IT','Regional cuisines > Lombardy, L572','건포도와 설탕절임 시트론·오렌지를 넣은 롬바르디아의 달콤한 빵.','bread,dessert','sweet bread~달콤한 빵;raisins~건포도;candied citron~설탕절임 시트론;candied orange~설탕절임 오렌지')

# FR: substantive regional rows supplemented with individual articles.
add('FR','Piperade','피페라드','piperade','Infobox and lead L121–128','가스코뉴·바스크의 양파·피망·토마토 볶음.','vegetables,side dish','onion~양파;green peppers~녹색 고추;tomatoes~토마토;Espelette pepper~에스플레트 고추',typ='egg~달걀;garlic~마늘;ham~햄')
add('FR','Ficelle picarde','피셀 피카르드','ficelle','Lead L108–110','피카르디의 크레프에 햄·샬롯 뒤셀을 넣고 크림·치즈로 굽는 음식.','pancake,stuffed dish','crêpe~크레프;ham~햄;shallot duxelles~샬롯 뒤셀;cream~크림;cheese~치즈')
add('FR','Flamiche (modern leek tart)','플라미슈 현대 리크 타르트','flamiche','Infobox/lead L115–128; Modern version L141–144','현대 프랑스 플라미슈의 리크·크림 타르트 구성.','pie,vegetables','leeks~리크;cream~크림',scope='현대 리크 타르트. 역사적 치즈형과 작가별 반죽 선택을 하나의 배합으로 합치지 않음.')
add('FR','Baeckeoffe','베커오프','baeckeoffe','Infobox/lead L118–128','알자스에서 감자·양파와 양·소·돼지고기를 와인에 재워 익히는 캐서롤.','stew,meat','potatoes~감자;onions~양파;mutton~다 자란 양고기;beef~소고기;pork~돼지고기;white wine~화이트 와인;juniper berries~주니퍼 열매',typ='leeks~리크;thyme~타임;parsley~파슬리;garlic~마늘;carrots~당근;marjoram~마조람')
add('FR','Cacasse à cul nu','카카스 아 퀼 뉘','FL','Ardennes L188–192','아르덴의 더치오븐 감자·양파 요리로 베이컨이나 소시지가 자주 추가된다.','vegetables,stew','potatoes~감자;onions~양파',typ='bacon~베이컨;sausage~소시지')['choices']=[('bacon','sausage','optional_addition')]
add('FR','Choucroute garnie','슈크루트 가르니','FL','Alsace L210–217','알자스의 사우어크라우트에 소시지·소금절임 돼지고기·감자를 더한 음식.','meat,vegetables','sauerkraut~사우어크라우트;sausages~소시지;salt pork~소금절임 돼지고기;potatoes~감자')
add('FR','Moules à la crème Normande','물 아 라 크렘 노르망드','FL','Normandy L226–230','화이트 와인·노르망디 사과주·마늘·크림으로 조리한 홍합.','molluscs','mussels~홍합;white wine~화이트 와인;Normandy cider~노르망디 사과주;garlic~마늘;cream~크림')
add('FR','Gratin de blettes','그라탱 드 블레트','FL','Loire Valley/Central France L267–273','중부 프랑스 항목에 기재된 근대 그라탱.','vegetables,baked dish','spinach beet~근대',scope='음식별 행의 spinach beet gratin만 채택. 소스·치즈·우유·달걀은 원문에 없어 추정하지 않음.')

# ES: named foods with composition, avoiding regional list-only names.
add('ES','Puchero canario','푸체로 카나리오','ES','Canary Islands L323–325','카나리아제도의 고기·채소·병아리콩 스튜.','stew,legumes,vegetables','meats~고기류;vegetables~채소;chickpeas~병아리콩')
add('ES','Truchas (Canarian pastries)','트루차스 카나리아 페이스트리','ES','Canary Islands L331–332','카나리아제도의 고구마 또는 호박 속 페이스트리.','pastry,dessert','pastry~페이스트리',opt='sweet potato~고구마;pumpkin~호박')['choices']=[('sweet potato','pumpkin','one_required')]
add('ES','Príncipe Alberto','프린시페 알베르토','ES','Canary Islands L332','카나리아제도의 아몬드·커피·초콜릿을 쓰는 무스형 디저트.','dessert','almonds~아몬드;coffee~커피;chocolate~초콜릿')
add('ES','Cocido montañés','코시도 몬타녜스','ES','Cantabria L339–342','칸타브리아의 흰콩·콜라드·돼지고기 가공품 스튜.','stew,legumes,vegetables','white beans~흰콩;collard greens~콜라드 잎;pork products~돼지고기 가공품',scope='L341의 명시된 흰콩·콜라드·돼지고기 가공품 구성. L342의 cabbage 일반 표현은 별도 필수 채소로 누적하지 않음.')
add('ES','Cachuela','카추엘라','ES','Extremadura L380–382','엑스트레마두라의 파프리카·마늘로 맛낸 돼지 간 파테.','meat,spread','pork liver~돼지 간;paprika~파프리카;garlic~마늘;spices~향신료')
add('ES','Lacón con grelos','라콘 콘 그렐로스','ES','Galicia L398–401','갈리시아의 절인 돼지 어깨살·순무잎·초리소·감자 음식.','meat,vegetables','cured pork shoulder~절인 돼지 어깨살;turnip greens~순무잎;chorizo~초리소;potatoes~감자')
add('ES','Bocadillo de calamares','보카디요 데 칼라마레스','ES','Madrid L416–418','마드리드의 튀긴 오징어 링을 바게트에 넣은 샌드위치.','sandwich,molluscs','fried squid rings~튀긴 오징어 링;baguette~바게트')
add('ES','Pa amb tomàquet','파 암 토마케트','pa','Infobox/lead L129–144; Spain context L159','빵에 신선한 토마토를 문질러 바르고 올리브유·소금을 더하는 음식.','bread,breakfast,side dish','bread~빵;fresh tomato~신선한 토마토;olive oil~올리브유;salt~소금',opt='garlic~마늘')

# PT: partial forms; no extrapolation from broad ingredient lists.
add('PT','Caldo à Lavrador','칼두 아 라브라도르','PT','Vegetables and starches L267–268','양배추·팥류·감자·프로슈토 조각·밀가루를 넣은 포르투갈 수프.','soup,legumes,vegetables','cabbage~양배추;red beans~붉은콩;potatoes~감자;prosciutto chunks~프로슈토 조각;wheat flour~밀가루')
add('PT','Empadão (ground meat and mashed potato form)','엠파다웅 다진 고기·으깬 감자형','empadao','Lead L109–113','포르투갈 엠파다웅 중 전통적으로 쓰이는 다진 고기·으깬 감자 오븐 조리형.','baked dish,meat','ground meat~다진 고기;mashed potatoes~으깬 감자',typ='onion~양파;garlic~마늘',scope='L110이 전통적으로 많이 쓰인다고 명시한 ground meat–mashed potatoes형. 다른 생선·쌀·빵·파스타형을 필수로 합치지 않음.')
add('PT','Milho frito','밀류 프리투','milho','Infobox/lead L106–112','마데이라의 옥수수가루·잎채소 반죽을 식혀 큐브로 잘라 튀긴 곁들임.','grain,vegetables,side dish','cornmeal~옥수수가루;water~물;garlic~마늘;lard~라드;olive oil~올리브유',opt='collard greens~콜라드 잎;kale~케일')['choices']=[('collard greens','kale','one_required')]
add('PT','Amêijoas à Bulhão Pato','아메이주아스 아 불량 파투','clams','Infobox/lead L105–120','올리브유·마늘·고수 소스로 조리하는 포르투갈 조개 음식.','molluscs,appetizer','clams~조개;olive oil~올리브유;garlic~마늘;fresh coriander~신선한 고수',typ='white wine~화이트 와인;lemon juice~레몬즙;crusty bread~겉이 단단한 빵')['choices']=[('white wine','lemon juice','typical_addition')]
add('PT','Cebolada','세볼라다','cebolada','Lead L109–114','양파를 주원료로 한 포르투갈 스튜·소스·페이스트.','vegetables,side dish','onion~양파',scope='양파 스튜/소스의 기재 범위. 뒤에 서술한 소고기·참치 음식의 재료를 이 기본 구성으로 복사하지 않음.')
add('PT','Bifes de cebolada','비프스 드 세볼라다','cebolada','Dishes with cebolada L119–120','세볼라다를 얹은 얇은 소고기 스테이크에 와인·식초·버터를 쓰는 음식.','meat','beef steak~소고기 스테이크;cebolada~세볼라다;white wine~화이트 와인;vinegar~식초;butter~버터')
add('PT','Xerém (Algarve porridge)','셰렝 알가르브 죽','xerem','Lead L125–126; Portugal L151–158','알가르브의 옥수수가루 죽. 올량에서 조개·베이컨·햄·초리소를 자주 넣는다.','porridge,grain','corn flour~옥수수가루',typ='clams~조개;bacon~베이컨;presunto~프레준투;chouriço~쇼리수',scope='Portugal/Algarve 문단의 죽만. Brazil의 canjiquinha 및 Cape Verde 구성을 섞지 않음.',local=('Xerém','pt'))


# DE: substantive dish-specific table rows, without mapping historical East Prussia.
add('DE','Fischbrötchen','피시브뢰트헨','DL','Savory dishes table L137','북부 독일의 생선·양파 샌드위치. 생선은 절이거나 튀긴 형태가 가능하다.','sandwich,fish','fish~생선;onions~양파',scope='식별된 북부 독일 샌드위치 행. 빵의 밀·달걀 등 미기재 성분은 추론하지 않음.')
add('DE','Pfefferpotthast','페퍼포트하스트','DL','Savory dishes table L151','베스트팔렌의 후추를 친 소고기 스튜.','stew,meat','beef~소고기;pepper~후추')
add('DE','Obatzda','오바츠다','DL','Bavaria table L214','바이에른에서 숙성 연성치즈와 버터를 섞은 음식.','cheese,spread','aged soft cheese~숙성 연성치즈;butter~버터',typ='Camembert~카망베르',scope='숙성 연성치즈 2/3·버터 1/3 설명. 카망베르는 통상 예이고 Romadur 등 대체 가능하므로 별도 필수로 두지 않음.')
add('DE','Pinkel mit Grünkohl','핑켈 미트 그륀콜','DL','Bremen and Lower Saxony table L258','천천히 익힌 케일을 핑켈 소시지와 내는 북부 독일 음식.','vegetables,sausage','kale~케일;Pinkel sausage~핑켈 소시지')
add('DE','Steckrübeneintopf','슈테크뤼벤아인토프','DL','Bremen and Lower Saxony table L265','루타바가·당근·감자를 쓰는 스튜.','stew,vegetables','rutabagas~루타바가;carrots~당근;potatoes~감자')
add('DE','Dibbelabbes','디벨라베스','DL','Saarland table L400','자르란트에서 간 생감자·베이컨·리크를 냄비에 굽는 음식.','baked dish,vegetables','raw grated potatoes~간 생감자;bacon~베이컨;leeks~리크',typ='apple sauce~사과 소스')
add('DE','Geheirate','게하이라테','DL','Saarland table L402','달걀 국수 덤플링과 감자를 함께 익히는 자르란트 음식.','dumpling,vegetables','egg noodle dumplings~달걀 국수 덤플링;potatoes~감자',typ='creamy bacon sauce~크림성 베이컨 소스;rendered diced bacon~기름을 낸 베이컨 조각')['choices']=[('creamy bacon sauce','rendered diced bacon','typical_addition')]
add('DE','Leipziger Allerlei','라이프치거 알러라이','DL','Saxony table L411','작은 당근·완두콩·흰 아스파라거스·곰보버섯을 쓰는 작센 채소 곁들임.','vegetables,fungi,side dish','peas~완두콩;baby carrots~어린 당근;white asparagus~흰 아스파라거스;morels~곰보버섯',opt='broccoli~브로콜리;cauliflower~콜리플라워;green beans~껍질콩;corn~옥수수;small prawns~작은 새우')

# GR: breakfast, sides, soups; categories are not suitability claims.
add('GR','Sfougato','스푸가토','GR','Appetizers L269','그리스의 달걀·주키니·파·딜·치즈를 굽는 오믈렛.','egg,vegetables,breakfast','eggs~달걀;grated zucchini~간 주키니;scallions~파;dill~딜',opt='feta cheese~페타 치즈;kefalotyri~케팔로티리;other cheese~기타 치즈')['choices']=[('feta cheese','kefalotyri','other cheese','one_required')]
add('GR','Ofti potato','오프티 포테이토','GR','Appetizers L272','굵은소금·오레가노·올리브유로 구운 감자 음식.','vegetables,side dish','potato~감자;coarse salt~굵은소금;dried oregano~말린 오레가노;olive oil~올리브유',typ='olives~올리브;dried onion~말린 양파;lemon~레몬')
add('GR','Staka me ayga','스타카 메 아브가','GR','Appetizers L274','크레타의 달걀과 가루를 섞은 버터성 크림 스타카 음식.','egg,breakfast','eggs~달걀;staka~스타카;flour~가루',scope='수란 또는 프라이 달걀과 staka. flour는 staka에 포함됨이 명시된 하위 성분이며 곡물종은 미상.')
add('GR','Skordopsomo','스코르돕소모','GR','Appetizers L277','빵·올리브유·마늘과 허브를 쓰는 그리스 마늘빵.','bread,side dish','sliced bread~얇게 썬 빵;olive oil~올리브유;garlic~마늘;salt~소금;pepper~후추;oregano~오레가노;basil~바질')
add('GR','Garides saganaki','가리데스 사가나키','GR','Appetizers L278','새우를 우조로 디글레이즈하고 토마토소스·페타를 얹은 음식.','crustaceans','shrimps~새우;ouzo~우조;tomato sauce~토마토소스;feta~페타 치즈')
add('GR','Htapodi ksidato','흐타포디 크시다토','GR','Appetizers L265','그리스 전채 항목의 식초에 재운 문어.','molluscs,appetizer','octopus~문어;vinegar~식초')
add('GR','Tirokafteri','티로카프테리','GR','Dips L327','페타·요구르트·매운 고추·올리브유·식초의 딥.','dip','feta cheese~페타 치즈;yogurt~요구르트;hot peppers~매운 고추;olive oil~올리브유;vinegar~식초')
add('GR','Kotosoupa','코토수파','GR','Soups L344','닭 육수·닭고기·뿌리채소·쌀로 구성된 그리스 수프.','soup,poultry','chicken broth~닭 육수;chicken cuts~닭고기 조각;root vegetables~뿌리채소;rice~쌀')
add('GR','Revithosoupa (Revithada)','레비토수파 레비타다','GR','Soups L352','그리스 수프 항목이 revithada라는 별칭과 병아리콩 구성을 명시한다.','soup,legumes','chickpeas~병아리콩',scope='Greek cuisine 수프 행의 병아리콩 수프형. 다른 문헌의 오븐 스튜 배합을 덧붙이지 않음.')

# PL: avoid re-adding fermented rye/cabbage-soup aliases.
add('PL','Kartacze','카르타체','PL','Podlaskie L346–350; Warmia–Masuria L377–378','폴란드 지역 요리로 기재된 고기 속 감자 덤플링.','dumpling,meat','potato~감자;meat~고기')
add('PL','Dzyndzałki','진자우키','PL','Warmia–Masuria L377–378','바르미아·마주리의 메밀 낟알을 채운 덤플링.','dumpling,grain','buckwheat groats~메밀 낟알')
add('PL','Śląskie niebo','실롱스키에 니에보','PL','Silesia L367','로어실레지아의 말린 과일·향신료를 쓴 돼지고기 음식.','meat,fruit','pork~돼지고기;dried fruits~말린 과일;spices~향신료')
add('PL','Zupa pomidorowa','주파 포미도로바','PL','Soups L389–390','토마토 퓌레·뿌리채소·육수로 만드는 폴란드 수프.','soup,vegetables','tomato purée~토마토 퓌레;root vegetables~뿌리채소;stock~육수',typ='pasta~파스타;rice~쌀;sour cream~사워크림')['choices']=[('pasta','rice','typical_accompaniment')]
add('PL','Botwinka','보트빈카','PL','Soups L389 and L394','비트잎·감자·뿌리채소를 뜨겁게 내는 폴란드 수프.','soup,vegetables','beet leaves~비트잎;potatoes~감자;root vegetables~뿌리채소',typ='hard-boiled egg~삶은 달걀')
add('PL','Zupa szczawiowa','주파 슈차비오바','PL','Soups L398','수영잎과 쌀을 사용하고 삶은 달걀을 곁들이는 수프.','soup,vegetables','sorrel leaves~수영잎;rice~쌀',typ='hard-boiled egg~삶은 달걀')
add('PL','Zupa jarzynowa','주파 야지노바','PL','Soups L414','감자·껍질콩·뿌리채소·콜리플라워·완두콩의 채소 수프.','soup,vegetables,legumes','potatoes~감자;green beans~껍질콩;root vegetables~뿌리채소;cauliflower~콜리플라워;peas~완두콩',opt='brussels sprouts~방울양배추')
add('PL','Zupa koperkowa','주파 코페르코바','PL','Soups L416','닭 육수·딜·파·감자와 뿌리채소를 쓰는 폴란드 수프.','soup,vegetables','chicken stock~닭 육수;root vegetables~뿌리채소;dill~딜;spring onion~파;potatoes~감자',opt='sour cream~사워크림;double cream~더블 크림')['choices']=[('sour cream','double cream','optional_addition')]

# UA: use named Ukrainian source scope; no modern-state mapping from ethnicity alone.
add('UA','Kartoplianyky','카르토플리아니키','UA','Main courses L404','감자 퓌레·가루·달걀을 공 모양으로 튀기는 음식.','vegetables,snack','potato mash~감자 퓌레;flour~가루;eggs~달걀',scope='Main courses의 튀긴 감자 공. 속을 넣을 수 있지만 속 재료는 미상.')
add('UA','Sichenyky','시체니키','UA','Main courses L405','다진 고기 또는 생선에 양파·달걀·빵을 섞어 기름에 튀기는 커틀릿.','cutlet','onions~양파;raw eggs~생달걀;oil~기름',opt='minced meat~다진 고기;fish~생선;breadcrumbs~빵가루;bread~빵;garlic~마늘;milk~우유')['choices']=[('minced meat','fish','one_required'),('breadcrumbs','bread','one_required')]
add('UA','Knysh (Boyko filled bread)','크니시 보이코 속빵','knish','In Poland, Ukraine and Belarus L154–159','우크라이나 보이코 지역에 남은 감자·메밀·치즈 속의 크니시.','bread,stuffed dish','yeasted dough~발효 반죽',opt='boiled potato~삶은 감자;buckwheat~메밀;cheese~치즈',scope='L154의 우크라이나 발효빵 설명과 L159의 Boyko 속빵 구성. 속 없는 의례빵 및 미국 knish 배합을 합치지 않음.',local=('книш','uk'))['choices']=[('boiled potato','buckwheat','cheese','one_required')]
add('UA','Kulish (Ukrainian millet form)','쿨리시 우크라이나 기장형','kulish','Lead L121–125; Historical account L130–132','우크라이나 기장 쿨리시에 살로·양파·마늘을 더하는 구성이 서술된다.','porridge,grain','millet~기장;salo~살로;onion~양파;garlic~마늘',opt='meat broth~고기 육수;water~물',scope='도입부가 별도로 정의한 Ukrainian millet형. Belarus flour형이나 역사적 우유·메밀·옥수수 변형은 합치지 않음.',local=('Куліш','uk'))['choices']=[('meat broth','water','one_required')]
add('UA','Teteria (millet and dough form)','테테리아 기장·반죽형','teteria','Infobox/lead L109–119','우크라이나의 기장에 묽은 메밀 또는 호밀 반죽을 더하는 죽.','porridge,grain','millet~기장',opt='liquid buckwheat dough~묽은 메밀 반죽;liquid rye dough~묽은 호밀 반죽;salo~살로;onion fried in oil~기름에 볶은 양파',scope='L115–116의 기장·반죽형. L119 동명이의 빵·물 음식과 구별. 일상에서 줄어들었다는 역사 문맥이며 현지 판매성 미검증.',local=('Тетеря','uk'))['choices']=[('liquid buckwheat dough','liquid rye dough','one_required'),('salo','onion fried in oil','typical_addition')]
add('UA','Palianytsia','팔리아니차','palianytsia','Lead L129–135; Recipe L146','우크라이나의 화덕에 굽는 발효 빵으로 주로 밀가루를 쓴다.','bread',typ='wheat flour~밀가루',scope='도입부의 mostly wheat flour인 화덕빵. Recipe 문단의 year 오타 및 발효제 대안은 확정 재료로 추론하지 않음.',local=('паляниця','uk'))
add('UA','Buzynnyk','부진니크','UA','Dishes of the cultural heritage of Ukraine L319–322','우크라이나 문화유산 음식 목록이 엘더베리 디저트로 명시한 음식.','dessert,fruit','elderberries~엘더베리',scope='실질 설명행의 elderberry dessert 범위만. 전분·설탕 등 미기재 원료는 미상; 개별 영문문서는 접근하지 못함.')

# TR: ingredient-rich meze, grain and soup rows; no plain names-only admissions.
add('TR','Barbunya pilaki','바르부니아 필라키','TR','Meze L483','볼로티콩을 마늘·토마토 페이스트·당근·올리브유와 조리한 음식.','legumes,vegetables,side dish','borlotti beans~볼로티콩;garlic~마늘;tomato paste~토마토 페이스트;carrot~당근;olive oil~올리브유')
add('TR','Cevizli biber','제비즐리 비베르','TR','Meze L487','호두·붉은고추·고추 페이스트·양파·쿠민을 쓰는 메제.','dip,vegetables','walnut~호두;red pepper~붉은고추;pepper paste~고추 페이스트;onion~양파;cumin~쿠민')
add('TR','Perde pilavı','페르데 필라브','TR','Pilav and pasta table L550','쌀·닭·양파·땅콩을 얇은 반죽으로 싸고 아몬드를 얹은 음식.','rice,poultry','rice~쌀;chicken~닭고기;onion~양파;peanuts~땅콩;thin dough~얇은 반죽;almonds~아몬드')
add('TR','Hamsili pilav','함실리 필라브','TR','Pilav and pasta table L551','튀르키예 흑해 지역의 향신료 밥을 멸치로 덮어 굽는 음식.','rice,fish','rice~쌀;anchovies~멸치;spices~향신료')
add('TR','Çoban salatası','초반 살라타스','TR','Salads L565','토마토·오이·양파·녹색고추·파슬리 샐러드.','salad,vegetables','tomato~토마토;cucumber~오이;onion~양파;green peppers~녹색 고추;parsley~파슬리')
add('TR','Deniz börülcesi salatası','데니즈 뵈륄제시 살라타스','TR','Salads L566','퉁퉁마디 어린 순·마늘·레몬즙·올리브유 샐러드.','salad,vegetables','Salicornia europaea shoots~퉁퉁마디 어린 순;garlic~마늘;lemon juice~레몬즙;olive oil~올리브유')
add('TR','Karalahana çorbası','카라라하나 초르바스','TR','Soups L597','튀르키예 수프 항목의 양배추·강낭콩 수프.','soup,legumes,vegetables','cabbage~양배추;kidney beans~강낭콩')
add('TR','Tutmaç (Turkish noodle soup)','투트마치 튀르키예 국수 수프','TR','Soups L610','튀르키예 목록의 병아리콩·녹색 렌틸 국수 수프.','soup,legumes,noodles','noodles~국수;chickpeas~병아리콩;green lentils~녹색 렌틸')
add('TR','Yüksük çorbası','윅쉬크 초르바스','TR','Soups L611','가루·달걀·토마토 페이스트·자두 시럽이 명시된 수프.','soup','flour~가루;eggs~달걀;salt~소금;tomato paste~토마토 페이스트;plum syrup~자두 시럽')
add('TR','Güllaç','귈라치','TR','Desserts L335','얇은 반죽층을 우유·장미수에 담그고 석류씨·호두와 내는 디저트.','dessert','thin dough layers~얇은 반죽층;milk~우유;rose water~장미수;pomegranate seeds~석류씨;walnuts~호두')

# GE: the Lazeti passage explicitly says these traditions continue in Georgia.
add('GE','Gresta','그레스타','GE','Lazeti L221–223','조지아의 라즈 전통에 기재된 닭 또는 소고기·녹인 치즈·버섯 음식.','meat,cheese,fungi','melted cheese~녹인 치즈;mushrooms~버섯',opt='chicken~닭고기;beef~소고기')['choices']=[('chicken','beef','one_required')]
add('GE','Kapça Tağaney','카프차 타가네이','GE','Lazeti L221–224','조지아 라즈 전통의 멸치·채소 튀김.','fish,vegetables','anchovies~멸치;vegetables~채소',local=('ქაფშია ტაღანეჲ','ka'))
add('GE','Kapça Princoni','카프차 프린조니','GE','Lazeti L221–225','조지아 라즈 전통 항목의 멸치 필라프.','fish,grain','anchovy~멸치;pilaf~필라프',scope='본문의 anchovy pilaf만. 별도 쌀종·기름·육수는 명시되지 않아 필라프 복합 원료로 남김.',local=('ქაფშა ფრინჯონი','ka'))
add('GE','Lu Dudey','루 두데이','GE','Lazeti L221–227','네이비빈·붉은 프할리·양파·리크를 섞는 조지아 라즈 음식.','legumes,vegetables','navy beans~네이비빈;red pkhali~붉은 프할리;onions~양파;leeks~리크',local=('ლუ დუდეჲ','ka'))
add('GE','Lu Ncaxeyi','루 느자헤이','GE','Lazeti L221–228','양배추·강낭콩·감자 등을 옥수수가루와 섞는 라즈 죽.','porridge,legumes,vegetables','cornmeal~옥수수가루',typ='cabbage~양배추;kidney beans~강낭콩;potato~감자',local=('ლუ ნჯახეჲ','ka'))
add('GE','Kitri pomidvris salata','키트리 포미드브리스 살라타','GE','Salads L355','오이·토마토·허브·녹색채소와 카헤티 기름 샐러드.','salad,vegetables','cucumber~오이;tomato~토마토;Georgian herbs~조지아 허브;greens~녹색 채소;Kakhetian oil~카헤티 기름',opt='walnut sauce~호두 소스',local=('კიტრი პომიდვრის სალათა','ka'))
add('GE','Kibo Kindzit','키보 킨지트','GE','Fish L384','조지아 음식 문서의 고수로 조리한 로브스터.','crustaceans','lobster~로브스터;coriander~고수',local=('კიბო ქინძით','ka'))
add('GE','Kobri Nigvzit da Brotseulit','코브리 니그브지트 다 브로체울리트','GE','Fish L387','호두·석류씨를 곁들인 잉어 튀김.','fish','carp~잉어;walnuts~호두;pomegranate seeds~석류씨',local=('კობრი ნიგვზით და ბროწეულით','ka'))
add('GE','Loko Kindzmarshi','로코 킨즈마르시','GE','Fish L388','고수·식초로 삶은 메기 음식.','fish','catfish~메기;coriander~고수;vinegar~식초',local=('ლოქო ქინძმარში','ka'))

# LB: sparse one-ingredient names are held rather than expanded from cuisine-wide ingredients.
add('LB','Ejjeh','에제','LB','Dairy L223–224','레바논 전통 오믈렛으로 달걀·파슬리·파를 쓴다.','egg,breakfast','egg~달걀;chopped parsley~다진 파슬리;scallions~파')
add('LB','Bamieh bi-zeit','바미에 비제이트','LB','Stews L251–254','레바논의 오크라·토마토소스 스튜.','stew,vegetables','okra~오크라;tomato sauce~토마토소스',typ='rice~쌀밥;salad~샐러드;bread~빵')
add('LB','Abu shoushe','아부 슈셰','LB','Stews L251–256','레바논 스튜 항목의 토란·렌틸 스튜.','stew,legumes,vegetables','taro~토란;lentils~렌틸')
add('LB','Daoud bacha','다우드 바차','LB','Stews L264','토마토소스 속 소고기 또는 양고기 미트볼에 잣·계피·파슬리를 쓴다.','stew,meat','cinnamon~계피;parsley~파슬리;pine nuts~잣;tomato sauce~토마토소스',opt='beef~소고기;lamb~양고기')['choices']=[('beef','lamb','one_required')]
add('LB','Shawarma (Lebanese sandwich description)','샤와르마 레바논 샌드위치형','LB','Mixed meat L326','레바논 문서가 닭·양·소고기 대안과 샌드위치 제공을 명시한 샤와르마.','sandwich,meat',opt='chicken~닭고기;lamb~양고기;beef~소고기;onions~양파;pickles~피클;tomatoes~토마토',scope='L326의 sliced meat served as sandwich 설명. 빵의 재료나 별도 lahmeh/djeij 소스 구성은 합치지 않음.')['choices']=[('chicken','lamb','beef','one_required')]
add('LB','Barout del batata','바루트 델 바타타','LB','Lamb L337','레바논 문서의 매콤한 양고기·감자 음식.','meat,vegetables','lamb~양고기;potatoes~감자',scope='spicy라는 형용사로 특정 고추·향신료를 추론하지 않음.')
add('LB','Qawarma (Lebanese preserved lamb)','카와르마 레바논 저장 양고기','LB','Lamb L341','잘게 썬 양고기를 소금에 절여 해당 동물 기름에 보관한 레바논 음식.','meat','chopped lamb~잘게 썬 양고기;salt~소금;lamb grease~양 기름',scope='식용 조리 구성만. 양의 사료로 언급된 뽕잎·포도잎·밀껍질은 음식 재료로 넣지 않음.')
add('LB','Yogurt cheese salad (Lebanese shanklish balls)','레바논 샹클리시 볼 샐러드','LB','Salads L284','요구르트치즈·페타·고춧가루·허브로 만든 볼을 샐러드에 더한 음식.','salad,cheese','yogurt cheese~요구르트치즈;feta~페타 치즈;chilli powder~고춧가루;thyme~타임;cumin~쿠민;salt~소금;pepper~후추;salad~샐러드')

# IR: distinct named soups, rice and stews; no clinical or religious conclusions.
add('IR','Dampokhtak','담포흐타크','IR','Polow and dami L297–299','이란의 강황 밥과 리마콩 음식.','rice,legumes','rice~쌀;turmeric~강황;lima beans~리마콩')
add('IR','Khoresh-e alu','호레셰 알루','IR','Stew L276–278','이란 스튜 표의 프룬·고기 스튜.','stew,fruit','prunes~프룬;meat~고기')
add('IR','Khoresh-e alu esfenaj','호레셰 알루 에스페나지','IR','Stew L276–278','프룬·시금치·고기로 구성된 별도 명명 스튜.','stew,vegetables','prunes~프룬;spinach~시금치;meat~고기')
add('IR','Khoresh-e Havij','호레셰 하비지','IR','Stew L276–278','이란의 당근·고기 스튜.','stew,vegetables','carrots~당근;meat~고기')
add('IR','Sholeh (Mashhad thick soup)','숄레 마슈하드 진한 수프','IR','Soup and āsh L290','마슈하드의 고기·콩류·불구르·쌀·육두구 수프.','soup,legumes,grain','meat~고기;legumes~콩류;bulgur~불구르;rice~쌀;nutmeg~육두구;spices~향신료')
add('IR','Sosis Bandari','소시스 반다리','IR','Other L306','소시지·양파·토마토 페이스트·고추를 쓰는 이란 음식.','sausage','sausage~소시지;onion~양파;tomato paste~토마토 페이스트;chili pepper~고추')
add('IR','Borani (Iranian spinach yogurt description)','보라니 이란 시금치 요구르트형','IR','Appetizers L313','이란 전채 표에 기재된 시금치·요구르트 구성.','vegetables,side dish','yogurt~요구르트;spinach~시금치',scope='Iranian cuisine의 yogurt with spinach and other ingredients 행. 미명시 other ingredients는 미상으로 유지.')
add('IR','Reshte Khoshkar','레슈테 호슈카르','IR','Snacks L330–331','이란 간식 표에 기재된 쌀가루·호두의 튀긴 간식.','dessert,grain','rice flour~쌀가루;walnut~호두',scope='fried and spiced rice flour and walnut 설명. 향신료 종류·기름은 미상.')
add('IR','Jaqur-Baqur','자쿠르바쿠르','IR','Other L308','양의 심장·간·콩팥을 쓰는 이란 음식.','meat','sheep heart~양 심장;sheep liver~양 간;sheep kidney~양 콩팥')
add('IR','Kabab bakhtyari','카밥 바흐티야리','IR','Kebab L266–268','양 또는 송아지 필레와 닭가슴살을 함께 굽는 이란 케밥.','meat,poultry','chicken breast~닭가슴살',opt='lamb fillet~양고기 필레;veal fillet~송아지고기 필레')['choices']=[('lamb fillet','veal fillet','one_required')]

# Queues are reviewed candidates/paths, not every link visible in an article.
# Failed alternate paths retain their own observation even when another source admitted the food.
queue_rows=[]
def q(cc,name,url,status,reason,locator=None,resolved_name=None,existing_id=None):
    queue_rows.append(dict(cc=cc,name=name,url=url,status=status,reason=reason,locator=locator,resolved_name=resolved_name,existing_id=existing_id))
def en(title): return 'https://en.wikipedia.org/wiki/'+quote(title.replace(' ','_'),safe="()'_")
q('FR','Soupe au pistou',en('Soupe au pistou'),'blocked','직접 open 404. 본문 미확인; 기존 큐의 실패가 이번에도 확인됨.')
q('FR','Salade lyonnaise',en('Salade lyonnaise'),'blocked','직접 open Cache miss. 재료와 국가를 추론하지 않고 보류.')
q('PT','Arroz de tomate',en('Arroz de tomate'),'blocked','직접 open 429. 재시도·다른 접근 경로로 우회하지 않음.')
q('PT','Sopa de pedra',en('Sopa de pedra'),'blocked','직접 open Cache miss. 이번 최종 수집에서 미확보.')
q('PT','Sopa de cação',en('Sopa de cação'),'blocked','직접 open Cache miss. 이번 최종 수집에서 미확보.')
q('PT','Bolo lêvedo',en('Bolo lêvedo'),'blocked','직접 open Error fetching. 이번 최종 수집에서 미확보.')
q('PT','Arroz de feijão','https://pt.wikipedia.org/wiki/Arroz_de_feij%C3%A3o','blocked','포르투갈어 직접 open 404. 재료를 추정하지 않음.')
q('PT','Xerém English place-name path',en('Xerém'),'insufficient','지명 문서이며 음식 구성 근거가 아님. 포르투갈어 음식 문서에서 별도 확인.','L98–121','Xerém (Algarve porridge)')
q('PT','Xerém Portuguese disambiguation','https://pt.wikipedia.org/wiki/Xer%C3%A9m','insufficient','동음이의어 문서의 음식 링크만 발견. linked 음식 본문에서 별도 확인.','L113–120','Xerém (Algarve porridge)')
q('UA','Kulish English surname path',en('Kulish'),'insufficient','성씨 문서의 번역 설명만으로 음식 레시피를 구성하지 않음. 우크라이나어 음식 본문에서 별도 확인.','L114–115','Kulish (Ukrainian millet form)')
q('UA','Teteria English path',en('Teteria'),'blocked','영문 open Cache miss; cuisine 내부 링크도 redlink. 별도 우크라이나어 본문에서 확인.',resolved_name='Teteria (millet and dough form)')
q('UA','Solomakha English path',en('Solomakha'),'blocked','영문 open와 cuisine 링크가 Cache miss. 우크라이나어 본문 관찰은 별도 큐에 보존.')
q('UA','Solomakha Ukrainian article','https://uk.wikipedia.org/wiki/%D0%A1%D0%BE%D0%BB%D0%BE%D0%BC%D0%B0%D1%85%D0%B0','insufficient','본문은 우크라이나 음식이라 하나 정보상자는 러시아 음식이라 기재하고 6개 미검토 변경 경고가 있음. 동명이의 죽·콩·마늘소스도 혼재하므로 이 최종 표본에서는 보류.','L115–134')
q('UA','Knysh surname path',en('Knysh'),'insufficient','성씨 문서. Knish 링크를 열고 우크라이나 문단에서 별도 음식·구성을 확인.','L95–109','Knysh (Boyko filled bread)')
q('UA','Buzynnyk individual English path',en('Buzynnyk'),'blocked','개별 영문문서 Cache miss. Ukrainian cuisine 문화유산 항목의 elderberry dessert 구성만 별도 채택.',resolved_name='Buzynnyk')
q('UA','Milina English disambiguation',en('Milina'),'insufficient','지명·인명 동음이의어 문서. cuisine 항목의 cheese pie 한 줄 이외 구성 미확보로 음식 추가하지 않음.','L100–107')
q('PT','Bolo de arroz',SOURCES['bolo']['url'],'insufficient','포르투갈 rice muffin으로 명명되고 정보상자에 달걀노른자가 있으나, 주된 쌀 배합이 서술되지 않아 이번 최종 표본에서는 보류. 주제 중요성 경고도 있음.','Infobox/lead L109–117')
q('LB','Yakhnet sabanikh',SOURCES['LB']['url'],'insufficient','음식별 행은 spinach stew만 설명. 추가 준비법·명명 범위가 희박하여 이번 표본에서는 보류.','Stews L257')
q('LB','Fasoulya hamanieh',SOURCES['LB']['url'],'insufficient','음식별 행은 kidney bean stew만 설명. 기존 콩 스튜와 구별할 구체 구성을 이번 열람에서 더 확보하지 못함.','Stews L258')
q('LB','Mfaraket koussa',SOURCES['LB']['url'],'insufficient','spicy zucchini stew만으로 구성 범위를 충분히 분리하지 못해 이번 표본에서 보류.','Stews L263')
q('GE','Kharshil',SOURCES['GE']['url'],'insufficient','Svaneti spinach soup만 기재되어 새 구성의 깊이가 부족함.','Soups and stews L370')
q('GE','Shechamandi',SOURCES['GE']['url'],'insufficient','여러 주원료를 쓰는 수프군 설명이며 하나의 명명 배합을 선택할 근거가 부족함.','Soups and stews L375')
q('GE','Ekala',SOURCES['GE']['url'],'duplicate_related_only','smilax로 만든 pkhali라고 직접 정의. 기존 pkhali의 명명 변형 관계만 기록하고 새 독립 음식으로 세지 않음.','Imereti L201',existing_id='WP_D084')
q('GE','Guruli gvezeli',SOURCES['GE']['url'],'insufficient','치즈·삶은 달걀 초승달 파이는 신규 후보이나 기존 khachapuri와의 관계를 이번 최종 수집에서 충분히 확정하지 않아 보류.','Guria L196')
q('TR','İçli köfte / oruk',SOURCES['TR']['url'],'duplicate_related_only','기존 kibbeh 음식군과 겹치는 명칭 후보. 원문의 별도 구성과 기존 kibbeh 관계 확인이 추가로 필요하여 독립 음식으로 세지 않음.','Meze L492, L498',existing_id='WP_D095')
q('TR','Su böreği',SOURCES['TR']['url'],'duplicate_related_only','기존 Su böreği 레코드와 동일 명명형. 추가 없음.','Pastries L507–508',existing_id='WP_D860')
q('LB','Hummus bi lahmeh',SOURCES['LB']['url'],'duplicate_related_only','기존 hummus에 고기·잣을 얹은 명명 변형으로 기록. 별도 추첨권 증대 없음.','Chickpea-based dishes L298',existing_id='WP_D412')
q('FR','Coq au Riesling',SOURCES['FL']['url'],'duplicate_related_only','본문이 coq au vin의 알자스 변형으로 명시. 별도 음식으로 세지 않음.','Alsace L218',existing_id='WP_D288')
q('IT','Lagane e ceci',SOURCES['IT']['url'],'duplicate_related_only','기존 pasta e ceci와 병아리콩 파스타 범위가 겹침. 새 독립 정체성을 충분히 분리하지 않아 관계 후보만 보존.','Basilicata L469–470',existing_id='WP_D729')

# Resolve baseline references by actual stored name rather than trusting manually remembered IDs.
baseline_named={f['name_en']:f for f in BASE['foods']}
queue_targets={'Ekala':'Pkhali','İçli köfte / oruk':'Kibbeh','Su böreği':'Su böreği','Hummus bi lahmeh':'Hummus','Coq au Riesling':'Coq au vin','Lagane e ceci':'Pasta e ceci'}
for qr in queue_rows:
    if qr['name'] in queue_targets: qr['existing_id']=baseline_named[queue_targets[qr['name']]]['food_id']

GROUPS=['grains_and_starches','legumes','vegetables','fruits','nuts_and_seeds','fungi','meat','poultry','fish','crustaceans','molluscs','eggs','dairy','fats_and_oils','herbs_and_spices','sweeteners','beverages_and_alcohol','composite_sauces_and_seasonings','mixed_or_unspecified','other']
# Navigation suggestions only. They do not map or inherit any dietary rule.
group_terms={
 'grains_and_starches':['pasta','bread','dough','flour','rice','cornmeal','millet','bulgur','buckwheat','noodle','crêpe','baguette','pastry','breadcrumbs','pilaf'],
 'legumes':['beans','bean','legumes','chickpeas','lentils','peas'],
 'vegetables':['potato','potatoes','cabbage','carrot','carrots','greens','onion','onions','garlic','leek','leeks','lettuce','artichoke','tomato','tomatoes','zucchini','scallions','pumpkin','turnip','collard','kale','rutabaga','asparagus','broccoli','cauliflower','brussels','okra','taro','spinach','cucumber','sorrel','salicornia','shallot','beet leaves'],
 'fruits':['raisins','citron','orange','prunes','fruits','elderberries','pomegranate','olives','lemon'],
 'nuts_and_seeds':['almond','walnut','pine nuts','peanut'],
 'fungi':['mushroom','morels'],
 'meat':['sheep','pork','beef','lamb','mutton','meat','meats','veal','salo','pancetta','ham','bacon','sausage','presunto','chouriço','prosciutto','chorizo'],
 'poultry':['chicken'],
 'fish':['fish','anchov','carp','catfish'],
 'crustaceans':['lobster','shrimps','prawns'],
 'molluscs':['mussels','clams','octopus','squid'],
 'eggs':['egg','eggs','egg yolks'],
 'dairy':['cheese','cream','milk','yogurt','feta','kefalotyri','camembert','staka'],
 'fats_and_oils':['oil','butter','lard','grease'],
 'herbs_and_spices':['parsley','marjoram','bay leaf','thyme','juniper','oregano','basil','dill','coriander','cumin','turmeric','nutmeg','spices','herbs'],
 'beverages_and_alcohol':['wine','cider','ouzo','coffee'],
 'composite_sauces_and_seasonings':['sauce','stock','broth','paste','duxelles','bechamel','vinegar','cebolada','pkhali','rose water','salt'],
 'sweeteners':['syrup'],
}
def proposed_group(name):
    if name in ['red pepper','green peppers','hot peppers','pepper','Espelette pepper','dried crunchy pepper','paprika','chili pepper','chilli powder']:
        return 'mixed_or_unspecified' # species/form vs seasoning ambiguity retained
    if any(x in name.lower() for x in ['sauce','stock','broth','paste','duxelles','cebolada','pkhali','bechamel']):return 'composite_sauces_and_seasonings'
    if name in ['water']:return 'other'
    if name in ['animal grease','lamb grease','olive oil','Kakhetian oil','butter','lard']:return 'fats_and_oils'
    if name=='chocolate':return 'mixed_or_unspecified'
    for group,terms in group_terms.items():
        if any(t in name.lower() for t in terms):return group
    return 'mixed_or_unspecified'

def norm(s):
    return ''.join(c for c in unicodedata.normalize('NFKD',str(s)).lower() if c.isalnum())
def parse_ing(raw): return [tuple(v.split('~',1)) for v in raw.split(';') if v]

native_raw={
 'Xerém (Algarve porridge)':{'corn flour':'farinha de milho','clams':'amêijoas','bacon':'toucinho','presunto':'presunto','chouriço':'chouriço'},
 'Kulish (Ukrainian millet form)':{'millet':'пшоняна','salo':'салом','onion':'цибулею','garlic':'часником','meat broth':"м’ясній юшці",'water':'воді'},
 'Teteria (millet and dough form)':{'millet':'пшона','liquid buckwheat dough':'рідким гречаним тістом','liquid rye dough':'рідким житнім тістом','salo':'салом','onion fried in oil':'засмажкою з цибулі на олії'},
}

def build():
    used=set(r['src'] for r in rows)
    srcs=[]; evid=[]; foods=[]; obs=[]; staged=[]; rels=[]; queue=[]
    for key,s in SOURCES.items():
        sid=f'EW4_S{len(srcs)+1:03d}';s['id']=sid
        locators=sorted(set(r['loc'] for r in rows if r['src']==key))
        for qr in queue_rows:
            if qr['url']==s['url'] and qr['locator']:locators.append(qr['locator'])
        if not locators:locators={'FR':['French cuisine > regional cuisine context L310–365'],'DE':['German cuisine > regional and meal context L300–310, L415–440'],'PLIST':['List of Portuguese dishes > initial savory tables L118–180'],'muhammara':['Lead and ingredients L129–145; identity comparison only, no new admission']}.get(key,[])
        srcs.append({'source_id':sid,'url':s['url'],'requested_url':s['url'],'canonical_url':s['url'],'title':s['title']+' — Wikipedia','language':s['language'],'verification_status':'확인','accessed_at':'2026-10-30','revision_id':s['revision_id'],'access_method':'web.run open/click; displayed food-specific body or substantive table rows semantically reviewed','source_role':'food_fact' if key in used else 'discovery_context','license_note':'Wikipedia contributors; concise Korean paraphrase and fact extraction. Revision is retained only if displayed; exact reuse terms require checking.','production_eligible':False,'evidence_ids':[]})
        obs.append({'observation_id':sid+'_OBS','source_id':sid,'url':s['url'],'access_status':'body_read_partial','observed_revision':s['revision_id'],'accessed_at':'2026-10-30','locators_read':locators,'actual_read_scope':'listed food-specific paragraphs and rows only; no assertion of whole-article review','method':'web.run open/click'})
    srcmap={s['source_id']:s for s in srcs}
    for r in rows:
        num=len(foods)+1;fid=f'EW4_D{num:03d}';cid=f'EW4_C{num:03d}';eid=f'EW4_E{len(evid)+1:03d}';s=SOURCES[r['src']];sid=s['id']
        scope=r['scope'] or (r['name']+'의 '+r['loc']+' 명명 구성. 기재된 부분 배합만이며 모든 조리법·업소의 고정 레시피가 아님.')
        ev={'evidence_id':eid,'source_id':sid,'source_observation_ids':[sid+'_OBS'],'url':s['url'],'locator':r['loc'],'paraphrase_ko':r['desc'],'claim_type':'food_identity_country_and_composition','scope':scope,'accessed_at':'2026-10-30','observed_revision':s['revision_id'],'translation_status':'researcher Korean paraphrase; native review not completed','source_language':s['language'],'production_eligible':False}
        evid.append(ev);srcmap[sid]['evidence_ids'].append(eid)
        ingr=[]
        for presence,raw in [('core',r['core']),('typical',r['typ']),('optional',r['opt'])]:
            for name,ko in parse_ing(raw):
                iid=f'EW4_I{len(staged)+1:04d}'
                form='not_specified'; role='article-described component'
                for keyword,formlabel in [('flour','flour'),('juice','juice'),('paste','paste'),('broth','broth'),('stock','stock'),('sauce','sauce'),('leaves','leaves'),('seeds','seeds'),('fried','fried'),('grated','grated'),('dried','dried'),('mashed','mashed'),('ground','ground'),('sliced','sliced'),('chopped','chopped')]:
                    if keyword in name.lower(): form=formlabel;break
                if presence=='typical':role='typical component or accompaniment as described; not universally required'
                rawlabel=native_raw.get(r['name'],{}).get(name,name)
                ia={'ingredient_assertion_id':iid,'composition_id':cid,'name_en':name,'name_ko':ko,'raw_label':rawlabel,'raw_label_language':s['language'],'presence':presence,'form':form,'role':role,'evidence_ids':[eid],'concept_resolution_status':'unreviewed_term_candidate','source_label_note':'extracted ingredient phrase; English/Korean editorial labels may regularize grammatical number; not a verbatim quotation'}
                ingr.append(ia)
                staged.append({'staging_id':iid+'_STG','ingredient_assertion_id':iid,'food_id':fid,'composition_id':cid,'raw_label':rawlabel,'raw_label_language':s['language'],'name_en':name,'name_ko':ko,'proposed_exact_term':name,'proposed_base_term':name,'proposed_navigation_group':proposed_group(name),'proposed_form':form,'concept_resolution_status':'unreviewed_term_candidate','synonym_merge_approved':False,'dietary_rule_inheritance':False,'evidence_ids':[eid],'notes_ko':'정확 표기와 번역을 검토할 용어 후보. 같은 철자·대분류만으로 병합·식이 규칙을 상속하지 않음.'})
        choices=[]
        for j,ch in enumerate(r['choices'],1):
            members=list(ch[:-1]);required=ch[-1]; group_id=f'{cid}_OR{j:02d}'
            ids=[i['ingredient_assertion_id'] for i in ingr if i['name_en'] in members]
            assert len(ids)==len(members),(r['name'],ch)
            choices.append({'choice_group_id':group_id,'operator':'OR','requiredness':required,'member_ingredient_assertion_ids':ids,'scope':scope,'evidence_ids':[eid],'note_ko':'원료별 core로 취급하지 않음. one_required는 이 조리형에서 한 대안이 필요하다는 뜻이며 각 개별 원료가 필수라는 뜻이 아님.'})
            for i in ingr:
                if i['ingredient_assertion_id'] in ids:i['choice_group_id']=group_id; assert i['presence']!='core'
        f={'food_id':fid,'name_en':r['name'],'name_local':([{'text':r['local'][0],'language':r['local'][1],'evidence_ids':[eid]}] if r['local'] else []),'name_ko':r['ko'],'name_ko_status':'연구자 번역/음역; 원어민 검수 미완료','country_associations':[{'code':r['cc'],'name':NAMES[r['cc']],'relation':'documented_culinary_connection_nonexclusive','scope':'기재된 국가 음식 문서의 실질 음식 항목 또는 해당 국가·제공·지역 문맥. 독점 기원·현대 국가 영토 추정 아님.','evidence_ids':[eid],'origin_claim_verified':False}],'description_ko':r['desc'],'categories':r['cats'],'composition_id':cid,'composition_scope':scope,'ingredients':ingr,'choice_groups':choices,'variants':[],'unresolved_components':['부분 구성: 원문에 없는 성분·양·정확한 조리 조합','복합 원료·소스·반죽·육수의 미기재 하위 성분과 동식물 유래','선택/통상 재료의 실제 사용 여부 및 실제 업소 배합','알레르기 접촉·임상 기준·분량·인증·조리 잔존량','현지어 표기·발음 및 Google 지도 검색명과 실제 검색 결과'],'primary_source_id':sid,'source_ids':[sid],'canonical_article_url':s['url'],'primary_collection_country_code':r['cc'],'primary_collection_region':'유럽·서아시아','maps_query':r['name'],'maps_query_status':'planned_untested','composition_completeness':'partial','production_eligible':False,'dietary_findings':[],'reported_dietary_labels':[],'identity_relationship_candidates':[]}
        accompaniment_names={'Bamieh bi-zeit':['rice','salad','bread'],'Amêijoas à Bulhão Pato':['crusty bread'],'Dibbelabbes':['apple sauce'],'Zupa pomidorowa':['pasta','rice'],'Botwinka':['hard-boiled egg'],'Zupa szczawiowa':['hard-boiled egg'],'Barout del batata':['potatoes']}
        for i in ingr:
            if i['name_en'] in accompaniment_names.get(r['name'],[]):i['role']='accompaniment explicitly served with the named dish; not an internal mixture ingredient'
            if r['name']=='Shawarma (Lebanese sandwich description)' and i['name_en'] in ['onions','pickles','tomatoes']:i['role']='example sandwich topping; individual inclusion not guaranteed'
        if r['name']=='Staka me ayga':
            staka=next(i for i in ingr if i['name_en']=='staka'); flour=next(i for i in ingr if i['name_en']=='flour')
            flour['parent_ingredient_assertion_id']=staka['ingredient_assertion_id'];flour['role']='explicit subcomponent of staka, not a separate added ingredient'
        if r['name']=='Obatzda':
            cheese=next(i for i in ingr if i['name_en']=='aged soft cheese');cam=next(i for i in ingr if i['name_en']=='Camembert')
            cam['example_of_ingredient_assertion_id']=cheese['ingredient_assertion_id'];cam['role']='typical example of the aged soft cheese, not an additional cheese requirement'
        if s['language']!='en':f['translation_uncertainty']='현지어 본문 연구자 번역. 용어·어형·문화적 의미의 원어민 검수 미완료; 외국어 표기는 원문과 함께 보존.'
        foods.append(f)
    pa=next(f for f in foods if f['name_en']=='Pa amb tomàquet')
    sid=SOURCES['ES']['id'];eid=f'EW4_E{len(evid)+1:03d}'
    evid.append({'evidence_id':eid,'source_id':sid,'source_observation_ids':[sid+'_OBS'],'url':SOURCES['ES']['url'],'locator':'Catalonia L365–373, specifically L372','paraphrase_ko':'스페인 요리 문서가 카탈루냐 지역의 명명 음식으로 pa amb tomàquet를 열거한다. 배합 근거는 별도로 연 개별 음식 문서에서 확보했다.','claim_type':'country_culinary_context_supplement','accessed_at':'2026-10-30','observed_revision':None,'source_language':'en','production_eligible':False})
    srcmap[sid]['evidence_ids'].append(eid);pa['source_ids'].append(sid);pa['country_associations'][0]['evidence_ids'].append(eid)
    next(o for o in obs if o['source_id']==sid)['locators_read'].append('Catalonia L365–373, specifically L372')
    fbyname={f['name_en']:f for f in foods}
    for qr in queue_rows:
        eid=f'EW4_E{len(evid)+1:03d}'
        matched=next((s for s in srcs if unquote(s['url'])==unquote(qr['url'])),None)
        if not matched:
            sid=f'EW4_S{len(srcs)+1:03d}'
            status='확인 불가' if qr['status']=='blocked' else '확인'
            matched={'source_id':sid,'url':qr['url'],'requested_url':qr['url'],'canonical_url':qr['url'],'title':qr['name'],'language':qr['url'].split('//')[1].split('.')[0],'verification_status':status,'accessed_at':'2026-10-30','revision_id':None,'access_method':'web.run open/click','source_role':'attempt_or_hold','evidence_ids':[],'production_eligible':False}
            srcs.append(matched)
            obs.append({'observation_id':sid+'_OBS','source_id':sid,'url':qr['url'],'access_status':'blocked_or_unavailable' if status=='확인 불가' else 'body_read_partial','accessed_at':'2026-10-30','observed_revision':None,'locators_read':[qr['locator']] if qr['locator'] else [],'actual_read_scope':qr['reason'],'method':'web.run open/click'})
        sid=matched['source_id'];qid=f'EW4_Q{len(queue)+1:03d}'
        qi={'queue_id':qid,'name':qr['name'],'country_codes':[qr['cc']],'url':qr['url'],'attempt_source_id':sid,'status':qr['status'],'reason_ko':qr['reason'],'date':'2026-10-30','production_eligible':False,'count_unit':'candidate_or_attempted_path; resolved paths are not additional food candidates'}
        if qr['locator']:
            evid.append({'evidence_id':eid,'source_id':sid,'source_observation_ids':[sid+'_OBS'],'url':qr['url'],'locator':qr['locator'],'paraphrase_ko':qr['reason'],'claim_type':'discovery_or_identity_hold','accessed_at':'2026-10-30','observed_revision':None,'production_eligible':False});matched['evidence_ids'].append(eid);qi['evidence_ids']=[eid]
        if qr['resolved_name']:
            qi['resolution']={'status':'admitted_from_separately_opened_source','food_ids':[fbyname[qr['resolved_name']]['food_id']],'date':'2026-10-30','historical_attempt_preserved':True}
        if qr['existing_id']:
            qi['existing_food_ids']=[qr['existing_id']]
            rels.append({'relationship_id':f'EW4_REL{len(rels)+1:03d}','candidate_name':qr['name'],'existing_food_id':qr['existing_id'],'relationship_type':'documented_variant' if qr['name'] in ['Ekala','Hummus bi lahmeh','Coq au Riesling'] else 'duplicate_or_related_identity_candidate','evidence_ids':qi.get('evidence_ids',[]),'note_ko':qr['reason'],'independent_roulette_ticket':False,'status':'recorded_without_merge'})
        queue.append(qi)
    def relation(name,target,kind,note):
        f=fbyname[name];rid=f'EW4_REL{len(rels)+1:03d}'
        rec={'relationship_id':rid,'food_id':f['food_id'],'related_food_id':fbyname[target]['food_id'],'relationship_type':kind,'evidence_ids':[f['ingredients'][0]['evidence_ids'][0]],'note_ko':note,'independent_roulette_ticket':False,'status':'recorded_without_merge'}
        rels.append(rec);f['identity_relationship_candidates'].append(rid)
    relation('Bifes de cebolada','Cebolada','uses_prepared_food_component','원문이 cebolada를 사용한 별도 소고기 요리로 명명. 소스와 요리의 관계이며 자동 독립 추첨권을 부여하지 않음.')
    relation('Khoresh-e alu esfenaj','Khoresh-e alu','closely_related_named_preparation','같은 표에서 프룬·고기형과 프룬·시금치·고기형을 별도로 명명. 같은 스튜군 후보로 연결하고 독립 가족 수/추첨권으로 단정하지 않음.')
    # Verify novelty against names, local spellings, aliases, named variant labels and corrections.
    baseline_labels={}
    def collect_label(s,fid):
        if isinstance(s,str) and norm(s):baseline_labels.setdefault(norm(s),set()).add(fid)
    for bf in BASE['foods']:
        collect_label(bf['name_en'],bf['food_id']);collect_label(bf['name_en'].split('(')[0],bf['food_id']);collect_label(bf.get('name_ko',''),bf['food_id'])
        for local in bf.get('name_local',[]):collect_label(local if isinstance(local,str) else local.get('text',''),bf['food_id'])
        for alias in bf.get('aliases',[]):collect_label(alias if isinstance(alias,str) else alias.get('text',alias.get('name','')),bf['food_id'])
        for variant in bf.get('variants',[]):collect_label(variant if isinstance(variant,str) else variant.get('label',variant.get('name','')),bf['food_id'])
    for review in AUDIT['food_reviews']:
        proposed=review.get('identity_assessment',{}).get('proposed_name_or_scope')
        if isinstance(proposed,str):collect_label(proposed,review['food_id'])
    overlaps=[]
    for f in foods:
        for label in [f['name_en'],f['name_en'].split('(')[0]]+[x['text'] for x in f['name_local']]:
            if norm(label) in baseline_labels:overlaps.append({'food_id':f['food_id'],'label':label,'existing_food_ids':sorted(baseline_labels[norm(label)])})
    assert not overlaps,overlaps
    # Shared cuisine article URLs are expected; they are not identity equality.
    baseline_urls={unquote(f.get('canonical_article_url','')):[] for f in BASE['foods']}
    for bf in BASE['foods']:baseline_urls[unquote(bf.get('canonical_article_url',''))].append(bf['food_id'])
    shared_articles=[{'source_id':s['source_id'],'url':s['url'],'baseline_food_ids':baseline_urls[unquote(s['url'])],'decision':'shared cuisine index; separately named substantive food rows and locators checked'} for s in srcs if unquote(s['url']) in baseline_urls and s['source_role']=='food_fact']
    country_counts=Counter(f['primary_collection_country_code'] for f in foods)
    source_ids={s['source_id'] for s in srcs};evidence_ids={e['evidence_id'] for e in evid};ingredient_ids={i['ingredient_assertion_id'] for f in foods for i in f['ingredients']}
    assert len(ingredient_ids)==sum(len(f['ingredients']) for f in foods)==len(staged)
    assert len(source_ids)==len(srcs) and len(evidence_ids)==len(evid)
    for e in evid:assert e['source_id'] in source_ids
    for f in foods:
        assert f['primary_source_id'] in source_ids and f['ingredients']
        for c in f['country_associations']:assert all(x in evidence_ids for x in c['evidence_ids'])
        for i in f['ingredients']:assert all(x in evidence_ids for x in i['evidence_ids'])
        for ch in f['choice_groups']:assert set(ch['member_ingredient_assertion_ids'])<=ingredient_ids
    for i in staged:assert i['proposed_navigation_group'] in GROUPS
    food_ids={f['food_id'] for f in foods};baseline_ids={f['food_id'] for f in BASE['foods']};obs_ids={o['observation_id'] for o in obs}
    assert len(food_ids)==len(foods)
    for e in evid:assert set(e['source_observation_ids'])<=obs_ids
    for q in queue:
        assert q['attempt_source_id'] in source_ids and set(q.get('evidence_ids',[]))<=evidence_ids
        assert set(q.get('existing_food_ids',[]))<=baseline_ids
        assert set(q.get('resolution',{}).get('food_ids',[]))<=food_ids
    for rel in rels:
        assert set(rel.get('evidence_ids',[]))<=evidence_ids
        for key in ['food_id','related_food_id']:
            if key in rel:assert rel[key] in food_ids
        if 'existing_food_id' in rel:assert rel['existing_food_id'] in baseline_ids
    defined_ids=list(source_ids)+list(evidence_ids)+list(ingredient_ids)+list(food_ids)+list(obs_ids)+[f['composition_id'] for f in foods]+[x['choice_group_id'] for f in foods for x in f['choice_groups']]+[x['queue_id'] for x in queue]+[x['relationship_id'] for x in rels]+[x['staging_id'] for x in staged]
    assert len(defined_ids)==len(set(defined_ids))
    gaps={
      'IT':'지역별 조리형을 추가했으나 다양한 파스타 이름은 면 모양/기존 군과 혼동할 수 있어 모두 음식으로 세지 않음.',
      'FR':'Soupe au pistou 404, Salade lyonnaise Cache miss. 채소 수프 확장을 강제로 대체하지 않음.',
      'ES':'지역 목록에는 이름만 있는 후보가 많아 실질 구성 행만 채택. 생선·채소·콩·빵·디저트가 추가되지만 국가별 전수성이 없음.',
      'PT':'Arroz de tomate 429, Sopa de pedra/cação Cache miss, Arroz de feijão 404. Bolo de arroz는 정보상자의 달걀노른자 외에 주된 쌀 배합을 확보하지 못해 보류. 7개에서 마감.',
      'DE':'현재 독일 지역 문맥의 실질 표 행을 사용. 역사적 East Prussia만으로 현대 독일/폴란드 국가 연결을 추가하지 않음.',
      'GR':'Revithada는 이번 접근 가능한 국가 수프 행의 병아리콩 구성에 한정. 개별 업소/오븐형 전체를 검증한 것이 아님.',
      'PL':'기존 발효 호밀 수프·양배추 수프와 인접 이름들은 재추가하지 않음. 식이 적합성 배지를 만들 근거는 부족.',
      'UA':'영문 성씨/동음이의어/Cache miss가 여러 건. 현지어 문서로 일부 보완했지만 Solomakha는 정보상자와 본문 불일치·미검토 변경을 보류. 7개에서 마감.',
      'TR':'기존 kibbeh/börek 등과 겹치는 후보는 관계로 남김. 대안·복합 원료를 일률 필수로 만들지 않음.',
      'GE':'Lazeti 전통의 조지아 내 지속이 본문에 명시된 범위만 사용. Abkhazia/역사적 지리에서 현대국가를 자동 유도하지 않음. 단순 soup-name 행 일부 보류.',
      'LB':'짧은 spinach/kidney bean/zucchini stew 항목은 보류. 큐의 과거 Daoud basha 실패를 신규명 중복으로 세지 않고 국가 본문의 Daoud bacha를 채택.',
      'IR':'명명 스튜·수프의 부분 구성. 프룬 스튜 두 명칭은 관계를 남겨 음식 가족/추첨권의 과대 집계를 방지.',
    }
    feasibility=[]
    for cc in NAMES:
        cq=[q for q in queue if cc in q['country_codes']]
        resolved=sum('resolution' in q for q in cq)
        unresolved=[q for q in cq if 'resolution' not in q]
        candidate_groups={}
        for q in unresolved:
            key='Solomakha' if q['name'].startswith('Solomakha') else q['name']
            candidate_groups.setdefault(key,[]).append(q)
        candidate_statuses=[('duplicate_related_only' if any(x['status']=='duplicate_related_only' for x in qs) else 'insufficient' if any(x['status']=='insufficient' for x in qs) else 'blocked') for qs in candidate_groups.values()]
        feasibility.append({'country_code':cc,'country_name':NAMES[cc],'admitted_food_records':country_counts[cc],'discovered_curated_candidates':country_counts[cc]+len(candidate_groups),'attempted_curated_candidates':country_counts[cc]+len(candidate_groups),'assessed_candidate_path_count':country_counts[cc]+len(cq),'queue_observations':len(cq),'resolved_alternate_paths':resolved,'duplicate_related_only':candidate_statuses.count('duplicate_related_only'),'insufficient':candidate_statuses.count('insufficient'),'blocked':candidate_statuses.count('blocked'),'blocked_path_observations':sum(q['status']=='blocked' for q in cq),'gap_ko':gaps[cc],'count_scope':'curated named candidates only; alternate paths resolve to one candidate and Solomakha English/Ukrainian paths form one insufficient candidate; not all visible links or HTTP request counts','final_collection_closed':True})
    metadata={'dataset_id':'EW4-2026-10-30','date':'2026-10-30','timezone':'Asia/Seoul','stage':'fourth and final Wikipedia descriptive research staging','baseline_food_count':1083,'assigned_countries':list(NAMES),'selected_country_count_unchanged':35,'food_count':len(foods),'source_count':len(srcs),'evidence_count':len(evid),'ingredient_assertion_count':len(staged),'choice_group_count':sum(len(f['choice_groups']) for f in foods),'identity_relationship_count':len(rels),'queue_observation_count':len(queue),'dietary_false_count':0,'dietary_true_count':0,'dietary_evaluation_policy':'All 119 existing options remain UNKNOWN unless the integrator attaches separately verified scoped negatives; this delta asserts none. No new profile or parameter semantics.','reference_profiles':[],'production_eligible':False,'composition_completeness':'partial','source_policy':'freshly opened Wikipedia body, infobox or food-specific substantive rows; no snippets/list-name-only admission','attribution':'Wikipedia contributors; researcher Korean paraphrases and structured facts; no full articles/images retained','collection_closed':True,'automatic_fifth_wave':False,'qa':{'all_ids_unique':True,'all_source_evidence_refs_valid':True,'all_country_evidence_refs_valid':True,'all_choice_members_resolve':True,'all_choice_alternatives_not_independent_core':True,'staging_covers_every_ingredient':True,'navigation_group_count':len(GROUPS),'navigation_groups_do_not_drive_dietary_rules':True,'normalized_name_alias_variant_overlap_with_baseline':overlaps,'baseline_alias_variant_and_audit_names_compared':True,'baseline_queue_read_and_not_treated_as_novel_foods':True,'shared_article_urls':shared_articles,'no_bot_block_bypass':True,'false_dependency_check':'no FALSE assertions; vacuously satisfied'}}
    metadata['candidate_accounting']={k:sum(x[k] for x in feasibility) for k in ['discovered_curated_candidates','attempted_curated_candidates','admitted_food_records','duplicate_related_only','insufficient','blocked','assessed_candidate_path_count','resolved_alternate_paths','blocked_path_observations']}
    result={'metadata':metadata,'sources':srcs,'source_observations':obs,'evidence':evid,'foods':foods,'discovery_queue':queue,'identity_relationships':rels,'ingredient_option_staging':staged,'feasibility':feasibility}
    (OUT/'europe_delta.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
    lines=['# 유럽·서아시아 4차 최종 Wikipedia 음식 수집','', '2026-10-30 · Codex. 기존 1,083개와 35개 선정국은 보존했다. 아래 추가 수는 명명 음식/구성 레코드이며 서로 독립된 음식 가족 수나 룰렛 추첨권 수가 아니다. 모든 구성은 partial, production_eligible=false.','', '## 마지막 표본을 늘릴 근거가 남아 있었는가?','', '### Takeaway',f'담당 12개국에 새 명명 음식 {len(foods)}개를 구조화했다. 국가별 할당량을 맞추지 않았으며 포르투갈·우크라이나는 각 7개에서 마감했다.','', '### Cited Findings','']
    for cc in NAMES:
        sample=next(f for f in foods if f['primary_collection_country_code']==cc)
        lines.append(f"- {NAMES[cc]} {country_counts[cc]}개: {sample['name_en']} 등을 직접 확인했다. — [음식별 본문]({sample['canonical_article_url']})")
    lines+=['','### Inferences','- 기존 각국 35~39개 수준에도 지역 음식·채소·콩·수프·곡물·빵·아침 음식의 구조화 가능한 항목이 남아 있었다. 이는 전수 수집 또는 완전한 식이 판정 가능성을 뜻하지 않는다.','', '### Gaps']
    for x in feasibility:lines.append(f"- {x['country_name']}: {x['gap_ko']}")
    lines+=['','## 어떤 구성과 근거를 실제로 확보했는가?','','### Takeaway',f'{len(evid)}개 근거, {len(staged)}개 재료 진술을 출처·본문 위치·관찰일에 연결했다. OR 대안 {metadata["choice_group_count"]}군을 따로 두었고 모든 재료에 공통 용어 후보를 만들었다.','','### Cited Findings','| 국가 | 음식 | 부분 구성 요약 | 실제 읽은 위치·출처 |','|---|---|---|---|']
    for f in foods:
        e=next(e for e in evid if e['evidence_id']==f['ingredients'][0]['evidence_ids'][0])
        lines.append(f"| {NAMES[f['primary_collection_country_code']]} | {f['name_en']} | {f['description_ko']} | [{e['locator']}]({e['url']}) |")
    lines+=['','### Inferences','- 원료 표기와 탐색 대분류는 검토 전 후보이며 검증된 동의어나 식이 자동 규칙이 아니다. 복합 소스·반죽·육수·소시지는 미기재 하위 재료를 생성하지 않았다.','- 모든 기존 119개 식이 옵션은 UNKNOWN 기본값으로 유지하며 신규 TRUE·FALSE는 0건이다. 실제 업소 적합성·알레르기·인증·교차접촉을 입증하지 않는다.','','### Gaps','- 우크라이나어·포르투갈어 내용은 연구자 번역이며 현지 검수 미완료다. 관찰하지 못한 판본 ID는 null이다.','- Google 지도 검색명은 planned_untested이며 현지 메뉴명 검수나 실제 검색 검증을 하지 않았다.','', '## 중복·보류와 최종 마감 범위는 무엇인가?','','### Takeaway',f'큐 {len(queue)}행은 별도 음식 수가 아니다. 접근 실패 경로가 다른 본문으로 해결된 경우도 과거 실패를 보존하며 resolution으로 연결했다.','','### Cited Findings','| 후보/경로 | 처리 | 이유 | 출처 |','|---|---|---|---|']
    for q in queue:lines.append(f"| {q['name']} | {q['status']} | {q['reason_ko']} | [시도/본문]({q['url']}) |")
    lines+=['','| 국가 | 발견·시도 후보 | 채택 | 중복·관계만 | 근거 부족 | 접근 미확보 |','|---|---:|---:|---:|---:|---:|']
    for x in feasibility:lines.append(f"| {x['country_name']} | {x['discovered_curated_candidates']} | {x['admitted_food_records']} | {x['duplicate_related_only']} | {x['insufficient']} | {x['blocked']} |")
    counts=metadata['candidate_accounting']
    lines+=[f"총 {counts['discovered_curated_candidates']}개 선별 후보를 검토해 {len(foods)}개를 채택했다. 접근 경로 단위 관찰은 {counts['assessed_candidate_path_count']}건이며, 그중 해결된 대체 경로 {counts['resolved_alternate_paths']}건은 새 음식으로 세지 않았다. Solomakha 두 언어 경로는 근거 부족 후보 하나로 묶었다."]
    lines+=['','### Inferences','- 이름·현지 표기·별칭·변형·감사 교정명·URL을 기존 1,083개와 대조했다. 같은 cuisine 문서를 사용하더라도 별도로 명명된 실질 구성 행만 채택했다.','- Cebolada와 이를 쓴 스테이크, 프룬 스튜 두 명명형은 관계를 별도 보존했다. 별칭이나 근접한 변형에 자동으로 독립 추첨권을 부여하지 않는다.','','### Gaps','- 이번은 사용자가 요청한 4차 마지막 표본 수집이다. 보류 목록은 제5차 자동 수집 계획이 아니다. 기존 원본·119개 옵션·기존 식이 판정은 변경하지 않았다.','']
    (OUT/'europe_delta.md').write_text('\n'.join(lines))
    print(json.dumps({'foods':len(foods),'countries':dict(country_counts),'sources':len(srcs),'evidence':len(evid),'ingredients':len(staged),'choices':metadata['choice_group_count'],'queue':len(queue),'relations':len(rels)},ensure_ascii=False))

if __name__=='__main__':build()
