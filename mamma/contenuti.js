/* ==================================================================
   CONTENUTI DEL CALENDARIO — è l'unico file da modificare.

   Ogni volta che aggiungi o cambi qualcosa:
   1. aumenta "versione" di 1
   2. scrivi in "novita" cosa c'è di nuovo (lei vedrà un avviso)

   Le caselle senza contenuto, quando arriva il loro giorno, mostrano
   "Questa sorpresa sta arrivando" e NON vengono consumate: puoi
   riempirle anche all'ultimo momento.

   I testi qui sotto sono ESEMPI per vedere tutti i tipi di contenuto.
   ================================================================== */

window.CALENDARIO = {
  id: "mamma",                 // non cambiarlo dopo l'invio: serve a ricordare le caselle aperte
  per: "Mamma",
  da: "Samuel",
  sopra: "Il calendario dell'Avvento di",
  piede: "Con affetto, Samuel",
  tema: "bosco",               // bosco · velluto · neve
  anno: 2026,
  versione: 1,
  novita: "",
  neve: true,                  // fiocchi di neve sullo sfondo
  suono: true,                 // suoni attivi all'inizio (si possono spegnere dall'app)

  giorni: {

    // FRASE — un pensiero scritto a mano che compare parola per parola
    1: {
      tipo: "frase",
      testo: "Il primo giorno di dicembre è tuo.\nPer ventiquattro mattine troverai qui qualcosa di mio. (esempio)"
    },

    // BUONO — da grattare con il dito, poi si può segnare come "usato"
    2: {
      tipo: "buono",
      cosa: "Colazione a letto",
      testo: "Una domenica a tua scelta: caffè, brioche e niente sveglia. (esempio)",
      validita: "Valido fino al 31 gennaio"
      // gratta: false   → si vede subito, senza grattare
    },

    // FOTO — una o più polaroid che si "sviluppano"; tocca per passare alla prossima
    3: {
      tipo: "foto",
      foto: [
        { src: "foto/esempio-1.jpg", didascalia: "Qui la vostra foto (esempio)" },
        { src: "foto/esempio-2.jpg", didascalia: "E qui un'altra" }
      ],
      testo: "Puoi mettere una foto sola o tante. (esempio)"
    },

    // QUIZ — domande a scelta multipla; "giusta" è la posizione della risposta corretta (si parte da 0)
    4: {
      tipo: "quiz",
      titolo: "Quanto conosci tuo figlio?",
      domande: [
        { domanda: "Qual è il mio piatto preferito? (esempio)", opzioni: ["Lasagne", "Pizza", "Risotto"], giusta: 0, commento: "Le tue, ovviamente." },
        { domanda: "A che età ho preso la patente? (esempio)", opzioni: ["18", "19", "21"], giusta: 1 },
        { domanda: "Cosa volevo fare da grande? (esempio)", opzioni: ["Il pompiere", "L'astronauta", "Il cuoco"], giusta: 2 }
      ],
      esito: { tutte: "Mi conosci a memoria!", buono: "Quasi tutto!", poche: "Dobbiamo parlare di più 😄" },
      premio: { tipo: "buono", cosa: "Pomeriggio di biscotti", testo: "Li facciamo insieme, la cucina la pulisco io. (esempio)" }
      // soglia: 2   → servono almeno 2 risposte giuste per il premio
    },

    // USCITA — biglietto con talloncino da strappare; con "inizio" compare "Aggiungi al calendario"
    5: {
      tipo: "uscita",
      cosa: "Mercatino di Natale",
      quando: "Domenica 6 dicembre, ore 15:30",
      dove: "Ti vengo a prendere io",
      inizio: "2026-12-06T15:30",
      fine: "2026-12-06T19:00",
      testo: "Giro tra le bancarelle e cioccolata calda. (esempio)",
      vestiti: "Scarpe comode e sciarpa"
      // indirizzo: "Piazza ..., Città"   → aggiunge il pulsante "Apri la mappa"
    },

    // LETTERA — busta con sigillo di ceralacca; si apre toccando il sigillo
    6: {
      tipo: "lettera",
      apertura: "Cara mamma,",
      testo: "Questa è una lettera di prova per vedere come appare.\n\nPuoi scrivere quanti paragrafi vuoi: si lasciano righe vuote per separarli. (esempio)"
    },

    // MEMORY — trova le coppie (emoji o percorsi di foto); alla fine si srotola il premio
    7: {
      tipo: "memory",
      coppie: ["🎄", "⛄", "🎁", "⭐", "🦌", "🔔"],
      premio: { tipo: "frase", testo: "Bravissima! Stasera la cena la porto io. (esempio)" }
    },

    // INDOVINELLO — risposta scritta; accetta più varianti, ha indizi e "Mi arrendo"
    8: {
      tipo: "indovinello",
      domanda: "Ha i denti ma non morde,\nsta in borsa e apre la porta. Cos'è? (esempio)",
      risposte: ["chiave", "la chiave", "chiavi"],
      indizi: ["Ce l'hai anche tu, probabilmente in tasca.", "Fa click nella serratura."],
      premio: { tipo: "buono", cosa: "Una copia delle chiavi di casa mia", gratta: false }
    },

    // AUDIO — un messaggio vocale (file .m4a / .mp3 nella cartella audio)
    9: {
      tipo: "audio",
      titolo: "Un messaggio per te",
      src: "audio/esempio.wav",
      testo: "Qui va un tuo vocale: registralo e mettilo nella cartella audio. (esempio)"
    },

    // PIÙ CONTENUTI NELLO STESSO GIORNO — si mettono in una lista
    10: [
      { tipo: "frase", titolo: "Doppia sorpresa", testo: "Oggi due cose in una. (esempio)", firma: false },
      { tipo: "buono", cosa: "Lavaggio auto", testo: "Dentro e fuori. (esempio)" }
    ],

    // APERTURA A UN'ORA PRECISA — "apre" sposta lo sblocco (data e ora)
    13: {
      apre: "2026-12-13T20:00",
      tipo: "frase",
      testo: "Questa casella si apre solo alle 20:00. (esempio)"
    },

    24: {
      tipo: "lettera",
      titolo: "La Vigilia",
      apertura: "Mamma,",
      testo: "Qui andrà la lettera del gran finale. (esempio)"
    }

    // Altri tipi disponibili:
    // video:  { tipo: "video", youtube: "https://youtu.be/XXXXXXXXXXX" }  oppure  { tipo: "video", src: "video/clip.mp4" }
    // musica: { tipo: "musica", spotify: "https://open.spotify.com/track/..." }
    // Campi comuni a tutti: titolo, icona (emoji nella casella aperta), link: { testo, url }, premio
  },

  // CODICI SEGRETI — lei li scrive toccando la chiave in alto. Puoi darglieli
  // a voce, in un messaggio, su un bigliettino nascosto in casa...
  codici: {
    "STELLA": {
      titolo: "Codice STELLA",
      tipo: "buono",
      cosa: "Cinema a scelta tua",
      testo: "Film, popcorn e niente commenti durante. (esempio)"
    }
  }
};
