// ======================================================
//  KRAKEN (chefe final)
//  - 5 vidas: cada vez que a barra zera, um tentáculo é arrancado e a barra enche de novo
//  - 3 lampiões na tela: o ataque dele apaga um lampião e a tela escurece
//  - lampião apagado mostra um símbolo: desenhe esse símbolo (em qualquer lugar) para reacender
//  (carregue DEPOIS do chefes.js e ANTES do game.js)
// ======================================================

// ---------- Ajustes ----------
const KRAKEN_VIDAS = 5;             // quantas vezes precisa ser derrotado (= tentáculos)
const KRAKEN_HP_FASE = 11;          // vida de cada fase
const KRAKEN_ATAQUE = [6, 8];       // segundos entre um ataque e outro (sorteado)
const KRAKEN_ESCURO = [0, 0.42, 0.68, 0.9];   // escuridão com 0, 1, 2 e 3 lampiões apagados
const AGUAVIVA_W = 86;              // largura da água-viva
const AGUAVIVA_TILE = 34;           // tamanho do símbolo na água-viva
const AGUAVIVA_FACE = { x: 0, y: -0.213 };   // centro do círculo do símbolo (fração da largura/altura, a partir do meio)
const LAMP_W = 58;                 // largura do lampião na tela
const LAMP_PLACA = { x: 0.5, y: 0.6 };   // onde aparece o símbolo no lampião apagado (fração da imagem): no meio do vidro
const LAMP_TILE = 24;
// posição dos 3 lampiões (fração da tela): esquerda, direita e o do meio, mais embaixo
const LAMP_POS = [{ x: 0.12, y: 0.3 }, { x: 0.88, y: 0.3 }, { x: 0.5, y: 0.64 }];
// O Kraken vem de uma arte só (corpo + 5 tentáculos) recortada em pedaços que se encaixam perfeitamente.
// Tudo em fração do quadro do corpo (KRAKEN_W0 x KRAKEN_H0, a partir do canto de cima à esquerda):
// x, y, w, h = retângulo da imagem do tentáculo; ax, ay = meio do corte (onde ele sai do corpo);
// nat = para onde o tentáculo aponta parado (rad, positivo = para a esquerda); compr = comprimento (fração da altura do quadro)
const KRAKEN_TENTS = [
  { x: 0.0000, y: 0.5903, w: 0.2900, h: 0.2554, ax: 0.2318, ay: 0.5939, nat: 0.447, compr: 0.273 },
  { x: 0.1905, y: 0.5903, w: 0.2282, h: 0.3583, ax: 0.3422, ay: 0.5939, nat: 0.131, compr: 0.335 },
  { x: 0.4005, y: 0.5903, w: 0.1650, h: 0.4097, ax: 0.4812, ay: 0.5939, nat: -0.015, compr: 0.364 },
  { x: 0.5570, y: 0.5903, w: 0.2427, h: 0.3520, ax: 0.6305, ay: 0.5939, nat: -0.180, compr: 0.336 },
  { x: 0.6905, y: 0.5903, w: 0.3095, h: 0.2572, ax: 0.7555, ay: 0.5939, nat: -0.496, compr: 0.270 }
];
const KRAKEN_BALANCO = 0.06;       // quanto os tentáculos balançam (rad)

const KRAKEN_W0 = 494, KRAKEN_H0 = 665;   // quadro do corpo (normal e furioso têm o mesmo contorno; os tentáculos se encaixam nele)
const KRAKEN_OLHOS = [{ x: -0.145, y: -0.175 }, { x: 0.07, y: -0.175 }];   // centro dos olhos (fração, a partir do meio)

// ---------- Imagens ----------
function kImg(n) { const i = new Image(); i.src = 'assets/images/chefes/kraken/' + n; return i; }
const KR = {
  corpo: kImg('kraken-corpo.png'), furioso: kImg('kraken-furioso.png'), tents: [1, 2, 3, 4, 5].map(n => kImg('kraken-tentaculo-' + n + '.png')),
  aguaviva: kImg('agua-viva.png'), aceso: kImg('lampiao-aceso.png'), apagado: kImg('lampiao-apagado.png')
};
const kOk = im => im && im.complete && im.naturalWidth > 0;

