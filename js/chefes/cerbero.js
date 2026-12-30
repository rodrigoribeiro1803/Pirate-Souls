// ======================================================
//  CÉRBERO (Capítulo 2, Portões do Submundo) — luta em terra (terra.js) com CONTRA-ATAQUE: UMA CABEÇA DORME
//  - das três cabeças, uma sempre dorme. SÓ ela leva dano: tem um símbolo em cima, sem anel
//  - as acordadas mordem: uma arma o bote com um símbolo e um anel; desenhado a tempo = contra-ataque, a cabeça fica
//    zonza e sobra tempo para bater na que dorme; sem desenhar, a mordida tira 1 vida do Jasper
//  - depois de alguns acertos (ou de um tempo) a que dorme acorda, uiva (caem barris) e outra adormece
//  - FASE 2 (metade da vida): o sono fica leve (acorda mais cedo) e as duas acordadas mordem, uma depois da outra
//  - vencido, as três adormecem
//  Montado em peças (assets/images/chefes/cerbero/), no quadro de 777x655 (scripts/cerbero_jogo.py):
//  um corpo (de pé ou no salto) e, por cima, as cabeças que não estão no estado comum. O corpo já traz as três acordadas
//  (carregue DEPOIS do minotauro.js, que tem a poeira e as fagulhas, e ANTES do game.js)
// ======================================================

// ---------- Ajustes ----------
const CER_HP = 18;
const CER_FASE2 = 0.5;                 // fração da vida em que o sono fica leve
const CER_DESCANSO = [2.4, 1.8];       // segundos entre um ataque e outro (fase 1, fase 2)
const CER_BOTE = [2.8, 2.4];           // segundos até a mordida (é o tempo para desenhar)
const CER_BOTE2 = 2.1;                 // a segunda mordida seguida
const CER_ARMA = 0.5;                  // fração do bote em que ele ainda está no lugar, tomando impulso
const CER_ZONZO = [2.0, 1.6];          // cabeça zonza depois do contra-ataque
const CER_SONO_N = [3, 2];             // acertos até a que dorme acordar
const CER_SONO_T = [10, 7];            // ou segundos dormindo
const CER_TROCA = 1.5;                 // uma acorda e outra adormece
const CER_BARRIS = [1, 2];             // barris que o uivo derruba
const CER_ALTURA = 236;                // da pata ao alto da cabeça do meio (o Jasper tem 175)
const CER_PE_Y = 0.69;                 // onde ele pisa (fração da altura da arte do fundo)
const CER_FOGO = [{ x: 0.212, y: 0.505 }, { x: 0.793, y: 0.505 }];   // os dois braseiros (fogo azul)
// ---------- Peças (px do quadro) ----------
const CER_Q = { w: 777, h: 655, alto: 640, px: 345, pe: 641 };
// dorme/morde/dor/salto = canto de cada cabeça; simb = lugar do símbolo; olho, boca, nariz = efeitos e alvo da mordida
const CER_P = {
  esq:  { dorme: [2, 169],   morde: [0, 161],  dor: [0, 161],  simb: [62, 112],  olho: [79, 251],  boca: [92, 348],  nariz: [60, 280] },
  meio: { dorme: [163, 24],  morde: [163, 20], dor: [163, 20], simb: [236, -44], olho: [248, 102], boca: [258, 190], nariz: [222, 130] },
  dir:  { dorme: [407, 105], morde: [398, 99], dor: [398, 99], salto: [398, 99], simb: [556, 42],  olho: [539, 178], boca: [536, 270], nariz: [567, 200] }
};
const CER_NOMES = ['esq', 'meio', 'dir'];

// ---------- Imagens (só baixam quando a ilha dele começa) ----------
const CER = {};
function cerCarrega() {
  if (CER.parado) return;
  const cria = p => { const i = new Image(); i.src = 'assets/images/' + p; return i; };
  for (const k of ['parado', 'salto', 'dir-dorme-salto', 'dir-morde-salto', 'vao-dir-salto', ...CER_NOMES.flatMap(n => [n + '-dorme', n + '-morde', n + '-dor', 'vao-' + n + '-dorme', 'vao-' + n + '-morde'])]) CER[k] = cria('chefes/cerbero/' + k + '.png');
  CER.fundo = cria('fundos/fundo-cerbero-base.jpg'); cenaLiga(CER.fundo, 'cerbero', cria);
}

