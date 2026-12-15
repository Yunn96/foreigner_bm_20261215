# BiteTrip 음식 일러스트 시연 프롬프트

2026-11-04. 아래는 부모 에이전트가 실행한 built-in imagegen 호출의 원문이다. 조사 출처의 그림을 복사하지 않고 일반적인 스타일 속성으로 만든 독자적 콘셉트 이미지다. 이미지 파일은 원본을 바이트 그대로 복사했으며 이 패키징 과정에서 픽셀 편집·크롭·크기 변경을 하지 않았다.

## 개별 일러스트 01–05

각 호출의 실제 프롬프트는 **공통 BASE + 줄바꿈 + 해당 STYLE**이다. 다섯 호출 모두 `transparent_background: true`이며 이미지 참조는 없다.

### 공통 BASE 원문

```text
Use case: stylized-concept. Asset type: one original cute food illustration for a compact circular result preview in a refined travel food app. Subject: ONE recognizable Korean bibimbap bowl, three-quarter view from slightly above, a squat ivory ceramic bowl with visible white rice, simple separate orange and green vegetable shapes, dark brown garnish, one sunny-side egg on top. This is illustrative concept art, not a recipe diagram. Composition: single centered complete bowl, compact clean silhouette, generous transparent margin, no cropping; the bowl occupies about 70% of the square canvas. It must stay legible at 100px and work on both an off-white circle and a charcoal circle. No words, labels, logos, watermarks, utensils, hands, flags, plates, extra objects or background scenery. Genuine transparent background, no white rectangle, no fake checkerboard.
```

### 01-rounded-outline.png — STYLE 원문

```text
Style/medium: premium flat 2D icon illustration. Cute rounded silhouette, confident smooth dark-ink outlines of uniform medium thickness, warm ivory ceramic, restrained muted orange, leaf green and golden yellow flat fills. Minimal two-tone cel shadows only. Friendly and appetizing through proportion, NO face or limbs. Crisp polished edges, economical large ingredient shapes. More editorial app icon than children's cartoon.
```

### 02-kawaii-mascot.png — STYLE 원문

```text
Style/medium: gentle kawaii food mascot illustration, flat 2D with soft rounded dark outlines. The bowl has two tiny dot eyes and a small warm smile, two restrained blush marks; no arms or legs. Slightly chubby bowl, soft cream, muted peach, sage green and egg yellow. Clear recognizable food on top, minimal cel shading, no sparkles or extra decorations. Cute yet calm and uncluttered; no anime character or existing mascot imitation.
```

### 03-soft-clay.png — STYLE 원문

```text
Style/medium: high-quality stylized 3D clay miniature with soft matte clay material, rounded chunky edible-looking forms and subtle handmade imperfections, small egg and vegetable shapes clearly separated. Ivory bowl, muted natural food colors. Soft studio lighting, gentle ambient occlusion and tiny contact shadow only under bowl, no floor or scene. NO face or limbs, no plastic gloss, no photorealism, no tiny detailed individual rice grains. Charming tactile collectible toy, strong silhouette.
```

### 04-gouache.png — STYLE 원문

```text
Style/medium: cute hand-painted gouache illustration with opaque velvety pigment, subtle dry-brush grain confined inside the artwork, rounded imperfect edges, soft warm colors, economical small editorial cookbook vignette. No heavy black outlines, no face or limbs. Ivory and dusty terracotta bowl shading, sage vegetable groups, muted carrot orange, soft egg yellow. Background completely transparent, NO paper sheet or painted backdrop. Food recognizable from bold large color shapes rather than elaborate detail.
```

### 05-retro-print.png — STYLE 원문

```text
Style/medium: playful retro screen-print food illustration, compact cut-paper-like rounded geometry, bold simplified silhouette, limited deep ink green, burnt orange, warm cream and saffron palette. Slight risograph-like speckle and restrained offset-print character inside shapes, small solid shadows, no gradients, no 3D rendering. NO face or limbs. Modern independent food magazine feeling, cute through plump shapes; distinct from clean-outline style with large chunky shapes and light print texture. Transparent backdrop.
```

