# Blind reference B — identity, composition, and selected-country use

## Can the precise named foods and selected contexts be located?

### Takeaway

All 22 assignments were retained: 20 primary foods and 2 overlap quality checks. The scoped food text was directly located for every assignment, so all 198 option records are assessable; this describes access and scope resolution, not completeness or safety. The 20 primary foods produce 180 reference decisions: 54 exclude, 22 possible, and 104 unknown. Overlaps are excluded from that denominator.

The JSON contains 37 source records, each with date, actual section/read scope, purpose, and paraphrase. Wikipedia supplies ingredient facts; non-Wikipedia records supply use context only. These are independent model readings, not human or third-party certification. No app outputs, comparison results, previous audits, or other readers’ findings were inspected.

### Cited Findings

- The exact Sobet row is locatable but gives only cuttlefish-salad identity; neighboring garlic dishes are separate. — [Egyptian cuisine](https://en.wikipedia.org/wiki/Egyptian_cuisine)
- Nigerian masa has multiple directly readable descriptions rather than one uniform yoghurt-and-onion recipe. — [Nigerian cuisine](https://en.wikipedia.org/wiki/Nigerian_cuisine), [Masa](https://en.wikipedia.org/wiki/Masa_(Nigerian_food))
- Polenta’s Swiss context is specifically Ticino/Swiss Italian, while the ingredient reference remains general polenta. — [Polenta](https://en.wikipedia.org/wiki/Polenta), [Swiss cuisine](https://en.wikipedia.org/wiki/Swiss_cuisine)
- Nigerian chicken shawarma is explicitly named among Nigerian variants; it does not inherit the Lebanese sandwich recipe. — [Shawarma](https://en.wikipedia.org/wiki/Shawarma)
- Wikipedia’s Loja cecina is pork, whereas CONGOPE describes beef. The latter is a source-form mismatch and is not used to replace the Wikipedia composition. — [Ecuadorian cuisine](https://en.wikipedia.org/wiki/Ecuadorian_cuisine), [Cecina de Loja](https://es.wikipedia.org/wiki/Cecina_de_Loja), [CONGOPE](https://www.congope.gob.ec/turismo-loja/)

### Inferences

- `assessable:true, expected:unknown` means that the exact partial source could be read and did not establish a conflict for that predicate. It never means a complete ingredient inventory.
- No access failure or unlocated food row had to be reclassified as a good result. All exclusions remain composition-level findings; they are not app-error findings.

### Gaps

- Article completeness, source reliability beyond the requested Wikipedia basis, venue recipes, unmentioned sauce contents, and actual suitability remain unverified.
- Ingredients in separately opened cuisine pages were used only when an exact matching food row existed; generic national food patterns were not transferred.

## Which ingredients are core, variable, alternatives, or separate servings?

### Takeaway

Required alternatives remain explicit where supported, including water/stock, bread type, grain form, and rice/freekeh. A non-exhaustive list of meats is not converted into an exhaustive required OR. Separate accompaniments do not create ingredient conflicts for the named base food.

### Cited Findings

- Kitfo and cheese accompany kocho; they are not part of the enset base. Fish and broth accompany papeda; sausages/beef accompany aligot. — [Kocho](https://en.wikipedia.org/wiki/Kocho_(food)), [Papeda](https://en.wikipedia.org/wiki/Papeda_(food)), [Aligot](https://en.wikipedia.org/wiki/Aligot)
- Tihlo differs: its definition includes meat sauce with the barley balls. Meat is established, but the species remains unstated. — [Tihlo](https://en.wikipedia.org/wiki/Tihlo)
- Milkfish congee contains fish, while spring onions are qualified as typical. — [Milkfish congee](https://en.wikipedia.org/wiki/Milkfish_congee)
- Bún ốc’s general article has unspecified bone broth; the cuisine-table profile explicitly says pork bones. Added ribs and scallions are illustrated variants. The broad name therefore receives possible pig/land-animal conflict and a definite mollusc conflict. — [Bún ốc](https://en.wikipedia.org/wiki/B%C3%BAn_%E1%BB%91c), [Vietnamese cuisine](https://en.wikipedia.org/wiki/Vietnamese_cuisine)
- Brunswick stew’s region/time examples do not close the list of possible meat types. — [Brunswick stew](https://en.wikipedia.org/wiki/Brunswick_stew)
- Paprikás krumpli contains sausage, but sausage formulations vary; pig, cattle, and garlic are conditional at the dish’s broad scope. — [Hungarian cuisine](https://en.wikipedia.org/wiki/Hungarian_cuisine), [Hungarian sausages](https://en.wikipedia.org/wiki/Kolb%C3%A1sz)
- The packet’s pão de queijo scope specifies the traditional combination; separately stuffed bacon versions are not inherited. — [Pão de queijo](https://en.wikipedia.org/wiki/P%C3%A3o_de_queijo)
- Papadzules’ Spanish regional profile includes onion; the English simplest preparation does not establish it universally. — [Papadzules](https://en.wikipedia.org/wiki/Papadzules), [Gastronomía de Yucatán](https://es.wikipedia.org/wiki/Gastronom%C3%ADa_de_Yucat%C3%A1n)

### Inferences

- Definite animal flesh supports E001–E004 without establishing a particular animal species. Unspecified meat in the broad Brunswick/Tihlo references and varying sausage types do not automatically establish E005 or a pig/cattle predicate.
- The source-specific pork broth and onion-sauce profiles remain possible across an unqualified broad name. A more precisely named profile could legitimately have a different reference outcome.
- Bouillon, mayonnaise, salad cream, chocolate icing, rennet, unspecified seasoning, and generic stock were not decomposed using remembered recipes.

### Gaps

- No full negative ingredient assertions were created. Coconut milk is not dairy evidence; milkfish is not dairy evidence. Neither observation certifies the whole dish.
- The conflict classifications are intended to be conservative about unstated scope and may differ from a reader who silently chooses one regional recipe. Such differences require explicit scope adjudication rather than automatic error labeling.

## Is familiar local meal use supported separately, and is the reference ready to compare?

### Takeaway

Meal use was evaluated only where assigned. Regional familiarity is sufficient for this question; daily nationwide frequency was not asserted. The references were generated before any app comparison and validated against every schema keyword used in the supplied schema, assignment coverage, all nine predicates, source/ingredient links, assessability reasons, source-purpose restrictions, and required OR-group membership.

### Cited Findings

- Papadzules has recurring market/fonda use in Yucatán’s Thursday food custom. — [Yucatán tourism](https://yucatan.travel/gastronomy/la-cocina-tradicional-yucateca-y-sus-sabores-regionales/)
- Pasta al pomodoro is an Italian first course and is described by a local food publication in ordinary family cooking. Non-Wikipedia recipe details were not used for composition. — [Italian Wikipedia](https://it.wikipedia.org/wiki/Pasta_al_pomodoro), [La Cucina Italiana](https://www.lacucinaitaliana.it/tutorial/i-consigli/pasta-al-pomodoro-le-risposte-a-tutte-le-domande/)
- Brunswick stew is described as popular in Virginia, and sabich as a popular Israeli street meal. — [Southern US cuisine](https://en.wikipedia.org/wiki/Cuisine_of_the_Southern_United_States), [Sabich](https://en.wikipedia.org/wiki/Sabich)

### Inferences

- No absent ingredient, safe meal, religious compliance, allergy suitability, overall accuracy, or app improvement rate is inferable from this reference alone.
- The two overlap entries are independent interpretation checks and add no primary sample foods.
- The validation was performed by a standalone recursive schema check because the local `jsonschema` package was unavailable. The schema uses only type, required, properties, additionalProperties, items, enum, and const constraints; all were checked. Reference links and protocol invariants were checked separately.

### Gaps

- No independent human review occurred. All source reads were made on 2026-11-04, using the browser tool’s retrieved Wikipedia/current-page text.
- No further source collection, application repair, publication, commit, or push is part of this reader’s assignment. The final JSON checksum is sent separately on declaration of FREEZE; any later technical concern must be reported without changing the frozen reference.
