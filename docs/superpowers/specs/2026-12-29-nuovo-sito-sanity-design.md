# Nuovo sito Triathlon Altotevere: Sanity e stile gemello dell'atletica

Data: 29 dicembre 2026. Stato: approvato.

## Perché

Triathlon Altotevere e Atletica Avis Sansepolcro sono la stessa società. I due siti devono sembrare gemelli, con qualche differenza che faccia riconoscere il triathlon. I contenuti passano da TinaCMS e Cloudinary a Sanity, come nel sito dell'atletica, senza costi fissi.

## Obiettivi

- Stesso stile del sito atletica (`atletica-avis-sansepolcro`, `design/README.md` e `/styleguide`).
- Tutti i contenuti, le foto, i video e i PDF su Sanity, piano Free.
- Pagina del tesseramento con le quote del sito atletica.
- Tutti gli indirizzi attuali restano validi.

## Fuori dal progetto

- Gran Prix, elenco tesserati e sincronizzazione FIDAL: restano solo nel sito atletica.
- Nuovi testi: si importano quelli esistenti, tranne nel tesseramento.
- Modifiche al sito atletica o al suo progetto Sanity.

## Da evitare

- Spese fisse o servizi a pagamento.
- Interrompere il sito online durante i lavori.
- Mettere in Sanity dati personali riservati: il dataset Free è pubblico. I messaggi del modulo contatti partono via email e non si salvano. L'email in `createdBy` dei file attuali non si importa.

## Approcci valutati

1. **Nuova base presa dal sito atletica, contenuti importati con uno script (scelto).** Stesse versioni e stessi componenti nei due siti, quindi manutenzione più semplice. Richiede di rifare le 14 sezioni.
2. **Convertire il codice attuale pezzo per pezzo.** Bisogna far convivere Next 14, Tina e Sanity durante il passaggio. Più lavoro, stesso risultato.
3. **Cambiare solo lo stile e tenere Tina.** Più rapido, ma non porta i contenuti su Sanity.

## Stile

Si riprendono dall'atletica: scala dei blu, Bebas Neue per i titoli, Poppins per i testi, foto grandi, blocchi metà colore e metà foto, nastri, schede e pulsanti. Niente ombre né sfumature. Pulsanti, link, fasce e testate sono blu `#004DBF`.

Le differenze del triathlon:

| Elemento | Atletica | Triathlon |
|---|---|---|
| Barretta sotto i titoli | un solo colore | tre segmenti, uno per nuoto, bici e corsa: blu, rosso `#E01828`, giallo `#F8C800`, come nel logo. Sul blu: bianco, rosso chiaro, giallo |
| Nastro della gara | blu | giallo con testo blu notte `#0B1F4A`, solo per la gara e le sue date |
| Voce attiva del menu | blu | blu con sottolineatura gialla |
| Apertura della home | foto | video: a tutto schermo sul telefono, metà blu e metà video sul computer, perché il filmato è verticale |
| Logo | Avis | Triathlon Altotevere |

Regole per giallo e rosso: solo dettagli, mai pulsanti o grandi sfondi. Mai testo bianco sul giallo e mai testo giallo sul bianco. Il verde del sito precedente non si usa più.

Accessibilità come nel sito atletica: contrasto almeno 4,5:1 per i testi, aree da toccare di almeno 44 px, focus visibile, animazioni spente con `prefers-reduced-motion`. Il video della home ha un'immagine fissa sostitutiva.

## Pagine

- **Home:** video con data, titolo e pulsanti della gara; Chi siamo; Missione; ultime tre news; sponsor.
- **Gara:** un gruppo di pagine per ogni edizione. Il 2025 resta come archivio nel menu.
- **News, Società, Sponsor, Media, Contatti:** contenuti attuali nel nuovo stile.
- **Entra in squadra:** vedi sotto.

Gli indirizzi non cambiano, compresi `/news/2024/...`, `/news/2025/...`, `/triathlon-sprint-altotevere-2025/...` e `/triathlon-sprint-altotevere-2026/...`. Restano il modulo contatti con Resend, Iubenda e le statistiche Vercel.

