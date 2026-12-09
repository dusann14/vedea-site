export const SITE = {
  name: 'Vedea',
  fullName: 'Vedea',
  tagline: 'Softver za advokatske i konsultantske kancelarije',
  description:
    'Vedea je softver za advokatske i konsultantske kancelarije: predmeti, evidencija rada, fakturisanje sa direktnim slanjem na SEF, troškovi sa fiskalnih računa, dokumenti, interni čet, odmori i tim na jednom mestu.',
  // ZAMENITI: ovo nije prava adresa. „Zakaži demo“ i kontakt šalju na nju.
  email: 'kontakt@example.com',
  locale: 'sr_RS',
  lang: 'sr-Latn'
};

if (SITE.email.endsWith('@example.com')) console.warn('[config] E-adresa nije prava (kontakt@example.com). Zameniti u src/config.ts.');

export const demoHref = `mailto:${SITE.email}?subject=${encodeURIComponent('Zahtev za demo, Vedea')}&body=${encodeURIComponent('Zdravo,\n\nželeo bih da zakažem demo aplikacije Vedea.\n\nNaziv kancelarije:\nBroj zaposlenih:\nTelefon:\n')}`;

export function url(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (clean.includes('#') || clean.includes('.')) return `${base}${clean}`;
  return `${base}${clean.endsWith('/') ? clean : `${clean}/`}`;
}
