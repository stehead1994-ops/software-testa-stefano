/* Pagine principali del sito: testo in Times New Roman.
   Il pulsante «Lettura facilitata» attiva il font OpenDyslexic e lo stampato maiuscolo; la scelta resta memorizzata.
   Le pagine con <html data-minuscolo> (moduli e documenti ufficiali) con la lettura facilitata cambiano solo il font. */
(function () {
  if (window.__mtLettura) return; window.__mtLettura = true;
  /* nei software della scuola (gestionale, verbali, PDP, griglie, biblioteca, firma) il carattere resta quello originale */
  var SOFTWARE = ['gestionale_pdp.html','allegato_firme_pdp.html','motivazione_non_stesura_pdp.html','VerbaleGLO.html','PDP_BES_digitale.html',
                  'valutazione_disabilita.html','griglia_icf_cy.html','biblioteca.html','scuola.html','firma/index.html','firma/'];
  var percorso = location.pathname.replace(/^\//, '');
  for (var si = 0; si < SOFTWARE.length; si++) if (percorso === SOFTWARE[si] || percorso.slice(-SOFTWARE[si].length - 1) === '/' + SOFTWARE[si]) return;
  var me = document.currentScript, base = me ? me.src.replace(/lettura\.js(\?.*)?$/, '') : '/';
  var pref = {}; try { pref = JSON.parse(localStorage.getItem('pc-pref') || '{}') || {}; } catch (e) {}
  var doc = document.documentElement, soloFont = doc.hasAttribute('data-minuscolo');
  var css = document.createElement('style');
  css.textContent =
    '@font-face{font-family:"OpenDyslexic";src:url("' + base + 'font/opendyslexic-400.woff2") format("woff2");font-weight:400;font-display:swap}' +
    '@font-face{font-family:"OpenDyslexic";src:url("' + base + 'font/opendyslexic-700.woff2") format("woff2");font-weight:700;font-display:swap}' +
    ':root{--fnt:"OpenDyslexic","DM Sans","Segoe UI",Verdana,sans-serif;--tnr:"Times New Roman",Times,"Liberation Serif",serif}' +
    'html.mt-tnr body,html.mt-tnr body :is(p,li,a,span,div,h1,h2,h3,h4,h5,h6,button,input,select,textarea,label,td,th,small,strong,b,em,blockquote,figcaption,summary,dt,dd,nav,header,footer,section,article,main,aside){font-family:var(--tnr)!important}' +
    'html.mt-tnr body{font-size:max(17px,1.06em)}' +
    'html.mt-lett body,html.mt-lett body :is(p,li,a,span,div,h1,h2,h3,h4,h5,h6,button,input,select,textarea,label,td,th,small,strong,b,em,blockquote,figcaption,summary,dt,dd,nav,header,footer,section,article,main,aside){font-family:var(--fnt)!important}' +
    'html.mt-lett body{font-size:max(16px,1em);line-height:1.65}' +
    'html.mt-lett :is(h1,h2,h3){line-height:1.25;letter-spacing:0!important}' +
    'html.mt-lett h1{font-size:clamp(28px,4.2vw,46px)!important}' +
    'html.mt-lett h2{font-size:clamp(21px,2.8vw,30px)!important}' +
    'html.mt-lett h3{font-size:clamp(17px,2vw,21px)!important}' +
    'html.mt-lett p,html.mt-lett li{max-width:75ch}' +
    'html.mt-mai body{text-transform:uppercase}' +
    'html.mt-mai body *{letter-spacing:-.045em!important}' +
    'html.mt-lett :is(h1,h2){white-space:normal!important;overflow-wrap:break-word}' +
    /* con il carattere piu largo nessuna parola deve uscire dal suo riquadro */
    'html.mt-lett body :is(p,li,a,span,b,strong,em,i,h1,h2,h3,h4,h5,h6,td,th,div,small,label,button,blockquote,figcaption,dt,dd,summary){overflow-wrap:anywhere}' +
    'html.mt-lett body :is(img,svg,video,iframe,table,pre,canvas){max-width:100%}' +

    'html.mt-lett .navbar-links a,html.mt-lett .sn-links a{font-size:13px!important;padding-left:9px!important;padding-right:9px!important}' +
    'html.mt-mai :is(input,textarea,select,button){text-transform:uppercase}' +
    'html.mt-mai :is(code,pre,kbd,.no-maiusc,[lang]:not([lang=it]):not(html)){text-transform:none}' +
    '.mt-aa{font-family:var(--tnr)!important;position:fixed;left:max(14px,env(safe-area-inset-left,0px));bottom:max(14px,env(safe-area-inset-bottom,0px));z-index:2050;min-height:46px;padding:8px 16px;border-radius:999px;border:2px solid #c8a84b;background:#00205c;color:#fff;font:700 14px/1 var(--fnt);letter-spacing:.02em;cursor:pointer;box-shadow:0 6px 16px rgba(0,0,0,.25)}' +
    '@media (max-width:900px){body::after{content:"";display:block;height:76px}/*mt-spazio*/}' +
    '.mt-aa:focus-visible{outline:3px solid #c8a84b;outline-offset:2px}' +
    '.mt-aa[aria-pressed=true]{background:#c8a84b;color:#00205c;border-color:#00205c}' +
    '.mt-aa .mt-aa-c{display:none}' +
    '@media (max-width:600px){.mt-aa{min-height:40px;min-width:40px;padding:6px 12px;font-size:13px}.mt-aa .mt-aa-l{display:none}.mt-aa .mt-aa-c{display:inline}}' +
    /* con la lettura facilitata la barra resta visibile finché le voci ci stanno; quando non ci stanno passa al pulsante Menu (menu-mobile.js) */
    'html.mt-lett .navbar-brand,html.mt-lett .sn-brand{flex:0 1 auto!important;width:auto!important;max-width:none!important;min-width:0!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}html.mt-lett .navbar-brand,html.mt-lett .sn-brand{text-transform:none!important;letter-spacing:0!important}@media (max-width:1100px){html.mt-lett .navbar-brand,html.mt-lett .sn-brand{font-size:14px!important}}@media (max-width:600px){html.mt-lett .navbar-brand,html.mt-lett .sn-brand{font-size:12.5px!important}}' +
    'html.mt-lett .navbar-links,html.mt-lett .sn-links{gap:4px!important}' +
    'html.mt-lett :is(.navbar-link,.sn-link)>span[aria-hidden=true]:first-child{display:none!important}' +
    /* barra in alto uguale in tutte le pagine: stesso ordine, stessi colori, stesse misure */
    '.navbar-links,.sn-links{display:flex!important;flex-wrap:nowrap!important;align-items:center!important;gap:6px!important}' +
    '.navbar-link,.sn-link{display:inline-flex!important;align-items:center!important;gap:5px!important;height:32px!important;padding:0 11px!important;margin:0!important;border-radius:8px!important;border:1.5px solid transparent!important;font-family:var(--tnr)!important;font-size:13.5px!important;font-weight:700!important;line-height:1!important;letter-spacing:0!important;text-transform:none!important;white-space:nowrap!important;text-decoration:none!important;color:#fff!important;box-shadow:none!important;opacity:1!important;transform:none!important;transition:filter .15s!important}' +
    '.navbar-link:hover,.sn-link:hover{filter:brightness(1.12)}' +
    '.nav-home{background:rgba(255,255,255,.12)!important;border-color:rgba(255,255,255,.35)!important}' +
    '.nav-mig{background:#E07A1F!important}.nav-mat{background:#1D9E75!important}.nav-for{background:#003087!important;border-color:#C8A84B!important}' +
    '.nav-zaino{background:#7B4FA0!important}.nav-inc{background:#0F766E!important}.nav-blog{background:#1D4ED8!important}.nav-bib{background:#6D28D9!important}' +
    '.nav-pod{background:#C8A84B!important;color:#1F1A05!important}' +
    '.navbar-link.active,.sn-link.active,.navbar-link[aria-current],.sn-link[aria-current]{box-shadow:0 0 0 2px #fff,0 0 0 4px #C8A84B!important}' +
    '.navbar-brand,.sn-brand{flex:0 0 250px!important;width:250px!important;max-width:250px!important;display:block!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;font-family:var(--tnr)!important;font-size:15px!important;font-weight:700!important;line-height:1.2!important;color:#fff!important;text-decoration:none!important}' +
    '.navbar-brand span,.sn-brand span{color:#C8A84B!important}' +
    '.navbar-inner,.sn-nav-in{max-width:1440px!important;width:100%!important;margin:0 auto!important;padding-left:24px!important;padding-right:24px!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:16px!important}' +
    '.navbar-links,.sn-links{margin-left:auto!important}' +
    'html.mt-mai .navbar-link,html.mt-mai .sn-link{text-transform:none!important;font-family:var(--fnt)!important;font-size:12px!important;letter-spacing:-.03em!important;padding:0 7px!important}' +
    '@media print{.mt-aa{display:none!important}}';
  (document.head || doc).appendChild(css);
  var applica = function () { var fac = !!pref.facile; doc.classList.toggle('mt-lett', fac); doc.classList.toggle('mt-tnr', !fac); doc.classList.toggle('mt-mai', fac && !soloFont); if (btn) { btn.innerHTML = fac ? '<span class="mt-aa-l">✕ Togli lettura facilitata</span><span class="mt-aa-c" aria-hidden="true">Aa ✕</span>' : '<span class="mt-aa-l">Aa Lettura facilitata</span><span class="mt-aa-c" aria-hidden="true">Aa</span>'; btn.setAttribute('aria-pressed', String(fac)); btn.setAttribute('aria-label', fac ? 'Togli la lettura facilitata' : 'Attiva la lettura facilitata'); btn.title = fac ? 'Torna al testo normale' : 'Font OpenDyslexic e stampato maiuscolo, per chi legge con fatica'; } }
  var btn = null;
  function metti() {
    {
      btn = document.createElement('button'); btn.type = 'button'; btn.className = 'mt-aa';
      btn.title = 'Font OpenDyslexic e stampato maiuscolo, per chi legge con fatica';
      btn.onclick = function () { pref.facile = !pref.facile; try { var p = JSON.parse(localStorage.getItem('pc-pref') || '{}') || {}; p.facile = pref.facile; localStorage.setItem('pc-pref', JSON.stringify(p)); } catch (e) {} applica(); };
      document.body.appendChild(btn);
    }
    applica();
  }
  /* le parole lunghe che non entrano nel loro riquadro si rimpiccioliscono un po' invece di uscire o essere tagliate */
  var SEL = 'main h2, main h3, main h4, h3, h4, button, label, .card *, [class*=card] *, [class*=tile] *, [class*=btn], a[class]';
  function adatta() { var els = document.querySelectorAll(SEL); for (var i = 0; i < els.length; i++) { var el = els[i]; if (el.closest('nav,.navbar,.mm-panel,.mt-aa,.mt-aa *,header .brand') || !el.offsetParent) continue; var cs = getComputedStyle(el); if (cs.textOverflow === 'ellipsis' || cs.display === 'inline') continue;
      if (el.__fs0 !== undefined) { el.style.fontSize = el.__fs0; el.style.letterSpacing = ''; } if (el.scrollWidth <= el.clientWidth + 1) continue; if (el.__fs0 === undefined) el.__fs0 = el.style.fontSize;
      var fs = parseFloat(cs.fontSize), w0 = el.scrollWidth; el.style.fontSize = (fs * .5) + 'px'; var colpa = el.scrollWidth < w0 - 2; el.style.fontSize = el.__fs0; if (!colpa) continue;
      var n = 0; while (el.scrollWidth > el.clientWidth + 1 && fs > 10 && n++ < 14) { fs *= .92; el.style.fontSize = fs + 'px'; } if (el.scrollWidth > el.clientWidth + 1) el.style.letterSpacing = '-.08em'; } }
  var tAd = null; function presto() { clearTimeout(tAd); tAd = setTimeout(adatta, 80); }
  var appl0 = applica; applica = function () { appl0(); presto(); };
  addEventListener('resize', presto); addEventListener('load', presto); if (document.fonts) document.fonts.ready.then(presto);
  document.addEventListener('DOMContentLoaded', function () { new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) if (ms[i].target.closest && ms[i].target.closest('.mt-aa')) return; presto(); }).observe(document.body, { childList: true, subtree: true }); });
  /* la voce della sezione in cui ci si trova resta evidenziata */
  function evidenzia() { var qui = location.pathname.replace(/index\.html$/, ''), dir = qui.replace(/[^\/]*$/, ''); var ls = document.querySelectorAll('.navbar-link,.sn-link'), meglio = null, lung = -1;
    for (var i = 0; i < ls.length; i++) { var p = new URL(ls[i].href, location.href).pathname.replace(/index\.html$/, ''); var d = p.replace(/[^\/]*$/, '');
      var ok = p === qui || (d.length > 1 && dir.indexOf(d) === 0 && d !== '/' && !/\/[^\/]+\.html$/.test(p.replace(/\/$/, '') + '/') ); var peso = p === qui ? 9999 : d.length; if (ok && peso > lung) { meglio = ls[i]; lung = peso; } }
    for (var j = 0; j < ls.length; j++) { ls[j].classList.remove('active'); ls[j].removeAttribute('aria-current'); }
    if (meglio) meglio.setAttribute('aria-current', 'page'); }
  document.addEventListener('DOMContentLoaded', evidenzia); if (document.readyState !== 'loading') evidenzia();
  applica();
  if (document.body) metti(); else document.addEventListener('DOMContentLoaded', metti);
})();