// ---------- Estado ----------
let lampioes = [];          // { aceso, sym, flash, balanco }
let krakenEscuro = 0;       // escuridão atual (suave)
let krakenOff = null;       // canvas da escuridão
let tentCaindo = [];        // tentáculos arrancados afundando

function krakenReset() {
  lampioes = []; tentCaindo = [];
}
function krakenInit(b) {
  b.vidas = KRAKEN_VIDAS;
  b.tentaculos = KRAKEN_TENTS.map(() => true);        // quais tentáculos ainda existem
  b.agarra = null;                                     // tentáculo indo apagar um lampião
  b.atkIn = 4;
  lampioes = LAMP_POS.map((p, i) => ({ aceso: true, sym: null, flash: 0, fase: i * 2.1 }));
}

// posição do Kraken no alto da tela
function krakenGeom() {
  const w = Math.min(W * 0.7, 270), s = w / KRAKEN_W0, h = KRAKEN_H0 * s;
  const sway = Math.sin(boss.t * 0.6) * Math.min(W * 0.04, 16);
  const bob = Math.sin(boss.t * 1.3) * 6;
  const y = 96 + h / 2;
  return { s: s, w: w, h: h, x: W / 2 + sway, y: y + bob, bottom: y + h / 2 + 10 };
}
function tocoPos(i, g) {
  const T = KRAKEN_TENTS[i];
  return { x: g.x + (T.ax - 0.5) * g.w, y: g.y + (T.ay - 0.5) * g.h, a: T.nat };
}
function lampPos(i) { return { x: W * LAMP_POS[i].x, y: H * LAMP_POS[i].y }; }

// ---------- lógica ----------
function krakenTick(dt) {
  // escuridão segue os lampiões apagados (some devagar quando o Kraken vai embora)
  const apagados = boss && boss.kind === 'kraken' && (boss.phase === 'fight' || boss.phase === 'entry') ? lampioes.filter(l => !l.aceso).length : 0;
  krakenEscuro += (KRAKEN_ESCURO[apagados] - krakenEscuro) * Math.min(1, dt * 2.5);
  lampioes.forEach(l => { l.flash = Math.max(0, l.flash - dt); });
  tentCaindo.forEach(t => { t.t += dt; });
  tentCaindo = tentCaindo.filter(t => t.t < 2.2);
  if ((!boss || boss.kind !== 'kraken') && krakenEscuro < 0.01 && !tentCaindo.length) lampioes = [];
}

function krakenFight(b, dt) {
  // ciclo: parado -> preparando (olhos vermelhos) -> tentáculo vai até um lampião e apaga
  if (b.pose === 'parado') {
    b.atkIn -= dt;
    if (b.atkIn <= 0) { b.pose = 'preparando'; b.poseT = 0; sfx('chefeAviso'); }
  } else if (b.pose === 'preparando') {
    b.poseT += dt;
    if (b.poseT >= 1.0) krakenAtaca(b);
  } else if (b.pose === 'ataque') {
    const A = b.agarra;
    A.t += dt;
    if (!A.apagou && A.t >= 0.55) {                       // chegou: apaga o lampião
      A.apagou = true;
      const L = lampioes[A.lamp];
      if (L && L.aceso) {
        L.aceso = false; L.sym = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]; L.flash = 0.4;
        const p = lampPos(A.lamp);
        floaters.push({ x: p.x, y: p.y - 60, t: 0, text: 'Apagou!', col: '#9FB8FF' });
        sfx('apaga'); shake = Math.max(shake, 0.15);
      }
    }
    if (A.t >= 1.25) { b.agarra = null; b.pose = 'parado'; b.atkIn = KRAKEN_ATAQUE[0] + Math.random() * (KRAKEN_ATAQUE[1] - KRAKEN_ATAQUE[0]); }
  }
  // águas-vivas nascem perto dele
  b.spawnIn -= dt;
  if (b.spawnIn <= 0 && enemies.length < 6) {
    spawnBossMinion();
    b.spawnIn = 1.7 - (KRAKEN_VIDAS - b.vidas) * 0.12;    // um pouco mais rápido a cada tentáculo perdido
  }
}
function krakenAtaca(b) {
  const acesos = lampioes.map((l, i) => l.aceso ? i : -1).filter(i => i >= 0);
  const vivos = b.tentaculos.map((v, i) => v ? i : -1).filter(i => i >= 0);
  if (!acesos.length || !vivos.length) {                   // tudo já apagado: só ruge
    b.pose = 'parado'; b.atkIn = 3; shake = Math.max(shake, 0.2); sfx('chefeAviso');
    return;
  }
  const lamp = acesos[Math.floor(Math.random() * acesos.length)];
  // usa o tentáculo mais perto do lampião
  const g = krakenGeom(), lp = lampPos(lamp);
  let ti = vivos[0], best = 1e9;
  for (const i of vivos) { const d = Math.abs(tocoPos(i, g).x - lp.x); if (d < best) { best = d; ti = i; } }
  b.agarra = { t: 0, lamp: lamp, tent: ti, apagou: false };
  b.pose = 'ataque'; b.poseT = 0;
  sfx('bote');
}

