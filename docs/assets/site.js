const groups = [...document.querySelectorAll('.group')];
const wide = matchMedia('(min-width:801px) and (hover:hover)');
const set = (g, on) => { g.classList.toggle('open', on); g.firstElementChild.setAttribute('aria-expanded', on); };
const only = g => groups.forEach(x => set(x, x === g));
groups.forEach(g => {
  let t, hoveredAt = 0;
  g.firstElementChild.addEventListener('click', () => {
    if (g.classList.contains('open') && Date.now() - hoveredAt < 400) return; // hover just opened it
    g.classList.contains('open') ? set(g, false) : only(g);
  });
  g.addEventListener('mouseenter', () => { if (!wide.matches) return; clearTimeout(t); if (!g.classList.contains('open')) hoveredAt = Date.now(); only(g); });
  g.addEventListener('mouseleave', () => { if (wide.matches) t = setTimeout(() => set(g, false), 180); });
});
document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; const g = groups.find(x => x.classList.contains('open')); if (g) { set(g, false); g.firstElementChild.focus(); } });
document.addEventListener('click', e => { if (!e.target.closest('.group')) only(null); });

const burger = document.querySelector('.burger'), menu = document.getElementById('menu');
burger.addEventListener('click', () => { const on = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', on); burger.textContent = on ? 'Close' : 'Menu'; });

// Clips play by themselves while on screen, unless the visitor paused them or asked their device for less motion.
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('.clip').forEach(c => {
  const v = c.querySelector('video'), b = c.querySelector('button'), name = b.getAttribute('aria-label').slice(5);
  let auto = !calm;
  b.addEventListener('click', () => { auto = v.paused; v.paused ? v.play() : v.pause(); });
  new IntersectionObserver(([e]) => { if (!e.isIntersecting) v.pause(); else if (auto) v.play().catch(() => {}); }, { threshold: .35 }).observe(c);
  const sync = () => { b.textContent = v.paused ? 'Play' : 'Pause'; b.setAttribute('aria-label', b.textContent + ' ' + name); };
  v.addEventListener('play', sync); v.addEventListener('pause', sync);
});

document.querySelectorAll('form[data-mail]').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault();
  const body = [...new FormData(f)].filter(([, v]) => v.trim()).map(([k, v]) => `${k}: ${v}`).join('\n');
  location.href = `mailto:${f.dataset.mail}?subject=${encodeURIComponent(f.dataset.subject)}&body=${encodeURIComponent(body)}`;
  f.querySelector('.note').textContent = `Your draft should now be open in your email app. If nothing opened, write to ${f.dataset.mail}.`;
}));
document.querySelectorAll('.copy').forEach(b => b.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; } catch { b.textContent = 'Select the address to copy'; }
}));
