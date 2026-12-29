# Triathlon Altotevere

Next.js 16, Tailwind CSS 4 e Sanity (progetto `9fwr0vrf`, dataset pubblico `production`). Stessa base del sito Atletica Avis Sansepolcro.

- `npm run dev`: sito su http://localhost:3002, pannello su `/studio`, guida di stile su `/styleguide` (solo in sviluppo).
- `npm test`, `npm run lint`, `npm run build`.

Regole:

- Le quote di tesseramento si leggono dal Sanity dell'atletica (`src/lib/membership.ts`). Non copiarle qui.
- Il dataset è pubblico: niente dati personali riservati.
- Giallo e rosso del logo solo nei dettagli. Pulsanti blu.
- Il modulo contatti richiede `RESEND_API_KEY` e `RESEND_MAIL_TO` (vedi `.env.example`).
