---
name: itc-design-guide
description: ITC영어(기본)·ITC통역스쿨·ITC통역대학 브랜드의 웹페이지, 랜딩, UI 화면, 배너, 포스터, 커리큘럼 안내를 디자인하거나 코딩할 때 사용. 컬러·KoPub 돋움 타이포(포스터 제목은 Gmarket Sans)·여백·컴포넌트 규칙, CSS 토큰, 공식 로고 PNG, ITC 아이콘 SVG를 제공한다.
---

# ITC Design Guide

ITC 브랜드 패밀리의 웹 디자인 작업(페이지, 랜딩, 대시보드, 컴포넌트, 배너, 포스터, 목업)을 할 때 따르는 규칙.

## 사용 순서

1. **`DESIGN-ITC.md`를 먼저 끝까지 읽는다.** 프론트매터의 토큰(colors, themes, typography, spacing, rounded, shadows, components, icons)이 기준값이고, 본문은 사용 규칙이다.
2. **브랜드를 정한다.** 기본은 항상 ITC영어 테마. 통역스쿨/통역대학 테마는 요청에 **'통역스쿨 브랜드' · '통역대학 브랜드'처럼 '브랜드'라는 말이 붙어 있을 때만** `themes:`의 해당 토큰으로 교체한다. 'ITC 통역스쿨' · 'ITC 통역대학'은 ITC영어 안의 과정 이름이기도 하므로 이름만 있으면 ITC영어로 만들고, 결과 보고에 "통역스쿨(통역대학) 브랜드로 바꾸려면 '통역스쿨 브랜드로'라고 요청해 주세요" 한 줄을 붙인다. '통역', '번역' 같은 주제어로도 바꾸지 않는다. 세 브랜드 색을 한 화면에 섞지 않는다.
3. **로고는 `assets/logos/`의 PNG만 쓴다.** 밝은 배경은 기본, 브랜드 컬러·어두운 배경은 `_white` 버전. 심볼만 쓰는 자리(파비콘, 앱 아이콘, SNS 프로필, AI 아바타, 좁은 헤더, 포스터 서명)는 `itc-english_symbol.png` — 파란 배경·사진 위에서는 흰 원 위에 올린다. 로고를 새로 그리거나 색을 바꾸지 않고, 심볼 옆에 글자를 붙여 새 로고를 만들지 않는다.
4. **코드로 구현할 때**는 `css/itc-fonts.css`, `css/itc-tokens.css`, `css/itc-base.css`, `css/itc-components.css`를 이 순서로 그대로 쓰고 `--itc-*` 변수만 참조한다. 글꼴은 KoPub 돋움(본문 500, 제목·버튼 700). 포스터·배너·SNS 이미지의 큰 제목만 Gmarket Sans(`.t-poster-*`). 통역 브랜드는 `<html data-brand="school">` / `"college"`.
5. **아이콘은 `assets/icons/`의 ITC 아이콘을 먼저 쓴다.** SVG를 인라인으로 넣고 `class="i"`(24px, 색은 `color`). 세트에 없는 모양만 Lucide 2px 선으로 고른다. 이모지를 아이콘 대신 쓰지 않는다.
6. **푸터 사업자 정보는 운영 주체에 맞춘다.** 본사 사이트는 `(주)아이티씨교육`, 지점(개인사업자) 사이트는 `ITC영어 XX점`과 지점 사업자 정보. 어느 쪽인지 모르면 푸터를 만들기 전에 묻고, 모르는 값은 지어내지 말고 `[대표자명]` 같은 빈칸으로 둔다. (`DESIGN-ITC.md`의 `footer` 규칙)
7. 결과물이 어떻게 보여야 하는지는 `preview.html`(토큰 · 로고 · 아이콘 · 컴포넌트 · 샘플 랜딩 · 커리큘럼 맵)을 참고한다.
8. 완성 전 `Do's and Don'ts`와 대비 규칙을 점검한다. **파란 배경 위 글자는 흰색이 기본** — 대비 계산에서 검정이 조금 높게 나와도 파란 면에 검정 글자를 쓰지 않는다. 스카이 블루(#00aaff) 위 흰 글자는 16px 이상만, 작은 글자가 필요하면 배경을 #0182ea로. 오렌지·노랑 위는 진한 글자.

## 파일

```
DESIGN-ITC.md                 디자인 시스템 본문 (토큰 + 규칙)
preview.html                  미리보기 (단독 실행, 로고·CSS·아이콘 내장)
css/itc-fonts.css             글꼴 불러오기 (KoPub 돋움 · Gmarket Sans)
css/itc-tokens.css            CSS 변수 + 브랜드 테마 + 커리큘럼 단계·과정색
css/itc-base.css              본문 기본값 + 아이콘 + 타이포 유틸리티
css/itc-components.css        컴포넌트 (커리큘럼 맵 .cm-* 포함)
assets/color-guide.jpg        공식 컬러가이드 원본
assets/icons/*.svg            ITC 아이콘 39종 (24px, currentColor)
assets/characters/*.png       대표 캐릭터 (넣기 전에 먼저 묻기 — DESIGN-ITC.md Characters)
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
