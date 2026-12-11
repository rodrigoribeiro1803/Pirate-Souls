// ======================================================
//  MODO OURO
//  De vez em quando cai uma moeda dourada com o símbolo LOSANGO.
//  Desenhou o C (de coin) na moeda? Por 20 segundos cada inimigo destruído
//  dá o DOBRO de moedas e a tela fica dourada.
//  (carregue ANTES do game.js; usa ctx, W, H, clock, sfx, etc. do game.js)
// ======================================================

// ---------- Ajustes (mexa aqui para equilibrar) ----------
const OURO_DURACAO = 20;      // segundos de modo ouro
const OURO_MULT = 2;          // moedas por inimigo durante o modo ouro
const OURO_PRIMEIRA = [60, 90];   // a 1ª moeda cai entre 60 e 90 segundos de partida
const OURO_INTERVALO = [90, 150]; // depois, entre 90 e 150 segundos (contando do fim do modo ouro)
const OURO_VELOCIDADE = 1.6;  // quanto a moeda cai mais rápido que os barris (1.6 = 60% mais rápida)
const OURO_TAMANHO = 62;      // tamanho da moeda na tela (px)

const goldCoinImg = new Image();
goldCoinImg.src = 'assets/images/interface/moeda-ouro.png';

let goldCoin = null;          // a moeda que está caindo (ou null)
let goldModeT = 0;            // tempo que ainda resta de modo ouro
let nextGoldIn = 0;           // tempo até a próxima moeda
let goldFlash = 0;            // clarão dourado quando o modo começa

function sorteio(faixa) { return faixa[0] + Math.random() * (faixa[1] - faixa[0]); }

function resetGoldMode() {
  goldCoin = null; goldModeT = 0; goldFlash = 0;
  nextGoldIn = sorteio(OURO_PRIMEIRA);
}

// o C só é reconhecido quando a moeda está na tela (assim não atrapalha os outros símbolos)
function goldCoinOnScreen() { return !!goldCoin && !goldCoin.doomed; }

// quantas moedas vale cada inimigo agora
function goldMult() { return (goldModeT > 0 ? OURO_MULT : 1) * (typeof rumOuroMult === 'function' ? rumOuroMult() : 1); }   // Rum de Ouro: x2 (x4 junto com o Modo Ouro)

// chamado todo quadro pelo update() do game.js
function goldUpdate(dt, speed, ground) {
  goldFlash = Math.max(0, goldFlash - dt);
  if (goldModeT > 0) {
    goldModeT = Math.max(0, goldModeT - dt);
    if (goldModeT === 0) {
      floaters.push({ x: W / 2, y: H * 0.3, t: 0, text: 'Fim do Modo Ouro', col: '#F6EBC8' });
      sfx('modoOuroFim');
    }
  }

  // nova moeda (não cai durante o modo ouro)
  if (!goldCoin && goldModeT === 0) {
    nextGoldIn -= dt;
    if (nextGoldIn <= 0) {
      goldCoin = { kind: 'moedaOuro', sym: 'moeda', x: 50 + Math.random() * (W - 100), y: -50, spin: 0 };
      nextGoldIn = sorteio(OURO_INTERVALO);
    }
  }

  // a moeda cai; se passar do navio, some (não tira vida)
  if (goldCoin) {
    goldCoin.spin += dt;
    if (!goldCoin.doomed) goldCoin.y += speed * OURO_VELOCIDADE * dt;
    if (goldCoin.y > ground + 40 && !goldCoin.doomed) goldCoin = null;
  }
}

// desenhou o C: o canhão atira na moeda
function tryHitGold() {
  if (!goldCoinOnScreen()) return false;
  jump = 0.25;
  cannonShoot([goldCoin]);
  return true;
}

