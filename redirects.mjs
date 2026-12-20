// Writes site/: a page for every address of the old site that sends the reader to the same page of
// https://eugeneerg.github.io/docs/collections/, where the documentation lives now.
import { mkdir, writeFile } from 'node:fs/promises';

const target = 'https://eugeneerg.github.io/docs/collections/';

// old page (without .html) → new page, relative to the target
const pages = {
  '': '',
  'guide/domain-collections': 'domain-collections',
  'guide/getting-started': 'getting-started',
  'guide/json-and-frameworks': 'json-and-frameworks',
  'guide/lists-sets-maps': 'lists-sets-maps',
  'guide/recipes': 'recipes',
  'guide/static-analysis': 'static-analysis',
  'guide/why': 'why',
  'packages/': 'packages/',
  'packages/index': 'packages/',
  'packages/collections': 'packages/collections',
  'packages/symfony': 'packages/symfony'
};

function page(to, script) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Moved to eugeneerg.github.io/docs/collections</title>
<link rel="canonical" href="${to}">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${to}">
<script>${script}</script>
</head>
<body>
<p>The documentation of Collections has moved: <a href="${to}">${to}</a>.</p>
</body>
</html>
`;
}

// the anchor of the old address goes along
const keepHash = (to) => `location.replace(${JSON.stringify(to)} + location.hash);`;

for (const [from, to] of Object.entries(pages)) {
  const file = from === '' || from.endsWith('/') ? `site/${from}index.html` : `site/${from}.html`;
  await mkdir(file.slice(0, file.lastIndexOf('/')), { recursive: true });
  await writeFile(file, page(target + to, keepHash(target + to)));
}

// any other address: the same page under the new site when it has one, or its home
const fallback = `var map = ${JSON.stringify(pages)};
var path = location.pathname.replace(/^\\/collections-docs\\/?/, '').replace(/\\.html$/, '');
location.replace(${JSON.stringify(target)} + (map[path] !== undefined ? map[path] : '') + location.hash);`;
await writeFile('site/404.html', page(target, fallback));

console.log(`${Object.keys(pages).length} pages and 404.html written to site/.`);
