import json,re
from pathlib import Path
P=Path(__file__).parent;ROOT=P.parent.parent
B=json.loads((ROOT/'mvp/food-roulette/public/data/catalog.json').read_text());O=json.loads((ROOT/'mvp/food-roulette/public/data/meal-scope-final.json').read_text())
FS={f['id']:f for f in B['foods']+O['foods']}; PRE={(r['country'],r['foodId']):r for r in O['reviews']}
CC='MA ET NG GH EG ZA MX BR PE AR AU NZ CO CL EC BO CR CU DO JM GT PA TN DZ KE TZ SN FJ'.split()
D={'region':'Africa Latin America Oceania / 28 countries','countries':CC,'sources':[],'reviews':[],'countryAssociationAdditions':[],'familyRelationships':[],'countryAudit':[],'policy':{'targetPerCountry':50,'evidence':'Identity/country/composition: Wikipedia only. Meal use: Wikipedia and user-authorized reliable tourism/public/local food media, explicitly separated. Familiar lunch/dinner or regional meal context, not list membership','noPositiveDietaryFindings':True,'countIsNotPopulationConsumptionFrequency':True}}
EXCLUDED={'WP7_OT_001':'WP_D488','WP7_OT_005':'WP_D957','WP7_OT_013':'WP_D977'}
A={'foods':[],'terms':[]}; ss={};terms={}; revis={}; audited={};rejects={}
def source(url):
 if url not in ss:
  sid='OT7_S%03d'%(len(ss)+1);ss[url]=sid;D['sources'].append({'id':sid,'url':url,'title':url.split('/wiki/')[-1].replace('_',' '),'accessed':'2026-11-03','status':'read','notesKo':'해당 주장에 필요한 본문 부분 확인. 전체 문서·인용문헌·섭취 빈도 전수 검증 아님.'})
 return ss[url]
def review(c,f,url,why,region='',level='contextual',role='main'):
 if isinstance(url,str):url=[url]
 old=PRE.get((c,f));
 if old and old.get('include'):return
 if (c,f) in revis:return
 r={'country':c,'foodId':f,'include':True,'tier':'everyday_meal','mealRoles':[role],'usageEvidence':[{'sourceId':source(u),'url':u,'paraphraseKo':why,'shortQuote':'','evidenceType':'explicit_common' if level=='explicit' else 'regional_familiar'} for u in url],'reasonKo':why+' 지역·식사 역할 범위로 채택하며 전국 빈도 수치는 확인하지 않았다.','confidence':level,'previousInclude':old.get('include') if old else None,'previousTier':old.get('tier') if old else None,'region':region or c,'countryLocality':region or c,'localityScope':region or c,'evidenceLevel':level,'mealRoleBasis':why,'mealRoleBasisKo':why,'familiarityBasisKo':why}
 D['reviews'].append(r);revis[c,f]=r
 if old is None and f in FS and c not in FS[f]['countries']:D['countryAssociationAdditions'].append({'foodId':f,'country':c,'sourceUrls':url,'reasonKo':why})
def add(c,name,url,ings,why,region='',level='contextual',ko=None):
 f='WP7_OT_%03d'%(len(A['foods'])+1);comp=f.replace('WP7_OT_','WP7_OT_C');ii=[];negs={};un=[]
 for k,x in enumerate(ings.split('|') if isinstance(ings,str) else ings,1):
  presence='core'
  if x.startswith('?'):presence='typical';x=x[1:]
  if x not in terms:
   tid='WP7_OT_T%03d'%(len(terms)+1);terms[x]=tid;A['terms'].append({'id':tid,'raw':x,'language':'en','nameEn':x,'nameKo':x,'group':'unclassified','verifiedSynonyms':[]})
  iid=f+'_I%03d'%k;ii.append({'id':iid,'termId':terms[x],'raw':x,'language':'en','nameEn':x,'nameKo':x,'presence':presence,'role':'article-described component','form':'문서 명시 범위; 세부 배합 미확인','status':'new_source_supported_not_independently_reaudited','sourceUrls':[url],'sourceLanguage':url.split('//')[1].split('.')[0],'translationNoteKo':'영문 재료 표기는 원문 의미 번역이며 직접 인용 아님.' if '//en.' not in url else ''})
  if presence!='core':continue
  land=bool(re.search(r'beef|pork|chicken|lamb|mutton|goat|cow|rabbit|duck|pig|tripe|turkey|veal|hen meat',x));fish=bool(re.search(r'fish|shrimp|prawn|sardine|cod|tuna|crab|mussel|conger eel|perch|snapper|conch|seafood|squid|shark|lobster|crayfish|octopus',x));generic=x in ['meat','liver','offal','sausage','sausages','salted meat','dried meat','salami','ham','bacon','chorizo','chalona']
  oo=[]
  if land or fish or generic:oo=['E001','E002','E003','E004']
  if land:oo+=['E005']
  if re.search('pork|pig',x):oo+=['P001']
  if re.search('beef|cow|veal',x):oo+=['P002']
  if fish:oo+=['P003']
  if x in ['egg','eggs']:oo+=['E001','E003']
  if x in ['milk','butter','cheese','cream','evaporated milk']:oo+=['E001','E004']
  if generic:un.append({'optionId':'E005','ingredientIds':[iid],'reasonKo':'일반 동물성 표현만으로 육상 동물 종을 확정하지 않아 보류.'})
  for opt in oo:negs.setdefault(opt,[]).append(iid)
 A['foods'].append({'id':f,'compositionId':comp,'nameEn':name,'nameKo':ko or name,'localNames':[],'countries':[c],'categories':['main'],'scope':'해당 국가·지역의 문서 명명 음식. 일부 재료만 기록하며 모든 레시피를 대표하지 않음.','ingredients':ii,'uncertainties':['미기재 재료의 부재를 추론하지 않음. 소스·육수·제품 배합·교차접촉·업소 인증 미확인.'],'sourceUrls':[url],'mapQuery':name,'identityStatus':'new_source_supported','familyId':f,'relationshipIds':[],'evaluations':{},'negativeFindings':[{'optionId':o,'ingredientIds':ids,'reasonKo':'문서에 명시된 핵심 재료와 제외 범위의 충돌만 기록; 적합 판정 아님.'} for o,ids in negs.items()],'unresolvedNegativeFindings':un})
 review(c,f,url,why,region,level);return f
def reject(c,names,why):rejects.setdefault(c,[]).append({'candidates':names.split('|'),'reasonKo':why})
def audit(c,urls):audited[c]=urls;[source(u) for u in urls]
def save():
 D['countryAudit']=[]
 for c in CC:
  before=sum(r.get('include',False) for (cc,_),r in PRE.items() if cc==c);new=sum(r['country']==c and r['include'] and r['foodId'] not in EXCLUDED for r in D['reviews']);after=before+new
  D['countryAudit'].append({'country':c,'before':before,'after':after,'gapTo50':max(0,50-after),'target':50,'status':'target_met' if after>=50 else ('audited_shortfall' if c in audited else 'in_progress'),'sourceUrls':audited.get(c,[]),'acceptedChangedOrNew':new,'rejectedCandidates':rejects.get(c,[]),'limitationKo':'음식목록·전통성만으로 일상 식사 채택하지 않음. 50 미만은 이번 검증의 공백이며 해당 문화의 음식 수 상한이 아님.'})
 d={**D,'reviews':[r for r in D['reviews'] if r['foodId'] not in EXCLUDED]}; a={**A,'foods':[f for f in A['foods'] if f['id'] not in EXCLUDED]}; (P/'other_review.json').write_text(json.dumps(d,ensure_ascii=False,indent=2));(P/'other_additions.json').write_text(json.dumps(a,ensure_ascii=False,indent=2));(P/'other_progress.json').write_text(json.dumps({'newFoods':len(a['foods']),'changedReviews':len(d['reviews']),'sources':len(D['sources']),'countries':D['countryAudit']},ensure_ascii=False,indent=2));print('saved',len(a['foods']),len(d['reviews']),[(x['country'],x['after']) for x in D['countryAudit']])
