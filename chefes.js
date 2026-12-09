// ======================================================
//  Chefes: Sereia Traiçoeira e Capitão Fantasma (sorteados)
//  Carrega DEPOIS de simbolos.js e fundo-sereia.js e ANTES de game.js
//  (usa variáveis do game.js: ctx, W, H, clock, enemies, gold, etc.)
// ======================================================

// ---------- Ajustes (mexa aqui para equilibrar) ----------
const BOSS_MIN = 40;         // o chefe aparece depois de um número ALEATÓRIO de estouros,
const BOSS_MAX = 90;         // sorteado entre esses dois valores (vale para o 1º e para os próximos)
const BOSS_POINTS = 25;        // pontos por derrotar o chefe
const BOSS_REWARD = 15;      // moedas de prêmio ao derrotar
const SEREIA_HP = 24;        // vida da Sereia (cada concha destruída tira 1)
const BOSS_ENTRY = 2.4;      // segundos da entrada com o fundo girando
const GHOST_HP = Math.round(SEREIA_HP * 1.25);   // o Capitão Fantasma tem 25% a mais de vida
const BLUR_TIME = 4;         // segundos de visão embaçada depois da poção
const BLUR_STRENGTH = 5;     // maior = mais embaçado (3 a 8)
const SHELL_W = 76;          // largura da concha na tela
const SHELL_TILE = 40;       // tamanho do símbolo em cima da concha
const CAPANGA_W = 78;        // largura do capanga (tripulação do Capitão Fantasma)
const CAPANGA_TILE = 38;     // tamanho do símbolo no escudo do capanga
const CAPANGA_SHIELD = 0.085; // altura do centro do escudo (fração da altura, a partir do centro da imagem) — ajuste se trocar a imagem
const CAPANGA_SHIELD_X = -0.05; // posição do escudo na horizontal (fração da largura)

// ---------- Imagens ----------
function bossImg(name) { const i = new Image(); i.src = 'assets/images/' + name; return i; }
const SEREIA_POSES = {
  // ax, ay = ponto do peito (mantém o corpo no mesmo lugar ao trocar de pose)
  parada:     { img: bossImg('sereia-parada.png'),     ax: 196, ay: 203 },
  preparando: { img: bossImg('sereia-preparando.png'), ax: 227, ay: 228 },
  arremesso:  { img: bossImg('sereia-arremesso.png'),  ax: 238, ay: 226 }
};
// Capitão Fantasma: ax, ay = fivela do cinto (âncora do corpo)
const FANT_POSES = {
  parado:     { img: bossImg('capitao-fantasma-parado.png'),     ax: 262, ay: 428 },
  preparando: { img: bossImg('capitao-fantasma-preparando.png'), ax: 315, ay: 381 },
  ataque:     { img: bossImg('capitao-fantasma-ataque.png'),     ax: 690, ay: 434 }
};
const FANT_H = 690;          // altura de referência do desenho (para escala)
const trocaImg = bossImg('maldicao-troca.png');     // redemoinho que aparece no escudo quando o símbolo troca (opcional)
const maldicaoImg = bossImg('maldicao-onda.png');   // opcional: sem o arquivo, desenha um arco de luz
const capangaImg = bossImg('capanga.png');    // opcional: sem o arquivo, desenha um capanga provisório
const potionImg = bossImg('pocao.png');
const shellImg = bossImg('concha.png');
// onde fica a poção na mão (nas imagens originais)
const POTION_IN_HAND = { x: 63, y: 47 };    // pose "preparando"
const HAND_THROW = { x: 454, y: 185 };      // pose "arremesso"

// ---------- Estado ----------
let boss = null;             // chefe ativo (ou null)
let warnStart = -1;           // quando o aviso 'Algo se aproxima' começou
let bossPending = false;     // hora do chefe: barris pararam, esperando a tela limpar
let nextBossAt = 0;
let potions = [];            // poções voando
let splashes = [];           // respingos roxos
let blurT = 0, blurMix = 0;  // tempo restante de embaçado / intensidade suave 0..1
let potionFlash = 0;
let curses = [];             // ondas de maldição do Capitão Fantasma
let curseFlash = 0;
let lastBossKind = null;

