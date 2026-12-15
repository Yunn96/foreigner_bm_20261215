import json,hashlib,unicodedata
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]; OUT=Path(__file__).parent
B=json.loads((ROOT/'mvp/food-roulette/public/data/catalog.json').read_text()); O=json.loads((ROOT/'mvp/food-roulette/public/data/meal-scope-final.json').read_text()); BASE=B['foods']+O['foods']; BYID={f['id']:f for f in BASE}; PREV={(r['country'],r['foodId']):r for r in O['reviews']}
COUNTRIES='KR JP CN TW VN TH ID MY IN LK SG PH KH LA MM NP BD PK MN BT LB IR JO IL AE SA OM'.split()
R={'region':'Asia and Middle East country meal expansion','date':'2026-11-03','countries':COUNTRIES,'sources':[],'reviews':[],'countryAssociationAdditions':[],'countryAudit':[],'familyRelationships':[],'baselineSha256':hashlib.sha256((ROOT/'mvp/food-roulette/public/data/meal-scope-final.json').read_bytes()).hexdigest()}; A={'region':R['region'],'foods':[],'terms':[]}; sources={}; rows={}; audit={c:[] for c in COUNTRIES}; considered={c:set() for c in COUNTRIES}
def src(page,status='read'):
 u=page if page.startswith('https://') else 'https://en.wikipedia.org/wiki/'+page
 if u not in sources:
  s={'id':f'AS7_S{len(sources)+1:03}','url':u,'title':u.split('/wiki/')[-1].replace('_',' '),'accessed':'2026-11-03','status':status,'notesKo':'해당 음식·이용 단락을 직접 읽음. 전국 섭취 빈도·문서 전체 검증 아님.' if status=='read' else '접근 실패 또는 관련 본문 미확보.'};sources[u]=s;R['sources'].append(s)
 return sources[u]
def review(c,fid,page,why,region='',level='established_meal_context',include=True):
 s=src(page);p=PREV.get((c,fid));considered[c].add(fid)
 if p and p['include'] and include:return
 if (c,fid) in rows:return
 r={'country':c,'foodId':fid,'include':include,'tier':'everyday_meal' if include else 'usage_unverified','mealRoles':['main'] if include else [],'countryLocality':region or c,'region':region,'popularityEvidenceLevel':level,'usageEvidence':[{'sourceId':s['id'],'url':s['url'],'paraphraseKo':why,'shortQuote':'','evidenceType':'regional_familiar' if region else ('contextual_common' if level!='explicit_common' else 'explicit_common')}],'mealRoleBasisKo':why,'familiarityBasisKo':why,'reasonKo':why+' 전국 섭취 빈도의 수치 증명이 아닌, 명시된 지역·식사 맥락에 한정한다.','confidence':'contextual','previousInclude':p['include'] if p else None,'previousTier':p['tier'] if p else None}
 R['reviews'].append(r);rows[c,fid]=r
 if fid in BYID and c not in BYID[fid]['countries'] and not any(a['country']==c and a['foodId']==fid for a in O['countryAssociationAdditions']): R['countryAssociationAdditions'].append({'foodId':fid,'country':c,'sourceId':s['id'],'url':s['url'],'paraphraseKo':why,'scopeCheckKo':'기존 정규 음식 정체성과 해당 국가의 동일 이름·조리 범위를 대조. 새로운 국가 귀속은 이 본문에 한정.'})
