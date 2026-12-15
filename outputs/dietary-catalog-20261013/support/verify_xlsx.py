import json, re, zipfile, hashlib
from pathlib import Path
from xml.etree import ElementTree as ET

root=Path('/Users/jeongyun_shin/foreigner_bm')
folder=root/'outputs/dietary-catalog-20261013'
master_file=root/'research_notes/한국과 글로벌 식이 서비스 총람/catalog_master.json'
master=json.loads(master_file.read_text())
manifest=json.loads((folder/'support/manifest.json').read_text())
file=folder/'한국과 글로벌 식이 서비스 총람.xlsx'
ns={'s':'http://schemas.openxmlformats.org/spreadsheetml/2006/main','r':'http://schemas.openxmlformats.org/officeDocument/2006/relationships'}
def numcol(s):
    n=0
    for c in s:n=n*26+ord(c)-64
    return n
def col(n):
    s=''
    while n:n,a=divmod(n-1,26);s=chr(65+a)+s
    return s
with zipfile.ZipFile(file) as z:
    strings=[]
    if 'xl/sharedStrings.xml' in z.namelist():
        ss=ET.fromstring(z.read('xl/sharedStrings.xml'))
        strings=[''.join(n.itertext()) for n in ss.findall('s:si',ns)]
    def cellvalue(c):
        if c is None:return ''
        t=c.attrib.get('t');v=c.find('s:v',ns)
        if t=='s':return strings[int(v.text)] if v is not None else ''
        if t=='inlineStr':return ''.join(c.find('s:is',ns).itertext())
        return v.text if v is not None else ''
    w=ET.fromstring(z.read('xl/workbook.xml'))
    sheets=w.findall('s:sheets/s:sheet',ns)
    assert [s.attrib['name'] for s in sheets]==['한국','국외','뉴스','조사범위']
    tables={}
    for name in z.namelist():
        if re.fullmatch(r'xl/tables/table\d+\.xml',name):
            t=ET.fromstring(z.read(name));tables[t.attrib['name']]=t
    report={'file_bytes':file.stat().st_size,'master_sha256':hashlib.sha256(master_file.read_bytes()).hexdigest(),'sheets':[],'tables':[],'counts':manifest['counts'],'native_excel_tested':False}
    assert report['master_sha256']==manifest['master_sha256'],'Master changed after authoring'
    alltext=[];allform=[];hyperlinks=0;errors=[]
    content={}
    for i,s in enumerate(sheets,1):
        name=s.attrib['name'];xml=ET.fromstring(z.read(f'xl/worksheets/sheet{i}.xml'))
        cells={c.attrib['r']:c for c in xml.findall('s:sheetData/s:row/s:c',ns)}
        values={k:cellvalue(c) for k,c in cells.items()};content[name]=values
        alltext.extend(str(v) for v in values.values())
        formulas=[c.find('s:f',ns).text for c in cells.values() if c.find('s:f',ns) is not None]
        allform.extend(formulas)
        sheet_links=xml.findall('s:hyperlinks/s:hyperlink',ns)
        hyperlinks+=len(sheet_links)
        rel_xml=ET.fromstring(z.read(f'xl/worksheets/_rels/sheet{i}.xml.rels'))
        rels={r.attrib['Id']:r.attrib for r in rel_xml}
        expected_refs={x['ref']:x['url'] for x in manifest['hyperlinks'] if x['sheet']==name}
        for link in sheet_links:
            link_rel=rels[link.attrib['{'+ns['r']+'}id']]
            assert link_rel['TargetMode']=='External'
            assert expected_refs[link.attrib['ref']]==link_rel['Target']
        errors.extend((name,k,values[k]) for k,c in cells.items() if c.attrib.get('t')=='e')
        pane=xml.find('s:sheetViews/s:sheetView/s:pane',ns)
        assert pane is not None and float(pane.attrib.get('xSplit','0'))==2
        assert float(pane.attrib.get('ySplit','0'))==(7 if name=='조사범위' else 5)
        assert not xml.findall('.//s:row[@hidden="1"]',ns)
        assert not xml.findall('.//s:col[@hidden="1"]',ns)
        report['sheets'].append({'name':name,'cell_count':len(cells),'pane':pane.attrib,'native_hyperlink_count':len(sheet_links),'max_row_height':max(float(r.attrib.get('ht','15')) for r in xml.findall('s:sheetData/s:row',ns))})
    assert not errors,errors
    for t in manifest['tables']:
        actual=tables[t['name']];assert actual.attrib['ref']==t['range']
        filt=actual.find('s:autoFilter',ns);assert filt is not None
        assert filt.attrib['ref']==t['range']
        bounds=re.fullmatch(r'A(\d+):([A-Z]+)(\d+)',t['range']);start,end=int(bounds[1]),int(bounds[3])
        assert end-start==t['data_count']
        ids=[content[t['sheet']].get(f'A{i}') for i in range(start+1,end+1)]
        if t['ids']:assert ids==t['ids'],t['name']
        report['tables'].append({'name':t['name'],'range':t['range'],'data_count':end-start,'filter':True})
    for region,sheet in [('한국','한국'),('국외','국외')]:
        rows=[r for r in master['catalog'] if r['region_group']==region]
        table=next(t for t in manifest['tables'] if t['sheet']==sheet)
        header_col={h:col(i+1) for i,h in enumerate(table['headers'])}
        for i,r in enumerate(rows,6):
            v=content[sheet]
            for label,k in [('ID','id'),('이름','name'),('집계 구분','inventory_group'),('본래 유형','original_inventory_group'),('원문 검증','verification'),('운영 분류','availability_class'),('운영 상태 · 기준일 현재','status'),('핵심 기능 / 설명','description'),('한계 / 미확인','limitation'),('가격 / 비용','pricing'),('한국 이용 범위','korea_use')]:
                c=header_col[label]
                assert v.get(f'{c}{i}','')==str(r.get(k) or ''),(r['id'],k,v.get(f'{c}{i}'),r.get(k))
            assert v.get(f'{header_col["대상 식이"]}{i}','')=='\n'.join(r.get('diets',[]))
            assert v.get(f'{header_col["확인일"]}{i}','')==r['checked_date']+'T00:00:00.000Z',('date',r['id'])
    for i,r in enumerate(master['news'],6):
        v=content['뉴스']
        for c,k in [('A','id'),('B','title'),('D','verification'),('F','event_date'),('G','status'),('H','summary'),('I','limitation')]:
            assert v.get(f'{c}{i}','')==str(r.get(k) or ''),(r['id'],k)
    alltext='\n'.join(alltext)
    missing=[s['url'] for s in master['sources'] if s['url'] not in alltext]
    assert not missing,missing
    expected_links=sum(bool(r.get('urls')) for rows in [master['catalog'],master['news'],master['excluded_candidates']] for r in rows)
    assert hyperlinks==expected_links,(hyperlinks,expected_links)
    assert not allform,'Unexpected formulas'
    report['source_urls_preserved']=len(master['sources'])
    report['native_hyperlinks']=hyperlinks
    report['formula_errors']=errors
    report['canonical_values_match_master']=True
    report['hidden_rows_or_columns']=False
    (folder/'support/qa_report.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
    print(json.dumps(report,ensure_ascii=False,indent=2))
