/* Fogli da stampare (Mente in gioco): ogni foglio resta dentro la sua pagina A4.
   L'intestazione cresce se il titolo va a capo, le scritte troppo lunghe si rimpiccioliscono
   e, se serve, il contenuto si riduce in proporzione per non coprire il piede. */
(function () {
  if (window.__mtFogli) return; window.__mtFogli = true;
  var css = document.createElement('style');
  css.textContent =
    '.foglio{display:flex!important;flex-direction:column!important}' +
    '.foglio>*{flex:0 0 auto}' +
    '.foglio>.testa{height:auto!important;min-height:20mm;gap:4mm}' +
    '.foglio>.testa h2{font-size:17pt!important;line-height:1.15!important}' +
    '.foglio>.testa>:first-child{min-width:0;flex:1 1 auto}' +
    '.foglio>.testa img{flex:0 0 auto}' +
    '.foglio>.piede{position:static!important;margin-top:auto!important;padding-top:2mm}' +
    '.foglio .mt-zoom{align-self:center;width:100%}' +
    '.foglio .sol,.foglio .sol-fs{position:static!important;margin-top:3mm!important}' +
    '.foglio>.sol+.piede,.foglio>.sol-fs+.piede{margin-top:0!important}' +
    'select{max-width:100%}';
  (document.head || document.documentElement).appendChild(css);

  function haTesto(e) { for (var n = e.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && n.textContent.trim()) return true; return false; }
  function sistema(f) {
    if (!f.getBoundingClientRect().height) return;
    /* 1. scritte che escono dal loro riquadro (la casella della griglia in cui stanno) */
    var els = f.querySelectorAll('*');
    for (var i = 0; i < els.length; i++) {
      var e = els[i]; if (!haTesto(e)) continue;
      var blocco = e; while (blocco !== f && getComputedStyle(blocco).display === 'inline') blocco = blocco.parentElement;
      if (blocco === f) continue;
      var cella = blocco; while (cella.parentElement && cella.parentElement !== f && !/grid/.test(getComputedStyle(cella.parentElement).display)) cella = cella.parentElement;
      if (!cella.parentElement || cella.parentElement === f) { cella = blocco; while (cella.parentElement && cella.parentElement !== f && !/flex/.test(getComputedStyle(cella.parentElement).display)) cella = cella.parentElement; if (!cella.parentElement || cella.parentElement === f) cella = blocco; }
      if (cella !== blocco && cella.contains(blocco)) { var cc = getComputedStyle(cella); if (cc.display === 'flex' && blocco.parentElement !== cella && blocco !== cella) {} }
      var k = 0, fs = parseFloat(getComputedStyle(blocco).fontSize);
      var esce = function () { var c = cella.getBoundingClientRect(), r = blocco.getBoundingClientRect(); return blocco.scrollWidth > blocco.clientWidth + 1 || r.right > c.right + 1 || r.left < c.left - 1 || cella.scrollWidth > cella.clientWidth + 1; };
      while (esce() && fs > 7 && k++ < 14) { fs *= 0.92; blocco.style.fontSize = fs + 'px'; }
    }
    /* 2. il contenuto non deve coprire il piede né uscire dal foglio */
    var figli = [].slice.call(f.children), piede = f.querySelector(':scope > .piede');
    var mezzo = figli.filter(function (c) { return c !== piede && !c.classList.contains('testa') && getComputedStyle(c).display !== 'none'; });
    mezzo.forEach(function (c) { c.style.zoom = ''; c.classList.remove('mt-zoom'); });
    if (!mezzo.length) return;
    var fr = f.getBoundingClientRect(), pad = parseFloat(getComputedStyle(f).paddingBottom) || 0;
    var limite = fr.bottom - pad - (piede ? piede.getBoundingClientRect().height : 0);
    var inizio = mezzo[0].getBoundingClientRect().top, fine = 0;
    mezzo.forEach(function (c) { var r = c.getBoundingClientRect(), mb = parseFloat(getComputedStyle(c).marginBottom) || 0; fine = Math.max(fine, r.bottom + mb); });
    /* anche i contenuti interni che sporgono dal loro blocco */
    f.querySelectorAll('*').forEach(function (e) { if (e === piede || (piede && piede.contains(e))) return; var r = e.getBoundingClientRect(); if (r.height > 0 && r.width > 0) fine = Math.max(fine, r.bottom); });
    if (fine > limite - 1) {
      var z = Math.max(0.6, (limite - inizio - 2) / (fine - inizio));
      mezzo.forEach(function (c) { c.style.zoom = z.toFixed(3); c.classList.add('mt-zoom'); });
    }
  }
  var t = null;
  function tutti() { clearTimeout(t); t = setTimeout(function () { document.querySelectorAll('.foglio').forEach(sistema); }, 60); }
  addEventListener('beforeprint', function () { document.querySelectorAll('.foglio').forEach(sistema); });
  if (document.fonts) document.fonts.ready.then(tutti);
  function osserva() { new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) { var n = ms[i].target; if (n.closest && n.closest('.foglio') && ms[i].type === 'attributes') return; } tutti(); }).observe(document.body, { childList: true, subtree: true }); tutti(); }
  if (document.body) osserva(); else document.addEventListener('DOMContentLoaded', osserva);
})();
