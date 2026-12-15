import json, hashlib
from pathlib import Path
from datetime import datetime, timezone
from collections import Counter

BASE=Path('/Users/jeongyun_shin/foreigner_bm/research_notes/현재 음식 판정 독립 재검수')
OUT=BASE/'reader_a'
packet=json.loads((BASE/'fresh_reader_a_packet.json').read_text())
OPT=[x['optionId'] for x in packet['options']]
AN=['E001','E002','E003','E004']; LAND=AN+['E005']; PIG=LAND+['P001']; BEEF=LAND+['P002']; SEA=AN+['P003']; DAIRY=['E001','E004']; EGG=['E001','E003']; ALLIUM=['P008']
STAMP='2026-11-10T14:38:30Z'
sources={}; facts={}

def src(key,url,title,section,summary,revision=None,kind='food',status='read'):
 s=dict(sourceId=key,url=url,title=title,status=status,accessedAt=STAMP,accessedAtPrecision='Consolidated end-of-reading timestamp; individual request times not captured. Fresh reads occurred before this timestamp, about 14:31–14:38 UTC.',section=section,readScope=section,paraphrase=summary,sourceType='Wikipedia',usage=kind,revision=revision or 'Not captured in directly displayed portion; no revision change inferred.',verification='Actual article text returned by web open/find/click, not search snippets; tool may return a cached crawl.')
 sources[key]=s
 return key

def food(n,title,section,summary,revision=None):
 c=next(c for c in packet['cases'] if c['caseId']==f'F42_{n:03}')
 sid=src(f'FA{n:03}',c['allowedSourceUrls'][0],title,section,summary,revision)
 facts[n]=dict(sid=sid,ingredients=[],uncertainties=[],variants=[],scope='The identified food and the directly described partial composition; no complete restaurant recipe inferred.',scopeStatus='resolved',extraSources=[],optionOverrides={})

def ing(n,raw,presence,options=(),scope='Named food composition',definition=None,parent=None,choice=None,why=None):
 f=facts[n]; ident=f'F42_{n:03}_I{len(f["ingredients"])+1:02}'
 ids=[f['sid']]+([definition] if definition else [])
 obj=dict(id=ident,raw=raw,presence=presence,sourceIds=ids,scope=scope,choiceGroup=choice,excludedOptionIds=list(options),mappingRationale=why or ('Explicitly named excluded ingredient; scope and presence retained.' if options else 'No named excluded component established from this term alone.'))
 if definition:
  obj['definitionSourceIds']=[definition]; obj['parentIngredientId']=parent
  if definition not in f['extraSources']: f['extraSources'].append(definition)
 f['ingredients'].append(obj)
 return ident

def note(n,text,kind='incomplete_composition',options=None):
 facts[n]['uncertainties'].append(dict(type=kind,detail=text,optionIds=options or OPT))

def scope(n,text,variants=(),status='partial'):
 facts[n].update(scope=text,variants=list(variants),scopeStatus=status)

src('FAD01','https://en.wikipedia.org/wiki/Ham','Ham','Lead, lines195–217','Ham is cured pork from a leg cut; whole and mechanically formed cuts are included. Seasonings are unspecified. This definition identifies pork but does not make an optional ham filling mandatory.',kind='ingredient_definition')
src('FAD02','https://en.wikipedia.org/wiki/Lard','Lard','Lead, lines202–204','Lard is rendered pig fatty tissue, distinguished from cattle or sheep tallow.',kind='ingredient_definition')
src('FAD03','https://en.wikipedia.org/wiki/Lardon','Lardon','Lead, lines116–120','Lardons are fatty bacon strips or cubes, or pork fat; the paragraph explicitly describes salt-cured pork.',kind='ingredient_definition')
src('FAD04','https://en.wikipedia.org/wiki/Vanilla_ice_cream','Vanilla ice cream','Lead, lines124–129','Vanilla identifies the flavour. The history describes adding egg yolks, but does not specify the present Hokey pokey recipe. Vanilla flavour alone establishes no mandatory egg content.',revision='oldid1381732173',kind='ingredient_definition')
src('FAD05','https://en.wikipedia.org/wiki/Honeycomb_toffee','Honeycomb toffee','Lead/infobox, lines125–132','Typical components are sugar or syrups and baking soda, sometimes acid. The word honeycomb does not establish honey as an ingredient; the short description is not exhaustive.',kind='ingredient_definition')
src('FAD06','https://en.wikipedia.org/wiki/Tome_fra%C3%AEche','Tome fraîche','Infobox and lead, lines108–116','Tome fraîche, also spelled tomme fraîche, is pressed curd cheese made from cow milk.',revision='oldid1356615495; last edited2026-05-28 20:59 UTC',kind='ingredient_definition')
src('FAD07','https://en.wikipedia.org/wiki/Ice_cream','Ice cream','Lead lines268–281; composition352–375; paragraph407','Milk or cream is typical, while milk substitutes exist. Eggs occur in some styles. These are ingredient-definition possibilities, not a complete New Zealand Hokey pokey recipe or legal determination.',kind='ingredient_definition')
src('FAD08','https://en.wikipedia.org/wiki/Tomme_fra%C3%AEche','Tomme fraîche attempted spelling','No article content returned','Web open failed with Cache miss. The linked spelling Tome fraîche was subsequently directly read; no blocked-site bypass.',kind='ingredient_definition_attempt',status='unavailable')

