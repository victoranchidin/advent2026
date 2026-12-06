#!/usr/bin/env python3
"""Generate short-link pages for GitHub Pages, e.g. /ro/adult/, /de/3/, /en/, /7/.

Each page is a copy of index.html with a <base> tag (so it loads the same files)
and a PRESET that selects language and/or level. Run after changing index.html:

    python3 tools/make_links.py
"""
import json, os, shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LANGS = ['de', 'en', 'ro']
LEVELS = [str(i) for i in range(1, 9)] + ['adult']

src = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()

def page(depth, preset):
    base = '../' * depth
    html = src.replace('<meta charset="utf-8">', f'<meta charset="utf-8">\n<base href="{base}">', 1)
    html = html.replace('<script src="js/data.js"></script>',
                        f'<script>window.PRESET={json.dumps(preset)}</script>\n<script src="js/data.js"></script>', 1)
    if preset.get('lang'):
        html = html.replace('<html lang="de">', f'<html lang="{preset["lang"]}">', 1)
    return html

def write(path, html):
    d = os.path.join(ROOT, *path)
    os.makedirs(d, exist_ok=True)
    open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(html)

# clean old generated folders
for name in LANGS + LEVELS:
    shutil.rmtree(os.path.join(ROOT, name), ignore_errors=True)

n = 0
for lang in LANGS:
    write([lang], page(1, {'lang': lang})); n += 1
    for lv in LEVELS:
        write([lang, lv], page(2, {'lang': lang, 'level': 9 if lv == 'adult' else int(lv)})); n += 1
for lv in LEVELS:
    write([lv], page(1, {'level': 9 if lv == 'adult' else int(lv)})); n += 1

# 404 fallback: understands other spellings and orders, e.g. /adult/ro/, /RO/Erwachsene, /de/klasse-3
open(os.path.join(ROOT, '404.html'), 'w', encoding='utf-8').write('''<!DOCTYPE html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Advent-Spiele</title></head>
<body style="background:#0f2347;color:#fff;font:18px system-ui,sans-serif;text-align:center;padding:40px">…
<script>
{
  const segs=location.pathname.split('/').filter(Boolean);
  const LANG={de:'de',deutsch:'de',german:'de',en:'en',english:'en',englisch:'en',ro:'ro',romana:'ro','română':'ro',romanian:'ro','rumänisch':'ro',rumaenisch:'ro'};
  const lvl=s=>{s=s.replace(/^(klasse|class|clasa|grade|stufe|level|nivel|k)[-_ ]?/,'').replace(/[.]$/,'');
    if(/^[1-8]$/.test(s))return s;
    if(['9','a','adult','adults','erwachsene','erwachsen','adulti','adulți','grown-ups'].includes(s))return 'adult';
    return null};
  let base='/';
  if(segs.length){const f=decodeURIComponent(segs[0]).toLowerCase();if(!LANG[f]&&!lvl(f))base='/'+segs.shift()+'/'}
  let lang=null,lv=null;
  for(const raw of segs){const s=decodeURIComponent(raw).toLowerCase();if(LANG[s])lang=LANG[s];else if(lvl(s))lv=lvl(s)}
  location.replace(base+(lang?lang+'/':'')+(lv?lv+'/':'')+location.hash);
}
</script></body></html>
''')
print(f'{n} short-link pages + 404.html written')
