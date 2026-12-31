// ============================================================
// NAVIO VIVO: a onda da frente, o canhão e o mascote do convés (carregue DEPOIS do game.js)
// Tudo usa a arte aprovada: aqui ela só se dobra, estica e se move. barco/canhao-pecas.png = o clarão, a fumaça e as gotas
// recortados dos próprios quadros do canhão e das ondas (scripts/canhao_pecas.py).
// ============================================================
const PECAS = new Image(); PECAS.src = 'assets/images/barco/canhao-pecas.png';
const PECA = { clarao: [0, 0, 272, 216], coluna: [276, 0, 201, 287], bola: [481, 0, 63, 62], gotas: [[548, 0, 46, 52], [598, 0, 46, 47], [648, 0, 47, 32]] };
function pecaPinta(p, x, y, w, ax, ay) {   // ax, ay = ponto da peça que fica em x, y (0 a 1)
  const h = w * p[3] / p[2]; ctx.drawImage(PECAS, p[0], p[1], p[2], p[3], x - w * ax, y - h * ay, w, h);
}

// ---------- a onda ----------
// Cada faixa é desenhada em fatias inclinadas que se encostam: a crista sobe, desce, avança e recua como água de verdade,
// e o balanço corre pela faixa. onda = distância entre dois balanços (px); vai = para que lado e com que pressa; alto/largo = tamanho (px)
const MAR_VIDA = [{ onda: 210, vai: 1.5, alto: 5, largo: 7, fase: 0 }, { onda: 175, vai: -1.9, alto: 5.5, largo: 8, fase: 2.1 }, { onda: 240, vai: 2.2, alto: 6.5, largo: 9, fase: 4.4 }];
const MAR_FATIA = 44;   // (a fatia é inclinada até a próxima: larga assim ainda não se vê emenda)
function marBalanco(V, x) {
  const a = x / V.onda * Math.PI * 2 - clock * V.vai + V.fase;
  return [x + V.largo * Math.sin(a), V.alto * Math.sin(a + 1.35) + V.alto * 0.35 * Math.sin(a * 2.3 + clock * 0.7)];
}
// um pedaço da faixa: x, y = canto; tw, th = tamanho; esp = espelhado
function marPedaco(n, im, x, y, tw, th, esp) {
  const V = MAR_VIDA[n], iw = im.naturalWidth, ih = im.naturalHeight, q = Math.ceil(tw / MAR_FATIA), d = tw / q;
  const cresce = 1 + 0.045 * Math.sin(clock * 1.1 + V.fase * 1.7);
  let a = null; const M = ctx.getTransform();   // (voltar à posição direto é bem mais leve que guardar e devolver tudo a cada fatia)
  for (let i = Math.max(0, Math.floor((-30 - x) / d)); i < q; i++) {
    const x0 = x + i * d; if (x0 > W + 30) break;
    const p = a || marBalanco(V, x0), b = marBalanco(V, x0 + d); a = b;
    const sx = iw * i / q, sw = Math.min(iw / q + 4, iw - sx), dw = d * sw / (iw / q) + (i === q - 1 ? 1 : 0);   // cada fatia passa um pouco por baixo da seguinte: sem risquinho na emenda
    const s = esp ? -1 : 1;
    poeM(ctx, M, s * (b[0] - p[0]) / d, s * (b[1] - p[1]) / d, 0, cresce, p[0], y + p[1] - th * (cresce - 1) * 0.5);   // (leve.js)
    if (esp) { ctx.drawImage(im, iw - sx - sw, 0, sw, ih, -dw, 0, dw, th); }
    else ctx.drawImage(im, sx, 0, sw, ih, 0, 0, dw, th);
  }
  ctx.setTransform(M);
}
// gotas que pulam das cristas (e um borrifo maior quando o navio leva uma pancada)
let marGotas = [], marProx = 0.5, marUlt = null, marPancada = 0;
function marBorrifo(x, n, forca) {
  for (let i = 0; i < n && marGotas.length < 26; i++) marGotas.push({ x: x + (Math.random() - 0.5) * 26, y: H - MAR_ALTURA + 10, vx: (Math.random() - 0.5) * 70 * forca, vy: -(75 + Math.random() * 75) * forca, g: Math.floor(Math.random() * 3), s: 6 + Math.random() * 5, t: 0 });
}
function marGotasDesenha(seca) {
  const dt = marUlt === null ? 0 : Math.min(0.05, Math.max(0, clock - marUlt)); marUlt = clock;
  if (seca > 0) { marGotas = []; return; }
  marProx -= dt;
  if (marProx <= 0) { marProx = 0.45 + Math.random() * 0.8; marBorrifo(Math.random() * W, 2 + Math.floor(Math.random() * 3), 1); }
  if (shake > 0.25 && marPancada <= 0) { marPancada = 0.6; marBorrifo(W * 0.3, 6, 1.35); marBorrifo(W * 0.72, 6, 1.35); }
  marPancada -= dt;
  if (!ok(PECAS)) return;
  for (const g of marGotas) {
    g.t += dt; g.vy += 330 * dt; g.x += g.vx * dt; g.y += g.vy * dt;
    ctx.save(); ctx.translate(g.x, g.y); ctx.rotate(Math.atan2(g.vy, g.vx) + Math.PI * 0.75);   // a ponta da gota fica para trás
    pecaPinta(PECA.gotas[g.g], 0, 0, g.s * Math.min(1, 0.4 + g.t * 5), 0.5, 0.5); ctx.restore();
  }
  marGotas = marGotas.filter(g => g.y < H - MAR_ALTURA + 26);
}