food(1,'Cantabrian cuisine','Fish and seafood, lines114–125','The named cachon en su tinta is cuttlefish in its ink sauce. Onion squid is listed as a separate dish, not as this sauce recipe. Page carries a single-source warning.')
ing(1,'cuttlefish in its ink','core',SEA); ing(1,'ink sauce','core')
note(1,'Sauce composition is not enumerated; onions from the adjacent squid dish are not transferred.','ingredient_origin_insufficient',ALLIUM)

food(3,'Love cake','Infobox and Characteristics, lines112–129','The description lists semolina, cashews, pumpkin preserve, butter, eggs, sugar, honey, rose water and spices.')
ing(3,'butter','core',DAIRY); ing(3,'eggs','core',EGG); ing(3,'honey','core',['E001']); ing(3,'semolina, cashews, pumpkin preserve, sugar, rose water, spices','core')
note(3,'Preserve and spice internals are not fully given; no absent ingredient is certified.')

food(4,'Hiyashi chūka','Lead, lines123–131','Chilled wheat noodles have variable toppings. Popular toppings include ham, boiled chicken, char siu, egg omelette and vegetables. Sauce usually uses soy/vinegar or sesame/mayonnaise. The article requests more citations.')
ing(4,'chilled alkaline wheat noodles','core'); h=ing(4,'ham','typical'); ing(4,'pork in ham','typical',PIG,definition='FAD01',parent=h)
ing(4,'boiled chicken','typical',LAND); ing(4,'egg omelette','typical',EGG); ing(4,'char siu; tare sauce alternatives','typical')
scope(4,'Variable toppings remain typical, with no required exhaustive animal-topping choice. The packet does not choose a topping.', ['ham/chicken/char siu toppings','egg topping','soy-vinegar or sesame-mayonnaise sauce'])
note(4,'Noodle, char siu and compound sauce internals are incompletely documented; no allium inferred.','ingredient_origin_insufficient')

food(5,'Encebollado','Lead, lines120–127','A fish stew with cassava and pickled red onion. Albacore, tuna, billfish and bonito are listed fish possibilities; sides are separate.')
ing(5,'fish','core',SEA); ing(5,'pickled red onion','core',ALLIUM); ing(5,'cassava and seasonings','core'); note(5,'Fish alternatives do not identify a single species. Sides and unlisted condiments are not a complete recipe.')

food(6,'Truffade','Infobox and lead, lines115–120','Potatoes cook in goose fat and are combined with tomme fraîche. Lardons may be added. Parsley and green salad are optional.',revision='oldid1377292281; last edited2026-09-28 19:05 UTC')
ing(6,'goose fat','core',LAND); t=ing(6,'tomme fraîche','core'); ing(6,'cow-milk curd cheese','core',DAIRY,definition='FAD06',parent=t)
l=ing(6,'lardons','optional'); ing(6,'pork in lardons','optional',PIG,definition='FAD03',parent=l)
facts[6]['extraSources'].append('FAD08'); note(6,'Milk is not cattle-body exclusion P002; lardons remain optional. Full seasoning is unstated.')

food(9,'Cebolada','Lead and Dishes with cebolada, lines114–120','Cebolada is an onion-based preparation. The named bifes dish combines thinly sliced beef steak and cebolada, with white wine, vinegar and butter. The separate tuna example is not part of bifes.')
ing(9,'beef steak','core',BEEF); ing(9,'onions in cebolada','core',ALLIUM); ing(9,'butter','core',DAIRY); ing(9,'white wine and vinegar','core'); note(9,'Only the named bifes paragraph is applied; no seafood transferred from the adjacent example.')

food(13,'Ostropel','Lead, lines113–121','Primarily chicken in tomato sauce; garlic or spring onion may be added. Rabbit, lamb and other meats sometimes occur, and vegetarian fasting versions also exist.',revision='oldid1311511974')
ing(13,'chicken','typical',LAND); ing(13,'rabbit or lamb','variant',LAND); ing(13,'other meat','variant',AN); ing(13,'garlic or spring onion','optional',ALLIUM); ing(13,'tomato sauce','core')
scope(13,'Unqualified name includes meat and fasting preparations; no single required animal ingredient across the packet scope.',['chicken','rabbit/lamb/other meat','vegetarian fasting'])
note(13,'Meat alternatives are not a closed mandatory OR. Generic other meat does not establish pig or cattle.','unresolved_alternatives',['P001','P002'])

