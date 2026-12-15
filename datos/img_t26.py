#!/usr/bin/env python3
"""Paso 2 de build_t26: resuelve las imágenes de los creativos de Meta (local cuando se puede descargar)."""
import json, subprocess, hashlib, os, glob, re
p = 'datos26.js'; s = open(p).read(); D = json.loads(s[s.index('=') + 1:].strip().rstrip(';'))
CEL = '/home/user/tona---celebremos-nicaragua/img/meta'
files = {os.path.basename(f)[:-5]: f for f in glob.glob(CEL + '/**/*.webp', recursive=True)}
os.makedirs('img/t26', exist_ok=True)
for c in D['creativos']:
    if c['canal'] != 'Meta': continue
    if c['camp'] == 'celebremos':
        f = files.get(c['nombre']) or files.get(re.sub(r'[^A-Z0-9_]', '', c['nombre'].upper().replace(' ', '_')))
        if f: dst = 'img/t26/cel_' + os.path.basename(f); subprocess.run(['cp', f, dst]); c['img'] = dst
        continue
    u = c.get('img', '')
    if 'fbcdn' in u:
        dst = 'img/t26/' + hashlib.md5(u.encode()).hexdigest()[:10] + '.jpg'
        if not os.path.exists(dst):
            r = subprocess.run(['curl', '-s', '-o', dst, '-w', '%{http_code}', u], capture_output=True, text=True).stdout
            if r != '200' or os.path.getsize(dst) < 2000: os.remove(dst); continue
        c['img'] = dst
open(p, 'w').write('window.T26 = ' + json.dumps(D, ensure_ascii=False, separators=(',', ':')) + ';\n')