def new(c,name,ko,page,ings,why,region='',level='established_meal_context',categories=None,family=None):
 # Reuse exact named identity already present globally; do not create aliases as extra foods.
 existing=next((f for f in BASE+A['foods'] if f['nameEn'].casefold()==name.casefold()),None)
 if existing:
  if existing in A['foods'] and c not in existing['countries']: existing['countries'].append(c)
  review(c,existing['id'],page,why,region,level);return existing['id']
 n=len(A['foods'])+1;fid=f'WP7_AS_{n:03}';cid=f'WP7_AS_C{n:03}';s=src(page);ingredients=[]
 for item in ings:
  raw=item[0] if isinstance(item,tuple) else item;presence=item[1] if isinstance(item,tuple) else 'core'; tid=f'WP7_AS_T{len(A["terms"])+1:04}'; A['terms'].append({'id':tid,'raw':raw,'nameEn':raw,'nameKo':'','language':'en','derivedTranslation':page.startswith('https://ko.wikipedia.org'),'groupIds':[],'conflict':False,'translationPending':True});ingredients.append({'id':cid+f'_I{len(ingredients)+1:03}','termId':tid,'raw':raw,'nameEn':raw,'nameKo':'','language':'en','derivedTranslation':page.startswith('https://ko.wikipedia.org'),'presence':presence,'role':'component','form':'명명된 부분 구성; 세부 배합 미확인','status':'new_source_supported_not_independently_reaudited','sourceUrls':[s['url']]})
 f={'id':fid,'compositionId':cid,'nameEn':name,'nameKo':ko,'localNames':[],'countries':[c],'categories':categories or ['meal'],'scope':'Wikipedia의 명명된 부분 구성이며 모든 업소·레시피를 대표하지 않음.','ingredients':ingredients,'uncertainties':['완전한 레시피 아님. 미기재 재료 부재·실제 업소 식이 적합성 미확인.','조미료·육수·가공원료·교차접촉·인증 미확인.'],'sourceUrls':[s['url']],'mapQuery':name,'identityStatus':'new_source_supported','familyId':family or fid,'relationshipIds':[],'evaluations':{},'negativeFindings':[]};A['foods'].append(f);review(c,fid,page,why,region,level);return fid
def reject(c,name,why,page=None):
 audit[c].append({'candidate':name,'reasonKo':why,'sourceUrls':[src(page)['url']] if page else []})
def save():
 R['countryAudit']=[]
 for c in COUNTRIES:
  before=sum(r['include'] for r in O['reviews'] if r['country']==c);changes=[r for r in R['reviews'] if r['country']==c];after=before+sum(r['include'] and not r['previousInclude'] for r in changes)-sum(bool(not r['include'] and r['previousInclude']) for r in changes)
  R['countryAudit'].append({'country':c,'target':50,'accepted_before':before,'accepted_after':after,'gap_to50':max(0,50-after),'previousEveryday':before,'consideredFoodIds':sorted(considered[c]),'changedFoodIds':[r['foodId'] for r in changes],'candidatesRejected':audit[c],'status':'in_progress','scope':'source-led regional and familiar meal review; not exhaustive'})
 for name,obj in [('asia_review.json',R),('asia_additions.json',A)]: (OUT/name).write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n')
 print('saved',len(A['foods']),'new foods',len(R['reviews']),'reviews; totals',[(r['country'],r['accepted_after']) for r in R['countryAudit']])
def usage(c,fid,url,publisher,why,region='',source_type='official_tourism'):
 s=src(url);s.update({'sourcePurpose':'meal_usage_only','publisher':publisher,'sourceType':source_type,'reliabilityNoteKo':'공식 관광 기관의 해당 지역 식사 안내 본문. 현지 식사 역할·친숙성만 보강하며 음식 정체성·재료·국가 연결의 근거로 사용하지 않음.'})
 r=rows.get((c,fid))
 if not r:return
 r['usageEvidence']=[{'sourceId':s['id'],'url':url,'paraphraseKo':why,'shortQuote':'','evidenceType':'regional_familiar' if region else 'contextual_common'}];r['reasonKo']=why+' 전국 섭취 빈도의 수치 증명이 아닌, 명시된 지역·식사 맥락에 한정한다.';r['mealRoleBasisKo']=why;r['familiarityBasisKo']=why;r['countryLocality']=region or c;r['region']=region;r['popularityEvidenceLevel']='regional_usage_context' if region else 'established_meal_context'
