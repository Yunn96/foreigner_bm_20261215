import json
from pathlib import Path
from datetime import datetime, timezone

BASE=Path(__file__).parent
packet=json.loads((BASE.parent/'reader_b_packet.json').read_text())
S={}
def source(id,title,url,section,lines,paraphrase,revision=None,edited=None,warning=None,status='read'):
    S[id]={'sourceId':id,'title':title,'url':url,'status':status,
      'accessedAt':'2026-11-10T14:07:38Z','accessTimePrecision':'session completion timestamp; reads occurred 2026-11-10T14:02:00Z–14:07:38Z',
      'section':section,'readScope':lines,'paraphrase':paraphrase,'revisionId':revision,
      'visibleLastEdited':edited,'publisher':'Wikipedia contributors','language':('uk' if 'uk.wikipedia' in url else 'fr' if 'fr.wikipedia' in url else 'en'),
      'sourceQualityNote':warning or 'Wikipedia 직접 본문. 연결된 인용 원출처는 별도 검증하지 않음.'}

source('B01','Klepon','https://en.wikipedia.org/wiki/Klepon','Lead; Traditional preparation; Contemporary variations','145–149, 248–257; footer',
 '전통형은 찹쌀가루·팜슈가·코코넛이다. 현대 변형에 치즈, 소금에 절인 노른자, bolognese 등이 명시된다. 전통형과 변형을 구별한다.','1366007660','2026-07-25T18:55Z')
source('B02','Papadzules','https://en.wikipedia.org/wiki/Papadzules','Lead; Preparation','115; 130–135; history context 124–129; footer',
 '옥수수 토르티야 안에 삶은 달걀을 넣고 호박씨 소스와 토마토·고추 소스를 쓴다. 씨 소스는 epazote 국물과 섞고 씨에서 얻은 기름을 마무리에 쓴다.','1318970275')
source('B03','Kānga waru','https://en.wikipedia.org/wiki/K%C4%81nga_waru','Lead; Preparation','111–122; footer',
 '갈거나 가루 낸 옥수수에 밀가루, 설탕, 버터, 우유, 간 고구마를 섞어 싸서 찐다.','1304524572','2025-08-06T14:58Z')
source('B04','Куліш (страва)','https://uk.wikipedia.org/wiki/%D0%9A%D1%83%D0%BB%D1%96%D1%88_(%D1%81%D1%82%D1%80%D0%B0%D0%B2%D0%B0)','Lead Ukrainian definition; Історична довідка','117–133; footer',
 '우크라이나형은 고기 국물 또는 물의 기장 요리에 сало·양파·마늘을 더한다. 역사 설명에는 생선·고기 추가 및 우유·유청·버터밀크 지역형이 있다. 벨라루스 밀가루형은 별개다.','44697712','2025-02-24T12:03Z')
source('B05','Lamington','https://en.wikipedia.org/wiki/Lamington','Lead; Origins context','140–155; footer',
 '버터케이크 또는 스펀지케이크를 초콜릿 소스·코코넛으로 덮는다. 크림 또는 딸기잼을 끼운 흔한 변형도 있다.','1381936815',None,'25 October 2026 accepted revision 표시; 원료 분해는 별도 정의로 연결.')
source('B06','Gözleme','https://en.wikipedia.org/wiki/G%C3%B6zleme','Lead filling and dough paragraphs','133–140; footer',
 '반죽은 보통 밀가루·물·소금이며 버터 또는 기름을 바른다. 충전물은 쇠고기·양고기·해산물·sujuk·pastirma·여러 채소·치즈·달걀 등으로 다양하다. 나열은 모두 동시 필수가 아니다.','1362554560','2026-07-04T19:12Z')
source('B07','Tihlo','https://en.wikipedia.org/wiki/Tihlo','Lead; Overview','112–123; footer',
 '보리 반죽 공과 고기·berbere 소스로 설명한다. 조리 설명에서는 매운 고기 스튜가 담긴 그릇 주변에 공을 두고 찍어 먹는다. tsebhi가 재료표에 있다.','1352913834','2026-05-07T00:45Z','짧은 문서이며 footer에 failed verification 분류. 사진의 요구르트는 일반 구성으로 사용하지 않음.')
source('B08','Sosatie','https://en.wikipedia.org/wiki/Sosatie','Lead; Preparation','125–134; footer',
 '고기 꼬치이며 보통 양고기다. 조리법이 다양하고 쇠고기·닭고기도 예시다. 양파·마늘·칠리·커리잎·타마린드 양념과 꼬치 사이 양파 등을 설명한다.','1373642512')
source('B09','Afghan (biscuit)','https://en.wikipedia.org/wiki/Afghan_(biscuit)','Infobox; Lead','121–125; footer',
 '밀가루·버터·콘플레이크·설탕·코코아로 만든 비스킷 위에 초콜릿 아이싱과 호두를 얹는다. 버터 비율이 높다고 설명한다.','1369762646')
source('B10','Pommes Anna','https://en.wikipedia.org/wiki/Pommes_Anna','Lead; Ingredients','122–129; footer',
 '얇은 감자를 많은 녹인 버터로 굽는다. 기본 설명은 감자·버터이며 소금·후추로 간한다. 치즈·버섯 등을 넣는 변형을 별도 언급한다.','1377292815','2026-09-28T19:08Z')
source('B11','Burmese cuisine','https://en.wikipedia.org/wiki/Burmese_cuisine','Dishes and ingredients → Noodles, Ohn-no khauk swè entry','270–276 including exact row 271; footer',
 '해당 항목은 코코넛밀크 국물의 커리 닭고기와 밀면으로 Ohn-no khauk swè를 설명한다. 이웃 음식 재료는 옮기지 않았다.','1373809717')
