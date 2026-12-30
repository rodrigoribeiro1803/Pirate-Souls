// ======================================================
//  Fundo animado do mar (mar aberto num dia de sol)
//  Uso: drawSeaBackground(ctx, W, H, tempo)   (devolve false se as imagens ainda não carregaram)
//  Camadas: céu e mar parados + brilho do sol + gaivotas planando + galeão balançando
//           + nuvens passando + mar ondulando
// ======================================================
const SEA_W = 941, SEA_H = 1672;
const SEA_CALMO_CAP2 = 1100;       // Cap. 2: até aqui a água não ondula (base das ruínas)
const SEA_HORIZON = 918;           // onde começa o mar na imagem
const SEA_SOL = [155, 135, 95];    // x, y e raio do sol
// gaivotas e galeão ficam numa folha separada (fundo-mar-pecas.png), já apagados do céu,
// para poderem se mexer sem deixar "fantasma": [x, y, largura, altura na folha, x, y no cenário]
const SEA_GAIVOTAS = [
  [0, 0, 85, 40, 241, 356], [85, 0, 90, 40, 109, 466], [175, 0, 55, 30, 279, 592],
  [230, 0, 73, 36, 756, 244], [303, 0, 66, 34, 806, 394], [369, 0, 56, 30, 718, 570]
];
const SEA_GALEAO = [425, 0, 114, 102, 722, 822];
// nuvens: altura na imagem, largura, velocidade (px/s, na escala da imagem) e onde começa
// elas atravessam o céu inteiro devagar e voltam pelo outro lado
const SEA_NUVENS = [
  { img: 1, y: 190, w: 430, vel: 9,  ini: 0.15 },
  { img: 2, y: 420, w: 230, vel: 13, ini: 0.70 },
  { img: 3, y: 610, w: 380, vel: 7,  ini: 0.45 },
  { img: 4, y: 300, w: 200, vel: 15, ini: 0.95 }
];

function seaLoad(src) { const i = new Image(); i.src = src; return i; }
const seaBase = seaLoad('assets/images/fundos/fundo-mar-base.jpg');
const seaPecas = seaLoad('assets/images/fundos/fundo-mar-pecas.png');
SEA_NUVENS.forEach(c => c.im = seaLoad('assets/images/fundos/fundo-mar-nuvem' + c.img + '.png'));
const seaOk = img => img.complete && img.naturalWidth > 0;

