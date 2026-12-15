import json,pathlib,unicodedata,re
p=pathlib.Path(__file__).parent;r=json.loads((p.parents[1]/'research_notes/음식 데이터 독립 표본 검수/runtime_before.json').read_text())
# Incidental dish descriptions actually visible/read in the returned source passages.
# These names are not a factual verdict or verification of every ingredient.
passages={
'https://en.wikipedia.org/wiki/Greek_cuisine':{
 'section':'Appetizers L251–279; Spreads/dips L326–328; Soups L343–348',
 'names':'Htapodi sti schara|Patatokeftedes|Tirokroketes|Bourekakia|Kolokithokeftedes|Saganaki|Melitzanes tiganites|Kafteri piperia|Lakerda|Kolokithakia tiganita|Koxloi|Htapodi ksidato|Strapatsada|Sfougato|Kalamarakia tiganita|Dolmades|Ofti potato|Tomatokeftedes|Staka me ayga|Gigantes plaki|Marides tiganites|Skordopsomo|Garides saganaki|Dakos|Skordalia|Tirokafteri|Paprika|Youvarlakia|Kotosoupa|Kremidosoupa|Kreatosoupa|Kakavia|Kokkinisto kritharaki'},
'https://en.wikipedia.org/wiki/Georgian_cuisine':{
 'section':'Regional L185–196,216,222–237; Appetizers L270–287; Khachapuri L316–342; Fish L381–391',
 'names':'Abysta|Apyrpylchapa|Achma|Aritsvmgeli|Achash|Achapa|Akutaghchapa|Adjaruli khachapuri|Adjarian khachapuri|Borano|Chirbuli|Malakhto|Iakhni|Khavitsi|Sinori|Pakhlava|Shaqarlama|Satsivi|Kupati|Badrijani Nigvzit|Guruli gvezeli|Brinjula|Kuchmachi|Puris Kharcho|Shechamandi|Jonjoli|Chakhrakina|Khabizgina|Chakapuli|Paponi|Gresta|Kapça Tağaney|Kapça Princoni|Kapçoni Mç̌kudi|Lu Dudey|Lu Ncaxeyi|Muhlama|Ghomi|Elarji|Gebzhalia|Megrelian Khachapuri|Tabaka|Kharcho|Sulguni|Ajika|Abkhazura|Ajapsandali|Badrijnis khizilala|Khachapuri|Kubdari|Lobiani|Lobio|Matsoni|Muzhuzhi|Nadughi|Nigvziani badrijani|Pkhali|Kotori|Lemzira|Meskhuri Khachapuri|Petvraali|Penovani Khachapuri|Pkhlovana|Rachuli Khachapuri|Chogi|Dambalkhacho|Dampali Kveli|Kalmakhis Kubdari|Kapchoni Mchkudi|Kepali|Kibo Kindzit|Kibo Mokharshuli|Kibo Tetri Ghvinit|Kobri Nigvzit da Brotseulit|Loko Kindzmarshi|Loko Tsiteli Ghvinit|Tsvera Nigvzit da Brotseulit|Zutkhi Kaklis Potolshi'},
'https://en.wikipedia.org/wiki/List_of_Peruvian_dishes':{
 'section':'Traditional dishes L117–130,150–190,201–223,245–248',
 'names':'Adobo de chancho|Adobo|Aguadito de mariscos|Ají de gallina|Aji de langostinos|Anticuchos|Apanado de alpaca|Aguadito de pollo|Arroz con pato a la Limeña|Arroz con pato a la Chiclayana|Asado de picuro|Asado de venado|Asado de zamaño|Chicharron Colorado|Chicharron con mote|Chicharron de chancho con maiz tostado|Chicharrón de pescado de río|Chicharrón de pulpo|Chinguirito|Chirimpico|Choclo con queso|Chontajuane|Choros a la chalaca|Chunchulijuane|Chuño cola|Chupe de camarones|Chupe de cangrejo|Chupín de pejesapo|Cordero al palo|Cuchicanca|Cuy chactado|Cuy con papas|Escabeche de Pollo|Escribano|Frejoles a la trujillana|Huallpa chupe|Huatia|Humitas|Inchicapi|Inchicucho|Jalea|Juane Loretano|Juane|Juanes de arroz|Juanes de yuca|Kapchi|Leche de Tigre|Llunca kashki con gallina|Locro de gallina|Locro de Zapallo|Pachamanca Huanuqueña|Pallares|Pan con Chimbombo|Panes Huancaveliqueños|Papa a la Huancaína|Papas con Uchullachua|Parihuela|Pastel de choclo|Patachi|Patarashca|Patasca moqueguana|Patasca tacneña|Pebre|Pecan caldo|Pepian de Cuy|Pepián de pava|Pescado a la chorrillana|Pescado a la trujillana|Pescado a lo macho|Pesque de quinoa|Picadillo de paiche|Picante a la tacneña|Tacacho con cecina|Tacacho|Tacu-tacu|Tallarín Casero'},
'https://en.wikipedia.org/wiki/Omelette':{'section':'Variations L263–264,319–340','names':'Egg foo young|Oyster omelette|Omurice|Omu-soba|Tenshindon|Gyeran-mari|Tortang hipon'},
'https://en.wikipedia.org/wiki/Fried_rice':{'section':'Ghana L432; Nigeria L439; Tanzania L444','names':'Ghanaian fried rice|Nigerian fried rice|Tanzania fried rice|Tanzanian fried rice'},
'https://en.wikipedia.org/wiki/Fish_sauce':{'section':'Philippines L323–324','names':'Arroz caldo|Sinigang'},
'https://en.wikipedia.org/wiki/Ghee':{'section':'Culinary uses L212–216','names':'Khichdi|Mysore pak|Kadhi'},
'https://en.wikipedia.org/wiki/Tirokafteri':{'section':'Lead L118–119','names':'Tirokafteri'},
}
def norm(s):
 s=re.sub(r'\([^)]*\)','',s).strip().lower();s=''.join(c for c in unicodedata.normalize('NFKD',s) if not unicodedata.combining(c));return re.sub(r'[^a-z0-9]+',' ',s).strip()
