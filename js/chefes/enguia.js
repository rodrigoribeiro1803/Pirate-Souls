// ======================================================
//  ENGUIA ELÉTRICA
//  - nada em zigue-zague no alto da tela, virando de lado a cada curva
//  - SÓ LEVA DANO QUANDO ESTÁ ACESA: apagada, nada a atinge ("Apagada!")
//  - ciclo: apagada -> carregando (aviso) -> DESCARGA (raio que solta um bolo de faíscas) -> acesa por alguns segundos
//  - os inimigos são FAÍSCAS: estourar uma estoura em cadeia as faíscas que estiverem perto dela
//  - FASE 2 (metade da vida): ela nada mais rápido e fica menos tempo apagada
//  Sem as imagens, a enguia e as faíscas são desenhadas no código (provisório).
//  (carregue DEPOIS do chefes.js e ANTES do game.js)
// ======================================================

// ---------- Ajustes ----------
const ENGUIA_HP = 26;                 // vida (cada faísca estourada com ela acesa tira 1)
const ENGUIA_APAGADA = [3.2, 4.6];    // segundos apagada até carregar de novo (sorteado)
const ENGUIA_AVISO = 1.0;             // segundos carregando (aviso) antes da descarga
const ENGUIA_ACESA = 4.2;             // segundos acesa (é a hora de atacar)
const ENGUIA_SPAWN = 1.7;             // segundos entre uma faísca e outra
const ENGUIA_DESCARGA = 3;            // faíscas que caem juntas no raio da descarga
const ENGUIA_FASE2 = 0.5;             // fração da vida em que ela fica mais rápida
const ENGUIA_NADO = 95;               // largura do zigue-zague (px, de cada lado do meio)
const FAISCA_W = 92;                  // largura da faísca na tela
const FAISCA_TILE = 36;               // tamanho do símbolo no meio da faísca
const FAISCA_CADEIA = 135;            // distância (px) em que uma faísca estourada leva a vizinha junto
const FAISCA_CADEIA_ATRASO = 0.13;    // segundos entre um estouro e o próximo da cadeia
// poses (assets/images/chefes/enguia/). A enguia olha para a ESQUERDA nas imagens.
const ENGUIA_POSES = { apagada: 'enguia-apagada.png', acesa: 'enguia-acesa.png', carregando: 'enguia-carregando.png', dano: 'enguia-dano.png' };

// ---------- Imagens ----------
function engImg(n) { const i = new Image(); i.src = 'assets/images/chefes/enguia/' + n; return i; }
const ENG = {};
for (const [k, arq] of Object.entries(ENGUIA_POSES)) ENG[k] = engImg(arq);
ENG.faisca = engImg('faisca.png');
const eOk = im => im && im.complete && im.naturalWidth > 0;

// ---------- Estado ----------
let enguiaFlash = 0;         // clarão quando ela acende (1 -> 0)
let enguiaRaios = [];        // raios da descarga e da cadeia (só desenho)
let enguiaImuneEm = 0;       // para não repetir o "Apagada!" a cada faísca

function enguiaReset() { enguiaFlash = 0; enguiaRaios = []; }
function enguiaInit(b) {
  b.nado = Math.random() * 6.28; b.vira = -1; b.acesa = false; b.acesaT = 0; b.luz = 0;
  b.fase2 = false; b.atkIn = 2.2;
}

const engSorteia = a => a[0] + Math.random() * (a[1] - a[0]);
// onda triangular com as pontas levemente arredondadas (zigue-zague)
const engTri = th => Math.asin(0.96 * Math.sin(th)) / Math.asin(0.96);

// posição: zigue-zague na linha do mar do fundo
function enguiaGeom() {
  const b = boss, im = ENG.apagada;
  const prop = eOk(im) ? im.naturalHeight / im.naturalWidth : 0.42;
  const w = eOk(im) ? Math.min(W * 0.5, 220) : Math.min(W * 0.74, 340), h = w * prop;   // arte nova: enguia em S, saindo da água
  const th = (b && b.nado) || 0;
  const x = W / 2 + engTri(th) * Math.max(W * 0.08, Math.min((W - w) / 2 - 4, ENGUIA_NADO));   // zigue-zague sem sair da tela
  const sf = Math.max(W / EBG_W, H / EBG_H);
  const mar = typeof ebgOk === 'function' && ebgOk() ? (H - EBG_H * sf) / 2 + EBG_MAR * sf : H * 0.36;   // linha do mar na tela
  const y = Math.max(128 + h / 2, mar - h * 0.36) + engTri(th * 2 + 0.8) * 7;   // a ponta do rabo fica dentro d'água
  const face = b ? -(b.vira || -1) : 1;                 // 1 = cabeça para a esquerda (como na imagem)
  return { w: w, h: h, x: x, y: y, mar: mar, face: face, bottom: y + h / 2, cabeca: { x: x - face * w * 0.42, y: y - h * 0.17 } };   // boca (ajuste se trocar a imagem)
}
function enguiaImune(b) {
  if (clock < enguiaImuneEm) return;
  enguiaImuneEm = clock + 0.6;
  const g = enguiaGeom();
  floaters.push({ x: g.x + (Math.random() - 0.5) * 60, y: g.y - 30, t: 0, text: 'Apagada!', col: '#9FB8D8' });
  sfx('erro');
}

