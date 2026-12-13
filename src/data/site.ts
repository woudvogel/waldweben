/**
 * Algemene instellingen en teksten van de site.
 * Alles tussen [vierkante haken] is nog een placeholder.
 */
export const site = {
  name: 'Waldweben',
  tagline: 'Ferienhaus im Harz',
  // Kop en ondertitel (citaat) bovenaan de homepage (Peter, 13-12-2026).
  titel: 'Waldweben',
  slogan: 'Durch Wald und Wiese, Haide und Hain',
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
  // Aanvragen via het formulier gaan naar dit adres (Peter, 13-12-2026).
  // Moet in Cloudflare (Email Service → Destination addresses) geverifieerd zijn.
  formularAn: 'waldweben@hotmail.com',
  phone: '+49 1575 4731473',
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
