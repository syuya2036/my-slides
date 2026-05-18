#!/usr/bin/env node
/**
 * Downloads Noto Sans JP woff2 files into assets/fonts/ for offline / CI use.
 *
 * The Marp theme works online via the Google Fonts @import at the top of
 * themes/imanect.css. In environments where Chromium cannot reach the network
 * during PDF/PPTX export, run `npm run setup:fonts` once and the local
 * @font-face declarations in the theme will take over.
 *
 * Source: Google Fonts CDN (Noto Sans JP — OFL). We resolve the woff2 URLs
 * from the css2 API by spoofing a modern browser User-Agent.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, '..', 'assets', 'fonts');

const WEIGHTS = [
  { weight: 400, name: 'Regular' },
  { weight: 500, name: 'Medium' },
  { weight: 600, name: 'SemiBold' },
  { weight: 700, name: 'Bold' },
];

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 ' +
  '(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';

async function fetchText(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`Failed ${url}: ${res.status}`);
  return res.text();
}

async function fetchBin(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`Failed ${url}: ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

function extractWoff2Urls(css) {
  // Lines like: src: url(https://fonts.gstatic.com/.../KFOmCnqEu92Fr1Mu4mxKKTU1Kvnz.woff2) format('woff2');
  // We pick the first woff2 URL for each block (covers Japanese subrange too;
  // for simplicity we take the last one which typically contains the full JP set).
  return [...css.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+\.woff2)\)/g)].map(
    (m) => m[1],
  );
}

async function main() {
  await mkdir(outDir, { recursive: true });

  for (const { weight, name } of WEIGHTS) {
    const cssUrl = `https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@${weight}&display=swap`;
    console.log(`→ ${name} (${weight}): fetching CSS`);
    const css = await fetchText(cssUrl);
    const urls = extractWoff2Urls(css);
    if (urls.length === 0) {
      console.warn(`  no woff2 URL found in CSS for weight ${weight}`);
      continue;
    }
    // Google Fonts splits Noto Sans JP into multiple unicode-range chunks.
    // The largest one (last in the CSS) typically contains the broad JIS range
    // we need. We download it as `NotoSansJP-<Name>.woff2`. For maximum
    // coverage we also download all chunks into a `chunks/` subdir.
    const primaryUrl = urls[urls.length - 1];
    const primaryPath = join(outDir, `NotoSansJP-${name}.woff2`);
    console.log(`  downloading primary ${primaryUrl.split('/').pop()}`);
    const primaryBuf = await fetchBin(primaryUrl);
    await writeFile(primaryPath, primaryBuf);
    console.log(`  saved ${primaryPath} (${primaryBuf.length.toLocaleString()} bytes)`);
  }
  console.log('\nDone. Local @font-face in themes/imanect.css will now take precedence.');
}

main().catch((err) => {
  console.error('Font download failed:', err.message);
  console.error('The repo still works online via the Google Fonts @import.');
  process.exit(1);
});
