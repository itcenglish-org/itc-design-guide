#!/usr/bin/env node
/**
 * ITC Design Guide build
 *
 *   dist/site/                         GitHub Pages 배포물 (미리보기 + css + assets + DESIGN-ITC.md + downloads/)
 *                                      css/itc.css = itc-fonts + itc-tokens + itc-base + itc-components 한 파일
 *   dist/bundle/itc-design-guide/      첨부·스킬용 폴더 (SKILL.md, DESIGN-ITC.md, css, assets, 단독 실행 preview.html)
 *   dist/itc-design-guide-vX.Y.Z.zip   위 폴더의 zip (GitHub Release 첨부용)
 *
 * 옵션: --no-zip  zip 생성 생략
 * 의존성 없음 (Node 18+). zip은 시스템의 zip → tar(Windows) → PowerShell 순으로 시도.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const r = (...p) => path.join(root, ...p);
const read = (p) => fs.readFileSync(r(p), 'utf8');
const write = (p, s) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };
const fail = (msg) => { console.error(`\n✖ ${msg}\n`); process.exit(1); };
const noZip = process.argv.includes('--no-zip');

// ── 1. 버전 확인 ─────────────────────────────────────────────
const version = JSON.parse(read('package.json')).version;
const design = read('DESIGN-ITC.md');
const fm = design.match(/^---\n([\s\S]*?)\n---/);
if (!fm) fail('DESIGN-ITC.md 프론트매터를 찾을 수 없습니다.');
const docVersion = (fm[1].match(/^version:\s*(.+)$/m) || [])[1]?.trim();
if (docVersion !== version) fail(`버전 불일치: package.json ${version} ≠ DESIGN-ITC.md ${docVersion}`);

// ── 2. 토큰 동기화 확인: DESIGN-ITC.md colors의 hex가 itc-tokens.css에 모두 있는지 ──
const tokensCss = read('css/itc-tokens.css').toLowerCase();
const colorsBlock = (fm[1].match(/^colors:\n([\s\S]*?)\n(?=\S)/m) || [])[1] || '';
const missing = [...colorsBlock.matchAll(/^\s+([\w-]+):\s*"(#[0-9a-fA-F]{6})"/gm)]
  .filter(([, , hex]) => !tokensCss.includes(hex.toLowerCase()))
  .map(([, name, hex]) => `${name} ${hex}`);
if (missing.length) fail(`DESIGN-ITC.md의 색이 css/itc-tokens.css에 없습니다:\n  ${missing.join('\n  ')}`);

// ── 3. dist/site ─────────────────────────────────────────────
const dist = r('dist');
fs.rmSync(dist, { recursive: true, force: true });
const site = path.join(dist, 'site');

// itc-fonts.css의 @import는 파일 맨 앞에 있어야 하므로 항상 첫 번째
const cssFiles = ['itc-fonts.css', 'itc-tokens.css', 'itc-base.css', 'itc-components.css'];
fs.cpSync(r('css'), path.join(site, 'css'), { recursive: true });
fs.cpSync(r('assets'), path.join(site, 'assets'), { recursive: true });
fs.copyFileSync(r('DESIGN-ITC.md'), path.join(site, 'DESIGN-ITC.md'));
fs.copyFileSync(r('site/preview.css'), path.join(site, 'preview.css'));

const banner = `/*! ITC Design Guide v${version} · https://github.com/itcenglish-org/itc-design-guide */\n`;
write(path.join(site, 'css/itc.css'),
  banner + cssFiles.map((f) => `\n/* ── ${f} ── */\n` + read(`css/${f}`).replace(/^\/\*![\s\S]*?\*\/\n*/, '')).join(''));

// ITC 아이콘 스프라이트: assets/icons/*.svg → <symbol id="itc-이름"> (미리보기 페이지에 한 번 넣고 <use>로 쓴다)
// stroke="none": svg.i의 선 스타일이 면 아이콘에 번지지 않게 막는다
const iconNames = fs.readdirSync(r('assets/icons')).filter((f) => f.endsWith('.svg')).map((f) => f.slice(0, -4)).sort();
if (!iconNames.length) fail('assets/icons에 SVG가 없습니다.');
const iconSymbols = iconNames.map((n) => {
  const body = (read(`assets/icons/${n}.svg`).match(/<svg[^>]*>([\s\S]*?)<\/svg>/) || [])[1];
  if (!body) fail(`assets/icons/${n}.svg 를 읽을 수 없습니다.`);
  return `  <symbol id="itc-${n}" viewBox="0 0 24 24" fill="none" stroke="none">${body.trim().replace(/\s*\n\s*/g, '')}</symbol>`;
});
const iconSprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">\n${iconSymbols.join('\n')}\n</svg>`;