// ---------- lógica ----------
function enguiaTick(dt) {
  enguiaFlash = Math.max(0, enguiaFlash - dt * 2.2);
  for (const r of enguiaRaios) r.t += dt;
  enguiaRaios = enguiaRaios.filter(r => r.t < r.dur);
  // faíscas da cadeia esperando a vez de estourar
  const estoura = [];
  for (const e of enemies) {
    if (e.kind !== 'faisca' || e.cadeia === undefined) continue;
    e.cadeia -= dt;
    if (e.cadeia <= 0) { e.cadeia = undefined; estoura.push(e); }
  }
  estoura.forEach(e => popEnemy(e));   // (game.js) dá ouro, pontos e dano, e continua a cadeia
  const b = boss && boss.kind === 'enguia' ? boss : null;
  if (b) {
    b.luz += ((b.acesa && b.phase === 'fight' ? 1 : 0) - b.luz) * Math.min(1, dt * 10);
    // vira de lado nas curvas do zigue-zague
    const dir = Math.cos(b.nado) >= 0 ? 1 : -1;
    b.vira += (dir - b.vira) * Math.min(1, dt * 10);
  }
}

function enguiaFight(b, dt) {
  if (!b.fase2 && b.hp <= b.max * ENGUIA_FASE2) b.fase2 = true;   // fase 2: mais rápida
  const f2 = b.fase2;
  b.nado += dt * (f2 ? 1.2 : 0.85) * (b.pose === 'preparando' ? 0.25 : 1);
  if (b.acesa) {
    b.acesaT -= dt;
    if (b.acesaT <= 0) {
      b.acesa = false; sfx('enguiaApaga');
      b.atkIn = engSorteia(ENGUIA_APAGADA) * (f2 ? 0.75 : 1);
      const g = enguiaGeom();
      floaters.push({ x: g.x, y: g.y - 30, t: 0, text: 'Apagou!', col: '#9FB8D8' });
    }
  } else if (b.pose === 'parado') {
    b.atkIn -= dt;
    if (b.atkIn <= 0) { b.pose = 'preparando'; b.poseT = 0; sfx('chefeAviso'); }
  } else if (b.pose === 'preparando') {
    b.poseT += dt;
    if (b.poseT >= ENGUIA_AVISO) {
      enguiaDescarga(b);
      b.pose = 'parado';
      b.acesa = true; b.acesaT = ENGUIA_ACESA * (f2 ? 0.85 : 1);
      enguiaFlash = 1;
      sfx('enguiaAcende');
      const g = enguiaGeom();
      floaters.push({ x: g.x, y: g.bottom + 10, t: 0, text: 'Acendeu! Ataque!', col: '#FFE35A' });
    }
  }
  b.spawnIn -= dt;
  if (b.spawnIn <= 0 && enemies.length < 7) {
    spawnBossMinion();
    b.spawnIn = ENGUIA_SPAWN - (f2 ? 0.3 : 0);
  }
}

