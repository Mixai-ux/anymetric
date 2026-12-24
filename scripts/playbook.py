"""Builds the playbook PDFs from playbook/*.md. Run: python3 scripts/playbook.py (needs playwright + chromium).
The PDFs are committed to public/files, so the site build does not need a browser."""
import subprocess, pathlib, re, sys
from playwright.sync_api import sync_playwright
R = pathlib.Path(__file__).resolve().parent.parent
LANG = {'en': ('Product Growth Playbook', 'December 2026', 'Contents'), 'ru': ('Плейбук по росту продукта', 'Декабрь 2026', 'Содержание')}
F = (R / 'public/fonts').as_uri()
face = lambda fam, f, w: f"@font-face{{font-family:'{fam}';font-weight:{w};src:url({F}/{f}.woff2)}}"
FONTS = ''.join(f"@font-face{{font-family:Inter Tight;font-weight:{w};unicode-range:{u};src:url({F}/inter-tight-{s}-{w}-normal.woff2)}}"
  for w in (400, 500, 700, 800) for s, u in (('latin', 'U+0000-02FF,U+2000-22FF'), ('cyrillic', 'U+0400-04FF,U+2116')))
CSS = FONTS + """
@page{size:A4;margin:20mm 20mm 22mm}@page:first{margin:0}
*{box-sizing:border-box}body{margin:0;font:400 12.6pt/1.55 'Inter Tight',sans-serif;color:#111}
.cover{height:297mm;padding:24mm 20mm;background:#111;color:#fafafa;display:flex;flex-direction:column;page-break-after:always}
.cover .b{font-size:15pt;font-weight:500}.cover h1{font-size:50pt;line-height:1;letter-spacing:-.03em;font-weight:800;margin:auto 0 8mm;max-width:150mm}
.cover p{font-size:14pt;line-height:1.45;max-width:125mm;color:#c9c9c9;margin:0}.cover .d{margin-top:22mm;font-size:10pt;color:#9a9a9a}
.toc{page-break-after:always}.toc ol{list-style:none;padding:0;margin:8mm 0 0}.toc .how{margin-top:12mm}.toc .how h2{font-size:18pt}.toc li{border-top:1px solid #ddd;padding:2.6mm 0;font-size:13pt;font-weight:500}.toc a{color:#111;text-decoration:none}
h2{font-size:27pt;line-height:1.1;letter-spacing:-.02em;font-weight:800;margin:0 0 6mm}
section{page-break-before:always}section.join{page-break-before:auto}section.join{margin-top:14mm}
p{margin:0 0 3.4mm}strong{font-weight:700}ul,ol{margin:0 0 4.5mm;padding-left:5.5mm}li{margin:0 0 1.6mm;break-inside:avoid}li::marker{color:#d1401f;font-weight:700}
table{width:100%;border-collapse:collapse;margin:2mm 0 6mm;break-inside:avoid;font-size:11.6pt}th{text-align:left;font-weight:700;border-bottom:1.5px solid #111;padding:2mm 3mm 2mm 0}td{border-bottom:1px solid #ddd;padding:2.2mm 3mm 2.2mm 0;vertical-align:top}
.ill{background:#f3f1ee;border-left:3px solid #d1401f;padding:3.5mm 4.5mm;break-inside:avoid;margin:0 0 5mm}
.check ul{list-style:none;padding:0}.check li{border-bottom:1px solid #ddd;padding:3mm 0 3mm 9mm;position:relative;margin:0}.check li:before{content:'';position:absolute;left:0;top:3.4mm;width:4.2mm;height:4.2mm;border:1.4px solid #111}
"""
langs = sys.argv[1:] or list(LANG)
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    for l in langs:
        name, date, toc = LANG[l]
        html = subprocess.run(['node', '--input-type=module', '-e', "import {marked} from 'marked';import fs from 'fs';process.stdout.write(marked.parse(fs.readFileSync(process.argv[1],'utf8')))", str(R / f'playbook/{l}.md')], cwd=R, capture_output=True, text=True, check=True).stdout
        head, *secs = re.split(r'(?=<h2>)', html)
        h1 = re.search(r'<h1>(.*?)</h1>', head)[1]; sub = re.search(r'<p>(.*?)</p>', head)[1]
        items = [re.search(r'<h2>(.*?)</h2>', s)[1] for s in secs]
        body = ''
        how = secs.pop(0); items.pop(0)
        for i, s in enumerate(secs):
            s = re.sub(r'<p>(<strong>(?:Illustration|Иллюстрация)\.)', r'<p class="ill">\1', s)
            s = re.sub(r'<li>(<strong>[^<]*[^?.<])</strong>', r'<li>\1.</strong>', s)
            cls = 'check' if i == len(secs) - 2 else 'join' if i == len(secs) - 1 else ''
            body += f'<section id="s{i}" class="{cls}">{s}</section>'
        tocs = ''.join(f'<li><a href="#s{i}">{t}</a></li>' for i, t in enumerate(items))
        doc = f'<!doctype html><html lang="{l}"><meta charset="utf-8"><title>{name} | Anymetric</title><style>{CSS}</style><div class="cover"><div class="b">Anymetric</div><h1>{h1}</h1><p>{sub}</p><div class="d">{date}</div></div><div class="toc"><h2>{toc}</h2><ol>{tocs}</ol><div class="how">{how}</div></div>{body}</html>'
        t = R / f'playbook/.{l}.html'; t.write_text(doc); pg.goto(t.as_uri()); pg.evaluate('document.fonts.ready')
        site = 'ru.anymetric.ai' if l == 'ru' else 'anymetric.ai'
        pg.pdf(path=str(R / f'public/files/anymetric-product-growth-playbook-{l}.pdf'), prefer_css_page_size=True, print_background=True, tagged=True, outline=True, display_header_footer=True, header_template='<span></span>',
               footer_template=f'<div style="width:100%;font:8px sans-serif;color:#888;padding:0 20mm;display:flex;justify-content:space-between"><span>{site}</span><span class="pageNumber"></span></div>')
        t.unlink()
    b.close()
