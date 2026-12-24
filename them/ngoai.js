// Trang ngoài: ảnh bốn môn (dò tia bằng Blender Cycles) chuyển động khi rê chuột hoặc chạm. 
(() => {
  const D = document, R = D.documentElement, $ = (s, e = D) => e.querySelector(s), nhe = matchMedia('(prefers-reduced-motion:reduce)').matches;
  // mỗi môn: số khung và số giây của một lượt; khung 0 trùng với ảnh tĩnh nên bắt đầu và dừng đều ở ảnh tĩnh
  const LUOT = { toan: [48, 2.8], ly: [40, 2.8], hoa: [36, 3], sinh: [36, 3.2] }, COT = 8, CO = 600, GOC = '../them/anh/';
  const o = [...D.querySelectorAll('.grid button')].map((b, i) => {
    const mon = ['toan', 'ly', 'hoa', 'sinh'][i], a = D.createElement('span'); a.className = 'n-anh'; a.setAttribute('aria-hidden', 'true'); b.style.setProperty('--i', i);
    a.innerHTML = `<img src="${GOC + mon}.webp?v=5" width="1200" height="1200" alt="" decoding="async"><canvas width="${CO}" height="${CO}"></canvas>`; b.prepend(a);
    return { b, a, mon, g: $('canvas', a).getContext('2d'), bat: false, rq: 0, tai: 0 };
  });
  // chạm vào thì hình cử động đúng một lượt rồi thôi. Tấm khung chỉ tải khi cần, xong lượt là thả ảnh giải nén cho nhẹ máy
  const chay = async h => {
    if (h.rq || h.tai) return; h.tai = 1; const u = `${GOC + h.mon}-dong.webp?v=5`;
    const anh = await fetch(u).then(r => r.blob()).then(createImageBitmap).catch(() => { const t = new Image(); t.src = u; return t.decode().then(() => t).catch(() => null) }); // giải nén ngoài luồng chính nên lúc bắt đầu không khựng
    h.tai = 0; if (!anh) return; if (!h.bat) return anh.close?.();
    const [n, giay] = LUOT[h.mon]; let t0, cu = -1;
    const f = now => { t0 ??= now; const p = Math.min(1, (now - t0) / 1000 / giay), k = Math.round((p - Math.sin(2 * Math.PI * p) / (2 * Math.PI) * .7) * n) % n; if (p === 1) { h.rq = 0; h.a.classList.remove('chay'); return anh.close?.() } if (k !== cu) { cu = k; h.g.clearRect(0, 0, CO, CO); h.g.drawImage(anh, k % COT * CO, (k / COT | 0) * CO, CO, CO, 0, 0, CO, CO); h.a.classList.add('chay') } h.rq = requestAnimationFrame(f) };
    h.rq = requestAnimationFrame(f);
  };
  const bat = h => { if (h.bat) return; o.forEach(x => x !== h && tat(x)); h.bat = true; h.b.classList.add('n-bat'); if (!nhe && R.dataset.them === '1') chay(h) };
  const tat = h => { h.bat = false; h.b.classList.remove('n-bat') };
  for (const h of o) {
    h.b.addEventListener('pointerenter', e => e.pointerType === 'mouse' && bat(h)); h.b.addEventListener('pointerleave', e => e.pointerType === 'mouse' && tat(h));
    h.b.addEventListener('pointerdown', () => bat(h)); h.b.addEventListener('focus', () => h.b.matches(':focus-visible') && bat(h)); h.b.addEventListener('blur', () => tat(h));
  }
  // Máy cảm ứng không có rê chuột: mỗi hình tự cử động một lượt lúc lần đầu hiện trọn trên màn hình, lần lượt từng hình, xong thì đứng yên
  if (!nhe && matchMedia('(hover:none)').matches) {
    const hang = []; let ban = 0; const ngu = t => new Promise(r => setTimeout(r, t));
    const ke = async () => { if (ban) return; ban = 1; for (let h; (h = hang.shift());) { if (D.hidden || $('dialog[open]') || R.dataset.them !== '1') continue; bat(h); await ngu(LUOT[h.mon][1] * 800); if (h.bat && !h.b.matches(':active')) tat(h) } ban = 0 };
    setTimeout(() => { const io = new IntersectionObserver(e => { for (const x of e) if (x.isIntersecting) { io.unobserve(x.target); hang.push(o.find(h => h.a === x.target)) } ke() }, { threshold: .9 }); o.forEach(h => io.observe(h.a)) }, 1900);
  }

  // bấm môn: trang môn mở ra từ chỗ hình vừa bấm
  D.addEventListener('click', e => {
    const b = e.target.closest('[data-page]'), v = $('#viewer'); if (!b || nhe || !v.open) return; const h = o.find(h => h.b === b) || o[1], r = h.a.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    v.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px at ${x}px ${y}px)` }], { duration: 340, easing: 'cubic-bezier(.3,.5,.3,1)' });
  });
  R.dataset.them = 1;
})();