## comparison-mono-night.png — 비교 보드

`transparent_background: false`. `referenced_image_paths`에는 01–05의 생성 원본을 같은 순서로 전달했다. 이 보드는 생성 모델을 이용한 비교용 구성물이며, 원본 픽셀을 완벽하게 보존한 합성이라고 보장하지 않는다. 정확한 개별 원본은 별도의 다섯 PNG에서 확인한다.

참조 파일 순서:

1. `/Users/jeongyun_shin/.codex/generated_images/01a17e18-f836-7b52-bccd-b72349cbdfbf/exec-1d0ad5b7-e454-4dd2-81c8-58c0f73a77e4.png`
2. `/Users/jeongyun_shin/.codex/generated_images/01a17e18-f836-7b52-bccd-b72349cbdfbf/exec-e13865e3-d9ce-4533-a008-9070d26908f1.png`
3. `/Users/jeongyun_shin/.codex/generated_images/01a17e18-f836-7b52-bccd-b72349cbdfbf/exec-cd309351-c57c-4146-b59f-02ab870387d2.png`
4. `/Users/jeongyun_shin/.codex/generated_images/01a17e18-f836-7b52-bccd-b72349cbdfbf/exec-4a1feeb4-7659-404a-8969-190d45266ff8.png`
5. `/Users/jeongyun_shin/.codex/generated_images/01a17e18-f836-7b52-bccd-b72349cbdfbf/exec-2894b04e-cc66-40e3-a7f0-db071f550ff3.png`

보드 프롬프트 원문:

```text
Use case: compositing / UI presentation board. Create ONE polished wide landscape comparison board of five cute food illustration styles for a food discovery app. The five attached transparent bibimbap illustrations are finished asset references, in exact order: Image1 outline, Image2 kawaii with face, Image3 matte clay3D, Image4 gouache, Image5 retroprint. Preserve each image's appearance and distinct rendering faithfully; do not add faces to 1/3/4/5, do not add ingredients or redraw in a shared style. No additional images.

Layout: clean professional design-review sheet, wide landscape about 3:2, FIVE perfectly aligned equal-width columns, TWO horizontal bands. Top band warm almost-white with dark text, bottom band deep charcoal with cream text. Top margin title "BiteTrip / Illustration studies" and small subtitle "Five styles, one dish". Across columns use exactly "01  OUTLINE", "02  KAWAII", "03  CLAY", "04  GOUACHE", "05  RETRO". Small row labels on the left "09 / TYPO MONO" for top and "10 / NIGHT DINING" for bottom. Each band repeats the same five supplied illustrations once, each centered INSIDE a tasteful circular preview area: light warm-gray discs in the top band, slightly lighter charcoal discs in the bottom band. Entire bowl silhouette fits inside disc with comfortable margins. Keep all five artworks same visual bowl size and scale. Under each circle put only "Bibimbap" in readable typography, top row clean bold sans serif, bottom row elegant serif. Tiny bottom label "Original concept illustrations". Large circles and food, restrained typography, clean whitespace, no mock phone frames, no panels, no UI buttons, no ingredient claims, no safety badges, no source logos, no decorative extra foods. The board should let someone immediately compare which illustration fits a minimal monochrome UI and a sophisticated dark UI. This is a concept board, not a screenshot.
```

## 검증 범위

원본 위치·SHA256·크기·PNG 모드·알파 검사 결과는 `manifest.json`에 있다. 다섯 개별 PNG는 RGBA, 네 모서리 알파 0, 비어 있지 않은 알파 영역을 확인했다. 보드는 알파 채널 없는 RGB다. 이 검사는 투명도와 복사 무결성에 한정되며 생성된 음식의 재료 사실·식이 안전성·모든 축소 크기의 시각 품질을 검증하지 않는다. 실제 표시·재료 안내에는 별도 음식 데이터 기준을 따른다.
