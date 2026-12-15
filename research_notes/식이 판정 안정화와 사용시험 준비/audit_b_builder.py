import json, hashlib
from pathlib import Path
from datetime import datetime, timezone
P=Path(__file__).parent
packet=json.loads((P/'audit_b_blind.json').read_text())
assigned={x['caseId']:x for x in packet['cases']}
OPTIONS=[x['id'] for x in packet['options']]
A=['E001','E002','E003','E004']; LAND=A+['E005']; FISH=A+['P003']; DAIRY=['E001','E004']; EGG=['E001','E003']
cases=[]
def src(url,section,scope,para,purpose='food_facts',status='read'):
 return dict(url=url,section=section,readScope=scope,paraphrase=para,purpose=purpose,status=status,accessedAt='2026-11-04')
def ing(name,pres='core',basis='Named component.',sid=[1],ex=[],pos=[],**extra):
 return dict(name=name,presence=pres,basis=basis,sourceNs=sid,ex=ex,pos=pos,**extra)
def add(cid,sources,ingredients,identity,country,scope,unc=[],meal=None,mealSources=None):
 q=assigned[cid]; ids=[]
 for i,s in enumerate(sources,1): s['sourceId']=cid+'-S'+str(i);ids.append(s['sourceId'])
 lookup=lambda ns:[ids[n-1] for n in ns]
 outIngredients=[]; rules={o:dict(ex=[],pos=[]) for o in OPTIONS}
 for j,i in enumerate(ingredients,1):
  iid=cid+'-I'+str(j); ex=i.pop('ex');pos=i.pop('pos');i['sourceIds']=lookup(i.pop('sourceNs'));i['ingredientId']=iid
  outIngredients.append(i)
  for o in ex:rules[o]['ex'].append(i)
  for o in pos:rules[o]['pos'].append(i)
 opts={}
 for o,r in rules.items():
  selected=r['ex'] or r['pos']; result='exclude' if r['ex'] else 'possible' if r['pos'] else 'unknown'
  basis='Direct core conflict.' if result=='exclude' else 'Nonrequired form or unresolved origin; see linked ingredient scope.' if result=='possible' else 'No supported conflict found in scoped reading; not absence or suitability.'
  opts[o]=dict(expected=result,assessable=True,ingredientIds=[i['ingredientId'] for i in selected],sourceIds=list(dict.fromkeys(s for i in selected for s in i['sourceIds'])) if selected else [s['sourceId'] for s in sources if s['purpose']!='usage_only' and s['status']=='read'],basis=basis,unassessableReason='none')
 def statement(text,ns=[1],status='supported'):return dict(status=status,sourceIds=lookup(ns),basis=text)
 if 'no everyday-meal claim' in q['selectedContext']['claimToAssess']:
  mu=statement('Not claimed for this assignment.',[], 'not_in_scope')
 else:mu=statement(meal or 'Familiar regional food supported; no national frequency inference.',mealSources or [1])
 cases.append(dict(caseId=cid,assignmentRole=q['assignmentRole'],sources=sources,identity=statement(identity),countryAssociation=statement(country),mealUsage=mu,scopeResolution=scope,ingredients=outIngredients,options=opts,uncertainties=unc+['Partial composition; unknown never means absent, safe, suitable, or pass.']))

add('BTS003',[
 src('https://en.wikipedia.org/wiki/Ethiopian_cuisine','Overview; Gurage dishes / Kitfo and Ayibe','Kocho statement plus surrounding enset and separate dish paragraphs (lines 174–176, 286–300).','Fermented enset bread is associated with Ethiopian food; kitfo and ayibe are separate dishes.'),
 src('https://en.wikipedia.org/wiki/Kocho_(food)','Lead','Complete food description (lines 109–112).','Enset pulp and yeast are fermented. Kitfo, greens, cheese and stews are foods eaten alongside it.')],
 [ing('enset pulp',sid=[1,2]),ing('yeast',sid=[2])],
 'Kocho resolves to fermented enset food.','Ethiopian association is explicit.','Base kocho; separate dishes scooped with it are outside composition.',
 ['Kitfo beef and ayibe dairy are separate accompaniments, not conflicts of base kocho.'])

