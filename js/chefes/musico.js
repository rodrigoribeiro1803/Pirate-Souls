// ======================================================
//  MÚSICO FANTASMA
//  - maestro fantasma gordinho e roxo (cartola e fraque, violino) flutuando no alto da tela, tocando no ritmo (BPM)
//  - os inimigos são NOTAS MUSICAIS que nascem no compasso e pulsam na batida
//  - MELODIA: de tempos em tempos ele para, toca uma sequência de símbolos (um por batida)
//    e passa a vez ("Sua vez!"): as notas congelam e você tem que desenhar a sequência NA ORDEM.
//      acertou tudo -> "Bis!": dano grande e todas as notas da tela estouram
//      errou ou demorou -> "Desafinou!": ele solta mais notas
//  - FASE 2 (metade da vida): o ritmo acelera e a melodia fica com 4 símbolos
//  Sem as imagens, o músico e as notas são desenhados no código (provisório).
//  (carregue DEPOIS do chefes.js e ANTES do game.js)
// ======================================================

// ---------- Ajustes ----------
const MUSICO_HP = 30;                 // vida (cada nota estourada tira 1)
const MUSICO_BPM = [92, 124];         // ritmo na fase 1 e na fase 2 (batidas por minuto)
const MUSICO_NOTA_A_CADA = 2;         // nasce uma nota a cada quantas batidas
const MUSICO_MELODIA = [3, 4];        // símbolos na melodia (fase 1, fase 2)
const MUSICO_MELODIA_INTERVALO = [9, 12];   // segundos entre uma melodia e outra (sorteado)
const MUSICO_PRAZO = 2.4;             // segundos por símbolo para repetir a melodia
const MUSICO_BIS = 5;                 // dano extra quando você repete a melodia certinho
const MUSICO_DESAFINOU = 3;           // notas extras quando você erra
const MUSICO_FASE2 = 0.5;             // fração da vida em que o ritmo acelera
const NOTA_W = 96;                    // largura da nota na tela
const NOTA_TILE = 30;                 // tamanho do símbolo na cabeça da nota
const NOTA_CABECA = { x: -0.207, y: 0.296 };   // centro da cabeça da nota (fração da largura/altura, a partir do meio) — ajuste se trocar a imagem
const MUSICO_POSES = { tocando: 'musico-tocando.png', regendo: 'musico-regendo.png', dano: 'musico-dano.png' };

// ---------- Imagens ----------
function musImg(n) { const i = new Image(); i.src = 'assets/images/chefes/musico/' + n; return i; }
const MUS = {};
for (const [k, arq] of Object.entries(MUSICO_POSES)) MUS[k] = musImg(arq);
MUS.nota = musImg('nota.png');
const mOk = im => im && im.complete && im.naturalWidth > 0;

// ---------- Estado ----------
let musicoPulso = 0;          // batida (1 -> 0), para as notas pulsarem no ritmo
let musicoBrilho = [];        // símbolos acertados piscando na faixa da melodia

function musicoReset() { musicoPulso = 0; musicoBrilho = []; }
function musicoInit(b) {
  b.beatT = 0; b.batidas = 0; b.fase2 = false;
  b.melodiaIn = 5; b.seq = null; b.pose = 'parado';
}
const musSorteia = a => a[0] + Math.random() * (a[1] - a[0]);
const musBatida = b => 60 / (b.fase2 ? MUSICO_BPM[1] : MUSICO_BPM[0]);

// posição: flutua no alto, balançando no ritmo
function musicoGeom() {
  const b = boss, im = MUS.tocando;
  const prop = mOk(im) ? im.naturalHeight / im.naturalWidth : 1.35;
  const w = Math.min(W * 0.42, 180), h = w * prop;
  const t = (b && b.t) || 0;
  const x = W / 2 + Math.sin(t * 0.7) * Math.min(W * 0.12, 50);
  const y = 118 + h / 2 + Math.sin(t * 1.6) * 6;
  return { w: w, h: h, x: x, y: y, bottom: y + h / 2 };
}

// ---------- lógica ----------
function musicoTick(dt) {
  musicoPulso = Math.max(0, musicoPulso - dt * 3.5);
  for (const m of musicoBrilho) m.t += dt;
  musicoBrilho = musicoBrilho.filter(m => m.t < 0.6);
  if (!boss || boss.kind !== 'musico' || boss.phase !== 'fight') {   // acabou a luta: nada fica congelado
    for (const e of enemies) if (e.parada) e.parada = false;
  }
}

