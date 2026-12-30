// ======================================================
//  HADES (Capítulo 2, Reino dos Mortos) — luta em terra (terra.js): O NOME NO LIVRO
//  - ele abre o livro e mostra o nome do Jasper: 2 símbolos, que saem da página um a um e ficam um instante à vista
//  - o livro se fecha, os símbolos somem e o bidente sobe: é preciso desenhar todos DE MEMÓRIA, na ordem, antes que o anel se feche
//  - escreveu o nome inteiro: a página é arrancada. SÓ isso tira vida dele, e as páginas caindo derrubam barris
//  - não deu tempo: Hades avança com o bidente e o Jasper perde 1 vida; depois mostra um nome novo
//  - FASE 2 (depois da 3ª página): 3 símbolos, e cada nome solta um barril
//  Artes: assets/images/chefes/hades/ (poses na mesma escala, presas pelo meio dos pés; pagina.png = a página arrancada) — scripts/hades_jogo.py
//  (carregue DEPOIS do zeus.js, que tem a luz, e ANTES do game.js)
// ======================================================

// ---------- Ajustes ----------
const HAD_HP = 28;                     // vida
const HAD_GOLPE = 4;                   // quanto tira cada página arrancada (7 vencem)
const HAD_NOME = [2, 3];               // símbolos do nome (fase 1, fase 2)
const HAD_FASE2 = 0.58;                // fração da vida em que começa a fase 2 (depois da 3ª página)
const HAD_DESCANSO = [0.8, 0.5];       // segundos entre um nome e outro
const HAD_PASSO = [0.42, 0.34];        // de quanto em quanto tempo sai um símbolo da página
const HAD_MOSTRA = [1.0, 0.9];         // segundos com o nome inteiro à vista
const HAD_FECHA = 0.4;                 // o livro se fecha e os símbolos voltam para ele
const HAD_TEMPO = [4.2, 4.8];          // segundos para escrever o nome
const HAD_BOTE = 0.2;                  // a investida até o Jasper
const HAD_BARRIS = [3, 4];             // barris que caem com a página
const HAD_ALTURA = 245;                // do pé à ponta da coroa (o Jasper tem 175)
const HAD_PE_Y = 0.69;                 // onde ele pisa (fração da altura da arte do fundo)
const HAD_FOGO = [{ x: 0.158, y: 0.462 }, { x: 0.842, y: 0.462 }];   // candelabros na arte do fundo
// cada pose: altura em px na arte e meio dos pés (x)
const HAD_POSES = { parado: { h: 640, px: 0.541 }, livro: { h: 640, px: 0.521 }, arma: { h: 654, px: 0.503 }, golpe: { h: 537, px: 0.582 }, dano: { h: 620, px: 0.456 } };
const HAD_PAGINA = { x: 0.71, y: 0.48 };   // as páginas abertas (pose livro)
const HAD_LIVRO = { x: 0.60, y: 0.42 };    // o livro na mão (pose dano)
const HAD_PONTA = { x: 0.04, y: 0.86 };    // ponta do bidente (pose golpe)

// ---------- Imagens (só baixam quando a ilha dele começa) ----------
const HAD = {};
function hadCarrega() {
  if (HAD.parado) return;
  const cria = p => { const i = new Image(); i.src = 'assets/images/' + p; return i; };
  for (const k in HAD_POSES) HAD[k] = cria('chefes/hades/hades-' + k + '.png');
  vivoLiga(HAD.parado, 'hades/hades-parado'); vivoLiga(HAD.livro, 'hades/hades-livro'); vivoLiga(HAD.arma, 'hades/hades-arma');
  HAD.pagina = cria('chefes/hades/pagina.png');
  HAD.fundo = cria('fundos/fundo-hades-base.jpg'); cenaLiga(HAD.fundo, 'hades', cria);
}