// a bola acertou a moeda: começa o modo ouro!
function catchGoldCoin(t) {
  if (goldCoin !== t) return;
  goldCoin = null;
  goldModeT = OURO_DURACAO;
  goldFlash = 0.6;
  shake = Math.max(shake, 0.2);
  pops.push({ x: t.x, y: t.y, t: 0, rot: 0 });
  floaters.push({ x: W / 2, y: H * 0.3, t: 0, text: 'MODO OURO! x' + OURO_MULT, col: '#FFD54A' });
  // chuva de brilhos dourados
  for (let i = 0; i < 26; i++) {
    const a = Math.random() * Math.PI * 2, v = 120 + Math.random() * 260;
    debris.push({
      x: t.x, y: t.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120,
      rot: 0, vr: 0, dw: 6 + Math.random() * 8, dh: 0,
      col: Math.random() < 0.5 ? '#FFD54A' : '#FFF3B0', round: true, life: 0.9, t: 0
    });
  }
  // "plim plim plim" subindo a escala
  if (typeof Som !== 'undefined') for (let i = 0; i < 5; i++) setTimeout(() => Som.moeda(), i * 70);
  capReact('comemorando', 0.8);
}

// a moeda caindo (girando e brilhando)
function drawGoldCoin() {
  const c = goldCoin;
  if (!c) return;
  const s = OURO_TAMANHO;
  // brilho em volta
  const pulse = 0.5 + 0.5 * Math.sin(clock * 8);
  const g = ctx.createRadialGradient(c.x, c.y, s * 0.2, c.x, c.y, s * 0.95);
  g.addColorStop(0, 'rgba(255,220,90,' + (0.45 + pulse * 0.25) + ')');
  g.addColorStop(1, 'rgba(255,220,90,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(c.x, c.y, s * 0.95, 0, Math.PI * 2); ctx.fill();
  // moeda girando (achata e volta), sem ficar fina demais para dar para ler o símbolo
  const sx = 0.6 + 0.4 * Math.abs(Math.cos(c.spin * 3));
  ctx.save(); ctx.translate(c.x, c.y); ctx.scale(sx, 1);
  if (goldCoinImg.complete && goldCoinImg.naturalWidth) {
    ctx.drawImage(goldCoinImg, -s / 2, -s / 2, s, s);
  } else {
    drawCoin(0, 0, s / 2.2);
  }
  ctx.restore();
}

// tela dourada enquanto o modo ouro durar (desenhada por cima do cenário, por baixo da interface)
function drawGoldOverlay() {
  if (goldModeT <= 0 && goldFlash <= 0) return;
  ctx.save();
  if (goldModeT > 0) {
    // nos últimos 3 segundos o dourado pisca, avisando que vai acabar
    let k = 1;
    if (goldModeT < 3) k = 0.45 + 0.55 * Math.abs(Math.sin(goldModeT * 6));
    const pulse = 0.5 + 0.5 * Math.sin(clock * 3);
    ctx.globalAlpha = (0.16 + pulse * 0.05) * k;
    ctx.fillStyle = '#FFC93C';
    ctx.fillRect(0, 0, W, H);
    // bordas mais douradas
    const v = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.75);
    v.addColorStop(0, 'rgba(255,200,60,0)');
    v.addColorStop(1, 'rgba(255,190,40,' + (0.55 * k) + ')');
    ctx.globalAlpha = 1;
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, W, H);
  }
  if (goldFlash > 0) {   // clarão no começo
    ctx.globalAlpha = goldFlash / 0.6 * 0.55;
    ctx.fillStyle = '#FFF3B0';
    ctx.fillRect(0, 0, W, H);
  }
  ctx.restore();
}

// contador do modo ouro (abaixo do ouro, no canto esquerdo)
function drawGoldTimer() {
  if (goldModeT <= 0) return;
  const x = 6, y = hudOuroPos().y + 20, w = 112, h = 26;   // logo abaixo do ouro (game.js)
  ctx.save();
  ctx.fillStyle = 'rgba(42,26,16,0.75)';
  rrect(x, y, w, h, 13); ctx.fill();
  ctx.fillStyle = '#E0A82E';
  rrect(x + 3, y + 3, (w - 6) * (goldModeT / OURO_DURACAO), h - 6, 10); ctx.fill();
  ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 2.5;
  rrect(x, y, w, h, 13); ctx.stroke();
  ctx.restore();
  uiTxt('x' + OURO_MULT + '  ' + Math.ceil(goldModeT) + 's', x + w / 2, y + h / 2 + 1, 17, '#FFF6D8', '#2a1a10', FONTE_NUM, 4);
}