function novaNota(x, y) {
  return { x: Math.min(W - 40, Math.max(40, x)), y: y, sym: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)], seed: Math.random() * 6.28, kind: 'nota', born: 0 };
}
function musicoSolta(g) { enemies.push(novaNota(40 + Math.random() * (W - 80), BOSS_NASCE_Y)); }

function musicoFight(b, dt) {
  if (!b.fase2 && b.hp <= b.max * MUSICO_FASE2) {
    b.fase2 = true;
    floaters.push({ x: W / 2, y: H * 0.36, t: 0, text: 'Mais rápido!', col: '#D8B8FF' });
  }
  // batida
  b.beatT += dt;
  const bt = musBatida(b);
  let bateu = false;
  if (b.beatT >= bt) { b.beatT -= bt; b.batidas++; bateu = true; musicoPulso = 1; }

  const S = b.seq;
  if (!S) {
    b.pose = 'parado';
    if (bateu && b.batidas % MUSICO_NOTA_A_CADA === 0 && enemies.length < 7) spawnBossMinion();
    b.melodiaIn -= dt;
    if (b.melodiaIn <= 0 && b.beatT < 0.05) musicoComecaMelodia(b);
    return;
  }
  if (S.fase === 'mostra') {                      // toca a melodia, um símbolo por batida
    b.pose = 'parado';
    if (bateu) {
      if (S.mostrados < S.lista.length) { S.mostrados++; sfx('musicoNota'); }
      else { S.fase = 'vez'; S.prazo = MUSICO_PRAZO * S.lista.length; S.prazoMax = S.prazo; b.pose = 'regendo';
        floaters.push({ x: W / 2, y: musicoGeom().bottom + 110, t: 0, text: 'Sua vez!', col: '#F0DFFF' }); }
    }
  } else if (S.fase === 'vez') {
    b.pose = 'regendo';
    S.prazo -= dt;
    if (S.prazo <= 0) musicoErrou(b);
  }
}

function musicoComecaMelodia(b) {
  const n = b.fase2 ? MUSICO_MELODIA[1] : MUSICO_MELODIA[0];
  const lista = [];
  for (let i = 0; i < n; i++) {                   // sem o mesmo símbolo duas vezes seguidas
    const op = SYMBOLS.filter(s => s !== lista[i - 1]);
    lista.push(op[Math.floor(Math.random() * op.length)]);
  }
  b.seq = { fase: 'mostra', lista: lista, mostrados: 0, acertos: 0, prazo: 0, prazoMax: 1 };
  for (const e of enemies) if (e.kind === 'nota') e.parada = true;   // a música para: as notas congelam
  sfx('chefeAviso');
}
function musicoFimMelodia(b) {
  b.seq = null; b.pose = 'parado';
  b.melodiaIn = musSorteia(MUSICO_MELODIA_INTERVALO) * (b.fase2 ? 0.8 : 1);
  for (const e of enemies) e.parada = false;
}
function musicoErrou(b) {
  musicoFimMelodia(b);
  sfx('musicoErro'); shake = Math.max(shake, 0.2);
  floaters.push({ x: W / 2, y: musicoGeom().bottom + 110, t: 0, text: 'Desafinou!', col: '#FF8A8A' });
  for (let i = 0; i < MUSICO_DESAFINOU && enemies.length < 9; i++) {
    const e = novaNota(40 + Math.random() * (W - 80), BOSS_NASCE_Y);
    e.born = -0.12 * i; enemies.push(e);
  }
}
function musicoAcertou(b) {
  musicoFimMelodia(b);
  sfx('musicoAcerto');
  floaters.push({ x: W / 2, y: musicoGeom().bottom + 110, t: 0, text: 'Bis!', col: '#FFE35A' });
  bossDamage(MUSICO_BIS);
  // todas as notas da tela estouram junto (cada uma também tira vida)
  const notas = enemies.filter(e => e.kind === 'nota' && !e.doomed);
  notas.forEach((e, i) => { e.doomed = true; setTimeout(() => popEnemy(e), 90 * i); });
}

// o jogador desenhou um símbolo (game.js chama no hit): vale para a melodia na vez dele
function musicoHit(sym) {
  const b = boss;
  if (!b || b.kind !== 'musico' || b.phase !== 'fight' || !b.seq || b.seq.fase !== 'vez') return;
  const S = b.seq;
  if (sym === S.lista[S.acertos]) {
    musicoBrilho.push({ i: S.acertos, t: 0 });
    S.acertos++;
    sfx('musicoNota');
    if (S.acertos >= S.lista.length) musicoAcertou(b);
  } else musicoErrou(b);
}

