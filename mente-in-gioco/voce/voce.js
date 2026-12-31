/* Voce del maestro per tutti i giochi di Mente in gioco.
   Quando un gioco fa parlare la sintesi vocale in italiano, se la frase (o i suoi pezzi) è nella
   Banca della voce (voce/indice.js) si sentono gli audio registrati; altrimenti resta la sintesi del dispositivo.
   Offline senza la cartella voce/ il gioco funziona come prima. */
(function () {
  if (window.__migVoce || !('speechSynthesis' in window)) return; window.__migVoce = true;
  var S = window.speechSynthesis, origSpeak = S.speak.bind(S), origCancel = S.cancel.bind(S);
  var B = function () { return (window.BANCA_VOCE && window.BANCA_VOCE.clip) ? window.BANCA_VOCE : null; };
  var pulisci = function (t) { return String(t).toLowerCase().replace(/[’`]/g, "'"); };
  var chiave = function (t) { return pulisci(t).replace(/[^a-z0-9àèéìòùáíóú']+/g, ' ').trim(); };
  var turno = 0, passo = 0, el = null;
  function zitto() { turno++; if (el) { try { el.pause(); } catch (e) {} } }
  function pezzi(testo) {
    var b = B(), intera = chiave(testo); if (!b || !intera) return null;
    if (b.clip[intera]) return [{ f: b.clip[intera], p: 0 }];
    var tok = [];
    pulisci(testo).replace(/([a-z0-9àèéìòùáíóú']+)([^a-z0-9àèéìòùáíóú']*)/g, function (_, w, s) { tok.push({ w: w, p: /[.!?:…]/.test(s) ? 320 : /[,;]|\s-\s/.test(s) ? 200 : 50 }); return ''; });
    var n = tok.length, m = new Array(n + 1).fill(null); m[0] = { k: 0 };
    for (var i = 1; i <= n; i++) for (var j = i - 1; j >= Math.max(0, i - 40); j--) {
      if (!m[j]) continue;
      var k = tok.slice(j, i).map(function (x) { return x.w; }).join(' ');
      var f = b.clip[k] || (i - j === 1 && b.clip['sill:' + k]);
      if (f && (!m[i] || m[j].k + 1 < m[i].k)) m[i] = { k: m[j].k + 1, da: j, f: f };
    }
    if (!m[n]) { (window.BV_MANCANTI = window.BV_MANCANTI || new Set()).add(String(testo)); return null; }
    var out = []; for (var q = n; q > 0; q = m[q].da) out.unshift({ f: m[q].f, p: tok[q - 1].p });
    return out;
  }
  function suona(lista, fine, seNo) {
    var b = B(), mio = ++turno; try { origCancel(); } catch (e) {}
    el = el || new Audio();
    var url = function (f) { return (b.base || 'voce/audio/') + f + '.' + (b.est || 'mp3'); };
    lista.slice(1).forEach(function (x) { var a = new Audio(); a.preload = 'auto'; a.src = url(x.f); });
    var i = 0;
    var errore = function () { if (mio !== turno) return; turno++; if (i <= 1 && seNo) seNo(); else if (fine) fine(); };
    var avanti = function () {
      if (mio !== turno) return;
      if (i >= lista.length) { if (fine) fine(); return; }
      var x = lista[i++], qui = ++passo;
      el.onended = function () { setTimeout(avanti, x.p); };
      el.onerror = function () { if (qui === passo) errore(); };
      el.src = url(x.f); var pr = el.play(); if (pr && pr.catch) pr.catch(function () { if (qui === passo) errore(); });
    };
    avanti();
  }
  addEventListener('pointerdown', function () { if (!B() || el) return; el = new Audio('data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA='); var pr = el.play(); if (pr && pr.catch) pr.catch(function () {}); }, { once: true, capture: true });
  S.cancel = function () { zitto(); origCancel(); };
  S.speak = function (u) {
    try {
      var it = !u.lang || /^it/i.test(u.lang);
      var l = it ? pezzi(u.text) : null;
      if (l) {
        var fatto = false, fine = function () { if (fatto) return; fatto = true; if (typeof u.onend === 'function') try { u.onend({ type: 'end' }); } catch (e) {} };
        if (typeof u.onstart === 'function') try { u.onstart({ type: 'start' }); } catch (e) {}
        suona(l, fine, function () { origSpeak(u); });
        return;
      }
    } catch (e) {}
    origSpeak(u);
  };
  window.MIG_VOCE = { attiva: function () { return !!B(); }, zitto: zitto };
})();
