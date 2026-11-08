// Per-page, per-language search metadata and the positioning statement that AI assistants can quote.
const POSITIONING = {
  en: 'ELATEVE powered by Kloodos designs luxury private spas and recovery rooms in Spain, for homes and hotels: we plan the space, combine the technologies, customise the finishes and create the protocols, then train your team and support you from the first sketch to daily use. Our technology partner, Kloodos, supplies recovery technology used in elite sport, including at Manchester United.',
  es: 'ELATEVE powered by Kloodos diseña spas privados de lujo y salas de recuperación en España, para casas y hoteles: planificamos el espacio, combinamos las tecnologías, personalizamos los acabados y creamos los protocolos; después formamos a su equipo y le acompañamos desde el primer boceto hasta el uso diario. Nuestro socio tecnológico, Kloodos, suministra tecnología de recuperación utilizada en el deporte de élite, incluido el Manchester United.',
  fr: 'ELATEVE powered by Kloodos conçoit des spas privés de luxe et des salles de récupération en Espagne, pour les résidences et les hôtels : nous planifions l’espace, associons les technologies, personnalisons les finitions et créons les protocoles, puis nous formons vos équipes et vous accompagnons du premier croquis à l’usage quotidien. Notre partenaire technologique, Kloodos, fournit des technologies de récupération utilisées dans le sport d’élite, notamment à Manchester United.'
};

const META = {
  home: {
    en: { title: 'ELATEVE Wellness | Luxury Spa & Recovery Room Design in Spain', description: 'Tailor-made luxury spas and recovery rooms for homes and hotels in Spain. Space planning, technology, finishes and protocols, with training and full support.' },
    es: { title: 'Diseño de spa de lujo y salas de recuperación | ELATEVE', description: 'Spas y salas de recuperación de lujo a medida para casas y hoteles en España. Espacio, tecnología, acabados y protocolos, con formación y asistencia.' },
    fr: { title: 'Conception de spa de luxe et salles de récupération | ELATEVE', description: 'Spas et salles de récupération de luxe sur mesure pour résidences et hôtels en Espagne. Espace, technologies, finitions et protocoles, avec formation et assistance.' }
  },
  homespa: {
    en: { title: 'Private Home Spa Design in Spain | Luxury Home Wellness | ELATEVE', description: 'Luxury private home spa design in Spain: tailor-made space, technology, finishes and protocols for villas and residences, with training and full support.' },
    es: { title: 'Spa privado en casa | Diseño de spa de lujo | ELATEVE', description: 'Spa privado en casa y wellness residencial de lujo, de un sótano a una villa: espacio, tecnología, acabados y protocolos a medida, con formación y asistencia.' },
    fr: { title: 'Spa privé à domicile | Conception de spa de luxe | ELATEVE', description: 'Spa privé de luxe à domicile, d’un sous-sol à une villa entière : espace, technologies, finitions et protocoles sur mesure, avec formation et assistance.' }
  },
  projects: {
    en: { title: 'Our Projects | From Manchester United to Soho House | ELATEVE', description: 'Recovery and wellness projects in elite sport and luxury hospitality: Manchester United’s K-Suite, Soho House, Gleneagles, ESPA, Chenot, Bürgenstock and more.' },
    es: { title: 'Nuestros proyectos: del Manchester United a Soho House | ELATEVE', description: 'Proyectos de recuperación y bienestar en deporte de élite y hoteles de lujo: K-Suite del Manchester United, Soho House, Gleneagles, ESPA, Chenot, Bürgenstock y más.' },
    fr: { title: 'Nos projets : de Manchester United à Soho House | ELATEVE', description: 'Projets de récupération et de bien-être dans le sport d’élite et l’hôtellerie de luxe : K-Suite de Manchester United, Soho House, Gleneagles, ESPA et plus.' }
  },
  machinery: {
    en: { title: 'Wellness Technologies Combined into Protocols | ELATEVE', description: 'Dry float, red light, cryotherapy, hyperbaric oxygen for wellness, Kokoon, cold plunge, compression and infrared sauna, combined into protocols.' },
    es: { title: 'Tecnologías de bienestar y protocolos a medida | ELATEVE', description: 'Flotación en seco, luz roja, crioterapia, cámara hiperbárica para bienestar, Kokoon, inmersión en frío, compresión y sauna de infrarrojos, en protocolos.' },
    fr: { title: 'Technologies de bien-être et protocoles sur mesure | ELATEVE', description: 'Flottaison à sec, lumière rouge, cryothérapie, oxygène hyperbare bien-être, Kokoon, bain froid, pressothérapie et sauna infrarouge, en protocoles.' }
  },
  whyus: {
    en: { title: 'Why ELATEVE | Tailor-Made Wellness Design, Protocols & Support', description: 'Two specialists, one offer: ELATEVE in Barcelona and Kloodos in the UK. Tailor-made design, exclusive finishes, protocols, staff training and complete assistance.' },
    es: { title: 'Por qué ELATEVE | Diseño a medida, protocolos y asistencia', description: 'Dos especialistas, una propuesta: ELATEVE en Barcelona y Kloodos en Reino Unido. Diseño a medida, acabados exclusivos, protocolos, formación y asistencia.' },
    fr: { title: 'Pourquoi ELATEVE | Conception sur mesure, protocoles et assistance', description: 'Deux spécialistes, une offre : ELATEVE à Barcelone et Kloodos au Royaume-Uni. Conception sur mesure, finitions exclusives, protocoles, formation, assistance.' }
  }
};

// Breadcrumb labels
const CRUMB = {
  home:      { en: 'Home', es: 'Inicio', fr: 'Accueil' },
  homespa:   { en: 'Private Home Spa', es: 'Spa privado en casa', fr: 'Spa privé à domicile' },
  projects:  { en: 'Our Projects', es: 'Nuestros proyectos', fr: 'Nos projets' },
  machinery: { en: 'The Machinery', es: 'La maquinaria', fr: 'Nos machines' },
  whyus:     { en: 'Why Us', es: 'Por qué ELATEVE', fr: 'Pourquoi ELATEVE' }
};

// "Book 30 minutes" messages in the pop-up links
const CONTACT = {
  en: { wa: 'Hi ELATEVE powered by Kloodos — I’d like to book 30 minutes.', subject: 'Book 30 minutes — ELATEVE powered by Kloodos', body: 'Tell us a little about your space and we’ll be in touch.' },
  es: { wa: 'Hola ELATEVE powered by Kloodos — me gustaría reservar 30 minutos.', subject: 'Reservar 30 minutos — ELATEVE powered by Kloodos', body: 'Cuéntenos un poco sobre su espacio y nos pondremos en contacto.' },
  fr: { wa: 'Bonjour ELATEVE powered by Kloodos — je souhaite réserver 30 minutes.', subject: 'Réserver 30 minutes — ELATEVE powered by Kloodos', body: 'Parlez-nous un peu de votre espace et nous vous recontacterons.' }
};

const OG_LOCALE = { en: 'en_GB', es: 'es_ES', fr: 'fr_FR' };
const OG_IMAGE = { default: 'images/site/hero-machines.jpg', homespa: 'images/site/home-spa-concept.jpg' };

module.exports = { POSITIONING, META, CRUMB, CONTACT, OG_LOCALE, OG_IMAGE };
