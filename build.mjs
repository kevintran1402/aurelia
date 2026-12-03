// Assembles the deployable site for Cloudflare Pages.
// The repo stores images as base64 text (assets-b64/*.txt) because the
// GitHub push path only accepts UTF-8 text files; this script inlines them
// back into template.html as data URIs, reproducing the exported file.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

let html = readFileSync('template.html', 'utf8');
for (let i = 1; i <= 20; i++) {
  const n = String(i).padStart(2, '0');
  const b64 = readFileSync(`assets-b64/img-${n}.txt`, 'utf8').trim();
  html = html.split(`assets/img-${n}.webp`).join(`data:image/webp;base64,${b64}`);
}
mkdirSync('dist', { recursive: true });
writeFileSync('dist/index.html', html);
console.log('built dist/index.html', html.length, 'chars');