function notaBurst(t) {
  for (let i = 0; i < 12; i++) {
    const a = Math.random() * Math.PI * 2, v = 90 + Math.random() * 190;
    debris.push({ x: t.x, y: t.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 90, rot: 0, vr: 0,
      dw: 4 + Math.random() * 7, dh: 0, col: Math.random() < 0.5 ? '#B98CFF' : '#E8D8FF', round: true, life: 0.6, t: 0 });
  }
}

// ---------- desenho ----------
// músico provisório (enquanto não existem as imagens): maestro fantasma gordinho e roxo, de cartola, com violino
function musicoProvisorio(g, pose) {
  const w = g.w, h = g.h, borda = '#1a0e2a';
  ctx.save();
  ctx.lineWidth = 3; ctx.strokeStyle = borda; ctx.lineJoin = 'round';
  // corpo redondo de fantasma roxo (cauda em fiapo)
  ctx.fillStyle = 'rgba(176,132,240,0.9)';
  ctx.beginPath();
  ctx.ellipse(0, -h * 0.02, w * 0.34, h * 0.26, 0, Math.PI, 0);
  ctx.quadraticCurveTo(w * 0.3, h * 0.28, w * 0.02 + Math.sin(clock * 3) * 10, h * 0.48);
  ctx.quadraticCurveTo(-w * 0.12, h * 0.3, -w * 0.34, -h * 0.02);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  // fraque preto e gravata-borboleta vermelha
  ctx.fillStyle = '#1c1428';
  ctx.beginPath(); ctx.moveTo(-w * 0.3, -h * 0.06); ctx.lineTo(-w * 0.06, -h * 0.02); ctx.lineTo(-w * 0.12, h * 0.26); ctx.lineTo(-w * 0.32, h * 0.12); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(w * 0.3, -h * 0.06); ctx.lineTo(w * 0.06, -h * 0.02); ctx.lineTo(w * 0.12, h * 0.26); ctx.lineTo(w * 0.32, h * 0.12); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#C8322A';
  ctx.beginPath(); ctx.moveTo(0, -h * 0.07); ctx.lineTo(-w * 0.09, -h * 0.11); ctx.lineTo(-w * 0.09, -h * 0.03); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -h * 0.07); ctx.lineTo(w * 0.09, -h * 0.11); ctx.lineTo(w * 0.09, -h * 0.03); ctx.closePath(); ctx.fill(); ctx.stroke();
  // rosto redondo, olhos fechados e bigodão branco
  ctx.fillStyle = 'rgba(200,165,250,1)'; ctx.beginPath(); ctx.arc(0, -h * 0.26, w * 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = borda; ctx.lineWidth = 2.5;
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    if (pose === 'dano') { ctx.arc(sd * w * 0.07, -h * 0.29, w * 0.035, 0, Math.PI * 2); }
    else if (pose === 'regendo') { ctx.arc(sd * w * 0.07, -h * 0.29, w * 0.03, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); }
    else ctx.arc(sd * w * 0.07, -h * 0.3, w * 0.035, 0.2, Math.PI - 0.2);
    ctx.stroke();
  }
  ctx.fillStyle = '#F4F0FF'; ctx.lineWidth = 2;
  for (const sd of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(0, -h * 0.22);
    ctx.quadraticCurveTo(sd * w * 0.12, -h * 0.27, sd * w * 0.2, -h * 0.22);
    ctx.quadraticCurveTo(sd * w * 0.16, -h * 0.2, sd * w * 0.21, -h * 0.25);
    ctx.quadraticCurveTo(sd * w * 0.1, -h * 0.17, 0, -h * 0.2); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  // cartola torta
  ctx.save(); ctx.translate(w * 0.03, -h * 0.43); ctx.rotate(0.18);
  ctx.fillStyle = '#16101e'; ctx.lineWidth = 3;
  ctx.fillRect(-w * 0.1, -h * 0.13, w * 0.2, h * 0.13); ctx.strokeRect(-w * 0.1, -h * 0.13, w * 0.2, h * 0.13);
  ctx.fillRect(-w * 0.16, -h * 0.01, w * 0.32, h * 0.03); ctx.strokeRect(-w * 0.16, -h * 0.01, w * 0.32, h * 0.03);
  ctx.restore();
  // violino e arco
  ctx.save();
  if (pose === 'regendo') { ctx.translate(-w * 0.3, h * 0.05); ctx.rotate(0.4); }
  else { ctx.translate(w * 0.14, -h * 0.12); ctx.rotate(0.6); }
  ctx.fillStyle = '#8A4A1E'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, 0, w * 0.08, w * 0.15, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#2a1a10'; ctx.fillRect(-2, -w * 0.3, 4, w * 0.16);
  ctx.restore();
  ctx.strokeStyle = '#E6D3A0'; ctx.lineWidth = 2.5;
  const arco = pose === 'regendo' ? 0 : Math.sin(clock * 8) * w * 0.08;
  ctx.beginPath();
  if (pose === 'regendo') { ctx.moveTo(w * 0.25, -h * 0.02); ctx.lineTo(w * 0.42, -h * 0.4); }
  else { ctx.moveTo(-w * 0.3 + arco, -h * 0.02); ctx.lineTo(w * 0.3 + arco, -h * 0.2); }
  ctx.stroke();
  ctx.restore();
}

