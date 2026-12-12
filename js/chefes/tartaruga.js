// ======================================================
//  TARTARUGA-ILHA
//  - tartaruga gigante com uma ilha nas costas, nadando devagar no mar do cenário
//  - os inimigos são COCOS COM 2 SÍMBOLOS: o 1º desenho racha o coco, o 2º estoura
//    (a ordem não importa)
//  - SACUDIDA: ela fica brava (aviso), sacode a ilha e as palmeiras jogam uma chuva de cocos
//  (carregue DEPOIS do chefes.js e ANTES do game.js)
// ======================================================

// ---------- Ajustes ----------
const TARTARUGA_HP = 20;              // vida (cada coco estourado tira 1)
const TARTARUGA_ATAQUE = [6, 8];      // segundos entre uma sacudida e outra (sorteado)
const TARTARUGA_AVISO = 1.1;          // segundos brava antes de sacudir
const TARTARUGA_COCOS = [3, 4];       // quantos cocos caem na sacudida
const TARTARUGA_SPAWN = 2.0;          // segundos entre um coco e outro (fora da sacudida)
const TARTARUGA_AGUA = 0.2;           // quanto da altura dela fica dentro d'água (fração)
const TARTARUGA_MAR_Y = 700;          // altura da superfície do mar no desenho do fundo (px da imagem)
const COCO_W = 104;                   // largura do coco inteiro na tela
const COCO_TILE = 34;                 // tamanho do símbolo no coco
// centro dos espaços do símbolo (fração da imagem)
const COCO_LUGAR = { esq: { x: 0.300, y: 0.542 }, dir: { x: 0.708, y: 0.543 }, rachado: { x: 0.745, y: 0.551 } };
// cada pose: altura de referência (px da imagem) e centro do casco (fração da largura)
const TARTARUGA_POSES = {
  parada:     { arq: 'tartaruga-parada.png',     alt: 477, cx: 0.5 },
  preparando: { arq: 'tartaruga-preparando.png', alt: 476, cx: 0.53 },
  sacudindo:  { arq: 'tartaruga-sacudindo.png',  alt: 490, cx: 0.5 },
  dano:       { arq: 'tartaruga-dano.png',       alt: 500, cx: 0.54 }
};

// ---------- Imagens ----------
function tarImg(n) { const i = new Image(); i.src = 'assets/images/chefes/tartaruga/' + n; return i; }
for (const p of Object.values(TARTARUGA_POSES)) p.img = tarImg(p.arq);
const COCO_IMG = { inteiro: tarImg('coco-inteiro.png'), rachado: tarImg('coco-rachado.png') };
const tOk = im => im && im.complete && im.naturalWidth > 0;

// ---------- Estado ----------
let tarAneis = [], tarAnelEm = 0;

function tartarugaReset() { tarAneis = []; }
function tartarugaInit(b) { b.atkIn = 5; b.chuva = 0; b.chuvaT = 0; }

// posição: nadando bem devagar, metade das nadadeiras dentro d'água
function tartarugaGeom() {
  const w = Math.min(W * 0.8, 330), P = TARTARUGA_POSES.parada;
  const iw = P.img.naturalWidth || 782;
  const s = w / iw, h = P.alt * s;
  const agua = Math.max(tartarugaMarY(W, H, TARTARUGA_MAR_Y), 108 + h * (1 - TARTARUGA_AGUA));
  const sway = Math.sin(boss.t * 0.25) * Math.min(W * 0.04, 16);
  const bob = Math.sin(boss.t * 1.1) * 3;
  const incl = Math.sin(boss.t * 1.1 - 0.9) * 0.02;
  const base = agua + h * TARTARUGA_AGUA + bob;
  return { w: w, h: h, s: s, x: W / 2 + sway, base: base, agua: agua, incl: incl,
    y: base - h * 0.55, bottom: agua + 10, fundo: agua + h * 0.6 };
}

