const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const sintesiVocale = window.speechSynthesis || null;

const CHIAVE_LINGUA = "spsoft_toolbox_lingua";
const CHIAVE_VOCE = "spsoft_toolbox_voce";
const CHIAVE_TIMBRO = "spsoft_toolbox_timbro";

// Vani della toolbox
const tabDialogo = document.getElementById("tabDialogo");
const tabScritte = document.getElementById("tabScritte");
const tabImpostazioni = document.getElementById("tabImpostazioni");
const tabGuida = document.getElementById("tabGuida");

const sezioneDialogo = document.getElementById("sezioneDialogo");
const sezioneScritte = document.getElementById("sezioneScritte");
const sezioneImpostazioni = document.getElementById("sezioneImpostazioni");
const sezioneGuida = document.getElementById("sezioneGuida");

// Controlli principali
const selLingua = document.getElementById("selLingua");
const selVoceCalda = document.getElementById("selVoceCalda");
const sottotitoloContesto = document.getElementById("sottotitoloContesto");
const icona3d = document.querySelector(".icona-3d");
const btnAscolta = document.getElementById("btnAscolta");
const btnFerma = document.getElementById("btnFerma");
const btnPulisci = document.getElementById("btnPulisci");
const btnVoce = document.getElementById("btnVoce");

// Testi dialogo
const lblAscolto = document.getElementById("lblAscolto");
const lblRispostaTradotta = document.getElementById("lblRispostaTradotta");
const testoInterlocutore = document.getElementById("testoInterlocutore");
const testoTradottoIt = document.getElementById("testoTradottoIt");
const inputRisposta = document.getElementById("inputRisposta");
const btnParlaIt = document.getElementById("btnParlaIt");
const btnTraduciRisposta = document.getElementById("btnTraduciRisposta");
const testoRispostaTradotta = document.getElementById("testoRispostaTradotta");

// Vano scritte
const selDirezioneScritta = document.getElementById("selDirezioneScritta");
const btnApriCamera = document.getElementById("btnApriCamera");
const btnCatturaFrame = document.getElementById("btnCatturaFrame");
const btnChiudiCamera = document.getElementById("btnChiudiCamera");
const boxCameraLive = document.getElementById("boxCameraLive");
const videoCamera = document.getElementById("videoCamera");
const canvasScatto = document.getElementById("canvasScatto");
const inputFotoScritta = document.getElementById("inputFotoScritta");
const lblScrittaOrig = document.getElementById("lblScrittaOrig");
const lblScrittaTrad = document.getElementById("lblScrittaTrad");
const testoScrittaOriginale = document.getElementById("testoScrittaOriginale");
const testoScrittaTradotta = document.getElementById("testoScrittaTradotta");

// Vano guida
const selLinguaGuida = document.getElementById("selLinguaGuida");
const btnLeggiGuida = document.getElementById("btnLeggiGuida");
const btnFermaGuida = document.getElementById("btnFermaGuida");
const contenutoGuida = document.getElementById("contenutoGuida");

const stato = document.getElementById("stato");

let recognition = null;
let inAscolto = false;
let staParlando = false;
let voceAttiva = true;
let ultimaFraseTradotta = "";
let streamCamera = null;
let vociDisponibili = [];

