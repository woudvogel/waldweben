/**
 * Algemene instellingen en teksten van de site.
 * Alles tussen [vierkante haken] is nog een placeholder.
 */
export const site = {
  name: 'Waldweben',
  tagline: 'Ferienhaus im Harz',
  // Slogan uit de slider van de oude homepage (WordPress-thema van Peter).
  slogan: 'Durch Wald & Wiese, Heide & Hain',
  description:
    'Waldweben ist ein Ferienhaus am Dorfrand, mitten in der Natur des Harzes. Mit großem Garten, Feuerstelle, holzbeheiztem Hot Tub und Sauna.',

  /**
   * Vindbaarheid in zoekmachines. Voorlopig UIT: de site is alleen via een link
   * te bereiken (Peter, 12-12-2026). Later aanzetten? Zet dit op true EN haal de
   * X-Robots-Tag-regel weg uit public/_headers.
   */
  vindbaar: false,

  // Het contactformulier mailt naar dit adres. Verander je het, verifieer het
  // nieuwe adres dan eerst in Cloudflare (Email Routing → Destination addresses).
  // Zelfde postvak als Werkstatt600 (bij Hostinger), Peter 12-12-2026.
  email: 'kontakt@werkstatt600.de',
  phone: '+49 1575 4731473',
  // Dorpsnaam bewust niet op de site (Peter, 12-12-2026).
  location: 'Harz, Deutschland',
  // Social media: leeg = kolom 'Folgen' in de footer verdwijnt.
  socials: [] as { label: string; href: string }[],
};

export const nav = [
  { label: 'Das Haus', href: '/#haus' },
  { label: 'Garten & Pavillon', href: '/#garten' },
  { label: 'Die Lage', href: '/#lage' },
  { label: 'Anfrage', href: '/kontakt/' },
];