food(18,'Kyay oh','Lead and dry-salad paragraph, lines114–121','Pork soup is described with eggs, pork broth, bones and intestine. Chicken/fish versions and a dry garlic-oil salad are distinct. The dry paragraph ends with an ambiguously scoped garlic statement.')
ing(18,'pork, pork bones and intestine in broth','core',PIG); ing(18,'egg','core',EGG); ing(18,'rice noodles and meatballs','core'); ing(18,'garlic in final dry-salad paragraph','unknown',scope='Unclear whether final sentence also applies to the pork soup')
scope(18,'Exact pork soup resolved; chicken, fish and dry variants excluded. Allium applicability remains unresolved at option level.',['pork soup'],status='partial')
facts[18]['optionOverrides']['P008']=dict(status='unassessed',reason='The garlic statement follows the excluded dry version; its reach to soup cannot be resolved from the paragraph.',type='option_scope_unresolved')
note(18,'Do not transfer dry-version garlic oil or spring onion into the soup.','option_scope_unresolved',ALLIUM)

food(19,'Nam phrik ong','Lead/ingredients, lines116–124','The dip includes ground pork. Other additions may include tomato, sugar and shrimp paste. Its chilli paste typically includes garlic and shrimp paste. The page has a citation warning.',revision='oldid1340086831')
ing(19,'ground pork','core',PIG); ing(19,'shrimp paste','optional',SEA); ing(19,'garlic in typical chilli paste','typical',ALLIUM); ing(19,'chilli paste','core'); note(19,'Typical paste internals are not mandatory in every formulation.')

food(20,'Laziji','Lead and preparation, lines131–159','Chicken is fried with chilli, Sichuan pepper, garlic and ginger. Preparation names garlic and doubanjiang; spring onion is a frequent garnish.')
ing(20,'chicken','core',LAND); ing(20,'garlic','core',ALLIUM); ing(20,'spring onion','typical',ALLIUM); ing(20,'doubanjiang, soy sauce, marinade','core'); note(20,'Compound sauce internals remain incomplete; no additional animal ingredient inferred.')

food(24,'Bratwurst','Lead/infobox163–166; regional sections201–205,215–243','The defining meat alternatives are pork, beef or veal. Regional examples include Coburg raw egg and Thuringian garlic. The sampled regional passages do not specify all varieties.')
for b,raw,ops in [('pork','pork',PIG),('beef','beef',BEEF),('veal','veal',BEEF)]:
 ing(24,raw,'variant',ops,choice=dict(id='FA024_meat',required=True,exhaustive=True,branchId=b),why='One branch of the lead definition’s required meat alternatives; not an individual universal ingredient.')
ing(24,'raw egg','variant',EGG,scope='Coburger bratwurst'); ing(24,'garlic','variant',ALLIUM,scope='Thüringer and some other named forms')
scope(24,'General article definition supplies the required meat alternative set; individual regional additions are not universal.',['pork','beef','veal','Coburger','Thüringer'])
note(24,'Required OR applies only to the article definition, not an exhaustive survey of every product. Pig and cattle branches are individually possible, not definite.','unresolved_alternatives',['P001','P002'])

food(25,'Chapati tunisien','Lead, lines104–108','The classic northern sandwich uses a round tabouna bread, generally with omelette, tuna, potato, harissa, olive oil, onion and parsley. Cheese occurs sometimes. Mahdia differs in dough and shape.')
ing(25,'round tabouna bread','core'); ing(25,'omelette','typical',EGG); ing(25,'tuna','typical',SEA); ing(25,'onion','typical',ALLIUM); ing(25,'cheese','optional',DAIRY); ing(25,'harissa','typical')
scope(25,'Classic northern sandwich; generally-filled components remain typical. Mahdia dough is excluded.',['classic northern'],status='resolved'); note(25,'Bread and harissa details are incomplete; spelling does not imply Indian chapati composition.')

food(26,'Knish','Ukrainian knysh, lines154 and159–161','The Ukrainian food is a yeasted filled bun. Boyko fillings include boiled potato, buckwheat or cheese. Other regional fillings and American knish are distinct.')
ing(26,'yeasted bun','core'); ing(26,'potato or buckwheat','variant',choice=dict(id='FA026_filling',required=True,exhaustive=False,branchId='plant')); ing(26,'cheese','variant',DAIRY,choice=dict(id='FA026_filling',required=True,exhaustive=False,branchId='cheese'))
scope(26,'Boyko filled bread only, not unfilled ritual forms, Polesia, Poltava or American knish.',['Boyko potato','Boyko buckwheat','Boyko cheese'])
note(26,'Named widespread fillings are not an exhaustive recipe inventory; dough ingredients are not specified.','ingredient_origin_insufficient')

food(27,'Milho frito','Infobox/lead, lines106–112','Cornmeal is cooked with collard greens or kale, water, garlic, lard and olive oil, then cooled and fried. Espetada is a serving accompaniment, not an ingredient.',revision='oldid1355677990')
ing(27,'garlic','core',ALLIUM); l=ing(27,'lard','core'); ing(27,'pig fat in lard','core',PIG,definition='FAD02',parent=l); ing(27,'cornmeal, greens, water, olive oil','core'); note(27,'No beef inferred from a separate serving accompaniment.')

