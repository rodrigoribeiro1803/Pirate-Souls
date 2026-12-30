// ======================================================
//  AFRODITE (Capítulo 2, Jardins de Espuma) — luta em terra (terra.js): QUAL É A VERDADEIRA?
//  - o espelho cria cópias dela, feitas de espuma. Cada uma mostra um símbolo diferente
//  - só a verdadeira olha para o céu (de tempos em tempos vira o rosto, com medo de ser ouvida)
//  - símbolo da verdadeira: as cópias viram espuma e ela leva o golpe. SÓ isso tira vida dela
//  - símbolo de uma cópia, ou o tempo acabar: ela ataca, 1 vida a menos
//  - um tempo só (os anéis dos símbolos fecham todos juntos), e nunca com barris na tela: ela espera o último cair
//  - primeiro são 2, depois 3; na FASE 2 o olhar é mais curto e o tempo aperta
//  Artes: assets/images/chefes/afrodite/ (todas na mesma escala) — scripts/afrodite_jogo.py
//  (carregue DEPOIS do minotauro.js, que tem as fagulhas, e ANTES do game.js)
// ======================================================

// ---------- Ajustes ----------
const AFR_HP = 35;                     // vida
const AFR_GOLPE = 5;                   // quanto tira cada acerto (7 vencem)
const AFR_DUAS = 2;                    // acertos com só 2 Afrodites; depois são 3
const AFR_FASE2 = 0.43;                // fração da vida em que começa a fase 2
const AFR_TEMPO = [3.6, 3.0];          // segundos para achar e desenhar (fase 1, fase 2)
const AFR_OLHA_INI = 0.45;             // segundos até o primeiro olhar para o céu
const AFR_OLHA = [1.05, 0.7];          // quanto dura cada olhar
const AFR_OLHA_CADA = [1.6, 1.45];     // de quanto em quanto tempo ela olha
const AFR_DESCANSO = [0.8, 0.6];       // respiro antes de se multiplicar
const AFR_BARRIS = [3, 4];             // barris depois de cada acerto
const AFR_BARRIS_INI = 3;              // barris que abrem a luta
const AFR_ALTURA = 245;                // sozinha (o Jasper tem 175)
const AFR_ESC = { 2: 0.86, 3: 0.75 };  // tamanho quando são 2 ou 3
const AFR_PE_Y = 0.69;                 // onde ela pisa (fração da altura da arte do fundo)
const AFR_POSES = { parada: 0.523, olha: 0.523, golpe: 0.55, dano: 0.439 };   // meio dos pés (x, em fração da imagem)

const AFR_ESPUMA_T = 1.05;             // segundos para uma cópia escorrer em espuma (vídeo dele: scripts/afrodite_espuma_video.py, folha 4x4)

// ---------- Imagens (só baixam quando a ilha dela começa) ----------
const AFR = {};
function afrCarrega() {
  if (AFR.parada) return;
  const cria = p => { const i = new Image(); i.src = 'assets/images/' + p; return i; };
  for (const k in AFR_POSES) AFR[k] = cria('chefes/afrodite/afrodite-' + k + '.png');
  vivoLiga(AFR.parada, 'afrodite/afrodite-parada'); vivoLiga(AFR.olha, 'afrodite/afrodite-olha'); vivoLiga(AFR.golpe, 'afrodite/afrodite-golpe');
  AFR.tufos = [1, 2, 3, 4].map(n => cria('chefes/afrodite/tufo-' + n + '.png'));
  AFR.espumaV = cria('chefes/afrodite/espuma-video.webp');
  AFR.fundo = cria('fundos/fundo-afrodite-base.jpg'); cenaLiga(AFR.fundo, 'afrodite', cria);
}

