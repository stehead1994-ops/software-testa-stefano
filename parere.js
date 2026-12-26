/* Parere dei visitatori: una finestrella dopo un download, un'esportazione, una stampa o qualche minuto di gioco.
   Risposte anonime nel Modulo Google "Pareri sul sito maestrotesta.com" (account personale di Stefano).
   Regole: mai alla prima visita, una sola volta per materiale, al massimo una volta ogni 7 giorni.
   Nei giochi solo tre faccine (simboli ADELIA), nessun campo di testo. Mai nelle pagine riservate alla scuola. */
(function () {
  var FORM = "https://docs.google.com/forms/d/e/1FAIpQLSc3SqlgH1FYOGLnoq7TzXhjkNapsaYLwpVfk0S4a9R7S4snUw/formResponse";
  var CAMPI = { pagina: "entry.991099097", tipo: "entry.1953437664", voto: "entry.1214786429", commento: "entry.868560969" };
  var ESCLUSE = ["scuola.html", "gestionale_pdp.html", "allegato_firme_pdp.html", "motivazione_non_stesura_pdp.html",
                 "biblioteca.html", "PDP_BES_digitale.html", "privacy.html"];
  var GIORNI = 7, VISITE_MIN = 3, MINUTI_GIOCO = 3;
  var prova = /[?&]parere=prova/.test(location.search);
  var nomeFile = location.pathname.split("/").pop() || "index.html";
  if (ESCLUSE.indexOf(nomeFile) >= 0 || /\/firma\//.test(location.pathname)) return;

  function leggi(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function scrivi(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  // conta le pagine viste (serve per non disturbare chi arriva per la prima volta)
  var visite = leggi("pr-visite", 0) + 1; scrivi("pr-visite", visite);

  function puoMostrare(chiave) {
    if (prova) return true;
    if (document.querySelector(".pr-velo")) return false;
    if (visite < VISITE_MIN) return false;
    if (Date.now() - leggi("pr-ultimo", 0) < GIORNI * 864e5) return false;
    return leggi("pr-fatti", []).indexOf(chiave) < 0;
  }
  function segnaMostrato(chiave) {
    scrivi("pr-ultimo", Date.now());
    var f = leggi("pr-fatti", []); if (f.indexOf(chiave) < 0) { f.push(chiave); scrivi("pr-fatti", f.slice(-300)); }
  }
  function pulisci(x) { return (x || "").replace(/\s+/g, " ").trim(); }
  function titoloPagina() { return pulisci((document.title || "").split(/ [·—–|-] /)[0]) || nomeFile; }

  function invia(dati) {
    var b = new URLSearchParams();
    b.append(CAMPI.pagina, location.pathname + (dati.cosa ? " · " + dati.cosa : ""));
    b.append(CAMPI.tipo, dati.tipo);
    b.append(CAMPI.voto, dati.voto);
    if (dati.commento) b.append(CAMPI.commento, dati.commento.slice(0, 1500));
    try { fetch(FORM, { method: "POST", mode: "no-cors", body: b }); } catch (e) {}
    if (window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: "parere/" + dati.tipo + "/" + dati.voto, title: "Parere: " + dati.voto + " (" + dati.tipo + ")", event: true });
    }
  }

  var CSS = '.pr-velo{position:fixed;inset:0;background:rgba(0,20,60,.28);z-index:2147483000;display:flex;align-items:flex-end;justify-content:center;padding:16px}'
   + '@media(min-width:700px){.pr-velo{align-items:center}}'
   + '.pr-box{position:relative;width:100%;max-width:440px;max-height:calc(100vh - 32px);overflow:auto;background:#fff;border-radius:16px;box-shadow:0 18px 50px rgba(0,32,92,.28);padding:22px 22px 18px;color:#14233d;box-sizing:border-box;animation:prIn .25s ease-out;text-align:left}'
   + '@keyframes prIn{from{transform:translateY(16px);opacity:0}to{transform:none;opacity:1}}@media (prefers-reduced-motion:reduce){.pr-box{animation:none}}'
   + '.pr-box h2{margin:0 40px 4px 0;font-size:20px;line-height:1.25;color:#00205c}.pr-cosa{margin:0 0 14px;font-size:15px;color:#5b6478}'
   + '.pr-x{position:absolute;top:12px;right:12px;width:36px;height:36px;border:0;border-radius:50%;background:#f1f3f7;font-size:20px;line-height:1;cursor:pointer;color:#14233d}'
   + '.pr-stelle{display:flex;gap:4px;margin:4px 0 6px}.pr-stelle button{width:48px;height:48px;border:0;background:none;padding:0;cursor:pointer;border-radius:8px}'
   + '.pr-stelle svg{width:44px;height:44px;fill:#e3e6ec;transition:fill .12s}.pr-stelle button.on svg{fill:#c8a84b}'
   + '.pr-scala{display:flex;justify-content:space-between;font-size:13px;color:#5b6478;max-width:252px;margin-bottom:12px}'
   + '.pr-box label{display:block;font-weight:700;font-size:15px;margin:6px 0}.pr-box textarea{width:100%;min-height:76px;border:1.5px solid #cfd5e0;border-radius:10px;padding:10px 12px;font:inherit;font-size:15px;resize:vertical;box-sizing:border-box;text-transform:none;letter-spacing:normal}'
   + '.pr-nota{font-size:12.5px;color:#6b7285;margin:6px 0 14px}.pr-azioni{display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap}'
   + '.pr-azioni button{min-height:44px;padding:0 18px;border-radius:999px;font:inherit;font-weight:700;font-size:15px;cursor:pointer}'
   + '.pr-ora{background:#fff;border:1.5px solid #cfd5e0;color:#14233d}.pr-invia{background:#00205c;border:0;color:#fff}.pr-invia:disabled{opacity:.45;cursor:default}'
   + '.pr-facce{display:flex;gap:12px;justify-content:center;margin:10px 0 12px}'
   + '.pr-facce button{display:flex;flex-direction:column;align-items:center;gap:4px;flex:1;max-width:116px;padding:10px 4px;border:2px solid #e3e6ec;border-radius:14px;background:#fff;cursor:pointer;font:inherit;font-weight:700;font-size:14px;color:#14233d}'
   + '.pr-facce button:hover,.pr-facce button:focus-visible{border-color:#00205c;background:#eef2fa}.pr-facce svg{width:72px;height:72px}'
   + '.pr-box button:focus-visible{outline:3px solid #c8a84b;outline-offset:2px}.pr-grazie{text-align:center}.pr-grazie p{margin:6px 0 0;color:#5b6478}';
  var STELLA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z"/></svg>';
  var FACCE = {"si": "<g stroke=\"#000000\" stroke-width=\"8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M100.0 474.0 C100.0 404.0 170.0 376.0 224.0 368.0 Q250.0 392.0 276.0 368.0 C330.0 376.0 400.0 404.0 400.0 474.0 Z\" fill=\"#F28C28\" stroke-width=\"8\"/><path d=\"M226.0 332.0 L226.0 372.0 Q250.0 392.0 274.0 372.0 L274.0 332.0 Z\" fill=\"#F6C9A0\" stroke-width=\"8\"/><ellipse cx=\"372.7\" cy=\"238.0\" rx=\"18.0\" ry=\"23.0\" fill=\"#F6C9A0\" stroke-width=\"8\"/><ellipse cx=\"127.3\" cy=\"238.0\" rx=\"18.0\" ry=\"23.0\" fill=\"#F6C9A0\" stroke-width=\"8\"/><ellipse cx=\"250.0\" cy=\"228.0\" rx=\"122.7\" ry=\"118.0\" fill=\"#F6C9A0\" stroke-width=\"8\"/><path d=\"M132.0 216.2 C122.6 107.6 191.0 84.0 255.9 95.8 C264.2 72.2 299.6 74.6 297.2 98.2 C356.2 110.0 375.1 180.8 368.0 216.2 C344.4 169.0 303.1 154.8 267.7 169.0 C238.2 185.5 191.0 178.4 165.0 163.1 C146.2 174.9 136.7 192.6 132.0 216.2 Z\" fill=\"#6B4423\" stroke-width=\"8\"/><circle cx=\"296.0\" cy=\"236.0\" r=\"10.0\" fill=\"#000000\" stroke=\"none\"/><circle cx=\"204.0\" cy=\"236.0\" r=\"10.0\" fill=\"#000000\" stroke=\"none\"/><ellipse cx=\"328.0\" cy=\"274.0\" rx=\"20.0\" ry=\"12.0\" fill=\"#F4A6A6\" stroke-width=\"0.01\"/><ellipse cx=\"172.0\" cy=\"274.0\" rx=\"20.0\" ry=\"12.0\" fill=\"#F4A6A6\" stroke-width=\"0.01\"/><path d=\"M200.0 282.0 Q250.0 290.0 300.0 282.0 C293.0 340.0 207.0 340.0 200.0 282.0 Z\" fill=\"#9E1B5A\" stroke-width=\"7\"/><path d=\"M227.5 321.0 Q250.0 305.0 272.5 321.0 Q250.0 333.0 227.5 321.0 Z\" fill=\"#E8708F\" stroke-width=\"4\"/></g>", "cosi": "<g stroke=\"#000000\" stroke-width=\"8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M100.0 474.0 C100.0 404.0 170.0 376.0 224.0 368.0 Q250.0 392.0 276.0 368.0 C330.0 376.0 400.0 404.0 400.0 474.0 Z\" fill=\"#F28C28\" stroke-width=\"8\"/><path d=\"M226.0 332.0 L226.0 372.0 Q250.0 392.0 274.0 372.0 L274.0 332.0 Z\" fill=\"#F6C9A0\" stroke-width=\"8\"/><ellipse cx=\"372.7\" cy=\"238.0\" rx=\"18.0\" ry=\"23.0\" fill=\"#F6C9A0\" stroke-width=\"8\"/><ellipse cx=\"127.3\" cy=\"238.0\" rx=\"18.0\" ry=\"23.0\" fill=\"#F6C9A0\" stroke-width=\"8\"/><ellipse cx=\"250.0\" cy=\"228.0\" rx=\"122.7\" ry=\"118.0\" fill=\"#F6C9A0\" stroke-width=\"8\"/><path d=\"M132.0 216.2 C122.6 107.6 191.0 84.0 255.9 95.8 C264.2 72.2 299.6 74.6 297.2 98.2 C356.2 110.0 375.1 180.8 368.0 216.2 C344.4 169.0 303.1 154.8 267.7 169.0 C238.2 185.5 191.0 178.4 165.0 163.1 C146.2 174.9 136.7 192.6 132.0 216.2 Z\" fill=\"#6B4423\" stroke-width=\"8\"/><path d=\"M279.0 233.0 Q296.0 249.0 313.0 233.0\" fill=\"none\" stroke-width=\"7\"/><path d=\"M221.0 233.0 Q204.0 249.0 187.0 233.0\" fill=\"none\" stroke-width=\"7\"/><path d=\"M224.0 290.0 Q250.0 306.0 276.0 290.0\" fill=\"none\" stroke-width=\"8\"/></g>", "no": "<g stroke=\"#000000\" stroke-width=\"8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M100.0 474.0 C100.0 404.0 170.0 376.0 224.0 368.0 Q250.0 392.0 276.0 368.0 C330.0 376.0 400.0 404.0 400.0 474.0 Z\" fill=\"#F28C28\" stroke-width=\"8\"/><path d=\"M226.0 332.0 L226.0 372.0 Q250.0 392.0 274.0 372.0 L274.0 332.0 Z\" fill=\"#F6C9A0\" stroke-width=\"8\"/><ellipse cx=\"372.7\" cy=\"238.0\" rx=\"18.0\" ry=\"23.0\" fill=\"#F6C9A0\" stroke-width=\"8\"/><ellipse cx=\"127.3\" cy=\"238.0\" rx=\"18.0\" ry=\"23.0\" fill=\"#F6C9A0\" stroke-width=\"8\"/><ellipse cx=\"250.0\" cy=\"228.0\" rx=\"122.7\" ry=\"118.0\" fill=\"#F6C9A0\" stroke-width=\"8\"/><path d=\"M132.0 216.2 C122.6 107.6 191.0 84.0 255.9 95.8 C264.2 72.2 299.6 74.6 297.2 98.2 C356.2 110.0 375.1 180.8 368.0 216.2 C344.4 169.0 303.1 154.8 267.7 169.0 C238.2 185.5 191.0 178.4 165.0 163.1 C146.2 174.9 136.7 192.6 132.0 216.2 Z\" fill=\"#6B4423\" stroke-width=\"8\"/><path d=\"M272.0 202.0 L324.0 214.0\" fill=\"none\" stroke-width=\"9\" stroke=\"#4A2E16\"/><path d=\"M228.0 202.0 L176.0 214.0\" fill=\"none\" stroke-width=\"9\" stroke=\"#4A2E16\"/><circle cx=\"296.0\" cy=\"236.0\" r=\"10.0\" fill=\"#000000\" stroke=\"none\"/><circle cx=\"204.0\" cy=\"236.0\" r=\"10.0\" fill=\"#000000\" stroke=\"none\"/><path d=\"M218.0 306.0 Q250.0 284.0 282.0 306.0\" fill=\"none\" stroke-width=\"8\"/><path d=\"M204.0 252.0 Q191.0 274.0 204.0 282.0 Q217.0 274.0 204.0 252.0 Z\" fill=\"#4A90D9\" stroke-width=\"5\"/></g>"};
  function faccia(k) { return '<svg viewBox="0 0 500 500" aria-hidden="true">' + FACCE[k] + '</svg>'; }

  function apri(tipo, cosa, chiave) {
    if (!puoMostrare(chiave)) return;
    segnaMostrato(chiave);
    if (!document.getElementById("pr-stile")) { var st = document.createElement("style"); st.id = "pr-stile"; st.textContent = CSS; document.head.appendChild(st); }
    var gioco = tipo === "gioco";
    var v = document.createElement("div"); v.className = "pr-velo";
    v.setAttribute("role", "dialog"); v.setAttribute("aria-modal", "true"); v.setAttribute("aria-labelledby", "pr-t");
    var prima = document.activeElement;
    if (gioco) {
      v.innerHTML = '<div class="pr-box"><button class="pr-x" aria-label="Chiudi">×</button><h2 id="pr-t">Ti piace questo gioco?</h2><p class="pr-cosa"></p>'
        + '<div class="pr-facce"><button data-v="Sì">' + faccia("si") + 'SÌ</button><button data-v="Così così">' + faccia("cosi") + 'COSÌ COSÌ</button><button data-v="No">' + faccia("no") + 'NO</button></div>'
        + '<div class="pr-azioni" style="justify-content:center"><button class="pr-ora">Non ora</button></div></div>';
    } else {
      var s = ""; for (var i = 1; i <= 5; i++) s += '<button type="button" role="radio" aria-checked="false" aria-label="' + i + ' su 5" data-n="' + i + '">' + STELLA + '</button>';
      v.innerHTML = '<div class="pr-box"><button class="pr-x" aria-label="Chiudi">×</button><h2 id="pr-t">Ti è stato utile?</h2><p class="pr-cosa"></p>'
        + '<div class="pr-stelle" role="radiogroup" aria-label="Valutazione da 1 a 5">' + s + '</div><div class="pr-scala"><span>Poco</span><span>Moltissimo</span></div>'
        + '<label for="pr-c">Cosa miglioreresti? <span style="font-weight:400;color:#6b7285">(facoltativo)</span></label>'
        + '<textarea id="pr-c" maxlength="1500" placeholder="Per esempio: più esercizi, caratteri più grandi, una versione da stampare…"></textarea>'
        + '<p class="pr-nota">La risposta è anonima: non scrivere nomi o dati di alunni.</p>'
        + '<div class="pr-azioni"><button class="pr-ora">Non ora</button><button class="pr-invia" disabled>Invia</button></div></div>';
    }
    v.querySelector(".pr-cosa").textContent = cosa;
    document.body.appendChild(v);
    function chiudi() { v.remove(); document.removeEventListener("keydown", tasti, true); if (prima && prima.focus) try { prima.focus(); } catch (e) {} }
    function grazie() {
      v.querySelector(".pr-box").innerHTML = '<div class="pr-grazie"><h2 style="margin:0">Grazie!</h2><p>Il tuo parere mi aiuta a migliorare i materiali.</p></div>';
      setTimeout(chiudi, 1800);
    }
    function tasti(e) { if (e.key === "Escape") { e.stopPropagation(); chiudi(); } }
    document.addEventListener("keydown", tasti, true);
    v.querySelector(".pr-x").onclick = chiudi; v.querySelector(".pr-ora").onclick = chiudi;
    v.addEventListener("click", function (e) { if (e.target === v) chiudi(); });
    if (gioco) {
      [].forEach.call(v.querySelectorAll(".pr-facce button"), function (b) {
        b.onclick = function () { invia({ tipo: tipo, voto: b.getAttribute("data-v"), cosa: cosa }); grazie(); };
      });
      v.querySelector(".pr-facce button").focus();
    } else {
      var voto = 0, stelle = v.querySelectorAll(".pr-stelle button"), btn = v.querySelector(".pr-invia");
      [].forEach.call(stelle, function (b) {
        b.onclick = function () {
          voto = +b.getAttribute("data-n");
          [].forEach.call(stelle, function (x) { var on = +x.getAttribute("data-n") <= voto; x.classList.toggle("on", on); x.setAttribute("aria-checked", x === b ? "true" : "false"); });
          btn.disabled = false;
        };
      });
      btn.onclick = function () { invia({ tipo: tipo, voto: String(voto), cosa: cosa, commento: pulisci(v.querySelector("#pr-c").value) }); grazie(); };
      stelle[0].focus();
    }
  }
  window.mostraParere = function (tipo, cosa) { prova = true; apri(tipo || "scheda", cosa || titoloPagina(), "prova-" + Date.now()); };

  var gioco = location.pathname.match(/\/mente-in-gioco\/([^\/]+)\.html$/);
  var eGioco = gioco && ["index", "consigliati", "schede", "famiglie", "strumenti"].indexOf(gioco[1]) < 0;

  // download di un file o esportazione da uno strumento
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a") : null;
    if (!a) return;
    var href = a.getAttribute("href") || "", file = href.split("#")[0].split("?")[0];
    var generato = /^(blob|data):/i.test(href);
    if (!generato && !a.hasAttribute("download") && !/\.(pdf|docx?|xlsx?|pptx?|odt|zip)$/i.test(file)) return;
    if (eGioco) return; // nei giochi si chiede dopo qualche minuto di gioco
    if (generato) { setTimeout(function () { apri("strumento", titoloPagina(), "strumento:" + location.pathname); }, 2500); return; }
    var titolo = pulisci(a.getAttribute("aria-label"));
    if (!titolo) {
      var t = a.querySelector(".card-title, h1, h2, h3, h4");
      if (!t) { var c = a.closest("article, .card, li"); t = c ? c.querySelector(".card-title, h1, h2, h3, h4") : null; }
      titolo = pulisci(t ? t.textContent : "") || decodeURIComponent(file.split("/").pop());
    }
    if (titolo.length > 90) titolo = titolo.slice(0, 87) + "...";
    setTimeout(function () { apri("scheda", titolo, "file:" + file); }, 4000);
  }, true);

  // stampa di una pagina (schede, guide, strumenti)
  window.addEventListener("afterprint", function () {
    if (eGioco) return;
    setTimeout(function () { apri("stampa", titoloPagina(), "stampa:" + location.pathname); }, 1500);
  });

  // giochi: dopo qualche minuto di gioco vero, quando la pagina è in primo piano
  if (eGioco) {
    var avviato = false, secondi = 0;
    var avvia = function () { avviato = true; };
    ["pointerdown", "keydown"].forEach(function (t) { document.addEventListener(t, avvia, true); });
    var timer = setInterval(function () {
      if (!avviato || document.hidden) return;
      secondi += 5;
      if (secondi >= MINUTI_GIOCO * 60) { clearInterval(timer); apri("gioco", titoloPagina(), "gioco:" + gioco[1]); }
    }, 5000);
  }
  if (prova && /[?&]parere=prova/.test(location.search)) {
    setTimeout(function () { apri(eGioco ? "gioco" : "scheda", titoloPagina(), "prova"); }, 800);
  }
})();
