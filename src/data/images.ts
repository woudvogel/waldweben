/**
 * BEELDMATERIAAL
 * ------------------------------------------------------------------
 * Alle beelden op de site komen uit dit ene bestand. Tijdelijk zijn het
 * donkere platzhalter-SVG's (bos-silhouetten uit het oude WordPress-thema),
 * zodat er geen externe beelden geladen worden.
 *
 * Eigen foto? Zet hem in /public/images/ en vervang `platzhalter('...')`
 * door `local('/images/...', 'Alt-Text auf Deutsch')`.
 * Tips: liggende foto's, minimaal 2400 px breed, JPG/WebP onder 500 KB.
 *
 * Unsplash gebruiken kan ook met `unsplash(id, alt)`; Impressum en
 * Datenschutz noemen Unsplash dan automatisch.
 */

export type Picture = {
  url: (width: number, height?: number) => string;
  alt: string;
  /** true = tijdelijk beeld, nog vervangen */
  placeholder: boolean;
  /** true = beeld komt van images.unsplash.com */
  unsplash?: boolean;
};

export const unsplash = (id: string, alt: string): Picture => ({
  url: (w, h) =>
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${w}${h ? `&h=${h}` : ''}`,
  alt,
  placeholder: true,
  unsplash: true,
});

export const local = (path: string, alt: string): Picture => ({
  url: () => path,
  alt,
  placeholder: false,
});

// Tijdelijk beeld zonder inhoud: alt leeg, want er valt niets te zien.
const platzhalter = (file: string): Picture => ({
  url: () => `/images/platzhalter/${file}`,
  alt: '',
  placeholder: true,
});

export const images = {
  // Hero-slider: 1 tot 3 beelden. Met 1 beeld staat hij stil.
  hero1: platzhalter('hero-1.svg'),
  hero2: platzhalter('hero-2.svg'),
  hero3: platzhalter('hero-3.svg'),
  // Galerij 'Das Haus' (6 beelden, nr. 1 en 6 zijn breed).
  haus: platzhalter('tile-1.svg'),
  garten: platzhalter('tile-2.svg'),
  feuer: platzhalter('tile-3.svg'),
  pavillon: platzhalter('tile-4.svg'),
  sauna: platzhalter('tile-5.svg'),
  wald: platzhalter('tile-6.svg'),
  // Brede foto bij 'Die Lage'.
  lage: platzhalter('location.svg'),
} satisfies Record<string, Picture>;

export type ImageKey = keyof typeof images;

export const heroSlides: ImageKey[] = ['hero1', 'hero2', 'hero3'];
export const galerie: ImageKey[] = ['haus', 'garten', 'feuer', 'pavillon', 'sauna', 'wald'];

/** true zolang er nog minstens één Unsplash-beeld op de site staat */
export const usesUnsplash = Object.values(images).some((p: Picture) => p.unsplash);