// ---------- Estado (fica no boss: some junto com ele) ----------
// passo: parado | reflexo | mostra | golpe | dano
// figs = quem está em cena { real, x, pe, esc, alvo }: a verdadeira é sempre b.eu; somem = cópias virando espuma
let afrTufos = [];                     // espuma solta no ar
function afrReset() { afrTufos = []; }
function afrInit(b) {
  afrCarrega(); terraCarrega('espada'); licaoCarrega(); afrTufos = [];
  const c = afrCasa(), eu = { real: true, x: c.x, pe: c.pe, esc: 1, alvo: null };
  Object.assign(b, { passo: 'parado', passoT: -0.4, fase2: false, eu: eu, figs: [eu], somem: [], alvo: null, tempo: 0, acertos: 0, vez: 0, golpe: false, cai: [], lugar: -1, avanca: 0 });
  afrChove(b, AFR_BARRIS_INI);
}
function afrChove(b, n) {               // barris caindo um a um, espalhados
  const ini = Math.random();
  b.cai = Array.from({ length: n }, (_, i) => ({ in: 0.3 + i * 0.6, x: 46 + (W - 92) * (((i + ini) / n) % 1) }));
}
function afrAltura() { return Math.max(150, Math.min(afrCasa().pe - 150, AFR_ALTURA)); }
function afrCasa() { const F = terraFundoRet(), deck = shipMetrics().deckY; return { x: F.x + F.w / 2, pe: Math.min(F.y + F.h * AFR_PE_Y, deck - 100) }; }
function afrGeom() { const h = afrAltura() * boss.eu.esc; return { w: h * 0.6, h: h, x: boss.eu.x, y: boss.eu.pe - h * 0.55, pe: boss.eu.pe, bottom: boss.eu.pe }; }
function afrLugares(n) {               // as 2 lado a lado; de 3, a do meio fica um pouco atrás
  const c = afrCasa(), d = Math.min(W * (n === 2 ? 0.24 : 0.315), n === 2 ? 150 : 210);
  return n === 2 ? [-1, 1].map(s => ({ x: c.x + s * d, pe: c.pe })) : [-1, 0, 1].map(s => ({ x: c.x + s * d, pe: c.pe + (s ? 8 : -30) }));
}
function afrOlhando(b) {               // a verdadeira está olhando para o céu agora?
  if (b.passo !== 'mostra') return false;
  const f = b.fase2 ? 1 : 0, t = b.passoT - AFR_OLHA_INI;
  return t >= 0 && t % AFR_OLHA_CADA[f] < AFR_OLHA[f];
}
function afrPose(b) {
  if (b.phase === 'dying' || b.phase === 'out' || b.passo === 'dano') return 'dano';
  if (b.passo === 'golpe') return b.passoT < 0.75 ? 'golpe' : 'parada';
  return afrOlhando(b) ? 'olha' : 'parada';
}

// ---------- lógica ----------
function afrVai(b, passo) { b.passo = passo; b.passoT = 0; }
function afrLetra(b, text, col) { floaters.push({ x: W / 2, y: Math.max(150, afrCasa().pe - afrAltura() - 26), t: 0, text: text, col: col }); }
function afrEspuma(x, y, n, forca) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.28, v = (forca || 90) * (0.35 + Math.random() * 0.8);
    afrTufos.push({ im: Math.floor(Math.random() * 4), x: x + Math.cos(a) * 14, y: y + Math.sin(a) * 14, vx: Math.cos(a) * v, vy: Math.sin(a) * v * 0.8 - 30, t: 0, dur: 0.55 + Math.random() * 0.45, tam: 18 + Math.random() * 26, rot: Math.random() * 6.28 });
  }
}
function afrDesfaz(b, f) {             // uma cópia vira espuma
  b.somem.push({ x: f.x, pe: f.pe, esc: f.esc, t: 0 });
  if (!minoOk(AFR.espumaV)) afrEspuma(f.x, f.pe - afrAltura() * f.esc * 0.35, 9);   // o vídeo já tem a própria espuma
}
function afrDesfazTodas(b) {
  const copias = b.figs.filter(f => !f.real);
  copias.forEach(f => afrDesfaz(b, f)); b.figs = [b.eu]; b.eu.alvo = b.alvo = null;
  if (copias.length) sfx('espumaDesfaz');
}
function afrMultiplica(b) {
  const n = b.acertos < AFR_DUAS ? 2 : 3, L = afrLugares(n), h = afrAltura();
  let k; do k = Math.floor(Math.random() * n); while (k === b.lugar && Math.random() < 0.6);   // raramente repete o lugar
  b.lugar = k;
  b.figs = L.map((l, i) => { const f = i === k ? b.eu : { real: false, x: b.eu.x, pe: b.eu.pe, esc: b.eu.esc, alvo: null }; f.vai = { x: l.x, pe: l.pe, esc: AFR_ESC[n] }; return f; });
  afrEspuma(b.eu.x, b.eu.pe - h * 0.4, 16, 150); sfx('afroditeReflexo'); afrVai(b, 'reflexo');
}
function afrMostra(b) {                // cada uma com um símbolo diferente
  const s = SYMBOLS.slice().sort(() => Math.random() - 0.5);
  b.figs.forEach((f, i) => { f.alvo = { kind: 'alvoChefe', sym: s[i], x: f.x, y: f.pe, doomed: false, t: 0 }; });
  b.tempo = AFR_TEMPO[b.fase2 ? 1 : 0]; b.alvo = b.eu.alvo; afrVai(b, 'mostra');
  if (b.vez++ === 0) afrLetra(b, 'Ache a verdadeira!', '#FFE27A');
}
function afrAtaca(b) {                 // errou ou demorou: as cópias somem e o golpe do espelho chega
  afrDesfazTodas(b); afrVai(b, 'golpe'); sfx('afroditeGolpe');
  lives--; shake = 0.45; capReact('dano', 0.7); sfx('vida');
  afrEspuma(CAP_X(), shipMetrics().deckY - 90, 14, 170);
}

