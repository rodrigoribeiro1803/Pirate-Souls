// ======================================================
//  HIDRA (Capítulo 2, Pântano Negro) — luta em terra (terra.js) com CONTRA-ATAQUE: CORTAR E QUEIMAR
//  - três cabeças. Uma delas arma e dá o BOTE no Jasper, com um símbolo na testa
//  - símbolo desenhado a tempo = a cabeça é CORTADA e cai; sem desenhar, a mordida tira 1 vida do Jasper
//  - o pescoço cortado mostra símbolos: é preciso QUEIMAR antes que o anel feche (cada acerto tira 1 de vida dela)
//  - não queimou a tempo: nascem DUAS cabeças no mesmo pescoço (e a vida volta). O próximo ataque é delas: dois botes
//    seguidos, um de cada cabeça, e cada um rebatido corta uma. Cortadas as duas, dá para queimar o pescoço
//  - FASE 2: queimados os três pescoços, todas renascem. Botes mais rápidos, sempre dois seguidos (o segundo corta)
//  - queimados os três de novo, ela morre
//  A Hidra é montada em peças (assets/images/chefes/hidra/), todas no mesmo quadro de 691x922 (scripts/hidra_jogo.py)
//  (carregue DEPOIS do minotauro.js, que tem a poeira e as fagulhas, e ANTES do game.js)
// ======================================================

// ---------- Ajustes ----------
const HID_QUEIMA_N = [2, 3];           // acertos para queimar um pescoço (fase 1, fase 2)
const HID_HP = (HID_QUEIMA_N[0] + HID_QUEIMA_N[1]) * 3;
const HID_DESCANSO = [1.4, 0.9];       // segundos parada entre um ataque e outro
const HID_BOTE = [2.7, 2.2];           // segundos até a mordida (é o tempo para desenhar)
const HID_BOTE2 = 1.9;                 // o segundo bote seguido
const HID_ARMA = 0.42;                 // fração do bote em que a cabeça ainda está recuando
const HID_QUEIMA = [4.2, 4.0];         // segundos para queimar o pescoço
const HID_BARRIS = [1, 2];             // barris que caem quando uma cabeça é cortada
const HID_ALTURA = 300;                // altura dela, da garra à cabeça do meio (o Jasper tem 175)
const HID_PE_Y = 0.655;                // onde ela pisa (fração da altura da arte do fundo)
const HID_FOGO = [{ x: 0.212, y: 0.505 }, { x: 0.793, y: 0.505 }];   // os dois braseiros
// ---------- Peças (px do quadro) ----------
const HID_Q = { alto: 762, px: 345, pe: 846, base: [83, 364] };
// cab/toco/queima = canto de cada peça; corte = meio do corte (a cabeça gira e nasce daqui); testa = símbolo com cabeça
// emenda = os dois lados do pescoço onde a peça do bote encosta (scripts/hidra_bote.py)
const HID_P = {
  esq:  { cab: [40, 237],  toco: [180, 304], queima: [180, 304], corte: [209, 333], testa: [118, 232], olho: [132, 293], emenda: [[196, 384], [260, 384]] },
  meio: { cab: [219, 90],  toco: [286, 242], queima: [314, 240], corte: [372, 260], testa: [292, 82],  olho: [312, 140], emenda: [[290.8, 366], [359.2, 396]] },
  dir:  { cab: [421, 196], toco: [442, 356], queima: [472, 356], corte: [542, 378], testa: [490, 190], olho: [502, 251], emenda: [[444, 403.2], [470, 462.8]] }
};
const HID_NOMES = ['esq', 'meio', 'dir'];
const HID_ESTICA = { esq: [1.1, 0], meio: [1.1, 0], dir: [1.6, -0.62] };   // no fim do bote: quanto o pescoço estica e gira (o da direita nasce longe do Jasper)
const HID_SIMB = 56;                   // px do símbolo acima do pescoço cortado (deixa ver o fogo)
const HID_BOTE_P = { bl: [232.5, 336.25], br: [327.5, 375], testa: [74, 186], olho: [87, 237], boca: [52, 312] };   // na imagem bote.png

