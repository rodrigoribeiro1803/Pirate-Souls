// ======================================================
//  BRUXA VODU DOS SETE MARES
//  - flutua no alto (à direita) costurando um BONECO VODU com a cara do capitão (à esquerda, preso por uma linha verde)
//  - os inimigos são bonequinhos de palha ('vodu'): estourar cada um tira 1 de vida dela
//  - cada bonequinho que PASSA não tira vida na hora: ele espeta um ALFINETE no boneco
//      com 3 alfinetes, o capitão sente a dor (perde 1 vida) e os alfinetes caem
//  - o boneco tem um símbolo no peito: desenhe esse símbolo para ARRANCAR os alfinetes
//      (cada alfinete arrancado tira BRUXA_ARRANCA de vida dela, e o símbolo do boneco muda)
//  - FASE 2 (metade da vida): ela costura mais rápido (mais bonequinhos)
//  Um boneco por capitão: assets/images/chefes/bruxa/boneco-<capitão>.png (hoje só existe o 'capitao').
//  Sem as imagens, tudo é desenhado no código (provisório).
//  (carregue DEPOIS do chefes.js e ANTES do game.js)
// ======================================================

// ---------- Ajustes ----------
const BRUXA_HP = 28;                  // vida (cada bonequinho estourado tira 1)
const BRUXA_SPAWN = [1.7, 1.2];       // segundos entre bonequinhos (fase 1, fase 2)
const BRUXA_MAX_TELA = 7;             // máximo de bonequinhos na tela
const BRUXA_ALFINETES = 3;            // alfinetes para o capitão levar dano
const BRUXA_ARRANCA = 2;              // dano na bruxa por alfinete arrancado
const BRUXA_FASE2 = 0.5;              // fração da vida em que ela acelera
const VODU_W = 96;                    // largura do bonequinho na tela
const VODU_TILE = 30;                 // tamanho do símbolo no rosto do bonequinho
const VODU_ROSTO = { x: 0, y: -0.226 };            // centro do rosto (fração da largura/altura, a partir do meio): ajuste se trocar a imagem
const BONECO_PEITO = { x: 0.075, y: 0.06 };           // centro do remendo no peito do boneco (idem)
const BONECO_TILE = 0.32;                         // símbolo do peito (fração da largura do boneco)
// onde os alfinetes entram no boneco (fração da largura/altura) e a inclinação
const BONECO_FUROS = [{ x: -0.16, y: -0.3, a: -0.7 }, { x: 0.38, y: 0.1, a: 0.9 }, { x: -0.12, y: 0.33, a: -1.1 }];
const BRUXA_POSES = { costurando: 'bruxa-costurando.png', feitico: 'bruxa-feitico.png', dano: 'bruxa-dano.png' };
// boneco de cada capitão (quando houver mais capitães, é só pôr outra linha: id do capitão -> arquivo)
const BRUXA_BONECOS = { capitao: 'boneco-capitao.png' };
const bruxaCapitao = () => 'capitao';   // quando houver escolha de capitão, devolva aqui o id do capitão escolhido

// ---------- Imagens ----------
function bruImg(n) { const i = new Image(); i.src = 'assets/images/chefes/bruxa/' + n; return i; }
const BRU = { bonecos: {} };
for (const [k, arq] of Object.entries(BRUXA_POSES)) BRU[k] = bruImg(arq);
for (const [k, arq] of Object.entries(BRUXA_BONECOS)) BRU.bonecos[k] = bruImg(arq);
BRU.vodu = bruImg('vodu.png');
BRU.alfinete = bruImg('alfinete.png');
const xOk = im => im && im.complete && im.naturalWidth > 0;

// ---------- Estado ----------
let bruxaVoando = [];     // alfinetes indo do bonequinho até o boneco
let bruxaCaindo = [];     // alfinetes arrancados / caindo do boneco
let bruxaTreme = 0;       // boneco tremendo (levou alfinete)
let bruxaBrilho = 0;      // brilho quando arranca

function bruxaReset() { bruxaVoando = []; bruxaCaindo = []; bruxaTreme = 0; bruxaBrilho = 0; }
function bruxaInit(b) {
  b.alfinetes = 0; b.fase2 = false; b.spawnIn = 1.2; b.pose = 'parado'; b.poseT = 0;
  b.bonecoSym = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
}

