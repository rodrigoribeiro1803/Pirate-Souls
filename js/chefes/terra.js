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
const GOLPE_ROUPAS = ['classico', 'explorador', 'almirante', 'fantasma', 'esqueleto', 'corsario', 'rei', 'labirinto', 'gladiador', 'olimpo', 'submundo', 'mares'];   // roupas com as 2 poses do golpe (capitao-golpe-1.png e -3.png, com a adaga; capitao-espada-1.png e -3.png, com a espada). ROUPA NOVA: pôr as 4 imagens e o id aqui (sem elas, o Jasper comemora no golpe)

// ---------- Estado ----------
let terraMix = 0;             // 0 = no navio, 1 = em terra
let terraDesvio = 0;          // quanto o Jasper fica para a esquerda do meio (desvio do chefe em CHEFES_NOVOS: Ares, com a Morgana do outro lado)
let terraTraco = null;        // último símbolo desenhado, centrado e com tamanho 1 (vira o corte)

function terraLuta() { return !!boss && !!CHEFES_NOVOS[boss.kind] && !!CHEFES_NOVOS[boss.kind].terra; }
let terraPulo = 0;            // salto do Jasper em terra (pulo do chefe em CHEFES_NOVOS), em px
function terraReset() { terraMix = 0; terraDesvio = terraPulo = 0; }
function terraTick(dt) {
  const alvo = terraLuta() && boss.phase !== 'out' ? 1 : 0;
  if (terraLuta()) { const n = CHEFES_NOVOS[boss.kind], d = n.desvio ? n.desvio(boss) : 0; terraPulo += ((n.pulo ? n.pulo(boss) : 0) - terraPulo) * Math.min(1, dt * 14); terraDesvio += terraMix ? (d - terraDesvio) * Math.min(1, dt * 13) : d - terraDesvio; }
  else terraPulo = 0;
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
  if (terraArma === 'espada' && espadaEquip !== 'classico') terraCarregaMao();
}
// espada elemental na mão: pose do golpe de mão vazia (capitao-mao-1/-3.png) + a imagem da espada da loja, montadas uma vez só
const GOLPE_MAO = {           // onde está a mão (px do quadro 418x277): [pose 1, pose 3] (scripts/espada_mao.py). ROUPA NOVA: pôr aqui
  classico: [[146.8, 95], [262.4, 182.7]], explorador: [[145.7, 92.4], [262.4, 183.2]], almirante: [[146.6, 97.7], [262, 183.7]], fantasma: [[141, 94], [266.3, 183.4]],
  esqueleto: [[144.7, 97.8], [261.7, 183.9]], corsario: [[147.3, 94.4], [265.2, 182.7]], rei: [[143.3, 99.9], [257.5, 184.5]], labirinto: [[134.2, 100.3], [256.1, 181.2]], gladiador: [[137.4, 107.2], [255, 185.7]], olimpo: [[135.4, 102.9], [256.2, 183.5]], submundo: [[135.4, 102.9], [256.2, 183.5]], mares: [[136.2, 108.8], [255.7, 186.0]]
};
const GOLPE_ESPADA_TAM = 150; // comprimento da espada no quadro (px)
const MAO_IMG = {}, GOLPE_PRONTO = {};   // roupa -> [pose 1, pose 3] sem espada; 'espada:roupa' -> as duas telas montadas
function terraCarregaMao() {
  const id = capitaoEquip;
  if (GOLPE_MAO[id] && !MAO_IMG[id]) MAO_IMG[id] = [1, 3].map(n => { const i = new Image(); i.src = 'assets/images/' + (CAPITAES[id].pasta || 'capitao/roupas/' + id + '/') + 'capitao-mao-' + n + '.png'; return i; });
}
function terraEspadaNaMao() {
  const roupa = capitaoAtual(), ch = espadaEquip + ':' + roupa;
  if (GOLPE_PRONTO[ch]) return GOLPE_PRONTO[ch];
  const M = MAO_IMG[roupa], esp = tavCatImgs['taverna/espada-' + espadaEquip + '.png'], ok = i => i && i.complete && i.naturalWidth;
  if (!M || !M.every(ok) || !ok(esp)) return null;
  return GOLPE_PRONTO[ch] = M.map((corpo, p) => {
    const c = document.createElement('canvas'), g = c.getContext('2d'), z = 2, k = GOLPE_ESPADA_TAM / esp.naturalWidth, m = GOLPE_MAO[roupa][p];
    c.width = 418 * z; c.height = 277 * z; g.scale(z, z); g.imageSmoothingQuality = 'high';
    const espada = corte => {                                      // o punho (29% do comprimento) cai na mão; corte = de onde a espada aparece
      const w = esp.naturalWidth, h = esp.naturalHeight, x0 = w * corte;
      g.save(); g.translate(m[0], m[1]); g.rotate((p ? 31 : -35) * Math.PI / 180); g.scale(k, k); g.drawImage(esp, x0, 0, w - x0, h, x0 - w * 0.29, -h / 2, w - x0, h); g.restore();
    };
    if (!p) espada(0);                                             // armando: a espada fica atrás do punho
    g.drawImage(corpo, 0, 0, 418, 277);
    if (p) espada(0.27);                                           // cortando: guarda e lâmina na frente
    return c;
  });
}
// imagem do golpe agora (u = 0 a 1): arma o braço (1) e corta em diagonal (3), sempre com a MESMA mão. null = a roupa ainda não tem
// (a pose 2 das folhas saiu com a adaga na outra mão: não é usada)
function terraPoseGolpe(u) {
  if (terraArma === 'espada' && espadaEquip !== 'classico') { const e = terraEspadaNaMao(); if (e) return e[u < GOLPE_VIRA ? 0 : 1]; }   // (ainda baixando: usa a espada comum)
  const q = GOLPE_IMG[terraArma + ':' + capitaoAtual()];
  return q && q.every(i => i.complete && i.naturalWidth) ? q[u < GOLPE_VIRA ? 0 : 1] : null;
}
// o corpo recua um pouco ao armar e avança no corte (px)
function terraAvanco(u) { return u < GOLPE_VIRA ? -5 * u / GOLPE_VIRA : 12 * (1 - (u - GOLPE_VIRA) / (1 - GOLPE_VIRA)); }
// de onde sai o corte: do arco que a lâmina faz na frente dele
// o chefe passou para trás do Jasper (tela deitada): ele se vira (olhaTras do chefe em CHEFES_NOVOS)
function terraVira() { const n = boss && CHEFES_NOVOS[boss.kind]; return !!(n && n.olhaTras && n.olhaTras(boss)); }
function terraMao() { return { x: CAP_X() + (terraVira() ? -70 : 70), y: shipMetrics().deckY - 78 }; }