// o jogador desenhou um símbolo: reacende os lampiões apagados com esse símbolo
function krakenLampiaoHit(sym) {
  if (!boss || boss.kind !== 'kraken') return false;
  let acendeu = false;
  lampioes.forEach((L, i) => {
    if (!L.aceso && L.sym === sym) {
      L.aceso = true; L.sym = null; L.flash = 0.6; acendeu = true;
      const p = lampPos(i);
      floaters.push({ x: p.x, y: p.y - 60, t: 0, text: 'Luz!', col: '#FFD54A' });
      for (let k = 0; k < 14; k++) {
        const a = Math.random() * Math.PI * 2, v = 80 + Math.random() * 160;
        debris.push({ x: p.x, y: p.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 100, rot: 0, vr: 0,
          dw: 5 + Math.random() * 6, dh: 0, col: Math.random() < 0.5 ? '#FFD54A' : '#FF9A3A', round: true, life: 0.7, t: 0 });
      }
    }
  });
  if (acendeu) sfx('acende');
  return acendeu;
}

// a barra zerou: arranca um tentáculo e começa a próxima fase (ou morre no último)
function krakenPerdeTentaculo(b) {
  b.vidas--;
  const vivos = b.tentaculos.map((v, i) => v ? i : -1).filter(i => i >= 0);
  // arranca de fora para dentro, alternando os lados
  const ordem = [4, 0, 3, 1, 2];
  const ti = ordem.find(i => b.tentaculos[i]) ?? vivos[0];
  b.tentaculos[ti] = false;
  if (b.agarra && b.agarra.tent === ti) { b.agarra = null; b.pose = 'parado'; b.atkIn = 2; }
  const g = krakenGeom(), p = tocoPos(ti, g);
  tentCaindo.push({ x: p.x, y: p.y, i: ti, t: 0, w: g.w, h: g.h });
  sfx('arrancado'); shake = Math.max(shake, 0.35);
  floaters.push({ x: p.x, y: p.y + 40, t: 0, text: 'Tentáculo arrancado!', col: '#C9A0FF' });
  b.hp = b.max; b.trail = 0; b.shownHp = 0;                // barra enche de novo
  b.hurt = 0.5;
}