const TESTI_GUIDA = {
  it: {
    locale: "it-IT",
    btnLeggi: "Ascolta le istruzioni",
    btnStop: "Stop voce",
    passi: [
      {
        titolo: "1. Scegli la lingua una volta sola",
        testo: "Tocca Impostazioni in alto e scegli dove sei, per esempio Germania. Il telefono se lo ricorda da solo."
      },
      {
        titolo: "2. Capisci chi ti parla",
        testo: "Torna su Dialogo e premi il bottone verde Ascolta. Avvicina il telefono a chi parla: vedrai e sentirai cosa dice in italiano."
      },
      {
        titolo: "3. Rispondi tu",
        testo: "Premi Parla in IT, di' la tua frase in italiano e poi premi il bottone marrone Traduci. Il telefono la dice ad alta voce nell'altra lingua."
      },
      {
        titolo: "4. Ferma o leggi un cartello",
        testo: "Quando hai finito premi il bottone rosso Ferma. Se devi leggere una scritta o un menu, tocca Scritte e inquadra con la fotocamera."
      }
    ]
  },
  de: {
    locale: "de-DE",
    btnLeggi: "Anleitung anhören",
    btnStop: "Stopp",
    passi: [
      {
        titolo: "1. Sprache einmal einstellen",
        testo: "Tippe oben auf Impostazioni und wähle die Sprache aus. Das Handy merkt sich diese Einstellung automatisch."
      },
      {
        titolo: "2. Verstehen, was gesagt wird",
        testo: "Gehe auf Dialogo und drücke den grünen Knopf Ascolta. Halte das Handy in die Nähe der sprechenden Person: Die Übersetzung erscheint auf Italienisch."
      },
      {
        titolo: "3. Selbst antworten",
        testo: "Drücke Parla in IT, sprich auf Italienisch und drücke dann den braunen Knopf Traduci. Das Handy spricht deine Antwort laut in deiner Sprache aus."
      },
      {
        titolo: "4. Stoppen oder Schilder lesen",
        testo: "Drücke den roten Knopf Ferma, wenn du fertig bist. Für Schilder oder Speisekarten tippe oben auf Scritte und mache ein Foto."
      }
    ]
  },
  en: {
    locale: "en-US",
    btnLeggi: "Listen to instructions",
    btnStop: "Stop voice",
    passi: [
      {
        titolo: "1. Choose the language once",
        testo: "Tap Impostazioni at the top and pick the other person's language. The phone remembers it automatically."
      },
      {
        titolo: "2. Understand what they say",
        testo: "Go to Dialogo and press the green button Ascolta. Hold the phone near the speaker to read and hear it in Italian."
      },
      {
        titolo: "3. Reply back",
        testo: "Press Parla in IT, speak in Italian, then press the brown button Traduci. The phone speaks your reply out loud in their language."
      },
      {
        titolo: "4. Stop or read a sign",
        testo: "Press the red button Ferma when done. To translate a sign or menu, tap Scritte and point the camera."
      }
    ]
  },
  fr: {
    locale: "fr-FR",
    btnLeggi: "Écouter le mode d'emploi",
    btnStop: "Arrêter la voix",
    passi: [
      {
        titolo: "1. Choisir la langue une seule fois",
        testo: "Appuie sur Impostazioni en haut et choisis la langue de l'autre personne. Le téléphone la garde en mémoire."
      },
      {
        titolo: "2. Comprendre ce qu'on te dit",
        testo: "Va dans Dialogo et appuie sur le bouton vert Ascolta. Approche le téléphone de la personne qui parle pour voir et entendre la traduction en italien."
      },
      {
        titolo: "3. Répondre à ton tour",
        testo: "Appuie sur Parla in IT, parle en italien puis appuie sur le bouton marron Traduci. Le téléphone lit ta réponse à voix haute dans l'autre langue."
      },
      {
        titolo: "4. Arrêter ou lire un panneau",
        testo: "Appuie sur le bouton rouge Ferma quand tu as fini. Pour lire une affiche ou un menu, touche Scritte et utilise la caméra."
      }
    ]
  },
  es: {
    locale: "es-ES",
    btnLeggi: "Escuchar instrucciones",
    btnStop: "Detener voz",
    passi: [
      {
        titolo: "1. Elige el idioma una sola vez",
        testo: "Toca Impostazioni arriba y elige el idioma de la otra persona. El teléfono lo guarda solo."
      },
      {
        titolo: "2. Entiende lo que te dicen",
        testo: "Ve a Dialogo y pulsa el botón verde Ascolta. Acerca el teléfono a quien habla para ver y oír la traducción en italiano."
      },
      {
        titolo: "3. Responde tú",
        testo: "Pulsa Parla in IT, habla en italiano y luego pulsa el botón marrón Traduci. El teléfono dice tu respuesta en voz alta en el otro idioma."
      },
      {
        titolo: "4. Parar o leer un cartel",
        testo: "Pulsa el botón rojo Ferma al terminar. Para leer un cartel o menú, toca Scritte y enfoca con la cámara."
      }
    ]
  }
};

function caricaVociSistema() {
  if (!sintesiVocale) return;
  vociDisponibili = sintesiVocale.getVoices() || [];
}

if (sintesiVocale) {
  caricaVociSistema();
  if (typeof sintesiVocale.onvoiceschanged !== "undefined") {
    sintesiVocale.onvoiceschanged = caricaVociSistema;
  }
}