// ---------- Estado (fica no boss: some junto com ele) ----------
// passo: parado | bote | recolhe (rebatido, vem outra mordida) | zonzo | acerta | recua | troca | furia
// alvo = símbolo da mordida; sono = símbolo da cabeça que dorme
function cerReset() { cerFeitas.clear(); }
function cerInit(b) {
  cerCarrega(); terraCarrega('espada'); licaoCarrega();
  const c = cerCasa();
  Object.assign(b, { passo: 'parado', passoT: -1.7, fase2: false, alvo: null, sono: null, dorme: 'meio', dormeT: 0, sonoN: 0, acordou: false, x: c.x, pe: c.pe, esc: 1, de: null, golpe: false, cai: [], vez: 0, dur: 0, resta: 0, cab: null });
}
function cerAltura() { return Math.max(140, Math.min(cerCasa().pe - 150, CER_ALTURA)); }
function cerCasa() { const F = terraFundoRet(), deck = shipMetrics().deckY; return { x: F.x + F.w * (CER_FOGO[0].x + CER_FOGO[1].x) / 2 - 6, pe: Math.min(F.y + F.h * CER_PE_Y, deck - 150), esc: 1 }; }   // no meio dos dois braseiros, à frente deles
function cerGeom() { const h = cerAltura() * boss.esc; return { w: h * 1.1, h: h, x: boss.x, y: boss.pe - h * 0.55, pe: boss.pe, bottom: boss.pe }; }
const cerU = b => cerAltura() * b.esc / CER_Q.alto;
function cerPonto(b, p) { const u = cerU(b); return { x: b.x + (p[0] - CER_Q.px) * u, y: b.pe + (p[1] - CER_Q.pe) * u }; }   // ponto do quadro na tela
function cerSimb(b, n) { const p = cerPonto(b, CER_P[n].simb); return { x: Math.min(W - 44, Math.max(44, p.x)), y: Math.max(p.y, 104) }; }
// para onde ele salta: a boca da cabeça que morde chega no rosto do Jasper
function cerNoJasper(b) {
  const g = { x: 0, pe: 0, esc: 1.12 }, u = cerAltura() * g.esc / CER_Q.alto, p = CER_P[b.cab].boca, d = { esq: 0, meio: 84, dir: 128 }[b.cab], alto = { esq: 0, meio: 30, dir: 0 }[b.cab];   // as de trás mordem por cima: o corpo não pode tampar o Jasper
  g.x = CAP_X() + 30 + d - (p[0] - CER_Q.px) * u; g.pe = b.cab === 'dir' ? shipMetrics().deckY - 84 : shipMetrics().deckY - 108 - alto - (p[1] - CER_Q.pe) * u;
  return g;
}

// ---------- lógica ----------
function cerVai(b, passo) { b.passo = passo; b.passoT = 0; b.de = { x: b.x, pe: b.pe, esc: b.esc }; }
function cerLetra(b, text, col) { const c = cerCasa(); floaters.push({ x: Math.min(W - 132, Math.max(132, W / 2)), y: Math.max(150, c.pe - cerAltura() - 62), t: 0, text: text, col: col }); }
function cerSorteia(b, velho) {                                                // nunca o mesmo símbolo de antes nem o do outro alvo
  const fora = [velho, b.alvo && b.alvo.sym, b.sono && b.sono.sym], l = SYMBOLS.filter(s => !fora.includes(s));
  return l[Math.floor(Math.random() * l.length)];
}
function cerNovo(b, n, velho) { const p = cerSimb(b, n); return { kind: 'alvoChefe', sym: cerSorteia(b, velho), x: p.x, y: p.y, doomed: false, t: 0 }; }
function cerAtaca(b, dur) {
  const l = CER_NOMES.filter(n => n !== b.dorme && n !== b.cab), t = l.length ? l : CER_NOMES.filter(n => n !== b.dorme);
  b.cab = t[Math.floor(Math.random() * t.length)];
  cerVai(b, 'bote'); b.alvo = cerNovo(b, b.cab); b.dur = dur; b.solta = false; sfx('cerberoAviso');
}
function cerAcorda(b) {                                                        // a que dormia acorda e uiva
  b.sono = null; b.alvo = null; b.acordou = false; b.cab = b.dorme; b.caiu = false; b.uivou = false;
  cerVai(b, 'troca');
}
// o símbolo da que dorme vale enquanto ele está no lugar
const cerSonoVale = b => b.sono && !b.acordou && (b.passo === 'parado' || b.passo === 'zonzo' || (b.passo === 'bote' && b.passoT < b.dur * CER_ARMA));

