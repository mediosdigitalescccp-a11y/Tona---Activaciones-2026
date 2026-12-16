#!/usr/bin/env python3
"""Consolida las campañas de Toña 2026 (Destapa la Lata, Mundial, Hípica, Celebremos Nicaragua
y Activaciones) por plataforma: Meta y Google.

Uso: python3 datos/build_t26.py <carpeta_dumps> <datos_activaciones.js> <datos_celebremos.js> <salida.js>
La carpeta de dumps contiene lata_fb.json, ga.json, mun_fb.json, mun_ga.json, hip_fb.json, hip_ga.json
(salidas de la API de Google Sheets: {"values": [[...]]}).

Reglas: el alcance, la frecuencia y el CPM vienen de las columnas reales de la hoja y nunca se suman.
"""
import json, os, re, sys, collections

src, act_js, cel_js, out = sys.argv[1:5]
L = lambda n: json.load(open(os.path.join(src, n)))['values']
def num(x):
    try: return float(str(x).replace(',', ''))
    except Exception: return 0.0
def g(r, i): return r[i] if len(r) > i else ''
def jsdata(p):
    s = open(p).read(); return json.loads(s[s.index('=') + 1:].strip().rstrip(';'))

diario = []          # {fecha, camp, canal, imp, inter, views, clics, costo}
cre = []             # creativos {camp, canal, nombre, img|video, imp, inter|views, desde, hasta}
C = {}

def add_day(camp, canal, f, imp, inter=0, views=0, clics=0, costo=0):
    diario.append(dict(fecha=f, camp=camp, canal=canal, imp=imp, inter=inter, views=views, clics=clics, costo=round(costo, 4)))

def meta_cre(camp, rows, di, ui, ni, ii):
    agg = collections.OrderedDict()
    for r in rows:
        f, u, n, imp = g(r, di), g(r, ui), g(r, ni), num(g(r, ii))
        if not f or not n: continue
        o = agg.setdefault(n, dict(camp=camp, canal='Meta', nombre=n, img='', imp=0, desde=f, hasta=f, _b=0))
        o['imp'] += imp; o['desde'] = min(o['desde'], f); o['hasta'] = max(o['hasta'], f)
        if u.startswith('http') and imp >= o['_b']: o['img'], o['_b'] = u, imp
    for o in agg.values(): o.pop('_b'); cre.append(o)

def yt_cre(camp, rows, di, ui, vi):
    agg = collections.OrderedDict()
    for r in rows:
        f, vid, v = g(r, di), g(r, ui), num(g(r, vi))
        if not f or not vid: continue
        o = agg.setdefault(vid, dict(camp=camp, canal='Google', video=vid, views=0, desde=f, hasta=f))
        o['views'] += v; o['desde'] = min(o['desde'], f); o['hasta'] = max(o['hasta'], f)
    cre.extend(agg.values())

# ---------- Destapa la Lata ----------
v = L('lata_fb.json')
for r in v[1:]:
    if g(r, 1) and g(r, 2):
        add_day('lata', 'Meta', r[1], num(r[4]), num(r[5]), num(g(r, 15)), num(r[6]), num(r[8]))
meta_cre('lata', v[1:], 18, 19, 20, 21)
mr = [(g(r, 26), num(g(r, 27))) for r in v[1:] if g(r, 26)]
mf = [num(g(r, 31)) for r in v[1:] if g(r, 30)]
mc = [num(g(r, 35)) for r in v[1:] if g(r, 34)]
C['lata'] = dict(meta=dict(alc=sum(x for _, x in mr) / len(mr), frec=sum(mf) / len(mf), cpm=sum(mc) / len(mc), alc_tipo='mensual',
                           alc_mes=[[m.replace('|', '-'), x] for m, x in sorted(mr)]))
