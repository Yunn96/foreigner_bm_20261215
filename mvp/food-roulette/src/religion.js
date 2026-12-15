// Rules describe a selected meal, a particular certificate, or a time window.
const option = (ko, en, source, choices = {}) => ({ko, en, source, choices});
const meal = (ko, en, rule, timed = false) => ({ko, en, rule, timed});
const planning = meal('먹을 메뉴 미리 보기', 'Plan a future menu', 'plan');
const windowRule = meal('내가 확인한 식사 시간에만 추첨', 'Draw only in my eating window', 'window', true);
const fasting = 'https://www.usccb.org/prayer-and-worship/liturgical-year-and-calendar/lent/catholic-information-on-lenten-fast-and-abstinence';
const jain = 'https://ambajogaijainmandir.com/dharma/jain-aahar';
export const RELIGION = Object.freeze({
  R001:option('인증서의 지점 주소와 식사 메뉴가 일치하는 경우에만 뽑아요.','Draws a dine-in menu at the address listed on its halal certificate.','https://www.muis.gov.sg/halal/for-consumers/'),
  R002:option('여행지의 일몰·새벽 시간표에서 직접 확인한 한 번의 식사 가능 시간을 입력해요.','Enter one eating interval from your destination’s sunset and dawn timetable.','https://islamic-relief.org/ramadan/iftar/',{plan:planning,window:windowRule}),
  R003:option('평상시 코셔 인증서에 명시된 지점과 실제 메뉴를 연결해요.','Matches the exact establishment and menu to an ordinary kosher certificate.','https://oukosher.org/the-kosher-primer/'),
  R004:option('해당 유월절에 적용되는 지점·메뉴 인증이 필요해요. 현재 연결된 유월절 인증 메뉴는 0개예요.','Requires a venue and menu certified for the applicable Passover. No matching Passover menu is currently documented.','https://oukosher.org/passover/articles/foodservice-list-for-passover/'),
  R005:option('OU 킷니요트 목록과 유래 재료를 대조한 배합만 보여줘요. 유월절 인증이 필요하면 그 조건도 선택해 주세요.','Screens the written recipe against the OU kitniyot list and derivatives. Select Passover certification separately when required.','https://oukosher.org/passover/guidelines/food-items/kitniyot-list/',{kit:meal('OU 목록 기준으로 배합만 확인','Screen recipe ingredients against the OU list','kit')}),
  R006:option('소고기·내장·지방·사골 육수를 포함해 소 유래 고기 재료를 제외한 원문 조리법이에요. 유제품은 허용해요.','Recipes exclude beef, offal, tallow, and beef stock. Dairy is allowed.','https://www.hinduamerican.org/requesting-dietary-accommodations/'),
  R007:option('개인별 실천 중 식물성 단순 배합만 다뤄요. 실제 조리 시점과 신선도는 주문할 때 확인해요.','One personal ingredient practice. Confirm freshness and preparation time when ordering.','https://learn.yoga.org/faq/is-there-a-specific-yogic-diet',{simple:meal('자극성 향신료·파류·술·차·커피 없는 단순 식물식','Plain plant ingredients without pungent spices, alliums, alcohol, tea or coffee','simple')}),
  R008:option('뿌리·땅속줄기·꿀·버섯·발효 재료를 쓰지 않은 식물식 배합을 확인해요. 식사 시간은 따로 선택해요.','Checks a specified plant recipe without underground parts, honey, mushrooms or fermented ingredients. Meal timing is separate.',jain,{plant:meal('이 재료 범위를 이번 식사에 적용','Use this ingredient practice for my meal','plant')}),
  R009:option('여행지에서 직접 확인한 일출 이후·일몰 이전 한 번의 식사 가능 시간을 입력해요.','Enter one daylight meal window using locally verified sunrise and sunset times.',jain,{plan:planning,window:windowRule}),
  R010:option('한국불교문화사업단의 한국어 목록인 파·마늘·부추·달래·흥거와 양파를 제외한 식물식 배합을 다뤄요.','Plant recipes exclude green onion, garlic, chives, wild chives, asafoetida and onion.','https://www.koreatemplefood.com/temple-food/feature/feature',{temple:meal('오신채·양파 없는 식물식 배합','Plant recipe without the five pungent vegetables or onions','temple')}),
  R011:option('이번에 금육을 실천하는 기간을 입력하고 육상동물 고기·육수까지 제외하는 개인 기준을 선택해요.','Enter your observance interval and select the personal rule that also excludes land-animal stocks.',fasting,{fish:meal('육상동물 유래 제외 · 생선·달걀·유제품 허용','Avoid land-animal flesh and stocks; allow fish, eggs and dairy','E005',true)}),
  R012:option('식사량과 횟수는 직접 확인해요. 식사 가능 구간 또는 미리 보기를 고를 수 있어요.','You check meal size and frequency yourself. Choose a personal interval or menu planning.',fasting,{plan:planning,window:meal('남은 식사량·횟수를 확인했어요 · 이번 시간만','I checked my portion and meal allowance for this interval','window',true)}),
  R013:option('실천일과 개인 기준을 함께 정해요. 엄격한 배합에서는 모든 첨가유·술까지 제외해요.','Set the interval and personal rule. The stricter recipe screen excludes all added oil and alcoholic drinks.','https://www.oca.org/liturgics/outlines/fasting-fast-free-seasons-of-the-church',{plant:meal('동물성 재료만 제외','Exclude animal ingredients','E001',true),dry:meal('동물성 재료·첨가유·술 제외','Exclude animal ingredients, added oils and alcoholic drinks','dry',true)}),
  R014:option('이번 끼니에 실천할 식사 방식을 직접 골라요.','Choose the ingredient practice you follow for this meal.','https://gc.adventist.org/beliefs/',{vegan:meal('동물성 재료 제외','Exclude animal ingredients','E001'),vegetarian:meal('고기·도축 유래 제외 · 달걀·유제품 허용','Avoid flesh and slaughter-derived ingredients; allow eggs and dairy','E002')}),
  R015:option('커피·차나무 잎과 추출물이 없는 배합을 확인해요. 함께 주문할 음료는 별도예요.','Screens the recipe for coffee, tea leaves and their extracts. Check separately ordered drinks.','https://faq.churchofjesuschrist.org/can-mormons-drink-coffee'),
  R016:option('여행지와 적용 기간을 정한 뒤 이번 식사의 제한 재료를 선택해요.','Set an interval at this destination and choose the ingredient rule for this meal.','',{pork:meal('돼지 유래 제외','Avoid pork ingredients','P001',true),beef:meal('소고기 유래 제외','Avoid beef ingredients','P002',true),plant:meal('동물성 재료 제외','Avoid animal ingredients','E001',true)}),
});
const fixed = {R001:'halal',R003:'kosher',R004:'pesach',R006:'P002',R015:'tea'};
export const certificates = [{
  rule:'halal', country:'SG', foodId:'WP5_ASX_006', issuer:'MUIS', reference:'EERN21040012298',
  venue:'Tang Tea House Hong Kong Cafe', address:'357 Bedok Road, Singapore 469545', menu:'R06 Hokkien Mee',
  start:'2025-07-02T00:00:00+08:00', end:'2027-07-01T00:00:00+08:00', through:'2027-06-30',
  url:'https://www.foodline.sg/PageImage/Caterer/Tang-Tea-House/Tang%20Tea%20House%2030.6.27.PDF#page=2',
  menuUrl:'https://www.foodpanda.sg/restaurant/y3ph/tang-tea-house-bedok-y3ph',
  directory:'https://www.muis.gov.sg/halal/for-consumers/'
},{
  rule:'kosher', country:'US', foodId:'WP8_GLOBAL_002', issuer:'Chicago Rabbinical Council',
  reference:'E.J.’s Pizzeria – Skokie · Dairy / Cholov Yisroel', venue:'E.J.’s Pizzeria',
  address:'9149 North Gross Point Road, Skokie, IL 60077, USA', menu:'Classic Cheese Pizza',
  // Earliest verified issue coverage for this release. The letter excludes Passover.
  start:'2026-12-01T00:00:00-06:00', end:'2027-01-01T00:00:00-06:00', through:'2026-12-31',
  url:'https://www.crcweb.org/LOC/E.J.%27s%20Pizzeria.pdf',menuUrl:'https://www.ejspizzeria.com/menu?menu=menu',
  directory:'https://consumer.crckosher.org/'
},{
  rule:'halal',country:'GB',foodId:'WP9_AS_002',issuer:'Halal Monitoring Committee',reference:'HMC Certified',
  venue:'Charminar Restaurant Leyton',address:'139 High Road, Leyton, London E15 2DE, UK',menu:'Zafrani Chicken Biryani',
  checkedOn:'2026-12-01',start:'2026-12-01T00:00:00Z',end:'2026-12-02T00:00:00Z',
  url:'https://halalhmc.org/outlets/charminar-restaurant-leyton/',directory:'https://halalhmc.org/outlets/charminar-restaurant-leyton/',menuUrl:'https://www.charminarrestaurantleyton.co.uk/menu.php'
},{
  rule:'kosher',country:'US',foodId:'WP5_OT_005',issuer:'Rabbinical Council of Bergen County',reference:'Meat restaurant',
  venue:'The Humble Toast',address:'1383 Queen Anne Road, Teaneck, NJ 07666, USA',menu:'House Burger',
  checkedOn:'2026-12-01',start:'2026-12-01T00:00:00-05:00',end:'2026-12-02T00:00:00-05:00',
  url:'https://rcbcvaad.org/stores/the-humble-toast/',directory:'https://rcbcvaad.org/stores/the-humble-toast/',menuUrl:'https://www.thehumbletoast.com/menu/when-life-throws-you-a-burgereat-it/'
}];
export function cleanObservances(raw, selected, country) {
  const cleaned = {};
  for (const id of selected) {
    const item = raw?.[id];
    if (!Object.hasOwn(RELIGION,id) || item?.country !== country) continue;
    const choice = Object.hasOwn(RELIGION[id].choices,item.choice) ? item.choice : '';
    const field = key => typeof item[key] === 'string' ? item[key].slice(0,16) : '';
    cleaned[id] = {country,choice,start:field('start'),end:field('end'),offset:field('offset')};
  }
  return cleaned;
}
export function instant(local, offset) {
  if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(local) || !/^[+-](?:0\d|1[0-3]):[0-5]\d$|^[+-]14:00$/.test(offset)) return NaN;
  const date = new Date(local+':00Z');
  if (!Number.isFinite(+date) || date.toISOString().slice(0,16) !== local) return NaN;
  return Date.parse(local+':00'+offset);
}
export function observance(state, id, now=Date.now()) {
  const policy = RELIGION[id], item = state.observances?.[id];
  const choice = item?.country === state.country ? policy.choices[item.choice] : null;
  const rule = fixed[id] || choice?.rule;
  if (!rule) return {hold:'choose'};
  if (choice?.timed) {
    const start = instant(item.start,item.offset), end = instant(item.end,item.offset);
    const oneMeal = ['R002','R009','R012'].includes(id);
    if (!(start < end) || (oneMeal && end-start>86400000)) return {hold:'interval'};
    if (now < start) return {hold:'early',boundary:start};
    if (now >= end) return {hold:'ended'};
    return {rule,boundary:end};
  }
  return {rule};
}
export const holdText = {
  choose:['이번 식사에 적용할 기준을 선택해 주세요.','Choose a rule for this meal.'],
  interval:['여행지의 시작·종료 일시와 UTC 시차를 입력해 주세요. 한 번의 식사 가능 구간은 최대 24시간이에요.','Enter local start, end and UTC offset. A single eating window can span up to 24 hours.'],
  early:['입력한 식사·실천 시간이 아직 시작되지 않았어요.','Your selected interval has not started.'],
  ended:['입력한 기간이 끝났어요. 새 기간을 선택해 주세요.','Your interval has ended. Set a new interval.'],
  cert:['이 나라·메뉴에서 유효한 인증 지점 근거를 확인하지 못했어요.','No current certificate linked to this menu and destination.'],
  combined:['동일 지점의 동일 메뉴에서 선택 조건을 함께 확인할 근거가 필요해요.','The combined requirements need evidence for the same menu at the certified venue.'],
  recipe:['선택한 범위를 모두 충족하는 동일 조리법의 재료·육수·양념 근거가 필요해요.','A single documented recipe must substantiate the ingredients, stock and seasonings for all your rules.'],
  clock:['직접 정한 식사 시간 안이에요. 음식 재료는 별도 조건으로 선택해요.','Inside your personal eating window. Select ingredient filters separately.'],
  plan:['나중에 먹을 메뉴를 미리 보는 중이에요. 현재 식사 가능 여부는 직접 확인해요.','Planning a future menu. Check your eating time separately.']
};
export function religionContext(state, now=Date.now()) {
  const items = (state.selectedOptions || []).filter(id=>Object.hasOwn(RELIGION,id)).map(id=>({id,...observance(state,id,now)}));
  const certs = items.filter(x=>['halal','kosher','pesach'].includes(x.rule));
  const venues = certs.length ? certificates.filter(c=>c.country===state.country && certs.every(x=>x.rule===c.rule) && now>=Date.parse(c.start) && now<Date.parse(c.end)) : [];
  const mapped = items.filter(x=>/^[EP]\d{3}$/.test(x.rule));
  const timing = items.filter(x=>x.rule==='plan'||x.rule==='window');
  const tags = items.filter(x=>x.rule && !certs.includes(x) && !mapped.includes(x) && !timing.includes(x));
  const combined = certs.length && (certs.length>1 || mapped.length || tags.length || state.excludedTerms?.length || state.selectedOptions.some(id=>!Object.hasOwn(RELIGION,id)));
  const hold = items.find(x=>x.hold)?.hold || (combined?'combined':certs.length&&!venues.length?'cert':'');
  return {items,certs,venues,mapped,tags,timing,hold, now};
}
