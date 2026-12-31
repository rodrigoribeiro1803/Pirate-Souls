// ======================================================
//  Fundo animado da Sereia Hipnótica
//  Uso: drawSereiaBackground(ctx, W, H, tempo, entrada)
//    tempo   = segundos desde o começo da luta (sobe sempre)
//    entrada = 0 a 1 (0 = começou a entrar, 1 = já entrou)
// ======================================================

const SBG_W = 878, SBG_H = 1790;
const SBG_CENTER = [447, 815];   // centro da espiral na imagem original
const SBG_RADIUS = 439;

// algas: posição na imagem original, e de onde elas "nascem" (pivot)
const SBG_PLANTS = [
  { name: 'alga1', x: 0, y: 0, w: 205, h: 420, pivot: 'topo' },
  { name: 'alga2', x: 0, y: 1073, w: 140, h: 427, pivot: 'base' },
  { name: 'alga3', x: 755, y: 1054, w: 123, h: 446, pivot: 'base' }
];

// bolhas: x, y e raio na imagem original
const SBG_BUBBLES = [[69, 911, 43], [171, 297, 40], [685, 1334, 40], [759, 449, 38], [156, 1243, 33], [595, 109, 30], [830, 536, 23], [836, 1024, 23], [718, 1216, 21], [227, 166, 19], [129, 1052, 19], [757, 1127, 17], [169, 400, 16], [607, 1389, 16], [811, 815, 15], [193, 1326, 15], [664, 388, 14], [109, 549, 14], [768, 578, 13], [93, 997, 12], [799, 611, 11], [146, 766, 11]];

function sbgLoad(src) { const i = new Image(); i.src = src; return i; }
const sbgBase = sbgLoad('assets/images/fundos/fundo-sereia-base.jpg');
const sbgSpiral = sbgLoad('assets/images/fundos/fundo-sereia-espiral.png');
for (const p of SBG_PLANTS) p.img = sbgLoad('assets/images/fundos/fundo-sereia-' + p.name + '.png');

function sbgOk(img) { return img.complete && img.naturalWidth > 0; }
function sereiaBackgroundReady() { return sbgOk(sbgBase); }

// alga balançando: o pé fica parado e a ponta balança mais
function sbgDrawPlant(ctx, p, t, phase) {
  if (!sbgOk(p.img)) return;
  const amp = 20;
  ctx.save(); ctx.translate(p.x, p.y);
  faixasLado(ctx, p.img, 0, p.w, 0, p.h, 30, y => {
    const d = p.pivot === 'base' ? 1 - y / p.h : y / p.h;          // 0 no pé, 1 na ponta
    return Math.sin(t * 1.5 + phase + d * 2.6) * amp * d * d + Math.sin(t * 2.7 + phase * 2) * 4 * d;
  });
  ctx.restore();
}

// bolha: anel creme, miolo claro e um brilhinho
function sbgDrawBubble(ctx, x, y, r) { figura('bolhaSereia' + r, x, y, r + 5, r + 5, () => bolhaNaTela(r), true); }   // (leve.js)
function bolhaNaTela(r) { sbgBubblePinta(ctx, 0, 0, r); }   // (aqui ctx é o do momento: a tela ou a telinha)
function sbgBubblePinta(ctx, x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(235,215,170,0.14)';
  ctx.fill();
  ctx.lineWidth = Math.max(2.5, r * 0.1);
  ctx.strokeStyle = 'rgba(225,205,160,0.95)';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, r * 0.66, Math.PI * 1.08, Math.PI * 1.46);
  ctx.lineWidth = Math.max(2, r * 0.08);
  ctx.strokeStyle = 'rgba(255,245,220,0.85)';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + r * 0.36, y + r * 0.32, Math.max(1.5, r * 0.1), 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,245,220,0.8)';
  ctx.fill();
}

function drawSereiaBackground(ctx, W, H, t, entry) {
  if (!sbgOk(sbgBase)) return false;
  if (entry === undefined) entry = 1;
  const e = 1 - Math.pow(1 - Math.min(Math.max(entry, 0), 1), 3);   // freia no final

  ctx.save();
  // entrada: a cena chega girando e se aproximando
  if (entry < 1) {
    const ang = (1 - e) * -4 * Math.PI;
    // aproxima o bastante para a imagem girando nunca deixar cantos vazios
    const hw = W / 2, hh = H / 2, c = Math.abs(Math.cos(ang)), sn = Math.abs(Math.sin(ang));
    const cover = Math.max((hw * c + hh * sn) / hw, (hw * sn + hh * c) / hh);
    const k = Math.max(1 + (1 - e) * 1.8, cover);
    ctx.globalAlpha = Math.min(1, entry * 2.5);
    ctx.translate(W / 2, H / 2);
    ctx.rotate(ang);
    ctx.scale(k, k);
    ctx.translate(-W / 2, -H / 2);
  }

  // a imagem preenche a tela toda
  const s = Math.max(W / SBG_W, H / SBG_H);
  ctx.translate((W - SBG_W * s) / 2, (H - SBG_H * s) / 2);
  ctx.scale(s, s);

  // 1) fundo parado
  ctx.drawImage(sbgBase, 0, 0, SBG_W, SBG_H);

  // 2) espiral girando
  if (sbgOk(sbgSpiral)) {
    const spin = t * 0.45 + Math.pow(1 - e, 2) * 8;
    ctx.save();
    ctx.translate(SBG_CENTER[0], SBG_CENTER[1]);
    ctx.rotate(spin);
    ctx.drawImage(sbgSpiral, -SBG_RADIUS, -SBG_RADIUS, SBG_RADIUS * 2, SBG_RADIUS * 2);
    ctx.restore();
  }

  // 3) bolhas subindo
  const span = SBG_H + 200;
  SBG_BUBBLES.forEach((b, i) => {
    const speed = 14 + b[2] * 0.7;
    const y = ((b[1] + 100 - speed * t) % span + span) % span - 100;
    const x = b[0] + Math.sin(t * 0.8 + i * 1.7) * (6 + b[2] * 0.15);
    sbgDrawBubble(ctx, x, y, b[2]);
  });

  // 4) algas balançando
  SBG_PLANTS.forEach((p, i) => sbgDrawPlant(ctx, p, t, i * 1.9));

  ctx.restore();
  return true;
}