// ---------- Estado (fica no boss: some junto com ele) ----------
// passo: parado | mostra | fecha | escreve | golpe | dano
// nome = [{ sym, doomed, feito, x, y, t }]: na ordem em que devem ser desenhados
function hadReset() {}
function hadInit(b) {
  hadCarrega(); terraCarrega('espada');
  const c = hadCasa();
  Object.assign(b, { passo: 'parado', passoT: -0.5, fase2: false, nome: [], x: c.x, pe: c.pe, golpe: false, cai: [], vez: 0, dur: 0, saiu: 0, acertou: false, folhas: [] });
}
function hadAltura() { return Math.max(140, Math.min(hadCasa().pe - 150, HAD_ALTURA)); }
function hadCasa() { const F = terraFundoRet(), deck = shipMetrics().deckY; return { x: F.x + F.w / 2, pe: Math.min(F.y + F.h * HAD_PE_Y, deck - 150) }; }
function hadGeom() { const h = hadAltura(); return { w: h * 0.6, h: h, x: boss.x, y: boss.pe - h * 0.55, pe: boss.pe, bottom: boss.pe }; }
function hadPose(b) {
  if (b.phase === 'dying' || b.phase === 'out' || b.passo === 'dano') return 'dano';
  if (b.phase !== 'fight') return 'parado';
  if (b.passo === 'mostra' || (b.passo === 'fecha' && b.passoT < HAD_FECHA * 0.7)) return 'livro';
  if (b.passo === 'escreve') return 'arma';
  if (b.passo === 'golpe') return b.passoT < 0.75 ? 'golpe' : 'parado';
  return 'parado';
}
function hadPonto(b, pose, p) {        // ponto da arte (fração) na tela
  const P = HAD_POSES[pose], im = HAD[pose], h = P.h * hadAltura() / 640, w = minoOk(im) ? h * im.naturalWidth / im.naturalHeight : h * 0.7;
  return { x: b.x + (p.x - P.px) * w, y: b.pe - h + p.y * h };
}
// onde ele fica quando o bidente alcança o Jasper
function hadAlcance() {
  const h = HAD_POSES.golpe.h * hadAltura() / 640, im = HAD.golpe, w = minoOk(im) ? h * im.naturalWidth / im.naturalHeight : h;
  return { x: Math.min(W - w * 0.36, CAP_X() + w * (HAD_POSES.golpe.px - HAD_PONTA.x)), pe: shipMetrics().deckY - 96 + h * (1 - HAD_PONTA.y) };
}

// ---------- lógica ----------
function hadVai(b, passo) { b.passo = passo; b.passoT = 0; }
function hadLetra(b, text, col) { floaters.push({ x: W / 2, y: Math.max(178, hadCasa().pe - hadAltura() - 78), t: 0, text: text, col: col }); }
function hadTam() { return Math.min(50, (W - 40) / 4.9); }
function hadVaga(i, n) {               // lugar de cada símbolo, em fila acima da coroa
  const c = hadCasa(), v = hadTam() * 1.26;
  return { x: c.x + (i - (n - 1) / 2) * v, y: Math.max(119, c.pe - hadAltura() - 38) };
}
function hadNovoNome(b) {              // nunca dois iguais seguidos, nem o mesmo nome de antes
  const n = HAD_NOME[b.fase2 ? 1 : 0], antes = b.nome.map(a => a.sym).join();
  let s;
  do { s = []; while (s.length < n) { const l = SYMBOLS.filter(x => x !== s[s.length - 1]); s.push(l[Math.floor(Math.random() * l.length)]); } } while (s.join() === antes);
  b.nome = s.map((sym, i) => { const v = hadVaga(i, n); return { kind: 'alvoChefe', sym: sym, x: v.x, y: v.y, doomed: false, feito: false, t: -1, brilho: 0 }; });
  b.saiu = 0;
}