source('B12','Pasta al pomodoro','https://en.wikipedia.org/wiki/Pasta_al_pomodoro','Lead and infobox','120–124; footer',
 '토마토·올리브유·마늘·바질·소금을 보통 사용하는 파스타로 설명한다. typical이라는 한정을 유지한다.','1294795435','2025-06-09T21:01Z')
source('B13','Shawarma','https://en.wikipedia.org/wiki/Shawarma','Lead; Preparation; Regional varieties → Middle East','197–203, 216–226; footer',
 '고기 회전구이로 정의하지만 lead 대안에는 falafel도 적혀 있다. 양·닭·칠면조·소·송아지 대안과 지역별 마늘 소스를 설명한다. 루마니아만의 구성은 제시하지 않는다.','1384437009',None,'lead의 falafel 대안과 육류 중심 Preparation 사이 범위 긴장; 모든 대안을 육류로 합산하지 않음.')
source('B14','Romanian cuisine','https://en.wikipedia.org/wiki/Romanian_cuisine','List of dishes → Meat, Shawarma entry','250–257, exact row 252; footer',
 'Shawarma를 현지에서 șaormă로 부르며 인기 길거리 음식이라고 연결한다. 루마니아 특유의 재료 목록은 해당 행에 없다.','1379461840','2026-10-10T03:40Z')
source('B15','Saudi Arabian cuisine','https://en.wikipedia.org/wiki/Saudi_Arabian_cuisine','Traditional cuisine → Foods and dishes, Bukhari rice row','169 plus neighbouring table context; footer',
 '일반 meat를 ghee 또는 clarified butter에 볶고 병아리콩·잘게 썬 양파·토마토즙·후추·커민·당근·쌀을 넣는다. 고기의 종은 그 행에 없다.','1349678308','2026-04-18T12:13Z')
source('B16','Maeun-tang','https://en.wikipedia.org/wiki/Maeun-tang','Lead, preparation paragraphs; infobox','121–135; footer',
 '생선이 주재료이고 양파·마늘을 넣고 다시 마늘 등으로 간한다. 게·조개·굴은 추가 가능이다. 재료표의 일반 meat는 종이 없다.','1295434938','2025-06-13T18:52Z','문서에 추가 인용 필요 경고가 있음.')
source('B17','Belgian cuisine','https://en.wikipedia.org/wiki/Belgian_cuisine','Savoury dishes → Waterzooi','239–245, exact row 243; footer',
 'Waterzooi를 닭 또는 생선, 채소, 크림, 달걀의 수프로 설명한다.','1383384959','2026-11-02T11:57Z')
source('B18','Hungarian cuisine','https://en.wikipedia.org/wiki/Hungarian_cuisine','Typical Hungarian dishes → Main courses → Paprikás krumpli','295–300; footer',
 '감자·붉은 고춧가루·맵거나 순한 kolbász의 스튜다. 어린이용으로 virsli가 때때로 기존 소시지를 일부 대체한다.','1381171011',None,'주변 다른 감자 요리 재료는 가져오지 않음.')
source('B19','Culture of Tanzania','https://en.wikipedia.org/wiki/Culture_of_Tanzania','Cuisine','272–279, exact dish clause 274; footer',
 'ndizi-nyama는 plantains with meat로만 설명한다. 주변 mishkaki의 beef를 이 음식의 종으로 옮기지 않았다.','1360644248','2026-06-22T19:11Z')
source('B20','Cuisine algérienne','https://fr.wikipedia.org/wiki/Cuisine_alg%C3%A9rienne','Spécialités culinaires → Les pâtes alimentaires','391–404, exact Dwida paragraphs 401–402; footer',
 'Dwida는 가는 파스타다. Jijel형은 닭·kadid·병아리콩·사프란·계피를, Annaba형은 소금·후추 넣은 농축 우유 수프와 때때로 생치즈를 기술한다. 절 도입부는 전통 파스타에 삶은 달걀을 더하는 관습을 언급한다.','240791953')
source('B21','Khao jee pâté','https://en.wikipedia.org/wiki/Khao_jee_p%C3%A2t%C3%A9','Lead preparation; identity distinction','112–115; footer',
 '바게트에 돼지간 파테를 바르고 돼지고기 또는 라오 소시지, 채소, 샬롯 또는 양파를 넣는다. jeow bong 또는 칠리소스는 때때로 넣는다. 달걀 코팅 찹쌀 Khao jee는 별개다.','1290980811','2025-05-18T09:32Z')
source('B22','Ohn no khao swè','https://en.wikipedia.org/wiki/Ohn_no_khao_sw%C3%A8','Infobox; Lead preparation and variations','119–139; footer',
 '닭·코코넛밀크 국물·밀면·병아리콩가루에 삶은 달걀·생양파 등을 더하고 fish sauce를 뿌린다고 기술한다. 일부형은 코코넛밀크를 evaporated milk로 바꾼다.','1376045000','2026-09-21T18:11Z','본문에 suspected AI-generated text 경고가 있음. 변형 대체물은 무가당 농축유(evaporated milk)이며 sweetened condensed milk로 판독하지 않음.')
source('B23','Butter cake','https://en.wikipedia.org/wiki/Butter_cake','Lead and infobox','124–126; footer',
 '버터가 주요 재료이며 기본 구성으로 버터·설탕·달걀·밀가루·팽창제를 명시한다.','1346417496','2026-03-31T18:39Z')
source('B24','Sponge cake','https://en.wikipedia.org/wiki/Sponge_cake','Lead','171–178; footer',
 '달걀흰자·밀가루·설탕으로 만든다고 정의한다. 노른자는 대부분에 있으나 없는 종류도 있고 버터는 일부 종류다.','1384419117')
