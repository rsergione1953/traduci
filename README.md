# Toolbox Traduttore Vocale

Una **Progressive Web App (PWA)** leggera, gratuita e open source pensata per funzionare anche su smartphone non recenti, con un'interfaccia ordinata a "cassetta degli attrezzi" (Toolbox).

## Caratteristiche principali

- **Dialogo bidirezionale:** ascolta chi parla in **Tedesco, Inglese, Francese o Spagnolo** e traduce in **Italiano**; permette di dettare o scrivere una risposta in italiano e tradurla/leggerla nella lingua dell'interlocutore.
- **Traduci scritte:** consente di scattare o scegliere una foto di un cartello, menu o avviso per estrarne il testo e tradurlo in italiano.
- **Memoria automatica:** salva l'ultima lingua scelta e l'impostazione della voce (`ON/OFF`), aprendosi direttamente sul vano **Dialogo**.
- **Leggera e senza abbonamenti:** nessun motore pesante installato sul telefono, interamente basata su HTML, CSS e JavaScript standard.

## Struttura del progetto

- `index.html` — Struttura dell'interfaccia a 3 vani (`Dialogo`, `Scritte`, `Impostazioni`).
- `style.css` — Stile carta antica e pulsanti 3D ad alta leggibilità.
- `app.js` — Gestione riconoscimento vocale, traduzione, sintesi vocale, OCR e memoria locale.
- `manifest.json` e `icona.svg` — Configurazione per installare l'app sulla schermata Home dello smartphone.

## Come usarla

1. Pubblica i file su un servizio gratuito con HTTPS (ad esempio **GitHub Pages**) oppure su un server locale.
2. Apri l'indirizzo dallo smartphone con **Google Chrome** (o un browser compatibile).
3. Dal menu del browser seleziona **"Aggiungi a schermata Home"** per usarla come un'app.

## Licenza

Progetto libero e open source realizzato da **SPsoft**, condiviso affinché chiunque possa avere uno strumento utile senza costi.