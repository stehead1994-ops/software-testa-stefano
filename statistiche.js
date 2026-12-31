/* Statistiche anonime con GoatCounter: visite alle pagine e download dei file. Nessun cookie. */
(function () {
  // finestrella del parere (parere.js, accanto a questo file)
  try { var me = document.currentScript && document.currentScript.src;
        if (me && !document.getElementById("pr-js")) { var pj = document.createElement("script"); pj.id = "pr-js"; pj.defer = true;
          pj.src = me.replace(/statistiche\.js(\?.*)?$/, "parere.js"); document.head.appendChild(pj); } } catch (e) {}
  // invito al questionario Adelia (banner.js, accanto a questo file)
  try { if (me && !document.getElementById("bn-js")) { var bj = document.createElement("script"); bj.id = "bn-js"; bj.defer = true;
          bj.src = me.replace(/statistiche\.js(\?.*)?$/, "banner.js"); document.head.appendChild(bj); } } catch (e) {}
  // Pagine riservate alla scuola: contate a parte, in https://maestrotesta-scuola.goatcounter.com
  var PAGINE_SCUOLA = ["scuola.html", "gestionale_pdp.html", "allegato_firme_pdp.html",
                       "motivazione_non_stesura_pdp.html", "biblioteca.html"];
  var nomePagina = location.pathname.split("/").pop();
  var CODICE = PAGINE_SCUOLA.indexOf(nomePagina) >= 0 ? "maestrotesta-scuola" : "maestrotesta";
  var h = location.hostname;
  if (h !== "maestrotesta.com" && h !== "www.maestrotesta.com") return; // non conta le prove in locale
  window.goatcounter = window.goatcounter || {};
  // conta ogni pagina con il solo percorso, senza ?v=... o altri parametri
  window.goatcounter.path = function () { return location.pathname; };
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.setAttribute("data-goatcounter", "https://" + CODICE + ".goatcounter.com/count");
  document.head.appendChild(s);
  function pulisci(x) { return (x || "").replace(/\s+/g, " ").trim(); }
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a") : null;
    if (!a) return;
    var href = a.getAttribute("href") || "";
    var file = href.split("#")[0].split("?")[0];
    var generato = /^(blob|data):/i.test(href);
    if (!generato && !a.hasAttribute("download") && !/\.(pdf|docx?|xlsx?|pptx?|odt|zip)$/i.test(file)) return;
    // file generati dagli strumenti (blob:/data:): si registra solo la pagina, mai il nome del file,
    // che puo' contenere dati di alunni
    if (/^(blob|data):/i.test(href)) {
      var pagina = location.pathname.replace(/^\//, "") || "home";
      if (window.goatcounter && window.goatcounter.count) {
        window.goatcounter.count({ path: "esportazione/" + pagina, title: "Esportazione da " + (document.title || pagina), event: true });
      }
      return;
    }
    var nome = decodeURIComponent(file.split("/").pop() || file);
    // titolo della scheda: aria-label, altrimenti il titolo dentro la scheda, altrimenti il testo del link
    var titolo = pulisci(a.getAttribute("aria-label"));
    if (!titolo) {
      var t = a.querySelector(".card-title, h1, h2, h3, h4");
      if (!t) { var c = a.closest("article, .card, li"); t = c ? c.querySelector(".card-title, h1, h2, h3, h4") : null; }
      titolo = pulisci(t ? t.textContent : a.textContent);
    }
    if (titolo.length > 80) titolo = titolo.slice(0, 77) + "...";
    if (window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: "download/" + nome, title: "Download: " + (titolo || nome), event: true });
    }
  }, true);
  // invia un evento appena il contatore e' pronto (lo script di GoatCounter si carica in modo asincrono)
  function evento(path, title, tentativi) {
    if (window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: path, title: title, event: true });
    } else if ((tentativi || 0) < 20) {
      setTimeout(function () { evento(path, title, (tentativi || 0) + 1); }, 500);
    }
  }
  function titoloPagina() { return pulisci((document.title || "").split(/ [·—–|-] /)[0]); }

  // Mente in gioco: "gioco iniziato" alla prima interazione vera dentro il gioco (una volta per apertura)
  var gioco = location.pathname.match(/\/mente-in-gioco\/([^\/]+)\.html$/);
  if (gioco && gioco[1] !== "index") {
    var avviato = false;
    var avvia = function (e) {
      if (avviato) return;
      if (e && e.target && e.target.closest && e.target.closest("a[href]")) return; // un link per uscire non conta
      avviato = true;
      ["pointerdown", "keydown"].forEach(function (t) { document.removeEventListener(t, avvia, true); });
      evento("gioco/" + gioco[1], "Gioco iniziato: " + (titoloPagina() || gioco[1]));
    };
    ["pointerdown", "keydown"].forEach(function (t) { document.addEventListener(t, avvia, true); });
  }

  // Stampa: quando si stampa una pagina (schede, guide, strumenti); si registra solo la pagina
  var ultimaStampa = 0;
  window.addEventListener("beforeprint", function () {
    var ora = Date.now(); if (ora - ultimaStampa < 5000) return; ultimaStampa = ora;
    var pagina = location.pathname.replace(/^\//, "") || "home";
    evento("stampa/" + pagina, "Stampa: " + (titoloPagina() || pagina));
  });
})();