source('B25','Salo (food)','https://en.wikipedia.org/wiki/Salo_(food)','Lead terminology','159–161; footer',
 '영어 문서는 돼지 피하지방을 염장한 식품으로 좁게 설명한다. 우크라이나 연결 정의와 범위가 달라 Kulish의 필수 돼지 판정에는 사용하지 않았다.','1379107669',None,'정의어 범위 비교용; exact Ukrainian raw term을 이 영어 제품 정의로 치환하지 않음.')
source('B26','Bolognese sauce','https://en.wikipedia.org/wiki/Bolognese_sauce','Lead and infobox','158–162; footer',
 '육류 소스이며 소고기·송아지·돼지·pancetta 대안, 양파·셀러리·당근, 토마토·와인·우유가 제시된다. 소고기와 흔한 돼지고기 조합을 본문에서 기술한다.','1376494437')
source('B27','Pasta','https://en.wikipedia.org/wiki/Pasta','Lead; Categories context','246–256; search returned Italian category text 490–494 not used for universal recipe; footer',
 '보통 밀가루 반죽을 물 또는 달걀로 섞는 음식으로 정의한다. 특정 파스타가 달걀형인지 물형인지는 이 일반 정의만으로 정하지 못한다.','1376158579')
source('B28','Waterzooi','https://en.wikipedia.org/wiki/Waterzooi','Lead; Varieties; Fish; Meat','134–153; footer',
 '모든 버전의 국물 바탕에 노른자·크림을 쓴다고 설명한다. 닭 또는 생선을 넣고 양파·리크 등이 있다. 닭은 생선의 대안이며 나머지 재료는 같다고 한다.','1352191927')
source('B29','Hungarian sausages','https://en.wikipedia.org/wiki/Hungarian_sausages','Lead; preparation; Kolbász','119–139; footer',
 '고기를 다져 소시지를 만들며 원료 예시에 돼지·소·말·멧돼지·양과 기타 재료가 있다. garlic 추가는 조건부 설명도 있고 kolbász 정의에는 마늘 양념이 있다. 종별 조합이 여러 개다.','1356113698','2026-05-25T20:50Z','추가 인용 필요 경고. may contain 및 if garlic 한정을 보존.')
source('B30','Jeow bong','https://en.wikipedia.org/wiki/Jeow_bong','Lead and infobox','121–124; footer',
 '마늘·fish sauce를 넣는 칠리 소스이며 물소 또는 돼지 껍질을 특징 재료로 설명한다.','1295472932','2025-06-14T00:31Z')
source('B31','Berbere','https://en.wikipedia.org/wiki/Berbere','Lead','137; footer',
 '보통 포함하는 향신료 중 garlic이 있다. 보통이라는 정의를 필수로 바꾸지 않는다.','1319867158','2025-11-01T10:41Z')
source('B32','Wat (food)','https://en.wikipedia.org/wiki/Wat_(food)','Lead; Overview; Doro wat context','131–147; variant context 153–160; footer',
 'Tsebhi 동의 명칭이며 닭·소·양·채소·양념 버터 등을 쓸 수 있다. 일반 조리 설명은 양파부터 시작한다. Tihlo 속 스튜의 정확한 종류는 따로 확정하지 않는다.','1382449001')
source('B33','Qadid attempted English page','https://en.wikipedia.org/wiki/Qadid','No content','open attempt; tool reported cache miss',
 '영어 경로는 cache miss로 본문을 읽지 못했다.',None,None,'차단 우회 없음. 음식 원문의 공개 프랑스어 링크로 이동.',status='unavailable')
source('B34','Sujuk','https://en.wikipedia.org/wiki/Sujuk','Lead and infobox','155–159; footer',
 '분쇄 고기·동물 지방이 주성분이며 보통 소 또는 양이라고 한다. garlic도 재료표에 있다.','1376323411')
source('B35','Pastirma','https://en.wikipedia.org/wiki/Pastirma','Preparation and usage','160–161; footer',
 '건조육에 garlic 등을 넣은 향신료 페이스트를 입힌다. 소고기가 흔하지만 낙타·양·염소·물소도 지역별로 쓴다.','1365369518')
source('B36','Сало','https://uk.wikipedia.org/wiki/%D0%A1%D0%B0%D0%BB%D0%BE','Lead exact linked definition','160–163; footer',
 '동물 피하지방, 가장 흔히 돼지 것으로 정의한다. 녹인 소·양 지방의 별도 명칭도 설명하지만 Kulish에 그 형태를 넣는다는 진술은 아니다.','47162132','2026-01-04T14:25Z')
source('B37','Kaddid','https://fr.wikipedia.org/wiki/Kadid','Lead; Technique de préparation','123–140; Consommation context 161–166; footer',
 '소금에 절여 말린 고기이며 일반적으로 양고기라고 한다. Dwida의 kadid 원료가 반드시 양인지는 미확정이다.','212743923',None,'도구는 1.7 years ago crawl 표시. 현재 조회한 공개 본문 버전이 최신이라고 독립 확인하지 못함.')

E=['E001','E002','E003','E004']; ALL=[o['optionId'] for o in packet['options']]
cases=[]
def ing(id,raw,pres,ss,scope,opts=(),why='',choice=None,parent=None,defs=None):
    d={'id':id,'raw':raw,'presence':pres,'sourceIds':ss,'scope':scope,'choiceGroup':choice,
       'excludedOptionIds':list(opts),'mappingRationale':why or '열람 범위의 명명 재료; 해당 9개 제외항목에 직접 대응하지 않음.'}
    if parent: d['parentIngredientId']=parent; d['definitionSourceIds']=defs
    return d