// posição da bruxa: flutua no alto, à direita
function bruxaGeom() {
  const b = boss, im = BRU.costurando;
  const prop = xOk(im) ? im.naturalHeight / im.naturalWidth : 1.3;
  const w = Math.min(W * 0.5, 210), h = w * prop;
  const t = (b && b.t) || 0;
  const x = W * 0.64 + Math.sin(t * 0.6) * Math.min(W * 0.07, 28);
  const y = 118 + h / 2 + Math.sin(t * 1.4) * 6;
  return { w: w, h: h, x: x, y: y, bottom: y + h / 2 };
}
// posição do boneco vodu: à esquerda, na altura da bruxa
function bonecoGeom() {
  const im = BRU.bonecos[bruxaCapitao()];
  const h = Math.min(H * 0.19, 140);
  const w = xOk(im) ? h * im.naturalWidth / im.naturalHeight : h * 0.72;
  const g = bruxaGeom();
  return { w: w, h: h, x: 18 + w / 2 + 6, y: Math.max(130 + h / 2, g.y - g.h * 0.05) + Math.sin(clock * 1.7) * 4 };
}

// ---------- lógica ----------
function bruxaTick(dt) {
  bruxaTreme = Math.max(0, bruxaTreme - dt);
  bruxaBrilho = Math.max(0, bruxaBrilho - dt);
  for (const p of bruxaVoando) p.t += dt;
  for (const p of bruxaVoando) if (!p.chegou && p.t >= p.dur) { p.chegou = true; bruxaAlfineteChegou(); }
  bruxaVoando = bruxaVoando.filter(p => !p.chegou);
  for (const p of bruxaCaindo) { p.t += dt; p.vy += 900 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt; }
  bruxaCaindo = bruxaCaindo.filter(p => p.t < 1.2);
  if (!boss || boss.kind !== 'bruxa') { bruxaVoando = []; }
}

function novoVodu(x, y) {
  return { x: Math.min(W - 40, Math.max(40, x)), y: y, sym: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)], seed: Math.random() * 6.28, kind: 'vodu', born: 0 };
}
function bruxaSolta(g) { enemies.push(novoVodu(40 + Math.random() * (W - 80), g.bottom - 10)); }

function bruxaFight(b, dt) {
  if (!b.fase2 && b.hp <= b.max * BRUXA_FASE2) {
    b.fase2 = true;
    floaters.push({ x: W / 2, y: H * 0.36, t: 0, text: 'Feitiço mais forte!', col: '#9CFF8A' });
  }
  if (b.poseT > 0) { b.poseT -= dt; if (b.poseT <= 0) b.pose = 'parado'; }
  b.spawnIn -= dt;
  if (b.spawnIn <= 0) {
    b.spawnIn = b.fase2 ? BRUXA_SPAWN[1] : BRUXA_SPAWN[0];
    if (enemies.length < BRUXA_MAX_TELA) spawnBossMinion();
  }
}

// um bonequinho passou (game.js chama quando ele chega ao navio): manda um alfinete para o boneco
function bruxaEspeta(e) {
  const b = boss;
  if (!b || b.kind !== 'bruxa' || b.phase !== 'fight') return false;
  const B = bonecoGeom();
  const furo = BONECO_FUROS[Math.min(b.alfinetes + bruxaVoando.length, BONECO_FUROS.length - 1)];
  bruxaVoando.push({ x0: e.x, y0: e.y, x1: B.x + furo.x * B.w, y1: B.y + furo.y * B.h, t: 0, dur: 0.45, a: furo.a });
  b.pose = 'feitico'; b.poseT = 0.8;
  shellBurst(e);
  sfx('bruxaRisada');
  return true;
}
function bruxaAlfineteChegou() {
  const b = boss;
  if (!b || b.kind !== 'bruxa' || b.phase !== 'fight') return;
  b.alfinetes++;
  bruxaTreme = 0.35;
  sfx('bruxaAlfinete');
  const B = bonecoGeom();
  if (b.alfinetes >= BRUXA_ALFINETES) {           // 3 alfinetes: o capitão sente a dor
    lives--; shake = 0.4; capReact('dano', 0.7); sfx('vida');
    floaters.push({ x: B.x + 20, y: B.y + B.h * 0.85, t: 0, text: 'Ai!', col: '#FF6B5A' });
    bruxaSoltaAlfinetes(b, false);
  }
}
// os alfinetes saem do boneco (arrancados pelo jogador ou depois de doer)
function bruxaSoltaAlfinetes(b, arrancou) {
  const B = bonecoGeom();
  for (let i = 0; i < b.alfinetes; i++) {
    const f = BONECO_FUROS[Math.min(i, BONECO_FUROS.length - 1)];
    bruxaCaindo.push({ x: B.x + f.x * B.w, y: B.y + f.y * B.h, vx: (f.x < 0 ? -1 : 1) * (60 + Math.random() * 90), vy: arrancou ? -260 - Math.random() * 120 : -80, a: f.a, va: (Math.random() - 0.5) * 14, t: 0 });
  }
  b.alfinetes = 0;
  const op = SYMBOLS.filter(s => s !== b.bonecoSym);                // símbolo novo no peito
  b.bonecoSym = op[Math.floor(Math.random() * op.length)];
}

