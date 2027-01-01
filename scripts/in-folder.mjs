// Until pegahheidari.com is connected, GitHub shows the site in a folder: https://<name>.github.io/pegahheidari.com/
// There, an address such as "/assets/..." points outside the folder. This makes every address fit.
// The workflow runs it after the build, and only as long as the site lives in a folder:
//   node scripts/in-folder.mjs /pegahheidari.com
import fs from 'node:fs';
import path from 'node:path';

const folder = (process.argv[2] ?? '').replace(/\/+$/, '');
if (!folder.startsWith('/')) throw new Error('Give the folder, for example /pegahheidari.com');

for (const file of fs.readdirSync('dist', { recursive: true }).map(String)) {
  const name = file.split(path.sep).join('/');
  const place = path.join('dist', file);
  if (name.endsWith('.html')) {
    // 404.html is shown at any address, so it needs the full folder name. Other pages use relative addresses.
    const start = name === '404.html' ? `${folder}/` : `./${'../'.repeat(name.split('/').length - 1)}`;
    const html = fs.readFileSync(place, 'utf8');
    fs.writeFileSync(place, html.replace(/(\s(?:href|src)=")\/(?!\/)/g, `$1${start}`));
  }
  if (name.endsWith('.css')) {
    const css = fs.readFileSync(place, 'utf8');
    fs.writeFileSync(place, css.replace(/url\(\/([^)]+)\)/g, (_, target) => `url(${path.posix.relative(path.posix.dirname(name), target)})`));
  }
}
console.log(`The site now works in the folder ${folder}`);