function afrTick(dt) {
  if (afrTufos.length) { for (const p of afrTufos) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 1 - 1.8 * dt; p.vy += 60 * dt; p.rot += dt; } afrTufos = afrTufos.filter(p => p.t < p.dur); }
  const b = boss;
  if (!b || b.kind !== 'afrodite') return;
  for (const s of b.somem) s.t += dt;
  b.somem = b.somem.filter(s => s.t < AFR_ESPUMA_T);
  if (b.phase !== 'fight') { if (b.figs.length > 1) afrDesfazTodas(b); b.alvo = b.eu.alvo = null; }
  const c = afrCasa(), solta = b.passo !== 'reflexo' && b.passo !== 'mostra';
  if (solta) b.eu.vai = b.passo === 'parado' || b.phase !== 'fight' ? { x: c.x, pe: c.pe, esc: 1 } : null;       // sozinha: volta para o meio
  for (const f of b.figs) if (f.vai) { const k = Math.min(1, dt * (solta ? 6 : 8)); f.x += (f.vai.x - f.x) * k; f.pe += (f.vai.pe - f.pe) * k; f.esc += (f.vai.esc - f.esc) * k; }
  b.x = b.eu.x; b.pe = b.eu.pe;
  b.avanca += ((b.passo === 'golpe' && b.passoT < 0.6 ? 1 : 0) - b.avanca) * Math.min(1, dt * 14);
  for (const f of b.figs) if (f.alvo) { f.alvo.t += dt; f.alvo.x = f.x; f.alvo.y = f.pe - afrAltura() * f.esc * 0.27; }
}
function afrFight(b, dt) {
  const f = b.fase2 ? 1 : 0;
  b.passoT += dt;
  for (const c of b.cai) c.in -= dt;
  for (const c of b.cai.filter(c => c.in <= 0)) { enemies.push({ x: c.x, y: BOSS_NASCE_Y, sym: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)], seed: Math.random() * 6.28 }); sfx('inimigoAgua'); }
  b.cai = b.cai.filter(c => c.in > 0);

  if (b.passo === 'parado') {
    if (b.passoT >= AFR_DESCANSO[f] && !b.cai.length && !enemies.length) afrMultiplica(b);   // sem barris: o símbolo de um barril não pode valer por uma cópia
  } else if (b.passo === 'reflexo') {
    if (b.passoT >= 0.6) afrMostra(b);
  } else if (b.passo === 'mostra') {
    if (b.passoT >= b.tempo && !(b.figs.some(g => g.alvo && g.alvo.doomed) && b.passoT < b.tempo + 0.5)) afrAtaca(b);   // corte já a caminho ainda vale
  } else if (b.passo === 'golpe') {
    if (b.passoT >= 1.0) afrVai(b, 'parado');
  } else if (b.passo === 'dano') {
    if (b.passoT >= 1.1) afrVai(b, 'parado');
  }
}
// o golpe do jogador chegou (popEnemy do game.js)
function afrAcerto(t) {
  const b = boss;
  if (b.phase !== 'fight' || b.passo !== 'mostra') return;
  const f = b.figs.find(g => g.alvo === t);
  if (!f) return;
  if (!f.real) { afrLetra(b, 'Era só espuma!', '#BFE9F2'); return afrAtaca(b); }
  const y = f.pe - afrAltura() * f.esc * 0.45;
  minoFaisca(f.x, y, 24); shake = 0.35; impacto(0.3, [50, 40, 80]); sfx('contraAtaque'); sfx('afroditeDor');
  score += 1; scoreBump = 0.18; ganhaOuro(1); coins.push({ sx: f.x, sy: y, t: 0 });
  afrDesfazTodas(b); b.acertos++; afrVai(b, 'dano');
  b.golpe = true; bossDamage(AFR_GOLPE); b.golpe = false;
  if (b.phase !== 'fight') return;
  if (!b.fase2 && b.hp <= b.max * AFR_FASE2) { b.fase2 = true; afrLetra(b, 'Ela disfarça melhor!', '#FF9A7A'); }
  afrChove(b, AFR_BARRIS[b.fase2 ? 1 : 0]);
}
function afrAlvo(sym) {
  const b = boss;
  if (b.phase !== 'fight' || b.passo !== 'mostra' || b.figs.some(f => f.alvo && f.alvo.doomed)) return null;       // um palpite por vez
  const f = b.figs.find(f => f.alvo && f.alvo.sym === sym);
  return f ? f.alvo : null;
}

