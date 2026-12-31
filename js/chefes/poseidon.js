// ======================================================
//  POSEIDON (Capítulo 2, Cidade Submersa, último chefe) — luta em terra (terra.js): CORTAR A ONDA
//  - ele ergue o tridente e uma onda gigante cresce atrás dele; na estocada ela passa para a frente e cobre tudo
//  - a onda traz 2 símbolos (depois 3), com um tempo só: os anéis fecham juntos. A ordem não importa
//  - todos desenhados a tempo: o mar se abre ao meio, Poseidon fica exposto e o Jasper golpeia. SÓ isso tira vida dele
//  - o tempo acabou: a onda desaba, 1 vida a menos
//  - nunca com barris na tela: ele espera o último cair. Na FASE 2 o tempo aperta
//  Artes: assets/images/chefes/poseidon/ — scripts/poseidon_jogo.py (poses) e poseidon_onda.py (a onda, do vídeo)
//  (carregue DEPOIS do minotauro.js, que tem as fagulhas, e ANTES do game.js)
// ======================================================

// ---------- Ajustes ----------
const POS_HP = 42;                     // vida
const POS_GOLPE = 6;                   // quanto tira cada onda cortada (7 vencem)
const POS_DUAS = 2;                    // ondas com 2 símbolos; depois são 3
const POS_FASE2 = 0.45;                // fração da vida em que começa a fase 2
const POS_TEMPO = { 2: [4.0, 3.4], 3: [5.2, 4.4] };   // segundos para cortar: nº de símbolos -> [fase 1, fase 2]
const POS_ERGUE = [1.15, 0.9];         // a onda crescendo atrás dele
const POS_ESTOCA = 0.5;                // a estocada: a onda passa para a frente
const POS_DESCANSO = [0.8, 0.55];      // respiro antes de chamar outra
const POS_BARRIS = [3, 4];             // barris depois de cada onda cortada
const POS_BARRIS_INI = 3;              // barris que abrem a luta
const POS_ALTURA = 312;                // o maior dos chefes (o Jasper tem 175)
const POS_PE_Y = 0.69;                 // onde ele pisa (fração da altura da arte do fundo)
const POS_POSES = { parado: 0.561, ergue: 0.501, golpe: 0.595, dano: 0.533 };   // meio dos pés (x, em fração da imagem)
const POS_ABRE_QPS = 15;               // quadros por segundo do mar se abrindo (14 quadros)
const POS_ABRE_GOLPE = 0.55;           // segundos até o Jasper acertar pela abertura
const POS_VIVA = [0, 1, 2, 3, 4, 5, 4, 3, 2, 1];   // a onda viva vai e volta

// parado ele está vivo: respira, a barba, o cabelo e a capa ondulam (folha de 24 quadros em ciclo) e às vezes ele pisca.
// As medidas vêm de scripts/poseidon_vivo.py, em pixels da arte parada (476 x 760): folga = borda a mais do quadro; sobe = quanto a cabeça sobe com o ar
const POS_VIVO = { n: 24, col: 6, ciclo: 3.4, folga: 12, sobe: 4.5, pisca: [208, 112, 94, 30], cada: 4.3, fecha: 0.2 };

// ---------- Imagens (só baixam quando a ilha dele começa) ----------
const POS = {};
function posCarrega() {
  if (POS.parado) return;
  const cria = p => { const i = new Image(); i.src = 'assets/images/' + p; return i; }, n2 = n => String(n).padStart(2, '0');
  for (const k in POS_POSES) POS[k] = cria('chefes/poseidon/poseidon-' + k + '.png');
  vivoLiga(POS.ergue, 'poseidon/poseidon-ergue');
  POS.vivo = cria('chefes/poseidon/vivo.webp'); POS.pisca = cria('chefes/poseidon/pisca.png');
  POS.onda = Array.from({ length: 6 }, (_, i) => cria('chefes/poseidon/onda-' + n2(i + 1) + '.webp'));
  POS.abre = Array.from({ length: 14 }, (_, i) => cria('chefes/poseidon/abre-' + n2(i + 1) + '.webp'));
  POS.tufos = [1, 2, 3, 4].map(n => cria('chefes/afrodite/tufo-' + n + '.png'));   // espuma: a mesma da Afrodite
  POS.fundo = cria('fundos/fundo-poseidon-base.jpg'); cenaLiga(POS.fundo, 'poseidon', cria);
}

