// ======================================================
//  CICLOPE (Capítulo 2, Montanha da Forja) — luta em terra (terra.js) com CONTRA-ATAQUE
//  - bate o martelo DUAS vezes na bigorna, no ritmo, já com o símbolo na testa; na TERCEIRA salta e bate no Jasper
//  - símbolo desenhado antes da terceira batida = o martelo volta na testa dele e ele fica TONTO
//  - só tonto ele leva dano: cada símbolo acertado tira 1 de vida e aparece outro
//  - não desenhou: a martelada tira 1 vida do Jasper
//  - quando ele cai tonto, o tremor derruba barris do teto (estourar barril não tira vida dele)
//  - FASE 2 (metade da vida): ritmo mais rápido e dois golpes seguidos: rebatido o primeiro, ele ergue o martelo de novo com outro símbolo
//  Artes: assets/images/chefes/ciclope/ (todas as poses na mesma escala, presas pelo meio dos pés)
//  (carregue DEPOIS do minotauro.js, que tem a poeira e as fagulhas, e ANTES do game.js)
// ======================================================

// ---------- Ajustes ----------
const CIC_HP = 18;                     // vida (cada golpe com ele tonto tira 1)
const CIC_FASE2 = 0.5;                 // fração da vida em que a fase 2 começa
const CIC_DESCANSO = [1.5, 0.9];       // segundos parado entre um ataque e outro (fase 1, fase 2)
const CIC_BATIDA = [0.95, 0.76];       // segundos entre as batidas (o ataque inteiro dura 3 batidas: é o tempo para desenhar)
const CIC_OUTRO = 2.0;                 // fase 2: segundos até o segundo golpe
const CIC_TONTO = [3.8, 3.3];          // segundos tonto
const CIC_BARRIS = [2, 3];             // barris que caem do teto quando ele cai tonto
const CIC_ALTURA = 245;                // altura dele em pé (o Jasper tem 175)
const CIC_PE_Y = 0.63;                 // onde ele pisa (fração da altura da arte do fundo)
const CIC_FOGO = [{ x: 0.14, y: 0.50 }, { x: 0.50, y: 0.49 }];   // a queda de lava e a fornalha
// cada pose: altura em px na arte, meio dos pés (x), onde fica o símbolo e o olho, em fração da imagem
const CIC_POSES = {
  parado: { h: 640, px: 0.577, testa: { x: 0.56, y: -0.01 }, olho: { x: 0.532, y: 0.118 } },
  ergue:  { h: 719, px: 0.526, testa: { x: 0.55, y: 0.18 },  olho: { x: 0.51, y: 0.283 } },
  bate:   { h: 556, px: 0.669, testa: { x: 0.50, y: -0.01 }, olho: { x: 0.476, y: 0.153 } },
  tonto:  { h: 640, px: 0.484, testa: { x: 0.42, y: -0.01 }, olho: null },
  dano:   { h: 635, px: 0.34,  testa: { x: 0.52, y: -0.01 }, olho: null }
};

// ---------- Imagens (só baixam quando a ilha dele começa) ----------
const CIC = {};
function cicCarrega() {
  if (CIC.parado) return;
  const cria = p => { const i = new Image(); i.src = 'assets/images/' + p; return i; };
  for (const k of [...Object.keys(CIC_POSES), 'bigorna']) CIC[k] = cria('chefes/ciclope/ciclope-' + k + '.png');
  vivoLiga(CIC.parado, 'ciclope/ciclope-parado'); vivoLiga(CIC.tonto, 'ciclope/ciclope-tonto'); vivoLiga(CIC.ergue, 'ciclope/ciclope-ergue');
  CIC.fundo = cria('fundos/fundo-ciclope-base.jpg'); cenaLiga(CIC.fundo, 'ciclope', cria);
}