// pescoço com duas cabeças (scripts/hidra_dupla.py): pe = onde a base encosta no quadro, s = tamanho, a = giro
const HID_DUPLA = { esq: { pe: [231, 393], s: 0.9, a: -0.36 }, meio: { pe: [323, 385], s: 1, a: 0.297 }, dir: { pe: [530, 399], s: 1.02, a: 0.14 } };
const HID_DUPLA_P = { pe: [192.5, 340], alta: { testa: [195, 26], olho: [206, 64], gira: [192, 300] }, baixa: { testa: [55, 144], olho: [61, 181], gira: [150, 305] } };   // nas imagens dupla-*.png

// ---------- Imagens (só baixam quando a ilha dela começa) ----------
const HID = {};
function hidCarrega() {
  if (HID.base) return;
  const cria = p => { const i = new Image(); i.src = 'assets/images/' + p; return i; };
  for (const k of ['base', 'bote', 'dupla-alta', 'dupla-baixa', ...HID_NOMES.flatMap(n => ['cab-' + n, 'cai-' + n, 'toco-' + n, 'queima-' + n])]) HID[k] = cria('chefes/hidra/' + k + '.png');
  vivoLiga(HID.base, 'hidra/base');
  HID.fundo = cria('fundos/fundo-hidra-base.jpg'); cenaLiga(HID.fundo, 'hidra', cria);
}