function cerTick(dt) {
  const b = boss;
  if (!b || b.kind !== 'cerbero') return;
  if (b.phase === 'entry') { const c = cerCasa(); b.x = c.x; b.pe = c.pe; }
  if (b.phase !== 'fight') { b.alvo = b.sono = null; return; }
  const segue = (a, n) => { const p = cerSimb(b, n), k = Math.min(1, dt * 14); a.t += dt; a.x += (p.x - a.x) * k; a.y += (p.y - a.y) * k; };
  if (b.alvo) segue(b.alvo, b.cab);
  if (b.sono) segue(b.sono, b.dorme);
  if (b.dorme && b.passo !== 'furia' && Math.random() < dt * 5) cerSopro(b, b.dorme);
}
function cerFight(b, dt) {
  const f = b.fase2 ? 1 : 0, emCasa = () => { const c = cerCasa(); b.x = c.x; b.pe = c.pe; b.esc = 1; };
  b.passoT += dt;
  if (b.dorme) b.dormeT += dt;
  for (const c of b.cai) c.in -= dt;                                           // barris que o uivo derrubou
  for (const c of b.cai.filter(c => c.in <= 0)) { enemies.push({ x: c.x, y: BOSS_NASCE_Y, sym: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)], seed: Math.random() * 6.28 }); sfx('inimigoAgua'); }
  b.cai = b.cai.filter(c => c.in > 0);
  if (!b.sono && !b.acordou && b.dorme && b.passo === 'parado' && b.passoT > 0) b.sono = cerNovo(b, b.dorme);
  if (b.dorme && !b.acordou && b.dormeT > CER_SONO_T[f] && !(b.sono && b.sono.doomed)) { b.acordou = true; b.sono = null; }   // dormiu demais

  if (b.passo === 'parado') {
    emCasa();
    if (b.acordou) cerAcorda(b);
    else if (b.passoT >= CER_DESCANSO[f]) {
      b.resta = f; cerAtaca(b, CER_BOTE[f]);
      if (b.vez++ === 0) cerLetra(b, 'Desenhe o símbolo!', '#FFE27A');
    }
  } else if (b.passo === 'bote') {
    const ini = b.dur * CER_ARMA;
    if (b.passoT < ini) { emCasa(); b.de = { x: b.x, pe: b.pe, esc: b.esc }; }
    else {
      if (!b.solta) { b.solta = true; sfx('cerberoSalto'); minoPoeira(b.x, b.pe, 7); }
      const v = Math.min(1, (b.passoT - ini) / (b.dur - ini));
      minoEntre(b, cerNoJasper(b), Math.pow(v, 1.7)); b.pe -= Math.sin(Math.PI * v) * 34;
    }
    if (b.passoT >= b.dur && !(b.alvo.doomed && b.passoT < b.dur + 0.5)) {      // a mordida chegou (corte já a caminho ainda salva)
      b.alvo = null; lives--; shake = 0.45; capReact('dano', 0.7); sfx('vida'); sfx('cerberoMorde');
      minoPoeira(CAP_X(), shipMetrics().deckY - 6, 6);
      cerVai(b, 'acerta');
    }
  } else if (b.passo === 'recolhe') {                                          // rebatido: volta, e a outra acordada já arma
    const u = Math.min(1, b.passoT / 0.55); minoEntre(b, cerCasa(), u * (2 - u));
    if (u >= 1) { b.resta--; cerAtaca(b, CER_BOTE2); cerLetra(b, 'Outra mordida!', '#FFE27A'); }
  } else if (b.passo === 'zonzo') {
    const u = Math.min(1, b.passoT / 0.55); minoEntre(b, cerCasa(), u * (2 - u));
    if (u >= 1 && !b.sono && !b.acordou && b.dorme) b.sono = cerNovo(b, b.dorme);
    if (b.passoT >= 0.55 && b.acordou || b.passoT >= 0.55 + CER_ZONZO[f]) { cerVai(b, 'parado'); b.passoT = CER_DESCANSO[f] * 0.5; }
  } else if (b.passo === 'acerta') {
    if (b.passoT >= 0.4) cerVai(b, 'recua');
  } else if (b.passo === 'recua') {
    const u = Math.min(1, b.passoT / 0.6); minoEntre(b, cerCasa(), u * (2 - u));
    if (u >= 1) cerVai(b, 'parado');
  } else if (b.passo === 'troca') {                                            // acorda (dor), uiva, e outra adormece
    emCasa();
    if (b.passoT > 0.35 && !b.uivou) {
      b.uivou = true; b.dorme = null; sfx('cerberoAcorda'); cerLetra(b, 'Acordou!', '#FF8A5A'); impacto(0.22, 60);
      const n = CER_BARRIS[f], ini = Math.random();
      b.cai = Array.from({ length: n }, (_, i) => ({ in: 0.8 + i * 1.1, x: 46 + (W - 92) * (((i + ini) / n) % 1) }));
    }
    if (b.passoT > 1.05 && !b.caiu) {
      b.caiu = true; const l = CER_NOMES.filter(n => n !== b.cab); b.dorme = l[Math.floor(Math.random() * l.length)]; b.dormeT = 0; b.sonoN = 0; sfx('cerberoDorme');
    }
    if (b.passoT >= CER_TROCA) cerVai(b, 'parado');
  } else if (b.passo === 'furia') {                                            // metade da vida: as três rugem
    emCasa();
    if (b.passoT >= 1.7) { b.caiu = false; b.uivou = true; b.cab = b.cab || 'meio'; cerVai(b, 'troca'); b.passoT = 0.8; }
  }
}
// o golpe chegou nele (popEnemy do game.js)
function cerAcerto(t) {
  const b = boss, f = b.fase2 ? 1 : 0;
  if (b.phase !== 'fight') return;
  if (t === b.alvo && b.passo === 'bote') {
    sfx('contraAtaque'); capReact('comemorando', 0.7); minoFaisca(t.x, t.y, 18); impacto(0.2, 50); b.alvo = null;
    sfx('cerberoDor'); cerLetra(b, 'Contra-ataque!', '#FFD773');
    cerVai(b, b.resta > 0 ? 'recolhe' : 'zonzo');
  } else if (t === b.sono) {
    minoFaisca(t.x, t.y, 10); sfx('cerberoFere');
    score += 1; scoreBump = 0.18; ganhaOuro(1); coins.push({ sx: t.x, sy: t.y, t: 0 });
    b.sonoN++; b.sono = null; b.fere = { n: b.dorme, t: b.t };
    b.golpe = true; bossDamage(1); b.golpe = false;
    if (b.phase !== 'fight') return;
    if (!b.fase2 && b.hp <= b.max * CER_FASE2) {
      b.fase2 = true; b.alvo = null; b.acordou = false; b.cab = b.dorme; b.dorme = null; cerVai(b, 'furia'); cerLetra(b, 'O sono ficou leve!', '#FF8A5A'); sfx('cerberoEntra'); shake = 0.3;
    } else if (b.sonoN >= CER_SONO_N[f]) b.acordou = true;                     // acorda assim que ele estiver no lugar
    else b.sono = cerNovo(b, b.dorme, t.sym);
  }
}
function cerAlvo(sym) {                                                        // a mordida tem preferência
  const b = boss;
  if (b.phase !== 'fight') return null;
  if (b.alvo && !b.alvo.doomed && b.alvo.sym === sym) return b.alvo;
  return cerSonoVale(b) && !b.sono.doomed && b.sono.sym === sym ? b.sono : null;
}
function cerSopro(b, n) {                                                      // o ar frio saindo do focinho de quem dorme
  const p = cerPonto(b, CER_P[n].nariz), d = n === 'dir' ? 1 : -1;
  debris.push({ x: p.x + d * 6, y: p.y + 6, vx: d * (12 + Math.random() * 14), vy: -10 - Math.random() * 12, g: -14, rot: 0, vr: 0, dw: 4 + Math.random() * 5, dh: 0, col: 'rgba(190,226,232,0.34)', round: true, life: 1.1, t: 0 });
}