U=lambda t:'https://en.wikipedia.org/wiki/'+t
# Morocco: named known dishes and clear dinner soup, no speculative tagine subtypes.
u=U('Moroccan_cuisine')
for f,why in [('WP_D102','겨울 저녁으로 먹는 든든한 수프라고 명시.'),('WP_D110','주요리 절에서 널리 알려진 음식으로 설명.'),('WP_D443','주요리 절에서 널리 알려진 음식으로 설명.'),('WP_D444','주요리 절에서 널리 알려진 음식으로 설명.')]:review('MA',f,u,why,level='explicit')
reject('MA','Briouat|Chebakia|Sellou|Zaalouk|Taktouka|Khlea|Khobz','간식·후식·샐러드·부재료·빵만으로 점심저녁 한 가지를 늘리지 않음.');audit('MA',[u])
# Nigeria, local staple soup mains. Preserve existing composition IDs.
u=U('Nigerian_cuisine')
for f,why in [('WP_D946','요루바에서 아말라·라푼과 보통 먹는 수프 조합.'),('WP_D487','남부·중서부에서 주로 먹으며 스왈로와 함께 내는 수프.'),('WP_D479','요루바의 흔한 잎채소 스튜.'),('WP_D489','투오 신카파와 먹는 지역 호박 수프.'),('WP_D952','얌·아말라·푸푸와 먹는 수프.'),('WP_D477','북부에서 수프·스튜와 보통 먹는 주식.'),('WP_D944','북부에서 먹는 옥수수가루 주식.')]:review('NG',f,u,why,'해당 지역',level='contextual')
for name,ing,why,loc in [('Miyan kuka','baobab leaves|dried okra','하우사에서 매우 흔한 수프.','Hausa'),('Eka soup','sesame seeds|groundnuts|palm kernel puree','여러 지역 집단의 인기 수프로 명시.','Benue / Cross River / Kogi'),('Margi special','fish|sorrel','북동부에서 흔한 생선 수프.','Borno / Adamawa / Yobe'),('Omi ukpoka','corn|smoked fish','아페마이의 흔한 옥수수 수프.','Agenebode / Edo'),('Ofe owerri','okazi leaves|ugu leaves|uziza leaves|oha leaves|cocoyam','동부 이그보의 흔한 채소 수프.','Igbo / Imo'),('Nigerian pate','?corn|?rice|?acha|spinach|tomatoes|onions|peppers','북서부에서 흔한 곡물·채소 식사.','Northwestern Nigeria')]:add('NG',name,u,ing,why,loc,'explicit')
reject('NG','Kilishi|Dambu nama|Puff-puff|Chin chin|Kuli-kuli|Okpa','말린 고기·간식·아침만 명시된 후보는 점심저녁 후보로 자동 승격하지 않음.');audit('NG',[u])
# Ghana: soups explicitly main courses; bounded regional staples.
u=U('Ghanaian_cuisine')
for f,why in [('WP_D103','현지 맛으로 조정하며 고기와 보통 먹는 쌀 요리.'),('WP_D487','흔한 수프로 열거; 이 나라 수프는 주식과 함께 주요리로 먹음.'),('WP_D499','에웨가 다양한 수프·스튜와 먹는 카사바 음식.'),('WP_D496','에웨가 수프·소스와 먹는 찐 옥수수 반죽.'),('WP_D498','보노·보노이스트·아하포에서 주로 먹는 옥수수땅콩 음식.')]:review('GH',f,u,why,'문서에 지정된 집단·지역')
for n,i,w in [('Ghanaian groundnut soup','groundnuts','흔한 주요리 수프로 명시.'),('Ghanaian light soup','tomatoes','흔한 주요리 수프로 명시.'),('Ghanaian kontomire soup','taro leaves','흔한 주요리 수프로 명시.'),('Ghanaian ayoyo soup','ayoyo leaves','흔한 주요리 수프로 명시.'),('Ghanaian okra soup','okra','흔한 주요리 수프로 명시.'),('Fonfom','maize','남서부에서 인기 있는 옥수수 주식.')]:add('GH',n,u,i,w,'Ghana / named regional context','explicit')
reject('GH','Kelewele|Kosua ne meko|Hausa koko|Kooko|Maasa|Ampesie','간식·아침·부찬을 독립 점심저녁 수로 세지 않음.');audit('GH',[u])
# Ethiopia: retain ceremony-only and mixed contexts; only clear meal pairings.
u=U('Ethiopian_cuisine')
review('ET','WP_D473',u,'암하라 생선 스튜를 인제라·빵과 자주 내는 식사로 설명.','Amhara')
review('ET','WP_D469',u,'시다마의 먹는 방식과 요구르트 곁들임이 설명된 지역 중심 음식.','Sidama')
reject('ET','Doro wat|Tibs|Gomen kitfo|Ayibe|Dabo kolo|Fit-fit','이 본문은 축일·단식해제·부찬·간식·아침 맥락이어서 보통 점심저녁 근거로 대신하지 않음.');audit('ET',[u])
# South Africa: daily main and explicitly regional meals.
u=U('South_African_cuisine')
for f,why in [('WP_D119','매일 먹는 음식 중 하나로 설명.'),('WP_D520','코사족의 주식이라고 명시.'),('WP_D522','뜨거운 팝과 시금치에 보통 곁들이는 식사.'),('WP_D1299','인도계 식사 절과 인기 커리 맥락의 더반 지역 커리.'),('WP_D1300','케이프말레이 식사 절의 닭고기 커리.'),('WP_D995','푸투와 보통 내는 머릿고기 스튜.')]:review('ZA',f,u,why,'해당 지역·집단')
reject('ZA','Chakalaka|Paptert|Kaiings|Oepsies|Koeksister|Melktert','양념·부찬·토핑·전채·후식으로 설명.');audit('ZA',[u])
save()
# Remaining African / Pacific countries: explicit role and regional household/restaurant context.
u=U('Egyptian_cuisine')
add('EG','Kabab halla',u,'beef|onions','이집트의 컴포트푸드로 설명된 소고기 냄비 스튜.','Egypt','explicit',ko='카밥 할라')
add('EG','Alexandrian liver sandwich',u,'liver|bell peppers|chili|garlic|cumin|bread','알렉산드리아 명물이자 도시에서 인기 있는 패스트푸드.','Alexandria','explicit',ko='알렉산드리아 간 샌드위치')
review('EG','WP_D979',u,'파타와 자주 먹고 국물 수프로도 흔히 끓이는 발고기 요리.','Egypt')
reject('EG','Fesikh|Fatta|Eish baladi|Bedengan mekhalel|Salata baladi','축제 전용 맥락·빵·전채는 단독 기본 한 끼에서 제외.');audit('EG',[u])
u=U('Tunisian_cuisine')
add('TN','Sfaxian marka',u,'fish|?vermicelli|?couscous','스팍스의 주식적 지역 수프; 빵·면과 먹음.','Sfax','explicit',ko='스팍스 마르카')
reject('TN','Couscous (generic)|Charmoula|Harissa|Barkukishto','일반 쿠스쿠스 보류 감사 유지; 축일식·양념·중세 명절식 제외.');audit('TN',[u])
u=U('Algerian_cuisine')
for n,i,w,l in [('Tbikha','vegetables','식사의 주요 부분인 채소 스튜로 빵과 먹음.','Algeria'),('Algerian chakchouka','onions|tomatoes|bell peppers|zucchini|eggs','주요 식생활의 채소 요리로 빵과 먹음.','Algeria'),('Koubeb','chicken|cinnamon|chickpeas|potatoes|parsley','잘 알려진 주요리로 소스 닭고기·감자튀김 구성.','Algeria')]:add('DZ',n,u,i,w,l)
reject('DZ','Chorba frik|Harira|Djari|Tchicha|Zaalouka|Couscous (generic)','전채 수프·샐러드 또는 기존 보류 정체성이어서 독립 한 끼 수 채우기에 사용하지 않음.');audit('DZ',[u])
u=U('Culture_of_Kenya')
add('KE','Ingokho with ugali',u,'chicken|maize','루히아족이 좋아하는 닭고기와 우갈리 한 끼.','Western Kenya / Luhya','explicit',ko='인고코와 우갈리')
add('KE','Kuon and rech',u,'fish|maize','빅토리아호 루오족이 좋아하는 생선·우갈리 식사.','Lake Victoria / Luo','explicit',ko='쿠온과 레치')
reject('KE','Sukuma wiki|Mursik|Ngwaci|Nduma|Isageek|Socheek','채소 반찬·음료·작물 자체를 새 독립 한 끼로 세지 않음.');audit('KE',[u])
u=U('Culture_of_Tanzania')
review('TZ','WP5_OTX_030',u,'본토의 전형적인 조리 음식으로 소고기 꼬치를 명시.','Mainland Tanzania')
add('TZ','Ndizi nyama',u,'plantains|meat','본토의 전형적인 고기·플랜틴 식사로 설명.','Mainland Tanzania',ko='은디지 냐마')
reject('TZ','Wali|Ugali|Vitumbua|Kashata|Maandazi','밥·전분 주식 단독 또는 간식·아침만 명시.');audit('TZ',[u])
u=U('Senegalese_cuisine')
for n,i,w,l in [('Thiébou guinar','rice|chicken|mustard|?carrots','점심·저녁 절에서 설명한 닭고기 밥.','Senegal'),('Tchou','tomatoes|onions|fish','점심·저녁의 생선완자 토마토 스튜.','Senegal'),('Bassi-salté','meat|tomato paste|vegetables|millet','점심·저녁의 기장 위에 내는 스튜.','Senegal'),('Capitaine à la Saint-Louisienne','perch|spices','생선 속을 채우는 생루이 지역 식사.','Saint-Louis'),('Caldou','fish|vegetables','점심·저녁 생선·채소 소스 음식.','Senegal'),('Dibi','?lamb|?chicken|?beef','점심·저녁의 현지 바비큐.','Senegal'),('Soupe kandia','okra','점심·저녁 절의 오크라 수프.','Senegal')]:add('SN',n,u,i,w,l)
reject('SN','Thiebou guerté|Ndambe|Sombi','드물고 특별한 날만이라는 명시, 아침 샌드위치, 달콤한 우유밥 수프 제외.');audit('SN',[u])
u=U('Fijian_cuisine')
review('FJ','WP5_OTX_044',u,'로보뿐 아니라 흔한 메뉴라고 명시한 타로잎 요리.','Fiji','explicit')
add('FJ','Fish in lolo',u,'fish|taro leaves|onions|garlic|chili|coconut milk','로보·저녁 식사 맥락에서 생선을 보통 이 방식으로 찐다고 설명.','Fiji',ko='피시 인 롤로')
reject('FJ','Taro|Cassava|Kumala|Vakalolo|Purini|Rourou (leaf)','작물·후식·재료 자체를 독립 메뉴로 분할하지 않음.');audit('FJ',[u])
save()
# Latin America: regional dinners and meals distinct from bakery/snack catalogues.
u=U('Colombian_cuisine')
review('CO','WP5_OTX_004',u,'메데인의 전형적 주요리로 설명.','Medellín / Antioquia')
for n,i,w,l in [('Colombian sopa de lentejas','lentils|onion|garlic','많은 가정의 표준 식사로 명시.','Colombia'),('Ternera a la llanera','beef','야노스에서 흔히 먹는 구이.','Llanos'),('Rondón colombiano','fish|conch|coconut milk|cassava|sweet potato|yam|pumpkin','섬 지역의 주요 식사라고 명시.','San Andrés / Providencia / Santa Catalina')]:add('CO',n,u,i,w,l,'explicit')
reject('CO','Arepa (plain)|Patacones|Arroz con coco|Pandebono|Caldo de costilla','빵·반찬·아침 단독 근거를 점심저녁으로 확대하지 않음.');audit('CO',[u])
u=U('Chilean_cuisine')
add('CL','Caldillo de congrio',u,'conger eel|vegetables','전국에서 흔히 찾는 생선 스튜로 명시.','Chile','explicit',ko='칼디요 데 콩그리오')
for n,i,w in [('Pastel de choclo','beef|onions|chicken|olives|egg|corn|basil','중부의 현존 농가 식사 전통에서 설명된 옥수수 고기 파이.'),('Porotos granados','white beans|corn|vegetables','중부의 현존 농가 식사 전통에서 설명된 콩 스튜.'),('Pantrucas','?beef stock|?vegetable soup|dough','중부 식사 전통의 반죽 수프; 육수 변형은 선택형.'),('Charquicán chileno','beef|potatoes|corn|vegetables','중부 현지 식사 전통의 소고기채소 스튜.'),('Tomaticán','tomatoes|vegetables','중부 현지 식사 전통의 걸쭉한 채소 스튜.')]:add('CL',n,u,i,w,'Central Chile')
reject('CL','Chairo|Machas a la parmesana|Erizos con salsa verde|Pan de Pascua','드물어졌다는 명시·전채·후식을 기본 한 끼 후보에 추가하지 않음.');audit('CL',[u])
u=U('Ecuadorian_cuisine')
add('EC','Repe lojano',u,'green bananas','로하 지역의 전형적인 음식으로 설명된 바나나 수프.','Loja',ko='레페 로하노')
add('EC','Cecina lojana',u,'pork','로하 지역 전형적 구운 돼지고기 식사.','Loja',ko='세시나 로하나')
u2=U('Guatita');add('EC','Guatita ecuatoriana',u2,'cow stomach|potatoes|peanut sauce','인기 있는 에콰도르 스튜; 감자·땅콩소스와 뜨겁게 냄.','Ecuador','explicit',ko='에콰도르 과티타')
reject('EC','Patacones|Fanesca|Helado de paila','반찬·특정 절기 음식·후식; 일반 한 끼 근거 분리.');audit('EC',[u,u2])
ue='https://es.wikipedia.org/wiki/'
add('BO','Saice tarijeño',ue+'Saice','beef|potatoes|peas|red chili','타리하의 대표적 스튜이며 보통 밥·면·샐러드와 먹는 방식 명시.','Tarija',ko='사이세 타리헤뇨')
add('BO','Majadito',ue+'Majadito','rice|?dried meat|?chicken|?duck|egg|plantain','판도·베니·산타크루스에서 주로 만드는 밥 중심 한 끼.','Pando / Beni / Santa Cruz',ko='마하디토')
reject('BO','Fricasé|Salteña|Picana','이번 읽은 근거는 아침·간식·명절 맥락; 점심저녁 근거 추가 확인 필요.');audit('BO',[U('Bolivian_cuisine'),ue+'Gastronom%C3%ADa_de_Bolivia',ue+'Saice',ue+'Majadito',U('Fricas%C3%A9')])
u=U('Costa_Rican_cuisine');u2=ue+'Gastronom%C3%ADa_de_Costa_Rica'
add('CR','Olla de carne costarricense',u,'beef|cassava|potatoes|maize|green plantains','스페인어 국가요리는 공통 식생활 기반으로, 영어는 고기채소 스튜로 설명.','Costa Rica',ko='코스타리카 오야 데 카르네');D['reviews'][-1]['usageEvidence'].append({'sourceId':source(u2),'url':u2,'paraphraseKo':'네 음식문화권의 공통 기반에 오야 데 카르네를 명시.','shortQuote':'','evidenceType':'regional_familiar'})
reject('CR','Gallo pinto|Chifrijo|Arroz con pollo|Patacones','아침·스낵·특별 모임 중심의 해당 근거만으로 점심저녁 자동 채택하지 않음.');audit('CR',[u,u2])
u=U('Cuban_cuisine')
add('CU','Moros y cristianos (Cuba)',u,'rice|black beans','함께 조리한 쌀·검은콩을 전형적 식사로 설명.','Cuba','explicit',ko='쿠바 모로스 이 크리스티아노스')
reject('CU','Cuban sandwich|Flan|Arroz con leche','샌드위치의 현대적 이용은 쿠바계 미국 맥락과 혼재; 후식 제외.');audit('CU',[u])
u=U('Dominican_Republic_cuisine')
add('DO','Mangú',u,'green plantains','대표적 아침이지만 점심·저녁도 명시되어 채택.','Dominican Republic','explicit',ko='망구')
add('DO','Spaghetti a la Dominicana',u,'spaghetti|salami','아침·점심·저녁으로 먹는다고 직접 명시.','Dominican Republic','explicit',ko='도미니카 스파게티')
add('DO','Pico y pala',u,'chicken feet|chicken necks|red onion|cilantro|culantro|oregano','저소득 동네 식당·카페테리아에서 매우 흔함.','Dominican urban neighborhoods','explicit',ko='피코 이 팔라')
add('DO','Pastelón de plátano maduro',u,'plantain|?ground meat|?chicken','주요 음식문화의 가장 인기 있는 카세롤 종류.','Dominican Republic','explicit',ko='파스텔론 데 플라타노 마두로')
reject('DO','Yaniqueques|Arepitas|Flan|Sofrito','튀김 간식·후식·소스만으로 한 끼 수를 채우지 않음.');audit('DO',[u])
u=U('Stew_peas')
add('JM','Jamaican stew peas',u,'kidney beans|salted meat|coconut milk','가정·식당에서 인기 있는 주식적 주요리라고 직접 명시.','Jamaica','explicit',ko='자메이카 스튜 피스')
u2=U('Jamaican_cuisine');add('JM','Jamaican brown stew oxtail',u2,'beef oxtail','인기 음식 도입부와 주요리 절에 소꼬리 브라운스튜를 명시.','Jamaica','explicit',ko='자메이카 소꼬리 스튜')
reject('JM','Ackee and saltfish|Fried dumplings|Bammy|Cornmeal porridge','이 본문은 아침·곁들임 맥락; 단순 인기만으로 점심저녁 전용 판정하지 않음.');audit('JM',[u,u2])
u=U('Guatemalan_cuisine')
add('GT','Puchon-ik',u,'dried fish|chili','산후안에서 인기 있는 고추양념 생선 요리.','San Juan','explicit',ko='푸촌익')
add('GT','Tukun-ik',u,'corn|egg|chili','산후안의 인기 옥수수·달걀 수프.','San Juan','explicit',ko='투쿤익')
reject('GT','Fiambre|Tamales (generic)|Mole de plátano','특정 절기·문화유산·후식 설명만으로 보통 점심저녁 확정하지 않음.');audit('GT',[u,ue+'Gastronom%C3%ADa_de_Guatemala'])
reject('PA','Arroz con pollo|Arroz con puerco|Mondongo a la culona|Ropa vieja|Tamal de olla|Bistec picado','국가 목록은 정체성 후보를 제공하지만 이번 읽은 본문에는 개별 일상·지역 친숙성 근거 미확보.');audit('PA',[U('Panamanian_cuisine'),ue+'Gastronom%C3%ADa_de_Panam%C3%A1'])
save()
# Brazil: established regional main meals (not count each barbecue cut).
u=U('Brazilian_cuisine')
for f,w,l in [('WP_D548','에스피리투산투의 매우 인기 있는 새우 음식.','Espírito Santo'),('WP_D130','지역 식생활의 대표 생선 스튜.','Bahia / Espírito Santo'),('WP_D1015','파라의 유명 오리 주요리로 밥과 먹음; 축제 연관은 별도 표시.','Pará')]:review('BR',f,u,w,l)
for n,i,w,l in [('Picadinho brasileiro','meat','자주 먹는다고 명시된 잘게 썬 고기 식사.','Southeast Brazil'),('Filé à Osvaldo Aranha','beef|rice|beans|cassava flour|garlic|potatoes','리우의 인기 소고기 필레 정식.','Rio de Janeiro'),('Frango com quiabo','chicken|okra','미나스제라이스의 매우 전형적 닭고기 주요리.','Minas Gerais'),('Canjiquinha mineira','corn|pork ribs|lettuce|pepper','미나스제라이스가 알려진 옥수수·돼지갈비 수프.','Minas Gerais'),('Galeto brasileiro','chicken','리우에서 인기이며 히우그란지두술의 전형적 구이.','Rio de Janeiro / Rio Grande do Sul')]:add('BR',n,u,i,w,l)
reject('BR','Coxinha|Pão de queijo|Farofa|Pamonha|Caruru|Paçoca de amendoim','간식·곁들임·후식을 독립 점심저녁 수 채우기에 사용하지 않음.');audit('BR',[u])
# Peru: reuse regional existing meal identities.
u=U('Peruvian_cuisine')
for f,w,l in [('WP_D574','연안의 가장 인기 있는 음식 중 하나이며 아레키파 식당에서 정기적으로 찾음.','Coast / Arequipa'),('WP_D1031','고지대에서 인기 있는 식사로 명시.','Peruvian highlands'),('WP_D1042','쌀과 먹는 식사이며 두 가지 흔한 조리형을 설명.','Lima / creole and Italian-Peruvian'),('WP_D565','아레키파의 채운 고추와 감자·유제품 구성 식사.','Arequipa'),('WP_D1032','안데스의 잘게 썬 덩이줄기·말린 고기 스튜를 밥과 먹음.','Andes'),('WP_D1033','아야쿠초 지역의 감자·비트·땅콩 음식.','Ayacucho')]:review('PE',f,u,w,l)
add('PE','Seco de cabrito',u,'?goat|?lamb|?chicken|?beef|chicha de jora|cilantro|garlic','북부 해안에서 가장 인기 있는 스튜로 설명.','Cajamarca / Lambayeque','explicit',ko='세코 데 카브리토')
add('PE','Seco de chavelo',u,'dried meat|bananas|cassava|aji panca|chicha de jora','카타카오스의 전형적인 고기·바나나 식사.','Catacaos / Piura',ko='세코 데 차벨로')
reject('PE','Papa a la huancaína|Ocopa|Choros a la chalaca|Choclo con queso|Pachamanca','인기 전채·곁들임과 노동집약 축제식은 일상 주요리와 구분.');audit('PE',[u])
# Argentina: lunch/dinner regional main dishes and everyday pasta, existing IDs first.
u=U('Argentine_cuisine')
for f,w,l in [('WP_D580','중부에서 일상 메뉴로 자리잡은 스튜.','Central region / Pampas'),('WP_D1043','현지화된 일상 파스타 메뉴로 설명.','Central region / Pampas'),('WP_D136','북서부의 오래된 중심 스튜로 설명.','Northwest / Cuyo'),('WP_D586','북서부를 특징짓는 전형적 스튜.','Northwest / Cuyo'),('WP_D1045','북서부를 특징짓는 전형적 닭고기 식사.','Northwest / Cuyo'),('WP_D1343','메소포타미아에서 점심·저녁으로 먹음.','Argentine Mesopotamia'),('WP_D1344','메소포타미아에서 점심·저녁으로 먹음.','Argentine Mesopotamia')]:review('AR',f,u,w,l)
add('AR','Cabrito al asador argentino',u,'goat','코르도바에서 자주 먹는 어린염소 구이.','Córdoba','explicit',ko='아르헨티나 카브리토 알 아사도르')
reject('AR','Provoleta|Picada|Chipa|Mbeju|Fosforito|Vitel tonné','전채·반찬·아침·파티 맥락의 해당 근거를 점심저녁으로 자동 확대하지 않음.');audit('AR',[u])
# Australia and New Zealand: local meals not necessarily exclusively invented there.
u=U('Australian_cuisine')
for n,i,w in [('Australian pub steak and chips','beef|potatoes','펍 점심·저녁에 흔한 음식으로 직접 명시.'),('Australian pub mixed grill','meat','펍 점심·저녁에 흔한 여러 고기 구이.'),('Australian roast lamb dinner','lamb|vegetables','펍 점심·저녁에 흔한 구운 양고기·채소 식사.')]:add('AU',n,u,i,w,'Australia','explicit')
reject('AU','Kangaroo steak|Crocodile|Bush bread|Avocado toast|Lamington','덜 흔한 고기·과거 재료·아침·후식을 수 채우기에 사용하지 않음.');audit('AU',[u])
u=U('New_Zealand_cuisine')
review('NZ','WP_D1071',u,'수십 년간 인기 있는 대표 테이크아웃 한 끼라고 명시.','New Zealand','explicit')
review('NZ','WP_D1313',u,'현재 마오리 식문화의 특징적인 돼지고기·푸하 식사.','Māori communities')
reject('NZ','Colonial goose|Hangi|Cheese roll|Kanga pirau|Pavlova','과거 식탁·모임·간식·전통 기법만으로 보통 점심저녁 단정하지 않음.');audit('NZ',[u])
# Mexico regional main foods; separate sauces/antojitos from unequivocal meals.
u=U('Mexican_cuisine')
for f,w,l in [('WP_D124','토날라가 잘 알려진 호미니 스튜.','Tonalá / Jalisco'),('WP_D536','할리스코·콜리마가 알려진 지역 음식.','Jalisco / Colima'),('WP_D534','유카탄의 가장 잘 알려진 돼지고기 식사.','Yucatán')]:review('MX',f,u,w,l)
for n,i,w,l in [('Carnitas','pork','멕시코시티 인기 음식이며 미초아칸의 유명 돼지고기 조리.','Michoacán / Mexico City'),('Cabrito norteño','goat','북부 인기 음식이자 몬테레이의 전형적 식사.','Nuevo León / Coahuila'),('Arrachera','beef','북부의 가장 인기 있는 구이 음식 중 하나.','Northern Mexico'),('Caldillo duranguense','beef|chili pepper','두랑고와 북부의 전형적인 고기국.','Durango'),('Huachinango a la veracruzana','red snapper|parsley|thyme|marjoram|bay leaf|cilantro','베라크루스의 가장 잘 알려진 생선 식사.','Veracruz'),('Morisqueta','rice|sausage','미초아칸의 가장 잘 알려진 쌀 식사.','Michoacán'),('Torta ahogada','bread|chili sauce','과달라하라의 중요한 길거리 샌드위치.','Guadalajara / Jalisco')]:add('MX',n,u,i,w,l)
u2=U('Cuisine_of_Chiapas')
add('MX','Ningüijute',u2,'pork|seeds','치아파데코르소·툭스틀라의 지역 명물인 돼지고기 몰레.','Tuxtla Gutiérrez / Chiapa de Corzo')
add('MX','Chispola',u2,'beef|vegetables','치아파데코르소·툭스틀라의 지역 명물인 소고기 스튜.','Tuxtla Gutiérrez / Chiapa de Corzo')
u3=U('Chilorio');review('MX','WP_D1007',u3,'북부에서 주로 먹으며 토르티야·샌드위치 등 식사 방식이 명시.','Northern Mexico / Sinaloa')
reject('MX','Huarache|Sope|Quesadilla|Bocoles|Empedradas|Gorditas|Sonoran hot dog|Caldo tlalpeño|Aguachile','일부는 친숙한 안토히토지만 개별 점심저녁 근거 부족; 소노란 핫도그 인기는 미국 지리 맥락; 스튜 정체성만으로 인기 확정하지 않음.');audit('MX',[u,u2,u3,U('Oaxacan_cuisine'),U('Cuisine_of_Veracruz'),U('Mexican_street_food'),U('Huarache_(food)'),U('Sope_(food)'),U('Sonoran_hot_dog'),U('Caldo_tlalpe%C3%B1o'),U('Aguachile'),U('Mixiote'),U('Pambazo')])
save()
# Named pages: regional familiarity and main-meal roles checked separately.
for f,t,w,l in [('WP_D563','Carapulcra','리마에서 널리 알려진 스튜이며 밥·삶은 감자·카사바와 주로 냄.','Lima'),('WP_D566','Tacu-tacu','북부 해안의 지역 음식이며 아침뿐 아니라 두 번째 코스 주요리로도 흔히 냄.','Northern coast'),('WP_D1027','Shambar','트루히요의 높이 평가되는 콩·곡물·고기 식사.','Trujillo'),('WP_D1325','Adobo','아레키파의 전형적인 돼지고기 냄비 요리로 빵을 국물에 찍어 먹음.','Arequipa')]:review('PE',f,U(t),w,l)
review('MX','WP_D529',ue+'Enchilada','멕시코에서 가장 인기 있는 음식 중 하나이며 주요리로 명시.','Mexico','explicit')
up='https://pt.wikipedia.org/wiki/'
review('BR','WP_D558',[U('Escondidinho'),up+'Culin%C3%A1ria_de_Pernambuco'],'페르남부쿠의 잘 알려진 짭짤한 음식; 고기 위 카사바 퓌레를 덮는 미트파이.','Pernambuco / Northeast')
review('BR','WP_D547',U('Vatap%C3%A1'),'북부·북동부의 흔한 음식이고 다른 지역에서는 밥과 자주 먹음.','North / Northeast','explicit')
add('BR','Arrumadinho',up+'Arrumadinho','?rice|?beans|cassava flour|meat','북부·북동부에서 인기이며 연중 주요리로 먹는다고 명시.','North / Northeast','explicit',ko='아후마지뉴')
add('BR','Vaca atolada',up+'Vaca_atolada','beef ribs|cassava','여러 주에서 매우 인기 있으며 주요리 분류가 명시된 소갈비·카사바 스튜.','Minas Gerais / São Paulo and other states','explicit',ko='바카 아톨라다')
add('BR','Rabada brasileira',up+'Rabada','beef oxtail|tomatoes|onions|bell peppers','브라질에서 매우 좋아하는 소꼬리 스튜로 밥·폴렌타·앙구·감자와 먹음.','Brazil','explicit',ko='브라질 하바다')
add('BR','Buchada de bode',up+'Buchada_de_bode','goat stomach|goat intestines','북동부 전역에서 만드는 내장 요리; 페르남부쿠에서는 잘 알려진 짭짤한 음식으로 설명.','Northeast / Pernambuco',ko='부샤다 지 보지')
D['reviews'][-1]['usageEvidence'].append({'sourceId':source(up+'Culin%C3%A1ria_de_Pernambuco'),'url':up+'Culin%C3%A1ria_de_Pernambuco','paraphraseKo':'지역에서 잘 알려진 짭짤한 음식 중 하나.','shortQuote':'','evidenceType':'regional_familiar'})
add('MA','Maakouda sandwich',U("Ma%27quda"),'potato|bread|?egg|?cheese|?garlic|?harissa','모로코 노점에서 흔한 저렴한 샌드위치; 학생·노동자가 널리 먹는다고 명시.','Morocco / Fes','explicit',ko='마쿠다 샌드위치')
# Same preparation has explicit Algerian country association; no duplicated food ID.
f=A['foods'][-1]['id'];A['foods'][-1]['countries'].append('DZ');review('DZ',f,U("Ma%27quda"),'북부 패스트푸드점에서 인기 있는 감자튀김 샌드위치.','Northern Algeria','explicit')
reject('PA','Guacho de arroz','전통·구성·포르토벨로 상차림은 확인했지만 친숙성 표현이 전통성에만 머물러 이번 기본 목록에는 보류.')
reject('BR','Maniçoba|Tacacá|Arroz paraense|Mungunzá salgado|Chambaril','축제 음식·황혼 판매만으로 저녁식사 확정 불가, 명명 목록만으로 친숙함 부족, 또는 개별 원문 접근 실패.')
for c,urls in [('PE',[U('Carapulcra'),U('Tacu-tacu'),U('Shambar'),U('Adobo'),U('Seco_(food)')]),('BR',[up+'Culin%C3%A1ria_de_Minas_Gerais',up+'Culin%C3%A1ria_de_Pernambuco',up+'Culin%C3%A1ria_do_Par%C3%A1',U('Escondidinho'),U('Vatap%C3%A1'),up+'Arrumadinho',up+'Vaca_atolada',up+'Rabada',up+'Buchada_de_bode',up+'Mungunz%C3%A1']),('MX',[ue+'Enchilada']),('MA',['https://fr.wikipedia.org/wiki/Cuisine_marocaine',U("Ma%27quda")]),('DZ',[U("Ma%27quda")]),('PA',[ue+'Guacho_de_arroz'])]:audit(c,audited[c]+urls)
save()
# Further local-language checks; overturn prototype inclusions when counter-evidence appears.
def hold_new(name,why,url,tier='regional_specialty'):
 for f in A['foods']:
  if f['nameEn']==name:
   for c in f['countries']:
    r=revis[(c,f['id'])];r['include']=False;r['tier']=tier;r['reasonKo']=why;r['usageEvidence'].append({'sourceId':source(url),'url':url,'paraphraseKo':why,'shortQuote':'','evidenceType':'contextual_common'})
