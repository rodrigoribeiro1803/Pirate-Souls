// ======================================================
//  Chefes: luta contra a Sereia Traiçoeira
//  Carrega DEPOIS de simbolos.js e fundo-sereia.js e ANTES de game.js
//  (usa variáveis do game.js: ctx, W, H, clock, enemies, gold, etc.)
// ======================================================

// ---------- Ajustes (mexa aqui para equilibrar) ----------
const BOSS_MIN = 40;         // o chefe aparece depois de um número ALEATÓRIO de estouros,
const BOSS_MAX = 90;         // sorteado entre esses dois valores (vale para o 1º e para os próximos)
const BOSS_REWARD = 15;      // moedas de prêmio ao derrotar
const SEREIA_HP = 24;        // vida da Sereia (cada concha destruída tira 1)
const BOSS_ENTRY = 2.4;      // segundos da entrada com o fundo girando
const BLUR_TIME = 4;         // segundos de visão embaçada depois da poção
const BLUR_STRENGTH = 5;     // maior = mais embaçado (3 a 8)
const SHELL_W = 76;          // largura da concha na tela
const SHELL_TILE = 40;       // tamanho do símbolo em cima da concha

// ---------- Imagens ----------
function bossImg(name) { const i = new Image(); i.src = 'assets/images/' + name; return i; }
const SEREIA_POSES = {
  // ax, ay = ponto do peito (mantém o corpo no mesmo lugar ao trocar de pose)
  parada:     { img: bossImg('sereia-parada.png'),     ax: 196, ay: 203 },
  preparando: { img: bossImg('sereia-preparando.png'), ax: 227, ay: 228 },
  arremesso:  { img: bossImg('sereia-arremesso.png'),  ax: 238, ay: 226 }
};
const potionImg = bossImg('pocao.png');
const shellImg = bossImg('concha.png');
// onde fica a poção na mão (nas imagens originais)
const POTION_IN_HAND = { x: 63, y: 47 };    // pose "preparando"
const HAND_THROW = { x: 454, y: 185 };      // pose "arremesso"

// ---------- Estado ----------
let boss = null;             // chefe ativo (ou null)
let bossPending = false;     // hora do chefe: barris pararam, esperando a tela limpar
let nextBossAt = 0;
let potions = [];            // poções voando
let splashes = [];           // respingos roxos
let blurT = 0, blurMix = 0;  // tempo restante de embaçado / intensidade suave 0..1
let potionFlash = 0;

// sorteia em qual estouro o próximo chefe aparece
function rollBossAt(from) {
  return from + BOSS_MIN + Math.floor(Math.random() * (BOSS_MAX - BOSS_MIN + 1));
}

function resetBoss() {
  boss = null; bossPending = false; potions = []; splashes = [];
  blurT = 0; blurMix = 0; potionFlash = 0;
  nextBossAt = /[?&]boss/.test(location.search) ? 1 : rollBossAt(0);   // ?boss no endereço = chefe logo (teste)
}

const bossEase = u => 1 - Math.pow(1 - Math.min(Math.max(u, 0), 1), 3);
const easeBack = u => { u = Math.min(Math.max(u, 0), 1); const c = 1.70158; return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); };

function startBoss() {
  boss = {
    kind: 'sereia', phase: 'entry', t: 0,
    hp: SEREIA_HP, max: SEREIA_HP, shownHp: 0, trail: 0,
    pose: 'parada', poseT: 0, atkIn: 3.5,
    hurt: 0, dyingT: 0, outT: 0, spawnIn: 1
  };
  bossPending = false;
  enemies = [];
  spawnIn = 1;
}

// posição e tamanho da Sereia na tela
function sereiaGeom() {
  const s = Math.min(Math.max(H * 0.26, 140), 210) / 610;
  const sway = Math.sin(boss.t * 1.1) * Math.min(W * 0.12, 50);
  const bob = Math.sin(boss.t * 2.2) * 6;
  return { s: s, x: W / 2 + sway, y: 120 + 203 * s + bob, bottom: 120 + 610 * s };
}

