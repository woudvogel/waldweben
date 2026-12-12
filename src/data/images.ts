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
