// Site map of the ELATEVE website: pages, language URLs and the facts used in metadata / structured data.
const SITE_URL = 'https://www.elatevewellness.com';
const LANGS = ['en', 'es', 'fr'];
const DEFAULT_LANG = 'en';

// One entry per page; the English path is the canonical source and the key used inside the HTML template.
const PAGES = {
  home:      { en: '/',                 es: '/es/',                      fr: '/fr/' },
  homespa:   { en: '/private-home-spa', es: '/es/spa-privado-en-casa',   fr: '/fr/spa-prive-a-domicile' },
  projects:  { en: '/projects',         es: '/es/proyectos',             fr: '/fr/projets' },
  machinery: { en: '/machinery',        es: '/es/maquinaria',            fr: '/fr/machines' },
  whyus:     { en: '/why-us',           es: '/es/por-que-elateve',       fr: '/fr/pourquoi-elateve' }
};

const BUSINESS = {
  name: 'ELATEVE powered by Kloodos',
  alternateName: 'Elateve Wellness',
  email: 'team@elatevewellness.com',
  telephone: '+34 604 866 573',
  foundingDate: '2026',
  city: 'Barcelona',
  region: 'Catalonia',
  country: 'ES',
  logo: SITE_URL + '/images/web/logo-lockup.png',
  image: SITE_URL + '/images/site/hero-machines.jpg'
};

const pathFor = (lang, page) => PAGES[page][lang];
const urlFor = (lang, page) => SITE_URL + pathFor(lang, page);

// Reverse lookup: request path -> { lang, page } (trailing slash tolerant)
function resolve(reqPath) {
  const clean = reqPath.length > 1 ? reqPath.replace(/\/+$/, '') : reqPath;
  for (const page of Object.keys(PAGES)) {
    for (const lang of LANGS) {
      const p = PAGES[page][lang];
      if (p === clean || (p.length > 1 && p.replace(/\/+$/, '') === clean)) return { lang, page };
    }
  }
  return null;
}

module.exports = { SITE_URL, LANGS, DEFAULT_LANG, PAGES, BUSINESS, pathFor, urlFor, resolve };