// o jogador desenhou um símbolo (game.js chama no hit): se é o do boneco, arranca os alfinetes
function bruxaHit(sym) {
  const b = boss;
  if (!b || b.kind !== 'bruxa' || b.phase !== 'fight' || sym !== b.bonecoSym || b.alfinetes <= 0) return;
  const n = b.alfinetes, B = bonecoGeom();
  bruxaSoltaAlfinetes(b, true);
  bruxaBrilho = 0.6;
  sfx('bruxaArranca');
  floaters.push({ x: Math.max(70, B.x + 20), y: B.y + B.h * 0.85, t: 0, text: 'Arrancou!', col: '#9CFF8A' });
  for (let i = 0; i < 14; i++) {
    const a = Math.random() * Math.PI * 2, v = 60 + Math.random() * 140;
    debris.push({ x: B.x, y: B.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, rot: 0, vr: 0, dw: 3 + Math.random() * 5, dh: 0, col: Math.random() < 0.5 ? '#9CFF8A' : '#F4F0C0', round: true, life: 0.6, t: 0 });
  }
  bossDamage(n * BRUXA_ARRANCA);
}

function voduBurst(t) {
  for (let i = 0; i < 12; i++) {
    const a = Math.random() * Math.PI * 2, v = 90 + Math.random() * 180;
    debris.push({ x: t.x, y: t.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 90, rot: 0, vr: 0,
      dw: 3 + Math.random() * 6, dh: 0, col: ['#D9B46A', '#B8904A', '#9CFF8A'][i % 3], round: true, life: 0.6, t: 0 });
  }
}

