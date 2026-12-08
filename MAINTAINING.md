# 저장소 관리 가이드

이 문서는 ITC Design Guide 저장소를 관리하는 **디자인팀용**입니다.
지점에서 가이드를 쓰는 방법은 [README](README.md)를 참고하세요.

## 폴더 구조

```
README.md                지점장용 사용 안내 + AI 에이전트 작업 지침
MAINTAINING.md           저장소 관리 가이드 (이 문서)
CHANGELOG.md             버전별 변경 기록
DESIGN-ITC.md            디자인 시스템 본문 — 모든 값의 기준 (Source of truth)
SKILL.md                 Claude 스킬 진입 파일
css/
  itc-fonts.css          글꼴 불러오기 (KoPub 돋움 · Gmarket Sans, jsDelivr 커밋 고정)
  itc-tokens.css         CSS 변수(--itc-*) + 브랜드 테마 + 커리큘럼 단계 · 과정색
  itc-base.css           본문 기본값 · 아이콘(svg.i) · 타이포 유틸리티(.t-*, .t-poster-*)
  itc-components.css     버튼 · 배지 · 입력 · 카드 · 말풍선 · 커리큘럼 맵(.cm-*) 등
assets/
  logos/*.png            공식 로고 9종
  icons/*.svg            ITC 아이콘 39종 (Figma Icon_component에서 내보냄, 24px · currentColor)
  characters/*.png       대표 캐릭터
  color-guide.jpg        공식 컬러가이드 원본
site/
  index.html             미리보기 페이지 소스 (아이콘은 빌드 때 assets/icons에서 채워 넣음)
  preview.css            미리보기 전용 스타일
scripts/
  build.mjs              빌드 (사이트 · 단독 preview.html · zip)
  serve.mjs              로컬 미리보기 서버
  bundle-readme.md       zip에 들어가는 안내문 (zip 안의 README.md)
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

빌드는 다음을 검사하고 실패 시 멈춥니다. 빌드가 실패하면 GitHub Pages 배포도 멈추고 미리보기 사이트가 갱신되지 않습니다.
- `package.json`과 `DESIGN-ITC.md` 프론트매터의 `version`이 같은지 — **버전을 올릴 때는 두 파일을 항상 함께** 바꿉니다
- `DESIGN-ITC.md`의 `colors:` 값이 모두 `css/itc-tokens.css`에 있는지

미리보기 사이트는 ITC영어 테마만 보여 줍니다. 통역스쿨 · 통역대학 테마를 확인할 때는 주소 뒤에 `?brand=school` 또는 `?brand=college`를 붙입니다.

아이콘을 추가 · 수정할 때는 Figma에서 24px SVG로 내보내 `assets/icons/<이름>.svg`에 넣고, 색은 `fill="currentColor"`로 바꿉니다. `DESIGN-ITC.md`의 `icons:` 목록과 Iconography 표도 함께 고칩니다.

## 수정 · 배포 흐름

1. 브랜치를 만들어 수정합니다. 함께 고쳐야 하는 파일이 있습니다.
   - 색이나 값을 바꾸면 **`DESIGN-ITC.md`와 `css/itc-tokens.css`를 함께** 수정합니다.
   - 브랜드 · 푸터 같은 작업 규칙을 바꾸면 **`DESIGN-ITC.md`, `SKILL.md`, README의 에이전트 작업 지침을 함께** 수정합니다.
   - 지점장용 사용 안내(요청 예시 등)를 바꾸면 **README와 `scripts/bundle-readme.md`를 함께** 수정합니다.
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

## 웹 프로젝트에 CSS 직접 적용 (웹 개발자용)

```html
<!-- itc.css = 글꼴(KoPub 돋움 · Gmarket Sans) + 토큰 + 기본값 + 컴포넌트 -->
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

## 글꼴

- 글꼴 파일은 저장소에 넣지 않고 `css/itc-fonts.css`에서 jsDelivr로 불러옵니다(fonts-archive 저장소, 커밋 고정). 원본 저장소가 바뀌어도 고정한 커밋의 파일은 그대로 내려옵니다.
- KoPub 돋움은 (사)한국출판인회의 무료 서체로 **수정 · 변형 · 판매가 금지**됩니다. Gmarket Sans는 G마켓 무료 서체로 수정 · 재배포가 가능합니다. 상업 이용 전에 KoPub 배포처(kopus.org)의 사용 조건을 확인해 두세요.
- 외부 CDN을 쓸 수 없는 환경(사내망, 오프라인 앱)에서만 원본 woff2 파일을 프로젝트에 직접 넣고 `@font-face`를 바꿔 씁니다. 이때 KoPub 파일은 서브셋 · 변환하지 않은 원본을 씁니다.

## 최초 설정 (관리자 1회)

- **Settings → Pages → Build and deployment → Source: GitHub Actions** 선택
- 저장소가 Private이면 GitHub Pages는 조직이 유료 플랜(Team/Enterprise)일 때만 사용할 수 있습니다. Pages 사이트 자체는 공개 URL로 열립니다.