function scegliVoceMigliore(locale) {
  if (!vociDisponibili.length) caricaVociSistema();
  const prefisso = (locale || "it-IT").split("-")[0].toLowerCase();
  const candidate = vociDisponibili.filter((v) => (v.lang || "").toLowerCase().startsWith(prefisso));
  if (!candidate.length) return null;

  // Preferisce voci naturali / neurali / locali rispetto a quelle sintetiche più aspre
  const punteggio = (voce) => {
    const nome = (voce.name || "").toLowerCase();
    let score = 0;
    if (voce.localService) score += 2;
    if (nome.includes("natural") || nome.includes("google") || nome.includes("premium") || nome.includes("enhanced")) {
      score += 4;
    }
    if (nome.includes("espeak") || nome.includes("robot")) {
      score -= 5;
    }
    return score;
  };

  candidate.sort((a, b) => punteggio(b) - punteggio(a));
  return candidate[0];
}

function getParametriTimbro() {
  const stile = selVoceCalda ? selVoceCalda.value : "calda";
  if (stile === "morbida") {
    return { rate: 0.85, pitch: 0.88 };
  }
  if (stile === "standard") {
    return { rate: 1.0, pitch: 1.0 };
  }
  // "calda"
  return { rate: 0.92, pitch: 0.92 };
}

function spezzaInFrasiBrevi(testo) {
  return testo
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?;:])\s+|(?<=,)\s+/)
    .map((p) => p.trim())
    .filter(Boolean);
}

function renderizzaGuida() {
  const codice = selLinguaGuida.value in TESTI_GUIDA ? selLinguaGuida.value : "it";
  const dati = TESTI_GUIDA[codice];

  btnLeggiGuida.textContent = dati.btnLeggi;
  btnFermaGuida.textContent = dati.btnStop;

  contenutoGuida.innerHTML = dati.passi
    .map(
      (p) => `
      <div class="passo-guida">
        <strong>${p.titolo}</strong>
        <p>${p.testo}</p>
      </div>`
    )
    .join("");
}

function salvaPreferenze() {
  try {
    localStorage.setItem(CHIAVE_LINGUA, selLingua.value);
    localStorage.setItem(CHIAVE_VOCE, String(voceAttiva));
    if (selVoceCalda) {
      localStorage.setItem(CHIAVE_TIMBRO, selVoceCalda.value);
    }
  } catch (e) {
    // Ignora errori storage
  }
}

function caricaPreferenze() {
  try {
    const linguaSalvata = localStorage.getItem(CHIAVE_LINGUA);
    if (linguaSalvata && [...selLingua.options].some((opt) => opt.value === linguaSalvata)) {
      selLingua.value = linguaSalvata;
    }

    const voceSalvata = localStorage.getItem(CHIAVE_VOCE);
    if (voceSalvata !== null) {
      voceAttiva = voceSalvata === "true";
    }

    const timbroSalvato = localStorage.getItem(CHIAVE_TIMBRO);
    if (selVoceCalda && timbroSalvato && [...selVoceCalda.options].some((opt) => opt.value === timbroSalvato)) {
      selVoceCalda.value = timbroSalvato;
    }
  } catch (e) {
    // Usa valori predefiniti
  }

  btnVoce.textContent = voceAttiva ? "Voce: ON" : "Voce: OFF";
  btnVoce.classList.toggle("attiva", voceAttiva);
  btnVoce.classList.toggle("spenta", !voceAttiva);
  btnVoce.setAttribute("aria-pressed", String(voceAttiva));
}

function getConfigLingua() {
  const [code, localeAsr, localeTts, nome, contesto] = selLingua.value.split("|");
  return { code, localeAsr, localeTts, nome, contesto };
}

function aggiornaEtichetteScritte() {
  const cfg = getConfigLingua();
  selDirezioneScritta.options[0].text = `Da ${cfg.nome} → Italiano (leggi cartello straniero)`;
  selDirezioneScritta.options[1].text = `Da Italiano → ${cfg.nome} (mostra testo tradotto)`;

  const versoIt = selDirezioneScritta.value === "verso_it";
  lblScrittaOrig.textContent = versoIt ? `Scritta rilevata (${cfg.nome})` : "Scritta rilevata (Italiano)";
  lblScrittaTrad.textContent = versoIt ? "Traduzione scritta (Italiano)" : `Traduzione scritta (${cfg.nome})`;
}