// ---------- Lógica (chamada pelo update do game.js) ----------
// devolve true quando o chefe está no comando (então os barris não nascem)
function bossUpdate(dt) {
  // efeitos que existem mesmo sem chefe
  blurT = Math.max(0, blurT - dt);
  blurMix += ((blurT > 0 ? 1 : 0) - blurMix) * Math.min(1, dt * 6);
  potionFlash = Math.max(0, potionFlash - dt);
  splashes.forEach(s => s.t += dt);
  splashes = splashes.filter(s => s.t < 0.9);
  for (const p of potions) {
    p.t += dt;
    if (!p.done && p.t >= p.dur) { p.done = true; potionLanded(p); }
  }
  potions = potions.filter(p => !p.done);

  if (!boss) {
    if (!bossPending && gold >= nextBossAt) bossPending = true;
    if (bossPending && enemies.length === 0) startBoss();
    return bossPending || !!boss;
  }

  const b = boss;
  b.t += dt;
  b.hurt = Math.max(0, b.hurt - dt);
  enemies.forEach(e => { if (e.born !== undefined) e.born += dt; });

  if (b.phase === 'entry') {
    b.shownHp = b.trail = b.max * Math.min(1, Math.max(0, (b.t - 0.6) / 1.2));
    if (b.t >= BOSS_ENTRY) { b.phase = 'fight'; b.atkIn = 3.5; }
  } else if (b.phase === 'fight') {
    b.shownHp += (b.hp - b.shownHp) * Math.min(1, dt * 10);
    b.trail += (b.hp - b.trail) * Math.min(1, dt * 2);

    // ciclo de ataque: parada -> preparando (aviso) -> arremesso
    if (b.pose === 'parada') {
      b.atkIn -= dt;
      if (b.atkIn <= 0) { b.pose = 'preparando'; b.poseT = 0; }
    } else if (b.pose === 'preparando') {
      b.poseT += dt;
      if (b.poseT >= 1.0) { b.pose = 'arremesso'; b.poseT = 0; launchPotion(); }
    } else {
      b.poseT += dt;
      if (b.poseT >= 0.5) { b.pose = 'parada'; b.atkIn = 6 + Math.random() * 2.5; }
    }

    // conchas nascem perto da Sereia e caem
    b.spawnIn -= dt;
    if (b.spawnIn <= 0 && enemies.length < 6) {
      const g = sereiaGeom();
      enemies.push({
        x: 40 + Math.random() * (W - 80),
        y: g.bottom - 20,
        sym: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
        seed: Math.random() * 6.28,
        kind: 'concha', born: 0
      });
      b.spawnIn = 1.9 - (1 - b.hp / b.max) * 0.6;
    }
  } else if (b.phase === 'dying') {
    b.dyingT += dt;
    b.shownHp += (0 - b.shownHp) * Math.min(1, dt * 10);
    b.trail += (0 - b.trail) * Math.min(1, dt * 4);
    if (b.dyingT >= 2.6) { b.phase = 'out'; b.outT = 0; }
  } else if (b.phase === 'out') {
    b.outT += dt;
    if (b.outT >= 1.0) {
      boss = null; bossPending = false;
      nextBossAt = rollBossAt(gold);
      spawnIn = 1.2;
      return false;
    }
  }
  return true;
}

function bossDamage(n) {
  const b = boss;
  if (!b || b.phase !== 'fight') return;
  b.hp = Math.max(0, b.hp - n);
  b.hurt = 0.25;
  const g = sereiaGeom();
  floaters.push({ x: g.x + (Math.random() - 0.5) * 60, y: g.y - 40, t: 0, text: '-' + n, col: '#FF6B5A' });
  if (b.hp <= 0) bossDie();
}

function bossDie() {
  const b = boss;
  b.phase = 'dying'; b.dyingT = 0; b.pose = 'parada';
  blurT = 0; potions = [];
  const g = sereiaGeom();
  // as conchas que sobraram estouram (sem ouro)
  for (const e of enemies) { pops.push({ x: e.x, y: e.y, t: 0 }); shellBurst(e); }
  enemies = [];
  // prêmio: chuva de moedas direto para o baú
  gold += BOSS_REWARD; wallet += BOSS_REWARD; save('pirateGold', wallet);
  for (let i = 0; i < BOSS_REWARD; i++) {
    coins.push({ sx: g.x + (Math.random() - 0.5) * 120, sy: g.y + (Math.random() - 0.5) * 80, t: -0.3 - i * 0.08 });
  }
  floaters.push({ x: g.x, y: g.y - 70, t: 0, text: '+' + BOSS_REWARD, col: '#E0B341' });
  shake = 0.2;
  capReact('comemorando', 2.4);   // capitão comemora a vitória
}