// ---------- Estado (fica no boss: some junto com ele) ----------
// passo: parado | ergue | estoca | onda | abre | quebra
// alvos = símbolos da onda; b.alvo = o primeiro que falta (a lição do contra-ataque usa esse)
let posTufos = [];                     // espuma solta no ar
function posReset() { posTufos = []; }
function posInit(b) {
  posCarrega(); terraCarrega('espada'); licaoCarrega(); posTufos = [];
  Object.assign(b, { passo: 'parado', passoT: -0.4, fase2: false, alvos: [], alvo: null, tempo: 0, cortes: 0, vez: 0, golpe: false, bateu: false, cai: [], ult: '' });
  posChove(b, POS_BARRIS_INI);
}
function posChove(b, n) {              // barris caindo um a um, espalhados
  const ini = Math.random();
  b.cai = Array.from({ length: n }, (_, i) => ({ in: 0.3 + i * 0.6, x: 46 + (W - 92) * (((i + ini) / n) % 1) }));
}
function posCasa() {   // sempre acima do chapéu do Jasper (175 px): a espuma da onda não pode tampar o rosto dele
  const F = terraFundoRet(), deck = shipMetrics().deckY; return { x: F.x + F.w / 2, pe: Math.min(F.y + F.h * POS_PE_Y, deck - 200) }; }
function posAltura() { return Math.max(170, Math.min(posCasa().pe - 140, POS_ALTURA)); }
function posGeom() { const c = posCasa(), h = posAltura(); return { w: h * 0.6, h: h, x: c.x, y: c.pe - h * 0.55, pe: c.pe, bottom: c.pe }; }
// a onda na frente: cobre o Poseidon inteiro e passa das duas bordas da tela
function posOnda() {
  const c = posCasa(), base = c.pe + 26, h = Math.min(base - 96, Math.max(posAltura() * 1.52, W * 1.12 / 1.6));
  return { x: c.x, base: base, h: h, w: Math.max(h * 1.6, W * 1.12) };
}
function posPose(b) {
  if (b.phase === 'dying' || b.phase === 'out' || b.passo === 'abre') return 'dano';
  return b.passo === 'ergue' ? 'ergue' : b.passo === 'estoca' || b.passo === 'onda' || b.passo === 'quebra' ? 'golpe' : 'parado';
}

// ---------- lógica ----------
function posVai(b, passo) { b.passo = passo; b.passoT = 0; }
function posLetra(b, text, col) { floaters.push({ x: W / 2, y: posOnda().base - posOnda().h * 0.68, t: 0, text: text, col: col }); }
function posEspuma(x, y, n, forca, larg) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.28, v = (forca || 90) * (0.35 + Math.random() * 0.8);
    posTufos.push({ im: Math.floor(Math.random() * 4), x: x + (Math.random() - 0.5) * (larg || 28), y: y + Math.sin(a) * 14, vx: Math.cos(a) * v, vy: Math.sin(a) * v * 0.8 - 40, t: 0, dur: 0.55 + Math.random() * 0.45, tam: 18 + Math.random() * 28, rot: Math.random() * 6.28 });
  }
}
function posAtivo(b) { return b.alvos.filter(a => !a.foi); }
function posMostra(b) {                // os símbolos na parte calma da onda, todos diferentes
  const n = b.cortes < POS_DUAS ? 2 : 3, O = posOnda(), d = n === 2 ? Math.min(W * 0.2, 120) : Math.min(W * 0.29, 170);
  const s = SYMBOLS.slice().sort(() => Math.random() - 0.5), y = O.base - O.h * 0.42;
  b.alvos = (n === 2 ? [-1, 1] : [-1, 0, 1]).map((k, i) => ({ kind: 'alvoChefe', sym: s[i], x: O.x + k * d, y: y + (n === 3 && !k ? -34 : 0), doomed: false, foi: false, t: -i * 0.08 }));
  b.alvo = b.alvos[0]; b.tempo = POS_TEMPO[n][b.fase2 ? 1 : 0]; posVai(b, 'onda');
  if (b.vez++ === 0) posLetra(b, 'Corte a onda!', '#FFE27A');
}
function posQuebra(b) {                // o tempo acabou: a onda desaba em cima do Jasper
  b.alvos = []; b.alvo = null; posVai(b, 'quebra'); sfx('ondaQuebra');
  lives--; shake = 0.6; capReact('dano', 0.8); sfx('vida'); impacto(0.25, [70, 40, 90]);
  posEspuma(CAP_X(), shipMetrics().deckY - 70, 34, 260, W * 0.8);
}

