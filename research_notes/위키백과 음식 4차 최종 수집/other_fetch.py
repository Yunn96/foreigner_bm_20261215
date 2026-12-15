import sys,json,subprocess,re,hashlib,time
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
ROOT=Path(__file__).parent
class Parse(HTMLParser):
 def __init__(self):super().__init__();self.parts=[];self.skip=0;self.active=False;self.depth=0;self.line=''
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag in ['script','style']:self.skip+=1
  if tag in ['p','li','tr','h2','h3','h4']:self.flush()
  if 'mw-parser-output' in a.get('class',''):self.active=True
 def handle_endtag(self,tag):
  if tag in ['script','style']:self.skip=max(0,self.skip-1)
  if tag in ['p','li','tr','h2','h3','h4']:self.flush()
 def handle_data(self,data):
  if self.active and not self.skip:self.line+=' '+data
 def flush(self):
  s=re.sub(r'\s+',' ',self.line).strip();self.line=''
  if s:self.parts.append(s)
def fetch(m):
 r=subprocess.run(['curl','-sS','-L','--max-time','30','-w','\n%{http_code}\n%{url_effective}',m['url']],capture_output=True,text=True)
 raw=r.stdout;ss=raw.rsplit('\n',2);html=ss[0];status=ss[1] if len(ss)>2 else None;url=ss[2] if len(ss)>2 else m['url'];p=Parse();p.feed(html);p.flush()
 rev=re.search(r'"wgRevisionId":(\d+)',html) or re.search(r'oldid=(\d+)',html)
 title=re.search(r'<title>(.*?)</title>',html,re.S)
 paras=[]
 for line in p.parts:
  if line in ['References','References [ edit ]','External links','External links [ edit ]','See also','See also [ edit ]'] and sum(len(x) for x in paras)>2000:break
  if not re.search(r'^(Jump to|From Wikipedia|Contents|Navigation|Retrieved from)',line):paras.append(line)
 ob={'observation_id':'AO4_O'+str(m['n']).zfill(3),'original_source_id':m['source_id'],'url':m['url'],'resolved_url':url,'date':'2026-10-30','status':'body_fetched_pending_read' if status=='200' and paras else 'unavailable','http_status':status,'observed_revision':rev.group(1) if rev else None,'title':title.group(1) if title else None,'locator':None,'paraphrase_ko':'공개 Wikipedia HTML 응답 수신. 아직 의미 검토 확인은 별도 식품별 기록에만 부여한다.','body_sha256':hashlib.sha256(html.encode()).hexdigest(),'error':r.stderr[:300] if r.stderr else None}
 return m,ob,paras

ms=json.loads((ROOT/'other_manifest.json').read_text());lo=int(sys.argv[1]);hi=int(sys.argv[2]);obs=json.loads((ROOT/'other_observations.json').read_text()) if (ROOT/'other_observations.json').exists() else []
obs={x['observation_id']:x for x in obs}
for m in [x for x in ms if lo<=x['n']<=hi]:
 m,ob,p=fetch(m);obs[ob['observation_id']]=ob
 print('\n###',m['n'],m['url'],ob['http_status'],'REV',ob['observed_revision'])
 for i,s in enumerate(p):
  if len(sys.argv)>3 and not int(sys.argv[3])<=i+1<=int(sys.argv[4]):continue
  if len(s)<30 or 'machine-translated' in s or 'Learn how and when' in s or 'translations' in s:continue
  print('P'+str(i+1)+':',s)
 (ROOT/'other_observations.json').write_text(json.dumps(list(obs.values()),ensure_ascii=False,indent=2))