// ---------- desenho ----------
// estado de cada cabeça: '' = acordada (já vem no corpo)
function cerEstados(b) {
  const e = { esq: '', meio: '', dir: '' };
  if (b.phase === 'dying' || b.phase === 'out') { const t = b.phase === 'out' ? 9 : b.dyingT; CER_NOMES.forEach((n, i) => { e[n] = t > 0.5 + i * 0.4 ? 'dorme' : 'dor'; }); return e; }
  if (b.phase !== 'fight') { const ruge = b.t > 2 && b.t < 3; CER_NOMES.forEach(n => { e[n] = ruge ? 'morde' : ''; }); return e; }
  if (b.dorme) e[b.dorme] = 'dorme';
  if (b.fere && b.t - b.fere.t < 0.22 && b.fere.n === b.dorme) e[b.dorme] = 'dor';
  if (b.passo === 'bote' || b.passo === 'acerta') e[b.cab] = 'morde';
  else if (b.passo === 'recolhe' || b.passo === 'zonzo') e[b.cab] = 'dor';
  else if (b.passo === 'troca' && !b.caiu) e[b.cab] = b.passoT < 0.35 ? 'dor' : 'morde';
  else if (b.passo === 'furia') CER_NOMES.forEach(n => { e[n] = b.passoT < 0.3 ? 'dor' : 'morde'; });
  return e;
}
const cerNoAr = b => b.phase === 'fight' && ((b.passo === 'bote' && b.passoT > b.dur * CER_ARMA) || b.passo === 'acerta' || ((b.passo === 'recua' || b.passo === 'recolhe') && b.passoT < 0.4) || (b.passo === 'zonzo' && b.passoT < 0.35));
// corpo + cabeças numa tela só, guardada enquanto a combinação se repete (as últimas 8)
const cerFeitas = new Map();
function cerMonta(corpo, e) {
  const k = corpo + CER_NOMES.map(n => e[n][0] + e[n].length).join(), ja = cerFeitas.get(k);
  if (ja) return ja;
  if (!minoOk(CER[corpo])) return null;
  const pecas = CER_NOMES.filter(n => e[n]).map(n => {
    const s = corpo === 'salto' && n === 'dir' && e[n] !== 'dor';              // no salto as costas ficam mais baixas
    return { p: CER_P[n][s ? 'salto' : e[n]], im: CER[n + '-' + e[n] + (s ? '-salto' : '')], vao: CER[s ? 'vao-dir-salto' : 'vao-' + n + (e[n] === 'dorme' ? '-dorme' : '-morde')] };
  });
  if (pecas.some(q => !minoOk(q.im) || !minoOk(q.vao))) return CER[corpo];     // ainda baixando: o corpo comum
  let c = null;
  if (cerFeitas.size >= 8) { const v = cerFeitas.keys().next().value; c = cerFeitas.get(v); cerFeitas.delete(v); }
  if (!c) { c = document.createElement('canvas'); c.width = CER_Q.w; c.height = CER_Q.h; }
  const g = c.getContext('2d');
  g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, c.width, c.height); g.drawImage(CER[corpo], 0, 0);
  for (const q of pecas) {                                                     // abre o vão da cabeça e põe a outra no lugar, sem emenda
    g.globalCompositeOperation = 'destination-out'; g.drawImage(q.vao, q.p[0], q.p[1]);
    g.globalCompositeOperation = 'lighter'; g.drawImage(q.im, q.p[0], q.p[1]);
  }
  cerFeitas.set(k, c);
  return c;
}
// de pé: o peito enche (as três cabeças sobem juntas) e o rabo balança. Fatias da mesma arte: as patas não saem do lugar
const CER_VIVO = { alto: 300, baixo: 450, sobe: 6, rabo: 672, fatia: 3, abana: 11 };   // pixels da arte (777 x 655)
function cerVivo(im, x, y, forca) {
  const V = CER_VIVO, s = V.sobe * forca * (0.5 - 0.5 * Math.cos(clock * 2)), m = V.baixo - V.alto, w = CER_Q.w, h = CER_Q.h;
  const poe = (sx, sy, sw, sh, dy, dh) => ctx.drawImage(im, sx, sy, sw, sh, x + sx, y + dy, sw, dh);
  poe(0, V.baixo - 1, w, h - V.baixo + 1, V.baixo - 1, h - V.baixo + 1);
  poe(0, V.alto, V.rabo + 1, m, V.alto - s, m + s);
  for (let i = V.rabo; i < w; i += V.fatia) {
    const c = Math.pow((i - V.rabo) / (w - V.rabo), 1.4), n = Math.min(V.fatia + 0.6, w - i);
    poe(i, V.alto, n, m, V.alto - s + V.abana * forca * c * Math.sin(clock * 4 - c * 1.4), m + s);
  }
  poe(0, 0, w, V.alto + 1, -s, V.alto + 1);
}
function cerDesenha() {
  const b = boss;
  if (b.phase === 'entry' && b.t < 1.0) return;
  const fim = b.phase === 'dying' || b.phase === 'out' ? (b.phase === 'out' ? 2.6 + b.outT : b.dyingT) : 0, u = cerU(b), ar = cerNoAr(b);
  let alpha = 1, x = b.x, sx = 1, sy = ar ? 1 + Math.sin(b.t * 2) * 0.008 : 1, giro = 0;
  if (b.phase === 'entry') alpha = bossEase((b.t - 1.0) / 0.9);
  if (fim) { alpha = Math.max(0, 1 - Math.max(0, fim - 1.7) / 0.9); sy = 1 - 0.05 * bossEase(fim / 1.6); }
  if (b.phase === 'fight') {
    if (b.hurt > 0) x += Math.sin(clock * 80) * 4 * Math.min(1, b.hurt / 0.25);
    if (b.passo === 'furia' && b.passoT < 1.4) x += Math.sin(b.passoT * 46) * 2.5;
    if (b.passo === 'troca' && b.passoT < 0.9) x += Math.sin(b.passoT * 50) * 1.6;
    if (b.passo === 'bote' && !ar) { const c = Math.min(1, b.passoT / (b.dur * CER_ARMA)); sy *= 1 - 0.06 * c * c; sx = 1 + 0.02 * c * c; x += 12 * c * c + (c > 0.6 ? Math.sin(b.passoT * 40) * 1.2 : 0); }   // abaixa e recua antes de saltar
    if (b.passo === 'bote' && ar) giro = -0.05;
  }
  const im = cerMonta(ar ? 'salto' : 'parado', cerEstados(b));
  if (!im || (im.complete === false)) return;
  const chao = ar ? cerCasa().pe + (shipMetrics().deckY - cerCasa().pe) * Math.max(0, Math.min(1, (cerCasa().x - b.x) / 120)) * 0.8 : b.pe;
  ctx.save(); ctx.globalAlpha = alpha;
  terraSombra(x + 4, chao - 8, cerAltura() * b.esc * 0.46, ar ? 0.45 : 0.75);
  ctx.translate(x, b.pe); ctx.rotate(giro); ctx.scale(u * sx, u * sy);
  if (ar || alpha < 1) ctx.drawImage(im, -CER_Q.px, -CER_Q.pe); else cerVivo(im, -CER_Q.px, -CER_Q.pe, fim ? 0 : 1);
  ctx.restore();
  if (fim > 1.5 && alpha > 0 && Math.random() < 0.6) minoPoeira(b.x + (Math.random() - 0.5) * 190, b.pe - Math.random() * cerAltura() * 0.5, 1);
  if (b.phase === 'fight' && b.passo === 'bote') {                             // os olhos acendem conforme a mordida chega
    const q = 0.35 + 0.65 * Math.min(1, b.passoT / b.dur), p = cerPonto(b, CER_P[b.cab].olho);
    cerLuz(p.x, p.y, cerAltura() * b.esc * 0.1 * q, 0.42 * q);
  }
}
function cerLuz(x, y, r, a) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, 'rgba(120,235,240,' + a + ')'); g.addColorStop(1, 'rgba(40,150,190,0)');
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore();
}
// símbolos (por cima dos barris: o jogador precisa ver sempre)
function cerFX() {
  const b = boss;
  if (!b || b.kind !== 'cerbero' || b.phase !== 'fight') return;
  if (cerSonoVale(b)) { cerLuz(b.sono.x, b.sono.y, 50 + 4 * Math.sin(clock * 2.4), 0.4); chefeAlvo(b.sono); }
  if (b.alvo) { chefeAnel(b.alvo, Math.min(1, b.passoT / b.dur)); chefeAlvo(b.alvo); }
}

