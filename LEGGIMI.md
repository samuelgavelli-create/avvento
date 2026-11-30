# Calendario dell'Avvento digitale

Due calendari (Mamma e Amore) che funzionano come un'app sul telefono: si aprono da un link, si installano nella schermata Home, funzionano anche offline e si aggiornano da soli quando cambi i contenuti.

## Cosa c'è nella cartella

```
avvento/
├── index.html            pagina neutra (chi apre l'indirizzo principale non vede nulla)
├── sw.js                 fa funzionare l'app offline e prende gli aggiornamenti
├── motore/               animazioni, giochi e stile: non serve toccarlo
├── mamma/
│   ├── contenuti.js      ← l'unico file da modificare
│   ├── foto/  audio/     le tue foto e i tuoi vocali
│   ├── icone/            icona dell'app
│   ├── anteprima.jpg     immagine che WhatsApp mostra sotto il link
│   └── index.html, manifest.webmanifest
├── martina-spjh/         calendario di Martina (tema "velluto", contenuti codificati)
└── strumenti/            file-singolo.py (versione in un file) e codifica.js (codifica i contenuti)
```

## 1. Pubblicarlo su GitHub Pages (gratis, una volta sola)

1. Crea un account su github.com (se non ce l'hai).
2. In alto a destra **+ → New repository**. Nome: `avvento`. Lascia **Public**. Crea.
3. Nella pagina del repository: **uploading an existing file** → trascina dentro *tutto il contenuto* della cartella `avvento` (non la cartella stessa) → **Commit changes**.
4. **Settings → Pages**. In *Build and deployment* scegli *Deploy from a branch*, branch `main`, cartella `/ (root)` → **Save**.
5. Dopo 1–2 minuti i calendari sono online:
   - `https://samuelgavelli-create.github.io/avvento/mamma/`
   - `https://samuelgavelli-create.github.io/avvento/martina-spjh/`

**Privacy e niente sbirciate.** Con l'account gratuito il repository è pubblico. Per questo:
- i contenuti di Martina sono pubblicati **codificati**: aprendo il codice del sito non si leggono le sorprese (la versione leggibile non sta nel repository);
- le caselle si sbloccano con l'**ora del server** e il fuso italiano: cambiare data, ora o fuso sul telefono non apre niente; senza internet si arriva al massimo al giorno dell'ultimo collegamento;
- l'anteprima funziona solo con la chiave giusta (`?anteprima=CHIAVE`), e la data simulata (`?data=`) solo in anteprima;
- le pagine non compaiono su Google (`noindex`).

## 2. Provarlo prima di mandarlo

Aggiungi `?anteprima` in fondo al link, ad esempio `.../mamma/?anteprima` (per i calendari con chiave: `?anteprima=CHIAVE`).
In anteprima tutte le caselle si aprono, niente viene salvato e in basso c'è una barra per simulare i giorni (‹ ›), bloccare/sbloccare tutto e ricominciare da capo. **Non mandare il link con `?anteprima`.**

In anteprima puoi anche aggiungere `&data=2026-12-08` per partire da un giorno preciso.

## 3. Il messaggio da mandare su WhatsApp

> Ho preparato una cosa per te 🎄 Aprila da qui: https://samuelgavelli-create.github.io/avvento/mamma/
>
> Mettila nella schermata Home così la trovi come un'app:
> **iPhone:** aprila con Safari → tasto Condividi (quadrato con la freccia) → "Aggiungi alla schermata Home".
> **Android:** aprila con Chrome → menu ⋮ → "Installa app" (o "Aggiungi a schermata Home").
>
> Ogni giorno si apre una casella. Non sbirciare! 😄

L'app stessa, alla prima apertura, mostra queste istruzioni. Su iPhone, se il link si apre dentro WhatsApp, bisogna prima aprirlo in Safari.

## 4. Aggiungere contenuti man mano

Per Martina gli aggiornamenti li preparo e pubblico io (i contenuti vanno codificati con `strumenti/codifica.js`). Per un calendario non codificato, come quello della mamma, puoi anche fare da solo:

1. Su GitHub apri `mamma/contenuti.js` → matita ✏️.
2. Aggiungi o modifica le caselle (vedi i tipi qui sotto).
3. Aumenta `versione` di 1 e scrivi in `novita` una riga tipo `"Nuove sorprese dal 10 al 15!"`.
4. **Commit changes.** In 1–2 minuti è online; lei vede l'avviso delle novità alla prossima apertura.

Foto e vocali: carica i file nelle cartelle `foto/` e `audio/` (**Add file → Upload files**) e scrivi il percorso, es. `foto/natale-2019.jpg`. Se sostituisci una foto, usa un nome nuovo. Ridimensiona le foto a circa 1200 px di lato (pesano meno e si aprono subito).

Le caselle vuote non si "consumano": se arriva il giorno e non hai ancora messo il contenuto, lei vede "Questa sorpresa sta arrivando" e potrà aprirla quando lo aggiungi.

## 5. Tipi di contenuto

Ogni casella è `numero: { tipo: "...", ... }`. Campi validi per tutti: `titolo`, `icona` (emoji che resta nella casella aperta), `link: { testo, url }`, `apre` (data e ora di sblocco diverse, es. `"2026-12-13T20:00"`), `premio` (un altro contenuto che si svela alla fine di un gioco).

| tipo | cosa fa | campi |
|---|---|---|
| `frase` | testo scritto a mano che compare parola per parola | `testo`, `firma` (o `false`) |
| `lettera` | busta con sigillo di ceralacca da aprire | `apertura`, `testo` (paragrafi separati da riga vuota), `firma` |
| `foto` | polaroid che si sviluppano, tocca per la prossima | `foto: [{ src, didascalia }]`, `testo` |
| `buono` | gratta e scopri, poi "Usa il buono" con timbro | `cosa`, `testo`, `validita`, `gratta: false` per mostrarlo subito |
| `uscita` | biglietto con talloncino da strappare | `cosa`, `quando`, `dove`, `ritrovo`, `testo`, `portare`, `vestiti`, `inizio`/`fine` (aggiunge al calendario), `indirizzo` (apre la mappa) |
| `quiz` | domande a scelta multipla | `domande: [{ domanda, opzioni, giusta, commento }]` (`giusta` parte da 0), `esito`, `soglia`, `premio` |
| `memory` | trova le coppie | `coppie` (emoji o foto, max 8), `premio` |
| `indovinello` | risposta scritta con indizi | `domanda`, `risposte`, `indizi`, `premio` |
| `audio` | vocale con lettore | `src`, `testo` |
| `video` | YouTube o file video | `youtube` oppure `src` |
| `musica` | canzone da Spotify | `spotify` (link al brano) |

Più contenuti nello stesso giorno: metti una lista, `10: [ {…}, {…} ]`.

**Codici segreti:** in fondo a `contenuti.js`, sezione `codici`. Lei tocca la chiave in alto e scrive il codice; il contenuto si sblocca e resta tra i "già scoperti". Puoi darle i codici a voce, in un messaggio, su un bigliettino nascosto in casa.

## 6. Buono a sapersi

- Le caselle si sbloccano a mezzanotte, ora italiana presa dal server. Quelle dei giorni passati si possono ancora aprire se non sono state aperte in tempo.
- Un vocale o una canzone con `autoplay: true` parte nel momento in cui si tocca la casella.
- Le caselle aperte, i buoni usati e i codici trovati restano salvati sul suo telefono.
- Su iPhone l'app installata e Safari hanno memorie separate: meglio usare sempre l'icona sulla Home.
- Suoni e neve si possono spegnere: suono dal pulsante in alto, neve con `neve: false`.
- Temi disponibili: `bosco` (verde e oro), `velluto` (bordeaux e oro rosa), `neve` (chiaro, rosso e blu).
- `strumenti/file-singolo.py mamma` crea `dist/mamma-singolo.html`, tutto in un file: va bene come riserva, ma non si installa e non riceve aggiornamenti.
