// ======================================================
//  LUTA EM TERRA (Capítulo 2)
//  Nos barris Jasper está no navio, como sempre. Quando o chefe da ilha é de terra (terra: true em CHEFES_NOVOS),
//  ele DESEMBARCA: navio, ondas, canhão e baú saem de cena e ele luta a pé, no chão do cenário.
//  Sem canhão, o ataque é a LÂMINA: o traço que o jogador desenhou vira um corte de luz que voa até o alvo.
//  Vencido o chefe, o navio volta.
//  (carregue DEPOIS do chefes.js e ANTES do game.js)
// ======================================================

// ---------- Ajustes ----------
const TERRA_TROCA = 1.1;      // segundos da troca navio <-> terra
const CORTE_TEMPO = 0.26;     // tempo do corte no ar (s)
const CORTE_TAM = 78;         // tamanho do corte quando chega no alvo (px)
const CORTE_ESPERA = 0.08;    // o corte só sai quando o braço estica (s)
const GOLPE_VIRA = 0.24;      // fração do golpe em que o braço desce
const CORTE_POSE = 0.42;      // quanto tempo dura a pose do golpe (s)
const GOLPE_ARMA = { adaga: 'capitao-golpe-', espada: 'capitao-espada-' };   // arma do Jasper em terra: adaga da rosa contra a Medusa; espada do Minotauro em diante (campo arma do chefe em CHEFES_NOVOS)
const GOLPE_ROUPAS = ['classico', 'explorador', 'almirante', 'fantasma', 'esqueleto', 'corsario', 'rei'];   // roupas com as 2 poses do golpe (capitao-golpe-1.png e -3.png, com a adaga; capitao-espada-1.png e -3.png, com a espada). ROUPA NOVA: pôr as 4 imagens e o id aqui (sem elas, o Jasper comemora no golpe)

// ---------- Estado ----------
let terraMix = 0;             // 0 = no navio, 1 = em terra
let terraTraco = null;        // último símbolo desenhado, centrado e com tamanho 1 (vira o corte)

function terraLuta() { return !!boss && !!CHEFES_NOVOS[boss.kind] && !!CHEFES_NOVOS[boss.kind].terra; }
function terraReset() { terraMix = 0; }
function terraTick(dt) {
  const alvo = terraLuta() && boss.phase !== 'out' ? 1 : 0;
  terraMix += Math.sign(alvo - terraMix) * Math.min(Math.abs(alvo - terraMix), dt / TERRA_TROCA);
}
const terraSuave = () => terraMix * terraMix * (3 - 2 * terraMix);
const emTerra = () => terraMix > 0.5;
// tela deitada: o Jasper vai para a esquerda e o chefe para a direita, um de frente para o outro (em pé fica no meio)
const terraLado = () => W > H * 1.2 ? Math.min(W * 0.2, 190) : 0;

// guarda o formato do traço do jogador (game.js chama ao soltar o dedo)
function terraGuardaTraco(pts) {
  if (!pts || pts.length < 4) return;
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const p of pts) { x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y); }
  const t = Math.max(x1 - x0, y1 - y0, 1), passo = Math.max(1, Math.floor(pts.length / 26)), out = [];
  for (let i = 0; i < pts.length; i += passo) out.push({ x: (pts[i].x - (x0 + x1) / 2) / t, y: (pts[i].y - (y0 + y1) / 2) / t });
  terraTraco = out;
}

// poses do golpe: só baixam quando a ilha tem chefe de terra, e só as da roupa vestida (e a clássica, de reserva)
const GOLPE_IMG = {};         // 'arma:roupa' -> [pose 1, pose 3]
let terraArma = 'adaga';
function terraCarrega(arma) {
  terraArma = arma || 'adaga';
  for (const id of GOLPE_ROUPAS) if ((id === capitaoEquip || id === 'classico') && !GOLPE_IMG[terraArma + ':' + id]) GOLPE_IMG[terraArma + ':' + id] = [1, 3].map(n => { const i = new Image(); i.src = 'assets/images/' + (CAPITAES[id].pasta || 'capitao/roupas/' + id + '/') + GOLPE_ARMA[terraArma] + n + '.png'; return i; });
}
// imagem do golpe agora (u = 0 a 1): arma o braço (1) e corta em diagonal (3), sempre com a MESMA mão. null = a roupa ainda não tem
// (a pose 2 das folhas saiu com a adaga na outra mão: não é usada)
function terraPoseGolpe(u) {
  const q = GOLPE_IMG[terraArma + ':' + capitaoAtual()];
  return q && q.every(i => i.complete && i.naturalWidth) ? q[u < GOLPE_VIRA ? 0 : 1] : null;
}
// o corpo recua um pouco ao armar e avança no corte (px)
function terraAvanco(u) { return u < GOLPE_VIRA ? -5 * u / GOLPE_VIRA : 12 * (1 - (u - GOLPE_VIRA) / (1 - GOLPE_VIRA)); }
// de onde sai o corte: do arco que a lâmina faz na frente dele
function terraMao() { return { x: CAP_X() + 70, y: shipMetrics().deckY - 78 }; }