function novaFaisca(x, y) {
  return { x: Math.min(W - 40, Math.max(40, x)), y: y, sym: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)], seed: Math.random() * 6.28, kind: 'faisca', born: 0 };
}
// faísca comum: às vezes nasce perto de outra (para dar chance de cadeia)
function enguiaSolta(g) {
  const outras = enemies.filter(e => e.kind === 'faisca' && !e.doomed);
  const perto = outras.length && Math.random() < 0.4 ? outras[Math.floor(Math.random() * outras.length)] : null;
  const x = perto ? perto.x + (Math.random() - 0.5) * 110 : 40 + Math.random() * (W - 80);
  enemies.push(novaFaisca(x, BOSS_NASCE_Y));
}
// descarga: um raio sai da boca e solta um bolo de faíscas lá embaixo
function enguiaDescarga(b) {
  const g = enguiaGeom();
  const tx = 70 + Math.random() * (W - 140), ty = 95 + Math.random() * 30;   // o bolo de faíscas cai no alto da tela
  enguiaRaios.push({ x0: g.cabeca.x, y0: g.cabeca.y, x1: tx, y1: ty, t: 0, dur: 0.4, grosso: true });
  for (let i = 0; i < ENGUIA_DESCARGA; i++) {
    const a = -Math.PI / 2 + i * (Math.PI * 2 / ENGUIA_DESCARGA);
    const e = novaFaisca(tx + Math.cos(a) * 52, ty + Math.sin(a) * 40);
    e.born = -0.08 * i;
    enemies.push(e);
  }
  shake = Math.max(shake, 0.15);
  sfx('raio');
}

// estourou uma faísca: as vizinhas estouram em cadeia (game.js chama no popEnemy)
function enguiaCadeia(t) {
  const viz = enemies.filter(e => e.kind === 'faisca' && !e.doomed && e !== t && Math.hypot(e.x - t.x, e.y - t.y) < FAISCA_CADEIA);
  if (!viz.length) return;
  for (const e of viz) {
    e.doomed = true; e.cadeia = FAISCA_CADEIA_ATRASO;
    enguiaRaios.push({ x0: t.x, y0: t.y, x1: e.x, y1: e.y, t: 0, dur: 0.25 });
  }
  if (!t.cadeiaDe) {                                     // começou agora: avisa uma vez só
    floaters.push({ x: t.x, y: t.y - 50, t: 0, text: 'Cadeia!', col: '#8FE8FF' });
    sfx('faiscaCadeia');
  }
  viz.forEach(e => { e.cadeiaDe = true; });
}
function faiscaBurst(t) {
  for (let i = 0; i < 12; i++) {
    const a = Math.random() * Math.PI * 2, v = 110 + Math.random() * 220;
    debris.push({ x: t.x, y: t.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 80, rot: 0, vr: 0,
      dw: 4 + Math.random() * 6, dh: 0, col: Math.random() < 0.5 ? '#FFE96A' : '#8FE8FF', round: true, life: 0.5, t: 0 });
  }
}

// ---------- desenho ----------
// raio em zigue-zague de (x0,y0) a (x1,y1)
function engRaio(c, x0, y0, x1, y1, larg, cor, pedacos) {
  const n = pedacos || 7, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L, ny = dx / L;
  c.beginPath(); c.moveTo(x0, y0);
  for (let i = 1; i < n; i++) {
    const u = i / n, d = (Math.random() - 0.5) * Math.min(28, L * 0.18);
    c.lineTo(x0 + dx * u + nx * d, y0 + dy * u + ny * d);
  }
  c.lineTo(x1, y1);
  c.lineCap = 'round'; c.lineJoin = 'round';
  c.strokeStyle = cor; c.lineWidth = larg * 2.6; c.globalAlpha *= 0.35; c.stroke();
  c.globalAlpha /= 0.35; c.strokeStyle = '#FFFFFF'; c.lineWidth = larg; c.stroke();
}