function aggiornaContestoLingua() {
  const cfg = getConfigLingua();
  icona3d.textContent = `IT↔${cfg.code.toUpperCase()}`;
  sottotitoloContesto.textContent = `${cfg.contesto} · Tu in Italiano ↔ ${cfg.nome}`;
  btnAscolta.textContent = `Ascolta (${cfg.nome})`;
  btnTraduciRisposta.textContent = `Traduci in ${cfg.nome}`;
  lblAscolto.textContent = `L'altro parla (${cfg.nome})`;
  lblRispostaTradotta.textContent = `Risposta tradotta (${cfg.nome})`;
  aggiornaEtichetteScritte();
}

function chiudiCameraLive() {
  if (streamCamera) {
    streamCamera.getTracks().forEach((track) => track.stop());
    streamCamera = null;
  }
  videoCamera.srcObject = null;
  boxCameraLive.style.display = "none";
}

function mostraVano(quale) {
  if (quale !== "scritte") {
    chiudiCameraLive();
  }

  tabDialogo.classList.toggle("attiva", quale === "dialogo");
  tabScritte.classList.toggle("attiva", quale === "scritte");
  tabImpostazioni.classList.toggle("attiva", quale === "impostazioni");
  tabGuida.classList.toggle("attiva", quale === "guida");

  sezioneDialogo.classList.toggle("attiva", quale === "dialogo");
  sezioneScritte.classList.toggle("attiva", quale === "scritte");
  sezioneImpostazioni.classList.toggle("attiva", quale === "impostazioni");
  sezioneGuida.classList.toggle("attiva", quale === "guida");
}

function pronunciaTesto(testo, locale, forzaVoce = false) {
  if ((!voceAttiva && !forzaVoce) || !sintesiVocale || !testo.trim()) return;

  sintesiVocale.cancel();
  const frasi = spezzaInFrasiBrevi(testo);
  if (!frasi.length) return;

  const voceScelta = scegliVoceMigliore(locale);
  const { rate, pitch } = getParametriTimbro();

  staParlando = true;
  if (recognition && inAscolto) {
    try { recognition.stop(); } catch (e) {}
  }
  stato.textContent = "Lettura vocale in corso...";

  frasi.forEach((pezzo, indice) => {
    const pronuncia = new SpeechSynthesisUtterance(pezzo);
    pronuncia.lang = locale;
    if (voceScelta) {
      pronuncia.voice = voceScelta;
    }
    pronuncia.rate = rate;
    pronuncia.pitch = pitch;

    if (indice === frasi.length - 1) {
      pronuncia.onend = () => {
        staParlando = false;
        if (inAscolto && recognition) {
          try { recognition.start(); } catch (e) {}
          stato.textContent = "In ascolto continuo...";
        } else {
          stato.textContent = "Pronto";
        }
      };
    }

    pronuncia.onerror = () => {
      if (indice === frasi.length - 1) {
        staParlando = false;
        if (inAscolto && recognition) {
          try { recognition.start(); } catch (e) {}
        }
      }
    };

    sintesiVocale.speak(pronuncia);
  });
}