v = L('ga.json')
lata_ga = [r for r in v[1:] if g(r, 1) and g(r, 2) and 'LATAS_' not in g(r, 2)]   # las latas de ago y sep son Celebremos Nicaragua
for r in lata_ga: add_day('lata', 'Google', r[1], num(r[4]), 0, num(r[5]), num(r[6]), num(r[13]))
yt_cre('lata', [r for r in v[1:] if g(r, 18) and g(r, 18) <= '2026-06-30'], 18, 20, 24)
gu = [(g(r, 36), num(g(r, 37))) for r in v[1:] if g(r, 36)]
gf = [num(g(r, 33)) for r in v[1:] if g(r, 32)]
gc = [num(g(r, 29)) for r in v[1:] if g(r, 28)]
C['lata']['google'] = dict(alc=sum(x for _, x in gu) / len(gu), frec=sum(gf) / len(gf), cpm=sum(gc) / len(gc), alc_tipo='mensual',
                           alc_mes=[[m[:7], x] for m, x in sorted(gu)])

# ---------- Mundial ----------
v = L('mun_fb.json')
for r in v[1:]:
    if g(r, 1) and g(r, 2): add_day('mundial', 'Meta', r[1], num(r[4]), num(r[5]), num(g(r, 12)), num(r[6]), num(r[10]))
meta_cre('mundial', v[1:], 18, 19, 20, 21)
C['mundial'] = dict(meta=dict(alc=num(v[1][26]), frec=num(v[1][13]), cpm=num(v[1][14]), alc_tipo='total'))
v = L('mun_ga.json')
for r in v[1:]:
    if g(r, 1) and g(r, 2): add_day('mundial', 'Google', r[1], num(r[4]), 0, num(r[5]), num(r[7]), num(r[8]))
yt_cre('mundial', v[1:], 16, 18, 19)
C['mundial']['google'] = dict(alc=num(v[1][11]), frec=num(v[1][10]), cpm=num(v[1][9]), alc_tipo='total')

# ---------- Hípica ----------
v = L('hip_fb.json')
for r in v[1:]:
    if g(r, 1) and g(r, 2): add_day('hipica', 'Meta', r[1], num(r[4]), num(r[5]), num(g(r, 10)), num(r[6]), num(r[9]))
meta_cre('hipica', v[1:], 16, 17, 18, 20)
C['hipica'] = dict(meta=dict(alc=num(v[1][24]), frec=num(v[1][11]), cpm=num(v[1][12]), alc_tipo='total'))
v = L('hip_ga.json')
for r in v[1:]:
    if g(r, 1) and g(r, 2): add_day('hipica', 'Google', r[1], num(r[4]), 0, num(r[5]), num(r[8]), num(r[6]))
yt_cre('hipica', v[1:], 14, 16, 17)
C['hipica']['google'] = dict(alc=num(v[1][11]), frec=num(v[1][10]), cpm=num(v[1][9]), alc_tipo='total')

# ---------- Celebremos Nicaragua (del dashboard de la campaña) ----------
TN = jsdata(cel_js)
for d in TN['diario']:
    can = 'Meta' if d['canal'] == 'Meta' else 'Google'
    add_day('celebremos', can, d['fecha'], d['impresiones'], d.get('interacciones', 0), d.get('views', 0) or d.get('reproducciones', 0), d.get('clics', 0), d['costo'])
    if d['canal'] == 'Display': diario[-1]['red'] = 'Display'
rs = TN['resumen']
C['celebremos'] = dict(meta=dict(alc=rs['meta']['global'][0], frec=rs['meta']['global'][1], cpm=rs['meta']['global'][2], alc_tipo='total'),
                       google=None)
# YouTube: promedio de las etapas (cada etapa reporta sus usuarios únicos). Display tuvo una sola etapa.
_yt = [v for k, v in rs['youtube'].items() if k != 'global']
_dp = [v for k, v in rs.get('display', {}).items() if k != 'global']
C['celebremos']['google'] = dict(alc=sum(x[0] for x in _yt) / len(_yt), frec=sum(x[1] for x in _yt) / len(_yt), cpm=sum(x[2] for x in _yt) / len(_yt),
                                 alc_tipo='etapa', n=len(_yt), nota='YouTube y Display',
                                 disp_alc=_dp[0][0] if _dp else None, disp_frec=_dp[0][1] if _dp else None)