// ---------- Estado (fica no boss: some junto com ela) ----------
// passo: parado | bote | recolhe (bote rebatido, vem outro) | corte | queima | acerta | recua | furia
function hidReset() {}
function hidInit(b) {
  hidCarrega(); terraCarrega('espada'); licaoCarrega();
  const c = hidCasa();
  // cada pescoço: est = viva | cortada | queimada; fogo = 0 a 1; nasce = 0 a 1 (a cabeça crescendo);
  // duas = 2 (nasceram duas cabeças), 1 (já perdeu a de baixo) ou 0 (a cabeça comum)
  Object.assign(b, { passo: 'parado', passoT: 0, fase2: false, alvo: null, x: c.x, pe: c.pe, esc: 1, de: null, golpe: false, cai: [], vez: 0, dur: 0, resta: 0, mesma: false, cab: null, caidas: [],
    pesc: Object.fromEntries(HID_NOMES.map((n, i) => [n, { est: 'viva', fogo: 0, nasce: 1, acertos: 0, duas: 0, fase: i * 2.1 }])) });
}
function hidAltura() { return Math.max(150, Math.min(hidCasa().pe - 118, HID_ALTURA)); }
function hidCasa() { const F = terraFundoRet(), deck = shipMetrics().deckY; return { x: W * 0.62, pe: Math.min(F.y + F.h * HID_PE_Y, deck - 62), esc: 1 }; }
function hidGeom() { const h = hidAltura() * boss.esc; return { w: h * 0.7, h: h, x: boss.x, y: boss.pe - h * 0.55, pe: boss.pe, bottom: boss.pe }; }
const hidU = b => hidAltura() * b.esc / HID_Q.alto;
// ponto do quadro na tela
function hidPonto(b, p) { const u = hidU(b); return { x: b.x + (p[0] - HID_Q.px) * u, y: b.pe + (p[1] - HID_Q.pe) * u }; }
function hidPonta(b) { const p = hidPonto(b, HID_P[b.cab].corte); p.y -= HID_SIMB; return p; }
// ponto da peça do bote no quadro: encaixa a emenda dela na do pescoço, depois estica (s) e gira (a) em volta da emenda
function hidBoteMat(n, s, a) {
  const [l, r] = HID_P[n].emenda, { bl, br } = HID_BOTE_P, dx = br[0] - bl[0], dy = br[1] - bl[1], d2 = dx * dx + dy * dy, ex = r[0] - l[0], ey = r[1] - l[1];
  const zr = (ex * dx + ey * dy) / d2, zi = (ey * dx - ex * dy) / d2, c = Math.cos(a) * s, d = Math.sin(a) * s, wr = zr * c - zi * d, wi = zr * d + zi * c;
  const mx = (bl[0] + br[0]) / 2, my = (bl[1] + br[1]) / 2, qx = (l[0] + r[0]) / 2, qy = (l[1] + r[1]) / 2;
  return [wr, wi, -wi, wr, qx - (wr * mx - wi * my), qy - (wi * mx + wr * my)];
}
function hidBotePonto(b, p) { const m = hidBoteMat(b.cab, ...hidBoteEstica(b)); return [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5]]; }
// o bote sai recolhido e estica
function hidBoteEstica(b) {
  const E = HID_ESTICA[b.cab];
  if (b.passo !== 'bote') return E;
  const v = Math.min(1, Math.max(0, (b.passoT / b.dur - HID_ARMA) / (1 - HID_ARMA)));
  return [0.72 + 0.28 * Math.min(1, v * 4) + (E[0] - 1) * v * v, 0.22 * (1 - Math.min(1, v * 1.3)) + E[1] * v];
}
// qual cabeça do pescoço dobrado ataca: primeiro a de baixo, depois a de cima
const hidQual = b => b.pesc[b.cab].duas === 2 ? 'baixa' : 'alta';
function hidDuplaMat(n) { const D = HID_DUPLA[n], c = Math.cos(D.a) * D.s, d = Math.sin(D.a) * D.s, [x, y] = HID_DUPLA_P.pe; return [c, d, -d, c, D.pe[0] - (c * x - d * y), D.pe[1] - (d * x + c * y)]; }
// testa ou olho da cabeça que ataca, no quadro
function hidRosto(b, k) {
  if (hidNoBote(b)) return hidBotePonto(b, HID_BOTE_P[k]);
  if (!b.pesc[b.cab].duas) return HID_P[b.cab][k];
  const m = hidDuplaMat(b.cab), p = HID_DUPLA_P[hidQual(b)][k];
  return [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5]];
}
const hidNoBote = b => (b.passo === 'bote' && b.passoT > b.dur * HID_ARMA) || b.passo === 'acerta' || (b.passo === 'recua' && b.passoT < 0.25) || (b.passo === 'recolhe' && b.passoT < 0.2 && !b.mesma);
// para onde o corpo vai: o lugar em que a boca da cabeça que ataca chega no rosto do Jasper
function hidNoJasper(b) {
  const g = { x: 0, pe: 0, esc: 1.1 }, m = hidBoteMat(b.cab, ...HID_ESTICA[b.cab]), p = HID_BOTE_P.boca, u = hidAltura() * g.esc / HID_Q.alto;
  const q = [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5]];
  const d = b.cab === 'dir' ? 46 : 0;                                          // a da direita morde por cima: o corpo não pode tampar o Jasper
  g.x = CAP_X() + 26 + d - (q[0] - HID_Q.px) * u; g.pe = shipMetrics().deckY - 112 - d - (q[1] - HID_Q.pe) * u;
  return g;
}

// ---------- lógica ----------
function hidVai(b, passo) { b.passo = passo; b.passoT = 0; b.de = { x: b.x, pe: b.pe, esc: b.esc }; }
function hidLetra(b, text, col) { const c = hidCasa(); floaters.push({ x: Math.min(W - 132, Math.max(132, W / 2)), y: Math.max(150, c.pe - hidAltura() - 34), t: 0, text: text, col: col }); }
const hidVivas = b => HID_NOMES.filter(n => b.pesc[n].est === 'viva');
function hidAtaca(b, dur) {
  const v = hidVivas(b), l = v.length > 1 ? v.filter(n => n !== b.cab) : v;
  if (!b.mesma) b.cab = v.find(n => b.pesc[n].duas === 2) || l[Math.floor(Math.random() * l.length)];
  b.mesma = false; hidVai(b, 'bote'); minoNovoAlvo(b); b.dur = dur; b.solta = false;
  const p = hidPonto(b, hidRosto(b, 'testa')); b.alvo.x = p.x; b.alvo.y = p.y; sfx('hidraAviso');
}