food(31,'Schlutzkrapfen','Lead, lines128–132','Dough usually includes eggs. Typical fillings may be cheese, spinach or mushrooms; other recipes use potato, meat, beet or sauerkraut. Optional serving items include sausage and seafood.')
ing(31,'eggs in dough','typical',EGG); ing(31,'cheese filling','typical',DAIRY); ing(31,'meat filling','variant',AN); ing(31,'seafood','optional',SEA,scope='Serving accompaniment'); ing(31,'sausage','optional',scope='Serving accompaniment'); ing(31,'flours, vegetable fillings','typical')
scope(31,'Broad stuffed-pasta name, no filling selected. Dough and filling qualifiers retained.',['cheese/vegetable fillings','meat filling','optional serving items'])
note(31,'Generic meat cannot establish terrestrial/pig/cattle origin; sausage internals were not read.','ingredient_origin_insufficient',['E005','P001','P002']); note(31,'Pesto and other serving sauces remain incompletely documented.','ingredient_origin_insufficient',ALLIUM)

food(32,'Aeropuerto (comida)','Lead, lines106–109','The Peruvian menu combines arroz chaufa and tallarín saltado. The text explicitly singles out noodles and Chinese bean sprouts; rice is identified in the named rice component.')
ing(32,'arroz chaufa and tallarín saltado combination','core'); ing(32,'rice, noodles and Chinese bean sprouts','core')
scope(32,'Distinct combined menu, with only a minimal ingredient description. Constituent dish pages were not substituted.',['combined Aeropuerto menu'])
note(32,'Compound rice/noodle preparation internals are insufficient for all nine exclusions. This is ingredient evidence insufficiency, not failure to identify the named food.','ingredient_origin_insufficient')

food(33,'Sagamite','Infobox and lead, lines107–110','The generic definition combines corn or hominy with grease explicitly described as animal fat. Fish, brains and other ingredients may be added. A separate Caddo passage describes a corn soup with possible beans/acorns.',revision='oldid1336575980; last edited2026-02-04 15:36 UTC')
ing(33,'animal fat','core',AN,scope='Generic lead definition'); ing(33,'smoked fish','optional',SEA); ing(33,'animal brains','optional',AN); ing(33,'corn/hominy; Caddo corn flour','core')
scope(33,'Generic lead definition evaluated; Caddo description retained as separately partial, with no inferred fat absence.',['generic lead','Caddo description'])
note(33,'Animal-fat and brain species are unstated. No terrestrial, pig or cattle origin is inferred.','ingredient_origin_insufficient',['E005','P001','P002']); note(33,'The shorter Caddo passage is not exhaustive negative evidence.','scope_limit')

food(40,'Num banhchok','Lead and Variations, lines126–145','Rice noodles are distinguished from multiple served preparations. Named sauces use fish, garlic, shrimp, or fish sauce; curry versions use chicken/beef, sometimes offal or pig blood curd. The variant list is not exhaustive.')
ing(40,'rice noodles','core'); ing(40,'fish; dried shrimp; shrimp paste','variant',SEA,scope='Named fish-based sauces and regional servings'); ing(40,'garlic','variant',ALLIUM,scope='Samlor proher kroeung'); ing(40,'chicken or beef','variant',LAND); ing(40,'beef','variant',BEEF,scope='Curry'); ing(40,'pig blood curd','optional',PIG,scope='Curry option'); ing(40,'onions','variant',ALLIUM,scope='Curry vegetables')
scope(40,'General name covers noodles and several served recipes; no closed mandatory animal-sauce OR is established.',['samlor proher','samlor Khmer','teuk trei phaem','namya','cari','Kampot'])
note(40,'Animal-bearing variants do not establish a required component in every noodle serving.','unresolved_alternatives')

food(41,'Oxtail','Lead and Versions, lines121–130','Oxtail means cattle tail. The coda alla vaccinara sentence identifies it as the dish’s main ingredient. Other oxtail preparations and pig-trotter examples are different dishes.')
ing(41,'oxtail (cattle tail)','core',BEEF); note(41,'Only the main ingredient of the exact dish is described. Other sauce and cooking-fat contents remain unknown.','ingredient_origin_insufficient')

food(42,'Butter chicken','Lead160–164 and Preparation182–184','Chicken is marinated in yogurt and garlic among other ingredients, then cooked and served in a tomato, garlic, ginger and butter sauce. Spice composition varies.')
ing(42,'chicken','core',LAND); ing(42,'butter and yogurt','core',DAIRY); ing(42,'garlic','core',ALLIUM); ing(42,'tomato, ginger, spices','core'); note(42,'Many sauce-spice variations remain; unlisted recipe internals are unknown.')

food(43,'Mahdjouba','Lead, lines117–120','Stuffed semolina bread typically has onion, garlic, tomato and pepper. Regional forms include meat or chicken; other forms have cheese or vegetables.')
ing(43,'semolina bread','core'); ing(43,'onion and garlic','typical',ALLIUM); ing(43,'meat','variant',AN); ing(43,'chicken','variant',LAND); ing(43,'cheese','variant',DAIRY)
scope(43,'Generic Algerian stuffed bread includes contrasting vegetable and regional animal fillings.',['typical vegetable','meat/chicken','cheese'])
note(43,'The source does not require an animal filling; generic meat does not identify pig or cattle.','unresolved_alternatives')

