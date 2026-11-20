# Festa di Laurea Magistrale di Elisotta

Il sito da mettere come link nell'invito di laurea. È pensato prima di tutto per il telefono, in stile carta pergamena e fiori come l'invito, e contiene:

- **Dove e quando**: Villa Colombo, sabato 5 dicembre, 12:00 - 19:00, con il pulsante per aprire Google Maps e quello per aggiungere l'evento al calendario.
- **Dress code glitter** con la nota dell'invito e il PS sulle scarpe comode.
- **Conferma la presenza**: un modulo che salva le risposte in un Google Sheet (vedi [apps-script/README.md](apps-script/README.md)).
- **Lista regali**: rimanda alla wishlist su Giftful.
- **Album della festa**: rimanda alla cartella Google Drive dove gli ospiti caricano le foto.

## Modificare testi e link

Tutti i contenuti (date, luogo, link, numero WhatsApp) sono in [`src/config.ts`](src/config.ts). Per esempio, per mostrare il link "scrivimi su WhatsApp" sotto il modulo, inserisci il numero in formato internazionale senza `+` né spazi:

```ts
whatsappNumber: "393331234567",
```

## Font

L'invito usa Parfumerie Script, Playlist Script e Kitsch Text, che sono font commerciali. Il sito usa per ora dei sostituti gratuiti molto simili, inclusi nel progetto:

| Originale | Sostituto gratuito |
| --- | --- |
| Parfumerie Script | Pinyon Script |
| Playlist Script | Kaushan Script |
| Kitsch Text | Young Serif |

Per usare gli originali (se hai la licenza per il web): copia i file `.woff2` in `public/fonts/`, aggiungi le dichiarazioni `@font-face` in cima a [`src/index.css`](src/index.css) e metti i nomi al primo posto nelle tre variabili `--font-display`, `--font-accent` e `--font-body`.

## Avviare il sito sul tuo computer

Serve [Node.js](https://nodejs.org) 20 o più recente.

```bash
npm install
npm run dev
```

Poi apri http://localhost:5391. Per provarlo dal telefono sulla stessa rete Wi-Fi, usa l'indirizzo "Network" che compare nel terminale.

Altri comandi utili:

- `npm run build`: crea la versione da pubblicare nella cartella `dist/`
- `npm run preview`: mostra in locale la versione appena creata
- `npm run lint`: controlla il codice

## Pubblicarlo su GitHub Pages, passo passo

Il repository contiene già la GitHub Action ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)) che a ogni modifica su `main` crea il sito e lo pubblica.

1. **Crea il repository su GitHub.** Su [github.com/new](https://github.com/new) scegli un nome (per esempio `laurea-elisotta`) e la visibilità **Public**. GitHub Pages è gratuito per i repository pubblici; con quelli privati serve un piano a pagamento.
2. **Carica il codice.** Dalla cartella del progetto:
   ```bash
   git remote add origin https://github.com/<tuo-utente>/laurea-elisotta.git
   git push -u origin main
   ```
3. **Attiva GitHub Pages.** Nel repository vai su **Settings → Pages** e in **Build and deployment → Source** scegli **GitHub Actions**.
4. **Avvia la pubblicazione.** Vai nella tab **Actions**, apri **Deploy su GitHub Pages** e premi **Run workflow** (dal secondo push in poi parte da solo). Dopo uno o due minuti diventa verde.
5. **Apri il sito.** L'indirizzo è `https://<tuo-utente>.github.io/laurea-elisotta/`, e lo trovi anche in **Settings → Pages**. Il percorso finale viene calcolato da solo dal nome del repository, quindi non c'è niente da configurare.
6. **Collega le conferme.** Segui [apps-script/README.md](apps-script/README.md), poi in **Settings → Secrets and variables → Actions → Variables** aggiungi `VITE_RSVP_URL` con l'URL dello script e rilancia il workflow come al punto 4.
7. **Mettilo nell'invito.** Usa il link del punto 5, oppure trasformalo in un QR code (per esempio con [qr-code-generator.com](https://www.qr-code-generator.com) o direttamente da Canva) e inseriscilo vicino alla frase "potete confermare la vostra presenza qui".

Prima di stampare o inviare l'invito, apri il link dal telefono e fai una prova di conferma: deve comparire una riga nel Google Sheet.

## Struttura

```
src/
  config.ts                 testi e link
  App.tsx                   ordine delle sezioni
  components/sections/      Hero, Info, DressCode, Rsvp, Gifts, Photos, Footer
  components/decor/         fiori e scintille in SVG
  components/magic/         animazioni (ispirate a Magic UI)
  components/ui/            componenti shadcn/ui
apps-script/                script per salvare le conferme su Google Sheets
```
