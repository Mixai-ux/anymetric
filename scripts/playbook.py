"""Builds the playbook PDFs from playbook/*.md. Run: python3 scripts/playbook.py (needs playwright + chromium).
The PDFs are committed to public/files, so the site build does not need a browser."""
import subprocess, pathlib, re, sys
from playwright.sync_api import sync_playwright
R = pathlib.Path(__file__).resolve().parent.parent
LANG = {
    'en': ('Product Growth Playbook', 'December 2026', 'Contents', 'anymetric.ai'),
    'ru': ('Плейбук по росту продукта', 'Декабрь 2026', 'Содержание', 'ru.anymetric.ai'),
    'de': ('Product Growth Playbook', 'Dezember 2026', 'Inhalt', 'anymetric.ai/de'),
    'es': ('Playbook de crecimiento de producto', 'Diciembre de 2026', 'Contenido', 'anymetric.ai/es'),
    'fr': ('Playbook de croissance produit', 'Décembre 2026', 'Sommaire', 'anymetric.ai/fr'),
    'pt': ('Playbook de crescimento de produto', 'Dezembro de 2026', 'Conteúdo', 'anymetric.ai/pt-br'),
    'ar': ('دليل نمو المنتج', 'ديسمبر 2026', 'المحتويات', 'anymetric.ai/ar'),
}
SOURCES = '<ol class="src" dir="ltr">' + ''.join(f'<li>{x}</li>' for x in (R / 'playbook/sources.txt').read_text().splitlines() if x) + '</ol>'
F = (R / 'public/fonts').as_uri()
face = lambda fam, f, w: f"@font-face{{font-family:'{fam}';font-weight:{w};src:url({F}/{f}.woff2)}}"
FONTS = ''.join(f"@font-face{{font-family:Inter Tight;font-weight:{w};unicode-range:{u};src:url({F}/inter-tight-{s}-{w}-normal.woff2)}}"
  for w in (400, 500, 700, 800) for s, u in (('latin', 'U+0000-02FF,U+2000-22FF'), ('cyrillic', 'U+0400-04FF,U+2116')))