function posTick(dt) {
  if (posTufos.length) { for (const p of posTufos) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 1 - 1.8 * dt; p.vy += 90 * dt; p.rot += dt; } posTufos = posTufos.filter(p => p.t < p.dur); }
  const b = boss;
  if (!b || b.kind !== 'poseidon') return;
  const c = posCasa(); b.x = c.x; b.pe = c.pe;
  if (b.phase !== 'fight') { b.alvos = []; b.alvo = null; if (b.passo === 'abre') b.passoT += dt; }   // o último golpe: o mar termina de se abrir
  for (const a of b.alvos) a.t += dt;
}
function posFight(b, dt) {
  const f = b.fase2 ? 1 : 0;
  b.passoT += dt;
  for (const c of b.cai) c.in -= dt;
  for (const c of b.cai.filter(c => c.in <= 0)) { enemies.push({ x: c.x, y: BOSS_NASCE_Y, sym: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)], seed: Math.random() * 6.28 }); sfx('inimigoAgua'); }
  b.cai = b.cai.filter(c => c.in > 0);

  if (b.passo === 'parado') {
    if (b.passoT >= POS_DESCANSO[f] && !b.cai.length && !enemies.length) { posVai(b, 'ergue'); sfx('poseidonOnda'); shake = 0.2; }   // sem barris: o símbolo de um barril não pode valer por um da onda
  } else if (b.passo === 'ergue') {
    if (b.passoT >= POS_ERGUE[f]) { posVai(b, 'estoca'); sfx('poseidonGolpe'); shake = 0.3; }
  } else if (b.passo === 'estoca') {
    if (b.passoT >= POS_ESTOCA) posMostra(b);
  } else if (b.passo === 'onda') {
    if (b.passoT >= b.tempo && !(posAtivo(b).every(a => a.doomed) && b.passoT < b.tempo + 0.5)) posQuebra(b);   // cortes já a caminho ainda valem
  } else if (b.passo === 'abre') {
    if (!b.bateu && b.passoT >= POS_ABRE_GOLPE) posFere(b);
    if (b.phase === 'fight' && b.passoT >= 14 / POS_ABRE_QPS + 0.55) posVai(b, 'parado');
  } else if (b.passo === 'quebra') {
    if (b.passoT >= 1.2) posVai(b, 'parado');
  }
}
// o corte do jogador chegou num símbolo da onda (popEnemy do game.js)
function posAcerto(t) {
  const b = boss;
  if (b.phase !== 'fight' || b.passo !== 'onda' || !b.alvos.includes(t) || t.foi) return;
  t.foi = true; t.t = 0;
  minoFaisca(t.x, t.y, 12); posEspuma(t.x, t.y, 8, 130); impacto(0.12, 30); sfx('ondaCorta');
  const faltam = posAtivo(b); b.alvo = faltam.find(a => !a.doomed) || faltam[0] || null;
  if (faltam.length) return;
  posVai(b, 'abre'); b.bateu = false; b.alvos = []; shake = 0.4; sfx('marAbre');                    // cortou tudo: o mar se abre
}
function posFere(b) {                  // pela abertura, a espada chega nele
  const c = posCasa(), y = c.pe - posAltura() * 0.5;
  b.bateu = true; capReact('golpe', CORTE_POSE);
  minoFaisca(c.x, y, 26); shake = 0.4; impacto(0.3, [50, 40, 90]); sfx('contraAtaque'); sfx('poseidonDor');
  score += 1; scoreBump = 0.18; ganhaOuro(1); coins.push({ sx: c.x, sy: y, t: 0 });
  b.cortes++; b.golpe = true; bossDamage(POS_GOLPE); b.golpe = false;
  if (b.phase !== 'fight') return;
  if (!b.fase2 && b.hp <= b.max * POS_FASE2) { b.fase2 = true; posLetra(b, 'O mar se enfurece!', '#FF9A7A'); }
  posChove(b, POS_BARRIS[b.fase2 ? 1 : 0]);
}
function posAlvo(sym) {
  const b = boss;
  return b.phase === 'fight' && b.passo === 'onda' ? b.alvos.find(a => !a.foi && !a.doomed && a.sym === sym) || null : null;
}

