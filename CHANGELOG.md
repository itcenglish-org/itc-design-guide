# Changelog

이 프로젝트는 [Semantic Versioning](https://semver.org/lang/ko/)을 따릅니다.

- **MAJOR**: 토큰 · 클래스 이름 변경/삭제, 브랜드 컬러 교체처럼 기존 사용처가 깨지는 변경
- **MINOR**: 새 토큰 · 컴포넌트 · 로고 추가 (기존 사용처는 그대로 동작)
- **PATCH**: 값 미세 조정, 문서 · 미리보기 수정, 오타

> 정식 공개 전(pre-release)에는 기존 사용처가 깨지는 변경도 **MINOR**만 올립니다. MAJOR는 정식 공개 이후부터 적용합니다.

## [Unreleased]

## [1.2.0] - 2026-12-09

### Added
- 통역대학 색 토큰 `college-secondary` · `college-tertiary` · `college-quaternary` · `college-sub-1~4` · `college-gray-0~5` · `college-black` (`--itc-college-*`)

### Changed
- **ITC통역대학 팔레트를 Figma '통역대학 시안' Style Guide 기준으로 교체**
  - Primary `#893e4b` → `#65001e`. 테마의 primary · brand-band, 커리큘럼 과정색 `program-college`(+ `-ink`, 과정 틴트)까지 모두 바꿈
  - 강조 CTA(accent)를 통역 공통 오렌지 `#ff9e00`(검정 글자)에서 Secondary 스틸 블루 `#538aa7`(흰 글자)로
  - 통역대학 테마는 그레이 · 글자색도 Figma 값으로 바꿈 (`ink` #212121, `ink-secondary` · `ink-muted` #646464, `ink-faint` #a9a9a9, `hairline` #dddddd, `hairline-strong` #bababa, `canvas-soft` #f4f4f4)
  - 틴트 · 장식색(`tint-*`, `deco-*`)을 새 팔레트로
- `interp-secondary` 계열은 이제 통역스쿨 전용
- 미리보기 Neutrals 패널이 현재 테마의 값을 보여 줌
- 미리보기 Colors의 'Brand · 공식 컬러가이드'를 Theme roles와 같은 스와치 카드(색 · 이름 · hex · 용도)로 바꿈. 칩 글자는 그 배경에 쓰는 글자색
- 미리보기 스와치 칩 글자를 16px로 키움 (스카이 블루 위 흰 글자 16px 이상 규칙에 맞춤)

### Removed
- `college-primary-light` (`--itc-college-primary-light`) — 새 팔레트에 밝은 톤이 없어 삭제. 히어로 배경은 `college-primary`를 씀

## [1.1.0] - 2026-12-08

### Added
- `assets/icons/`: Figma 'Icon_component'의 ITC 아이콘 39종 (24px, `currentColor`). `DESIGN-ITC.md`에 `icons:` 목록과 용도 · 크기 · 색 규칙, 미리보기에 아이콘 목록(누르면 SVG 복사)
- `css/itc-fonts.css`: KoPub 돋움 · Gmarket Sans 불러오기 (jsDelivr, 커밋 고정). 합본 `itc.css`에도 포함
- Gmarket Sans 포스터 제목 스타일 `.t-poster-1` · `.t-poster-2` · `.t-poster-label`, `--itc-font-display` — 포스터 · 배너 · SNS 이미지의 큰 제목 전용
- 커리큘럼 단계색 `stage-beginner|pre|inter|advanced` (+ `-ink`, `-tint`)와 과정색 `program-junior|speaking|biz|college`
- 커리큘럼 맵 컴포넌트 `.cm-*` (과정 카드, 과정 탭, 레벨 그래프, 단계 머리, 성취 목표, 수업 흐름 카드) — itcenglish.com 스피킹 커리큘럼 맵을 가이드에 맞춰 정리
- 미리보기: 'Sample · 커리큘럼 맵' 샘플, 파란 배경 위 글자 예시, 커리큘럼 색, Gmarket Sans 포스터 예시, 로고 파일 4종 · 심볼 단독 사용 6가지(파비콘, 앱 아이콘, SNS 프로필, AI 아바타, 좁은 헤더, 파란 배경) · 크기 · 로고 Don'ts
- `DESIGN-ITC.md`: '심볼 단독 사용' 규칙 (쓰는 곳 · 크기 · 배경)
- 대표 캐릭터 덕구 · ITC 선생님 가이드 (`DESIGN-ITC.md` Characters, `assets/characters/`) — 디자인팀
- `DESIGN-ITC.md`: 푸터 사업자 표기 규칙 — 본사 `(주)아이티씨교육` / 지점(개인사업자) `ITC영어 XX점`, 운영 주체를 모르면 먼저 묻고 사업자 정보는 지어내지 않음 (`business:` 토큰 추가)
- `MAINTAINING.md`: 디자인팀용 저장소 관리 가이드 (README에 있던 폴더 구조 · 개발 · 수정 · 배포 흐름 · 웹 프로젝트 CSS 적용 · 최초 설정을 옮김)

### Changed
- README를 지점장용으로 재구성: 저장소 주소를 붙여넣어 쓰는 요청 문장 틀, 디자인 요청 예시 3개(공개수업 초대 페이지, 배너, 사용 중인 프로젝트에 적용), 브랜드 고르기, AI 에이전트 작업 지침
- 브랜드 선택 규칙 명확화: 기본은 ITC영어, ITC통역스쿨 · ITC통역대학 테마는 요청에 브랜드 이름이 있을 때만 적용 (README · `SKILL.md` · `DESIGN-ITC.md`)
- README · `SKILL.md` 작업 지침에 운영 주체(본사 / 지점) 확인 단계 추가
- zip 안내문(`scripts/bundle-readme.md`)을 README와 맞춤: "디자인해줘" 요청 예시, 사용 중인 프로젝트에 적용, 브랜드 · 푸터 안내
- 미리보기 샘플 푸터의 상호를 `(주)ITC`에서 `(주)아이티씨교육`(본사 예시)으로 수정
- 미리보기 샘플 문구의 수업 정원을 6명에서 4명으로 수정
- **기본 글꼴을 Pretendard에서 KoPub 돋움으로 변경.** KoPub 돋움은 300 · 500 · 700 세 굵기라 본문 500, 제목 · 버튼 · 강조 700으로 맞춤 (기존 600 · 800 → 700)
- **통역 브랜드 테마 선택을 더 엄격하게**: '통역스쿨 브랜드' · '통역대학 브랜드'처럼 '브랜드'라는 말이 있을 때만 적용. 'ITC 통역스쿨' · 'ITC 통역대학'은 ITC영어 안의 과정 이름이기도 하므로 이름만 있으면 ITC영어 (README · `SKILL.md` · `DESIGN-ITC.md` · zip 안내문)
- 미리보기에서 통역스쿨 · 통역대학 테마 전환 버튼을 없애고 ITC영어만 표시. 내부 확인용으로 `?brand=school` · `?brand=college` 주소는 남김
- **파란 배경 위 글자는 흰색이 기본**: 명도 대비 계산에서 검정이 조금 높게 나와도 파란 면에 검정 글자를 쓰지 않도록 기준 정리 (#0068c4 · #0077d9 · #0182ea · #0873ff는 모든 글자 흰색, #00aaff는 16px 이상만 흰색). 오렌지 · 노랑 위는 그대로 진한 글자
- 미리보기 아이콘을 ITC 아이콘으로 교체 (세트에 없는 모양만 Lucide 유지)
- `svg.i` 안의 면 아이콘에는 선을 긋지 않도록 수정 (인라인으로 넣어도 굵어지지 않음)

### Fixed
- `package.json` 버전을 `DESIGN-ITC.md`와 같은 1.1.0으로 맞춤. 버전이 달라 12월 3일 이후 GitHub Pages 배포가 모두 실패하고 있었음
- 미리보기 샘플 푸터 로고가 태블릿 · 모바일 폭에서 가로로 늘어나던 문제

## [1.0.0] - 2026-12-02

### Added
- `DESIGN-ITC.md`: ITC영어 · ITC통역스쿨 · ITC통역대학 웹 디자인 시스템 (컬러, Pretendard 타이포, 여백, 라운드, 그림자, 컴포넌트, 로고 사용 규칙)
- 브랜드 테마 3종 (`themes:` / `[data-brand="school|college"]`)
- `css/itc-tokens.css`, `css/itc-base.css`, `css/itc-components.css`
- 공식 로고 PNG 9종, 컬러가이드 원본
- 미리보기 사이트 (토큰 · 컴포넌트 · 반응형 샘플 랜딩, 브랜드 전환)
- `SKILL.md`: Claude 스킬 등록용
- GitHub Pages 자동 배포, 태그 릴리스 시 zip 첨부