def choice(id,branch,required=False,exhaustive=False): return {'id':id,'required':required,'exhaustive':exhaustive,'branchId':branch}
def case(fid,ss,ingredients,scope,variants=(),unc=(),overrides=None):
    p=next(x for x in packet['cases'] if x['foodId']==fid)
    opts=[]
    for oid in ALL:
        evidence=[i for i in ingredients if oid in i['excludedOptionIds']]
        state='definite_conflict' if any(i['presence']=='core' and i['choiceGroup'] is None for i in evidence) else ('possible_conflict' if evidence else 'no_documented_conflict')
        why=('필수 직접 구성/정의에 해당 제외재료가 명시됨.' if state=='definite_conflict' else '일부 변형·보통 구성·대안 또는 정의 하위성분에 해당함; 필수로 확대하지 않음.' if evidence else '읽은 구간에서 이 제외재료를 확인하지 못함. 부재·적합·TRUE를 뜻하지 않음.')
        if overrides and oid in overrides: state,why=overrides[oid]
        if state=='unassessed' and not evidence:
            unresolved={'WP_D1220':['u2','u5'],'WP_D461':['t2','t5'],'WP_D516':['s1'],
              'WP6_OT_006':['b1'],'WP7_AS_005':['m4'],'WP7_OT_021':['n2'],'WP7_OT_099':['d3','d4']}
            evidence=[i for i in ingredients if i['id'] in unresolved.get(fid,[])]
        sids=list(dict.fromkeys(s for i in evidence for s in i['sourceIds'])) or [s for s in ss if S[s]['status']=='read']
        opts.append({'optionId':oid,'status':state,'evidenceIngredientIds':[i['id'] for i in evidence],'sourceIds':sids,'rationale':why})
    cases.append({'caseId':p['caseId'],'foodId':fid,'assignmentRole':p['assignmentRole'],'nameEn':p['nameEn'],
      'scopeResolution':{'status':scope[0],'description':scope[1],'namedVariants':list(variants)},
      'sources':[S[s] for s in ss],'ingredients':ingredients,'options':opts,
      'uncertainties':list(unc)+['읽은 설명은 실제 업소의 완전 레시피·모든 성분의 부재를 입증하지 않는다.']})

case('WP_D036',['B01','B26'],[
 ing('k1','glutinous rice flour; palm sugar; grated coconut','core',['B01'],'traditional Klepon'),
 ing('k2','cheese / cheddar','variant',['B01'],'modern filling or coating',['E001','E004'],'명명된 유제품 변형.'),
 ing('k3','salted egg yolk','variant',['B01'],'modern filling',['E001','E003'],'명명된 달걀 변형.'),
 ing('k4','bolognese','variant',['B01'],'modern filling'),
 ing('k5','beef; pork; milk; onion','variant',['B01','B26'],'definition of optional bolognese filling',E+['E005','P001','P002','P008'],'beef→E001–E005/P002; pork→E001–E005/P001; milk→E001/E004; onion→P008. 선택 정의만 연결.',parent='k4',defs=['B26']),
 ing('k6','pandan or suji; tapioca; sweet potato; yam; chocolate; bean paste','variant',['B01'],'colour/base/filling alternatives')],
 ('partial','전통 기본형과 현대 변형을 분리. Malaysia라는 문맥으로 변형을 제거하거나 강제 선택하지 않음.'),['traditional','cheese','salted egg','bolognese'],['Bolognese의 실제 채택 형태·초콜릿 등 복합물 내부는 미확정.'])
case('WP_D1011',['B02'],[
 ing('p1','hard-boiled eggs','core',['B02'],'Papadzules filling',['E001','E003'],'명시적 달걀 충전.'),
 ing('p2','corn tortillas; pumpkin seeds; epazote broth; tomato; chilli; pumpkin-seed oil','core',['B02'],'described preparation')],
 ('resolved','현대 Papadzules의 명명된 기본 조리 설명.'),unc=['epazote broth를 육류 육수로 추정하지 않음. 소스의 미기재 부재료는 미확인.'])
case('WP_D1079',['B03'],[
 ing('w1','butter; milk','core',['B03'],'Preparation dough',['E001','E004'],'버터·우유 직접 명시.'),
 ing('w2','corn / cornmeal; flour; sugar; kūmara','core',['B03'],'Preparation dough')],('resolved','Kānga waru preparation의 재료를 사용.'),unc=['다른 조리형 또는 대체 우유에 대한 전수 근거는 없다.'])
case('WP_D1220',['B04','B36','B25'],[
 ing('u1','пшоно (millet)','core',['B04'],'Ukrainian millet form'),
 ing('u2','сало','core',['B04','B36'],'fat mixed into Ukrainian millet form',E,'연결된 우크라이나 정의에서 동물 피하지방.'),
 ing('u3','pig fat, usually','typical',['B04','B36'],'source-linked salo definition',E+['E005','P001'],'найчастіше는 보통이며 돼지 필수 아님.',parent='u2',defs=['B36']),
 ing('u4','цибуля; часник (onion; garlic)','core',['B04'],'Ukrainian millet form',['P008'],'직접 양파·마늘.'),
 ing('u5','meat broth','optional',['B04'],'broth OR water',E,'고기 국물 가지; 물 대안 있음.',choice('u-liquid','meat-broth',True,True)),
 ing('u6','water','optional',['B04'],'broth OR water',choice=choice('u-liquid','water',True,True)),
 ing('u7','fish','variant',['B04'],'historical addition',E+['P003'],'생선 추가형.'),
 ing('u8','milk; whey; buttermilk','variant',['B04'],'right-bank Polissia millet forms',['E001','E004'],'지역 유제품형.')],
 ('partial','우크라이나 기장형을 판독. 벨라루스 밀가루형 제외. 원문 сало의 종은 필수로 고정되지 않음.'),['milk','whey','buttermilk','fish addition'],
 ['영어 Salo (food)의 돼지 염장식품 정의를 우크라이나어의 더 넓은 지방 단어에 강제하지 않았다.','일반 고기 국물·지방의 소 유래 여부는 미확인.'],
 {'P002':('unassessed','сало와 일반 고기 국물의 종 미상. 정의의 rendered cattle tallow 설명은 이 조리형 채택 근거가 아님.')})
