import {mkdir,writeFile} from 'node:fs/promises';
import {languages, labels, links, qq} from './content.mjs';
import {facilities} from './venues.mjs';
import {guides} from './guides.mjs';
import {brand, icon, templates} from '../docs/ui.js';

const origin = 'https://muscle.hachile.org';
const alternate = languages.map(([,lang,,path])=>`<link rel="alternate" hreflang="${lang}" href="${origin}${path}">`).join('\n');
for (const [i,[locale,lang,language,path]] of languages.entries()) {
  const t = labels(i);
  const data = {locale,t,links,qq,...facilities(i),articles:guides(i)};
  const display = i < 2 || i === 3 || i === 4 ? `<link rel="preload" as="font" href="/assets/display-${locale}.woff2" type="font/woff2" crossorigin>
<style>@font-face{font-family:Display;src:url(/assets/display-${locale}.woff2) format("woff2");font-weight:900;font-display:swap}</style>` : '';
  const html = `<!doctype html>
<html lang="${lang}" data-locale="${locale}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${t.site} | ${t.official}</title>
<meta name="description" content="${t.official}${['zh','fz','ja'].includes(locale)?'。':'. '} ${t.lead}">
<meta name="theme-color" content="#ffffff">
<link rel="canonical" href="${origin}${path}">
${alternate}
<link rel="alternate" hreflang="x-default" href="${origin}/">
<link rel="icon" href="/assets/mark.svg" type="image/svg+xml">
<link rel="preload" as="image" href="/assets/run.webp">
${display}
<link rel="stylesheet" href="/style.css">
<script type="module" src="/app.js"></script>
</head>
<body>
<header><div class="wrap top">
  ${brand(t)}
  <nav id="navigation" aria-label="${t.menu}">
    ${['home','venues','courses','tips'].map(k=>`<a href="#${k}" ${k==='home'?'aria-current="page"':''}>${t[k]}</a>`).join('')}
    <button data-club>${t.navClub}</button>
  </nav>
  <div class="toolbar">
    <a class="saved-link" href="#saved" title="${t.saved}" aria-label="${t.saved}">${icon('Bookmark')}</a>
    <details id="languages"><summary aria-label="${t.language}">${icon('Globe')}<span>${language}</span>${icon('ChevronDown')}</summary>
      <div class="popup">${languages.map(([key,code,name,href])=>`<a lang="${code}" hreflang="${code}" href="${href}" data-path="${href}" ${key===locale?'aria-current="true"':''}>${name}${key===locale?icon('Check'):''}</a>`).join('')}</div>
    </details>
    <div class="account"><button id="account" aria-label="${t.account}" aria-expanded="false" aria-controls="unigun">${icon('UserRound')}<span>UniGun</span></button>
      <div id="unigun"><a class="ug-login" href="https://unigun.hachile.org/?connect=muscle">UniGun</a></div>
    </div>
    <button id="mobile" aria-controls="navigation" aria-expanded="false" aria-label="${t.menu}">${icon('Menu')}</button>
  </div>
</div></header>
<main>${templates(data).page('home')}</main>
<footer><div class="wrap bottom"><div>${brand(t)}<p>${t.official}</p></div>
  <div><button data-club>${t.group} &nbsp; ${qq} ${icon('ArrowUpRight')}</button><p>${t.photos}</p></div>
</div></footer>
<dialog aria-labelledby="dialog-title"><button class="close" aria-label="${t.close}" autofocus>${icon('X')}</button><div id="content"></div></dialog>
<script id="data" type="application/json">${JSON.stringify(data).replaceAll('<','\\u003c')}</script>
</body>
</html>`;
  await mkdir('docs'+path,{recursive:true});
  await writeFile('docs'+path+'index.html',html.replace(/[ \t]+$/gm, '')+'\n');
}
console.log('Built '+languages.length+' language editions.');