function launchPotion() {
  const g = sereiaGeom();
  const P = SEREIA_POSES.arremesso;
  const sx = g.x + (HAND_THROW.x - P.ax) * g.s;
  const sy = g.y + (HAND_THROW.y - P.ay) * g.s;
  potions.push({
    sx: sx, sy: sy,
    tx: W * (0.2 + Math.random() * 0.6),
    ty: H * (0.42 + Math.random() * 0.15),
    t: 0, dur: 0.85, done: false
  });
}

function potionLanded(p) {
  blurT = BLUR_TIME;
  potionFlash = 0.35;
  splashes.push({ x: p.tx, y: p.ty, t: 0 });
  for (let i = 0; i < 16; i++) {
    const a = Math.random() * Math.PI * 2, v = 90 + Math.random() * 220;
    debris.push({
      x: p.tx, y: p.ty, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120,
      rot: Math.random() * 6, vr: (Math.random() - 0.5) * 10,
      dw: 8 + Math.random() * 8, dh: 8 + Math.random() * 8,
      col: Math.random() < 0.5 ? '#8E44AD' : '#B07CD0', round: true, life: 0.8, t: 0
    });
  }
  floaters.push({ x: p.tx, y: p.ty - 30, t: 0, text: 'Visão turva!', col: '#C9A0F0' });
}

// concha estourando: cacos rosa e bolhas
function shellBurst(t) {
  const cols = ['#F2A9B5', '#D9A6D6', '#F7C6CE', '#B98AC4'];
  for (let i = 0; i < 9; i++) {
    const a = Math.random() * Math.PI * 2, v = 90 + Math.random() * 200;
    debris.push({
      x: t.x, y: t.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 130,
      rot: Math.random() * 6, vr: (Math.random() - 0.5) * 14,
      dw: 9 + Math.random() * 9, dh: 5 + Math.random() * 5,
      col: cols[i % cols.length], life: 0.75, t: 0
    });
  }
  for (let i = 0; i < 7; i++) {
    debris.push({
      x: t.x + (Math.random() - 0.5) * 40, y: t.y + (Math.random() - 0.5) * 30,
      vx: (Math.random() - 0.5) * 80, vy: -40 - Math.random() * 90, g: -60,
      rot: 0, vr: 0, bub: 3 + Math.random() * 6, life: 0.9, t: 0
    });
  }
}

// ---------- Desenho ----------
// símbolo embaçado (guardado pronto, para ser leve no iPhone)
const blurCache = {};
function blurredTile(name) {
  if (blurCache[name]) return blurCache[name];
  const im = symbolImgs[name];
  if (!im || !im.complete || !im.naturalWidth) return null;
  const ar = im.naturalHeight / im.naturalWidth;
  const S = 64, h = Math.round(S * ar);
  const a = document.createElement('canvas'); a.width = S; a.height = h;
  const ac = a.getContext('2d');
  // várias cópias levemente deslocadas = mancha suave
  const taps = 10, rad = 3.5;
  for (let i = 0; i < taps; i++) {
    const ang = i / taps * Math.PI * 2;
    ac.globalAlpha = i === 0 ? 0.5 : 0.18;
    ac.drawImage(im, Math.cos(ang) * rad, Math.sin(ang) * rad, S, h);
  }
  ac.globalAlpha = 0.5;
  ac.drawImage(im, 0, 0, S, h);
  // encolhe e estica de novo: suaviza ainda mais
  const sw = Math.max(6, Math.round(SHELL_TILE / BLUR_STRENGTH));
  const b = document.createElement('canvas'); b.width = sw; b.height = Math.max(6, Math.round(sw * ar));
  const bc = b.getContext('2d');
  bc.imageSmoothingEnabled = true;
  bc.drawImage(a, 0, 0, b.width, b.height);
  blurCache[name] = { c: b, ar: ar };
  return blurCache[name];
}

