---
name: itc-design-guide
description: ITC영어·ITC통역스쿨·ITC통역대학 브랜드의 웹페이지, 랜딩, UI 화면, 배너를 디자인하거나 코딩할 때 사용. 컬러·Pretendard 타이포·여백·컴포넌트 규칙, CSS 토큰, 공식 로고 PNG를 제공한다.
---

# ITC Design Guide

ITC 브랜드 패밀리의 웹 디자인 작업(페이지, 랜딩, 대시보드, 컴포넌트, 배너, 목업)을 할 때 따르는 규칙.

## 사용 순서

1. **`DESIGN-ITC.md`를 먼저 끝까지 읽는다.** 프론트매터의 토큰(colors, themes, typography, spacing, rounded, shadows, components)이 기준값이고, 본문은 사용 규칙이다.
2. **브랜드를 정한다.** 기본은 항상 ITC영어 테마. 통역스쿨/통역대학 테마는 사용자가 요청에 그 브랜드 이름(ITC통역스쿨 · ITC통역대학)을 직접 적었을 때만 `themes:`의 해당 테마 토큰으로 교체한다. '통역', '번역' 같은 주제어만으로 브랜드를 바꾸지 않는다. 세 브랜드 색을 한 화면에 섞지 않는다.
3. **로고는 `assets/logos/`의 PNG만 쓴다.** 밝은 배경은 기본, 브랜드 컬러·어두운 배경은 `_white` 버전. 파비콘·아바타는 `itc-english_symbol.png`. 로고를 새로 그리거나 색을 바꾸지 않는다.
4. **코드로 구현할 때**는 `css/itc-tokens.css`, `css/itc-base.css`, `css/itc-components.css`를 그대로 쓰고 `--itc-*` 변수만 참조한다. 통역 브랜드는 `<html data-brand="school">` / `"college"`.
5. **푸터 사업자 정보는 운영 주체에 맞춘다.** 본사 사이트는 `(주)아이티씨교육`, 지점(개인사업자) 사이트는 `ITC영어 XX점`과 지점 사업자 정보. 어느 쪽인지 모르면 푸터를 만들기 전에 묻고, 모르는 값은 지어내지 말고 `[대표자명]` 같은 빈칸으로 둔다. (`DESIGN-ITC.md`의 `footer` 규칙)
6. 결과물이 어떻게 보여야 하는지는 `preview.html`(토큰 · 컴포넌트 · 샘플 랜딩)을 참고한다.
7. 완성 전 `Do's and Don'ts`와 대비 규칙(오렌지·스카이 블루 위 흰 글자 금지)을 점검한다.

## 파일

```
DESIGN-ITC.md                 디자인 시스템 본문 (토큰 + 규칙)
preview.html                  미리보기 (단독 실행, 로고·CSS 내장)
css/itc-tokens.css            CSS 변수 + 브랜드 테마
css/itc-base.css              본문 기본값 + 타이포 유틸리티
css/itc-components.css        컴포넌트
assets/color-guide.jpg        공식 컬러가이드 원본
assets/logos/
  itc-english_logo_horizontal.png         ITC영어 가로형 (기본)
  itc-english_logo_slogan.png             ITC영어 + 슬로건 '입이 기억하는'
  itc-english_logo_vertical.png           ITC영어 세로형
  itc-english_logo_white.png              ITC영어 화이트 워드마크
  itc-english_symbol.png                  ITC영어 심볼 단독
  itc-interpretation-school_logo.png      ITC통역스쿨 기본
  itc-interpretation-school_logo_white.png
  itc-interpretation-college_logo.png     ITC통역대학 기본
  itc-interpretation-college_logo_white.png
```
