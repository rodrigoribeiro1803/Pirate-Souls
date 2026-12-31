// ============================================================
// BARRA DE VIDA DOS CHEFES (desenhada pelo drawBossUI, chefes.js)
// Moldura de ferro e ouro (assets/images/interface/barra-vida.webp, recorte em reestruturacao/barra-vida/corta.py)
// com o rosto do chefe no medalhão. A vida é um líquido vivo; a parte perdida fica dourada um instante e escorre.
// Em fúria a barra racha com a luz da cor dele. Chefe novo: nada a fazer, o rosto vem de CONQ_CHEFES (Cap. 1) ou LIVRO_ARTE_NOVA (os outros), em conquistas.js.
// Sem a arte, a barra antiga (chefes.js) continua valendo.
// ============================================================
const barraArte = new Image(); barraArte.src = 'assets/images/interface/barra-vida.webp';
const BARRA = { w: 1160, h: 311, rx: 144, ry: 166, r: 97, x0: 270, x1: 992, bico: 964, y0: 124, y1: 200, cy: 162 };   // medidas na arte
const BARRA_ESPERA = 0.35;                    // a vida perdida fica à mostra este tempo antes de escorrer
let barraCv = null, barraChave = '';          // moldura já no tamanho da tela
let barraRosto = null, barraRostoK = '';      // rosto do chefe já recortado
let barraDe = null, barraT = 0, barraRastro = 0, barraVida = 0, barraEsp = 0, barraGotas = [];
const barraMeio = () => W < 480 ? barraCaixa().x + barraCaixa().w * (BARRA.x0 + BARRA.x1) / 2 / BARRA.w : W / 2;   // centro do nome
function barraCaixa() { const w = Math.min(W * 0.84, 400); return { x: W < 480 ? 7 : (W - w) / 2, w: w, k: w / BARRA.w }; }
// caminho do vão da barra (termina em ponta)
function barraVao(k) {
  ctx.beginPath(); ctx.moveTo(BARRA.x0 * k, BARRA.y0 * k); ctx.lineTo(BARRA.bico * k, BARRA.y0 * k); ctx.lineTo(BARRA.x1 * k, BARRA.cy * k);
  ctx.lineTo(BARRA.bico * k, BARRA.y1 * k); ctx.lineTo(BARRA.x0 * k, BARRA.y1 * k); ctx.closePath();
}
// rachaduras da fúria: sempre as mesmas, em frações do vão (x, y)
const BARRA_RACHAS = [[[0.10, 0], [0.13, 0.35], [0.11, 0.6], [0.15, 1]], [[0.13, 0.35], [0.19, 0.5], [0.22, 0.42]], [[0.34, 1], [0.36, 0.62], [0.41, 0.5], [0.40, 0.2], [0.43, 0]],
  [[0.41, 0.5], [0.47, 0.66], [0.52, 0.6]], [[0.63, 0], [0.61, 0.3], [0.66, 0.55], [0.64, 1]], [[0.66, 0.55], [0.72, 0.42], [0.77, 0.5]], [[0.86, 1], [0.84, 0.7], [0.89, 0.4], [0.87, 0]]];