// enguia provisória (enquanto não existem as imagens): corpo em S, olhando para a esquerda
function enguiaProvisoria(g, luz, pose) {
  const w = g.w, h = g.h, n = 22, pts = [];
  const vel = pose === 'carregando' ? 12 : 5;
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    pts.push({ x: -w * 0.46 + u * w * 0.92, y: Math.sin(u * 6.5 - clock * vel) * h * 0.2 * (0.25 + u), r: h * 0.24 * (1 - 0.7 * u) + 2 });
  }
  const pele = luz > 0.5 ? '#3E6E9A' : '#2E4A66', borda = '#0d1626';
  for (let i = n; i >= 0; i--) {                       // contorno e corpo (do rabo para a cabeça)
    const p = pts[i];
    ctx.fillStyle = borda; ctx.beginPath(); ctx.arc(p.x, p.y, p.r + 3, 0, Math.PI * 2); ctx.fill();
  }
  for (let i = n; i >= 0; i--) {
    const p = pts[i];
    ctx.fillStyle = pele; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
  }
  for (let i = 3; i < n; i += 3) {                     // listras (acendem)
    const p = pts[i];
    ctx.fillStyle = luz > 0.3 ? 'rgba(255,227,90,' + (0.5 + luz * 0.5) + ')' : 'rgba(150,140,70,0.55)';
    ctx.beginPath(); ctx.ellipse(p.x, p.y, p.r * 0.35, p.r * 0.75, 0, 0, Math.PI * 2); ctx.fill();
  }
  const c = pts[0];                                     // cabeça
  ctx.fillStyle = borda; ctx.beginPath(); ctx.ellipse(c.x - 4, c.y, c.r * 1.25 + 3, c.r + 3, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = pele; ctx.beginPath(); ctx.ellipse(c.x - 4, c.y, c.r * 1.25, c.r, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#B8322A';                            // bandana
  ctx.beginPath(); ctx.moveTo(c.x - c.r * 0.9, c.y - c.r * 0.7); ctx.lineTo(c.x + c.r * 0.7, c.y - c.r * 0.95); ctx.lineTo(c.x + c.r * 1.3, c.y - c.r * 0.3); ctx.closePath(); ctx.fill();
  const olho = pose === 'dano' ? '#FFFFFF' : luz > 0.5 ? '#FFFFFF' : '#E8E07A';
  ctx.fillStyle = olho; ctx.beginPath(); ctx.arc(c.x - c.r * 0.55, c.y - c.r * 0.2, c.r * 0.26, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = borda; ctx.beginPath(); ctx.arc(c.x - c.r * 0.62, c.y - c.r * 0.2, c.r * 0.11, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = borda; ctx.lineWidth = 2.5; ctx.lineCap = 'round';   // boca
  ctx.beginPath(); ctx.moveTo(c.x - c.r * 1.2, c.y + c.r * 0.35); ctx.quadraticCurveTo(c.x - c.r * 0.6, c.y + c.r * 0.6, c.x - c.r * 0.1, c.y + c.r * 0.3); ctx.stroke();
}

function drawEnguia() {
  const b = boss;
  if (b.phase === 'entry' && b.t < 0.9) return;
  const g = enguiaGeom();
  let x = g.x, y = g.y, alpha = 1;
  if (b.phase === 'entry') { const u = bossEase((b.t - 0.9) / 1.3); x += (1 - u) * (W * 0.5 + g.w); }   // entra nadando pela direita
  if (b.phase === 'dying' || b.phase === 'out') {        // dá curto-circuito e afunda
    const d = b.phase === 'out' ? 2.6 + b.outT : b.dyingT;
    y += d * d * 26; alpha = Math.max(0, 1 - d / 2.8) * (Math.random() < 0.25 ? 0.5 : 1);
    if (Math.random() < 0.4) debris.push({ x: x + (Math.random() - 0.5) * g.w * 0.8, y: y, vx: (Math.random() - 0.5) * 120, vy: -80 - Math.random() * 80, rot: 0, vr: 0,
      dw: 3 + Math.random() * 4, dh: 0, col: Math.random() < 0.5 ? '#FFE96A' : '#8FE8FF', round: true, life: 0.5, t: 0 });
  }
  const luz = b.luz || 0;
  let pose = b.phase === 'fight' && b.pose === 'preparando' ? 'carregando' : luz > 0.5 ? 'acesa' : 'apagada';
  if (b.hurt > 0 && b.phase === 'fight') pose = 'dano';
  if (pose === 'carregando') x += Math.sin(clock * 45) * 1.6;
  if (b.hurt > 0) x += Math.sin(clock * 80) * 4 * Math.min(1, b.hurt / 0.25);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  // brilho em volta: forte acesa, pulsando na cabeça quando carrega
  if (luz > 0.02) {
    const r = g.w * (0.7 + Math.sin(clock * 20) * 0.03);
    const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
    gr.addColorStop(0, 'rgba(255,240,120,' + 0.38 * luz + ')'); gr.addColorStop(0.5, 'rgba(120,230,255,' + 0.18 * luz + ')'); gr.addColorStop(1, 'rgba(120,230,255,0)');
    ctx.fillStyle = gr; ctx.fillRect(-r, -r, r * 2, r * 2);
  }
  if (pose === 'carregando') {
    const k = 0.5 + 0.5 * Math.sin(b.poseT * 22), r = 40 + k * 26, hx = g.cabeca.x - g.x, hy = g.cabeca.y - g.y;
    const gr = ctx.createRadialGradient(hx, hy, 0, hx, hy, r);
    gr.addColorStop(0, 'rgba(255,250,190,0.8)'); gr.addColorStop(1, 'rgba(120,230,255,0)');
    ctx.fillStyle = gr; ctx.fillRect(hx - r, hy - r, r * 2, r * 2);
  }
  const pulse = 1 + (b.hurt > 0 ? 0.05 * (b.hurt / 0.25) : 0);
  const im = eOk(ENG[pose]) ? ENG[pose] : eOk(ENG.apagada) ? ENG.apagada : null;
  ctx.scale(g.face * pulse, pulse);
  if (im) {
    ctx.drawImage(im, -g.w / 2, -g.h / 2, g.w, g.h);
  } else {
    enguiaProvisoria(g, luz, pose);
  }
  // faíscas correndo pelo corpo quando acesa
  if (luz > 0.3 && Math.random() < 0.8) {
    ctx.globalAlpha = alpha * luz;
    for (let i = 0; i < 2; i++) {
      const x0 = (Math.random() - 0.5) * g.w * 0.8, y0 = (Math.random() - 0.5) * g.h * 0.5;
      engRaio(ctx, x0, y0, x0 + (Math.random() - 0.5) * 60, y0 + (Math.random() - 0.5) * 40, 1.6, '#8FE8FF', 4);
    }
  }
  ctx.restore();
}

// faísca: bola elétrica com o símbolo no meio
function drawFaisca(e) {
  const sc = e.born !== undefined ? easeBack(Math.max(0, e.born) / 0.3) : 1;
  if (sc <= 0.01) return;
  const w = FAISCA_W, pulso = Math.sin(clock * 9 + e.seed);
  ctx.save();
  ctx.translate(e.x + Math.sin(clock * 2.2 + e.seed) * 5, e.y);
  const r = w * (0.8 + pulso * 0.06);                   // brilho (aparece mesmo no escuro)
  const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
  gr.addColorStop(0, 'rgba(255,240,120,0.45)'); gr.addColorStop(1, 'rgba(120,230,255,0)');
  ctx.fillStyle = gr; ctx.fillRect(-r, -r, r * 2, r * 2);
  ctx.scale(sc, sc);
  if (e.cadeia !== undefined) ctx.scale(1.15, 1.15);    // vai estourar na cadeia: incha
  const im = ENG.faisca;
  if (eOk(im)) {
    const h = w * im.naturalHeight / im.naturalWidth;
    ctx.rotate(Math.sin(clock * 3 + e.seed) * 0.12);
    ctx.drawImage(im, -w / 2, -h / 2, w, h);
    ctx.rotate(-Math.sin(clock * 3 + e.seed) * 0.12);
  } else {
    ctx.fillStyle = '#0d1626'; ctx.beginPath(); ctx.arc(0, 0, w * 0.34 + 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFE35A'; ctx.beginPath(); ctx.arc(0, 0, w * 0.34, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFF8C8'; ctx.beginPath(); ctx.arc(0, 0, w * 0.25, 0, Math.PI * 2); ctx.fill();
    for (let i = 0; i < 4; i++) {
      const a = clock * 2 + e.seed + i * Math.PI / 2;
      engRaio(ctx, Math.cos(a) * w * 0.3, Math.sin(a) * w * 0.3, Math.cos(a + 0.4) * w * 0.55, Math.sin(a + 0.4) * w * 0.55, 1.4, '#8FE8FF', 3);
    }
  }
  drawSymbolTile(e.sym, 0, 0, FAISCA_TILE);
  ctx.restore();
}

// por cima de tudo: ligações entre faíscas vizinhas e os raios
function drawEnguiaFX() {
  if (!enguiaRaios.length && !(boss && boss.kind === 'enguia')) return;
  const fa = enemies.filter(e => e.kind === 'faisca');
  // ligações piscando entre faíscas perto o bastante para a cadeia
  ctx.save();
  for (let i = 0; i < fa.length; i++) for (let j = i + 1; j < fa.length; j++) {
    const a = fa[i], c = fa[j];
    if (a.born < 0.3 || c.born < 0.3 || Math.hypot(a.x - c.x, a.y - c.y) >= FAISCA_CADEIA) continue;
    if (Math.random() < 0.45) continue;
    ctx.globalAlpha = 0.55;
    engRaio(ctx, a.x, a.y, c.x, c.y, 1.3, '#8FE8FF', 5);
  }
  for (const r of enguiaRaios) {
    ctx.globalAlpha = Math.max(0, 1 - r.t / r.dur);
    engRaio(ctx, r.x0, r.y0, r.x1, r.y1, r.grosso ? 3.5 : 2.2, r.grosso ? '#FFE35A' : '#8FE8FF', r.grosso ? 9 : 5);
  }
  ctx.restore();
}
