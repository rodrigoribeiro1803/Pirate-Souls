// ======================================================
//  MINOTAURO (Capítulo 2, Labirinto de Pedra) — luta em terra (terra.js) com CONTRA-ATAQUE
//  - raspa o casco no chão (aviso) e INVESTE contra o Jasper com um símbolo na testa
//  - símbolo desenhado a tempo = contra-ataque: o Jasper desvia, ele bate na parede e fica TONTO
//  - só tonto ele leva dano: cada símbolo acertado tira 1 de vida e aparece outro
//  - não desenhou: a chifrada tira 1 vida do Jasper
//  - a batida na parede derruba barris do teto (estourar barril não tira vida dele)
//  - FASE 2 (metade da vida): investe mais rápido e às vezes o símbolo muda no meio do caminho
//  Artes: assets/images/chefes/minotauro/ (todas as poses estão na mesma escala; em pé ele corre de FRENTE, deitado corre de lado)
//  (carregue DEPOIS do terra.js e ANTES do game.js)
// ======================================================

// ---------- Ajustes ----------
const MINO_HP = 18;                    // vida (cada golpe com ele tonto tira 1)
const MINO_FASE2 = 0.5;                // fração da vida em que a fase 2 começa
const MINO_DESCANSO = [1.4, 0.8];      // segundos parado entre uma investida e outra (fase 1, fase 2)
const MINO_AVISO = 1.0;                // segundos raspando o casco
const MINO_INVESTE = [2.7, 2.0];       // segundos até alcançar o Jasper (é o tempo para desenhar)
const MINO_TONTO = [3.8, 3.3];         // segundos tonto
const MINO_PASSO = 13;                 // ritmo do galope (uma passada a cada PI / 13 s)
const MINO_TROCA = 0.45;               // fase 2: chance de o símbolo mudar no meio da investida
const MINO_BARRIS = [2, 3];            // barris que caem do teto a cada batida
const MINO_ALTURA = 235;               // altura dele em pé, com os chifres (o Jasper tem 175)
const MINO_PE_Y = 0.60;                // onde ele pisa (fração da altura da arte do fundo)
const MINO_FOGO = [{ x: 0.214, y: 0.50 }, { x: 0.794, y: 0.50 }];   // as duas tochas no fundo
// cada pose: altura em px na arte, meio dos pés (x), testa (onde fica o símbolo) e olhos, em fração da imagem
const MINO_POSES = {
  parado:    { h: 640, px: 0.50, testa: { x: 0.42, y: 0.07 }, olhos: [{ x: 0.29, y: 0.19 }, { x: 0.44, y: 0.19 }] },
  investida: { h: 525, px: 0.61, testa: { x: 0.20, y: 0.10 }, olhos: [{ x: 0.203, y: 0.25 }] },
  // de frente (tela em pé): px = focinho, para a cabeça não pular de um passo para o outro
  'raspa-frente': { h: 560, px: 0.49, testa: { x: 0.474, y: 0.09 }, olhos: [{ x: 0.408, y: 0.237 }, { x: 0.534, y: 0.237 }] },
  'corre-1': { h: 614, px: 0.494, testa: { x: 0.494, y: 0.03 }, olhos: [{ x: 0.423, y: 0.217 }, { x: 0.554, y: 0.217 }] },
  'corre-2': { h: 614, px: 0.534, testa: { x: 0.534, y: 0.03 }, olhos: [{ x: 0.469, y: 0.217 }, { x: 0.597, y: 0.217 }] },
  tonto:     { h: 640, px: 0.50, testa: { x: 0.42, y: 0.07 }, olhos: [] },
  dano:      { h: 627, px: 0.60, testa: { x: 0.62, y: 0.09 }, olhos: [] }
};

