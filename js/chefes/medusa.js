// ======================================================
//  MEDUSA (Capítulo 2, Ilha das Estátuas) — luta em terra (terra.js)
//  - fica de olhos fechados; os barris da ilha descem e cada um estourado tira 1 de vida dela
//  - de tempos em tempos os olhos brilham (aviso) e se abrem: o OLHAR PETRIFICA alguns barris
//  - PARRY: no aviso aparece um símbolo na frente dos olhos dela. Desenhado a tempo, a adaga devolve o olhar e ELA vira pedra:
//    por alguns segundos cada acerto na estátua tira mais vida. Não desenhou: o olhar pega o Jasper (vira pedra por um
//    instante e perde 1 vida, como na investida do Minotauro) e alguns barris viram pedra
//  - barril de pedra: o 1º acerto quebra a casca (volta a ser madeira), o 2º estoura
//  - FASE 2 (metade da vida): olha mais vezes e com menos aviso
//  Artes: assets/images/chefes/medusa/ (as 3 poses têm a mesma moldura: encaixam uma na outra)
//  (carregue DEPOIS do terra.js e ANTES do game.js)
// ======================================================

// ---------- Ajustes ----------
const MEDUSA_HP = 40;                  // vida (cada barril estourado tira 1; cada acerto na estátua tira MEDUSA_DANO_PEDRA)
const MEDUSA_DANO_PEDRA = 2;           // dano de cada acerto com ela petrificada
const MEDUSA_PEDRA = [3.6, 3.1];       // segundos petrificada (fase 1, fase 2)
const MEDUSA_VIRA_T = 0.95;            // segundos da pedra subindo dos pés até as serpentes (vídeo; ela já pode levar golpe nesse tempo)
const MEDUSA_TRINCA = 3;               // acertos na estátua até as rachaduras grandes aparecerem
const MEDUSA_SPAWN = [1.45, 1.15];     // segundos entre barris (fase 1, fase 2)
const MEDUSA_MAX_TELA = 7;             // máximo de barris na tela
const MEDUSA_OLHAR = [6.5, 4.6];       // segundos entre um olhar e outro (fase 1, fase 2)
const MEDUSA_AVISO = [2.1, 1.7];       // segundos de aviso antes de abrir os olhos = tempo para desenhar o parry (fase 1, fase 2)
const MEDUSA_ABERTO = 1.0;             // segundos de olhos abertos
const MEDUSA_PETRIFICA = [2, 2];       // quantos barris viram pedra por olhar (fase 1, fase 2)
const MEDUSA_JASPER = 0.9;             // segundos que o Jasper fica de pedra quando o olhar pega ele
const MEDUSA_FASE2 = 0.5;              // fração da vida em que a fase 2 começa
const PEDRA_LENTA = 0.8;               // barril de pedra desce mais devagar (é preciso acertar 2 vezes)
const MED_BARRIL_H = 84;               // altura do barril na tela (igual aos barris da ilha)
const MED_ALTURA = 205;                // altura dela na tela, com as serpentes (o Jasper tem 175: ela fica do tamanho dele, só um pouco maior)
const MED_PE_Y = 0.615;                // onde ela pisa (fração da altura da arte do fundo)
const MED_OLHOS = [{ x: 0.398, y: 0.227 }, { x: 0.506, y: 0.223 }];   // olhos nas poses (fração da largura/altura)
const MED_FOGO = [{ x: 0.213, y: 0.505 }, { x: 0.795, y: 0.505 }];    // as duas tochas no fundo (fração da arte)

// ---------- Imagens (só baixam quando a ilha dela começa) ----------
const MED = {};
function medusaCarrega() {
  if (MED.parada) return;
  const cria = p => { const i = new Image(); i.src = 'assets/images/' + p; return i; };
  for (const k of ['parada', 'petrificando', 'dano']) MED[k] = cria('chefes/medusa/medusa-' + k + '.png');
  vivoLiga(MED.parada, 'medusa/medusa-parada'); vivoLiga(MED.petrificando, 'medusa/medusa-petrificando');
  // vídeo dela virando pedra: folha de 16 quadros (4x4) + a estátua rachada na mesma pose
  MED.virando = cria('chefes/medusa/medusa-pedra-video.webp'); MED.rachada = cria('chefes/medusa/medusa-pedra-rachada.webp');
  MED.pedra = cria('chefes/medusa/barril-pedra.png');
  MED.madeira = cria('inimigos/barris/barril-medusa.png');
  MED.fundo = cria('fundos/fundo-medusa-base.jpg'); cenaLiga(MED.fundo, 'medusa', cria);
}
const medOk = im => !!im && im.complete && im.naturalWidth > 0;

