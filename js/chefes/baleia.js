// ======================================================
//  BALEIA BRANCA
//  - fica boiando no alto da tela, com metade do corpo dentro d'água
//  - ESGUICHO: o buraco das costas borbulha (aviso) e ela solta um jato que
//    empurra as bolhas de volta para cima e molha um pedaço da tela (fica difícil de ver)
//  - MERGULHO: mostra a cauda e afunda; enquanto está lá embaixo não leva dano.
//    Volta à tona em outro lugar (as bolhinhas na água mostram onde)
//  - os inimigos dela são bolhas de água com o símbolo dentro
//  (carregue DEPOIS do chefes.js e ANTES do game.js)
// ======================================================

// ---------- Ajustes ----------
const BALEIA_HP = 28;                 // vida (cada bolha estourada tira 1)
const BALEIA_ATAQUE = [5, 7];         // segundos entre um ataque e outro (sorteado)
const BALEIA_AVISO = 1.1;             // segundos borbulhando antes do esguicho
const BALEIA_EMPURRA = 120;           // quanto (px) o esguicho empurra as bolhas para cima
const BALEIA_MOLHADO = 4;             // segundos com a tela molhada depois do esguicho
const BALEIA_FUNDO = 2.6;             // segundos lá embaixo depois de mergulhar (imune)
const BOLHA_R = 40;                   // raio da bolha inimiga
const BOLHA_TILE = 38;                // tamanho do símbolo dentro da bolha
// cada pose: comprimento da baleia na imagem (px), centro do corpo (fração da largura) e tamanho extra
const BALEIA_POSES = {
  parada:     { arq: 'baleia-parada.png',     compr: 747, cx: 0.5,  k: 1 },
  preparando: { arq: 'baleia-preparando.png', compr: 751, cx: 0.5,  k: 1 },
  esguicho:   { arq: 'baleia-esguicho.png',   compr: 638, cx: 0.5,  k: 1 },
  dano:       { arq: 'baleia-dano.png',       compr: 430, cx: 0.56, k: 0.6 }    // (ela está encolhida no desenho: k menor deixa do mesmo tamanho)
};
const BALEIA_AGUA = 0.3;              // quanto da altura dela fica dentro d'água (fração)
const BALEIA_MAR_Y = 690;             // altura da superfície do mar no desenho do fundo (px da imagem) onde ela nada

// ---------- Imagens ----------
function balImg(n) { const i = new Image(); i.src = 'assets/images/chefes/baleia/' + n; return i; }
for (const p of Object.values(BALEIA_POSES)) p.img = balImg(p.arq);
const BALEIA_CAUDA = balImg('baleia-mergulho.png');
// esguicho em vídeo: folha de 12 quadros (3 colunas x 4 linhas), só baixa quando a luta dela começa
// w,h = quadro; larg = comprimento da imagem baleia-esguicho.png dentro dele; cx,pe = meio e pé dela no quadro
const BALEIA_JATO_V = { w: 702, h: 612, larg: 580.5, cx: 351, pe: 603, n: 12, dur: 0.9, some: 0.16, img: null };
const bOk = im => im && im.complete && im.naturalWidth > 0;

// ---------- Estado ----------
let baleiaMolhado = null;    // { x, y, r, t, dur, gotas } — pedaço da tela molhado
let baleiaJato = 0;          // tempo restante do jato desenhado

function baleiaReset() { baleiaMolhado = null; baleiaJato = 0; baleiaAneis = []; }
function baleiaInit(b) {
  if (!BALEIA_JATO_V.img) BALEIA_JATO_V.img = balImg('esguicho-video.webp');
  b.cx = W / 2; b.proxAtaque = Math.random() < 0.5 ? 'esguicho' : 'mergulho';
  b.atkIn = 4; b.subida = 0; b.ondeVolta = null;
}