add('BTS007',[
 src('https://en.wikipedia.org/wiki/Nigerian_cuisine','Rice-based / Masa; Breakfast / Masa','Both Masa entries, neighboring rows distinguished (lines 175–176 and 300–302).','The rice entry uses onions and yeast; the breakfast entry describes yoghurt fermentation or yeast/sugar, with separate stew or honey servings.'),
 src('https://en.wikipedia.org/wiki/Masa_(Nigerian_food)','Lead and ingredients','Complete dish text (lines 104–106).','Northern Nigerian/Hausa fermented rice cake; its short ingredient list includes yeast, baking soda and yoghurt.')],
 [ing('rice',sid=[1,2]),ing('onion','variant_only','Rice-based cuisine entry.',pos=['P008'],scopedVariant='savory rice-entry form'),ing('yoghurt','variant_only','Fermentation form; not universal across both entries.',sid=[1,2],pos=DAIRY,alternativeGroupId='fermentation-description',alternativeOperator='OR',alternativeRequired=False),ing('yeast and sugar','variant_only','Alternative breakfast fermentation description.',alternativeGroupId='fermentation-description',alternativeOperator='OR',alternativeRequired=False),ing('baking soda','variant_only','Dedicated article ingredient list.',sid=[2])],
 'Rice cake identity resolves; distinct from masa corn dough.','Northern Nigeria and Hausa association explicit.','Broad rice-cake name does not select a yoghurt or savory-onion recipe; preserve both as variants.',
 ['The two cuisine entries and dedicated list differ; the fermentation alternatives are not treated as an exhaustive required OR for every masa.','Honey and pumpkin stew are separate servings.'])

add('BTS008',[
 src('https://en.wikipedia.org/wiki/Khanom_chan','Lead; Description; Ingredients & Preparation','Thai dessert description and ingredient/process paragraphs (131–149, 196–205); neighboring national desserts excluded.','Thai layered steamed dessert uses coconut milk, sugar syrup and flours. Pandan/coloring and mold lubricant are described.')],
 [ing('coconut milk'),ing('sugar syrup'),ing('rice, tapioca, arrowroot and mung-bean flours','typical','Lists differ; not a compulsory four-flour combination.'),ing('pandan extract','typical','Description coloring.'),ing('food coloring','optional','Coloring is often used.'),ing('mold lubricant such as oil','uncertain','Mold greasing; origin unstated.',originUncertainty='No animal-origin claim in source.')],
 'Thai layered steamed dessert is identifiable.','Thai association explicit; exact historical origin disputed.','Thai khanom chan; no ingredients imported from neighboring-country analogues.',
 ['Coconut milk is a named plant ingredient, not evidence of dairy.','Unspecified coloring/lubricant does not establish animal ingredients.'])

add('BTS011',[
 src('https://en.wikipedia.org/wiki/Tiradito','Lead','Complete two descriptive paragraphs (111–112).','Peruvian sliced raw fish with spicy sauce. Some onion-free descriptions are not universal; scallops occur in stylized variants.')],
 [ing('raw fish',ex=FISH),ing('spicy sauce','core','Composition unspecified.',originUncertainty='No sauce subingredients inferred.'),ing('onion','uncertain','Onion-free descriptions expressly not universal.',pos=['P008']),ing('scallops','variant_only','Stylized variant.',pos=FISH)],
 'Tiradito identity is directly described.','Peruvian association explicit.','Base fish dish; stylistic scallop and onion uncertainty kept distinct.',
 ['Sweet potato and corn are garnishes; no meat/dairy inferred from sauce.'])

