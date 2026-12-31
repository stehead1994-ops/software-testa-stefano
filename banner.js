/* Banner del questionario Adelia, in cima a ogni pagina del sito. Lo carica statistiche.js.
   Scompare per chi lo chiude o apre il questionario, e per tutti dal 18 gennaio 2027.
   Per toglierlo prima: metti ACCESO = false. Non compare nei giochi, che usano anche i bambini (il questionario e' dai 18 anni). */
(function () {
  var ACCESO = true, FINE = new Date(2027, 0, 18), CHIAVE = "bn-adelia-3";
  var p = location.pathname, prova = /[?&]banner=prova/.test(location.search);
  if (window.__bnAdelia) return; window.__bnAdelia = true;
  if (!ACCESO || Date.now() >= FINE.getTime()) return;
  if (/\/(questionario|firma)\//.test(p)) return;
  if (/\/mente-in-gioco\/(?!index\.html$)[^\/]+$/.test(p) || /\/tombola\.html$/.test(p)) return;
  try { if (window.top !== window.self) return; } catch (e) { return; }
  try { if (!prova && localStorage.getItem(CHIAVE)) return; } catch (e) {}
  function ricorda() { try { localStorage.setItem(CHIAVE, "1"); } catch (e) {} }
  function conta(cosa) { try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: "banner/" + cosa, title: "Banner questionario: " + cosa, event: true }); } catch (e) {} }

  var DISEGNO = '<svg viewBox="0 0 500 500" aria-hidden="true"><g stroke="#000000" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="204" cy="440" rx="44" ry="18" fill="#F28C28"/><ellipse cx="296" cy="440" rx="44" ry="18" fill="#F28C28"/><g fill="#2B2B2B" stroke="#000000" stroke-width="16"><ellipse cx="250" cy="300" rx="118" ry="140"/><circle cx="250" cy="150" r="86"/><ellipse cx="128" cy="300" rx="30" ry="90" transform="rotate(18 128 300)"/><ellipse cx="372" cy="300" rx="30" ry="90" transform="rotate(-18 372 300)"/></g><g fill="#2B2B2B" stroke="none"><ellipse cx="250" cy="300" rx="118" ry="140"/><circle cx="250" cy="150" r="86"/><ellipse cx="128" cy="300" rx="30" ry="90" transform="rotate(18 128 300)"/><ellipse cx="372" cy="300" rx="30" ry="90" transform="rotate(-18 372 300)"/></g><ellipse cx="250" cy="316" rx="82" ry="112" fill="#FFFFFF" stroke="none"/><circle cx="218" cy="150" r="38" fill="#FFFFFF" stroke="none"/><circle cx="282" cy="150" r="38" fill="#FFFFFF" stroke="none"/><circle cx="222" cy="148" r="9" fill="#000000" stroke="none"/><circle cx="278" cy="148" r="9" fill="#000000" stroke="none"/><path d="M226 176 L274 176 L250 208 Z" fill="#F28C28" stroke-width="6"/></g></svg>';
  var CSS = "#bn-adelia{position:relative;z-index:1;display:block;width:100%;margin:0;padding:0;background:#ffd84d;color:#16202b;font-family:'DM Sans','Segoe UI',Arial,sans-serif;text-align:left;box-sizing:border-box}"
    + "#bn-adelia *{box-sizing:border-box}"
    + "#bn-adelia .bn-in{display:flex;align-items:center;gap:14px;max-width:1200px;margin:0 auto;padding:10px 16px}"
    + "#bn-adelia svg{flex:0 0 52px;width:52px;height:52px;background:#fff;border-radius:12px;display:block}"
    + "#bn-adelia p{flex:1 1 auto;min-width:0;margin:0;padding:0;font-size:16px;line-height:1.35;color:#16202b;max-width:none}"
    + "#bn-adelia b{font-weight:700;color:#16202b}"
    + "#bn-adelia .bn-vai{flex:0 0 auto;display:inline-flex;align-items:center;min-height:44px;padding:0 20px;border-radius:999px;background:#16202b;color:#fff;font-size:16px;font-weight:700;text-decoration:none;white-space:nowrap}"
    + "#bn-adelia .bn-vai:hover{background:#00205c}"
    + "#bn-adelia .bn-x{flex:0 0 44px;width:44px;height:44px;margin:0;padding:0;border:0;border-radius:50%;background:transparent;color:#16202b;font-size:26px;line-height:1;cursor:pointer}"
    + "#bn-adelia .bn-x:hover{background:rgba(22,32,43,.12)}"
    + "#bn-adelia a:focus-visible,#bn-adelia button:focus-visible{outline:3px solid #16202b;outline-offset:2px}"
    + "@media (max-width:700px){#bn-adelia .bn-piu{display:none}#bn-adelia svg{flex-basis:44px;width:44px;height:44px}#bn-adelia .bn-in{flex-wrap:wrap;gap:8px 12px;padding:10px 12px}#bn-adelia p{flex:1 1 0;font-size:15px}#bn-adelia .bn-x{order:2}#bn-adelia .bn-vai{order:3;flex:1 1 100%;justify-content:center}}"
    + "@media print{#bn-adelia{display:none!important}}";

  function mostra() {
    if (!document.body || document.getElementById("bn-adelia")) return;
    var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    var d = document.createElement("div");
    d.id = "bn-adelia"; d.lang = "it"; d.setAttribute("role", "region"); d.setAttribute("aria-label", "Invito al questionario");
    d.innerHTML = '<div class="bn-in">' + DISEGNO
      + '<p><b>Che cosa vuol dire questo disegno?</b> <span class="bn-piu">Aiutami a migliorare i simboli Adelia: </span>20 disegni, meno di 10 minuti, anonimo, dai 18 anni.</p>'
      + '<a class="bn-vai" href="/questionario/?da=sito">Fai il questionario</a>'
      + '<button type="button" class="bn-x" aria-label="Chiudi l\'invito al questionario">\u00d7</button></div>';
    d.querySelector(".bn-vai").addEventListener("click", function () { ricorda(); conta("aperto"); });
    d.querySelector(".bn-x").addEventListener("click", function () { ricorda(); conta("chiuso"); d.remove(); });
    document.body.insertBefore(d, document.body.firstChild);
    // nelle poche pagine in cui la barra fissa in alto lo coprirebbe, lo sposta appena sotto la barra
    var n = document.querySelector("nav.navbar, .sn-nav, nav");
    if (n && getComputedStyle(n).position === "fixed") {
      var sotto = n.getBoundingClientRect().bottom - (d.getBoundingClientRect().top + window.pageYOffset);
      if (sotto > 1 && sotto < 200) {
        d.style.marginTop = Math.round(sotto) + "px";
        var dopo = d.nextElementSibling; while (dopo && (dopo === n || !dopo.offsetHeight || getComputedStyle(dopo).position === "fixed")) dopo = dopo.nextElementSibling;
        var vuoto = dopo ? dopo.getBoundingClientRect().top - d.getBoundingClientRect().bottom : 0;
        if (vuoto > 1 && vuoto < 100) d.style.marginBottom = -Math.round(vuoto) + "px";
      }
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mostra); else mostra();
})();
