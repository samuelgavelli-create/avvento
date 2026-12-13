#!/usr/bin/env node
/* Trasforma un contenuti.js leggibile in una versione codificata, così chi
   apre il codice del sito non legge le sorprese in anticipo.
   Uso: node strumenti/codifica.js sorgente-leggibile.js cartella/contenuti.js
   La versione leggibile va tenuta FUORI dal sito pubblicato. */
const fs = require('fs');
const vm = require('vm');
const argv = process.argv.slice(2);
const chiaro = argv.includes('--chiaro');
const [sorgente, uscita] = argv.filter(a => !a.startsWith('--'));
const { cifraRiservati } = require('./cifra.js');
if (!sorgente || !uscita) { console.error('Uso: node strumenti/codifica.js sorgente.js cartella/contenuti.js'); process.exit(1); }
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(sorgente, 'utf8'), ctx);
const dati = ctx.window.CALENDARIO;
if (!dati) { console.error('Nel file non trovo window.CALENDARIO'); process.exit(1); }
(async () => {
const n = await cifraRiservati(dati, process.env.LUCCHETTO_PASSWORD);
if (n) console.log(`Cifrati ${n} blocchi riservati con il lucchetto`);
if (chiaro) { fs.writeFileSync(uscita, '/* Solo per l\'anteprima: contenuti in chiaro ma con i riservati cifrati. NON pubblicare. */\nwindow.CALENDARIO = ' + JSON.stringify(dati) + ';\n'); console.log(`Scritto ${uscita} (anteprima)`); return; }
const b = Buffer.from(JSON.stringify(dati), 'utf8');
const k = 'avvento-2026';
for (let i = 0; i < b.length; i++) b[i] ^= k.charCodeAt(i % k.length) ^ ((i * 7) & 255);
fs.writeFileSync(uscita, '/* Contenuti codificati. Si aprono solo nel giorno giusto. */\nwindow.CALENDARIO_X = "' + b.toString('base64') + '";\n');
console.log(`Scritto ${uscita} (versione ${dati.versione || 1}, ${Object.keys(dati.giorni || {}).length} caselle)`);
})().catch(e => { console.error(e.message); process.exit(1); });
