/* رودخانهٔ زنده زیر همهٔ کلیدها: آب واقعاً جاری است (از بالا به پایین)، نور روی موج‌ها می‌لغزد، با لمس و با هر قیمت واقعی موج می‌خورد.
   رنگ: آبی = آرام، سبز = آژیر رشد، قرمز = آژیر افت. فقط بستر است و چیزی دربارهٔ بازار نمی‌گوید. */
(function () {
  const cv = document.createElement('canvas'); cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;background:linear-gradient(90deg,#0a1a14,#0b3556 20%,#1f78a8 50%,#0b3556 80%,#0a1a14)'; document.body.prepend(cv);
  const cx = cv.getContext('2d'); let W = 0, H = 0; const rip = [];
  const fit = () => { W = cv.width = Math.ceil(innerWidth / 2.5); H = cv.height = Math.ceil(innerHeight / 2.5); }; fit(); addEventListener('resize', fit);
  // بافت موج: نویز ریج‌دار (شبکهٔ نور آب) که بی‌درز تکرار می‌شود
  const N = 160, tex = document.createElement('canvas'); tex.width = tex.height = N; const tc = tex.getContext('2d'), im = tc.createImageData(N, N);
  const G = []; for (let i = 0; i < 16 * 16; i++) G.push(Math.random()); const rnd = (x, y, p) => G[((y % p + p) % p) * 16 + ((x % p + p) % p)];
  const sm = (t) => t * t * (3 - 2 * t), vn = (x, y, p) => { const xi = Math.floor(x), yi = Math.floor(y), fx = sm(x - xi), fy = sm(y - yi); return (rnd(xi, yi, p) * (1 - fx) + rnd(xi + 1, yi, p) * fx) * (1 - fy) + (rnd(xi, yi + 1, p) * (1 - fx) + rnd(xi + 1, yi + 1, p) * fx) * fy; };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const u = x / N * 4, v = y / N * 4; let n = vn(u, v, 4) * .6 + vn(u * 2, v * 2, 8) * .3 + vn(u * 4, v * 4, 16) * .1, r = 1 - Math.abs(2 * n - 1); r = Math.pow(r, 6);
    const k = (y * N + x) * 4; im.data[k] = im.data[k + 1] = im.data[k + 2] = 255; im.data[k + 3] = Math.min(255, r * 300);
  } tc.putImageData(im, 0, 0);
  const col = () => (window.__red ? [255, 120, 105] : window.__up ? [120, 235, 180] : window.__warn ? [255, 200, 120] : [130, 195, 235]);
  const spd = () => (window.__red ? 1.7 : window.__up ? 1.15 : window.__warn ? .95 : .6);
  const base = () => (window.__red ? ['#2e1414', '#5a2622'] : window.__up ? ['#0a3326', '#17695a'] : window.__warn ? ['#1d2a3a', '#4a5a66'] : ['#082a46', '#12527a']);
  const add = (x, y, a) => { if (rip.length < 12) rip.push({ x: x / 2.5, y: y / 2.5, r: 0, a: a || 1 }); };
  addEventListener('pointerdown', (e) => add(e.clientX, e.clientY, 1), { passive: true });
  addEventListener('pointermove', (e) => { if (e.buttons || e.pointerType === 'touch') if (Math.random() < .1) add(e.clientX, e.clientY, .45); }, { passive: true });
  window.pondBeat = () => add(Math.random() * innerWidth, innerHeight * (.25 + Math.random() * .6), .8);
  let t = 0, last = 0;
  const layer = (sz, vx, vy, al, tint) => {
    const w = N * sz, h = w * 2.6; let ox = ((vx * t) % w + w) % w, oy = ((vy * t) % h + h) % h;
    cx.globalAlpha = al;
    for (let y = -oy; y < H; y += h) for (let x = -ox; x < W; x += w) cx.drawImage(tex, x, y, w, h);
    cx.globalAlpha = 1;
  };
  const frame = (ts) => {
    requestAnimationFrame(frame); if (document.hidden || ts - last < 33) return; last = ts; t += spd(); try { draw(); } catch (e) { }
  };
  const draw = () => {
    const [r, g, b] = col(), bs = base();
    const gr = cx.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, '#0a1a14'); gr.addColorStop(.18, bs[0]); gr.addColorStop(.5, bs[1]); gr.addColorStop(.82, bs[0]); gr.addColorStop(1, '#0a1a14');
    cx.globalCompositeOperation = 'source-over'; cx.fillStyle = gr; cx.fillRect(0, 0, W, H);
    // جریان: سه لایهٔ نور با سرعت و اندازهٔ متفاوت (عمق)، مسیر کمی مارپیچ
    cx.globalCompositeOperation = 'lighter';
    const sway = Math.sin(t * .01) * .35;
    layer(1.3, sway, 1.4, .2); layer(.85, -sway * .6, 2.4, .15); layer(.55, sway * .5, 3.6, .1);
    
    // لبهٔ کناره‌ها تیره‌تر (ساحل)
    cx.globalCompositeOperation = 'source-over'; const bk = cx.createLinearGradient(0, 0, W, 0); bk.addColorStop(0, 'rgba(8,16,10,.8)'); bk.addColorStop(.1, 'rgba(8,16,10,0)'); bk.addColorStop(.9, 'rgba(8,16,10,0)'); bk.addColorStop(1, 'rgba(8,16,10,.8)'); cx.fillStyle = bk; cx.fillRect(0, 0, W, H);
    for (let i = rip.length - 1; i >= 0; i--) {
      const p = rip[i]; p.r += 1.2; p.y += .8; const al = Math.max(0, (1 - p.r / 55) * .55 * p.a); if (al <= .01) { rip.splice(i, 1); continue; }
      for (let q = 0; q < 3; q++) { const rr = p.r - q * 5; if (rr <= 0) continue; cx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + al * (1 - q * .3) + ')'; cx.lineWidth = 1; cx.beginPath(); cx.ellipse(p.x, p.y, rr, rr * .8, 0, 0, 6.2832); cx.stroke(); }
    }
  };
  requestAnimationFrame(frame);
})();