function barraPintaRosto(b, d) {   // d = diâmetro em pixels da tela
  const c = chefeRetrato(b.kind), pronto = !!(c && okc(c.im)), id = b.kind + d + pronto;
  if (id === barraRostoK) return barraRosto;
  barraRostoK = id; barraRosto = barraRosto || document.createElement('canvas'); barraRosto.width = barraRosto.height = d;
  const g = barraRosto.getContext('2d'), m = d / 2, cor = FURIA[b.kind] ? FURIA[b.kind].aura : '120,150,170';
  g.imageSmoothingQuality = 'high';
  g.beginPath(); g.arc(m, m, m, 0, Math.PI * 2); g.clip();
  g.fillStyle = '#141b22'; g.fillRect(0, 0, d, d);
  const l = g.createRadialGradient(m, m * 0.8, 0, m, m, m); l.addColorStop(0, 'rgba(' + cor + ',0.62)'); l.addColorStop(1, 'rgba(' + cor + ',0.12)'); g.fillStyle = l; g.fillRect(0, 0, d, d);
  if (pronto) { const iw = c.im.naturalWidth, ih = c.im.naturalHeight, k = m / (c.r * iw); g.drawImage(c.im, m - c.cx * iw * k, m - c.cy * ih * k, iw * k, ih * k); }
  const s = g.createRadialGradient(m, m, m * 0.72, m, m, m); s.addColorStop(0, 'rgba(0,0,0,0)'); s.addColorStop(1, 'rgba(0,0,0,0.55)'); g.fillStyle = s; g.fillRect(0, 0, d, d);   // sombra do aro
  return barraRosto;
}
// as rachaduras num traço só, com o centro do vão em 0,0 (quanto = de 0 a 1, até onde já racharam)
function barraRacha(comp, alt, cor, l, quanto) {
  const x0 = -comp / 2, y0 = -alt / 2; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = cor; ctx.lineWidth = l; ctx.beginPath();
  for (const R of BARRA_RACHAS) { const n = (R.length - 1) * Math.min(1, quanto); ctx.moveTo(x0 + R[0][0] * comp, y0 + R[0][1] * alt); for (let i = 1; i <= Math.ceil(n); i++) { const q = Math.min(1, n - i + 1), a = R[i - 1], c = R[i]; ctx.lineTo(x0 + (a[0] + (c[0] - a[0]) * q) * comp, y0 + (a[1] + (c[1] - a[1]) * q) * alt); } }
  ctx.stroke();
}
// desenha tudo; topo = altura do centro da barra. Devolve false se a arte ainda não chegou
function barraDesenha(b, cy, treme) {
  if (!okc(barraArte)) return false;
  const C = barraCaixa(), k = C.k, dpr = canvas.width / W, h = BARRA.h * k, comp = (BARRA.x1 - BARRA.x0) * k, alt = (BARRA.y1 - BARRA.y0) * k;
  const px = Math.ceil(C.w * dpr), ch = px + '';
  if (ch !== barraChave) { barraChave = ch; barraCv = barraCv || document.createElement('canvas'); barraCv.width = px; barraCv.height = Math.ceil(h * dpr); const g = barraCv.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(barraArte, 0, 0, barraCv.width, barraCv.height); }
  const F = FURIA[b.kind], fu = F ? b.furia || 0 : 0, vida = Math.max(0, Math.min(1, b.shownHp / b.max));
  if (barraDe !== b) { barraDe = b; barraT = clock; barraRastro = barraVida = vida; barraEsp = 0; barraGotas = []; }
  const dt = Math.min(0.05, Math.max(0, clock - barraT)); barraT = clock;
  const real = Math.max(0, Math.min(1, b.hp / b.max));
  if (b.phase !== 'entry' && real < barraVida - 0.0005) {   // apanhou: espera um instante e solta gotas
    if (barraEsp <= 0) barraEsp = BARRA_ESPERA;
    const n = Math.min(9, 3 + Math.round((barraVida - real) * 40));
    for (let i = 0; i < n && barraGotas.length < 26; i++) barraGotas.push({ x: (BARRA.x0 * k) + comp * (real + (barraVida - real) * Math.random()), y: BARRA.y1 * k, vx: (Math.random() - 0.5) * 30, vy: -20 - Math.random() * 50, r: 1.4 + Math.random() * 2, t: 0 });
  }
  barraVida = b.phase === 'entry' ? vida : real; barraEsp -= dt;
  if (vida >= barraRastro) barraRastro = vida; else if (barraEsp <= 0) barraRastro += (vida - barraRastro) * Math.min(1, dt * 4.5) - Math.min(0.05 * dt, barraRastro - vida);
  ctx.save();
  ctx.translate(C.x + treme, cy - BARRA.cy * k);
  if (fu > 0.02) {   // luz da fúria atrás da moldura
    const p = fu * (0.5 + 0.2 * Math.sin(clock * 6));
    nevoaBola(ctx, F.aura, BARRA.rx * k, BARRA.ry * k, 205 * k, p);
    for (let i = 0; i < 4; i++) nevoaBola(ctx, F.aura, (BARRA.x0 + 90 + i * 185) * k, BARRA.cy * k, 135 * k, p * 0.7);
  }
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; rrect(BARRA.x0 * k, (BARRA.y0 - 28) * k + 5, comp, alt + 60 * k, 5); ctx.fill();   // sombra: solta a moldura do cenário
  // o vão e a vida
  ctx.save(); barraVao(k); ctx.clip();
  const x0 = BARRA.x0 * k, y0 = BARRA.y0 * k, larg = comp * vida, rast = comp * barraRastro;
  ctx.fillStyle = '#160c0b'; ctx.fillRect(x0, y0, comp, alt);
  const onda = y => x0 + larg + Math.sin(clock * 5 + y * 0.45) * 1.6 * Math.min(1, vida * 12);   // a beirada da vida balança
  if (barraRastro > vida + 0.002) {
    const g = ctx.createLinearGradient(0, y0, 0, y0 + alt); g.addColorStop(0, '#FFF0B8'); g.addColorStop(0.5, '#F2B53A'); g.addColorStop(1, '#A8641A');
    ctx.fillStyle = g; ctx.fillRect(x0, y0, rast, alt);
  }
  if (vida > 0.001) {
    const g = ctx.createLinearGradient(0, y0, 0, y0 + alt); g.addColorStop(0, '#F0604A'); g.addColorStop(0.35, '#C9291F'); g.addColorStop(1, '#6E0C14');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0, y0);
    for (let i = 0; i <= 6; i++) { const y = y0 + alt * i / 6; ctx.lineTo(onda(y), y); }
    ctx.lineTo(x0, y0 + alt); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.clip();
    for (let i = 0; i < 3; i++) nevoaBola(ctx, '255,150,120', x0 + ((clock * (16 + i * 5) + i * 97) % (comp + 60)) - 30, y0 + alt * (0.3 + 0.2 * i), alt * (0.9 + 0.3 * i), 0.3);   // correnteza lá dentro
    ctx.fillStyle = 'rgba(255,235,220,0.34)'; ctx.fillRect(x0, y0 + alt * 0.14, larg, Math.max(1.5, alt * 0.12));
    ctx.restore();
    ctx.strokeStyle = 'rgba(255,214,190,0.75)'; ctx.lineWidth = 1.5; ctx.beginPath();
    for (let i = 0; i <= 6; i++) { const y = y0 + alt * i / 6; ctx.lineTo(onda(y) - 0.7, y); } ctx.stroke();
  }
  if (b.hurt > 0 && b.phase === 'fight') { ctx.fillStyle = 'rgba(255,255,255,' + Math.min(0.55, b.hurt * 2.2) + ')'; ctx.fillRect(x0, y0, rast, alt); }
  if (fu > 0.02) {   // rachou
    const p = 0.75 + 0.25 * Math.sin(clock * 7.3);
    if (fu >= 0.87) {   // já rachou toda: as rachaduras viram duas figuras prontas (leve.js), uma escura e uma de luz
      const mx = comp / 2 + 3, my = alt / 2 + 3, cx = x0 + comp / 2, cy0 = y0 + alt / 2, tam = Math.round(comp) + 'x' + Math.round(alt);
      const era = ctx.globalAlpha; ctx.globalAlpha = era * 0.8 * fu; figura('rachaE' + tam, cx, cy0, mx, my, () => barraRacha(comp, alt, 'rgb(20,6,4)', 4.2, 1));
      ctx.globalAlpha = era * fu * p; figura('rachaL' + F.aura + tam, cx, cy0, mx, my, () => { barraRacha(comp, alt, 'rgb(' + F.aura + ')', 2.2, 1); barraRacha(comp, alt, 'rgba(255,255,255,0.7)', 0.8, 1); });
      ctx.globalAlpha = era;
    } else {
      ctx.save(); ctx.translate(x0 + comp / 2, y0 + alt / 2);
      for (const [cor, l] of [['rgba(20,6,4,' + 0.8 * fu + ')', 4.2], ['rgba(' + F.aura + ',' + fu * p + ')', 2.2], ['rgba(255,255,255,' + 0.7 * fu * p + ')', 0.8]]) barraRacha(comp, alt, cor, l, fu * 1.15);
      ctx.restore();
    }
  }
  const s = ctx.createLinearGradient(0, y0, 0, y0 + alt * 0.4); s.addColorStop(0, 'rgba(0,0,0,0.45)'); s.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = s; ctx.fillRect(x0, y0, comp, alt * 0.4);   // sombra da moldura
  ctx.restore();
  // rosto do chefe
  const r = BARRA.r * k, d = Math.ceil(r * 2 * dpr), rosto = barraPintaRosto(b, d), rx = BARRA.rx * k, ry = BARRA.ry * k;
  ctx.save(); if (b.phase !== 'fight' || b.hurt > 0) { ctx.beginPath(); ctx.arc(rx, ry, r, 0, Math.PI * 2); ctx.clip(); }   // (no resto do tempo o rosto já é redondo e o aro cobre a beirada)
  const z = 1.02 + (b.hurt > 0 && b.phase === 'fight' ? 0.12 * Math.min(1, b.hurt * 4) : 0) + fu * 0.03 * (1 + Math.sin(clock * 6)) + 0.012 * Math.sin(clock * 1.8);
  ctx.translate(rx, ry); ctx.rotate(b.hurt > 0 && b.phase === 'fight' ? Math.sin(clock * 60) * 0.07 * Math.min(1, b.hurt * 4) : 0);
  ctx.drawImage(rosto, -r * z, -r * z, 2 * r * z, 2 * r * z);
  if (b.hurt > 0 && b.phase === 'fight') { ctx.fillStyle = 'rgba(255,60,40,' + Math.min(0.5, b.hurt * 2) + ')'; ctx.fillRect(-r, -r, 2 * r, 2 * r); }
  else if (b.phase === 'dying' || b.phase === 'out') { ctx.fillStyle = 'rgba(12,10,16,' + Math.min(0.66, b.phase === 'out' ? 1 : (b.dyingT || 0) * 0.6) + ')'; ctx.fillRect(-r, -r, 2 * r, 2 * r); }
  ctx.restore();
  ctx.drawImage(barraCv, 0, 0, C.w, h);
  // a vida perdida pinga da moldura
  if (barraGotas.length) {
    ctx.fillStyle = '#C9291F';
    barraGotas = barraGotas.filter(g => { g.t += dt; g.vy += 420 * dt; g.x += g.vx * dt; g.y += g.vy * dt; return g.t < 0.75; });
    const era = ctx.globalAlpha;
    for (const g of barraGotas) { ctx.globalAlpha = era * Math.min(1, (0.75 - g.t) * 4); ctx.beginPath(); ctx.ellipse(g.x, g.y, g.r * 0.8, g.r * (1 + Math.min(1, Math.abs(g.vy) / 160)), 0, 0, Math.PI * 2); ctx.fill(); }
    ctx.globalAlpha = era;
  }
  ctx.restore();
  return true;
}
