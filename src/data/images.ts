/**
 * BEELDMATERIAAL
 * ------------------------------------------------------------------
 * Alle beelden op de site komen uit dit ene bestand. Tijdelijk zijn het
 * Unsplash-foto's (Unsplash License). Eigen beeld: zet de foto in
 * /public/images/ en vervang `unsplash('...')` door `local('/images/...')`.
 * Zolang er Unsplash-beelden staan, noemen Impressum en Datenschutz dat.
 */

export type Picture = {
  url: (width: number, height?: number) => string;
  alt: string;
  /** true = tijdelijk beeld, nog vervangen */
  placeholder: boolean;
  mono?: boolean;
  donker?: boolean;
};

const unsplash = (id: string, alt: string): Picture => ({
  url: (w, h) =>
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${w}${h ? `&h=${h}` : ''}`,
  alt,
  placeholder: true,
});

export const local = (path: string, alt: string): Picture => ({
  url: () => path,
  alt,
  placeholder: false,
});

export const images = {
  hero: unsplash('1476231682828-37e571bc172f', 'Straße durch einen dichten, dunkelgrünen Wald, von oben'),
} satisfies Record<string, Picture>;

export type ImageKey = keyof typeof images;

/** true zolang er nog minstens één Unsplash-beeld op de site staat */
export const usesUnsplash = Object.values(images).some((p) => p.placeholder);

/**
 * GELAAGDE HERO
 * Elke laag is een beeld van dezelfde afmeting (breedte × hoogte), op elkaar
 * gelegd. Het woord staat tussen de lagen in, op `woord` (tekst-z-index 2).
 * - anker: welk deel van het beeld zichtbaar blijft als het moet worden bijgesneden:
 *   0 = bovenkant vast (lucht blijft zichtbaar), 1 = onderkant vast, daartussen naar verhouding
 * - woordY: hoogte in beeldpixels waar de onderkant van de letters ongeveer ligt
 * - diepte: 0 = staat stil, 1 = beweegt het meest bij scrollen/muis
 */
export type SceneLaag = { src: string; diepte: number; z: number };
export type Scene = {
  breedte: number; hoogte: number; anker: number; woordY: number;
  kleur: string; lagen: SceneLaag[]; foto: boolean;
  /** kleur van de zachte gloed rond de letters (standaard wit; donker bij een donkere lucht) */
  gloed?: string; // als 'r g b'
};

/** Peters foto (zomerweide met vingerhoedskruid), uitgesneden: lucht | woord | land */
export const fotoScene: Scene = {
  breedte: 2048, hoogte: 1536, anker: 0, woordY: 470, kleur: '#33383b', foto: true,
  lagen: [
    { src: '/images/hero/weide.webp', diepte: 0.1, z: 1 },
    { src: '/images/hero/weide-land.webp', diepte: 0.35, z: 3 },
  ],
};

/** Getekende placeholder (blauw uur), bewaard als reserve */
export const tekenScene: Scene = {
  breedte: 2400, hoogte: 1400, anker: 1, woordY: 925, kleur: '#f4efe4', foto: false,
  lagen: [
    { src: '/images/hero/ver.svg', diepte: 0.15, z: 1 },
    { src: '/images/hero/midden.svg', diepte: 0.45, z: 3 },
    { src: '/images/hero/dichtbij.svg', diepte: 0.7, z: 4 },
    { src: '/images/hero/voor.svg', diepte: 1, z: 5 },
  ],
};

/** Peters tweede foto (tuin met trap naar het huis, staand), uitgesneden: lucht | woord | land */
export const huisScene: Scene = {
  breedte: 1536, hoogte: 2048, anker: 0.05, woordY: 470, kleur: '#33383b', foto: true,
  lagen: [
    { src: '/images/hero/huis.webp', diepte: 0.1, z: 1 },
    { src: '/images/hero/huis-land.webp', diepte: 0.35, z: 3 },
  ],
};

/** Peters derde foto (winternacht, verlicht huis tussen de sparren), uitgesneden: lucht | woord | land */
export const nachtScene: Scene = {
  breedte: 1536, hoogte: 2048, anker: 0.2, woordY: 600, kleur: '#f4efe4', gloed: '8 14 40', foto: true,
  lagen: [
    { src: '/images/hero/nacht.webp', diepte: 0.1, z: 1 },
    { src: '/images/hero/nacht-land.webp', diepte: 0.35, z: 3 },
  ],
};

/** Beelden in de hero; bij meer dan één wisselen ze elkaar af (zachte overgang). */
export const heroScenes: Scene[] = [fotoScene, huisScene, nachtScene];
