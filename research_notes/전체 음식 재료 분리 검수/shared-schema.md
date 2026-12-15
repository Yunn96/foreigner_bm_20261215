# Ingredient detail overlay coordination schema

Date: 2026-11-04. Scope: the current 2,244 food IDs and 83 destinations. The frozen `current-inventory-snapshot.json` contains every joined active food and every existing ingredient assertion before this work. Its `inputHashes` identify the untouched original five JSON layers. This new evidence layer preserves the historical rules and adds conservative holds for newly reviewed direct ingredients; it never implies a complete recipe.

## Reviewed additions file

Use top-level `{schemaVersion:1, reviewedAt:"2026-11-04", sources:[], foods:[]}`.

`sources`: `{id,url,status:"read"|"unavailable",readDate,section,paraphraseKo,readScope,accessNote?}`. Only directly read sections get `read`; snippet or retrieval-only is not semantic review.

`foods`: `{foodId,compositionId,reviewStatus:"documented"|"partial"|"unresolved",scopeNoteKo,sourceIds:[],assertions:[],uncertainties:[],alternativeGroups?:[]}`.

`assertions`: `{id,termId:null|existingId,nameKo,nameEn,raw,language,presence:"core"|"typical"|"optional"|"variant_only"|"unknown",role,sourceUrls:[],sourceIds:[],status:"source_reviewed",evidenceKo,form?,choiceGroupId?,choiceOperator?:"OR",unresolvedAlternatives?,replacesAssertionIds?:[]}`. IDs must be stable and unique; use `R41_<foodId>_I001`. Existing IDs are retained separately; do not mutate the historical 9,770 rows. Unknown term uses null until reviewed explicit name assignment. `replacesAssertionIds` deactivates display claim only and never deletes historical facts or modifies dietary rules.

`alternativeGroups`: `{id,operator:"OR",required:boolean,exhaustive:boolean,assertionIds:[],sourceIds:[],scopeNoteKo}`. Never infer exhaustive or required from examples.

Status meanings: documented = at least one directly reviewed component and no known unresolved article-level identity/composition issue; never means all possible ingredients/recipes. partial = known unresolved component/variant information remains. unresolved = no defensible component assertion. All still carry `recipeCompleteness:"not_established"`.

## Compound definitions file

Use top-level `{schemaVersion:1,reviewedAt:"2026-11-04",sources:[],definitions:[]}`.

`definitions`: `{id,nameKo,nameEn,exactRawNames:[],language:"en",sourceIds:[],sourceUrls:[],status:"source_reviewed",components:[],uncertainties:[],scopeNoteKo}`.

Components use `{id,nameKo,nameEn,raw,presence,role,sourceIds:[],sourceUrls:[],evidenceKo,choiceGroupId?,choiceOperator?}`. Definitions describe an ingredient, not proof that each component is present in a dish using it. Optional recipe variation remains optional. Exact spelling links only; no speculative fuzzy matching. Final overlay links assertions to definitions and separately records `inheritToDietaryEngine:false`.

## Final overlay

`public/data/ingredient-details.json` contains `{schemaVersion:1,policyVersion,reviewDate,inputHashes,meta,countries,terms,sources,compoundDefinitions,foods}`. Each food retains `foodId,compositionId,nameKo,nameEn,countries,availableCountries,scope`, original assertions plus reviewed additions with type/provenance, explicit alternatives, nested compound references, automated audit flags, source retrieval/review status and remaining uncertainties. `automaticDietaryOptionEffect:"existing_exact_rules_direct_holds_only"` applies only the existing reviewed exact ingredient identity rules to new, source-reviewed direct assertions, producing UNKNOWN holds. It adds no new FALSE/TRUE result or identity rule, preserves prior exclusions, and never propagates definition children. `exactIngredientEffect:"source_reviewed_direct_holds_only"` permits newly source-reviewed direct assertions to conservatively withhold food when the user explicitly excludes their exact term, without returning TRUE or new FALSE. Ingredient-definition children never inherit to the food. The app displays this layer without changing original ingredient arrays.

Final source IDs are canonical by URL (`R41_SRC_<hash>`); former research-source IDs live in `reviewReceiptIds` and source-level `reviewReceipts`. Assertions use canonical `sourceIds` plus explicit `sourceUrls`. New term mapping requires a unique exact `raw+language`; ambiguous spellings receive a new scoped term ID without declaring synonym equivalence.
