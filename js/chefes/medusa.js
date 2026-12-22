// ======================================================
//  MEDUSA (Capítulo 2, Ilha das Estátuas) — luta em terra (terra.js)
//  - fica de olhos fechados; os barris da ilha descem e cada um estourado tira 1 de vida dela
//  - de tempos em tempos os olhos brilham (aviso) e se abrem: o OLHAR PETRIFICA alguns barris
//  - barril de pedra: o 1º acerto quebra a casca (volta a ser madeira), o 2º estoura
//  - FASE 2 (metade da vida): olha mais vezes e petrifica mais barris
//  Artes: assets/images/chefes/medusa/ (as 3 poses têm a mesma moldura: encaixam uma na outra)
//  (carregue DEPOIS do terra.js e ANTES do game.js)
// ======================================================

// ---------- Ajustes ----------
const MEDUSA_HP = 26;                  // vida (cada barril estourado tira 1)
const MEDUSA_SPAWN = [1.45, 1.15];     // segundos entre barris (fase 1, fase 2)
const MEDUSA_MAX_TELA = 7;             // máximo de barris na tela
const MEDUSA_OLHAR = [6.5, 4.6];       // segundos entre um olhar e outro (fase 1, fase 2)
const MEDUSA_AVISO = 1.1;              // segundos de aviso antes de abrir os olhos
const MEDUSA_ABERTO = 1.0;             // segundos de olhos abertos
const MEDUSA_PETRIFICA = [2, 4];       // quantos barris viram pedra por olhar (fase 1, fase 2)
const MEDUSA_FASE2 = 0.5;              // fração da vida em que a fase 2 começa
const PEDRA_LENTA = 0.8;               // barril de pedra desce mais devagar (é preciso acertar 2 vezes)
const MED_BARRIL_H = 84;               // altura do barril na tela (igual aos barris da ilha)
const MED_ALTURA = 205;                // altura dela na tela, com as serpentes (o Jasper tem 175: ela fica do tamanho dele, só um pouco maior)
const MED_PE_Y = 0.615;                // onde ela pisa (fração da altura da arte do fundo)
const MED_OLHOS = [{ x: 0.398, y: 0.227 }, { x: 0.506, y: 0.223 }];   // olhos nas poses (fração da largura/altura)
const MED_FOGO = [{ x: 0.213, y: 0.505 }, { x: 0.795, y: 0.505 }];    // as duas tochas no fundo (fração da arte)

// ---------- Imagens (só baixam quando a ilha dela começa) ----------
const MED = {};
function medusaCarrega() {
  if (MED.parada) return;
  const cria = p => { const i = new Image(); i.src = 'assets/images/' + p; return i; };
  for (const k of ['parada', 'petrificando', 'dano']) MED[k] = cria('chefes/medusa/medusa-' + k + '.png');
  MED.pedra = cria('chefes/medusa/barril-pedra.png');
  MED.madeira = cria('inimigos/barris/barril-medusa.png');
  MED.fundo = cria('fundos/fundo-medusa-base.jpg');
}
const medOk = im => !!im && im.complete && im.naturalWidth > 0;

// ---------- Estado ----------
let medRaios = [];     // raios do olhar até os barris
let medClarao = 0;     // clarão na tela quando os olhos abrem
function medusaReset() { medRaios = []; medClarao = 0; }
function medusaInit(b) {
  medusaCarrega(); terraCarrega();
  b.pose = 'parado'; b.poseT = 0; b.fase2 = false; b.spawnIn = 0.6; b.olharIn = 4.2;
}

// ela fica de pé no piso do templo
function medusaGeom() {
  const F = terraFundoRet(), lado = terraLado(), deck = shipMetrics().deckY;
  // em pé: no piso do templo, atrás do Jasper; deitado: ao lado dele, no mesmo chão
  const topo = lado ? 82 : 122, pe = lado ? deck + 14 : Math.min(F.y + F.h * MED_PE_Y, deck - 62);
  const h = Math.max(110, Math.min(pe - topo, MED_ALTURA)), w = h * 408 / 640;
  return { w: w, h: h, x: W / 2 + lado * 0.8, y: pe - h * 0.62, pe: pe, bottom: pe };   // y = altura do peito (de onde saem os números)
}
function medusaOlho(k) { const g = medusaGeom(); return { x: g.x + (MED_OLHOS[k].x - 0.5) * g.w, y: g.pe - g.h + MED_OLHOS[k].y * g.h }; }