// o golpe (cannonShoot do game.js chama no lugar do canhão)
function terraGolpe(targets) {
  capReact('golpe', CORTE_POSE);
  sfx('lamina');
  targets.forEach((t, i) => {
    alvoMarca(t); t.combo = targets.length;
    balls.push({ target: t, t: -CORTE_ESPERA - i * 0.06, dur: CORTE_TEMPO, done: false, corte: terraTraco, m: terraMao() });
  });
}

function terraCaminho(pts, esc) {
  ctx.beginPath();
  pts.forEach((p, i) => { if (i) ctx.lineTo(p.x * esc, p.y * esc); else ctx.moveTo(p.x * esc, p.y * esc); });
}
const TERRA_TRACO_RESERVA = [{ x: -0.5, y: 0.35 }, { x: -0.1, y: -0.1 }, { x: 0.5, y: -0.35 }];
function terraDesenhaCorte(b) {
  if (b.t < 0) return;
  const u = Math.min(1, b.t / b.dur), pts = b.corte || TERRA_TRACO_RESERVA;
  ctx.save();
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let k = 3; k >= 0; k--) {                       // o corte e 3 rastros atrás dele
    const v = Math.max(0, u - k * 0.13), e = 1 - (1 - v) * (1 - v);
    const x = b.m.x + (b.target.x - b.m.x) * e, y = b.m.y + (b.target.y - b.m.y) * e, esc = CORTE_TAM * (0.35 + 0.65 * v);
    ctx.save(); ctx.translate(x, y);
    ctx.globalAlpha = k ? 0.16 * (4 - k) : 1;
    terraCaminho(pts, esc);
    ctx.strokeStyle = 'rgba(255,190,70,0.45)'; ctx.lineWidth = 15; ctx.stroke();
    ctx.strokeStyle = '#FFD773'; ctx.lineWidth = 7; ctx.stroke();
    if (!k) { ctx.strokeStyle = '#FFFDF0'; ctx.lineWidth = 3; ctx.stroke(); }
    ctx.restore();
  }
  ctx.restore();
}

// sombra no chão (Jasper, mascote e o chefe)
function terraSombra(x, y, w, alpha) {
  ctx.save(); ctx.globalAlpha *= alpha; ctx.fillStyle = 'rgba(4,8,16,0.5)';
  ctx.beginPath(); ctx.ellipse(x, y, w, w * 0.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}

// ---------- cenário das lutas em terra ----------
// onde a arte do fundo (941x1672) cai na tela: preenche a tela toda, centrada
function terraFundoRet() {
  const iw = 941, ih = 1672, s = Math.max(W / iw, H / ih);
  return { x: (W - iw * s) / 2, y: (H - ih * s) / 2, w: iw * s, h: ih * s };
}
// fundo com as duas tochas acesas (fogo = posição delas na arte, em fração)
function terraFundo(im, fogo, t, entry) {
  const e = bossEase(entry), F = terraFundoRet(), k = 1 + (1 - e) * 0.12;
  ctx.save();
  if (entry < 1) ctx.globalAlpha *= Math.min(1, entry * 2.2);
  ctx.translate(W / 2, H / 2); ctx.scale(k, k); ctx.translate(-W / 2, -H / 2);
  ctx.drawImage(im, F.x, F.y, F.w, F.h);
  ctx.globalCompositeOperation = 'lighter';                         // luz das tochas tremendo
  for (let i = 0; i < 2; i++) {
    const x = F.x + fogo[i].x * F.w, y = F.y + fogo[i].y * F.h, r = F.w * (0.24 + 0.02 * Math.sin(t * 9 + i * 2) + 0.015 * Math.sin(t * 23 + i));
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(255,170,60,0.34)'); g.addColorStop(1, 'rgba(255,120,30,0)');
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
    ctx.fillStyle = 'rgba(255,200,110,0.8)';                        // fagulhas subindo
    for (let j = 0; j < 4; j++) {
      const u = (t * 0.45 + j * 0.27 + i * 0.13) % 1;
      ctx.globalAlpha = (1 - u) * 0.8 * Math.min(1, entry); ctx.beginPath();
      ctx.arc(x + Math.sin(u * 7 + j * 2) * F.w * 0.025, y - u * F.h * 0.12, 1.7, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = Math.min(1, entry * 2.2);
  }
  ctx.restore();
}