// ---------- Imagens (só baixam quando a ilha dele começa) ----------
const MINO = {};
function minoCarrega() {
  if (MINO.parado) return;
  const cria = p => { const i = new Image(); i.src = 'assets/images/' + p; return i; };
  for (const k in MINO_POSES) MINO[k] = cria('chefes/minotauro/minotauro-' + k + '.png');
  vivoLiga(MINO.parado, 'minotauro/minotauro-parado'); vivoLiga(MINO.tonto, 'minotauro/minotauro-tonto'); vivoLiga(MINO['raspa-frente'], 'minotauro/minotauro-raspa-frente');
  MINO.fundo = cria('fundos/fundo-minotauro-base.jpg'); cenaLiga(MINO.fundo, 'minotauro', cria);
}
const minoOk = im => !!im && im.complete && im.naturalWidth > 0;

// ---------- Estado (fica no boss: some junto com ele) ----------
// passo: parado | raspa | investe | desvia | tonto | acerta | recua
function minoReset() {}
function minoInit(b) {
  minoCarrega(); terraCarrega('espada');
  const c = minoCasa();
  Object.assign(b, { passo: 'parado', passoT: 0, fase2: false, alvo: null, x: c.x, pe: c.pe, esc: 1, de: null, golpe: false, cai: [], vez: 0, dur: 0, troca: false, paredeDir: terraLado() > 0 });
}
// lugares: a casa dele, o Jasper e a parede em que ele bate (alterna: numa vez passa direto e bate no pilar da esquerda; na outra o golpe joga ele de volta no da direita)
function minoAltura() { const lado = terraLado(), c = minoCasa(); return Math.max(110, Math.min(c.pe - (lado ? 82 : 122), MINO_ALTURA)); }
function minoCasa() {
  const F = terraFundoRet(), lado = terraLado(), deck = shipMetrics().deckY;
  return lado ? { x: W / 2 + lado * 0.95, pe: deck + 14, esc: 1 } : { x: W * 0.62, pe: Math.min(F.y + F.h * MINO_PE_Y, deck - 62), esc: 1 };
}
function minoNoJasper() { const deck = shipMetrics().deckY; return terraLado() ? { x: CAP_X() + 120, pe: deck + 16, esc: 1.04 } : { x: CAP_X() + 92, pe: deck - 6, esc: 1.25 }; }
function minoParede() {
  const c = minoCasa(), deck = shipMetrics().deckY, dir = boss.paredeDir;
  if (terraLado()) {                                    // (tela larga: ele vai até o pilar de verdade)
    const F = terraFundoRet(), pilar = i => F.x + MINO_FOGO[i].x * F.w;
    return { x: dir ? Math.min(W - 70, Math.max(c.x + 22, pilar(1) - 60)) : Math.max(74, Math.min(CAP_X() - 165, pilar(0) + 60)), pe: deck + 20, esc: 1 };
  }
  const m = Math.max(78, W * 0.24);
  return { x: dir ? W - m : m, pe: c.pe + (deck - c.pe) * 0.18, esc: 1.04 };
}
function minoGeom() {
  const h = minoAltura() * boss.esc;
  return { w: h * 0.62, h: h, x: boss.x, y: boss.pe - h * 0.62, pe: boss.pe, bottom: boss.pe };
}
function minoPose(b) {
  if (b.phase === 'dying' || b.phase === 'out' || (b.hurt > 0 && b.passo === 'tonto')) return 'dano';
  if (b.passo === 'desvia' && b.paredeDir) return 'dano';
  if (!terraLado()) {
    if (b.passo === 'raspa') return 'raspa-frente';
    if (b.passo === 'investe') return Math.floor(b.passoT * MINO_PASSO / Math.PI) % 2 ? 'corre-2' : 'corre-1';   // uma perna em cada passada
    if (b.passo === 'acerta') return 'corre-1';
  }
  return { raspa: 'investida', investe: 'investida', desvia: 'investida', acerta: 'investida', tonto: 'tonto' }[b.passo] || 'parado';
}
// ponto da arte (fração) na tela
function minoPonto(b, pose, p) {
  const P = MINO_POSES[pose], im = MINO[pose], u = minoAltura() * b.esc / 640, h = P.h * u, w = minoOk(im) ? h * im.naturalWidth / im.naturalHeight : h;
  return { x: b.x + (p.x - P.px) * w, y: b.pe - h + p.y * h };
}