// ---------- Estado ----------
let medRaios = [];     // raios do olhar até os barris
let medClarao = 0;     // clarão na tela quando os olhos abrem
let medReflexo = null; // o olhar indo até a adaga e voltando para ela { t }
let medJasper = null;  // o Jasper petrificado { cv, t }
function medusaReset() { licao = null; medJasper = null; medRaios = []; medReflexo = null; medClarao = 0; }
function medusaInit(b) {
  medusaCarrega(); terraCarrega(); licaoCarrega();
  b.pose = 'parado'; b.poseT = 0; b.fase2 = false; b.spawnIn = 0.6; b.olharIn = 3.4;
  b.alvo = null; b.acertos = 0; b.vezes = 0;
}

// ela fica de pé no piso do templo
function medusaGeom() {
  const F = terraFundoRet(), lado = terraLado(), deck = shipMetrics().deckY;
  // em pé: no piso do templo, atrás do Jasper; deitado: ao lado dele, no mesmo chão
  const topo = lado ? 82 : 122, pe = lado ? deck + 14 : Math.min(F.y + F.h * MED_PE_Y, deck - 62);
  const h = Math.max(110, Math.min(pe - topo, MED_ALTURA)), w = h * 408 / 640;
  return { w: w, h: h, x: W / 2 + lado * 0.8, y: pe - h * 0.62, pe: pe, bottom: pe };   // y = altura do peito (de onde saem os números)
}
function medusaOlho(k) { const g = medusaGeom(); return { x: g.x + (MED_OLHOS[k].x - 0.5) * g.w, y: g.pe - g.h + MED_OLHOS[k].y * g.h }; }