// ---------- Estado (fica no boss: some junto com ele) ----------
// passo: parado | ritmo | outro (2º golpe) | rebate | tonto | acerta | recua
function cicReset() {}
function cicInit(b) {
  cicCarrega(); terraCarrega('espada'); licaoCarrega();
  const c = cicCasa();
  Object.assign(b, { passo: 'parado', passoT: 0, fase2: false, alvo: null, x: c.x, pe: c.pe, esc: 1, de: null, golpe: false, cai: [], vez: 0, dur: 0, batidas: 0, brasa: 0 });
}
function cicAltura() { const lado = terraLado(), c = cicCasa(); return Math.max(110, Math.min(c.pe - (lado ? 100 : 122), CIC_ALTURA)); }
function cicCasa() {
  const F = terraFundoRet(), lado = terraLado(), deck = shipMetrics().deckY;
  return lado ? { x: W / 2 + lado * 1.3, pe: deck + 6, esc: 1 } : { x: W * 0.62, pe: Math.min(F.y + F.h * CIC_PE_Y, deck - 62), esc: 1 };
}
function cicNoJasper() { const deck = shipMetrics().deckY; return terraLado() ? { x: CAP_X() + 122, pe: deck + 16, esc: 1.04 } : { x: CAP_X() + 108, pe: deck - 4, esc: 1.2 }; }
function cicGeom() {
  const h = cicAltura() * boss.esc;
  return { w: h * 0.6, h: h, x: boss.x, y: boss.pe - h * 0.62, pe: boss.pe, bottom: boss.pe };
}
// a bigorna fica na frente dele, no lugar onde o martelo da pose 'bate' encosta
function cicBigorna() { const c = cicCasa(), u = cicAltura() / 640, w = 313 * u, h = 275 * u; return { x: c.x - 334 * u, topo: c.pe - 47 * u, w: w, h: h }; }

// ergue o martelo entre as batidas e desce em cada uma
function cicErguido(b) { const d = CIC_BATIDA[b.fase2 ? 1 : 0], n = Math.floor(b.passoT / d); return n === 0 || b.passoT - n * d > d * 0.36; }
function cicPose(b) {
  if (b.phase === 'dying' || b.phase === 'out' || b.passo === 'rebate' || (b.hurt > 0 && b.passo === 'tonto')) return 'dano';
  if (b.passo === 'ritmo') return cicErguido(b) ? 'ergue' : 'bate';
  return { outro: 'ergue', acerta: 'bate', tonto: 'tonto' }[b.passo] || 'parado';
}
// ponto da arte (fração) na tela
function cicPonto(b, pose, p) {
  const P = CIC_POSES[pose], im = CIC[pose], h = P.h * cicAltura() * b.esc / 640, w = minoOk(im) ? h * im.naturalWidth / im.naturalHeight : h;
  return { x: b.x + (p.x - P.px) * w, y: b.pe - h + p.y * h };
}

// ---------- lógica ----------
function cicVai(b, passo) { b.passo = passo; b.passoT = 0; b.de = { x: b.x, pe: b.pe, esc: b.esc }; }
function cicLetra(b, text, col) { const g = cicGeom(); floaters.push({ x: Math.min(W - 132, Math.max(132, g.x)), y: Math.max(terraLado() ? 185 : 150, g.pe - g.h - 40), t: 0, text: text, col: col }); }