// o golpe (cannonShoot do game.js chama no lugar do canhão)
function terraGolpe(targets) {
  const n = boss && CHEFES_NOVOS[boss.kind], quem = targets.map(t => n && n.parceiro && n.parceiro(t));   // golpe que outra pessoa dá (a Morgana, contra Ares)
  if (quem.some(q => !q)) capReact('golpe', CORTE_POSE);
  quem.forEach(q => q && q.golpe());
  sfx('lamina');
  targets.forEach((t, i) => {
    alvoMarca(t); t.combo = targets.length;
    balls.push({ target: t, t: -CORTE_ESPERA - i * 0.06, dur: CORTE_TEMPO, done: false, corte: terraTraco, m: quem[i] ? quem[i].mao : terraMao() });
  });
}

const TERRA_TRACO_RESERVA = [{ x: -0.5, y: 0.35 }, { x: -0.1, y: -0.1 }, { x: 0.5, y: -0.35 }];
function terraDesenhaCorte(b) {
  if (b.t < 0) return;
  const u = Math.min(1, b.t / b.dur), pts = b.corte || TERRA_TRACO_RESERVA;
  const E = ESPADAS[espadaEquip], enf = ESPADA_ENFEITE[espadaEquip];   // cor da espada equipada (espadas.js)
  ctx.save();
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let k = 3; k >= 0; k--) {                       // o corte e 3 rastros atrás dele
    const v = Math.max(0, u - k * 0.13), e = 1 - (1 - v) * (1 - v);
    const x = b.m.x + (b.target.x - b.m.x) * e, y = b.m.y + (b.target.y - b.m.y) * e, esc = CORTE_TAM * (0.35 + 0.65 * v);
    ctx.save(); ctx.translate(x, y);
    ctx.globalAlpha = k ? 0.16 * (4 - k) : 1;
    if (k && enf && espadaArte(espadaEquip)) {          // com arte, o rastro é uma sombra só da própria arte
      if (k === 1) espadaFaixa(espadaArte(espadaEquip), pts.map(p => ({ x: p.x * esc, y: p.y * esc })), 0.35, ARTE_ALT * 1.15);
      ctx.restore(); continue;
    }
    if (!k && enf) { const P = pts.map(p => ({ x: p.x * esc, y: p.y * esc })), A = espadaArte(espadaEquip); if (A) espadaFaixa(A, P, 1, ARTE_ALT * 1.15); else espadaRisca(E, enf, P, 1, ESPADA_PASSO[espadaEquip]); ctx.restore(); continue; }   // espada elemental
    if (!k || k === 1) espadaLamina(pts.map(p => ({ x: p.x * esc, y: p.y * esc })), k ? 0.35 : 1, LAMINA_LARG * 1.6);   // a lâmina de aço do Jasper e uma sombra dela
    ctx.restore();
  }
  ctx.restore();
}

