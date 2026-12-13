/**
 * Cloudflare Worker voor Waldweben.
 *
 * De site zelf blijft statisch (Astro bouwt naar ./dist en Cloudflare serveert
 * die bestanden). Alleen verzoeken naar /api/* komen hier binnen (zie
 * `run_worker_first` in wrangler.jsonc). Op dit moment is dat alleen het
 * contactformulier: POST /api/kontakt stuurt het bericht per e-mail naar
 * `site.formularAn` (src/data/site.ts).
 *
 * Versturen gaat via Cloudflare Email Service (binding `MAIL`). Voorwaarden in
 * het Cloudflare-dashboard:
 *   1. waldweben.com is onboarded bij Email Service → Email Sending (gebruikt
 *      cf-bounce.waldweben.com; de gewone mail via TransIP blijft ongemoeid).
 *   2. Het adres in `site.formularAn` is daar als "Destination address" toegevoegd
 *      en via de bevestigingsmail geverifieerd.
 * Verander je `site.formularAn`, verifieer dan ook het nieuwe adres in Cloudflare.
 */
import { site } from '../src/data/site';

/** Afzender van de formuliermails. Moet op een bij Email Sending onboarded domein staan. */
const AFZENDER = { email: 'formular@waldweben.com', name: 'Waldweben Website' };

/** Minimale typen voor de bindings (geen extra pakket nodig). */
type Adres = string | { email: string; name?: string };
interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  MAIL: {
    send(message: { to: Adres; from: Adres; replyTo?: Adres; subject: string; text: string }): Promise<unknown>;
  };
}

const LIMIETEN = { name: 200, email: 254, nachricht: 5000, kort: 100 };
const EMAIL_RE = /^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[^\s@<>(),;:"\\]+$/;

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/kontakt' || url.pathname === '/api/kontakt/') {
      if (request.method !== 'POST') {
        return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
      }
      return kontakt(request, env, url);
    }

    // Alles wat geen API is: gewoon de statische site.
    return env.ASSETS.fetch(request);
  },
};

async function kontakt(request: Request, env: Env, url: URL): Promise<Response> {
  const wilJson = (request.headers.get('Accept') || '').includes('application/json');
  const antwoord = (ok: boolean, status: number, fout?: string) =>
    wilJson
      ? Response.json(ok ? { ok: true } : { ok: false, fout }, { status })
      : // Zonder JavaScript: terug naar de contactpagina, de melding verschijnt via #anker.
        Response.redirect(`${url.origin}/kontakt/#${ok ? 'gesendet' : 'fehler'}`, 303);

  // Alleen formulieren vanaf deze eigen site accepteren.
  const origin = request.headers.get('Origin');
  if (origin && origin !== url.origin) return antwoord(false, 403, 'herkunft');

  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return antwoord(false, 400, 'ungueltig');
  }

  // Honeypot: echte bezoekers zien dit veld niet. Bots vullen het wel in;
  // die krijgen een "gelukt" zonder dat er iets verstuurd wordt.
  if (tekst(data.get('website'))) return antwoord(true, 200);

  const name = enkeleRegel(tekst(data.get('name')));
  const email = tekst(data.get('email'));
  const nachricht = tekst(data.get('nachricht'));
  // Optionele reisgegevens (tekstvelden in het formulier).
  const anreise = enkeleRegel(tekst(data.get('anreise')));
  const abreise = enkeleRegel(tekst(data.get('abreise')));
  const gaeste = enkeleRegel(tekst(data.get('gaeste')));

  if (
    !name || name.length > LIMIETEN.name ||
    !email || email.length > LIMIETEN.email || !EMAIL_RE.test(email) ||
    !nachricht || nachricht.length > LIMIETEN.nachricht ||
    [anreise, abreise, gaeste].some((v) => v.length > LIMIETEN.kort)
  ) {
    return antwoord(false, 422, 'ungueltig');
  }

  const onderwerp = `Anfrage über ${url.hostname}${anreise ? `: ${anreise}${abreise ? ` bis ${abreise}` : ''}` : ''}`;
  const inhoud = [
    `Name: ${name}`,
    `E-Mail: ${email}`,
    `Anreise: ${anreise || '-'}`,
    `Abreise: ${abreise || '-'}`,
    `Gäste: ${gaeste || '-'}`,
    '',
    nachricht,
    '',
    '--',
    `Gesendet über das Kontaktformular auf ${url.origin}/kontakt/`,
    'Mit "Antworten" schreiben Sie direkt an die anfragende Person.',
  ].join('\n');

  try {
    await env.MAIL.send({
      to: site.formularAn,
      from: AFZENDER,
      replyTo: { email, name },
      subject: onderwerp,
      text: inhoud,
    });
  } catch (e) {
    const code = (e as { code?: string })?.code;
    console.error('Kontaktformular: E-Mail konnte nicht gesendet werden', code || '', String(e));
    return antwoord(false, 502, 'versand');
  }

  return antwoord(true, 200);
}

function tekst(v: FormDataEntryValue | null): string {
  return typeof v === 'string' ? v.trim() : '';
}

/** Regeleinden en stuurtekens weghalen (voor naam/onderwerp in mailheaders). */
function enkeleRegel(s: string): string {
  return s.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim();
}
