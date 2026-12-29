# Nuovo sito Triathlon Altotevere: piano di lavoro

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans. Steps use checkbox syntax.

**Goal:** sito del triathlon su Sanity, gemello del sito atletica, con gli indirizzi attuali.

**Architecture:** app Next nuova in `sito/`, con dipendenze proprie, sul ramo `nuovo-sito`. L'app Tina nella radice resta intatta e avviabile. Al passaggio online cambia solo la "Root Directory" del progetto Vercel.

**Tech Stack:** Next 16.5.1, React 19, Tailwind 4, Sanity 7, le stesse versioni del sito atletica.

**Spec:** `docs/superpowers/specs/2026-12-29-nuovo-sito-sanity-design.md`

## Global Constraints

- Non cancellare né modificare `tina/`, `content/`, `app/`, `pages/`, `public/` e le dipendenze della radice. Unica eccezione: `sito` in `exclude` di `tsconfig.json`.
- Non cancellare nulla da Cloudinary.
- Nessun servizio a pagamento.
- Codice in inglese; testi, pannello, tipi e campi Sanity in italiano.
- Giallo `#F8C800` e rosso `#E01828` solo per dettagli. Testo sul giallo: `#0B1F4A`. Pulsanti blu `#004DBF`.
- Niente ombre né sfumature decorative.
- `createdBy` e `updatedBy` non si importano.

## Review Focus

- Dataset atletica non raggiungibile: contatti al posto dei prezzi, mai prezzi vecchi scritti nel codice (task 5).
- Script rilanciato: nessun documento o file doppio (task 3).
- Pagina o menu con collegamento a un documento eliminato: la voce si salta, la pagina non si rompe (task 4).
- Indirizzo inesistente: 404 (task 4).
- Modulo contatti con campi vuoti o HTML nel messaggio: errore chiaro, HTML neutralizzato (task 6).

### Task 1: base e guida di stile

**Files:** `sito/` (configurazione, font, `src/app/globals.css`, `src/app/layout.tsx`, `src/app/styleguide/`), `sito/src/components/{TriBar,PriceCards,EventHero}.tsx`, `tsconfig.json`.

**Produces:** `TriBar({ onBlue?: boolean })`; `PriceCards({ prices: Price[] })` con `Price = { name: string; price: number; note?: string; featured?: boolean }`; `EventHero({ date, title, text, actions, video?, poster })`; classi `.ribbon--event`, `.nav-link`.

- [x] Copiare configurazione, font e CSS dall'atletica, senza classi Gran Prix.
- [x] Aggiungere i colori del logo e gli elementi distintivi.
- [x] Creare `/styleguide`, visibile solo in sviluppo.
- [x] Verificare: `npm run lint`, `npx tsc --noEmit`, `npm run build`, schermate a 390 e 1440 px.
- [x] **Fermarsi: Riccardo approva lo stile.**

### Task 2: Sanity

**Files:** `sito/sanity.config.ts`, `sito/src/sanity/`, `sito/src/app/studio/`.

**Produces:** tipi `impostazioniSito`, `pagina` (`titolo`, `indirizzo`, `seo`, `sezioni`), `notizia` (`titolo`, `indirizzo`, `data`, `riassunto`, `foto`, `corpo`, `seo`) e i 14 tipi di sezione della spec.

- [x] Creare il progetto Free e il dataset pubblico `production`.
- [x] Scrivere gli schemi. `indirizzo` contiene il percorso completo senza barra iniziale, ad esempio `news/2025/giugno-triathlon`.
- [x] Verificare: `npx sanity schema validate` senza errori, pannello aperto su `/studio`.

### Task 3: importazione

**Files:** `sito/scripts/import-tina.ts`, `sito/src/lib/tinaImport.ts`, `sito/src/lib/tinaImport.test.mjs`.

**Produces:** `documentId(path: string): string`; `mdxToBlocks(source: string): Block[]`; `mediaUrls(document: unknown): string[]`.

- [x] Test: id uguale a ogni lancio; titoli, elenchi, link, grassetti, citazioni, `Button` e `Image` convertiti; URL dei PDF letti anche dentro gli attributi; `createdBy` assente.
- [x] Implementare con `createOrReplace` e file riconosciuti dal loro hash.
- [x] Prova senza scrittura: 20 pagine, 11 notizie. Poi scrittura, e secondo lancio con gli stessi totali.

### Task 4: pagine

**Files:** `sito/src/app/(site)/`, `sito/src/components/`, `sito/src/lib/{sanity,queries,seo}.ts`.

- [x] Home, `[...slug]`, `/news`, `/news/[...slug]`, menu a tre livelli, 404.
- [x] Un componente per ogni tipo di sezione.
- [x] Test: ogni file in `content/` ha un indirizzo che risponde 200; un indirizzo inventato risponde 404; un collegamento mancante nel menu viene saltato.

### Task 5: tesseramento

**Files:** `sito/src/lib/membership.ts`, `sito/src/lib/membership.test.mjs`, sezione quote.

**Produces:** `fetchMembership(): Promise<Membership | null>`, che legge `tesseramento` dal progetto `xmn0962y` con cache di 300 secondi.

- [x] Test: 60, 90 e 140 letti dai dati; risposta in errore uguale a `null`; con `null` la pagina mostra i contatti e nessun prezzo.
- [x] Sostituire i pacchetti Base, Intermedio e Pro in `/entra-in-squadra`.

### Task 6: servizi e SEO

- [x] Modulo contatti con Resend: campi obbligatori, HTML neutralizzato, errore mostrato se l'invio fallisce.
- [ ] Email di prova ricevuta (servono le chiavi Resend).
- [x] Iubenda, statistiche, sitemap, robots, metadati.

### Task 7: controlli e anteprima

- [x] Confronto tra vecchio e nuovo: indirizzi, numero di foto e PDF, nessuna richiesta a `res.cloudinary.com`.
- [x] Lint, test, build, controllo su telefono e computer.
- [ ] Anteprima su Vercel. Il passaggio online e la rimozione di Tina richiedono un ok separato.