// ---------- desenho ----------
// um tentáculo preso no toco (pendurado, balançando) ou esticado até um ponto
// desenha o tentáculo i com o meio do corte na origem, na posição em que ele fica parado
function tentImagem(i, g) {
  const T = KRAKEN_TENTS[i], im = KR.tents[i];
  if (!kOk(im)) return;
  ctx.drawImage(im, (T.x - T.ax) * g.w, (T.y - T.ay) * g.h, T.w * g.w, T.h * g.h);
}
// um tentáculo preso no corpo (parado, balançando) ou esticado até um ponto
function desenhaTentaculo(i, g, alvo, u, alpha) {
  const T = KRAKEN_TENTS[i], p = tocoPos(i, g);
  let giro = Math.sin(clock * 1.4 + i * 1.3) * KRAKEN_BALANCO;   // balança preso no corpo
  let estica = 1;
  if (alvo) {                                               // indo até o lampião
    const dx = alvo.x - p.x, dy = alvo.y - p.y;
    const angAlvo = Math.atan2(-dx, dy);                    // ângulo para apontar até o alvo
    const k = u < 0.55 ? bossEase(u / 0.55) : u < 0.8 ? 1 : 1 - bossEase((u - 0.8) / 0.45);
    giro += (angAlvo - T.nat) * k;
    estica = 1 + (Math.hypot(dx, dy) / (T.compr * g.h) - 1) * k;
  }
  ctx.save();
  if (alpha !== undefined) ctx.globalAlpha = alpha;
  ctx.translate(p.x, p.y);
  ctx.rotate(T.nat + giro); ctx.scale(1, Math.max(1, estica)); ctx.rotate(-T.nat);   // estica ao longo do próprio tentáculo
  tentImagem(i, g);
  ctx.restore();
}

// correntes dos lampiões (atrás do Kraken, para não cruzar a cara dele)
function desenhaCorrentes() {
  lampioes.forEach((L, i) => {
    const p = lampPos(i), im = KR.aceso;
    const h = kOk(im) ? LAMP_W * im.naturalHeight / im.naturalWidth : LAMP_W;
    ctx.strokeStyle = 'rgba(70,55,30,0.9)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(p.x, 0); ctx.lineTo(p.x, p.y - h / 2 + 4); ctx.stroke();
  });
}

// fica atrás dos inimigos: correntes, lampiões, tentáculos e corpo (as águas-vivas passam na frente)
function drawKraken() {
  const b = boss;
  desenhaCorrentes();
  lampioes.forEach((L, i) => desenhaLampiao(i));
  if (b.phase === 'entry' && b.t < 0.9) return;
  const g = krakenGeom();
  let y = g.y, alpha = 1;
  if (b.phase === 'entry') { const u = bossEase((b.t - 0.9) / 1.4); y += (1 - u) * 160; alpha = u; }   // sobe do abismo
  if (b.phase === 'dying' || b.phase === 'out') {
    const d = b.phase === 'out' ? 2.6 + b.outT : b.dyingT;
    y += d * d * 16; alpha = Math.max(0, 1 - d / 3);
  }
  const G = Object.assign({}, g, { y: y });
  ctx.save();
  ctx.globalAlpha = alpha;
  // corpo (furioso no aviso e no ataque)
  const furioso = b.pose === 'preparando' || b.pose === 'ataque';
  const im = furioso && kOk(KR.furioso) ? KR.furioso : KR.corpo;
  let x = g.x;
  if (b.pose === 'preparando') x += Math.sin(clock * 50) * 2.5;
  if (b.hurt > 0) x += Math.sin(clock * 80) * 4 * Math.min(1, b.hurt / 0.25);
  if (kOk(im)) ctx.drawImage(im, x - g.w / 2, y - g.h / 2, g.w, g.h);
  // tentáculos por cima do corpo, saindo dos tocos
  const GT = Object.assign({}, G, { x: x });
  b.tentaculos.forEach((v, i) => {
    if (!v) return;
    const A = b.agarra;
    if (A && A.tent === i) { const lp = lampPos(A.lamp); desenhaTentaculo(i, GT, { x: lp.x, y: lp.y }, A.t / 1.25, alpha); }   // esticado até o lampião
    else desenhaTentaculo(i, GT, null, 0, alpha);
  });
  if (furioso) {                                              // olhos acendendo em vermelho
    const k = 0.5 + 0.5 * Math.sin(clock * 16);
    ctx.globalCompositeOperation = 'lighter';
    for (const o of KRAKEN_OLHOS) {
      const ex = x + o.x * g.w, ey = y + o.y * g.h, r = g.w * (0.14 + k * 0.05);
      const gr = ctx.createRadialGradient(ex, ey, 0, ex, ey, r);
      gr.addColorStop(0, 'rgba(255,60,40,0.4)'); gr.addColorStop(1, 'rgba(255,60,40,0)');
      ctx.fillStyle = gr; ctx.fillRect(ex - r, ey - r, r * 2, r * 2);
    }
    ctx.globalCompositeOperation = 'source-over';
  }
  ctx.restore();
}