add('BTS013',[
 src('https://en.wikipedia.org/wiki/Polenta','Lead/infobox; Cooking time','Composition, grain variants, staple statement and watery-liquid preparation (172–183, 200–202).','Boiled cornmeal uses water or unspecified soup stock; grains vary. Swiss Italian cuisine is among named staple contexts.','food_facts_and_usage'),
 src('https://en.wikipedia.org/wiki/Swiss_cuisine','From the Italian-speaking part of Switzerland / Polenta','Exact polenta bullet and distinct neighboring Bruscitti bullet (317–327).','Polenta became a staple dish in Ticino; a separate meat dish can be served with it.','usage_only')],
 [ing('cornmeal'),ing('water','core','Liquid alternative.',alternativeGroupId='liquid',alternativeOperator='OR',alternativeRequired=True),ing('soup stock','core','Liquid alternative; origin unspecified.',alternativeGroupId='liquid',alternativeOperator='OR',alternativeRequired=True,originUncertainty='No animal, species or allium ingredients established.'),ing('buckwheat or white maize','variant_only','Alternative grain descriptions.')],
 'Boiled-grain polenta is identifiable.','Swiss Italian association explicit.','General polenta base; destination does not select a meat accompaniment or a special regional recipe.',
 ['Cotechino and Bruscitti are separately served dishes. Stock wording alone does not establish animal conflict.'],
 meal='Ticino staple supports familiar regional meal use, not nationwide daily consumption.',mealSources=[1,2])

add('BTS017',[
 src('https://en.wikipedia.org/wiki/Afghan_(biscuit)','Lead; Ingredients and recipe','Biscuit definition, Edmonds formula and cereal substitution (121–139).','New Zealand biscuit made with butter, flour, sugar, cocoa and cornflakes; chocolate icing and walnut finish. Weet-Bix can replace cornflakes.')],
 [ing('butter',ex=DAIRY),ing('flour, sugar and cocoa'),ing('cornflakes'),ing('chocolate icing and walnut'),ing('Weet-Bix','variant_only','Cornflake replacement.')],
 'Afghan biscuit identity is explicit.','New Zealand association explicit.','Described biscuit; no egg or icing subingredients guessed.',
 ['Butter establishes dairy; chocolate icing is not decomposed into unmentioned ingredients.'])

add('BTS021',[
 src('https://en.wikipedia.org/wiki/Egyptian_cuisine','Starters and salads / Sobet','Exact Sobet table row and neighboring distinct rows (337–347).','Sobet is a cold cuttlefish salad; neighboring garlic-based dishes are separate.')],
 [ing('cuttlefish',ex=FISH)],
 'Sobet row located exactly.','Listed in Egyptian cuisine.','Only the named cold cuttlefish salad; composition is sparse.',
 ['No dressing or neighboring-row garlic is inherited.'])

add('BTS022',[
 src('https://en.wikipedia.org/wiki/Pasta_al_pomodoro','Lead and infobox','Dish/course/origin and complete preparation sentence (117–124).','Italian pasta dish typically uses tomatoes, olive oil, garlic, basil and salt.'),
 src('https://it.wikipedia.org/wiki/Pasta_al_pomodoro','Lead; Preparazione','Generic preparation, personal variation and cheese finish (126–141).','Italian article describes a customizable tomato pasta; its generic version uses garlic and finishes with grated cheese.'),
 src('https://en.wikipedia.org/wiki/Italian_cuisine','Ingredients and regional examples','Tomato-sauce passages inspected, including Campania (352, 455, 493–499).','General pasta and tomato-sauce examples; not a precise separate frequency measurement for this dish.','usage_only'),
 src('https://www.lacucinaitaliana.it/tutorial/i-consigli/pasta-al-pomodoro-le-risposte-a-tutte-le-domande/','Opening family-cooking paragraph','Title, author/date and introductory paragraph (22–35); recipe not used for ingredient adjudication.','La Cucina Italiana presents this as familiar, simple family food prepared while pasta cooks.','usage_only')],
 [ing('pasta'),ing('tomatoes / tomato sauce',sid=[1,2]),ing('olive oil and basil','typical','English typical composition.'),ing('garlic','typical','English typical form; Italian generic version.',sid=[1,2],pos=['P008']),ing('grated cheese','variant_only','Italian article version finishes dish with cheese.',sid=[2],pos=DAIRY,scopedVariant='Italian generic preparation')],
 'Tomato pasta identity resolves.','Italian origin and course explicit.','General named dish; garlic is typical and cheese belongs to a described version, not every preparation.',
 ['No egg inferred from pasta and no animal rennet inferred from cheese.'],
 meal='Italian course plus local food publication’s family context supports familiar meal use.',mealSources=[1,2,4])