// ---------- lógica ----------
function medusaTick(dt) {
  medClarao = Math.max(0, medClarao - dt);
  for (const r of medRaios) r.t += dt;
  medRaios = medRaios.filter(r => r.t < 0.45);
  for (const e of enemies) if (e.kind === 'barrilmed' && e.petT < 1) e.petT = Math.min(1, e.petT + dt / 0.35);
}
function medusaBarril() {
  enemies.push({ x: 40 + Math.random() * (W - 80), y: BOSS_NASCE_Y, sym: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
    seed: Math.random() * 6.28, kind: 'barrilmed', born: 0, pedra: false, petT: 1, mira: 0 });
  sfx('inimigoAgua');
}
function medusaFight(b, dt) {
  if (!b.fase2 && b.hp <= b.max * MEDUSA_FASE2) {
    b.fase2 = true; b.olharIn = Math.min(b.olharIn, 1);
    floaters.push({ x: W / 2, y: Math.max(150, medusaGeom().pe - medusaGeom().h - 14), t: 0, text: 'Olhar mais forte!', col: '#FFE27A' });
  }
  const f = b.fase2 ? 1 : 0;
  if (b.pose === 'parado') {
    b.olharIn -= dt;
    if (b.olharIn <= 0) { b.pose = 'preparando'; b.poseT = 0; sfx('medusaAviso'); }
  } else {
    b.poseT += dt;
    if (b.pose === 'preparando' && b.poseT >= MEDUSA_AVISO) { b.pose = 'olhar'; b.poseT = 0; medusaPetrifica(MEDUSA_PETRIFICA[f]); }
    else if (b.pose === 'olhar' && b.poseT >= MEDUSA_ABERTO) { b.pose = 'parado'; b.olharIn = MEDUSA_OLHAR[f]; }
  }
  b.spawnIn -= dt;
  if (b.spawnIn <= 0) { b.spawnIn = MEDUSA_SPAWN[f]; if (enemies.length < MEDUSA_MAX_TELA) medusaBarril(); }
}
// os olhos se abrem: os barris mais perto dela viram pedra (os que já têm golpe a caminho escapam)
function medusaPetrifica(n) {
  medClarao = 0.35; shake = Math.max(shake, 0.2);
  const alvos = enemies.filter(e => e.kind === 'barrilmed' && !e.pedra && !e.doomed).sort((a, b) => a.y - b.y).slice(0, n);
  sfx('medusaOlhar');
  for (const e of alvos) { e.pedra = true; e.petT = 0; medRaios.push({ e: e, t: 0 }); }
  if (alvos.length) floaters.push({ x: W / 2, y: Math.max(150, medusaGeom().pe - medusaGeom().h - 14), t: 0, text: 'Virou pedra!', col: '#E6E1D2' });
}
// golpe chegou no barril (popEnemy do game.js). Devolve true se só quebrou a casca
function medusaAcerto(e) {
  if (!e.pedra) return false;
  e.pedra = false; e.petT = 1; e.mira = Math.max(0, e.mira - 1); e.doomed = e.mira >= 1;   // (2º golpe já a caminho: continua marcado)
  sfx('pedraQuebra');
  medusaCasca(e);
  return true;
}
// a casca de pedra se parte em cacos (pedaços da própria arte)
function medusaCasca(e) {
  if (!medOk(MED.pedra)) return;
  const bh = MED_BARRIL_H, bw = bh * MED.pedra.naturalWidth / MED.pedra.naturalHeight;
  for (let l = 0; l < 3; l++) for (let c = 0; c < 2; c++) {
    const x0 = -bw / 2 + c * bw / 2, y0 = -bh / 2 + l * bh / 3, x1 = x0 + bw / 2, y1 = y0 + bh / 3, j = () => (Math.random() - 0.5) * 12;
    const poly = [{ x: x0, y: y0 }, { x: (x0 + x1) / 2, y: y0 + j() }, { x: x1, y: y0 }, { x: x1 + j(), y: (y0 + y1) / 2 }, { x: x1, y: y1 }, { x: x0, y: y1 }];
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    debris.push({ x: e.x + cx, y: e.y + cy, vx: (c ? 1 : -1) * (70 + Math.random() * 120), vy: -60 - Math.random() * 170, rot: 0, vr: (Math.random() - 0.5) * 9,
      pts: poly.map(q => ({ x: q.x - cx, y: q.y - cy })), cx: cx, cy: cy, bw: bw, bh: bh, img: MED.pedra, life: 0.8, t: 0 });
  }
  medusaPoeira(e, 9);
}
function medusaPoeira(e, n) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, v = 50 + Math.random() * 130;
    debris.push({ x: e.x, y: e.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, g: 260, rot: 0, vr: 0, dw: 5 + Math.random() * 8, dh: 0, col: i % 2 ? 'rgba(200,196,184,0.85)' : 'rgba(150,146,138,0.85)', round: true, life: 0.55, t: 0 });
  }
}

