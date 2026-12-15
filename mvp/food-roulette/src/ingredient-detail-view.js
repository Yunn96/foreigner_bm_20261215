import { ingredientSourceItems } from './ingredient-details.js';
const list = value => Array.isArray(value) ? value : [];
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));
const labels = {
  ko: { title:'재료별 설명과 출처', partial:'문헌에 기록된 부분 구성', note:'기본·흔한·선택·변형 재료를 나누었어요. 식당의 실제 레시피나 모든 성분을 확인한 목록은 아니에요.', unavailable:'상세 재료 자료를 불러오거나 구성과 연결하지 못했어요. 기존 재료 기록은 위에서 볼 수 있어요.', empty:'아직 분리해 표시할 수 있는 재료 근거가 부족해요.', core:'기본 구성', typical:'흔한 구성', optional:'선택 재료', variant_only:'변형·대안', unknown:'포함 방식 미확인', original:'기존 기록', reviewed:'이번에 원문에서 확인', alternative:'대안·조합 관계 있음', compound:'이 재료의 일반 구성', compoundNote:'재료 일반 설명이에요. 이 음식에 들어간 제품·조리법의 실제 배합과 다를 수 있어요.', gaps:'더 확인할 내용', unspecified:'구체적인 재료 종류·배합을 더 확인해야 해요.', recipe:'이 출처가 설명한 조리형 기준', source:'재료 출처', sourceScope:'기존 기록은 모두 새로 재판독한 것이 아니에요. 출처의 공개 여부와 성분 확인은 구별해요.', counts:'개 재료 기록', or:'조리형에 따라 아래 재료나 재료 조합을 사용해요. 모두 동시에 들어간다는 뜻은 아니에요.', roles:{main:'주재료',component:'구성 재료',sauce:'소스',broth:'육수',garnish:'고명',filling:'속재료',batter:'반죽',seasoning:'양념'} },
  en: { title:'Ingredient details & sources', partial:'Partial composition from sources', note:'Core, typical, optional and variant ingredients are separated. This is not a complete recipe or confirmation of a restaurant’s ingredients.', unavailable:'Detailed evidence could not be loaded or matched to this composition. The original ingredient records are still shown above.', empty:'There is not enough documented detail to list separate ingredients yet.', core:'Core composition', typical:'Typical', optional:'Optional', variant_only:'Variants / alternatives', unknown:'Presence unspecified', original:'Earlier record', reviewed:'Newly read direct statement', alternative:'Alternative relationship', compound:'General composition of this ingredient', compoundNote:'This describes the ingredient in general. The product or recipe used in this dish may differ.', gaps:'Still to clarify', unspecified:'The exact ingredient types or formulation remain unresolved.', recipe:'Applies to the preparation described by this source', source:'Ingredient sources', sourceScope:'Earlier records were not all read again in this review. Source availability and ingredient verification are separate.', counts:'ingredient records', or:'Recipes may use these ingredients or combinations. They are not all necessarily present together.', roles:{main:'Main ingredient',component:'Component',sauce:'Sauce',broth:'Broth',garnish:'Garnish',filling:'Filling',batter:'Batter',seasoning:'Seasoning'} }
};
function name(row, language) { return language === 'ko' ? row.displayNameKo || row.nameKo || row.nameEn || row.raw : row.nameEn || row.raw || row.nameKo; }
// Research notes retain their full audit history in the data. Only ingredient
// facts and useful recipe questions belong in the food-detail interface.
const workflowCopy = /감사|교정|보류|필터|엔진|일러스트|구조화|재판독|원문|본문|원본|기존|기록|진술|분리|보존|문서|전용|읽지|열지|접근|확보|빈칸|출처|source-defined|assertion|recipe_scope|readScope|semantic|termId|동일\s*ID|자동|추론|검수|언어코드|음역|Google|지도|임상|식이\s*안전|판정/i;
const genericScopeCopy = /완전한\s*(레시피|구성)|모든\s*(변형|성분)|Wikipedia|미기재|정량|교차\s*접촉|인증|실제\s*업소|가공\s*보조제/i;
function userNote(row, key, language) {
  const value = row?.[`${key}${language === 'ko' ? 'Ko' : 'En'}`];
  return typeof value === 'string' && value.trim() ? value.trim() : '';
}
function recipeForm(row) {
  const form = typeof row.form === 'string' ? row.form.trim() : '';
  return form && !workflowCopy.test(form) && !/as named|unspecified|미확인|해당 조리 형태/i.test(form) ? form : '';
}
function recipeGaps(detail, language, fallback) {
  const curated = detail?.[`userUncertainties${language === 'ko' ? 'Ko' : 'En'}`];
  const candidates = Array.isArray(curated) ? curated : language === 'ko' ? list(detail.uncertainties) : [];
  const factual = candidates.filter(note => typeof note === 'string' && note.trim() && note.length < 180 && !workflowCopy.test(note) && !genericScopeCopy.test(note));
  return [...new Set(factual)].length ? [...new Set(factual)] : [fallback];
}
function links(urls, data, words) {
  return ingredientSourceItems(urls, data).map(source => `<a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.label)} ↗</a>${source.recipeScope ? `<span class="ingredient-recipe-scope">${esc(words.recipe)} · ${esc(source.recipeScope)}</span>` : ''}`).join('');
}
function compoundMarkup(definition, data, language, visited = new Set()) {
  if (!definition || visited.has(definition.id) || visited.size > 3) return '';
  const words = labels[language], seen = new Set([...visited, definition.id]);
  return `<details class="ingredient-compound"><summary>${esc(name(definition, language))} · ${esc(words.compound)}</summary><p>${esc(words.compoundNote)}</p><ul>${list(definition.components).map(row => {
    const nested = list(data.ingredientCompoundDefinitions).find(item => item.id === row.componentDefinitionId);
    return `<li><span>${esc(name(row, language))}</span> <small>${esc(words[row.presence] || words.unknown)}${row.choiceGroupId ? ' · '+esc(words.alternative) : ''}</small>${nested ? compoundMarkup(nested, data, language, seen) : ''}</li>`;
  }).join('')}</ul><div class="ingredient-row-sources">${links(definition.sourceUrls, data, words)}</div><ul class="ingredient-open-questions">${recipeGaps(definition,language,words.unspecified).map(note => `<li>${esc(note)}</li>`).join('')}</ul></details>`;
}
export function ingredientDetailMarkup(food, data, language = 'ko') {
  language = language === 'en' ? 'en' : 'ko';
  const words = labels[language], detail = food.ingredientDetails;
  if (!detail) return `<details class="ingredient-evidence"><summary>${esc(words.title)}</summary><p>${esc(words.unavailable)}</p></details>`;
  const checkedLocations = new Map();
  for (const {url, locator} of list(detail.reviewLocations)) {
    if (!checkedLocations.has(url)) checkedLocations.set(url, new Set());
    checkedLocations.get(url).add(locator);
  }
  const locations = checkedLocations.size ? '<details class="ingredient-review-sources"><summary>' +
    (language === 'ko' ? '대조한 원문 위치' : 'Source locations checked') + '</summary><ul>' +
    ingredientSourceItems([...checkedLocations.keys()], data).map(source => '<li><a href="' + esc(source.url) +
      '" target="_blank" rel="noopener noreferrer">' + esc(source.label) + ' ↗</a> · ' +
      esc([...checkedLocations.get(source.url)].join(' / ')) + '</li>').join('') + '</ul></details>' : '';
  const rows = list(detail.assertions).filter(row => row.displayActive !== false);
  const groups = ['core','typical','optional','variant_only','unknown'].map(presence => {
    const members = rows.filter(row => (['core','typical','optional','variant_only'].includes(row.presence) ? row.presence : 'unknown') === presence);
    if (!members.length) return '';
    return `<section class="ingredient-evidence-group"><h5>${esc(words[presence])}</h5><ul class="ingredient-evidence-rows">${members.map(row => {
      const fresh = row.provenance === 'new_source_reviewed_assertion';
      const reason = userNote(row, 'userEvidence', language);
      const form = recipeForm(row);
      const alternative = row.choiceGroupId || row.choiceOperator === 'OR' || row.unresolvedAlternatives;
      const definitions = list(row.definitionIds).map(id => list(data.ingredientCompoundDefinitions).find(item => item.id === id)).filter(Boolean);
      return `<li class="ingredient-evidence-row"><div class="ingredient-row-heading"><strong>${esc(name(row,language))}</strong><span>${esc(words.roles[row.role] || words.roles.component)}</span></div>${row.raw && row.raw !== name(row, language) ? `<p class="ingredient-raw-name">${esc(row.raw)}</p>` : ''}<p class="ingredient-review-kind">${esc(fresh ? words.reviewed : words.original)}${alternative ? ' · '+esc(words.alternative) : ''}</p>${form ? `<p>${esc(form)}</p>` : ''}${reason ? `<p>${esc(reason)}</p>` : ''}<div class="ingredient-row-sources">${links(row.sourceUrls,data,words)}</div>${definitions.map(definition => compoundMarkup(definition,data,language)).join('')}</li>`;
    }).join('')}</ul></section>`;
  }).join('');
  const alternatives = list(detail.alternativeGroups).map(group => {
    const members = list(group.assertionIds).map(id => rows.find(row => row.id === id)).filter(Boolean);
    const description = list(group.branches).length
      ? group.branches.map(branch => '(' + list(branch.ingredientIds).map(id => rows.find(row => row.id === id)).filter(Boolean).map(row => name(row,language)).join(' + ') + ')').join(' / ')
      : members.map(row => name(row,language)).join(' / ');
    return members.length > 1 ? `<p class="ingredient-alternative-note">${esc(words.or)} <b>${esc(description)}</b></p>` : '';
  }).join('');
  const gaps = recipeGaps(detail, language, words.unspecified);
  const scope = userNote(detail, 'userScopeNote', language);
  return `<details class="ingredient-evidence"><summary>${esc(words.title)} <span>${rows.length} ${esc(words.counts)}</span></summary><p class="ingredient-evidence-intro"><b>${esc(words.partial)}</b><br>${esc(words.note)}</p>${scope ? `<p>${esc(scope)}</p>` : ''}${locations}${rows.length ? groups : `<p>${esc(words.empty)}</p>`}${alternatives}<div class="ingredient-open-questions"><strong>${esc(words.gaps)}</strong><ul>${gaps.map(note => `<li>${esc(note)}</li>`).join('')}</ul></div></details>`;
}