food(44,'Mbeju','Infobox/lead121–126 and Ingredients145–147','General ingredients list starch, fat, milk, egg and cheese, while the text notes many forms. Traditional preparation requires pork fat, cheese and milk; avevo specifies more fat, eggs and cheese. Historical predecessor ingredients are separate.',revision='oldid1341473178')
ing(44,'milk and cheese','core',DAIRY,scope='General ingredient list, corroborated in the described traditional forms'); ing(44,'pork fat','variant',PIG,scope='Explicit traditional and avevo formulations'); ing(44,'eggs','variant',EGG,scope='Infobox and avevo; traditional ingredient sentence does not explicitly list eggs'); ing(44,'starch and unspecified general fat','core')
scope(44,'Generic Mbeju with multiple forms. Traditional pork fat remains a named formulation, not proof for all eleven forms; no Argentina-specific recipe selected.',['traditional','avevo','de fariña','cuatro quesos'])
note(44,'General fat origin differs in specificity from the traditional recipe. Exact regional selection is not specified. Historical beef references are not current recipe evidence.','ingredient_origin_insufficient',['E002','E003','E005','P001','P002'])

food(46,'Hokey pokey (ice cream)','Lead, lines118–119','Hokey pokey consists of plain vanilla ice cream with honeycomb toffee pieces. The food paragraph does not provide the complete ice cream or toffee formulation.')
v=ing(46,'plain vanilla ice cream','core'); ing(46,'milk/cream in typical ice cream','typical',DAIRY,definition='FAD07',parent=v); ing(46,'eggs in some ice cream styles','variant',EGG,definition='FAD07',parent=v)
h=ing(46,'honeycomb toffee','core'); ing(46,'sugar/syrup and baking soda in typical honeycomb toffee','typical',definition='FAD05',parent=h)
facts[46]['extraSources'].append('FAD04'); scope(46,'Named combination resolved; compound recipe origin remains partially specified.',['vanilla ice cream with honeycomb'])
note(46,'Definition-level dairy/egg possibilities are not mandatory Hokey pokey content; honeycomb name is not honey evidence.','ingredient_origin_insufficient')

food(47,'Encocado','Infobox, lead107–110 and Preparation120–122','Coconut is central. Seafood is usual; chicken and named wild-meat forms also occur. Garlic/onion seasonings accompany this description. Butter is listed in a shrimp ingredient table; the preparation section focuses on fish.')
ing(47,'coconut and coconut milk','core'); ing(47,'fish, shellfish, shrimp, crab','typical',SEA); ing(47,'chicken and wild meat','variant',LAND); ing(47,'garlic and onion','typical',ALLIUM); ing(47,'butter','variant',DAIRY,scope='Shrimp formulation in ingredient table')
scope(47,'Broad food with usual seafood and other named meats; no exhaustive required OR. Shrimp table not imposed on other variants.',['seafood','chicken/wild meat','shrimp table','fish preparation'])
note(47,'Named wild species are not automatically pig/cattle. No complete mixture across all forms is asserted.','unresolved_alternatives')

food(48,'Biangbiang noodles','Infobox/names and Noodles, lines143–185','The page identifies thick belt-like hand-made noodles from Shaanxi and an alternate name meaning oil-splashed hand-pulled noodles. The food section provides no detailed ingredient recipe.')
ing(48,'hand-made noodles; oil-splashed alternate name','core'); scope(48,'Food identity is clear, but the allowed article provides almost no ingredient composition.',status='partial')
note(48,'Dough, oil, topping and seasoning origins are insufficient for all exclusions; no photo-derived ingredients. All no_documented results reflect missing evidence, not absence.','ingredient_origin_insufficient')

food(49,'Nasi kandar','Lead129–134; Description157–160; written example caption123','Rice is served with a selectable array of curries, sides and mixed gravies. Named choices include chicken, beef/spleen, mutton and seafood; the written serving example names omelette and duck egg. These are not every plate’s ingredients.',revision='oldid1383800978')
ing(49,'rice and mixed curry gravies','core'); ing(49,'chicken and mutton','variant',LAND,scope='Selectable side dishes'); ing(49,'beef and beef spleen','variant',BEEF,scope='Selectable curries'); ing(49,'fish roe, prawns and squid','variant',SEA,scope='Selectable sides'); ing(49,'omelette and duck egg','variant',EGG,scope='Written caption of one serving example')
scope(49,'Choice-based rice meal; no individual animal side required. Historical early menu is not treated as the present complete recipe.',['selectable meat, seafood and vegetable sides'])
note(49,'Generic curry/gravy internals do not establish garlic, onion, dairy or other species.','ingredient_origin_insufficient')