case('WP_D145',['B05','B23','B24'],[
 ing('l1','butter cake','core',['B05'],'cake base',choice=choice('l-base','butter-cake',True,True)),
 ing('l2','sponge cake','core',['B05'],'cake base',choice=choice('l-base','sponge-cake',True,True)),
 ing('l3','eggs','core',['B05','B23'],'butter-cake defining composition',['E001','E003'],'정의에 basic ingredients로 명시.',choice=choice('l-base-eggs','butter-cake',True,True),parent='l1',defs=['B23']),
 ing('l4','egg whites','core',['B05','B24'],'sponge-cake defining composition',['E001','E003'],'정의 made with의 흰자. 노른자만 선택적.',choice=choice('l-base-eggs','sponge-cake',True,True),parent='l2',defs=['B24']),
 ing('l5','butter','variant',['B05','B23'],'butter-cake branch',['E001','E004'],'버터케이크 가지에만 필수.',parent='l1',defs=['B23']),
 ing('l6','cream','variant',['B05'],'common sandwich filling',['E001','E004'],'잼 대안도 있음.'),
 ing('l7','chocolate sauce; desiccated coconut','core',['B05'],'coating'),
 ing('l8','strawberry jam','variant',['B05'],'sandwich filling')],
 ('partial','두 명명 케이크 바탕의 완결 OR를 연결 정의로 분해. 버터·크림은 모든 가지의 필수가 아님.'),['butter-cake base','sponge-cake base','cream or jam sandwich'],
 ['케이크의 명명 정의 범위에서 달걀을 판단하며 임의 개량·대체 레시피의 모든 존재를 부정하지 않는다. 초콜릿 소스 내부 미확인.'],
 {o:('definite_conflict','필수 cake base의 명시적 두 가지 모두 직접 읽은 정의에서 달걀을 기본/정의 재료로 명시. OR 전체에 해당.') for o in ['E001','E003']})
case('WP_D389',['B06','B34','B35'],[
 ing('g1','flour; salt; water','typical',['B06'],'usually unleavened dough'),
 ing('g2','butter','optional',['B06'],'brushing: butter OR oil',['E001','E004'],'oil 대안 존재.',choice=choice('g-fat','butter',True,True)),
 ing('g3','oil','optional',['B06'],'brushing',choice=choice('g-fat','oil',True,True)),
 ing('g4','minced beef; lamb','variant',['B06'],'filling',E+['E005','P002'],'둘 다 E001–E005; beef만 P002. 여러 충전물 중 선택.'),
 ing('g5','fresh or smoked seafood','variant',['B06'],'filling',E+['P003'],'해산물 충전물 대안.'),
 ing('g6','leek; onion; scallion; shallot; garlic','variant',['B06'],'vegetable filling',['P008'],'명명 채소 대안.'),
 ing('g7','cheeses','variant',['B06'],'filling',['E001','E004'],'유제품 충전.'),
 ing('g8','eggs','variant',['B06'],'filling',['E001','E003'],'달걀 충전.'),
 ing('g9','sujuk','variant',['B06'],'filling'),
 ing('g10','usual beef/lamb; garlic','variant',['B06','B34'],'sujuk definition',E+['E005','P002','P008'],'beef/lamb→E001–E005; beef→P002; garlic→P008. 정의의 보통 성분.',parent='g9',defs=['B34']),
 ing('g11','pastirma','variant',['B06'],'filling'),
 ing('g12','usual beef; garlic coating','variant',['B06','B35'],'pastirma definition',E+['E005','P002','P008'],'beef→E001–E005/P002; garlic→P008. 선택 충전물.',parent='g11',defs=['B35'])],
 ('partial','종류를 지정하지 않은 stuffed turnover. 충전물 목록은 비완결 선택 목록.'),['meat','seafood','cheese','vegetable','egg'],['복합 치즈·소시지의 모든 성분이나 돼지 부재는 확인하지 못했다.'])
case('WP_D461',['B07','B31','B32'],[
 ing('t1','barley dough','core',['B07'],'balls'),
 ing('t2','meat sauce / spicy meat stew','core',['B07'],'composed dish; covered or shared dipping bowl',E,'직접 명명된 고기. 일반 meat를 특정 종으로 변환하지 않음.'),
 ing('t3','berbere','core',['B07'],'sauce'),
 ing('t4','garlic','typical',['B07','B31'],'berbere definition',['P008'],'보통 포함 성분.',parent='t3',defs=['B31']),
 ing('t5','tsebhi','core',['B07'],'sauce/stew named in ingredient box'),
 ing('t6','chicken; beef; lamb; clarified butter; onion','variant',['B07','B32'],'tsebhi definition',E+['E005','P002','P008'],'세 육류→E001–E005; beef→P002; butter→E001/E004; onion→P008. 스튜형 미선택.',parent='t5',defs=['B32'])],
 ('partial','본문 고기 소스를 포함한 Tihlo를 대상. 보리 공만 따로 판독하지 않음.'),['covered presentation','shared dipping stew'],
 ['고기 종 미상. Tsebhi의 예시는 가능한 원료이며 Tihlo의 필수 종이 아니다. 사진 캡션 요구르트는 적용하지 않음.'],
 {'P001':('unassessed','직접 meat의 종을 모름; 읽은 tsebhi 예시도 돼지 채택·부재를 해결하지 않음.'),'P003':('unassessed','직접 meat의 종을 모름. 일반 용어만으로 해산물 성분 여부 확정 불가.')})
