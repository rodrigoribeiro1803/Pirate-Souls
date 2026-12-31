'use strict';
// ======================================================
//  GOLPE ESPECIAL dos chefes do Capítulo 1 (o contra-ataque que o Capítulo 2 já tem)
//  Com metade da vida, o chefe para de soltar bichos, espera o mar limpar e ataca com um símbolo só.
//  Desenhou antes de o anel fechar: o golpe volta nele. Não desenhou: perde uma vida.
//  Enquanto dura, nada mais cai e nenhum outro ataque acontece (nunca dois tempos correndo juntos).
//  Cada chefe entra na lista ESPECIAL com o seu jeito. (carregue DEPOIS de impacto.js e ANTES de game.js)
// ======================================================
const ESP_PRIMEIRO = 1.4;             // segundos depois da fúria até o primeiro
const ESP_CADA = [9, 12];             // segundos entre um e outro (sorteado)
const ESP_GRACA = 0.7;                // o tiro certo que já saiu do canhão ainda salva

// ---------- Sereia: a poção gigante ----------
const POCAO_AVISO = 1.1, POCAO_VOO = 2.7, POCAO_VOLTA = 0.5, POCAO_DANO = 3;
const POCAO_BOJO = 0.635;             // onde fica o centro do bojo na arte (o símbolo vai ali)
const POCAO_LUZ = [[0, '222,170,255', 0.95], [0.4, '170,80,240', 0.45], [1, '130,40,220', 0]];
function pocaoMao() { const g = sereiaGeom(), P = SEREIA_POSES.preparando; return { x: g.x + (POTION_IN_HAND.x - P.ax) * g.s, y: g.y + (POTION_IN_HAND.y - P.ay) * g.s }; }
function pocaoPonto(E) {               // centro do bojo e largura
  const m = pocaoMao(), alto = { x: Math.min(W - 70, Math.max(70, W * 0.5)), y: sereiaGeom().bottom + 26 }, fim = { x: CAP_X() + 26, y: shipMetrics().deckY - 96 };
  if (E.fase === 'aviso') { const u = impEase(E.t / POCAO_AVISO); return { x: m.x + (alto.x - m.x) * u, y: m.y + (alto.y - m.y) * u - Math.sin(u * 3.14) * 30, w: 34 + 66 * u, giro: Math.sin(E.t * 9) * 0.1 }; }
  if (E.fase === 'vem') { const u = Math.min(1, E.t / POCAO_VOO), v = u * (0.55 + 0.45 * u); return { x: alto.x + (fim.x - alto.x) * v + Math.sin(E.t * 2.6) * 26 * (1 - v), y: alto.y + (fim.y - alto.y) * v, w: 100 + 14 * v, giro: Math.sin(E.t * 3.4) * 0.16 }; }
  const g = sereiaGeom(), u = Math.min(1, E.t / POCAO_VOLTA), p = E.de;
  return { x: p.x + (g.x - p.x) * u, y: p.y + (g.y - p.y) * u - Math.sin(u * 3.14) * 46, w: p.w * (1 - 0.35 * u), giro: p.giro + u * 9.4 };
}
let espNuvens = [];                    // clarão e fumaça do estouro { x, y, t, cor }
function pocaoEstoura(x, y, w, n) {    // a própria arte do frasco parte em cacos; o líquido e a fumaça saem dela
  const h = w * 298 / 200, C = 4, L = 5, nos = [];
  if (ok(potionImg)) {
    for (let j = 0; j <= L; j++) for (let i = 0; i <= C; i++) nos.push([(i / C - 0.5 + (i % C ? (Math.random() - 0.5) * 0.12 : 0)) * w, (j / L - 0.5 + (j % L ? (Math.random() - 0.5) * 0.1 : 0)) * h]);
    for (let j = 0; j < L; j++) for (let i = 0; i < C; i++) {
      const q = [nos[j * 5 + i], nos[j * 5 + i + 1], nos[j * 5 + i + 6], nos[j * 5 + i + 5]], cx = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, cy = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4, a = Math.atan2(cy - h * 0.1, cx) + (Math.random() - 0.5) * 0.6, v = 130 + Math.random() * 260;
      debris.push({ x: x + cx, y: y + cy - h * 0.13, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 150, rot: 0, vr: (Math.random() - 0.5) * 12, pts: q.map(p => ({ x: p[0] - cx, y: p[1] - cy })), cx: cx, cy: cy, bw: w, bh: h, img: potionImg, life: 1, t: 0 });
    }
  }
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.28, v = 90 + Math.random() * 300, r = 5 + Math.random() * 10;
    debris.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 130, rot: 0, vr: 0, dw: r, dh: r, col: ['#8E2FC4', '#B65BEA', '#E0A8FF'][i % 3], round: true, life: 0.9, t: 0 });
  }
  espNuvens.push({ x: x, y: y, t: 0, r: w });
}
function especialTick(dt) { if (espNuvens.length) { espNuvens.forEach(q => q.t += dt); espNuvens = espNuvens.filter(q => q.t < 0.9); } }
function especialNuvens() {
  for (const q of espNuvens) {
    const u = q.t / 0.9, s = 1 - Math.pow(1 - u, 3);
    for (let i = 0; i < 8; i++) { const a = i * 0.785 + 0.3, d = q.r * 1.15 * s * (0.7 + 0.4 * espadaAcaso(i + 5)); nevoaBola(ctx, i % 2 ? '120,50,180' : '176,96,230', q.x + Math.cos(a) * d, q.y + Math.sin(a) * d * 0.8 - u * 26, q.r * (0.42 + 0.4 * s), 0.6 * (1 - u)); }
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    luzBola(ctx, 'pocaoGrande', POCAO_LUZ, q.x, q.y, q.r * (1 + 1.6 * s), Math.pow(1 - u, 1.5)); nevoaBola(ctx, '255,235,255', q.x, q.y, q.r * 0.9, Math.max(0, 1 - u * 4.5)); ctx.restore();
  }
}