food(50,'Italian-American cuisine','Dishes, chicken/veal parmesan row215','The row describes breaded fried chicken or veal covered in sauce and cheese. The exact packet selects chicken parmesan, so veal is excluded.')
ing(50,'chicken','core',LAND); ing(50,'cheese','core',DAIRY); ing(50,'breading, sauce and pasta','core'); note(50,'Breading is not proof of egg; sauce does not establish named allium. Veal is outside the selected chicken form.','ingredient_origin_insufficient',['E003','P002','P008'])

food(52,'Norwegian cuisine','Fish dishes, Fiskesuppe row267','Fiskesuppe is described as a white milk-based soup with fish and vegetables, usually carrots, onion and potato.')
ing(52,'fish','core',SEA); ing(52,'milk','core',DAIRY); ing(52,'onion','typical',ALLIUM); ing(52,'vegetables','core'); note(52,'The exact milk-based form is selected; vegetable examples are typical, not a complete recipe.')

food(53,'Smažený sýr','Lead/preparation, lines126–133','Cheese is coated in flour, egg and breadcrumbs then fried. Several cheeses are possible, ham may be inserted, and tartar sauce or mayonnaise may accompany it.')
ing(53,'cheese','core',DAIRY); ing(53,'egg coating','core',EGG); h=ing(53,'ham','optional'); ing(53,'pork in ham','optional',PIG,definition='FAD01',parent=h); ing(53,'flour, breadcrumbs and frying oil','core'); ing(53,'tartar sauce or mayonnaise','optional',scope='Separate accompaniment')
note(53,'Sauce and frying-oil internals are not complete. Milk origin does not trigger P002; ham remains optional.','ingredient_origin_insufficient')

food(54,'Sopa tarasca','Ingredient table and lead, lines115–118','Tomato, onion and garlic are roasted and combined with bean sauce. Fried tortillas/chilli are added for serving with cream, Cotija cheese and avocado marked optional.')
ing(54,'onion and garlic','core',ALLIUM); ing(54,'cream and Cotija cheese','optional',DAIRY,scope='Serving additions described with optional qualifier'); ing(54,'tomato, beans, tortillas, chilli and oil','core')
note(54,'The optional parenthesis follows the serving additions; dairy is not promoted to required. Cooking oil composition is unspecified.','ingredient_origin_insufficient')

food(56,'Goat meat pepper soup','Lead, lines111–113','Goat meat is the primary ingredient. Some versions use crayfish. A pepper-soup spice blend and optional starch vegetables are mentioned without a complete spice list.')
ing(56,'goat meat','core',LAND); ing(56,'crayfish','optional',SEA); ing(56,'pepper-soup spice blend','core'); note(56,'Spice-blend content does not establish allium.','ingredient_origin_insufficient',ALLIUM)

food(59,'Trancapecho','Ingredient paragraph, line117','The listed composition includes beef, eggs, onion, tomato, breadcrumbs, locoto, oil, salt, bread and rice. Carrot and pepper can be added.')
ing(59,'beef','core',BEEF); ing(59,'eggs','core',EGG); ing(59,'onion','core',ALLIUM); ing(59,'bread, rice, breadcrumbs, oil and vegetables','core'); note(59,'Bread and cooking-oil internals are not exhaustively described.')

food(60,'Thepla','Infobox/lead123–127; Varieties132; Differences136–137','Curd is generally used; yogurt and garlic chutney can accompany it. Garlic is one dough variant. Travel preparations use milk and extra ghee/oil. The preceding ghee explanation concerns chapati, a different food.')
ing(60,'wheat/gram flour and fenugreek','core'); ing(60,'curd','typical',DAIRY); ing(60,'milk','variant',DAIRY,scope='Travel preparation'); ing(60,'garlic','variant',ALLIUM,scope='Garlic thepla'); ing(60,'yogurt','optional',DAIRY,scope='Serving condiment'); ing(60,'garlic chutney','optional',ALLIUM,scope='Serving condiment')
scope(60,'General thepla with garlic and travel variants distinguished from everyday forms and chapati.',['methi','garlic','travel preparation'])
note(60,'Common spices and oil internals remain unknown. Chapati ghee sentence is excluded from thepla evidence.','ingredient_origin_insufficient')

