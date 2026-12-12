/**
 * Algemene instellingen en teksten van de site.
 * Alles tussen [vierkante haken] is nog een placeholder.
 */
export const site = {
  name: 'Waldweben',
  tagline: 'Ferienhaus im Harz',
  description:
    'Waldweben ist ein Ferienhaus am Dorfrand, mitten in der Natur des Harzes. Mit großem Garten, Feuerstelle, holzbeheiztem Hot Tub und Sauna.',

  // Het contactformulier mailt naar dit adres. Verander je het, verifieer het
  // nieuwe adres dan eerst in Cloudflare (Email Routing → Destination addresses).
  email: '[E-Mail-Adresse]',
  phone: '',
  // Dorpsnaam bewust niet op de site (Peter, 12-12-2026).
  location: 'Harz, Deutschland',
  // Social media: leeg = kolom 'Folgen' in de footer verdwijnt.
  socials: [] as { label: string; href: string }[],
};

export const nav = [
  { label: 'Das Haus', href: '/#haus' },
  { label: 'Garten & Pavillon', href: '/#garten' },
  { label: 'Anfrage', href: '/kontakt/' },
];
