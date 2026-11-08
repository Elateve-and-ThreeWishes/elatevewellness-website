// Server-side rendering of each page in each language.
// views/index.html holds the shell plus every page in English, wrapped in <!--PAGE:id--> markers and tagged with
// data-i18n* attributes. render() keeps one page, swaps in the Spanish/French strings, localises links and
// fills in the head (title, description, canonical, hreflang, Open Graph, structured data).
const fs = require('fs');
const path = require('path');
const { SITE_URL, LANGS, PAGES, pathFor, urlFor } = require('./site');
const { META, OG_LOCALE, OG_IMAGE, CONTACT } = require('./seo');
const { jsonLd, reloadFaq } = require('./schema');

const ROOT = path.join(__dirname, '..');
const TEMPLATE = path.join(ROOT, 'views', 'index.html');
const DICT_DIR = path.join(ROOT, 'data', 'i18n');

let cache = { mtime: 0, html: '', dicts: {}, out: new Map() };

function load() {
  const mtime = Math.max(fs.statSync(TEMPLATE).mtimeMs, ...['es', 'fr'].map((l) => { try { return fs.statSync(path.join(DICT_DIR, l + '.json')).mtimeMs; } catch (e) { return 0; } }));
  if (mtime === cache.mtime) return cache;
  const dicts = {};
  for (const l of ['es', 'fr']) {
    try { dicts[l] = JSON.parse(fs.readFileSync(path.join(DICT_DIR, l + '.json'), 'utf8')); } catch (e) { dicts[l] = {}; }
  }
  reloadFaq();
  cache = { mtime, html: fs.readFileSync(TEMPLATE, 'utf8').replace(/\r\n/g, '\n'), dicts, out: new Map() };
  return cache;
}

const escText = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (s) => escText(s).replace(/"/g, '&quot;');

// index of the </tag> that closes an element whose content starts at `from`
function findClose(html, from, tag) {
  const re = new RegExp('<(/?)' + tag + '\\b[^>]*>', 'gi');
  re.lastIndex = from;
  let depth = 1, m;
  while ((m = re.exec(html))) {
    if (m[1]) { depth -= 1; if (!depth) return m.index; } else depth += 1;
  }
  return -1;
}

function setAttr(tagStr, name, value) {
  const re = new RegExp('(\\s' + name + '=")[^"]*(")');
  if (re.test(tagStr)) return tagStr.replace(re, (_, a, b) => a + escAttr(value) + b);
  return tagStr.replace(/(\/?)>$/, (_, slash) => ' ' + name + '="' + escAttr(value) + '"' + slash + '>');
}

function translate(html, dict) {
  let out = '', i = 0, m;
  const re = /<([a-zA-Z][a-zA-Z0-9]*)\b[^>]*?\sdata-i18n(-html)?="([^"]+)"[^>]*>/g;
  while ((m = re.exec(html))) {
    const val = dict[m[3]];
    if (val == null) continue;
    const start = m.index + m[0].length;
    const end = findClose(html, start, m[1].toLowerCase());
    if (end < 0) continue;
    out += html.slice(i, start) + (m[2] ? val : escText(val));
    i = end;
    re.lastIndex = end;
  }
  out += html.slice(i);
  // attributes: alt (images) / aria-label (everything else) / placeholder
  return out.replace(/<([a-zA-Z][a-zA-Z0-9]*)\b[^>]*\sdata-i18n-(?:alt|placeholder)="[^"]+"[^>]*>/g, (tagStr, tag) => {
    let t = tagStr;
    const alt = /\sdata-i18n-alt="([^"]+)"/.exec(t);
    if (alt && dict[alt[1]] != null) t = setAttr(t, tag.toLowerCase() === 'img' ? 'alt' : 'aria-label', dict[alt[1]]);
    const ph = /\sdata-i18n-placeholder="([^"]+)"/.exec(t);
    if (ph && dict[ph[1]] != null) t = setAttr(t, 'placeholder', dict[ph[1]]);
    return t;
  });
}

function keepPage(html, page) {
  return html.replace(/<!--PAGE:(\w+)-->([\s\S]*?)<!--\/PAGE:\1-->/g, (_, id, inner) =>
    id === page ? inner.replace(/class="page page--(\w+)"/, 'class="page page--$1 active visible"') : '');
}

function rewriteLinks(html, lang) {
  const map = {};
  for (const p of Object.keys(PAGES)) map[PAGES[p].en] = PAGES[p][lang];
  return html.replace(/(<a\b[^>]*?\shref=")(\/[^"#?]*)(#[^"]*)?(")/g, (all, a, p, hash, q) => (map[p] ? a + map[p] + (hash || '') + q : all));
}

function localizeContact(html, lang) {
  const c = CONTACT[lang];
  return html
    .replace(/(https:\/\/wa\.me\/34604866573\?text=)[^"]*/g, (_, a) => a + encodeURIComponent(c.wa))
    .replace(/(mailto:team@elatevewellness\.com\?subject=)[^"]*/g, (_, a) => a + encodeURIComponent(c.subject) + '&amp;body=' + encodeURIComponent(c.body));
}

function fill(html, lang, page) {
  const meta = META[page][lang];
  const alt = LANGS.map((l) => '<link rel="alternate" hreflang="' + l + '" href="' + urlFor(l, page) + '">').join('\n  ')
    + '\n  <link rel="alternate" hreflang="x-default" href="' + urlFor('en', page) + '">';
  const img = SITE_URL + '/' + (OG_IMAGE[page] || OG_IMAGE.default);
  let out = html
    .split('{{HTML_LANG}}').join(lang)
    .split('{{PAGE_TITLE}}').join(escAttr(meta.title))
    .split('{{PAGE_DESCRIPTION}}').join(escAttr(meta.description))
    .split('{{CANONICAL_URL}}').join(urlFor(lang, page))
    .split('{{HREFLANGS}}').join(alt)
    .split('{{OG_LOCALE}}').join(OG_LOCALE[lang])
    .split('{{OG_IMAGE}}').join(img)
    .split('{{JSONLD}}').join(jsonLd(lang, page));
  for (const l of LANGS) {
    out = out.split('{{L:' + l + '}}').join(pathFor(l, page)).split('{{CUR:' + l + '}}').join(l === lang ? 'aria-current="true"' : '');
  }
  // current page in the main navigation
  out = out.replace(/(<div class="nav-links"[\s\S]*?<\/div>)/, (block) =>
    block.replace(new RegExp('(<a\\b[^>]*data-page="' + page + '"[^>]*?)>'), '$1 aria-current="page">'));
  return out;
}

function render(lang, page) {
  const c = load();
  const key = lang + ':' + page;
  if (c.out.has(key)) return c.out.get(key);
  let html = keepPage(c.html, page);
  if (lang !== 'en') html = translate(html, c.dicts[lang] || {});
  html = rewriteLinks(html, lang);
  html = localizeContact(html, lang);
  html = fill(html, lang, page);
  c.out.set(key, html);
  return html;
}

function lastModified() { return new Date(load().mtime).toISOString().slice(0, 10); }

module.exports = { render, lastModified };