function hidTick(dt) {
  const b = boss;
  if (!b || b.kind !== 'hidra') return;
  for (const n of HID_NOMES) { const p = b.pesc[n]; p.nasce = Math.min(1, p.nasce + dt / 0.6); if (p.est === 'queimada' && Math.random() < dt * 3) hidFumaca(b, n); }
  for (const c of b.caidas) {
    c.t += dt; c.vy += 950 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.rot += c.vr * dt;
    if (c.y > c.chao) { c.y = c.chao; if (!c.bateu) { c.bateu = true; shake = Math.max(shake, 0.14); minoPoeira(c.x, c.y + 20, 6); } c.vy *= -0.28; c.vx *= 0.5; c.vr *= 0.35; }
  }
  b.caidas = b.caidas.filter(c => c.t < 1.7);
  if (b.phase === 'entry') { const c = hidCasa(); b.x = c.x; b.pe = c.pe; }
  if (b.phase !== 'fight') { b.alvo = null; return; }
  if (b.alvo) {                                                                // o símbolo acompanha a cabeça (sem pular quando a peça troca)
    const p = b.passo === 'queima' ? hidPonta(b) : hidPonto(b, hidRosto(b, 'testa')), k = Math.min(1, dt * 14);
    b.alvo.t += dt; b.alvo.x += (Math.min(W - 44, Math.max(44, p.x)) - b.alvo.x) * k; b.alvo.y += (Math.max(p.y, 104) - b.alvo.y) * k;
  }
}
function hidFight(b, dt) {
  const f = b.fase2 ? 1 : 0;
  b.passoT += dt;
  for (const c of b.cai) c.in -= dt;                                           // barris que o tremor soltou
  for (const c of b.cai.filter(c => c.in <= 0)) { enemies.push({ x: c.x, y: BOSS_NASCE_Y, sym: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)], seed: Math.random() * 6.28 }); sfx('inimigoAgua'); }
  b.cai = b.cai.filter(c => c.in > 0);
  const emCasa = () => { const c = hidCasa(); b.x = c.x; b.pe = c.pe; b.esc = 1; };

  if (b.passo === 'parado') {
    emCasa();
    if (b.passoT >= HID_DESCANSO[f]) {
      b.resta = b.fase2 || HID_NOMES.some(n => b.pesc[n].duas === 2) ? 1 : 0; b.mesma = false;
      hidAtaca(b, HID_BOTE[f]);
      if (b.vez++ === 0) hidLetra(b, 'Desenhe o símbolo!', '#FFE27A');
    }
  } else if (b.passo === 'bote') {
    const ini = b.dur * HID_ARMA;
    if (b.passoT < ini) b.de = { x: b.x, pe: b.pe, esc: b.esc };
    else { if (!b.solta) { b.solta = true; sfx('hidraBote'); } minoEntre(b, hidNoJasper(b), Math.pow(Math.min(1, (b.passoT - ini) / (b.dur - ini)), 2)); }
    if (b.passoT >= b.dur && !(b.alvo.doomed && b.passoT < b.dur + 0.5)) {      // a mordida chegou (corte já a caminho ainda salva)
      b.alvo = null; lives--; shake = 0.45; capReact('dano', 0.7); sfx('vida'); sfx('hidraMorde');
      minoPoeira(CAP_X(), shipMetrics().deckY - 6, 6);
      hidVai(b, 'acerta');
    }
  } else if (b.passo === 'recolhe') {                                          // bote rebatido: a cabeça volta, e outra já arma
    const u = Math.min(1, b.passoT / 0.45); minoEntre(b, hidCasa(), u * (2 - u));
    if (u >= 1) { b.resta--; hidAtaca(b, HID_BOTE2); hidLetra(b, 'Outro bote!', '#FFE27A'); }
  } else if (b.passo === 'corte') {
    const u = Math.min(1, b.passoT / 0.5); minoEntre(b, hidCasa(), u * (2 - u));
    if (u >= 1) { hidVai(b, 'queima'); minoNovoAlvo(b); b.dur = HID_QUEIMA[f]; const p = hidPonta(b); b.alvo.x = p.x; b.alvo.y = p.y; hidLetra(b, 'Queime o pescoço!', '#FFB347'); }
  } else if (b.passo === 'queima') {
    emCasa();
    if (b.pesc[b.cab].fogo > 0 && Math.random() < dt * 26) hidChama(b, b.cab, 1);
    if (b.passoT >= b.dur && !(b.alvo && b.alvo.doomed && b.passoT < b.dur + 0.5)) hidNasce(b);
  } else if (b.passo === 'acerta') {
    if (b.passoT >= 0.4) hidVai(b, 'recua');
  } else if (b.passo === 'recua') {
    const u = Math.min(1, b.passoT / 0.6); minoEntre(b, hidCasa(), u * (2 - u));
    if (u >= 1) hidVai(b, 'parado');
  } else if (b.passo === 'furia') {                                            // as três renascem, uma depois da outra
    emCasa();
    HID_NOMES.forEach((n, i) => { if (b.pesc[n].est !== 'viva' && b.passoT > 0.5 + i * 0.35) { hidRenasce(b, n); sfx('hidraNasce'); shake = Math.max(shake, 0.2); } });
    if (b.passoT >= 2.3) hidVai(b, 'parado');
  }
}
function hidRenasce(b, n, duas) { Object.assign(b.pesc[n], { est: 'viva', fogo: 0, nasce: 0, acertos: 0, duas: duas || 0 }); const p = hidPonto(b, HID_P[n].corte); minoPoeira(p.x, p.y, 8); }
// não queimou a tempo: nascem duas no lugar e a vida volta
function hidNasce(b) {
  b.hp = Math.min(b.max, b.hp + b.pesc[b.cab].acertos); hidRenasce(b, b.cab, 2);
  b.alvo = null; sfx('hidraNasce'); impacto(0.25, 60);
  hidLetra(b, 'Duas nasceram no lugar!', '#FF8A5A');
  hidVai(b, 'parado');
}
// a cabeça cortada voa e cai na lama
function hidCai(b) {
  const o = hidRosto(b, 'olho'), c = hidPonto(b, o);
  b.caidas.push({ im: HID['cai-' + b.cab], x: c.x, y: c.y, vx: -150 + Math.random() * 40, vy: -260, rot: 0, vr: -3.4, t: 0, u: hidU(b) * (b.pesc[b.cab].duas ? 0.85 : 1), chao: Math.max(c.y + 30, hidCasa().pe + 20), bateu: false });
  sfx('hidraCorta'); impacto(0.3, [60, 40, 60]); hidLetra(b, 'Cabeça cortada!', '#FFD773');
}
function hidCorta(b) {
  const p = b.pesc[b.cab];
  hidCai(b);
  p.est = 'cortada'; p.fogo = 0; p.acertos = 0; p.duas = 0;
  b.alvo = null; hidVai(b, 'corte');
  const f = b.fase2 ? 1 : 0, n = HID_BARRIS[f], ini = Math.random();
  b.cai = Array.from({ length: n }, (_, i) => ({ in: 0.7 + i * 1.1, x: 46 + (W - 92) * (((i + ini) / n) % 1) }));
}
// o golpe chegou nela (popEnemy do game.js)
function hidAcerto(t) {
  const b = boss;
  if (b.phase !== 'fight' || t !== b.alvo) return;
  if (b.passo === 'bote') {
    sfx('contraAtaque'); capReact('comemorando', 0.7); minoFaisca(t.x, t.y, 18);
    if (b.pesc[b.cab].duas === 2) { hidCai(b); b.pesc[b.cab].duas = 1; b.mesma = true; b.alvo = null; hidVai(b, 'recolhe'); }   // corta a de baixo, vem a de cima
    else if (b.resta > 0) { b.alvo = null; hidVai(b, 'recolhe'); impacto(0.2, 50); hidLetra(b, 'Contra-ataque!', '#FFD773'); }
    else hidCorta(b);
  } else if (b.passo === 'queima') {
    const f = b.fase2 ? 1 : 0, p = b.pesc[b.cab];
    p.acertos++; p.fogo = Math.min(1, p.acertos / HID_QUEIMA_N[f]);
    hidChama(b, b.cab, 16); sfx('hidraQueima');
    score += 1; scoreBump = 0.18; ganhaOuro(1); coins.push({ sx: t.x, sy: t.y, t: 0 });
    const pronto = p.acertos >= HID_QUEIMA_N[f];
    if (pronto) p.est = 'queimada';
    b.golpe = true; bossDamage(1); b.golpe = false;
    if (b.phase !== 'fight') return;
    if (!pronto) { minoNovoAlvo(b); const q = hidPonta(b); b.alvo.x = q.x; b.alvo.y = q.y; return; }
    b.alvo = null;
    if (hidVivas(b).length) { hidLetra(b, 'Pescoço queimado!', '#FFB347'); hidVai(b, 'parado'); }
    else { b.fase2 = true; b.cab = null; hidVai(b, 'furia'); hidLetra(b, 'As cabeças renasceram!', '#FF8A5A'); sfx('hidraEntra'); }
  }
}
function hidChama(b, n, q) {
  const p = hidPonto(b, HID_P[n].corte);
  for (let i = 0; i < q; i++) debris.push({ x: p.x + (Math.random() - 0.5) * 34, y: p.y - 4 + (Math.random() - 0.5) * 14, vx: (Math.random() - 0.5) * (q > 1 ? 170 : 40), vy: -60 - Math.random() * (q > 1 ? 230 : 90), g: -60, rot: 0, vr: 0, dw: 4 + Math.random() * 8, dh: 0, col: ['#FFE9A0', '#FFB347', '#FF7A2A', '#E2491C'][i % 4 || Math.floor(Math.random() * 4)], round: true, life: 0.55, t: 0 });
}
function hidFumaca(b, n) { const p = hidPonto(b, HID_P[n].corte); debris.push({ x: p.x + (Math.random() - 0.5) * 16, y: p.y - 6, vx: 6, vy: -26 - Math.random() * 16, g: -8, rot: 0, vr: 0, dw: 5 + Math.random() * 5, dh: 0, col: 'rgba(120,122,126,0.45)', round: true, life: 1.2, t: 0 }); }