// ---------- desenho ----------
const BRU_BORDA = '#160d14';
// bruxa provisória (enquanto não existem as imagens): magra, vestido de velas remendadas, chapéu de pirata, olhos verdes
function bruxaProvisoria(g, pose) {
  const w = g.w, h = g.h;
  ctx.save();
  ctx.lineWidth = 3; ctx.strokeStyle = BRU_BORDA; ctx.lineJoin = 'round';
  // fumaça verde embaixo (ela flutua)
  ctx.fillStyle = 'rgba(120,230,110,0.35)';
  ctx.beginPath(); ctx.ellipse(Math.sin(clock * 3) * 6, h * 0.42, w * 0.26, h * 0.07, 0, 0, Math.PI * 2); ctx.fill();
  // vestido rasgado (roxo e verde)
  ctx.fillStyle = '#4a2a5a';
  ctx.beginPath(); ctx.moveTo(-w * 0.12, -h * 0.12); ctx.lineTo(w * 0.12, -h * 0.12);
  ctx.lineTo(w * 0.3, h * 0.36);
  for (let i = 0; i <= 6; i++) ctx.lineTo(w * 0.3 - i * w * 0.1, h * (i % 2 ? 0.3 : 0.38) + Math.sin(clock * 4 + i) * 3);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#2f5a3a';
  ctx.beginPath(); ctx.moveTo(-w * 0.05, -h * 0.05); ctx.lineTo(w * 0.08, -h * 0.05); ctx.lineTo(w * 0.14, h * 0.3); ctx.lineTo(-w * 0.1, h * 0.3); ctx.closePath(); ctx.fill(); ctx.stroke();
  // colares de contas
  ctx.fillStyle = '#E8D9B0';
  for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.arc(-w * 0.1 + i * w * 0.033, -h * 0.09 + Math.sin(i / 6 * Math.PI) * h * 0.05, 3, 0, Math.PI * 2); ctx.fill(); }
  // braços
  ctx.strokeStyle = '#3e5a5a'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  const alto = pose === 'feitico';
  for (const sd of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(sd * w * 0.11, -h * 0.1);
    if (alto) ctx.lineTo(sd * w * 0.32, -h * 0.4);
    else if (pose === 'dano') ctx.lineTo(sd * w * 0.34, -h * 0.15);
    else ctx.lineTo(sd * w * 0.08, h * 0.05);
    ctx.stroke();
  }
  ctx.lineCap = 'butt';
  // agulha com linha verde (costurando) ou alfinete erguido (feitiço)
  ctx.strokeStyle = '#D8D8E0'; ctx.lineWidth = 2.5;
  ctx.beginPath();
  if (alto) { ctx.moveTo(w * 0.32, -h * 0.4); ctx.lineTo(w * 0.4, -h * 0.58); }
  else { const k = Math.sin(clock * 6) * w * 0.04; ctx.moveTo(w * 0.04 + k, h * 0.0); ctx.lineTo(w * 0.18 + k, -h * 0.1); }
  ctx.stroke();
  // cabeça
  ctx.strokeStyle = BRU_BORDA; ctx.lineWidth = 3;
  ctx.fillStyle = '#4e6e6a';
  ctx.beginPath(); ctx.ellipse(0, -h * 0.25, w * 0.13, h * 0.11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  // dreads com conchas
  ctx.strokeStyle = '#1c1a1a'; ctx.lineWidth = 4;
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(sd * w * (0.08 + i * 0.03), -h * 0.3);
    ctx.quadraticCurveTo(sd * w * (0.2 + i * 0.03), -h * 0.15, sd * w * (0.15 + i * 0.04), -h * (0.02 - i * 0.03) + Math.sin(clock * 2 + i) * 3);
    ctx.stroke();
  }
  // olhos verdes e sorriso com dente de ouro
  for (const sd of [-1, 1]) {
    ctx.fillStyle = pose === 'dano' ? '#FFFFFF' : '#9CFF8A';
    ctx.beginPath(); ctx.ellipse(sd * w * 0.05, -h * 0.27, w * 0.03, h * 0.018, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = BRU_BORDA; ctx.lineWidth = 2.5;
  ctx.beginPath();
  if (pose === 'dano') ctx.arc(0, -h * 0.19, w * 0.03, 0, Math.PI * 2);
  else ctx.arc(0, -h * 0.23, w * 0.07, 0.2, Math.PI - 0.2);
  ctx.stroke();
  if (pose !== 'dano') { ctx.fillStyle = '#F2C14E'; ctx.fillRect(w * 0.015, -h * 0.185, 4, 4); }
  // chapéu de pirata com penas
  ctx.save(); ctx.translate(0, -h * 0.36); ctx.rotate(pose === 'dano' ? -0.3 : -0.06);
  ctx.fillStyle = '#1e1622'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-w * 0.24, 0); ctx.quadraticCurveTo(0, -h * 0.16, w * 0.24, 0); ctx.quadraticCurveTo(0, h * 0.05, -w * 0.24, 0); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#E8E0D0'; ctx.beginPath(); ctx.arc(0, -h * 0.045, w * 0.03, 0, Math.PI * 2); ctx.fill();   // caveirinha
  ctx.strokeStyle = '#2a2a3a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(w * 0.14, -h * 0.05); ctx.quadraticCurveTo(w * 0.24, -h * 0.16, w * 0.3, -h * 0.13); ctx.stroke();
  ctx.restore();
  ctx.restore();
}

