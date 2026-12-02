# ITC Design Guide

ITC영어 · ITC통역스쿨 · ITC통역대학 브랜드의 **웹 디자인 가이드**입니다.
디자인 규칙 문서(`DESIGN-ITC.md`), CSS 토큰, 공식 로고, 미리보기 사이트를 한곳에서 버전 관리합니다.

- **미리보기**: https://itcenglish-org.github.io/itc-design-guide/
- **최신 zip**: https://itcenglish-org.github.io/itc-design-guide/downloads/itc-design-guide.zip
- **버전별 zip**: [Releases](https://github.com/itcenglish-org/itc-design-guide/releases)

## 사용 방법

### 1. AI 작업에 첨부 / 스킬 등록
[Releases](https://github.com/itcenglish-org/itc-design-guide/releases)에서 `itc-design-guide-vX.Y.Z.zip`을 받아

- 대화에 `DESIGN-ITC.md` + 로고 PNG를 첨부하고 "DESIGN-ITC.md 가이드대로 만들어줘"라고 요청하거나
- zip을 그대로 Claude **Skills**에 업로드하면 ITC 웹디자인 요청 시 자동으로 참조합니다.

### 2. 웹 프로젝트에 CSS 적용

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