# Display (Google Display Network): solo Celebremos Nicaragua · Colecciona
_gd = [d for d in TN['diario'] if d['canal'] == 'Display']
DISPLAY = dict(camp='Celebremos Nicaragua · Colecciona', imp=sum(d['impresiones'] for d in _gd), clics=sum(d.get('clics', 0) for d in _gd),
               costo=round(sum(d['costo'] for d in _gd), 2), desde=min(d['fecha'] for d in _gd), hasta=max(d['fecha'] for d in _gd),
               alc=_dp[0][0] if _dp else None, frec=_dp[0][1] if _dp else None) if _gd else None
for et, arr in TN['creativos']['meta'].items():
    for c in arr: cre.append(dict(camp='celebremos', canal='Meta', nombre=c['anuncio'], img='', imp=c['impresiones'], desde=c['desde'], hasta=c['hasta'], etapa=et))
for et, arr in TN['creativos']['youtube'].items():
    for c in arr: cre.append(dict(camp='celebremos', canal='Google', video=c['video'], views=c['views'], desde=c['desde'], hasta=c['hasta']))

# ---------- Activaciones (solo Meta) ----------
TA = jsdata(act_js)
for d in TA['diario']:
    add_day('activaciones', 'Meta', d['fecha'], d['impresiones'], d['interacciones'], d.get('reproducciones', 0), d.get('clics', 0), d['costo'])
ca = TA['campanas']
C['activaciones'] = dict(meta=dict(alc=sum(c['alcance'] for c in ca) / len(ca), frec=sum(c['frecuencia'] for c in ca) / len(ca),
                                   cpm=None, alc_tipo='promedio', n=len(ca)))

NOM = dict(lata='Destapa la Lata', mundial='Mundial', hipica='Hípica', celebremos='Celebremos Nicaragua', activaciones='Activaciones de marca')
camps = []
for k in ['lata', 'mundial', 'hipica', 'celebremos', 'activaciones']:
    ds = [d for d in diario if d['camp'] == k]
    o = dict(id=k, nombre=NOM[k], desde=min(d['fecha'] for d in ds), hasta=max(d['fecha'] for d in ds))
    for can, key in [('Meta', 'meta'), ('Google', 'google')]:
        dd = [d for d in ds if d['canal'] == can]
        if not dd: continue
        t = dict(imp=sum(d['imp'] for d in dd), inter=sum(d['inter'] for d in dd), views=sum(d['views'] for d in dd),
                 clics=sum(d['clics'] for d in dd), costo=round(sum(d['costo'] for d in dd), 2), dias=len({d['fecha'] for d in dd}),
                 desde=min(d['fecha'] for d in dd), hasta=max(d['fecha'] for d in dd))
        t.update(C[k][key])
        if t.get('cpm') is None: t['cpm'] = t['costo'] / t['imp'] * 1000
        o[key] = t
    camps.append(o)

data = dict(actualizado=max(d['fecha'] for d in diario), campanas=camps, display=DISPLAY, diario=sorted(diario, key=lambda d: (d['fecha'], d['camp'], d['canal'])), creativos=cre)
open(out, 'w').write('window.T26 = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')
for o in camps:
    print(o['nombre'], o['desde'], o['hasta'])
    for key in ['meta', 'google']:
        if key in o: t = o[key]; print('   ', key, int(t['alc']), t['alc_tipo'], round(t['frec'], 2), round(t['cpm'], 2), int(t['imp']), t['costo'], int(t['views']), int(t['inter']))
print(len(diario), 'filas;', len(cre), 'creativos')
