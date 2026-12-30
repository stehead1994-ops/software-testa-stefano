/* Lo zaino smart: per aggiungere uno strumento copia una riga dentro "voci".
   tipo: "sito" | "app" | "software" | "materiale" · costo: "gratis" | "freemium" | "a pagamento"
   acc (facoltativo): "nessuno" | "personale" | "scuola" · da compilare solo dopo aver verificato lo strumento */
window.ZAINO = {
  aggiornata: "dicembre 2026",
  /* Segnalazioni: strumenti segnalati di recente. Se vengono usati e si rivelano utili passano in una tasca. */
  novita: [
    {nome:"Jigsaway", uso:"docente", url:"https://jigsaway.com", tipo:"sito", costo:"gratis", acc:"nessuno", quando:"dicembre 2026", desc:"Puzzle online da 4 a 1.000 pezzi: carichi un tuo disegno e lo ricomponete insieme alla LIM, senza registrarti. Pulsanti per ora in inglese. Nel banner scegli «Essentials only» e, se apri una stanza di gioco, togli la chat."},
    {nome:"Sassuovo", uso:"classe", url:"https://web.sassuovo.app/", tipo:"sito", costo:"gratis", acc:"nessuno", quando:"dicembre 2026", desc:"Giochi guidati dalla voce per avvicinare i bambini dai 3 agli 8 anni a lettere, parole e numeri. Gratuito e senza pubblicità. Il profilo del bambino resta nel browser. Con Chrome o Edge le frasi lette passano dal servizio di voce online: nelle impostazioni scegli una voce locale, oppure usa un soprannome."}
  ],
  tasche: [
    { id:"ia", nome:"Assistenti IA", ico:"🤖", colore:"#003087",
      intro:"Assistenti e strumenti di IA generativa per preparare lezioni, materiali e verifiche. Prima di usarli con gli alunni controlla l'età minima e il regolamento IA della tua scuola. «Per il docente»: da usare per preparare. «Anche con gli alunni»: pensato anche per la classe, di solito con l'account della scuola.",
      voci:[
        {nome:"ChatGPT", ia:true, uso:"docente", url:"https://chatgpt.com", tipo:"app", costo:"freemium", acc:"personale", desc:"Assistente di OpenAI per scrivere, riassumere, semplificare testi e progettare attività."},
        {nome:"Gemini", ia:true, uso:"classe", url:"https://gemini.google.com", tipo:"app", costo:"freemium", acc:"scuola", desc:"L'assistente di Google, disponibile anche dentro Google Workspace for Education."},
        {nome:"Gemini Notebook (ex NotebookLM)", ia:true, uso:"classe", url:"https://notebooklm.google.com", tipo:"app", costo:"gratis", desc:"Carichi i tuoi documenti e l'IA risponde solo su quelli: sintesi, mappe, quiz, podcast e video. Da luglio 2026 NotebookLM si chiama così."},
        {nome:"Claude", ia:true, uso:"docente", url:"https://claude.ai", tipo:"app", costo:"freemium", acc:"personale", desc:"Assistente di Anthropic, utile per testi lunghi, documenti e piccoli strumenti interattivi."},
        {nome:"Microsoft Copilot", ia:true, uso:"docente", url:"https://copilot.microsoft.com", tipo:"app", costo:"freemium", acc:"scuola", desc:"L'assistente di Microsoft, integrato in Microsoft 365. Crea anche immagini, inviti e locandine (ha preso il posto di Microsoft Designer)."},
        {nome:"Perplexity", ia:true, uso:"docente", url:"https://www.perplexity.ai", tipo:"app", costo:"freemium", desc:"Motore di ricerca con IA che risponde citando le fonti."},
                {nome:"L'IA a scuola: la mia sintesi", url:"../materiali/file/intelligenza-artificiale-a-scuola-sintesi.pdf", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"AI Act, GDPR, legge 132/2025, linee guida AgID e MIM, ruoli e documenti da predisporre."}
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
        {nome:"Goblin Tools", ia:true, uso:"docente", url:"https://goblin.tools", tipo:"sito", costo:"gratis", acc:"nessuno", desc:"Scompone un compito in piccoli passi, stima i tempi e rende più chiaro il tono di un testo."},
        {nome:"Algor Education", ia:true, uso:"classe", url:"https://www.algoreducation.com", tipo:"app", costo:"freemium", desc:"Trasforma testi e PDF in mappe concettuali modificabili; nata pensando agli studenti con DSA."},
        {nome:"Reading Coach", ia:true, uso:"classe", url:"https://coach.microsoft.com", tipo:"app", costo:"gratis", acc:"scuola", desc:"Lettura ad alta voce con correzione personalizzata e storie generate su misura."},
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
        {nome:"Mentimeter", ia:true, uso:"classe", url:"https://www.mentimeter.com", tipo:"sito", costo:"freemium", acc:"personale", desc:"Sondaggi e domande in diretta durante la lezione, con bozze create dall'IA."},
        {nome:"Prezi", url:"https://prezi.com", tipo:"sito", costo:"freemium", desc:"Presentazioni non lineari con lo zoom; nella versione gratuita i lavori sono pubblici."},
        {nome:"Canva Magic Design", ia:true, uso:"docente", url:"https://www.canva.com/magic-design/", tipo:"app", costo:"freemium", desc:"Una presentazione completa da una richiesta, da rifinire a mano."}
      ]},
    { id:"caa", nome:"CAA e inclusione", ico:"🗣️", colore:"#1D9E75",
      intro:"Simboli, materiali e strumenti per la Comunicazione Aumentativa Alternativa e la documentazione dell'inclusione.",
      voci:[
        {nome:"ARASAAC", url:"https://arasaac.org", tipo:"sito", costo:"gratis", desc:"Il grande archivio di pittogrammi per la CAA, con licenza CC BY-NC-SA."},
        {nome:"AraWord", url:"https://sourceforge.net/projects/araword/", tipo:"software", costo:"gratis", acc:"nessuno", desc:"Videoscrittura che mette il simbolo ARASAAC sopra ogni parola. Per Windows e Linux; non è più aggiornato, ma funziona ancora."},
        {nome:"EserciziPerLaMente", url:"https://www.retiaperte.it/eserciziperlamente/", tipo:"software", costo:"gratis", desc:"Circa 25 esercizi per allenare attenzione, memoria, funzioni esecutive e abilità visuo-spaziali (Stroop, Torre di Hanoi, memoria di matrici...), con difficoltà regolabile. Creato dal logopedista Gian Luca Spesso. Solo Windows: si scarica lo zip e si avvia senza installare."},
        {nome:"GameCenter di Training Cognitivo", url:"https://gamecenter.trainingcognitivo.com", tipo:"sito", costo:"a pagamento", desc:"Quasi 600 giochi online per logopedia e potenziamento (lettura, linguaggio, memoria, attenzione, funzioni esecutive, matematica, italiano L2) e due generatori di schede stampabili e carte personalizzate. I link ai giochi si condividono con le famiglie senza account. Alcuni giochi demo sono liberi, il resto è in abbonamento."},
        {nome:"Comunicatore CAA", url:"../mente-in-gioco/comunicatore.html", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Una tabella che parla a tutto schermo: la frase si compone in alto e la voce la legge. Caselle modificabili."},
        {nome:"Tabelle CAA a tema", url:"../mente-in-gioco/tabellecaa.html", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Mensa, gioco, bagno, emozioni, aula e uscita: le parole di base sempre nello stesso posto, con la voce."},
        {nome:"Agenda visiva", url:"../mente-in-gioco/agenda.html", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"La giornata in simboli: che cosa c'è adesso, che cosa viene dopo, che cosa è già fatto."},
        {nome:"Materiale in CAA", url:"../materiali/index.html#cat=caa", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Le mie storie sociali, fiabe e schede in simboli, divise per disciplina e argomento."},
        {nome:"Guida pratica alla CAA", url:"../caa_inclusione.html", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Guida operativa sulla CAA a scuola: Boardmaker, PECS, task analysis e storie sociali."},
        {nome:"Leggere una diagnosi", url:"../linee_guida_lettura_diagnosi.html", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Linee guida per leggere la documentazione clinica e passare alla progettazione."},
        {nome:"Buone prassi DSA e BES", url:"../buone_prassi_dsa_bes.html", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Strategie e strumenti per gli alunni con DSA e con BES."},
        {nome:"Griglia ICF-CY", url:"../griglia_icf_cy.html", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Una griglia di osservazione costruita sulle categorie ICF-CY."},
        {nome:"Valutare gli obiettivi del PEI", url:"../valutazione_disabilita.html", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Uno strumento per la valutazione analitica degli obiettivi del PEI."}
      ]},
    { id:"coding", nome:"Robotica e coding", ico:"🧩", colore:"#C8A84B",
      intro:"Programmazione a blocchi, pensiero computazionale e robotica educativa, dall'infanzia in su.",
      voci:[
        {nome:"Scratch", url:"https://scratch.mit.edu", tipo:"app", costo:"gratis", desc:"Programmazione a blocchi del MIT per creare storie, giochi e animazioni."},
        {nome:"ScratchJr", url:"https://www.scratchjr.org", tipo:"app", costo:"gratis", desc:"La versione di Scratch per i più piccoli, su tablet."},
        {nome:"Code.org", url:"https://code.org", tipo:"sito", costo:"gratis", desc:"Percorsi di coding guidati, compresa l'Ora del Codice."},
        {nome:"Programma il Futuro", url:"https://programmailfuturo.it", tipo:"sito", costo:"gratis", desc:"Il progetto italiano per il pensiero computazionale nelle scuole."},
        {nome:"CodeMOOC", url:"https://codemooc.org", tipo:"sito", costo:"gratis", desc:"Coding unplugged e risorse per la scuola primaria."},
        {nome:"Blockly Games", url:"https://blockly.games", tipo:"sito", costo:"gratis", acc:"nessuno", desc:"Giochi a blocchi per imparare a programmare in autonomia."},
        {nome:"LEGO Education SPIKE", url:"https://education.lego.com", tipo:"software", costo:"gratis", desc:"App e lezioni per SPIKE Essential e SPIKE Prime (i kit si acquistano a parte)."},
        {nome:"Bee-Bot e Blue-Bot", url:"https://apps.apple.com/it/app/blue-bot/id957753068", tipo:"app", costo:"gratis", desc:"I robot ape per la scuola dell'infanzia e primaria; l'app Blue-Bot li programma via Bluetooth o in versione virtuale."}
      ]},
    { id:"gioco", nome:"Giochi e quiz", ico:"🎲", colore:"#7B4FA0",
      intro:"Attività interattive, quiz e giochi per ripassare e valutare in modo leggero.",
      voci:[
        {nome:"Mente in gioco", url:"../mente-in-gioco/index.html", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"I miei giochi gratuiti per funzioni esecutive, attenzione, memoria, discipline e coding, con i simboli CAA ADELIA."},
        {nome:"Wordwall", ia:true, uso:"classe", url:"https://wordwall.net", tipo:"sito", costo:"freemium", desc:"Crei in pochi minuti quiz, abbinamenti, ruote e cruciverba stampabili."},
        {nome:"GCompris", url:"https://gcompris.net", tipo:"software", costo:"gratis", acc:"nessuno", desc:"Più di 100 attività per i primi apprendimenti: lettura, numeri, mouse e tastiera. Software libero, anche in italiano."},
        {nome:"Interland", url:"https://beinternetawesome.withgoogle.com/it_it/interland", tipo:"sito", costo:"gratis", desc:"Il gioco di Google per imparare a stare sicuri in rete: password, privacy, gentilezza online."},
        {nome:"LearningApps", url:"https://learningapps.org", tipo:"sito", costo:"gratis", desc:"Esercizi interattivi già pronti o da costruire, con molte attività in italiano."},
        {nome:"Jigsaw Planet", uso:"docente", url:"https://www.jigsawplanet.com/?lang=it", tipo:"sito", costo:"gratis", desc:"Puzzle online, anche in italiano: carichi un disegno o una foto e scegli tu quanti pezzi, da 4 in su, per aprirlo alla LIM. Per creare i puzzle serve un account. Il sito ha molta pubblicità: meglio usarlo dal computer del docente."},
        {nome:"Kahoot!", ia:true, uso:"classe", url:"https://kahoot.com", tipo:"app", costo:"freemium", acc:"personale", desc:"Quiz a tempo da giocare in classe con il proiettore."},
        {nome:"Wayground (ex Quizizz)", ia:true, uso:"classe", url:"https://wayground.com", tipo:"sito", costo:"freemium", desc:"Quiz e lezioni interattive da giocare in classe o da assegnare a casa; l'IA li genera anche da un PDF, un video o un testo."},
        {nome:"Panquiz", ia:true, uso:"classe", url:"https://www.panquiz.com", tipo:"sito", costo:"a pagamento", desc:"Quiz dal vivo in classe e verifiche stampabili, nato in Italia. Gli alunni entrano con un PIN, senza account. L'IA crea domande da testi, documenti e video. Prova gratuita di 15 giorni, poi abbonamento."},
        {nome:"Blooket", url:"https://www.blooket.com", tipo:"sito", costo:"freemium", desc:"Quiz in forma di gioco, a squadre o in autonomia."},
        {nome:"Genially", ia:true, uso:"classe", url:"https://genially.com", tipo:"sito", costo:"freemium", acc:"personale", desc:"Escape room, giochi e presentazioni interattive."}
      ]},
    { id:"miei-giochi", nome:"I miei giochi", ico:"🧠", colore:"#E8590C",
      intro:"I giochi gratuiti di Mente in gioco, divisi per area: si aprono nel browser, anche alla LIM, con la voce che legge e i simboli CAA ADELIA.",
      voci:[
        {nome:"Funzioni esecutive", url:"../mente-in-gioco/index.html#funzioni-esecutive", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Fermarsi prima di agire, pianificare la giornata e lo zaino, mettere in ordine le routine, cambiare punto di vista, scegliere una strategia e gestire le emozioni."},
        {nome:"Attenzione e memoria", url:"../mente-in-gioco/index.html#attenzione-memoria", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Tenere a mente le informazioni e aggiornarle mentre cambiano."},
        {nome:"Training cognitivo", url:"../mente-in-gioco/index.html#training", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Giochi brevi di memoria, attenzione, velocità, ragionamento, suoni delle parole, ascolto e coordinazione."},
        {nome:"Scuola dell'infanzia", url:"../mente-in-gioco/index.html#piccoli", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Giochi per i bambini di 3-5 anni con tasti grandi, la voce che legge e la CAA già attiva: colori e forme, grande e piccolo, i versi degli animali, le posizioni…"},
        {nome:"Il computer all'infanzia", url:"../mente-in-gioco/index.html#infanzia", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Per chi non sa ancora leggere: le parti del computer, i suoi nomi e a che cosa servono, la differenza tra computer fisso, portatile e tablet, i primi passi con il…"},
        {nome:"Primi passi al computer", url:"../mente-in-gioco/index.html#primi-passi", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Prendere confidenza con mouse, touch e tastiera, giocando: clic, doppio clic, tasto destro, finestre, cartelle e tasti speciali."},
        {nome:"Internet e sicurezza", url:"../mente-in-gioco/index.html#internet", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Per la primaria: imparare a usare internet in un ambiente finto e sicuro, dove si può sbagliare senza conseguenze."},
        {nome:"Braille", url:"../mente-in-gioco/index.html#braille", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Per conoscere la scrittura che si legge con le dita, giocare con i compagni che la usano e capire come funziona."},
        {nome:"Coding", url:"../mente-in-gioco/index.html#coding", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Mettere in fila le istruzioni, leggere e scrivere un codice, trovare l'errore."},
        {nome:"Logica e strategia", url:"../mente-in-gioco/index.html#logica", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Giochi da tavolo e rompicapo per ragionare, pianificare e prevedere le mosse: contro il computer o contro un compagno, con le regole e un trucco per giocare meglio."},
        {nome:"Logica e numeri", url:"../mente-in-gioco/index.html#numeri", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Contare, collegare numero e quantità, gli amici del 10, i fatti numerici, confrontare e ordinare, la linea dei numeri, decine e unità, le tabelline, i numeri…"},
        {nome:"Matematica in movimento", url:"../mente-in-gioco/index.html#movimento", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Dal corpo al numero: prima si gioca in palestra o in cortile, poi si rifà sullo schermo, infine se ne parla e si disegna."},
        {nome:"Lettura e linguaggio", url:"../mente-in-gioco/index.html#lettura", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Sillabe, rime, ortografia, grammatica e le prime parole in italiano per chi arriva e lo studio facilitato, con i simboli ADELIA e la voce."},
        {nome:"Italiano: verbi, frasi, testi", url:"../mente-in-gioco/index.html#italiano", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Il verbo, l'analisi logica, le parole (contrari, sinonimi, dizionario), la punteggiatura, capire quello che non è scritto e scrivere una storia passo dopo passo,…"},
        {nome:"Forme e spazio", url:"../mente-in-gioco/index.html#spazio", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Riconoscere le forme anche girate, contare lati e angoli, completare i disegni simmetrici, orientarsi con le coordinate e la battaglia navale."},
        {nome:"Vita quotidiana", url:"../mente-in-gioco/index.html#autonomie", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Leggere l'orologio, capire quanto tempo passa, usare gli euro per pagare e contare il resto."},
        {nome:"Salute e benessere", url:"../mente-in-gioco/index.html#benessere", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Muoversi, mangiare bene, stare al sicuro e stare bene con gli altri: pause attive, educazione alimentare, sicurezza e 112, gentilezza e bullismo, emozioni e abilità…"},
        {nome:"Educazione finanziaria", url:"../mente-in-gioco/index.html#finanza", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Bisogni e desideri, risparmio e budget, la spesa intelligente, i soldi digitali e la pubblicità."},
        {nome:"Lingue", url:"../mente-in-gioco/index.html#lingue", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Le prime parole in inglese, nuovi giochi, le frasi di classe e le storie con i simboli, e il dizionario per immagini in otto lingue, per l'accoglienza e per…"},
        {nome:"Strumenti compensativi", url:"../mente-in-gioco/index.html#compensativi", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Strumenti da usare al banco, sul computer o sul tablet, da indicare nel PDP: l'incolonnatore, la tabella delle equivalenze, il formulario di geometria, la tavola…"},
        {nome:"Strumenti per l'inclusione", url:"../mente-in-gioco/index.html#inclusione", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Strumenti visivi da usare in classe ogni giorno: la tabella dei rinforzi, l'agenda della giornata, le tabelle di comunicazione a tema e le situazioni per allenare…"},
        {nome:"Scienze: esperimenti che spiegano", url:"../mente-in-gioco/index.html#scienze", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Trentadue esperimenti in quattro tappe: prevedo, provo nella simulazione, osservo, spiego con le parole giuste."},
        {nome:"Storia", url:"../mente-in-gioco/index.html#storia", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"La linea del tempo e i secoli, le parentele nell'albero della famiglia, le civiltà antiche sulla carta del mondo, i geroglifici, i numeri cuneiformi, gli alfabeti e…"},
        {nome:"Geografia", url:"../mente-in-gioco/index.html#geografia", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Orientarsi nello spazio e sulla carta, i paesaggi, l'Italia fisica e le regioni, clima e settori, l'Europa con capitali, Unione europea ed euro, le bandiere del mondo."},
        {nome:"Educazione civica", url:"../mente-in-gioco/index.html#civica", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Regole, diritti e doveri: la raccolta differenziata, la strada, i diritti dei bambini."},
        {nome:"Arte e immagine", url:"../mente-in-gioco/index.html#arte", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"I colori e le mescolanze, i tipi di linea, la pixel art, il mandala con la simmetria, il puntinismo, la prospettiva con il punto di fuga, punto, linea e superficie."},
        {nome:"Musica", url:"../mente-in-gioco/index.html#musica", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Le note sul pentagramma e sul pianoforte, le durate e la battuta, il dettato ritmico, le famiglie degli strumenti, il laboratorio per comporre con i ritmi del…"},
        {nome:"Tecnologia", url:"../mente-in-gioco/index.html#tecnologia", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Le proiezioni ortogonali dei solidi, i materiali e le loro proprietà, da dove vengono le materie prime, le scale di riduzione e gli strumenti del disegno tecnico."},
        {nome:"Da stampare", url:"../mente-in-gioco/index.html#stampa", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Fogli A4 con i simboli ADELIA per continuare sul tavolo i giochi fatti al computer, per lavorare sugli errori di scrittura, per il pregrafismo, i cruciverba, la…"},
        {nome:"Per gli insegnanti", url:"../mente-in-gioco/index.html#insegnanti", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"La lavagna di classe per gestire la lezione alla LIM, le playlist di giochi da condividere con un link e la guida per collegare giochi e schede agli obiettivi, al…"},
      ]},
    { id:"mappe", nome:"Mappe e bacheche", ico:"🗺️", colore:"#2B7BB9",
      intro:"Mappe concettuali, mentali e bacheche condivise per organizzare idee e contenuti.",
      voci:[
        {nome:"Padlet", ia:true, uso:"classe", url:"https://padlet.com", tipo:"sito", costo:"freemium", acc:"personale", desc:"Bacheche condivise per raccogliere idee, link, foto e lavori."},
        {nome:"Miro", ia:true, uso:"docente", url:"https://miro.com", tipo:"sito", costo:"freemium", acc:"personale", desc:"Lavagna online infinita per mappe e lavoro di gruppo."},
        {nome:"MindMeister", ia:true, uso:"docente", url:"https://www.mindmeister.com", tipo:"sito", costo:"freemium", desc:"Mappe mentali online, anche condivise."},
        {nome:"Coggle", url:"https://coggle.it", tipo:"sito", costo:"freemium", desc:"Mappe mentali semplici e colorate."},
        {nome:"MindMup", url:"https://www.mindmup.com", tipo:"sito", costo:"freemium", desc:"Mappe mentali gratuite nel browser, salvabili su Google Drive."},
        {nome:"Il mio codice colori", url:"../materiali/file/il-mio-codice-colori.pdf", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Il metodo di studio con gli evidenziatori, con i cartoncini da ritagliare."}
      ]},
    { id:"racconto", nome:"Storytelling, fumetti e video", ico:"🎬", colore:"#D9534F",
      intro:"Libri digitali, fumetti, animazioni, audio e video da creare con gli alunni.",
      voci:[
        {nome:"Book Creator", ia:true, uso:"classe", url:"https://bookcreator.com", tipo:"app", costo:"freemium", desc:"Libri digitali con testo, immagini, audio e video."},
        {nome:"StoryJumper", url:"https://www.storyjumper.com", tipo:"sito", costo:"freemium", desc:"Albi illustrati online da scrivere e registrare."},
        {nome:"Canva", ia:true, uso:"classe", url:"https://www.canva.com/education/", tipo:"app", costo:"gratis", acc:"scuola", desc:"Grafica, presentazioni e video; gratuito per docenti e studenti con Canva for Education."},
        {nome:"Adobe Express", ia:true, uso:"docente", url:"https://www.adobe.com/express/", tipo:"app", costo:"freemium", desc:"Grafiche, video brevi e pagine web."},
        {nome:"ChatterPix Kids", url:"https://apps.apple.com/it/app/chatterpix-kids/id734046126", tipo:"app", costo:"gratis", desc:"Fai parlare un disegno o una foto: tracci la bocca e registri la voce. Solo iPad e iPhone."},
        {nome:"Powtoon", url:"https://www.powtoon.com", tipo:"sito", costo:"freemium", desc:"Video animati e cartoni esplicativi con personaggi già pronti."},
        {nome:"ToonyTool", url:"https://www.toonytool.com", tipo:"sito", costo:"gratis", desc:"Vignette singole con fumetti in pochi clic; semplice ma un po' datato."},
        {nome:"VideoPad", url:"https://www.nchsoftware.com/videopad/it/", tipo:"software", costo:"freemium", desc:"Montaggio video da installare su Windows e Mac, gratuito per uso non commerciale."},
        {nome:"Audacity", url:"https://www.audacityteam.org", tipo:"software", costo:"gratis", acc:"nessuno", desc:"Registrare e montare audio: letture, podcast di classe, audiolibri. Software libero."}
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
        {nome:"Lavagna di classe", url:"../mente-in-gioco/lavagna.html", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"La mia lavagna per la LIM: timer visivo, orologio, calendario, orario, sorteggio, semaforo del rumore."},
        {nome:"Classroom English", url:"../mente-in-gioco/classroom.html", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Le frasi di classe in inglese con i simboli e la voce: saluti, richieste, comandi, come sto."},
        {nome:"Classroomscreen", url:"https://classroomscreen.com", tipo:"sito", costo:"freemium", desc:"La lavagna da proiettare con timer, semaforo del rumore, sorteggio dei nomi e consegne."},
        {nome:"Trello", url:"https://trello.com", tipo:"sito", costo:"freemium", acc:"personale", desc:"Bacheche a colonne per organizzare progetti, compiti e lavori di gruppo."}
      ]},
    { id:"docenti", nome:"Per i docenti", ico:"🎓", colore:"#00205c",
      intro:"Siti istituzionali, formazione e i miei spazi di approfondimento.",
      voci:[
        {nome:"Ministero dell'Istruzione e del Merito", url:"https://www.mim.gov.it", tipo:"sito", costo:"gratis", desc:"Norme, note e linee guida ufficiali."},
        {nome:"INDIRE", url:"https://www.indire.it", tipo:"sito", costo:"gratis", desc:"Ricerca, innovazione didattica e documentazione delle esperienze."},
        {nome:"Scuola Futura", url:"https://scuolafutura.pubblica.istruzione.it", tipo:"sito", costo:"gratis", desc:"La piattaforma dei corsi di formazione del PNRR."},
        {nome:"Formazione", url:"../formazione/index.html", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"I miei percorsi di formazione su inclusione, CAA e tecnologie."},
        {nome:"Letture scientifiche", url:"../biblioteca/index.html", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Recensioni e sintesi di libri e studi per docenti."},
        {nome:"Il sostegno raccontato senza filtri", url:"../podcast.html", tipo:"materiale", costo:"gratis", acc:"nessuno", desc:"Il mio podcast sulla scuola e l'inclusione."}
      ]}
  ]
};