function cicTick(dt) {
  const b = boss;
  if (!b || b.kind !== 'ciclope') return;
  b.brasa = Math.max(0, b.brasa - dt);
  if (b.phase === 'entry') { const c = cicCasa(); b.x = c.x; b.pe = c.pe; }   // (a tela pode girar)
  if (b.phase !== 'fight') { b.alvo = null; return; }
  if (b.alvo) {                                                                // o símbolo acompanha a cabeça (sem pular quando a pose troca)
    const pose = cicPose(b), p = cicPonto(b, pose, CIC_POSES[pose].testa), k = b.alvo.t ? Math.min(1, dt * 18) : 1;
    b.alvo.t += dt; b.alvo.x += (p.x - b.alvo.x) * k; b.alvo.y += (Math.max(p.y, terraLado() ? 112 : 96) - b.alvo.y) * k;
  }
}
function cicFight(b, dt) {
  const f = b.fase2 ? 1 : 0;
  b.passoT += dt;
  for (const c of b.cai) c.in -= dt;                                           // barris que o tremor soltou do teto
  for (const c of b.cai.filter(c => c.in <= 0)) { enemies.push({ x: c.x, y: BOSS_NASCE_Y, sym: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)], seed: Math.random() * 6.28 }); sfx('inimigoAgua'); }
  b.cai = b.cai.filter(c => c.in > 0);

  if (b.passo === 'parado') {
    const c = cicCasa(); b.x = c.x; b.pe = c.pe; b.esc = 1;
    if (!b.fase2 && b.hp <= b.max * CIC_FASE2) { b.fase2 = true; cicLetra(b, 'Fúria do Ciclope!', '#FF8A5A'); sfx('ciclopeEntra'); b.passoT = -0.6; return; }
    if (b.passoT >= CIC_DESCANSO[f]) {
      cicVai(b, 'ritmo'); minoNovoAlvo(b); b.dur = CIC_BATIDA[f] * 3; b.batidas = 0;
      if (b.vez++ === 0) cicLetra(b, 'Desenhe o símbolo!', '#FFE27A');
    }
  } else if (b.passo === 'ritmo') {
    const d = CIC_BATIDA[f], n = Math.floor(b.passoT / d);
    if (n > b.batidas && n < 3) { b.batidas = n; cicNaBigorna(b); }
    const c = cicCasa(), ini = d * 2.36;
    if (b.passoT < ini) { b.x = c.x; b.pe = c.pe; b.esc = 1; b.de = c; }        // as duas primeiras são na bigorna
    else cicSalta(b, (b.passoT - ini) / (b.dur - ini));                        // na terceira ele salta no Jasper
    cicChega(b);
  } else if (b.passo === 'outro') {
    const ini = b.dur * 0.62;
    if (b.passoT < ini) b.de = { x: b.x, pe: b.pe, esc: b.esc }; else cicSalta(b, (b.passoT - ini) / (b.dur - ini));
    cicChega(b);
  } else if (b.passo === 'rebate') {                                           // o martelo voltou nele: cai para trás, no lugar dele
    const u = Math.min(1, b.passoT / 0.42);
    minoEntre(b, cicCasa(), u); b.pe -= Math.sin(u * Math.PI) * 30;
    if (u >= 1) {
      if (b.resta > 0) { b.resta--; cicVai(b, 'outro'); minoNovoAlvo(b); b.dur = CIC_OUTRO; cicLetra(b, 'Outro golpe!', '#FFE27A'); sfx('ciclopeAviso'); }
      else cicCai(b, f);
    }
  } else if (b.passo === 'tonto') {
    const c = cicCasa(); b.x = c.x; b.pe = c.pe; b.esc = 1;
    if (b.passoT >= CIC_TONTO[f] && !(b.alvo && b.alvo.doomed && b.passoT < CIC_TONTO[f] + 0.5)) { b.alvo = null; cicVai(b, 'parado'); }
  } else if (b.passo === 'acerta') {
    if (b.passoT >= 0.5) cicVai(b, 'recua');
  } else if (b.passo === 'recua') {                                            // salta de volta para a bigorna
    const u = Math.min(1, b.passoT / 0.6);
    minoEntre(b, cicCasa(), u); b.pe -= Math.sin(u * Math.PI) * 46;
    if (u >= 1) { cicVai(b, 'parado'); shake = Math.max(shake, 0.15); minoPoeira(b.x, b.pe - 4, 6); }
  }
}
function cicSalta(b, u) { u = Math.min(1, Math.max(0, u)); minoEntre(b, cicNoJasper(), u * u); b.pe -= Math.sin(u * Math.PI) * (terraLado() ? 14 : 60); }
function cicChega(b) {                                                         // o golpe chegou no Jasper
  if (b.passoT < b.dur || (b.alvo.doomed && b.passoT < b.dur + 0.5)) return;   // (corte já a caminho ainda salva)
  b.alvo = null; lives--; shake = 0.45; capReact('dano', 0.7); sfx('vida'); sfx('ciclopeBate');
  cicVai(b, 'acerta');
  const p = cicPonto(b, 'bate', { x: 0.12, y: 0.97 }); minoPoeira(p.x, p.y, 8);
}
// uma batida na bigorna: clangor, fagulhas e o metal em brasa
function cicNaBigorna(b) {
  const A = cicBigorna(), x = A.x - A.w * 0.02, y = A.topo + A.h * 0.1;
  sfx('ciclopeBigorna'); shake = Math.max(shake, 0.12); b.brasa = 0.5;
  for (let i = 0; i < 16; i++) { const a = -Math.PI * Math.random(), v = 90 + Math.random() * 260; debris.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 520, rot: 0, vr: 0, dw: 2.5 + Math.random() * 4, dh: 0, col: ['#FFE9A0', '#FFB347', '#FF7A2A'][i % 3], round: true, life: 0.6, t: 0 }); }
}
// caiu tonto: treme tudo e o teto solta barris
function cicCai(b, f) {
  cicVai(b, 'tonto'); minoNovoAlvo(b);
  sfx('ciclopeTonto'); impacto(0.35, [60, 40, 90]); minoPoeira(b.x, b.pe - 4, 8);
  const n = CIC_BARRIS[f], ini = Math.random();
  b.cai = Array.from({ length: n }, (_, i) => ({ in: 0.35 + i * 0.75, x: 46 + (W - 92) * (((i + ini) / n) % 1) }));
}
// o golpe chegou nele (popEnemy do game.js)
function cicAcerto(t) {
  const b = boss;
  if (b.phase !== 'fight' || t !== b.alvo) return;
  if (b.passo === 'ritmo' || b.passo === 'outro') {
    b.resta = b.passo === 'ritmo' && b.fase2 ? 1 : 0;                          // fase 2: ainda vem outro golpe
    b.alvo = null; cicVai(b, 'rebate');
    sfx('contraAtaque'); impacto(0.25, 60); capReact('comemorando', 0.7);
    minoFaisca(t.x, t.y, 18);
    cicLetra(b, 'Contra-ataque!', '#FFD773');
  } else if (b.passo === 'tonto') {
    minoFaisca(t.x, t.y, 12);
    score += 1; scoreBump = 0.18; ganhaOuro(1); coins.push({ sx: t.x, sy: t.y, t: 0 });
    b.golpe = true; bossDamage(1); b.golpe = false;
    if (b.phase === 'fight') minoNovoAlvo(b);
  }
}