function hadTick(dt) {
  const b = boss;
  if (!b || b.kind !== 'hades') return;
  const c = hadCasa(); let x = c.x, pe = c.pe;
  if (b.phase === 'fight' && b.passo === 'golpe') {                            // avança, crava e volta
    const a = hadAlcance(), t = b.passoT, u = t < HAD_BOTE ? Math.pow(t / HAD_BOTE, 1.6) : t < 0.55 ? 1 : Math.max(0, 1 - (t - 0.55) / 0.35), e = u * u * (3 - 2 * u);
    x += (a.x - c.x) * e; pe += (a.pe - c.pe) * e;
  }
  b.x = x; b.pe = pe;
  for (const f of b.folhas) { f.t += dt; f.vy += 130 * dt; f.vx *= 1 - dt * 0.9; f.x += (f.vx + Math.sin(f.t * 5 + f.s) * 46) * dt; f.y += f.vy * dt; f.rot += f.vr * dt; }
  b.folhas = b.folhas.filter(f => f.t < f.vida);
  if (b.phase !== 'fight') { b.nome = []; return; }
  b.nome.forEach((a, i) => { const v = hadVaga(i, b.nome.length); a.x = v.x; a.y = v.y; a.brilho = Math.max(0, a.brilho - dt); if (a.t >= 0) a.t += dt; a.u = b.passo === 'escreve' ? b.passoT / b.dur : 0; });   // (a.u: parry no último instante, impacto.js)
}
function hadFight(b, dt) {
  const f = b.fase2 ? 1 : 0;
  b.passoT += dt;
  for (const c of b.cai) c.in -= dt;                                           // barris que as páginas derrubaram
  for (const c of b.cai.filter(c => c.in <= 0)) { enemies.push({ x: c.x, y: BOSS_NASCE_Y, sym: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)], seed: Math.random() * 6.28 }); sfx('inimigoAgua'); }
  b.cai = b.cai.filter(c => c.in > 0);

  if (b.passo === 'parado') {
    if (b.passoT >= HAD_DESCANSO[f]) {
      hadNovoNome(b); hadVai(b, 'mostra'); sfx('hadesAbre');
      if (b.vez === 0) hadLetra(b, 'Memorize o nome!', '#FFE27A');
      if (f) b.cai.push({ in: 0.1, x: 46 + Math.random() * (W - 92) });
    }
  } else if (b.passo === 'mostra') {
    if (b.saiu < b.nome.length && b.passoT >= 0.3 + b.saiu * HAD_PASSO[f]) { b.nome[b.saiu++].t = 0; sfx('hadesSimbolo'); }
    if (b.passoT >= 0.3 + b.nome.length * HAD_PASSO[f] + HAD_MOSTRA[f]) { hadVai(b, 'fecha'); sfx('hadesFecha'); }
  } else if (b.passo === 'fecha') {
    if (b.passoT >= HAD_FECHA) {
      b.dur = HAD_TEMPO[f]; hadVai(b, 'escreve'); sfx('hadesAviso');
      if (b.vez++ === 0) hadLetra(b, 'Agora, de memória!', '#FFE27A');
    }
  } else if (b.passo === 'escreve') {
    if (b.passoT >= b.dur && !(b.nome.every(a => a.doomed) && b.passoT < b.dur + 0.7)) { b.acertou = false; hadVai(b, 'golpe'); sfx('hadesCrava'); }   // (cortes já a caminho ainda salvam)
  } else if (b.passo === 'golpe') {
    if (!b.acertou && b.passoT >= HAD_BOTE) {
      b.acertou = true; lives--; shake = 0.45; capReact('dano', 0.7); sfx('vida');
      const p = hadPonto(b, 'golpe', HAD_PONTA); minoFaisca(p.x, p.y, 14);
    }
    if (b.passoT >= 1.05) { hadVai(b, 'parado'); }
  } else if (b.passo === 'dano') {
    if (b.passoT >= 1.25) hadVai(b, 'parado');
  }
}
// o nome inteiro foi escrito: a página sai do livro
function hadArranca(b) {
  const p = hadPonto(b, 'dano', HAD_LIVRO);
  hadSolta(b, p.x, p.y, 1, true); hadSolta(b, p.x, p.y, 5, false);
  shake = 0.35; impacto(0.35, [60, 40, 90]); sfx('hadesArranca'); setTimeout(() => sfx('hadesDor'), 260);
  hadLetra(b, 'Página arrancada!', '#FFD773');
  score += 1; scoreBump = 0.18; ganhaOuro(1); coins.push({ sx: p.x, sy: p.y, t: 0 });
  hadVai(b, 'dano');
  b.golpe = true; bossDamage(HAD_GOLPE); b.golpe = false;
  if (b.phase !== 'fight') { hadSolta(b, p.x, p.y, 8, false); return; }
  if (!b.fase2 && b.hp <= b.max * HAD_FASE2) { b.fase2 = true; hadLetra(b, 'O nome completo!', '#FF8A5A'); sfx('hadesEntra'); }
  const n = HAD_BARRIS[b.fase2 ? 1 : 0], ini = Math.random();
  b.cai = Array.from({ length: n }, (_, i) => ({ in: 0.4 + i * 0.8, x: 46 + (W - 92) * (((i + ini) / n) % 1) }));
}
function hadSolta(b, x, y, n, grande) { // páginas soltas no ar
  for (let i = 0; i < n; i++) { const a = -1.57 + (Math.random() - 0.5) * 2.2, v = 130 + Math.random() * 170; b.folhas.push({ x: x, y: y, vx: grande ? -230 : Math.cos(a) * v, vy: grande ? -190 : Math.sin(a) * v, rot: grande ? 0 : Math.random() * 6.28, vr: (Math.random() - 0.5) * (grande ? 2 : 7), tam: grande ? 74 : 20 + Math.random() * 16, s: Math.random() * 6.28, t: 0, vida: grande ? 2.1 : 1.3 + Math.random() * 0.8 }); }
}
// o corte chegou no lugar do símbolo (popEnemy do game.js)
function hadAcerto(t) {
  const b = boss;
  if (b.phase !== 'fight' || b.passo !== 'escreve' || !b.nome.includes(t)) return;
  t.feito = true; t.t = 0; t.brilho = 0.45; sfx('hadesEscreve'); minoFaisca(t.x, t.y, 8);
  if (b.nome.every(a => a.feito)) { capReact('golpe', CORTE_POSE); hadArranca(b); }
}
function hadAlvo(sym) {                // só vale o próximo da ordem
  const b = boss;
  if (b.phase !== 'fight' || b.passo !== 'escreve' || b.passoT >= b.dur) return null;
  const a = b.nome.find(a => !a.doomed);
  return a && a.sym === sym ? a : null;
}

