# ITC Design Guide v{{VERSION}}

웹 디자인 작업 시 이 폴더를 통째로 첨부하거나, 스킬로 등록해서 사용합니다.

## 사용 방법

**A. 대화에 첨부**: `DESIGN-ITC.md` + `assets/logos/` PNG를 함께 첨부하고
"DESIGN-ITC.md 가이드대로 ○○ 페이지 만들어줘"라고 요청합니다.

**B. 스킬로 등록**: 이 zip을 그대로 Claude 설정의 Skills에 업로드하면,
ITC 관련 웹디자인 요청 시 자동으로 가이드와 로고를 참조합니다.

**C. 코드에 적용**: `css/` 폴더의 파일을 프로젝트에 넣거나 배포 사이트의 번들을 불러옵니다.

```html
<link rel="stylesheet" href="https://itcenglish-org.github.io/itc-design-guide/css/itc.css">
```

**D. 미리보기**: `preview.html`을 브라우저로 열면 토큰, 컴포넌트, 샘플 랜딩을 브랜드별로 볼 수 있습니다.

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
