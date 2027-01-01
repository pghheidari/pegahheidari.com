// Copies dist/ to preview/ and makes every address relative, so the site also works outside its own domain,
// for example as a private preview. Links to pages that are not built yet show a short note.
// Run it after "npm run build".
import fs from 'node:fs';
import path from 'node:path';

const from = 'dist';
const to = 'preview';
fs.rmSync(to, { recursive: true, force: true });
fs.cpSync(from, to, { recursive: true });

const files = fs.readdirSync(to, { recursive: true }).map(String);
const missing = new Set();

const note = `
<style>
  .preview-note { position: fixed; inset: auto 0 0; z-index: 9; margin: 0; padding: 14px 24px; border-top: 2px solid var(--ink); background: var(--beige); color: var(--ink); font-size: 16px; line-height: 24px; }
  .preview-note:empty { display: none; }
</style>
<p class="preview-note" role="status"></p>
<script>
  // only in the preview
  let timer;
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-not-built]');
    if (!link) return;
    event.preventDefault();
    const note = document.querySelector('.preview-note');
    note.textContent = 'This page is not built yet: pegahheidari.com' + link.dataset.notBuilt;
    clearTimeout(timer);
    timer = setTimeout(() => { note.textContent = ''; }, 5000);
  });
</script>
`;

for (const file of files.filter((name) => name.endsWith('.html'))) {
  const folder = path.dirname(file);
  const relative = (target) => path.relative(folder, target).split(path.sep).join('/') || path.basename(target);
  let html = fs.readFileSync(path.join(to, file), 'utf8');
  html = html.replace(/(<a\b[^>]*?\s)?(href|src)="(\/[^"/][^"]*|\/)"/g, (_, start = '', name, address) => {
    const [page, hash] = address.split('#');
    const target = page.endsWith('/') ? `${page}index.html`.slice(1) : page.slice(1);
    if (files.includes(target.split('/').join(path.sep))) {
      if (target === file) return `${start}${name}="#${hash ?? ''}"`;
      return `${start}${name}="${relative(target)}${hash ? `#${hash}` : ''}"`;
    }
    missing.add(address);
    return `${start}${name}="#" data-not-built="${address}"`;
  });
  fs.writeFileSync(path.join(to, file), html.replace('</body>', `${note}</body>`));
}
for (const file of files.filter((name) => name.endsWith('.css'))) {
  const css = fs.readFileSync(path.join(to, file), 'utf8');
  const folder = path.dirname(file);
  fs.writeFileSync(path.join(to, file), css.replace(/url\(\/([^)]+)\)/g, (_, target) => `url(${path.relative(folder, target).split(path.sep).join('/')})`));
}
console.log(`preview/ is ready. Pages that are linked but not built yet: ${[...missing].join(', ') || 'none'}`);
