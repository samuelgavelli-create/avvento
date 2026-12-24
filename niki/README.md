# Il diario di Niki

Una web app in stile cartoon per segnare ogni giocata d'azzardo. C'è un bottone rosso, un porcellino salvadanaio che conta i giorni senza giocare, i totali del mese, il grafico delle ultime 8 settimane e lo storico modificabile.

Dal bottone **Registro giocate** si apre una seconda pagina, più sobria: filtri per settimana, mese, anno o tutto (con le frecce per i periodi passati), per gioco e per note, i totali, le specifiche facoltative (per gioco, giorni della settimana, fasce orarie) e lo storico completo, che si può copiare come tabella per un foglio di calcolo.

## Il link regalo

Il link da mandare a Nicholas su WhatsApp è l'indirizzo dell'app (sta nella cartella `niki` del repository `avvento`): **https://samuelgavelli-create.github.io/avvento/niki/**

WhatsApp mostra l'anteprima con il pacco (`og.jpg`). Chi apre il link in Safari trova il pacco regalo: lo tocca, si apre e parte la guida passo passo per installare l'app. Chi apre l'icona dalla schermata Home entra direttamente nell'app. Per rivedere il regalo si aggiunge `#regalo` in fondo al link.

## Installarla su iPhone

1. Apri il link della app in **Safari**.
2. Tocca il pulsante di condivisione (il quadrato con la freccia verso l'alto) e poi **Aggiungi alla schermata Home**.
3. Lascia attivo **Apri come app web**, chiamala "Diario" e tocca **Aggiungi**.

Si apre a schermo intero, con l'icona del porcellino, e funziona anche senza internet.

## Dove stanno i dati

Le giocate restano **solo sul telefono**, mai su GitHub e mai su un server. Questo repository contiene soltanto il codice dell'app.
Per non perderle, se si cambia telefono o si cancella l'app, si usa **Backup dei dati** in fondo alla pagina: "Salva backup" crea un testo da conservare nelle Note e "Ripristina" lo rimette dentro.

## Aggiornamenti

Basta caricare i file nuovi su questo repository: alla prima apertura con internet l'app prende la versione nuova da sola.
Se cambi icone o font, aumenta anche il numero in `VERSIONE` dentro `sw.js`.

## File

- `index.html`: tutta l'app
- `sw.js`: la fa funzionare offline
- `manifest.webmanifest` e `icons/`: nome e icona sulla schermata Home
- `fonts/`: Luckiest Guy (licenza Apache 2.0), Fredoka e Inter (licenza SIL OFL 1.1)