// ---------- desenho ----------
// ele parado, já com a origem nos pés (k = pixels da tela por pixel da arte)
function posDesenhaVivo(im, k) {
  const V = POS_VIVO, lin = V.n / V.col, fw = im.naturalWidth / V.col, fh = im.naturalHeight / lin;
  const q = Math.floor(clock / V.ciclo * V.n) % V.n, x = -476 * k * POS_POSES.parado, y = -760 * k;
  ctx.drawImage(im, q % V.col * fw, Math.floor(q / V.col) * fh, fw, fh, x - V.folga * k, y - V.folga * k, (476 + 2 * V.folga) * k, (760 + V.folga) * k);
  const u = (clock % V.cada) / V.fecha;                                       // pisca: meio fechado, fechado, meio fechado
  if (u >= 1 || !minoOk(POS.pisca)) return;
  const p = V.pisca, ph = POS.pisca.naturalHeight / 2, ar = 0.5 - 0.5 * Math.cos(q / V.n * Math.PI * 2);
  ctx.drawImage(POS.pisca, 0, u > 0.25 && u < 0.75 ? ph : 0, POS.pisca.naturalWidth, ph, x + p[0] * k, y + (p[1] - V.sobe * ar) * k, p[2] * k, p[3] * k);
}
function posSprite(pose, x, pe, sy) {
  const im = minoOk(POS[pose]) ? POS[pose] : POS.parado;
  if (!minoOk(im)) return;
  const k = posAltura() / 760, w = im.naturalWidth * k, h = im.naturalHeight * k;
  ctx.save(); ctx.translate(x, pe); ctx.scale(1, sy || 1);
  if (pose === 'parado' && minoOk(POS.vivo)) posDesenhaVivo(POS.vivo, k);
  else vivoPinta(im, -w * POS_POSES[minoOk(POS[pose]) ? pose : 'parado'], -h, w, h); ctx.restore();
}
function posTufo(i, x, y, w, rot) {
  const im = POS.tufos && POS.tufos[i % 4];
  if (!minoOk(im)) return;
  const h = w * im.naturalHeight / im.naturalWidth;
  const M = posM || ctx.getTransform(), c = Math.cos(rot || 0), s = Math.sin(rot || 0);
  poeM(ctx, M, c, s, -s, c, x, y); ctx.drawImage(im, -w / 2, -h / 2, w, h); if (!posM) ctx.setTransform(M);   // (leve.js)
}
let posM = null;   // na fileira de espuma a posição de partida é a mesma: volta uma vez só, no fim
// um quadro da onda (vao = metade da abertura no meio, em px: ali não vai espuma); a borda de baixo (reta na arte) some na água que escorre e na espuma
function posDesenhaOnda(im, x, base, w, h, alpha, vao) {
  if (!minoOk(im) || alpha <= 0) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  const g = ctx.createLinearGradient(0, base - 14, 0, base + 30);
  g.addColorStop(0, 'rgba(66,142,140,0.85)'); g.addColorStop(1, 'rgba(66,142,140,0)');
  ctx.fillStyle = g; ctx.fillRect(x - w / 2, base - 14, w, 44);
  ctx.drawImage(im, x - w / 2, base - h, w, h);
  const n = Math.ceil(w / 26); posM = ctx.getTransform();
  for (let i = 0; i <= n; i++) {
    const t = clock * 2.2 + i * 1.7, px = x - w / 2 + i * 26 + Math.sin(t) * 5;
    if (Math.abs(px - x) >= vao) posTufo(i * 7 + (i >> 1), px, base + (i * 5 % 7 - 3) * 3 + Math.cos(t * 1.3) * 3, 30 + (i * 17) % 38, Math.sin(i * 2.4) * 0.6);
  }
  posM = null; ctx.restore();
}
const POS_CHEGA = 1.0;                 // segundos da entrada em que ele surge da água
function posDesenha() {
  const b = boss;
  if (b.phase === 'entry' && b.t < POS_CHEGA) return;
  const c = posCasa(), h = posAltura(), O = posOnda(), pose = posPose(b), viva = POS.onda && POS.onda[POS_VIVA[Math.floor(clock * 9) % 10]];
  const fim = b.phase === 'dying' ? b.dyingT : b.phase === 'out' ? 2.6 + b.outT : 0;
  if (b.phase === 'entry' && !b.surgiu) { b.surgiu = true; shake = 0.4; for (const q of [0.05, 0.25, 0.45]) posEspuma(c.x, c.pe - h * q, 11, 170, 120); }
  const chega = b.phase === 'entry' ? bossEase((b.t - POS_CHEGA) / 0.5) : 1, alpha = fim ? Math.max(0, 1 - Math.max(0, fim - 1.5)) : chega;

  // atrás dele: a onda crescendo
  const f = b.fase2 ? 1 : 0, luta = b.phase === 'fight', cresce = b.passo === 'ergue' ? Math.min(1, b.passoT / POS_ERGUE[f]) : 1, passa = b.passo === 'estoca' ? Math.min(1, b.passoT / POS_ESTOCA) : 0;
  if (luta && (b.passo === 'ergue' || (b.passo === 'estoca' && passa < 0.5))) {
    const k = 0.84 * bossEase(cresce);
    posDesenhaOnda(viva, O.x, c.pe + 6, O.w * (0.8 + 0.2 * cresce), O.h * k, Math.min(1, cresce * 5), 0);
  }
  let x = c.x, sy = pose === 'parado' && minoOk(POS.vivo) ? 1 : 1 + Math.sin(b.t * 1.8) * 0.007;
  if (b.phase === 'entry') sy *= 0.75 + 0.25 * chega;
  if (fim) sy = 1 - 0.06 * bossEase(fim / 1.4);
  if (luta && b.passo === 'abre' && b.bateu && b.passoT < POS_ABRE_GOLPE + 0.45) x += Math.sin(clock * 80) * 4;
  ctx.save(); ctx.globalAlpha = alpha; terraSombra(x, c.pe - 5, h * 0.3, 0.8); posSprite(pose, x, c.pe, sy); ctx.restore();

  // na frente dele: a onda inteira, abrindo ou desabando
  if (luta && b.passo === 'estoca') {
    const u = bossEase(passa); posDesenhaOnda(viva, O.x, c.pe + 6 + 20 * u, O.w, O.h * (0.84 + 0.16 * u), Math.min(1, passa * 3), 0);
  } else if (luta && b.passo === 'onda') {
    const perto = Math.max(0, b.passoT / b.tempo - 0.75) * 4;                  // treme quando está para cair
    posDesenhaOnda(viva, O.x + Math.sin(clock * 50) * 3 * perto, O.base, O.w, O.h * (1 + Math.sin(clock * 2.4) * 0.008), 1, 0);
  } else if (b.passo === 'abre') {
    const n = Math.floor(b.passoT * POS_ABRE_QPS), some = b.passoT - 14 / POS_ABRE_QPS;
    if (some < 0.45) posDesenhaOnda(POS.abre && POS.abre[Math.min(13, n)], O.x, O.base + 30 * Math.max(0, some), O.w, O.h, some > 0 ? 1 - some / 0.45 : 1, n < 4 ? 0 : 14 + (Math.min(13, n) - 4) * 9);
  } else if (luta && b.passo === 'quebra' && b.passoT < 0.6) {
    const u = b.passoT / 0.6; posDesenhaOnda(viva, O.x, O.base + (H - O.base + 40) * u * u, O.w * (1 + 0.12 * u), O.h * (1 - 0.45 * u), 1 - u * u, 0);
  }
}
// por cima dos barris: a espuma solta e os símbolos, cada um com o anel do tempo
function posFX() {
  for (const p of posTufos) { const u = p.t / p.dur; ctx.save(); ctx.globalAlpha = Math.min(1, (1 - u) * 1.8); posTufo(p.im, p.x, p.y, p.tam * (0.7 + 0.5 * u), Math.sin(p.rot) * 0.6); ctx.restore(); }
  const b = boss;
  if (!b || b.kind !== 'poseidon' || b.phase !== 'fight' || b.passo !== 'onda') return;
  const u = Math.min(1, b.passoT / b.tempo);                                   // o mesmo tempo para todos: os anéis fecham juntos
  for (const a of b.alvos) {
    if (!a.foi) { chefeAnel(a, u); if (a.t > 0) chefeAlvo(a); continue; }
    ctx.save(); ctx.lineCap = 'round';                                         // já cortado: o talho de luz na água
    const e = Math.min(1, a.t / 0.12), l = 62 * e;
    for (const [cor, lw] of [['rgba(214,246,246,0.45)', 15], ['#FFFFFF', 5]]) { ctx.strokeStyle = cor; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(a.x + l * 0.45, a.y - l); ctx.lineTo(a.x - l * 0.45, a.y + l); ctx.stroke(); }
    ctx.restore();
  }
}
CHEFES_NOVOS.poseidon = {
  nome: 'Poseidon', aviso: 'Corte a onda antes que ela caia!', vencido: 'Poseidon derrotado!', tema: 'pedra', som: 'poseidonEntra',
  hp: POS_HP, terra: true, carrega: posCarrega, reset: posReset, init: posInit, geom: posGeom, tick: posTick, fight: posFight,
  alvo: posAlvo, acerto: posAcerto, imune: b => !b.golpe,                      // só pela abertura do mar ele perde vida
  licao: b => b.passo === 'onda' && b.passoT > 0.6,
  desenha: posDesenha, fx: posFX,
  fundoOk: () => minoOk(POS.fundo), fundo: (t, entry) => terraFundo(POS.fundo, [], t, entry)
};