// ---------- desenho ----------
function afrSprite(pose, x, pe, esc, sy, vira) {
  const im = minoOk(AFR[pose]) ? AFR[pose] : AFR.parada;
  if (!minoOk(im)) return;
  const k = afrAltura() / 640 * esc, w = im.naturalWidth * k, h = im.naturalHeight * k;
  ctx.save(); ctx.translate(x, pe); ctx.scale(vira ? -1 : 1, sy || 1); vivoPinta(im, -w * AFR_POSES[pose], -h, w, h); ctx.restore();
}
function afrEscorre(s, u) {            // a cópia escorrendo; mesma escala e mesmo pé das outras poses
  const im = AFR.espumaV;
  if (!minoOk(im)) { ctx.globalAlpha *= 1 - u; return afrSprite('parada', s.x, s.pe, s.esc); }
  const fw = im.naturalWidth / 4, fh = im.naturalHeight / 4, k = afrAltura() / 640 * s.esc * 1.706, q = Math.min(15, Math.floor(u * 16));
  ctx.drawImage(im, q % 4 * fw, (q >> 2) * fh, fw, fh, s.x - 176 * k, s.pe - 401.7 * k, fw * k, fh * k);
}
const AFR_CHEGA = 1.0;                 // segundos da entrada em que ela surge da espuma
function afrDesenha() {
  const b = boss;
  if (b.phase === 'entry' && b.t < AFR_CHEGA) return;
  const h = afrAltura(), pose = afrPose(b), fim = b.phase === 'dying' ? b.dyingT : b.phase === 'out' ? 2.6 + b.outT : 0;
  if (b.phase === 'entry' && !b.surgiu) { b.surgiu = true; shake = 0.25; for (const q of [0.05, 0.3, 0.6]) afrEspuma(b.eu.x, b.eu.pe - h * q, 11, 130); }
  const chega = b.phase === 'entry' ? bossEase((b.t - AFR_CHEGA) / 0.5) : 1, alpha = fim ? Math.max(0, 1 - Math.max(0, fim - 1.5)) : chega;
  for (const s of b.somem) {                                                   // as cópias escorrem em espuma
    const u = s.t / AFR_ESPUMA_T;
    ctx.save(); ctx.globalAlpha = Math.min(1, (1 - u) * 5); terraSombra(s.x, s.pe - 5, h * s.esc * 0.24, 0.6 * Math.max(0, 1 - u * 1.4)); afrEscorre(s, u); ctx.restore();
  }
  for (const f of b.figs.slice().sort((p, q) => p.pe - q.pe)) {
    let x = f.x, pe = f.pe, sy = 1 + Math.sin(b.t * 2.1) * (vivoOk(AFR.parada) && vivoOk(AFR.olha) ? 0 : 0.007);               // todas respiram igual: o corpo não entrega a verdadeira
    if (f.real) {
      if (b.phase === 'entry') sy *= 0.7 + 0.3 * chega;
      if (fim) sy = 1 - 0.05 * bossEase(fim / 1.4);
      if (b.passo === 'dano' && b.passoT < 0.45 && b.phase === 'fight') x += Math.sin(clock * 80) * 4;
      x += (CAP_X() - x) * 0.25 * b.avanca; pe += 14 * b.avanca;
    }
    ctx.save(); ctx.globalAlpha = f.real ? alpha : 1;
    terraSombra(x, pe - 5, h * f.esc * 0.27, 0.75);
    afrSprite(f.real ? pose : 'parada', x, pe, f.esc, sy, f.real && b.phase === 'fight' && (b.passo === 'golpe' ? pose === 'golpe' : b.passo === 'dano') && f.x < CAP_X() - 20);   // à esquerda do Jasper: ela se vira para ele
    ctx.restore();
  }
}
// por cima dos barris: a espuma e os símbolos, cada um com o anel do tempo
function afrFX() {
  for (const p of afrTufos) {
    const im = AFR.tufos && AFR.tufos[p.im], u = p.t / p.dur, w = p.tam * (0.7 + 0.5 * u);
    if (!minoOk(im)) continue;
    ctx.save(); ctx.globalAlpha = Math.min(1, (1 - u) * 1.8); ctx.translate(p.x, p.y); ctx.rotate(Math.sin(p.rot) * 0.6); ctx.drawImage(im, -w / 2, -w / 2 * im.naturalHeight / im.naturalWidth, w, w * im.naturalHeight / im.naturalWidth); ctx.restore();
  }
  const b = boss;
  if (!b || b.kind !== 'afrodite' || b.phase !== 'fight' || b.passo !== 'mostra') return;
  const u = Math.min(1, b.passoT / b.tempo);                                  // o mesmo tempo para todas: os anéis fecham juntos
  for (const f of b.figs) if (f.alvo) { chefeAnel(f.alvo, u); chefeAlvo(f.alvo); }
}
CHEFES_NOVOS.afrodite = {
  nome: 'Afrodite', aviso: 'Só a verdadeira olha para o céu!', vencido: 'Afrodite derrotada!', tema: 'pedra', som: 'afroditeEntra',
  hp: AFR_HP, terra: true, carrega: afrCarrega, reset: afrReset, init: afrInit, geom: afrGeom, tick: afrTick, fight: afrFight,
  alvo: afrAlvo, acerto: afrAcerto, imune: b => !b.golpe,                      // só achar a verdadeira tira vida
  licao: b => afrOlhando(b) && b.passoT > 0.7,
  desenha: afrDesenha, fx: afrFX,
  fundoOk: () => minoOk(AFR.fundo), fundo: (t, entry) => terraFundo(AFR.fundo, [], t, entry)
};