add('BTS023',[
 src('https://en.wikipedia.org/wiki/Shawarma','Regional varieties / Africa','Nigeria paragraphs and distinct preceding regional sections (229–237).','Lagos staple street food has chicken, beef and combo variants. Nigerian seasoning names garlic/onion powder; vegetables, sausages and sauces are described generally.','food_facts_and_usage'),
 src('https://www.pulse.ng/story/shawarma-in-nigeria-history-2025082610461208196','Opening; Nigerian Shawarma vs Lebanese Shawarma','Opening local adoption/quick-food passages and variant comparison (5–15, 38–46).','Pulse Nigeria describes locally adopted street shawarma, including chicken choices; ingredients are not adjudicated from this source.','usage_only')],
 [ing('chicken',ex=LAND,scopedVariant='Nigerian chicken shawarma only'),ing('garlic and onion powder','typical','General Nigerian seasoning, not mandatory in every chicken preparation.',pos=['P008']),ing('cabbage','typical','Nigerian vegetable description.'),ing('carrot','optional','Sometimes shredded carrot.'),ing('hot dog or sausage','typical','General Nigerian addition; species unstated.',originUncertainty='No pork or cattle origin established.'),ing('salad cream, mayonnaise and ketchup','typical','Named sauce mixture; internal ingredients unstated.',originUncertainty='No egg/dairy/allium subingredients inferred.'),ing('bouillon cubes and spices','typical','General Nigerian description.',originUncertainty='Bouillon origin unspecified.')],
 'Chicken variant explicitly named.','Nigerian association explicit.','Only Nigerian chicken variant; beef/combo and neighboring Lebanese recipe excluded.',
 ['Generic sausage and bouillon do not establish pig, cattle or seafood.'],
 meal='Wikipedia identifies Nigerian shawarma as Lagos staple street food and names chicken variant.',mealSources=[1,2])

add('BTS025',[
 src('https://en.wikipedia.org/wiki/Milkfish_congee','Lead; Culinary method','Complete food text (107–116).','Taiwan/Tainan rice congee contains milkfish belly; fish-bone broth is usual and spring onions are typical seasoning.')],
 [ing('milkfish belly',ex=FISH),ing('rice'),ing('milkfish-bone broth','typical','Usually used as broth base.',pos=FISH),ing('spring onions','typical','Typically served seasoning.',pos=['P008']),ing('pepper','typical','Seasoning.')],
 'Milkfish belly congee matches Chinese name.','Taiwan/Tainan association explicit.','Base congee plus typical broth/seasoning, not every restaurant version.',
 ['Fish does not imply dairy despite English common name milkfish.'])

