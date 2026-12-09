---
version: 1.1.0
name: ITC Design Guide
description: ITC 브랜드 패밀리(ITC영어 · ITC통역스쿨 · ITC통역대학)의 웹 디자인 시스템. 흰 캔버스 위에 KoPub 돋움 타이포와 ITC영어 심볼의 3색(스카이 블루 · 그린 · 오렌지)을 쓰는 밝고 친근한 학습 브랜드. 포스터 · 배너 제목에만 Gmarket Sans를 쓴다. 기본은 항상 ITC영어이고, 통역 브랜드 테마(틸 / 버건디)는 요청에 '통역스쿨 브랜드' · '통역대학 브랜드'라는 말이 있을 때만 쓴다. 아이콘은 `assets/icons/`의 ITC 아이콘 39종을 쓴다. 대표 캐릭터 덕구(학생) · ITC 선생님은 ITC영어 · ITC통역스쿨에서 쓰며, 디자인 전에 사용 여부를 사용자에게 묻고 넣는다(본문 `Characters`).

# ─── 로고 파일 (이 md와 함께 assets/ 폴더를 항상 첨부) ───
logos:
  itc-english-horizontal: "assets/logos/itc-english_logo_horizontal.png"   # 기본 가로형 (밝은 배경)
  itc-english-slogan: "assets/logos/itc-english_logo_slogan.png"           # 슬로건 '입이 기억하는' 포함
  itc-english-vertical: "assets/logos/itc-english_logo_vertical.png"       # 세로형 (정사각 영역, 스플래시)
  itc-english-white: "assets/logos/itc-english_logo_white.png"             # 컬러 심볼 + 흰 워드마크 (블루/어두운 배경)
  itc-english-symbol: "assets/logos/itc-english_symbol.png"                # 심볼 단독 (파비콘, 앱 아이콘, 프로필 · 아바타, 좁은 공간) — 본문 `심볼 단독 사용`
  itc-interpretation-school: "assets/logos/itc-interpretation-school_logo.png"
  itc-interpretation-school-white: "assets/logos/itc-interpretation-school_logo_white.png"
  itc-interpretation-college: "assets/logos/itc-interpretation-college_logo.png"
  itc-interpretation-college-white: "assets/logos/itc-interpretation-college_logo_white.png"
  color-guide: "assets/color-guide.jpg"                                    # 공식 컬러가이드 원본

# ─── 대표 캐릭터 (ITC영어 · ITC통역스쿨) — 언제 넣는지 · 파츠 규칙은 본문 `Characters` 참고 ───
characters:
  main-student:                       # 메인 캐릭터 — 덕구 (학생 · 흰 오리, 헤드폰)
    name: "덕구"                       # 공식 이름
    name-en: "Duckgu"                 # 영문 표기 (영문 카피 · 영문 디자인)
    flat: "assets/characters/student-2d.png"                   # 2D 정면 기본 (투명 배경)
    flat-speaking: "assets/characters/student-2d-speaking.png" # 2D 말하기 ('ABCD~' 효과 포함)
    turnaround: "assets/characters/student-turnaround.png"     # 정면 · 좌 · 우 · 뒤 (비율 기준선 포함)
  sub-teacher:                        # 서브 캐릭터 — ITC 선생님 (말풍선 머리, 안경, 넥타이)
    name: "ITC 선생님"                 # 공식 이름
    name-en: "ITC Teacher"            # 영문 표기
    flat: "assets/characters/teacher-2d.png"
    turnaround: "assets/characters/teacher-turnaround.png"
  style: flat-2d                      # 2D 플랫만 사용. 원본 시트의 3D 응용동작 이미지는 쓰지 않는다
  pair-ratio: 0.42                    # 함께 쓸 때 덕구 키 = ITC 선생님 키 × 0.4~0.45
  themes: [itc-english, itc-interpretation-school]   # 통역대학 테마에는 쓰지 않는다

# ─── 아이콘 (Figma 'Icon_component' 기준 39종, 24px 그리드, 색은 currentColor) — 용도는 본문 `Iconography` 참고 ───
icons:
  path: "assets/icons/{name}.svg"     # 예: assets/icons/microphone.svg
  size: 24px                          # 기본 24px, 작은 UI 20px, 카드 · 강조 32~48px
  names: [arrow-down, arrow-left, arrow-next, arrow-prev, arrow-review, arrow-right, arrow-up, bold, book, check, close, copy, headphone, link, lock-filled, mark-check, mark-check-outline, mark-close, mark-plus, mark-question, menu, microphone, pause, pencil, play, print, qr-code, question, report, retry, search, send, sound-line, soundwave, stop, strikethrough, upload, warning-outline, write]

# ─── 사업자 표기 (푸터) — 사이트를 운영하는 주체에 따라 다르다. 본문 `footer` 규칙 참고 ───
business:
  hq-name: "(주)아이티씨교육"     # 본사가 운영하는 사이트
  branch-name: "ITC영어 XX점"     # 지점(개인사업자)이 운영하는 사이트 — (주)를 붙이지 않는다

colors:
  # ITC영어 (기본 테마) — 브랜드 원색
  brand-sky: "#00aaff"          # 심볼 상단 · 워드마크 '영어'
  brand-green: "#63bd46"        # 심볼 하단
  brand-orange: "#ffaa00"       # 심볼 받침
  brand-blue: "#0182ea"         # 공식 가이드의 화이트 로고 배경 블루 — 히어로/밴드
  brand-gray: "#4d4d4d"         # 워드마크 'ITC'
  # 액션 (접근성 보정 블루 — 흰 글자 AA 통과)
  primary: "#0077d9"
  primary-active: "#0068c4"
  primary-tint: "#e6f6ff"
  on-primary: "#ffffff"
  accent: "#ffaa00"
  accent-active: "#f29900"
  accent-tint: "#fff6e5"
  on-accent: "#1f1f1f"
  green-tint: "#eef8ea"
  # 서피스
  canvas: "#ffffff"
  canvas-soft: "#f5f7fa"
  surface: "#ffffff"
  hairline: "#e5e8eb"
  hairline-strong: "#d1d6db"
  # 텍스트
  ink: "#1f1f1f"
  ink-secondary: "#4d4d4d"
  ink-muted: "#6b6b6b"
  ink-faint: "#9e9e9e"
  # 시맨틱
  success: "#2f7d1f"
  warning: "#9a5b00"
  error: "#c9252d"
  info: "#0068c4"
  # ITC통역스쿨 (공식 가이드)
  school-primary: "#006581"
  school-primary-light: "#0584a4"
  school-primary-dark: "#004b5e"
  # ITC통역스쿨 세컨더리 (공식 가이드)
  interp-secondary: "#ff9e00"
  interp-secondary-light: "#ffcb00"
  interp-secondary-dark: "#ea6d3d"
  on-interp-secondary: "#000000"
  # ITC통역대학 (Figma '통역대학 시안' Style Guide) — 본문 `ITC통역대학`
  college-primary: "#65001e"           # Primary — 버튼 · 링크 · 히어로 배경 (Btn 1)
  college-primary-dark: "#4d0017"      # 파생 톤 — hover · pressed (Figma에 없음)
  college-secondary: "#538aa7"         # Secondary — 전환 CTA (accent)
  college-tertiary: "#2f4157"          # Tertiary
  college-quaternary: "#4d6a4e"        # Quarternary
  college-sub-1: "#ad9379"
  college-sub-2: "#2f4157"             # Figma 값이 Tertiary와 같다
  college-sub-3: "#687157"
  college-sub-4: "#859662"
  college-gray-0: "#f4f4f4"            # Bg 2 — 섹션 배경
  college-gray-1: "#dddddd"            # Line 3 — 카드 보더 · 구분선
  college-gray-2: "#d9d9d9"
  college-gray-3: "#bababa"            # Line 2 · Text 4 — 입력 보더
  college-gray-4: "#a9a9a9"            # Btn 3 · Text 3 — placeholder · 비활성 전용
  college-gray-5: "#646464"            # Btn 2 · Line 1 · Text 2 — 보조 본문
  college-black: "#212121"             # Text 1 — 제목 · 본문
  # 커리큘럼 단계색 — 레벨 그래프 · 단계 구분 전용 (막대 / 글자 · 라벨 / 배경). 본문 `Curriculum Colors`
  stage-beginner: "#ffaa00"            # Beginner · 1~3단계 (심볼 오렌지)
  stage-beginner-ink: "#b35c00"
  stage-beginner-tint: "#fff6e5"
  stage-pre: "#63bd46"                 # Pre-Intermediate · 4~6단계 (심볼 그린)
  stage-pre-ink: "#2f7d1f"
  stage-pre-tint: "#eef8ea"
  stage-inter: "#00aaff"               # Intermediate · 7~9단계 (심볼 스카이)
  stage-inter-ink: "#0077d9"
  stage-inter-tint: "#e6f6ff"
  stage-advanced: "#007799"            # Advanced · 10~12단계 (딥 틸)
  stage-advanced-ink: "#007799"
  stage-advanced-tint: "#e5f4f7"
  # 과정(프로그램) 구분색 — ITC영어 페이지 안의 커리큘럼 맵 · 과정 비교 전용
  program-junior: "#ffc000"            # ITC 주니어 (위 글자는 ink)
  program-speaking: "#00aaff"          # ITC 통역스쿨 12단계 스피킹 과정
  program-biz: "#0873ff"               # 비즈 잉글리시
  program-college: "#65001e"           # ITC 통역대학 과정 (= college-primary)

# ─── 브랜드 테마: 아래 토큰만 바꿔 끼우면 컴포넌트가 그대로 재사용된다 ───
themes:
  itc-english:
    primary: "{colors.primary}"
    primary-active: "{colors.primary-active}"
    brand-band: "{colors.brand-blue}"
    accent: "{colors.accent}"
    on-accent: "{colors.on-accent}"
    logo: "{logos.itc-english-horizontal}"
    logo-on-band: "{logos.itc-english-white}"
    cta-shape: "{rounded.full}"
  itc-interpretation-school:
    primary: "{colors.school-primary}"
    primary-active: "{colors.school-primary-dark}"
    brand-band: "{colors.school-primary-light}"
    accent: "{colors.interp-secondary}"
    on-accent: "{colors.on-interp-secondary}"
    logo: "{logos.itc-interpretation-school}"
    logo-on-band: "{logos.itc-interpretation-school-white}"
    cta-shape: "{rounded.md}"
  itc-interpretation-college:
    primary: "{colors.college-primary}"
    primary-active: "{colors.college-primary-dark}"
    brand-band: "{colors.college-primary}"
    accent: "{colors.college-secondary}"
    on-accent: "{colors.on-primary}"
    logo: "{logos.itc-interpretation-college}"
    logo-on-band: "{logos.itc-interpretation-college-white}"
    cta-shape: "{rounded.md}"
    # 통역대학만 그레이 · 글자색도 바꾼다
    canvas-soft: "{colors.college-gray-0}"
    hairline: "{colors.college-gray-1}"
    hairline-strong: "{colors.college-gray-3}"
    ink: "{colors.college-black}"
    ink-secondary: "{colors.college-gray-5}"
    ink-muted: "{colors.college-gray-5}"
    ink-faint: "{colors.college-gray-4}"

typography:
  # 기본 서체 KoPub 돋움 — Light 300 · Medium 500 · Bold 700 세 굵기만 있다
  display-1:
    fontFamily: KoPub Dotum
    fontSize: 56px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -1.4px
  display-2:
    fontFamily: KoPub Dotum
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -1.2px
  heading-1:
    fontFamily: KoPub Dotum
    fontSize: 40px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: -0.8px
  heading-2:
    fontFamily: KoPub Dotum
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: -0.64px
  heading-3:
    fontFamily: KoPub Dotum
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: -0.36px
  title:
    fontFamily: KoPub Dotum
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.45
    letterSpacing: -0.2px
  body-lg:
    fontFamily: KoPub Dotum
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.65
    letterSpacing: -0.18px
  body-md:
    fontFamily: KoPub Dotum
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.65
    letterSpacing: -0.16px
  body-sm:
    fontFamily: KoPub Dotum
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.6
    letterSpacing: -0.14px
  button:
    fontFamily: KoPub Dotum
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: -0.16px
  button-sm:
    fontFamily: KoPub Dotum
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: -0.14px
  caption:
    fontFamily: KoPub Dotum
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0
  eyebrow:
    fontFamily: KoPub Dotum
    fontSize: 13px
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: 0.2px
  # 포스터 · 배너 · SNS 이미지의 제목 전용 Gmarket Sans — 본문 `Display Font` 규칙 참고
  poster-1:
    fontFamily: Gmarket Sans
    fontSize: 72px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -1.8px
  poster-2:
    fontFamily: Gmarket Sans
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -1px
  poster-label:
    fontFamily: Gmarket Sans
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.2px
rounded:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
  xxl: 24px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  xxxl: 64px
  section-sm: 64px
  section: 96px
  section-lg: 120px

