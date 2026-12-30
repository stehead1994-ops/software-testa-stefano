/* ─────────────────────────────────────────────────────────────
   ELENCO DEI MATERIALI — sezione "Materiali" dell'Archivio
   Il modo più semplice per aggiungerne uno è lo script:
       python3 aggiungi_materiale.py ~/Downloads/nome-file.pdf
   Se preferisci a mano: copia un blocco { ... } dentro la lista,
   separandolo dagli altri con una virgola.

   Campi:
     titolo       testo della scheda
     descrizione  una o due frasi
     categoria    schede | docente | guide | collaborazioni   (le schede in CAA stanno in materiali/caa/caa.js)
     discipline   una o più tra: italiano, matematica, scienze, storia,
                  geografia, inglese, arte, musica, ed-fisica, tecnologia,
                  ed-civica, autonomie, emozioni, trasversale
     ordine       facoltativo, es. "Infanzia", "Primaria", "Primaria · classe 1ª"
     formato      pdf | pagina | presentazione | video | doc | zip
     file         nome del file dentro materiali/file/   (oppure)
     pagina       percorso di una pagina del sito (di solito non serve: qui vanno i file)
     link         indirizzo esterno, es. un video YouTube
     anteprima    facoltativo: immagine dentro materiali/file/
     tag          parole chiave facoltative
     data         AAAA-MM, serve per l'ordine (prima i più recenti)

   Esempio:
     {
       "titolo": "Vado dal parrucchiere",
       "descrizione": "Storia sociale in CAA per anticipare il taglio dei capelli.",
       "categoria": "storie-caa",
       "discipline": ["autonomie"],
       "ordine": "Infanzia e primaria",
       "formato": "pdf",
       "file": "vado-dal-parrucchiere.pdf",
       "tag": ["storia sociale", "ARASAAC"],
       "data": "2026-10"
     }
   ───────────────────────────────────────────────────────────── */
