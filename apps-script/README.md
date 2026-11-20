# Collegare il modulo di conferma a Google Sheets

Il modulo "Conferma la presenza" del sito invia le risposte a un Google Sheet tramite un piccolo script Google Apps Script. Ci vogliono circa 5 minuti, e serve solo un account Google.

Finché non completi questi passaggi, il modulo funziona in **modalità demo**: gli ospiti vedono il messaggio di ringraziamento, ma le risposte non vengono salvate.

## 1. Crea il foglio

1. Vai su [sheets.new](https://sheets.new) (crea un nuovo Google Sheet).
2. Dagli un nome, per esempio `Conferme festa di laurea`.

## 2. Incolla lo script

1. Nel foglio apri il menu **Estensioni → Apps Script**.
2. Si apre l'editor con un file `Codice.gs` che contiene `function myFunction() {}`: cancella tutto.
3. Copia e incolla l'intero contenuto di [`Code.gs`](./Code.gs).
4. Premi l'icona del dischetto (**Salva progetto**). Se vuoi, rinomina il progetto in alto a sinistra (es. `Conferme festa`).

## 3. Pubblica lo script come Web App

1. In alto a destra premi **Esegui il deployment → Nuovo deployment**.
2. Accanto a "Seleziona tipo" premi l'ingranaggio e scegli **App web**.
3. Compila così:
   - **Descrizione**: `Conferme festa`
   - **Esegui come**: **Me** (il tuo indirizzo)
   - **Chi ha accesso**: **Chiunque**
4. Premi **Esegui il deployment**.
5. Google ti chiede di autorizzare l'accesso: premi **Autorizza accesso**, scegli il tuo account.
   - Se compare "Google non ha verificato questa app", premi **Avanzate → Vai a Conferme festa (non sicuro)** e poi **Consenti**. È normale: lo script è tuo e scrive solo nel tuo foglio.
6. Copia l'**URL dell'app web**: è simile a `https://script.google.com/macros/s/AKfy.../exec`.

Per controllare che funzioni, apri quell'URL nel browser: deve comparire "Il modulo di conferma è attivo ✨".

## 4. Collega l'URL al sito

- **Sul sito pubblicato (GitHub Pages)**: nel repository vai su **Settings → Secrets and variables → Actions → tab Variables → New repository variable**, con nome `VITE_RSVP_URL` e come valore l'URL copiato. Poi rilancia il deploy (tab **Actions → Deploy su GitHub Pages → Run workflow**).
- **In locale**: crea un file `.env.local` nella cartella del progetto con la riga
  ```
  VITE_RSVP_URL=https://script.google.com/macros/s/AKfy.../exec
  ```
  e riavvia `npm run dev`.

## 5. Prova

Invia una conferma dal sito: dopo pochi secondi compare una riga nel foglio **Conferme** (il foglio e le intestazioni si creano da soli alla prima risposta).

## Se modifichi lo script

Dopo ogni modifica a `Code.gs` devi pubblicare una nuova versione: **Esegui il deployment → Gestisci deployment → matita (Modifica) → Versione: Nuova versione → Esegui il deployment**. L'URL resta lo stesso.

## Domande frequenti

- **Chi può vedere le risposte?** Solo chi ha accesso al foglio, cioè tu. L'URL dell'app web permette solo di aggiungere righe, non di leggerle.
- **Una persona ha risposto due volte?** Nel foglio vale l'ultima riga con quel nome: il sito permette di inviare una nuova risposta se qualcuno cambia idea.