// ---------- desenho ----------
function hidPeca(k, p, alpha) { const im = HID[k]; if (!minoOk(im) || alpha <= 0) return; ctx.save(); ctx.globalAlpha *= alpha === undefined ? 1 : alpha; vivoPinta(im, p[0], p[1], im.naturalWidth, im.naturalHeight); ctx.restore(); }
// as cabeças balançam; a que arma o bote recua
const hidBalanca = (b, n, arma) => arma ? 0.13 * Math.min(1, b.passoT / (b.dur * HID_ARMA)) + Math.sin(b.passoT * 34) * 0.008 : Math.sin(b.t * 1.7 + b.pesc[n].fase) * 0.02;
const hidCresce = e => e.nasce < 1 ? Math.max(0.05, easeBack(e.nasce)) : 1;
function hidDuplaPeca(b, n, qual) {
  const im = HID['dupla-' + qual], e = b.pesc[n], [gx, gy] = HID_DUPLA_P[qual].gira, [px, py] = HID_DUPLA_P.pe, s = hidCresce(e);
  if (!minoOk(im)) return;
  const g = hidBalanca(b, n, b.phase === 'fight' && b.passo === 'bote' && b.cab === n && !hidNoBote(b) && hidQual(b) === qual) * (qual === 'alta' ? 0.6 : 1);
  ctx.save(); ctx.transform(...hidDuplaMat(n)); ctx.translate(px, py); ctx.scale(s, s); ctx.translate(gx - px, gy - py); ctx.rotate(g); ctx.drawImage(im, -gx, -gy); ctx.restore();
}
function hidCorpo(b) {
  const fala = b.phase === 'fight', bote = fala && hidNoBote(b) ? b.cab : null;
  hidPeca('base', HID_Q.base);
  const ordem = bote ? [...HID_NOMES.filter(n => n !== bote), bote] : HID_NOMES;
  for (const n of ordem) {
    const P = HID_P[n], e = b.pesc[n];
    if (n === bote) {
      if (e.duas === 2) { if (n === 'dir') hidPeca('toco-' + n, P.toco); hidDuplaPeca(b, n, 'alta'); }   // a outra cabeça fica
      ctx.save(); ctx.transform(...hidBoteMat(n, ...hidBoteEstica(b))); if (minoOk(HID.bote)) ctx.drawImage(HID.bote, 0, 0); ctx.restore(); continue;
    }
    if (e.est === 'viva' && e.duas) {
      if (n === 'dir') hidPeca('toco-' + n, P.toco);
      if (e.duas === 2) hidDuplaPeca(b, n, 'baixa');
      hidDuplaPeca(b, n, 'alta'); continue;
    }
    hidPeca('toco-' + n, P.toco);
    if (e.est !== 'viva') { hidPeca('queima-' + n, P.queima, e.est === 'queimada' ? 1 : e.fogo * 0.8); continue; }
    const g = hidBalanca(b, n, fala && b.passo === 'bote' && b.cab === n), s = hidCresce(e);
    ctx.save(); ctx.translate(P.corte[0], P.corte[1]); ctx.rotate(g); ctx.scale(s, s); ctx.translate(-P.corte[0], -P.corte[1]);
    hidPeca('cab-' + n, P.cab); ctx.restore();
  }
}
function hidDesenha() {
  const b = boss;
  if (b.phase === 'entry' && b.t < 1.0) return;
  const fim = b.phase === 'dying' || b.phase === 'out' ? (b.phase === 'out' ? 2.6 + b.outT : b.dyingT) : 0, u = hidU(b);
  let alpha = 1, x = b.x, giro = 0;
  if (b.phase === 'entry') alpha = bossEase((b.t - 1.0) / 0.9);
  if (fim) { alpha = Math.max(0, 1 - Math.max(0, fim - 1.4) / 1.1); giro = 0.07 * bossEase(fim / 1.4); }
  if (b.phase === 'fight') {
    if (b.hurt > 0) x += Math.sin(clock * 80) * 4 * Math.min(1, b.hurt / 0.25);
    if (b.passo === 'furia' && b.passoT < 1.8) x += Math.sin(b.passoT * 46) * 2.5;
  }
  ctx.save(); ctx.globalAlpha = alpha;
  terraSombra(x + 6, b.pe - 8, hidAltura() * b.esc * 0.4, 0.75);
  ctx.translate(x, b.pe); ctx.rotate(giro); ctx.scale(u, u * (1 + Math.sin(b.t * 2.1) * 0.006)); ctx.translate(-HID_Q.px, -HID_Q.pe);
  hidCorpo(b);
  ctx.restore();
  for (const c of b.caidas) {                                                  // a cabeça cortada cai e some na lama
    if (!minoOk(c.im)) continue;
    ctx.save(); ctx.globalAlpha = Math.min(1, (1.7 - c.t) / 0.5); ctx.translate(c.x, c.y); ctx.rotate(c.rot); ctx.scale(c.u, c.u);
    ctx.drawImage(c.im, -c.im.naturalWidth / 2, -c.im.naturalHeight / 2); ctx.restore();
  }
  if (fim > 1.2 && alpha > 0 && Math.random() < 0.6) minoPoeira(b.x + (Math.random() - 0.5) * 150, b.pe - Math.random() * hidAltura() * 0.6, 1);
  if (b.phase === 'fight' && b.passo === 'bote') hidOlho(b);
}
function hidOlho(b) {                                                          // o olho acende conforme a mordida chega
  const f = 0.35 + 0.65 * Math.min(1, b.passoT / b.dur), p = hidPonto(b, hidRosto(b, 'olho')), r = hidAltura() * b.esc * 0.07 * f, g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
  g.addColorStop(0, 'rgba(255,200,70,' + 0.7 * f + ')'); g.addColorStop(1, 'rgba(255,120,20,0)');
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(p.x - r, p.y - r, r * 2, r * 2); ctx.restore();
}
// símbolo e anel (por cima dos barris: o jogador precisa ver sempre)
function hidFX() {
  const b = boss;
  if (!b || b.kind !== 'hidra' || b.phase !== 'fight' || !b.alvo) return;
  chefeAnel(b.alvo, Math.min(1, b.passoT / b.dur));
  chefeAlvo(b.alvo);
}