## Tesseramento

La pagina resta all'indirizzo `/entra-in-squadra`. Le quote attuali (Base 150 €, Intermedio 300 €, Pro su richiesta) e i loro elenchi vengono tolti e sostituiti da quelle pubblicate oggi sul sito atletica:

| Quota | Prezzo |
|---|---|
| Triathlon (FITRI) | 90 € |
| Atletica e triathlon (FIDAL e FITRI) | 140 €, in evidenza |
| Atletica (FIDAL) | 60 € |

- **Una sola fonte:** la pagina legge quote, elementi inclusi, extra a pagamento, istruzioni e moduli dal dataset pubblico dell'atletica (progetto `xmn0962y`, documento `tesseramento`), in sola lettura. Un prezzo cambiato lì si aggiorna su entrambi i siti. L'ordine delle quote è quello scelto lì.
- **Se la lettura fallisce:** resta online l'ultima versione valida in cache. Senza una versione valida, la pagina mostra i contatti e nessun prezzo.
- **Inclusi nella quota:** pantaloncini e maglietta, ingresso al campo Tevere con spogliatoi e doccia, sconti nelle attività convenzionate.
- **A pagamento:** tuta della società, body triathlon.
- **Restano nella pagina:** tecnici e professionisti, gestiti nel Sanity del triathlon.
- **Non cambiano:** quote di iscrizione alla gara e tesseramento giornaliero FITRI.

## Sanity

Progetto nuovo e separato, piano Free, dataset `production`, pannello in italiano su `/studio`. Come nell'atletica, i nomi dei tipi e dei campi in Sanity sono in italiano e il codice è in inglese.

- **Impostazioni sito** (documento unico): logo, menu a più livelli, contatti, social, link privacy e cookie.
- **Pagina:** indirizzo, SEO, elenco di sezioni componibili.
- **Notizia:** titolo, indirizzo, data, riassunto, foto, testo, SEO.
- **Sezioni:** apertura, testo, griglia, news in evidenza, elenco news, immagine, video, galleria, sponsor, persone, contatti, modulo contatti, PDF e quote di tesseramento.

La sezione delle quote non contiene prezzi: mostra quelli dell'atletica.

Le pagine restano in cache e si aggiornano entro cinque minuti dalla pubblicazione, come nel sito atletica.

## Importazione

Uno script legge i file in `content/`, carica i file da Cloudinary e crea i documenti. Si può rilanciare senza creare doppioni. Prima gira in prova e stampa ciò che farebbe.

Volumi attesi: 20 pagine, 11 notizie, circa 380 file media, circa 0,2 GB. Traffico misurato: 7 GB su Cloudinary a maggio 2026, contro un limite di 100 GB al mese.

## Ordine dei lavori

1. Nuova base e pagina `/styleguide` del triathlon. **Riccardo approva lo stile qui**, prima delle pagine.
2. Schemi e pannello Sanity.
3. Importazione dei contenuti.
4. Pagine, tesseramento, SEO e modulo contatti.
5. Controlli e anteprima su Vercel.
6. Passaggio online dopo l'ok di Riccardo.
7. Rimozione di Tina e chiusura di Cloudinary, solo con un ok separato di Riccardo.

I lavori stanno sul ramo `nuovo-sito`, nella cartella `sito/`. Il sito Tina nella radice resta intatto. `production` non cambia fino al punto 6.

## Servono da Riccardo

- Accesso a Sanity (`npx sanity login`) per creare il progetto.
- Variabili d'ambiente su Vercel per l'anteprima.

## Quando è finito

- Ogni indirizzo attuale risponde, verificato confrontando l'elenco delle pagine vecchie e nuove.
- Nessuna pagina carica più file da Cloudinary.
- Numero di pagine, notizie, foto e PDF uguale tra vecchio e nuovo sito.
- Le quote coincidono con quelle del sito atletica.
- Il modulo contatti consegna un'email di prova.
- Build, lint e test passano; pagine controllate su telefono e computer.

## Lasciato a chi costruisce

Struttura interna dei componenti, dettagli delle animazioni, organizzazione delle voci nel pannello.