// ---------- lógica ----------
function tartarugaTick(dt) {
  // cocos voando da palmeira (sobem em arco e depois caem normal)
  for (const e of enemies) {
    if (!e.voo) continue;
    e.x += e.voo.vx * dt; e.voo.vy += 700 * dt; e.y += e.voo.vy * dt;
    if (e.x < 50 || e.x > W - 50) { e.voo.vx *= -0.5; e.x = Math.min(W - 50, Math.max(50, e.x)); }
    if (e.voo.vy > 0 && e.y >= e.voo.ate) e.voo = null;
  }
}

function tartarugaFight(b, dt) {
  if (b.pose === 'parado') {
    b.atkIn -= dt;
    if (b.atkIn <= 0) { b.pose = 'preparando'; b.poseT = 0; sfx('chefeAviso'); }
  } else if (b.pose === 'preparando') {
    b.poseT += dt;
    if (b.poseT >= TARTARUGA_AVISO) {
      b.pose = 'sacudindo'; b.poseT = 0;
      sfx('sacode'); shake = Math.max(shake, 0.45);
      b.chuva = TARTARUGA_COCOS[0] + Math.floor(Math.random() * (TARTARUGA_COCOS[1] - TARTARUGA_COCOS[0] + 1));
      b.chuvaT = 0.15; b.faixas = null;
      const g = tartarugaGeom();
      floaters.push({ x: g.x, y: g.agua + 40, t: 0, text: 'Chuva de cocos!', col: '#B8F07A' });
    }
  } else if (b.pose === 'sacudindo') {
    b.poseT += dt;
    if (b.chuva > 0) {
      b.chuvaT -= dt;
      if (b.chuvaT <= 0) { tartarugaJogaCoco(b); b.chuva--; b.chuvaT = 0.16; }
    }
    if (b.poseT >= 1.2 && b.chuva <= 0) {
      b.pose = 'parado';
      b.atkIn = TARTARUGA_ATAQUE[0] + Math.random() * (TARTARUGA_ATAQUE[1] - TARTARUGA_ATAQUE[0]);
    }
  }
  b.spawnIn -= dt;
  if (b.pose !== 'sacudindo' && b.spawnIn <= 0 && enemies.length < 5) {
    spawnBossMinion();
    b.spawnIn = TARTARUGA_SPAWN - (1 - b.hp / b.max) * 0.5;
  }
}

// dois símbolos diferentes
function cocoSimbolos() {
  const a = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
  const outros = SYMBOLS.filter(s => s !== a);
  return [a, outros[Math.floor(Math.random() * outros.length)]];
}
function novoCoco(x, y) {
  const syms = cocoSimbolos();
  return { x: x, y: y, sym: syms[0], syms: syms, pend: {}, rachado: false, seed: Math.random() * 6.28, kind: 'coco', born: 0 };
}
// coco jogado pela palmeira na sacudida
function tartarugaJogaCoco(b) {
  const g = tartarugaGeom();
  const px = g.x + (Math.random() < 0.5 ? -0.06 : 0.08) * g.w, py = g.base - g.h * 0.9;
  const e = novoCoco(px, py);
  // cada coco cai numa faixa diferente da tela (sorteadas no começo da chuva)
  if (!b.faixas || !b.faixas.length) b.faixas = [0.14, 0.38, 0.62, 0.86].sort(() => Math.random() - 0.5);
  const alvoX = W * b.faixas.pop() + (Math.random() - 0.5) * 30;
  const vy = -380 - Math.random() * 140, ate = 100 + Math.random() * 60;   // o coco para de voar no alto da tela
  const tempo = (-vy + Math.sqrt(vy * vy + 4 * 350 * Math.max(0, ate - py))) / 700;   // quanto tempo fica no ar
  e.voo = { vx: (alvoX - px) / tempo, vy: vy, ate: ate };
  e.born = 0.35;
  enemies.push(e);
  sfx('toque');
}