function drawBruxa() {
  const b = boss;
  if (b.phase === 'entry' && b.t < 1.0) return;
  const g = bruxaGeom();
  let x = g.x, y = g.y, alpha = 1;
  if (b.phase === 'entry') { const u = bossEase((b.t - 1.0) / 1.2); alpha = u; y -= (1 - u) * 60; }
  if (b.phase === 'dying' || b.phase === 'out') {      // se desfaz em fumaça verde, subindo
    const d = b.phase === 'out' ? 2.6 + b.outT : b.dyingT;
    y -= d * d * 16; alpha = Math.max(0, 1 - d / 2.6);
    if (Math.random() < 0.35) debris.push({ x: x + (Math.random() - 0.5) * g.w * 0.6, y: y, vx: (Math.random() - 0.5) * 60, vy: -60 - Math.random() * 60, rot: 0, vr: 0,
      dw: 4 + Math.random() * 5, dh: 0, col: '#9CFF8A', round: true, life: 0.8, t: 0 });
  }
  let pose = b.phase === 'fight' && b.pose === 'feitico' ? 'feitico' : 'costurando';
  if (b.hurt > 0 && b.phase === 'fight') pose = 'dano';
  if (b.hurt > 0) x += Math.sin(clock * 80) * 4 * Math.min(1, b.hurt / 0.25);
  // linha verde da agulha até o boneco
  if (b.phase === 'fight' || b.phase === 'entry') desenhaLinhaVodu(x - g.w * 0.4, y - g.h * 0.2, alpha);   // sai da mão da agulha (ajuste se trocar a imagem)
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  const r = g.w * 0.85;
  const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
  gr.addColorStop(0, 'rgba(140,255,120,' + (pose === 'feitico' ? 0.3 : 0.16) + ')'); gr.addColorStop(1, 'rgba(140,255,120,0)');
  ctx.fillStyle = gr; ctx.fillRect(-r, -r, r * 2, r * 2);
  const pulse = 1 + (b.hurt > 0 ? 0.05 * (b.hurt / 0.25) : 0);
  ctx.scale(pulse, pulse);
  const im = xOk(BRU[pose]) ? BRU[pose] : xOk(BRU.costurando) ? BRU.costurando : null;
  if (im) ctx.drawImage(im, -g.w / 2, -g.h / 2, g.w, g.h);
  else bruxaProvisoria(g, pose);
  ctx.restore();
}

function desenhaLinhaVodu(x0, y0, alpha) {
  const B = bonecoGeom(), x1 = B.x + B.w * 0.3, y1 = B.y - B.h * 0.1;
  ctx.save();
  ctx.globalAlpha = alpha * 0.85;
  ctx.strokeStyle = '#7CFF6A'; ctx.lineWidth = 2; ctx.setLineDash([7, 5]); ctx.lineDashOffset = -clock * 30;
  ctx.shadowColor = '#7CFF6A'; ctx.shadowBlur = 8;
  ctx.beginPath(); ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + 40 + Math.sin(clock * 1.5) * 10, x1, y1);
  ctx.stroke();
  ctx.restore();
}