// água-viva brilhante (inimigo do Kraken)
function drawAguaViva(e) {
  const sc = e.born !== undefined ? easeBack(e.born / 0.35) : 1;
  const w = AGUAVIVA_W, im = KR.aguaviva;
  const h = kOk(im) ? w * im.naturalHeight / im.naturalWidth : w;
  const pulso = Math.sin(clock * 4 + e.seed);
  ctx.save();
  ctx.translate(e.x + Math.sin(clock * 1.5 + e.seed) * 8, e.y);
  // brilho em volta (aparece mesmo no escuro)
  const r = w * (0.75 + pulso * 0.08);
  const gr = ctx.createRadialGradient(0, -h * 0.15, 0, 0, -h * 0.15, r);
  gr.addColorStop(0, 'rgba(90,255,200,0.35)'); gr.addColorStop(1, 'rgba(90,255,200,0)');
  ctx.fillStyle = gr; ctx.fillRect(-r, -h * 0.15 - r, r * 2, r * 2);
  ctx.scale(sc * (1 + pulso * 0.04), sc * (1 - pulso * 0.05));   // abre e fecha nadando
  if (kOk(im)) ctx.drawImage(im, -w / 2, -h / 2, w, h);
  else { ctx.fillStyle = '#2EC4A0'; ctx.beginPath(); ctx.arc(0, -h * 0.1, w * 0.42, Math.PI, 0); ctx.closePath(); ctx.fill(); }
  drawSymbolTile(e.sym, w * AGUAVIVA_FACE.x, h * AGUAVIVA_FACE.y, AGUAVIVA_TILE);
  ctx.restore();
}
function jellyBurst(t) {
  for (let i = 0; i < 12; i++) {
    const a = Math.random() * Math.PI * 2, v = 90 + Math.random() * 200;
    debris.push({ x: t.x, y: t.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 110, rot: 0, vr: 0,
      dw: 6 + Math.random() * 8, dh: 0, col: Math.random() < 0.5 ? '#5AF0C8' : '#B8FFF0', round: true, life: 0.8, t: 0 });
  }
}

// lampião (aceso ou apagado, com o símbolo na plaquinha quando apagado)
function desenhaLampiao(i, soSimbolo) {
  const L = lampioes[i], p = lampPos(i);
  const im = L.aceso ? KR.aceso : KR.apagado;
  if (!kOk(im)) return;
  if (soSimbolo && L.aceso && !(L.flash > 0)) return;
  const w = LAMP_W, h = w * im.naturalHeight / im.naturalWidth;
  const bal = Math.sin(clock * 1.6 + L.fase) * 0.06;
  ctx.save();
  ctx.translate(p.x, p.y - h / 2); ctx.rotate(bal);           // balança preso pelo topo
  if (L.aceso && !soSimbolo) {                                // brilho quente
    const fl = 0.85 + Math.sin(clock * 9 + i) * 0.08 + Math.sin(clock * 23 + i * 2) * 0.05;
    const r = w * 1.1 * fl;
    const gr = ctx.createRadialGradient(0, h * 0.5, 0, 0, h * 0.5, r);
    gr.addColorStop(0, 'rgba(255,200,90,0.35)'); gr.addColorStop(1, 'rgba(255,200,90,0)');
    ctx.fillStyle = gr; ctx.fillRect(-r, h * 0.5 - r, r * 2, r * 2);
  }
  if (!soSimbolo) ctx.drawImage(im, -w / 2, 0, w, h);
  if (!L.aceso && L.sym) {
    const k = 1 + Math.sin(clock * 5) * 0.06;                 // símbolo pulsando: "me desenhe!"
    ctx.save(); ctx.translate(w * (LAMP_PLACA.x - 0.5), h * LAMP_PLACA.y); ctx.scale(k, k);
    drawSymbolTile(L.sym, 0, 0, LAMP_TILE);
    ctx.restore();
  }
  if (L.flash > 0) {                                          // clarão ao acender / apagar
    ctx.globalAlpha = L.flash / 0.6;
    const gr = ctx.createRadialGradient(0, h * 0.5, 0, 0, h * 0.5, w);
    gr.addColorStop(0, L.aceso ? 'rgba(255,240,180,0.9)' : 'rgba(150,170,255,0.7)'); gr.addColorStop(1, 'rgba(255,240,180,0)');
    ctx.fillStyle = gr; ctx.fillRect(-w, h * 0.5 - w, w * 2, w * 2);
  }
  ctx.restore();
}