// ---------- desenho ----------
function hadSprite(pose, x, pe, sy) {
  const im = minoOk(HAD[pose]) ? HAD[pose] : HAD.parado; if (!minoOk(im)) return;
  const P = HAD_POSES[pose], h = P.h * hadAltura() / 640, w = h * im.naturalWidth / im.naturalHeight;
  ctx.save(); ctx.translate(x, pe); ctx.scale(1, sy); vivoPinta(im, -w * P.px, -h, w, h); ctx.restore();
}
function hadDesenha() {
  const b = boss, T0 = 0.9;
  if (b.phase === 'entry' && b.t < T0) return;
  const pose = hadPose(b), h = hadAltura(), fim = b.phase === 'dying' || b.phase === 'out' ? (b.phase === 'out' ? 2.6 + b.outT : b.dyingT) : 0;
  let alpha = 1, x = b.x, pe = b.pe, sy = vivoOk(HAD[pose]) ? 1 : 1 + Math.sin(b.t * 1.7) * 0.007;
  if (b.phase === 'entry') { const u = bossEase((b.t - T0) / 1.0); alpha = u; pe -= (1 - u) * 26; }   // vem andando do fundo do salão
  if (fim) {                                                                    // vencido: as páginas voam e ele se desfaz na sombra
    alpha = Math.max(0, 1 - Math.max(0, fim - 1.5) / 1.0); sy = 1 - 0.03 * bossEase(fim / 1.4);
    if (alpha > 0 && Math.random() < 0.25) { const p = hadPonto(b, 'dano', HAD_LIVRO); hadSolta(b, p.x, p.y, 1, false); }
  }
  if (b.phase === 'fight') {
    if (b.hurt > 0 || (b.passo === 'dano' && b.passoT < 0.5)) x += Math.sin(clock * 80) * 4;
    if (pose === 'arma') { const q = Math.min(1, b.passoT / b.dur); x += Math.sin(b.passoT * 34) * 1.5 * q * q; }   // o braço treme conforme o tempo acaba
  }
  ctx.save(); ctx.globalAlpha = alpha;
  if (b.phase === 'fight' && b.passo === 'golpe' && b.passoT < HAD_BOTE + 0.1) for (let k = 3; k > 0; k--) {   // rastro da investida
    const c = hadCasa(), u = k * 0.2; ctx.globalAlpha = 0.14 * (4 - k); hadSprite(pose, x + (c.x - x) * u, pe + (c.pe - pe) * u, sy); ctx.globalAlpha = alpha;
  }
  terraSombra(x, pe - 5, h * 0.3, 0.8);
  if (pose === 'livro') { const p = hadPonto(b, 'livro', HAD_PAGINA); zeuLuz(p.x, p.y, h * 0.5, 0.34 + 0.05 * Math.sin(clock * 6)); }   // (atrás dele: na frente estouraria o branco das páginas)
  hadSprite(pose, x, pe, sy);
  ctx.restore();
}
// lugar vazio na fila: o mesmo pergaminho dos símbolos, apagado
function hadVazio(a, i, atual) {
  const im = HAD.pagina, t = hadTam() * 1.02;
  ctx.save(); ctx.globalAlpha = atual ? 0.95 : 0.6;
  if (minoOk(im)) { ctx.translate(a.x, a.y); ctx.rotate((i % 2 ? 1 : -1) * 0.05); ctx.drawImage(im, -t / 2, -t / 2, t, t); }
  ctx.restore();
}
function hadFX() {                     // nome, páginas soltas (por cima dos barris: o jogador precisa ver sempre)
  const b = boss;
  if (!b || b.kind !== 'hades') return;
  const im = HAD.pagina;
  if (minoOk(im)) for (const f of b.folhas) {
    ctx.save(); ctx.globalAlpha = Math.min(1, (f.vida - f.t) / 0.5); ctx.translate(f.x, f.y); ctx.rotate(f.rot); ctx.scale(1, 0.55 + 0.45 * Math.abs(Math.cos(f.t * 4 + f.s))); ctx.drawImage(im, -f.tam / 2, -f.tam / 2, f.tam, f.tam); ctx.restore();
  }
  if (b.phase !== 'fight') return;
  const tam = hadTam();
  if (b.passo === 'mostra' || b.passo === 'fecha' || b.passo === 'escreve') hadFaixa(b, tam);
  if (b.passo === 'mostra' || b.passo === 'fecha') {                            // da página para a fila, e de volta quando o livro fecha
    const p = hadPonto(b, 'livro', HAD_PAGINA);
    for (const a of b.nome) {
      if (a.t < 0) continue;
      const u = b.passo === 'fecha' ? 1 - Math.min(1, b.passoT / (HAD_FECHA * 0.75)) : Math.min(1, a.t / 0.26), e = 1 - (1 - u) * (1 - u);
      if (u <= 0) continue;
      const x = p.x + (a.x - p.x) * e, y = p.y + (a.y - p.y) * e;
      if (u >= 1) zeuLuz(x, y, tam * 1.1, 0.3 * Math.max(0.4, 1 - a.t));
      drawSymbolTile(a.sym, x, y, tam * (0.3 + 0.7 * e));
    }
  } else if (b.passo === 'escreve') {
    const k = b.nome.findIndex(a => !a.feito);
    b.nome.forEach((a, i) => {
      if (a.feito) { zeuLuz(a.x, a.y, tam * 1.2, 0.25 + a.brilho); drawSymbolTile(a.sym, a.x, a.y, tam * (1 + 0.4 * a.brilho)); }
      else hadVazio(a, i, i === k);
    });
    if (k >= 0) hadAnel(b.nome[k], Math.min(1, b.passoT / b.dur), tam * 0.72);
  }
}
// faixa escura atrás da fila: separa o nome dos barris que passam
function hadFaixa(b, tam) {
  const n = b.nome.length, a = hadVaga(0, n), z = hadVaga(n - 1, n), m = tam * 0.68, u = b.passo === 'mostra' ? Math.min(1, b.passoT / 0.25) : 1;
  ctx.save(); ctx.globalAlpha = u; ctx.fillStyle = 'rgba(8,10,18,0.78)'; rrect(a.x - m, a.y - m, z.x - a.x + m * 2, m * 2, 16); ctx.fill();
  ctx.strokeStyle = 'rgba(176,182,192,0.75)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
}
function hadAnel(a, u, r) {            // o anel do contra-ataque, no lugar do próximo símbolo
  ctx.save(); ctx.lineCap = 'round'; ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(30,16,8,0.75)'; ctx.beginPath(); ctx.arc(a.x, a.y, r, 0, 6.29); ctx.stroke();
  ctx.lineWidth = 3.4; ctx.strokeStyle = u < 0.6 ? '#FFD773' : '#FF5A3A'; ctx.beginPath(); ctx.arc(a.x, a.y, r, -1.571, -1.571 + 6.283 * (1 - u)); ctx.stroke(); ctx.restore();
}