const ESPECIAL = {
  sereia: {
    aviso: POCAO_AVISO, vem: POCAO_VOO, volta: POCAO_VOLTA,
    segura(b) { if (b.pose === 'parada') b.atkIn = Math.max(b.atkIn, 0.6); },
    pode: b => b.pose === 'parada' && !potions.length && blurT <= 0,
    comeca(b) { b.pose = 'preparando'; b.poseT = 0; },
    parte(b) { b.pose = 'arremesso'; b.poseT = 0; sfx('pocaoLanca'); },
    mexe(b, E) {
      const p = pocaoPonto(E); if (E.alvo) { E.alvo.x = p.x; E.alvo.y = p.y; }
      if (E.fase === 'aviso' && E.t > 0.3) b.pose = 'arremesso'; if (E.fase === 'vem' && E.t > 0.6) b.pose = 'parada';
      if (Math.random() < 0.35) debris.push({ x: p.x + (Math.random() - 0.5) * p.w, y: p.y, vx: (Math.random() - 0.5) * 30, vy: -30 - Math.random() * 50, g: -40, rot: 0, vr: 0, bub: 2.5 + Math.random() * 5, life: 0.8, t: 0 });
    },
    rebate(b, E) { E.de = pocaoPonto(E); sfx('pocaoLanca'); },
    acerta(b) { const g = sereiaGeom(); pocaoEstoura(g.x, g.y, 66, 22); sfx('pocaoSplash'); b.pose = 'parada'; bossDamage(POCAO_DANO); b.hurt = 0.6; impacto(0.32, [40, 30, 70]); },
    falha(b, E) { const p = pocaoPonto(E); pocaoEstoura(p.x, p.y, p.w, 26); potionFlash = 0.35; sfx('pocaoSplash'); b.pose = 'parada'; },
    desenha(b, E) {
      const p = pocaoPonto(E), h = p.w * 298 / 200, f = 0.85 + 0.15 * Math.sin(clock * 11);
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      luzBola(ctx, 'pocaoGrande', POCAO_LUZ, p.x, p.y, p.w * (1.15 + 0.1 * f), 0.85 * f);
      if (E.fase === 'volta') for (let i = 1; i < 4; i++) { const q = pocaoPonto({ fase: 'volta', de: E.de, t: Math.max(0, E.t - i * 0.045) }); luzBola(ctx, 'pocaoVolta', [[0, '255,240,180', 0.9], [0.5, '255,190,80', 0.35], [1, '255,150,40', 0]], q.x, q.y, p.w * (0.8 - i * 0.12), 0.6 - i * 0.13); }
      if (E.fase === 'aviso') for (let i = 0; i < 6; i++) { const u = (E.t * 1.5 + i / 6) % 1, a = i * 1.05 + E.t * 3, r = p.w * (1.7 - 1.3 * u); luzBola(ctx, 'pocaoGrande', POCAO_LUZ, p.x + Math.cos(a) * r, p.y + Math.sin(a) * r, 9, u); }   // a magia entra no frasco
      ctx.restore();
      if (ok(potionImg)) { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.giro); ctx.drawImage(potionImg, -p.w / 2, -h * POCAO_BOJO, p.w, h); ctx.restore(); }
    }
  }
};