add('BTS031',[
 src('https://en.wikipedia.org/wiki/Brunswick_stew','Lead; Ingredients','Infobox, lead and all ingredient paragraphs (113–131).','Southern US tomato stew contains meat; chicken, game, pork and beef differ across time and region. The examples do not form an exhaustive OR list.'),
 src('https://en.wikipedia.org/wiki/Cuisine_of_the_Southern_United_States','Regional cuisines / Virginia','Exact Virginia bullet (359), neighboring state descriptions excluded.','Brunswick stew is described as popular in Virginia.','usage_only')],
 [ing('meat, species unspecified',ex=A,pos=['E005'],originUncertainty='Land-animal examples supplied, but no exhaustive species restriction.'),ing('tomatoes, beans, corn and okra','typical','Recipes vary greatly.'),ing('chicken','typical','Now most common.',pos=LAND),ing('squirrel, rabbit or opossum','variant_only','Historical game examples, not exhaustive alternatives.',pos=LAND),ing('pork','variant_only','More common in Georgia.',pos=LAND+['P001']),ing('beef','variant_only','Sometimes in modern versions.',pos=LAND+['P002'])],
 'Named stew is directly described.','Southern United States explicit.','Broad stew; no single state recipe selected by US context.',
 ['Animal meat is established; no closed exhaustive required OR group or single species is invented.'],
 meal='Virginia popularity supports familiar regional meal, not uniform nationwide use.',mealSources=[1,2])

add('BTS037',[
 src('https://en.wikipedia.org/wiki/Papeda_(food)','Lead; Locations; Menu variations','Base definition/staple statement and separate serving variations (122–148).','Sago congee is an Eastern Indonesian staple. Fish broth, fish and vegetables are foods served with it.','food_facts_and_usage')],
 [ing('sago starch')],
 'Papeda resolves to sago congee.','Eastern Indonesian regions explicitly named.','Named base congee, not a compulsory fish-and-congee meal.',
 ['Mackerel, snapper, tuna and other fish/broth are separate accompaniments; not converted into base-food conflicts.'],
 meal='Eastern Indonesian staple supports familiar regional meal use.',mealSources=[1])

add('BTS038',[
 src('https://en.wikipedia.org/wiki/Aligot','Lead; Background; Ingredients; Serving history','Definition, cheese alternatives, recipe and serving context (134–155).','French potato-cheese dish uses butter/cream; garlic is often but not always present. Sausages and roast beef are separate pairings.')],
 [ing('potatoes'),ing('cheese',ex=DAIRY),ing('butter and cream',ex=DAIRY),ing('garlic','optional','Often, but explicitly not always.',pos=['P008'])],
 'Aligot identity directly described.','Aubrac/Massif Central France explicit.','Potato-cheese dish; recipe-specific garlic does not become universal.',
 ['Sausage and roast beef pairings are excluded from base composition; cheese rennet origin unstated.'])

add('BTS044',[
 src('https://en.wikipedia.org/wiki/B%C3%BAn_%E1%BB%91c','Lead; Introduction; image caption','Exact dish, hot/cold forms, broth and optional paste; separate snail dishes excluded (111–132).','Hanoi snail noodles contain broth, snails and tofu; bone broth is described, shrimp paste optional. Caption shows scallions and added pork ribs.','food_facts_and_usage'),
 src('https://en.wikipedia.org/wiki/Vietnamese_cuisine','Noodle soups / Bún ốc','Exact table row at 617; neighboring Bánh canh and Bún riêu not merged.','The exact row explicitly describes tomato pork-bone broth, noodles, freshwater snails, tofu and herbs.')],
 [ing('snails',sid=[1,2],ex=FISH),ing('rice vermicelli and tofu',sid=[1,2]),ing('bone broth','core','Bone-based broth stated; species unspecified in dedicated page.',sid=[1],ex=A,originUncertainty='Specific pork profile separately sourced.'),ing('pork-bone broth','variant_only','Cuisine table explicitly describes this composition; broad article leaves bone species open.',sid=[2],pos=LAND+['P001'],scopedVariant='Vietnamese cuisine table profile'),ing('shrimp paste','optional','Explicitly optional.',pos=FISH),ing('scallions','variant_only','Illustrated bowl caption, not every bowl.',pos=['P008']),ing('pork ribs','variant_only','Caption explicitly calls these added.',pos=LAND+['P001']),ing('tomato and vinegar','typical','Broth description.')],
 'Bún ốc noodle soup resolves, unlike separate snail congee.','Hanoi/Vietnam explicit.','General named soup; pork broth is a source-specific profile, and added ribs/caption garnish are not universal.',
 ['Freshwater snails are molluscs. Pork species is directly sourced but retained as possible across the broad name.'],
 meal='Dedicated article identifies cold snail noodles as a popular summer meal and the dish as typical in Hanoi.',mealSources=[1])