// ---------- lógica ----------
function minoVai(b, passo) { if (b.passo === 'investe' && typeof Som !== 'undefined') Som.calar('minotauroCorre'); b.passo = passo; b.passoT = 0; b.de = { x: b.x, pe: b.pe, esc: b.esc }; }
function minoEntre(b, para, u) { b.x = b.de.x + (para.x - b.de.x) * u; b.pe = b.de.pe + (para.pe - b.de.pe) * u; b.esc = b.de.esc + (para.esc - b.de.esc) * u; }
function minoSimbolo(fora) { const l = SYMBOLS.filter(s => s !== fora); return l[Math.floor(Math.random() * l.length)]; }
function minoNovoAlvo(b) { b.alvo = { kind: 'alvoChefe', sym: minoSimbolo(b.alvo && b.alvo.sym), x: b.x, y: b.pe - 150, doomed: false, t: 0 }; }
function minoLetra(b, text, col) { const g = minoGeom(); floaters.push({ x: Math.min(W - 90, Math.max(90, g.x)), y: Math.max(terraLado() ? 185 : 150, g.pe - g.h - 18), t: 0, text: text, col: col }); }

function minoTick(dt) {
  const b = boss;
  if (!b || b.kind !== 'minotauro') return;
  if (b.phase === 'entry') { const c = minoCasa(); b.x = c.x; b.pe = c.pe; }   // (a tela pode girar)
  if (b.phase !== 'fight') { b.alvo = null; return; }
  if (b.alvo) { b.alvo.t += dt; const pose = b.passo === 'tonto' ? 'tonto' : minoPose(b), p = minoPonto(b, pose, MINO_POSES[pose].testa); b.alvo.x = p.x; b.alvo.y = p.y; }
}
function minoFight(b, dt) {
  const f = b.fase2 ? 1 : 0;
  b.passoT += dt;
  // barris que a batida derrubou do teto
  for (const c of b.cai) c.in -= dt;
  for (const c of b.cai.filter(c => c.in <= 0)) { enemies.push({ x: c.x, y: BOSS_NASCE_Y, sym: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)], seed: Math.random() * 6.28 }); sfx('inimigoAgua'); }
  b.cai = b.cai.filter(c => c.in > 0);

  if (b.passo === 'parado') {
    const c = minoCasa(); b.x = c.x; b.pe = c.pe; b.esc = 1;
    if (!b.fase2 && b.hp <= b.max * MINO_FASE2) { b.fase2 = true; minoLetra(b, 'Fúria do Minotauro!', '#FF8A5A'); sfx('minotauroEntra'); b.passoT = -0.6; return; }
    if (b.passoT >= MINO_DESCANSO[f]) { minoVai(b, 'raspa'); sfx('minotauroAviso'); }
  } else if (b.passo === 'raspa') {
    if (Math.random() < dt * 16) minoPoeira(b.x + minoAltura() * 0.34, b.pe - 6, 2);
    if (b.passoT >= MINO_AVISO) {
      minoVai(b, 'investe'); minoNovoAlvo(b); sfx('minotauroCorre');
      b.dur = MINO_INVESTE[f]; b.troca = b.fase2 && Math.random() < MINO_TROCA;
      if (b.vez++ === 0) minoLetra(b, 'Desenhe o símbolo!', '#FFE27A');
    }
  } else if (b.passo === 'investe') {
    const u = Math.min(1, b.passoT / b.dur);
    if (b.troca && u > 0.42 && !b.alvo.doomed) { b.troca = false; b.alvo.sym = minoSimbolo(b.alvo.sym); b.alvo.t = 0; b.dur += 0.45; minoLetra(b, 'O símbolo mudou!', '#FFE27A'); sfx('toque'); return; }
    if (Math.random() < dt * 14) minoPoeira(b.x + 30, b.pe - 4, 1);
    minoEntre(b, minoNoJasper(), Math.pow(u, 1.7));
    if (u >= 1 && !(b.alvo.doomed && b.passoT < b.dur + 0.5)) {              // (golpe já a caminho ainda salva)
      b.alvo = null; lives--; shake = 0.4; capReact('dano', 0.7); sfx('vida'); sfx('minotauroBate');
      minoVai(b, 'acerta');
    }
  } else if (b.passo === 'desvia') {
    const u = Math.min(1, b.passoT / (b.paredeDir ? 0.42 : 0.32));
    minoEntre(b, minoParede(), u); if (b.paredeDir) b.pe -= Math.sin(u * Math.PI) * 34;
    if (u >= 1) minoBate(b, f);
  } else if (b.passo === 'tonto') {
    const p = minoParede(); b.x = p.x; b.pe = p.pe; b.esc = p.esc;
    if (Math.random() < dt * 7) minoPoeira(b.x + (Math.random() - 0.5) * 50, b.pe - minoAltura() * (0.6 + Math.random() * 0.4), 1, true);
    if (b.passoT >= MINO_TONTO[f] && !(b.alvo && b.alvo.doomed && b.passoT < MINO_TONTO[f] + 0.5)) { b.alvo = null; b.paredeDir = !b.paredeDir; minoVai(b, 'recua'); }
  } else if (b.passo === 'acerta') {
    if (b.passoT >= 0.35) minoVai(b, 'recua');
  } else if (b.passo === 'recua') {                                          // salta de volta para o lugar dele
    const u = Math.min(1, b.passoT / 0.6), c = minoCasa();
    minoEntre(b, c, u); b.pe -= Math.sin(u * Math.PI) * 46;
    if (u >= 1) { minoVai(b, 'parado'); shake = Math.max(shake, 0.15); minoPoeira(b.x, b.pe - 4, 6); }
  }
}
// bateu na parede: pedra voando, poeira e barris soltos do teto
function minoBate(b, f) {
  minoVai(b, 'tonto'); minoNovoAlvo(b);
  sfx('minotauroBate'); impacto(0.4, [60, 40, 90]);
  const dir = b.paredeDir ? -1 : 1, x = Math.min(W - 8, Math.max(8, b.x - dir * minoAltura() * 0.42)), y = b.pe - minoAltura() * 0.62;
  for (let i = 0; i < 12; i++) debris.push({ x: x, y: y + (Math.random() - 0.5) * 70, vx: dir * (40 + Math.random() * 240), vy: -80 - Math.random() * 220, rot: 0, vr: 0, dw: 5 + Math.random() * 9, dh: 0, col: i % 2 ? '#8E938F' : '#6C726F', round: true, life: 0.8, t: 0 });
  minoPoeira(x + dir * 20, y, 8);
  const n = MINO_BARRIS[f], ini = Math.random();
  b.cai = Array.from({ length: n }, (_, i) => ({ in: 0.35 + i * 0.75, x: 46 + (W - 92) * (((i + ini) / n) % 1) }));
}
function minoFaisca(x, y, n) {   // a espada acertou
  for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = 120 + Math.random() * 240; debris.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 200, rot: 0, vr: 0, dw: 3 + Math.random() * 4, dh: 0, col: i % 2 ? '#FFE9A0' : '#FFB347', round: true, life: 0.4, t: 0 }); }
}
function minoPoeira(x, y, n, cai) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, v = 20 + Math.random() * 70;
    debris.push({ x: x, y: y, vx: cai ? 0 : Math.cos(a) * v, vy: cai ? 10 : -Math.abs(Math.sin(a) * v), g: cai ? 160 : 60, rot: 0, vr: 0, dw: (cai ? 3 : 6) + Math.random() * (cai ? 3 : 9), dh: 0, col: i % 2 ? 'rgba(196,192,180,0.7)' : 'rgba(150,148,140,0.7)', round: true, life: 0.6, t: 0 });
  }
}
// símbolo desenhado bate com o da testa? (hit do game.js)
function minoAlvo(sym) { const b = boss; return b.phase === 'fight' && b.alvo && !b.alvo.doomed && b.alvo.sym === sym ? b.alvo : null; }
// o golpe chegou nele (popEnemy do game.js)
function minoAcerto(t) {
  const b = boss;
  if (b.phase !== 'fight' || t !== b.alvo) return;
  if (b.passo === 'investe') {
    b.alvo = null; minoVai(b, 'desvia');
    sfx('contraAtaque'); impacto(0.25, 60); capReact('comemorando', 0.7);
    minoFaisca(t.x, t.y, 16);
    minoLetra(b, 'Contra-ataque!', '#FFD773');
  } else if (b.passo === 'tonto') {
    minoFaisca(t.x, t.y, 12);
    score += 1; scoreBump = 0.18; ganhaOuro(1); coins.push({ sx: t.x, sy: t.y, t: 0 });
    b.golpe = true; bossDamage(1); b.golpe = false;
    if (b.phase === 'fight') minoNovoAlvo(b);
  }
}