function drawMusico() {
  const b = boss;
  if (b.phase === 'entry' && b.t < 1.0) return;
  const g = musicoGeom();
  let x = g.x, y = g.y, alpha = 1;
  if (b.phase === 'entry') { const u = bossEase((b.t - 1.0) / 1.2); alpha = u; y -= (1 - u) * 60; }   // aparece no ar
  if (b.phase === 'dying' || b.phase === 'out') {   // se desfaz em notas, subindo
    const d = b.phase === 'out' ? 2.6 + b.outT : b.dyingT;
    y -= d * d * 16; alpha = Math.max(0, 1 - d / 2.6);
    if (Math.random() < 0.35) debris.push({ x: x + (Math.random() - 0.5) * g.w * 0.6, y: y, vx: (Math.random() - 0.5) * 60, vy: -60 - Math.random() * 60, rot: 0, vr: 0,
      dw: 4 + Math.random() * 5, dh: 0, col: '#B98CFF', round: true, life: 0.8, t: 0 });
  }
  let pose = b.phase === 'fight' && b.pose === 'regendo' ? 'regendo' : 'tocando';
  if (b.hurt > 0 && b.phase === 'fight') pose = 'dano';
  if (b.hurt > 0) x += Math.sin(clock * 80) * 4 * Math.min(1, b.hurt / 0.25);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  // brilho roxo em volta (pulsa na batida)
  const r = g.w * (0.85 + musicoPulso * 0.08);
  const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
  gr.addColorStop(0, 'rgba(185,140,255,' + (0.22 + musicoPulso * 0.12) + ')'); gr.addColorStop(1, 'rgba(185,140,255,0)');
  ctx.fillStyle = gr; ctx.fillRect(-r, -r, r * 2, r * 2);
  const balanco = pose === 'tocando' ? Math.sin(b.t * Math.PI * 2 / (b.fase2 ? 60 / MUSICO_BPM[1] : 60 / MUSICO_BPM[0]) / 2) * 0.04 : 0;   // balança no ritmo
  ctx.rotate(balanco);
  const pulse = 1 + (b.hurt > 0 ? 0.05 * (b.hurt / 0.25) : 0) + musicoPulso * 0.015;
  ctx.scale(pulse, pulse);
  const im = mOk(MUS[pose]) ? MUS[pose] : mOk(MUS.tocando) ? MUS.tocando : null;
  const u = g.w / 380;   // as poses têm 380x550; a do maestro regendo tem 400x610 (arco erguido), com o corpo no mesmo lugar
  if (im && im === MUS.regendo) ctx.drawImage(im, -g.w / 2 - 10 * u, -g.h / 2 - 56 * u, 400 * u, 610 * u);
  else if (im) ctx.drawImage(im, -g.w / 2, -g.h / 2, g.w, g.h);
  else musicoProvisorio(g, pose);
  ctx.restore();
}