// posição da baleia: nadando DENTRO do mar do cenário (a linha d'água é a do desenho do fundo)
function baleiaGeom() {
  const w = Math.min(W * 0.72, 300), P = BALEIA_POSES.parada;
  const s = w / P.compr, h = P.img.naturalHeight ? P.img.naturalHeight * s : w * 0.56;
  const agua = Math.max(baleiaMarY(W, H, BALEIA_MAR_Y), 108 + h * (1 - BALEIA_AGUA));   // linha d'água (não sobe nem desce)
  const sway = Math.sin(boss.t * 0.4) * Math.min(W * 0.05, 20);
  const onda = Math.sin(boss.t * 1.3);
  const bob = onda * 4;                                   // sobe e desce com as ondas
  const incl = Math.sin(boss.t * 1.3 - 0.9) * 0.035;      // balança de frente para trás (como um barco)
  const base = agua + h * BALEIA_AGUA + bob;              // pé da imagem
  return { w: w, h: h, s: s, x: (boss.cx || W / 2) + sway, base: base, agua: agua, incl: incl,
    y: base - h * 0.55, bottom: agua + 10, fundo: agua + h * 0.62 };
}
function baleiaImune(b) { return b.pose === 'mergulhando' || b.pose === 'submersa' || b.pose === 'emergindo'; }

// ---------- lógica ----------
function baleiaTick(dt) {
  baleiaJato = Math.max(0, baleiaJato - dt);
  if (baleiaMolhado) {
    baleiaMolhado.t += dt;
    for (const g of baleiaMolhado.gotas) if (g.escorre) g.dy += g.escorre * dt;
    if (baleiaMolhado.t >= baleiaMolhado.dur) baleiaMolhado = null;
  }
  // bolhas empurradas para cima pelo esguicho
  for (const e of enemies) {
    if (!e.empurro) continue;
    const E = e.empurro, u0 = Math.min(1, E.t / 0.45);
    E.t += dt;
    const u1 = Math.min(1, E.t / 0.45);
    e.y -= E.dy * (bossEase(u1) - bossEase(u0));
    if (u1 >= 1) e.empurro = null;
  }
}

function baleiaFight(b, dt) {
  const g = baleiaGeom();
  if (b.pose === 'parado') {
    b.atkIn -= dt;
    if (b.atkIn <= 0) {
      if (b.proxAtaque === 'esguicho') { b.pose = 'preparando'; b.poseT = 0; sfx('chefeAviso'); }
      else { b.pose = 'mergulhando'; b.poseT = 0; sfx('mergulho'); baleiaRespingo(g.x, g.agua, 18); }
    }
  } else if (b.pose === 'preparando') {
    b.poseT += dt;
    if (Math.random() < dt * 14) {                         // bolhinhas saindo do buraco das costas
      const p = baleiaBuraco(g);
      debris.push({ x: p.x + (Math.random() - 0.5) * 16, y: p.y, vx: (Math.random() - 0.5) * 30, vy: -40 - Math.random() * 60, g: -30,
        rot: 0, vr: 0, bub: 3 + Math.random() * 5, life: 0.8, t: 0 });
    }
    if (b.poseT >= BALEIA_AVISO) baleiaEsguicha(b, g);
  } else if (b.pose === 'esguicho') {
    b.poseT += dt;
    if (b.poseT >= 0.9) baleiaFimAtaque(b, 'mergulho');
  } else if (b.pose === 'mergulhando') {
    b.poseT += dt;
    if (b.poseT >= 1.6) {
      b.pose = 'submersa'; b.poseT = 0;
      const margem = Math.min(W * 0.2, 80);
      let nx;
      do { nx = margem + Math.random() * (W - margem * 2); } while (Math.abs(nx - b.cx) < W * 0.15);
      const lim = Math.min(W * 0.72, 300) * 0.5;           // não deixa a cabeça sair da tela
      b.ondeVolta = Math.min(W - lim, Math.max(lim, nx));
    }
  } else if (b.pose === 'submersa') {
    b.poseT += dt;
    if (b.poseT > BALEIA_FUNDO - 1.1 && Math.random() < dt * 18) {   // aviso: bolhas onde ela vai subir
      debris.push({ x: b.ondeVolta + (Math.random() - 0.5) * g.w * 0.6, y: g.agua + 4, vx: 0, vy: -30 - Math.random() * 40, g: -20,
        rot: 0, vr: 0, bub: 3 + Math.random() * 6, life: 0.7, t: 0 });
    }
    if (b.poseT >= BALEIA_FUNDO) {
      b.cx = b.ondeVolta; b.pose = 'emergindo'; b.poseT = 0;
      sfx('emerge'); shake = Math.max(shake, 0.25);
      const g2 = baleiaGeom();
      baleiaRespingo(g2.x, g2.agua, 26);
      for (let i = 0; i < 2 && enemies.length < 7; i++) spawnBossMinion();   // volta trazendo bolhas
    }
  } else if (b.pose === 'emergindo') {
    b.poseT += dt;
    if (b.poseT >= 0.6) baleiaFimAtaque(b, 'esguicho');
  }
  // bolhas nascem perto dela (menos enquanto está lá embaixo)
  b.spawnIn -= dt;
  if (b.spawnIn <= 0 && enemies.length < 6) {
    spawnBossMinion();
    b.spawnIn = (b.pose === 'submersa' ? 2.2 : 1.6) - (1 - b.hp / b.max) * 0.5;
  }
}
function baleiaFimAtaque(b, prox) {
  b.pose = 'parado'; b.poseT = 0; b.proxAtaque = prox;
  b.atkIn = BALEIA_ATAQUE[0] + Math.random() * (BALEIA_ATAQUE[1] - BALEIA_ATAQUE[0]);
}
// onde fica o buraco das costas (na pose parada / preparando)
function baleiaBuraco(g) { return { x: g.x - g.w * 0.1, y: g.base - g.h * 0.86 }; }