// sorteia em qual estouro o próximo chefe aparece
function rollBossAt(from) {
  return from + BOSS_MIN + Math.floor(Math.random() * (BOSS_MAX - BOSS_MIN + 1));
}

function resetBoss() {
  boss = null; bossPending = false; potions = []; splashes = [];
  blurT = 0; blurMix = 0; potionFlash = 0; curses = []; curseFlash = 0;
  nextBossAt = /[?&]boss/.test(location.search) ? 1 : rollBossAt(0);   // ?boss no endereço = chefe logo (teste)
}

const bossEase = u => 1 - Math.pow(1 - Math.min(Math.max(u, 0), 1), 3);
const easeBack = u => { u = Math.min(Math.max(u, 0), 1); const c = 1.70158; return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); };

// sorteia o chefe (?boss=fantasma ou ?boss=sereia no endereço força um deles, para teste)
function pickBossKind() {
  const m = /[?&]boss=(\w+)/.exec(location.search);
  if (m && (m[1] === 'fantasma' || m[1] === 'sereia')) return m[1];
  return Math.random() < 0.5 ? 'sereia' : 'fantasma';
}
function startBoss() {
  const kind = pickBossKind();
  const hp = kind === 'fantasma' ? GHOST_HP : SEREIA_HP;
  boss = {
    kind: kind, phase: 'entry', t: 0,
    hp: hp, max: hp, shownHp: 0, trail: 0,
    pose: kind === 'fantasma' ? 'parado' : 'parada', poseT: 0, atkIn: 3.5,
    hurt: 0, dyingT: 0, outT: 0, spawnIn: 1
  };
  bossPending = false;
  enemies = [];
  spawnIn = 1;
  if (kind === 'sereia') sfx('sereiaEntra'); else sfx('fantasmaEntra');   // (a risada só toca se o arquivo existir)
}