reviewed={f['foodId'] for name in ['confirmed_repairs_proposed.json','pattern_repairs_proposed.json'] for f in json.loads((p/name).read_text())['foods']}
incidental=[];samepages=[]
for f in r['foods']:
 hits=[]
 for url,entry in passages.items():
  names=[n for n in entry['names'].split('|') if norm(n)==norm(f['nameEn'])]
  if names:hits.append({'url':url,'section':entry['section'],'sourceName':names[0]})
 if hits and f['id'] not in reviewed:incidental.append({'foodId':f['id'],'nameEn':f['nameEn'],'exposure':'incidental source description read; not independently adjudicated','sourceReads':hits})
 if any(u in passages for u in f.get('sourceUrls',[])):samepages.append(f['id'])
ids=sorted(reviewed|{x['foodId'] for x in incidental});obj={'date':'2026-11-04','scope':'IDs whose source descriptions were directly reviewed for correction or incidentally read in returned adjacent passages. Metadata-only 2244-food lexical scan is NOT source exposure.','sourceReadFoodIds':ids,'directlySourceReviewedFoodIds':sorted(reviewed),'incidentalSourceExposure':incidental,'counts':{'sourceReadFoods':len(ids),'directlySourceReviewedFoods':len(reviewed),'incidentalSourceExposureFoods':len(incidental)},'samePageButNotInReadSet':sorted(set(samepages)-set(ids)),'samePageGuardInterpretation':'Informational only, explicitly NOT source-read or reviewed. Do not add to main source-read set solely for sharing a page.','notClaimed':'Incidental passage exposure does not establish verified food composition, country fit, or a dietary verdict.'}
(p/'source_read_food_ids.json').write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n');print(obj['counts']);print([(x['foodId'],x['nameEn']) for x in incidental])