// ---------- desenho ----------
function medusaDesenha() {
  const b = boss;
  if (b.phase === 'entry' && b.t < 1.0) return;
  const g = medusaGeom();
  let alpha = 1, x = g.x;
  if (b.phase === 'entry') alpha = bossEase((b.t - 1.0) / 0.9);
  const fim = b.phase === 'dying' || b.phase === 'out' ? (b.phase === 'out' ? 2.6 + b.outT : b.dyingT) : 0;
  let pose = b.pose === 'olhar' ? 'petrificando' : 'parada';
  if (fim || (b.hurt > 0 && b.pose !== 'olhar')) pose = 'dano';
  if (fim) alpha = Math.max(0, 1 - Math.max(0, fim - 1.4) / 1.2);
  if (b.pose === 'preparando') x += Math.sin(clock * 45) * 1.5;      // treme: aviso
  if (b.hurt > 0) x += Math.sin(clock * 80) * 4 * Math.min(1, b.hurt / 0.25);
  const im = medOk(MED[pose]) ? MED[pose] : MED.parada;
  if (!medOk(im)) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  terraSombra(g.x + g.w * 0.02, g.pe - 4, g.w * 0.34, 0.7);
  const resp = 1 + Math.sin(b.t * 2.2) * 0.008;                      // respira (os pés ficam no chão)
  ctx.translate(x, g.pe); ctx.scale(1, resp);
  ctx.drawImage(im, -g.w / 2, -g.h, g.w, g.h);
  if (fim) {                                                        // vencida pelo próprio reflexo: vira pedra e se desfaz
    ctx.globalAlpha = alpha * Math.min(1, fim / 1.1);
    ctx.drawImage(medusaCinza(), -g.w / 2, -g.h, g.w, g.h);
    if (fim > 1.4 && Math.random() < 0.6) debris.push({ x: g.x + (Math.random() - 0.5) * g.w * 0.6, y: g.pe - Math.random() * g.h, vx: (Math.random() - 0.5) * 50, vy: -20, g: 200, rot: 0, vr: 0, dw: 4 + Math.random() * 6, dh: 0, col: 'rgba(190,186,176,0.85)', round: true, life: 0.8, t: 0 });
  }
  ctx.restore();
  if (b.phase === 'fight' && b.pose !== 'parado') medusaBrilho(b);
}
let medCinzaCv = null;
function medusaCinza() {   // a pose de dano em pedra (feita uma vez só)
  if (medCinzaCv) return medCinzaCv;
  if (!medOk(MED.dano)) return MED.parada;
  const c = document.createElement('canvas'), q = c.getContext('2d'); c.width = MED.dano.naturalWidth; c.height = MED.dano.naturalHeight;
  q.drawImage(MED.dano, 0, 0);
  const D = q.getImageData(0, 0, c.width, c.height), d = D.data;
  for (let i = 0; i < d.length; i += 4) { const l = Math.min(255, (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) * 1.15 + 26); d[i] = l; d[i + 1] = l * 0.98; d[i + 2] = l * 0.93; }
  q.putImageData(D, 0, 0);
  return medCinzaCv = c;
}
// olhos: brilho crescendo no aviso, forte com eles abertos
function medusaBrilho(b) {
  const f = b.pose === 'preparando' ? Math.min(1, b.poseT / MEDUSA_AVISO) * (0.75 + 0.25 * Math.sin(b.poseT * 22)) : 1 - 0.4 * b.poseT / MEDUSA_ABERTO;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 2; k++) {
    const p = medusaOlho(k), r = medusaGeom().w * (0.06 + 0.08 * f), g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
    g.addColorStop(0, 'rgba(255,236,150,' + 0.7 * f + ')'); g.addColorStop(1, 'rgba(255,190,40,0)');
    ctx.fillStyle = g; ctx.fillRect(p.x - r, p.y - r, r * 2, r * 2);
  }
  ctx.restore();
}
// raios do olhar e clarão (por cima dos barris)
function medusaFX() {
  if (medClarao > 0) { ctx.fillStyle = 'rgba(255,232,150,' + 0.2 * medClarao / 0.35 + ')'; ctx.fillRect(0, 0, W, H); }
  if (!boss || boss.kind !== 'medusa') return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (const r of medRaios) {
    const a = 1 - r.t / 0.45;
    for (let k = 0; k < 2; k++) {
      const p = medusaOlho(k);
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(r.e.x, r.e.y);
      ctx.strokeStyle = 'rgba(255,200,60,' + 0.4 * a + ')'; ctx.lineWidth = 11; ctx.stroke();
      ctx.strokeStyle = 'rgba(255,250,210,' + 0.9 * a + ')'; ctx.lineWidth = 3; ctx.stroke();
    }
  }
  ctx.restore();
}
function drawBarrilMed(e) {
  const sc = easeBack(Math.max(0, e.born) / 0.3);
  if (sc <= 0.01) return;
  const madeira = medOk(MED.madeira) ? MED.madeira : barrelImg, h = MED_BARRIL_H;
  const treme = e.pedra && e.petT < 1 ? Math.sin(clock * 70) * 3 : 0;
  ctx.save();
  ctx.translate(e.x + treme, e.y); ctx.scale(sc, sc);
  ctx.rotate(Math.sin(clock * 3 + e.seed) * (e.pedra ? 0.03 : 0.08));   // de pedra quase não balança
  const poe = im => { const w = h * im.naturalWidth / im.naturalHeight; ctx.drawImage(im, -w / 2, -h / 2, w, h); };
  if (!e.pedra || e.petT < 1) poe(madeira);
  if (e.pedra && medOk(MED.pedra)) { ctx.save(); ctx.globalAlpha *= e.petT; poe(MED.pedra); ctx.restore(); }
  drawSymbolTile(e.sym, 0, 4, 42);
  ctx.restore();
}