// ---------- o ritmo (bossUpdate, chefes.js): true = o especial está no comando ----------
function especialLuta(b, dt) {
  const S = ESPECIAL[b.kind]; if (!S || !b.furiou) return false;
  if (!b.esp) licaoCarrega();
  const E = b.esp || (b.esp = { fase: '', t: 0, em: ESP_PRIMEIRO });
  E.t += dt;
  if (!E.fase) {
    E.em -= dt; if (E.em > 0) return false;
    b.spawnIn = Math.max(b.spawnIn, 0.4); S.segura(b);      // os bichos param de nascer e o mar limpa
    if (enemies.length || !S.pode(b)) return false;
    E.fase = 'aviso'; E.t = 0; E.sombra = 0; S.comeca(b); sfx('chefeAviso');
    b.alvo = E.alvo = { kind: 'alvoChefe', sym: SYMBOLS.filter(s => s !== E.antes)[Math.floor(Math.random() * (SYMBOLS.length - (E.antes ? 1 : 0)))], x: 0, y: 0, doomed: false, t: 0 }; E.antes = E.alvo.sym;
  }
  if (E.alvo) E.alvo.t += dt;
  if (E.fase === 'aviso' && E.t >= S.aviso) { E.fase = 'vem'; E.t = 0; S.parte(b); }
  else if (E.fase === 'vem' && E.t >= S.vem && !(E.alvo.doomed && E.t < S.vem + ESP_GRACA)) {
    S.falha(b, E); especialAcaba(b);
    lives--; shake = 0.4; capReact('dano', 0.7); sfx('vida'); impacto(0.35, [60, 40, 60]);
    return true;
  } else if (E.fase === 'volta' && E.t >= S.volta) { especialAcaba(b); S.acerta(b); return true; }
  S.mexe(b, E);
  return true;
}
function especialAcaba(b) { const E = b.esp; E.fase = ''; E.t = 0; E.em = ESP_CADA[0] + Math.random() * (ESP_CADA[1] - ESP_CADA[0]); b.alvo = E.alvo = null; b.spawnIn = 0.7; }
const especialVale = () => boss && boss.phase === 'fight' && boss.esp && boss.esp.fase ? boss.esp : null;
function especialAlvo(sym) { const E = especialVale(); return E && E.alvo && !E.alvo.doomed && E.alvo.sym === sym ? E.alvo : null; }   // hit (game.js)
function especialAcerto(t) {           // o tiro chegou no golpe (popEnemy, game.js)
  const E = especialVale(); if (!E || E.alvo !== t) return;
  ESPECIAL[boss.kind].rebate(boss, E); E.fase = 'volta'; E.t = 0; boss.alvo = E.alvo = null;
  sfx('contraAtaque'); impacto(0.25, 60); capReact('comemorando', 0.7); minoFaisca(t.x, t.y, 16);
  floaters.push({ x: Math.min(W - 90, Math.max(90, t.x)), y: t.y - 74, t: 0, text: 'Contra-ataque!', col: '#FFD773' });
}
const especialLicao = b => !!ESPECIAL[b.kind] && !!b.esp && b.esp.fase === 'vem' && b.esp.t > 0.25;   // a lição do contra-ataque (terra.js), se o jogador ainda não a viu

// ---------- desenho ----------
let espSombra = 0;                     // o cenário escurece atrás do chefe: só o golpe fica aceso
function especialFundo() {
  const E = especialVale(); espSombra += ((E && E.fase !== 'volta' ? 1 : 0) - espSombra) * 0.08;
  if (!boss) espSombra = 0; if (espSombra < 0.02) return;
  ctx.fillStyle = 'rgba(16,6,34,' + (0.5 * espSombra).toFixed(3) + ')'; ctx.fillRect(-40, -40, W + 80, H + 80);
}
function especialFX() {
  especialNuvens();
  const E = especialVale(); if (!E) return;
  const S = ESPECIAL[boss.kind]; S.desenha(boss, E);
  if (!E.alvo) return;
  chefeAnel(E.alvo, Math.min(1, ((E.fase === 'vem' ? S.aviso : 0) + E.t) / (S.aviso + S.vem))); chefeAlvo(E.alvo);
}
