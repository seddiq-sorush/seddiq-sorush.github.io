// Renders public/og.png (1200x630 social card) and public/apple-touch-icon.png
// by screenshotting HTML with a locally installed Chromium browser. No npm deps.
//
//   npm run og:image          (re-run whenever name/role/headline change)
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { profile } from '../src/content/profile.ts';

const root = resolve(import.meta.dirname, '..');
const file = (p) => pathToFileURL(join(root, p)).href;
const chrome = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find((p) => p && existsSync(p));
if (!chrome) throw new Error('No Chromium-based browser found. Set CHROME_PATH.');

const fonts = `
@font-face{font-family:Geist;src:url(${file('node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2')}) format('woff2');font-weight:100 900}
@font-face{font-family:GeistMono;src:url(${file('node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2')}) format('woff2');font-weight:100 900}
*{margin:0;box-sizing:border-box}html,body{width:100%;height:100%}`;

const og = `<!doctype html><html><head><meta charset="utf-8"><style>${fonts}
body{background:#0b0d10;color:#ecedee;font-family:Geist;display:flex;padding:72px 80px;gap:64px;position:relative;overflow:hidden}
body::before{content:'';position:absolute;inset:0;background-image:linear-gradient(rgb(236 237 238/.06) 1px,transparent 1px),linear-gradient(90deg,rgb(236 237 238/.06) 1px,transparent 1px);background-size:40px 40px;mask-image:radial-gradient(ellipse 90% 90% at 80% 30%,#000 30%,transparent 80%)}
.copy{position:relative;flex:1;display:flex;flex-direction:column}
.eyebrow{font-family:GeistMono;font-size:22px;letter-spacing:.12em;text-transform:uppercase;color:#8e959f}
.eyebrow b{color:#3dd68c;font-weight:500}
h1{font-size:92px;font-weight:650;letter-spacing:-.04em;line-height:1;margin-top:28px}
p.pos{font-size:36px;line-height:1.25;letter-spacing:-.02em;color:#b5bbc3;margin-top:28px;max-width:20ch}
.proof{margin-top:auto;font-family:GeistMono;font-size:21px;color:#b5bbc3;display:flex;gap:14px;flex-wrap:wrap}
.proof .y{color:#3dd68c}.proof i{color:#323840;font-style:normal}
.url{font-family:GeistMono;font-size:21px;color:#3dd68c;margin-top:14px}
.photo{position:relative;width:300px;height:375px;align-self:center;border-radius:20px;overflow:hidden;border:1px solid #323840}
.photo img{width:100%;height:100%;object-fit:cover}
</style></head><body>
<div class="copy">
  <p class="eyebrow"><b>//</b> ${profile.role}</p>
  <h1>${profile.name}</h1>
  <p class="pos">${profile.positioning}</p>
  <p class="proof"><span class="y">${profile.yearsExperience} yrs</span>${profile.notableOrgs.map((o) => `<i>/</i><span>${o}</span>`).join('')}</p>
  <p class="url">seddiq-sorush.github.io</p>
</div>
<div class="photo"><img src="${file('src/assets/images/portrait.jpg')}" alt=""></div>
</body></html>`;

const icon = `<!doctype html><html><head><meta charset="utf-8"><style>${fonts}
html,body{width:180px;height:180px}body{background:#0b0d10;display:grid;place-items:center}
span{font-family:GeistMono;font-weight:700;font-size:78px;letter-spacing:-.04em;color:#3dd68c}
</style></head><body><span>${profile.initials}</span></body></html>`;

const dir = mkdtempSync(join(tmpdir(), 'og-'));
function shot(html, out, w, h) {
  const src = join(dir, 'page.html');
  writeFileSync(src, html);
  const r = spawnSync(chrome, [
    '--headless=new', '--no-first-run', '--hide-scrollbars', '--force-device-scale-factor=1',
    '--allow-file-access-from-files', '--virtual-time-budget=3000',
    `--window-size=${w},${h}`, `--screenshot=${out}`, pathToFileURL(src).href,
  ], { stdio: 'ignore' });
  if (r.status !== 0 || !existsSync(out)) throw new Error(`Screenshot failed: ${out}`);
  console.log(`Wrote ${out}`);
}
try {
  shot(og, join(root, 'public/og.png'), 1200, 630);
  shot(icon, join(root, 'public/apple-touch-icon.png'), 180, 180);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
