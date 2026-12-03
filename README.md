# ITC Design Guide

**ITC영어** 브랜드의 **웹 디자인 가이드**입니다. ITC통역스쿨 · ITC통역대학 테마도 들어 있지만 요청할 때만 적용됩니다.
AI 에이전트에 이 저장소 주소와 디자인할 내용을 함께 보내면 ITC 색 · 글꼴 · 로고 규칙에 맞춰 디자인해 줍니다.
디자인 규칙 문서(`DESIGN-ITC.md`), CSS 토큰, 공식 로고, 미리보기 사이트를 한곳에서 버전 관리합니다.

- **저장소 주소**: `https://github.com/itcenglish-org/itc-design-guide` ← 에이전트에 이 주소를 붙여넣으세요
- **미리보기**: https://itcenglish-org.github.io/itc-design-guide/
- **최신 zip**: https://itcenglish-org.github.io/itc-design-guide/downloads/itc-design-guide.zip
- **버전별 zip**: [Releases](https://github.com/itcenglish-org/itc-design-guide/releases)

## 빠른 시작 — 에이전트에 요청하기

Claude 같은 AI 에이전트(웹 검색을 켠 채팅) 대화창에 아래 예시를 복사해 붙여넣고, 날짜 · 장소 같은 문구만 바꿔 보내세요.
에이전트가 이 README의 [에이전트 작업 지침](#에이전트-작업-지침)을 읽고 가이드 문서 · CSS · 로고를 알아서 가져와 디자인합니다.

> 인터넷에 접속하지 못하는 도구라면 아래 [다른 사용 방법](#다른-사용-방법)처럼 zip을 받아 첨부하세요.

### 요청 문장 기본 틀

```text
https://github.com/itcenglish-org/itc-design-guide 의 ITC 디자인 가이드대로
[무엇]을 디자인해줘.
[페이지에 들어갈 문구]
```

- **무엇**: 초대 페이지, 이벤트 페이지, 공지, 배너 등
- **들어갈 문구**: 제목, 날짜 · 시간, 장소. 적을수록 원하는 시안에 가깝게 나오고, 적지 않으면 에이전트가 짐작해서 채웁니다.
- **페이지 맨 아래(푸터)의 사업자 정보**: 본사 페이지인지 지점 페이지인지 적어 주세요. 지점이면 대표자 · 사업자등록번호 · 주소 · 전화번호도 함께 적으면 좋습니다. 적지 않으면 에이전트가 먼저 물어보고, 모르는 정보는 지어내지 않고 빈칸으로 남깁니다.

### 요청 예시

예시 상자 오른쪽 위의 복사 버튼으로 복사해, 줄바꿈이 들어간 그대로 붙여넣으면 됩니다. `XX점`은 지점 이름 자리입니다.

**공개수업 초대 페이지 디자인하기**
```text
https://github.com/itcenglish-org/itc-design-guide 의 ITC 디자인 가이드대로
공개수업 초대 페이지를 디자인해줘.
일정은 2027년 1월 1일 오후 2시이고, 장소는 ITC영어 XX점이야.
```

**배너 디자인하기**
```text
https://github.com/itcenglish-org/itc-design-guide 의 ITC 디자인 가이드대로
홈페이지 메인 배너를 디자인해줘.
큰 문구는 '입이 기억하는 영어', 작은 문구는 '3월 신규반 모집 중'이야.
```

**사용 중인 프로젝트에 디자인 적용하기** (작업중인 클로드나 코덱스 프로젝트 채팅창에서)
```text
https://github.com/itcenglish-org/itc-design-guide 의 ITC 디자인 가이드에 맞춰
이 프로젝트의 디자인을 변경해줘.
```
> 여러 파일이 한꺼번에 바뀝니다. 시작 전에 홈페이지 폴더를 백업해 두세요.

### 브랜드 고르기

**대부분은 브랜드를 적지 않아도 됩니다.** 브랜드 이름이 없으면 항상 **ITC영어**로 디자인합니다.
ITC통역스쿨 · ITC통역대학 이름으로 내보내는 페이지일 때만 요청 문장에 브랜드 이름을 직접 적으세요.

| 브랜드 | 언제 쓰나 | 요청에 적을 말 | 생김새 |
|---|---|---|---|
| **ITC영어** (기본) | 본사 · 지점의 모든 페이지 | 적지 않아도 됨 | 블루, 웃는 말풍선 로고, 둥근 알약형 버튼 |
| **ITC통역스쿨** | ITC통역스쿨 이름으로 내보낼 때만 | `ITC통역스쿨 브랜드로` | 틸(청록), 방패형 엠블럼 로고, 단정한 사각 버튼 |
| **ITC통역대학** | ITC통역대학 이름으로 내보낼 때만 | `ITC통역대학 브랜드로` | 버건디(자주), 방패형 엠블럼 로고, 단정한 사각 버튼 |

- **내용이 통역 · 번역 관련이어도 브랜드 이름을 적지 않으면 ITC영어로 디자인합니다.** 예: "통역 입문 특강 안내 페이지를 디자인해줘" → ITC영어
- 한 페이지에는 한 브랜드만 씁니다. 세 브랜드의 로고 · 색을 섞지 않습니다.

**프롬프트 예시**
```text
https://github.com/itcenglish-org/itc-design-guide 의 ITC 디자인 가이드대로
ITC통역대학 브랜드로 설명회 안내 페이지를 디자인해줘.
```

## 에이전트 작업 지침

> 이 절은 **AI 에이전트가 읽는 부분**이라 직접 읽지 않아도 됩니다. 
>
> 사용자가 이 저장소 주소와 함께 ITC 브랜드 페이지 · 화면 · 컴포넌트 제작, 적용, 검수를 요청하면 아래 순서대로 진행한다.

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
- 폰트는 Pretendard를 불러온다: `https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css`
- 로고는 `assets/logos/`의 PNG만 쓴다. 밝은 배경은 기본, 브랜드 컬러 · 어두운 배경은 `_white` 버전, 파비콘 · 아바타는 `itc-english_symbol.png`. 로고를 새로 그리거나 색을 바꾸지 않는다.

### 5. 마무리 점검

- `DESIGN-ITC.md`의 Do's and Don'ts를 하나씩 확인한다.
- 오렌지 · 스카이 블루 배경 위에는 흰 글자를 쓰지 않는다. (대비 규칙)
- 결과물이 어떻게 보여야 하는지는 미리보기 사이트(토큰 · 컴포넌트 · 샘플 랜딩)와 비교한다: https://itcenglish-org.github.io/itc-design-guide/
- 사용자에게 적용한 브랜드, 운영 주체(본사 / 지점), 가이드 버전(`main` 또는 태그)을 알려주고, 빈칸으로 둔 사업자 정보가 있으면 함께 알려준다.

## 다른 사용 방법

[Releases](https://github.com/itcenglish-org/itc-design-guide/releases)에서 `itc-design-guide-vX.Y.Z.zip`을 받아

- Claude 대화에 `DESIGN-ITC.md` + 로고 PNG를 첨부하고 "DESIGN-ITC.md 가이드대로 디자인해줘"라고 요청하거나
- zip을 그대로 Claude **Skills**에 업로드하면 ITC 웹디자인 요청 시 자동으로 참조합니다.

---

가이드를 수정 · 배포하는 디자인팀은 [MAINTAINING.md](MAINTAINING.md)를 참고하세요.