layout:
  container-max: 1200px
  container-narrow: 800px
  gutter-desktop: 24px
  gutter-mobile: 20px
  columns: 12
  nav-height-desktop: 72px
  nav-height-mobile: 56px

shadows:
  level-1: "0 1px 2px rgba(0,0,0,0.04), 0 2px 8px rgba(0,0,0,0.04)"
  level-2: "0 4px 12px rgba(0,0,0,0.06), 0 12px 32px rgba(0,0,0,0.08)"
  level-3: "0 24px 64px rgba(0,0,0,0.16)"
  focus-ring: "0 0 0 3px rgba(0,170,255,0.35)"

components:
  nav-bar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    height: "{layout.nav-height-desktop}"
    padding: "0 {spacing.lg}"
    borderBottom: "1px solid {colors.hairline}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 14px 28px
    height: 52px
  button-primary-pressed:
    backgroundColor: "{colors.primary-active}"
    textColor: "{colors.on-primary}"
  button-accent:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 14px 28px
    height: 52px
  button-accent-pressed:
    backgroundColor: "{colors.accent-active}"
    textColor: "{colors.on-accent}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    borderColor: "{colors.primary}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: 13px 27px
    height: 52px
  button-utility:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline-strong}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.md}"
    padding: 8px 16px
    height: 40px
  button-icon-circular:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    size: 44px
  badge-pill:
    backgroundColor: "{colors.primary-tint}"
    textColor: "{colors.primary-active}"
    typography: "{typography.eyebrow}"
    rounded: "{rounded.full}"
    padding: 4px 12px
  badge-level:
    backgroundColor: "{colors.green-tint}"
    textColor: "{colors.success}"
    typography: "{typography.eyebrow}"
    rounded: "{rounded.sm}"
    padding: 2px 8px
  feature-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
  feature-card-elevated:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
    shadow: "{shadows.level-2}"
  course-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.xl}"
    thumbnailRounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  pricing-plan-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
  pricing-plan-card-featured:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.primary}"
    borderWidth: 2px
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
    shadow: "{shadows.level-2}"
  text-input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    placeholderColor: "{colors.ink-faint}"
    borderColor: "{colors.hairline-strong}"
    focusBorderColor: "{colors.primary}"
    focusShadow: "{shadows.focus-ring}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 12px 16px
    height: 48px
  chat-bubble-ai:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xl} {rounded.xl} {rounded.xl} {rounded.xs}"
    padding: 12px 16px
  chat-bubble-user:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xl} {rounded.xl} {rounded.xs} {rounded.xl}"
    padding: 12px 16px
  hero-band:
    backgroundColor: "{colors.brand-blue}"
    textColor: "{colors.on-primary}"
    typography: "{typography.display-1}"
    padding: "{spacing.section-lg} {spacing.lg}"
  cta-band:
    backgroundColor: "{colors.primary-tint}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-2}"
    rounded: "{rounded.xxl}"
    padding: "{spacing.xxxl}"
  footer:
    backgroundColor: "{colors.canvas-soft}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.caption}"
    padding: "{spacing.xxxl} {spacing.lg}"
  # ─── 커리큘럼 맵 (CSS .cm-*, 색은 data-stage / data-program) ───
  curriculum-program-card:
    backgroundColor: "{colors.program-speaking}"   # 과정별 program-* 색
    textColor: "#ffffff"                           # 주니어(노랑)만 {colors.ink}
    typography: "{typography.heading-3}"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
  curriculum-tab:
    activeBorder: "2px solid 과정색"
    activeLabelBackground: "과정색"
    typography: "{typography.button}"
    rounded: "{rounded.xl} {rounded.xl} 0 0"
  curriculum-level-graph:
    barColor: "단계색 stage-*"
    labelBackground: "단계색 stage-*-ink"
    labelText: "#ffffff"
    barRounded: "{rounded.lg} {rounded.lg} 0 0"
    stageTitle: "{typography.title} + stage-*-ink"
  curriculum-stage-head:
    backgroundColor: "단계색 stage-*-tint"
    textColor: "단계색 stage-*-ink"
    typography: "{typography.heading-2}"
    rounded: "{rounded.xl}"
  curriculum-step-card:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.hairline}"
    numberBadge: "단계색 stage-*-ink 원 + 흰 숫자"
    rounded: "{rounded.xl}"
    padding: "{spacing.lg}"

  # ─── Examples (illustrative) — 학습 플랫폼 맥락으로 재해석한 10개 표준 화면 ───
  ex-pricing-tier:
    description: "수강권/요금제 카드 기본형. pricing-plan-card 크롬 재사용."
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
  ex-pricing-tier-featured:
    description: "추천 수강권 — 프라이머리 2px 보더 + level-2 그림자 + 상단 badge-pill('BEST', '가장 많이 선택')."
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    borderColor: "{colors.primary}"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
  ex-product-selector:
    description: "과정 구성 요약 카드 — 레벨/횟수/기간 옵션을 세그먼트 버튼으로 선택."
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
    padding: "{spacing.lg}"
    selectedBorder: "{colors.primary}"
    selectedBackground: "{colors.primary-tint}"
  ex-cart-drawer:
    description: "수강 신청 요약 — 선택 과정, 할인, 결제 금액 라인 아이템."
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
    padding: "{spacing.lg}"
    item-divider: "{colors.hairline}"
  ex-app-shell-row:
    description: "학습 LMS 사이드바 메뉴 행. 활성 상태는 primary-tint 배경 + primary 텍스트."
    backgroundColor: "{colors.canvas}"
    activeBackground: "{colors.primary-tint}"
    activeText: "{colors.primary-active}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm} {spacing.md}"
  ex-data-table-cell:
    description: "시간표 · 출결 · 성적 테이블. 헤더는 canvas-soft + body-sm 600, 본문은 body-sm."
    headerBackground: "{colors.canvas-soft}"
    headerTypography: "{typography.body-sm}"
    headerWeight: 600
    bodyTypography: "{typography.body-sm}"
    cellPadding: "{spacing.sm} {spacing.md}"
    rowBorder: "{colors.hairline}"
  ex-auth-form-card:
    description: "로그인 / 회원가입 카드. 상단에 브랜드 로고, text-input + button-primary(풀폭)."
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xxl}"
    padding: "{spacing.xxl}"
    shadow: "{shadows.level-2}"
  ex-modal-card:
    description: "모달 다이얼로그 — level-3 그림자, 딤 배경 rgba(0,0,0,0.5)."
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xxl}"
    padding: "{spacing.xl}"
    shadow: "{shadows.level-3}"
  ex-empty-state-card:
    description: "빈 상태(수강 내역 없음 등) — 심볼, 단색 일러스트 또는 덕구 2D(사용 전 묻기, 본문 Characters) + 안내 문구 + 보조 CTA."
    backgroundColor: "{colors.canvas-soft}"
    rounded: "{rounded.xl}"
    padding: "{spacing.xxl}"
    captionTypography: "{typography.body-md}"
  ex-toast:
    description: "토스트 알림 — 다크 서피스(ink) + 흰 텍스트, 하단 중앙."
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.lg}"
    padding: "{spacing.sm} {spacing.md}"
    typography: "{typography.body-sm}"

---


## Overview

ITC는 '지적 사고와 소통'을 모토로 하는 영어회화 교육 브랜드다. 웹 화면은 **밝은 교실** 같은 인상을 목표로 한다 — 깨끗한 흰 캔버스, 읽기 편한 KoPub 돋움 본문, 그리고 ITC영어 심볼에서 가져온 세 가지 색(스카이 블루 `{colors.brand-sky}`, 그린 `{colors.brand-green}`, 오렌지 `{colors.brand-orange}`)이 화면에 생기를 더한다.

ITC영어 심볼은 **웃는 말풍선**이다. 둥근 원 안에 흰 말풍선이 있고, 그 안의 미소 곡선이 '말하기'와 '즐거움'을 동시에 보여준다. 이 형태가 디자인 언어 전체의 기준이 된다: 모서리는 둥글고(카드 `{rounded.xl}`, CTA `{rounded.full}`), 말풍선 모티프는 AI 프리토킹 같은 대화형 UI에서 `chat-bubble` 컴포넌트로 그대로 이어진다. 슬로건 **'입이 기억하는'**은 직접 말하며 익히는 학습 방식을 뜻하므로, 카피와 UI 모두 "직접 해보기"(레벨테스트, 무료 체험, 바로 말해보기)를 전면에 둔다.

ITC는 **3개 브랜드 패밀리**로 운영된다:

| 브랜드 | 성격 | 프라이머리 | 로고 형태 |
|---|---|---|---|
| **ITC영어** (기본 테마) | 친근 · 밝음 · 대화 | 블루 `{colors.primary}` / 밴드 `{colors.brand-blue}` | 웃는 말풍선 원형 심볼 + 워드마크 |
| **ITC통역스쿨** | 전문 · 신뢰 | 틸 `{colors.school-primary}` | 방패형 엠블럼(지구 + 월계수) + 워드마크 |
| **ITC통역대학** | 권위 · 아카데믹 | 버건디 `{colors.college-primary}` | 방패형 엠블럼(지구 + 월계수) + 워드마크 |

세 브랜드는 **같은 레이아웃 · 타이포 · 간격 · 컴포넌트**를 공유하고, 프론트매터의 `themes:`에 정의된 토큰(primary, primary-active, brand-band, accent, logo, cta-shape)만 교체한다.

**브랜드 테마 선택 규칙 — 기본은 항상 ITC영어**
- 통역스쿨 · 통역대학 테마는 사용자가 요청에 **'통역스쿨 브랜드' · '통역대학 브랜드'**(또는 'ITC통역스쿨 브랜드로', '통역대학 브랜드 테마로'처럼 '브랜드'를 붙인 말)를 **직접 쓴 경우에만** 쓴다.
- 'ITC 통역스쿨' · 'ITC 통역대학'은 ITC영어 안의 **과정(커리큘럼) 이름**으로도 쓰인다. "ITC 통역스쿨 12단계 커리큘럼 안내", "통역대학 입학 설명회 포스터"처럼 '브랜드'라는 말 없이 이름만 있으면 **ITC영어 테마**로 만든다. 통역 · 번역 같은 주제어도 마찬가지다.
- 이름만 있고 '브랜드'가 없어 ITC영어로 만들었다면, 결과를 전달할 때 한 줄로 알린다 — "ITC영어 디자인으로 만들었어요. 통역스쿨 브랜드 테마가 필요하면 '통역스쿨 브랜드로'라고 말씀해 주세요."
- 미리보기 사이트는 ITC영어만 보여 준다. 통역 테마 토큰 · 로고는 이 문서와 CSS에 그대로 있다.

**Key Characteristics:**
- 흰 `{colors.canvas}` 기반, 섹션 구분은 연한 `{colors.canvas-soft}` 밴드와 넉넉한 여백으로
- 본문 · UI는 **KoPub 돋움**, 포스터 · 배너 · SNS 이미지의 큰 제목만 **Gmarket Sans**. 한글 가독성을 위한 약한 음수 자간과 `word-break: keep-all`
- 파란 배경 위 글자는 **흰색이 기본** — 대비 계산에서 검정이 조금 더 높게 나와도 흰 글자를 쓴다 (`Colors`의 '파란 배경 위 글자')
- 아이콘은 Figma 원본을 옮긴 **ITC 아이콘 39종**(`assets/icons/`)을 먼저 쓴다
- 구조적 액션 컬러는 하나 — `{colors.primary}` (브랜드 블루를 접근성 기준에 맞춘 톤)
- 전환용 강조 CTA는 오렌지 `{colors.accent}` + 진한 글자 `{colors.on-accent}` (레벨테스트 · 상담 신청)
- 심볼 3색은 아이콘, 일러스트, 태그, 틴트 배경에서 브랜드 개성을 담당
- ITC영어는 알약형 CTA(`{rounded.full}`), 통역 브랜드는 단정한 `{rounded.md}` CTA로 성격 차이를 표현
- 히어로 · 프로모션 밴드에 공식 배경색(`{colors.brand-blue}` 등) + 화이트 로고 사용
- 대표 캐릭터 **덕구(학생)**와 **ITC 선생님**은 ITC영어 · ITC통역스쿨에서 쓴다. 모든 화면에 넣지 않고, 두 브랜드의 디자인을 만들기 전에 캐릭터를 쓸지 사용자에게 먼저 묻는다. 공개수업 · 방학 공지처럼 어울리는 디자인에서는 '넣기'를 첫 번째 선택지로 둔다 (`Characters` 섹션)

## Colors

> 출처: 공식 `컬러가이드.jpg` (assets/color-guide.jpg) 및 로고 PNG 픽셀 값. 접근성 보정 톤(`primary`, `primary-active`, 시맨틱 컬러)은 이 가이드에서 새로 정의한 값이며 아래에 명시한다.

