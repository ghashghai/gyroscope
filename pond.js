/* برکهٔ زنده زیر کارت‌ها: آب آرام که با هر ضربان واقعی یا لمس تو موج می‌دهد. رنگ: آبی=آرام، سبز=رشد، قرمز=افت. چیزی دربارهٔ بازار نمی‌گوید؛ فقط بستر است. */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cv = document.createElement('canvas'); cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;background:#050a14'; document.body.prepend(cv);
  const cx = cv.getContext('2d'); let W = 0, H = 0; const rip = [];
  const fit = () => { W = cv.width = Math.ceil(innerWidth / 3); H = cv.height = Math.ceil(innerHeight / 3); }; fit(); addEventListener('resize', fit);
  const hue = () => (window.__red ? [255, 90, 90] : window.__up ? [80, 220, 150] : [90, 160, 255]);
  const add = (x, y, a) => { if (rip.length < 14) rip.push({ x: x / 3, y: y / 3, r: 0, a: a || 1 }); };
  addEventListener('pointerdown', (e) => add(e.clientX, e.clientY, 1), { passive: true });
  addEventListener('pointermove', (e) => { if (e.buttons || e.pointerType === 'touch') if (Math.random() < .12) add(e.clientX, e.clientY, .5); }, { passive: true });
  window.pondBeat = () => add(Math.random() * innerWidth, innerHeight * (.2 + Math.random() * .7), .8);
  let t = 0, last = 0;
  const frame = (ts) => {
    requestAnimationFrame(frame); if (document.hidden || ts - last < 40) return; last = ts; t += .04;
    const [r, g, b] = hue(); cx.fillStyle = 'rgba(5,10,20,.35)'; cx.fillRect(0, 0, W, H);
    cx.lineWidth = 1;
    for (let k = 0; k < 9; k++) {   // خطوط نور روی آب (کاستیک)
      cx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + (.05 + .03 * Math.sin(t + k)) + ')'; cx.beginPath();
      for (let x = 0; x <= W; x += 3) { const y = H * (k + 1) / 10 + Math.sin(x * .05 + t * (1 + k * .13) + k * 2) * 5 + Math.sin(x * .13 - t * .8 + k) * 2.5; x ? cx.lineTo(x, y) : cx.moveTo(x, y); } cx.stroke();
    }
    for (let i = rip.length - 1; i >= 0; i--) {
      const p = rip[i]; p.r += 1.1; const al = Math.max(0, (1 - p.r / 60) * .5 * p.a); if (al <= .01) { rip.splice(i, 1); continue; }
      for (let q = 0; q < 3; q++) { const rr = p.r - q * 5; if (rr <= 0) continue; cx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + al * (1 - q * .3) + ')'; cx.beginPath(); cx.arc(p.x, p.y, rr, 0, 6.2832); cx.stroke(); }
    }
  };
  requestAnimationFrame(frame);
})();
