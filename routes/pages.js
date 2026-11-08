const express = require('express');
const router = express.Router();
const { SITE_URL, LANGS, PAGES, pathFor, urlFor } = require('../lib/site');
const { render, lastModified } = require('../lib/render');

// Every page exists as a complete, server-rendered document in each language:
// /, /es/..., /fr/...  (English is the default; Spanish and French live under /es and /fr)
for (const page of Object.keys(PAGES)) {
  for (const lang of LANGS) {
    router.get(pathFor(lang, page), (req, res) => {
      res.set('Cache-Control', 'public, max-age=300');
      res.type('html').send(render(lang, page));
    });
  }
}

// Sitemap with language alternates
router.get('/sitemap.xml', (req, res) => {
  const mod = lastModified();
  const urls = [];
  for (const page of Object.keys(PAGES)) {
    for (const lang of LANGS) {
      const alts = LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${urlFor(l, page)}"/>`).join('\n')
        + `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${urlFor('en', page)}"/>`;
      const priority = page === 'home' ? '1.0' : page === 'homespa' ? '0.9' : '0.7';
      urls.push(`  <url>\n    <loc>${urlFor(lang, page)}</loc>\n    <lastmod>${mod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n${alts}\n  </url>`);
    }
  }
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`);
});

// Retired pages: send visitors (and search engines) somewhere useful
router.get('/about', (req, res) => res.redirect(301, '/why-us#team'));
router.get('/shop', (req, res) => res.redirect(301, '/'));
router.get(/^\/blog(\/.*)?$/, (req, res) => res.redirect(301, '/'));
router.get(/^\/es\/blog(\/.*)?$/, (req, res) => res.redirect(301, '/es/'));
router.get(/^\/fr\/blog(\/.*)?$/, (req, res) => res.redirect(301, '/fr/'));

module.exports = router;