// ---------- desenho ----------
function cicSprite(pose, x, pe, esc, giro) {
  const im = minoOk(CIC[pose]) ? CIC[pose] : CIC.parado;
  if (!minoOk(im)) return;
  const P = CIC_POSES[pose], h = P.h * cicAltura() * esc / 640, w = h * im.naturalWidth / im.naturalHeight;
  ctx.save(); ctx.translate(x, pe); if (giro) ctx.rotate(giro);
  vivoPinta(im, -w * P.px, -h, w, h);
  ctx.restore();
}
function cicDesenhaBigorna(b, alpha) {
  if (!minoOk(CIC.bigorna) || quedaTirando) return;
  const A = cicBigorna();
  ctx.save(); ctx.globalAlpha = alpha;
  terraSombra(A.x + A.w * 0.03, A.topo + A.h * 0.93, A.w * 0.52, 0.7);
  ctx.drawImage(CIC.bigorna, A.x - A.w / 2, A.topo, A.w, A.h);
  if (b.brasa > 0) {                                                           // o ponto da batida brilha
    const x = A.x, y = A.topo + A.h * 0.1, r = A.w * 0.5, k = b.brasa / 0.5, g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(255,200,90,' + 0.9 * k + ')'); g.addColorStop(1, 'rgba(255,90,20,0)');
    ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  ctx.restore();
}
function cicDesenha() {
  const b = boss;
  if (b.phase === 'entry' && b.t < 1.0) return;
  const pose = cicPose(b), c = cicCasa(), longe = b.pe > c.pe + 24;
  const fim = b.phase === 'dying' || b.phase === 'out' ? (b.phase === 'out' ? 2.6 + b.outT : b.dyingT) : 0;
  let alpha = 1, x = b.x, pe = b.pe, giro = 0, chao = b.pe;
  if (b.phase === 'entry') alpha = bossEase((b.t - 1.0) / 0.9);
  if (fim) { alpha = Math.max(0, 1 - Math.max(0, fim - 1.4) / 1.1); giro = 0.14 * bossEase(fim / 1.2); }
  if (b.phase === 'fight') {
    if (pose === 'ergue') x += Math.sin(b.passoT * 30) * 1.2;                                                       // força para segurar o martelo no alto
    if (b.passo === 'tonto') giro = Math.sin(b.passoT * 3.4) * 0.07;
    if (b.passo === 'rebate') giro = 0.16 * Math.sin(Math.min(1, b.passoT / 0.42) * Math.PI);
    if (b.hurt > 0) x += Math.sin(clock * 80) * 4 * Math.min(1, b.hurt / 0.25);
    if (b.de && (b.passo === 'recua' || b.passo === 'rebate' || b.passo === 'ritmo' || b.passo === 'outro')) chao = Math.max(b.pe, c.pe);   // no salto a sombra fica no chão
  }
  if (longe) cicDesenhaBigorna(b, alpha);                                      // saltou por cima dela: a bigorna fica atrás
  ctx.save();
  ctx.globalAlpha = alpha;
  terraSombra(b.x, chao - 4, cicAltura() * 0.3 * b.esc, 0.7);
  if (pose === 'parado') {                                                     // respira (os pés ficam no chão)
    ctx.translate(x, pe); ctx.scale(1, vivoOk(CIC.parado) ? 1 : 1 + Math.sin(b.t * 2.4) * 0.01); cicSprite(pose, 0, 0, b.esc, 0);
  } else cicSprite(pose, x, pe, b.esc, giro);
  ctx.restore();
  if (!longe) cicDesenhaBigorna(b, alpha);
  if (fim > 1.2 && alpha > 0 && Math.random() < 0.5) minoPoeira(b.x + (Math.random() - 0.5) * 90, b.pe - Math.random() * cicAltura() * 0.7, 1);
  if (b.phase === 'fight' && (b.passo === 'ritmo' || b.passo === 'outro')) cicOlho(b, pose);
}
function cicOlho(b, pose) {                                                    // o olho acende conforme o golpe chega
  const o = CIC_POSES[pose].olho; if (!o) return;
  const f = 0.35 + 0.65 * Math.min(1, b.passoT / b.dur), p = cicPonto(b, pose, o), r = cicAltura() * b.esc * 0.1 * f, g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
  g.addColorStop(0, 'rgba(255,190,70,' + 0.7 * f + ')'); g.addColorStop(1, 'rgba(255,90,20,0)');
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(p.x - r, p.y - r, r * 2, r * 2); ctx.restore();
}
// símbolo e anel (por cima dos barris: o jogador precisa ver sempre)
function cicFX() {
  const b = boss;
  if (!b || b.kind !== 'ciclope' || b.phase !== 'fight' || !b.alvo) return;
  if (b.passo !== 'tonto') chefeAnel(b.alvo, Math.min(1, b.passoT / b.dur));
  chefeAlvo(b.alvo);
}

CHEFES_NOVOS.ciclope = {
  nome: 'Ciclope', aviso: 'Rebata o martelo!', vencido: 'Ciclope derrotado!', tema: 'pedra', som: 'ciclopeEntra',
  hp: CIC_HP, terra: true, carrega: cicCarrega, reset: cicReset, init: cicInit, geom: cicGeom, tick: cicTick, fight: cicFight,
  alvo: minoAlvo, acerto: cicAcerto, imune: b => !b.golpe,                     // só os golpes na testa, com ele tonto, tiram vida
  licao: b => b.passo === 'ritmo' && b.passoT > 0.5,
  desenha: cicDesenha, fx: cicFX,
  fundoOk: () => minoOk(CIC.fundo), fundo: (t, e) => terraFundo(CIC.fundo, CIC_FOGO, t, e)
};

// ---------- Traduções ----------
const CIC_TR = {
  en: { 'Rebata o martelo!': 'Turn back the hammer!', 'Ciclope derrotado!': 'Cyclops defeated!', 'Fúria do Ciclope!': "The Cyclops' fury!", 'Outro golpe!': 'Another blow!' },
  es: { 'Rebata o martelo!': '¡Devuelve el martillo!', 'Ciclope derrotado!': '¡Cíclope derrotado!', 'Fúria do Ciclope!': '¡Furia del Cíclope!', 'Outro golpe!': '¡Otro golpe!' },
  it: { 'Rebata o martelo!': 'Respingi il martello!', 'Ciclope derrotado!': 'Ciclope sconfitto!', 'Fúria do Ciclope!': 'Furia del Ciclope!', 'Outro golpe!': 'Un altro colpo!' },
  fr: { 'Rebata o martelo!': 'Renvoie le marteau !', 'Ciclope derrotado!': 'Cyclope vaincu !', 'Fúria do Ciclope!': 'Fureur du Cyclope !', 'Outro golpe!': 'Encore un coup !' },
  ja: { 'Rebata o martelo!': '槌を打ち返せ！', 'Ciclope derrotado!': 'キュクロプスを倒した！', 'Fúria do Ciclope!': 'キュクロプスの怒り！', 'Outro golpe!': 'もう一撃！' }
};
for (const l in CIC_TR) if (typeof TRADUCOES !== 'undefined' && TRADUCOES[l]) Object.assign(TRADUCOES[l], CIC_TR[l]);
