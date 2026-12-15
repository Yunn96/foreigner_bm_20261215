/** Join the fifth review as a separate layer; never rewrite the audited baseline. */
export function applyMealScope(base, overlay) {
  if (overlay?.schemaVersion !== 1 || !Array.isArray(overlay.reviews)) throw Error('Invalid meal review');
  const foods = base.foods.map(food => ({ ...food, countries: [...food.countries], everydayCountries: [], mealReviews: {} }));
  const foodById = new Map(foods.map(food => [food.id, food]));
  for (const addition of overlay.foods || []) {
    if (foodById.has(addition.id)) throw Error(`Duplicate food: ${addition.id}`);
    const food = { ...addition, countries: [...addition.countries], everydayCountries: [], mealReviews: {} };
    foods.push(food); foodById.set(food.id, food);
  }
  const countries = base.countries.map(country => ({ ...country }));
  const countryById = new Map(countries.map(country => [country.code, country]));
  for (const country of overlay.countries || []) {
    if (countryById.has(country.code)) throw Error(`Duplicate country: ${country.code}`);
    countries.push({ ...country }); countryById.set(country.code, countries.at(-1));
  }
  for (const association of overlay.countryAssociationAdditions || []) {
    const food = foodById.get(association.foodId);
    if (!food || !countryById.has(association.country)) throw Error('Unresolved country association');
    if (!food.countries.includes(association.country)) food.countries.push(association.country);
  }
  for (const review of overlay.reviews) {
    const food = foodById.get(review.foodId);
    if (!food) {
      // Review rows for held baseline records remain research-only.
      if (review.include) throw Error('A held food cannot enter the meal pool');
      continue;
    }
    if (!food.countries.includes(review.country)) throw Error('Review cannot invent a country association');
    if (food.mealReviews[review.country]) throw Error('Duplicate country meal review');
    food.mealReviews[review.country] = review;
    if (review.include === true) {
      if (review.tier !== 'everyday_meal' || !review.usageEvidence?.some(e => ['explicit_common', 'explicit_popular', 'staple', 'regional_familiar', 'contextual_common'].includes(e.evidenceType))) throw Error('Everyday inclusion needs explicit usage evidence or a documented contextual assessment');
      if (review.usageEvidence.some(e => e.evidenceType === 'regional_familiar') && !review.region && !review.countryLocality) throw Error('Regional meal needs a locality');
      if (review.usageEvidence.some(e => e.evidenceType === 'contextual_common') && (!review.mealRoleBasisKo || !review.familiarityBasisKo)) throw Error('Contextual inclusion needs meal role and familiarity grounds');
      food.everydayCountries.push(review.country);
    }
  }
  for (const country of countries) {
    country.count = foods.filter(food => food.countries.includes(country.code)).length;
    country.everydayCount = foods.filter(food => food.everydayCountries.includes(country.code)).length;
  }
  const terms = [...base.terms];
  const termIds = new Set(terms.map(term => term.id));
  for (const term of overlay.terms || []) {
    if (termIds.has(term.id)) throw Error(`Duplicate term: ${term.id}`);
    terms.push(term); termIds.add(term.id);
  }
  return { ...base, foods, countries, terms, mealScopeAvailable: true, mealScopeMeta: overlay.meta, mealSources: overlay.sources || [], mealFamilyRelationships: overlay.familyRelationships || [],
    meta: { ...base.meta, liveFoodCount: foods.length, countryCount: countries.length,
      totalResearchFoods: (base.meta.totalResearchFoods || base.foods.length) + (overlay.foods || []).length,
      ingredientAssertionCount: foods.reduce((sum, food) => sum + food.ingredients.length, 0),
      knownNegativeCount: foods.reduce((sum, food) => sum + Object.keys(food.evaluations).length, 0),
      termCount: terms.length, mealReviewDate: overlay.meta?.reviewDate,
      researchDate: overlay.meta?.reviewDate || base.meta.researchDate } };
}