// o jogador desenhou um símbolo: o coco é alvo se ainda tem esse símbolo (e a bala não está indo nele)
function cocoMira(e, sym) { return e.syms.includes(sym) && !e.pend[sym]; }
// a bala chegou no coco: tira um símbolo. Devolve true se só rachou (ainda tem outro símbolo)
function cocoAcerto(t) {
  let k = t.syms.findIndex(s => t.pend[s]);
  if (k < 0) k = 0;
  const s = t.syms[k];
  t.syms.splice(k, 1); delete t.pend[s];
  if (!t.syms.length) return false;                     // era o último: estoura de verdade
  t.sym = t.syms[0];
  t.rachado = true; t.racha = 0.35;
  t.doomed = t.syms.every(x => t.pend[x]);
  pops.push({ x: t.x, y: t.y, t: 0, rot: 0 });
  for (let i = 0; i < 9; i++) {                         // lascas brancas
    const a = Math.random() * Math.PI * 2, v = 90 + Math.random() * 160;
    debris.push({ x: t.x - COCO_W * 0.2, y: t.y, vx: Math.cos(a) * v - 60, vy: Math.sin(a) * v - 120, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 12,
      dw: 7 + Math.random() * 7, dh: 4 + Math.random() * 4, col: Math.random() < 0.6 ? '#F4EEDC' : '#7FA83A', life: 0.7, t: 0 });
  }
  floaters.push({ x: t.x, y: t.y - 40, t: 0, text: 'Crack!', col: '#F4EEDC' });
  sfx('cocoRacha');
  return true;
}
function cocoBurst(t) {
  for (let i = 0; i < 12; i++) {
    const a = Math.random() * Math.PI * 2, v = 100 + Math.random() * 200;
    debris.push({ x: t.x, y: t.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 130, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 14,
      dw: 9 + Math.random() * 9, dh: 6 + Math.random() * 6, col: ['#7FA83A', '#5E8A2A', '#F4EEDC', '#8A5A2A'][i % 4], life: 0.8, t: 0 });
  }
  for (let i = 0; i < 6; i++) {                         // água de coco espirrando
    const a = -Math.PI / 2 + (Math.random() - 0.5) * 2, v = 120 + Math.random() * 180;
    debris.push({ x: t.x, y: t.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, rot: 0, vr: 0,
      dw: 4 + Math.random() * 5, dh: 0, col: '#EAF6FF', round: true, life: 0.6, t: 0 });
  }
}