uf='https://fr.wikipedia.org/wiki/'
hold_new('Bassi-salté','프랑스어 교차확인에서 큰 행사·탐카리트 식사로 한정. 일상 점심저녁에서는 보류.',uf+'Cuisine_s%C3%A9n%C3%A9galaise')
hold_new('Capitaine à la Saint-Louisienne','생루이 속채운 생선의 유사 계열은 큰 행사 음식으로 설명되며 이 이름의 일상성 근거 없음.',uf+'Cuisine_s%C3%A9n%C3%A9galaise')
# Detailed CR article distinguishes ordinary Sunday lunch from occasional ceremonies.
u=ue+'Gastronom%C3%ADa_de_Costa_Rica'
for n,i,w in [('Costa Rican gallo pinto','rice|beans|onion|bell peppers|cilantro','전국 모든 사회계층에서 먹으며 세 끼 모두 먹기도 한다고 명시.'),('Costa Rican arroz con pollo','rice|chicken|onion|garlic|celery|achiote','일요일 점심에 빠지지 않는 음식이라고 명시.'),('Costa Rican arroz cantonés','rice|egg|vegetables|meat','국가 식생활에서 매우 인기 있는 밥 종류.'),('Costa Rican arroz con atún','rice|tuna|vegetables','국가 식생활에서 매우 인기 있는 참치밥.'),('Costa Rican arroz con mariscos','rice|seafood|fish stock','인기 밥 종류이며 푼타레나스 식사의 지역적 구성.'),('Costa Rican arroz guacho','rice|?seafood|?pork|?chicken','매우 인기 있는 걸쭉한 밥 종류로 설명.')]:add('CR',n,u,i,w,'Costa Rica','explicit')
# Named variants retained only when identity, locality and substantive meal form are stated.
for n,t,i,w,l in [('Sullka','Sullka','beef|maize|potato|?tripe','추키사카에서 정오에 보통 먹는다고 명시.','Chuquisaca'),('Bolivian sopa de maní','Sopa_de_man%C3%AD_(Bolivia)','peanuts|onion|garlic|parsley|bell peppers|carrot|?meat|?noodles|?rice','인기 주요리 수프로 자주 배를 채우는 음식이라는 명시.','Bolivia'),('Trancapecho','Trancapecho','beef|egg|onion|tomato|bread|rice','코차밤바 시장에서 찾는 실판초 기반 한 끼 샌드위치.','Cochabamba')]:add('BO',n,ue+t,i,w,l,'explicit' if n!='Trancapecho' else 'contextual')
# Availability and year-round serving, not the cultural-heritage declaration alone.
u=ue+'Gastronom%C3%ADa_de_Guatemala'
add('GT','Kak ik',u,'turkey|rice','재료 접근성이 좋아 연중 먹을 수 있고 밥을 곁들이는 인기 요리.','Guatemala','explicit',ko='칵익')
add('GT','Jocón',u,'chicken|tomatillo|tomato|onion|cilantro|bell peppers','우에우에테낭고를 대표하며 전국에서 먹는 인기 닭고기 요리.','Huehuetenango / nationwide','explicit',ko='호콘')
# Common Caribbean stew with country-specific evidence preserved; breakfast role not exclusive.
u=U('Run_down')
f=add('JM','Run down / rondón',u,'coconut milk|?fish|?crab|?lobster|plantain|yam|tomato|onion','자메이카 식당에서 보통 찾을 수 있는 스튜이며 덤플링·빵나무열매를 곁들임.','Jamaica',ko='런다운 / 론돈')
for c in ['CR','PA']:
 A['foods'][-1]['countries'].append(c);review(c,f,u,'이 나라에서 흔한 음식으로 직접 명시된 카리브 생선·전분 스튜.','Caribbean coast','explicit')
