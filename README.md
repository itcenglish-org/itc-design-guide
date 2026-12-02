# ITC Design Guide

ITC영어 · ITC통역스쿨 · ITC통역대학 브랜드의 **웹 디자인 가이드**입니다.
디자인 규칙 문서(`DESIGN-ITC.md`), CSS 토큰, 공식 로고, 미리보기 사이트를 한곳에서 버전 관리합니다.

- **저장소 주소**: `https://github.com/itcenglish-org/itc-design-guide` ← 에이전트에 이 주소를 붙여넣으세요
- **미리보기**: https://itcenglish-org.github.io/itc-design-guide/
- **최신 zip**: https://itcenglish-org.github.io/itc-design-guide/downloads/itc-design-guide.zip
- **버전별 zip**: [Releases](https://github.com/itcenglish-org/itc-design-guide/releases)

## 빠른 시작 — 에이전트에 주소 붙여넣기

Claude Code, Cursor, Codex, Claude(웹 검색 켠 채팅) 같은 AI 에이전트에 아래 문장을 복사해 붙여넣고 `○○` 부분만 바꾸세요.
에이전트가 이 README의 [에이전트 작업 지침](#에이전트-작업-지침)을 읽고 가이드 문서 · CSS · 로고를 알아서 가져와 작업합니다.

**새 페이지 · 화면 만들기**
```text
https://github.com/itcenglish-org/itc-design-guide 의 ITC 디자인 가이드대로 ○○ 랜딩 페이지를 만들어줘.
```

**통역스쿨 · 통역대학 브랜드**
```text
https://github.com/itcenglish-org/itc-design-guide 의 ITC 디자인 가이드대로 ITC통역스쿨 ○○ 페이지를 만들어줘.
```

**지금 작업 중인 프로젝트에 적용**
```text
https://github.com/itcenglish-org/itc-design-guide 의 ITC 디자인 가이드를 이 프로젝트에 적용해줘. CSS와 로고를 프로젝트에 넣고 ○○ 화면을 가이드에 맞게 고쳐줘.
```

**검수만 받기**
```text
https://github.com/itcenglish-org/itc-design-guide 의 ITC 디자인 가이드 기준으로 ○○ 화면을 검수하고 어긋난 부분을 알려줘.
```

**버전 고정**: 주소 뒤에 `/tree/v1.0.0`처럼 태그를 붙이면 그 버전 기준으로 작업합니다. (태그 목록: [Releases](https://github.com/itcenglish-org/itc-design-guide/releases))
```text
https://github.com/itcenglish-org/itc-design-guide/tree/v1.0.0 의 ITC 디자인 가이드대로 ○○ 페이지를 만들어줘.
```

> 인터넷에 접속하지 못하는 도구라면 아래 [다른 사용 방법](#다른-사용-방법)처럼 zip을 받아 첨부하세요.

## 에이전트 작업 지침

> 이 절은 **AI 에이전트가 읽는 부분**입니다. 사용자가 이 저장소 주소와 함께 ITC 브랜드 페이지 · 화면 · 컴포넌트 제작, 적용, 검수를 요청하면 아래 순서대로 진행한다.

### 1. 가이드 원문 받기

GitHub 페이지 요약만 보고 작업하지 않는다. **`DESIGN-ITC.md` 원문을 직접 받아 끝까지 읽는다.** 프론트매터의 토큰(colors, themes, typography, spacing, rounded, shadows, components)이 기준값이고, 본문은 사용 규칙이다.

| 기준 | 파일 주소 앞부분 |
|---|---|
| 최신 (기본) | `https://raw.githubusercontent.com/itcenglish-org/itc-design-guide/main/` |
| 버전 고정 (사용자가 `/tree/vX.Y.Z` 주소를 준 경우) | `https://raw.githubusercontent.com/itcenglish-org/itc-design-guide/vX.Y.Z/` |

| 파일 | 내용 |
|---|---|
| `DESIGN-ITC.md` | **필수.** 토큰 + 규칙 전체 |
| `css/itc-tokens.css` | CSS 변수(`--itc-*`) + 브랜드 테마 |
| `css/itc-base.css` | 본문 기본값 · 타이포 유틸리티(`.t-*`) |
| `css/itc-components.css` | 버튼 · 배지 · 입력 · 카드 · 말풍선 등 |
| `assets/logos/*.png` | 공식 로고 9종 — 파일명과 용도는 `DESIGN-ITC.md`의 `logos:` 참고 |

셸을 쓸 수 있으면 임시 폴더에 통째로 받는 편이 간단하다. 사용자 프로젝트 안에 clone하지 말고, 필요한 파일만 복사한다.

```bash
git clone --depth 1 https://github.com/itcenglish-org/itc-design-guide.git <임시 폴더>
git clone --depth 1 --branch vX.Y.Z https://github.com/itcenglish-org/itc-design-guide.git <임시 폴더>   # 버전 고정
```

### 2. 브랜드 정하기

- 브랜드 언급이 없으면 **ITC영어**(기본 테마).
- ITC통역스쿨은 `<html data-brand="school">`, ITC통역대학은 `<html data-brand="college">`. 디자인만 할 때는 `DESIGN-ITC.md` `themes:`의 해당 토큰으로 바꿔 쓴다.
- 세 브랜드 색을 한 화면에 섞지 않는다.

### 3. 구현

- **사용자 프로젝트에 넣을 때**: `css/` 3개 파일과 필요한 로고 PNG를 프로젝트의 정적 파일 폴더(예: `public/itc/`)에 복사해 불러온다. 색 · 여백 · 라운드는 hex나 px를 직접 쓰지 않고 `--itc-*` 변수와 컴포넌트 클래스로 쓴다. Tailwind 등 다른 스타일 체계가 있으면 그 설정에 `var(--itc-*)`를 연결한다.
- **단일 HTML 시안 · 프로토타입**: 복사 대신 아래 주소를 바로 써도 된다. (항상 `main` 최신본이므로 버전 고정 요청이면 1번의 태그 주소 파일을 쓴다)
  - 합본 CSS: `https://itcenglish-org.github.io/itc-design-guide/css/itc.css`
  - 로고: `https://itcenglish-org.github.io/itc-design-guide/assets/logos/<파일명>.png`
- 폰트는 Pretendard를 불러온다. (아래 [웹 프로젝트에 CSS 적용](#웹-프로젝트에-css-적용)의 `<link>` 참고)
- 로고는 `assets/logos/`의 PNG만 쓴다. 밝은 배경은 기본, 브랜드 컬러 · 어두운 배경은 `_white` 버전, 파비콘 · 아바타는 `itc-english_symbol.png`. 로고를 새로 그리거나 색을 바꾸지 않는다.

### 4. 마무리 점검

- `DESIGN-ITC.md`의 Do's and Don'ts를 하나씩 확인한다.
- 오렌지 · 스카이 블루 배경 위에는 흰 글자를 쓰지 않는다. (대비 규칙)
- 결과물이 어떻게 보여야 하는지는 미리보기 사이트(토큰 · 컴포넌트 · 샘플 랜딩)와 비교한다: https://itcenglish-org.github.io/itc-design-guide/
- 사용자에게 적용한 브랜드와 가이드 버전(`main` 또는 태그)을 알려준다.

## 다른 사용 방법

### Claude 채팅에 첨부 / 스킬 등록
[Releases](https://github.com/itcenglish-org/itc-design-guide/releases)에서 `itc-design-guide-vX.Y.Z.zip`을 받아

- 대화에 `DESIGN-ITC.md` + 로고 PNG를 첨부하고 "DESIGN-ITC.md 가이드대로 만들어줘"라고 요청하거나
- zip을 그대로 Claude **Skills**에 업로드하면 ITC 웹디자인 요청 시 자동으로 참조합니다.

### 웹 프로젝트에 CSS 적용

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://itcenglish-org.github.io/itc-design-guide/css/itc.css">
```

```html
<html lang="ko">                         <!-- ITC영어 (기본) -->
<html lang="ko" data-brand="school">     <!-- ITC통역스쿨 -->
<html lang="ko" data-brand="college">    <!-- ITC통역대학 -->

<button class="btn btn-primary">수강 신청하기</button>
<button class="btn btn-accent">무료 레벨테스트 받기</button>
```

> 배포 사이트의 `css/itc.css`는 항상 `main` 최신본입니다. 운영 서비스에서 버전을 고정하려면 Release zip의 `css/` 파일을 프로젝트에 복사하거나 R2/CDN에 버전 경로로 올려 사용하세요.

## 폴더 구조

```
DESIGN-ITC.md            디자인 시스템 본문 — 모든 값의 기준 (Source of truth)
SKILL.md                 Claude 스킬 진입 파일
css/
  itc-tokens.css         CSS 변수(--itc-*) + 브랜드 테마
  itc-base.css           본문 기본값 · 타이포 유틸리티(.t-*)
  itc-components.css     버튼 · 배지 · 입력 · 카드 · 말풍선 등
assets/
  logos/*.png            공식 로고 9종
  color-guide.jpg        공식 컬러가이드 원본
site/
  index.html             미리보기 페이지 소스
  preview.css            미리보기 전용 스타일
scripts/
  build.mjs              빌드 (사이트 · 단독 preview.html · zip)
  serve.mjs              로컬 미리보기 서버
.github/workflows/
  pages.yml              main push → GitHub Pages 배포 (PR은 빌드 검사만)
  release.yml            v*.*.* 태그 push → GitHub Release + zip 첨부
```

## 개발

Node 18 이상만 있으면 됩니다 (외부 패키지 없음).

```bash
npm run dev      # 빌드 후 http://localhost:4173 에서 미리보기
npm run build    # dist/site, dist/bundle, dist/itc-design-guide-vX.Y.Z.zip 생성
```

빌드는 다음을 검사하고 실패 시 멈춥니다.
- `package.json`과 `DESIGN-ITC.md` 프론트매터의 `version`이 같은지
- `DESIGN-ITC.md`의 `colors:` 값이 모두 `css/itc-tokens.css`에 있는지

## 수정 · 배포 흐름

1. 브랜치를 만들어 수정합니다. 색이나 값을 바꾸면 **`DESIGN-ITC.md`와 `css/itc-tokens.css`를 함께** 수정합니다.
2. `CHANGELOG.md`의 `[Unreleased]`에 변경 내용을 적고 PR을 올립니다. (PR마다 빌드 검사가 돌아갑니다)
3. `main`에 머지되면 미리보기 사이트가 자동으로 갱신됩니다.
4. 버전을 내보낼 때:
   ```bash
   # package.json, DESIGN-ITC.md 의 version 을 올리고
   # CHANGELOG.md 의 [Unreleased] 를 [X.Y.Z] - 날짜 로 바꾼 뒤
   git commit -am "release: vX.Y.Z"
   git tag vX.Y.Z
   git push origin main --tags
   ```
   태그가 올라가면 Release가 만들어지고 zip이 첨부됩니다.

버전 규칙은 [CHANGELOG.md](CHANGELOG.md) 상단을 참고하세요.

## 최초 설정 (관리자 1회)

- **Settings → Pages → Build and deployment → Source: GitHub Actions** 선택
- 저장소가 Private이면 GitHub Pages는 조직이 유료 플랜(Team/Enterprise)일 때만 사용할 수 있습니다. Pages 사이트 자체는 공개 URL로 열립니다.