case('WP_D516',['B08'],[
 ing('s1','meat','core',['B08'],'skewered cubed meat',E,'직접 generic meat 필수.'),
 ing('s2','lamb / mutton','typical',['B08'],'usual meat',E+['E005'],'usually 양고기.'),
 ing('s3','beef; chicken','variant',['B08'],'recipe examples',E+['E005','P002'],'둘 다 E001–E005; beef만 P002. 변동 조리법의 예시.'),
 ing('s4','onions; garlic','typical',['B08'],'described marinade; onions also skewered',['P008'],'조리법 다양성 문맥의 양념 설명.'),
 ing('s5','chillies; curry leaves; tamarind; dried apricots; peppers; prunes','typical',['B08'],'marinade/skewer examples')],
 ('partial','generic Sosatie. 일반 meat와 usually lamb 및 여러 예시를 구별.'),['lamb','beef','chicken'],['열거한 육류가 모든 가능한 종을 완결했다는 문구 없음.'],
 {'P001':('unassessed','필수 generic meat의 종이 미상이며 돼지 언급 없음.'),'P003':('unassessed','generic meat에 대한 모든 기원 미확정; 육상 예시만으로 부재 판단 불가.')})
case('WP_D622',['B09'],[
 ing('a1','butter','core',['B09'],'biscuit dough',['E001','E004'],'직접 기본 버터.'),
 ing('a2','flour; cornflakes; sugar; cocoa; chocolate icing; walnut','core',['B09'],'biscuit and topping')],
 ('resolved','뉴질랜드 Afghan biscuit 명명 범위.'),unc=['콘플레이크·아이싱 내부 성분은 완전히 읽지 않았고 달걀 부재도 확정하지 않는다.'])
case('WP_D771',['B10'],[
 ing('an1','butter / clarified butter','core',['B10'],'potato layers',['E001','E004'],'직접 버터 기본.'),
 ing('an2','potatoes; salt; pepper','core',['B10'],'base preparation'),
 ing('an3','cheese','variant',['B10'],'variant addition',['E001','E004'],'변형 치즈.')],('resolved','기본 Pommes Anna와 추가 변형을 구분.'),['cheese','artichoke/truffle/mushroom'])
case('WP5_ASX_024',['B11','B22'],[
 ing('o1','chicken','core',['B11','B22'],'curried chicken in broth',E+['E005'],'두 음식 문서에서 직접 닭 명시.'),
 ing('o2','wheat noodles; coconut milk; gram flour','core',['B11','B22'],'soup'),
 ing('o3','egg noodles; hard-boiled eggs','core',['B22'],'noodles and added toppings',['E001','E003'],'직접 본문/재료표의 달걀.'),
 ing('o4','sliced raw onions','core',['B22'],'added to bowl, not separate side',['P008'],'are added로 기술; optional 단어 없음.'),
 ing('o5','fish sauce','core',['B22'],'drizzled into bowl',['E001','E002','E003','E004','P003'],'본문 직접 fish sauce 마무리.'),
 ing('o6','evaporated milk','variant',['B22'],'some versions replace coconut milk',['E001','E004'],'일부 조리형 대체 유제품.')],
 ('partial','일반 닭 코코넛 수프와 토핑 포함 설명. 별도 shwe taung dry-noodle 요리는 본체에 강제하지 않음.'),['evaporated-milk variant'],
 ['B22 문서에 AI 생성 의심 경고. 추가 토핑·fish sauce 진술의 외부 인용 원출처는 별도 대조하지 못함.','본문이 단정 서술한 토핑을 구조상 포함으로 판독했으나 실제 모든 조리형 필수 여부는 별도 한계.'])
case('WP5_EU_003',['B12','B27'],[
 ing('pa1','pasta','core',['B12'],'dish base'),
 ing('pa2','eggs','optional',['B12','B27'],'generic pasta dough: water OR eggs',['E001','E003'],'보통 정의의 달걀 가지; 실제 사용 면의 종류 미확인.',parent='pa1',defs=['B27']),
 ing('pa3','garlic','typical',['B12'],'typically prepared sauce',['P008'],'typically 한정 보존.'),
 ing('pa4','tomato; olive oil; basil; salt','typical',['B12'],'sauce')],
 ('partial','일반 이름의 파스타와 typical sauce. 특정 면 종류 미지정.'),['water dough','egg dough'],['파스타 정의의 선택 대안을 달걀 필수로 합산하지 않았다. 치즈는 이 음식 원문에 명시되지 않았다.'])
case('WP5_EUX_025',['B13','B14'],[
 ing('sh1','lamb; mutton; chicken; turkey; beef; veal','variant',['B13'],'global shawarma meat alternatives',E+['E005','P002'],'명시적 육류 대안. falafel도 있어 전체 필수 아님.',choice=choice('sh-protein','meats',True,False)),
 ing('sh2','falafel','variant',['B13'],'lead alternative',choice=choice('sh-protein','falafel',True,False)),
 ing('sh3','garlic sauce / garlic','variant',['B13'],'Middle Eastern styles, not established Romanian formula',['P008'],'지역별 소스의 가능성만.'),
 ing('sh4','egg white','optional',['B13'],'toum in Middle Eastern chicken style',['E001','E003'],'starch 대안 존재.'),
 ing('sh5','flatbread; chopped vegetables; condiments','typical',['B13'],'sandwich/wrap')],
 ('partial','Romanian 문서는 이름·현지 연결만 확인. 성분은 global Shawarma 범위이며 특정 Romanian recipe를 식별하지 못함.'),['meat alternatives','falafel alternative','Middle Eastern sauce styles'],
 ['lead의 falafel와 고기 중심 Preparation이 공존하므로 육류 필수 전체 합산 안 함.','지역 마늘 소스를 Romanian 필수로 이식하지 않음. 기타 소스·빵 내부 미확인.'])