co=next(x['id'] for x in A['foods'] if x['nameEn']=='Rondón colombiano');D['familyRelationships'].append({'id':'WP7_OT_R001','type':'regional_variant','foodIds':[co,f],'reasonKo':'카리브 론돈 계열이며 콜롬비아 개별 구성 범위 유지.','sourceUrls':[u,U('Colombian_cuisine')]})
# Tunisia named full meals with explicit common/main-course context.
u=uf+'Cuisine_tunisienne'
for n,i,w in [('Tunisian chorba frik','green wheat|?veal|?lamb|?chicken|?fish','흔한 겨울 수프 계열로 이것 하나로 식사가 된다고 명시.'),('Tunisian hlalem','pasta','흔한 수프이며 가장 많이 먹는 주요리인 수제 파스타 종류.'),('Tunisian nouacer','pasta|tomato sauce|?meat|chickpeas','가장 많이 먹는 주요리 파스타 맥락의 수제 사각면.'),('Tunisian stuffed peppers','bell peppers|meat|parsley|onion|breadcrumbs|egg','가장 흔히 속을 채우는 채소이며 주요리로도 먹는다고 명시.')]:add('TN',n,u,i,w,'Tunisia','explicit')
# Algeria regional meal dishes: named fame and full stew preparations.
u=uf+'Cuisine_alg%C3%A9rienne'
for n,i,w,l in [('Tajine djaj b zitoun','chicken|green olives|lemon','가장 잘 알려진 타진 중 하나인 닭고기 스튜.','Algeria'),('Tajine jben','cheese|eggs|?meat','가장 잘 알려진 타진 중 치즈·달걀 그라탱.','Algeria'),('Algerian tajine kefta','meat|tomato sauce|?eggs','가장 잘 알려진 타진 중 미트볼 주요리.','Algeria'),('Tlitli','semolina pasta|?chicken|?lamb|?meat|chickpeas','콩스탕틴이 유명한 지역 파스타 식사.','Constantine'),('Dwida','vermicelli|chicken|dried meat|chickpeas','지젤이 유명한 닭고기·말린 고기·면 식사.','Jijel'),('Chakhchoukha','flatbread','콩스탕틴·오레스에서 가장 많이 먹는 전통 파스타 계열.','Constantinois / Aurès')]:add('DZ',n,u,i,w,l)
reject('BO','Sajta de pollo|Plato paceño|Charquekán','특정 행사 중심 맥락 또는 개별 본문 접근 실패. 식문화 비인기라는 뜻 아님.')
reject('CU','Ropa vieja|Vaca frita|Arroz a la cubana','로파비에하는 다수 현지인 접근이 낮다는 반증. 바카프리타는 쿠바식 정체성 외 친숙성 부족; 아로스쿠바나는 스페인 맥락과 구별.')
reject('ET','Kitfo|Tihlo','개별 문서 교차확인에서도 특별행사·간식·부찬 중심이어서 일반 식사 친숙성을 확정하지 않음.')
for c,urls in [('BO',[ue+'Sullka',ue+'Sopa_de_man%C3%AD_(Bolivia)',ue+'Sajta_de_pollo',ue+'Trancapecho',ue+'Plato_pace%C3%B1o']),('CU',[U('Ropa_vieja'),U('Vaca_frita')]),('JM',[U('Run_down'),U('Brown_stew_chicken'),U('Fish_tea')]),('CR',[U('Run_down')]),('PA',[U('Run_down')]),('TN',[uf+'Cuisine_tunisienne']),('DZ',[uf+'Cuisine_alg%C3%A9rienne']),('SN',[uf+'Cuisine_s%C3%A9n%C3%A9galaise']),('ET',[U('Kitfo'),U('Tihlo')]),('TZ',[U('Zanzibari_cuisine')])]:audit(c,audited[c]+urls)
save()
# Relationship identifiers are explicit; both new records retain the same family.
for rel in D['familyRelationships']:
 rel['familyId']=rel['foodIds'][0]
 for food in A['foods']:
  if food['id'] in rel['foodIds']:
   food['familyId']=rel['familyId'];food['relationshipIds'].append(rel['id'])