contamination={18:dict(status='contaminated',severity='prior_food_composition_passage',priorSourceUrl='https://en.wikipedia.org/wiki/Burmese_cuisine',priorReadScope='Initial source A14, adjacent Kyay oh row272: pork offal/egg broth.',priorAccessedAt='2026-11-10T14:07:17Z',timePrecision='Initial ledger consolidated timestamp, not exact per-request time',detectedAt='2026-11-10T14:36:55Z',cleanMetricsEligible=False),24:dict(status='contaminated',severity='incidental_same_identity_name_mention',priorSourceUrl='https://en.wikipedia.org/wiki/Swiss_cuisine',priorReadScope='Initial source A15, generic paragraph160 listing pork sausages/bratwursts. Incidental name/category exposure, not full bratwurst recipe audit.',priorAccessedAt='2026-11-10T14:07:17Z',timePrecision='Initial ledger consolidated timestamp, not exact per-request time',detectedAt='2026-11-10T14:36:55Z',cleanMetricsEligible=False)}
cues={25:'Scope states “generally filling은 typical”: explicit presence-classification cue.',43:'Scope states vegetables typical and meat/cheese regional, not all core: explicit composition/presence cue.',32:'Scope gives the minimum rice/noodle/sprout composition and constituent-dish identities: explicit prior composition cue.'}
out=[]
for p in packet['cases']:
 n=int(p['caseId'][-3:]); f=facts[n]
 ids=[f['sid']]+f['extraSources']; items=f['ingredients']
 options=[]
 for op in OPT:
  evidence=[i for i in items if op in i['excludedOptionIds']]
  definite=[i for i in evidence if i['presence']=='core' and i['choiceGroup'] is None]
  groups={i['choiceGroup']['id'] for i in items if i['choiceGroup']}
  for gid in groups:
   members=[i for i in items if i['choiceGroup'] and i['choiceGroup']['id']==gid]
   if members and all(i['choiceGroup']['required'] and i['choiceGroup']['exhaustive'] and op in i['excludedOptionIds'] for i in members): definite+=members
  status='definite_conflict' if definite else ('possible_conflict' if evidence else 'no_documented_conflict')
  why={'definite_conflict':'Direct core evidence or all branches of the explicitly required exhaustive source definition conflict within the stated scope.','possible_conflict':'Only typical, optional, regional or individual alternative evidence establishes this conflict; it is not universal.','no_documented_conflict':'No directly supported excluded component for this predicate was established in the read portion. Missing detail is not ingredient absence or suitability.'}[status]
  epistemic='positive_core_evidence' if definite else ('qualified_positive_evidence' if evidence else 'incomplete_source_evidence')
  if op in f['optionOverrides']:
   override=f['optionOverrides'][op]; status=override['status']; why=override['reason']; epistemic=override['type']
  if not evidence and any(u['type']=='ingredient_origin_insufficient' and op in u['optionIds'] for u in f['uncertainties']): epistemic='ingredient_origin_insufficient'
  options.append(dict(optionId=op,status=status,evidenceIngredientIds=[i['id'] for i in evidence],sourceIds=sorted({s for i in evidence for s in i['sourceIds']}) or [f['sid']],rationale=why,uncertaintyLevel=epistemic))
 exposure=contamination.get(n,dict(status='no_known_prior_food_source_exposure',cleanMetricsEligible=True))
 cue=dict(outcomeBlind=True,fullyUninformed=False,classificationCue=cues.get(n),genericScopeBoilerplate='Operational wording included scope/presence handling advice; verified against the article, never used as ingredient evidence.',earlierHoldStatusSeen=False)
 c=dict(caseId=p['caseId'],foodId=p['foodId'],assignmentRole=p['assignmentRole'],nameEn=p['nameEn'],scopeResolution=dict(status=f['scopeStatus'],description=f['scope'],namedVariants=f['variants']),sources=[sources[s] for s in ids],ingredients=items,options=options,uncertainties=f['uncertainties'],operationalScopeReceived=p['verbatimOperationalScope'],sourceExposure=exposure,maskingLimitation=cue,caseAssessment=dict(identity='resolved',sourceAccess='read',scope=f['scopeStatus'],caseLevelUnassessed=False,completeIngredientComposition=False))
 out.append(c)

completed=datetime.now(timezone.utc).isoformat().replace('+00:00','Z')
reference=dict(auditId=packet['auditId'],reader='reader_a',completedAt=completed,cases=out,method='Independent direct-source reading within allowed URLs; no app or other reader outcomes accessed. Scope metadata was supplied, so this is outcome-blind, not fully uninformed.',statusMeaning='No no_documented_conflict or unassessed decision means absence, safety, TRUE or restaurant suitability.')
ledger=dict(auditId=packet['auditId'],reader='reader_a',recordedAt=completed,sources=list(sources.values()),sourceDefinitionOverlap=[],priorFoodExposure=list(contamination.values()),scopeCueCases=[f'F42_{n:03}' for n in cues],searchNotes='No search snippets used. All 33 allowed food pages directly read. New definition pages are separately logged. One misspelled definition URL failed; the article-linked spelling succeeded. No forbidden cuisine/list page or constituent food page substituted.',limitations=['Exact individual request timestamps were not captured; consolidated UTC timestamps and article section ranges are retained.','Web outputs can be cached crawls; revision is recorded only where displayed. No present revision change is assumed.','Ordinary ingredient-category meanings use the predicate wording; complex named definitions carry explicit parent links.'])
for name,data in [('fresh_reference.json',reference),('fresh_source_ledger.json',ledger)]: (OUT/name).write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')

errors=[]
assert len(out)==33
assert len({c['caseId'] for c in out})==33
assert {c['caseId'] for c in out}=={c['caseId'] for c in packet['cases']}
for c in out:
 assert len(c['options'])==9 and {o['optionId'] for o in c['options']}==set(OPT)
 si={s['sourceId'] for s in c['sources']}; ii={i['id'] for i in c['ingredients']}
 for i in c['ingredients']:
  assert set(i['sourceIds'])<=si
  if 'parentIngredientId' in i: assert i['parentIngredientId'] in ii and set(i['definitionSourceIds'])<=si
 for o in c['options']: assert set(o['evidenceIngredientIds'])<=ii and set(o['sourceIds'])<=si and o['sourceIds']
 assert c['sources'][0]['url'] in next(p for p in packet['cases'] if p['caseId']==c['caseId'])['allowedSourceUrls']