// ---------- desenho ----------
function tartarugaPose(nome, g, x, base) {
  const P = TARTARUGA_POSES[nome];
  if (!tOk(P.img)) return;
  const s = g.h / P.alt;                                // mesma altura em todas as poses
  const w = P.img.naturalWidth * s, h = P.img.naturalHeight * s;
  ctx.drawImage(P.img, x - w * P.cx, base - h, w, h);
}
function tarOndinhas(g, x, larg) {
  if (clock >= tarAnelEm) { tarAnelEm = clock + 1.0; tarAneis.push({ x: x + (Math.random() - 0.5) * larg * 0.5, t0: clock, larg: larg }); }
  tarAneis = tarAneis.filter(a => clock - a.t0 < 1.8);
  for (const a of tarAneis) {
    const u = (clock - a.t0) / 1.8, rx = a.larg * (0.45 + u * 0.35), ry = rx * 0.1;
    ctx.strokeStyle = 'rgba(230,255,250,' + (0.45 * (1 - u)) + ')'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(a.x, g.agua + 4, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();
  }
}
function tarEspuma(x, y, larg) {
  ctx.save();
  ctx.strokeStyle = 'rgba(240,255,250,0.85)'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
  ctx.beginPath();
  for (let i = 0; i <= 24; i++) {
    const u = i / 24, px = x - larg / 2 + u * larg, py = y + Math.sin(px * 0.06 + clock * 2.2) * 2.5;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.fillStyle = 'rgba(240,255,250,0.75)';
  for (let i = 0; i < 7; i++) {
    const px = x - larg / 2 + ((i * 0.17 + clock * 0.03) % 1) * larg;
    ctx.beginPath(); ctx.arc(px, y + 1 + Math.sin(clock * 3 + i) * 1.5, 2.5 + (i % 3) * 1.8, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function drawTartaruga() {
  const b = boss;
  const g = tartarugaGeom();
  let x = g.x, base = g.base, alpha = 1, rot = g.incl;
  if (b.phase === 'entry') {
    if (b.t < 0.9) return;
    const u = bossEase((b.t - 0.9) / 1.3); base += (1 - u) * g.h * 1.05; alpha = Math.min(1, u * 2);
  }
  if (b.phase === 'dying' || b.phase === 'out') {
    const d = b.phase === 'out' ? 2.6 + b.outT : b.dyingT;
    base += Math.min(1, d / 2.4) * g.h * 1.05; alpha = Math.max(0, 1 - d / 3.2);
    if (Math.random() < 0.35) debris.push({ x: x + (Math.random() - 0.5) * g.w * 0.7, y: g.agua, vx: 0, vy: -50, g: -40, rot: 0, vr: 0, bub: 3 + Math.random() * 7, life: 0.9, t: 0 });
  }
  const p = b.phase === 'fight' ? b.pose : 'parado';
  let pose = p === 'preparando' ? 'preparando' : p === 'sacudindo' ? 'sacudindo' : 'parada';
  if (b.hurt > 0 && pose === 'parada' && b.phase === 'fight') pose = 'dano';
  if (p === 'preparando') x += Math.sin(clock * 45) * 1.5;
  if (p === 'sacudindo') { x += Math.sin(clock * 38) * 4; rot += Math.sin(clock * 22) * 0.025; }
  if (b.hurt > 0) x += Math.sin(clock * 80) * 3 * Math.min(1, b.hurt / 0.25);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.save();
  ctx.beginPath(); ctx.rect(-50, -50, W + 100, g.fundo + 50); ctx.clip();
  ctx.translate(x, g.agua); ctx.rotate(rot); ctx.translate(-x, -g.agua);
  tartarugaPose(pose, g, x, base);
  ctx.restore();
  const larg = g.w * 0.65;
  drawTartarugaMarNaFrente(ctx, W, H, b.t, x - larg, x + larg, px => g.agua + Math.sin(px * 0.06 + clock * 2.2) * 2.5, g.fundo, 0.9);
  tarOndinhas(g, x, g.w);
  tarEspuma(x, g.agua, g.w * 0.8);
  ctx.restore();
}

// coco com 2 símbolos (ou rachado, com 1)
function drawCoco(e) {
  const sc = e.born !== undefined ? easeBack(e.born / 0.35) : 1;
  e.racha = Math.max(0, (e.racha || 0) - 1 / 60);
  const im = e.rachado ? COCO_IMG.rachado : COCO_IMG.inteiro;
  const w = e.rachado ? COCO_W * 271 / 252 : COCO_W;
  const h = tOk(im) ? w * im.naturalHeight / im.naturalWidth : w;
  const giro = e.voo ? clock * 6 + e.seed : Math.sin(clock * 2.4 + e.seed) * 0.08;
  ctx.save();
  ctx.translate(e.x, e.y);
  ctx.rotate(e.voo ? Math.sin(giro) * 0.4 : giro);
  const pulo = e.racha > 0 ? 1 + e.racha * 0.4 : 1;
  ctx.scale(sc * pulo, sc / pulo);
  if (tOk(im)) ctx.drawImage(im, -w / 2, -h / 2, w, h);
  else { ctx.fillStyle = '#7FA83A'; ctx.beginPath(); ctx.arc(0, 0, w / 2, 0, Math.PI * 2); ctx.fill(); }
  if (e.rachado) {
    const L = COCO_LUGAR.rachado;
    drawSymbolTile(e.syms[0], (L.x - 0.5) * w, (L.y - 0.5) * h, COCO_TILE);
  } else {
    for (const [i, L] of [[0, COCO_LUGAR.esq], [1, COCO_LUGAR.dir]]) {
      if (!e.syms[i]) continue;
      ctx.globalAlpha = e.pend[e.syms[i]] ? 0.45 : 1;     // símbolo já acertado (bala a caminho) fica clarinho
      drawSymbolTile(e.syms[i], (L.x - 0.5) * w, (L.y - 0.5) * h, COCO_TILE);
      ctx.globalAlpha = 1;
    }
  }
  ctx.restore();
}
