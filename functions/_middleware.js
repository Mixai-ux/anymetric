// Sets a functional country cookie (am_country) for the language redirect in /lang-detect.js.
// Only on HTML responses, so static assets stay cacheable; skipped for crawlers.
export async function onRequest({ request, next }) {
  const resp = await next();
  const type = resp.headers.get('Content-Type') || '';
  if (!type.includes('text/html')) return resp;
  const ua = request.headers.get('User-Agent') || '';
  if (/Googlebot|bingbot|Slurp|DuckDuckBot|Baiduspider|YandexBot|facebot|ia_archiver/i.test(ua)) return resp;
  const country = request.headers.get('CF-IPCountry') || '';
  if (!/^[A-Za-z]{2}$/.test(country)) return resp;
  const r = new Response(resp.body, resp);
  r.headers.append('Set-Cookie', `am_country=${country}; Path=/; Max-Age=86400; SameSite=Lax; Secure`);
  return r;
}