/** Dining destinations are usage claims, separate from a food's culinary associations. */
export function applyDiningScope(base, overlay, ...enrichments) {
  if (overlay?.schemaVersion !== 1 || !Array.isArray(overlay.links)) throw Error('Invalid dining review');
  const censusMeta = overlay.meta;
  const mealIngredientReferences = [];
  const culinaryCountries = new Map(base.countries.map(country => [country.code, country]));
  const duplicateMeals = [];
  for (const enrichment of enrichments) {
    if (enrichment == null) continue;
    if (enrichment.schemaVersion !== 1 || !Array.isArray(enrichment.sources) || !Array.isArray(enrichment.links)) throw Error('Invalid meal enrichment');
    for (const country of enrichment.additionalCulinaryCountries || []) {
      if (!/^[A-Z]{2}$/.test(country.code) || !country.nameKo?.trim() || !country.nameEn?.trim()) throw Error('Invalid culinary country');
      culinaryCountries.set(country.code, country);
    }
    const sources = new Map(enrichment.sources.map(source => [source.id, source]));
    if (sources.size !== enrichment.sources.length || (overlay.sources || []).some(s => sources.has(s.id))) throw Error('Duplicate meal evidence');
    const addedLinks = enrichment.links.map(row => {
      if (!row.reasonKo?.trim() || !row.reasonEn?.trim() || !row.sourceIds?.length) throw Error('Missing meal rationale or citation');
      const usageEvidence = row.sourceIds.map(id => {
        const source = sources.get(id);
        if (!source || source.status !== 'read' || source.sourcePurpose !== 'meal_usage_only' || !source.readScopeKo) throw Error('Unverified meal evidence');
        return { sourceId: id, url: source.url, evidenceType: 'contextual_common', paraphraseKo: row.reasonKo };
      });
      return { foodId: row.foodId, country: row.country, tier: 'everyday_meal', include: true,
        relationType: row.relationType, region: row.region, reasonKo: row.reasonKo, reasonEn: row.reasonEn,
        ...(row.destinationMapQuery && { destinationMapQuery: row.destinationMapQuery }),
        ...(row.destinationName && { destinationName: row.destinationName }),
        mealRoleBasisKo: row.reasonKo, familiarityBasisKo: row.reasonKo, mealRoles: ['main'],
        compositionMatchKo: '기록된 음식의 범위로만 연결하며 목적지 식당의 배합은 미확인입니다.', usageEvidence };
    });
    mealIngredientReferences.push(...(enrichment.ingredientReferences || []));
    duplicateMeals.push(...(enrichment.duplicateMeals || []));
    const hosts = enrichment.sources.map(source => new URL(source.url).hostname);
    overlay = { ...overlay, meta: { ...overlay.meta, reviewDate: enrichment.reviewDate, approvedMealUsageHosts: [...new Set([...overlay.meta.approvedMealUsageHosts, ...hosts])] },
      foods: [...(overlay.foods || []), ...(enrichment.foods || [])], terms: [...(overlay.terms || []), ...(enrichment.terms || [])],
      links: [...overlay.links, ...addedLinks], sources: [...overlay.sources, ...sources.values()] };
  }
  const foods = base.foods.map(food => ({ ...food, availableCountries: [...food.countries], everydayCountries: [...(food.everydayCountries || [])], diningReviews: {} }));
  const byId = new Map(foods.map(food => [food.id, food]));
  const held = new Set((base.meta.heldFoods || []).map(food => food.id));
  const countries = base.countries.map(country => ({ ...country }));
  const codes = new Set(countries.map(country => country.code));
  const census = overlay.meta?.reviewStage === 'all_country_dining_census';
  if (census && (overlay.meta.coverage?.reviewedCountries !== countries.length
    || overlay.countryAudit?.length !== countries.length
    || new Set(overlay.countryAudit.map(row => row.country)).size !== countries.length)) throw Error('Country census is incomplete');
  for (const addition of overlay.foods || []) {
    if (byId.has(addition.id) || held.has(addition.id)) throw Error('Duplicate or held dining food');
    if (!addition.countries.length || addition.countries.some(code => !culinaryCountries.has(code))) throw Error('Unknown culinary association');
    const food = { ...addition, availableCountries: addition.countries.filter(code => codes.has(code)), everydayCountries: [], mealReviews: {}, diningReviews: {} };
    foods.push(food); byId.set(food.id, food);
  }
  const sources = new Map((overlay.sources || []).map(source => [source.id, source]));
  const readEvidence = evidence => {
    const source = sources.get(evidence.sourceId);
    return source?.status === 'read' && source.url === (evidence.url || evidence.sourceUrl);
  };
  for (const review of overlay.links) {
    const food = byId.get(review.foodId);
    if (!food || !codes.has(review.country)) throw Error('Unknown dining food or destination');
    if (food.diningReviews[review.country] || food.everydayCountries.includes(review.country)) throw Error('Duplicate dining inclusion');
    if (!['local_cuisine', 'adopted_international', 'localized_international'].includes(review.relationType)) throw Error('Unknown dining relationship');
    if (review.include !== true || review.tier !== 'everyday_meal' || !review.mealRoles?.length || !review.compositionMatchKo) throw Error('Dining inclusion needs meal role and composition match');
    if (!review.usageEvidence?.length || review.usageEvidence.some(e => !readEvidence(e))) throw Error('Unread dining evidence');
    if (!review.usageEvidence.some(e => ['explicit_common', 'explicit_popular', 'staple', 'regional_familiar', 'contextual_common'].includes(e.evidenceType))) throw Error('Dining inclusion needs familiarity evidence');
    if (review.usageEvidence.some(e => e.evidenceType === 'regional_familiar') && !review.region && !review.countryLocality) throw Error('Regional dining needs locality');
    if (review.usageEvidence.some(e => e.evidenceType === 'contextual_common') && (!review.mealRoleBasisKo || !review.familiarityBasisKo)) throw Error('Contextual dining needs grounds');
    food.diningReviews[review.country] = review;
    if (!food.availableCountries.includes(review.country)) food.availableCountries.push(review.country);
    food.everydayCountries.push(review.country);
  }
  // Retain both research records and old saved IDs, while listing the dish once at the destination.
  for (const {country, foodId, retainedFoodId, reasonKo} of duplicateMeals) {
    const duplicate = byId.get(foodId);
    const retained = byId.get(retainedFoodId);
    if (foodId === retainedFoodId || !reasonKo || !duplicate?.everydayCountries.includes(country)
      || !retained?.everydayCountries.includes(country)) throw Error('Invalid duplicate meal review');
    duplicate.everydayCountries = duplicate.everydayCountries.filter(code => code !== country);
    duplicate.availableCountries = duplicate.availableCountries.filter(code => code !== country);
  }
  // Union only source-reviewed parent/variant families, without changing historical family IDs.
  const parents = new Map(foods.map(food => [food.familyId || food.id, food.familyId || food.id]));
  const root = key => parents.get(key) === key ? key : root(parents.get(key));
  for (const link of overlay.familyLinks || []) {
    if (link.foodIds?.length < 2 || !link.reasonKo || !readEvidence(link) || !/^https:\/\/([a-z]+\.)?wikipedia\.org\//.test(link.url)) throw Error('Unverified dining family');
    const members = link.foodIds.map(id => byId.get(id));
    if (members.some(food => !food)) throw Error('Unknown dining family member');
    const group = root(members[0].familyId || members[0].id);
    for (const food of members.slice(1)) parents.set(root(food.familyId || food.id), group);
  }
  for (const food of foods) food.drawFamilyId = root(food.familyId || food.id);
  for (const country of countries) {
    country.count = foods.filter(food => food.availableCountries.includes(country.code)).length;
    country.everydayCount = foods.filter(food => food.everydayCountries.includes(country.code)).length;
    country.diningAddedCount = overlay.links.filter(link => link.country === country.code).length;
    if (census) {
      const survey = overlay.countryAudit?.find(row => row.country === country.code);
      if (!survey || survey.status !== 'reviewed') throw Error('Country census is incomplete');
      country.surveyReview = survey;
    }
  }
  const terms = [...base.terms];
  const termIds = new Set(terms.map(term => term.id));
  for (const term of overlay.terms || []) {
    if (termIds.has(term.id)) throw Error('Duplicate dining ingredient term');
    terms.push(term); termIds.add(term.id);
  }
  return { ...base, foods, countries, terms, culinaryCountries:[...culinaryCountries.values()], diningScopeMeta: censusMeta, mealIngredientReferences,
    mealSources: [...(base.mealSources || []), ...(overlay.sources || [])],
    mealScopeMeta: { ...base.mealScopeMeta, approvedMealUsageHosts: [...new Set([...(base.mealScopeMeta?.approvedMealUsageHosts || []), ...(overlay.meta?.approvedMealUsageHosts || [])])] },
    meta: { ...base.meta, liveFoodCount: foods.length, termCount: terms.length,
      totalResearchFoods: base.meta.totalResearchFoods + (overlay.foods || []).length,
      ingredientAssertionCount: foods.reduce((sum, food) => sum + food.ingredients.length, 0),
      knownNegativeCount: foods.reduce((sum, food) => sum + Object.keys(food.evaluations).length, 0),
      researchDate: overlay.meta?.reviewDate || base.meta.researchDate } };
}

export const getMealReview = (food, country) => food.diningReviews?.[country] || food.mealReviews?.[country];

export function getDisplayName(item, country, language) {
  const local = item?.diningReviews?.[country]?.destinationName?.[language];
  return local || item?.[language === 'en' ? 'nameEn' : 'nameKo'] || item?.nameEn || item?.raw || '';
}