case('WP6_OT_006',['B15'],[
 ing('b1','meat','core',['B15'],'Saudi Bukhari rice',E,'직접 meat; 종은 명시 안 됨.'),
 ing('b2','ghee / clarified butter','core',['B15'],'frying fat',['E001','E004'],'두 표현 모두 유제품 버터.'),
 ing('b3','finely chopped onions','core',['B15'],'kushnah addition',['P008'],'직접 양파 명명.'),
 ing('b4','ground chickpeas; tomato juice; pepper; cumin; carrot; rice','core',['B15'],'row preparation')],
 ('partial','Saudi Bukhari rice 행은 식별했지만 meat의 종은 명시하지 않음.'),unc=['다른 사우디 음식의 chicken·종 정보를 전이하지 않음.'],
 overrides={o:('unassessed','직접 generic meat의 기원이 미해결. 이 행만으로 해당 종/육상 여부를 정할 수 없음.') for o in ['E005','P001','P002','P003']})
case('WP7_AS_005',['B16'],[
 ing('m1','fresh or saltwater fish','core',['B16'],'main soup ingredient',E+['P003'],'생선 직접 필수.'),
 ing('m2','onion; garlic','core',['B16'],'added vegetables and seasoning',['P008'],'직접 기본 추가·양념.'),
 ing('m3','crabs; clams; oysters','optional',['B16'],'additional shellfish',E+['P003'],'can also be added.'),
 ing('m4','meat','typical',['B16'],'infobox generally used, species unspecified',E,'종 미상; 생선 이외 육상 고기로 간주하지 않음.'),
 ing('m5','gochujang; chilli; radish; greens; soy sauce','core',['B16'],'described soup'),
 ing('m6','zucchini; tofu','optional',['B16'],'sometimes added')],
 ('resolved','생선 중심 매운탕. 물고기 종류와 추가 조개류 대안은 분리.'),unc=['일반 meat 표기의 육상/돼지/소 여부와 고추장·간장 내부는 미확인.'],
 overrides={o:('unassessed','generally used meat 표기는 종을 밝히지 않으며 육상/특정 포유류로 옮길 수 없음.') for o in ['E005','P001','P002']})
case('WP7_EU_018',['B17','B28'],[
 ing('z1','fish','core',['B17','B28'],'protein alternative',E+['P003'],'필수 OR 생선 가지.',choice=choice('z-protein','fish',True,True)),
 ing('z2','chicken','core',['B17','B28'],'protein alternative',E+['E005'],'필수 OR 닭 가지.',choice=choice('z-protein','chicken',True,True)),
 ing('z3','egg yolks','core',['B17','B28'],'all versions soup base',['E001','E003'],'all versions 명시.'),
 ing('z4','cream','core',['B17','B28'],'all versions soup base',['E001','E004'],'all versions 명시.'),
 ing('z5','onions; leeks','core',['B28'],'vegetables in stew',['P008'],'직접 채소 목록; 닭 대안도 나머지 같음.'),
 ing('z6','vegetable broth; carrots; celery; potatoes; herbs','core',['B28'],'soup base and vegetables')],
 ('resolved','Waterzooi 전체 이름에 fish/chicken 완결 OR가 명시됨.'),['fish / Viszooitje','chicken / Kippenwaterzooi'],unc=['물고기별 종류는 서로 대안이며 닭·생선을 함께 필수로 보지 않음.'],
 overrides={'E002':('definite_conflict','필수 fish OR chicken의 모든 가지가 동물 살 조건에 해당. E005/P003은 각각 일부 가지만 해당.')})
case('WP7_EU_146',['B18','B29'],[
 ing('pk1','potatoes; ground red pepper','core',['B18'],'stew'),
 ing('pk2','kolbász (spicy or mild sausage)','core',['B18'],'sausage in stew'),
 ing('pk3','meat in kolbász','core',['B18','B29'],'defined sausage preparation',E,'정의 조리 본문 meat와 smoked sausage 정체성.',parent='pk2',defs=['B29']),
 ing('pk4','pork; beef; horse; boar; lamb; garlic','typical',['B18','B29'],'possible kolbász composition',E+['E005','P001','P002','P008'],'명명 육류→E001–E005; pork→P001; beef→P002; garlic→P008. may contain/if garlic 보존.',parent='pk2',defs=['B29']),
 ing('pk5','frankfurter / virsli','optional',['B18'],'sometimes partly replaces kolbász')],
 ('partial','Paprikás krumpli의 sausage stew 설명. 소시지 세부 품종은 지정하지 않음.'),['spicy kolbász','mild kolbász','partial virsli replacement'],['같은 표의 Rakott krumpli 달걀·bacon·양파를 옮기지 않음. 세부 소시지 배합 미확정.'])
case('WP7_OT_021',['B19'],[
 ing('n1','plantains','core',['B19'],'ndizi-nyama'),
 ing('n2','meat','core',['B19'],'ndizi-nyama',E,'직접 일반 meat만 확인.')],
 ('partial','문서 내 정확한 ndizi-nyama 구절은 확인. 요리법·종은 매우 부분적.'),unc=['주변 grilled beef는 다른 음식이며 이 음식의 cattle 근거가 아님. 양념·지방·액체도 미기재.'],
 overrides={o:('unassessed','이 음식의 직접 meat 종/기원이 미해결이며 문서에 추가 구성 없음.') for o in ['E005','P001','P002','P003']})