function drawSeaBackground(ctx, W, H, t) {
  if (!seaOk(seaBase)) return false;
  ctx.save();
  // a imagem preenche a tela toda
  const s = Math.max(W / SEA_W, H / SEA_H);
  ctx.translate((W - SEA_W * s) / 2, (H - SEA_H * s) / 2);
  ctx.scale(s, s);

  // 1) céu, sol e mar parados
  // modo história: arte de chegada da ilha (historia.js) no lugar do fundo; sem ela, a ilha do mapa no horizonte
  const arte = typeof chegadaBase === 'function' ? chegadaBase() : null, base = arte || seaBase;
  // chegadas do Cap. 2: as ruínas saem do mar perto do horizonte, então ali a água fica parada (senão as colunas quebram)
  const calmo = arte && typeof ilhaCap === 'function' && ilhaCap(ilhaAtual) === 1 ? SEA_CALMO_CAP2 : 0;
  // só a parte de cima: da linha da água para baixo as faixas ondulando (passo 8) cobrem tudo, desenhar duas vezes só esquenta o celular
  const parado = (calmo || SEA_HORIZON) + 12, fk = base.naturalHeight / SEA_H;
  ctx.drawImage(base, 0, 0, base.naturalWidth, parado * fk, 0, 0, SEA_W, parado);
  if (!arte && typeof chegadaIlha === 'function') chegadaIlha(ctx, t);
  if (!arte) {   // sol, gaivotas e nuvens são do mar de sempre (a arte de chegada já tem o céu dela)

  // 2) brilho do sol pulsando (com os raios girando devagar)
  const [sx, sy, sr] = SEA_SOL;
  const pulse = 0.5 + 0.5 * Math.sin(t * 0.9);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const gr = ctx.createRadialGradient(sx, sy, sr * 0.8, sx, sy, sr * 3.2);
  gr.addColorStop(0, 'rgba(255,230,140,' + (0.16 + 0.10 * pulse) + ')');
  gr.addColorStop(1, 'rgba(255,230,140,0)');
  ctx.fillStyle = gr;
  ctx.fillRect(sx - sr * 3.2, sy - sr * 3.2, sr * 6.4, sr * 6.4);
  ctx.translate(sx, sy); ctx.rotate(t * 0.05);
  for (let i = 0; i < 10; i++) {
    ctx.rotate(Math.PI * 2 / 10);
    const g2 = ctx.createLinearGradient(sr, 0, sr * 4.5, 0);
    g2.addColorStop(0, 'rgba(255,240,170,' + (0.08 + 0.05 * Math.sin(t * 1.3 + i)) + ')'); g2.addColorStop(1, 'rgba(255,240,170,0)');
    ctx.fillStyle = g2;
    ctx.beginPath(); ctx.moveTo(sr, -10); ctx.lineTo(sr * 4.5, -34); ctx.lineTo(sr * 4.5, 34); ctx.lineTo(sr, 10); ctx.closePath(); ctx.fill();
  }
  ctx.restore();

  // 3) gaivotas planando
  if (seaOk(seaPecas)) SEA_GAIVOTAS.forEach(([fx, fy, fw, fh, x, y], i) => {
    const dy = Math.sin(t * 1.1 + i * 1.7) * 6, dx = Math.sin(t * 0.6 + i) * 8;
    const asa = 1 + Math.sin(t * 3 + i * 2) * 0.08;              // bate as asas de leve
    ctx.drawImage(seaPecas, fx, fy, fw, fh, x + dx + fw * (1 - asa) / 2, y + dy, fw * asa, fh / asa);
  });

  // 4) nuvens passando (da esquerda para a direita; somem por um lado e voltam pelo outro)
  for (const c of SEA_NUVENS) {
    if (!seaOk(c.im)) continue;
    const w = c.w, h = w * c.im.naturalHeight / c.im.naturalWidth;
    const volta = SEA_W + w;
    const x = ((c.ini * volta + t * c.vel) % volta) - w;
    ctx.drawImage(c.im, x, c.y + Math.sin(t * 0.5 + c.ini * 9) * 4, w, h);
  }

  }

  // 5) mar ondulando: faixas horizontais balançando (mais forte perto de nós)
  const sliceH = 8;   // (8 na arte = 4 px na tela: não se vê degrau, e são 40% menos desenhos por quadro que com 5)
  for (let y = calmo || SEA_HORIZON; y < SEA_H; y += sliceH) {
    const f = calmo ? Math.min(1, (y - calmo) / 160) : 1;          // a ondulação cresce aos poucos abaixo da parte parada
    const hh = Math.min(sliceH + 2, SEA_H - y);                   // cada faixa passa 2 px por baixo da próxima, para não abrir fresta entre elas
    const k = (y - SEA_HORIZON) / (SEA_H - SEA_HORIZON);          // 0 no horizonte, 1 embaixo
    const amp = (1 + 12 * k) * f, sobra = 20 * f;
    const dx = Math.sin(t * 0.9 + y * 0.018) * amp + Math.sin(t * 0.5 + y * 0.007) * amp * 0.5;
    const dy = Math.sin(t * 1.1 + y * 0.011) * 2.2 * k * f;
    ctx.drawImage(base, 0, y, SEA_W, hh, dx - sobra, y + dy, SEA_W + sobra * 2, y + hh >= SEA_H ? hh + 4 : hh);
  }
  // brilho do sol piscando na água
  if (!arte) {
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 14; i++) {
    const px = (i * 137 + t * 12 * (i % 2 ? 1 : -1)) % SEA_W, py = SEA_HORIZON + 20 + (i * 53) % 260;
    const a = Math.max(0, Math.sin(t * 2.2 + i * 1.9)) * 0.35;
    if (a < 0.02) continue;
    ctx.fillStyle = 'rgba(255,250,210,' + a + ')';
    ctx.beginPath(); ctx.ellipse((px + SEA_W) % SEA_W, py, 10 + (i % 3) * 6, 2.2, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();

  // 6) galeão no horizonte balançando (por cima do mar, senão as ondas o cortam)
  }
  if (!arte && seaOk(seaPecas)) {
    const [fx, fy, fw, fh, x, y] = SEA_GALEAO, cx = x + fw / 2, pe = y + fh - 6;
    ctx.save(); ctx.translate(cx, pe); ctx.rotate(Math.sin(t * 0.8) * 0.03); ctx.translate(0, Math.sin(t * 1.1) * 1.2);
    ctx.drawImage(seaPecas, fx, fy, fw, fh, x - cx, y - pe, fw, fh);
    ctx.restore();
  }

  ctx.restore();
  return true;
}