// ---------- lógica ----------
function medusaTick(dt) {
  medClarao = Math.max(0, medClarao - dt);
  if (medReflexo && (medReflexo.t += dt) > 0.6) medReflexo = null;
  if (boss && boss.kind === 'medusa') {
    if (boss.phase !== 'fight') boss.alvo = null;
    else if (boss.alvo) { boss.alvo.t += dt; Object.assign(boss.alvo, medusaAlvoPos(boss)); }
  }
  if (medJasper) { medJasper.t += dt; if (medJasper.t > MEDUSA_JASPER || (capPose === 'golpe' && capT > 0) || over) { if (!over) { medusaLascas(medusaJasperPeito(), 12); medusaPoeira(medusaJasperPeito(), 8); sfx('pedraQuebra'); } medJasper = null; } }
  for (const r of medRaios) r.t += dt;
  medRaios = medRaios.filter(r => r.t < 0.45);
  for (const e of enemies) if (e.kind === 'barrilmed' && e.petT < 1) e.petT = Math.min(1, e.petT + dt / 0.35);
}
function medusaBarril() {
  enemies.push({ x: 40 + Math.random() * (W - 80), y: BOSS_NASCE_Y, sym: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
    seed: Math.random() * 6.28, kind: 'barrilmed', born: 0, pedra: false, petT: 1, mira: 0 });
  sfx('inimigoAgua');
}
function medusaFight(b, dt) {
  if (!b.fase2 && b.hp <= b.max * MEDUSA_FASE2) {
    b.fase2 = true; b.olharIn = Math.min(b.olharIn, 1);
    floaters.push({ x: W / 2, y: Math.max(150, medusaGeom().pe - medusaGeom().h - 14), t: 0, text: 'Olhar mais forte!', col: '#FFE27A' });
  }
  const f = b.fase2 ? 1 : 0;
  if (b.pose === 'parado') {
    b.olharIn -= dt;
    if (b.olharIn <= 0) {
      b.pose = 'preparando'; b.poseT = 0; sfx('medusaAviso'); medusaNovoAlvo(b);
      if (b.vezes++ === 0) medusaLetra('Devolva o olhar!', '#FFE27A');
    }
  } else {
    b.poseT += dt;
    if (b.pose === 'preparando' && b.poseT >= MEDUSA_AVISO[f] && !(b.alvo && b.alvo.doomed && b.poseT < MEDUSA_AVISO[f] + 0.5)) { b.pose = 'olhar'; b.poseT = 0; b.alvo = null; medusaPetrifica(MEDUSA_PETRIFICA[f]); medusaPegaJasper(); }
    else if (b.pose === 'olhar' && b.poseT >= MEDUSA_ABERTO) { b.pose = 'parado'; b.olharIn = MEDUSA_OLHAR[f]; }
    else if (b.pose === 'reflete' && b.poseT >= 0.34) {                  // o olhar voltou: ela vira pedra
      b.pose = 'pedra'; b.poseT = 0; b.acertos = 0; medusaNovoAlvo(b);
      medClarao = 0.35; impacto(0.3, [40, 30, 80]); sfx('medusaOlhar'); medusaPoeira(medusaPeito(), 10); capReact('comemorando', 0.7);
      medusaLetra('Medusa petrificada!', '#E6E1D2');
    } else if (b.pose === 'pedra' && b.poseT >= MEDUSA_PEDRA[f] && !(b.alvo && b.alvo.doomed && b.poseT < MEDUSA_PEDRA[f] + 0.5)) medusaLiberta(b, f);
  }
  if (b.pose === 'reflete' || b.pose === 'pedra') return;                // petrificada não manda barris
  b.spawnIn -= dt;
  if (b.spawnIn <= 0) { b.spawnIn = MEDUSA_SPAWN[f]; if (enemies.length < MEDUSA_MAX_TELA) medusaBarril(); }
}
// ---------- parry: devolver o olhar ----------
function medusaPeito() { const g = medusaGeom(); return { x: g.x, y: g.pe - g.h * 0.55 }; }
function medusaLetra(texto, cor) { const g = medusaGeom(); floaters.push({ x: Math.min(W - 100, Math.max(100, g.x)), y: Math.max(terraLado() ? 185 : 150, g.pe - g.h - 14), t: 0, text: texto, col: cor }); }
// o símbolo fica na frente dos olhos (aviso) ou no peito da estátua
function medusaAlvoPos(b) { const g = medusaGeom(); return b.pose === 'preparando' || b.pose === 'reflete' ? { x: g.x + (0.452 - 0.5) * g.w, y: g.pe - g.h * 0.80 } : { x: g.x + 0.02 * g.w, y: g.pe - g.h * 0.52 }; }
function medusaNovoAlvo(b) { const l = SYMBOLS.filter(s => !b.alvo || s !== b.alvo.sym); b.alvo = Object.assign({ kind: 'alvoChefe', sym: l[Math.floor(Math.random() * l.length)], doomed: false, t: 0 }, medusaAlvoPos(b)); }
function medusaAlvo(sym) { const b = boss; return b.phase === 'fight' && b.alvo && !b.alvo.doomed && b.alvo.sym === sym ? b.alvo : null; }
// o golpe chegou nela (popEnemy do game.js)
function medusaGolpe(t) {
  const b = boss;
  if (b.phase !== 'fight' || t !== b.alvo) return;
  if (b.pose === 'preparando') {
    b.alvo = null; b.pose = 'reflete'; b.poseT = 0; medReflexo = { t: 0 };
    sfx('contraAtaque'); capReact('golpe', 0.5);
  } else if (b.pose === 'pedra') {
    b.acertos++; sfx('pedraQuebra'); medusaPoeira(t, 7); medusaLascas(t, 7);
    score += 1; scoreBump = 0.18; ganhaOuro(1); coins.push({ sx: t.x, sy: t.y, t: 0 });
    bossDamage(MEDUSA_DANO_PEDRA);
    if (b.phase === 'fight') medusaNovoAlvo(b);
  }
}
// a pedra se parte e ela volta a lutar
function medusaLiberta(b, f) {
  b.alvo = null; b.pose = 'parado'; b.olharIn = MEDUSA_OLHAR[f]; b.spawnIn = 0.4;
  sfx('pedraQuebra'); shake = Math.max(shake, 0.2);
  const g = medusaGeom();
  for (let i = 0; i < 5; i++) medusaLascas({ x: g.x + (Math.random() - 0.5) * g.w * 0.5, y: g.pe - g.h * (0.15 + i * 0.17) }, 6);
}
function medusaLascas(p, n) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.28, v = 80 + Math.random() * 190;
    debris.push({ x: p.x, y: p.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 90, rot: 0, vr: 0, dw: 4 + Math.random() * 7, dh: 0, col: i % 3 ? '#B9B4A6' : '#8D897E', round: true, life: 0.7, t: 0 });
  }
}
// os olhos se abrem: os barris mais perto dela viram pedra (os que já têm golpe a caminho escapam)
function medusaPetrifica(n) {
  medClarao = 0.35; shake = Math.max(shake, 0.2);
  const alvos = enemies.filter(e => e.kind === 'barrilmed' && !e.pedra && !e.doomed).sort((a, b) => a.y - b.y).slice(0, n);
  sfx('medusaOlhar');
  for (const e of alvos) { e.pedra = true; e.petT = 0; medRaios.push({ e: e, t: 0 }); }
  if (alvos.length) floaters.push({ x: W / 2, y: Math.max(150, medusaGeom().pe - medusaGeom().h - 14), t: 0, text: 'Virou pedra!', col: '#E6E1D2' });
}
// errou o parry: o olhar pega o Jasper. Vira pedra por um instante e perde 1 vida
function medusaJasperPeito() { return { x: CAP_X(), y: shipMetrics().deckY - 70 }; }
function medusaPegaJasper() {
  lives--; shake = 0.4; capReact('dano', MEDUSA_JASPER + 0.2); sfx('vida');
  medRaios.push({ e: medusaJasperPeito(), t: 0 });
  if (!capQuadrosProntos()) return;
  // a pose em cinza de pedra, feita com camadas (sem ler os pixels: funciona também abrindo o arquivo direto)
  const im = CAP_IMG[capitaoAtual()][capQuadroAtual()], c = document.createElement('canvas'), q = c.getContext('2d');
  c.width = im.naturalWidth; c.height = im.naturalHeight;
  q.drawImage(im, 0, 0);
  q.globalCompositeOperation = 'saturation'; q.fillStyle = '#808080'; q.fillRect(0, 0, c.width, c.height);
  q.globalCompositeOperation = 'color-dodge'; q.fillStyle = '#A6A6A6'; q.fillRect(0, 0, c.width, c.height);   // clareia o casaco e deixa o contorno escuro
  q.globalCompositeOperation = 'multiply'; q.fillStyle = '#C2BDB0'; q.fillRect(0, 0, c.width, c.height);
  q.globalCompositeOperation = 'destination-in'; q.drawImage(im, 0, 0);
  medJasper = { cv: c, t: 0 };
}
// golpe chegou no barril (popEnemy do game.js). Devolve true se só quebrou a casca
function medusaAcerto(e) {
  if (!e.pedra) return false;
  e.pedra = false; e.petT = 1; e.mira = Math.max(0, e.mira - 1); e.doomed = e.mira >= 1;   // (2º golpe já a caminho: continua marcado)
  sfx('pedraQuebra');
  medusaCasca(e);
  return true;
}
// a casca de pedra se parte em cacos (pedaços da própria arte)
function medusaCasca(e) {
  if (!medOk(MED.pedra)) return;
  const bh = MED_BARRIL_H, bw = bh * MED.pedra.naturalWidth / MED.pedra.naturalHeight;
  for (let l = 0; l < 3; l++) for (let c = 0; c < 2; c++) {
    const x0 = -bw / 2 + c * bw / 2, y0 = -bh / 2 + l * bh / 3, x1 = x0 + bw / 2, y1 = y0 + bh / 3, j = () => (Math.random() - 0.5) * 12;
    const poly = [{ x: x0, y: y0 }, { x: (x0 + x1) / 2, y: y0 + j() }, { x: x1, y: y0 }, { x: x1 + j(), y: (y0 + y1) / 2 }, { x: x1, y: y1 }, { x: x0, y: y1 }];
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    debris.push({ x: e.x + cx, y: e.y + cy, vx: (c ? 1 : -1) * (70 + Math.random() * 120), vy: -60 - Math.random() * 170, rot: 0, vr: (Math.random() - 0.5) * 9,
      pts: poly.map(q => ({ x: q.x - cx, y: q.y - cy })), cx: cx, cy: cy, bw: bw, bh: bh, img: MED.pedra, life: 0.8, t: 0 });
  }
  medusaPoeira(e, 9);
}
function medusaPoeira(e, n) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, v = 50 + Math.random() * 130;
    debris.push({ x: e.x, y: e.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, g: 260, rot: 0, vr: 0, dw: 5 + Math.random() * 8, dh: 0, col: i % 2 ? 'rgba(200,196,184,0.85)' : 'rgba(150,146,138,0.85)', round: true, life: 0.55, t: 0 });
  }
}

