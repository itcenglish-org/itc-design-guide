# Changelog

이 프로젝트는 [Semantic Versioning](https://semver.org/lang/ko/)을 따릅니다.

- **MAJOR**: 토큰 · 클래스 이름 변경/삭제, 브랜드 컬러 교체처럼 기존 사용처가 깨지는 변경
- **MINOR**: 새 토큰 · 컴포넌트 · 로고 추가 (기존 사용처는 그대로 동작)
- **PATCH**: 값 미세 조정, 문서 · 미리보기 수정, 오타

## [Unreleased]

### Changed
- README: AI 에이전트에 저장소 주소를 붙여넣어 쓰는 방법(복사용 요청 문장)과 에이전트 작업 지침 추가

## [1.0.0] - 2026-12-02

### Added
- `DESIGN-ITC.md`: ITC영어 · ITC통역스쿨 · ITC통역대학 웹 디자인 시스템 (컬러, Pretendard 타이포, 여백, 라운드, 그림자, 컴포넌트, 로고 사용 규칙)
- 브랜드 테마 3종 (`themes:` / `[data-brand="school|college"]`)
- `css/itc-tokens.css`, `css/itc-base.css`, `css/itc-components.css`
- 공식 로고 PNG 9종, 컬러가이드 원본
- 미리보기 사이트 (토큰 · 컴포넌트 · 반응형 샘플 랜딩, 브랜드 전환)
- `SKILL.md`: Claude 스킬 등록용
- GitHub Pages 자동 배포, 태그 릴리스 시 zip 첨부
