/* Pagine principali del sito: testo in Times New Roman.
   Il pulsante «Lettura facilitata» attiva il font OpenDyslexic e lo stampato maiuscolo; la scelta resta memorizzata.
   Le pagine con <html data-minuscolo> (moduli e documenti ufficiali) con la lettura facilitata cambiano solo il font. */
(function () {
  if (window.__mtLettura) return; window.__mtLettura = true;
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
    'html.mt-lett .navbar-links a,html.mt-lett .sn-links a{font-size:13px!important;padding-left:9px!important;padding-right:9px!important}' +
    'html.mt-mai :is(input,textarea,select,button){text-transform:uppercase}' +
    'html.mt-mai :is(code,pre,kbd,.no-maiusc,[lang]:not([lang=it]):not(html)){text-transform:none}' +
    '.mt-aa{font-family:var(--tnr)!important;position:fixed;left:max(14px,env(safe-area-inset-left,0px));bottom:max(14px,env(safe-area-inset-bottom,0px));z-index:2050;min-height:46px;padding:8px 16px;border-radius:999px;border:2px solid #c8a84b;background:#00205c;color:#fff;font:700 14px/1 var(--fnt);letter-spacing:.02em;cursor:pointer;box-shadow:0 6px 16px rgba(0,0,0,.25)}' +
    '.mt-aa:focus-visible{outline:3px solid #c8a84b;outline-offset:2px}' +
    '@media (max-width:1600px){html.mt-lett .navbar-links,html.mt-lett .sn-links{display:none!important}html.mt-lett .mm-btn{display:inline-flex!important;margin-left:auto}html.mt-lett .mm-panel:not([hidden]){display:grid!important}}' +
    '@media print{.mt-aa{display:none!important}}';
  (document.head || doc).appendChild(css);
  var applica = function () { var fac = !!pref.facile; doc.classList.toggle('mt-lett', fac); doc.classList.toggle('mt-tnr', !fac); doc.classList.toggle('mt-mai', fac && !soloFont); if (btn) { btn.textContent = fac ? 'Lettura facilitata: sì' : 'Lettura facilitata'; btn.setAttribute('aria-pressed', String(fac)); } }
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
  function adatta() { var els = document.querySelectorAll(SEL); for (var i = 0; i < els.length; i++) { var el = els[i]; if (el.closest('nav,.navbar,.mm-panel,.mt-aa,header .brand') || !el.offsetParent) continue; var cs = getComputedStyle(el); if (cs.textOverflow === 'ellipsis' || cs.display === 'inline') continue;
      if (el.__fs0 !== undefined) { el.style.fontSize = el.__fs0; el.style.letterSpacing = ''; } if (el.scrollWidth <= el.clientWidth + 1) continue; if (el.__fs0 === undefined) el.__fs0 = el.style.fontSize;
      var fs = parseFloat(cs.fontSize), w0 = el.scrollWidth; el.style.fontSize = (fs * .5) + 'px'; var colpa = el.scrollWidth < w0 - 2; el.style.fontSize = el.__fs0; if (!colpa) continue;
      var n = 0; while (el.scrollWidth > el.clientWidth + 1 && fs > 10 && n++ < 14) { fs *= .92; el.style.fontSize = fs + 'px'; } if (el.scrollWidth > el.clientWidth + 1) el.style.letterSpacing = '-.08em'; } }
  var tAd = null; function presto() { clearTimeout(tAd); tAd = setTimeout(adatta, 80); }
  var appl0 = applica; applica = function () { appl0(); presto(); };
  addEventListener('resize', presto); addEventListener('load', presto); if (document.fonts) document.fonts.ready.then(presto);
  document.addEventListener('DOMContentLoaded', function () { new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) if (ms[i].target.closest && ms[i].target.closest('.mt-aa')) return; presto(); }).observe(document.body, { childList: true, subtree: true }); });
  applica();
  if (document.body) metti(); else document.addEventListener('DOMContentLoaded', metti);
})();
