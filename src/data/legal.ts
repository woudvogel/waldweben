import { site } from './site';

/**
 * GEGEVENS VOOR IMPRESSUM EN DATENSCHUTZERKLÄRUNG
 * Overgenomen van Werkstatt600 (Peter, 12-12-2026).
 * ------------------------------------------------------------------
 * Alles tussen [vierkante haken] is nog een placeholder en wordt op de
 * site gemarkeerd weergegeven. Beide pagina's halen alles uit dit bestand.
 * Let op: het Impressum moet een postadres bevatten. Dat mag het adres van
 * de eigenaar zijn; het huis zelf (Braunlage) wordt bewust niet genoemd.
 * Laat een optioneel veld leeg ('') als het niet van toepassing is.
 */
export const legal = {
  firma: 'Waldweben',
  rechtsform: 'Einzelunternehmen',
  inhaber: 'Pieter Kranenburg',
  inhaberKurz: 'P. Kranenburg',
  strasse: 'Zum Bocksbergwerk 6',
  ort: '38700 Braunlage',
  land: 'Deutschland',
  telefon: site.phone,
  email: site.email,

  /** Optioneel */
  register: '',
  ustId: '',

  /** Bevoegde toezichthouder (Niedersachsen). Klopt dat niet met het adres hierboven, pas het dan aan. */
  aufsicht: 'Die Landesbeauftragte für den Datenschutz Niedersachsen, Prinzenstraße 5, 30159 Hannover',

  stand: 'Dezember 2026',
};

/** true als een waarde nog een placeholder is */
export const isTodo = (v: string) => v.trim().startsWith('[');