# Individual articles confirm ordinary meals independently of national-list membership.
review('ZA','WP_D525',U('Tomato_bredie'),'현지인·방문자가 흔히 먹는 양고기 스튜이며 밥을 곁들임.','South Africa','explicit')
review('ZA','WP_D513',U('Boerewors'),'남아공에서 인기 있는 소시지이며 팝과 보통 함께 조리·섭취하는 식사의 고기 중심부.','South Africa','explicit')
review('AR','WP_D1053',U('Milanesa'),'부에노스아이레스에서 인기 있는 밀라네사 변형으로 소스·치즈를 올린 고기 주요리.','Buenos Aires','explicit')
review('AR','WP_D1049',ue+'Pastel_de_papa','전국에서 널리 먹는 감자·다진 고기 주요리이며 겨울에 특히 흔하고 연중 먹음.','Argentina','explicit')
add('CL','Chorrillana',U('Chorrillana'),'beef|potatoes|?egg|?onion','바에서 흔히 내는 편안한 음식이며 여럿이 함께 먹는 큰 식사 접시.','Chile','explicit',ko='초리야나')
add('EC','Encocado',ue+'Encocado','coconut milk|garlic|onion|?fish|?shrimp|?crab|?chicken','에스메랄다스의 일상 해안 식생활에 속하며 밥·플랜틴을 곁들이는 코코넛 스튜.','Esmeraldas / Pacific coast','explicit',ko='엔코카도')
add('EC','Fritada ecuatoriana',ue+'Fritada_(Ecuador)','pork','전국으로 퍼진 돼지고기 주요리이며 점심을 명시한 튀긴 고기·곡물·감자 상차림.','Ecuador',ko='에콰도르 프리타다')
add('FJ','Fijian rourou stew',U('L%C5%AB%CA%BBau_(food)'),'taro leaves|coconut milk|onion|garlic|?corned beef|?tuna|?lamb','피지의 전형적 타로잎 스튜이며 카사바나 로티와 함께 내는 식사.','Fiji / Indo-Fijian households',ko='피지 루루 스튜')
D['reviews'][-1]['usageEvidence'].append({'sourceId':source(uf+'Cuisine_fidjienne'),'url':uf+'Cuisine_fidjienne','paraphraseKo':'주식적 메뉴 가운데 루루 스튜를 명시.','shortQuote':'','evidenceType':'regional_familiar'})
reject('KE','Mukimo|Chapati|Samusa|Mandazi','무키모는 주로 고기 스튜 곁들임, 빵·전채·간식만으로 새 한 끼 조합을 만들지 않음.')
reject('FJ','Wacipoki balls|Fish suruwa|Kokoda','변형 이름 또는 음식 정체성은 확인했지만 독립적인 친숙한 점심·저녁 역할을 추가 확인하지 못함.')
reject('ZA','Potjiekos|Waterblommetjiebredie','현재 보통 식사 이용 대신 역사적 조리·겨울 별미 맥락만 확인. 지역 식사 보강 후보로 유지.')
reject('CO','Arroz atollado|Arroz de lisa','특별한 날 맥락 또는 전통·구성 외 친숙성 추가 근거 부족.')
reject('CL','Mote con huesillos|Porotos con riendas','음료 또는 전통 겨울식 설명 외 친숙함 추가 확인 필요.')
for c,urls in [('KE',[uf+'Cuisine_k%C3%A9nyane',U('Githeri'),U('Mukimo')]),('FJ',[uf+'Cuisine_fidjienne',U('L%C5%AB%CA%BBau_(food)')]),('ZA',[U('Tomato_bredie'),U('Boerewors'),U('Potjiekos'),U('Waterblommetjiebredie')]),('EC',[ue+'Encocado',ue+'Fritada_(Ecuador)',U('Llapingacho'),ue+'Seco_(comida)']),('CO',[U('Arroz_de_lisa'),ue+'Lechona',ue+'Cazuela_de_mariscos',ue+'Arroz_atollado']),('CL',[U('Chorrillana'),U('Cazuela'),U('Curanto'),U('Porotos_con_riendas'),ue+'Mote_con_huesillos']),('AR',[U('Milanesa'),ue+'Pastel_de_papa'])]:audit(c,audited[c]+urls)
save()
# Audit exclusions: never revive an identity withheld by the previous accuracy audit.
reject('NG','Miyan kuka / Miyar kuka [WP_D488]|Ofe owerri [WP_D957]','현재 텍스트의 이용 근거와 별개로 기존 정체성 감사 보류 유지. 신규 WP7_OT_001·005는 산출 음식·검토행에서 제외.')
reject('EG','Kabab halla [WP_D977]','기존 정체성 감사 보류 유지. 신규 WP7_OT_013을 산출 음식·검토행에서 제외.')
for food in A['foods']:
 if food['id']=='WP7_OT_078':food['scope']='Wikipedia가 별도로 서술한 빵 속 마쿠다 감자튀김 샌드위치만. 보류 WP_D920 일반 감자튀김 자체와 범위가 다르며 이를 복원하지 않음.'
# User-approved supplementary usage sources; food identity and ingredients stay Wikipedia-only.
def usage(url,publisher,sourceType='national_tourism_board'):
 sid=source(url);s=next(s for s in D['sources'] if s['id']==sid)
 s.update({'sourcePurpose':'meal_usage_only','publisher':publisher,'sourceType':sourceType,'reliabilityNoteKo':'공식 국가·지역 관광 정보의 식당·가정 이용 맥락만 사용. 관광 홍보 문구를 인구 섭취 빈도로 환산하지 않으며 음식 구성 근거는 Wikipedia와 분리.','status':'read'})
 return sid
def attach_usage(c,f,url,publisher,why,kind='regional_familiar',stype='national_tourism_board'):
 r=revis[c,f];r['usageEvidence'].append({'sourceId':usage(url,publisher,stype),'url':url,'paraphraseKo':why,'shortQuote':'','evidenceType':kind});r['familiarityBasisKo']=why
# Peru: real rotating picantería meals and substantial seafood main courses.
review('PE','WP_D1038',[U('Chairo_(stew)'),U('Arequipan_cuisine')],'푸노 고원에서 매우 인기이며 아레키파 식당의 정기 화요일 수프 식사.','Puno / Arequipa','explicit')
review('PE','WP_D1036',ue+'Gastronom%C3%ADa_del_Per%C3%BA','현지 크리오요 식당에서 내는 주요 음식군에 속하는 고기·채소 국 식사.','Coastal cities')
for f,w in [('WP_D567','아마존 식탁의 닭고기·밥 식사로 소개하며 지역 식문화 문서도 널리 쓰는 조리법으로 설명.'),('WP_D1331','아마존 지역에서 두드러진 식사 수프로 소개.'),('WP_D1336','아마존 식탁의 생선 잎찜 식사로 소개.')]:
 review('PE',f,ue+'Gastronom%C3%ADa_del_Per%C3%BA',w,'Peruvian Amazon')
 attach_usage('PE',f,'https://www.peru.travel/gastronomia/es/cocina-peruana/cocina-de-la-amazonia.html','PROMPERÚ',w)
u=ue+'Parihuela_(sopa)';add('PE','Parihuela',u,'fish|seafood|chili pepper|seaweed|cilantro','대중적 수프이며 한 그릇으로 끝내는 겨울 식사라고 명시.','Peruvian coast / Callao','explicit',ko='파리우엘라')
u=ue+'Arroz_con_mariscos'
f=add('PE','Arroz con mariscos',u,'rice|seafood','현지 식당 뷔페의 인기 해산물 식사 중 하나로 명시.','Peruvian coast','explicit',ko='아로스 콘 마리스코스')
for c,loc in [('CO','Caribbean / Pacific coasts'),('EC','Ecuador')]:
 A['foods'][-1]['countries'].append(c);review(c,f,u,'이 나라의 인기 음식이라고 명시된 해산물 밥이며 해안 식사의 형태.','Caribbean / Pacific coasts' if c=='CO' else 'Ecuador','explicit')