// ---------- desenho ----------
function minoSprite(pose, x, pe, esc, giro) {
  const im = minoOk(MINO[pose]) ? MINO[pose] : MINO.parado;
  if (!minoOk(im)) return;
  const P = MINO_POSES[pose], u = minoAltura() * esc / 640, h = P.h * u, w = h * im.naturalWidth / im.naturalHeight;
  ctx.save(); ctx.translate(x, pe); if (giro) ctx.rotate(giro);
  vivoPinta(im, -w * P.px, -h, w, h);
  ctx.restore();
}
function minoDesenha() {
  const b = boss;
  if (b.phase === 'entry' && b.t < 1.0) return;
  const pose = minoPose(b), chao = b.passo === 'recua' ? b.de.pe + (minoCasa().pe - b.de.pe) * Math.min(1, b.passoT / 0.6) : b.pe;
  const fim = b.phase === 'dying' || b.phase === 'out' ? (b.phase === 'out' ? 2.6 + b.outT : b.dyingT) : 0;
  let alpha = 1, x = b.x, pe = b.pe, giro = 0;
  if (b.phase === 'entry') alpha = bossEase((b.t - 1.0) / 0.9);
  if (fim) { alpha = Math.max(0, 1 - Math.max(0, fim - 1.4) / 1.1); giro = 0.14 * bossEase(fim / 1.2); }
  if (b.phase === 'fight') {
    if (b.passo === 'raspa') x += Math.sin(b.passoT * 26) * 2.5 + 10 * Math.min(1, b.passoT / MINO_AVISO);   // toma impulso
    if (b.passo === 'investe' || b.passo === 'desvia') { pe -= Math.abs(Math.sin(b.passoT * MINO_PASSO)) * 9; giro = Math.sin(b.passoT * MINO_PASSO) * 0.025; }   // galope
    if (b.passo === 'tonto') giro = Math.sin(b.passoT * 3.4) * 0.085;                                              // balança em cima dos cascos
    if (b.hurt > 0) x += Math.sin(clock * 80) * 4 * Math.min(1, b.hurt / 0.25);
  }
  const frente = pose.startsWith('corre');
  ctx.save();
  ctx.globalAlpha = alpha;
  terraSombra(b.x, chao - 4, minoAltura() * 0.33 * b.esc, 0.7);
  if (b.phase === 'fight' && (b.passo === 'desvia' || (b.passo === 'investe' && b.passoT > b.dur * 0.35))) {      // rastro da corrida
    for (let k = 2; k >= 1; k--) { ctx.globalAlpha = 0.13 * (3 - k); minoSprite(pose, x + k * (frente ? 3 : 22), pe - (terraLado() ? 0 : k * 9), b.esc * (1 - k * 0.02), giro); }
    ctx.globalAlpha = alpha;
  }
  if (pose === 'parado') {                                                                                          // respira (os pés ficam no chão)
    ctx.translate(x, pe); ctx.scale(1, vivoOk(MINO.parado) ? 1 : 1 + Math.sin(b.t * 2.6) * 0.01); minoSprite(pose, 0, 0, b.esc, 0);
  } else minoSprite(pose, x, pe, b.esc, giro);
  ctx.restore();
  if (fim > 1.2 && alpha > 0 && Math.random() < 0.5) minoPoeira(b.x + (Math.random() - 0.5) * 90, b.pe - Math.random() * minoAltura() * 0.7, 1);
  if (b.phase === 'fight' && (b.passo === 'raspa' || b.passo === 'investe')) minoOlhos(b);
}
function minoOlhos(b) {
  const f = b.passo === 'raspa' ? Math.min(1, b.passoT / MINO_AVISO) : 0.8;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const pose = minoPose(b);
  for (const o of MINO_POSES[pose].olhos) {
    const p = minoPonto(b, pose, o), r = minoAltura() * b.esc * 0.075 * f + 1, g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
    g.addColorStop(0, 'rgba(255,190,70,' + 0.75 * f + ')'); g.addColorStop(1, 'rgba(255,90,20,0)');
    ctx.fillStyle = g; ctx.fillRect(p.x - r, p.y - r, r * 2, r * 2);
  }
  ctx.restore();
}
// símbolo da testa e tempo de tontura (por cima dos barris: o jogador precisa ver sempre)
function minoFX() {
  const b = boss;
  if (!b || b.kind !== 'minotauro' || b.phase !== 'fight' || !b.alvo) return;
  if (b.passo === 'investe') chefeAnel(b.alvo, Math.min(1, b.passoT / b.dur));
  chefeAlvo(b.alvo);
}

