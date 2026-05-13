const PALETTES = {
  azure:    { bg: '#04261e', accent: '#1d6e5e', cap: '#0a3a30', label: '#c79b4d', text: '#1a1208', name: 'AZURE LIME' },
  cherry:   { bg: '#2a0810', accent: '#6b121f', cap: '#3a0810', label: '#f3d4d8', text: '#5c0e1a', name: 'LOST CHERRY' },
  fabulous: { bg: '#060608', accent: '#111111', cap: '#000000', label: '#f6f4ee', text: '#0e0e10', name: 'F* FABULOUS' },
};

function drawBottle(ctx, w, h, p) {
  /* background */
  const g = ctx.createRadialGradient(w/2, h*0.55, 4, w/2, h*0.55, w*0.7);
  g.addColorStop(0, p.accent);
  g.addColorStop(1, p.bg);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  /* bottle silhouette — centered */
  const cx = w/2;
  const bw = w*0.42;          
  const bh = h*0.62;          
  const by = h*0.18;          
  const capH = h*0.14;
  const capW = bw*0.96;
  const neckH = h*0.04;
  const neckW = bw*0.18;

  /* drop shadow */
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.beginPath();
  ctx.ellipse(cx, by+bh+6, bw*0.55, 5, 0, 0, Math.PI*2);
  ctx.fill();
  ctx.restore();

  /* body */
  const bodyGrad = ctx.createLinearGradient(cx-bw/2, 0, cx+bw/2, 0);
  bodyGrad.addColorStop(0,   shade(p.accent, -0.35));
  bodyGrad.addColorStop(0.4, p.accent);
  bodyGrad.addColorStop(0.6, p.accent);
  bodyGrad.addColorStop(1,   shade(p.accent, -0.45));
  ctx.fillStyle = bodyGrad;
  roundRect(ctx, cx-bw/2, by, bw, bh, 6);
  ctx.fill();

  /* highlight on body */
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  roundRect(ctx, cx-bw/2+3, by+3, bw*0.3, bh-6, 4);
  ctx.fill();

  /* neck */
  ctx.fillStyle = shade(p.cap, 0.1);
  ctx.fillRect(cx-neckW/2, by-neckH, neckW, neckH);

  /* cap */
  const capGrad = ctx.createLinearGradient(cx-capW/2, 0, cx+capW/2, 0);
  capGrad.addColorStop(0,   shade(p.cap, -0.4));
  capGrad.addColorStop(0.5, p.cap);
  capGrad.addColorStop(1,   shade(p.cap, -0.5));
  ctx.fillStyle = capGrad;
  roundRect(ctx, cx-capW/2, by-neckH-capH, capW, capH, 3);
  ctx.fill();

  /* label */
  const lw = bw*0.7;
  const lh = bh*0.46;
  const lx = cx - lw/2;
  const ly = by + bh*0.22;
  ctx.fillStyle = p.label;
  ctx.fillRect(lx, ly, lw, lh);

  /* label text */
  ctx.fillStyle = p.text;
  ctx.textAlign = 'center';
  ctx.font = `600 ${Math.round(lh*0.16)}px "Cormorant Garamond", Times, serif`;
  ctx.fillText('TOM FORD', cx, ly + lh*0.26);
  ctx.font = `500 ${Math.round(lh*0.14)}px "Cormorant Garamond", Times, serif`;
  const parts = p.name.split(' ');
  if (parts.length >= 2) {
    ctx.fillText(parts[0],                  cx, ly + lh*0.58);
    ctx.fillText(parts.slice(1).join(' '),  cx, ly + lh*0.78);
  } else {
    ctx.fillText(p.name, cx, ly + lh*0.68);
  }
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x+r, y);
  ctx.arcTo(x+w, y,   x+w, y+h, r);
  ctx.arcTo(x+w, y+h, x,   y+h, r);
  ctx.arcTo(x,   y+h, x,   y,   r);
  ctx.arcTo(x,   y,   x+w, y,   r);
  ctx.closePath();
}

function shade(hex, amt) {
  const c = hex.replace('#','');
  const n = parseInt(c, 16);
  let r = (n >> 16) & 0xff, g = (n >> 8) & 0xff, b = n & 0xff;
  r = Math.max(0, Math.min(255, r + Math.round(255*amt)));
  g = Math.max(0, Math.min(255, g + Math.round(255*amt)));
  b = Math.max(0, Math.min(255, b + Math.round(255*amt)));
  return '#' + ((r<<16)|(g<<8)|b).toString(16).padStart(6,'0');
}

function paintThumb(host, palette) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cssW = 140, cssH = 100;
  const c = document.createElement('canvas');
  c.width  = cssW * dpr;
  c.height = cssH * dpr;
  c.style.width  = cssW + 'px';
  c.style.height = cssH + 'px';
  const ctx = c.getContext('2d');
  ctx.scale(dpr, dpr);
  drawBottle(ctx, cssW, cssH, palette);
  host.innerHTML = '';
  host.appendChild(c);
}

function init() {
  const map = { ta: 'azure', tc: 'cherry', tf: 'fabulous' };
  document.querySelectorAll('.thumb-img').forEach(el => {
    for (const cls in map) {
      if (el.classList.contains(cls)) {
        paintThumb(el, PALETTES[map[cls]]);
        break;
      }
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}