case('WP7_OT_099',['B20','B33','B37'],[
 ing('d1','dwida fine pasta','core',['B20'],'generic pasta/dish name'),
 ing('d2','chicken','variant',['B20'],'Jijel preparation',E+['E005'],'명명된 지역 조리형에 한정.'),
 ing('d3','kadid','variant',['B20'],'Jijel preparation'),
 ing('d4','dried meat; usually mutton','variant',['B20','B37'],'kadid definition in Jijel form',E+['E005'],'정의에서 usually mutton, 필수 종 아님.',parent='d3',defs=['B37']),
 ing('d5','concentrated milk','variant',['B20'],'Annaba soup',['E001','E004'],'다른 지역 조리형의 유제품.'),
 ing('d6','fresh cheese','optional',['B20'],'Annaba soup sometimes addition',['E001','E004'],'parfois의 선택 추가.'),
 ing('d7','hard-boiled eggs','typical',['B20'],'section-wide traditional pasta custom, not Dwida-specific',['E001','E003'],'범용 관습 설명을 특정 Dwida 필수로 승격하지 않음.'),
 ing('d8','chickpeas; saffron; cinnamon','variant',['B20'],'Jijel preparation')],
 ('partial','Dwida는 파스타명이며 Jijel·Annaba 조리형을 구별. Algeria 국가는 둘 중 하나를 선택하지 않음.'),['Jijel chicken/kadid','Annaba milk soup'],
 ['두 지역형은 완결 전체 레시피 OR로 선언되지 않았으므로 E001도 전체 필수로 합산하지 않음.','파스타 반죽 내부·kadid 정확한 종 미확인. Qadid 영어 cache miss, 원문 연결 프랑스어는 읽음.'],
 {o:('unassessed','Jijel kadid의 실제 종은 미확정. 일반 meat/usually mutton으로 이 종 여부를 확정하지 않음.') for o in ['P001','P002','P003']})
case('WP9_AS_012',['B21','B30'],[
 ing('j1','pork liver pâté','core',['B21'],'spread',E+['E005','P001'],'직접 돼지간 파테; 다른 충전 대안과 독립된 기본.'),
 ing('j2','pork','optional',['B21'],'pork OR Lao sausage stuffing',E+['E005','P001'],'돼지고기 가지.'),
 ing('j3','Lao sausage','optional',['B21'],'pork OR Lao sausage stuffing'),
 ing('j4','shallots','core',['B21'],'aromatic alternative',['P008'],'필수 OR 가지.',choice=choice('j-allium','shallot',True,True)),
 ing('j5','onion','core',['B21'],'aromatic alternative',['P008'],'필수 OR 가지.',choice=choice('j-allium','onion',True,True)),
 ing('j6','Jeow bong','optional',['B21'],'sometimes sauce'),
 ing('j7','fish sauce; garlic','optional',['B21','B30'],'Jeow bong definition',E+['P003','P008'],'fish sauce→E001–E004/P003; garlic→P008. 선택 소스의 성분.',parent='j6',defs=['B30']),
 ing('j8','water buffalo or pork skin','optional',['B21','B30'],'Jeow bong definition',E+['E005','P001'],'물소를 cattle P002로 바꾸지 않음.',parent='j6',defs=['B30']),
 ing('j9','baguette; papaya; carrot; cucumber; cilantro','core',['B21'],'sandwich')],
 ('resolved','Lao baguette sandwich. 달걀 코팅 sticky-rice Khao jee는 다른 음식으로 제외.'),['pork or sausage filling','optional Jeow bong'],
 ['파테·바게트·소시지의 모든 하위 성분 미확인. 물소와 cattle 범위를 자동 동일시하지 않음.'],
 {'P008':('definite_conflict','직접 shallot OR onion의 두 가지 모두 P008에 포함되어 필수 완결 OR 충돌.')})

assert len(cases)==20 and len({c['caseId'] for c in cases})==20
assert {c['caseId'] for c in cases}=={c['caseId'] for c in packet['cases']}
for c in cases:
    assert [o['optionId'] for o in c['options']]==ALL
    ids={i['id'] for i in c['ingredients']}
    sids={s['sourceId'] for s in c['sources']}
    for o in c['options']:
        assert set(o['evidenceIngredientIds'])<=ids
        assert set(o['sourceIds'])<=sids
    for i in c['ingredients']:
        assert set(i['sourceIds'])<=sids
        if 'parentIngredientId' in i: assert i['parentIngredientId'] in ids

out={'auditId':packet['auditId'],'reader':'b','completedAt':datetime.now(timezone.utc).isoformat(),
 'method':'Independent AI source reading, blinded to app/current/previous audit/other readers. Initial queued cases only; no new sample.',
 'negativeEvidencePolicy':'no_documented_conflict means no named conflict in partial read material, never ingredient absence/safety/TRUE.',
 'cases':cases}
(BASE/'reference.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
ledger={'auditId':packet['auditId'],'reader':'b','readSession':'2026-11-10T14:02:00Z–14:07:38Z',
 'timePrecision':'accessedAt is common session completion time; exact individual request clock was not captured.',
 'sourceCount':len(S),'readCount':sum(s['status']=='read' for s in S.values()),'unavailableCount':sum(s['status']=='unavailable' for s in S.values()),
 'accessMethod':'web open/click/find of public Wikipedia pages. No snippets used as source evidence. Reported cached crawl ages do not prove live origin freshness.',
 'institutionalSupplementsUsed':False,'sources':list(S.values())}
(BASE/'source_ledger.json').write_text(json.dumps(ledger,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({'cases':len(cases),'options':sum(len(c['options']) for c in cases),'primary':sum(c['assignmentRole']=='primary' for c in cases),'overlap':sum(c['assignmentRole']=='overlap_quality_check' for c in cases),'sources':len(S)},ensure_ascii=False))