function drawShell(e) {
  const sc = e.born !== undefined ? easeBack(e.born / 0.35) : 1;
  const w = SHELL_W;
  const h = ok(shellImg) ? w * shellImg.naturalHeight / shellImg.naturalWidth : w * 0.85;
  ctx.save();
  ctx.translate(e.x, e.y);
  ctx.rotate(Math.sin(clock * 3 + e.seed) * 0.1);
  ctx.scale(sc, sc * (1 + 0.04 * Math.sin(clock * 5 + e.seed)));
  if (ok(shellImg)) {
    ctx.drawImage(shellImg, -w / 2, -h / 2, w, h);
  } else {
    ctx.fillStyle = '#F2A9B5'; ctx.strokeStyle = '#3b2a1a'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(0, 0, w / 2, h / 2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
  const ty = h * 0.08;
  if (blurMix > 0.02) {
    const bl = blurredTile(e.sym);
    if (blurMix < 0.98 || !bl) { ctx.globalAlpha = 1 - blurMix; drawSymbolTile(e.sym, 0, ty, SHELL_TILE); }
    if (bl) {
      ctx.globalAlpha = blurMix;
      ctx.imageSmoothingEnabled = true;
      const bh = SHELL_TILE * bl.ar;
      ctx.drawImage(bl.c, -SHELL_TILE / 2, ty - bh / 2, SHELL_TILE, bh);
    }
    ctx.globalAlpha = 1;
  } else {
    drawSymbolTile(e.sym, 0, ty, SHELL_TILE);
  }
  ctx.restore();
}

// fundo da Sereia por cima do fundo normal
function drawBossBackground() {
  if (!boss || !sereiaBackgroundReady()) return;
  const b = boss;
  if (b.phase === 'out') {
    ctx.globalAlpha = Math.max(0, 1 - b.outT / 1.0);
    drawSereiaBackground(ctx, W, H, b.t, 1);
    ctx.globalAlpha = 1;
  } else {
    drawSereiaBackground(ctx, W, H, b.t, b.phase === 'entry' ? b.t / BOSS_ENTRY : 1);
  }
}

function drawSereia() {
  const b = boss;
  if (!b) return;
  if (b.phase === 'entry' && b.t < 1.2) return;
  const P = SEREIA_POSES[b.pose];
  if (!ok(P.img)) return;
  const g = sereiaGeom();
  let x = g.x, y = g.y, rot = 0, alpha = 1;

  if (b.phase === 'entry') y -= (1 - bossEase((b.t - 1.2) / 1.0)) * 320;       // desce de cima
  if (b.pose === 'preparando') x += Math.sin(clock * 45) * 1.6;                   // treme: aviso!
  if (b.hurt > 0) x += Math.sin(clock * 80) * 4 * (b.hurt / 0.25);
  if (b.phase === 'dying' || b.phase === 'out') {
    const d = b.phase === 'out' ? 2.6 + b.outT : b.dyingT;
    y += d * d * 22; rot = Math.min(d, 2.6) * 0.25;
    alpha = Math.max(0, 1 - d / 2.8);
    if (Math.random() < 0.3) debris.push({ x: x + (Math.random() - 0.5) * 80, y: y, vx: 0, vy: -50, g: -40, rot: 0, vr: 0, bub: 3 + Math.random() * 7, life: 0.9, t: 0 });
  }
  const pulse = 1 + (b.hurt > 0 ? 0.05 * (b.hurt / 0.25) : 0);

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(pulse, pulse);
  ctx.drawImage(P.img, -P.ax * g.s, -P.ay * g.s, P.img.naturalWidth * g.s, P.img.naturalHeight * g.s);

  // aviso: brilho roxo pulsando em volta da poção
  if (b.pose === 'preparando') {
    const px = (POTION_IN_HAND.x - P.ax) * g.s, py = (POTION_IN_HAND.y - P.ay) * g.s;
    const k = 0.5 + 0.5 * Math.sin(b.poseT * 18);
    const r = 26 + k * 12;
    const grad = ctx.createRadialGradient(px, py, 2, px, py, r);
    grad.addColorStop(0, 'rgba(200,140,255,0.8)');
    grad.addColorStop(1, 'rgba(150,60,220,0)');
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

// poções no ar e respingos (por cima das conchas)
function drawBossFX() {
  for (const p of potions) {
    const u = Math.min(p.t / p.dur, 1);
    const x = p.sx + (p.tx - p.sx) * u;
    const y = p.sy + (p.ty - p.sy) * u - Math.sin(u * Math.PI) * 70;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(u * Math.PI * 5);
    if (ok(potionImg)) {
      const w = 46, h = w * potionImg.naturalHeight / potionImg.naturalWidth;
      ctx.drawImage(potionImg, -w / 2, -h / 2, w, h);
    } else {
      ctx.fillStyle = '#8E44AD'; ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
  for (const s of splashes) {
    const u = s.t / 0.9;
    ctx.globalAlpha = (1 - u) * 0.8;
    ctx.fillStyle = '#8E44AD';
    ctx.beginPath(); ctx.ellipse(s.x, s.y, 30 + u * 70, (30 + u * 70) * 0.45, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#D6B3F2'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(s.x, s.y, 20 + u * 110, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

// texto grande com contorno
function bossText(text, x, y, size, col) {
  ctx.font = 'bold ' + size + 'px Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineWidth = Math.max(5, size * 0.16);
  ctx.strokeStyle = '#2a1a24';
  ctx.strokeText(text, x, y);
  ctx.fillStyle = col || '#F6EBC8';
  ctx.fillText(text, x, y);
}

function bossBanner(title, sub, u, col) {
  if (u < 0 || u > 1) return;
  const sc = easeBack(u / 0.15);
  const a = u > 0.8 ? (1 - u) / 0.2 : 1;
  ctx.save();
  ctx.globalAlpha = a;
  ctx.translate(W / 2, H * 0.42);
  ctx.scale(sc, sc);
  const size = Math.min(W * 0.1, 44);
  bossText(title, 0, 0, size, col);
  if (sub) bossText(sub, 0, size * 1.1, size * 0.5, '#F6EBC8');
  ctx.restore();
}

// barra de vida e avisos (por cima de tudo, menos o "fim de jogo")
function drawBossUI() {
  if (bossPending && !boss) {
    const k = 0.6 + 0.4 * Math.sin(clock * 6);
    ctx.globalAlpha = k;
    bossText('Algo se aproxima...', W / 2, H * 0.4, Math.min(W * 0.075, 32), '#C9A0F0');
    ctx.globalAlpha = 1;
  }

  // névoa roxa enquanto está embaçado
  if (blurMix > 0.02 || potionFlash > 0) {
    const m = blurMix;
    ctx.fillStyle = 'rgba(100,40,150,' + (0.18 * m + potionFlash * 0.5) + ')';
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 4; i++) {
      const cx = W * (0.5 + 0.4 * Math.sin(clock * 0.7 + i * 1.9));
      const cy = H * (0.45 + 0.25 * Math.cos(clock * 0.5 + i * 2.3));
      const r = Math.max(W, H) * 0.35;
      const gr = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      gr.addColorStop(0, 'rgba(170,100,230,' + 0.28 * m + ')');
      gr.addColorStop(1, 'rgba(170,100,230,0)');
      ctx.fillStyle = gr;
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    }
  }

  const b = boss;
  if (!b) return;

  // barra de vida
  const slide = b.phase === 'entry' ? bossEase((b.t - 0.3) / 0.8) : 1;
  const alpha = b.phase === 'out' ? Math.max(0, 1 - b.outT / 0.6) : 1;
  const bw = Math.min(W * 0.72, 330), bh = 20;
  const bx = (W - bw) / 2, by = 64 - (1 - slide) * 90;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = '#3b2a1a';
  rrect(bx - 4, by - 4, bw + 8, bh + 8, 10); ctx.fill();
  ctx.fillStyle = '#1d1410';
  rrect(bx, by, bw, bh, 7); ctx.fill();
  const frac = v => Math.max(0, Math.min(1, v / b.max));
  ctx.save();
  rrect(bx, by, bw, bh, 7); ctx.clip();
  ctx.fillStyle = '#F2C14E';                       // rastro do dano
  ctx.fillRect(bx, by, bw * frac(b.trail), bh);
  ctx.fillStyle = '#C0392B';                       // vida
  ctx.fillRect(bx, by, bw * frac(b.shownHp), bh);
  ctx.fillStyle = 'rgba(255,255,255,0.22)';        // brilho
  ctx.fillRect(bx, by + 2, bw * frac(b.shownHp), 4);
  ctx.restore();
  ctx.strokeStyle = '#F6EBC8'; ctx.lineWidth = 2;
  rrect(bx, by, bw, bh, 7); ctx.stroke();
  bossText('Sereia Traiçoeira', W / 2, by + bh + 20, 16, '#F6EBC8');
  ctx.restore();

  // letreiros
  if (b.phase === 'entry' || b.t < 3.2) bossBanner('Sereia Traiçoeira', 'Cuidado com a poção!', (b.t - 1.0) / 2.2, '#E8B4F0');
  if (b.phase === 'dying') bossBanner('Sereia derrotada!', '+' + BOSS_REWARD + ' de ouro', (b.dyingT - 0.4) / 2.2, '#F2C14E');

  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