function baleiaEsguicha(b, g) {
  b.pose = 'esguicho'; b.poseT = 0;
  baleiaJato = 0.9;
  sfx('esguicho'); shake = Math.max(shake, 0.3);
  // empurra as bolhas para cima
  let n = 0;
  for (const e of enemies) {
    if (e.doomed || e.kind === 'moedaOuro') continue;
    const dy = Math.min(BALEIA_EMPURRA, Math.max(0, e.y - (g.bottom + 20)));
    if (dy > 4) { e.empurro = { t: 0, dy: dy }; n++; }
  }
  if (n) floaters.push({ x: W / 2, y: H * 0.42, t: 0, text: 'Pra cima!', col: '#9FE4FF' });
  // chuva de gotas saindo do jato
  const p = baleiaBuraco(g);
  for (let i = 0; i < (bOk(BALEIA_JATO_V.img) ? 10 : 34); i++) {   // (o vídeo já traz as gotas dele)
    const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.6, v = 260 + Math.random() * 380;
    debris.push({ x: p.x, y: p.y - 40, vx: Math.cos(a) * v, vy: Math.sin(a) * v, rot: 0, vr: 0,
      dw: 5 + Math.random() * 7, dh: 0, col: Math.random() < 0.5 ? '#9FE4FF' : '#E8FAFF', round: true, life: 1.3, t: 0 });
  }
  // molha um pedaço da tela, onde estão as bolhas
  const vivos = enemies.filter(e => !e.doomed && e.kind !== 'moedaOuro');
  const alvo = vivos.length ? vivos[Math.floor(Math.random() * vivos.length)] : null;
  const r = Math.min(W * 0.36, 160);
  const x = alvo ? Math.min(W - r * 0.6, Math.max(r * 0.6, alvo.x)) : W * (0.3 + Math.random() * 0.4);
  const y = Math.min(H * 0.62, Math.max(H * 0.34, (alvo ? alvo.y - 40 : H * 0.45)));
  const gotas = [];
  for (let i = 0; i < 26; i++) {
    const a = Math.random() * Math.PI * 2, d = Math.sqrt(Math.random()) * r * 0.85;
    gotas.push({ x: Math.cos(a) * d, y: Math.sin(a) * d * 0.85, r: 4 + Math.random() * 9, dy: 0, escorre: Math.random() < 0.35 ? 8 + Math.random() * 16 : 0 });
  }
  baleiaMolhado = { x: x, y: y, r: r, t: 0, dur: BALEIA_MOLHADO, gotas: gotas };
}

// respingo de água (mergulho / volta à tona)
function baleiaRespingo(x, y, n) {
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.2, v = 120 + Math.random() * 260;
    debris.push({ x: x + (Math.random() - 0.5) * 120, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, rot: 0, vr: 0,
      dw: 5 + Math.random() * 8, dh: 0, col: Math.random() < 0.5 ? '#CFF2FF' : '#8FD3E8', round: true, life: 0.9, t: 0 });
  }
}

// ---------- desenho ----------
// desenha a baleia numa pose, com o pé da imagem em (x, base)
function baleiaPose(nome, g, x, base) {
  const P = BALEIA_POSES[nome];
  if (!bOk(P.img)) return;
  const s = g.w * P.k / P.compr;                          // deixa a baleia do mesmo comprimento em todas as poses
  const w = P.img.naturalWidth * s, h = P.img.naturalHeight * s;
  vivoPinta(P.img, x - w * P.cx, base - h, w, h);
}

