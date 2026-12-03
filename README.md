# ITC Design Guide

**ITC영어** 브랜드의 **웹 디자인 가이드**입니다. ITC통역스쿨 · ITC통역대학 테마도 들어 있지만 요청할 때만 적용됩니다.
AI 에이전트에 이 저장소 주소와 만들고 싶은 내용을 함께 보내면 ITC 색 · 글꼴 · 로고 규칙에 맞춘 웹 페이지를 만들어 줍니다.
디자인 규칙 문서(`DESIGN-ITC.md`), CSS 토큰, 공식 로고, 미리보기 사이트를 한곳에서 버전 관리합니다.

- **저장소 주소**: `https://github.com/itcenglish-org/itc-design-guide` ← 에이전트에 이 주소를 붙여넣으세요
- **미리보기**: https://itcenglish-org.github.io/itc-design-guide/
- **최신 zip**: https://itcenglish-org.github.io/itc-design-guide/downloads/itc-design-guide.zip
- **버전별 zip**: [Releases](https://github.com/itcenglish-org/itc-design-guide/releases)

## 빠른 시작 — 에이전트에 요청하기

Claude(웹 검색 켠 채팅), Claude Code, Cursor, Codex 같은 AI 에이전트 대화창에 **저장소 주소 + 만들 것 + 들어갈 내용**을 한 번에 적어 보내세요.
에이전트가 이 README의 [에이전트 작업 지침](#에이전트-작업-지침)을 읽고 가이드 문서 · CSS · 로고를 알아서 가져와 작업합니다.

> 처음이라면 아래 [상황별 요청 예시](#상황별-요청-예시) 중 하나를 복사해 날짜 · 장소 · 연락처만 바꿔 보내 보세요.
> [에이전트 작업 지침](#에이전트-작업-지침)부터는 AI가 읽는 부분이라 직접 읽지 않아도 됩니다.

### 요청 문장 기본 틀

```text
https://github.com/itcenglish-org/itc-design-guide 의 ITC 디자인 가이드대로
[만들 것] 만들어줘.
[날짜 · 시간 · 장소 · 신청 방법 같은 실제 내용]
```

만들 것만 짧게 적으면 에이전트가 날짜 · 장소 · 문구를 짐작해서 채운 시안이 나옵니다. **실제로 들어갈 내용을 문장에 함께 적어 주세요.**

짧게만 쓴 요청 — 내용은 에이전트가 짐작해서 채웁니다.
```text
https://github.com/itcenglish-org/itc-design-guide 의 ITC 디자인 가이드대로
XX 랜딩 페이지를 만들어줘.
```

구체적으로 쓴 요청 — 실제 일정과 장소가 그대로 들어갑니다.
```text
https://github.com/itcenglish-org/itc-design-guide 의 ITC 디자인 가이드대로
공개수업 초대 페이지 만들어줘.
일정은 2027년 1월 1일 오후 2시이고, 장소는 ITC영어 XX점이야.
```

### 상황별 요청 예시

예시의 날짜 · 장소 · 연락처는 실제 내용으로 바꿔 쓰세요. `XX점`은 지점 이름 자리이고, `02-000-0000`은 전화번호 자리입니다.
예시 상자 오른쪽 위의 복사 버튼으로 복사해, 줄바꿈이 들어간 그대로 붙여넣으면 됩니다.

**공개수업 · 설명회 초대 페이지**
```text
https://github.com/itcenglish-org/itc-design-guide 의 ITC 디자인 가이드대로
공개수업 초대 페이지 만들어줘.
일정은 2027년 1월 1일(금) 오후 2시이고, 장소는 ITC영어 XX점이야.
수업 시간은 50분이고, 참석 신청은 전화(02-000-0000)로 받아.
```

**수강생 모집 · 개강 안내**
```text
https://github.com/itcenglish-org/itc-design-guide 의 ITC 디자인 가이드대로
직장인 영어회화반 모집 페이지 만들어줘.
2027년 3월 2일(화) 개강이고, 수업은 매주 화 · 목 저녁 7시 30분부터 50분이야.
정원은 선착순 8명이고, 장소는 ITC영어 XX점이야.
상담 신청은 전화(02-000-0000)로 받아.
```

**이벤트 페이지**
```text
https://github.com/itcenglish-org/itc-design-guide 의 ITC 디자인 가이드대로
무료 레벨테스트 이벤트 페이지 만들어줘.
기간은 2027년 2월 1일부터 2월 28일까지야.
레벨테스트를 받은 분께는 상담 후 맞춤 학습 계획을 드려.
신청 버튼은 카카오톡 채널로 연결할 건데, 링크는 아직 없으니 빈칸으로 둬줘.
```

**공지 · 안내문**
```text
https://github.com/itcenglish-org/itc-design-guide 의 ITC 디자인 가이드대로
여름 휴원 안내 공지 페이지 만들어줘.
휴원 기간은 2027년 8월 2일(월)부터 8월 6일(금)까지야.
8월 9일(월)부터 정상 수업해.
휴원 기간 문의는 카카오톡 채널로 받는다고 적어줘.
```

**상담 신청서 (입력 폼)**
```text
https://github.com/itcenglish-org/itc-design-guide 의 ITC 디자인 가이드대로
무료 상담 신청 페이지 만들어줘.
이름, 연락처, 희망 상담 시간대(오전 · 오후 · 저녁), 문의 내용을 입력받고
맨 아래에 '상담 신청하기' 버튼을 달아줘.
```
> 만든 페이지만으로는 신청 내용이 어디에도 저장되지 않습니다. 실제로 신청을 받으려면 구글 폼 · 네이버 폼 주소를 알려 주고 버튼을 그 주소로 연결해 달라고 하거나, 홈페이지 담당자와 상의하세요.

**홈페이지 배너**
```text
https://github.com/itcenglish-org/itc-design-guide 의 ITC 디자인 가이드대로
홈페이지 메인 배너 만들어줘.
큰 문구는 '입이 기억하는 영어', 작은 문구는 '3월 신규반 모집 중'이야.
'무료 레벨테스트 받기' 버튼을 넣어줘.
```

**이미 만든 페이지 검수 받기** (HTML 파일을 첨부하고)
```text
https://github.com/itcenglish-org/itc-design-guide 의 ITC 디자인 가이드 기준으로
첨부한 페이지를 검수하고, 가이드와 어긋난 부분을 고쳐줘.
```

### 요청에 넣으면 좋은 내용

| 항목 | 예 |
|---|---|
| 만들 것 | 초대 페이지, 모집 안내, 이벤트 페이지, 공지, 상담 신청서, 배너 |
| 날짜 · 시간 | 2027년 1월 1일(금) 오후 2시 / 매주 화 · 목 저녁 7시 30분 |
| 장소 | ITC영어 XX점, 주소, 오시는 길(가까운 역 · 주차) |
| 대상 · 정원 | 직장인, 선착순 8명 |
| 신청 · 문의 방법 | 전화번호, 카카오톡 채널, 신청 폼(구글 폼 등) 주소 |
| 운영 주체 (푸터) | 본사 페이지인지 XX점 페이지인지. 지점이면 대표자 · 사업자등록번호 · 주소 · 전화번호 |
| 브랜드 | 적지 않으면 ITC영어. 통역스쿨 · 통역대학은 [브랜드 고르기](#브랜드-고르기) 참고 |

- 아직 정해지지 않은 내용은 "빈칸으로 둬줘"라고 적으면 됩니다.
- 페이지 맨 아래(푸터)에는 사업자 정보가 들어갑니다. 본사 페이지인지 지점 페이지인지 적지 않으면 에이전트가 먼저 물어보고, 모르는 사업자 정보는 지어내지 않고 빈칸으로 남겨 알려줍니다.

### 결과 고치기

같은 대화창에서 이어서 말하면 됩니다. 처음부터 다시 요청할 필요가 없습니다.

```text
날짜를 2027년 1월 8일로 바꿔줘.
신청 버튼 문구를 '공개수업 신청하기'로 바꿔줘.
오시는 길에 'XX역 3번 출구에서 걸어서 5분'을 추가해줘.
휴대폰 화면에서도 잘 보이는지 확인해줘.
```

### 브랜드 고르기

**대부분은 브랜드를 적지 않아도 됩니다.** 브랜드 이름이 없으면 항상 **ITC영어**로 만듭니다.
ITC통역스쿨 · ITC통역대학 브랜드는 **그 브랜드 이름으로 내보내는 페이지일 때만** 요청 문장에 브랜드 이름을 직접 적어 요청하세요.

| 브랜드 | 언제 쓰나 | 요청에 적을 말 | 생김새 |
|---|---|---|---|
| **ITC영어** (기본) | 본사 · 지점의 모든 페이지 | 적지 않아도 됨 | 블루, 웃는 말풍선 로고, 둥근 알약형 버튼 |
| **ITC통역스쿨** | ITC통역스쿨 이름으로 내보낼 때만 | `ITC통역스쿨 브랜드로` | 틸(청록), 방패형 엠블럼 로고, 단정한 사각 버튼 |
| **ITC통역대학** | ITC통역대학 이름으로 내보낼 때만 | `ITC통역대학 브랜드로` | 버건디(자주), 방패형 엠블럼 로고, 단정한 사각 버튼 |

- **내용이 통역 · 번역 관련이어도 브랜드 이름을 적지 않으면 ITC영어로 만듭니다.** 예: "통역 입문 특강 안내 페이지 만들어줘" → ITC영어
- 한 페이지에는 한 브랜드만 씁니다. 세 브랜드의 로고 · 색을 섞지 않습니다.
- 브랜드별 색과 로고는 [미리보기 사이트](https://itcenglish-org.github.io/itc-design-guide/)에서 브랜드를 바꿔 가며 볼 수 있습니다.

**ITC통역스쿨 브랜드로 만들 때**
```text
https://github.com/itcenglish-org/itc-design-guide 의 ITC 디자인 가이드대로
ITC통역스쿨 브랜드로 통역 과정 설명회 안내 페이지 만들어줘.
일정은 2027년 2월 20일(토) 오후 3시이고, 장소는 XX 세미나실이야.
```

**ITC통역대학 브랜드로 만들 때**
```text
https://github.com/itcenglish-org/itc-design-guide 의 ITC 디자인 가이드대로
ITC통역대학 브랜드로 특강 안내 페이지 만들어줘.
일정은 2027년 3월 6일(토) 오전 10시이고, 주제는 '실전 순차통역 연습'이야.
```

### 개발자용 요청

**지금 작업 중인 프로젝트에 적용**
```text
https://github.com/itcenglish-org/itc-design-guide 의 ITC 디자인 가이드를
이 프로젝트에 적용해줘.
CSS와 로고를 프로젝트에 넣고 XX 화면을 가이드에 맞게 고쳐줘.
```

**버전 고정**: 주소 뒤에 `/tree/v1.0.0`처럼 태그를 붙이면 그 버전 기준으로 작업합니다. (태그 목록: [Releases](https://github.com/itcenglish-org/itc-design-guide/releases))
```text
https://github.com/itcenglish-org/itc-design-guide/tree/v1.0.0 의 ITC 디자인 가이드대로
XX 페이지를 만들어줘.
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

### 2. 브랜드 정하기 — 기본은 ITC영어

- **기본은 항상 ITC영어**(기본 테마, `data-brand` 없음).
- ITC통역스쿨 · ITC통역대학 테마는 **사용자가 요청 문장에 그 브랜드 이름(ITC통역스쿨 / ITC통역대학, 'ITC'를 뺀 통역스쿨 / 통역대학 포함)을 직접 적은 경우에만** 쓴다.
  - ITC통역스쿨은 `<html data-brand="school">`, ITC통역대학은 `<html data-brand="college">`. 디자인만 할 때는 `DESIGN-ITC.md` `themes:`의 해당 토큰으로 바꿔 쓴다.
- 내용으로 브랜드를 추측하지 않는다. '통역', '번역', '통번역' 같은 주제어나 "통역 쪽 페이지" 같은 표현만 있고 브랜드 이름이 없으면 ITC영어로 만든다.
- 브랜드 이름인지 애매하면 ITC영어로 만들고, 마무리 보고에서 통역스쿨 · 통역대학 브랜드로 바꿀 수 있다고 알려준다.
- 한 화면에는 한 브랜드만 쓴다. 통역 브랜드 페이지에 ITC영어 로고 · 블루 · 그린을, ITC영어 페이지에 통역 브랜드 로고 · 틸 · 버건디를 넣지 않는다. (로고는 브랜드 패밀리 소개 섹션만 예외 — `DESIGN-ITC.md` 로고 규칙 참고)

### 3. 운영 주체 확인 (푸터 사업자 정보)

- 본사 사이트는 `(주)아이티씨교육`, 지점(개인사업자) 사이트는 `ITC영어 XX점`과 그 지점의 사업자 정보를 쓴다. 지점에는 `(주)`를 붙이지 않는다.
- 요청에 본사인지 지점인지 없으면 **푸터를 만들기 전에 사용자에게 묻는다.** 지점이면 지점명과 대표자 · 사업자등록번호 · 주소 · 연락처도 묻는다.
- 사업자 정보를 지어내지 않는다. 모르는 값은 `[대표자명]` 같은 빈칸으로 두고 채워야 할 항목을 알려준다. 자세한 규칙은 `DESIGN-ITC.md`의 `footer`.

### 4. 구현

- **사용자 프로젝트에 넣을 때**: `css/` 3개 파일과 필요한 로고 PNG를 프로젝트의 정적 파일 폴더(예: `public/itc/`)에 복사해 불러온다. 색 · 여백 · 라운드는 hex나 px를 직접 쓰지 않고 `--itc-*` 변수와 컴포넌트 클래스로 쓴다. Tailwind 등 다른 스타일 체계가 있으면 그 설정에 `var(--itc-*)`를 연결한다.
- **단일 HTML 시안 · 프로토타입**: 복사 대신 아래 주소를 바로 써도 된다. (항상 `main` 최신본이므로 버전 고정 요청이면 1번의 태그 주소 파일을 쓴다)
  - 합본 CSS: `https://itcenglish-org.github.io/itc-design-guide/css/itc.css`
  - 로고: `https://itcenglish-org.github.io/itc-design-guide/assets/logos/<파일명>.png`
- 폰트는 Pretendard를 불러온다. (아래 [웹 프로젝트에 CSS 적용](#웹-프로젝트에-css-적용)의 `<link>` 참고)
- 로고는 `assets/logos/`의 PNG만 쓴다. 밝은 배경은 기본, 브랜드 컬러 · 어두운 배경은 `_white` 버전, 파비콘 · 아바타는 `itc-english_symbol.png`. 로고를 새로 그리거나 색을 바꾸지 않는다.

### 5. 마무리 점검

- `DESIGN-ITC.md`의 Do's and Don'ts를 하나씩 확인한다.
- 오렌지 · 스카이 블루 배경 위에는 흰 글자를 쓰지 않는다. (대비 규칙)
- 결과물이 어떻게 보여야 하는지는 미리보기 사이트(토큰 · 컴포넌트 · 샘플 랜딩)와 비교한다: https://itcenglish-org.github.io/itc-design-guide/
- 사용자에게 적용한 브랜드, 운영 주체(본사 / 지점), 가이드 버전(`main` 또는 태그)을 알려주고, 빈칸으로 둔 사업자 정보가 있으면 함께 알려준다.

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
