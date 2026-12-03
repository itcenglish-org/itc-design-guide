# ITC Design Guide v{{VERSION}}

**ITC영어** 브랜드의 웹 디자인 가이드입니다. 이 폴더를 대화에 첨부하거나 Claude 스킬로 등록해서 사용합니다.

## 사용 방법

**A. 대화에 첨부**: `DESIGN-ITC.md` + `assets/logos/` PNG를 함께 첨부하고 이렇게 요청합니다. `XX점`은 지점 이름 자리입니다.

```text
DESIGN-ITC.md 가이드대로 공개수업 초대 페이지를 디자인해줘.
일정은 2027년 1월 1일 오후 2시이고, 장소는 ITC영어 XX점이야.
```

**B. 스킬로 등록**: 이 zip을 그대로 Claude 설정의 Skills에 업로드하면,
ITC 관련 웹디자인 요청 시 자동으로 가이드와 로고를 참조합니다.

**C. 사용 중인 프로젝트에 적용**: 작업 중인 Claude나 Codex 프로젝트 채팅창에서 이렇게 요청합니다.
여러 파일이 한꺼번에 바뀌니 시작 전에 홈페이지 폴더를 백업해 두세요.

```text
https://github.com/itcenglish-org/itc-design-guide 의 ITC 디자인 가이드에 맞춰
이 프로젝트의 디자인을 변경해줘.
```

**D. 미리보기**: `preview.html`을 브라우저로 열면 토큰, 컴포넌트, 샘플 랜딩을 브랜드별로 볼 수 있습니다.

## 요청할 때 알아 두기

- 브랜드를 적지 않으면 **ITC영어**로 디자인합니다. ITC통역스쿨 · ITC통역대학은 "ITC통역스쿨 브랜드로"처럼 브랜드 이름을 직접 적을 때만 적용됩니다.
- 페이지 맨 아래(푸터)에는 사업자 정보가 들어갑니다. 본사 페이지인지 지점 페이지인지 적어 주세요. 지점이면 대표자 · 사업자등록번호 · 주소 · 전화번호도 함께 적으면 좋습니다.

## 구성

| 파일 | 내용 |
|---|---|
| `DESIGN-ITC.md` | 컬러 · 타이포(Pretendard) · 여백 · 라운드 · 그림자 · 컴포넌트 · 로고 사용 규칙 |
| `SKILL.md` | 스킬 등록용 진입 파일 |
| `css/` | `itc-tokens.css` · `itc-base.css` · `itc-components.css` |
| `preview.html` | 단독 실행 미리보기 (CSS · 로고 내장) |
| `assets/logos/*.png` | 공식 로고 9종 (ITC영어 5 · 통역스쿨 2 · 통역대학 2) |
| `assets/color-guide.jpg` | 공식 컬러가이드 원본 |

원본 저장소: https://github.com/itcenglish-org/itc-design-guide
