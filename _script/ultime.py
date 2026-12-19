#!/usr/bin/env python3
"""Aggiorna ultime.json, l'elenco delle "Ultime uscite" mostrato nella home.

Legge dalla storia di git quando ogni pagina o scheda e' stata aggiunta al sito,
piu' i file nuovi del commit in corso, e scrive le novita' piu' recenti.
Si avvia da solo prima di ogni commit (hook di git); si puo' anche lanciare a mano:
    python3 strumenti/ultime.py
"""
import html, json, os, re, subprocess, sys
from collections import OrderedDict
from datetime import date, timedelta

RADICE = subprocess.run(['git', 'rev-parse', '--show-toplevel'], capture_output=True, text=True).stdout.strip() or '.'
os.chdir(RADICE)
QUANTE = 12


def git(*a):
    return subprocess.run(['git', *a], capture_output=True, text=True).stdout


def pulisci(t):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', t or ''))).strip()


def leggi(p):
    try:
        return open(p, encoding='utf-8', errors='ignore').read()
    except OSError:
        return ''


def titolo_pagina(p):
    s = leggi(p)
    m = re.search(r'<title>(.*?)</title>', s, re.S)
    t = pulisci(m.group(1)) if m else os.path.basename(p)
    return re.split(r'\s+[—–|·]\s+|\s+-\s+', t)[0].strip()


def pubblica(p):
    s = leggi(p).lower()
    return s and 'noindex' not in s and 'http-equiv="refresh"' not in s


# titoli delle schede dai due elenchi dei Materiali
SCHEDE = {}
for elenco, cartella in (('materiali/materiali.js', 'materiali/file/'), ('materiali/caa/caa.js', 'materiali/caa/file/')):
    s = leggi(elenco)
    for blocco in re.findall(r'\{[^{}]*\}', s):
        f = re.search(r'["\']?file["\']?\s*:\s*["\']([^"\']+)["\']', blocco)
        t = re.search(r'["\']?titolo["\']?\s*:\s*["\']([^"\']+)["\']', blocco)
        if f and t:
            SCHEDE[cartella + f.group(1)] = t.group(1)


def classifica(p):
    """(sezione, chiave di raggruppamento o None, url, titolo) per i file da mostrare."""
    b = os.path.basename(p)
    if p.endswith('.html'):
        if not os.path.exists(p) or not pubblica(p):
            return None
        if re.match(r'inclusione/news/[^/]+\.html$', p) and b not in ('index.html', 'benvenuto.html', 'glossario-inclusione.html'):
            return ('Blog Inclusione', None, p, titolo_pagina(p))
        if re.match(r'blog/[^/]+\.html$', p) and b not in ('index.html', 'blog-index.html', 'articolo-esempio.html'):
            return ('Blog AI', None, p, titolo_pagina(p))
        if re.match(r'biblioteca/[^/]+\.html$', p) and b != 'index.html':
            return ('Letture scientifiche', None, p, titolo_pagina(p))
        if re.match(r'formazione/[^/]+/index\.html$', p):
            m = re.search(r'<title>(.*?)</title>', leggi(p), re.S)
            parti = [x.strip() for x in re.split(r'\s+[—–|·]\s+', pulisci(m.group(1)) if m else '') if x.strip()]
            nome = [x for x in parti if x.lower() not in ('programma', "l'archivio del maestro stefano testa")]
            return ('Formazione', None, p, 'Nuovo corso: ' + (nome[0] if nome else titolo_pagina(p)))
        if re.match(r'mente-in-gioco/[^/]+\.html$', p) and b != 'index.html':
            return ('Mente in gioco', 'giochi', 'mente-in-gioco/index.html', titolo_pagina(p))
        if re.match(r'[^/]+/index\.html$', p) and p.split('/')[0] in ('zaino', 'cassetta', 'mente-in-gioco'):
            return ('Nuova sezione', None, p, titolo_pagina(p))
        return None
    if p.endswith('.pdf') and p in SCHEDE and os.path.exists(p):
        return ('Materiali', 'schede', 'materiali/index.html', SCHEDE[p])
    return None


# file aggiunti: storia di git, dal piu' vecchio al piu' nuovo, poi quelli del commit in corso
aggiunti = OrderedDict()
data = None
for riga in git('log', '--reverse', '--diff-filter=A', '--name-only', '--format=@%ad', '--date=short').splitlines():
    if riga.startswith('@'):
        data = riga[1:]
    elif riga.strip() and riga not in aggiunti:
        aggiunti[riga] = data
oggi = date.today().isoformat()
for riga in git('diff', '--cached', '--diff-filter=A', '--name-only').splitlines():
    if riga.strip() and riga not in aggiunti:
        aggiunti[riga] = oggi

gruppi = OrderedDict()
singoli = []
for p, d in aggiunti.items():
    c = classifica(p)
    if not c:
        continue
    sezione, chiave, url, titolo = c
    if chiave:
        g0 = date.fromisoformat(d); settimana = (g0 - timedelta(days=g0.weekday())).isoformat()
        g = gruppi.setdefault((settimana, chiave), {'data': d, 'sezione': sezione, 'url': url, 'titoli': []})
        g['titoli'].append(titolo); g['data'] = max(g['data'], d)
    else:
        singoli.append({'data': d, 'sezione': sezione, 'url': url, 'titolo': titolo})

for g in gruppi.values():
    t = g.pop('titoli')
    nome = 'giochi nuovi' if g['sezione'] == 'Mente in gioco' else 'schede nuove'
    if len(t) == 1:
        g['titolo'] = t[0]
    else:
        g['titolo'] = '%d %s' % (len(t), nome)
        g['nota'] = ', '.join(t[:3]) + (' e altre' if len(t) > 3 else '')
    singoli.append(g)

singoli.sort(key=lambda x: x['data'], reverse=True)
# al massimo due righe per sezione, cosi' la lista resta varia
uscite, per_sezione = [], {}
for u in singoli:
    if per_sezione.get(u['sezione'], 0) >= 2:
        continue
    per_sezione[u['sezione']] = per_sezione.get(u['sezione'], 0) + 1
    uscite.append(u)
    if len(uscite) >= QUANTE:
        break
nuovo = json.dumps({'aggiornato': oggi, 'uscite': uscite}, ensure_ascii=False, indent=1) + '\n'
vecchio = leggi('ultime.json')
if re.sub(r'"aggiornato": "[^"]*"', '', vecchio) != re.sub(r'"aggiornato": "[^"]*"', '', nuovo):
    open('ultime.json', 'w', encoding='utf-8').write(nuovo)
    print('ultime.json aggiornato:', len(uscite), 'novità')
if '--hook' in sys.argv:
    subprocess.run(['git', 'add', 'ultime.json'])