// posição do Capitão Fantasma na tela
function ghostGeom() {
  const s = Math.min(Math.max(H * 0.27, 150), 215) / FANT_H;
  const sway = Math.sin(boss.t * 0.9) * Math.min(W * 0.1, 44);
  const bob = Math.sin(boss.t * 1.8) * 8;
  return { s: s, x: W / 2 + sway, y: 118 + 430 * s + bob, bottom: 118 + 700 * s };
}
function bossGeom() { return boss.kind === 'fantasma' ? ghostGeom() : sereiaGeom(); }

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
  curseFlash = Math.max(0, curseFlash - dt);
  for (const cu of curses) {
    cu.t += dt;
    if (!cu.done && cu.t >= 0.45) { cu.done = true; curseHit(); }
  }
  curses = curses.filter(cu => cu.t < 1.0);
  enemies.forEach(e => { if (e.swap > 0) e.swap = Math.max(0, e.swap - dt); });

  if (!boss) {
    if (!bossPending && gold >= nextBossAt) { bossPending = true; sfx('chefeAviso'); }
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

    // ciclo de ataque: parada -> preparando (aviso) -> ataque
    const gh = b.kind === 'fantasma';
    const P0 = gh ? 'parado' : 'parada', P2 = gh ? 'ataque' : 'arremesso';
    if (b.pose === P0) {
      b.atkIn -= dt;
      if (b.atkIn <= 0) { b.pose = 'preparando'; b.poseT = 0; }
    } else if (b.pose === 'preparando') {
      b.poseT += dt;
      if (b.poseT >= 1.0) { b.pose = P2; b.poseT = 0; if (gh) launchCurse(); else launchPotion(); }
    } else {
      b.poseT += dt;
      if (b.poseT >= 0.5) { b.pose = P0; b.atkIn = 6 + Math.random() * 2.5; }
    }

    // conchas (Sereia) ou capangas (Fantasma) nascem perto do chefe e caem
    b.spawnIn -= dt;
    if (b.spawnIn <= 0 && enemies.length < 6) {
      spawnBossMinion();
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

function spawnBossMinion() {
  const g = bossGeom();
  enemies.push({
    x: 40 + Math.random() * (W - 80),
    y: g.bottom - 20,
    sym: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
    seed: Math.random() * 6.28,
    kind: boss.kind === 'fantasma' ? 'capanga' : 'concha', born: 0
  });
}

// Maldição do Capitão Fantasma: uma onda verde varre a tela e TROCA os símbolos de todos os capangas
function temSom(n) { return typeof Som !== 'undefined' && Som.temAmostra(n); }
function launchCurse() {
  sfx(temSom('maldicao') ? 'maldicao' : 'pocaoLanca');
  const g = ghostGeom();
  curses.push({ t: 0, done: false, x: g.x, y: g.y });
  // o ataque também chama reforços
  for (let i = 0; i < 2 && enemies.length < 5; i++) spawnBossMinion();
}
function curseHit() {
  if (!temSom('maldicao')) sfx('chefeAviso');
  curseFlash = 0.4; shake = Math.max(shake, 0.18);
  let n = 0;
  for (const e of enemies) {
    if (e.doomed) continue;
    const outros = SYMBOLS.filter(s => s !== e.sym);
    e.sym = outros[Math.floor(Math.random() * outros.length)];
    e.swap = 0.55; n++;
  }
  floaters.push({ x: W / 2, y: H * 0.36, t: 0, text: 'Maldição!', col: '#9BF08A' });
}

function bossDamage(n) {
  const b = boss;
  if (!b || b.phase !== 'fight') return;
  b.hp = Math.max(0, b.hp - n);
  b.hurt = 0.25;
  sfx('chefeDano');
  const g = bossGeom();
  floaters.push({ x: g.x + (Math.random() - 0.5) * 60, y: g.y - 40, t: 0, text: '-' + n, col: '#FF6B5A' });
  if (b.hp <= 0) bossDie();
}

function bossDie() {
  const b = boss;
  conqChefe(b.kind);   // conquista do chefe (conquistas.js)
  b.phase = 'dying'; b.dyingT = 0; b.pose = b.kind === 'fantasma' ? 'parado' : 'parada';
  sfx(typeof Som !== 'undefined' && Som.temAmostra('vitoriaVoz') ? 'vitoriaVoz' : 'vitoria');   // só a voz "You win!" (sem o arquivo, toca a fanfarra de código)
  blurT = 0; potions = []; curses = []; curseFlash = 0;
  const g = bossGeom();
  // as conchas / capangas que sobraram estouram (sem ouro)
  for (const e of enemies) { pops.push({ x: e.x, y: e.y, t: 0 }); shellBurst(e); }
  enemies = [];
  // prêmio: chuva de moedas direto para o baú
  score += BOSS_POINTS; gold += BOSS_REWARD; wallet += BOSS_REWARD; save('pirateGold', wallet);
  for (let i = 0; i < BOSS_REWARD; i++) {
    coins.push({ sx: g.x + (Math.random() - 0.5) * 120, sy: g.y + (Math.random() - 0.5) * 80, t: -0.3 - i * 0.08 });
  }
  floaters.push({ x: g.x, y: g.y - 70, t: 0, text: '+' + BOSS_REWARD, col: '#E0B341' });
  shake = 0.2;
  capReact('comemorando', 2.4);   // capitão comemora a vitória
}

function launchPotion() {
  sfx('pocaoLanca');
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
  sfx('pocaoSplash');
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

// capanga do Capitão Fantasma: fantasminha marujo com escudo de madeira onde fica o símbolo
function drawCapanga(e) {
  const sc = e.born !== undefined ? easeBack(e.born / 0.35) : 1;
  const w = CAPANGA_W;
  const temImg = ok(capangaImg);
  const h = temImg ? w * capangaImg.naturalHeight / capangaImg.naturalWidth : w * 1.15;
  ctx.save();
  ctx.translate(e.x, e.y + Math.sin(clock * 2.6 + e.seed) * 4);      // flutua
  ctx.rotate(Math.sin(clock * 2 + e.seed) * 0.07);
  ctx.scale(sc, sc);
  if (temImg) {
    ctx.drawImage(capangaImg, -w / 2, -h / 2, w, h);
  } else {
    // capanga provisório (desenhado por código) até existir assets/images/capanga.png
    ctx.lineJoin = 'round'; ctx.lineWidth = 3; ctx.strokeStyle = '#1d2a22';
    ctx.beginPath(); ctx.arc(0, -h * 0.14, w * 0.4, Math.PI, 0);
    const b = h * 0.4;
    ctx.lineTo(w * 0.4, b);
    for (let i = 0; i < 4; i++) { const x1 = w * 0.4 - (i + 0.5) * w * 0.2, x2 = w * 0.4 - (i + 1) * w * 0.2; ctx.quadraticCurveTo(x1, b + (i % 2 ? -10 : 12), x2, b); }
    ctx.closePath(); ctx.fillStyle = '#C6E8C8'; ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#B03A2E'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, -h * 0.14, w * 0.36, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke();
    ctx.fillStyle = '#1d2a22';
    ctx.beginPath(); ctx.ellipse(-w * 0.14, -h * 0.17, 6, 8, 0, 0, 7); ctx.ellipse(w * 0.14, -h * 0.17, 6, 8, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#9BF08A';
    ctx.beginPath(); ctx.arc(-w * 0.14, -h * 0.16, 2.4, 0, 7); ctx.arc(w * 0.14, -h * 0.16, 2.4, 0, 7); ctx.fill();
    ctx.fillStyle = '#1d2a22'; ctx.fillRect(-9, -h * 0.04, 18, 6);
    const sh = w * 0.62;                                                        // escudo
    ctx.fillStyle = '#A8733C'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3;
    rrect(-sh / 2, h * CAPANGA_SHIELD - sh * 0.1, sh, sh, 9); ctx.fill(); ctx.stroke();
  }
  const sx = temImg ? w * CAPANGA_SHIELD_X : 0;
  drawSymbolTile(e.sym, sx, h * CAPANGA_SHIELD + (temImg ? 0 : w * 0.21), CAPANGA_TILE);
  if (e.swap > 0) {                                                              // maldição: anel verde
    const u = 1 - e.swap / 0.55;
    if (ok(trocaImg)) {                                     // redemoinho girando por cima do escudo
      const sz = 62 * (0.75 + 0.55 * u);
      ctx.save(); ctx.translate(sx, h * CAPANGA_SHIELD); ctx.rotate(u * 5);
      ctx.globalAlpha = Math.pow(1 - u, 0.7);
      ctx.drawImage(trocaImg, -sz / 2, -sz / 2, sz, sz);
      ctx.restore();
    } else {
      ctx.globalAlpha = (1 - u) * 0.9; ctx.strokeStyle = '#9BF08A'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(sx, h * CAPANGA_SHIELD, 24 + u * 40, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

// fundo do chefe por cima do fundo normal
function drawBossBackground() {
  if (!boss) return;
  const gh = boss.kind === 'fantasma';
  if (gh ? !fantasmaBackgroundReady() : !sereiaBackgroundReady()) return;
  const b = boss;
  const desenha = (e) => gh ? drawFantasmaBackground(ctx, W, H, b.t, e) : drawSereiaBackground(ctx, W, H, b.t, e);
  if (b.phase === 'out') {
    ctx.globalAlpha = Math.max(0, 1 - b.outT / 1.0);
    desenha(1);
    ctx.globalAlpha = 1;
  } else {
    desenha(b.phase === 'entry' ? b.t / BOSS_ENTRY : 1);
  }
}

// Capitão Fantasma (o corpo)
function drawFantasma() {
  const b = boss;
  if (b.phase === 'entry' && b.t < 1.2) return;
  const P = FANT_POSES[b.pose];
  if (!ok(P.img)) return;
  const g = ghostGeom();
  let x = g.x, y = g.y, alpha = 1;
  if (b.phase === 'entry') y -= (1 - bossEase((b.t - 1.2) / 1.0)) * 320;
  if (b.pose === 'preparando') x += Math.sin(clock * 45) * 1.6;
  if (b.hurt > 0) x += Math.sin(clock * 80) * 4 * (b.hurt / 0.25);
  if (b.phase === 'dying' || b.phase === 'out') {      // vira fumaça e sobe, sumindo
    const d = b.phase === 'out' ? 2.6 + b.outT : b.dyingT;
    y -= d * d * 18; alpha = Math.max(0, 1 - d / 2.6);
    x += Math.sin(d * 6) * 6;
  }
  const pulse = 1 + (b.hurt > 0 ? 0.05 * (b.hurt / 0.25) : 0);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y); ctx.scale(pulse, pulse);
  // aviso: brilho verde pulsando em volta dele
  if (b.pose === 'preparando') {
    const k = 0.5 + 0.5 * Math.sin(b.poseT * 18), r = (90 + k * 24) * g.s * 3;
    const gr = ctx.createRadialGradient(0, -40, 4, 0, -40, r);
    gr.addColorStop(0, 'rgba(150,255,140,0.55)'); gr.addColorStop(1, 'rgba(150,255,140,0)');
    ctx.fillStyle = gr; ctx.fillRect(-r, -40 - r, r * 2, r * 2);
  }
  ctx.drawImage(P.img, -P.ax * g.s, -P.ay * g.s, P.img.naturalWidth * g.s, P.img.naturalHeight * g.s);
  ctx.restore();
}

function drawSereia() {
  const b = boss;
  if (!b) return;
  if (b.kind === 'fantasma') { drawFantasma(); return; }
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
  for (const cu of curses) {          // onda verde varrendo a tela
    const u = cu.t / 1.0;
    ctx.save();
    if (ok(maldicaoImg)) {
      const w = W * (0.75 + 0.9 * u), h = w * maldicaoImg.naturalHeight / maldicaoImg.naturalWidth;
      const y = cu.y + 20 + u * (H - cu.y + h * 0.8);
      ctx.globalAlpha = Math.min(1, u / 0.12) * Math.min(1, (1 - u) / 0.3) * 0.95;
      ctx.translate(W / 2 + (cu.x - W / 2) * (1 - u), y);
      ctx.rotate(Math.sin(u * 7) * 0.05);
      ctx.drawImage(maldicaoImg, -w / 2, -h / 2, w, h);
    } else {
      ctx.globalAlpha = Math.max(0, 1 - u) * 0.9;
      ctx.lineCap = 'round';
      const r = 40 + u * Math.max(W, H) * 1.05;
      for (const [w, col] of [[34 * (1 - u) + 8, 'rgba(120,255,140,0.35)'], [14 * (1 - u) + 4, '#C8FFB8']]) {
        ctx.lineWidth = w; ctx.strokeStyle = col;
        ctx.beginPath(); ctx.arc(cu.x, cu.y, r, Math.PI * 0.12, Math.PI * 0.88); ctx.stroke();
      }
    }
    ctx.restore();
  }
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

// texto grande com contorno (fonte pirata New Rocker, carregada no game.js)
function bossText(text, x, y, size, col, stroke) {
  ctx.font = size + 'px "New Rocker", Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(5, size * 0.16);
  ctx.strokeStyle = stroke || '#2a1a24';
  ctx.strokeText(text, x, y);
  ctx.fillStyle = col || '#F6EBC8';
  ctx.fillText(text, x, y);
}

// letreiro: faixa de pergaminho com pontas em V que se abre, balança e fecha
const LETREIROS = {
  aviso:  { fill: '#3a2f55', fill2: '#2a2140', edge: '#1a1226', line: '#C9A0F0', title: '#E8D4FF', sub: '#C9A0F0', tail: '#241a38' },
  chefe:  { fill: '#E6D3A0', fill2: '#CFB67A', edge: '#2a1a10', line: '#8a5a2a', title: '#6B2A8A', sub: '#5a3a1a', tail: '#B99A5E' },
  pausa:  { fill: '#E6D3A0', fill2: '#CFB67A', edge: '#2a1a10', line: '#8a5a2a', title: '#5a2f12', sub: '#5a3a1a', tail: '#B99A5E' },
  fim:    { fill: '#E6D3A0', fill2: '#CFB67A', edge: '#2a1a10', line: '#8a5a2a', title: '#8a1c14', sub: '#5a3a1a', tail: '#B99A5E' },
  fantasma:{ fill: '#D5E6C6', fill2: '#A9C79C', edge: '#14221a', line: '#3f6a4a', title: '#1f5a34', sub: '#2f4a38', tail: '#86A98A' },
  vitoria:{ fill: '#F2C14E', fill2: '#D9962E', edge: '#2a1a10', line: '#7a4a14', title: '#5a2a08', sub: '#5a3a1a', tail: '#B8741E' }
};
function letreiro(title, sub, u, tema, wobble) {
  if (u <= 0 || u >= 1) return;
  const T = LETREIROS[tema] || LETREIROS.chefe;
  const openU = easeBack(u / 0.18);
  const closeU = u > 0.84 ? (1 - u) / 0.16 : 1;
  const size = Math.min(W * 0.095, 40);
  ctx.save();
  ctx.font = size + 'px "New Rocker", Georgia, serif';
  const tw = ctx.measureText(title).width;
  const w = Math.min(Math.max(tw + 110, 240), W - 16);
  const h = size * 1.55 + (sub ? size * 0.62 : 0) + 20;
  ctx.globalAlpha = closeU;
  ctx.translate(W / 2, H * 0.34);
  ctx.rotate(Math.sin(clock * (wobble ? 3 : 1.2)) * (wobble ? 0.018 : 0.006) - 0.012);
  ctx.scale(Math.max(0.01, openU), Math.max(0.01, openU) * closeU);
  const bw = w - 44, x0 = -bw / 2, y0 = -h / 2;
  // pontas em V, atrás
  for (const side of [-1, 1]) {
    const ox = side * bw / 2, ex = side * (w / 2);
    ctx.beginPath();
    ctx.moveTo(ox, y0 + 14); ctx.lineTo(ex, y0 + 14);
    ctx.lineTo(ex - side * 18, y0 + 14 + h / 2); ctx.lineTo(ex, y0 + 14 + h);
    ctx.lineTo(ox, y0 + 14 + h); ctx.closePath();
    ctx.fillStyle = T.tail; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = T.edge; ctx.lineJoin = 'round'; ctx.stroke();
  }
  // faixa principal
  const g = ctx.createLinearGradient(0, y0, 0, y0 + h);
  g.addColorStop(0, T.fill); g.addColorStop(1, T.fill2);
  ctx.fillStyle = g; ctx.strokeStyle = T.edge; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.rect(x0, y0, bw, h); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = T.line; ctx.lineWidth = 2; ctx.globalAlpha = closeU * 0.8;
  ctx.strokeRect(x0 + 7, y0 + 7, bw - 14, h - 14);
  ctx.globalAlpha = closeU;
  // texto
  const ty = sub ? -size * 0.28 : 0;
  ctx.font = size + 'px "New Rocker", Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillText(title, 2, ty + 3);
  ctx.fillStyle = T.title; ctx.fillText(title, 0, ty);
  if (sub) {
    ctx.font = size * 0.5 + 'px "New Rocker", Georgia, serif';
    ctx.fillStyle = T.sub; ctx.fillText(sub, 0, size * 0.78);
  }
  ctx.restore();
}

// barra de vida e avisos (por cima de tudo, menos o "fim de jogo")
function drawBossUI() {
  if (bossPending && !boss) {
    if (warnStart < 0) warnStart = clock;
    const wt = clock - warnStart;
    letreiro('Algo se aproxima...', 'o mar está agitado', Math.min(wt / 3.4, 0.8), 'aviso', true);   // fica aberto até a Sereia chegar
  } else warnStart = -1;

  if (curseFlash > 0) { ctx.fillStyle = 'rgba(120,255,150,' + (0.3 * curseFlash / 0.4) + ')'; ctx.fillRect(0, 0, W, H); }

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
  bossText(b.kind === 'fantasma' ? 'Capitão Fantasma' : 'Sereia Traiçoeira', W / 2, by + bh + 20, 16, '#F6EBC8');
  ctx.restore();

  // letreiros
  if (b.phase === 'entry' || b.t < 3.4) {
    if (b.kind === 'fantasma') letreiro('Capitão Fantasma', 'Cuidado com a maldição!', (b.t - 0.9) / 2.5, 'fantasma');
    else letreiro('Sereia Traiçoeira', 'Cuidado com a poção!', (b.t - 0.9) / 2.5, 'chefe');
  }
  if (b.phase === 'dying') letreiro(b.kind === 'fantasma' ? 'Capitão derrotado!' : 'Sereia derrotada!', '+' + BOSS_REWARD + ' de ouro  •  +' + BOSS_POINTS + ' pontos', (b.dyingT - 0.3) / 2.4, 'vitoria');

  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
