// ======================================================
//  Fundo animado do mar (a noite de lua cheia)
//  Uso: drawSeaBackground(ctx, W, H, tempo)   (devolve false se as imagens ainda não carregaram)
//  Camadas: céu parado + brilho da lua pulsando + nuvens deslizando + mar ondulando
// ======================================================
const SEA_W = 800, SEA_H = 1421;
const SEA_HORIZON = 772;          // onde começa o mar na imagem original
const SEA_MOON = [545, 215, 125]; // x, y e raio da lua

// nuvens: posição na imagem, direção do vai-e-vem e tamanho do passeio
// (as nuvens coladas na borda só andam PARA FORA da borda, para nunca aparecer corte)
const SEA_CLOUDS = [
  { x: 0,   y: 102, w: 430, h: 244, dir: -1, amp: 70, speed: 0.30, phase: 0.0 },
  { x: 500, y: 226, w: 300, h: 217, dir: +1, amp: 80, speed: 0.24, phase: 1.6 },
  { x: 0,   y: 415, w: 360, h: 184, dir: -1, amp: 60, speed: 0.36, phase: 3.1 },
  { x: 513, y: 520, w: 287, h: 112, dir: +1, amp: 90, speed: 0.28, phase: 4.7 }
];

function seaLoad(src) { const i = new Image(); i.src = src; return i; }
const seaBase = seaLoad('assets/images/fundos/fundo-mar-base.jpg');
SEA_CLOUDS.forEach((c, i) => c.img = seaLoad('assets/images/fundos/fundo-mar-nuvem' + (i + 1) + '.png'));
const seaOk = img => img.complete && img.naturalWidth > 0;

function drawSeaBackground(ctx, W, H, t) {
  if (!seaOk(seaBase)) return false;
  ctx.save();
  // a imagem preenche a tela toda
  const s = Math.max(W / SEA_W, H / SEA_H);
  ctx.translate((W - SEA_W * s) / 2, (H - SEA_H * s) / 2);
  ctx.scale(s, s);

  // 1) céu, lua e mar parados
  ctx.drawImage(seaBase, 0, 0, SEA_W, SEA_H);

  // 2) brilho da lua pulsando
  const [mx, my, mr] = SEA_MOON;
  const pulse = 0.5 + 0.5 * Math.sin(t * 0.9);
  const gr = ctx.createRadialGradient(mx, my, mr, mx, my, mr * 2.6);
  gr.addColorStop(0, 'rgba(255,200,130,' + (0.12 + 0.10 * pulse) + ')');
  gr.addColorStop(1, 'rgba(255,200,130,0)');
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = gr;
  ctx.beginPath();                                  // só o anel em volta (a lua em si não clareia)
  ctx.arc(mx, my, mr * 2.6, 0, Math.PI * 2);
  ctx.arc(mx, my, mr * 1.03, 0, Math.PI * 2, true);
  ctx.fill('evenodd');
  ctx.restore();

  // 3) nuvens deslizando devagar
  for (const c of SEA_CLOUDS) {
    if (!seaOk(c.img)) continue;
    const off = c.dir * c.amp * (0.5 + 0.5 * Math.sin(t * c.speed + c.phase));
    const bob = Math.sin(t * 0.5 + c.phase * 2) * 4;
    ctx.drawImage(c.img, c.x + off, c.y + bob, c.w, c.h);
  }

  // 4) mar ondulando: faixas horizontais balançando (mais forte perto de nós)
  const sliceH = 5;
  for (let sy = SEA_HORIZON; sy < SEA_H; sy += sliceH) {
    const hh = Math.min(sliceH, SEA_H - sy);
    const k = (sy - SEA_HORIZON) / (SEA_H - SEA_HORIZON);        // 0 no horizonte, 1 embaixo
    const amp = 1 + 12 * k;
    const dx = Math.sin(t * 0.9 + sy * 0.018) * amp + Math.sin(t * 0.5 + sy * 0.007) * amp * 0.5;
    const dy = Math.sin(t * 1.1 + sy * 0.011) * 2.2 * k;
    ctx.drawImage(seaBase, 0, sy, SEA_W, hh, dx - 18, sy + dy, SEA_W + 36, hh + 0.6);
  }

  ctx.restore();
  return true;
}