// ---------- Traduções ----------
const AFR_TR = {
  en: { 'Afrodite': 'Aphrodite', 'Só a verdadeira olha para o céu!': 'Only the real one looks at the sky!', 'Afrodite derrotada!': 'Aphrodite defeated!', 'Ache a verdadeira!': 'Find the real one!', 'Era só espuma!': 'It was only foam!', 'Ela disfarça melhor!': 'She hides it better now!' },
  es: { 'Afrodite': 'Afrodita', 'Só a verdadeira olha para o céu!': '¡Solo la verdadera mira al cielo!', 'Afrodite derrotada!': '¡Afrodita derrotada!', 'Ache a verdadeira!': '¡Encuentra a la verdadera!', 'Era só espuma!': '¡Era solo espuma!', 'Ela disfarça melhor!': '¡Ahora disimula mejor!' },
  it: { 'Só a verdadeira olha para o céu!': 'Solo quella vera guarda il cielo!', 'Afrodite derrotada!': 'Afrodite sconfitta!', 'Ache a verdadeira!': 'Trova quella vera!', 'Era só espuma!': 'Era solo schiuma!', 'Ela disfarça melhor!': 'Ora finge meglio!' },
  fr: { 'Afrodite': 'Aphrodite', 'Só a verdadeira olha para o céu!': 'Seule la vraie regarde le ciel !', 'Afrodite derrotada!': 'Aphrodite vaincue !', 'Ache a verdadeira!': 'Trouve la vraie !', 'Era só espuma!': "Ce n'était que de l'écume !", 'Ela disfarça melhor!': 'Elle cache mieux son jeu !' },
  ja: { 'Afrodite': 'アフロディーテ', 'Só a verdadeira olha para o céu!': '本物だけが空を見る！', 'Afrodite derrotada!': 'アフロディーテを倒した！', 'Ache a verdadeira!': '本物を見つけろ！', 'Era só espuma!': 'ただの泡だった！', 'Ela disfarça melhor!': '見分けにくくなった！' }
};
for (const l in AFR_TR) if (typeof TRADUCOES !== 'undefined' && TRADUCOES[l]) for (const k in AFR_TR[l]) if (!(k in TRADUCOES[l])) TRADUCOES[l][k] = AFR_TR[l][k];