f=add('PE','Jalea',U('Jalea'),'fish|squid|seafood','북부 해안에서 비롯한 해산물 튀김 식사.','Lambayeque / Piura / Lima',ko='할레아')
attach_usage('PE',f,'https://www.peru.travel/gastronomy/en/peruvian-cuisine/cuisine-of-lima.html','PROMPERÚ','시장·식당·해산물 전문점의 지역 식사 메뉴 중 할레아를 설명.')
# Existing Argentine quick-service dishes are regular meals, not special-event-only foods.
u=ue+'Gastronom%C3%ADa_de_Argentina'
for f,w in [('WP_D1051','전국 보통 식당에서 내는 가장 흔한 샌드위치 종류.'),('WP_D576','보통 식당의 빠른 식사 메뉴에 명시된 마탐브레.'),('WP_D578','현지 피자 식생활의 양파 피자 계열.')]:review('AR',f,u,w,'Argentina','explicit' if f!='WP_D578' else 'contextual')
for n,i,w in [('Bife a caballo','beef|eggs','일반 식당·로티세리에서 보통 내는 비프스테이크와 달걀 식사.'),('Pollo al spiedo argentino','chicken','일반 식당·로티세리에서 흔히 내는 통닭 회전구이.'),('Suprema de pollo argentina','chicken breast','일반 식당·로티세리의 닭가슴살 밀라네사 식사.'),('Filet a la romana argentino','fish','일반 식당의 빠른 식사 메뉴에 명시된 생선 튀김.')]:add('AR',n,u,i,w,'Argentina','explicit')
# Individual use evidence will distinguish modern family dishes from historical colonial items.
u=U('List_of_Australian_and_New_Zealand_dishes')
for n,i,w in [('Australian apricot chicken','chicken|apricot nectar|onion|onion soup mix','가정별 조리법이 있고 밥·감자와 함께 먹는 닭고기 스튜.'),('Bully beef and rice','corned beef|vegetables|soy sauce|rice','호주 원주민 사이에서 인기 있는 고기·밥 식사.'),('Australian ki si min','beef|cabbage|soy sauce|onion|chicken noodle soup mix|curry powder|rice','가정에서 키시민이라고 부르는 소고기·채소 스튜와 밥 식사.')]:add('AU',n,u,i,w,'Australia / Aboriginal communities' if n=='Bully beef and rice' else 'Australia', 'explicit' if n=='Bully beef and rice' else 'contextual')
reject('AU','Colonial goose|Slippery Bob|Kangaroo steamer|Kangaroo tail soup|Parma-night topping variants','희귀·역사적 요리 또는 같은 기본 메뉴의 토핑을 50개 목표용으로 세분하지 않음.')
for c,urls in [('PE',[U('Arequipan_cuisine'),ue+'Gastronom%C3%ADa_de_Arequipa',U('Chairo_(stew)'),ue+'Gastronom%C3%ADa_del_Per%C3%BA',ue+'Parihuela_(sopa)',ue+'Arroz_con_mariscos',U('Jalea'),'https://www.peru.travel/gastronomy/en/peruvian-cuisine/cuisine-of-lima.html','https://www.peru.travel/gastronomia/es/cocina-peruana/cocina-de-la-amazonia.html']),('CO',[ue+'Arroz_con_mariscos']),('EC',[ue+'Arroz_con_mariscos']),('AR',[u if False else ue+'Gastronom%C3%ADa_de_Argentina','https://www.argentina.travel/novedades/typical-argentinian-dishes-ideal-for-sharing']),('AU',[u,'https://www.australia.com/en/things-to-do/food-and-drinks/typical-aussie-foods-to-try.html']),('MA',['https://www.visitmorocco.com/en/travel-info/food-drinks'])]:audit(c,audited[c]+urls)
save()
# Individually checked regional weekly meals. Alternatives are never all mandatory.
f=add('PE','Cauche de queso',ue+'Cauche','cheese|chili|onion|milk|broad beans|huacatay','아레키파 피칸테리아에서 보통 먹는 치즈 스튜를 삶은 감자와 냄.','Arequipa','explicit',ko='카우체 데 케소')
f=add('PE','Chaque arequipeño',ue+'Chaque','?beef|?lamb|vegetables','매주 월요일 먹는 아레키파 고기·채소 수프.','Arequipa','explicit',ko='차케 아레키페뇨')
f=add('PE','Timpusca',ue+'Timpusca','veal|lamb|chalona|wheat|chuno|seaweed|mint|vegetables','아레키파의 토요일 정기 수프 식사; 개별 문서에 고기·곡물·채소 국 구성이 명시.','Arequipa',ko='팀푸스카')
D['reviews'][-1]['usageEvidence'].append({'sourceId':source(U('Arequipan_cuisine')),'url':U('Arequipan_cuisine'),'paraphraseKo':'지역 피칸테리아의 주간 식사 관습에서 토요일 팀푸스카를 명시.','shortQuote':'','evidenceType':'regional_familiar'})
f=add('PE','Patitas con maní',ue+'Patitas_con_man%C3%AD','?pork feet|?veal feet|?lamb feet|potato|peanuts','인기 있는 발고기·땅콩 스튜이며 밥과 보통 먹는다고 명시.','Peru','explicit',ko='파티타스 콘 마니')
f=add('PE','Patasca peruana',ue+'Patasca','mote|tripe|potatoes','리마에서는 쇠퇴했지만 지방 고지대에서는 여전히 매우 인기 있는 고기·옥수수 수프.','Peruvian highlands','explicit',ko='페루 파타스카')
# Yucatán tourism department documents actual market/fonda weekly meals.
yu='https://yucatan.travel/gastronomy/la-cocina-tradicional-yucateca-y-sus-sabores-regionales/'
yup='Secretaría de Fomento Turístico, Gobierno del Estado de Yucatán'
review('MX','WP_D1011',ue+'Gastronom%C3%ADa_de_Yucat%C3%A1n','달걀을 채운 토르티야 식사이며 현지 시장·식당의 목요일 정기 메뉴로 확인.','Yucatán')
attach_usage('MX','WP_D1011',yu,yup,'지역 시장·폰다의 목요일 정기 음식.','regional_familiar','regional_tourism_board')
f=add('MX','Frijol con puerco',ue+'Gastronom%C3%ADa_de_Yucat%C3%A1n','pork|black beans','유카탄의 돼지고기·콩 스튜; 시장·폰다에서 매주 월요일 먹는 식사.','Yucatán',ko='프리홀 콘 푸에르코')
attach_usage('MX',f,yu,yup,'시장·폰다의 월요일 정기 식사.','regional_familiar','regional_tourism_board')
f=add('MX','Poc chuc',U('Poc_chuc'),'meat|?pork|citrus juice','유카탄의 구운 고기 식사; 밥·콩을 곁들이며 금요일 정기 메뉴.','Yucatán',ko='폭축')
attach_usage('MX',f,yu,yup,'시장·폰다의 금요일 정기 음식이며 마니 지역 명물로도 소개.','regional_familiar','regional_tourism_board')
f=add('MX','Pan de cazón',U('Pan_de_caz%C3%B3n'),'tortilla|shark|black beans|tomato sauce','생선·콩·토르티야 캐서롤 식사; 지역 식당의 금요일 정기 메뉴.','Campeche / Yucatán',ko='판 데 카손')
attach_usage('MX',f,yu,yup,'시장·폰다의 금요일 정기 음식.','regional_familiar','regional_tourism_board')
add('MX','Carne en su jugo',ue+'Carne_en_su_jugo','beef|beans|pork bacon|onion|cilantro','과달라하라 여러 전문점에서 찾을 수 있고 인기가 다른 주로 퍼진 고기·콩 식사.','Guadalajara / Jalisco','explicit',ko='카르네 엔 수 후고')
add('MX','Discada',U('Discada'),'beef|bacon|ham|sausage|chorizo|peppers|onions','북부의 인기 있는 여러 고기 구이 식사라고 명시.','Northern Mexico','explicit',ko='디스카다')
add('MX','Cemita poblana sandwich',ue+'Gastronom%C3%ADa_de_Puebla','bread|cheese|tomato|onion|chili|papalo|?meat','푸에블라에서 저렴하고 쉽게 찾는 채운 샌드위치로 인기 시장 판매처도 명시.','Puebla','explicit',ko='세미타 포블라나 샌드위치')
review('BR','WP5_OT_013',up+'Bife_%C3%A0_parmegiana','전국으로 대중화된 주요리이며 상파울루에서 흔한 밥·감자튀김 상차림.','Brazil / São Paulo','explicit')
f=add('BR','Empadão goiano',up+'Empad%C3%A3o_goiano','?chicken|?pork|?pork sausage|?cheese|?olives|?guariroba|?potato|wheat flour','고이아스에서 매우 좋아하는 큰 식사용 파이. 가족모임 주요리와 지역 음식점 판매를 구분해 지역 식사로 채택.','Goiás / Goiânia','explicit',ko='엠파당 고이아누')
attach_usage('BR',f,'https://www.goiania.go.gov.br/goianiatur/turismo/roteiros-turisticos/','Agência Municipal de Turismo e Eventos de Goiânia','고이아니아 식탁의 주요 지역 메뉴이며 여러 지역 음식점과 시장에서 찾음.','regional_familiar','municipal_tourism_agency')
reject('BR','Maria-isabel|Sarapatel','개별 문서의 축일 맥락 또는 전통성·구성 외 친숙한 식사 근거를 추가 확인해야 함.')
for c,urls in [('PE',[ue+'Cauche',ue+'Chaque',ue+'Timpusca',ue+'Patitas_con_man%C3%AD',ue+'Patasca',ue+'Aeropuerto_(comida)',ue+'Tallar%C3%ADn_saltado',ue+'Chanfainita',ue+'Arroz_con_pato',ue+'Arroz_con_pollo',ue+'Picante_a_la_tacne%C3%B1a',ue+'Mondonguito_a_la_italiana']),('MX',[yu,ue+'Gastronom%C3%ADa_de_Yucat%C3%A1n',U('Poc_chuc'),U('Pan_de_caz%C3%B3n'),ue+'Carne_en_su_jugo',U('Discada'),ue+'Gastronom%C3%ADa_de_Puebla',ue+'Gastronom%C3%ADa_de_Jalisco',ue+'Gastronom%C3%ADa_de_Nuevo_Le%C3%B3n',U('Alambre'),U('Relleno_negro')]),('BR',[up+'Bife_%C3%A0_parmegiana',up+'Empad%C3%A3o_goiano',up+'Maria-isabel',up+'Sarapatel','https://www.goiania.go.gov.br/goianiatur/turismo/roteiros-turisticos/','https://www.turismo.pr.gov.br/Pagina/TURISMO-GASTRONOMICO'])]:audit(c,audited[c]+urls)
# Read-but-unused official pages retain transparent purpose and publisher attribution.
for url,pub,typ in [('https://www.argentina.travel/novedades/typical-argentinian-dishes-ideal-for-sharing','INPROTUR / Visit Argentina','national_tourism_board'),('https://www.australia.com/en/things-to-do/food-and-drinks/typical-aussie-foods-to-try.html','Tourism Australia','national_tourism_board'),('https://www.visitmorocco.com/en/travel-info/food-drinks','Moroccan National Tourist Office','national_tourism_board'),('https://www.turismo.pr.gov.br/Pagina/TURISMO-GASTRONOMICO','Secretaria do Turismo do Paraná','regional_tourism_board')]:
 sid=usage(url,pub,typ);next(s for s in D['sources'] if s['id']==sid)['notesKo']+=' 이번 신규 채택의 독립 근거로는 미사용; 보류 음식과 전통·관광 소개의 한계 점검에 사용.'
for s in D['sources']:
 if s.get('sourcePurpose')=='meal_usage_only':s['reliabilityNoteKo']+=' 사이트 기관명·공공기관 도메인 또는 공식 관광 홈페이지의 발행 주체 표시를 확인.'
save()
# East African named meals with explicit main-meal and country evidence.
f=add('KE','Kuku paka',U('Kuku_paka'),'chicken|coconut','동아프리카 해안과 케냐 인도계 공동체에서 특히 인기 있는 코코넛 닭고기 커리.','Kenyan coast / Indian communities','explicit',ko='쿠쿠 파카')
A['foods'][-1]['countries'].append('TZ');review('TZ',f,U('Kuku_paka'),'탄자니아 인도계 공동체와 해안에서 특히 인기 있는 닭고기 커리.','Tanzanian coast / Indian communities','explicit')
kp='https://magicalkenya.com/wp-content/uploads/2024/10/48-hours-in-Mombasa-brochure.pdf'
attach_usage('KE',f,kp,'Kenya Tourism Board / Magical Kenya','몸바사 해안 식문화 안내의 유명한 닭고기 식사 메뉴로 소개. 휴일 고기 섭취도 명시해 전국 일일 섭취로 확대하지 않음.','regional_familiar','national_tourism_board')
add('TZ','Mtori',U('Mtori'),'bananas|meat|?potatoes|?milk|?cream','인기 있는 걸쭉한 스튜이며 아침·점심·저녁 주요리로 먹는다고 직접 명시.','Moshi / Arusha / wider Tanzania','explicit',ko='므토리')
# Individual Nigerian soups distinguish household staples from expensive special meals.
for n,t,i,w,l in [('Ofe akwu','Ofe_akw%E1%BB%A5','palm nuts|meat|smoked fish|stockfish|ugu leaves|scent leaves|crayfish','이그보 공동체에서 널리 먹는 일상 식사이고 밥과 보통 먹음.','Igboland / Southeast Nigeria'),('Ofe Ujuju','Ofe_Ujuju','ujuju leaves|meat|fish|black pepper|seasoning cubes','이카·아그보르에서 인기 있는 수프이며 에바·얌·쌀과 먹는 주요 식사.','Ika / Agbor / Delta State'),('Goat meat pepper soup','Goat_meat_pepper_soup','goat|?crayfish|?yam|?potato|?plantain','연중 먹는 인기 고기 수프로 단독 또는 밥·아기디와 먹는 방식 명시.','Nigeria'),('Otong soup','Otong_soup','ugu leaves|uziza leaves|okra|meat|fish|crayfish|pepper|onion|palm oil','크로스리버 에픽의 인기 수프로 푸푸·에바·얌과 먹음.','Efik / Cross River')]:add('NG',n,U(t),i,w,l,'explicit')
for f,t,w,l in [('WP_D954','Ofe_onugbu','가족 식사에서 흔히 만들며 전분 주식과 먹는 쓴잎 수프.','Igboland / Anambra'),('WP_D1275','Ikokore','이제부에서 인기 있고 단독 식사 또는 에바와 먹는 물얌 죽.','Ijebu / Yorubaland'),('WP_D1274','Ebiripo','레모 요루바에서 흔한 찐 코코얌을 에구시 수프와 먹는 주식.','Remo / Ogun')]:review('NG',f,U(t),w,l,'explicit')
reject('NG','Edikang ikong','비용이 많이 들며 부유층·중요 행사 섭취 중심이라는 개별 문서 반증을 보존; 보통 현지 식사로 확대하지 않음.')
reject('PE','Tacacho','연중 지역 식당의 인기 근거는 확보했으나 Wikipedia의 주된 아침 역할을 점심저녁으로 넓히는 개별 근거는 미확보.')
reject('NZ','General sandwiches|Roast variants|Imported restaurant dishes','공공 백과 자료는 식사 시간과 테이크아웃 문화를 확인해도 개별 뉴질랜드 음식의 고유 이름·구성·식사 이용까지 입증하지 않음.')
for c,urls in [('KE',[U('Kuku_paka'),kp]),('TZ',[U('Kuku_paka'),U('Mtori')]),('NG',[U('Ofe_akw%E1%BB%A5'),U('Ofe_Ujuju'),U('Goat_meat_pepper_soup'),U('Otong_soup'),U('Ofe_onugbu'),U('Ikokore'),U('Ebiripo'),U('Ewa_aganyin'),U('Efo_riro'),U('Edikang_ikong')]),('PE',[U('Tacacho'),ue+'Tacacho','https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=305']),('NZ',['https://teara.govt.nz/en/eating/print']),('EG',["https://artsandculture.google.com/story/what-39-s-for-lunch-in-egypt-rawi-egypts-heritage-review/2AVRB6RL5SDSFw?hl=en"])]:audit(c,audited[c]+urls)
for url,pub,typ,note in [('https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=305','MINCETUR / Gerencia Regional de Comercio Exterior y Turismo de Loreto','government_tourism_inventory','본문 담당기관과 2024-07-08 갱신일 확인. 아침 역할 미해결로 이번 채택에는 미사용.'),('https://teara.govt.nz/en/eating/print','Manatū Taonga Ministry for Culture and Heritage / Te Ara','public_encyclopedia','공공 백과의 저자 Kerryn Pollock와 조사 시기 명시. 식사문화 배경만 사용하고 신규 개별 음식 채택에는 미사용.'),("https://artsandculture.google.com/story/what-39-s-for-lunch-in-egypt-rawi-egypts-heritage-review/2AVRB6RL5SDSFw?hl=en",'RAWI Publishing / Google Arts & Culture','cultural_editorial','본문에 RAWI Publishing 발행 표시 및 점심 식문화 전문 설명 확인. 기존 코샤리·몰로키야를 뒷받침하며 신규 채택은 없음.')]:
 sid=usage(url,pub,typ);s=next(s for s in D['sources'] if s['id']==sid);s['reliabilityNoteKo']=note;s['notesKo']+=note