CHEFES_NOVOS.cerbero = {
  nome: 'Cérbero', aviso: 'Acerte a que dorme!', vencido: 'Cérbero derrotado!', tema: 'pedra', som: 'cerberoEntra',
  hp: CER_HP, terra: true, carrega: cerCarrega, reset: cerReset, init: cerInit, geom: cerGeom, tick: cerTick, fight: cerFight,
  alvo: cerAlvo, acerto: cerAcerto, imune: b => !b.golpe,                      // só a cabeça que dorme leva dano
  licao: b => b.passo === 'bote' && b.passoT > 0.6,
  desenha: cerDesenha, fx: cerFX,
  fundoOk: () => minoOk(CER.fundo), fundo: (t, e) => terraFundo(CER.fundo, CER_FOGO, t, e, 'azul')
};

// ---------- Traduções ----------
const CER_TR = {
  en: { 'Cérbero': 'Cerberus', 'Acerte a que dorme!': 'Strike the sleeping one!', 'Cérbero derrotado!': 'Cerberus defeated!', 'Outra mordida!': 'Another bite!', 'Acordou!': 'It woke up!', 'O sono ficou leve!': 'Their sleep grows light!' },
  es: { 'Cérbero': 'Cerbero', 'Acerte a que dorme!': '¡Golpea a la que duerme!', 'Cérbero derrotado!': '¡Cerbero derrotado!', 'Outra mordida!': '¡Otra mordida!', 'Acordou!': '¡Despertó!', 'O sono ficou leve!': '¡El sueño se volvió ligero!' },
  it: { 'Cérbero': 'Cerbero', 'Acerte a que dorme!': 'Colpisci quella che dorme!', 'Cérbero derrotado!': 'Cerbero sconfitto!', 'Outra mordida!': 'Un altro morso!', 'Acordou!': 'Si è svegliata!', 'O sono ficou leve!': 'Il sonno si è fatto leggero!' },
  fr: { 'Cérbero': 'Cerbère', 'Acerte a que dorme!': 'Frappe celle qui dort !', 'Cérbero derrotado!': 'Cerbère vaincu !', 'Outra mordida!': 'Encore une morsure !', 'Acordou!': 'Elle s\'est réveillée !', 'O sono ficou leve!': 'Leur sommeil est léger !' },
  ja: { 'Cérbero': 'ケルベロス', 'Acerte a que dorme!': '眠る頭を狙え！', 'Cérbero derrotado!': 'ケルベロスを倒した！', 'Outra mordida!': 'もう一度かみつく！', 'Acordou!': '目を覚ました！', 'O sono ficou leve!': '眠りが浅くなった！' }
};
for (const l in CER_TR) if (typeof TRADUCOES !== 'undefined' && TRADUCOES[l]) for (const k in CER_TR[l]) if (!(k in TRADUCOES[l])) TRADUCOES[l][k] = CER_TR[l][k];