// ---------- desenho ----------
const MED_V = { w: 440, h: 664, mx: 16, mt: 24, n: 16 };   // quadro da folha: a moldura das poses (408x640) com folga dos lados e em cima
const medVideoOk = () => medOk(MED.virando) && medOk(MED.rachada);
// a pedra subindo: u de 0 (carne) a 1 (estátua pronta). Desenha com os pés na origem
function medusaVirando(g, u) {
  const q = Math.max(0, Math.min(MED_V.n - 1, Math.floor(u * MED_V.n))), k = g.h / 640;
  ctx.drawImage(MED.virando, q % 4 * MED_V.w, Math.floor(q / 4) * MED_V.h, MED_V.w, MED_V.h, -g.w / 2 - MED_V.mx * k, -g.h - MED_V.mt * k, MED_V.w * k, MED_V.h * k);
}
function medusaDesenha() {
  const b = boss;
  if (b.phase === 'entry' && b.t < 1.0) return;
  const g = medusaGeom();
  let alpha = 1, x = g.x;
  if (b.phase === 'entry') alpha = bossEase((b.t - 1.0) / 0.9);
  const fim = b.phase === 'dying' || b.phase === 'out' ? (b.phase === 'out' ? 2.6 + b.outT : b.dyingT) : 0;
  const estatua = b.pose === 'pedra' && !fim;
  let pose = b.pose === 'olhar' || b.pose === 'reflete' ? 'petrificando' : 'parada';
  if (fim || (b.hurt > 0 && b.pose !== 'olhar' && b.pose !== 'reflete')) pose = 'dano';
  if (fim) alpha = Math.max(0, 1 - Math.max(0, fim - 1.4) / 1.2);
  if (b.pose === 'preparando') x += Math.sin(clock * 45) * 1.5;      // treme: aviso
  if (b.hurt > 0) x += Math.sin(clock * 80) * 4 * Math.min(1, b.hurt / 0.25);
  let im = medOk(MED[pose]) ? MED[pose] : MED.parada;
  if (estatua) {
    im = medusaCinza();                                               // (reserva: a pose de dano em cinza)
    if (b.poseT > MEDUSA_PEDRA[b.fase2 ? 1 : 0] - 0.7) x += Math.sin(clock * 60) * 1.6;   // vai se soltar
  }
  // com o vídeo carregado: a pedra sobe, vira estátua e racha, sempre na mesma pose (vencida já em pedra, continua em pedra)
  const video = medVideoOk() && (estatua || fim > 0), jaPedra = estatua || b.pose === 'pedra';
  const racha = b.acertos >= MEDUSA_TRINCA || b.poseT > MEDUSA_PEDRA[b.fase2 ? 1 : 0] - 0.7;
  if (!im.getContext && !medOk(im)) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  terraSombra(g.x + g.w * 0.02, g.pe - 4, g.w * 0.34, 0.7);
  const resp = estatua || vivoOk(im) ? 1 : 1 + Math.sin(b.t * 2.2) * 0.008;                      // respira (os pés ficam no chão)
  ctx.translate(x, g.pe); ctx.scale(1, resp);
  if (video) {
    if (fim ? jaPedra || fim > MEDUSA_VIRA_T + 0.15 : racha) ctx.drawImage(MED.rachada, -g.w / 2, -g.h, g.w, g.h);
    else medusaVirando(g, (fim || b.poseT) / MEDUSA_VIRA_T);
  } else vivoPinta(im, -g.w / 2, -g.h, g.w, g.h);
  if (fim) {                                                        // vencida pelo próprio reflexo: vira pedra e se desfaz
    ctx.globalAlpha = alpha * Math.min(1, fim / 1.1);
    if (!video) ctx.drawImage(medusaCinza(), -g.w / 2, -g.h, g.w, g.h);
    if (fim > 1.4 && Math.random() < 0.6) debris.push({ x: g.x + (Math.random() - 0.5) * g.w * 0.6, y: g.pe - Math.random() * g.h, vx: (Math.random() - 0.5) * 50, vy: -20, g: 200, rot: 0, vr: 0, dw: 4 + Math.random() * 6, dh: 0, col: 'rgba(190,186,176,0.85)', round: true, life: 0.8, t: 0 });
  }
  ctx.restore();
  if (b.phase === 'fight' && b.pose !== 'parado' && b.pose !== 'pedra') medusaBrilho(b);
}
let medCinzaCv = null;
function medusaCinza() {   // a pose de dano em pedra (feita uma vez só)
  if (medCinzaCv) return medCinzaCv;
  if (!medOk(MED.dano)) return MED.parada;
  const c = document.createElement('canvas'), q = c.getContext('2d'); c.width = MED.dano.naturalWidth; c.height = MED.dano.naturalHeight;
  q.drawImage(MED.dano, 0, 0);
  const D = q.getImageData(0, 0, c.width, c.height), d = D.data;
  for (let i = 0; i < d.length; i += 4) { const l = Math.min(255, (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) * 1.15 + 26); d[i] = l; d[i + 1] = l * 0.98; d[i + 2] = l * 0.93; }
  q.putImageData(D, 0, 0);
  return medCinzaCv = c;
}
// olhos: brilho crescendo no aviso, forte com eles abertos
function medusaBrilho(b) {
  const f = b.pose === 'preparando' ? Math.min(1, b.poseT / MEDUSA_AVISO[b.fase2 ? 1 : 0]) * (0.75 + 0.25 * Math.sin(b.poseT * 22)) : Math.max(0.3, 1 - 0.4 * b.poseT / MEDUSA_ABERTO);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 2; k++) {
    const p = medusaOlho(k), r = medusaGeom().w * (0.06 + 0.08 * f), g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
    g.addColorStop(0, 'rgba(255,236,150,' + 0.7 * f + ')'); g.addColorStop(1, 'rgba(255,190,40,0)');
    ctx.fillStyle = g; ctx.fillRect(p.x - r, p.y - r, r * 2, r * 2);
  }
  ctx.restore();
}
// raios do olhar e clarão (por cima dos barris)
function medusaFX() {
  if (medClarao > 0) { ctx.fillStyle = 'rgba(255,232,150,' + 0.2 * medClarao / 0.35 + ')'; ctx.fillRect(0, 0, W, H); }
  if (!boss || boss.kind !== 'medusa') return;
  medusaReflexoFX();
  medusaAlvoFX(boss);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (const r of medRaios) {
    const a = 1 - r.t / 0.45;
    for (let k = 0; k < 2; k++) {
      const p = medusaOlho(k);
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(r.e.x, r.e.y);
      ctx.strokeStyle = 'rgba(255,200,60,' + 0.4 * a + ')'; ctx.lineWidth = 11; ctx.stroke();
      ctx.strokeStyle = 'rgba(255,250,210,' + 0.9 * a + ')'; ctx.lineWidth = 3; ctx.stroke();
    }
  }
  ctx.restore();
}
// o olhar vai até a lâmina, brilha nela e volta para os olhos
function medusaReflexoFX() {
  const r = medReflexo; if (!r) return;
  const m = { x: CAP_X() + 62, y: shipMetrics().deckY - 54 }, a = r.t < 0.34 ? 1 : 1 - (r.t - 0.34) / 0.26, vai = Math.min(1, r.t / 0.12), volta = Math.min(1, Math.max(0, (r.t - 0.14) / 0.16));
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  const raio = (x0, y0, x1, y1, w) => {
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1);
    ctx.strokeStyle = 'rgba(255,200,60,' + 0.45 * a + ')'; ctx.lineWidth = w * 3.4; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,250,210,' + 0.95 * a + ')'; ctx.lineWidth = w; ctx.stroke();
  };
  for (let k = 0; k < 2; k++) {
    const p = medusaOlho(k);
    raio(p.x, p.y, p.x + (m.x - p.x) * vai, p.y + (m.y - p.y) * vai, 3);
    if (volta > 0) raio(m.x, m.y, m.x + (p.x - m.x) * volta, m.y + (p.y - m.y) * volta, 7);
  }
  if (vai >= 1) {
    const R = 46, g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, R);
    g.addColorStop(0, 'rgba(255,252,225,' + a + ')'); g.addColorStop(1, 'rgba(255,200,60,0)');
    ctx.fillStyle = g; ctx.fillRect(m.x - R, m.y - R, R * 2, R * 2);
  }
  ctx.restore();
}
// símbolo do parry (com o anel do tempo) ou da estátua
function medusaAlvoFX(b) {
  if (b.phase !== 'fight' || !b.alvo) return;
  if (b.pose === 'preparando') chefeAnel(b.alvo, Math.min(1, b.poseT / MEDUSA_AVISO[b.fase2 ? 1 : 0]));
  chefeAlvo(b.alvo);
}
function drawBarrilMed(e) {
  const sc = easeBack(Math.max(0, e.born) / 0.3);
  if (sc <= 0.01) return;
  const madeira = medOk(MED.madeira) ? MED.madeira : barrelImg, h = MED_BARRIL_H;
  const treme = e.pedra && e.petT < 1 ? Math.sin(clock * 70) * 3 : 0;
  ctx.save();
  ctx.translate(e.x + treme, e.y); ctx.scale(sc, sc);
  ctx.rotate(Math.sin(clock * 3 + e.seed) * (e.pedra ? 0.03 : 0.08));   // de pedra quase não balança
  const poe = im => { const w = h * im.naturalWidth / im.naturalHeight; ctx.drawImage(im, -w / 2, -h / 2, w, h); };
  if (!e.pedra || e.petT < 1) poe(madeira);
  if (e.pedra && medOk(MED.pedra)) { ctx.save(); ctx.globalAlpha *= e.petT; poe(MED.pedra); ctx.restore(); }
  drawSymbolTile(e.sym, 0, 4, 42);
  ctx.restore();
}