CHEFES_NOVOS.hidra = {
  nome: 'Hidra', aviso: 'Corte e queime!', vencido: 'Hidra derrotada!', tema: 'pedra', som: 'hidraEntra',
  hp: HID_HP, terra: true, carrega: hidCarrega, reset: hidReset, init: hidInit, geom: hidGeom, tick: hidTick, fight: hidFight,
  alvo: minoAlvo, acerto: hidAcerto, imune: b => !b.golpe,                     // só o fogo no pescoço cortado tira vida
  licao: b => b.passo === 'bote' && b.passoT > 0.6,
  desenha: hidDesenha, fx: hidFX,
  fundoOk: () => minoOk(HID.fundo), fundo: (t, e) => terraFundo(HID.fundo, HID_FOGO, t, e)
};

// ---------- Traduções ----------
const HID_TR = {
  en: { 'Corte e queime!': 'Cut and burn!', 'Hidra derrotada!': 'Hydra defeated!', 'Outro bote!': 'Another strike!', 'Cabeça cortada!': 'Head cut off!', 'Queime o pescoço!': 'Burn the neck!', 'Pescoço queimado!': 'Neck burned!', 'Duas nasceram no lugar!': 'Two grew in its place!', 'As cabeças renasceram!': 'The heads are reborn!' },
  es: { 'Corte e queime!': '¡Corta y quema!', 'Hidra derrotada!': '¡Hidra derrotada!', 'Outro bote!': '¡Otra embestida!', 'Cabeça cortada!': '¡Cabeza cortada!', 'Queime o pescoço!': '¡Quema el cuello!', 'Pescoço queimado!': '¡Cuello quemado!', 'Duas nasceram no lugar!': '¡Dos crecieron en su lugar!', 'As cabeças renasceram!': '¡Las cabezas renacieron!' },
  it: { 'Corte e queime!': 'Taglia e brucia!', 'Hidra derrotada!': 'Idra sconfitta!', 'Outro bote!': 'Un altro assalto!', 'Cabeça cortada!': 'Testa mozzata!', 'Queime o pescoço!': 'Brucia il collo!', 'Pescoço queimado!': 'Collo bruciato!', 'Duas nasceram no lugar!': 'Due sono cresciute al suo posto!', 'As cabeças renasceram!': 'Le teste sono rinate!' },
  fr: { 'Corte e queime!': 'Coupe et brûle !', 'Hidra derrotada!': 'Hydre vaincue !', 'Outro bote!': 'Encore une attaque !', 'Cabeça cortada!': 'Tête coupée !', 'Queime o pescoço!': 'Brûle le cou !', 'Pescoço queimado!': 'Cou brûlé !', 'Duas nasceram no lugar!': 'Deux ont poussé à sa place !', 'As cabeças renasceram!': 'Les têtes renaissent !' },
  ja: { 'Corte e queime!': '斬って焼け！', 'Hidra derrotada!': 'ヒドラを倒した！', 'Outro bote!': 'もう一撃くる！', 'Cabeça cortada!': '首を斬った！', 'Queime o pescoço!': '首を焼け！', 'Pescoço queimado!': '首を焼いた！', 'Duas nasceram no lugar!': '二本生えてきた！', 'As cabeças renasceram!': '首がよみがえった！' }
};
for (const l in HID_TR) if (typeof TRADUCOES !== 'undefined' && TRADUCOES[l]) Object.assign(TRADUCOES[l], HID_TR[l]);