### ITC영어 — Brand
- **Sky Blue** (`{colors.brand-sky}` — #00aaff): 심볼 상단과 워드마크 '영어'의 색. 아이콘, 일러스트, 하이라이트 언더라인, 진행 바, 포커스 링, 틴트 배경의 기준색. 배경으로 쓰면 16px 이상 흰 글자(제목 · 버튼 · 배지 · 짧은 안내문)를 올린다 (흰색 대비 2.56:1 — 아래 '파란 배경 위 글자'). 흰 배경 위 작은 글자색으로는 쓰지 않는다.
- **Green** (`{colors.brand-green}` — #63bd46): 심볼 하단. 성장 · 완료 · 레벨 표시 같은 긍정 신호의 장식 컬러. 텍스트 색으로는 `{colors.success}` 사용.
- **Orange** (`{colors.brand-orange}` — #ffaa00): 심볼 받침. 강조 CTA 배경(`{colors.accent}`), 'NEW/이벤트' 태그, 별점. 위에 올리는 글자는 항상 진한 `{colors.on-accent}` (대비 8.6:1).
- **Banner Blue** (`{colors.brand-blue}` — #0182ea): 공식 가이드에서 화이트 로고 배경으로 쓰인 블루. 히어로 · 프로모션 밴드 등 큰 면적의 배경. 위 글자는 본문까지 모두 흰색 (대비 3.9:1).
- **Wordmark Gray** (`{colors.brand-gray}` — #4d4d4d): 워드마크 'ITC'의 색. 보조 본문 텍스트(`{colors.ink-secondary}`)로 재사용.

### ITC영어 — Action (접근성 보정)
- **Primary** (`{colors.primary}` — #0077d9): 기본 버튼, 링크, 활성 탭, 선택 상태. 흰 글자 대비 4.53:1로 AA 통과. *공식 가이드에 없는 파생 톤.*
- **Primary Active** (`{colors.primary-active}` — #0068c4): hover/pressed, 본문 내 링크 텍스트 (흰 배경 5.56:1).
- **Primary Tint** (`{colors.primary-tint}` — #e6f6ff): 선택된 행, 배지 배경, CTA 밴드, 정보 박스.
- **Accent** (`{colors.accent}` — #ffaa00) / **Accent Active** (`{colors.accent-active}` — #f29900) / **Accent Tint** (`{colors.accent-tint}` — #fff6e5).
- **Green Tint** (`{colors.green-tint}` — #eef8ea): 레벨 배지, 완료 상태 배경.

### 파란 배경 위 글자 — 흰색이 기본

ITC영어의 파란 면(히어로 밴드, 버튼, 배너, 말풍선, 과정 카드) 위 글자는 **흰색**으로 쓴다. 이 블루들은 명도 대비를 계산하면 검정 글자 쪽이 조금 더 높게 나오는 경우가 있지만(예: #0182ea 위 흰색 3.9 / 검정 4.2), **대비 수치가 더 높다는 이유로 검정 · 진회색 글자로 바꾸지 않는다.** 아래 표의 범위 안이면 흰 글자를 쓴다.

| 배경 | 흰 글자 대비 | 흰 글자를 쓰는 범위 |
|---|---|---|
| `{colors.primary-active}` #0068c4 · `{colors.primary}` #0077d9 | 4.5 이상 | 모든 글자 |
| `{colors.brand-blue}` #0182ea · `{colors.program-biz}` #0873ff · #0089ce 등 | 3.0 ~ 4.5 | 모든 글자 (13px 이하 작은 글자는 Bold 700) |
| `{colors.brand-sky}` #00aaff 등 밝은 스카이 | 2.5 ~ 3.0 | 16px 이상 글자 — 제목, 버튼, 배지, 큰 숫자, 2~3줄 안내문. 13~14px 작은 글자나 긴 본문이 필요하면 배경을 `{colors.brand-blue}`로 바꾼다 |
| 연한 하늘색 · 틴트(`{colors.primary-tint}` 등) | 2.5 미만 | 진한 글자 `{colors.ink}` 또는 `{colors.primary-active}` |

- 파란 배경 위 보조 문구는 흰색 85~90% 불투명도까지 쓸 수 있다 (`rgba(255,255,255,.9)`).
- 이 규칙은 **파란 계열 배경에만** 적용한다. 오렌지 · 노랑(`{colors.brand-orange}`, `{colors.accent}`, `{colors.program-junior}`) 위 글자는 지금처럼 진한 `{colors.on-accent}`.

### ITC통역스쿨 (공식 가이드)
- **Primary** `{colors.school-primary}` #006581 · **P-Light** `{colors.school-primary-light}` #0584a4 · **P-Dark** `{colors.school-primary-dark}` #004b5e
- Text on P: #ffffff (6.6:1)
- **Secondary** `{colors.interp-secondary}` #ff9e00 · **S-Light** `{colors.interp-secondary-light}` #ffcb00 · **S-Dark** `{colors.interp-secondary-dark}` #ea6d3d
- Text on S: #000000 (`{colors.on-interp-secondary}`) — 가이드 규정대로 세컨더리 위 글자는 검정.
- 이 세컨더리(오렌지)는 통역스쿨 전용이다. 통역대학은 아래 팔레트의 Secondary를 쓴다.

### ITC통역대학 (Figma Style Guide)

> 출처: 디자인팀 Figma '통역대학 시안'의 Style Guide_통역대학(PC) › Color. 공식 컬러가이드(`color-guide.jpg`)에 있던 통역대학 색(#893e4b 계열)과 오렌지 세컨더리는 통역대학에 더 이상 쓰지 않는다. 통역대학 로고 PNG는 원본 그대로 쓴다.

| 토큰 | 값 | Figma | 쓰는 곳 | 위 글자 |
|---|---|---|---|---|
| `{colors.college-primary}` | #65001e | Primary · Btn 1 | 버튼, 링크, 활성 탭, 히어로 · 배너 배경 | 흰색 (13.4:1) |
| `{colors.college-primary-dark}` | #4d0017 | — (파생 톤) | 버튼 hover · pressed | 흰색 |
| `{colors.college-secondary}` | #538aa7 | Secondary | 전환 CTA (입학 상담 · 설명회 신청), 장식 | 흰색 (3.8:1 — 13px 이하는 Bold) |
| `{colors.college-tertiary}` | #2f4157 | Tertiary | 진한 배경 면, 아이콘 박스 | 흰색 (10.4:1) |
| `{colors.college-quaternary}` | #4d6a4e | Quarternary | 장식, 아이콘 박스 | 흰색 (6.0:1) |
| `{colors.college-sub-1}` | #ad9379 | Sub 1 | 장식 · 일러스트의 골드 포인트 | 진한 글자 (5.5:1) |
| `{colors.college-sub-2}` | #2f4157 | Sub 2 | Figma 값이 Tertiary와 같다 | 흰색 |
| `{colors.college-sub-3}` | #687157 | Sub 3 | 장식 · 구분 | 흰색 (5.1:1) |
| `{colors.college-sub-4}` | #859662 | Sub 4 | 장식 · 구분 | 진한 글자 (5.0:1) |

**그레이 · 글자색** — 통역대학 테마는 역할 색뿐 아니라 그레이 · 글자색 토큰도 아래 값으로 바꾼다 (`themes.itc-interpretation-college`).

| 토큰 | 값 | Figma | 바뀌는 토큰 · 쓰는 곳 |
|---|---|---|---|
| `{colors.college-black}` | #212121 | Text 1 | `ink` — 제목 · 본문 |
| `{colors.college-gray-5}` | #646464 | Text 2 · Line 1 · Btn 2 | `ink-secondary` · `ink-muted` — 보조 본문 · 캡션 (흰 배경 5.9:1) |
| `{colors.college-gray-4}` | #a9a9a9 | Text 3 · Btn 3 | `ink-faint` — placeholder · 비활성 **전용** (2.4:1, 읽어야 하는 글자에는 쓰지 않는다) |
| `{colors.college-gray-3}` | #bababa | Text 4 · Line 2 | `hairline-strong` — 입력 필드 보더 |
| `{colors.college-gray-2}` | #d9d9d9 | Gray 2 | (역할 없음) |
| `{colors.college-gray-1}` | #dddddd | Line 3 | `hairline` — 카드 보더 · 구분선 |
| `{colors.college-gray-0}` | #f4f4f4 | Bg 2 | `canvas-soft` — 섹션 배경 |
| #ffffff | — | Bg 1 · Text 5 | `canvas` (그대로) |

- Figma에는 Text 1 · Black이 #000000으로 적혀 있지만 실제로 칠한 색(변수 `Neutral/BK`)은 #212121이다. 이 가이드는 #212121을 쓴다.
- Figma의 Text 3 · Text 4(#a9a9a9 · #bababa)는 흰 배경 대비가 3:1에 못 미치므로 본문 · 캡션에 쓰지 않는다. 캡션도 `{colors.college-gray-5}`.

### Surface
- **White** (`{colors.canvas}` / `{colors.surface}` — #ffffff): 기본 페이지 캔버스, 카드, 입력 필드.
- **Soft Gray** (`{colors.canvas-soft}` — #f5f7fa): 섹션 교차 배경, 푸터, AI 말풍선, 테이블 헤더. 블루 브랜드에 맞춘 약간 차가운 회색.
- **Hairline** (`{colors.hairline}` — #e5e8eb): 카드 보더, 구분선.
- **Hairline Strong** (`{colors.hairline-strong}` — #d1d6db): 입력 필드 · 유틸리티 버튼 보더.

### Text
- **Ink** (`{colors.ink}` — #1f1f1f): 제목과 본문. 순수 검정 대신 살짝 부드러운 톤.
- **Ink Secondary** (`{colors.ink-secondary}` — #4d4d4d): 보조 본문, 설명문 (워드마크 그레이와 동일).
- **Ink Muted** (`{colors.ink-muted}` — #6b6b6b): 캡션, 메타 정보, 푸터 텍스트 (5.3:1).
- **Ink Faint** (`{colors.ink-faint}` — #9e9e9e): placeholder, 비활성 상태 **전용** — 읽어야 하는 정보에는 쓰지 않는다.

### Semantic
| 토큰 | 값 | 용도 | 배경 조합 |
|---|---|---|---|
| `{colors.success}` | #2f7d1f | 완료, 정답, 출석 | `{colors.green-tint}` |
| `{colors.warning}` | #9a5b00 | 마감 임박, 주의 | `{colors.accent-tint}` |
| `{colors.error}` | #c9252d | 오류, 필수 입력 누락 | #fdecec |
| `{colors.info}` | #0068c4 | 안내, 공지 | `{colors.primary-tint}` |

### Curriculum Colors — 커리큘럼 단계 · 과정 구분색

> 출처: ITC영어 홈페이지 '스피킹 커리큘럼 맵'(itcenglish.com/tschool/02_curriculum_speaking.asp)의 단계 · 과정 색을 이 가이드의 심볼 3색에 맞춰 정리했다. 미리보기의 'Sample · 커리큘럼 맵'에서 실제 모양을 볼 수 있다.

**단계색** — 12단계 레벨을 4단계로 묶어 구분한다. 과정이 달라도 같은 단계는 같은 색을 쓴다 (비즈 잉글리시의 Beginner도 오렌지).

| 단계 | 레벨 | 막대 · 큰 면 | 글자 · 라벨 (흰 배경 위) | 배경 틴트 |
|---|---|---|---|---|
| Beginner | 1~3단계 | `{colors.stage-beginner}` #ffaa00 | `{colors.stage-beginner-ink}` #b35c00 | `{colors.stage-beginner-tint}` #fff6e5 |
| Pre-Intermediate | 4~6단계 | `{colors.stage-pre}` #63bd46 | `{colors.stage-pre-ink}` #2f7d1f | `{colors.stage-pre-tint}` #eef8ea |
| Intermediate | 7~9단계 | `{colors.stage-inter}` #00aaff | `{colors.stage-inter-ink}` #0077d9 | `{colors.stage-inter-tint}` #e6f6ff |
| Advanced | 10~12단계 | `{colors.stage-advanced}` #007799 | `{colors.stage-advanced-ink}` #007799 | `{colors.stage-advanced-tint}` #e5f4f7 |

**과정(프로그램) 구분색** — ITC영어 페이지 안에서 여러 과정을 나란히 소개할 때(과정 카드, 과정 탭)만 쓴다.

| 과정 | 색 | 위 글자 |
|---|---|---|
| ITC 주니어 (7~8세) | `{colors.program-junior}` #ffc000 | `{colors.ink}` |
| ITC 통역스쿨 (12단계 스피킹, 대표 과정) | `{colors.program-speaking}` #00aaff | 흰색 16px 이상 |
| 비즈 잉글리시 | `{colors.program-biz}` #0873ff | 흰색 |
| ITC 통역대학 (2년 4학기) | `{colors.program-college}` #65001e (통역대학 Primary) | 흰색 |

- 단계색 · 과정색은 **구분 · 장식 전용**이다. 막대 그래프, 단계 라벨, 단계 머리 배경, 과정 카드 · 탭에만 쓰고, 버튼 · 링크는 그대로 `{colors.primary}` / `button-accent`를 쓴다.
- 단계 라벨 · 번호 원처럼 작은 글자가 들어가는 면은 `-ink` 색 + 흰 글자, 막대 · 카드처럼 큰 면은 기본색을 쓴다.
- 'ITC 통역스쿨' · 'ITC 통역대학'은 여기서 **과정 이름**이다. 과정 색을 쓰는 화면도 ITC영어 테마(로고 · 버튼 · 내비)로 만든다. 통역 브랜드 테마로 바꾸지 않는다.

### Brand Theme Swap
프론트매터 `themes:` 기준. 컴포넌트는 항상 `primary` / `primary-active` / `brand-band` / `accent`라는 역할 이름으로 색을 참조하고, 브랜드별 값은 테마가 공급한다.

| 역할 | ITC영어 | ITC통역스쿨 | ITC통역대학 |
|---|---|---|---|
| primary (버튼 · 링크) | #0077d9 | #006581 | #65001e |
| primary-active (hover/pressed) | #0068c4 | #004b5e | #4d0017 |
| brand-band (히어로 배경) | #0182ea | #0584a4 | #65001e |
| accent (강조 CTA) | #ffaa00 + #1f1f1f 글자 | #ff9e00 + #000000 글자 | #538aa7 + #ffffff 글자 |
| CTA 모양 | `{rounded.full}` | `{rounded.md}` | `{rounded.md}` |
| 그레이 · 글자색 | 기본값 | 기본값 | 통역대학 값 (`ink` #212121, `ink-secondary` · `ink-muted` #646464, `hairline` #dddddd, `canvas-soft` #f4f4f4 등) |

> 통역스쿨의 brand-band는 공식 가이드의 화이트 로고 배경(P-Light)과 같다. 통역대학은 Figma에 밝은 톤이 없으므로 Primary를 그대로 히어로 배경으로 쓴다.

## Typography

### Font Family
본문 · UI는 **KoPub 돋움**(`KoPub Dotum`) 한 서체로 쓴다. 굵기는 **Light 300 · Medium 500 · Bold 700 세 가지뿐**이므로 다른 숫자(400 · 600 · 800)를 쓰지 않는다.

| 굵기 | 쓰는 곳 |
|---|---|
| Bold 700 | 제목(display · heading · title), 버튼, 배지, 강조 숫자, 라벨 |
| Medium 500 | 본문, 설명, 캡션, 표, 입력 필드 — **기본값** |
| Light 300 | 24px 이상 큰 글자의 보조 문구에만 (히어로 서브카피 등). 16px 이하 본문에는 쓰지 않는다 |

글꼴은 `css/itc-fonts.css`(합본 `css/itc.css`에 포함)로 불러온다. 화면에 쓰인 글자만 내려받는 다이나믹 서브셋이다. CSS 없이 디자인만 할 때는 아래 두 줄을 직접 넣는다.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/fonts-archive/KoPubDotum@295e0fc83931fda749f129b6690c0fa93f798007/subsets/KoPubDotum-dynamic-subset.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/fonts-archive/GmarketSans@6e540c26aa0aef8a3316eff984d614647cd7340f/subsets/GmarketSans-dynamic-subset.css">
```

```css
font-family: "KoPub Dotum", "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR",
  -apple-system, BlinkMacSystemFont, system-ui, sans-serif;            /* var(--itc-font) */
```

- 숫자가 정렬되어야 하는 곳(가격, 시간표, 점수)은 `font-variant-numeric: tabular-nums;`
- 한글 줄바꿈: 본문 · 제목 모두 `word-break: keep-all; overflow-wrap: break-word;`
- 라이선스: KoPub 서체는 (사)한국출판인회의가 무료로 배포한다. 글꼴 파일을 **수정 · 변형하거나 판매하지 않는다.**

### Display Font — Gmarket Sans (포스터 · 배너 전용)
**Gmarket Sans**(`var(--itc-font-display)`)는 특별한 디자인의 **큰 제목에만** 쓰는 보조 서체다.

| 쓰는 디자인 | 쓰는 자리 |
|---|---|
| 포스터 · 교실 게시물, 현수막, 전단 | 메인 제목, 큰 숫자(날짜 · 할인율), 짧은 슬로건 |
| 홈페이지 메인 배너 · 이벤트 키비주얼 | 배너 안의 큰 제목 한두 줄 |
| SNS 카드뉴스 · 피드 이미지 · 썸네일 | 표지 제목 |

- 그 외 글자(본문, 안내문, 일정 · 장소, 버튼, 표, 푸터)는 같은 디자인 안에서도 **KoPub 돋움**으로 쓴다.
- 일반 웹페이지(랜딩 · 공지 · 커리큘럼 · 신청 페이지), 앱 화면, 문서에는 쓰지 않는다.
- 한 디자인에서 Gmarket Sans는 한 덩어리(제목 + 부제 정도)만. 두 서체 외 다른 서체를 섞지 않는다.

| Token | Font | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|---|
| `{typography.poster-1}` | Gmarket Sans | 72px | 700 | 1.15 | −1.8px | 포스터 · 배너 메인 제목 |
| `{typography.poster-2}` | Gmarket Sans | 48px | 700 | 1.2 | −1px | 카드뉴스 표지, 작은 배너 제목 |
| `{typography.poster-label}` | Gmarket Sans | 22px | 500 | 1.3 | −0.2px | 제목 위아래 짧은 라벨 (예: '3월 신규반 모집') |

> 포스터 크기(A4, 1080×1350 등)에 맞춰 키울 때는 비율을 유지한다 — 제목 : 본문 = 4~5 : 1.

### Hierarchy (Desktop)

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `{typography.display-1}` | 56px | 700 | 1.25 | −1.4px | 메인 히어로 헤드라인 |
| `{typography.display-2}` | 48px | 700 | 1.25 | −1.2px | 랜딩 섹션 대형 헤드라인 |
| `{typography.heading-1}` | 40px | 700 | 1.3 | −0.8px | 페이지 타이틀, 섹션 헤드라인 |
| `{typography.heading-2}` | 32px | 700 | 1.35 | −0.64px | 하위 섹션 제목, CTA 밴드 |
| `{typography.heading-3}` | 24px | 700 | 1.4 | −0.36px | 카드 타이틀, 모달 제목 |
| `{typography.title}` | 20px | 700 | 1.45 | −0.2px | 기능 타이틀, 강조 문장 |
| `{typography.body-lg}` | 18px | 500 | 1.65 | −0.18px | 히어로 서브카피, 리드 문단 |
| `{typography.body-md}` | 16px | 500 | 1.65 | −0.16px | 기본 본문 |
| `{typography.body-sm}` | 14px | 500 | 1.6 | −0.14px | 카드 설명, 테이블, 보조 정보 |
| `{typography.button}` | 16px | 700 | 1.4 | −0.16px | 기본 버튼 라벨 |
| `{typography.button-sm}` | 14px | 700 | 1.4 | −0.14px | 작은 버튼, 유틸리티 |
| `{typography.caption}` | 13px | 500 | 1.5 | 0 | 캡션, 각주, 푸터 |
| `{typography.eyebrow}` | 13px | 700 | 1.4 | +0.2px | 배지, 섹션 상단 라벨 (영문이면 대문자) |

### Mobile Scale (≤767px)

| Token | Desktop | Mobile |
|---|---|---|
| display-1 | 56px | 36px |
| display-2 | 48px | 32px |
| heading-1 | 40px | 28px |
| heading-2 | 32px | 24px |
| heading-3 | 24px | 20px |
| title | 20px | 18px |
| body-lg | 18px | 17px |
| poster-1 / poster-2 | 72 / 48px | 44 / 32px |
| 나머지 | — | 동일 (본문 16px 아래로 줄이지 않는다) |

### Principles
- **굵기 대비로 위계를 만든다.** 제목 · 버튼 · 강조는 Bold 700, 본문은 Medium 500. Light 300은 큰 글자의 보조 문구에만.
- **자간은 크기에 비례해 좁힌다.** 한글은 기본 자간이 넓게 보이므로 본문은 −1%, 제목은 −1.5~−2.5%를 적용한다.
- **본문 행간은 넉넉하게(1.6~1.65).** 한글은 받침 때문에 영문보다 더 많은 행간이 필요하다.
- **한 줄 길이**는 본문 기준 최대 약 40~45자(한글) / 680px 내외. 긴 글은 `{layout.container-narrow}` 사용.
- 강조색 텍스트는 제목 일부(핵심 키워드)에만 `{colors.primary}`로 쓰고, 문단 전체를 색으로 칠하지 않는다.
## Layout

### Spacing System
- **Base unit**: 4px (주요 리듬은 8의 배수).
- **Tokens**: `{spacing.xxs}` 4 · `{spacing.xs}` 8 · `{spacing.sm}` 12 · `{spacing.md}` 16 · `{spacing.lg}` 24 · `{spacing.xl}` 32 · `{spacing.xxl}` 48 · `{spacing.xxxl}` 64
- **Section padding (상하)**: `{spacing.section-lg}` 120px (랜딩 히어로) · `{spacing.section}` 96px (일반 섹션) · `{spacing.section-sm}` 64px (조밀한 섹션 / 태블릿). 모바일은 각각 80 / 64 / 48px.

| 상황 | 값 |
|---|---|
| 아이콘 ↔ 라벨 | 8px |
| 라벨 ↔ 입력 필드 | 8px |
| 폼 필드 간격 | 16~20px |
| 카드 내부 패딩 | 32px (desktop) / 24px (mobile) |
| 카드 그리드 gap | 24px (desktop) / 16px (mobile) |
| 섹션 eyebrow ↔ 제목 | 12px |
| 섹션 제목 ↔ 설명 | 16px |
| 섹션 헤더 ↔ 본문 콘텐츠 | 48px (desktop) / 32px (mobile) |
| 버튼 그룹 간격 | 12px |

### Grid & Container
- 최대 폭 `{layout.container-max}` 1200px, 가운데 정렬. 좌우 거터 `{layout.gutter-desktop}` 24px / 모바일 `{layout.gutter-mobile}` 20px.
- 12 컬럼, 컬럼 gap 24px. 카드 그리드는 3-up(기본) / 4-up(작은 강좌 카드) / 2-up(이미지 + 텍스트 교차).
- 아티클, 공지, 약관 같은 읽기 페이지는 `{layout.container-narrow}` 800px.
- 히어로와 프로모션 밴드는 풀블리드 배경 + 내부 콘텐츠는 컨테이너 정렬.
- 상단 내비 높이: 72px (desktop) / 56px (mobile), sticky.

### Whitespace Philosophy
여백이 가장 중요한 그룹핑 도구다. 섹션 사이는 선이 아니라 **큰 상하 여백**과 `{colors.canvas}` ↔ `{colors.canvas-soft}` 배경 교차로 구분한다. 한 섹션에는 하나의 메시지와 최대 하나의 주요 CTA만 둔다.

### Responsive Strategy

#### Breakpoints
| Name | Width | Key Changes |
|---|---|---|
| Wide | ≥1440px | 컨테이너 1200px 유지, 바깥 여백만 증가 |
| Desktop | 1024–1439px | 기본 레이아웃, 3-up 카드 그리드 |
| Tablet | 768–1023px | 2-up 그리드, 섹션 패딩 64px, 내비 일부 축약 |
| Mobile | ≤767px | 1단 스택, 햄버거 내비, 풀폭 CTA, 모바일 타입 스케일 |

#### Touch Targets
모든 탭 가능한 요소는 최소 44×44px. 기본 버튼 높이 52px, 작은 버튼 40px(모바일에서는 44px 이상으로).

#### Collapsing Strategy
상단 내비는 태블릿 이하에서 햄버거 + 풀스크린 메뉴로. 카드 그리드는 3 → 2 → 1단. 요금제 테이블은 가로 컬럼에서 세로 스택 카드로 전환하고 추천 플랜을 맨 위로 올린다. 모바일에서 주요 CTA는 하단 고정 바(sticky bottom)로 노출할 수 있다.

#### Image Behavior
썸네일과 사진은 `{rounded.lg}` 프레임 안에서 `object-fit: cover`. 강좌 썸네일 비율 16:9, 강사 프로필 1:1(원형 가능). 로고와 심볼은 절대 크롭하거나 비율을 바꾸지 않는다.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 — Flat | 1px `{colors.hairline}` 보더, 그림자 없음 | 기본 카드, 테이블, 입력 필드 |
| 1 — Soft | `{shadows.level-1}` | 호버된 카드, 고정 내비(스크롤 시), 드롭다운 트리거 |
| 2 — Raised | `{shadows.level-2}` | 추천 요금제, 로그인 카드, 팝오버, 드롭다운 |
| 3 — Overlay | `{shadows.level-3}` | 모달, 바텀시트 |
| Focus | `{shadows.focus-ring}` | 키보드 포커스, 입력 포커스 |

그림자는 **부드럽고 넓게, 진하지 않게.** 대부분의 카드는 보더만으로 충분하고, 그림자는 "떠 있어야 하는 것"에만 쓴다.

### Decorative Depth
깊이감은 그림자보다 **브랜드 색면**으로 만든다. 히어로의 `{colors.brand-blue}` 밴드, 기능 카드 상단의 틴트 아이콘 박스(`{colors.primary-tint}`, `{colors.green-tint}`, `{colors.accent-tint}`), 심볼에서 가져온 원형 · 말풍선 모양의 장식 도형이 화면에 리듬을 준다. 장식 도형은 심볼 3색을 쓰되 투명도 10~20%로 배경에 깔고, 텍스트 뒤에 진하게 두지 않는다.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.xs}` | 4px | 체크박스, 말풍선 꼬리 모서리, 작은 태그 |
| `{rounded.sm}` | 6px | 레벨 배지, 툴팁 |
| `{rounded.md}` | 8px | 입력 필드, 유틸리티 버튼, 통역 브랜드 CTA |
| `{rounded.lg}` | 12px | 썸네일 이미지, 토스트, 아이콘 박스 |
| `{rounded.xl}` | 16px | 카드, 요금제 카드, 말풍선 |
| `{rounded.xxl}` | 24px | 모달, 로그인 카드, CTA 밴드 |
| `{rounded.full}` | 9999px | ITC영어 CTA, 배지 pill, 아바타, 원형 아이콘 버튼 |

### Brand Shape Language
- **ITC영어**: 원 + 말풍선. 둥글고 부드럽게. CTA는 알약형, 아바타 · 아이콘 버튼은 원형.
- **통역스쿨 · 통역대학**: 방패형 엠블럼. 같은 카드 라운드(`{rounded.xl}`)를 쓰되 CTA는 `{rounded.md}`로 단정하게.

## Logo Usage

### 파일 선택

| 상황 | ITC영어 | ITC통역스쿨 | ITC통역대학 |
|---|---|---|---|
| 흰 · 밝은 배경 (내비, 푸터, 문서) | `itc-english_logo_horizontal.png` | `itc-interpretation-school_logo.png` | `itc-interpretation-college_logo.png` |
| 브랜드 컬러 · 어두운 배경 · 사진 위 | `itc-english_logo_white.png` | `itc-interpretation-school_logo_white.png` | `itc-interpretation-college_logo_white.png` |
| 슬로건 노출 (랜딩 히어로, 광고, 포스터) | `itc-english_logo_slogan.png` | — | — |
| 정사각 · 세로 영역 (스플래시, 포스터 하단, SNS 카드 마무리) | `itc-english_logo_vertical.png` | — | — |
| 심볼만 (아래 '심볼 단독 사용') | `itc-english_symbol.png` | — | — |

> 화이트 버전은 **워드마크만 흰색**이고 심볼/엠블럼은 컬러를 유지한다. 반드시 공식 배경색(브랜드 밴드 컬러) 또는 충분히 어두운 배경 위에서 쓴다.

### 심볼 단독 사용

웃는 말풍선 심볼(`itc-english_symbol.png`)만 쓰는 경우다. 이미 'ITC영어'임을 알 수 있는 자리나 워드마크가 들어가기에 좁은 자리에서 쓴다.

| 쓰는 곳 | 크기 | 배경 · 모양 |
|---|---|---|
| 파비콘 (브라우저 탭) | 16 · 32px | 그대로 (투명 배경) |
| 앱 아이콘 · 홈 화면 바로가기 | 아이콘 크기의 60~70% | 흰 라운드 사각 위 가운데 |
| SNS 프로필 사진 (카카오톡 채널 · 인스타그램 등) | 원 지름의 70~75% | 흰 원 위 가운데. 원형으로 잘려도 심볼이 잘리지 않게 여백을 둔다 |
| AI · 챗봇 · 상담 아바타 | 32~40px | 원형 아바타. 대화 UI의 AI 쪽에만 |
| 모바일 헤더 등 좁은 공간 (가로형 로고 높이 28px 미만) | 24~32px | 그대로 |
| 로딩 · 빈 상태 · 완료 화면의 브랜드 표시 | 48~96px | 흰 · 연한 배경 위 |
| 포스터 · 배너 · 카드뉴스 귀퉁이 서명 | 40~64px | 이미 가로형 로고가 있으면 생략 |

- 심볼은 컬러 원형이다. **흰 · 밝은 배경**에서는 그대로 쓰고, 파란 밴드 · 사진 · 어두운 배경에서는 **흰 원(또는 흰 라운드 사각) 위에** 올려 심볼 테두리가 배경에 묻히지 않게 한다.
- 최소 크기 16px(파비콘), 그 외 화면 요소는 24px 이상.
- 심볼 옆에 글자를 붙여 새 로고처럼 만들지 않는다. 이름이 필요하면 가로형 · 세로형 로고 파일을 쓴다.
- 심볼을 아이콘 세트 대신 쓰거나, 패턴처럼 반복하거나, 일부만 잘라 쓰지 않는다.
- 통역스쿨 · 통역대학에는 심볼 단독 파일이 없다. 두 브랜드는 항상 엠블럼 + 워드마크 로고 전체를 쓴다.

### 크기와 여백
- **최소 크기**: 가로형 로고 높이 28px(웹) / 심볼 단독 24px(파비콘 16px). 가로형이 28px보다 작아져야 하면 심볼만 사용.
- **권장 크기**: 데스크톱 내비 로고 높이 32~36px, 모바일 28px, 푸터 28px.
- **보호 여백**: 로고 사방에 심볼(엠블럼) 높이의 1/4 이상 비워 둔다. 다른 텍스트 · 버튼과 붙이지 않는다.
### 로고 Don'ts
- 색 변경, 그라디언트, 외곽선, 그림자 추가 금지
- 비율 변경(늘이기/찌그러뜨리기), 회전, 일부 크롭 금지
- 심볼과 워드마크의 배치 · 간격 임의 변경 금지 (제공된 조합만 사용)
- 복잡한 사진 위에 기본(컬러 워드마크) 로고 배치 금지 — 화이트 버전 + 어두운 오버레이 사용
- 한 화면에 서로 다른 ITC 브랜드 로고를 동급으로 나란히 두지 않는다 (패밀리 소개 섹션 제외)
- 캐릭터는 로고를 대신하지 않는다. 로고가 필요한 자리에는 항상 로고 파일을 쓴다

## Components

> 상태 규칙: 모든 인터랙티브 요소는 Default / Hover / Pressed / Focus / Disabled를 갖는다. Hover와 Pressed는 `*-active` 컬러, Focus는 `{shadows.focus-ring}`, Disabled는 배경 `{colors.hairline}` + 글자 `{colors.ink-faint}`. 트랜지션은 `150ms ease-out`.

### Navigation

**`nav-bar`** — 상단 내비게이션
- 흰 `{colors.canvas}`, 하단 1px `{colors.hairline}`, 높이 72px(모바일 56px), sticky. 스크롤 시 `{shadows.level-1}` 추가.
- 좌측 로고(테마의 `logo`), 중앙 메뉴(`{typography.body-md}` 500, 간격 32px), 우측 '로그인' 텍스트 링크 + `button-accent` 소형('무료 레벨테스트') 또는 `button-primary` 소형.
- 현재 메뉴는 `{colors.primary}` 글자 + 하단 2px 인디케이터.

### Buttons

**`button-primary`** — 기본 CTA ('수강 신청', '시작하기')
- 배경 `{colors.primary}`, 글자 `{colors.on-primary}`, `{typography.button}`, 높이 52px, 패딩 14px 28px. 모양은 테마의 `cta-shape`(ITC영어 `{rounded.full}`).

**`button-primary-pressed`**
- 배경 `{colors.primary-active}` — hover와 pressed 공통.

**`button-accent`** — 전환 CTA ('무료 레벨테스트', '상담 신청')
- 배경 `{colors.accent}`, 글자 `{colors.on-accent}`(진한 색, 흰 글자 금지), `{typography.button}`, 알약형. **페이지당 핵심 전환 행동 1개에만** 사용.

**`button-accent-pressed`**
- 배경 `{colors.accent-active}`.

**`button-secondary`** — 보조 CTA ('자세히 보기', '커리큘럼 보기')
- 흰 배경, 1px `{colors.primary}` 보더, `{colors.primary}` 글자. 기본/강조 CTA 옆에 짝으로 배치.

**`button-utility`** — 필터, 정렬, 테이블 액션
- 흰 배경, 1px `{colors.hairline-strong}` 보더, `{colors.ink}` 글자, `{typography.button-sm}`, `{rounded.md}`, 높이 40px.

**`button-icon-circular`** — 재생, 녹음, 슬라이드 컨트롤
- 44px 원형, `{colors.canvas-soft}` 배경, `{colors.ink}` 아이콘. 녹음 중 상태는 `{colors.error}` 배경 + 흰 아이콘 + 펄스 애니메이션.

### Badges

**`badge-pill`** — 섹션 eyebrow, 카테고리, 'BEST'
- `{colors.primary-tint}` 배경, `{colors.primary-active}` 글자, `{typography.eyebrow}`, 알약형, 패딩 4px 12px. 이벤트 · NEW는 `{colors.accent-tint}` + `{colors.warning}` 글자.

**`badge-level`** — 레벨 표시 ('Lv.3', '중급')
- `{colors.green-tint}` 배경, `{colors.success}` 글자, `{rounded.sm}`.

### Cards & Containers

**`feature-card`** — 기능 · 특장점 카드
- 흰 배경, 1px `{colors.hairline}`, `{rounded.xl}`, 패딩 32px. 상단에 48px 아이콘 박스(`{rounded.lg}`, 틴트 배경 + 브랜드색 아이콘) → `{typography.title}` 제목 → `{typography.body-sm}` `{colors.ink-secondary}` 설명.

**`feature-card-elevated`** — 떠 있는 카드 (후기, 앱 화면 미리보기)
- 보더 없이 `{shadows.level-2}`.

**`course-card`** — 강좌 · 클래스 카드
- 16:9 썸네일(`{rounded.lg}`) → `badge-level` + 카테고리 → `{typography.title}` 강좌명(2줄 말줄임) → `{typography.body-sm}` 메타(강사, 기간, 횟수, `{colors.ink-muted}`) → 가격(`{typography.title}` 700, tabular-nums). 호버 시 `{shadows.level-1}` + 썸네일 1.03배 확대.

**`pricing-plan-card`** — 수강권 컬럼
- 흰 배경, 1px 보더, `{rounded.xl}`, 패딩 32px. 플랜명 → 가격(대형, 700) → 체크 리스트(체크 아이콘 `{colors.brand-green}`) → 풀폭 `button-secondary`.

**`pricing-plan-card-featured`** — 추천 수강권
- 2px `{colors.primary}` 보더 + `{shadows.level-2}` + 상단 `badge-pill`('가장 많이 선택'). CTA는 `button-primary`.

**`cta-band`** — 페이지 하단 전환 블록
- `{colors.primary-tint}` 배경, `{rounded.xxl}`, 패딩 64px, 가운데 정렬 `{typography.heading-2}` + `{typography.body-lg}` + `button-accent`.

### Inputs & Forms

**`text-input`** — 텍스트 · 전화번호 · 이메일 필드
- 흰 배경, 1px `{colors.hairline-strong}`, `{rounded.md}`, 높이 48px, 패딩 12px 16px, `{typography.body-md}`(모바일 iOS 확대 방지를 위해 16px 유지).
- 라벨은 필드 위 `{typography.body-sm}` 600, 간격 8px. 필수 표시는 `{colors.error}` '*'.
- Focus: 보더 `{colors.primary}` + `{shadows.focus-ring}`. Error: 보더 `{colors.error}` + 하단 `{typography.caption}` 오류 메시지.
- 체크박스 · 라디오 선택 색은 `{colors.primary}`.

### Signature Components

**`hero-band`** — 브랜드 히어로
- 풀블리드 `{colors.brand-blue}`(테마의 `brand-band`) 배경, 흰 `{typography.display-1}` 헤드라인 + `{typography.body-lg}` 서브카피(흰색 90%), `button-accent` + 흰 아웃라인 보조 버튼. 로고가 들어가면 테마의 `logo-on-band`(화이트 버전) 사용.
- 대안: 흰 배경 히어로 — 헤드라인 핵심 키워드만 `{colors.primary}`, 우측에 심볼 모티프 일러스트 또는 앱 화면.

**`chat-bubble-ai` / `chat-bubble-user`** — AI 프리토킹 · 음성인식 대화 UI
- 심볼의 말풍선 형태를 이어받은 컴포넌트. AI 말풍선은 좌측 정렬, `{colors.canvas-soft}` 배경, 좌하단 모서리만 4px. 사용자 말풍선은 우측 정렬, `{colors.primary}` 배경 + 흰 글자, 우하단 모서리만 4px.
- AI 쪽 아바타는 `itc-english_symbol.png` 32px 원형. 말풍선 최대 폭 75%, 연속 메시지 간격 8px, 화자 전환 시 16px.
- 발음 피드백 · 교정 표시: 잘한 단어 `{colors.success}` 밑줄, 고칠 단어 `{colors.warning}` 배경 하이라이트(`{colors.accent-tint}`).

**`footer`** — 사이트 푸터
- `{colors.canvas-soft}` 배경, 패딩 64px 24px, `{colors.ink-muted}` `{typography.caption}`. 로고 → 링크 컬럼 → 사업자 정보 · 고객센터 · 약관 링크(개인정보처리방침은 `{colors.ink}` 600으로 강조).
- **사업자 정보는 그 사이트를 운영하는 사업자 명의로 쓴다.** 본사 사이트와 지점 사이트의 표기가 다르다.

| 운영 주체 | 상호 | 대표자 · 사업자등록번호 · 주소 · 연락처 | 저작권 표기 |
|---|---|---|---|
| 본사 | `{business.hq-name}` — (주)아이티씨교육 | 본사 정보 | `© (주)아이티씨교육. All rights reserved.` |
| 지점 (개인사업자) | `{business.branch-name}` — 예: ITC영어 강남점. `(주)`를 붙이지 않는다 | 지점장(대표자) · 지점 사업자등록번호 · 지점 주소 · 지점 연락처 | `© ITC영어 XX점. All rights reserved.` |

- 요청에 본사 사이트인지 지점 사이트인지 없으면 **푸터를 만들기 전에 사용자에게 묻는다.** 지점이면 지점명과 사업자 정보도 함께 묻는다.
- 사업자 정보를 지어내지 않는다. 사용자가 주지 않은 값은 `[대표자명]` · `[사업자등록번호]` · `[주소]` · `[고객센터 번호]` 같은 빈칸으로 두고, 채워야 할 항목을 사용자에게 알려준다.
- `(주)ITC`처럼 실제 상호가 아닌 이름을 쓰지 않는다.

### Curriculum Map (커리큘럼 맵)

과정 · 레벨을 소개하는 페이지(스피킹 커리큘럼 맵, 과정 안내, 레벨 안내)의 표준 구성이다. CSS는 `.cm-*` 클래스, 색은 `data-stage="beginner|pre|inter|advanced"` / `data-program="junior|speaking|biz|college"`로 지정한다. 미리보기 'Sample · 커리큘럼 맵' 참고.

1. **페이지 머리** — `{typography.heading-1}` 제목('스피킹 커리큘럼 맵') + `{typography.body-lg}` `{colors.ink-secondary}` 설명.
2. **`curriculum-program-card`** — 과정 카드. 대표 과정(12단계) 1장을 한 줄 전체로 크게, 나머지 과정은 아래에 작게 나란히. 배경은 과정색, 위에 짧은 대상 설명 · 과정명(heading-3, 대표는 heading-2) · '커리큘럼' 알약(반투명 검정 18%). 오른쪽에 ITC 아이콘을 크게(88~128px) 28% 불투명도로 장식.
3. **`curriculum-tab`** — 과정 탭. 위에 작은 설명('12단계 커리큘럼'), 아래 과정명. 선택된 탭은 과정색 2px 테두리 + 과정명 알약(과정색 배경). 탭 아래 2px 과정색 줄.
4. **`curriculum-level-graph`** — 레벨 막대 그래프. 단계(Beginner …)마다 레벨 막대를 묶고, 막대 위에 레벨 이름 라벨(`-ink` 색 + 흰 글자, 아래 꼬리), 막대 아래 기준선과 'Lv.N', 그 아래 단계 이름(title, `-ink`) + 기간('10개월 과정'). 막대 높이는 레벨이 오를수록 일정하게 높아진다. 좁은 화면에서는 그래프 영역만 가로 스크롤.
5. **`curriculum-stage-head`** — 선택한 단계의 머리. 단계 틴트 배경 + 단계 이름(heading-2, `-ink`) + 레벨 선택 알약('1단계 · 기본대화').
6. **성취 목표** — `.cm-eyebrow`('이만큼 성장해요!', 단계색 2px 테두리) → 제목 → 설명 → 2×2 숫자 목록(`.cm-stats`: 틴트 원 안 ITC 아이콘 + 항목 + 큰 숫자 '+540개'). 오른쪽에는 수업 영상 썸네일(16:9, `{rounded.lg}`, 재생 아이콘)과 `button-primary`('프로그램 체험') · `button-secondary`('교재 보기').
7. **`curriculum-step-card`** — '수업 흐름 한눈에 보기'. 해시 태그 알약('# 총 30개 유닛', 단계 틴트) → 단계 순서 카드(번호 원 + 제목 + 점 목록 + 오른쪽 아래 틴트 박스 속 ITC 아이콘), 2~4열.

- 버튼은 단계색으로 칠하지 않는다 — 기존 `button-primary` · `button-secondary` · `button-accent`를 쓴다.
- 한 화면에 단계색 4가지가 함께 나오는 곳은 레벨 그래프뿐이다. 단계 상세 영역은 선택한 단계 하나의 색만 쓴다.

### Examples (illustrative)

> 표준 화면 10종을 학습 플랫폼 맥락으로 재해석. 각 `ex-*`는 위 기본 컴포넌트를 조합한다.

**`ex-pricing-tier`** — 수강권/요금제 카드 기본형.
- Properties: `backgroundColor`, `textColor`, `borderColor`, `rounded`, `padding`

**`ex-pricing-tier-featured`** — 추천 수강권 (2px primary 보더 + level-2 + 'BEST' 배지).
- Properties: `backgroundColor`, `textColor`, `borderColor`, `rounded`, `padding`

**`ex-product-selector`** — 과정 구성 선택 (레벨 / 주 횟수 / 기간 세그먼트).
- Properties: `backgroundColor`, `rounded`, `padding`, `selectedBorder`, `selectedBackground`

**`ex-cart-drawer`** — 수강 신청 요약 (과정, 할인, 최종 결제 금액).
- Properties: `backgroundColor`, `rounded`, `padding`, `item-divider`

**`ex-app-shell-row`** — 학습 LMS 사이드바 메뉴 행 (내 강의실, 출결, 레벨테스트, AI 프리토킹).
- Properties: `backgroundColor`, `activeBackground`, `activeText`, `rounded`, `padding`

**`ex-data-table-cell`** — 시간표 · 출결 · 성적 테이블.
- Properties: `headerBackground`, `headerTypography`, `headerWeight`, `bodyTypography`, `cellPadding`, `rowBorder`

**`ex-auth-form-card`** — 로그인 / 회원가입 카드.
- Properties: `backgroundColor`, `rounded`, `padding`, `shadow`

**`ex-modal-card`** — 모달 다이얼로그.
- Properties: `backgroundColor`, `rounded`, `padding`, `shadow`

**`ex-empty-state-card`** — 빈 상태 (수강 내역 없음, 검색 결과 없음).
- Properties: `backgroundColor`, `rounded`, `padding`, `captionTypography`

**`ex-toast`** — 토스트 알림 (저장 완료, 녹음 업로드 완료).
- Properties: `backgroundColor`, `textColor`, `rounded`, `padding`, `typography`

## Iconography & Imagery

### ITC 아이콘 (`assets/icons/`)

Figma 'Icon_component'의 공식 아이콘 39종을 SVG로 옮겨 두었다. **아이콘이 필요하면 이 세트를 먼저 쓴다.** 24px 그리드, 2px 두께 선을 면으로 만든 형태(링크만 선), 둥근 끝. 색은 `currentColor`라 글자색(`color`)을 따른다.

| 용도 | 아이콘 이름 |
|---|---|
| 말하기 · 듣기 · 소리 | `microphone`(녹음 · 말하기), `headphone`(듣기), `sound-line`(소리 재생 · 스피커), `soundwave`(음성 인식 중 · 파형) |
| 재생 제어 | `play`, `pause`, `stop`, `retry`(다시 하기) |
| 학습 · 문서 | `book`(교재 · 커리큘럼), `write`(쓰기 · 작성), `pencil`(수정), `report`(리포트 · 성적표), `print`, `qr-code` |
| 상태 표시 (원형) | `mark-check`(완료 · 정답), `mark-check-outline`(체크 항목 · 미완료), `mark-close`(오답 · 오류), `mark-plus`(추가), `mark-question`(도움말), `warning-outline`(주의) |
| 기본 동작 | `check`, `close`, `search`, `send`(보내기), `upload`, `copy`, `link`, `menu`, `question`, `lock-filled`(잠김 · 회원 전용) |
| 이동 | `arrow-prev` · `arrow-next`(← →, 이전 · 다음), `arrow-left` · `arrow-right` · `arrow-up` · `arrow-down`(꺾쇠, 펼치기 · 넘기기), `arrow-review`(작은 삼각형, 더보기 · 펼침 표시) |
| 텍스트 편집기 | `bold`, `strikethrough` |

- **넣는 법**: HTML에는 SVG 코드를 그대로 붙여 넣는다(인라인). `fill="currentColor"`라 부모의 `color`로 색이 바뀐다. 여러 번 쓰면 `<symbol id="itc-이름">`으로 한 번 정의하고 `<svg class="i"><use href="#itc-이름"/></svg>`로 쓴다. 파일 주소: `https://itcenglish-org.github.io/itc-design-guide/assets/icons/<이름>.svg`
- **크기**: 기본 24px, 작은 UI 20px, 카드 · 강조 32~48px. 늘이거나 찌그러뜨리지 않는다.
- **색**: 기본 `{colors.ink-secondary}`, 활성 · 강조는 `{colors.primary}`, 파란 면 위에서는 흰색. 틴트 박스 안에서는 그 틴트의 진한 색(`--itc-tint-1-ink` 등).
- `mark-*` 아이콘의 체크 · X 표시는 흰색으로 뚫려 있다. 흰 · 밝은 배경에서 쓴다.
- 세트에 없는 아이콘만 Lucide에서 비슷한 모양을 골라 **2px 선 · 둥근 끝 · 24px**로 맞춰 쓴다. 한 화면에서 다른 아이콘 세트(이모지 포함)를 섞지 않는다.
- 아이콘을 새로 그리거나 모양을 바꾸지 않는다. 새 아이콘이 필요하면 디자인팀에 Figma 추가를 요청한다.

### 이미지 · 일러스트

- **사진**: 밝고 자연광 위주, 실제 수업 · 대화 장면. 과도한 필터 금지. 텍스트를 올릴 때는 `rgba(0,0,0,0.4)` 이상의 오버레이.
- **일러스트**: 심볼 3색 + `{colors.ink}` 라인만 사용하는 플랫 스타일. 원 · 말풍선 형태를 반복 모티프로.

## Characters (대표 캐릭터)

> 출처: `ITC캐릭터_디자인_시트ai.ai` (Illustrator 원본, 2026-05). 에셋은 `assets/characters/`. 파일 경로는 프론트매터 `characters:` 참고.

ITC영어의 핵심 아이덴티티를 직관적으로 전달하기 위해 **선생님과 학생** 컨셉으로 기획한 캐릭터다. 두 캐릭터 모두 심볼의 **말풍선** 모양을 머리 형태로 이어받았다 — 머리 꼭대기의 뾰족한 꼭지가 말풍선 꼬리다.

| | 메인 캐릭터 — **덕구** (학생) | 서브 캐릭터 — **ITC 선생님** |
|---|---|---|
| 에셋 | `{characters.main-student.flat}` | `{characters.sub-teacher.flat}` |
| 모티프 | 흰 오리. 말풍선 꼭지 머리, 헤드폰을 쓰고 영어를 듣고 따라 말한다 | 말풍선 머리에 심볼 3색 헤어캡, 지적인 느낌의 둥근 안경 |
| 역할 | **단독 사용 시 기본.** 배우는 사람 · 학생 · 우리 아이의 시점 | 가르치는 사람 · 학원 · ITC의 목소리. 수업 · 커리큘럼 · 공지 |
| 성격 | 호기심, 귀여움, 성장 | 친절함, 신뢰, 똑똑함 |

- **공식 이름**: 오리 학생은 **덕구** (영문 **Duckgu**), 안경 쓴 선생님은 **ITC 선생님** (영문 **ITC Teacher**). 한글 디자인은 한글 이름, 영문 카피 · 영문 디자인은 영문 이름을 쓴다. 영어 학습 콘텐츠처럼 두 언어를 함께 쓰는 곳에서는 '덕구(Duckgu)'처럼 병기해도 된다.
- 위 네 가지 표기 외의 별명 · 다른 철자 · 다른 이름은 만들지 않는다 (예: '덕구쌤', 'Duck-gu', 'Deokgu', '안경 선생님', 'Mr. ITC' ✕).
- 'ITC 선생님'은 캐릭터 이름이므로 실제 강사를 부르는 말과 헷갈리지 않게 쓴다. 실제 강사 소개 화면에는 캐릭터 이름을 붙이지 않는다.
- **ITC영어 · ITC통역스쿨**에서 쓴다. ITC통역대학 테마에는 넣지 않는다 (사용자가 명시적으로 요청한 경우 제외).
- 통역스쿨 디자인에서도 캐릭터 색은 바꾸지 않는다. 덕구 · ITC 선생님의 스카이 블루 · 그린은 캐릭터 고유색이므로 '통역스쿨 화면에 ITC영어 블루 · 그린을 섞지 않는다'는 규칙의 예외다. 단, 캐릭터 주변의 파츠 · 말풍선 · 효과 · 배경 장식은 통역스쿨 팔레트(틸 `{colors.school-primary}` 계열 + 세컨더리 `{colors.interp-secondary}`)로 맞춘다.
- 통역스쿨은 전문 · 신뢰가 성격이므로, 같은 상황이라도 귀여운 효과(하트 · 반짝이 과다)보다 차분한 구성을 고른다.

### 언제 넣는가 — 디자인 전에 먼저 묻기

캐릭터는 모든 ITC영어 · ITC통역스쿨 디자인에 넣는 요소가 **아니다.** 넣을지는 **사용자가 정한다.** 두 브랜드의 디자인을 만들기 전에는 캐릭터를 쓸지 **반드시 먼저 묻고**, 답을 받은 뒤에 디자인을 시작한다. 아래 순서로 처리한다.

1. **테마 확인** — ITC영어 · ITC통역스쿨 테마가 아니면(= 통역대학) 묻지 않고 넣지 않는다. 여기서 끝.
2. **사용자 지시 확인** — 요청에 이미 "캐릭터 넣어줘" / "캐릭터 빼줘"가 있으면 묻지 않고 그대로 따른다. 여기서 끝.
3. **디자인 종류 분류** — 아래 표로 A · B · C를 정한다. 분류는 **선택지를 어떻게 구성할지**를 정할 뿐, 묻는 것 자체를 건너뛰지 않는다 (C 제외).
4. **질문** — 디자인을 만들기 전에 한 번 묻는다 (아래 질문 방식). 답을 받기 전에는 디자인을 시작하지 않는다.

| 분류 | 선택지 구성 | 디자인 종류 |
|---|---|---|
| **A. 넣기** | '넣기'를 첫 번째 선택지로 두고, 상황별 추천 구성(캐릭터 · 파츠)을 함께 적는다 | 공개수업 · 학부모 초청 · 설명회 안내 / 방학 · 휴원 · 개강 · 보강 공지 / 명절 · 크리스마스 · 새해 등 시즌 인사 / 이벤트 · 프로모션 · 신규 모집 / 키즈 · 주니어 대상 안내문 · 가정통신문 / 수료증 · 상장 · 칭찬 카드 / SNS 카드뉴스 · 피드 이미지 · 배너 / 교실 게시용 포스터 |
| **B. 선택** | '넣기' / '넣지 않기'를 나란히 제시한다. '넣기'에는 어울리는 구성을 짧게 붙인다 | 메인 · 랜딩 페이지 히어로 / 과정 · 커리큘럼 소개 페이지 / 레벨테스트 · 상담 신청 페이지 / 뉴스레터 · 이메일 헤더 / 발표 자료 표지 / 앱 온보딩 · 빈 상태 · 완료 화면 / 블로그 · 유튜브 썸네일 / 성인 대상 홍보물 |
| **C. 넣지 않음** | 묻지 않고 넣지 않는다 (사용자가 직접 넣어 달라고 하면 그때만 넣는다) | 약관 · 개인정보처리방침 · 환불 규정 · 사업자 정보 / 결제 · 청구서 · 영수증 / 오류 · 시스템 장애 · 사고 · 사과 안내 / 로그인 · 회원가입 폼 / 성적표 · 출결 · 데이터 테이블 · 대시보드 / 채용 공고 · 계약서 · 공문 / 통역대학 디자인 |

표에 없는 디자인은 **B**로 처리한다. 진지하거나 공식적인 톤이 필요한 내용이면 C에 가깝게 판단한다.

**질문 방식**
- 다른 확인 질문(예: 푸터의 본사 / 지점 여부)이 있으면 **한 번에 묶어서** 묻는다. 캐릭터 질문만 따로 여러 번 하지 않는다.
- 선택지형으로 짧게 묻는다. 선택지를 누를 수 있는 질문 도구가 있으면 그것을 쓰고, 없으면 글로 묻는다.
- 선택지에 '추천' · '(추천)' · 'Recommended' 같은 표시를 붙이지 않는다. 넣을지는 사용자가 판단하도록 중립적으로 보여준다.
- 같은 대화에서 이미 답을 받았다면, 같은 디자인의 수정 · 다른 사이즈 버전에서는 다시 묻지 않고 그 답을 따른다. 새로운 디자인이면 다시 묻는다.

> **A 예시** — 이 공개수업 안내에 ITC영어 대표 캐릭터를 넣을까요?
> ① 넣기 — ITC 선생님 + 덕구, 책 · 칠판 파츠 ② 넣지 않기
>
> **B 예시** — 이 랜딩 페이지 히어로에 ITC영어 대표 캐릭터를 넣을까요?
> ① 넣기 — 덕구 2D, 헤드라인 오른쪽 ② 넣지 않기

**답을 받을 수 없을 때** (예약 실행처럼 사용자가 자리에 없는 경우)
- A는 넣고, B는 넣지 않고 진행한다. 결과를 전달할 때 어떻게 했는지 한 줄로 알린다 — "대표 캐릭터를 넣었어요. 빼고 싶으면 말씀해 주세요." / "대표 캐릭터를 넣은 버전도 만들 수 있어요."

### 시안을 보여준 뒤 — 배리에이션 안내

캐릭터가 들어간 디자인을 만들었으면, 시안을 사용자에게 보여준 **직후 채팅창에** 캐릭터를 바꿀 수 있다는 안내 문구를 한 줄 출력한다. 사용자가 먼저 요청하지 않아도 매번 출력한다.

> 덕구 · ITC 선생님의 포즈, 의상, 표정 등 바꾸고 싶은 부분을 말씀해 주시면 수정해 드릴게요.

- 선택지를 나열하거나 항목별로 따로 묻지 않는다. 위 문구 한 줄만 출력하고, 사용자가 말해 주는 내용대로 수정한다.
- 시안에 캐릭터가 한 명만 있으면 그 캐릭터 이름만 쓴다 (예: "덕구의 포즈, 의상, 표정 등 …").
- 같은 디자인에서 이미 안내했다면 수정본마다 반복하지 않는다. 새로운 디자인이면 다시 출력한다.
- 사용자가 자리에 없는 실행(예약 실행 등)에서도 결과 끝에 같은 문구를 붙인다.

**바꿀 수 있는 범위**

| 항목 | 예시 | 지켜야 할 것 |
|---|---|---|
| 포즈 | 손(날개) 흔들기, 만세, 가리키기, 엄지척, 소품 들기, 화면 가장자리에서 빼꼼, 나란히 서기 · 마주 보기 | 팔 · 날개 · 몸 기울기만 바꾼다. 머리 형태와 비율은 `turnaround` 기준 그대로 |
| 의상 · 파츠 | 모자류, 목도리 · 망토 · 튜브 같은 겉옷, 손에 드는 소품, 주변 효과 | '파츠 추가 규칙'의 가림 면적 30% · 색 규칙 |
| 표정 | 기본 미소, 활짝 웃음, 신남 `> <`, 윙크, 놀람(긍정적인 놀람) | 부정 표정(화남 · 울음 · 공포)은 만들지 않는다 |

바꾼 결과도 항상 2D 플랫 스타일이고, '원형 유지' 표의 요소는 그대로 둔다.

### 상황별 추천 구성

| 상황 | 구성 | 에셋 | 추천 파츠 · 연출 |
|---|---|---|---|
| 공개수업 · 학부모 초청 | ITC 선생님 + 덕구 | 2D `flat` | 선생님 손에 책 · 지시봉, 뒤에 칠판 장식, 초대장 · 깃발 |
| 방학 · 휴원 공지 | 덕구 단독 (또는 둘 다) | 2D `flat` | 여름: 밀짚모자 · 튜브 · 선글라스 / 겨울: 털모자 · 목도리 |
| 개강 · 신규 모집 | ITC 선생님 + 덕구 | 2D `flat` | 책가방, 'OPEN' 피켓, 칠판 장식 |
| 레벨테스트 안내 | 덕구 단독 | 2D `flat-speaking` | 연필, 체크리스트 보드 |
| 이벤트 · 프로모션 | ITC 선생님 + 덕구 | 2D `flat` | 선물상자, 풍선, 쿠폰 |
| 수료 · 시상 · 칭찬 | ITC 선생님 + 덕구 | 2D `flat` | 학사모, 트로피, 메달, 꽃가루 |
| 명절 · 시즌 인사 | ITC 선생님 + 덕구 | 2D `flat` | 설날 복주머니 · 추석 송편 · 산타모자 · 새해 숫자 풍선 |
| 빈 상태 · 완료 화면 (UI) | 덕구 단독 | 2D `flat` (120~160px) | 대체로 파츠 없음 |

### 스타일 — 2D 플랫만 사용

- 캐릭터는 **2D 플랫 에셋(`flat`, `flat-speaking`)만** 쓴다. 단색 면, 외곽선 없음, 음영은 한 단계 이내.
- 원본 디자인 시트에 있는 **3D 응용동작 이미지는 쓰지 않는다.** 3D 렌더, 클레이 · 입체 질감, 사진 같은 표현으로 캐릭터를 새로 만들지도 않는다.
- 상황 연출은 2D 캐릭터에 **파츠 · 소품 · 배경 장식을 더해서** 만든다 (아래 '파츠 추가 규칙'). 파츠도 같은 2D 플랫 스타일로 맞춘다.

### 원형 유지 — 바꾸지 않는 요소

캐릭터는 **기본 원형을 유지하고 파츠를 더하는 방식**으로만 응용한다. 아래 요소는 어떤 응용에서도 바꾸거나 가리지 않는다. 형태 · 비율 기준은 `turnaround` 시트를 따른다.

| ITC 선생님 | 덕구 |
|---|---|
| 말풍선 머리 실루엣과 뾰족한 꼭지 | 말풍선 머리 실루엣과 뾰족한 꼭지 |
| 헤어캡 3색 순서 — 스카이 블루 `{colors.brand-sky}` → 그린 `{colors.brand-green}` → 오렌지 `{colors.brand-orange}` 라인 | 흰 몸 · 작은 날개 |
| 스카이 블루 둥근 안경 (벗기지 않는다) | 헤드폰 — 스카이 블루 밴드 + 그린 이어컵 (벗기지 않는다) |
| 흰 얼굴, 짙은 회색 눈 · 미소 | 짙은 회색 눈, 오렌지 부리 |
| 스카이 블루 몸 + 오렌지 넥타이 | 오렌지 발 |
| 머리 : 몸 비율 (머리가 몸보다 크다) | 머리와 몸이 하나로 이어진 통통한 형태 |

### 파츠 추가 규칙

- **추가 가능한 파츠**
  - 머리 위: 모자류(학사모, 산타모자, 밀짚모자, 털모자, 생일 고깔), 머리띠, 왕관
  - 손 · 날개: 책, 지시봉, 연필, 마이크, 깃발, 피켓, 풍선, 선물상자, 트로피, 시즌 소품
  - 몸 레이어: 목도리, 망토, 튜브, 우비, 한복 조끼 같은 가벼운 겉옷
  - 주변 효과: 말풍선, 반짝임, 음표, 하트, 'ABC' 글자 (`flat-speaking`처럼 심볼 3색으로)
- **가리는 면적은 머리 · 몸 각각 30% 이하.** 모자를 씌워도 선생님의 3색 헤어캡 라인 일부와 안경, 학생의 헤드폰(밴드 또는 이어컵)이 보여야 한다. 겉옷을 입혀도 선생님의 넥타이는 보이게 한다.
- **파츠 색**은 심볼 3색 · `{colors.ink}` · 흰색을 우선 쓴다. 산타모자의 빨강처럼 시즌에 필요한 색은 **파츠에만** 쓰고, 캐릭터 본체 색은 바꾸지 않는다.
- **표정**은 처음 시안에서는 2D 에셋의 기본 미소를 그대로 쓴다. 사용자가 배리에이션 안내를 보고 요청하면 활짝 웃음 · 신남 `> <` · 윙크 · 긍정적인 놀람까지 바꿀 수 있다. 화남 · 울음 · 공포 같은 부정 표정은 만들지 않는다.
- **소품 위 글자**는 칠판 · 피켓 · 책처럼 글자가 자연스러운 소품에만, 10자 내외로. 캐릭터 몸에는 글자를 쓰지 않는다.
- **구현**: 웹 · HTML 디자인에서는 캐릭터 PNG를 그대로 두고, 파츠를 별도 SVG · 이미지 레이어로 위에 겹친다 (`position: absolute`). 처음 시안에서는 캐릭터 자체를 다시 그리지 않는다. 사용자가 포즈 · 표정 변경을 요청하면, 바뀌는 부분(팔 · 날개 · 눈 · 입)만 같은 2D 플랫 스타일로 새로 그려 기본 에셋에 겹치거나 대체하고, 나머지는 기본 에셋을 그대로 쓴다. 결과는 `turnaround` 시트와 위 '원형 유지' 표로 검수한다.

### 배치와 크기

| 용도 | 캐릭터 높이 |
|---|---|
| 포스터 · 히어로 · SNS 피드 | 영역 높이의 50~80% |
| 공지 카드 · 배너 | 160~280px |
| 빈 상태 · 완료 화면 | 120~160px |
| 최소 | 48px — 더 작아야 하면 캐릭터 대신 `itc-english-symbol` 사용 |

- **두 캐릭터를 함께 쓸 때** 덕구 키는 ITC 선생님 키의 약 40~45% (`pair-ratio`). 시트 기본 배치는 ITC 선생님 왼쪽 · 덕구 오른쪽.
- **한 화면에 한 번만** 등장시킨다 (ITC 선생님 + 덕구 한 세트 또는 한 명). 패턴처럼 반복하거나 여러 크기로 흩뿌리지 않는다.
- 캐릭터는 헤드라인 · 본문 · CTA 옆(기본은 오른쪽)이나 아래 코너에 둔다. **텍스트와 겹치지 않게** 하고, 텍스트 · 버튼과 24px 이상 띄운다. 캐릭터의 시선이나 동작은 헤드라인 또는 CTA 쪽을 향하게 한다.
- 로고 보호 여백 안에 들어가지 않는다. 로고 바로 옆에 로고와 같은 크기로 두지 않는다.
- **배경**: `{colors.canvas}` · `{colors.canvas-soft}` · 틴트 배경 위에서 그대로 쓴다. `{colors.brand-blue}` 밴드나 사진 위에서는 선생님의 스카이 블루 몸이 배경에 묻히므로 흰 스티커 외곽선을 두른다.

```css
/* 브랜드 밴드 · 사진 위 캐릭터: 흰 스티커 외곽선 */
.itc-character--sticker {
  filter: drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff)
          drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff);
}
```

- **대체 텍스트**: 장식용이면 `alt=""`. 내용을 전달하면 행동을 적는다 — 예: `alt="ITC 선생님이 칠판 앞에서 수업하고 덕구가 듣는 모습"`.
- **말풍선 대사**를 붙일 때는 심볼 말풍선 모양을 쓰고, 15자 내외의 '-요'체로 쓴다 (예: 덕구 — "같이 말해봐요!", ITC 선생님 — "오늘도 잘했어요!").

## Voice & Microcopy

- 존댓말 '-요'체, 짧고 행동 중심: "지금 바로 말해보세요", "무료 레벨테스트 받기".
- 버튼 라벨은 동사로 끝낸다: '신청하기', '시작하기', '확인하기'. '확인' / '취소' 단독 사용은 모달에서만.
- 숫자는 구체적으로: "주 3회 · 50분", "12주 과정".
- 오류 메시지는 원인 + 해결: "전화번호 형식을 확인해 주세요 (예: 010-1234-5678)".

## Do's and Don'ts

### Do
- 기본은 항상 **ITC영어 테마**를 쓴다. 요청에 **'통역스쿨 브랜드' · '통역대학 브랜드'**라는 말이 있을 때만 `themes:`의 토큰을 교체한다. 'ITC 통역스쿨 커리큘럼'처럼 과정 이름만 있거나 주제가 통역이라는 이유로는 바꾸지 않는다.
- `{colors.primary}`는 버튼 · 링크 · 선택 상태 같은 **액션**에만 쓴다.
- 전환 CTA(레벨테스트, 상담 신청)에는 `button-accent`를 쓰되 한 화면에 하나만 둔다.
- 심볼 3색(`{colors.brand-sky}`, `{colors.brand-green}`, `{colors.brand-orange}`)은 아이콘 · 일러스트 · 배지 · 틴트 배경에서 브랜드 개성을 담당하게 한다.
- 파란 배경(`{colors.brand-sky}` · `{colors.brand-blue}` · `{colors.primary}` 등) 위 글자는 흰색으로 쓴다 (`Colors`의 '파란 배경 위 글자' 표 기준).
- 본문 · UI 글자는 KoPub 돋움(500 · 700), 포스터 · 배너 · SNS 이미지의 큰 제목만 Gmarket Sans로 쓴다.
- 아이콘은 `assets/icons/`의 ITC 아이콘을 먼저 쓴다.
- 모든 한글 텍스트에 `word-break: keep-all`, 제목에는 음수 자간을 명시적으로 적용한다.
- 섹션은 여백과 `{colors.canvas}` / `{colors.canvas-soft}` 교차로 구분한다.
- 로고는 `assets/logos/`의 제공 파일만, 배경에 맞는 버전(기본/화이트)으로 쓴다. 좁은 자리 · 파비콘 · 프로필에는 심볼 단독 파일을 쓴다.
- 대비는 WCAG AA(본문 4.5:1, 큰 글자 3:1)를 기준으로 하되, 파란 배경 위 흰 글자는 '파란 배경 위 글자' 표를 따른다.
- 커리큘럼 · 레벨 화면에서는 단계색(`stage-*`)으로 단계를 구분하고, 같은 단계는 과정이 달라도 같은 색을 쓴다.
- 푸터 사업자 정보는 운영 주체(본사 `(주)아이티씨교육` / 지점 `ITC영어 XX점`)에 맞춰 쓰고, 어느 쪽인지 모르면 먼저 묻는다.
- ITC영어 · ITC통역스쿨 디자인을 만들기 전에 대표 캐릭터를 쓸지 먼저 묻는다 (`Characters`의 판단 순서). 공개수업 · 방학 공지 같은 A 유형은 '넣기'를 첫 번째 선택지로 둔다 ('추천' 표시는 붙이지 않는다).
- 캐릭터를 응용할 때는 원형을 유지하고 파츠(모자 · 소품 · 겉옷 · 효과)만 더한다.
- 캐릭터가 들어간 시안을 보여준 뒤에는 채팅창에 "포즈, 의상, 표정 등 바꾸고 싶은 부분을 말씀해 주시면 수정해 드릴게요" 안내를 출력한다 (`Characters`의 배리에이션 안내).

### Don't
- 파란 배경 위 글자를 명도 대비 계산만 보고 검정 · 진회색으로 바꾸지 않는다.
- 오렌지 · 노랑 면(`{colors.brand-orange}`, `{colors.accent}`, `{colors.program-junior}`)에 흰 글자를 쓰지 않는다 — 항상 `{colors.on-accent}`.
- 통역스쿨 · 통역대학 화면에 ITC영어 블루나 그린을 섞지 않는다 (브랜드 혼동). 세 브랜드의 프라이머리를 한 화면에서 섞지 않는다. 예외: 통역스쿨 화면의 대표 캐릭터 본체 색, ITC영어 커리큘럼 맵의 과정 구분색(`program-*`). 통역대학 팔레트의 스틸 블루(`{colors.college-secondary}`) · 그린(`{colors.college-quaternary}`)은 통역대학 고유색이므로 통역대학 화면에 쓴다.
- 단계색 · 과정색으로 버튼 · 링크를 칠하지 않는다.
- 입력 필드를 알약형으로 만들지 않는다 — 필드는 `{rounded.md}`.
- 진하고 짧은 그림자(`0 2px 4px rgba(0,0,0,0.3)` 같은)를 쓰지 않는다.
- 본문을 Bold(700)로 쓰거나 16px보다 작게 쓰지 않는다 (캡션 · 메타 정보 제외). KoPub 돋움에 없는 굵기(400 · 600 · 800 등)를 지정하지 않는다.
- Gmarket Sans를 본문 · 버튼 · 표 · 일반 웹페이지 제목에 쓰지 않는다. 두 서체 외 다른 서체(Pretendard, 나눔고딕 등)를 쓰지 않는다.
- 다른 아이콘 세트 · 이모지를 ITC 아이콘과 섞거나, ITC 아이콘 모양을 바꾸지 않는다.
- `{colors.ink-faint}`를 읽어야 하는 정보에 쓰지 않는다.
- 로고 색 변경, 늘이기, 그림자, 외곽선, 임의 재조합을 하지 않는다. 심볼 옆에 글자를 붙여 새 로고처럼 만들지 않는다.
- 상호 · 대표자 · 사업자등록번호 같은 사업자 정보를 지어내지 않는다. 지점 사이트에 본사 사업자 정보를 넣지 않는다.
- 모든 디자인에 캐릭터를 습관적으로 넣지 않는다. 약관 · 결제 · 오류 안내 같은 C 유형과 통역대학 디자인에는 넣지 않는다.
- 캐릭터의 본체 색 · 머리 형태 · 비율을 바꾸거나, 선생님의 안경 · 넥타이 · 3색 헤어캡, 학생의 헤드폰을 벗기거나 완전히 가리지 않는다.
- 캐릭터를 공식 이름(덕구 / Duckgu · ITC 선생님 / ITC Teacher) 외의 이름이나 별명으로 부르지 않는다.
- 3D 캐릭터 이미지(원본 시트의 3D 응용동작 포함)를 쓰거나, 캐릭터를 3D · 입체 스타일로 새로 만들지 않는다. 캐릭터를 여러 번 반복 배치하지 않는다.

## Quick Start (CSS)

CSS 구현은 이 문서의 토큰을 그대로 옮긴 `css/` 폴더의 파일을 사용한다. 값을 바꿀 때는 **이 문서와 `css/itc-tokens.css`를 함께 수정**한다.

| 파일 | 내용 |
|---|---|
| `css/itc-fonts.css` | 글꼴 불러오기 (KoPub 돋움 · Gmarket Sans, 다이나믹 서브셋) |
| `css/itc-tokens.css` | CSS 변수(`--itc-*`), 단계 · 과정색, 브랜드 테마 (`[data-brand="school"]`, `[data-brand="college"]`) |
| `css/itc-base.css` | 본문 기본값(KoPub 돋움 500, keep-all, 자간), 아이콘 `svg.i`, 타이포 유틸리티 `.t-*` · 포스터 제목 `.t-poster-*` |
| `css/itc-components.css` | `.btn-*`, `.badge`, `.input`, `.table`, `.alert`, `.toast`, `.bubble`, `.f-card`, `.c-card`, `.p-card`, `.cta-band`, 커리큘럼 맵 `.cm-*` |
| `css/itc.css` | 위 4개를 합친 번들 (빌드 산출물, 배포 사이트에서 제공). 글꼴도 함께 불러온다 |

```html
<link rel="stylesheet" href="https://itcenglish-org.github.io/itc-design-guide/css/itc.css">

<!-- 아이콘: SVG를 인라인으로 넣고 class="i" (크기 24px, 색은 color) -->
<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><!-- assets/icons/microphone.svg 내용 --></svg>

<!-- 통역 브랜드 테마는 '통역스쿨 브랜드' · '통역대학 브랜드' 요청일 때만 html에 data-brand 지정 -->
<html lang="ko" data-brand="school">   <!-- 또는 "college", 생략하면 ITC영어 -->
```

핵심 변수:

```css
var(--itc-font)           /* KoPub 돋움 — 본문 · UI */
var(--itc-font-display)   /* Gmarket Sans — 포스터 · 배너 제목 전용 */
var(--itc-primary)        /* 버튼 · 링크 */
var(--itc-primary-active) /* hover · pressed */
var(--itc-primary-tint)   /* 선택 배경 · 배지 */
var(--itc-brand-band)     /* 히어로 배경 */
var(--itc-accent)         /* 전환 CTA, 글자는 var(--itc-on-accent) */
var(--itc-cta-radius)     /* ITC영어 9999px, 통역 브랜드 8px */
var(--itc-stage-beginner|pre|inter|advanced)[-ink|-tint]   /* 커리큘럼 단계색 */
var(--itc-program-junior|speaking|biz|college)             /* 과정 구분색 */
var(--itc-ink) var(--itc-ink-secondary) var(--itc-ink-muted) var(--itc-ink-faint)
var(--itc-canvas) var(--itc-canvas-soft) var(--itc-hairline)
var(--itc-radius-md|lg|xl|xxl|full)  var(--itc-shadow-1|2|3)  var(--itc-focus-ring)
```