CHEFES_NOVOS.medusa = {
  nome: 'Medusa', aviso: 'Não olhe nos olhos dela!', vencido: 'Medusa derrotada!', tema: 'pedra', som: 'medusaEntra',
  hp: MEDUSA_HP, terra: true, carrega: medusaCarrega, reset: medusaReset, init: medusaInit, geom: medusaGeom, tick: medusaTick, fight: medusaFight,
  alvo: medusaAlvo, acerto: medusaGolpe, licao: b => b.pose === 'preparando' && b.poseT > 0.45,
  desenha: medusaDesenha, fx: medusaFX, fundoOk: () => medOk(MED.fundo), fundo: (t, e) => terraFundo(MED.fundo, MED_FOGO, t, e)
};

// ---------- Traduções ----------
const MED_TR = {
  en: { 'Não olhe nos olhos dela!': "Don't look into her eyes!", 'Medusa derrotada!': 'Medusa defeated!', 'Virou pedra!': 'Turned to stone!', 'Olhar mais forte!': 'Stronger gaze!', 'Devolva o olhar!': 'Reflect the gaze!', 'Medusa petrificada!': 'Medusa petrified!' },
  es: { 'Não olhe nos olhos dela!': '¡No la mires a los ojos!', 'Medusa derrotada!': '¡Medusa derrotada!', 'Virou pedra!': '¡Se volvió piedra!', 'Olhar mais forte!': '¡Mirada más fuerte!', 'Devolva o olhar!': '¡Devuelve la mirada!', 'Medusa petrificada!': '¡Medusa petrificada!' },
  it: { 'Não olhe nos olhos dela!': 'Non guardarla negli occhi!', 'Medusa derrotada!': 'Medusa sconfitta!', 'Virou pedra!': 'Diventato pietra!', 'Olhar mais forte!': 'Sguardo più forte!', 'Devolva o olhar!': 'Rifletti lo sguardo!', 'Medusa petrificada!': 'Medusa pietrificata!' },
  fr: { 'Não olhe nos olhos dela!': 'Ne la regarde pas dans les yeux !', 'Medusa derrotada!': 'Méduse vaincue !', 'Virou pedra!': 'Changé en pierre !', 'Olhar mais forte!': 'Regard plus puissant !', 'Devolva o olhar!': 'Renvoie le regard !', 'Medusa petrificada!': 'Méduse pétrifiée !' },
  ja: { 'Não olhe nos olhos dela!': '彼女の目を見るな！', 'Medusa derrotada!': 'メデューサを倒した！', 'Virou pedra!': '石になった！', 'Olhar mais forte!': '視線が強まった！', 'Devolva o olhar!': '視線を跳ね返せ！', 'Medusa petrificada!': 'メデューサが石化した！' }
};
for (const l in MED_TR) if (typeof TRADUCOES !== 'undefined' && TRADUCOES[l]) Object.assign(TRADUCOES[l], MED_TR[l]);
