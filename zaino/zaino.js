/* Lo zaino smart: per aggiungere uno strumento copia una riga dentro "voci".
   tipo: "sito" | "app" | "software" | "materiale" · costo: "gratis" | "freemium" | "a pagamento" */
window.ZAINO = {
  aggiornata: "dicembre 2026",
  tasche: [
    { id:"ia", nome:"Assistenti IA", ico:"🤖", colore:"#003087",
      intro:"Assistenti e strumenti di IA generativa per preparare lezioni, materiali e verifiche. Prima di usarli con gli alunni controlla l'età minima e il regolamento IA della tua scuola. «Per il docente»: da usare per preparare. «Anche con gli alunni»: pensato anche per la classe, di solito con l'account della scuola.",
      voci:[
        {nome:"ChatGPT", ia:true, uso:"docente", url:"https://chatgpt.com", tipo:"app", costo:"freemium", desc:"Assistente di OpenAI per scrivere, riassumere, semplificare testi e progettare attività."},
        {nome:"Gemini", ia:true, uso:"classe", url:"https://gemini.google.com", tipo:"app", costo:"freemium", desc:"L'assistente di Google, disponibile anche dentro Google Workspace for Education."},
        {nome:"Gemini Notebook (ex NotebookLM)", ia:true, uso:"classe", url:"https://notebooklm.google.com", tipo:"app", costo:"gratis", desc:"Carichi i tuoi documenti e l'IA risponde solo su quelli: sintesi, mappe, quiz, podcast e video. Da luglio 2026 NotebookLM si chiama così."},
        {nome:"Claude", ia:true, uso:"docente", url:"https://claude.ai", tipo:"app", costo:"freemium", desc:"Assistente di Anthropic, utile per testi lunghi, documenti e piccoli strumenti interattivi."},
        {nome:"Microsoft Copilot", ia:true, uso:"docente", url:"https://copilot.microsoft.com", tipo:"app", costo:"freemium", desc:"L'assistente di Microsoft, integrato in Microsoft 365. Crea anche immagini, inviti e locandine (ha preso il posto di Microsoft Designer)."},
        {nome:"Perplexity", ia:true, uso:"docente", url:"https://www.perplexity.ai", tipo:"app", costo:"freemium", desc:"Motore di ricerca con IA che risponde citando le fonti."},
                {nome:"L'IA a scuola: la mia sintesi", url:"../materiali/file/intelligenza-artificiale-a-scuola-sintesi.pdf", tipo:"materiale", costo:"gratis", desc:"AI Act, GDPR, legge 132/2025, linee guida AgID e MIM, ruoli e documenti da predisporre."}
      ]},
    { id:"piattaforme", nome:"Piattaforme IA per docenti", ico:"🏫", colore:"#0B6E99",
      intro:"Ambienti pensati per la scuola che usano l'IA per preparare lezioni, adattare materiali e creare verifiche.",
      voci:[
        {nome:"MagicSchool", ia:true, uso:"classe", url:"https://www.magicschool.ai", tipo:"app", costo:"freemium", desc:"Decine di strumenti per i docenti: rubriche, adattamenti, domande, mail alle famiglie."},
        {nome:"Brisk Teaching", ia:true, uso:"docente", url:"https://www.briskteaching.com", tipo:"app", costo:"freemium", desc:"Estensione per Chrome: crea quiz, livella testi e dà feedback dentro Google Documenti."},
        {nome:"Eduaide", ia:true, uso:"docente", url:"https://www.eduaide.ai", tipo:"app", costo:"freemium", desc:"Generatore di attività, organizzatori grafici e materiali per la lezione."},
        {nome:"SchoolAI", ia:true, uso:"classe", url:"https://schoolai.com", tipo:"app", costo:"freemium", desc:"Spazi con un assistente IA guidato dal docente, da usare con la classe."},
        {nome:"Khanmigo", ia:true, uso:"classe", url:"https://www.khanmigo.ai", tipo:"app", costo:"freemium", desc:"Il tutor di Khan Academy che guida con domande invece di dare la risposta."},
      ]},
    { id:"testi", nome:"Leggere, scrivere e semplificare", ico:"✍️", colore:"#2E8B57",
      intro:"Strumenti con IA per adattare i testi, sostenere la lettura e scomporre i compiti: molto utili per la didattica inclusiva.",
      voci:[
        {nome:"Diffit", ia:true, uso:"docente", url:"https://web.diffit.me", tipo:"sito", costo:"freemium", desc:"Riscrive un testo a diversi livelli di lettura e prepara domande e vocabolario."},
        {nome:"Goblin Tools", ia:true, uso:"docente", url:"https://goblin.tools", tipo:"sito", costo:"gratis", desc:"Scompone un compito in piccoli passi, stima i tempi e rende più chiaro il tono di un testo."},
        {nome:"Algor Education", ia:true, uso:"classe", url:"https://www.algoreducation.com", tipo:"app", costo:"freemium", desc:"Trasforma testi e PDF in mappe concettuali modificabili; nata pensando agli studenti con DSA."},
        {nome:"Reading Coach", ia:true, uso:"classe", url:"https://coach.microsoft.com", tipo:"app", costo:"gratis", desc:"Lettura ad alta voce con correzione personalizzata e storie generate su misura."},
        {nome:"Read Along", ia:true, uso:"classe", url:"https://readalong.google.com", tipo:"app", costo:"gratis", desc:"L'app di Google con un'assistente che ascolta il bambino mentre legge e lo aiuta."},
        {nome:"DeepL", ia:true, uso:"docente", url:"https://www.deepl.com", tipo:"app", costo:"freemium", desc:"Traduttore accurato, utile anche per comunicare con le famiglie che non parlano italiano."},
        {nome:"Twee", ia:true, uso:"docente", url:"https://twee.com", tipo:"sito", costo:"freemium", desc:"Attività per le lingue straniere a partire da un testo o da un video."}
      ]},
    { id:"immagini", nome:"Immagini con IA", ico:"🖼️", colore:"#E07A1F",
      intro:"Per creare illustrazioni, schemi e grafiche partendo da una descrizione. Molti servizi richiedono un'età minima: usali come docente per preparare i materiali.",
      voci:[
        {nome:"Canva Magic Media", ia:true, uso:"docente", url:"https://www.canva.com/ai-image-generator/", tipo:"app", costo:"freemium", desc:"Genera immagini e grafiche dentro Canva, gratis con Canva for Education."},
        {nome:"Adobe Firefly", ia:true, uso:"docente", url:"https://firefly.adobe.com", tipo:"app", costo:"freemium", desc:"Immagini ed effetti generati da Adobe, con un'attenzione dichiarata ai diritti d'uso."},
        {nome:"Ideogram", ia:true, uso:"docente", url:"https://ideogram.ai", tipo:"sito", costo:"freemium", desc:"Generatore di immagini che riesce bene anche con le scritte dentro l'immagine."},
        {nome:"Napkin", ia:true, uso:"docente", url:"https://www.napkin.ai", tipo:"sito", costo:"freemium", desc:"Trasforma un testo in schemi, diagrammi e infografiche modificabili."}
      ]},
    { id:"av", nome:"Video e audio con IA", ico:"🎧", colore:"#B23A6F",
      intro:"Voci, musiche, sottotitoli e video. Sono strumenti per il docente: controlla sempre età minima e uso dei dati prima di coinvolgere gli alunni.",
      voci:[
        {nome:"Suno", ia:true, uso:"docente", url:"https://suno.com", tipo:"app", costo:"freemium", desc:"Canzoni complete da un testo: utile per filastrocche e canzoni di classe."},
        {nome:"ElevenLabs", ia:true, uso:"docente", url:"https://elevenlabs.io", tipo:"app", costo:"freemium", desc:"Voci sintetiche molto naturali per letture, audiolibri e materiali accessibili."},
        {nome:"CapCut", ia:true, uso:"docente", url:"https://www.capcut.com", tipo:"app", costo:"freemium", desc:"Montaggio video con sottotitoli automatici."},
        {nome:"HeyGen", ia:true, uso:"docente", url:"https://www.heygen.com", tipo:"app", costo:"freemium", desc:"Video con avatar parlanti e traduzione del parlato in altre lingue."}
      ]},
    { id:"presentazioni", nome:"Presentazioni", ico:"📊", colore:"#5A4FCF",
      intro:"Presentazioni e lezioni interattive, anche generate dall'IA a partire da un argomento o da un testo.",
      voci:[
        {nome:"Gamma", ia:true, uso:"docente", url:"https://gamma.app", tipo:"app", costo:"freemium", desc:"Presentazioni, documenti e pagine web generati da un argomento o da appunti."},
        {nome:"Curipod", ia:true, uso:"classe", url:"https://curipod.com", tipo:"app", costo:"freemium", desc:"Lezioni interattive con sondaggi, nuvole di parole e disegni degli alunni."},
        {nome:"Mentimeter", ia:true, uso:"classe", url:"https://www.mentimeter.com", tipo:"sito", costo:"freemium", desc:"Sondaggi e domande in diretta durante la lezione, con bozze create dall'IA."},
        {nome:"Prezi", url:"https://prezi.com", tipo:"sito", costo:"freemium", desc:"Presentazioni non lineari con lo zoom; nella versione gratuita i lavori sono pubblici."},
        {nome:"Canva Magic Design", ia:true, uso:"docente", url:"https://www.canva.com/magic-design/", tipo:"app", costo:"freemium", desc:"Una presentazione completa da una richiesta, da rifinire a mano."}
      ]},
    { id:"caa", nome:"CAA e inclusione", ico:"🗣️", colore:"#1D9E75",
      intro:"Simboli, materiali e strumenti per la Comunicazione Aumentativa Alternativa e la documentazione dell'inclusione.",
      voci:[
        {nome:"ARASAAC", url:"https://arasaac.org", tipo:"sito", costo:"gratis", desc:"Il grande archivio di pittogrammi per la CAA, con licenza CC BY-NC-SA."},
        {nome:"AraWord", url:"https://sourceforge.net/projects/araword/", tipo:"software", costo:"gratis", desc:"Videoscrittura che mette il simbolo ARASAAC sopra ogni parola. Per Windows e Linux; non è più aggiornato, ma funziona ancora."},
        {nome:"EserciziPerLaMente", url:"https://www.retiaperte.it/eserciziperlamente/", tipo:"software", costo:"gratis", desc:"Circa 25 esercizi per allenare attenzione, memoria, funzioni esecutive e abilità visuo-spaziali (Stroop, Torre di Hanoi, memoria di matrici...), con difficoltà regolabile. Creato dal logopedista Gian Luca Spesso. Solo Windows: si scarica lo zip e si avvia senza installare."},
        {nome:"GameCenter di Training Cognitivo", url:"https://gamecenter.trainingcognitivo.com", tipo:"sito", costo:"a pagamento", desc:"Quasi 600 giochi online per logopedia e potenziamento (lettura, linguaggio, memoria, attenzione, funzioni esecutive, matematica, italiano L2) e due generatori di schede stampabili e carte personalizzate. I link ai giochi si condividono con le famiglie senza account. Alcuni giochi demo sono liberi, il resto è in abbonamento."},
        {nome:"Comunicatore CAA", url:"../mente-in-gioco/comunicatore.html", tipo:"materiale", costo:"gratis", desc:"Una tabella che parla a tutto schermo: la frase si compone in alto e la voce la legge. Caselle modificabili."},
        {nome:"Tabelle CAA a tema", url:"../mente-in-gioco/tabellecaa.html", tipo:"materiale", costo:"gratis", desc:"Mensa, gioco, bagno, emozioni, aula e uscita: le parole di base sempre nello stesso posto, con la voce."},
        {nome:"Agenda visiva", url:"../mente-in-gioco/agenda.html", tipo:"materiale", costo:"gratis", desc:"La giornata in simboli: che cosa c'è adesso, che cosa viene dopo, che cosa è già fatto."},
        {nome:"Materiale in CAA", url:"../materiali/index.html#cat=caa", tipo:"materiale", costo:"gratis", desc:"Le mie storie sociali, fiabe e schede in simboli, divise per disciplina e argomento."},
        {nome:"Guida pratica alla CAA", url:"../caa_inclusione.html", tipo:"materiale", costo:"gratis", desc:"Guida operativa sulla CAA a scuola: Boardmaker, PECS, task analysis e storie sociali."},
        {nome:"Leggere una diagnosi", url:"../linee_guida_lettura_diagnosi.html", tipo:"materiale", costo:"gratis", desc:"Linee guida per leggere la documentazione clinica e passare alla progettazione."},
        {nome:"Buone prassi DSA e BES", url:"../buone_prassi_dsa_bes.html", tipo:"materiale", costo:"gratis", desc:"Strategie e strumenti per gli alunni con DSA e con BES."},
        {nome:"Griglia ICF-CY", url:"../griglia_icf_cy.html", tipo:"materiale", costo:"gratis", desc:"Una griglia di osservazione costruita sulle categorie ICF-CY."},
        {nome:"Valutare gli obiettivi del PEI", url:"../valutazione_disabilita.html", tipo:"materiale", costo:"gratis", desc:"Uno strumento per la valutazione analitica degli obiettivi del PEI."}
      ]},
    { id:"coding", nome:"Robotica e coding", ico:"🧩", colore:"#C8A84B",
      intro:"Programmazione a blocchi, pensiero computazionale e robotica educativa, dall'infanzia in su.",
      voci:[
        {nome:"Scratch", url:"https://scratch.mit.edu", tipo:"app", costo:"gratis", desc:"Programmazione a blocchi del MIT per creare storie, giochi e animazioni."},
        {nome:"ScratchJr", url:"https://www.scratchjr.org", tipo:"app", costo:"gratis", desc:"La versione di Scratch per i più piccoli, su tablet."},
        {nome:"Code.org", url:"https://code.org", tipo:"sito", costo:"gratis", desc:"Percorsi di coding guidati, compresa l'Ora del Codice."},
        {nome:"Programma il Futuro", url:"https://programmailfuturo.it", tipo:"sito", costo:"gratis", desc:"Il progetto italiano per il pensiero computazionale nelle scuole."},
        {nome:"CodeMOOC", url:"https://codemooc.org", tipo:"sito", costo:"gratis", desc:"Coding unplugged e risorse per la scuola primaria."},
        {nome:"Blockly Games", url:"https://blockly.games", tipo:"sito", costo:"gratis", desc:"Giochi a blocchi per imparare a programmare in autonomia."},
        {nome:"LEGO Education SPIKE", url:"https://education.lego.com", tipo:"software", costo:"gratis", desc:"App e lezioni per SPIKE Essential e SPIKE Prime (i kit si acquistano a parte)."},
        {nome:"Bee-Bot e Blue-Bot", url:"https://apps.apple.com/it/app/blue-bot/id957753068", tipo:"app", costo:"gratis", desc:"I robot ape per la scuola dell'infanzia e primaria; l'app Blue-Bot li programma via Bluetooth o in versione virtuale."}
      ]},
    { id:"gioco", nome:"Giochi e quiz", ico:"🎲", colore:"#7B4FA0",
      intro:"Attività interattive, quiz e giochi per ripassare e valutare in modo leggero.",
      voci:[
        {nome:"Mente in gioco", url:"../mente-in-gioco/index.html", tipo:"materiale", costo:"gratis", desc:"I miei giochi gratuiti per funzioni esecutive, attenzione, memoria, discipline e coding, con i simboli CAA ADELIA."},
        {nome:"Wordwall", ia:true, uso:"classe", url:"https://wordwall.net", tipo:"sito", costo:"freemium", desc:"Crei in pochi minuti quiz, abbinamenti, ruote e cruciverba stampabili."},
        {nome:"GCompris", url:"https://gcompris.net", tipo:"software", costo:"gratis", desc:"Più di 100 attività per i primi apprendimenti: lettura, numeri, mouse e tastiera. Software libero, anche in italiano."},
        {nome:"Interland", url:"https://beinternetawesome.withgoogle.com/it_it/interland", tipo:"sito", costo:"gratis", desc:"Il gioco di Google per imparare a stare sicuri in rete: password, privacy, gentilezza online."},
        {nome:"LearningApps", url:"https://learningapps.org", tipo:"sito", costo:"gratis", desc:"Esercizi interattivi già pronti o da costruire, con molte attività in italiano."},
        {nome:"Kahoot!", ia:true, uso:"classe", url:"https://kahoot.com", tipo:"app", costo:"freemium", desc:"Quiz a tempo da giocare in classe con il proiettore."},
        {nome:"Wayground (ex Quizizz)", ia:true, uso:"classe", url:"https://wayground.com", tipo:"sito", costo:"freemium", desc:"Quiz e lezioni interattive da giocare in classe o da assegnare a casa; l'IA li genera anche da un PDF, un video o un testo."},
        {nome:"Panquiz", ia:true, uso:"classe", url:"https://www.panquiz.com", tipo:"sito", costo:"a pagamento", desc:"Quiz dal vivo in classe e verifiche stampabili, nato in Italia. Gli alunni entrano con un PIN, senza account. L'IA crea domande da testi, documenti e video. Prova gratuita di 15 giorni, poi abbonamento."},
        {nome:"Blooket", url:"https://www.blooket.com", tipo:"sito", costo:"freemium", desc:"Quiz in forma di gioco, a squadre o in autonomia."},
        {nome:"Genially", ia:true, uso:"classe", url:"https://genially.com", tipo:"sito", costo:"freemium", desc:"Escape room, giochi e presentazioni interattive."}
      ]},
    { id:"mappe", nome:"Mappe e bacheche", ico:"🗺️", colore:"#2B7BB9",
      intro:"Mappe concettuali, mentali e bacheche condivise per organizzare idee e contenuti.",
      voci:[
        {nome:"Padlet", ia:true, uso:"classe", url:"https://padlet.com", tipo:"sito", costo:"freemium", desc:"Bacheche condivise per raccogliere idee, link, foto e lavori."},
        {nome:"Miro", ia:true, uso:"docente", url:"https://miro.com", tipo:"sito", costo:"freemium", desc:"Lavagna online infinita per mappe e lavoro di gruppo."},
        {nome:"MindMeister", ia:true, uso:"docente", url:"https://www.mindmeister.com", tipo:"sito", costo:"freemium", desc:"Mappe mentali online, anche condivise."},
        {nome:"Coggle", url:"https://coggle.it", tipo:"sito", costo:"freemium", desc:"Mappe mentali semplici e colorate."},
        {nome:"MindMup", url:"https://www.mindmup.com", tipo:"sito", costo:"freemium", desc:"Mappe mentali gratuite nel browser, salvabili su Google Drive."},
        {nome:"Il mio codice colori", url:"../materiali/file/il-mio-codice-colori.pdf", tipo:"materiale", costo:"gratis", desc:"Il metodo di studio con gli evidenziatori, con i cartoncini da ritagliare."}
      ]},
    { id:"racconto", nome:"Storytelling, fumetti e video", ico:"🎬", colore:"#D9534F",
      intro:"Libri digitali, fumetti, animazioni, audio e video da creare con gli alunni.",
      voci:[
        {nome:"Book Creator", ia:true, uso:"classe", url:"https://bookcreator.com", tipo:"app", costo:"freemium", desc:"Libri digitali con testo, immagini, audio e video."},
        {nome:"StoryJumper", url:"https://www.storyjumper.com", tipo:"sito", costo:"freemium", desc:"Albi illustrati online da scrivere e registrare."},
        {nome:"Canva", ia:true, uso:"classe", url:"https://www.canva.com/education/", tipo:"app", costo:"gratis", desc:"Grafica, presentazioni e video; gratuito per docenti e studenti con Canva for Education."},
        {nome:"Adobe Express", ia:true, uso:"docente", url:"https://www.adobe.com/express/", tipo:"app", costo:"freemium", desc:"Grafiche, video brevi e pagine web."},
        {nome:"ChatterPix Kids", url:"https://apps.apple.com/it/app/chatterpix-kids/id734046126", tipo:"app", costo:"gratis", desc:"Fai parlare un disegno o una foto: tracci la bocca e registri la voce. Solo iPad e iPhone."},
        {nome:"Powtoon", url:"https://www.powtoon.com", tipo:"sito", costo:"freemium", desc:"Video animati e cartoni esplicativi con personaggi già pronti."},
        {nome:"ToonyTool", url:"https://www.toonytool.com", tipo:"sito", costo:"gratis", desc:"Vignette singole con fumetti in pochi clic; semplice ma un po' datato."},
        {nome:"VideoPad", url:"https://www.nchsoftware.com/videopad/it/", tipo:"software", costo:"freemium", desc:"Montaggio video da installare su Windows e Mac, gratuito per uso non commerciale."},
        {nome:"Audacity", url:"https://www.audacityteam.org", tipo:"software", costo:"gratis", desc:"Registrare e montare audio: letture, podcast di classe, audiolibri. Software libero."}
      ]},
    { id:"realta", nome:"Realtà aumentata e virtuale", ico:"🥽", colore:"#127C7C",
      intro:"Mondi 3D, immagini a 360° e oggetti in realtà aumentata da esplorare e costruire con la classe.",
      voci:[
        {nome:"CoSpaces Edu", url:"https://cospaces.io/edu/", tipo:"app", costo:"freemium", desc:"Gli alunni costruiscono scene 3D e realtà virtuale e le animano con il coding a blocchi."},
        {nome:"Minecraft Education", url:"https://education.minecraft.net", tipo:"software", costo:"a pagamento", desc:"Il mondo di Minecraft con lezioni di matematica, storia, coding e cittadinanza; incluso in molte licenze Microsoft 365 per la scuola."},
        {nome:"ThingLink", url:"https://www.thinglink.com", tipo:"sito", costo:"freemium", desc:"Immagini, video e foto a 360° arricchiti con punti cliccabili: testi, audio, link."},
        {nome:"Arloopa", url:"https://arloopa.com", tipo:"app", costo:"freemium", desc:"App di realtà aumentata con oggetti 3D (animali, pianeti, monumenti) da far comparire in classe."}
      ]},
    { id:"classe", nome:"Organizzare la classe", ico:"🗂️", colore:"#6B7A8F",
      intro:"Strumenti per gestire il tempo, i turni e i progetti, in classe e tra colleghi.",
      voci:[
        {nome:"Lavagna di classe", url:"../mente-in-gioco/lavagna.html", tipo:"materiale", costo:"gratis", desc:"La mia lavagna per la LIM: timer visivo, orologio, calendario, orario, sorteggio, semaforo del rumore."},
        {nome:"Classroom English", url:"../mente-in-gioco/classroom.html", tipo:"materiale", costo:"gratis", desc:"Le frasi di classe in inglese con i simboli e la voce: saluti, richieste, comandi, come sto."},
        {nome:"Classroomscreen", url:"https://classroomscreen.com", tipo:"sito", costo:"freemium", desc:"La lavagna da proiettare con timer, semaforo del rumore, sorteggio dei nomi e consegne."},
        {nome:"Trello", url:"https://trello.com", tipo:"sito", costo:"freemium", desc:"Bacheche a colonne per organizzare progetti, compiti e lavori di gruppo."}
      ]},
    { id:"docenti", nome:"Per i docenti", ico:"🎓", colore:"#00205c",
      intro:"Siti istituzionali, formazione e i miei spazi di approfondimento.",
      voci:[
        {nome:"Ministero dell'Istruzione e del Merito", url:"https://www.mim.gov.it", tipo:"sito", costo:"gratis", desc:"Norme, note e linee guida ufficiali."},
        {nome:"INDIRE", url:"https://www.indire.it", tipo:"sito", costo:"gratis", desc:"Ricerca, innovazione didattica e documentazione delle esperienze."},
        {nome:"Scuola Futura", url:"https://scuolafutura.pubblica.istruzione.it", tipo:"sito", costo:"gratis", desc:"La piattaforma dei corsi di formazione del PNRR."},
        {nome:"Formazione", url:"../formazione/index.html", tipo:"materiale", costo:"gratis", desc:"I miei percorsi di formazione su inclusione, CAA e tecnologie."},
        {nome:"Letture scientifiche", url:"../biblioteca/index.html", tipo:"materiale", costo:"gratis", desc:"Recensioni e sintesi di libri e studi per docenti."},
        {nome:"Il sostegno raccontato senza filtri", url:"../podcast.html", tipo:"materiale", costo:"gratis", desc:"Il mio podcast sulla scuola e l'inclusione."}
      ]}
  ]
};