add('BTS049',[
 src('https://en.wikipedia.org/wiki/Sabich','Lead; History; Ingredients; Importance','Sandwich definition, ingredient qualifiers and Israel-serving context (128–174).','Israeli sandwich has eggplant and eggs; bread choices and condiments vary. Onion is generally used; street-meal role is explicit.','food_facts_and_usage'),
 src('https://en.wikipedia.org/wiki/Israeli_cuisine','Sabich salad; Haminados; Street foods','Exact sabich references (255, 357, 465–469), distinct dishes excluded.','Sabich is Israeli street food; haminados may replace ordinary eggs. Salad is a different form.','food_facts_and_usage')],
 [ing('hard-boiled eggs',ex=EGG),ing('fried eggplant'),ing('pita','core','Bread alternative.',alternativeGroupId='bread',alternativeOperator='OR',alternativeRequired=True),ing('laffa','core','Bread alternative.',alternativeGroupId='bread',alternativeOperator='OR',alternativeRequired=True),ing('salad, parsley and amba','typical','General filling description.'),ing('tahini, hummus, potatoes and pickles','optional','Some versions.'),ing('onion','typical','Generally used ingredient in infobox.',pos=['P008']),ing('haminados eggs','variant_only','Alternative egg preparation.',sid=[1,2],pos=EGG)],
 'Sandwich identity resolves.','Israeli association explicit.','Sandwich; breadless salad and separate hamin stew are not its composition.',
 ['No meat absorbed from a separate stew is presumed merely from the word haminados; sauces not decomposed.'],
 meal='Popular street-food sandwich and filling-meal history explicitly support Israel use.',mealSources=[1,2])

add('BTS051',[
 src('https://en.wikipedia.org/wiki/P%C3%A3o_de_queijo','Lead; Main ingredients; Preparation','Brazilian traditional formula and separate stuffed variants (140–163).','Traditional Brazilian cassava cheese bread includes eggs, milk, cheese, oil, salt and water; butter/margarine may be added. Stuffed variants are separate.')],
 [ing('cassava flour'),ing('eggs',ex=EGG),ing('milk and cheese',ex=DAIRY),ing('oil, salt and water'),ing('butter','optional','Small amounts may be included.',pos=DAIRY),ing('margarine','optional','Origin not specified.',originUncertainty='No dairy assumed from margarine alone.')],
 'Brazilian cassava cheese bread matches.','Brazilian traditional formula explicit.','Packet specifically names traditional combination; stuffed bacon version is outside that selected form.',
 ['Bacon-stuffed variants are preserved as separate source context, not attributed to traditional unstuffed bread.','No animal rennet inferred.'])