// nota musical com o símbolo na cabeça
function drawNota(e) {
  const sc = e.born !== undefined ? easeBack(Math.max(0, e.born) / 0.3) : 1;
  if (sc <= 0.01) return;
  const w = NOTA_W, im = MUS.nota;
  const h = mOk(im) ? w * im.naturalHeight / im.naturalWidth : w * 1.3;
  const dança = e.parada ? 0 : Math.sin(clock * 3 + e.seed);
  ctx.save();
  ctx.translate(e.x + dança * 7, e.y);
  if (e.parada) ctx.globalAlpha = 0.75 + Math.sin(clock * 6) * 0.1;   // congelada na vez da melodia
  const r = w * 0.75;
  const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
  gr.addColorStop(0, 'rgba(185,140,255,0.35)'); gr.addColorStop(1, 'rgba(185,140,255,0)');
  ctx.fillStyle = gr; ctx.fillRect(-r, -r, r * 2, r * 2);
  const p = 1 + (e.parada ? 0 : musicoPulso * 0.12);
  ctx.scale(sc * p, sc * p);
  ctx.rotate(dança * 0.1);
  const cx = NOTA_CABECA.x * w, cy = NOTA_CABECA.y * h;
  if (mOk(im)) ctx.drawImage(im, -w / 2, -h / 2, w, h);
  else {
    ctx.strokeStyle = '#120c22'; ctx.lineWidth = 3;
    ctx.fillStyle = '#9A6AF0';
    ctx.beginPath(); ctx.ellipse(cx, cy, w * 0.3, w * 0.24, -0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillRect(cx + w * 0.22, -h * 0.45, 6, cy + h * 0.45); ctx.strokeRect(cx + w * 0.22, -h * 0.45, 6, cy + h * 0.45);
    ctx.beginPath(); ctx.moveTo(cx + w * 0.22 + 6, -h * 0.45); ctx.quadraticCurveTo(cx + w * 0.55, -h * 0.25, cx + w * 0.42, -h * 0.05);
    ctx.quadraticCurveTo(cx + w * 0.4, -h * 0.25, cx + w * 0.22 + 6, -h * 0.28); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#EDE2FF'; ctx.beginPath(); ctx.ellipse(cx, cy, w * 0.21, w * 0.16, -0.35, 0, Math.PI * 2); ctx.fill();
  }
  drawSymbolTile(e.sym, cx, cy, NOTA_TILE);
  ctx.restore();
}

// faixa da melodia (embaixo do músico): os símbolos aparecendo e o tempo da sua vez
function drawMusicoFX() {
  const b = boss && boss.kind === 'musico' ? boss : null;
  if (!b || !b.seq || b.phase !== 'fight') return;
  const S = b.seq, n = S.lista.length, T = 48, gap = 12;
  const larg = n * T + (n - 1) * gap + 28, alt = T + 30;
  const g = musicoGeom();
  const x0 = W / 2 - larg / 2, y0 = Math.min(g.bottom + 10, H * 0.55);
  ctx.save();
  ctx.fillStyle = 'rgba(20,12,36,0.78)'; ctx.strokeStyle = '#B98CFF'; ctx.lineWidth = 2.5;
  rrect(x0, y0, larg, alt, 14); ctx.fill(); ctx.stroke();
  for (let i = 0; i < n; i++) {
    const cx = x0 + 14 + T / 2 + i * (T + gap), cy = y0 + 8 + T / 2;
    const visivel = S.fase === 'vez' || i < S.mostrados;
    const feito = S.fase === 'vez' && i < S.acertos, atual = S.fase === 'vez' && i === S.acertos;
    const novo = S.fase === 'mostra' && i === S.mostrados - 1;
    ctx.fillStyle = feito ? 'rgba(120,220,140,0.45)' : atual ? 'rgba(240,223,255,' + (0.25 + 0.15 * Math.sin(clock * 10)) + ')' : 'rgba(255,255,255,0.08)';
    rrect(cx - T / 2, cy - T / 2, T, T, 10); ctx.fill();
    if (visivel) {
      const s = novo ? 1 + musicoPulso * 0.25 : 1;
      ctx.globalAlpha = feito ? 0.55 : 1;
      drawSymbolTile(S.lista[i], cx, cy, T * 0.78 * s);
      ctx.globalAlpha = 1;
    } else {
      ctx.fillStyle = 'rgba(240,223,255,0.35)';
      ctx.beginPath(); ctx.arc(cx, cy, 4, 0, Math.PI * 2); ctx.fill();
    }
    const br = musicoBrilho.find(m => m.i === i);
    if (br) { ctx.strokeStyle = 'rgba(255,240,140,' + (1 - br.t / 0.6) + ')'; ctx.lineWidth = 4; rrect(cx - T / 2 - 3, cy - T / 2 - 3, T + 6, T + 6, 12); ctx.stroke(); }
  }
  // tempo da sua vez
  if (S.fase === 'vez') {
    const f = Math.max(0, S.prazo / S.prazoMax);
    ctx.fillStyle = 'rgba(255,255,255,0.15)'; rrect(x0 + 14, y0 + alt - 13, larg - 28, 6, 3); ctx.fill();
    ctx.fillStyle = f < 0.3 ? '#FF8A8A' : '#D8B8FF'; rrect(x0 + 14, y0 + alt - 13, (larg - 28) * f, 6, 3); ctx.fill();
  }
  ctx.restore();
}
