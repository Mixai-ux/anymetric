import { BASE, SLIDERS, STARS, run, table } from '../lib/north-star.js';
const root = document.getElementById('ns');
if (root) {
  const t = JSON.parse(root.dataset.t), loc = root.dataset.loc, $ = (s) => root.querySelector(s);
  const svg = $('svg'), tip = $('.ns-tip'), money = (v, d = 1) => v.toLocaleString(loc, { minimumFractionDigits: d, maximumFractionDigits: d }).replace('-', '−');
  const show = { cac: (v) => '$' + v, keep: (v) => Math.round(v * 100) + '%', care: (v) => '$' + v, spend: (v) => '$' + money(v, 2) };
  let R = {}, H = 10, g;
  const calc = () => {
    const p = { ...BASE, window: +$('[name=ns-w]:checked').value }; H = +$('[name=ns-h]:checked').value;
    for (const [k] of SLIDERS) { p[k] = +$('#ns-' + k).value; $(`[for=ns-${k}] output`).textContent = show[k](p[k]); }
    for (const k of STARS) R[k] = run(k, p, H);
    $('.ns-table').innerHTML = table(R, H, t, loc); draw();
  };
  const draw = () => {
    const W = svg.clientWidth, h = svg.clientHeight; if (!W) return;
    const l = 34, r = 54, top = 12, b = 28, all = STARS.flatMap((k) => R[k].map((x) => x.sum / 1e3)).concat(0);
    let lo = Math.min(...all), hi = Math.max(...all); const st = [1, 2, 5, 10, 20, 50].find((s) => (hi - lo) / s <= 6) || 100;
    lo = Math.floor(lo / st) * st; hi = Math.ceil(hi / st) * st;
    const X = (y) => l + (W - l - r) * y / H, Y = (v) => top + (h - top - b) * (hi - v) / (hi - lo); let o = '';
    for (let v = lo; v <= hi; v += st) o += `<line x1="${l}" x2="${W - r}" y1="${Y(v)}" y2="${Y(v)}" class="${v ? 'g' : 'z'}"/><text x="${l - 7}" y="${Y(v) + 4}" text-anchor="end">${money(v, 0)}</text>`;
    for (let y = 1; y <= H; y++) if (H < 8 || y % 2 === 0) o += `<text x="${X(y)}" y="${h - 6}" text-anchor="middle">${y}</text>`;
    for (const k of STARS) o += `<path class="ns-${k}" d="M${X(0)} ${Y(0)}${R[k].map((x, i) => `L${X(i + 1)} ${Y(x.sum / 1e3)}`).join('')}"/><circle class="ns-${k}" cx="${X(H)}" cy="${Y(R[k][H - 1].sum / 1e3)}" r="4.5"/>`;
    const e = STARS.map((k) => R[k][H - 1].sum / 1e3).sort((a, c) => c - a).map((v) => ({ v })); let last = -99, lim = h - b + 8;
    for (const x of e) { x.y = Math.max(Y(x.v) + 5, last + 16); last = x.y; }
    for (const x of [...e].reverse()) { x.y = Math.min(x.y, lim); lim = x.y - 16; }
    for (const x of e) o += `<text class="v" x="${X(H) + 9}" y="${x.y}">${money(x.v)}</text>`;
    svg.innerHTML = o; g = { X, W, l, r }; tip.hidden = true;
  };
  svg.addEventListener('pointermove', (e) => {
    const x = e.clientX - svg.getBoundingClientRect().left, y = Math.max(1, Math.min(H, Math.round((x - g.l) / (g.W - g.l - g.r) * H)));
    tip.innerHTML = `<b>${t.year.replace('{n}', y)}</b>` + STARS.map((k) => [k, R[k][y - 1].sum / 1e3]).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<span><i class="ns-${k}"></i>${t.names[k]}: <bdi>${money(v)}</bdi></span>`).join('');
    tip.hidden = false; const px = g.X(y); tip.style.left = Math.max(0, Math.min(g.W - tip.offsetWidth, px > g.W / 2 ? px - tip.offsetWidth - 12 : px + 12)) + 'px';
  });
  svg.addEventListener('pointerleave', () => { tip.hidden = true; });
  root.addEventListener('input', calc);
  $('.ns-reset').addEventListener('click', () => { for (const e of root.querySelectorAll('input')) { e.value = e.defaultValue; e.checked = e.defaultChecked; } calc(); });
  root.classList.add('on'); calc(); new ResizeObserver(draw).observe(svg);
}
