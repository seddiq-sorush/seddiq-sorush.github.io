// Prints /resume to a PDF with a locally installed Chromium browser (no npm dependency).
//
//   npm run build && npm run preview      # in one terminal
//   npm run resume:pdf                    # in another
//
// Writes resume-generated.pdf in the repo root (git-ignored). Review it, then
// copy it to public/resume.pdf yourself if you want to replace the current one.
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const url = process.env.RESUME_URL ?? 'http://localhost:4321/resume';
const out = resolve('resume-generated.pdf');
const candidates = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);

const chrome = candidates.find((p) => existsSync(p));
if (!chrome) {
  console.error('No Chromium-based browser found. Set CHROME_PATH to one.');
  process.exit(1);
}

const result = spawnSync(
  chrome,
  ['--headless=new', '--no-first-run', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${out}`, url],
  { stdio: 'inherit' },
);
if (result.status !== 0 || !existsSync(out)) {
  console.error(`Failed to print ${url}. Is the preview server running?`);
  process.exit(1);
}
console.log(`Wrote ${out}`);