CHEFES_NOVOS.medusa = {
  nome: 'Medusa', aviso: 'Não olhe nos olhos dela!', vencido: 'Medusa derrotada!', tema: 'pedra', som: 'medusaEntra',
  hp: MEDUSA_HP, terra: true, carrega: medusaCarrega, reset: medusaReset, init: medusaInit, geom: medusaGeom, tick: medusaTick, fight: medusaFight,
  desenha: medusaDesenha, fx: medusaFX, fundoOk: () => medOk(MED.fundo), fundo: (t, e) => terraFundo(MED.fundo, MED_FOGO, t, e)
};

// ---------- Traduções ----------
const MED_TR = {
  en: { 'Não olhe nos olhos dela!': "Don't look into her eyes!", 'Medusa derrotada!': 'Medusa defeated!', 'Virou pedra!': 'Turned to stone!', 'Olhar mais forte!': 'Stronger gaze!' },
  es: { 'Não olhe nos olhos dela!': '¡No la mires a los ojos!', 'Medusa derrotada!': '¡Medusa derrotada!', 'Virou pedra!': '¡Se volvió piedra!', 'Olhar mais forte!': '¡Mirada más fuerte!' },
  it: { 'Não olhe nos olhos dela!': 'Non guardarla negli occhi!', 'Medusa derrotada!': 'Medusa sconfitta!', 'Virou pedra!': 'Diventato pietra!', 'Olhar mais forte!': 'Sguardo più forte!' },
  fr: { 'Não olhe nos olhos dela!': 'Ne la regarde pas dans les yeux !', 'Medusa derrotada!': 'Méduse vaincue !', 'Virou pedra!': 'Changé en pierre !', 'Olhar mais forte!': 'Regard plus puissant !' },
  ja: { 'Não olhe nos olhos dela!': '彼女の目を見るな！', 'Medusa derrotada!': 'メデューサを倒した！', 'Virou pedra!': '石になった！', 'Olhar mais forte!': '視線が強まった！' }
};
for (const l in MED_TR) if (typeof TRADUCOES !== 'undefined' && TRADUCOES[l]) Object.assign(TRADUCOES[l], MED_TR[l]);