async function traduciCoppia(frase, daLingua, aLingua) {
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(frase)}&langpair=${daLingua}|${aLingua}`;
  const risposta = await fetch(url);
  const dati = await risposta.json();
  if (dati && dati.responseData && dati.responseData.translatedText) {
    return dati.responseData.translatedText;
  }
  throw new Error("Traduzione non disponibile");
}

async function traduciAscolto(frase) {
  const pulita = frase.trim();
  if (!pulita || pulita === ultimaFraseTradotta) return;
  ultimaFraseTradotta = pulita;

  const cfg = getConfigLingua();
  stato.textContent = "Traduzione in italiano...";
  try {
    const tradotta = await traduciCoppia(pulita, cfg.code, "it");
    testoTradottoIt.textContent = tradotta;
    pronunciaTesto(tradotta, "it-IT");
  } catch (e) {
    stato.textContent = "Errore durante la traduzione";
  }
}

async function inviaRisposta(fraseIt) {
  const pulita = fraseIt.trim();
  if (!pulita) {
    stato.textContent = "Parla o scrivi prima la tua risposta in italiano";
    return;
  }
  inputRisposta.value = pulita;
  const cfg = getConfigLingua();
  stato.textContent = `Traduzione risposta in ${cfg.nome}...`;
  try {
    const tradotta = await traduciCoppia(pulita, "it", cfg.code);
    testoRispostaTradotta.textContent = tradotta;
    pronunciaTesto(tradotta, cfg.localeTts);
  } catch (e) {
    stato.textContent = "Errore nella traduzione della risposta";
  }
}

async function elaboraImmagineScritta(sorgenteImmagine) {
  if (typeof Tesseract === "undefined") {
    stato.textContent = "Lettore scritte non disponibile";
    return;
  }

  const cfg = getConfigLingua();
  const versoIt = selDirezioneScritta.value === "verso_it";
  const linguaOrigNome = versoIt ? cfg.nome : "Italiano";
  const langTesseract = versoIt
    ? (cfg.code === "de" ? "deu" : cfg.code === "fr" ? "fra" : cfg.code === "es" ? "spa" : "eng")
    : "ita";

  testoScrittaOriginale.textContent = "Lettura della scritta in corso...";
  testoScrittaTradotta.textContent = "...";
  stato.textContent = `Riconoscimento testo (${linguaOrigNome})...`;

  try {
    const risultato = await Tesseract.recognize(sorgenteImmagine, langTesseract);
    const testoEstratto = (risultato.data.text || "").trim();

    if (!testoEstratto) {
      testoScrittaOriginale.textContent = "Nessun testo leggibile trovato.";
      stato.textContent = "Avvicina la scritta e assicurati che ci sia buona luce";
      return;
    }

    testoScrittaOriginale.textContent = testoEstratto;

    const daCodice = versoIt ? cfg.code : "it";
    const aCodice = versoIt ? "it" : cfg.code;
    const localeTts = versoIt ? "it-IT" : cfg.localeTts;

    stato.textContent = versoIt ? "Traduzione in italiano..." : `Traduzione in ${cfg.nome}...`;
    const tradotta = await traduciCoppia(testoEstratto, daCodice, aCodice);
    testoScrittaTradotta.textContent = tradotta;
    pronunciaTesto(tradotta, localeTts);
    stato.textContent = "Scritta tradotta";
  } catch (e) {
    testoScrittaOriginale.textContent = "Errore durante la lettura dell'immagine.";
    stato.textContent = "Errore OCR";
  }
}

function avviaRiconoscimento(locale, suRisultatoCallback) {
  if (!SpeechRecognition) {
    stato.textContent = "Riconoscimento vocale non supportato in questo browser.";
    return null;
  }
  const rec = new SpeechRecognition();
  rec.lang = locale;
  rec.continuous = locale !== "it-IT";
  rec.interimResults = locale !== "it-IT";

  rec.onresult = (event) => {
    if (staParlando) return;
    let finale = "";
    let parziale = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const t = event.results[i][0].transcript;
      if (event.results[i].isFinal) finale += t + " ";
      else parziale += t;
    }
    suRisultatoCallback(finale.trim(), parziale.trim());
  };

  rec.onerror = (event) => {
    if (staParlando && event.error === "aborted") return;
    if (event.error === "not-allowed") {
      stato.textContent = "Permesso microfono negato.";
      inAscolto = false;
    }
  };

  rec.onend = () => {
    if (locale !== "it-IT" && inAscolto && !staParlando) {
      try { rec.start(); } catch (e) {}
    }
  };

  return rec;
}

tabDialogo.addEventListener("click", () => mostraVano("dialogo"));
tabScritte.addEventListener("click", () => mostraVano("scritte"));
tabImpostazioni.addEventListener("click", () => mostraVano("impostazioni"));
tabGuida.addEventListener("click", () => mostraVano("guida"));

selLingua.addEventListener("change", () => {
  ultimaFraseTradotta = "";
  aggiornaContestoLingua();
  salvaPreferenze();
  stato.textContent = "Contesto salvato in memoria";
  if (inAscolto && recognition) {
    try { recognition.stop(); } catch (e) {}
  }
});

if (selVoceCalda) {
  selVoceCalda.addEventListener("change", () => {
    salvaPreferenze();
    stato.textContent = "Timbro vocale aggiornato";
  });
}

selDirezioneScritta.addEventListener("change", aggiornaEtichetteScritte);
selLinguaGuida.addEventListener("change", () => {
  if (sintesiVocale) sintesiVocale.cancel();
  renderizzaGuida();
});

btnLeggiGuida.addEventListener("click", () => {
  const codice = selLinguaGuida.value in TESTI_GUIDA ? selLinguaGuida.value : "it";
  const dati = TESTI_GUIDA[codice];
  const testoCompleto = dati.passi.map((p) => `${p.titolo}. ${p.testo}`).join(" ");
  pronunciaTesto(testoCompleto, dati.locale, true);
});

btnFermaGuida.addEventListener("click", () => {
  staParlando = false;
  if (sintesiVocale) sintesiVocale.cancel();
  stato.textContent = "Lettura guida fermata";
});

btnVoce.addEventListener("click", () => {
  voceAttiva = !voceAttiva;
  btnVoce.textContent = voceAttiva ? "Voce: ON" : "Voce: OFF";
  btnVoce.classList.toggle("attiva", voceAttiva);
  btnVoce.classList.toggle("spenta", !voceAttiva);
  btnVoce.setAttribute("aria-pressed", String(voceAttiva));
  salvaPreferenze();
  if (!voceAttiva && sintesiVocale) {
    sintesiVocale.cancel();
    staParlando = false;
  }
});

btnAscolta.addEventListener("click", () => {
  const cfg = getConfigLingua();
  inAscolto = true;
  ultimaFraseTradotta = "";
  if (recognition) {
    try { recognition.stop(); } catch (e) {}
  }
  recognition = avviaRiconoscimento(cfg.localeAsr, (finale, parziale) => {
    const visibile = (finale + " " + parziale).trim();
    if (visibile) testoInterlocutore.textContent = visibile;
    if (finale) traduciAscolto(finale);
  });
  if (recognition) {
    testoInterlocutore.textContent = `In ascolto (${cfg.nome})...`;
    stato.textContent = `Microfono attivo su ${cfg.nome}`;
    try { recognition.start(); } catch (e) {}
  }
});

btnFerma.addEventListener("click", () => {
  inAscolto = false;
  staParlando = false;
  if (sintesiVocale) sintesiVocale.cancel();
  if (recognition) {
    try { recognition.stop(); } catch (e) {}
  }
  stato.textContent = "Ascolto fermato";
});

btnParlaIt.addEventListener("click", () => {
  const recRisposta = avviaRiconoscimento("it-IT", (finale, parziale) => {
    const testoDettato = (finale || parziale).trim();
    if (testoDettato) {
      inputRisposta.value = testoDettato;
      stato.textContent = "Risposta dettata in italiano";
    }
  });
  if (recRisposta) {
    stato.textContent = "Parla in italiano per la tua risposta...";
    try { recRisposta.start(); } catch (e) {}
  }
});

btnTraduciRisposta.addEventListener("click", () => {
  inviaRisposta(inputRisposta.value);
});

btnApriCamera.addEventListener("click", async () => {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    stato.textContent = "Fotocamera live non disponibile: usa Scatta / Scegli foto";
    return;
  }
  try {
    chiudiCameraLive();
    streamCamera = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "environment" },
      audio: false
    });
    videoCamera.srcObject = streamCamera;
    boxCameraLive.style.display = "block";
    stato.textContent = "Inquadra la scritta e premi Leggi scritta inquadrata";
  } catch (e) {
    stato.textContent = "Permesso fotocamera negato o non disponibile";
  }
});

btnCatturaFrame.addEventListener("click", () => {
  if (!videoCamera.videoWidth || !videoCamera.videoHeight) {
    stato.textContent = "Attendi che la fotocamera si avvii...";
    return;
  }
  canvasScatto.width = videoCamera.videoWidth;
  canvasScatto.height = videoCamera.videoHeight;
  const ctx = canvasScatto.getContext("2d");
  ctx.drawImage(videoCamera, 0, 0, canvasScatto.width, canvasScatto.height);
  chiudiCameraLive();
  elaboraImmagineScritta(canvasScatto);
});

btnChiudiCamera.addEventListener("click", () => {
  chiudiCameraLive();
  stato.textContent = "Fotocamera chiusa";
});

inputFotoScritta.addEventListener("change", (event) => {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  chiudiCameraLive();
  elaboraImmagineScritta(file);
});

btnPulisci.addEventListener("click", () => {
  ultimaFraseTradotta = "";
  testoInterlocutore.textContent = "Premi \"Ascolta\" per iniziare.";
  testoTradottoIt.textContent = "La traduzione in italiano apparirà qui...";
  inputRisposta.value = "";
  testoRispostaTradotta.textContent = "La tua risposta tradotta apparirà qui...";
  stato.textContent = "Schermo pulito";
});

caricaPreferenze();
aggiornaContestoLingua();
renderizzaGuida();
mostraVano("dialogo");