save()
# Named chifa dishes are actual local orders, not synthetic ingredient combinations.
def context_basis(c,f,role,familiar):
 r=revis[c,f];r['mealRoleBasisKo']=role;r['familiarityBasisKo']=familiar;r['mealRoleBasis']=role
 for e in r['usageEvidence']:
  if e['evidenceType']=='regional_familiar':e['evidenceType']='contextual_common'
 r['evidenceLevel']='contextual';r['confidence']='contextual'
f=add('PE','Tallarín saltado',ue+'Tallar%C3%ADn_saltado','noodles|vegetables|meat|soy sauce|sesame oil','페루식으로 정착한 고기·채소 볶음면이며 치파 식당의 주요 메뉴.','Peruvian chifa restaurants',ko='타야린 살타도')
tallarin_id=f
D['reviews'][-1]['usageEvidence'].append({'sourceId':source(ue+'Gastronom%C3%ADa_del_Per%C3%BA'),'url':ue+'Gastronom%C3%ADa_del_Per%C3%BA','paraphraseKo':'대중화된 치파 음식문화의 주요 메뉴로 타야린 살타도를 명시.','shortQuote':'','evidenceType':'contextual_common'})
context_basis('PE',f,'면·고기·채소를 볶아 한 접시로 내는 식사.','인기 있는 현지 치파 식문화의 주요 메뉴라는 문맥에서 친숙함을 판단; 개별 섭취 빈도 수치는 없음.')
add('PE','Pollo chijaukai',ue+'Pollo_chijaukai','chicken thighs|mensi sauce|chuno flour|hoisin sauce|sesame|scallion','페루에서 매우 인기 있는 닭고기 주요리이며 밥 또는 차우파와 냄.','Peru','explicit',ko='포요 치하우카이')
f=add('PE','Aeropuerto peruano',ue+'Aeropuerto_(comida)','rice|noodles|bean sprouts','치파 식당에서 풍성한 한 접시로 파는 독립 메뉴명이며 차우파와 볶음면을 합친 음식.','Peruvian chifa restaurants',ko='페루 아에로푸에르토')
A['foods'][-1]['scope']='현지 독립 메뉴명 Aeropuerto로 주문되는 차우파와 타야린 살타도 조합. 기존 WP_D570 차우파 자체나 WP_D133 로모 살타도와 같은 음식으로 합치지 않음. 기록한 재료는 쌀·면·숙주의 최소 구성뿐.'
A['foods'][-1]['relatedFoodIds']=['WP_D570',tallarin_id]
attach_usage('PE',f,'https://elcomercio.pe/provecho/tendencias/aeropuerto-por-que-se-llama-asi-y-cual-es-el-origen-del-popular-plato-de-chifas-noticia/','El Comercio / Provecho','치파의 인기 메뉴로 설명하고 리마 손님에게 친숙하다는 전문가 설명을 제시.','explicit_common','local_food_culture_media')
r=revis['PE',f];r['mealRoleBasisKo']='Wikipedia는 치파 식당에서 풍성한 한 접시로 내는 조합 요리라고 명시.'
f=add('PE','Arroz con pato',ue+'Arroz_con_pato','rice|duck|garlic|vinegar|yellow chili|cilantro|?dark beer|?chicha de jora','람바예케에서 정착한 오리고기 밥이며 해안 크리오요 식당 주요 메뉴.','Lambayeque / coastal Peru',ko='아로스 콘 파토')
D['reviews'][-1]['usageEvidence'].append({'sourceId':source(ue+'Gastronom%C3%ADa_del_Per%C3%BA'),'url':ue+'Gastronom%C3%ADa_del_Per%C3%BA','paraphraseKo':'여러 해안 도시의 많은 크리오요 식당과 주요 음식군을 연결해 설명.','shortQuote':'','evidenceType':'contextual_common'})
context_basis('PE',f,'오리고기와 밥을 조리해 소스를 곁들이는 주요리.','람바예케의 정착한 지역식이며 크리오요 식당의 주요 음식군이라는 문맥; 수치화한 대중성은 미확인.')
f=add('PE','Caldo de gallina peruano',ue+'Caldo_de_pollo','hen meat|noodles|egg|yellow potato|scallion','완전한 한 끼라고 명시된 페루 닭국; 대중 식당·시장과 24시간 전문점에서 판매.','Peru','explicit',ko='페루 칼도 데 가이나')
A['foods'][-1]['scope']='문서의 페루 절에 한정한 닭고기·면·달걀·감자 국. 다른 나라의 일반 chicken soup 재료를 가져오지 않음.'
f=add('PE','Bistec a lo pobre',ue+'Bistec_a_lo_pobre','beef|eggs|potatoes','페루에서 풍성한 점심 식사로 내는 소고기·달걀·감자 요리.','Peru / Chile',ko='비스테크 아 로 포브레')
context_basis('PE',f,'페루 절은 아침이 아니라 점심으로 내는 풍성한 접시라고 명시.','페루에서 별도 이름과 현지 곁들임으로 정착한 식사라는 문맥. 전국 빈도는 확정하지 않음.')
A['foods'][-1]['countries'].append('CL');review('CL',f,ue+'Bistec_a_lo_pobre','칠레 식당에서 정착한 주요 소고기 식사; 현재도 변형 메뉴로 퍼진 친숙함을 문서가 설명.','Chile')
context_basis('CL',f,'스테이크·달걀·감자튀김으로 이루어진 주요리 접시.','칠레 식당 전통과 현대 변형으로의 확산 문맥. 인기 문장은 출처 보강 필요 표시가 있어 정량·전국 빈도 주장은 하지 않음.')
f=add('PE','Chanfainita',ue+'Chanfainita','?beef lung|?lamb lung|potato','폐고기·감자 스튜를 곡물과 내는 페루 식사.','Lima / Huancayo',ko='찬파이니타')
attach_usage('PE',f,'https://diariocorreo.pe/gastronomia/la-chanfainita-el-plato-que-mata-el-hambre-y-el-frio-683871/','Diario Correo / Gastronomía','2016년 현지 식당 취재: 노점·식당에서 먹는 저렴한 식사이며 점심의 주요리 역할도 명시. 현재 전국 빈도 조사로 일반화하지 않음.','regional_familiar','local_food_culture_media')
review('CU','WP5_OTX_014',ue+'Picadillo_a_la_habanera','가정마다 다르게 조리하는 다진 고기 요리를 밥·콩·샐러드와 내는 현재 식사 문화.','Havana / Cuba')
context_basis('CU','WP5_OTX_014','고기 주요리에 밥·콩·샐러드 등을 곁들이는 상차림.','문서가 각 가정의 서로 다른 조리법과 현재 하바나 음식으로의 정착을 설명해 가정식 친숙함을 판단.')
for c,urls in [('PE',[ue+'Tallar%C3%ADn_saltado',ue+'Pollo_chijaukai',ue+'Aeropuerto_(comida)',ue+'Arroz_con_pato',ue+'Caldo_de_pollo',ue+'Bistec_a_lo_pobre',ue+'Chanfainita',ue+'Pesto',ue+'Cocina_%C3%ADtalo-peruana']),('CL',[ue+'Bistec_a_lo_pobre']),('CU',[ue+'Picadillo_a_la_habanera'])]:audit(c,audited[c]+urls)
for s in D['sources']:
 if 'elcomercio.pe/provecho' in s['url']:s['reliabilityNoteKo']='페루 주요 신문 El Comercio의 Provecho 식문화 기사. 본문 발행 주체와 전문가 인용·보도 기준 표시를 확인. 이용 친숙성에만 사용하며 구성은 Wikipedia로 제한.'
 if 'diariocorreo.pe/gastronomia' in s['url']:s['reliabilityNoteKo']='페루 Diario Correo의 2016년 Gastronomía 현지 식당 취재. 발행사·편집자 표시와 인터뷰 본문 확인. 지역 이용 사례이며 최신 인구 빈도 조사로 취급하지 않음.'