counts=Counter(o['status'] for c in out for o in c['options'])
validation=dict(auditId=packet['auditId'],reader='reader_a',validatedAt=completed,caseCount=len(out),primaryCount=sum(c['assignmentRole']=='primary' for c in out),overlapCount=sum(c['assignmentRole']!='primary' for c in out),optionCount=297,counts=dict(counts),sourceCount=len(sources),readSourceCount=sum(s['status']=='read' for s in sources.values()),unavailableSourceCount=sum(s['status']=='unavailable' for s in sources.values()),missingCases=[],duplicateCases=[],invalidReferences=[],sourcePolicyViolations=[],caseLevelUnassessedCount=0,optionLevelUnassessed=[dict(caseId=c['caseId'],optionId=o['optionId'],reason=o['rationale']) for c in out for o in c['options'] if o['status']=='unassessed'],priorFoodExposureCases=[f'F42_{n:03}' for n in contamination],classificationCompositionCueCases=[f'F42_{n:03}' for n in cues],passed=True)
(OUT/'fresh_validation.json').write_text(json.dumps(validation,ensure_ascii=False,indent=2)+'\n')
notes='''# Reader A fresh holdout notes

All 33 assigned foods (30 primary and 3 overlap) received nine judgments from actual permitted Wikipedia text. This is an AI source review, not external human verification. No candidate, app output, initial adjudication, or other reader reference was accessed.

Scope metadata was supplied before reading. The review is outcome-blind, not fully uninformed: F42_025 supplied a typical-filling classification, F42_043 supplied typical/regional ingredient classifications, and F42_032 supplied minimum composition. These cues are reported without treating them as source facts. No earlier hold status was seen. Generic instructions limiting core claims to a described composition were also visible.

F42_018 has prior food-composition exposure from the initial Burmese cuisine adjacent row. F42_024 has weaker incidental bratwurst name/category exposure from the initial Swiss cuisine paragraph. Both remain selected and fully assessed, but are flagged ineligible for clean metrics under root’s instruction. They were not replaced. Initial ledger timestamp14:07:17Z is consolidated; exact original request times were not captured. Detection occurred in the fresh reading session before14:36:55Z. These exposure records are distinct from the scope cues.

All food identities and source access were resolved. Partial ingredient coverage is not case-level unassessed. F42_018/P008 is option-level unassessed because the garlic statement follows an excluded dry variant and cannot confidently be assigned to pork soup. F42_032 and F42_048 have particularly sparse ingredient information; their no_documented results indicate evidence insufficiency. Generic animal fat/meat does not establish land animal, pig or cattle. No food has a complete negative recipe certificate.

Variable toppings/fillings and regional forms remain possible. The bratwurst source definition supplies a mandatory meat alternative set; pork/cattle individually remain possible. Mbeju pork fat is scoped to its traditional formulation, while general dairy evidence is separately represented. Unqualified Num banhchok and Encocado were not reduced to mandatory animal-bearing variants. Sagamité animal fat follows its generic lead; the shorter Caddo text does not establish absence. Honeycomb is not treated as honey; ice-cream definitions retain typical/variant qualifiers. Serving accompaniments are labelled.

One failed definition URL (Tomme fraîche) is logged; the directly linked Tome fraîche page succeeded. No site block was bypassed. No institutional supplement was used. Direct food and definition reads total41 source records including that failure. Request-level timestamps were not individually recorded; source accessedAt is the consolidated end-of-reading timestamp. Tool crawl dates and displayed revision availability differ, so this is not a claim that every response came from a fresh HTTP revision.

No absence, TRUE, safety, allergy suitability, actual restaurant suitability or population accuracy is inferred. Frozen files must not be edited after comparison; subsequent corrections require a separate amendment.
'''
(OUT/'fresh_notes.md').write_text(notes)
manifest=dict(auditId=packet['auditId'],reader='reader_a',frozenAt=completed,files={},policy='Frozen before candidate/output comparison; append separate amendments only.')
for name in ['fresh_reference.json','fresh_source_ledger.json','fresh_notes.md','fresh_validation.json']:
 manifest['files'][name]=dict(sha256=hashlib.sha256((OUT/name).read_bytes()).hexdigest(),bytes=(OUT/name).stat().st_size)
manifest['initialReferencePreservedSha256']=hashlib.sha256((OUT/'reference.json').read_bytes()).hexdigest()
assert manifest['initialReferencePreservedSha256']=='a8f4e8b8f5de831edbae715eec23deb53627ea51b77c228d3e7296f15595b19d'
(OUT/'fresh_freeze_manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(dict(validation=validation,manifest=manifest),ensure_ascii=False,indent=2))