const indexHtml = read('site/index.html')
  .replaceAll('{{VERSION}}', version)
  .replace('<!-- {{ITC_ICONS}} -->', iconSprite);
if (indexHtml.includes('{{ITC_ICONS}}')) fail('아이콘 자리표시자를 바꾸지 못했습니다.');
write(path.join(site, 'index.html'), indexHtml);
write(path.join(site, '.nojekyll'), '');

// ── 4. 단독 실행 preview.html (CSS · 로고 내장) ───────────────
const inlineCss = (html) => html.replace(
  /<link rel="stylesheet" href="((?:css\/)?[\w-]+\.css)">/g,
  (_, href) => `<style>\n${fs.readFileSync(path.join(site, href), 'utf8')}\n</style>`,
);
const inlineLogos = (html) => html.replace(/assets\/logos\/[\w-]+\.png/g, (p) =>
  'data:image/png;base64,' + fs.readFileSync(r(p)).toString('base64'));
const standalone = inlineLogos(inlineCss(indexHtml))
  .replace('</head>', '<style>[data-site-only]{display:none!important}</style>\n</head>');

// ── 5. dist/bundle/itc-design-guide ──────────────────────────
const bundle = path.join(dist, 'bundle', 'itc-design-guide');
fs.mkdirSync(bundle, { recursive: true });
for (const f of ['SKILL.md', 'DESIGN-ITC.md']) fs.copyFileSync(r(f), path.join(bundle, f));
fs.cpSync(r('css'), path.join(bundle, 'css'), { recursive: true });
fs.cpSync(r('assets'), path.join(bundle, 'assets'), { recursive: true });
write(path.join(bundle, 'preview.html'), standalone);
write(path.join(bundle, 'README.md'), read('scripts/bundle-readme.md').replaceAll('{{VERSION}}', version));

// ── 6. zip ───────────────────────────────────────────────────
const zipName = `itc-design-guide-v${version}.zip`;
const zipPath = path.join(dist, zipName);
function makeZip() {
  const cwd = path.join(dist, 'bundle');
  const tries = [
    `zip -rqX "${zipPath}" itc-design-guide`,
    `tar -a -c -f "${zipPath}" itc-design-guide`,
    `powershell -NoProfile -Command "Compress-Archive -Path itc-design-guide -DestinationPath '${zipPath}' -Force"`,
  ];
  for (const cmd of tries) {
    try { execSync(cmd, { cwd, stdio: 'ignore' }); if (fs.existsSync(zipPath)) return true; } catch { /* next */ }
  }
  return false;
}
if (!noZip) {
  if (!makeZip()) fail('zip 생성 실패 — zip/tar/PowerShell 중 하나가 필요합니다. (--no-zip 으로 생략 가능)');
  fs.mkdirSync(path.join(site, 'downloads'), { recursive: true });
  fs.copyFileSync(zipPath, path.join(site, 'downloads', 'itc-design-guide.zip'));
  fs.copyFileSync(zipPath, path.join(site, 'downloads', zipName));
}

console.log(`✔ ITC Design Guide v${version}
  dist/site/                     미리보기 사이트
  dist/bundle/itc-design-guide/  첨부 · 스킬용 폴더${noZip ? '' : `\n  dist/${zipName}`}`);
