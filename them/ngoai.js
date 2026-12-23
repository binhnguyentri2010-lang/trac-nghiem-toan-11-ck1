// Trang ngoài: ảnh bốn môn (dò tia bằng Blender Cycles) thay cho hình nét.
(() => {
  const D = document, R = D.documentElement, $ = (s, e = D) => e.querySelector(s), nhe = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const GOC = '../them/anh/';
  const o = [...D.querySelectorAll('.grid button')].map((b, i) => {
    const mon = ['toan', 'ly', 'hoa', 'sinh'][i], a = D.createElement('span'); a.className = 'n-anh'; a.setAttribute('aria-hidden', 'true'); b.style.setProperty('--i', i);
    a.innerHTML = `<img src="${GOC + mon}.webp" width="1200" height="1200" alt="" decoding="async">`; b.prepend(a);
    return { b, a, bat: false };
  });
  const bat = h => { if (h.bat) return; o.forEach(x => x !== h && tat(x)); h.bat = true; h.b.classList.add('n-bat'); };
  const tat = h => { h.bat = false; h.b.classList.remove('n-bat') };
  for (const h of o) {
    h.b.addEventListener('pointerenter', e => e.pointerType === 'mouse' && bat(h)); h.b.addEventListener('pointerleave', e => e.pointerType === 'mouse' && tat(h));
    h.b.addEventListener('pointerdown', () => bat(h)); h.b.addEventListener('focus', () => h.b.matches(':focus-visible') && bat(h)); h.b.addEventListener('blur', () => tat(h));
  }
  // bấm môn: trang môn mở ra từ chỗ hình vừa bấm
  D.addEventListener('click', e => {
    const b = e.target.closest('[data-page]'), v = $('#viewer'); if (!b || nhe || !v.open) return; const h = o.find(h => h.b === b) || o[1], r = h.a.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    v.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px at ${x}px ${y}px)` }], { duration: 560, easing: 'cubic-bezier(.45,.05,.25,1)' });
  });
  R.dataset.them = 1;
})();