add('BTS054',[
 src('https://en.wikipedia.org/wiki/Hungarian_cuisine','Typical Hungarian dishes / Main courses / Paprikás krumpli','Exact row and open-fire context (295–300, 419–424); neighboring dishes excluded.','Potato/paprika stew includes kolbász; virsli sometimes partly replaces it. Popular for open-fire cooking.','food_facts_and_usage'),
 src('https://en.wikipedia.org/wiki/Kolb%C3%A1sz','Lead; Kolbász; Other cooked sausages','General ingredients, named sausage variations and virsli (123–155).','Hungarian sausage descriptions list land meats with varied pig/beef formulas and garlic; virsli is described as beef and pork.')],
 [ing('potatoes and ground red pepper'),ing('kolbász sausage',sid=[1,2],ex=A,pos=['E005'],originUncertainty='Animal sausage established; land meats described, but source does not close all possible types.'),ing('pork','variant_only','Explicit among sausage formulations.',sid=[2],pos=LAND+['P001'],scopedVariant='pig-containing kolbász or virsli'),ing('beef','variant_only','Explicit in certain sausage types and virsli.',sid=[2],pos=LAND+['P002']),ing('garlic','typical','Kolbász seasoning; broader preparation also qualifies if added.',sid=[2],pos=['P008']),ing('virsli','optional','Sometimes partly substitutes sausage.',sid=[1,2],pos=LAND+['P001','P002'])],
 'Paprikás krumpli exact row found.','Hungarian dish table directly supports association.','Sausage stew; sausage subtype not selected. Partial virsli replacement is not a meat-free OR.',
 ['Specific pork/beef/garlic formulations remain possible; no alliums copied from neighboring potato dishes.'],
 meal='Named main-course table and open-fire popularity support familiar meal use.',mealSources=[1])

add('BTS055',[
 src('https://en.wikipedia.org/wiki/K%C4%81nga_waru','Lead; Preparation','Complete dish and preparation text (104–122).','Māori/New Zealand steamed corn pudding combines corn, flour, sugar, butter, milk and grated kūmara.')],
 [ing('grated corn','core','Stated corn-form alternative.',alternativeGroupId='cornform',alternativeOperator='OR',alternativeRequired=True),ing('cornmeal','core','Stated corn-form alternative.',alternativeGroupId='cornform',alternativeOperator='OR',alternativeRequired=True),ing('flour, sugar and grated kūmara'),ing('butter',ex=DAIRY),ing('milk',ex=DAIRY)],
 'Named corn pudding directly described.','Māori/New Zealand association explicit.','Specific described steamed dough, not other named corn desserts.',
 ['No egg inferred from pudding category.'])

add('BTS059',[
 src('https://en.wikipedia.org/wiki/Ecuadorian_cuisine','Lead / southern mountainous regions','Exact Loja food paragraph (127–128), typical-meal section boundary.','Loja cecina is identified as roasted pork among typical regional foods.','food_facts_and_usage'),
 src('https://es.wikipedia.org/wiki/Cecina_de_Loja','Lead; historical breakdown; current preparation','Complete dish text (89–92), distinct products from the pig separated.','Current Loja cecina is thin salted/seasoned pork, dried and grilled; onion curtido is a separate accompaniment.','food_facts_and_usage'),
 src('https://www.congope.gob.ec/turismo-loja/','Comida típica / Cecina','Exact cecina bullet (132–135).','Provincial-government consortium calls cecina popular in Loja, but describes beef, unlike the Wikipedia pork form; not used for composition or exact-form validation.','usage_only')],
 [ing('pork',sid=[1,2],ex=LAND+['P001']),ing('salt and unspecified seasonings',sid=[2],originUncertainty='No allium inferred from aliños.')],
 'Loja qualifier resolves to Wikipedia pork cecina.','Loja/Ecuador explicit.','Current grilled pork; historical skin/sausages and onion accompaniment excluded.',
 ['CONGOPE describes beef: source-form mismatch, not evidence to replace Wikipedia pork or merge cattle into this dish.','Garlic in historical pig-skin preparation and onion curtido are outside cecina meat composition.'],
 meal='Wikipedia identifies a typical Loja regional dish and current serving, supporting regional familiarity; CONGOPE’s different beef form does not validate exact pork usage.',mealSources=[1,2])

