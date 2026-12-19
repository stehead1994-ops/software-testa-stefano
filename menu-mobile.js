/* Menu per telefono e tablet: sotto i 1100 px la barra delle sezioni diventa un pulsante "Menu"
   che apre l'elenco completo delle sezioni. */
(function () {
  if (window.__snMenu) return; window.__snMenu = true;
  var BP = 1100;
  var css = document.createElement("style");
  css.textContent =
    ".mm-btn{display:none;align-items:center;gap:6px;flex-shrink:0;font:700 15px/1 'DM Sans','Segoe UI',Arial,sans-serif;" +
    "color:#00205c;background:#c8a84b;border:0;border-radius:999px;padding:10px 16px;min-height:40px;cursor:pointer}" +
    ".mm-btn:focus-visible{outline:3px solid #fff;outline-offset:2px}" +
    ".mm-panel{position:fixed;left:0;right:0;z-index:2100;background:#00205c;padding:12px 16px 20px;display:grid;gap:8px;" +
    "max-height:calc(100vh - 60px);overflow-y:auto;box-shadow:0 18px 40px rgba(0,0,0,.35);font-family:'DM Sans','Segoe UI',Arial,sans-serif}" +
    ".mm-panel[hidden]{display:none}" +
    ".mm-link{display:block;padding:14px 16px;border-radius:12px;background:rgba(255,255,255,.08);color:#fff!important;" +
    "font-size:17px;font-weight:600;line-height:1.3;text-decoration:none}" +
    ".mm-link:hover,.mm-link:focus-visible{background:rgba(255,255,255,.16);outline:none}" +
    ".mm-link.mm-active{box-shadow:inset 0 0 0 2px #c8a84b}" +
    "@media (min-width:" + (BP + 1) + "px) and (max-width:1439px){.navbar-brand,.sn-brand{flex:0 0 auto!important;width:auto!important;max-width:none!important}.navbar-inner,.sn-nav-in{gap:10px!important;padding-left:16px!important;padding-right:16px!important}.navbar-links,.sn-links{gap:4px!important}.navbar-link,.sn-link{padding:0 8px!important;font-size:13px!important}}" +
    "html body .navbar-brand.mm-corto,html body .sn-brand.mm-corto{flex:0 0 auto!important;width:auto!important;max-width:none!important;overflow:visible!important;text-overflow:clip!important}" +
    "html.mm-compatto .navbar-links,html.mm-compatto .sn-links{display:none!important}" +
    "html.mm-compatto .mm-btn{display:inline-flex!important;margin-left:auto}" +
    "html.mm-compatto .mm-panel:not([hidden]){display:grid!important}" +
    "@media (max-width:" + BP + "px){" +
    ".navbar-links,.sn-links{display:none!important}" +
    ".navbar-brand{flex:1 1 auto!important;min-width:0!important;max-width:none!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    ".mm-btn{position:relative;z-index:2;margin-left:auto}" +
    ".mm-btn{display:inline-flex}" +
    ".sn-brand{display:block!important;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    "body.mm-open .sn-lang{display:none}}" +
    "@media (max-width:600px){html,body{overflow-x:clip}" +
    ".ore-table,.avoid-table,.table-form{display:block;max-width:100%;overflow-x:auto}" +
    "}" +
    "@media (max-width:820px){.page-layout{grid-template-columns:minmax(0,1fr)!important}.page-layout>*{min-width:0}}" +
    "@media (min-width:" + (BP + 1) + "px){html:not(.mm-compatto) .mm-panel{display:none!important}}" +
    "@media print{.mm-btn,.mm-panel{display:none!important}}";

  function init() {
    var links = document.querySelector(".navbar-links, .sn-links");
    if (!links || links.querySelectorAll("a").length < 3) return;
    document.head.appendChild(css);
    var nav = links.closest("nav") || links.parentElement;

    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "mm-btn notranslate";
    btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", "mm-panel");
    links.parentNode.insertBefore(btn, links.nextSibling);

    var panel = document.createElement("div"); panel.setAttribute("role", "navigation");
    panel.id = "mm-panel"; panel.className = "mm-panel"; panel.hidden = true;
    panel.setAttribute("aria-label", "Sezioni del sito");
    Array.prototype.forEach.call(links.querySelectorAll("a"), function (a) {
      var c = document.createElement("a");
      c.href = a.getAttribute("href"); c.textContent = a.textContent.trim();
      c.className = "mm-link";
      if (a.classList.contains("active") || a.getAttribute("aria-current")) c.className += " mm-active";
      panel.appendChild(c);
    });
    document.body.appendChild(panel);

    function place() { panel.style.top = Math.max(0, nav.getBoundingClientRect().bottom) + "px"; }
    function label(open) { btn.innerHTML = open ? '<span aria-hidden="true">✕</span> Chiudi' : '<span aria-hidden="true">☰</span> Menu'; }
    function setOpen(open) {
      panel.hidden = !open; btn.setAttribute("aria-expanded", open ? "true" : "false"); label(open);
      document.body.classList.toggle("mm-open", open);
      if (open) place();
    }
    var marchio = document.querySelector(".navbar-brand, .sn-brand");
    if (marchio) {
      marchio.__pieno = marchio.innerHTML;
      var em = (marchio.textContent.match(/^\s*(\uD83D\uDC27)/) || [])[1];
      marchio.__corto = (em ? em + " " : "") + "Maestro <span>Stefano Testa</span>";
      if (!marchio.getAttribute("aria-label")) marchio.setAttribute("aria-label", "L'Archivio del Maestro Stefano Testa, pagina iniziale");
      marchio.classList.add("notranslate");
    }
    function pieno() { if (marchio && marchio.classList.contains("mm-corto")) { marchio.innerHTML = marchio.__pieno; marchio.classList.remove("mm-corto"); } }
    function corto() { if (marchio && !marchio.classList.contains("mm-corto")) { marchio.innerHTML = marchio.__corto; marchio.classList.add("mm-corto"); } }
    function tagliato() { return marchio && marchio.scrollWidth > marchio.clientWidth + 1; }
    function misura() {
      var h = document.documentElement; h.classList.remove("mm-compatto"); pieno();
      if (window.innerWidth <= BP) { if (tagliato()) corto(); return; }
      var as = links.querySelectorAll("a"), ultimo = as[as.length - 1];
      if (!ultimo) return;
      var limite = Math.min(window.innerWidth, document.documentElement.clientWidth) - 8;
      function stretto() { return ultimo.getBoundingClientRect().right > limite || links.scrollWidth > links.clientWidth + 1 || tagliato(); }
      if (stretto()) { corto(); if (stretto()) { h.classList.add("mm-compatto"); pieno(); if (tagliato()) corto(); } }
      if (!h.classList.contains("mm-compatto") && !panel.hidden) setOpen(false);
    }
    var tm = null; function presto() { clearTimeout(tm); tm = setTimeout(misura, 60); }
    window.addEventListener("resize", presto); window.addEventListener("load", presto);
    if (document.fonts) document.fonts.ready.then(presto);
    var senza = function (c) { return String(c || "").replace(/\bmm-compatto\b/g, "").replace(/\s+/g, " ").trim(); };
    new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) if (senza(ms[i].oldValue) !== senza(document.documentElement.className)) { presto(); return; } }).observe(document.documentElement, { attributes: true, attributeFilter: ["class"], attributeOldValue: true });
    misura();
    label(false);
    btn.addEventListener("click", function (e) { e.stopPropagation(); setOpen(panel.hidden); });
    panel.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("click", function (e) {
      if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !panel.hidden) { setOpen(false); btn.focus(); }
    });
    window.addEventListener("resize", function () { if (!panel.hidden) place(); });
    window.addEventListener("scroll", function () { if (!panel.hidden) place(); }, { passive: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
