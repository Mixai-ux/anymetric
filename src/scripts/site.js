const $ = (id) => document.getElementById(id);
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };
const track = (name, props) => window.plausible?.(name, props && { props });

// Scroll progress and logo parallax
const bar = $('bar');
addEventListener('scroll', () => { const h = document.documentElement, m = h.scrollHeight - h.clientHeight; bar.style.width = (m > 0 ? (h.scrollTop / m) * 100 : 0) + '%'; }, { passive: true });
const stage = $('stage');
if (stage && matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
  const clamp = (v) => Math.max(-1, Math.min(1, v * 2));
  addEventListener('pointermove', (e) => {
    const r = stage.getBoundingClientRect();
    stage.style.setProperty('--dx', clamp((e.clientX - (r.left + r.width / 2)) / innerWidth) * 1.6);
    stage.style.setProperty('--dy', clamp((e.clientY - (r.top + r.height / 2)) / innerHeight) * 0.8);
  }, { passive: true });
}

// Reveal on scroll
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// Mobile menu
const burger = $('burger'), drawer = $('drawer'), overlay = $('drawerOverlay');
const setDrawer = (open) => {
  [drawer, overlay, burger].forEach((el) => el.classList.toggle('open', open));
  burger.setAttribute('aria-expanded', open); drawer.inert = !open;
  document.body.style.overflow = open ? 'hidden' : '';
  if (open) $('drawerClose').focus();
};
burger.addEventListener('click', () => setDrawer(!drawer.classList.contains('open')));
overlay.addEventListener('click', () => setDrawer(false));
$('drawerClose').addEventListener('click', () => { setDrawer(false); burger.focus(); });
drawer.addEventListener('click', (e) => { if (e.target.closest('a')) setDrawer(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && drawer.classList.contains('open')) { setDrawer(false); burger.focus(); } });
matchMedia('(min-width:1024px)').addEventListener('change', () => setDrawer(false));

document.addEventListener('click', (e) => { const a = e.target.closest('a[data-event]'); if (a) track(a.dataset.event); });

// Services menu: closes on Escape, outside click and link click
const mega = $('mega');
document.addEventListener('click', (e) => { if (!mega.contains(e.target) || e.target.closest('.mega-panel a')) mega.open = false; });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && mega.open) { mega.open = false; mega.firstElementChild.focus(); } });

// Phone CTA: appears after the first screen, hides while a form is visible
const dock = $('dock');
if (dock) {
  let past = false, form = false;
  const show = () => dock.classList.toggle('on', past && !form);
  new IntersectionObserver(([e]) => { past = !e.isIntersecting && e.boundingClientRect.top < 0; show(); }).observe(document.querySelector('.hero .cta, .ph .cta'));
  const seen = new Set();
  const fo = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target))); form = seen.size > 0; show(); });
  document.querySelectorAll('form, footer').forEach((el) => fo.observe(el));
}

// Language menu and a suggestion instead of a forced redirect
const sw = $('langSw');
document.addEventListener('click', (e) => { if (!sw.contains(e.target)) sw.removeAttribute('open'); if (e.target.closest('[data-lang]')) store.set('am_lang_chosen', 'manual'); });
const SUGGEST = { en: 'This page is available in English', de: 'Diese Seite gibt es auch auf Deutsch', ru: 'Эта страница есть на русском', pt: 'Esta página está disponível em português', ar: 'هذه الصفحة متاحة بالعربية', es: 'Esta página está disponible en español', fr: 'Cette page existe en français' };
const here = document.documentElement.lang.slice(0, 2);
const want = (navigator.language || '').slice(0, 2).toLowerCase();
const alt = want !== here && SUGGEST[want] && document.querySelector(`link[rel=alternate][hreflang^="${want}"]`);
if (alt && !store.get('am_lang_chosen')) {
  const d = document.createElement('div'); d.className = 'lang-hint'; d.lang = want;
  const a = document.createElement('a'); a.href = alt.href; a.textContent = SUGGEST[want] + ' →';
  const x = document.createElement('button'); x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', 'Close');
  x.onclick = () => { store.set('am_lang_chosen', 'dismissed'); d.remove(); };
  d.append(a, x); document.querySelector('.nav').after(d);
}

// Forms: fetch to web3forms; without JS the form posts there directly and returns to /thank-you
document.querySelectorAll('form[name]').forEach((form) => form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = form.querySelector('button[type=submit]'), text = btn.textContent, t = form.dataset;
  form.querySelector('.form-err')?.remove();
  btn.disabled = true; btn.textContent = t.sending; track(t.event, { form: form.name || form.getAttribute('name') });
  const fd = new FormData(form); fd.delete('redirect');
  fd.append('form_source', form.getAttribute('name')); fd.append('submitted_at', new Date().toISOString()); fd.append('page', location.pathname);
  try {
    const res = await fetch(form.action, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error('Submit failed: ' + res.status);
    track('Form Submit Success', { form: form.getAttribute('name') });
    const ok = document.createElement('div'); ok.className = 'full form-ok'; ok.setAttribute('role', 'status');
    for (const s of ['✓', t.okTitle, t.okText]) { const p = document.createElement('p'); p.textContent = s; ok.append(p); }
    if (t.file) { const a = document.createElement('a'); a.href = t.file; a.download = ''; a.className = 'btn'; a.textContent = t.fileLabel; a.addEventListener('click', () => track('Playbook File')); ok.append(a); }
    form.replaceChildren(ok);
  } catch (err) {
    console.error(err); btn.disabled = false; btn.textContent = text;
    const p = document.createElement('p'); p.className = 'form-err'; p.setAttribute('role', 'alert'); p.textContent = t.error; btn.after(p);
  }
}));
