# foreigner_bm

**확정한 방향:** 한국을 좋아하는 사람이 자신의 식이 조건을 지키면서도, 먹어보고 싶은 한국 음식을 경험하도록 돕는다.

이 문서는 입구다. 식이 조건과 한국 음식 경험에 필요한 문서의 읽는 순서를 적는다. 최신 상태의 기준은 [STATUS.md](STATUS.md) 맨 위 '현재 상태' 절이다.

## 지금 어디까지 왔나 (2026-10-11)

- **확인된 것:** 한국 여행 중 식이 조건 때문에 생기는 실제 불편이 있다. 끼니를 간식으로 때우고, 원했던 한식을 놓치고, 동행과 따로 먹고, 재료를 확인하느라 지친다. 반대로 HappyCow·번역 카드·전문 식당으로 쉽게 해결한 여행자도 많다. 불편이 얼마나 흔한지, 돈을 낼 만한지는 아직 모른다.
- **끝난 것:** 국내 대응 현황 점검(04·05), 비Reddit 보완(06), Claude의 통합 검토와 타겟 상황 비교([bm/01](bm/01_dietary_target_situations.md)).
- **최근 논의:** 여행 중 원하는 한식을 식이 조건에 맞게 경험하도록 돕는 장면은 정해졌다. 혼합 일행 후보(A)의 소규모 메뉴 점검 방법을 논의했으며, 최종 아이템·실험 방식은 아직 결정하지 않았다.
- **먼저 만든 도구 (2026-10-07):** 세 후보에 공통으로 쓸 수 있는 '한국어 식이 요청 카드' 정적 페이지([명세](specs/diet-card.md), [코드](mvp/diet-card/)). 사용자 요청으로 만들었고, 타겟 선택이나 아이템 결정을 대신하지 않는다. 배포 전이다.
- **아직 정하지 않은 것:** 타겟 상황, 첫 실험에서 만날 사람, 거주자 포함 여부, 아이템, 수익모델, 일정.
- **실행 조건:** 2주, 1인+AI, 총 50만 원 이하, 하루 3시간, 기업 협조가 필수인 형태는 제외.

## 먼저 읽을 문서

| 순서 | 문서 | 무엇을 알 수 있나 |
|---|---|---|
| 1 | [bm/01_dietary_target_situations.md](bm/01_dietary_target_situations.md) 1절 '결론'과 8절 | 집중할 후보 3개, 고를 때 볼 차이, 작은 실험, 사용자가 정할 것 |
| 2 | [research/findings.md](research/findings.md) 앞부분 | 상황별로 확인된 관찰·반대 사례·사업 가설 |
| 3 | [research/01_dietary_needs_validation.md](research/01_dietary_needs_validation.md) | 실제 여행자의 불편과 성공 사례 원문 요약 |
| 4 | [research/04_dietary_supply_audit.md](research/04_dietary_supply_audit.md) | 기존 도구로 어디까지 찾을 수 있고 어디서 멈추는지 |
| 5 | [research/06_nonreddit_dietary_needs.md](research/06_nonreddit_dietary_needs.md) | Reddit 밖의 다른 언어 사례 |
| 참고 | [research/02_dietary_requirements_landscape.md](research/02_dietary_requirements_landscape.md) | 식이 조건의 종류와 차이. 1·3·4절부터 |

## 문서 번호

조사 문서는 작성 흐름에 따라 `research/01~08`로 관리한다. 검토 파일(`.review.md`)은 대상 문서와 같은 번호를 쓴다. 사업 판단 문서는 `bm/` 안에서 별도로 번호를 매긴다. 날짜가 붙은 인계 파일과 `sources.md`·`platforms.md`·`findings.md`·`evaluation.md`는 각 용도의 고정 이름을 유지한다.

| 번호 | 문서 |
|---|---|
| 조사 01 | [식이 조건의 실제 수요](research/01_dietary_needs_validation.md) |
| 조사 02 | [식이 조건 지도](research/02_dietary_requirements_landscape.md) |
| 조사 03 | [공급 대응 조사 설계](research/03_dietary_supply_audit_design.md) |
| 조사 04 | [공급 대응 조사 결과](research/04_dietary_supply_audit.md) |
| 조사 05 | [공급 대응 출처 대장](research/05_dietary_supply_evidence.md) |
| 조사 06 | [비Reddit 식이 수요 보완](research/06_nonreddit_dietary_needs.md) |
| 조사 07 | [첫 실험 설계 방법론](research/07_agent_assisted_experiment_methods.md) |
| 조사 08 | [모집 경로 점검](research/08_recruitment_channel_check.md) |
| 사업 01 | [식이 타겟 상황 비교](bm/01_dietary_target_situations.md) |

## 작업 기준 파일 (에이전트가 쓴다)

사용자가 따로 읽을 필요는 없다.

- [AGENTS.md](AGENTS.md), [CLAUDE.md](CLAUDE.md): 역할과 규칙. `.claude/`, `.codex/`: hook
- [STATUS.md](STATUS.md): 작업 현황과 인계
- [research/sources.md](research/sources.md): 해외 커뮤니티 근거 대장. 식이 관련 52개 행(80~83·100·101·143~188)만 남겼고 번호는 유지했다
- [research/05_dietary_supply_evidence.md](research/05_dietary_supply_evidence.md): 04의 출처 대장
- [research/platforms.md](research/platforms.md): 커뮤니티 접근과 홍보 규칙. 여행자에게 닿을 경로를 정할 때 쓴다
- [bm/evaluation.md](bm/evaluation.md): 평가 기준
- `research/03_dietary_supply_audit_design.md`와 `*.review.md`(03·04·06): 조사 설계와 검토 의견
- `research_notes/`: 01·02·04·06의 원자료 노트
- [조사·검토 역할](handoff/2026-10-06_research_review_roles.md), [조사 해석 주의](handoff/2026-10-06_dietary_review_followup.md): 역할과 조사 적용 범위
- [첫 실험 안내](research/07_agent_assisted_experiment_methods.md), [모집 경로 점검](research/08_recruitment_channel_check.md), [영어 모집 키트](handoff/2026-10-08_recruitment_kit.md): 식이 사업의 실험 준비


## 정리 기준

2026-10-11 사용자 요청으로 식이 조건과 무관한 범용 조사·과거 후보 비교·보관 문서와 대체된 실행 지시를 삭제했다. 식이 조사(01~08), 검토·근거·원자료, 후보 평가, 실험·모집 준비, 식이 카드와 운영 설정을 유지한다. 후속 요청에 따라 조사 문서는 01~08, 타겟 비교는 bm/01로 다시 매겼다. 출처 번호·플랫폼 ID·공급 근거 ID는 고정 식별자로 유지한다.