// sombra no chão (Jasper, mascote e o chefe)
function terraSombra(x, y, w, alpha) {
  if (quedaTirando) return;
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
function terraFundo(im, fogo, t, entry, cor) {   // cor 'azul' = fogo frio (Portões do Submundo)
  const e = bossEase(entry), F = terraFundoRet(), k = 1 + (1 - e) * 0.12;
  ctx.save();
  if (entry < 1) ctx.globalAlpha *= Math.min(1, entry * 2.2);
  ctx.translate(W / 2, H / 2); ctx.scale(k, k); ctx.translate(-W / 2, -H / 2);
  ctx.drawImage(im, F.x, F.y, F.w, F.h);
  cenaPinta(im, F, t);                                             // cenario-vivo.js
  ctx.globalCompositeOperation = 'lighter';                         // luz das tochas tremendo
  for (let i = 0; i < fogo.length; i++) {
    const x = F.x + fogo[i].x * F.w, y = F.y + fogo[i].y * F.h, r = F.w * (0.24 + 0.02 * Math.sin(t * 9 + i * 2) + 0.015 * Math.sin(t * 23 + i));
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, cor ? 'rgba(80,215,235,0.30)' : 'rgba(255,170,60,0.34)'); g.addColorStop(1, cor ? 'rgba(30,140,190,0)' : 'rgba(255,120,30,0)');
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
    ctx.fillStyle = cor ? 'rgba(170,240,250,0.8)' : 'rgba(255,200,110,0.8)';                        // fagulhas subindo
    for (let j = 0; j < 4; j++) {
      const u = (t * 0.45 + j * 0.27 + i * 0.13) % 1;
      ctx.globalAlpha = (1 - u) * 0.8 * Math.min(1, entry); ctx.beginPath();
      ctx.arc(x + Math.sin(u * 7 + j * 2) * F.w * 0.025, y - u * F.h * 0.12, 1.7, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = Math.min(1, entry * 2.2);
  }
  ctx.restore();
}

// ---------- parry: símbolo no próprio chefe (minotauro.js, medusa.js) ----------
// anel que fecha em volta do símbolo: o tempo que resta (u = 0 a 1)
function chefeAnel(a, u) {
  a.u = u; a.visto = clock;   // (parry no último instante: impacto.js)
  if (a.t < 0.12) return;
  ctx.save(); ctx.globalAlpha = a.doomed ? 0.3 : 0.9; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(30,16,8,0.75)'; ctx.beginPath(); ctx.arc(a.x, a.y, 39, 0, 6.29); ctx.stroke();
  ctx.lineWidth = 3.4; ctx.strokeStyle = u < 0.6 ? '#FFD773' : '#FF5A3A'; ctx.beginPath(); ctx.arc(a.x, a.y, 39, -1.571, -1.571 + 6.283 * (1 - u)); ctx.stroke();
  ctx.restore();
}
function chefeAlvo(a) {
  const tam = 50 * easeBack(a.t / 0.25);
  if (tam < 2) return;
  ctx.save(); if (a.doomed) ctx.globalAlpha = 0.45;
  drawSymbolTile(a.sym, a.x, a.y, tam);
  ctx.restore();
}

// ---------- LIÇÃO DO CONTRA-ATAQUE ----------
// Uma vez só ('pirateParry'): no 1º ataque do chefe que tem licao(b), a luta para com o símbolo em destaque, a mãozinha do
// tutorial mostra o desenho e a luta só continua quando o jogador acerta.
let licao = null;                       // { alvo, t }
let licaoFeita = (() => { try { return localStorage.getItem('pirateParry') === '1'; } catch (e) { return true; } })();
function licaoCarrega() { if (!licaoFeita && !tutMaoImg.src) tutMaoImg.src = 'assets/images/interface/mao-tutorial.png'; }
function licaoTick(dt) {
  if (licao) { licao.t += dt; return true; }
  const n = !licaoFeita && boss && boss.phase === 'fight' && (CHEFES_NOVOS[boss.kind] || (boss.esp && { licao: especialLicao }));
  if (!n || !n.licao || !boss.alvo || boss.alvo.doomed || !n.licao(boss)) return false;
  licao = { alvo: boss.alvo, t: 0 }; sfx('tutorialDica');
  return true;
}
function licaoAcerta(sym) {
  if (sym !== licao.alvo.sym) { sfx('erro'); return false; }
  licao = null; licaoFeita = true; sfx('toque');
  try { localStorage.setItem('pirateParry', '1'); } catch (e) { }
  return true;
}
function licaoDesenha() {
  if (!licao || paused || over) return;
  const a = licao.alvo, some = Math.min(1, licao.t * 3), lado = terraLado();
  ctx.save(); ctx.globalAlpha = some;
  // escurece tudo, menos em volta do símbolo do chefe
  const g = ctx.createRadialGradient(a.x, a.y, 50, a.x, a.y, 130);
  g.addColorStop(0, 'rgba(8,10,18,0)'); g.addColorStop(1, 'rgba(8,10,18,0.72)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const r = 48 + 5 * Math.sin(licao.t * 5);
  ctx.strokeStyle = '#FFE9A8'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(a.x, a.y, r, 0, 6.29); ctx.stroke();
  chefeAnel(a, 0.25 + 0.1 * Math.sin(licao.t * 2)); chefeAlvo(a);
  // pergaminho com o texto: em pé, em cima; deitado, do lado do Jasper
  const pw = lado ? Math.min(W * 0.46, 400) : Math.min(W - 32, 420), px = lado ? 16 : (W - pw) / 2, fs = lado ? 15 : Math.min(17, W * 0.044);
  ctx.font = fs + 'px ' + FONTE_LIVRO;
  const L = livroLinhas('Os chefes deste oceano atacam com um símbolo. Desenhe-o antes que o anel se feche e devolva o golpe. Se falhar, você perde uma vida.', pw - 36), ph = 46 + L.length * fs * 1.28 + 14;
  const py = lado || 118 + ph < a.y - 58 ? 118 : a.y + 62;   // tela baixa: o pergaminho vai para baixo do símbolo
  ctx.fillStyle = 'rgba(10,6,2,0.5)'; rrect(px + 2, py + 6, pw, ph, 14); ctx.fill();
  const p = ctx.createLinearGradient(0, py, 0, py + ph); p.addColorStop(0, '#F6E8C2'); p.addColorStop(1, '#DCC08A');
  ctx.fillStyle = p; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 4; rrect(px, py, pw, ph, 14); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#8a5a2a'; ctx.lineWidth = 1.6; rrect(px + 6, py + 6, pw - 12, ph - 12, 10); ctx.stroke();
  uiTxt('Contra-ataque!', px + pw / 2, py + 27, 25, '#6a1a0e', '#F4E6BC', FONTE_TXT, 3);
  ctx.font = fs + 'px ' + FONTE_LIVRO; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillStyle = '#3a2410';
  L.forEach((l, i) => ctx.fillText(l, px + pw / 2, py + 46 + i * fs * 1.28));
  // a mãozinha (fica apagada enquanto o jogador desenha)
  ctx.globalAlpha = some * (drawing ? 0.3 : 1);
  const y0 = lado ? py + ph : Math.max(py + ph, a.y + 70), y1 = H - (lado ? 24 : 70), box = Math.min(lado ? 130 : 190, (y1 - y0) * 0.72);
  tutMaoDesenha(a.sym, lado ? px + pw / 2 : W / 2, (y0 + y1) / 2, box, licao.t);
  ctx.globalAlpha = 1; if (drawing) espadaTraco(current, 1);   // o traço do jogador por cima do escuro
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.restore();
}
const LICAO_TR = {
  en: ['Counterattack!', 'The bosses of this ocean attack with a symbol. Draw it before the ring closes and turn the blow back on them. If you fail, you lose a life.'],
  es: ['¡Contraataque!', 'Los jefes de este océano atacan con un símbolo. Dibújalo antes de que el anillo se cierre y devuelve el golpe. Si fallas, pierdes una vida.'],
  it: ['Contrattacco!', "I boss di questo oceano attaccano con un simbolo. Disegnalo prima che l'anello si chiuda e restituisci il colpo. Se sbagli, perdi una vita."],
  fr: ['Contre-attaque !', "Les boss de cet océan attaquent avec un symbole. Trace-le avant que l'anneau ne se ferme et renvoie le coup. Si tu échoues, tu perds une vie."],
  ja: ['カウンター！', 'この海のボスは記号で攻撃してくる。輪が閉じる前に同じ記号を描いて、攻撃をはね返せ。失敗するとライフを一つ失う。']
};
for (const l in LICAO_TR) if (typeof TRADUCOES !== 'undefined' && TRADUCOES[l]) { TRADUCOES[l]['Contra-ataque!'] = LICAO_TR[l][0]; TRADUCOES[l]['Os chefes deste oceano atacam com um símbolo. Desenhe-o antes que o anel se feche e devolva o golpe. Se falhar, você perde uma vida.'] = LICAO_TR[l][1]; }