CHEFES_NOVOS.hades = {
  nome: 'Hades', aviso: 'Memorize o nome!', vencido: 'Hades derrotado!', tema: 'pedra', som: 'hadesEntra',
  hp: HAD_HP, terra: true, carrega: hadCarrega, reset: hadReset, init: hadInit, geom: hadGeom, tick: hadTick, fight: hadFight,
  alvo: hadAlvo, acerto: hadAcerto, imune: b => !b.golpe,                      // só a página arrancada tira vida
  desenha: hadDesenha, fx: hadFX,
  fundoOk: () => minoOk(HAD.fundo), fundo: (t, entry) => terraFundo(HAD.fundo, HAD_FOGO, t, entry)
};

// ---------- Traduções ----------
const HAD_TR = {
  en: { 'Memorize o nome!': 'Memorize the name!', 'Hades derrotado!': 'Hades defeated!', 'Agora, de memória!': 'Now, from memory!', 'Página arrancada!': 'Page torn out!', 'O nome completo!': 'The full name!' },
  es: { 'Memorize o nome!': '¡Memoriza el nombre!', 'Hades derrotado!': '¡Hades derrotado!', 'Agora, de memória!': '¡Ahora, de memoria!', 'Página arrancada!': '¡Página arrancada!', 'O nome completo!': '¡El nombre completo!' },
  it: { 'Memorize o nome!': 'Memorizza il nome!', 'Hades derrotado!': 'Ade sconfitto!', 'Agora, de memória!': 'Ora, a memoria!', 'Página arrancada!': 'Pagina strappata!', 'O nome completo!': 'Il nome completo!', 'Hades': 'Ade' },
  fr: { 'Memorize o nome!': 'Mémorise le nom !', 'Hades derrotado!': 'Hadès vaincu !', 'Agora, de memória!': 'Maintenant, de mémoire !', 'Página arrancada!': 'Page arrachée !', 'O nome completo!': 'Le nom complet !', 'Hades': 'Hadès' },
  ja: { 'Hades': 'ハデス', 'Memorize o nome!': '名を覚えろ！', 'Hades derrotado!': 'ハデスを倒した！', 'Agora, de memória!': '記憶を頼りに描け！', 'Página arrancada!': 'ページを破り取った！', 'O nome completo!': '真の名の全て！' }
};
for (const l in HAD_TR) if (typeof TRADUCOES !== 'undefined' && TRADUCOES[l]) for (const k in HAD_TR[l]) if (!(k in TRADUCOES[l])) TRADUCOES[l][k] = HAD_TR[l][k];