// a água jorrando: u = segundos desde que o jato saiu. No fim o jato some e ela volta à pose parada
function baleiaJatoVideo(g, x, base, u) {
  const V = BALEIA_JATO_V, k = g.w / V.larg, q = Math.min(V.n - 1, Math.floor(u / V.dur * V.n)), some = Math.min(1, Math.max(0, (V.dur - u) / V.some));
  if (some < 1) baleiaPose('parada', g, x, base);
  ctx.save(); ctx.globalAlpha *= some;
  ctx.drawImage(V.img, q % 3 * V.w, Math.floor(q / 3) * V.h, V.w, V.h, x - V.cx * k, base - V.pe * k, V.w * k, V.h * k);
  ctx.restore();
}

// espuma na linha d'água, só onde a baleia corta a superfície
function baleiaEspuma(x, y, larg, alpha) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = 'rgba(235,250,255,0.8)'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
  ctx.beginPath();
  for (let i = 0; i <= 24; i++) {
    const u = i / 24, px = x - larg / 2 + u * larg, py = y + Math.sin(px * 0.06 + clock * 2.2) * 2.5 + Math.sin(u * Math.PI) * -1;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.fillStyle = 'rgba(235,250,255,0.7)';
  for (let i = 0; i < 7; i++) {
    const px = x - larg / 2 + ((i * 0.17 + clock * 0.04) % 1) * larg, r = 2.5 + (i % 3) * 1.8;
    ponto(ctx, '235,250,255', px, y + 1 + Math.sin(clock * 3 + i) * 1.5, r, 0.7);
  }
  ctx.restore();
}
// ondinhas em anel se abrindo em volta dela (achatadas, porque a água está deitada)
let baleiaAneis = [], baleiaAnelT = 0;
function baleiaOndinhas(g, x, larg, forca) {
  baleiaAnelT -= 1 / 60;
  if (baleiaAnelT <= 0 && forca > 0) { baleiaAnelT = 0.9; baleiaAneis.push({ x: x + (Math.random() - 0.5) * larg * 0.5, t0: clock, larg: larg }); }
  baleiaAneis = baleiaAneis.filter(a => clock - a.t0 < 1.8);
  ctx.save();
  for (const a of baleiaAneis) {
    const u = (clock - a.t0) / 1.8, rx = a.larg * (0.45 + u * 0.4), ry = rx * 0.1;
    ctx.strokeStyle = 'rgba(220,245,255,' + (0.4 * (1 - u)) + ')'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(a.x, g.agua + 4, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.restore();
}

// desenha a cena: baleia (inclinada com as ondas) -> água do cenário por cima da parte de baixo -> espuma
function baleiaNoMar(g, x, desenha, espuma) {
  ctx.save();
  ctx.beginPath(); ctx.rect(-50, -50, W + 100, g.fundo + 50); ctx.clip();      // nada aparece abaixo da água da frente
  ctx.translate(x, g.agua); ctx.rotate(g.incl); ctx.translate(-x, -g.agua);
  desenha();
  ctx.restore();
  const larg = g.w * 0.7;
  drawBaleiaMarNaFrente(ctx, W, H, boss.t, x - larg, x + larg,
    px => g.agua + Math.sin(px * 0.06 + clock * 2.2) * 2.5, g.fundo, 0.9);
  baleiaOndinhas(g, x, g.w, espuma);
  if (espuma > 0) baleiaEspuma(x, g.agua, g.w * 0.85 * espuma, 1);
}

function drawBaleia() {
  const b = boss;
  const g = baleiaGeom();
  let x = g.x, base = g.base, alpha = 1;
  if (b.phase === 'entry') {
    if (b.t < 0.9) return;
    const u = bossEase((b.t - 0.9) / 1.3); base += (1 - u) * g.h * 1.05; alpha = Math.min(1, u * 2);   // sobe do mar
  }
  if (b.phase === 'dying' || b.phase === 'out') {               // afunda devagar
    const d = b.phase === 'out' ? 2.6 + b.outT : b.dyingT;
    alpha = Math.max(0, 1 - Math.max(0, d - 2.1) / 0.5);   // mergulha em paz: a cauda sobe e some
    if (Math.random() < 0.35) debris.push({ x: x + (Math.random() - 0.5) * g.w * 0.7, y: g.agua, vx: 0, vy: -50, g: -40, rot: 0, vr: 0, bub: 3 + Math.random() * 7, life: 0.9, t: 0 });
  }
  ctx.save();
  ctx.globalAlpha = alpha;
  const p = b.phase === 'fight' ? b.pose : b.phase === 'dying' && b.dyingT > 0.5 ? 'mergulhando' : 'parado';
  if (b.phase === 'out') { ctx.restore(); return; }
  if (p === 'submersa') { baleiaOndinhas(g, b.ondeVolta || x, g.w, 0); ctx.restore(); return; }
  if (p === 'mergulhando') {
    const u = b.phase === 'dying' ? b.dyingT - 0.5 : b.poseT;
    const corpo = u < 0.45 ? bossEase(u / 0.45) : 1;             // o corpo afunda (de cabeça)
    const v = Math.max(0, (u - 0.3) / 1.3);
    const sobe = u <= 0.3 ? 0 : v < 0.35 ? bossEase(v / 0.35) : 1 - bossEase((v - 0.35) / 0.65);
    baleiaNoMar(g, x, () => {
      if (corpo < 1) {
        ctx.save(); ctx.translate(x, g.agua); ctx.rotate(-corpo * 0.35); ctx.translate(-x, -g.agua);   // inclina a cabeça para baixo
        baleiaPose('parada', g, x, base + corpo * g.h * 1.05);
        ctx.restore();
      }
      if (sobe > 0 && bOk(BALEIA_CAUDA)) {                      // a cauda sobe e afunda
        const th = g.h * 1.35, tw = th * BALEIA_CAUDA.naturalWidth / BALEIA_CAUDA.naturalHeight;
        const tb = g.agua + th * 0.12 + (1 - sobe) * th * 0.9;
        ctx.drawImage(BALEIA_CAUDA, x + g.w * 0.15 - tw / 2, tb - th, tw, th);
        if (Math.random() < 0.4) debris.push({ x: x + g.w * 0.15 + (Math.random() - 0.5) * tw * 0.5, y: g.agua, vx: (Math.random() - 0.5) * 60, vy: -60 - Math.random() * 80,
          rot: 0, vr: 0, dw: 4 + Math.random() * 5, dh: 0, col: '#CFF2FF', round: true, life: 0.6, t: 0 });
      }
    }, 0.65);
    ctx.restore(); return;
  }
  if (p === 'emergindo') base += (1 - bossEase(b.poseT / 0.6)) * g.h * 1.05;
  let pose = p === 'preparando' ? 'preparando' : p === 'esguicho' ? 'esguicho' : 'parada';
  if (b.hurt > 0 && pose === 'parada' && b.phase === 'fight') pose = 'dano';
  if (p === 'preparando') x += Math.sin(clock * 45) * 2;
  if (b.hurt > 0) x += Math.sin(clock * 80) * 3 * Math.min(1, b.hurt / 0.25);
  baleiaNoMar(g, x, () => { if (pose === 'esguicho' && bOk(BALEIA_JATO_V.img)) baleiaJatoVideo(g, x, base, b.poseT); else baleiaPose(pose, g, x, base); }, 1);
  ctx.restore();
}

// bolha de água com o símbolo dentro (inimigo da Baleia)
function drawBolha(e) {
  const sc = e.born !== undefined ? easeBack(e.born / 0.35) : 1;
  const r = BOLHA_R, w = Math.sin(clock * 4 + e.seed);
  ctx.save();
  ctx.translate(e.x + Math.sin(clock * 1.7 + e.seed) * 7, e.y);
  ctx.scale(sc * (1 + w * 0.05), sc * (1 - w * 0.05));
  figura('bolhaBaleia', 0, 0, r + 4, r + 4, bolhaPinta, true);   // (leve.js)
  drawSymbolTile(e.sym, 0, 2, BOLHA_TILE);
  ctx.restore();
}
function bolhaPinta() {
  const r = BOLHA_R, gr = ctx.createRadialGradient(-r * 0.25, -r * 0.3, r * 0.1, 0, 0, r);
  gr.addColorStop(0, 'rgba(215,245,255,0.30)'); gr.addColorStop(0.75, 'rgba(120,200,230,0.32)'); gr.addColorStop(1, 'rgba(170,230,250,0.75)');
  ctx.fillStyle = gr;
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(15,40,50,0.55)'; ctx.lineWidth = 4; ctx.stroke();
  ctx.strokeStyle = 'rgba(225,250,255,0.95)'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(0, 0, r - 1.5, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 4; ctx.lineCap = 'round';   // brilho
  ctx.beginPath(); ctx.arc(0, 0, r * 0.72, Math.PI * 1.08, Math.PI * 1.42); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.beginPath(); ctx.arc(r * 0.42, r * 0.48, 3.2, 0, Math.PI * 2); ctx.fill();
}
function bolhaBurst(t) {
  for (let i = 0; i < 14; i++) {
    const a = Math.random() * Math.PI * 2, v = 110 + Math.random() * 200;
    debris.push({ x: t.x + Math.cos(a) * BOLHA_R * 0.8, y: t.y + Math.sin(a) * BOLHA_R * 0.8, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 90, rot: 0, vr: 0,
      dw: 4 + Math.random() * 6, dh: 0, col: Math.random() < 0.5 ? '#CFF2FF' : '#8FD3E8', round: true, life: 0.7, t: 0 });
  }
  for (let i = 0; i < 5; i++) {
    debris.push({ x: t.x + (Math.random() - 0.5) * 40, y: t.y + (Math.random() - 0.5) * 30, vx: (Math.random() - 0.5) * 80, vy: -40 - Math.random() * 80, g: -60,
      rot: 0, vr: 0, bub: 3 + Math.random() * 5, life: 0.8, t: 0 });
  }
}

// por cima dos inimigos: o jato d'água e a tela molhada
function drawBaleiaFX() {
  const b = boss && boss.kind === 'baleia' ? boss : null;
  if (b && baleiaJato > 0 && !bOk(BALEIA_JATO_V.img)) {         // coluna de água subindo do buraco (reserva, sem o vídeo)
    const g = baleiaGeom(), p = baleiaBuraco(g), u = 1 - baleiaJato / 0.9;
    const alto = Math.min(1, u / 0.25) * (p.y + 40), larg = 26 + Math.sin(clock * 30) * 3;
    ctx.save();
    ctx.globalAlpha = u > 0.7 ? (1 - u) / 0.3 : 1;
    const gr = ctx.createLinearGradient(0, p.y - alto, 0, p.y);
    gr.addColorStop(0, 'rgba(220,248,255,0)'); gr.addColorStop(0.3, 'rgba(200,240,255,0.7)'); gr.addColorStop(1, 'rgba(150,215,240,0.85)');
    ctx.fillStyle = gr;
    ctx.beginPath();
    ctx.moveTo(p.x - larg * 0.3, p.y); ctx.lineTo(p.x - larg, p.y - alto); ctx.lineTo(p.x + larg, p.y - alto); ctx.lineTo(p.x + larg * 0.3, p.y);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  const M = baleiaMolhado;
  if (M) {
    const a = Math.min(1, M.t / 0.25) * Math.min(1, (M.dur - M.t) / 1.0);
    ctx.save();
    ctx.globalAlpha = a;
    // mancha de água embaçando
    const gr = ctx.createRadialGradient(M.x, M.y, M.r * 0.15, M.x, M.y, M.r);
    gr.addColorStop(0, 'rgba(205,235,245,0.82)'); gr.addColorStop(0.65, 'rgba(180,220,235,0.6)'); gr.addColorStop(1, 'rgba(180,220,235,0)');
    ctx.fillStyle = gr;
    ctx.beginPath(); ctx.ellipse(M.x, M.y, M.r, M.r * 0.85, 0, 0, Math.PI * 2); ctx.fill();
    // gotas no "vidro" (algumas escorrem)
    for (const d of M.gotas) {
      const x = M.x + d.x, y = M.y + d.y + d.dy;
      if (d.escorre) {
        ctx.strokeStyle = 'rgba(160,210,230,0.5)'; ctx.lineWidth = d.r * 0.6; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x, y - d.dy); ctx.lineTo(x, y); ctx.stroke();
      }
      const r = Math.max(1, Math.round(d.r));
      figura('gotaVidro' + r, x, y, r + 2, r + 2, () => {   // (leve.js)
        ctx.fillStyle = 'rgba(120,180,205,0.55)';
        ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(40,80,95,0.45)'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        ctx.beginPath(); ctx.arc(-r * 0.35, -r * 0.35, r * 0.3, 0, Math.PI * 2); ctx.fill();
      }, true);
    }
    ctx.restore();
  }
}