// alfinete (imagem ou provisório) apontando para baixo-esquerda girado por 'a'
function desenhaAlfinete(x, y, a, tam) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(a);
  const im = BRU.alfinete;
  if (xOk(im)) {                                   // alfinete.png em pé: cabeça em cima, ponta embaixo no meio (a ponta fica no ponto x, y)
    const s = tam * 1.15 / im.naturalHeight;
    ctx.drawImage(im, -im.naturalWidth * s / 2, -im.naturalHeight * s, im.naturalWidth * s, im.naturalHeight * s);
  } else {
    ctx.strokeStyle = '#E8E8F0'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -tam * 0.8); ctx.stroke();
    ctx.fillStyle = '#D8302A'; ctx.strokeStyle = BRU_BORDA; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, -tam * 0.85, tam * 0.16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.arc(-tam * 0.05, -tam * 0.9, tam * 0.05, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

// boneco provisório: saquinho de juta com chapéu de pirata, olhos de botão e remendo no peito
function bonecoProvisorio(w, h) {
  ctx.save();
  ctx.strokeStyle = BRU_BORDA; ctx.lineWidth = 2.5; ctx.lineJoin = 'round';
  ctx.fillStyle = '#C9A46A';
  ctx.beginPath(); ctx.ellipse(-w * 0.36, h * 0.02, w * 0.16, h * 0.08, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();   // braços
  ctx.beginPath(); ctx.ellipse(w * 0.36, h * 0.02, w * 0.16, h * 0.08, 0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(-w * 0.14, h * 0.42, w * 0.11, h * 0.09, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();       // pernas
  ctx.beginPath(); ctx.ellipse(w * 0.14, h * 0.42, w * 0.11, h * 0.09, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#8A2A22';                                                                                         // casaco vermelho
  ctx.beginPath(); ctx.ellipse(0, h * 0.14, w * 0.33, h * 0.26, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#C9A46A';                                                                                         // cabeça
  ctx.beginPath(); ctx.arc(0, -h * 0.22, w * 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#5a3a1e';                                                                                         // barba
  ctx.beginPath(); ctx.ellipse(0, -h * 0.1, w * 0.2, h * 0.07, 0, 0, Math.PI); ctx.fill();
  for (const sd of [-1, 1]) {                                                                                        // olhos de botão
    ctx.fillStyle = '#1a1a1a'; ctx.beginPath(); ctx.arc(sd * w * 0.11, -h * 0.25, w * 0.06, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#C9A46A'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(sd * w * 0.11 - 3, -h * 0.25 - 3); ctx.lineTo(sd * w * 0.11 + 3, -h * 0.25 + 3); ctx.stroke();
  }
  ctx.strokeStyle = BRU_BORDA; ctx.lineWidth = 1.5;                                                                  // boca costurada
  ctx.beginPath(); ctx.moveTo(-w * 0.1, -h * 0.15); ctx.lineTo(w * 0.1, -h * 0.15); ctx.stroke();
  for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * w * 0.045, -h * 0.17); ctx.lineTo(i * w * 0.045, -h * 0.13); ctx.stroke(); }
  ctx.fillStyle = '#1e1622'; ctx.lineWidth = 2.5;                                                                     // chapéu de pirata
  ctx.beginPath(); ctx.moveTo(-w * 0.42, -h * 0.36); ctx.quadraticCurveTo(0, -h * 0.62, w * 0.42, -h * 0.36); ctx.quadraticCurveTo(0, -h * 0.3, -w * 0.42, -h * 0.36); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#EAD9B0';                                                                                         // remendo do peito
  ctx.beginPath(); ctx.arc(BONECO_PEITO.x * w, BONECO_PEITO.y * h, w * 0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.restore();
}

// boneco vodu com os alfinetes e o símbolo do peito (desenhado por cima dos inimigos: drawBruxaFX)
function drawBoneco() {
  const b = boss;
  if (!b || b.kind !== 'bruxa' || b.phase === 'out') return;
  const B = bonecoGeom();
  let alpha = 1;
  if (b.phase === 'entry') alpha = Math.max(0, Math.min(1, (b.t - 1.4) / 0.8));
  if (b.phase === 'dying') alpha = Math.max(0, 1 - b.dyingT / 1.2);
  if (alpha <= 0) return;
  const tr = bruxaTreme > 0 ? Math.sin(clock * 70) * 4 * (bruxaTreme / 0.35) : 0;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(B.x + tr, B.y);
  ctx.rotate(Math.sin(clock * 1.3) * 0.05);
  // brilho: verde quando tem alfinete (desenhe o símbolo!), dourado quando arranca
  const perigo = b.alfinetes / BRUXA_ALFINETES;
  const r = B.h * 0.75;
  const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
  const cor = bruxaBrilho > 0 ? '255,235,140' : '140,255,120';
  gr.addColorStop(0, 'rgba(' + cor + ',' + (bruxaBrilho > 0 ? 0.6 * bruxaBrilho / 0.6 : 0.12 + perigo * 0.25 * (0.7 + 0.3 * Math.sin(clock * 8))) + ')');
  gr.addColorStop(1, 'rgba(' + cor + ',0)');
  ctx.fillStyle = gr; ctx.fillRect(-r, -r, r * 2, r * 2);
  const im = BRU.bonecos[bruxaCapitao()];
  if (xOk(im)) ctx.drawImage(im, -B.w / 2, -B.h / 2, B.w, B.h);
  else bonecoProvisorio(B.w, B.h);
  // símbolo do peito (pulsa quando dá para arrancar)
  const tem = b.alfinetes > 0 && b.phase === 'fight';
  const ts = B.w * BONECO_TILE * (tem ? 1 + 0.08 * Math.sin(clock * 9) : 1);
  ctx.globalAlpha = alpha * (tem ? 1 : 0.55);
  drawSymbolTile(b.bonecoSym, BONECO_PEITO.x * B.w, BONECO_PEITO.y * B.h, ts);
  ctx.globalAlpha = alpha;
  // alfinetes espetados
  for (let i = 0; i < b.alfinetes; i++) {
    const f = BONECO_FUROS[Math.min(i, BONECO_FUROS.length - 1)];
    desenhaAlfinete(f.x * B.w, f.y * B.h, f.a, B.h * 0.3);
  }
  ctx.restore();
  // contador de alfinetes embaixo do boneco (3 bolinhas)
  ctx.save();
  ctx.globalAlpha = alpha;
  for (let i = 0; i < BRUXA_ALFINETES; i++) {
    const cx = B.x + (i - (BRUXA_ALFINETES - 1) / 2) * 15, cy = B.y + B.h / 2 + 12;
    ctx.fillStyle = i < b.alfinetes ? '#E0302A' : 'rgba(255,255,255,0.22)';
    ctx.strokeStyle = BRU_BORDA; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}

// bonequinho de palha com o símbolo no rosto
function drawVodu(e) {
  const sc = e.born !== undefined ? easeBack(Math.max(0, e.born) / 0.3) : 1;
  if (sc <= 0.01) return;
  const w = VODU_W, im = BRU.vodu;
  const h = xOk(im) ? w * im.naturalHeight / im.naturalWidth : w * 1.25;
  const balanco = Math.sin(clock * 2.6 + e.seed);
  ctx.save();
  ctx.translate(e.x + balanco * 6, e.y);
  const r = w * 0.7;
  const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
  gr.addColorStop(0, 'rgba(140,255,120,0.28)'); gr.addColorStop(1, 'rgba(140,255,120,0)');
  ctx.fillStyle = gr; ctx.fillRect(-r, -r, r * 2, r * 2);
  ctx.scale(sc, sc);
  ctx.rotate(balanco * 0.12);
  const cx = VODU_ROSTO.x * w, cy = VODU_ROSTO.y * h;
  if (xOk(im)) ctx.drawImage(im, -w / 2, -h / 2, w, h);
  else {
    ctx.strokeStyle = BRU_BORDA; ctx.lineWidth = 2.5; ctx.lineJoin = 'round';
    ctx.fillStyle = '#D9B46A';
    ctx.beginPath(); ctx.moveTo(-w * 0.2, h * 0.02); ctx.lineTo(w * 0.2, h * 0.02); ctx.lineTo(w * 0.26, h * 0.4); ctx.lineTo(-w * 0.26, h * 0.4); ctx.closePath(); ctx.fill(); ctx.stroke();   // corpo de palha
    ctx.strokeStyle = '#B8904A'; ctx.lineWidth = 1.5;
    for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * w * 0.07, h * 0.06); ctx.lineTo(i * w * 0.09, h * 0.38); ctx.stroke(); }
    ctx.strokeStyle = '#5BD84A'; ctx.lineWidth = 3;                                                                                      // amarração verde
    ctx.beginPath(); ctx.moveTo(-w * 0.21, h * 0.12); ctx.lineTo(w * 0.21, h * 0.12); ctx.stroke();
    ctx.strokeStyle = BRU_BORDA; ctx.lineWidth = 2.5; ctx.fillStyle = '#D9B46A';
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * w * 0.2, h * 0.06); ctx.lineTo(sd * w * 0.42, h * 0.14); ctx.stroke(); }  // bracinhos
    ctx.beginPath(); ctx.arc(cx, cy, w * 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();                                                 // cabeça
    ctx.fillStyle = '#F4E6BC'; ctx.beginPath(); ctx.arc(cx, cy, w * 0.22, 0, Math.PI * 2); ctx.fill();                                    // rosto liso (símbolo)
    ctx.strokeStyle = '#D8D8E0'; ctx.lineWidth = 2;                                                                                       // alfinete na mão
    ctx.beginPath(); ctx.moveTo(w * 0.42, h * 0.14); ctx.lineTo(w * 0.42, h * 0.42); ctx.stroke();
    ctx.fillStyle = '#D8302A'; ctx.beginPath(); ctx.arc(w * 0.42, h * 0.12, 4, 0, Math.PI * 2); ctx.fill();
  }
  drawSymbolTile(e.sym, cx, cy, VODU_TILE);
  ctx.restore();
}

// por cima de tudo: boneco, alfinetes voando e caindo
function drawBruxaFX() {
  drawBoneco();
  for (const p of bruxaVoando) {
    const u = Math.min(1, p.t / p.dur), x = p.x0 + (p.x1 - p.x0) * u, y = p.y0 + (p.y1 - p.y0) * u - Math.sin(u * Math.PI) * 90;
    ctx.save();
    ctx.shadowColor = '#7CFF6A'; ctx.shadowBlur = 10;
    desenhaAlfinete(x, y, Math.atan2(p.y1 - p.y0, p.x1 - p.x0) + Math.PI / 2 + u * 0.6, 30);
    ctx.restore();
  }
  for (const p of bruxaCaindo) {
    ctx.save(); ctx.globalAlpha = Math.max(0, 1 - p.t / 1.2);
    desenhaAlfinete(p.x, p.y, p.a, 30);
    ctx.restore();
  }
}