CHEFES_NOVOS.minotauro = {
  nome: 'Minotauro', aviso: 'Rebata a investida!', vencido: 'Minotauro derrotado!', tema: 'pedra', som: 'minotauroEntra',
  hp: MINO_HP, terra: true, carrega: minoCarrega, reset: minoReset, init: minoInit, geom: minoGeom, tick: minoTick, fight: minoFight,
  alvo: minoAlvo, acerto: minoAcerto, imune: b => !b.golpe,                  // só os golpes na testa, com ele tonto, tiram vida
  desenha: minoDesenha, fx: minoFX, olhaTras: b => !!terraLado() && b.phase !== 'entry' && b.x < CAP_X() - 40,   // deitado e caído no pilar da esquerda: o Jasper se vira para ele
  fundoOk: () => minoOk(MINO.fundo), fundo: (t, e) => terraFundo(MINO.fundo, MINO_FOGO, t, e)
};

// ---------- Traduções ----------
const MINO_TR = {
  en: { 'Rebata a investida!': 'Counter the charge!', 'Minotauro derrotado!': 'Minotaur defeated!', 'Contra-ataque!': 'Counter!', 'Desenhe o símbolo!': 'Draw the symbol!', 'O símbolo mudou!': 'The symbol changed!', 'Fúria do Minotauro!': "The Minotaur's fury!" },
  es: { 'Rebata a investida!': '¡Contrarresta la embestida!', 'Minotauro derrotado!': '¡Minotauro derrotado!', 'Contra-ataque!': '¡Contraataque!', 'Desenhe o símbolo!': '¡Dibuja el símbolo!', 'O símbolo mudou!': '¡El símbolo cambió!', 'Fúria do Minotauro!': '¡Furia del Minotauro!' },
  it: { 'Rebata a investida!': 'Respingi la carica!', 'Minotauro derrotado!': 'Minotauro sconfitto!', 'Contra-ataque!': 'Contrattacco!', 'Desenhe o símbolo!': 'Disegna il simbolo!', 'O símbolo mudou!': 'Il simbolo è cambiato!', 'Fúria do Minotauro!': 'Furia del Minotauro!' },
  fr: { 'Rebata a investida!': 'Contre la charge !', 'Minotauro derrotado!': 'Minotaure vaincu !', 'Contra-ataque!': 'Contre-attaque !', 'Desenhe o símbolo!': 'Dessine le symbole !', 'O símbolo mudou!': 'Le symbole a changé !', 'Fúria do Minotauro!': 'Fureur du Minotaure !' },
  ja: { 'Rebata a investida!': '突進を打ち返せ！', 'Minotauro derrotado!': 'ミノタウロスを倒した！', 'Contra-ataque!': 'カウンター！', 'Desenhe o símbolo!': '記号を描け！', 'O símbolo mudou!': '記号が変わった！', 'Fúria do Minotauro!': 'ミノタウロスの怒り！' }
};
for (const l in MINO_TR) if (typeof TRADUCOES !== 'undefined' && TRADUCOES[l]) Object.assign(TRADUCOES[l], MINO_TR[l]);