// tudo que fica por cima dos inimigos: escuridão, símbolos dos lampiões apagados, tentáculos caindo
function drawKrakenFX() {
  const b = boss && boss.kind === 'kraken' ? boss : null;
  // escuridão (com "buracos" de luz nos lampiões acesos e no brilho das águas-vivas)
  if (krakenEscuro > 0.01) {
    if (!krakenOff) krakenOff = document.createElement('canvas');
    if (krakenOff.width !== Math.ceil(W) || krakenOff.height !== Math.ceil(H)) { krakenOff.width = Math.ceil(W); krakenOff.height = Math.ceil(H); }
    const o = krakenOff.getContext('2d');
    o.globalCompositeOperation = 'source-over';
    o.clearRect(0, 0, W, H);
    o.fillStyle = 'rgba(2,4,14,' + krakenEscuro + ')';
    o.fillRect(0, 0, W, H);
    o.globalCompositeOperation = 'destination-out';
    const furo = (x, y, r, forca) => {
      const gr = o.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, 'rgba(0,0,0,' + forca + ')'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      o.fillStyle = gr; o.fillRect(x - r, y - r, r * 2, r * 2);
    };
    lampioes.forEach((L, i) => { if (L.aceso) { const p = lampPos(i); furo(p.x, p.y, Math.min(W, H) * 0.45, 0.95); } });
    for (const e of enemies) if (e.kind === 'aguaviva') furo(e.x, e.y - 8, 52, 0.62);   // águas-vivas brilham fraquinho
    furo(W / 2, H - 120, W * 0.5, 0.35);                     // um pouco de luz em volta do barco
    ctx.drawImage(krakenOff, 0, 0, W, H);
  }
  // com o Kraken na tela os lampiões já foram desenhados atrás dos inimigos: aqui só o símbolo (por cima da escuridão)
  lampioes.forEach((L, i) => desenhaLampiao(i, !!b));
  // tentáculos arrancados afundando e girando
  for (const t of tentCaindo) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - t.t / 2.2);
    ctx.translate(t.x + (t.i < 2 ? -1 : 1) * t.t * 40, t.y + t.t * t.t * 140);
    ctx.rotate((t.i < 2 ? -1 : 1) * t.t * 1.6);
    tentImagem(t.i, { w: t.w, h: t.h });
    ctx.restore();
  }
}

// tentaculozinhos embaixo do nome: quantas vidas faltam
function drawKrakenVidas(b, y, alpha) {
  const n = KRAKEN_VIDAS, gap = 22, x0 = W / 2 - (n - 1) * gap / 2;
  ctx.save(); ctx.globalAlpha = alpha;
  for (let i = 0; i < n; i++) {
    const vivo = i < b.vidas, x = x0 + i * gap;
    ctx.strokeStyle = vivo ? '#B07CD0' : 'rgba(120,100,140,0.35)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y - 8);
    ctx.quadraticCurveTo(x + 6, y, x - 2, y + 6); ctx.quadraticCurveTo(x - 6, y + 10, x + 2, y + 11);
    ctx.stroke();
    if (vivo) { ctx.strokeStyle = '#2a1a24'; ctx.lineWidth = 1.5; ctx.stroke(); }
  }
  ctx.restore();
}