AR = ''.join(f"@font-face{{font-family:Plex;font-weight:{w};src:url({F}/ibm-plex-sans-arabic-arabic-{w}-normal.woff2)}}" for w in (400, 700))
CSS = FONTS + AR + """
html[lang=ar] *{font-family:'Inter Tight',Plex,sans-serif!important;letter-spacing:0!important}html[lang=ar] body{line-height:1.75}html[lang=ar] h1,html[lang=ar] h2{line-height:1.4}html[lang=ar] h2{padding-top:3mm}html[lang=ar] .toc li{padding:.9mm 0}
@page{size:A4;margin:20mm 20mm 22mm}@page:first{margin:0}
*{box-sizing:border-box}body{margin:0;font:400 12.6pt/1.55 'Inter Tight',sans-serif;color:#111}
.cover{height:297mm;padding:24mm 20mm;background:#111;color:#fafafa;display:flex;flex-direction:column;page-break-after:always}
.cover .b{font-size:15pt;font-weight:500}.cover h1{font-size:50pt;line-height:1;letter-spacing:-.03em;font-weight:800;margin:auto 0 8mm;max-width:150mm}
.cover p{font-size:14pt;line-height:1.45;max-width:125mm;color:#c9c9c9;margin:0}.cover .d{margin-top:22mm;font-size:10pt;color:#9a9a9a}
.toc{page-break-after:always}.toc ol{list-style:none;padding:0;margin:5mm 0 0}.toc .how{margin-top:7mm}.toc .how h2{font-size:18pt}.toc li{border-top:1px solid #ddd;padding:1.6mm 0;font-size:12pt;font-weight:500}.toc a{color:#111;text-decoration:none}
h2{font-size:27pt;line-height:1.1;letter-spacing:-.02em;font-weight:800;margin:0 0 6mm}
section{page-break-before:always}section.join{page-break-before:auto}section.join{margin-top:14mm}
p{margin:0 0 3.4mm}strong{font-weight:700}ul,ol{margin:0 0 4.5mm;padding-inline-start:5.5mm}li{margin:0 0 1.6mm;break-inside:avoid}li::marker{color:#d1401f;font-weight:700}
table{width:100%;border-collapse:collapse;margin:2mm 0 6mm;break-inside:avoid;font-size:11.6pt}th{text-align:start;font-weight:700;border-bottom:1.5px solid #111;padding-block:2mm;padding-inline-end:3mm}td{border-bottom:1px solid #ddd;padding-block:2.2mm;padding-inline-end:3mm;vertical-align:top}
blockquote{background:#f3f1ee;border-inline-start:3px solid #d1401f;padding:3.5mm 4.5mm;break-inside:avoid;margin:0 0 5mm}blockquote p{margin:0}.src{font-size:10pt;text-align:left}.src li{overflow-wrap:anywhere;margin-bottom:2.4mm}h2,p:has(>strong:only-child){break-after:avoid}
html:not([lang=en]) body{font-size:11.8pt}html:not([lang=en]) h2{font-size:23pt}html:not([lang=en]) table{font-size:11pt}.nb{white-space:nowrap}
.check ul{list-style:none;padding:0}.check li{border-bottom:1px solid #ddd;padding-block:3mm;padding-inline-start:9mm;position:relative;margin:0}.check li:before{content:'';position:absolute;inset-inline-start:0;top:3.4mm;width:4.2mm;height:4.2mm;border:1.4px solid #111}
"""
langs = sys.argv[1:] or list(LANG)
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    for l in langs:
        name, date, toc, site = LANG[l]; rtl = l == 'ar'
        html = subprocess.run(['node', '--input-type=module', '-e', "import {marked} from 'marked';import fs from 'fs';process.stdout.write(marked.parse(fs.readFileSync(process.argv[1],'utf8')))", str(R / f'playbook/{l}.md')], cwd=R, capture_output=True, text=True, check=True).stdout
        head, *secs = re.split(r'(?=<h2>)', html)
        h1 = re.search(r'<h1>(.*?)</h1>', head)[1]; sub = re.search(r'<p>(.*?)</p>', head)[1]
        items = [re.search(r'<h2>(.*?)</h2>', s)[1] for s in secs]
        body = ''
        how = secs.pop(0); items.pop(0)
        for i, s in enumerate(secs):
            s = s.replace('<p>[[SOURCES]]</p>', SOURCES)
            s = re.sub(r'<li>(<strong>[^<]*[^?؟.<])</strong>', r'<li>\1.</strong>', s)
            cls = 'check' if i == len(secs) - 3 else 'join' if i == len(secs) - 2 else ''
            body += f'<section id="s{i}" class="{cls}">{s}</section>'
        tocs = ''.join(f'<li><a href="#s{i}">{t}</a></li>' for i, t in enumerate(items))
        sub = re.sub(r'(?i)e-commerce', lambda m: f'<span class="nb">{m[0]}</span>', sub)
        doc = f'<!doctype html><html lang="{l}" dir="{"rtl" if rtl else "ltr"}"><meta charset="utf-8"><title>{name} | Anymetric</title><style>{CSS}</style><div class="cover"><div class="b">Anymetric</div><h1>{h1}</h1><p>{sub}</p><div class="d">{date}</div></div><div class="toc"><h2>{toc}</h2><ol>{tocs}</ol><div class="how">{how}</div></div>{body}</html>'
        t = R / f'playbook/.{l}.html'; t.write_text(doc); pg.goto(t.as_uri()); pg.evaluate('document.fonts.ready')
        pg.pdf(path=str(R / f'public/files/anymetric-product-growth-playbook-{l}.pdf'), prefer_css_page_size=True, print_background=True, tagged=True, outline=True, display_header_footer=True, header_template='<span></span>',
               footer_template=f'<div style="width:100%;font:8px sans-serif;color:#888;padding:0 20mm;display:flex;justify-content:space-between"><span>{site}</span><span class="pageNumber"></span></div>')
        t.unlink()
    b.close()
