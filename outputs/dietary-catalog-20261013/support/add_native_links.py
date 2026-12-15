"""Add native Excel links to the Artifact Tool-authored file.

The bundled renderer does not implement HYPERLINK. This bounded OpenXML
compatibility pass adds only the external hyperlinks and relationships.
All workbook data, tables, styles, dates and panes are authored in JS.
"""
from pathlib import Path
from xml.etree import ElementTree as ET
import zipfile, json, os
root=Path('/Users/jeongyun_shin/foreigner_bm/outputs/dietary-catalog-20261013')
path=root/'한국과 글로벌 식이 서비스 총람.xlsx'
manifest=json.loads((root/'support/manifest.json').read_text())
main='http://schemas.openxmlformats.org/spreadsheetml/2006/main'
rel='http://schemas.openxmlformats.org/officeDocument/2006/relationships'
package='http://schemas.openxmlformats.org/package/2006/relationships'
ET.register_namespace('',main);ET.register_namespace('r',rel)
with zipfile.ZipFile(path) as source:
    files={name:source.read(name) for name in source.namelist()}
for i,name in enumerate(['한국','국외','뉴스','조사범위'],1):
    filename=f'xl/worksheets/sheet{i}.xml'
    relfile=f'xl/worksheets/_rels/sheet{i}.xml.rels'
    xml=ET.fromstring(files[filename])
    relationships=ET.fromstring(files[relfile]) if relfile in files else ET.Element(f'{{{package}}}Relationships')
    links=ET.Element(f'{{{main}}}hyperlinks')
    for j,entry in enumerate([x for x in manifest['hyperlinks'] if x['sheet']==name],1):
        rid=f'catalogLink{j}'
        assert not any(r.attrib.get('Id')==rid for r in relationships)
        ET.SubElement(links,f'{{{main}}}hyperlink',{'ref':entry['ref'],f'{{{rel}}}id':rid,'display':'원문 열기','tooltip':entry['url']})
        ET.SubElement(relationships,f'{{{package}}}Relationship',{'Id':rid,'Type':rel+'/hyperlink','Target':entry['url'],'TargetMode':'External'})
    assert xml.find(f'{{{main}}}hyperlinks') is None
    following={'printOptions','pageMargins','pageSetup','headerFooter','rowBreaks','colBreaks','customProperties','cellWatches','ignoredErrors','smartTags','drawing','legacyDrawing','legacyDrawingHF','picture','oleObjects','controls','webPublishItems','tableParts','extLst'}
    at=next((j for j,c in enumerate(xml) if c.tag.rsplit('}',1)[-1] in following),len(xml))
    xml.insert(at,links)
    files[filename]=ET.tostring(xml,encoding='utf-8',xml_declaration=True)
    files[relfile]=ET.tostring(relationships,encoding='utf-8',xml_declaration=True)
tmp=path.with_suffix('.tmp.xlsx')
with zipfile.ZipFile(tmp,'w',zipfile.ZIP_DEFLATED) as out:
    for name,blob in files.items():out.writestr(name,blob)
os.replace(tmp,path)
print(f'Added {len(manifest["hyperlinks"])} native hyperlinks; all cells unchanged.')
