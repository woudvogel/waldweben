# Product

<!-- impeccable:product-schema 1 -->
<!-- Eerste opzet (stap 1). Wordt in stap 2 samen met Peter uitgewerkt. -->

## Platform

web

## Product Purpose
Waldweben is een luxe vakantiehuis aan de rand van een dorp, midden in de natuur in de Harz (Duitsland). De site moet laten voelen hoe het is om daar te verblijven en bezoekers naar een aanvraag brengen.

## Wat er is (door Peter bevestigd)
- Vakantiehuis aan de dorpsrand, midden in de natuur, Harz.
- Grote tuin met een vaste zitkring en vuurschaal.
- Paviljoen met houtgestookte hottub, sauna en een overdekt maar open relaxgedeelte.

## Users
Stellen en gezinnen. Gasten komen via netwerkrelaties (Peter, 12-12-2026), niet via een groot boekingsplatform.

## Ligging en boeken
- Ligt in de Harz. De dorpsnaam komt niet op de site.
- Boeken via een aanvraag op de site (contactformulier). Geen boekingsplatform.
- Domein: waldweben.com.
- Voorlopig niet vindbaar in zoekmachines, alleen via een link (noindex). Mogelijk later wel.
- Foto's levert Peter later aan.

## Uitstraling
Luxe, maar vooral genieten en welbehagen.
Opmaak (Peter koos 13-12-2026 voor zijn eigen WordPress-thema i.p.v. richting A/B/C): donker en filmisch, nachtgroen #0b0d0b, ivoor #ece6da, messing #b99a68, Cormorant Garamond + Jost, schermvullende hero-slider met crossfade, galerij met lightbox, rustige reveal bij scrollen. Slogan: "Durch Wald & Wiese, Heide & Hain".

## Capabilities and Constraints
- Astro-site, statisch, op Cloudflare Workers; contactformulier POST naar /api/kontakt (Worker + Cloudflare Email Routing).
- Hele site in het Duits, Sie-vorm.
- Impressum en Datenschutzerklärung zijn verplicht en halen gegevens uit src/data/legal.ts.
- Geen cookies, geen analytics, lettertypen lokaal.

## Nog in te vullen
Aantal gasten en kamers, prijzen, logo, echte foto's.
