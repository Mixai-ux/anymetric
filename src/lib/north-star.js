// One invented marketplace. Each year the team picks the budget (up to a cap) and its split so that ITS metric is highest.
export const STARS = ['pyramid', 'net', 'gross', 'repeat'];
export const BASE = { start: 90, market: 400, reach: .3, cac: 40, keep: .62, keepMax: .86, care: 14, fRep: 58, fNew: 30, margin: 1.1, fixed: 2500, spend: .8, window: .1, floor: .75, payback: 1, lid: .5 };
export const SLIDERS = [['cac', 15, 90, 1], ['keep', .5, .78, .01], ['care', 6, 30, 1], ['spend', .4, 1, .05]];
function step(A, B, s, p) {
  const acq = B * s, cap = p.reach * p.market * Math.max(0, 1 - A / p.market);
  const fresh = cap > 0 ? cap * (1 - Math.exp(-acq / (cap * p.cac))) : 0;
  const lift = (p.keepMax - p.keep) * (1 - Math.exp(-((B - acq) / A) / p.care));
  const r = p.keep + lift, tNew = fresh * p.fNew, trips = A * r * p.fRep + tNew;
  // seen: trips the team can report inside its window, where only part of the retention gain shows
  return { B, r, trips, seen: A * (p.keep + lift * p.window) * p.fRep, tNew, end: A * r + fresh, cac: fresh > .01 ? acq / fresh : 0, profit: trips * p.margin - B - p.fixed };
}
const score = {
  gross: (x) => x.seen + x.tNew,
  repeat: (x) => x.seen,
  net: (x, p) => x.profit + x.end * p.fRep * p.margin * (x.r + .9 * x.r ** 2 + .81 * x.r ** 3),
  pyramid: (x, p) => x.seen + x.tNew - 1e5 * (Math.max(0, p.floor - x.r) + Math.max(0, x.cac / (p.fRep * p.margin) - p.payback) + Math.max(0, x.B / x.trips - p.lid)),
};
export function run(star, p, years) {
  let A = p.start, last = A * p.fRep * .9, sum = 0; const out = [];
  for (let y = 0; y < years; y++) {
    let best, top = -Infinity;
    for (let b = 0; b <= 20; b++) for (let i = 0; i <= 40; i++) {
      const x = step(A, last * p.spend * b / 20, i / 40, p), v = score[star](x, p);
      if (v > top + 1e-6) { top = v; best = x; }
    }
    sum += best.profit; out.push({ ...best, sum }); A = best.end; last = best.trips;
  }
  return out;
}
// Shared by the build (default table, works without JS) and the browser.
export function table(R, years, t, loc) {
  const n = (v, d = 1) => (Math.abs(v) < .5 / 10 ** d ? 0 : v).toLocaleString(loc, { minimumFractionDigits: d, maximumFractionDigits: d }).replace('-', '−');
  const rows = [[t.rows.sum.replace('{n}', years), (x) => `<b>${n(x.sum / 1e3)}</b>`], [t.rows.profit, (x) => n(x.profit / 1e3)], [t.rows.trips, (x) => n(x.trips / 1e3)], [t.rows.end, (x) => n(x.end, 0)], [t.rows.keep, (x) => n(x.r * 100, 0) + '%'], [t.rows.cost, (x) => '$' + n(x.B / x.trips, 2)]];
  return `<table><thead><tr><th scope="col">${t.year.replace('{n}', years)}</th>${STARS.map((k) => `<th scope="col"><i class="ns-${k}"></i>${t.names[k]}</th>`).join('')}</tr></thead><tbody>${rows.map(([h, f]) => `<tr><th scope="row">${h}</th>${STARS.map((k) => `<td><bdi>${f(R[k][years - 1])}</bdi></td>`).join('')}</tr>`).join('')}</tbody></table>`;
}