add('BTS060',[
 src('https://en.wikipedia.org/wiki/Tihlo','Lead; Overview','Complete definition, preparation and serving paragraphs (107–123).','Tigray/Ethiopia barley dough balls are eaten with meat/berbere sauce; the dish definition incorporates that sauce. Species is unstated.')],
 [ing('roasted barley flour and water'),ing('meat in sauce',ex=A,pos=['E005'],originUncertainty='Animal flesh explicit; terrestrial species not specified.'),ing('berbere','core','Spice mixture named; subingredients unstated.',originUncertainty='No garlic/onion inferred.')],
 'Tihlo identity resolves.','Tigray/Ethiopia explicit.','Defined barley-ball and meat-sauce dish; generic meat not silently converted to beef.',
 ['Meat sauce is included by the dish definition, unlike separately suggested accompaniments.','Yogurt in an image caption does not establish universal incorporation.'])

add('BTS020',[
 src('https://en.wikipedia.org/wiki/Papadzules','Lead; Preparation','Simplest form, modern preparation and historical egg speculation kept separate (115, 124–135).','Tortillas contain hard-boiled eggs with pumpkin-seed/epazote and tomato-chilli sauces.'),
 src('https://es.wikipedia.org/wiki/Gastronom%C3%ADa_de_Yucat%C3%A1n','Platillos más reconocidos / Papadzules','Exact row and sauce-mixture entry (170, 200).','Named regional row includes onion in tomato sauce; read as a profile rather than every recipe.'),
 src('https://yucatan.travel/gastronomy/la-cocina-tradicional-yucateca-y-sus-sabores-regionales/','Acerca de','Weekly menu custom paragraph (39–40); regional restaurant context (58).','Yucatán tourism site places papadzules on Thursdays in markets and fondas.','usage_only')],
 [ing('corn tortillas'),ing('hard-boiled eggs',sid=[1,2],ex=EGG),ing('pumpkin seeds and epazote broth'),ing('tomato-chilli sauce'),ing('onion','variant_only','Spanish regional row profile; English simplest preparation does not establish it.',sid=[2],pos=['P008'])],
 'Papadzules directly identified.','Yucatán/Mexico association explicit.','Modern egg-filled form; historical speculation and onion profile not merged into universal core.',
 ['Epazote broth does not imply animal stock.'],
 meal='Official regional tourism account gives recurring market/fonda use; no nationwide frequency claim.',mealSources=[3])

add('BTS036',[
 src('https://en.wikipedia.org/wiki/Hamam_mahshi','Lead; Preparation','Complete article food description and stuffing/boiling passages (106–122).','Egyptian stuffed pigeon uses rice or freekeh. Typical stuffing includes onion and chicken/pigeon liver; extra nuts/herbs vary.')],
 [ing('pigeon / squab',ex=LAND),ing('rice','core','Required grain alternative.',alternativeGroupId='grain',alternativeOperator='OR',alternativeRequired=True),ing('freekeh','core','Required grain alternative.',alternativeGroupId='grain',alternativeOperator='OR',alternativeRequired=True),ing('onion','typical','Typical stuffing and example simmering aromatic.',pos=['P008']),ing('chicken liver','typical','Typical liver alternative.',pos=LAND,alternativeGroupId='liver',alternativeOperator='OR',alternativeRequired=False),ing('pigeon liver','typical','Typical liver alternative.',pos=LAND,alternativeGroupId='liver',alternativeOperator='OR',alternativeRequired=False),ing('spices, salt and pepper','typical','Named seasonings.'),ing('almonds or herbs','optional','Some variations.')],
 'Egyptian stuffed pigeon identity resolves.','Egyptian association explicit.','Pigeon core; grain alternatives preserved, liver/onion typical rather than universal.',
 ['No pork/beef/seafood inferred from stuffing or broth; separate bread/salad/tahini excluded.'])

# Keep original assignment order. No private comparison inputs are opened.
cases.sort(key=lambda c:list(assigned).index(c['caseId']))
result=dict(auditId=packet['auditId'],packet='b',reader='Codex blind model reader B; independent source interpretation, not human certification',completedAt=datetime.now(timezone.utc).isoformat(),cases=cases)
(P/'audit_b_reference.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