save()
# Final Peru pass: reuse named existing dishes before adding local pasta/soup adaptations.
review('PE','WP_D1034',ue+'Arroz_tapado','문서가 페루의 가정식이라고 직접 정의하며 밥 사이 고기 속을 넣은 한 접시.','Peruvian households')
context_basis('PE','WP_D1034','밥과 익힌 다진 고기 속을 층층이 담는 한 접시 식사.','전통 목록만이 아니라 문서 첫 문장에 가정식이라고 명시.')
review('PE','WP_D1029',ue+'Seco_(comida)','닭고기·소고기 세코는 전국에 널리 퍼져 가정 조리와 대중식당 메뉴에 있으며 밥·콩과 먹음.','Peru / Lima','explicit')
review('PE','WP_D1334',ue+'Locro','리마의 호박 로크로를 밥과 내며 로크로 지역형은 현재도 전국에서 연중 먹는다고 명시.','Lima','explicit')
review('PE','WP_D1335',ue+'Patachi','중부 고지대의 걸쭉한 곡물·육류 수프로 현지 시장의 식사 이용을 별도 확인.','Huancayo / central highlands')
attach_usage('PE','WP_D1335','https://diariocorreo.pe/gastronomia/el-patachi-el-plato-exquisito-del-hombre-de-41559/','Diario Correo / Gastronomía','2014년 우앙카요 라에스파티뇨 시장 취재는 매일 판매하는 든든한 농촌 식사라고 설명. 전국 현재 빈도로 확대하지 않음.','regional_familiar','local_food_culture_media')
f=add('PE','Tallarines verdes peruanos',ue+'Pesto','noodles|cheese|basil|spinach|evaporated milk|?pecans|?walnuts','페루에 정착한 녹색 소스 면요리로 스테이크·간구이 등을 곁들이는 식사.','Peru / Lima',ko='페루 타야리네스 베르데스')
A['foods'][-1]['scope']='Pesto 문서 페루 절 및 이탈리아계 페루요리 문서의 독립 면 메뉴. 소스 pesto 자체·이탈리아 pasta를 새 이름으로 복제한 항목이 아님. 견과는 변형 선택형이며 고기 곁들임은 필수가 아님.'
D['reviews'][-1]['usageEvidence'].append({'sourceId':source(ue+'Cocina_%C3%ADtalo-peruana'),'url':ue+'Cocina_%C3%ADtalo-peruana','paraphraseKo':'현지에서 보통 스테이크나 간구이와 내는 파스타 식사.','shortQuote':'','evidenceType':'contextual_common'})
attach_usage('PE',f,'https://elcomercio.pe/provecho/recetas/cocina-criolla/receta-de-tallarines-verdes-los-mejores-trucos-para-hacer-crema-de-albahaca-rocio-oyanguren-noticia/','El Comercio / Provecho','기사의 편집 제목 설명은 페루 사람들이 좋아하는 음식으로 명시하며 가정 조리 맥락을 제공. AI 요약란은 근거로 사용하지 않음.','explicit_common','local_food_culture_media')
f=add('PE','Tallarines rojos peruanos',ue+'Cocina_%C3%ADtalo-peruana','noodles|tomato sauce|?chicken','페루식 붉은 소스 면요리로 보통 토마토소스에 닭고기를 함께 조리하는 지역화된 메뉴.','Peruvian households',ko='페루 타야리네스 로호스')
attach_usage('PE',f,'https://buenazo.pe/notas/2025/05/22/como-preparar-tallarines-rojos-huancaina-segun-nelly-rossinelli-1423818','Buenazo / Karla Morales','2025년 기명 식문화 기사는 닭고기 붉은 면요리를 전형적인 페루 가정식 점심이라고 명시. 곁들임 우앙카이나를 별도 음식으로 추가 집계하지 않음.','explicit_common','local_food_culture_media')
f=add('PE','Menestrón peruano',ue+'Minestrone','noodles|meat|cabbage|carrot|onion|garlic|basil|cheese','페루 고유 구성으로 정착한 걸쭉한 고기·채소·면 수프이며 아레키파 정기 메뉴에 등장.','Peru / Arequipa',ko='페루 메네스트론')
A['foods'][-1]['scope']='Wikipedia가 별도 절로 구분한 페루 현지화 수프. 기존 WP_D283 이탈리아 Minestrone의 국가 연결이나 원본 구성을 수정하지 않음.';A['foods'][-1]['relatedFoodIds']=['WP_D283']
D['reviews'][-1]['usageEvidence'].append({'sourceId':source(ue+'Departamento_de_Arequipa'),'url':ue+'Departamento_de_Arequipa','paraphraseKo':'아레키파의 요일별 식사 관습에서 목요일 메네스트론을 명시. 다른 문서의 요일 배치와 차이는 있어 전국 고정 요일로 일반화하지 않음.','shortQuote':'','evidenceType':'regional_familiar'})
context_basis('PE',f,'곡물·채소·육류를 넣은 든든한 국 식사.','지역 피칸테리아의 반복 요일 메뉴로 확인한 친숙함; 전국 빈도는 미확인.')
# Only the established Chilean sandwich, no inferred Peruvian association from a see-also link.
assert not any('churrasco marino' in x['nameEn'].lower() for x in FS.values())
add('CL','Churrasco marino',ue+'Churrasco_marino','fish|bread|Chilean salad','코킴보에서 이키케까지 인기 있는 생선 샌드위치로 어부들의 빠른 식사를 위해 정착.','Coquimbo / northern Chilean coast','explicit',ko='추라스코 마리노')
# A concrete daily-worker lunch setting supports mixiote beyond its festival use.
review('MX','WP_D1008',ue+'Gastronom%C3%ADa_de_la_Ciudad_de_M%C3%A9xico','직장인용 저렴한 폰다 점심의 주요리 예시로 믹시오테를 명시. 축제 음식 역할도 병존.','Mexico City')
context_basis('MX','WP_D1008','폰다의 세 번째 코스인 주요리에 믹시오테를 명시.','현재 직장인의 빠르고 저렴한 일상 식사인 comida corrida 문맥에서 채택.')
review('MX','WP_D1012',ue+'Huarache_(comida)','인기 있게 정착한 커다란 옥수수·콩 음식이며 고기·달걀 등을 얹어 내는 주요 접시.','Mexico City')
context_basis('MX','WP_D1012','큰 옥수수·콩 바탕에 스테이크·갈비·달걀 등 주요리 재료를 얹는 한 접시로 보아 가벼운 식사 역할을 문맥 판단. 분량과 토핑에 따라 간식도 가능.','개별 문서의 현지 대중화와 시 관광청의 흔한 길거리 식사 안내를 결합; 모두가 매일 먹는다는 뜻이 아님.')
attach_usage('MX','WP_D1012','https://mexicocity.cdmx.gob.mx/e/food-basics/street-food/','MexicoCity.cdmx.gob.mx / Mexico City tourism portal','흔히 접하는 도시 길거리 음식의 코말 메뉴에 우아라체를 명시. 판매 시간만으로 저녁식사라고 단정하지 않음.','regional_familiar','municipal_tourism_agency')
reject('MX','Quesadilla|Sope','친숙한 길거리 음식 근거는 추가 확보했으나 이번 읽은 문서는 개별 저녁식사 역할을 분리 확정하지 못함. 점심저녁에 먹지 않는 음식이라는 뜻은 아니며 별도 이용 근거가 남음.')
reject('PE','Pan con pejerrey|Butifarra|Chupe de viernes|Caldo blanco|Sopa criolla','아침 중심, 식사 시간 미확인, 일요일 아침·절기와 주간 메뉴 자료의 차이 또는 Wikipedia 구성 미확보. 50개 숫자를 위해 간식·일반 수프를 변형하지 않음.')
for c,urls in [('PE',[ue+'Arroz_tapado',ue+'Seco_(comida)',ue+'Locro',ue+'Patachi',ue+'Pesto',ue+'Minestrone',ue+'Departamento_de_Arequipa',ue+'Pan_con_pejerrey',ue+'Butifarra_(s%C3%A1ndwich)']),('CL',[ue+'Churrasco_marino']),('MX',[ue+'Huarache_(comida)',ue+'Quesadilla_(M%C3%A9xico)',ue+'Sope',ue+'Gastronom%C3%ADa_de_la_Ciudad_de_M%C3%A9xico',U('Mexican_cuisine'),'https://mexicocity.cdmx.gob.mx/e/food-basics/street-food/'])]:audit(c,audited[c]+urls)
for s in D['sources']:
 if 'diariocorreo.pe/gastronomia/el-patachi' in s['url']:s['reliabilityNoteKo']='Diario Correo의 기명 없는 지역 시장 현장 취재 본문과 발행사·편집자 표시 확인. 2014년 우앙카요 이용 범위만 사용; 건강 효능 주장은 미사용.'
 if 'elcomercio.pe/provecho/recetas/cocina-criolla/receta-de-tallarines-verdes' in s['url']:s['reliabilityNoteKo']='El Comercio의 Provecho 식문화 편집 기사, 요리 전문가 Rocío Oyanguren와 발행사 표시 확인. 친숙성 문장만 사용; 재료·AI 요약은 미사용.'
 if 'buenazo.pe/' in s['url']:s['reliabilityNoteKo']='페루 음식 전문 매체 Buenazo의 Karla Morales 기명·2025-05-22 기사. 가정식 점심 설명만 이용하며 레시피 재료를 데이터에 복사하지 않음.'
 if 'mexicocity.cdmx.gob.mx/' in s['url']:s['reliabilityNoteKo']='멕시코시 정부 cdmx.gob.mx 공식 관광 포털의 도시 음식 안내와 사이트 발행 주체를 확인. 지역 친숙함만 사용.'
save()
# Source attribution separates Wikipedia facts from supplementary usage observations.
for c,fid,par in [('MX','WP_D1011','유카탄의 달걀 속 토르티야 요리. 주간 식당 이용은 별도 관광청 근거.'),('MX','WP7_OT_120','유카탄의 돼지고기·콩 스튜. 주간 이용은 별도 관광청 근거.'),('MX','WP7_OT_121','유카탄의 구운 고기를 밥·콩과 내는 식사. 주간 이용은 별도 관광청 근거.'),('MX','WP7_OT_122','상어·콩·토르티야를 층층이 담은 식사. 주간 이용은 별도 관광청 근거.')]:
 r=revis.get((c,fid))
 if r:
  for e in r['usageEvidence']:
   if 'wikipedia.org' in e['url']:e['paraphraseKo']=par
# Named local minestrone variant shares only the established family identifier, preserving original records.
m=next(f for f in A['foods'] if f['nameEn']=='Menestrón peruano');family=FS['WP_D283'].get('familyId','WP_D283')
m['familyId']=family;m['relationshipIds'].append('WP7_OT_R002')
D['familyRelationships'].append({'id':'WP7_OT_R002','type':'regional_variant','foodIds':['WP_D283',m['id']],'familyId':family,'reasonKo':'Minestrone 문서가 별도 페루 변형 절로 명시한 관계. 이탈리아 원본 음식의 구성·국가·familyId는 수정하지 않음.','sourceUrls':[ue+'Minestrone',ue+'Cocina_%C3%ADtalo-peruana']})
# Additional read pages were inspected but did not independently qualify any new meal.
for c,url,pub,typ,note in [
 ('CU','https://www.cuba.travel/destinos/la-habana/restaurantes-de-la-habana','Cuba Travel / Ministerio de Turismo de Cuba','national_tourism_board','공식 관광 포털의 하바나 식당 안내. 목록·관광 추천만으로 현재 보통 현지 이용을 확정하지 않아 신규 채택에 미사용.'),
 ('PA','https://pese.municipios.gob.pa/cultura/','Municipio de Pesé / Panamá','municipal_government','파나마 공공 지방정부 문화 페이지. 과초·밥 요리 소개는 있으나 부찬과 주요리 역할 미분리로 신규 채택에 미사용.'),
 ('NZ','https://www.newzealand.com/nz/feature/best-new-zealand-food-by-season/','Tourism New Zealand','national_tourism_board','뉴질랜드 공식 관광 포털의 계절 음식 안내. 기존 피시앤칩스 외 신규 후보는 역할 미확인으로 미사용.'),
 ('PE','https://www.peru.travel/es/inspirate/descubre-las-mejores-sopas-peruanas-para-combatir-el-frio','PROMPERÚ','national_tourism_board','공식 관광 포털의 가정·식당 수프 소개. 소파크리오야는 Wikipedia 구성 미확보로 신규 채택에 미사용.'),
 ('MX','https://www.unotv.com/estilo-de-vida/gastronomia/viernes-garnachero-el-huarache-de-jamaica-mas-de-90-anos-sirviendo-tradicion-en-la-cdmx/','Uno TV / Redacción','local_food_culture_media','2026-07-17 기명 편집부의 우아라체 식당 방문 기사. 업체 홍보 정보가 섞여 있으므로 독립적인 빈도 근거로 미사용.'),
 ('PE','https://elcomercio.pe/archivo/provecho/recetas/','El Comercio / Provecho','local_food_culture_media','기사 탐색용 목차만 읽음. 연결된 실제 기사를 따로 확인했으며 이 목차를 음식 채택 근거로 쓰지 않음.')]:
 sid=usage(url,pub,typ);z=next(s for s in D['sources'] if s['id']==sid);z['reliabilityNoteKo']=note;z['notesKo']+=' '+note;audit(c,audited[c]+[url])
save()
# A product's flavour/name is insufficient to settle its animal composition.
for food in A['foods']:
 ambiguous={i['id'] for i in food['ingredients'] if i['raw']=='chicken noodle soup mix'}
 if ambiguous:
  clean=[]
  for n in food['negativeFindings']:
   n['ingredientIds']=[x for x in n['ingredientIds'] if x not in ambiguous]
   if n['ingredientIds']:clean.append(n)
  food['negativeFindings']=clean
  food['unresolvedNegativeFindings'].append({'optionId':'E005','ingredientIds':sorted(ambiguous),'reasonKo':'제품명에 닭고기 표현이 있으나 제품 세부 배합 원문을 확인하지 않아 해당 믹스만으로 동물성 충돌을 확정하지 않음. 다른 명시 고기 재료의 충돌은 별도 유지.'})
save()