// ---------- o canhão ----------
// pavio: a chama corre pela corda e o cano incha de baixo para cima; tiro: o cano estica, treme e volta, com clarão e fumaça.
const PAVIO_CAM = [[290, 520], [283, 494], [268, 464], [244, 456]];   // caminho da corda, na arte do canhão (px)
let canhaoTiroEm = -9, canhaoGiro = 0, canhaoFumo = [];
function canhaoDispara() {                                             // chamado na hora do tiro (game.js)
  canhaoTiroEm = clock; canhaoGiro = (Math.random() - 0.5) * 0.5;
  const l = Math.random() < 0.5 ? -1 : 1;
  canhaoFumo.push({ em: clock, tipo: 'coluna', vx: l * 5, l: l, dura: 0.95 }, { em: clock, tipo: 'bola', vx: -l * 34, l: l, dura: 0.7 }, { em: clock + 0.05, tipo: 'bola', vx: l * 27, l: -l, dura: 0.8 });
  if (canhaoFumo.length > 9) canhaoFumo.splice(0, canhaoFumo.length - 9);
}
function canhaoCorpo(r, lit, t) {                                      // lit = 0 a 1 enquanto o pavio queima (-1 = não); t = segundos desde o tiro
  const im = canhaoQ[1], M = CANHAO_Q_META, k = r.w / M.w, topo = 262, eixo = 560, base = 688;
  if (lit < 0 && t > 0.7) { ctx.drawImage(im, r.x, r.y, r.w, r.h); return; }
  const mola = lit >= 0 ? 0 : Math.exp(-t * 7.5) * Math.cos(t * 30), l = Math.max(0, lit);
  const cano = 1 - 0.13 * l + 0.24 * mola, carro = 1 + 0.03 * l - 0.13 * mola, cx = r.x + M.mx * r.w + (lit >= 0 ? Math.sin(clock * 95) * 0.9 * l : 0);
  const chao = r.y + r.h, N = 24, fat = (base - topo) / N;
  let y1 = chao;
  for (let i = N - 1; i >= 0; i--) {                                    // fatias deitadas, do chão até a boca
    const sy = topo + i * fat, m = sy + fat / 2, v = (eixo - m) / (eixo - 271);   // v: 0 no carrinho, 1 na boca
    const alt = fat * k * (v > 0 ? cano : carro), y0 = y1 - alt;
    let larg = v > 0 ? 1 - 0.10 * mola + 0.04 * l : 1 + 0.07 * mola;
    if (lit >= 0) larg += 0.26 * l * Math.exp(-Math.pow((v - (-0.15 + 1.1 * lit)) / 0.2, 2));          // o caroço subindo pelo cano
    else larg += 0.26 * Math.exp(-t * 15) * Math.exp(-Math.pow((v - 1) / 0.22, 2));                    // a boca abre no tiro
    ctx.drawImage(im, 0, sy, M.w, Math.min(fat + 1, base - sy), cx - M.mx * r.w * larg, y0, r.w * larg, alt * Math.min(fat + 1, base - sy) / fat + 0.3);
    y1 = y0;
  }
  r.boca = y1 + (M.my * M.h - topo) * k;                                // onde a boca está agora
}
let canhaoBrilhoCv = null;
function canhaoBrilho(r) {                                             // de vez em quando a luz corre pelo metal
  const u = (clock % 6.5) / 0.9; if (u >= 1) return;
  const e = 2, w = Math.ceil(r.w * e), h = Math.ceil(r.h * e);
  const c = canhaoBrilhoCv || (canhaoBrilhoCv = document.createElement('canvas')); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  const q = c.getContext('2d'), y = h * (1.05 - 0.8 * u);
  q.globalCompositeOperation = 'copy'; q.drawImage(canhaoQ[1], 0, 0, w, h); q.globalCompositeOperation = 'source-in';
  const g = q.createLinearGradient(0, y - h * 0.07, w * 0.35, y + h * 0.07); g.addColorStop(0, 'rgba(255,244,210,0)'); g.addColorStop(0.5, 'rgba(255,244,210,0.55)'); g.addColorStop(1, 'rgba(255,244,210,0)');
  q.fillStyle = g; q.fillRect(0, 0, w, h); ctx.drawImage(c, r.x, r.y, r.w, r.h);
}
function canhaoDesenha(r) {
  const lit = cannonT > CANNON_FIRE ? 1 - (cannonT - CANNON_FIRE) / CANNON_LIT : -1, t = Math.max(0, clock - canhaoTiroEm), M = CANHAO_Q_META, k = r.w / M.w;
  const rola = Math.sin(clock * 1.2 + 0.7) * 1.3 * (1 - terraSuave());  // as rodas cedem um pouco com o balanço do navio
  r.x += rola; r.boca = r.y + r.h * M.my;
  canhaoCorpo(r, lit, t);
  if (lit < 0 && t > 0.7) canhaoBrilho(r);
  const x = r.x + r.w * M.mx, y = r.boca;
  if (t < 0.9 && lit < 0) {                                             // boca quente
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const R = 13 + 60 * Math.exp(-t * 16), a = 0.6 * Math.exp(-t * 4.5), g = ctx.createRadialGradient(x, y, 0, x, y, R);
    g.addColorStop(0, 'rgba(255,170,60,' + a.toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,90,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
  if (!ok(PECAS)) return;
  if (lit >= 0) {                                                       // a chama corre pelo pavio
    const p = Math.min(0.999, lit) * 3, i = Math.floor(p), f = p - i, A = PAVIO_CAM[i], B = PAVIO_CAM[i + 1], n = Math.floor(clock * 30);
    const fx = r.x + (A[0] + (B[0] - A[0]) * f) * k, fy = r.y + (A[1] + (B[1] - A[1]) * f) * k;
    ctx.save(); ctx.translate(fx, fy); ctx.rotate(n * 2.4); pecaPinta(PECA.clarao, 0, 0, 25 + n % 3 * 5, 0.53, 0.62); ctx.restore();
  }
  for (const s of canhaoFumo) {                                         // fumaça: nasce pequena na boca, cresce, sobe e se desfaz
    const u = (clock - s.em) / s.dura; if (u < 0 || u >= 1) continue;
    const e = 1 - (1 - u) * (1 - u), col = s.tipo === 'coluna';
    ctx.save(); ctx.globalAlpha = u < 0.35 ? 0.95 : 0.95 * (1 - (u - 0.35) / 0.65);
    ctx.translate(x + s.vx * e, y - (col ? 2 + 26 * e : 12 + 44 * e)); ctx.rotate((col ? 0.1 : 0.8) * s.l * e); ctx.scale(s.l * (col ? 0.8 + 0.2 * Math.sin(u * 7) : 1), 1);
    if (col) pecaPinta(PECA.coluna, 0, 0, 14 + 36 * e, 0.36, 1); else pecaPinta(PECA.bola, 0, 0, 7 + 14 * e, 0.5, 0.5);
    ctx.restore();
  }
  if (canhaoFumo.length && clock - canhaoFumo[0].em > 1.2) canhaoFumo.shift();
  if (lit < 0 && t < 0.17) {                                            // clarão por cima de tudo
    const u = t / 0.17, e = 1 - Math.pow(1 - Math.min(1, u * 2.2), 3);
    ctx.save(); ctx.globalAlpha = u < 0.55 ? 1 : 1 - (u - 0.55) / 0.45; ctx.translate(x, y + 2); ctx.rotate(canhaoGiro * 0.5); ctx.scale(canhaoGiro > 0 ? 1 : -1, 1);
    pecaPinta(PECA.clarao, 0, 0, 34 + 42 * e, 0.53, 0.96); ctx.restore();
  }
}
function balaRastro(b, u) {                                             // novelinhos de fumaça atrás da bola
  if (!ok(PECAS)) return;
  for (let i = 3; i >= 1; i--) {
    const v = u - i * 0.085; if (v <= 0) continue;
    const p = ballPos(b, v); ctx.save(); ctx.globalAlpha = 0.62 - i * 0.15; pecaPinta(PECA.bola, p.x, p.y, 9 + i * 3.2, 0.5, 0.5); ctx.restore();
  }
}

// ---------- o mascote ----------
// parado: folha viva (respira, pisca, mexe o rabo). De vez em quando vira para o outro lado. Na graça e no susto: abaixa, pula (ave bate as asas) e pousa.
const PET_AVES = ['gaivota', 'papagaio', 'tucano', 'arara', 'coruja'], PET_GRACA = 0.95, PET_PREP = 0.13, PET_POUSO = 0.2;
const pet = { prep: 0, pouso: 0, lado: 1, vira: 1, prox: 7, som: false, raio: null, surp: '', chefe: false, reage: 0, tipo: '', treme: 0 };
// o que acontece em volta mexe com o bicho: trovão e explosão assustam, baleia e golfinhos animam, navio fantasma e chefe chegando dão medo.
const PET_MEDROSOS = ['gato', 'rato', 'macaco'];
function mascoteSente(dt) {
  const P = pet, R = (climaVale() ? clima.raio : chegadaAtiva() ? chegadaRaio.r : null), quer = (tipo, em) => { P.tipo = tipo; P.reage = em; };
  if (R && R !== P.raio) quer('susto', 0.75); P.raio = R;                                   // junto com o trovão, um pouco depois do clarão
  const s = climaVale() ? surp.n : ''; if (s && s !== P.surp) quer(s === 'fantasma' ? 'medo' : 'festa', s === 'fantasma' ? 5 : 1.1); P.surp = s;
  const c = !!boss || bossPending; if (c && !P.chefe) quer('medo', 0.4); P.chefe = c;
  P.treme = Math.max(0, P.treme - dt);
  if (P.reage > 0 && (P.reage -= dt) <= 0 && !over) return P.tipo;
  return '';
}
function mascoteVida(dt, M, id) {                                       // devolve { pose, y, sx, sy }
  const grita = () => { if (state === 'play' && !paused) sfx(M.som); };   // (assets/audio/sfx/<som>.mp3)
  const antes = gaivotaAsas; gaivotaAsas = Math.max(0, gaivotaAsas - dt); if (antes > 0 && gaivotaAsas <= 0) pet.pouso = PET_POUSO;
  pet.pouso = Math.max(0, pet.pouso - dt); gaivotaProx -= dt;
  if (gaivotaProx <= 0 && gaivotaAsas <= 0) { pet.prep = PET_PREP; gaivotaProx = (5 + Math.random() * 6) * ((id === 'coruja') === (marHora.agora === 'noite' && climaVale()) ? 0.9 : 1.7); pet.som = Math.random() < 0.5; }   // grita em metade das vezes (para não cansar)
  if (pet.prep > 0) { pet.prep -= dt; if (pet.prep <= 0) { gaivotaAsas = PET_GRACA; if (pet.som) grita(); } }
  if (capPose === 'dano' && capT > 0.5 && gaivotaAsas <= 0) { gaivotaAsas = PET_GRACA * 0.8; pet.prep = 0; pet.prox = 6; pet.lado = 1; grita(); }   // susto junto com o capitão
  const sente = mascoteSente(dt);
  if (sente === 'susto' && gaivotaAsas <= 0) { gaivotaAsas = PET_GRACA * 0.8; pet.prep = 0; pet.prox = 5; if (PET_MEDROSOS.includes(id)) pet.treme = 1.6; if (Math.random() < 0.5) grita(); }
  if (sente === 'festa' && gaivotaAsas <= 0) { pet.prep = PET_PREP; pet.som = true; pet.lado = 1; pet.prox = 6; gaivotaProx = 1.6; }                 // olha para o mar e comemora duas vezes
  if (sente === 'medo') { pet.treme = 1.9; pet.lado = -1; pet.prox = 2.2; }                                                                      // encolhe, treme e vira o rosto
  if (capPose === 'vence' && gaivotaAsas <= 0 && pet.pouso <= 0 && pet.prep <= 0) { pet.prep = PET_PREP; pet.som = false; }               // festeja a vitória
  pet.prox -= dt;
  if (pet.prox <= 0 && gaivotaAsas <= 0) { pet.lado = -pet.lado; pet.prox = pet.lado < 0 ? 1.8 + Math.random() * 1.4 : 7 + Math.random() * 6; }
  pet.vira += Math.sign(pet.lado - pet.vira) * Math.min(Math.abs(pet.lado - pet.vira), dt * 11);
  const u = gaivotaAsas > 0 ? 1 - gaivotaAsas / PET_GRACA : -1, ave = PET_AVES.includes(id);
  let y = 0, sy = 1;
  if (u >= 0) { y = ave ? -13 * Math.sin(Math.PI * u) : -8 * Math.abs(Math.sin(Math.PI * 2 * u)); sy = 1 + 0.05 * Math.cos(Math.PI * 2 * u); }
  else if (pet.prep > 0) sy = 1 - 0.14 * (1 - pet.prep / PET_PREP);
  else if (pet.pouso > 0) sy = 1 - 0.13 * Math.sin(Math.PI * (1 - pet.pouso / PET_POUSO));
  const medo = Math.min(1, pet.treme * 2, 1); if (medo > 0 && u < 0) sy *= 1 - 0.1 * medo;
  y -= 4 * (1 - pet.vira * pet.vira);                                   // pulinho ao virar
  const vx = Math.abs(pet.vira) < 0.18 ? 0.18 * (Math.sign(pet.vira) || 1) : pet.vira;
  return { pose: u >= 0 ? 2 : 1, x: medo * Math.sin(clock * 58) * 0.9, y: y, sx: vx * (2 - sy), sy: sy };
}