// ---------- Traduções ----------
const POS_TR = {
  en: { 'Corte a onda antes que ela caia!': 'Cut the wave before it falls!', 'Poseidon derrotado!': 'Poseidon defeated!', 'Corte a onda!': 'Cut the wave!', 'O mar se enfurece!': 'The sea is furious!' },
  es: { 'Poseidon': 'Poseidón', 'Corte a onda antes que ela caia!': '¡Corta la ola antes de que caiga!', 'Poseidon derrotado!': '¡Poseidón derrotado!', 'Corte a onda!': '¡Corta la ola!', 'O mar se enfurece!': '¡El mar se enfurece!' },
  it: { 'Poseidon': 'Poseidone', 'Corte a onda antes que ela caia!': "Taglia l'onda prima che cada!", 'Poseidon derrotado!': 'Poseidone sconfitto!', 'Corte a onda!': "Taglia l'onda!", 'O mar se enfurece!': 'Il mare si infuria!' },
  fr: { 'Poseidon': 'Poséidon', 'Corte a onda antes que ela caia!': "Tranche la vague avant qu'elle ne tombe !", 'Poseidon derrotado!': 'Poséidon vaincu !', 'Corte a onda!': 'Tranche la vague !', 'O mar se enfurece!': 'La mer se déchaîne !' },
  ja: { 'Poseidon': 'ポセイドン', 'Corte a onda antes que ela caia!': '波が落ちる前に斬れ！', 'Poseidon derrotado!': 'ポセイドンを倒した！', 'Corte a onda!': '波を斬れ！', 'O mar se enfurece!': '海が荒れ狂う！' }
};
for (const l in POS_TR) if (typeof TRADUCOES !== 'undefined' && TRADUCOES[l]) for (const k in POS_TR[l]) if (!(k in TRADUCOES[l])) TRADUCOES[l][k] = POS_TR[l][k];
