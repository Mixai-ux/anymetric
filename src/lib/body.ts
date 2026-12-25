import { Marked } from 'marked';
import { href } from './site';

// Page text is plain Markdown: ## opens a section, "-" is a list, "1. **Step** text" is a process.
export function sections(md: string, lang: string) {
  const m = new Marked({ renderer: {
    link({ href: h, tokens }) { return `<a href="${href(lang, h)}">${this.parser.parseInline(tokens)}</a>`; },
    table({ header, rows }) {
      const row = (cells: any[], tag: string) => `<tr>${cells.map((c, i) => { const t = i || tag === 'th' ? tag : 'th'; return `<${t}${t === 'th' ? ` scope="${tag === 'th' ? 'col' : 'row'}"` : ''}>${this.parser.parseInline(c.tokens)}</${t}>`; }).join('')}</tr>`;
      return `<table><thead>${row(header, 'th')}</thead><tbody>${rows.map((x) => row(x, 'td')).join('')}</tbody></table>`;
    },
    list(l) {
      const items = l.items.map((i) => ({ i, t: ((i.tokens[0] as any)?.tokens ?? []) as any[] }));
      if (l.ordered) return `<ol class="how">${items.map(({ t }) => {
        const [b, ...rest] = t;
        if (b?.type !== 'strong') throw new Error(`Step must start with **bold** in "${lang}": ${l.raw.slice(0, 80)}`);
        return `<li><b>${this.parser.parseInline(b.tokens)}</b><span>${this.parser.parseInline(rest).trim()}</span></li>`;
      }).join('')}</ol>`;
      const linked = items.every(({ t }) => t[0]?.type === 'link') ? ' linked' : '';
      return `<ul class="list${linked}">${items.map(({ t }) => `<li>${this.parser.parseInline(t)}</li>`).join('')}</ul>`;
    },
  } });
  return md.trim().split(/^## /m).filter(Boolean).map((s) => {
    const nl = s.indexOf('\n');
    return { h2: m.parseInline(s.slice(0, nl)) as string, html: m.parse(s.slice(nl)) as string };
  });
}
