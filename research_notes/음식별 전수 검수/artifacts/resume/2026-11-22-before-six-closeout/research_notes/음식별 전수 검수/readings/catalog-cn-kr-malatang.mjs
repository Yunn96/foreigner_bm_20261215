import {makeFood, ingredientGroup as group} from './record.mjs';

export const sources={
  maWiki: ["https://en.wikipedia.org/wiki/Malatang","en","Definition, North China and Ingredients","쓰촨 거리 음식, 북중국의 자율 선택 및 마늘·깨·땅콩 양념, 고기·어묵·알·채소 선택.","Wikipedia contributors","2026-11-17"],
  maZh: ["https://zh.wikipedia.org/wiki/麻辣烫","zh","常見食材、东北麻辣烫、甘肃麻辣烫","쓰촨 기원과 중국 동북의 뼈 국물·땅콩장·참깨장, 간쑤 톈수이의 감자면과 생선·새우·토핑.","Wikipedia contributors","2026-11-17"],
  maKo: ["https://ko.wikipedia.org/wiki/마라탕","ko","종류·특징·자주 사용되는 재료","한국 식당에서도 재료를 담아 무게를 재는 방식이 쓰이고 두부·면·고기 등 선택이 다양하다.","Wikipedia contributors","2026-11-17"],
  koKs: ["https://www.korea.net/NewsFocus/Culture/view?articleId=173004","en","Mala mania makes Koreans taste the burn, Seoul and La Huo Kung Fu","서울의 마라탕 음식점 이용과 한 체인의 뼈 국물 설명을 확인했다.","대한민국 정부 Korea.net, 담당자의 실명 인터뷰","2026-11-17"],
  koKca: ["https://www.kca.go.kr/smartconsumer/sub.do?menukey=7714&mode=view&no=1004545882","ko","한국소비자원 프랜차이즈 마라탕 조사, 카드뉴스 본문","국내 매장의 맞춤 재료 선택과 일부 매장의 땅콩소스 사용. 일반 알레르기 예시는 이 음식의 필수 재료로 쓰지 않았다.","한국소비자원 국내 프랜차이즈 마라탕 직접 조사","2026-11-17"]
};

export const foods=[
  makeFood({
    id: "WP9_AS_001",
    name: "Malatang",
    scope: "쓰촨 마라탕과 중국 동북·간쑤의 조리형, 한국 식당의 재료 선택형",
    country: "중국에서는 쓰촨·동북·간쑤 자료, 한국에서는 서울 식당 취재와 한국소비자원 매장 조사에서 식사 이용을 확인했다.",
    limits: "건더기, 국물, 마무리 양념은 별도다. 채소만 고른 그릇도 실제 국물의 축종과 양념 배합을 확인해야 한다.",
    readDate: "2026-11-17",
    groups: [
      group("maWiki", "정의·북중국 양념 및 일반적인 토핑 목록", ["broth","Sichuan pepper","dried chili","meats","vegetables","noodles","beef","pork liver","fish balls","garlic","quail eggs"], [["ginger","생강"],["black pepper","후추"],["sesame paste","참깨장"],["crushed peanuts","부순 땅콩"],["celtuce","줄기상추"],["dumplings","만두"],["lettuce","상추"],["spinach","시금치"],["lotus root","연근"],["mushrooms","버섯"],["pork lung","돼지 허파"],["potato","감자"],["luncheon meat","통조림 햄"],["Chinese yam","마"],["sheep intestines","양 내장"],["tofu","두부"],["rice cakes","떡"],["beef balls","소고기 완자"],["chicken balls","닭고기 완자"],["sweet potato","고구마"],["fish roe","생선알"]]),
      group("maZh", "东北·甘肃 형에 명시된 국물·소스 및 선택 토핑", [], [["bone broth","뼈 국물"],["peanut butter","땅콩장"],["duck intestines","오리 창자"],["winter melon","동과"],["cilantro","고수"],["wood ear","목이버섯"],["shrimp","새우"],["potato noodles","감자면"]])
    ],
    predicates: [["E001 E002 E003 E004 E005","possible","beef","pork liver"],["P001","possible","pork liver"],["P002","possible","beef"],["P003","possible","fish balls"],["P008","possible","garlic"]],
    unknown: "",
    refs: ["maKo","koKs","koKca"]
  })
];
