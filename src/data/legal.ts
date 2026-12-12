import { site } from './site';

/**
 * GEGEVENS VOOR IMPRESSUM EN DATENSCHUTZERKLÄRUNG
 * ------------------------------------------------------------------
 * Alles tussen [vierkante haken] is nog een placeholder en wordt op de
 * site gemarkeerd weergegeven. Beide pagina's halen alles uit dit bestand.
 * Laat een optioneel veld leeg ('') als het niet van toepassing is.
 */
export const legal = {
  firma: 'Waldweben',
  rechtsform: '[Rechtsform]',
  inhaber: '[Inhaber]',
  inhaberKurz: '[Inhaber kurz]',
  strasse: '[Straße und Hausnummer]',
  ort: '[PLZ Ort]',
  land: 'Deutschland',
  telefon: site.phone,
  email: site.email,

  /** Optioneel */
  register: '',
  ustId: '',

  /** Bevoegde toezichthouder (hangt af van de deelstaat: Niedersachsen of Sachsen-Anhalt) */
  aufsicht: '[Zuständige Datenschutz-Aufsichtsbehörde]',

  stand: 'Dezember 2026',
};

/** true als een waarde nog een placeholder is */
export const isTodo = (v: string) => v.trim().startsWith('[');