window.MATERIALI = /*INIZIO-ELENCO*/[
  {
    "titolo": "Europa fisica: fiumi, laghi, pianure, colline e montagne",
    "descrizione": "Undici schede di studio con parole chiave evidenziate a colori e disegni chiari, più quattro schede di esercizi da fare in autonomia. Lo studio: i fiumi europei e il bacino idrografico, il Volga e i tre gruppi di fiumi, il confronto tra delta ed estuario, i laghi e le loro origini, pianure, colline e montagne giovani e antiche, la mappa e le domande per il ripasso. Gli esercizi: vero o falso, collegamenti, bacino idrografico da completare, cause e conseguenze, trova l'intruso, montagne giovani o antiche, domande aperte.",
    "categoria": "schede",
    "discipline": [
      "geografia"
    ],
    "ordine": "Europa fisica",
    "formato": "pdf",
    "file": "europa-fisica.pdf",
    "anteprima": "europa-fisica-anteprima.png",
    "tag": [
      "metodo di studio",
      "evidenziatori",
      "mappa",
      "ripasso",
      "esercizi",
      "fiumi",
      "laghi",
      "montagne",
      "Europa"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "L'abitazione nel territorio",
    "descrizione": "Dieci schede di studio con parole chiave evidenziate a colori e disegni chiari: gli edifici verdi, il territorio e l'antropizzazione, le regole e il piano regolatore, luci e ombre dell'antropizzazione, le zone della città, l'Italia Paese fragile e la Protezione Civile, il recupero di aree dismesse e borghi, la mappa, le domande per il ripasso e un esercizio di completamento.",
    "categoria": "schede",
    "discipline": [
      "geografia"
    ],
    "ordine": "L'abitazione nel territorio",
    "formato": "pdf",
    "file": "l-abitazione-nel-territorio.pdf",
    "anteprima": "l-abitazione-nel-territorio-anteprima.png",
    "tag": [
      "metodo di studio",
      "evidenziatori",
      "mappa",
      "ripasso",
      "città",
      "territorio",
      "rischio idrogeologico"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "L'IA a scuola, senza panico",
    "descrizione": "Guida pratica per docenti: cosa si può fare con l'intelligenza artificiale generativa, cosa è meglio evitare e come proteggere i dati di alunni e colleghi. Quadro normativo (Linee guida MIM, AI Act, GDPR), usi sensati, richieste pronte da copiare, IA e inclusione, valutazione, lavoro con gli studenti e una checklist prima di usare uno strumento.",
    "categoria": "guide",
    "discipline": [
      "ia",
      "trasversale"
    ],
    "ordine": "Tutti gli ordini di scuola",
    "formato": "pdf",
    "file": "ia-a-scuola-senza-panico.pdf",
    "anteprima": "ia-a-scuola-senza-panico-anteprima.png",
    "tag": [
      "AI",
      "privacy",
      "AI Act",
      "GDPR",
      "prompt",
      "inclusione"
    ],
    "data": "2026-11"
  },
  {
    "titolo": "Percezione. Chi decide cos'è normale?",
    "descrizione": "Carosello a più voci sugli stereotipi di genere dall'infanzia alla scuola: le etichette che limitano i bambini, il filtro della percezione, la libertà di essere se stessi, il digitale che abbatte le barriere e piccole scelte quotidiane per cambiare. In chiusura un confronto in inglese tra Australia e Italia.",
    "categoria": "collaborazioni",
    "discipline": [
      "ed-civica",
      "emozioni",
      "inglese",
      "trasversale"
    ],
    "ordine": "Infanzia e primaria",
    "formato": "pdf",
    "file": "percezione-chi-decide-cosa-e-normale.pdf",
    "crediti": [
      {
        "nome": "@maestra_eliisa_",
        "handle": "@maestra_eliisa_"
      },
      {
        "nome": "@lamaestracolconiglio",
        "handle": "@lamaestracolconiglio"
      },
      {
        "nome": "@renneantonella",
        "handle": "@renneantonella"
      },
      {
        "nome": "@amicidipenna_global",
        "handle": "@amicidipenna_global"
      }
    ],
    "originale": "https://www.instagram.com/p/DfZY95TmoLS/",
    "tag": [
      "stereotipi di genere",
      "parità",
      "STEM",
      "identità",
      "linguaggio",
      "famiglia e scuola"
    ],
    "data": "2026-11",
    "anteprima": "percezione-chi-decide-cosa-e-normale-anteprima.png"
  },
  {
    "titolo": "Quaderno o tablet? Imparare tra carta, digitale e social",
    "descrizione": "Carosello a più voci sull'apprendimento oggi: perché il lavoro tradizionale resta insostituibile, la tecnologia come strumento di inclusione (sintesi vocale, mappe, timer, CAA), i social da usare con criterio e una pagina per i bambini su come verificare ciò che vedono online.",
    "categoria": "collaborazioni",
    "discipline": [
      "tecnologia",
      "ed-civica",
      "trasversale"
    ],
    "ordine": "Primaria",
    "formato": "pdf",
    "file": "apprendimento-digitale-social.pdf",
    "crediti": [
      {
        "nome": "@maestra_eliisa_",
        "handle": "@maestra_eliisa_"
      },
      {
        "nome": "@lamaestracolconiglio",
        "handle": "@lamaestracolconiglio"
      },
      {
        "nome": "@renneantonella",
        "handle": "@renneantonella"
      },
      {
        "nome": "@amicidipenna_global",
        "handle": "@amicidipenna_global"
      }
    ],
    "tag": [
      "digitale",
      "social media",
      "inclusione",
      "CAA",
      "UDL",
      "cittadinanza digitale"
    ],
    "data": "2026-10",
    "anteprima": "apprendimento-digitale-social-anteprima.png",
    "originale": "https://www.instagram.com/p/DfBKNtWj2Ux/"
  },
  {
    "titolo": "Crescere, imparare, concentrarsi",
    "descrizione": "Guida illustrata per genitori e docenti: concentrazione e scrittura, tempo e memoria di lavoro, pause, strumenti digitali e CAA, rituali di passaggio in classe.",
    "categoria": "collaborazioni",
    "discipline": [
      "italiano",
      "trasversale"
    ],
    "ordine": "Primaria",
    "formato": "pdf",
    "file": "crescere-imparare-concentrarsi.pdf",
    "crediti": [
      {
        "nome": "@lamaestracolconiglio",
        "handle": "@lamaestracolconiglio"
      },
      {
        "nome": "@renneantonella",
        "handle": "@renneantonella"
      },
      {
        "nome": "@maestra_eliisa_",
        "handle": "@maestra_eliisa_"
      },
      {
        "nome": "@amicidipenna_global",
        "handle": "@amicidipenna_global"
      }
    ],
    "tag": [
      "concentrazione",
      "scrittura",
      "funzioni esecutive",
      "CAA",
      "famiglia e scuola"
    ],
    "data": "2026-10",
    "anteprima": "crescere-imparare-concentrarsi-anteprima.png",
    "originale": "https://www.instagram.com/p/DedBFZID4Ps/"
  },
  {
    "titolo": "Come avvicinare i bambini alla scrittura",
    "descrizione": "Carosello illustrato sul pregrafismo creativo e sul Pen Pal: scrittura come gioco, comunicazione ed emozione, CAA e parole chiave, ambiente e autonomia (5-7 anni).",
    "categoria": "collaborazioni",
    "discipline": [
      "italiano",
      "autonomie"
    ],
    "ordine": "Infanzia e primaria · 5-7 anni",
    "formato": "pdf",
    "file": "come-avvicinare-i-bambini-alla-scrittura.pdf",
    "crediti": [
      {
        "nome": "@amicidipenna_global",
        "handle": "@amicidipenna_global"
      },
      {
        "nome": "@lamaestracolconiglio",
        "handle": "@lamaestracolconiglio"
      },
      {
        "nome": "@renneantonella",
        "handle": "@renneantonella"
      },
      {
        "nome": "@maestra_eliisa_",
        "handle": "@maestra_eliisa_"
      }
    ],
    "originale": "https://www.instagram.com/p/DdyF0Jqky1G/",
    "tag": [
      "scrittura",
      "pregrafismo",
      "Pen Pal",
      "CAA",
      "curiosità"
    ],
    "data": "2026-09",
    "anteprima": "come-avvicinare-i-bambini-alla-scrittura-anteprima.png"
  },
  {
    "titolo": "Il DNA – parte 1",
    "descrizione": "Cinque schede di studio sul DNA con parole chiave evidenziate a colori: che cos'è, nucleotidi e doppia elica, il DNA come un libro, la mappa riassuntiva e le domande per il ripasso con l'autovalutazione.",
    "categoria": "schede",
    "discipline": [
      "scienze"
    ],
    "ordine": "Il DNA",
    "formato": "pdf",
    "file": "il-dna.pdf",
    "anteprima": "il-dna-anteprima.png",
    "tag": [
      "metodo di studio",
      "evidenziatori",
      "mappa",
      "ripasso"
    ],
    "data": "2026-11"
  },
  {
    "titolo": "La bussola del nonno",
    "descrizione": "Un racconto breve con tre schede di comprensione: domande a colori sui paragrafi, la teoria della mente (chi sa che cosa, che cosa pensano i personaggi, gli indizi nel testo) e i simboli nel racconto.",
    "categoria": "schede",
    "discipline": [
      "italiano"
    ],
    "ordine": "Comprensione del testo",
    "formato": "pdf",
    "file": "la-bussola-del-nonno.pdf",
    "anteprima": "la-bussola-del-nonno-anteprima.png",
    "tag": [
      "comprensione",
      "inferenze",
      "teoria della mente",
      "racconto"
    ],
    "data": "2026-11"
  },
  {
    "titolo": "Monarchie e imperi",
    "descrizione": "Otto schede di studio sul Basso Medioevo con il codice colori: la guerra dei Cent'anni, i regni della Penisola iberica, l'Impero e i regni d'Europa, l'Impero ottomano e il Giappone, la mappa con la linea del tempo, le domande per il ripasso e le frasi da completare per prepararsi alla verifica.",
    "categoria": "schede",
    "discipline": [
      "storia"
    ],
    "ordine": "Il Medioevo",
    "formato": "pdf",
    "file": "monarchie-e-imperi.pdf",
    "anteprima": "monarchie-e-imperi-anteprima.png",
    "tag": [
      "metodo di studio",
      "codice colori",
      "mappa",
      "linea del tempo",
      "ripasso"
    ],
    "data": "2026-11"
  },
  {
    "titolo": "La cellula",
    "descrizione": "Sette schede di studio sulla cellula con il codice colori: che cos'è e quali tipi esistono, la cellula procariote, la cellula animale come una città, la cellula vegetale, la respirazione cellulare, la mappa e le domande per il ripasso.",
    "categoria": "schede",
    "discipline": [
      "scienze"
    ],
    "ordine": "La cellula",
    "formato": "pdf",
    "file": "la-cellula.pdf",
    "anteprima": "la-cellula-anteprima.png",
    "tag": [
      "metodo di studio",
      "codice colori",
      "mappa",
      "ripasso"
    ],
    "data": "2026-11"
  },
  {
    "titolo": "Il Dolce Stil Novo",
    "descrizione": "Un testo di studio da sottolineare in due giri (matita e colori), con l'esempio svolto, il paragrafo da fare insieme e quello da fare da soli, e poi la mappa da completare a testo girato, solo con parole chiave.",
    "categoria": "schede",
    "discipline": [
      "italiano"
    ],
    "ordine": "Letteratura",
    "formato": "pdf",
    "file": "il-dolce-stil-novo.pdf",
    "anteprima": "il-dolce-stil-novo-anteprima.png",
    "tag": [
      "metodo di studio",
      "sottolineare",
      "codice colori",
      "mappa"
    ],
    "data": "2026-11"
  },
  {
    "titolo": "La ginnastica artistica",
    "descrizione": "Quattro schede sullo stesso tema: un testo informativo da sottolineare con i colori e trasformare in mappa, e un racconto su una ragazza alla gara di trave con le domande a colori sui paragrafi e le domande per verificare se ho capito.",
    "categoria": "schede",
    "discipline": [
      "italiano",
      "ed-fisica"
    ],
    "ordine": "Comprensione del testo",
    "formato": "pdf",
    "file": "la-ginnastica-artistica.pdf",
    "anteprima": "la-ginnastica-artistica-anteprima.png",
    "tag": [
      "comprensione",
      "sottolineare",
      "codice colori",
      "mappa",
      "compito a casa"
    ],
    "data": "2026-11"
  },
  {
    "titolo": "Il Mar Baltico",
    "descrizione": "Cinque schede per studiare un testo di geografia: sottolineo con la guida a colori, ricostruisco il testo a pagina girata, coloro e ordino le informazioni sparse da ritagliare, ricostruisco la mappa. Con le soluzioni per l'adulto.",
    "categoria": "schede",
    "discipline": [
      "geografia"
    ],
    "ordine": "I mari d'Europa",
    "formato": "pdf",
    "file": "il-mar-baltico.pdf",
    "anteprima": "il-mar-baltico-anteprima.png",
    "tag": [
      "metodo di studio",
      "codice colori",
      "mappa",
      "soluzioni"
    ],
    "data": "2026-11"
  },
  {
    "titolo": "Il Mar Nero",
    "descrizione": "Due schede per allenare la memoria visiva nello studio: leggo con la matita, coloro di giallo al massimo tre parole per paragrafo, giro la pagina e ricordo dove erano le parole, poi passo dal giallo alla mappa.",
    "categoria": "schede",
    "discipline": [
      "geografia"
    ],
    "ordine": "I mari d'Europa",
    "formato": "pdf",
    "file": "il-mar-nero.pdf",
    "anteprima": "il-mar-nero-anteprima.png",
    "tag": [
      "metodo di studio",
      "parole chiave",
      "memoria",
      "mappa"
    ],
    "data": "2026-11"
  },
  {
    "titolo": "Leggo tra le righe",
    "descrizione": "Un racconto breve di amicizia e un malinteso, con le domande a colori sui paragrafi e una scheda sulle inferenze: le risposte non sono scritte nel testo, si capiscono dagli indizi da sottolineare.",
    "categoria": "schede",
    "discipline": [
      "italiano",
      "emozioni"
    ],
    "ordine": "Comprensione del testo",
    "formato": "pdf",
    "file": "leggo-tra-le-righe.pdf",
    "anteprima": "leggo-tra-le-righe-anteprima.png",
    "tag": [
      "comprensione",
      "inferenze",
      "indizi",
      "racconto"
    ],
    "data": "2026-11"
  },
  {
    "titolo": "Il mio codice colori",
    "descrizione": "La legenda del metodo di studio con i colori (giallo, verde, azzurro, arancione, matita) con un testo per esercitarsi, e i cartoncini da ritagliare da tenere nell'astuccio o nel diario.",
    "categoria": "schede",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Metodo di studio",
    "formato": "pdf",
    "file": "il-mio-codice-colori.pdf",
    "anteprima": "il-mio-codice-colori-anteprima.png",
    "tag": [
      "metodo di studio",
      "codice colori",
      "legenda",
      "da ritagliare"
    ],
    "data": "2026-11"
  },
  {
    "titolo": "L'intelligenza artificiale a scuola: quadro normativo, governance e strumenti",
    "descrizione": "La mia sintesi del corso sull'IA a scuola di Vargiu Scuola, rivista e aggiornata: AI Act e AI literacy, GDPR, legge italiana 132/2025, Linee guida AgID e MIM, ruoli nella scuola, Piano d'Istituto e Regolamento, maturità digitale, casi d'uso e rischi, Google Workspace e Microsoft 365, scelta degli strumenti di IA generativa e i documenti da predisporre.",
    "categoria": "docente",
    "discipline": [
      "trasversale",
      "tecnologia"
    ],
    "ordine": "Intelligenza artificiale",
    "formato": "pdf",
    "file": "intelligenza-artificiale-a-scuola-sintesi.pdf",
    "anteprima": "intelligenza-artificiale-a-scuola-sintesi-anteprima.png",
    "tag": [
      "intelligenza artificiale",
      "AI Act",
      "GDPR",
      "regolamento IA",
      "governance",
      "privacy"
    ],
    "data": "2026-11"
  },
  {
    "titolo": "Umanesimo e Rinascimento",
    "descrizione": "Sette schede di studio con parole chiave evidenziate a colori: l'Umanesimo, il Rinascimento, scienza e tecnica, le corti del Rinascimento, la mappa con la linea del tempo, le domande per il ripasso e la preparazione alla verifica.",
    "categoria": "schede",
    "discipline": [
      "storia"
    ],
    "ordine": "Umanesimo e Rinascimento",
    "formato": "pdf",
    "file": "umanesimo-e-rinascimento.pdf",
    "anteprima": "umanesimo-e-rinascimento-anteprima.png",
    "tag": [
      "metodo di studio",
      "evidenziatori",
      "mappa",
      "linea del tempo",
      "ripasso",
      "verifica"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Il labirinto",
    "descrizione": "Gioco online con 20 livelli per allenare la pianificazione: il pinguino ADELIA cerca il pesce tra frecce di ghiaccio, cancelli con chiave e tunnel. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Funzioni esecutive",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/labirinto.html",
    "anteprima": "mente-in-gioco-labirinto.png",
    "tag": [
      "funzioni esecutive",
      "pianificazione",
      "ADELIA",
      "offline"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "L'ascensore degli scoiattoli",
    "descrizione": "Gioco online per la memoria di lavoro: l'ascensore sale e scende e bisogna tenere a mente quanti scoiattoli entrano ed escono, e a che piano si trova. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Attenzione e memoria",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/ascensore.html",
    "anteprima": "mente-in-gioco-ascensore.png",
    "tag": [
      "memoria di lavoro",
      "attenzione",
      "ADELIA",
      "offline"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "L'effetto Stroop",
    "descrizione": "Gioco online per l'inibizione e la flessibilità: toccare il colore dell'inchiostro e non quello scritto. Cinque modalità, anche con le frecce per chi non legge e con i numeri (quale numero è scritto o quante volte compare), e il confronto dei tempi alla fine. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Funzioni esecutive",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/stroop.html",
    "anteprima": "mente-in-gioco-stroop.png",
    "tag": [
      "funzioni esecutive",
      "inibizione",
      "flessibilità",
      "Stroop",
      "numeri",
      "offline"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "La torre di Hanoi",
    "descrizione": "Gioco online per la pianificazione: spostare la torre di dischi un disco alla volta, mai uno grande sopra uno piccolo. Da 3 a 7 dischi, con aiuto, annulla e record. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Funzioni esecutive",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/torre.html",
    "anteprima": "mente-in-gioco-torre.png",
    "tag": [
      "funzioni esecutive",
      "pianificazione",
      "torre di Hanoi",
      "offline"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Le sequenze",
    "descrizione": "Gioco online per la memoria di lavoro: guardare una sequenza, tenerla a mente e rifarla, anche al contrario. Tre giochi: i salti di ADELIA sui blocchi di ghiaccio, le carte con i simboli e i colori con i suoni. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Attenzione e memoria",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/sequenze.html",
    "anteprima": "mente-in-gioco-sequenze.png",
    "tag": [
      "memoria di lavoro",
      "sequenze",
      "span",
      "ADELIA",
      "offline"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Giorno e notte",
    "descrizione": "Gioco online del contrario per allenare l'inibizione: compare il sole e si tocca la luna, e viceversa. Adatto anche all'infanzia, con la variante cane e gatto e quella con la cornice che cambia regola. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Funzioni esecutive",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/giornonotte.html",
    "anteprima": "mente-in-gioco-giornonotte.png",
    "tag": [
      "inibizione",
      "infanzia",
      "giorno e notte",
      "offline"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Cambia regola",
    "descrizione": "Gioco online di carte per la flessibilità, sul modello del test di Wisconsin: abbinare per colore, animale o numero scoprendo la regola, che cambia senza avvisare. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Funzioni esecutive",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/regola.html",
    "anteprima": "mente-in-gioco-regola.png",
    "tag": [
      "flessibilità",
      "Wisconsin",
      "cambio di regola",
      "offline"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Uniamo i puntini",
    "descrizione": "Gioco online sul modello del Trail Making: unire i cerchi in ordine con solo numeri, numeri e colori alternati o numeri e lettere alternati, con tempo ed errori. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Funzioni esecutive",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/puntini.html",
    "anteprima": "mente-in-gioco-puntini.png",
    "tag": [
      "flessibilità",
      "attenzione",
      "Trail Making",
      "offline"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "La spesa di ADELIA",
    "descrizione": "Gioco online per la memoria di lavoro e le categorie: ascoltare o guardare la lista della spesa e poi riempire il carrello al supermercato con i simboli ADELIA. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Attenzione e memoria",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/spesa.html",
    "anteprima": "mente-in-gioco-spesa.png",
    "tag": [
      "memoria di lavoro",
      "categorie",
      "ADELIA",
      "offline"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Il mouse di ADELIA",
    "descrizione": "Gioco online per imparare il mouse e il touch: muovere, cliccare, fare il doppio clic e trascinare, con i simboli ADELIA. Per infanzia e primaria. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Primi passi al computer",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/mouse.html",
    "anteprima": "mente-in-gioco-mouse.png",
    "tag": [
      "mouse",
      "approccio al digitale",
      "infanzia",
      "offline"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "La tastiera di ADELIA",
    "descrizione": "Gioco online per trovare lettere, numeri e parole sulla tastiera, con la tastiera disegnata che si usa anche su tablet e LIM. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Primi passi al computer",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/tastiera.html",
    "anteprima": "mente-in-gioco-tastiera.png",
    "tag": [
      "tastiera",
      "approccio al digitale",
      "lettere",
      "offline"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Programma ADELIA",
    "descrizione": "Gioco online di coding: con i blocchi «avanti», «gira a sinistra» e «gira a destra» si programma il pinguino ADELIA fino al pesce, ragionando dal suo punto di vista (S e D sulle pinne, lago che può girare con lei). Con i blocchi che ripetono. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Coding",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/programma.html",
    "anteprima": "mente-in-gioco-programma.png",
    "tag": [
      "coding",
      "programmazione",
      "debug",
      "offline"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Il codice dei quadretti",
    "descrizione": "Coding unplugged dal punto di vista di ADELIA: leggere un codice (avanti, gira a sinistra, gira a destra) e colorare il percorso, o scrivere il codice di un percorso. Si gioca sullo schermo e si stampano le schede con le soluzioni.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Coding",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/codice.html",
    "anteprima": "mente-in-gioco-codice.png",
    "tag": [
      "coding unplugged",
      "schede stampabili",
      "frecce",
      "offline"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Il DNA – parte 2",
    "descrizione": "Sei schede di studio, dal foglio 6 all'11, con parole chiave evidenziate a colori: la duplicazione del DNA, dai geni alle proteine, l'RNA, trascrizione, traduzione e mutazioni, la mappa della seconda parte e le domande per il ripasso con due esercizi.",
    "categoria": "schede",
    "discipline": [
      "scienze"
    ],
    "ordine": "Il DNA",
    "formato": "pdf",
    "file": "il-dna-parte-2.pdf",
    "anteprima": "il-dna-parte-2-anteprima.png",
    "tag": [
      "metodo di studio",
      "evidenziatori",
      "mappa",
      "ripasso",
      "RNA",
      "proteine"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Grande e piccolo",
    "descrizione": "Gioco online sull'effetto Navon: una figura grande fatta di figure piccole, e si risponde guardando il grande o i piccoli, anche alternando. Con lettere, numeri o forme. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Attenzione e memoria",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/navon.html",
    "anteprima": "mente-in-gioco-navon.png",
    "tag": [
      "attenzione",
      "effetto Navon",
      "flessibilità",
      "offline"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Il ritmo di ADELIA",
    "descrizione": "Gioco online di memoria di ritmi: ADELIA suona un ritmo sul tamburo e sul campanello, poi lo si rifà uguale. Si scelgono colpi, velocità, precisione e se vedere il ritmo disegnato. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Attenzione e memoria",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/ritmi.html",
    "anteprima": "mente-in-gioco-ritmi.png",
    "tag": [
      "memoria uditiva",
      "ritmo",
      "ascolto",
      "offline"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Doppio clic",
    "descrizione": "Gioco online per imparare il doppio clic: due clic veloci sull'uovo e nasce un piccolo ADELIA, con dieci livelli di difficoltà. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Primi passi al computer",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/doppio.html",
    "anteprima": "mente-in-gioco-doppio.png",
    "tag": [
      "mouse",
      "doppio clic",
      "approccio al digitale",
      "offline"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Il clic destro",
    "descrizione": "Gioco online per imparare il tasto destro del mouse e il menu contestuale: si apre il menu sull'oggetto giusto e si sceglie l'azione. Funziona anche su tablet. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Primi passi al computer",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/destro.html",
    "anteprima": "mente-in-gioco-destro.png",
    "tag": [
      "mouse",
      "tasto destro",
      "menu",
      "offline"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Prendi tutti",
    "descrizione": "Gioco online per imparare a selezionare più cose insieme, con il rettangolo di selezione e con Ctrl + clic, come si fa con i file. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Primi passi al computer",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/seleziona.html",
    "anteprima": "mente-in-gioco-seleziona.png",
    "tag": [
      "mouse",
      "selezione",
      "Ctrl",
      "offline"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "La scrivania di ADELIA",
    "descrizione": "Un PC simulato che funziona come quello vero: cartelle dentro cartelle, finestre, trascinare i file, copia, taglia e incolla, cambiare nome, il cestino con Ripristina, documenti di testo da scrivere e salvare, scorciatoie da tastiera. Con le missioni o in esplorazione libera. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Primi passi al computer",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/scrivania.html",
    "anteprima": "mente-in-gioco-scrivania.png",
    "tag": [
      "computer",
      "finestre",
      "cartelle",
      "offline"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "I tasti speciali",
    "descrizione": "Gioco online per imparare i tasti Invio, Spazio, Cancella, le frecce e Maiuscolo, con piccole prove su un quaderno con il cursore. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Primi passi al computer",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/tasti.html",
    "anteprima": "mente-in-gioco-tasti.png",
    "tag": [
      "tastiera",
      "tasti speciali",
      "cursore",
      "offline"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Copia e incolla",
    "descrizione": "Gioco online per imparare a selezionare, copiare, tagliare e incollare, con il menu del tasto destro o con Ctrl+C e Ctrl+V. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Primi passi al computer",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/copia.html",
    "anteprima": "mente-in-gioco-copia.png",
    "tag": [
      "copia e incolla",
      "appunti",
      "Ctrl+C",
      "offline"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Il sudoku di ADELIA",
    "descrizione": "Gioco online di sudoku con i simboli: in ogni riga, colonna e riquadro ogni simbolo una volta sola. Animali, frutta, forme o numeri, griglie 4×4, 6×6 e 9×9, avviso degli errori e aiuto. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Logica e numeri",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/sudoku.html",
    "anteprima": "mente-in-gioco-sudoku.png",
    "tag": [
      "logica",
      "sudoku",
      "ragionamento",
      "offline"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Continua la serie",
    "descrizione": "Gioco online sulle regolarità: si guarda una fila di carte che si ripete (mela, mela, banana…) e si sceglie quella che manca. Quattro livelli, con frutta, animali, forme o colori. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Logica e numeri",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/serie.html",
    "anteprima": "mente-in-gioco-serie.png",
    "tag": [
      "logica",
      "sequenze",
      "pattern",
      "offline"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Dove si trova ADELIA?",
    "descrizione": "Gioco online sui concetti spaziali con i simboli: ADELIA è sopra, sotto, dentro, dietro, vicino… Si sceglie la parola giusta per la scena o la scena giusta per la parola. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "italiano",
      "geografia"
    ],
    "ordine": "Lettura e linguaggio",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/dove.html",
    "anteprima": "mente-in-gioco-dove.png",
    "tag": [
      "concetti spaziali",
      "CAA",
      "linguaggio",
      "offline"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Le parti del computer",
    "descrizione": "Gioco per la scuola dell'infanzia: una scrivania con un computer fisso; toccando le parti ADELIA dice il nome e a che cosa servono, poi si gioca a trovarle («Dov'è il mouse?»). Con la voce e la CAA. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "tecnologia"
    ],
    "ordine": "Il computer all'infanzia",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/parti.html",
    "anteprima": "mente-in-gioco-parti.png",
    "tag": [
      "infanzia",
      "computer",
      "propedeutica digitale",
      "CAA"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Fisso, portatile o tablet?",
    "descrizione": "Gioco per la scuola dell'infanzia: si mette ogni oggetto nella casetta giusta (computer fisso, portatile, tablet, telefono o «non è un computer») e ADELIA spiega come si riconoscono. Con la voce. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "tecnologia"
    ],
    "ordine": "Il computer all'infanzia",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/dispositivi.html",
    "anteprima": "mente-in-gioco-dispositivi.png",
    "tag": [
      "infanzia",
      "computer",
      "propedeutica digitale"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Che cosa serve per…?",
    "descrizione": "Gioco per la scuola dell'infanzia: «Per scrivere le lettere, che cosa uso?» Si tocca la parte del computer giusta (tastiera, mouse, schermo, casse, cuffie, stampante, microfono, telecamera). Con la voce e la CAA. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "tecnologia"
    ],
    "ordine": "Il computer all'infanzia",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/serve.html",
    "anteprima": "mente-in-gioco-serve.png",
    "tag": [
      "infanzia",
      "computer",
      "propedeutica digitale",
      "CAA"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Le regole del computer",
    "descrizione": "Gioco per la scuola dell'infanzia: piccole scene con le figure («Mangio la merenda sopra la tastiera», «Prima mi lavo le mani»); va bene o non va bene? ADELIA spiega il perché. Con la voce e la CAA. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "tecnologia"
    ],
    "ordine": "Il computer all'infanzia",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/regole.html",
    "anteprima": "mente-in-gioco-regole.png",
    "tag": [
      "infanzia",
      "computer",
      "educazione civica digitale",
      "CAA"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Accendi e spegni",
    "descrizione": "Gioco per la scuola dell'infanzia: trovare il pulsante di accensione su computer fisso, portatile, tablet e telefono, aspettare che si accenda e poi spegnere. Con la voce. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "tecnologia"
    ],
    "ordine": "Il computer all'infanzia",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/accendi.html",
    "anteprima": "mente-in-gioco-accendi.png",
    "tag": [
      "infanzia",
      "computer",
      "propedeutica digitale"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Componi il computer",
    "descrizione": "Gioco per la scuola dell'infanzia: si mette ogni parte del computer sulla sua ombra (con un tocco o trascinando) e alla fine lo si accende. Con la voce. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "tecnologia"
    ],
    "ordine": "Il computer all'infanzia",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/componi.html",
    "anteprima": "mente-in-gioco-componi.png",
    "tag": [
      "infanzia",
      "computer",
      "propedeutica digitale"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Il mouse magico",
    "descrizione": "Gioco per la scuola dell'infanzia: tre giochi in fila per i primi passi con il mouse; la torcia (muovere), le bolle (un clic), il colore magico (tenere premuto e muovere). Funziona anche con il dito. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "tecnologia"
    ],
    "ordine": "Il computer all'infanzia",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/mousemagico.html",
    "anteprima": "mente-in-gioco-mousemagico.png",
    "tag": [
      "infanzia",
      "mouse",
      "propedeutica digitale"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "I tasti giganti",
    "descrizione": "Gioco per la scuola dell'infanzia: una tastiera enorme in stampato maiuscolo per trovare le lettere, scrivere il proprio nome e scoprire spazio, Invio e Cancella. Funziona anche con la tastiera vera. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "tecnologia"
    ],
    "ordine": "Il computer all'infanzia",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/tastigiganti.html",
    "anteprima": "mente-in-gioco-tastigiganti.png",
    "tag": [
      "infanzia",
      "tastiera",
      "lettere",
      "propedeutica digitale"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Schede da stampare: il computer",
    "descrizione": "Schede A4 per la scuola dell'infanzia: le parti del computer da colorare, il memory dei computer, unisci con una linea, la tastiera di carta. Con i simboli ADELIA e le parole in stampato maiuscolo.",
    "categoria": "giochi",
    "discipline": [
      "tecnologia"
    ],
    "ordine": "Il computer all'infanzia",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/schede.html",
    "anteprima": "mente-in-gioco-schede.png",
    "tag": [
      "infanzia",
      "computer",
      "schede",
      "stampabile"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Il browser di ADELIA",
    "descrizione": "Gioco per la scuola primaria: un browser finto e sicuro con siti inventati, per imparare a cliccare i collegamenti, scrivere un indirizzo, usare le frecce, i preferiti e le schede, cercare una parola e riconoscere pubblicità e finestre «HAI VINTO!». Con missioni o esplorazione libera, voce e simboli CAA. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "tecnologia"
    ],
    "ordine": "Internet e sicurezza",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/browser.html",
    "anteprima": "mente-in-gioco-browser.png",
    "tag": [
      "primaria",
      "internet",
      "browser",
      "sicurezza in rete",
      "propedeutica digitale"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "La posta di ADELIA",
    "descrizione": "Gioco per la scuola primaria: una casella di posta elettronica finta e sicura per imparare ad aprire messaggi e allegati, rispondere, scrivere con l'indirizzo e l'oggetto giusti, allegare un file, usare cestino e Inviati e riconoscere i messaggi-trucco da segnalare come spam. Con missioni o esplorazione libera, voce e simboli CAA. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "tecnologia"
    ],
    "ordine": "Internet e sicurezza",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/posta.html",
    "anteprima": "mente-in-gioco-posta.png",
    "tag": [
      "primaria",
      "posta elettronica",
      "email",
      "sicurezza in rete",
      "propedeutica digitale"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Il quaderno di ADELIA",
    "descrizione": "Gioco per la scuola primaria: scrivere al computer come in un programma di videoscrittura. Maiuscole con Shift (o tutto in stampato maiuscolo con Bloc Maiusc), punto, accenti, apostrofo, andare a capo, correggere un errore, grassetto, colori e titolo al centro. Il gioco spiega che cosa manca. Con voce e simboli CAA. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "tecnologia"
    ],
    "ordine": "Primi passi al computer",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/quaderno.html",
    "anteprima": "mente-in-gioco-quaderno.png",
    "tag": [
      "primaria",
      "videoscrittura",
      "tastiera",
      "scrittura",
      "propedeutica digitale"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "La password di ADELIA",
    "descrizione": "Gioco per la scuola primaria sulla password: riconoscere una password forte o debole, inventarne una forte (tre parole a caso, un numero e un simbolo) con il misuratore, capire a chi si può dire e a chi no, ed entrare nel diario segreto con la password inventata. Con voce e simboli CAA. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "tecnologia"
    ],
    "ordine": "Internet e sicurezza",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/password.html",
    "anteprima": "mente-in-gioco-password.png",
    "tag": [
      "primaria",
      "password",
      "sicurezza in rete",
      "cittadinanza digitale"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Salva con nome",
    "descrizione": "Gioco per la scuola primaria: la finestra «Salva con nome» e «Apri» di un programma. Scegliere la cartella, anche dentro altre cartelle, dare il nome al file, creare una cartella nuova, ritrovare un file, usare «Salva» dopo la prima volta e leggere il messaggio «Il file esiste già». Con voce e simboli CAA. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "tecnologia"
    ],
    "ordine": "Primi passi al computer",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/salva.html",
    "anteprima": "mente-in-gioco-salva.png",
    "tag": [
      "primaria",
      "file",
      "cartelle",
      "salvare",
      "propedeutica digitale"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Il tablet di ADELIA",
    "descrizione": "Gioco per la primaria (anche infanzia) sui gesti del tablet: toccare, scorrere le pagine e le foto, allargare due dita per ingrandire, tenere premuto per togliere un'app, tirare giù le notifiche, tornare alla Home. Con le dita su un tablet vero o con il mouse. Con voce e simboli CAA. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "tecnologia"
    ],
    "ordine": "Primi passi al computer",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/tablet.html",
    "anteprima": "mente-in-gioco-tablet.png",
    "tag": [
      "primaria",
      "infanzia",
      "tablet",
      "gesti",
      "touch",
      "propedeutica digitale"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "L'alfabeto braille",
    "descrizione": "Gioco sull'alfabeto braille italiano a 6 punti: esplorare la cella e i gruppi di lettere, riconoscere la lettera, comporla accendendo i punti, leggere una parola. Lettere da A a J, tutto l'alfabeto, le accentate italiane, oppure i numeri con il segno di numero e la punteggiatura. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "tecnologia",
      "italiano"
    ],
    "ordine": "Braille",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/braille.html",
    "anteprima": "mente-in-gioco-braille.png",
    "tag": [
      "braille",
      "inclusione",
      "disabilità visiva",
      "alfabeto",
      "numeri",
      "primaria"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "La dattilobraille",
    "descrizione": "Scrivere in nero e vedere il braille, oppure scrivere in braille con i tasti F D S J K L premuti insieme, come sulla Perkins, e vedere il nero. Missioni con parole da scrivere, tasti grandi per il tablet, stampa del braille come disegno. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "tecnologia",
      "italiano"
    ],
    "ordine": "Braille",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/dattilo.html",
    "anteprima": "mente-in-gioco-dattilo.png",
    "tag": [
      "braille",
      "dattilobraille",
      "Perkins",
      "inclusione",
      "disabilità visiva",
      "primaria"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Braille da stampare",
    "descrizione": "Schede A4 da stampare: l'alfabeto braille italiano con lettere accentate e segni, il cartellino con il nome di ogni bambino in braille, la versione da toccare con i cerchi su cui incollare i pallini, e una scheda per leggere parole in braille con le soluzioni.",
    "categoria": "giochi",
    "discipline": [
      "tecnologia",
      "italiano"
    ],
    "ordine": "Braille",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/braillestampa.html",
    "anteprima": "mente-in-gioco-braillestampa.png",
    "tag": [
      "braille",
      "schede da stampare",
      "inclusione",
      "disabilità visiva",
      "primaria"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Attenti ai trucchi",
    "descrizione": "Gioco per la scuola primaria: sedici scene realistiche (siti con l'indirizzo quasi uguale, pubblicità che spaventano, sconosciuti in chat, notizie false, app che chiedono troppi permessi, videochiamate da numeri sconosciuti, ma anche messaggi veri) in cui scegliere «Mi fido», «Non mi fido» o «Chiedo a un adulto» e poi trovare l'indizio del trucco. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "tecnologia",
      "italiano"
    ],
    "ordine": "Internet e sicurezza",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/trucchi.html",
    "anteprima": "mente-in-gioco-trucchi.png",
    "tag": [
      "primaria",
      "sicurezza in rete",
      "cittadinanza digitale",
      "fake news",
      "truffe online"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "La fotocamera di ADELIA",
    "descrizione": "Gioco per la scuola primaria: un telefono finto con la fotocamera per inquadrare, scattare, usare lo zoom, fare un selfie, registrare un video e usare la galleria. Con il rispetto: chiedere il permesso prima di fotografare un compagno e prima di condividere una foto con la sua faccia. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "tecnologia",
      "italiano"
    ],
    "ordine": "Primi passi al computer",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/fotocamera.html",
    "anteprima": "mente-in-gioco-fotocamera.png",
    "tag": [
      "primaria",
      "fotocamera",
      "privacy",
      "cittadinanza digitale",
      "propedeutica digitale"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Le impostazioni",
    "descrizione": "Gioco per la scuola primaria: le impostazioni del telefono a partire da situazioni concrete. Volume e cuffie, Non disturbare, Wi‑Fi con la rete giusta (e non quella aperta che non si conosce), modalità aereo, risparmio energetico, luminosità, grandezza del testo, sfondo. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "tecnologia",
      "italiano"
    ],
    "ordine": "Primi passi al computer",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/impostazioni.html",
    "anteprima": "mente-in-gioco-impostazioni.png",
    "tag": [
      "primaria",
      "impostazioni",
      "wi-fi",
      "propedeutica digitale"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Memory braille",
    "descrizione": "Memory per la scuola primaria: carte coperte con celle braille e lettere, da girare due alla volta per trovare le coppie. Da 3 a 12 coppie, con le lettere da A a J, tutto l'alfabeto, vocali e accentate oppure i numeri. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "tecnologia",
      "italiano"
    ],
    "ordine": "Braille",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/memorybraille.html",
    "anteprima": "mente-in-gioco-memorybraille.png",
    "tag": [
      "braille",
      "inclusione",
      "disabilità visiva",
      "memoria",
      "primaria"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "IA o persona?",
    "descrizione": "Gioco per la scuola primaria sull'intelligenza artificiale: un chatbot finto che a volte sbaglia con sicurezza, situazioni su come usare l'IA in modo onesto, come scrivere una richiesta chiara e quali dati non dare mai. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "tecnologia",
      "educazione civica"
    ],
    "ordine": "Internet e sicurezza",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/ia.html",
    "anteprima": "mente-in-gioco-ia.png",
    "tag": [
      "primaria",
      "intelligenza artificiale",
      "cittadinanza digitale",
      "pensiero critico",
      "privacy"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Cerca bene",
    "descrizione": "Gioco per la scuola primaria sulla ricerca in internet, con un motore di ricerca finto: scegliere le parole chiave, saltare pubblicità, titoli acchiappa-clic e opinioni a caso, aprire il sito affidabile e trovare la risposta leggendo la pagina. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "tecnologia",
      "italiano"
    ],
    "ordine": "Internet e sicurezza",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/cerca.html",
    "anteprima": "mente-in-gioco-cerca.png",
    "tag": [
      "primaria",
      "ricerca in rete",
      "fonti affidabili",
      "cittadinanza digitale",
      "comprensione del testo"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Posso usarla?",
    "descrizione": "Gioco per la scuola primaria sul diritto d'autore: quattordici situazioni concrete (disegni propri, foto per la ricerca, canzoni nei video, licenze Creative Commons, citazioni, siti pirata, loghi) in cui scegliere se si può usare, se si può scrivendo la fonte o se serve il permesso. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "tecnologia",
      "educazione civica"
    ],
    "ordine": "Internet e sicurezza",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/posso.html",
    "anteprima": "mente-in-gioco-posso.png",
    "tag": [
      "primaria",
      "diritto d'autore",
      "Creative Commons",
      "cittadinanza digitale",
      "fonti"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Che cosa fai se…",
    "descrizione": "Gioco per la scuola primaria sul cyberbullismo e le situazioni difficili online: offese nei gruppi, foto girate, sconosciuti, profili falsi, sfide pericolose. Per ognuna si sceglie che cosa fare: non rispondere con cattiveria, salvare le prove, chiedere aiuto a un adulto. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "tecnologia",
      "educazione civica"
    ],
    "ordine": "Internet e sicurezza",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/cosafai.html",
    "anteprima": "mente-in-gioco-cosafai.png",
    "tag": [
      "primaria",
      "cyberbullismo",
      "cittadinanza digitale",
      "educazione emotiva",
      "sicurezza in rete"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Sillabe e suoni",
    "descrizione": "Gioco di consapevolezza fonologica con i simboli ADELIA e la voce: battere le sillabe, trovare la parola che comincia allo stesso modo, la rima, comporre e dividere le parole in sillabe. Tre livelli: infanzia (senza leggere), primaria 1ª–2ª e 3ª–5ª. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "italiano"
    ],
    "ordine": "Lettura e linguaggio",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/sillabe.html",
    "anteprima": "mente-in-gioco-sillabe.png",
    "tag": [
      "infanzia",
      "primaria",
      "sillabe",
      "rime",
      "consapevolezza fonologica",
      "CAA"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Ortografia difficile",
    "descrizione": "Gioco per la primaria sulle difficoltà ortografiche: completare la parola guardando il simbolo e ascoltandola (C/CH, G/GH, GN, GLI, SC, QU/CU/CQU, doppie, H del verbo avere, È/E e accento), con la regola spiegata a ogni errore. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "italiano"
    ],
    "ordine": "Lettura e linguaggio",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/ortografia.html",
    "anteprima": "mente-in-gioco-ortografia.png",
    "tag": [
      "primaria",
      "ortografia",
      "dettato",
      "DSA",
      "italiano"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Grammatica a colori",
    "descrizione": "Gioco di grammatica con i colori e le forme Montessori e i simboli ADELIA: uno o tanti, l'articolo giusto, la frase da mettere in ordine, riconoscere articolo, nome, aggettivo e verbo. Livelli per infanzia e primaria. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "italiano"
    ],
    "ordine": "Lettura e linguaggio",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/grammatica.html",
    "anteprima": "mente-in-gioco-grammatica.png",
    "tag": [
      "infanzia",
      "primaria",
      "grammatica",
      "Montessori",
      "CAA"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Parole per chi arriva",
    "descrizione": "Gioco di italiano L2 per alunni NAI: le prime parole della scuola e della vita di tutti i giorni con simbolo ADELIA e voce, da scoprire, ascoltare, leggere e scrivere. Undici temi, dalle cose della scuola alle frasi per chiedere aiuto. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "italiano"
    ],
    "ordine": "Lettura e linguaggio",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/paroleL2.html",
    "anteprima": "mente-in-gioco-paroleL2.png",
    "tag": [
      "NAI",
      "italiano L2",
      "intercultura",
      "CAA",
      "lessico"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Semaforo: aspetta e vai",
    "descrizione": "Gioco sull'inibizione per infanzia e primaria: si tocca col verde e si aspetta col rosso, anche con lo stop all'ultimo momento che si adatta a chi gioca. Velocità regolabile e risultati con partenze col rosso, verdi persi e tempo medio. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "educazione civica"
    ],
    "ordine": "Funzioni esecutive",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/semaforo.html",
    "anteprima": "mente-in-gioco-semaforo.png",
    "tag": [
      "funzioni esecutive",
      "inibizione",
      "attenzione",
      "infanzia",
      "primaria"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Prepara lo zaino",
    "descrizione": "Gioco di pianificazione e organizzazione per la primaria: leggere l'orario del giorno o della settimana e mettere nello zaino solo quello che serve, con il controllo di che cosa manca o è di troppo. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "educazione civica"
    ],
    "ordine": "Funzioni esecutive",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/zaino.html",
    "anteprima": "mente-in-gioco-zaino.png",
    "tag": [
      "funzioni esecutive",
      "pianificazione",
      "autonomia",
      "primaria",
      "orario"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Prima, poi, infine",
    "descrizione": "Dodici routine con i simboli ADELIA da mettere in ordine e raccontare con prima, poi, dopo, infine: lavarsi le mani e i denti, la mattina, la merenda, la palestra e altre. Per l'infanzia solo immagini e voce. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "italiano"
    ],
    "ordine": "Funzioni esecutive",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/primapoi.html",
    "anteprima": "mente-in-gioco-primapoi.png",
    "tag": [
      "funzioni esecutive",
      "sequenze",
      "routine",
      "CAA",
      "infanzia",
      "primaria"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Il piano della giornata",
    "descrizione": "Gioco sulla gestione del tempo per la primaria: organizzare il pomeriggio a mezz'ore con un impegno fisso, le durate delle attività e le regole di casa. Tre livelli. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "matematica",
      "educazione civica"
    ],
    "ordine": "Funzioni esecutive",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/piano.html",
    "anteprima": "mente-in-gioco-piano.png",
    "tag": [
      "funzioni esecutive",
      "pianificazione",
      "orologio",
      "tempo",
      "primaria"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Due cose insieme",
    "descrizione": "Gioco di doppio compito per la primaria: toccare la figura giusta mentre si contano le campanelle che suonano nell'angolo. Allena attenzione divisa e memoria di lavoro. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "educazione civica"
    ],
    "ordine": "Attenzione e memoria",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/duecose.html",
    "anteprima": "mente-in-gioco-duecose.png",
    "tag": [
      "attenzione divisa",
      "memoria di lavoro",
      "funzioni esecutive",
      "primaria"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Trova l'intruso che cambia",
    "descrizione": "Gioco sulla flessibilità cognitiva: nello stesso gruppo di figure l'intruso cambia se si guarda il colore, la forma o la grandezza. Nel livello difficile si trovano tutti gli intrusi e si spiega perché. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Funzioni esecutive",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/intruso.html",
    "anteprima": "mente-in-gioco-intruso.png",
    "tag": [
      "funzioni esecutive",
      "flessibilità",
      "classificazione",
      "infanzia",
      "primaria"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Il mio piano d'azione",
    "descrizione": "Gioco di metacognizione per la primaria: scegliere una strategia e prevedere il risultato, cercare le figure nella griglia, confrontare previsione e risultato e decidere se cambiare strategia. Riepilogo finale di tutti i giri. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "educazione civica"
    ],
    "ordine": "Funzioni esecutive",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/strategia.html",
    "anteprima": "mente-in-gioco-strategia.png",
    "tag": [
      "metacognizione",
      "autoregolazione",
      "funzioni esecutive",
      "primaria"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Emozioni e stop",
    "descrizione": "Gioco sulla regolazione emotiva per infanzia e primaria: situazioni di scuola, che cosa si prova, quanto è forte e che cosa si può fare per stare meglio, con il respiro guidato con ADELIA. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "educazione civica"
    ],
    "ordine": "Funzioni esecutive",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/emozioni.html",
    "anteprima": "mente-in-gioco-emozioni.png",
    "tag": [
      "emozioni",
      "regolazione emotiva",
      "funzioni esecutive",
      "CAA",
      "infanzia",
      "primaria"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Contare",
    "descrizione": "Gioco di matematica per infanzia e prima primaria: contare toccando le figure, scegliere quanti sono, dove ce ne sono di più o di meno, mettere nel cestino tante figure quante dice il numero. Fino a 5, 10 o 20. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Logica e numeri",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/conta.html",
    "anteprima": "mente-in-gioco-conta.png",
    "tag": [
      "infanzia",
      "primaria",
      "numeri",
      "contare",
      "corrispondenza"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "La linea dei numeri",
    "descrizione": "Gioco di matematica per la primaria: posizionare i numeri sulla linea da 0 a 10, 20 o 100, seguire i salti in avanti e indietro (addizione e sottrazione) e trovare il numero nascosto. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Logica e numeri",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/linea.html",
    "anteprima": "mente-in-gioco-linea.png",
    "tag": [
      "primaria",
      "linea dei numeri",
      "addizione",
      "sottrazione",
      "stima"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Decine e unità",
    "descrizione": "Gioco sul valore posizionale con i blocchi base dieci: leggere il numero, costruirlo con decine e unità (e centinaia) e fare il cambio di 10 unità in una decina. Fino a 20, 99 o 999. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Logica e numeri",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/decine.html",
    "anteprima": "mente-in-gioco-decine.png",
    "tag": [
      "primaria",
      "valore posizionale",
      "decine",
      "unità",
      "cambio"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Tabelline",
    "descrizione": "Gioco per allenare le tabelline con gli schieramenti: scegliere o scrivere il risultato, completare la tabellina in fila. Senza cronometro, con la tabellina contata a salti quando si sbaglia. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Logica e numeri",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/tabelline.html",
    "anteprima": "mente-in-gioco-tabelline.png",
    "tag": [
      "primaria",
      "tabelline",
      "moltiplicazione",
      "schieramenti"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Guida il robot",
    "descrizione": "Gioco di coding per infanzia e primaria: guidare un robot sulla griglia con le frecce, scrivere il programma, usare le ripetizioni con pochi blocchi e trovare l'errore in un programma già scritto. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "tecnologia"
    ],
    "ordine": "Coding",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/robot.html",
    "anteprima": "mente-in-gioco-robot.png",
    "tag": [
      "coding",
      "robotica",
      "pensiero computazionale",
      "debug",
      "infanzia",
      "primaria"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Storie in CAA",
    "descrizione": "Otto brevi storie con i simboli ADELIA sopra le parole, da leggere una frase alla volta anche con la voce, con domande di comprensione a risposta per immagini. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "italiano"
    ],
    "ordine": "Lettura e linguaggio",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/storie.html",
    "anteprima": "mente-in-gioco-storie.png",
    "tag": [
      "CAA",
      "storie in simboli",
      "comprensione",
      "lettura",
      "NAI",
      "infanzia",
      "primaria"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Numero e quantità",
    "descrizione": "Gioco di matematica per infanzia, prima e seconda primaria e recupero: lo stesso numero come cifra, parola, pallini del dado, dita, cornice del 10 e figure. Si abbinano le forme o si riconosce una quantità a colpo d'occhio. Fino a 5, 10 o 20. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Logica e numeri",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/quantita.html",
    "anteprima": "mente-in-gioco-quantita.png",
    "tag": [
      "infanzia",
      "primaria",
      "numero e quantità",
      "subitizing",
      "cornice del 10",
      "recupero"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Amici del 10 e scomposizioni",
    "descrizione": "Gioco di matematica sulle scomposizioni: la casetta dei numeri, la cornice del 10 da completare e le coppie che fanno 5, 10, 20 o 100. Risposte da scegliere o da scrivere; all'infanzia con i pallini. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Logica e numeri",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/amici.html",
    "anteprima": "mente-in-gioco-amici.png",
    "tag": [
      "infanzia",
      "primaria",
      "amici del 10",
      "scomposizioni",
      "cornice del 10",
      "recupero"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Fatti numerici",
    "descrizione": "Gioco per imparare i fatti numerici: più 1 e meno 1, doppi, quasi doppi, amici del 10, passaggio del 10, sottrazioni, più 10 e meno 10. Ogni fatto ha il suo trucco con la cornice del 10, i fatti sbagliati tornano e la mappa mostra quelli sicuri. Senza cronometro. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Logica e numeri",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/fatti.html",
    "anteprima": "mente-in-gioco-fatti.png",
    "tag": [
      "primaria",
      "fatti numerici",
      "calcolo mentale",
      "doppi",
      "passaggio del 10",
      "recupero"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Confronto e ordine",
    "descrizione": "Gioco di matematica per infanzia e primaria: maggiore, minore e uguale con i simboli, prima, dopo e tra, mettere in fila i numeri e stimare a occhio. All'infanzia con i gruppi di figure; fino a 20, 100 o 1000. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Logica e numeri",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/confronto.html",
    "anteprima": "mente-in-gioco-confronto.png",
    "tag": [
      "infanzia",
      "primaria",
      "confronto",
      "ordinamento",
      "stima",
      "maggiore minore",
      "recupero"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Problemi in figura",
    "descrizione": "Problemi con le quattro operazioni risolti un passo alla volta: toccare nel testo i dati che servono (anche con un dato in più), scegliere l'operazione, fare il calcolo e scegliere la frase di risposta. Testo da riascoltare e disegno con le figure. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Logica e numeri",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/problemi.html",
    "anteprima": "mente-in-gioco-problemi.png",
    "tag": [
      "primaria",
      "problemi",
      "comprensione del testo",
      "quattro operazioni",
      "recupero"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "In colonna",
    "descrizione": "Addizioni e sottrazioni in colonna a due e tre cifre, guidate passo per passo: si parte dalle unità, si scrive il riporto e si chiede il prestito toccando la cifra a sinistra. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Logica e numeri",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/colonna.html",
    "anteprima": "mente-in-gioco-colonna.png",
    "tag": [
      "primaria",
      "calcolo in colonna",
      "riporto",
      "prestito",
      "recupero"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Che ore sono?",
    "descrizione": "Gioco sull'orologio a lancette: leggere l'ora, spostare le lancette, le ore della giornata e quanto tempo passa. Dalle ore intere ai minuti, anche con le ore del pomeriggio. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Vita quotidiana",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/orologio.html",
    "anteprima": "mente-in-gioco-orologio.png",
    "tag": [
      "primaria",
      "orologio",
      "tempo",
      "autonomia",
      "recupero"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Gli euro di ADELIA",
    "descrizione": "Gioco sugli euro: riconoscere monete e banconote, contare i soldi, pagare il giusto e calcolare il resto. Euro interi fino a 10 o 50, centesimi, fino a 100 euro. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "matematica",
      "educazione civica"
    ],
    "ordine": "Vita quotidiana",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/euro.html",
    "anteprima": "mente-in-gioco-euro.png",
    "tag": [
      "primaria",
      "euro",
      "soldi",
      "autonomia",
      "resto",
      "recupero"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Il dettato di ADELIA",
    "descrizione": "Dettato di parole con la voce e il simbolo ADELIA: si scrive mettendo in ordine le lettere o con la tastiera. Parole facili, lunghe o con i suoni difficili; dopo un errore compaiono le sillabe. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "italiano"
    ],
    "ordine": "Lettura e linguaggio",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/dettato.html",
    "anteprima": "mente-in-gioco-dettato.png",
    "tag": [
      "primaria",
      "dettato",
      "scrittura",
      "ortografia",
      "CAA",
      "DSA"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Leggi e trova",
    "descrizione": "Gioco di lettura per capire: si legge una parola o una frase e si sceglie la figura giusta tra tre che cambiano un solo dettaglio (il numero, la cosa, il non). Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "italiano"
    ],
    "ordine": "Lettura e linguaggio",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/frasi.html",
    "anteprima": "mente-in-gioco-frasi.png",
    "tag": [
      "infanzia",
      "primaria",
      "comprensione",
      "lettura",
      "CAA",
      "NAI"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Le forme",
    "descrizione": "Gioco di geometria: riconoscere le forme anche girate e di grandezze diverse, trovarle tutte in mezzo alle altre, contare lati e angoli. Dalle quattro forme di base fino a pentagono ed esagono. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Forme e spazio",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/forme.html",
    "anteprima": "mente-in-gioco-forme.png",
    "tag": [
      "infanzia",
      "primaria",
      "geometria",
      "forme",
      "figure piane"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Simmetria",
    "descrizione": "Gioco di geometria: completare un disegno su una griglia dall'altra parte dell'asse di simmetria, verticale o orizzontale, con uno o più colori. Griglie da 4×4 a 10×10. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "matematica",
      "arte e immagine"
    ],
    "ordine": "Forme e spazio",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/simmetria.html",
    "anteprima": "mente-in-gioco-simmetria.png",
    "tag": [
      "primaria",
      "geometria",
      "simmetria",
      "reticolo"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Errori fonologici: schede",
    "descrizione": "Generatore di schede A4 con i simboli ADELIA sugli errori fonologici: le lettere dal suono simile che si scambiano (P/B, T/D, F/V, C/G, S/Z, M/N, L/R, E/I, O/U), scrivere la lettera che manca, cerchiare la parola giusta, ascoltare e scegliere, scrivere il nome; lettere in disordine e mancanti. Con le soluzioni.",
    "categoria": "giochi",
    "discipline": [
      "italiano"
    ],
    "ordine": "Da stampare",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/fonologia.html",
    "anteprima": "mente-in-gioco-fonologia.png",
    "tag": [
      "schede da stampare",
      "errori fonologici",
      "disortografia",
      "DSA",
      "ortografia",
      "primaria"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Errori non fonologici: schede",
    "descrizione": "Generatore di schede A4 sugli errori non fonologici: doppie, accento, H del verbo avere, apostrofo con l'articolo, parole unite o separate e frasi da dividere. Con le soluzioni.",
    "categoria": "giochi",
    "discipline": [
      "italiano"
    ],
    "ordine": "Da stampare",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/nonfono.html",
    "anteprima": "mente-in-gioco-nonfono.png",
    "tag": [
      "schede da stampare",
      "errori non fonologici",
      "doppie",
      "accento",
      "disortografia",
      "DSA",
      "primaria"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Sillabe complesse: schede",
    "descrizione": "Generatore di schede A4 con i simboli ADELIA sulle sillabe complesse: GN e GLI, C e G dure e dolci, SC e SCI, QU e CU. Lettere da scrivere, parola giusta da cerchiare, ascolto, scrittura; con soluzioni e regole.",
    "categoria": "giochi",
    "discipline": [
      "italiano"
    ],
    "ordine": "Da stampare",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/complesse.html",
    "anteprima": "mente-in-gioco-complesse.png",
    "tag": [
      "schede da stampare",
      "sillabe complesse",
      "digrammi",
      "trigrammi",
      "ortografia",
      "DSA",
      "primaria"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Strumenti compensativi",
    "descrizione": "Tabelle A4 da stampare e tenere sul banco, da indicare nel PDP: alfabetiere con i simboli, quattro caratteri, suoni difficili, regole ortografiche, tavola pitagorica, tabella del 100 e linea dei numeri, valore delle cifre, misure, euro, giorni, mesi e stagioni.",
    "categoria": "giochi",
    "discipline": [
      "italiano",
      "matematica"
    ],
    "ordine": "Da stampare",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/strumenti.html",
    "anteprima": "mente-in-gioco-strumenti.png",
    "tag": [
      "strumenti compensativi",
      "DSA",
      "PDP",
      "tabelle",
      "alfabetiere",
      "tavola pitagorica",
      "primaria"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Metafonologia: schede",
    "descrizione": "Schede A4 di metafonologia con i disegni ADELIA, senza bisogno di leggere: contare le sillabe, sillaba iniziale, rime da cerchiare e collegare, primo suono. Con le soluzioni.",
    "categoria": "giochi",
    "discipline": [
      "italiano"
    ],
    "ordine": "Da stampare",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/metaschede.html",
    "anteprima": "mente-in-gioco-metaschede.png",
    "tag": [
      "metafonologia",
      "consapevolezza fonologica",
      "infanzia",
      "prima primaria",
      "rime",
      "sillabe"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Matematica da stampare",
    "descrizione": "Generatore di schede A4 di matematica: casette dei numeri, calcoli veloci, operazioni in colonna, problemi, orologio ed euro, entro 10, 20, 100 o 1000, con le soluzioni.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Da stampare",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/matschede.html",
    "anteprima": "mente-in-gioco-matschede.png",
    "tag": [
      "schede da stampare",
      "calcolo",
      "colonna",
      "problemi",
      "orologio",
      "euro",
      "primaria"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Capire il testo",
    "descrizione": "Venti brevi testi su tre livelli (racconti, storia, scienze, geografia) con domande di comprensione (chi, che cosa, dove, quando, perché, vero o falso); dopo un errore si evidenzia la frase dove cercare. Ogni testo si stampa come scheda con le soluzioni. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "italiano"
    ],
    "ordine": "Lettura e linguaggio",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/comprensione.html",
    "anteprima": "mente-in-gioco-comprensione.png",
    "tag": [
      "comprensione del testo",
      "lettura",
      "primaria",
      "DSA",
      "CAA"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Schede per la classe",
    "descrizione": "Generatore di schede A4 con i simboli ADELIA: tessere delle sillabe da ritagliare, routine da appendere, carte e termometro delle emozioni, orario con le materie da incollare, lista dello zaino e tavola pitagorica da completare.",
    "categoria": "giochi",
    "discipline": [
      "italiano",
      "matematica",
      "educazione civica"
    ],
    "ordine": "Da stampare",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/schedeclasse.html",
    "anteprima": "mente-in-gioco-schedeclasse.png",
    "tag": [
      "schede da stampare",
      "CAA",
      "routine",
      "emozioni",
      "sillabe"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Guida per insegnanti",
    "descrizione": "Guida a tutti i giochi e le schede di Mente in gioco: obiettivo di lavoro, dimensioni del PEI, ambiti del PDP e un'idea d'uso in classe, con filtri, ricerca e una riga pronta da copiare nel PDP o nel PEI.",
    "categoria": "giochi",
    "discipline": [
      "sostegno",
      "inclusione"
    ],
    "ordine": "Per gli insegnanti",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/guida.html",
    "anteprima": "mente-in-gioco-guida.png",
    "tag": [
      "PEI",
      "PDP",
      "inclusione",
      "obiettivi",
      "guida",
      "DSA",
      "BES"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "English with ADELIA",
    "descrizione": "Cento parole di base in inglese con i simboli ADELIA e la voce: ascoltare e toccare il disegno, leggere, scegliere la parola, memory. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "inglese"
    ],
    "ordine": "Lingue",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/inglese.html",
    "anteprima": "mente-in-gioco-inglese.png",
    "tag": [
      "inglese",
      "lessico",
      "CAA",
      "primaria",
      "infanzia"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Dizionario per immagini",
    "descrizione": "Le cento parole della scuola con il simbolo ADELIA in italiano e in inglese, francese, spagnolo, romeno, albanese, arabo, ucraino o cinese, da stampare come carte o elenco. Traduzioni di base da far verificare.",
    "categoria": "giochi",
    "discipline": [
      "italiano L2"
    ],
    "ordine": "Lingue",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/dizionario.html",
    "anteprima": "mente-in-gioco-dizionario.png",
    "tag": [
      "NAI",
      "accoglienza",
      "italiano L2",
      "plurilinguismo",
      "famiglie",
      "CAA"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Studio facilitato",
    "descrizione": "Otto argomenti di scienze, storia e geografia (il ciclo dell'acqua, la pianta, i cinque sensi, le stagioni, la preistoria, gli Egizi, i paesaggi, gli animali) con frasi brevi, il simbolo ADELIA sopra le parole chiave, la voce e la mappa. Testo e mappa da stampare, anche in stampato maiuscolo. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "scienze",
      "storia",
      "geografia"
    ],
    "ordine": "Lettura e linguaggio",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/studio.html",
    "anteprima": "mente-in-gioco-studio.png",
    "tag": [
      "CAA",
      "studio facilitato",
      "testo semplificato",
      "mappe",
      "italiano L2"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Storie sociali",
    "descrizione": "Quattordici storie sociali in prima persona con un simbolo ADELIA per ogni frase: il dottore, la mensa, la supplente, la prova di evacuazione, la gita e altre situazioni nuove. Bambino o bambina, frasi modificabili, voce e stampa in riquadri. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "italiano"
    ],
    "ordine": "Vita quotidiana",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/storiesociali.html",
    "anteprima": "mente-in-gioco-storiesociali.png",
    "tag": [
      "CAA",
      "storie sociali",
      "autismo",
      "autonomia",
      "situazioni nuove"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Feste e calendario",
    "descrizione": "La routine «Che giorno è oggi?» con la data vera, il gioco sul prima e dopo con giorni, mesi, stagioni e feste, nove brevi testi sulle feste con i simboli ADELIA, il calendario del mese da stampare e le carte per il calendario di classe. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "italiano"
    ],
    "ordine": "Vita quotidiana",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/feste.html",
    "anteprima": "mente-in-gioco-feste.png",
    "tag": [
      "CAA",
      "calendario",
      "giorni della settimana",
      "mesi",
      "stagioni",
      "feste"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Incolonnatore",
    "descrizione": "Strumento compensativo per le operazioni in colonna: si scrive l'operazione (anche con la virgola) e compare incolonnata sui quadretti, con le colonne colorate, il riporto, le righe della moltiplicazione e lo schema della divisione. Si compila, si controlla, un passo alla volta con la spiegazione; fogli da stampare con le soluzioni.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Strumenti compensativi",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/incolonna.html",
    "anteprima": "mente-in-gioco-incolonna.png",
    "tag": [
      "strumenti compensativi",
      "operazioni in colonna",
      "DSA",
      "discalculia",
      "PDP"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Tabella delle equivalenze",
    "descrizione": "Tabella delle unità di misura di lunghezza, massa e capacità con la virgola che si sposta colonna per colonna e la spiegazione; allenamento e tabella A4 da tenere sul banco.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Strumenti compensativi",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/equivalenze.html",
    "anteprima": "mente-in-gioco-equivalenze.png",
    "tag": [
      "strumenti compensativi",
      "equivalenze",
      "misure",
      "DSA",
      "PDP"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Formulario di geometria",
    "descrizione": "Le figure piane con il disegno e le misure colorate, perimetro e area con le formule dirette e inverse e il calcolo guidato; formulario da stampare in due fogli A4.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Strumenti compensativi",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/formulario.html",
    "anteprima": "mente-in-gioco-formulario.png",
    "tag": [
      "strumenti compensativi",
      "geometria",
      "formulario",
      "DSA",
      "PDP"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Le proprietà delle operazioni",
    "descrizione": "Le cinque proprietà delle operazioni da scoprire con schieramenti, gruppi, cornice del 10 e linea dei numeri, un gioco per riconoscerle e usarle nel calcolo e le schede A4 con le soluzioni. Si può anche scaricare e usare offline.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Logica e numeri",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/proprieta.html",
    "anteprima": "mente-in-gioco-proprieta.png",
    "tag": [
      "proprietà delle operazioni",
      "calcolo mentale",
      "schede"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Tanti quanti",
    "descrizione": "Dal gioco del trenino dei posti in palestra allo schermo: confrontare bambini e sedie con la corrispondenza uno a uno, senza contare, e verificare contando solo alla fine. Con le domande per la conversazione e il disegno.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Matematica in movimento",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/tantiquanti.html",
    "anteprima": "mente-in-gioco-tantiquanti.png",
    "tag": [
      "matematica in movimento",
      "corrispondenza",
      "numero",
      "infanzia"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Che cosa resta uguale?",
    "descrizione": "Dalla fila che si trasforma in palestra allo schermo: la fila si allarga, si stringe, diventa un cerchio; riconoscere che cosa cambia e che cosa resta uguale (quantità e ordine). Con le domande per la conversazione e il disegno.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Matematica in movimento",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/restauguale.html",
    "anteprima": "mente-in-gioco-restauguale.png",
    "tag": [
      "matematica in movimento",
      "invarianti",
      "logica"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "La campana",
    "descrizione": "Il gioco della campana sullo schermo: lanciare il sasso con la forza giusta, saltare in ordine fino al cielo e tornare indietro senza pestare la casella del sasso. Prima si gioca col gesso in cortile.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Matematica in movimento",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/campana.html",
    "anteprima": "mente-in-gioco-campana.png",
    "tag": [
      "matematica in movimento",
      "successione dei numeri",
      "giochi di cortile"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Percorsi dal corpo al numero",
    "descrizione": "Sei percorsi di matematica in cinque gradini, dal gioco con il corpo agli oggetti, alla conversazione, al disegno e alla regola, con il diario di bordo da stampare.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Matematica in movimento",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/percorsi.html",
    "anteprima": "mente-in-gioco-percorsi.png",
    "tag": [
      "matematica in movimento",
      "progettazione",
      "documentazione",
      "infanzia",
      "primaria"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Acqua e materia",
    "descrizione": "Quattro esperimenti in quattro tappe (prevedo, provo, osservo, spiego): che cosa galleggia, i tre stati dell'acqua, il ciclo dell'acqua, i vasi comunicanti. Con le schede A4 per rifarli in classe.",
    "categoria": "giochi",
    "discipline": [
      "scienze"
    ],
    "ordine": "Scienze",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/acqua.html",
    "anteprima": "mente-in-gioco-acqua.png",
    "tag": [
      "esperimenti",
      "scienze",
      "acqua",
      "stati della materia"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Luce, colori e suono",
    "descrizione": "Mescolare i colori a tempera e con la luce, le ombre con la torcia e con il Sole, i bicchieri d'acqua che suonano: si prevede, si prova, si osserva e si spiega. Con le schede A4 degli esperimenti.",
    "categoria": "giochi",
    "discipline": [
      "scienze"
    ],
    "ordine": "Scienze",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/luce.html",
    "anteprima": "mente-in-gioco-luce.png",
    "tag": [
      "esperimenti",
      "scienze",
      "luce",
      "colori",
      "suono"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Forze ed energia",
    "descrizione": "Il circuito elettrico, le calamite, la leva e il piano inclinato con l'attrito, da provare nella simulazione e poi in classe con la scheda dell'esperimento.",
    "categoria": "giochi",
    "discipline": [
      "scienze"
    ],
    "ordine": "Scienze",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/forze.html",
    "anteprima": "mente-in-gioco-forze.png",
    "tag": [
      "esperimenti",
      "scienze",
      "elettricità",
      "magneti",
      "forze"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Terra, cielo e piante",
    "descrizione": "Il giorno e la notte, le stagioni, il Sistema solare in scala e che cosa serve a una pianta per crescere: simulazioni e schede degli esperimenti da fare in classe.",
    "categoria": "giochi",
    "discipline": [
      "scienze"
    ],
    "ordine": "Scienze",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/terra.html",
    "anteprima": "mente-in-gioco-terra.png",
    "tag": [
      "esperimenti",
      "scienze",
      "astronomia",
      "piante"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Giochi di strategia",
    "descrizione": "Tris, forza 4, mancala e il gioco della barra contro il computer (facile o difficile) o in due sullo stesso schermo, con le regole e un trucco per ogni gioco.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Logica e strategia",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/giochistrategia.html",
    "anteprima": "mente-in-gioco-giochistrategia.png",
    "tag": [
      "logica",
      "strategia",
      "giochi da tavolo",
      "funzioni esecutive"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Rompicapo",
    "descrizione": "Tangram da comporre, gioco del 15, luci da spegnere, codice segreto con gli indizi e disegno da copiare nella griglia.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Logica e strategia",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/rompicapo.html",
    "anteprima": "mente-in-gioco-rompicapo.png",
    "tag": [
      "logica",
      "rompicapo",
      "tangram",
      "spazio"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Le frazioni",
    "descrizione": "Colorare, riconoscere e confrontare le frazioni con la pizza e la barretta, con la spiegazione di numeratore e denominatore e due schede A4 con le soluzioni.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Logica e numeri",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/frazioni.html",
    "anteprima": "mente-in-gioco-frazioni.png",
    "tag": [
      "frazioni",
      "numeri",
      "schede"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "La bilancia",
    "descrizione": "Il segno uguale come equilibrio: mettere i pesi per pareggiare la bilancia e trovare il peso del sacchetto misterioso, con la scrittura <, >, =.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Logica e numeri",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/bilancia.html",
    "anteprima": "mente-in-gioco-bilancia.png",
    "tag": [
      "uguaglianza",
      "calcolo",
      "pre-algebra"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "I numeri romani",
    "descrizione": "La tabella delle regole da tenere sul banco, leggere e scrivere i numeri romani fino a 3999 con la spiegazione per migliaia, centinaia, decine e unità.",
    "categoria": "giochi",
    "discipline": [
      "matematica",
      "storia"
    ],
    "ordine": "Logica e numeri",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/romani.html",
    "anteprima": "mente-in-gioco-romani.png",
    "tag": [
      "numeri romani",
      "numeri",
      "storia"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "La linea del tempo",
    "descrizione": "Ordinare i fatti dalla Preistoria a oggi e vederli sulla linea con le date, trovare il secolo, capire le date avanti Cristo; la mia linea del tempo da stampare con l'anno di nascita.",
    "categoria": "giochi",
    "discipline": [
      "storia"
    ],
    "ordine": "Storia, geografia e musica",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/cronologia.html",
    "anteprima": "mente-in-gioco-cronologia.png",
    "tag": [
      "linea del tempo",
      "secoli",
      "cronologia",
      "storia personale"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Le parentele",
    "descrizione": "L'albero della famiglia con tre generazioni: chi è chi e i nomi delle parentele, da papà e nonna a cugini, cognati e suoceri. Con il mio albero genealogico da stampare.",
    "categoria": "giochi",
    "discipline": [
      "storia",
      "italiano"
    ],
    "ordine": "Storia, geografia e musica",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/parentele.html",
    "anteprima": "mente-in-gioco-parentele.png",
    "tag": [
      "parentele",
      "famiglia",
      "albero genealogico",
      "storia personale"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "La carta geografica",
    "descrizione": "Continenti, oceani, stati d'Europa e capitali da trovare sulla carta, da riconoscere e da esplorare ascoltando i nomi. Carte mute del mondo e dell'Europa da stampare.",
    "categoria": "giochi",
    "discipline": [
      "geografia"
    ],
    "ordine": "Storia, geografia e musica",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/carta.html",
    "anteprima": "mente-in-gioco-carta.png",
    "tag": [
      "carta geografica",
      "continenti",
      "Europa",
      "capitali"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Le note musicali",
    "descrizione": "Il pianoforte che scrive le note sul pentagramma, il gioco per leggere le note, per suonare la nota scritta e per ripetere una melodia; schede A4 per scrivere e disegnare le note.",
    "categoria": "giochi",
    "discipline": [
      "musica"
    ],
    "ordine": "Storia, geografia e musica",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/note.html",
    "anteprima": "mente-in-gioco-note.png",
    "tag": [
      "note",
      "pentagramma",
      "pianoforte",
      "musica"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Il corpo umano",
    "descrizione": "Il battito del cuore prima e dopo il movimento, i polmoni e il diaframma, il tatto che sente due punte, i muscoli del braccio: si prevede, si prova, si osserva e si spiega. Con le schede A4 degli esperimenti.",
    "categoria": "giochi",
    "discipline": [
      "scienze"
    ],
    "ordine": "Scienze",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/corpo.html",
    "anteprima": "mente-in-gioco-corpo.png",
    "tag": [
      "esperimenti",
      "scienze",
      "corpo umano"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Aria e calore",
    "descrizione": "L'aria occupa spazio, l'aria calda si espande, il termometro e i materiali che conducono il calore: simulazioni in quattro tappe e schede A4 per rifare gli esperimenti in classe.",
    "categoria": "giochi",
    "discipline": [
      "scienze"
    ],
    "ordine": "Scienze",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/aria.html",
    "anteprima": "mente-in-gioco-aria.png",
    "tag": [
      "esperimenti",
      "scienze",
      "aria",
      "calore"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Miscugli e trasformazioni",
    "descrizione": "Che cosa si scioglie nell'acqua, come separare un miscuglio, il caldo che scioglie e le trasformazioni che non tornano indietro. Con le schede degli esperimenti.",
    "categoria": "giochi",
    "discipline": [
      "scienze"
    ],
    "ordine": "Scienze",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/miscugli.html",
    "anteprima": "mente-in-gioco-miscugli.png",
    "tag": [
      "esperimenti",
      "scienze",
      "miscugli",
      "trasformazioni"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Animali e ambienti",
    "descrizione": "La catena alimentare, vertebrati e invertebrati, il grasso che protegge dal freddo, i cicli di vita della rana e della farfalla. Con le schede degli esperimenti.",
    "categoria": "giochi",
    "discipline": [
      "scienze"
    ],
    "ordine": "Scienze",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/animali.html",
    "anteprima": "mente-in-gioco-animali.png",
    "tag": [
      "esperimenti",
      "scienze",
      "animali",
      "ecosistemi"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Tavola pitagorica interattiva",
    "descrizione": "Si tocca una casella e si accendono riga e colonna, con lo schieramento e la casella gemella della proprietà commutativa; risultati da nascondere, tavola da completare e due versioni da stampare.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Strumenti compensativi",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/pitagorica.html",
    "anteprima": "mente-in-gioco-pitagorica.png",
    "tag": [
      "strumenti compensativi",
      "tabelline",
      "tavola pitagorica",
      "DSA",
      "PDP"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Lettore facilitato",
    "descrizione": "Si incolla un testo e si legge con le facilitazioni: carattere grande, sillabe colorate, righello, una frase alla volta, sfondi, spaziatura, maiuscolo e voce che evidenzia le parole.",
    "categoria": "giochi",
    "discipline": [
      "italiano"
    ],
    "ordine": "Strumenti compensativi",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/lettore.html",
    "anteprima": "mente-in-gioco-lettore.png",
    "tag": [
      "strumenti compensativi",
      "lettura",
      "dislessia",
      "sintesi vocale",
      "DSA",
      "PDP"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Mappe con i simboli",
    "descrizione": "Costruire mappe concettuali con l'argomento al centro, le idee e i dettagli, i simboli ADELIA e i colori; si salvano sul dispositivo, si leggono ad alta voce e si stampano.",
    "categoria": "giochi",
    "discipline": [
      "italiano",
      "storia",
      "geografia",
      "scienze"
    ],
    "ordine": "Strumenti compensativi",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/mappe.html",
    "anteprima": "mente-in-gioco-mappe.png",
    "tag": [
      "strumenti compensativi",
      "mappe concettuali",
      "metodo di studio",
      "CAA",
      "PDP"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Formulari di italiano e misure",
    "descrizione": "Parti del discorso, articoli e preposizioni, analisi logica con le domande, tempi del verbo, coniugazioni e misure: tabelle da consultare e sei fogli A4 da tenere sul banco.",
    "categoria": "giochi",
    "discipline": [
      "italiano",
      "matematica"
    ],
    "ordine": "Strumenti compensativi",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/formulari.html",
    "anteprima": "mente-in-gioco-formulari.png",
    "tag": [
      "strumenti compensativi",
      "grammatica",
      "verbi",
      "misure",
      "DSA",
      "PDP"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Il verbo",
    "descrizione": "Persone, tempi e coniugazioni: riconoscere chi fa l'azione e quando, coniugare i verbi in are, ere, ire con avere ed essere, completare le frasi, su due livelli.",
    "categoria": "giochi",
    "discipline": [
      "italiano"
    ],
    "ordine": "Italiano",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/verbi.html",
    "anteprima": "mente-in-gioco-verbi.png",
    "tag": [
      "grammatica",
      "verbi",
      "coniugazioni"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Analisi logica",
    "descrizione": "Soggetto, predicato e complementi con le loro domande e i colori del formulario: trovare la parte richiesta oppure analizzare tutta la frase, su tre livelli.",
    "categoria": "giochi",
    "discipline": [
      "italiano"
    ],
    "ordine": "Italiano",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/analisi.html",
    "anteprima": "mente-in-gioco-analisi.png",
    "tag": [
      "grammatica",
      "analisi logica",
      "complementi"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Capire oltre le parole",
    "descrizione": "Brevi testi con domande di inferenza (dove, quando, come si sente, perché, che cosa succederà): dopo la risposta si accende la frase con l'indizio. Anche con i simboli CAA.",
    "categoria": "giochi",
    "discipline": [
      "italiano"
    ],
    "ordine": "Italiano",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/inferenze.html",
    "anteprima": "mente-in-gioco-inferenze.png",
    "tag": [
      "comprensione del testo",
      "inferenze",
      "lettura",
      "CAA"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Scrivere una storia",
    "descrizione": "Riordinare le sequenze, costruire una storia con la scaletta a simboli (chi, quando, dove, problema, soluzione, finale) e continuare un inizio con le domande guida; foglio con le righe da stampare.",
    "categoria": "giochi",
    "discipline": [
      "italiano"
    ],
    "ordine": "Italiano",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/scrittura.html",
    "anteprima": "mente-in-gioco-scrittura.png",
    "tag": [
      "scrittura",
      "produzione del testo",
      "sequenze",
      "CAA"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "English games",
    "descrizione": "Nove temi nuovi in inglese con i simboli e quattro giochi: Listen and touch, Simon says, What's missing? e il Bingo con le cartelle da stampare.",
    "categoria": "giochi",
    "discipline": [
      "inglese"
    ],
    "ordine": "Lingue",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/englishgames.html",
    "anteprima": "mente-in-gioco-englishgames.png",
    "tag": [
      "inglese",
      "giochi",
      "lessico",
      "TPR"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Classroom English",
    "descrizione": "Le frasi di classe in inglese con i simboli: saluti, richieste, comandi dell'insegnante, come sto. Tabella CAA parlante, gioco di ascolto e tabella da appendere in classe.",
    "categoria": "giochi",
    "discipline": [
      "inglese"
    ],
    "ordine": "Lingue",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/classroom.html",
    "anteprima": "mente-in-gioco-classroom.png",
    "tag": [
      "inglese",
      "CAA",
      "frasi di classe",
      "inclusione"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "English stories",
    "descrizione": "Sei brevi storie in inglese lette frase per frase, con i simboli sulle parole chiave, la traduzione italiana e tre domande con le risposte a figure.",
    "categoria": "giochi",
    "discipline": [
      "inglese"
    ],
    "ordine": "Lingue",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/storieen.html",
    "anteprima": "mente-in-gioco-storieen.png",
    "tag": [
      "inglese",
      "storie",
      "comprensione",
      "CAA"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Lavagna di classe",
    "descrizione": "La lavagna per gestire la lezione alla LIM, anche con le dita: timer e timer visivo a disco, orologio, calendario, orario della settimana, conto alla rovescia, estrai un nome, ruota della fortuna, gruppi casuali, turni, punteggio squadre, dadi, numeri e lettere a caso, semaforo, livello del rumore, suoni ed effetti, cose da fare, simboli di lavoro e adesso e dopo con i simboli ADELIA, routine, tabella CAA rapida, come mi sento oggi, storia sociale, testo e testo scorrevole, scrittura a mano con matita, biro, evidenziatore, pennello e righello, sondaggio, codice QR, i miei link, ricerca di immagini libere, finestra web per libro digitale e YouTube affiancata alla scrittura, webcam e visualizzatore, immagini e PDF da annotare, tendina e riflettore. Più classi e più schermate per lezione, il pinguino ADELIA che passeggia e incoraggia, tutto salvato sul dispositivo con copia di sicurezza.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Per gli insegnanti",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/lavagna.html",
    "anteprima": "mente-in-gioco-lavagna.png",
    "tag": [
      "LIM",
      "gestione della classe",
      "timer",
      "CAA",
      "routine",
      "storie sociali",
      "webcam",
      "PDF"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Memoria della vita quotidiana",
    "descrizione": "Associare i nomi ai volti, ricordarsi di fare una cosa al momento giusto mentre si fa altro (la campanella quando compare l'ombrello), tenere a mente i dettagli di un messaggio: quando, dove, che cosa portare.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Training cognitivo",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/memvita.html",
    "anteprima": "mente-in-gioco-memvita.png",
    "tag": [
      "memoria",
      "memoria prospettica",
      "volti e nomi",
      "training cognitivo"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Linguaggio",
    "descrizione": "Dire ad alta voce il nome delle cose, con l'aiuto della prima sillaba quando non viene; le categorie, da animali e frutta fino a «cose che volano» e «cose fredde»; indovinare la cosa dalla definizione ascoltata.",
    "categoria": "giochi",
    "discipline": [
      "italiano"
    ],
    "ordine": "Training cognitivo",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/linguaggio.html",
    "anteprima": "mente-in-gioco-linguaggio.png",
    "tag": [
      "denominazione",
      "categorie",
      "definizioni",
      "lessico"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Calcolo veloce e stima",
    "descrizione": "Quanti sono a colpo d'occhio, senza contare; il calcolo a mente con il tempo che si accorcia salendo di livello; stimare tanti puntini e la posizione di un numero sulla linea fino a 1000.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Training cognitivo",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/calcolo.html",
    "anteprima": "mente-in-gioco-calcolo.png",
    "tag": [
      "calcolo mentale",
      "stima",
      "subitizing",
      "linea dei numeri"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Piano e memoria di lavoro",
    "descrizione": "Le commissioni da fare in ordine rispettando le regole («vai al parco per ultimo»), l'ultimo visto di ogni gruppo da tenere aggiornato, il gioco «uguale a prima?» a uno, due o tre passi.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Training cognitivo",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/esecutive2.html",
    "anteprima": "mente-in-gioco-esecutive2.png",
    "tag": [
      "pianificazione",
      "memoria di lavoro",
      "n-back",
      "funzioni esecutive"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Diario dei progressi",
    "descrizione": "I profili per alunno (con un soprannome): ogni alunno ha i suoi livelli in tutti i giochi di training. Il grafico dei livelli e delle risposte giuste nel tempo, il riepilogo da stampare per il PDP e la copia di sicurezza.",
    "categoria": "giochi",
    "discipline": [
      "sostegno",
      "trasversale"
    ],
    "ordine": "Training cognitivo",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/diario.html",
    "anteprima": "mente-in-gioco-diario.png",
    "tag": [
      "diario dei progressi",
      "profili",
      "PDP",
      "documentazione"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Lettura funzionale",
    "descrizione": "Cartelli dei negozi, orari del pullman, il menù della mensa, scontrini, etichette, istruzioni e avvisi della scuola, ogni volta diversi. Domande letterali, di lessico e inferenziali, e schede da stampare con le soluzioni.",
    "categoria": "giochi",
    "discipline": [
      "italiano",
      "autonomie"
    ],
    "ordine": "Lettura e linguaggio",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/letturafunz.html",
    "anteprima": "mente-in-gioco-letturafunz.png",
    "tag": [
      "lettura funzionale",
      "comprensione",
      "vita quotidiana",
      "schede"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Scrivere frasi",
    "descrizione": "Guardare la scena con i simboli e costruire la frase con la banca di parole (attenti a quelle in più), allungarla con dove e quando, scegliere la forma giusta perché le parole vadano d'accordo. Schede con le scene da descrivere.",
    "categoria": "giochi",
    "discipline": [
      "italiano"
    ],
    "ordine": "Italiano",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/frasiscrivo.html",
    "anteprima": "mente-in-gioco-frasiscrivo.png",
    "tag": [
      "scrittura",
      "frasi",
      "concordanza",
      "CAA"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Dialoghi per chi arriva",
    "descrizione": "Dieci brevi dialoghi della giornata a scuola (presentarsi, non ho capito, posso andare in bagno, in mensa, mi fa male…) con la voce e i simboli: ascoltare, rispondere al posto giusto, rimettere in ordine, cartoncini per il gioco dei ruoli.",
    "categoria": "giochi",
    "discipline": [
      "italiano L2"
    ],
    "ordine": "Lingue",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/dialoghi.html",
    "anteprima": "mente-in-gioco-dialoghi.png",
    "tag": [
      "NAI",
      "italiano L2",
      "dialoghi",
      "CAA"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Generatore di carte",
    "descrizione": "Flashcard con il simbolo e la parola (anche fronte e retro), memory da stampare o da giocare sullo schermo, domino parola-simbolo che si chiude in cerchio. Dodici temi, anche in stampato maiuscolo.",
    "categoria": "giochi",
    "discipline": [
      "italiano",
      "trasversale"
    ],
    "ordine": "Da stampare",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/carte.html",
    "anteprima": "mente-in-gioco-carte.png",
    "tag": [
      "flashcard",
      "memory",
      "domino",
      "simboli"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Playlist di giochi",
    "descrizione": "Si sceglie una sequenza di giochi con un'indicazione per ognuno e si crea un link o un codice QR da dare agli alunni o alle famiglie: chi lo apre trova il percorso e spunta i giochi fatti. Niente registrazione.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Per gli insegnanti",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/playlist.html",
    "anteprima": "mente-in-gioco-playlist.png",
    "tag": [
      "playlist",
      "percorsi personalizzati",
      "link",
      "codice QR"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Allenamento del giorno",
    "descrizione": "Ogni giorno pochi giochi brevi presi da aree diverse, che cambiano da un giorno all'altro. Prima di ogni gioco si prova a prevedere come andrà, alla fine il riassunto con i livelli saliti. Si riprende da dove si era rimasti.",
    "categoria": "giochi",
    "discipline": [
      "trasversale",
      "sostegno"
    ],
    "ordine": "Training cognitivo",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/allenamento.html",
    "anteprima": "mente-in-gioco-allenamento.png",
    "tag": [
      "training cognitivo",
      "memoria",
      "attenzione",
      "metacognizione"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Memoria visuo-spaziale",
    "descrizione": "La griglia da ricordare, dov'era il simbolo, che cosa è cambiato. Il livello si adatta: più caselle, più simboli, meno tempo per guardare.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Training cognitivo",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/spaziale.html",
    "anteprima": "mente-in-gioco-spaziale.png",
    "tag": [
      "memoria visuo-spaziale",
      "training cognitivo"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Attenzione e ricerca visiva",
    "descrizione": "Cancellare tutti i bersagli, trovare la figura diversa tra tante, trovare la differenza tra due griglie. Con il generatore di schede di cancellazione da stampare (lettere simili, numeri, simboli, forme).",
    "categoria": "giochi",
    "discipline": [
      "trasversale",
      "italiano"
    ],
    "ordine": "Training cognitivo",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/ricerca.html",
    "anteprima": "mente-in-gioco-ricerca.png",
    "tag": [
      "attenzione",
      "ricerca visiva",
      "cancellazione",
      "schede"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Velocità e denominazione",
    "descrizione": "La denominazione rapida di colori, oggetti, numeri e lettere con il cronometro, il gioco «vai o fermo» per frenare la risposta e «uguale o diverso» per la velocità nel confrontare.",
    "categoria": "giochi",
    "discipline": [
      "trasversale",
      "italiano"
    ],
    "ordine": "Training cognitivo",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/rapidita.html",
    "anteprima": "mente-in-gioco-rapidita.png",
    "tag": [
      "denominazione rapida",
      "RAN",
      "velocità",
      "inibizione"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Ragionamento visivo",
    "descrizione": "Completare le tabelle di figure trovando la regola, riconoscere la stessa figura girata e non allo specchio, le analogie «come… così…». Senza bisogno di leggere.",
    "categoria": "giochi",
    "discipline": [
      "matematica",
      "trasversale"
    ],
    "ordine": "Training cognitivo",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/ragionamento.html",
    "anteprima": "mente-in-gioco-ragionamento.png",
    "tag": [
      "matrici",
      "rotazione mentale",
      "analogie",
      "ragionamento"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "I suoni delle parole",
    "descrizione": "Il primo e l'ultimo suono, quanti suoni ci sono in una parola, che parola nasce cambiando o togliendo un suono. Si ascolta con la voce e si risponde con i simboli, anche senza leggere.",
    "categoria": "giochi",
    "discipline": [
      "italiano"
    ],
    "ordine": "Training cognitivo",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/fonemi.html",
    "anteprima": "mente-in-gioco-fonemi.png",
    "tag": [
      "consapevolezza fonologica",
      "fonemi",
      "prerequisiti lettura"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Memoria uditiva",
    "descrizione": "Ascoltare una lista di parole e toccarle nello stesso ordine, eseguire le consegne in più passi, ricordare i numeri anche al contrario.",
    "categoria": "giochi",
    "discipline": [
      "italiano",
      "trasversale"
    ],
    "ordine": "Training cognitivo",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/ascolto.html",
    "anteprima": "mente-in-gioco-ascolto.png",
    "tag": [
      "memoria uditiva",
      "consegne",
      "span di cifre"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Occhio e mano",
    "descrizione": "Copiare una figura unendo i puntini, portare la pallina lungo il percorso senza toccare i bordi, inseguire il pinguino con il dito o con il mouse. Anche sulla LIM e sul tablet.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Training cognitivo",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/occhiomano.html",
    "anteprima": "mente-in-gioco-occhiomano.png",
    "tag": [
      "coordinazione occhio-mano",
      "motricità fine",
      "grafismo"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Grafici e statistica",
    "descrizione": "Leggere istogrammi e ideogrammi, costruire il grafico da una tabella, trovare moda, media e mediana. Tre livelli e le schede da stampare.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Logica e numeri",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/grafici.html",
    "anteprima": "mente-in-gioco-grafici.png",
    "tag": [
      "statistica",
      "grafici",
      "media",
      "moda"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Certo, possibile, impossibile",
    "descrizione": "Sacchetti di palline, ruote e dadi: dire se un evento è certo, possibile o impossibile, confrontare le probabilità e provare con tante estrazioni per vedere che cosa succede davvero.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Logica e numeri",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/probabilita.html",
    "anteprima": "mente-in-gioco-probabilita.png",
    "tag": [
      "probabilità",
      "certo possibile impossibile"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Numeri decimali e angoli",
    "descrizione": "Decimi e centesimi sulla linea dei numeri, confronti, valore delle cifre, euro e centesimi; gli angoli da misurare con il goniometro e da costruire. Con le schede da stampare.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Logica e numeri",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/decimali.html",
    "anteprima": "mente-in-gioco-decimali.png",
    "tag": [
      "numeri decimali",
      "euro",
      "angoli",
      "goniometro"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Coordinate e battaglia navale",
    "descrizione": "Trovare caselle e punti nel piano cartesiano, colorare i disegni a pixel seguendo le coordinate e giocare a battaglia navale contro il computer.",
    "categoria": "giochi",
    "discipline": [
      "matematica",
      "geografia"
    ],
    "ordine": "Forme e spazio",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/coordinate.html",
    "anteprima": "mente-in-gioco-coordinate.png",
    "tag": [
      "coordinate",
      "piano cartesiano",
      "battaglia navale",
      "pixel art"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Le parole",
    "descrizione": "Contrari con i simboli, sinonimi, la parola intrusa, l'ordine alfabetico e la ricerca nel dizionario. Anche senza simboli e con le schede da stampare.",
    "categoria": "giochi",
    "discipline": [
      "italiano"
    ],
    "ordine": "Italiano",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/parole.html",
    "anteprima": "mente-in-gioco-parole.png",
    "tag": [
      "lessico",
      "contrari",
      "sinonimi",
      "dizionario",
      "CAA"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "La punteggiatura",
    "descrizione": "Punto, punto di domanda ed esclamativo, le virgole negli elenchi, il discorso diretto con i due punti e le virgolette, le maiuscole dopo il punto e nei nomi.",
    "categoria": "giochi",
    "discipline": [
      "italiano"
    ],
    "ordine": "Italiano",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/punteggiatura.html",
    "anteprima": "mente-in-gioco-punteggiatura.png",
    "tag": [
      "punteggiatura",
      "discorso diretto",
      "maiuscole"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "L'Italia",
    "descrizione": "La carta delle regioni da esplorare, trovare le regioni e i capoluoghi, riconoscere Nord, Centro, Sud e Isole. Con la carta muta e le schede da stampare.",
    "categoria": "giochi",
    "discipline": [
      "geografia"
    ],
    "ordine": "Storia, geografia e musica",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/italia.html",
    "anteprima": "mente-in-gioco-italia.png",
    "tag": [
      "regioni",
      "capoluoghi",
      "carta muta"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Educazione civica",
    "descrizione": "La raccolta differenziata (in quale bidone?), i segnali stradali, il pedone che attraversa in sicurezza e i diritti dei bambini, con i simboli e le schede.",
    "categoria": "giochi",
    "discipline": [
      "educazione civica"
    ],
    "ordine": "Storia, geografia e musica",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/civica.html",
    "anteprima": "mente-in-gioco-civica.png",
    "tag": [
      "raccolta differenziata",
      "segnali stradali",
      "diritti dei bambini"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Pregrafismo e tracciati",
    "descrizione": "Motivi di pregrafismo, lettere in stampato e in corsivo con le righe guida, numeri e parole o nomi da ripassare. Si può anche tracciare con il dito sulla LIM o sul tablet.",
    "categoria": "giochi",
    "discipline": [
      "italiano",
      "trasversale"
    ],
    "ordine": "Da stampare",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/tracciati.html",
    "anteprima": "mente-in-gioco-tracciati.png",
    "tag": [
      "pregrafismo",
      "corsivo",
      "stampato",
      "schede"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Cruciverba e crucipuzzle",
    "descrizione": "Schemi sempre nuovi con i simboli come indizi, su otto temi o con le proprie parole. Si giocano sullo schermo o si stampano con la pagina delle soluzioni.",
    "categoria": "giochi",
    "discipline": [
      "italiano"
    ],
    "ordine": "Da stampare",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/cruciverba.html",
    "anteprima": "mente-in-gioco-cruciverba.png",
    "tag": [
      "cruciverba",
      "crucipuzzle",
      "simboli",
      "schede"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Tombola dei simboli",
    "descrizione": "Cartelle numerate da stampare su dodici temi, estrazione sullo schermo con la voce e controllo delle vincite con il numero della cartella. Utile anche per l'italiano come seconda lingua.",
    "categoria": "giochi",
    "discipline": [
      "italiano",
      "italiano L2"
    ],
    "ordine": "Da stampare",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/tombola.html",
    "anteprima": "mente-in-gioco-tombola.png",
    "tag": [
      "tombola",
      "simboli",
      "lessico",
      "gioco di classe"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Compiti di realtà",
    "descrizione": "La spesa con il volantino, la gita con il programma, la festa con la ricetta e l'invito: leggere un documento e fare i conti. Sullo schermo o su schede con le soluzioni.",
    "categoria": "giochi",
    "discipline": [
      "matematica",
      "italiano"
    ],
    "ordine": "Da stampare",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/realta.html",
    "anteprima": "mente-in-gioco-realta.png",
    "tag": [
      "compiti di realtà",
      "problemi",
      "euro",
      "comprensione"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Tabella dei rinforzi",
    "descrizione": "Si sceglie l'obiettivo, il premio e il gettone con i simboli; a ogni passo si aggiunge un gettone sullo schermo. Più tabelle salvate sul dispositivo e la versione da stampare con i gettoni.",
    "categoria": "giochi",
    "discipline": [
      "inclusione",
      "sostegno"
    ],
    "ordine": "Strumenti per l'inclusione",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/rinforzi.html",
    "anteprima": "mente-in-gioco-rinforzi.png",
    "tag": [
      "token economy",
      "rinforzi",
      "comportamento",
      "simboli"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Agenda visiva personale",
    "descrizione": "La sequenza della giornata con i simboli: che cosa c'è adesso, che cosa viene dopo, che cosa è già fatto. In riga, in colonna o solo adesso e dopo; più agende salvate, striscia e cartellini da stampare.",
    "categoria": "giochi",
    "discipline": [
      "inclusione",
      "sostegno"
    ],
    "ordine": "Strumenti per l'inclusione",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/agenda.html",
    "anteprima": "mente-in-gioco-agenda.png",
    "tag": [
      "agenda visiva",
      "routine",
      "CAA",
      "autonomia"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Tabelle CAA a tema",
    "descrizione": "Mensa, gioco, bagno, emozioni, aula e uscita: le parole di base sempre nello stesso posto, i colori per tipo di parola, la frase letta dalla voce. Da 12, 20 o 30 caselle, anche da stampare.",
    "categoria": "giochi",
    "discipline": [
      "inclusione",
      "sostegno"
    ],
    "ordine": "Strumenti per l'inclusione",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/tabellecaa.html",
    "anteprima": "mente-in-gioco-tabellecaa.png",
    "tag": [
      "CAA",
      "tabelle di comunicazione",
      "mensa",
      "emozioni"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Cosa faccio se…",
    "descrizione": "Diciotto situazioni di scuola con tre scelte: qualunque scelta si tocchi, si legge che cosa succede dopo. Schede per parlarne in gruppo e il foglio «Il mio piano».",
    "categoria": "giochi",
    "discipline": [
      "inclusione",
      "educazione civica"
    ],
    "ordine": "Strumenti per l'inclusione",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/sociali.html",
    "anteprima": "mente-in-gioco-sociali.png",
    "tag": [
      "abilità sociali",
      "conseguenze",
      "circle time"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Bandiere e capitali del mondo",
    "descrizione": "Cinquanta stati: riconoscere le bandiere, abbinare le capitali, trovare il continente, oppure esplorarle una per una. Schede con le bandiere da colorare e le soluzioni.",
    "categoria": "giochi",
    "discipline": [
      "geografia"
    ],
    "ordine": "Storia, geografia e musica",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/bandiere.html",
    "anteprima": "mente-in-gioco-bandiere.png",
    "tag": [
      "bandiere",
      "capitali",
      "continenti",
      "schede da colorare"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Giochi per i piccoli",
    "descrizione": "Sei giochi da fare insieme all'adulto: i colori, le forme, grande e piccolo, quanti sono, che cosa viene dopo, uguale e diverso. Pochi elementi grandi, voce che guida e nessuna fretta.",
    "categoria": "giochi",
    "discipline": [
      "infanzia"
    ],
    "ordine": "Il computer all'infanzia",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/piccoli.html",
    "anteprima": "mente-in-gioco-piccoli.png",
    "tag": [
      "scuola dell'infanzia",
      "colori",
      "forme",
      "quantità"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Equazioni e proporzioni",
    "descrizione": "Le equazioni come una bilancia in equilibrio, il passo giusto da fare, le proporzioni e i problemi di proporzionalità e percentuali. Dopo ogni risposta si vedono i passaggi; schede con le soluzioni.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Logica e numeri",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/equazioni.html",
    "anteprima": "mente-in-gioco-equazioni.png",
    "tag": [
      "equazioni",
      "proporzioni",
      "percentuali",
      "secondaria"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Analisi del periodo",
    "descrizione": "Contare le proposizioni, trovare la principale e riconoscere le subordinate (temporale, causale, finale, relativa, oggettiva…) con i colori. Venticinque periodi e la scheda da stampare con le soluzioni.",
    "categoria": "giochi",
    "discipline": [
      "italiano"
    ],
    "ordine": "Italiano",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/periodo.html",
    "anteprima": "mente-in-gioco-periodo.png",
    "tag": [
      "analisi del periodo",
      "subordinate",
      "principale",
      "secondaria"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "English: listening and reading",
    "descrizione": "Ascoltare una frase e scegliere la scena, ascoltare ed eseguire con colori e forme, leggere brevi storie e rispondere. Con la voce inglese del dispositivo e la traduzione italiana da mostrare o nascondere.",
    "categoria": "giochi",
    "discipline": [
      "inglese"
    ],
    "ordine": "Lingue",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/englishread.html",
    "anteprima": "mente-in-gioco-englishread.png",
    "tag": [
      "listening",
      "reading",
      "inglese",
      "comprensione"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Robotica: programma il robot",
    "descrizione": "Carte di programmazione originali «avanti e gira» oppure a frecce: prevedere dove arriva il robot, comporre il programma fino alla bandierina, trovare la carta sbagliata. Carte da ritagliare e sfide con le soluzioni, per le attività con i robot e i kit della scuola.",
    "categoria": "giochi",
    "discipline": [
      "tecnologia",
      "matematica"
    ],
    "ordine": "Coding",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/robotica.html",
    "anteprima": "mente-in-gioco-robotica.png",
    "tag": [
      "robotica",
      "coding",
      "carte di programmazione",
      "debug"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Verifiche facilitate",
    "descrizione": "Si scrive la verifica una volta sola (scelta multipla, vero o falso, completamento, domande aperte) e si ottengono la versione standard, quella facilitata con carattere grande, meno risposte, parole da inserire e inizio della risposta, e le soluzioni. Oppure si svolge a schermo con la lettura ad alta voce.",
    "categoria": "giochi",
    "discipline": [
      "trasversale",
      "sostegno"
    ],
    "ordine": "Per gli insegnanti",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/verifiche.html",
    "anteprima": "mente-in-gioco-verifiche.png",
    "tag": [
      "verifiche facilitate",
      "DSA",
      "BES",
      "PDP"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Angolo della calma",
    "descrizione": "Quattro respiri guidati (fiore e candelina, pancia palloncino, quadrato, onda), il barattolo della calma, il 5 4 3 2 1 con i sensi, il timer della pausa, il termometro prima e dopo e il piano personale della calma da stampare.",
    "categoria": "giochi",
    "discipline": [
      "inclusione",
      "sostegno"
    ],
    "ordine": "Strumenti per l'inclusione",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/calma.html",
    "anteprima": "mente-in-gioco-calma.png",
    "tag": [
      "angolo della calma",
      "respirazione",
      "regolazione emotiva",
      "piano della calma"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Percorsi consigliati",
    "descrizione": "Quattordici percorsi già pronti per un bisogno o un'età: alunni neoarrivati, lettura e DSA, numeri, attenzione, routine e CAA, emozioni, infanzia, coding, secondaria, inglese, geografia, educazione finanziaria, salute e benessere. Si aprono come playlist o si stampano.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Per gli insegnanti",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/consigliati.html",
    "anteprima": "mente-in-gioco-consigliati.png",
    "tag": [
      "percorsi",
      "da dove cominciare",
      "playlist",
      "inclusione"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Quanto tempo ci vuole?",
    "descrizione": "Quanto durano le attività di tutti i giorni, che cosa dura di più, sentire i secondi senza guardare l'orologio e pianificare a che ora cominciare per arrivare in tempo. Scheda «Stimo e misuro» da stampare.",
    "categoria": "giochi",
    "discipline": [
      "trasversale",
      "matematica"
    ],
    "ordine": "Funzioni esecutive",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/stimatempo.html",
    "anteprima": "mente-in-gioco-stimatempo.png",
    "tag": [
      "gestione del tempo",
      "stima",
      "pianificazione",
      "funzioni esecutive"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Controllo il mio lavoro",
    "descrizione": "Correggere i compiti di ADELIA: il calcolo sbagliato tra quattro, la parola sbagliata nella frase, una pagina intera da controllare con l'operazione inversa. Lista di controllo personale e schede da stampare.",
    "categoria": "giochi",
    "discipline": [
      "trasversale",
      "matematica",
      "italiano"
    ],
    "ordine": "Funzioni esecutive",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/controllo.html",
    "anteprima": "mente-in-gioco-controllo.png",
    "tag": [
      "autocorrezione",
      "lista di controllo",
      "metacognizione",
      "operazione inversa"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Metto in ordine",
    "descrizione": "Scegliere che cosa serve per un'attività, decidere dove va ogni cosa (astuccio, zaino, cartellina, cestino) e mettere in fila i passi per cominciare i compiti, la verifica, lo studio. Liste da stampare.",
    "categoria": "giochi",
    "discipline": [
      "trasversale",
      "autonomie"
    ],
    "ordine": "Funzioni esecutive",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/ordine.html",
    "anteprima": "mente-in-gioco-ordine.png",
    "tag": [
      "organizzazione",
      "avvio del compito",
      "routine",
      "materiale scolastico"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Attenzione che dura",
    "descrizione": "Gli animali compaiono uno alla volta per 1-5 minuti e si tocca solo al segnale giusto, con tre regole diverse. I risultati per tratti di tempo mostrano quando l'attenzione cala; lo storico si stampa per il team.",
    "categoria": "giochi",
    "discipline": [
      "trasversale",
      "sostegno"
    ],
    "ordine": "Attenzione e memoria",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/vigilanza.html",
    "anteprima": "mente-in-gioco-vigilanza.png",
    "tag": [
      "attenzione sostenuta",
      "inibizione",
      "osservazione",
      "ADHD"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Paesaggi e ambienti",
    "descrizione": "Riconoscere montagna, collina, pianura, mare, lago, fiume e gli altri paesaggi; naturale o fatto dall'uomo; chi vive in ogni ambiente; le parole della geografia (vetta, valle, foce, golfo…). Con le schede.",
    "categoria": "giochi",
    "discipline": [
      "geografia"
    ],
    "ordine": "Storia, geografia e musica",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/paesaggi.html",
    "anteprima": "mente-in-gioco-paesaggi.png",
    "tag": [
      "paesaggi",
      "elementi antropici",
      "ambienti",
      "lessico geografico"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Orientarsi",
    "descrizione": "La pianta di un paese con la rosa dei venti: dove si trova un luogo rispetto a un altro, i percorsi con i passi, la scala per misurare le distanze, il sole e la bussola. Scheda con la pianta da stampare.",
    "categoria": "giochi",
    "discipline": [
      "geografia"
    ],
    "ordine": "Storia, geografia e musica",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/orientarsi.html",
    "anteprima": "mente-in-gioco-orientarsi.png",
    "tag": [
      "punti cardinali",
      "rosa dei venti",
      "scala",
      "percorsi"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "L'Italia fisica",
    "descrizione": "Monti, vulcani, fiumi, laghi, mari, isole e pianure sulla carta d'Italia: trovare, dare il nome, esplorare ascoltando. Carta muta numerata da stampare con le soluzioni.",
    "categoria": "giochi",
    "discipline": [
      "geografia"
    ],
    "ordine": "Storia, geografia e musica",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/italiafisica.html",
    "anteprima": "mente-in-gioco-italiafisica.png",
    "tag": [
      "Italia fisica",
      "fiumi",
      "monti",
      "carta muta"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Clima e settori",
    "descrizione": "I climi d'Italia e del mondo con piante e animali, i lavori nei settori primario, secondario e terziario, le filiere dal campo alla tavola. Scheda da stampare.",
    "categoria": "giochi",
    "discipline": [
      "geografia",
      "educazione civica"
    ],
    "ordine": "Storia, geografia e musica",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/climasettori.html",
    "anteprima": "mente-in-gioco-climasettori.png",
    "tag": [
      "clima",
      "settori economici",
      "filiera",
      "lavori"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Bisogni e desideri",
    "descrizione": "Distinguere quello che serve da quello che si vorrebbe, scegliere la spesa con un budget limitato, capire che cosa ci si può permettere. Schede da stampare.",
    "categoria": "giochi",
    "discipline": [
      "educazione civica",
      "matematica"
    ],
    "ordine": "Educazione finanziaria",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/bisogni.html",
    "anteprima": "mente-in-gioco-bisogni.png",
    "tag": [
      "educazione finanziaria",
      "bisogni e desideri",
      "budget"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Salvadanaio e budget",
    "descrizione": "Quante settimane servono per un obiettivo, quanto resta della paghetta, entrate e uscite. «Il mio salvadanaio»: il piano di risparmio personale con i soldi messi da parte e la scheda da colorare.",
    "categoria": "giochi",
    "discipline": [
      "educazione civica",
      "matematica"
    ],
    "ordine": "Educazione finanziaria",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/salvadanaio.html",
    "anteprima": "mente-in-gioco-salvadanaio.png",
    "tag": [
      "educazione finanziaria",
      "risparmio",
      "paghetta",
      "entrate e uscite"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Fare la spesa bene",
    "descrizione": "Quale confezione conviene con il prezzo al chilo, sconti in percentuale, offerte 3×2 e metà prezzo, leggere e controllare lo scontrino. Volantino e problemi da stampare.",
    "categoria": "giochi",
    "discipline": [
      "educazione civica",
      "matematica"
    ],
    "ordine": "Educazione finanziaria",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/spesabene.html",
    "anteprima": "mente-in-gioco-spesabene.png",
    "tag": [
      "educazione finanziaria",
      "prezzo al chilo",
      "sconti",
      "scontrino"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Soldi digitali e pubblicità",
    "descrizione": "Carta, bancomat, conto, pagamenti con il telefono, monete dei giochi e abbonamenti; riconoscere i trucchi della pubblicità; che cosa fare quando un gioco chiede soldi. Le regole da firmare.",
    "categoria": "giochi",
    "discipline": [
      "educazione civica",
      "tecnologia"
    ],
    "ordine": "Educazione finanziaria",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/soldidigitali.html",
    "anteprima": "mente-in-gioco-soldidigitali.png",
    "tag": [
      "educazione finanziaria",
      "pagamenti digitali",
      "pubblicità",
      "acquisti nei giochi"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Le civiltà antiche",
    "descrizione": "Dalla Preistoria al Medioevo: ventisette civiltà, anche d'America e d'Asia, con lo stesso quadro (dove, quando, come vivevano, scrittura, religione, che cosa ci hanno lasciato). Indovina la civiltà, trovala sulla carta del mondo, mettile in ordine, completa il quadro, vero o falso. Quadri da stampare.",
    "categoria": "giochi",
    "discipline": [
      "storia"
    ],
    "ordine": "Storia, geografia e musica",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/civilta.html",
    "anteprima": "mente-in-gioco-civilta.png",
    "tag": [
      "civiltà antiche",
      "quadro di civiltà",
      "Egizi",
      "Romani"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Perimetro, area e misure",
    "descrizione": "Perimetro e area delle figure sulla griglia, le equivalenze di lunghezza, massa e capacità come gioco, problemi con le misure. Schede da stampare.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Logica e numeri",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/misure.html",
    "anteprima": "mente-in-gioco-misure.png",
    "tag": [
      "perimetro",
      "area",
      "equivalenze",
      "misure"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Moltiplicazioni, divisioni e problemi",
    "descrizione": "Moltiplicazioni e divisioni in colonna con tutti i passaggi e la prova, problemi in più passaggi con la domanda nascosta, quale operazione serve. Schede a quadretti.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Logica e numeri",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/divisioni.html",
    "anteprima": "mente-in-gioco-divisioni.png",
    "tag": [
      "divisioni",
      "moltiplicazioni in colonna",
      "problemi",
      "domanda nascosta"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Arte e immagine",
    "descrizione": "Mescolare i colori primari, primari e secondari, colori caldi e freddi, i complementari e i tipi di linea. Cerchio dei colori da colorare e linee da ricalcare.",
    "categoria": "giochi",
    "discipline": [
      "arte e immagine"
    ],
    "ordine": "Storia, geografia e musica",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/arte.html",
    "anteprima": "mente-in-gioco-arte.png",
    "tag": [
      "colori primari",
      "colori secondari",
      "complementari",
      "linee"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Pause attive",
    "descrizione": "Brevi pause di movimento per la LIM, in piedi o seduti, con il timer, la voce e i simboli; il dado del movimento; cartellini da stampare.",
    "categoria": "giochi",
    "discipline": [
      "educazione fisica",
      "trasversale"
    ],
    "ordine": "Salute e benessere",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/pauseattive.html",
    "anteprima": "mente-in-gioco-pauseattive.png",
    "tag": [
      "pause attive",
      "movimento",
      "brain break",
      "LIM"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Mangiare bene",
    "descrizione": "I gruppi di alimenti, il piatto equilibrato, la merenda, leggere l'etichetta, vero o falso. Senza diete e senza giudizi, con varietà ed equilibrio.",
    "categoria": "giochi",
    "discipline": [
      "scienze",
      "educazione civica"
    ],
    "ordine": "Salute e benessere",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/mangiarebene.html",
    "anteprima": "mente-in-gioco-mangiarebene.png",
    "tag": [
      "educazione alimentare",
      "gruppi di alimenti",
      "merenda"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Sicurezza e 112",
    "descrizione": "Pericoli in casa, a scuola e in strada, quando chiamare il 112 e che cosa dire, la prova di evacuazione e il terremoto. Scheda della sicurezza da compilare con un adulto.",
    "categoria": "giochi",
    "discipline": [
      "educazione civica"
    ],
    "ordine": "Salute e benessere",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/sicurezza.html",
    "anteprima": "mente-in-gioco-sicurezza.png",
    "tag": [
      "sicurezza",
      "112",
      "evacuazione",
      "terremoto"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Gentilezza e bullismo",
    "descrizione": "Scherzo, litigio o bullismo? Che cosa fare da vittima o da testimone, le parole gentili, le regole per stare bene online. Il patto della classe da firmare.",
    "categoria": "giochi",
    "discipline": [
      "educazione civica"
    ],
    "ordine": "Salute e benessere",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/gentilezza.html",
    "anteprima": "mente-in-gioco-gentilezza.png",
    "tag": [
      "bullismo",
      "cyberbullismo",
      "gentilezza",
      "patto di classe"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Comunicatore CAA",
    "descrizione": "Una tabella che parla a tutto schermo: la frase si compone in alto e la voce la legge. Pagine per categoria, caselle modificabili con i simboli ADELIA o le foto, copia di sicurezza da spostare su un altro dispositivo.",
    "categoria": "giochi",
    "discipline": [
      "inclusione",
      "sostegno"
    ],
    "ordine": "Strumenti per l'inclusione",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/comunicatore.html",
    "anteprima": "mente-in-gioco-comunicatore.png",
    "tag": [
      "CAA",
      "comunicatore",
      "tabella che parla",
      "simboli"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Avvisi per le famiglie",
    "descrizione": "Dieci avvisi pronti (uscita, colloquio, materiale, scuola chiusa, riunione…) con i simboli, in italiano e in inglese, francese, spagnolo, rumeno, albanese, arabo o cinese, con il tagliando «ho letto». Traduzioni da far verificare a un mediatore.",
    "categoria": "giochi",
    "discipline": [
      "italiano L2",
      "inclusione"
    ],
    "ordine": "Strumenti per l'inclusione",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/avvisi.html",
    "anteprima": "mente-in-gioco-avvisi.png",
    "tag": [
      "NAI",
      "famiglie",
      "avvisi tradotti",
      "intercultura"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Lettura a voce evidenziata",
    "descrizione": "Si incolla un testo e la voce lo legge colorando la parola o la frase: velocità regolabile, carattere grande, si riparte toccando una parola.",
    "categoria": "giochi",
    "discipline": [
      "italiano",
      "sostegno"
    ],
    "ordine": "Strumenti compensativi",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/letturavoce.html",
    "anteprima": "mente-in-gioco-letturavoce.png",
    "tag": [
      "sintesi vocale",
      "lettura",
      "DSA",
      "strumento compensativo"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Spagnolo e francese",
    "descrizione": "Le prime parole con i simboli, l'ascolto con la voce del dispositivo, le frasi della classe e i numeri, in spagnolo o in francese. Dizionario illustrato da stampare.",
    "categoria": "giochi",
    "discipline": [
      "spagnolo",
      "francese"
    ],
    "ordine": "Lingue",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/lingue2.html",
    "anteprima": "mente-in-gioco-lingue2.png",
    "tag": [
      "spagnolo",
      "francese",
      "seconda lingua",
      "lessico"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Griglie di osservazione",
    "descrizione": "Otto aree (attenzione, funzioni esecutive, autonomia, comunicazione, relazione, lettura e scrittura, calcolo, motricità) con indicatori e frequenza, note, salvataggio sul dispositivo e stampa. Collegate ai giochi.",
    "categoria": "giochi",
    "discipline": [
      "sostegno",
      "trasversale"
    ],
    "ordine": "Per gli insegnanti",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/osservazione.html",
    "anteprima": "mente-in-gioco-osservazione.png",
    "tag": [
      "griglie di osservazione",
      "PDP",
      "PEI",
      "documentazione"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Per le famiglie",
    "descrizione": "Come usare Mente in gioco a casa in parole semplici: consigli, percorsi per età, pulsanti di accessibilità, domande frequenti e un volantino con il codice QR da dare alle famiglie.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Per gli insegnanti",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/famiglie.html",
    "anteprima": "mente-in-gioco-famiglie.png",
    "tag": [
      "famiglie",
      "uso a casa",
      "volantino",
      "QR"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Geometria: Pitagora, aree e cerchio",
    "descrizione": "Il teorema di Pitagora con le terne, le aree dei poligoni con il disegno, circonferenza e area del cerchio, le formule. Problemi da stampare con le soluzioni.",
    "categoria": "giochi",
    "discipline": [
      "matematica"
    ],
    "ordine": "Logica e numeri",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/geosec.html",
    "anteprima": "mente-in-gioco-geosec.png",
    "tag": [
      "Pitagora",
      "aree",
      "cerchio",
      "secondaria"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Scienze: cellula, corpo, materia, spazio",
    "descrizione": "La cellula animale e vegetale, gli apparati del corpo umano, i passaggi di stato con esempi, il Sistema solare e i moti della Terra. Schede da stampare.",
    "categoria": "giochi",
    "discipline": [
      "scienze"
    ],
    "ordine": "Scienze",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/scienzesec.html",
    "anteprima": "mente-in-gioco-scienzesec.png",
    "tag": [
      "cellula",
      "apparati",
      "passaggi di stato",
      "Sistema solare"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Storia: dal Medioevo al Novecento",
    "descrizione": "Gli eventi dal 476 al 1989: in quale epoca, in quale anno o secolo, in ordine cronologico, e i personaggi. Linea del tempo da stampare con le soluzioni.",
    "categoria": "giochi",
    "discipline": [
      "storia"
    ],
    "ordine": "Storia, geografia e musica",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/storiasec.html",
    "anteprima": "mente-in-gioco-storiasec.png",
    "tag": [
      "Medioevo",
      "età moderna",
      "linea del tempo",
      "secondaria"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Galleggia o affonda?",
    "descrizione": "Prevedi se un oggetto galleggia nell'acqua dolce o in quella molto salata, poi guardalo cadere: la densità spiegata con quindici oggetti di casa. Laboratorio con i liquidi e tabella delle previsioni da stampare.",
    "categoria": "giochi",
    "discipline": [
      "scienze"
    ],
    "ordine": "Scienze",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/galleggia.html",
    "anteprima": "mente-in-gioco-galleggia.png",
    "tag": [
      "galleggiamento",
      "densità",
      "esperimento",
      "previsione"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Circuiti elettrici",
    "descrizione": "Si accende o no? Conduttori e isolanti, interruttore aperto e chiuso, lampadine in serie e in parallelo. Laboratorio per provare il circuito e scheda dell'esperimento con pila e lampadina.",
    "categoria": "giochi",
    "discipline": [
      "scienze",
      "tecnologia"
    ],
    "ordine": "Scienze",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/circuiti.html",
    "anteprima": "mente-in-gioco-circuiti.png",
    "tag": [
      "circuito elettrico",
      "conduttori e isolanti",
      "serie e parallelo",
      "esperimento"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Leve e piano inclinato",
    "descrizione": "La leva in equilibrio con pesi e distanze, i tre generi di leva negli oggetti di tutti i giorni, il piano inclinato e l'attrito. Laboratorio della leva e scheda con righello e monete.",
    "categoria": "giochi",
    "discipline": [
      "scienze",
      "tecnologia"
    ],
    "ordine": "Scienze",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/leve.html",
    "anteprima": "mente-in-gioco-leve.png",
    "tag": [
      "leve",
      "equilibrio",
      "piano inclinato",
      "attrito"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Pendolo, ombre e suono",
    "descrizione": "Dove cade l'ombra e quanto è lunga, il ritmo del pendolo, suoni acuti e gravi, quanto è lontano il temporale. Laboratorio del pendolo e scheda con tre esperimenti da fare in classe.",
    "categoria": "giochi",
    "discipline": [
      "scienze"
    ],
    "ordine": "Scienze",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/pendolo.html",
    "anteprima": "mente-in-gioco-pendolo.png",
    "tag": [
      "pendolo",
      "ombre",
      "suono",
      "metodo sperimentale"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "La tavola periodica",
    "descrizione": "Nomi e simboli degli elementi, com'è fatto l'atomo, le famiglie di elementi, trova l'elemento nella tavola. Tavola da esplorare con la scheda di ogni elemento e foglio da completare.",
    "categoria": "giochi",
    "discipline": [
      "scienze"
    ],
    "ordine": "Scienze",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/tavola.html",
    "anteprima": "mente-in-gioco-tavola.png",
    "tag": [
      "tavola periodica",
      "elementi chimici",
      "atomo",
      "secondaria"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Atomi e molecole",
    "descrizione": "Costruisci acqua, anidride carbonica, metano e altre molecole con gli atomi, riconosci la formula, conta gli atomi con pedici e coefficienti, distingui elemento, composto e miscuglio. Scheda da stampare.",
    "categoria": "giochi",
    "discipline": [
      "scienze"
    ],
    "ordine": "Scienze",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/molecole.html",
    "anteprima": "mente-in-gioco-molecole.png",
    "tag": [
      "molecole",
      "formule chimiche",
      "composti",
      "miscugli"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Acidi, basi e trasformazioni",
    "descrizione": "La scala del pH con le sostanze di casa, l'indicatore di cavolo rosso nel laboratorio, trasformazioni fisiche e chimiche, passaggi di stato. Scheda dell'esperimento da fare in classe.",
    "categoria": "giochi",
    "discipline": [
      "scienze"
    ],
    "ordine": "Scienze",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/acidibasi.html",
    "anteprima": "mente-in-gioco-acidibasi.png",
    "tag": [
      "pH",
      "acidi e basi",
      "cavolo rosso",
      "trasformazioni chimiche"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Moto, forze ed energia",
    "descrizione": "Velocità con v = s/t, grafici spazio-tempo, peso e forze risultanti, forme di energia e fonti rinnovabili. Laboratorio con due auto e il loro grafico, verifica da stampare con le soluzioni.",
    "categoria": "giochi",
    "discipline": [
      "scienze",
      "matematica"
    ],
    "ordine": "Scienze",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/fisica.html",
    "anteprima": "mente-in-gioco-fisica.png",
    "tag": [
      "velocità",
      "grafici spazio-tempo",
      "forze",
      "energia"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "I geroglifici",
    "descrizione": "I segni dei suoni degli Egizi, ridisegnati in modo semplice: scrivi il tuo nome nel cartiglio e stampalo, leggi le parole, i numeri egizi. Tabella dei segni ed esercizi da stampare.",
    "categoria": "giochi",
    "discipline": [
      "storia"
    ],
    "ordine": "Storia, geografia e musica",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/geroglifici.html",
    "anteprima": "mente-in-gioco-geroglifici.png",
    "tag": [
      "geroglifici",
      "Egizi",
      "cartiglio",
      "scrittura"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "I numeri cuneiformi",
    "descrizione": "Chiodi e cunei dei Babilonesi: i numeri da 1 a 59, la base 60 con le posizioni, scrivi sulla tavoletta d'argilla, il 60 nelle ore e negli angoli. Scheda da stampare.",
    "categoria": "giochi",
    "discipline": [
      "storia",
      "matematica"
    ],
    "ordine": "Storia, geografia e musica",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/cuneiformi.html",
    "anteprima": "mente-in-gioco-cuneiformi.png",
    "tag": [
      "cuneiforme",
      "Babilonesi",
      "base 60",
      "valore posizionale"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Dall'alfabeto fenicio al nostro",
    "descrizione": "Dalle 22 lettere dei Fenici all'alfabeto greco, agli Etruschi e ai Romani: che cosa voleva dire ogni lettera, il viaggio della A, il tuo nome in greco. Tabella degli alfabeti da stampare.",
    "categoria": "giochi",
    "discipline": [
      "storia",
      "italiano"
    ],
    "ordine": "Storia, geografia e musica",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/alfabeti.html",
    "anteprima": "mente-in-gioco-alfabeti.png",
    "tag": [
      "alfabeto",
      "Fenici",
      "alfabeto greco",
      "Etruschi"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Numeri antichi a confronto",
    "descrizione": "Romani, Greci, Egizi e Babilonesi a confronto: quanto vale, di quale popolo è, come funziona ogni sistema, convertitore da 1 a 3999 e tabella da completare.",
    "categoria": "giochi",
    "discipline": [
      "storia",
      "matematica"
    ],
    "ordine": "Storia, geografia e musica",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/numeriantichi.html",
    "anteprima": "mente-in-gioco-numeriantichi.png",
    "tag": [
      "numeri romani",
      "numeri egizi",
      "sistemi di numerazione",
      "convertitore"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Gli scacchi",
    "descrizione": "Contro il computer a tre livelli o con un compagno, con tutte le regole: arrocco, en passant, promozione, scacco matto, stallo e patte. Guida in 17 lezioni, partite famose commentate mossa per mossa (l'Immortale, la partita dell'Opera), problemi di matto in una. Guida e formulario da stampare.",
    "categoria": "giochi",
    "discipline": [
      "matematica",
      "trasversale"
    ],
    "ordine": "Logica e strategia",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/scacchi.html",
    "anteprima": "mente-in-gioco-scacchi.png",
    "tag": [
      "scacchi",
      "strategia",
      "partite famose",
      "problemi di scacchi"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "La dama italiana",
    "descrizione": "Presa obbligatoria, la pedina che non mangia la dama e le quattro regole di precedenza: contro il computer a tre livelli o in due. Guida in 12 lezioni, partite dimostrative mossa per mossa, problemi sulla presa giusta. Guida da stampare.",
    "categoria": "giochi",
    "discipline": [
      "matematica",
      "trasversale"
    ],
    "ordine": "Logica e strategia",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/dama.html",
    "anteprima": "mente-in-gioco-dama.png",
    "tag": [
      "dama italiana",
      "strategia",
      "presa obbligatoria",
      "regole"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "L'Europa",
    "descrizione": "Quarantadue Paesi sulla carta muta: trova lo Stato, riconosci il nome, abbina la capitale, chi fa parte dell'Unione europea e chi usa l'euro. Lingue e curiosità per ogni Paese, carte mute da stampare.",
    "categoria": "giochi",
    "discipline": [
      "geografia"
    ],
    "ordine": "Storia, geografia e musica",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/europa.html",
    "anteprima": "mente-in-gioco-europa.png",
    "tag": [
      "Europa",
      "capitali",
      "Unione europea",
      "carta muta"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Laboratorio musicale",
    "descrizione": "Compositore a griglia con melodia, percussioni e ritmi del mondo, disegna una linea e ascoltala, accordi e arpeggi sul pianoforte, le onde del suono con il microfono facoltativo. Tutto sintetizzato nel browser, griglia da stampare.",
    "categoria": "giochi",
    "discipline": [
      "musica"
    ],
    "ordine": "Storia, geografia e musica",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/musicalab.html",
    "anteprima": "mente-in-gioco-musicalab.png",
    "tag": [
      "compositore",
      "ritmi del mondo",
      "accordi",
      "suono"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Musica: ritmo e strumenti",
    "descrizione": "Le durate delle note e delle pause, completa la battuta in quattro quarti, il dettato ritmico da ascoltare, ventidue strumenti divisi in cinque famiglie. Schede da stampare.",
    "categoria": "giochi",
    "discipline": [
      "musica"
    ],
    "ordine": "Storia, geografia e musica",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/musica.html",
    "anteprima": "mente-in-gioco-musica.png",
    "tag": [
      "durate",
      "battuta",
      "dettato ritmico",
      "strumenti musicali"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Laboratorio d'arte",
    "descrizione": "Pixel art, mandala con lo specchio radiale, puntinismo, prospettiva con il punto di fuga, punto, linea e superficie con le consegne. Il disegno si stampa, con le schede da colorare e completare.",
    "categoria": "giochi",
    "discipline": [
      "arte e immagine"
    ],
    "ordine": "Storia, geografia e musica",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/artelab.html",
    "anteprima": "mente-in-gioco-artelab.png",
    "tag": [
      "pixel art",
      "mandala",
      "prospettiva",
      "punto linea superficie"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Tecnologia",
    "descrizione": "Proiezioni ortogonali di solidi fatti di cubetti, materiali e loro proprietà, da dove vengono le materie prime, la scala di riduzione, gli strumenti del disegno tecnico. Schede con le soluzioni.",
    "categoria": "giochi",
    "discipline": [
      "tecnologia"
    ],
    "ordine": "Scienze",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/tecnologia.html",
    "anteprima": "mente-in-gioco-tecnologia.png",
    "tag": [
      "proiezioni ortogonali",
      "materiali",
      "scale di riduzione",
      "disegno tecnico"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "English grammar",
    "descrizione": "To be, have got, present simple e continuous, past simple: frasi sempre nuove da completare, con la regola a portata di mano. Esercizi da stampare con le soluzioni.",
    "categoria": "giochi",
    "discipline": [
      "inglese"
    ],
    "ordine": "Lingue",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/englishgrammar.html",
    "anteprima": "mente-in-gioco-englishgrammar.png",
    "tag": [
      "grammatica inglese",
      "to be",
      "present simple",
      "past simple"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Metodo di studio",
    "descrizione": "Otto testi originali per allenarsi: sottolinea le parole chiave, scegli il titolo, completa la mappa, trova il riassunto migliore e le strategie per studiare. Schede da stampare.",
    "categoria": "giochi",
    "discipline": [
      "italiano",
      "trasversale"
    ],
    "ordine": "Metodo di studio",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/metodostudio.html",
    "anteprima": "mente-in-gioco-metodostudio.png",
    "tag": [
      "metodo di studio",
      "parole chiave",
      "mappe",
      "riassunto"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Cittadini digitali",
    "descrizione": "Notizie vere e false, che cosa resta privato, casi di vita online da risolvere, i segnali di pericolo e l'intelligenza artificiale usata bene. Schede per la discussione in classe.",
    "categoria": "giochi",
    "discipline": [
      "educazione civica",
      "tecnologia"
    ],
    "ordine": "Internet e sicurezza",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/digitalesec.html",
    "anteprima": "mente-in-gioco-digitalesec.png",
    "tag": [
      "educazione digitale",
      "fake news",
      "privacy",
      "intelligenza artificiale"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Emozioni e abilità sociali",
    "descrizione": "Riconoscere le emozioni, che cosa provo in una situazione, mettersi nei panni degli altri, le abilità sociali di ogni giorno e il termometro delle emozioni. Carte e termometro da stampare.",
    "categoria": "giochi",
    "discipline": [
      "trasversale",
      "sostegno"
    ],
    "ordine": "Salute e benessere",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/emozionisoc.html",
    "anteprima": "mente-in-gioco-emozionisoc.png",
    "tag": [
      "emozioni",
      "abilità sociali",
      "empatia",
      "termometro delle emozioni"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Orientamento",
    "descrizione": "Un questionario sugli interessi con il profilo in sei aree, i mestieri e che cosa serve per farli, come funziona la scuola superiore in Italia, i percorsi possibili. Profilo da stampare per il colloquio.",
    "categoria": "giochi",
    "discipline": [
      "trasversale"
    ],
    "ordine": "Per gli insegnanti",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/orientamento.html",
    "anteprima": "mente-in-gioco-orientamento.png",
    "tag": [
      "orientamento",
      "interessi",
      "mestieri",
      "scuola superiore"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Altri giochi da tavolo",
    "descrizione": "Otello, il mulino, punti e quadratini e il gioco del Nim, contro il computer a tre livelli o in due, con le regole e un trucco per ognuno. Regole e tavolieri da stampare.",
    "categoria": "giochi",
    "discipline": [
      "matematica",
      "trasversale"
    ],
    "ordine": "Logica e strategia",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/giochitavolo.html",
    "anteprima": "mente-in-gioco-giochitavolo.png",
    "tag": [
      "Otello",
      "mulino",
      "Nim",
      "strategia"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Enigmistica",
    "descrizione": "Rebus con le iniziali dei simboli, anagrammi, la parola nascosta nella parola e la catena di parole, con i simboli ADELIA. Schede da stampare con le soluzioni.",
    "categoria": "giochi",
    "discipline": [
      "italiano"
    ],
    "ordine": "Italiano",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/enigmistica.html",
    "anteprima": "mente-in-gioco-enigmistica.png",
    "tag": [
      "rebus",
      "anagrammi",
      "giochi di parole",
      "simboli"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Chi fa questo verso?",
    "descrizione": "Si ascolta il verso e si tocca l'animale, si guarda l'animale e si sceglie come fa, si tocca l'animale nominato. Con la voce, i simboli ADELIA e la CAA già attiva; scheda da collegare e colorare.",
    "categoria": "giochi",
    "discipline": [
      "infanzia"
    ],
    "ordine": "Infanzia e primaria",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/versi.html",
    "anteprima": "mente-in-gioco-versi.png",
    "tag": [
      "animali",
      "versi",
      "ascolto",
      "CAA"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Sopra, sotto, dentro, fuori",
    "descrizione": "Le posizioni nello spazio con la scena disegnata: sopra e sotto, dentro e fuori, vicino e lontano. Si tocca la scena giusta o si dice dov'è l'oggetto. Scheda da colorare e disegnare.",
    "categoria": "giochi",
    "discipline": [
      "infanzia"
    ],
    "ordine": "Infanzia e primaria",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/posizioni.html",
    "anteprima": "mente-in-gioco-posizioni.png",
    "tag": [
      "concetti topologici",
      "sopra sotto",
      "dentro fuori",
      "CAA"
    ],
    "data": "2026-12"
  },
  {
    "titolo": "Che cosa va insieme?",
    "descrizione": "Lo spazzolino con il dentifricio, la porta con la chiave: abbinare gli oggetti che si usano insieme, a che cosa serve, memory delle coppie. Scheda da collegare.",
    "categoria": "giochi",
    "discipline": [
      "infanzia"
    ],
    "ordine": "Infanzia e primaria",
    "formato": "pagina",
    "pagina": "../mente-in-gioco/coppie.html",
    "anteprima": "mente-in-gioco-coppie.png",
    "tag": [
      "oggetti quotidiani",
      "abbinamenti",
      "memory",
      "CAA"
    ],
    "data": "2026-12"
  }
]/*FINE-ELENCO*/;
