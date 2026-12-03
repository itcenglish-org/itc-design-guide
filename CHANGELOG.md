# Changelog

이 프로젝트는 [Semantic Versioning](https://semver.org/lang/ko/)을 따릅니다.

- **MAJOR**: 토큰 · 클래스 이름 변경/삭제, 브랜드 컬러 교체처럼 기존 사용처가 깨지는 변경
- **MINOR**: 새 토큰 · 컴포넌트 · 로고 추가 (기존 사용처는 그대로 동작)
- **PATCH**: 값 미세 조정, 문서 · 미리보기 수정, 오타

## [Unreleased]

### Added
- `DESIGN-ITC.md`: 푸터 사업자 표기 규칙 — 본사 `(주)아이티씨교육` / 지점(개인사업자) `ITC영어 XX점`, 운영 주체를 모르면 먼저 묻고 사업자 정보는 지어내지 않음 (`business:` 토큰 추가)
- `MAINTAINING.md`: 디자인팀용 저장소 관리 가이드 (README에 있던 폴더 구조 · 개발 · 수정 · 배포 흐름 · 웹 프로젝트 CSS 적용 · 최초 설정을 옮김)

### Changed
- README를 지점장용으로 재구성: 저장소 주소를 붙여넣어 쓰는 요청 문장 틀, 디자인 요청 예시 3개(공개수업 초대 페이지, 배너, 사용 중인 프로젝트에 적용), 브랜드 고르기, AI 에이전트 작업 지침
- 브랜드 선택 규칙 명확화: 기본은 ITC영어, ITC통역스쿨 · ITC통역대학 테마는 요청에 브랜드 이름이 있을 때만 적용 (README · `SKILL.md` · `DESIGN-ITC.md`)
- README · `SKILL.md` 작업 지침에 운영 주체(본사 / 지점) 확인 단계 추가
- zip 안내문(`scripts/bundle-readme.md`)을 README와 맞춤: "디자인해줘" 요청 예시, 사용 중인 프로젝트에 적용, 브랜드 · 푸터 안내
- 미리보기 샘플 푸터의 상호를 `(주)ITC`에서 `(주)아이티씨교육`(본사 예시)으로 수정
- 미리보기 샘플 문구의 수업 정원을 6명에서 4명으로 수정

## [1.0.0] - 2026-12-02

### Added
- `DESIGN-ITC.md`: ITC영어 · ITC통역스쿨 · ITC통역대학 웹 디자인 시스템 (컬러, Pretendard 타이포, 여백, 라운드, 그림자, 컴포넌트, 로고 사용 규칙)
- 브랜드 테마 3종 (`themes:` / `[data-brand="school|college"]`)
- `css/itc-tokens.css`, `css/itc-base.css`, `css/itc-components.css`
- 공식 로고 PNG 9종, 컬러가이드 원본
- 미리보기 사이트 (토큰 · 컴포넌트 · 반응형 샘플 랜딩, 브랜드 전환)
- `SKILL.md`: Claude 스킬 등록용
- GitHub Pages 자동 배포, 태그 릴리스 시 zip 첨부
