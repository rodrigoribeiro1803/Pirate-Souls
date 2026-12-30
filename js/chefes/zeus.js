// ======================================================
//  ZEUS (Capítulo 2, Monte Olimpo) — luta em terra (terra.js) com CONTRA-ATAQUE: ROUBAR O RAIO
//  - ele ergue o raio com um símbolo e um anel e arremessa no Jasper; desenhado a tempo, a espada SEGURA o raio (1 carga)
//  - não desenhou: o raio tira 1 vida do Jasper e 1 carga da espada
//  - com 3 cargas aparece um símbolo em Zeus, sem anel: desenhado, a espada devolve os três raios. SÓ isso tira vida dele
//  - se demorar para devolver, ele volta a atacar (a carga não se perde enquanto o Jasper não for atingido)
//  - cada devolução faz o trovão derrubar barris
//  - FASE 2 (depois da 2ª devolução): dois raios em sequência, e cada ataque solta um barril
//  Artes: assets/images/chefes/zeus/ (poses na mesma escala, presas pelo meio dos pés; raio.png = o raio solto) — scripts/zeus_jogo.py
//  (carregue DEPOIS do minotauro.js, que tem a poeira e as fagulhas, e ANTES do game.js)
// ======================================================

// ---------- Ajustes ----------
const ZEU_HP = 25;                     // vida
const ZEU_GOLPE = 5;                   // quanto tira cada devolução (5 devoluções vencem)
const ZEU_CARGAS = 3;                  // raios roubados para poder devolver
const ZEU_FASE2 = 0.6;                 // fração da vida em que vêm dois raios em sequência
const ZEU_DESCANSO = [1.0, 0.65];       // segundos entre um ataque e outro (fase 1, fase 2)
const ZEU_RAIO = [2.3, 1.75];          // segundos até o raio chegar (é o tempo para desenhar)
const ZEU_RAIO2 = 1.45;                // o segundo raio da sequência
const ZEU_ARMA = 0.6;                  // fração desse tempo em que ele ainda segura o raio no alto
const ZEU_CHEIA = [3.2, 2.5];          // segundos para devolver antes de ele atacar de novo
const ZEU_BARRIS = [3, 4];             // barris que o trovão derruba
const ZEU_ALTURA = 245;                // do pé à ponta do raio (o Jasper tem 175)
const ZEU_PE_Y = 0.69;                 // onde ele pisa (fração da altura da arte do fundo)
const ZEU_CLARAO = [{ x: 0.14, y: 0.355 }, { x: 0.875, y: 0.37 }];   // os relâmpagos do céu na arte do fundo
// cada pose: altura em px na arte e meio dos pés (x); mao = onde fica o raio, em fração da imagem
const ZEU_POSES = {
  parado: { h: 640, px: 0.538, mao: { x: 0.10, y: 0.39 } },
  ergue:  { h: 646, px: 0.520, mao: { x: 0.31, y: 0.11 } },
  lanca:  { h: 607, px: 0.514, mao: { x: 0.05, y: 0.18 } },
  dano:   { h: 596, px: 0.373, mao: { x: 0.36, y: 0.38 } }
};

// ---------- Imagens (só baixam quando a ilha dele começa) ----------
const ZEU = {};
function zeuCarrega() {
  if (ZEU.parado) return;
  const cria = p => { const i = new Image(); i.src = 'assets/images/' + p; return i; };
  for (const k in ZEU_POSES) ZEU[k] = cria('chefes/zeus/zeus-' + k + '.png');
  vivoLiga(ZEU.parado, 'zeus/zeus-parado'); vivoLiga(ZEU.ergue, 'zeus/zeus-ergue'); vivoLiga(ZEU.lanca, 'zeus/zeus-lanca');
  ZEU.raio = cria('chefes/zeus/raio.png');
  ZEU.raioV = cria('chefes/zeus/raio-video.webp');   // o raio vivo: folha de 16 quadros (2 colunas x 8 linhas), em ciclo
  ZEU.fundo = cria('fundos/fundo-zeus-base.jpg'); cenaLiga(ZEU.fundo, 'zeus', cria);
}

// ---------- Estado (fica no boss: some junto com ele) ----------
// passo: parado | raio | segura (a espada pegou) | acerta (o raio pegou o Jasper) | devolve | dano
// alvo = símbolo do raio; volta = símbolo em Zeus quando a espada está cheia
function zeuReset() {}
function zeuInit(b) {
  zeuCarrega(); terraCarrega('espada'); licaoCarrega();
  const c = zeuCasa();
  Object.assign(b, { passo: 'parado', passoT: -0.6, fase2: false, alvo: null, volta: null, cargas: 0, pulso: 0, x: c.x, pe: c.pe, golpe: false, cai: [], vez: 0, dur: 0, resta: 0, brilho: 0, solta: false });
}
function zeuAltura() { return Math.max(140, Math.min(zeuCasa().pe - 150, ZEU_ALTURA)); }
function zeuCasa() { const F = terraFundoRet(), deck = shipMetrics().deckY; return { x: F.x + F.w / 2, pe: Math.min(F.y + F.h * ZEU_PE_Y, deck - 150) }; }
function zeuGeom() { const h = zeuAltura(); return { w: h * 0.6, h: h, x: boss.x, y: boss.pe - h * 0.55, pe: boss.pe, bottom: boss.pe }; }
function zeuPose(b) {
  if (b.phase === 'dying' || b.phase === 'out' || b.passo === 'dano' || (b.passo === 'devolve' && b.passoT > ZEU_VOO * 0.8)) return 'dano';
  if (b.passo === 'raio') return b.passoT < b.dur * ZEU_ARMA ? 'ergue' : 'lanca';
  return (b.passo === 'segura' || b.passo === 'acerta') && b.passoT < 0.45 ? 'lanca' : 'parado';
}
function zeuPonto(b, pose, p) {        // ponto da arte (fração) na tela
  const P = ZEU_POSES[pose], im = ZEU[pose], h = P.h * zeuAltura() / 640, w = minoOk(im) ? h * im.naturalWidth / im.naturalHeight : h * 0.8;
  return { x: b.x + (p.x - P.px) * w, y: b.pe - h + p.y * h };
}
const zeuPeito = () => ({ x: CAP_X(), y: shipMetrics().deckY - 96 });       // onde o raio acerta o Jasper
const zeuEspada = () => ({ x: CAP_X() + 34, y: shipMetrics().deckY - 92 });   // onde a espada segura o raio
// o raio no ar: u = 0 na mão de Zeus, 1 no Jasper
function zeuVoo(b) {
  const a = zeuPonto(b, 'lanca', ZEU_POSES.lanca.mao), d = zeuPeito(), ini = b.dur * ZEU_ARMA, u = Math.max(0, Math.min(1, (b.passoT - ini) / (b.dur - ini))), e = Math.pow(u, 1.5);
  return { x: a.x + (d.x - a.x) * e, y: a.y + (d.y - a.y) * e, giro: Math.atan2(d.y - a.y, d.x - a.x), u: u };
}

// ---------- lógica ----------
function zeuVai(b, passo) { b.passo = passo; b.passoT = 0; }
function zeuLetra(b, text, col) { floaters.push({ x: W / 2, y: Math.max(150, zeuCasa().pe - zeuAltura() - 62), t: 0, text: text, col: col }); }
function zeuSorteia(b, velho) {        // nunca o mesmo símbolo de antes nem o do outro alvo
  const fora = [velho, b.alvo && b.alvo.sym, b.volta && b.volta.sym], l = SYMBOLS.filter(s => !fora.includes(s));
  return l[Math.floor(Math.random() * l.length)];
}
function zeuLugar(b, qual) {           // onde fica cada símbolo
  if (qual === 'volta') { const c = zeuCasa(); return { x: c.x + 6, y: Math.max(104, c.pe - zeuAltura() - 34) }; }
  if (b.passoT >= b.dur * ZEU_ARMA) return zeuVoo(b);
  const p = zeuPonto(b, 'ergue', ZEU_POSES.ergue.mao); return { x: Math.max(44, p.x), y: Math.max(104, p.y - 56) };
}
function zeuNovo(b, qual, velho) { const p = zeuLugar(b, qual); return { kind: 'alvoChefe', sym: zeuSorteia(b, velho), x: p.x, y: p.y, doomed: false, t: 0 }; }
function zeuAtaca(b, dur) { const velho = b.ultimo; b.volta = null; b.dur = dur; b.solta = false; zeuVai(b, 'raio'); b.alvo = zeuNovo(b, 'alvo', velho); b.ultimo = b.alvo.sym; sfx('zeusAviso'); }

function zeuTick(dt) {
  const b = boss;
  if (!b || b.kind !== 'zeus') return;
  const c = zeuCasa(); b.x = c.x; b.pe = c.pe;
  b.pulso = Math.max(0, b.pulso - dt); b.brilho = Math.max(0, b.brilho - dt);
  if (b.phase !== 'fight') { b.alvo = b.volta = null; if (b.phase !== 'entry') b.cargas = 0; return; }
  if (b.alvo) {                                                                // no ar o símbolo anda colado no raio
    const p = zeuLugar(b, 'alvo'), k = b.solta ? Math.min(1, dt * 30) : Math.min(1, dt * 14);
    b.alvo.t += dt; b.alvo.x += (p.x - b.alvo.x) * k; b.alvo.y += (p.y - b.alvo.y) * k;
  }
  if (b.volta) { const p = zeuLugar(b, 'volta'); b.volta.t += dt; b.volta.x = p.x; b.volta.y = p.y; }
  if (b.cargas && Math.random() < dt * 7 * b.cargas) { const e = zeuEspada(); zeuFaisca(CAP_X() + (Math.random() - 0.5) * 80, e.y + (Math.random() - 0.4) * 110, 1, 60); }
}
function zeuFight(b, dt) {
  const f = b.fase2 ? 1 : 0;
  b.passoT += dt;
  for (const c of b.cai) c.in -= dt;                                           // barris que o trovão derrubou
  for (const c of b.cai.filter(c => c.in <= 0)) { enemies.push({ x: c.x, y: BOSS_NASCE_Y, sym: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)], seed: Math.random() * 6.28 }); sfx('inimigoAgua'); }
  b.cai = b.cai.filter(c => c.in > 0);

  if (b.passo === 'parado') {
    const cheia = b.cargas >= ZEU_CARGAS;
    if (cheia && !b.volta && b.passoT > 0.15) { b.volta = zeuNovo(b, 'volta', b.ultimo); zeuLetra(b, 'Devolva os raios!', '#FFE27A'); }
    if (b.passoT >= (cheia ? ZEU_CHEIA[f] : ZEU_DESCANSO[f]) && !(b.volta && b.volta.doomed)) {
      b.resta = f; zeuAtaca(b, ZEU_RAIO[f]);
      if (f) b.cai.push({ in: 0.1, x: 46 + Math.random() * (W - 92) });
      if (b.vez++ === 0) zeuLetra(b, 'Desenhe o símbolo!', '#FFE27A');
    }
  } else if (b.passo === 'raio') {
    if (!b.solta && b.passoT >= b.dur * ZEU_ARMA) { b.solta = true; sfx('zeusLanca'); const p = zeuPonto(b, 'lanca', ZEU_POSES.lanca.mao); zeuFaisca(p.x, p.y, 8, 200); }
    if (b.solta && Math.random() < dt * 40) { const v = zeuVoo(b); zeuFaisca(v.x, v.y, 1, 90); }
    if (b.passoT >= b.dur && !(b.alvo.doomed && b.passoT < b.dur + 0.5)) {      // o raio chegou (corte já a caminho ainda salva)
      b.alvo = null; lives--; shake = 0.45; capReact('dano', 0.7); sfx('vida'); sfx('zeusRaio');
      if (b.cargas) { b.cargas--; b.pulso = 0.4; }
      const p = zeuPeito(); zeuFaisca(p.x, p.y, 26, 340); b.brilho = 0.35; b.onde = p;
      zeuVai(b, 'acerta');
    }
  } else if (b.passo === 'segura' || b.passo === 'acerta') {
    if (b.passoT >= 0.7) {
      if (b.passo === 'segura' && b.resta > 0 && b.cargas < ZEU_CARGAS) { b.resta--; zeuAtaca(b, ZEU_RAIO2); zeuLetra(b, 'Outro raio!', '#FFE27A'); }
      else zeuVai(b, 'parado');
    }
  } else if (b.passo === 'devolve') {
    if (b.passoT >= ZEU_VOO + 0.24) zeuLeva(b, f);
  } else if (b.passo === 'dano') {
    if (b.passoT >= 1.3) { zeuVai(b, 'parado'); b.passoT = 0.3; }
  }
}
const ZEU_VOO = 0.34;                  // tempo de cada raio devolvido no ar (saem em sequência, a cada 0,12 s)
// os três raios voltaram em Zeus
function zeuLeva(b, f) {
  const p = zeuPonto(b, 'dano', ZEU_POSES.dano.mao);
  zeuFaisca(p.x, p.y, 34, 420); b.brilho = 0.45; b.onde = p; shake = 0.4; impacto(0.35, [60, 40, 90]); sfx('zeusDor');
  score += 1; scoreBump = 0.18; ganhaOuro(1); coins.push({ sx: p.x, sy: p.y, t: 0 });
  zeuVai(b, 'dano');
  b.golpe = true; bossDamage(ZEU_GOLPE); b.golpe = false;
  if (b.phase !== 'fight') return;
  if (!b.fase2 && b.hp <= b.max * ZEU_FASE2) { b.fase2 = true; zeuLetra(b, 'Fúria do Olimpo!', '#FF8A5A'); sfx('zeusEntra'); }
  const n = ZEU_BARRIS[b.fase2 ? 1 : 0], ini = Math.random();
  b.cai = Array.from({ length: n }, (_, i) => ({ in: 0.4 + i * 0.7, x: 46 + (W - 92) * (((i + ini) / n) % 1) }));
}
// o golpe chegou nele (popEnemy do game.js)
function zeuAcerto(t) {
  const b = boss;
  if (b.phase !== 'fight') return;
  if (t === b.alvo && b.passo === 'raio') {                                    // a espada segura o raio
    const cabe = b.cargas < ZEU_CARGAS, e = zeuEspada();
    sfx('contraAtaque'); sfx('zeusCarrega'); capReact('comemorando', 0.7); impacto(0.2, 50);
    b.puxa = { x: t.x, y: t.y }; b.alvo = null;
    if (cabe) { b.cargas++; b.pulso = 0.5; score += 1; scoreBump = 0.18; ganhaOuro(1); coins.push({ sx: t.x, sy: t.y, t: 0 }); }
    minoFaisca(t.x, t.y, 12); zeuFaisca(e.x, e.y, 14, 220); b.brilho = 0.3; b.onde = e;
    zeuLetra(b, b.cargas >= ZEU_CARGAS ? 'Espada carregada!' : 'Raio roubado!', '#FFD773');
    zeuVai(b, 'segura');
  } else if (t === b.volta && b.passo === 'parado') {
    b.volta = null; b.cargas = 0; b.pulso = 0.5; capReact('golpe', CORTE_POSE); sfx('zeusDevolve');
    zeuVai(b, 'devolve');
  }
}
function zeuAlvo(sym) {
  const b = boss;
  if (b.phase !== 'fight') return null;
  for (const a of [b.alvo, b.volta]) if (a && !a.doomed && a.sym === sym) return a;
  return null;
}
function zeuFaisca(x, y, n, v) {       // faíscas elétricas
  for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, q = v * (0.3 + Math.random() * 0.7); debris.push({ x: x, y: y, vx: Math.cos(a) * q, vy: Math.sin(a) * q, g: 60, rot: 0, vr: 0, dw: 1.8 + Math.random() * 3, dh: 0, col: ['#FFF6C8', '#FFD95A', '#BFE6FF'][i % 3], round: true, life: 0.45, t: 0 }); }
}

// ---------- desenho ----------
function zeuLuz(x, y, r, a, fria) {
  if (a <= 0) return;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r), c = fria ? '170,215,255' : '255,222,120';
  g.addColorStop(0, 'rgba(' + c + ',' + a + ')'); g.addColorStop(1, 'rgba(' + c + ',0)');
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore();
}
const ZEU_RAIO_V = { w: 640, h: 130, raio: 504, n: 16, qps: 18 };   // quadro da folha, comprimento do raio dentro dele e quadros por segundo
function zeuDesenhaRaio(x, y, giro, tam, alpha, parado) {   // o raio aponta para a esquerda. parado = sem eletricidade (carga vazia)
  if (!parado && minoOk(ZEU.raioV)) {
    const V = ZEU_RAIO_V, k = tam / V.raio, q = Math.floor(clock * V.qps + Math.abs(tam) * 0.1) % V.n;
    ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.rotate(giro + Math.PI);
    ctx.drawImage(ZEU.raioV, q % 2 * V.w, (q >> 1) * V.h, V.w, V.h, -V.w * k / 2, -V.h * k / 2, V.w * k, V.h * k); ctx.restore(); return;
  }
  const im = ZEU.raio; if (!minoOk(im)) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.rotate(giro + Math.PI); ctx.drawImage(im, -tam / 2, -tam * im.naturalHeight / im.naturalWidth / 2, tam, tam * im.naturalHeight / im.naturalWidth); ctx.restore();
}
function zeuSprite(pose, x, pe, sy) {
  const im = minoOk(ZEU[pose]) ? ZEU[pose] : ZEU.parado; if (!minoOk(im)) return;
  const P = ZEU_POSES[pose], h = P.h * zeuAltura() / 640, w = h * im.naturalWidth / im.naturalHeight;
  ctx.save(); ctx.translate(x, pe); ctx.scale(1, sy); vivoPinta(im, -w * P.px, -h, w, h); ctx.restore();
}
function zeuDesenha() {
  const b = boss, T0 = 1.1;
  if (b.phase === 'entry' && b.t < T0) return;
  const pose = zeuPose(b), h = zeuAltura(), fim = b.phase === 'dying' || b.phase === 'out' ? (b.phase === 'out' ? 2.6 + b.outT : b.dyingT) : 0;
  let alpha = 1, x = b.x, sy = vivoOk(ZEU[pose]) ? 1 : 1 + Math.sin(b.t * 2.1) * 0.008;
  if (b.phase === 'entry') {                                                   // chega junto com um raio
    const u = b.t - T0; alpha = bossEase(u / 0.35);
    if (u < 0.5) { zeuLuz(x, b.pe - h * 0.5, h * 0.9, 0.55 * (1 - u / 0.5)); if (u < 0.3) zeuDesenhaRaio(x, b.pe - h * 0.9 - (1 - u / 0.3) * 120, Math.PI / 2, h * 1.5, 1 - u / 0.3); }
    if (u < 0.06 && !b.caiu) { b.caiu = true; shake = 0.35; zeuFaisca(x, b.pe - 10, 26, 320); }
  }
  if (fim) { alpha = Math.max(0, 1 - Math.max(0, fim - 1.5) / 1.0); sy = 1 - 0.04 * bossEase(fim / 1.4); }
  if (b.phase === 'fight') {
    if (b.hurt > 0 || (b.passo === 'dano' && b.passoT < 0.5)) x += Math.sin(clock * 80) * 4;
    if (pose === 'ergue') { x += Math.sin(b.passoT * 34) * 0.9; }
  }
  ctx.save(); ctx.globalAlpha = alpha;
  terraSombra(x, b.pe - 5, h * 0.3, 0.75);
  if (b.phase === 'fight' && b.passo === 'raio' && pose === 'ergue') {         // o raio acende conforme o arremesso chega
    const q = Math.min(1, b.passoT / (b.dur * ZEU_ARMA)), p = zeuPonto(b, 'ergue', ZEU_POSES.ergue.mao);
    zeuSprite(pose, x, b.pe, sy); zeuLuz(p.x, p.y, h * (0.2 + 0.2 * q), 0.25 + 0.4 * q);
  } else {
    zeuSprite(pose, x, b.pe, sy);
    if (b.phase === 'fight' && pose === 'parado' && b.vez && b.passoT > -0.1 && b.passoT < 0.35 && (b.passo === 'parado' || b.passoT > 0.45)) { const p = zeuPonto(b, 'parado', ZEU_POSES.parado.mao); zeuLuz(p.x, p.y, h * 0.45, 0.6 * (1 - Math.max(0, b.passoT) / 0.35)); }   // outro raio nasce na mão dele
  }
  ctx.restore();
  if (fim && alpha > 0 && Math.random() < 0.5) zeuFaisca(b.x + (Math.random() - 0.5) * h * 0.5, b.pe - Math.random() * h * 0.8, 1, 70);
}
// raios no ar, cargas e símbolos (por cima dos barris: o jogador precisa ver sempre)
function zeuFX() {
  const b = boss;
  if (!b || b.kind !== 'zeus') return;
  if (b.brilho > 0 && b.onde) zeuLuz(b.onde.x, b.onde.y, 150, b.brilho * 1.3);
  if (b.phase !== 'fight') return;
  const deck = shipMetrics().deckY, base = zeuAltura() * 0.56;
  if (b.cargas) { const e = zeuEspada(); zeuLuz(CAP_X(), e.y, 70 + 16 * b.cargas, 0.10 * b.cargas + 0.04 * Math.sin(clock * 12), true); }
  // três raiozinhos aos pés do Jasper: quantos a espada já segurou
  const pl = 1 + 0.35 * Math.sin(Math.min(1, b.pulso / 0.5) * Math.PI), passo = 56, y = deck + 34;
  ctx.save(); ctx.fillStyle = 'rgba(10,14,26,0.55)'; rrect(CAP_X() - passo * 1.5 - 8, y - 20, passo * 3 + 16, 40, 20); ctx.fill(); ctx.restore();
  for (let i = 0; i < ZEU_CARGAS; i++) {
    const tem = i < b.cargas, x = CAP_X() + (i - 1) * passo;
    if (tem) zeuLuz(x, y, 30, 0.4);
    zeuDesenhaRaio(x, y, Math.PI * 0.72, 60 * (i === b.cargas - 1 ? pl : 1), tem ? 1 : 0.3, !tem);
  }
  if (b.passo === 'raio' && b.solta) {                                         // o raio a caminho cresce e brilha
    const v = zeuVoo(b); zeuLuz(v.x, v.y, base * (0.6 + 0.3 * v.u), 0.5); zeuDesenhaRaio(v.x, v.y, v.giro, base * (1.4 + 0.5 * v.u), 1);
  }
  if (b.passo === 'segura' && b.puxa && b.passoT < 0.28) {                     // a lâmina puxa o raio para ela
    const u = b.passoT / 0.28, e = zeuEspada(), x = b.puxa.x + (e.x - b.puxa.x) * u, yy = b.puxa.y + (e.y - b.puxa.y) * u;
    zeuLuz(x, yy, 60, 0.5); zeuDesenhaRaio(x, yy, Math.atan2(e.y - b.puxa.y, e.x - b.puxa.x), base * 1.2 * (1 - 0.6 * u), 1);
  }
  if (b.passo === 'devolve') {                                                 // os três raios de volta
    const e = zeuEspada(), d = zeuPonto(b, 'dano', ZEU_POSES.dano.mao), g = Math.atan2(d.y - e.y, d.x - e.x);
    for (let i = 0; i < ZEU_CARGAS; i++) {
      const u = (b.passoT - i * 0.12) / ZEU_VOO; if (u < 0 || u > 1) continue;
      const l = (i - 1) * 44 * Math.sin(u * Math.PI), x = e.x + (d.x - e.x) * u + l, yy = e.y + (d.y - e.y) * u;
      zeuLuz(x, yy, 80, 0.45); zeuDesenhaRaio(x, yy, g, base * 1.25, 1);
    }
  }
  if (b.volta) { zeuLuz(b.volta.x, b.volta.y, 54 + 5 * Math.sin(clock * 4), 0.5); chefeAlvo(b.volta); }
  if (b.alvo) { chefeAnel(b.alvo, Math.min(1, b.passoT / b.dur)); chefeAlvo(b.alvo); }
}
// o céu relampeja de vez em quando, atrás do templo
function zeuFundo(t, entry) {
  terraFundo(ZEU.fundo, [], t, entry);
  if (entry < 1) return;
  const F = terraFundoRet();
  ZEU_CLARAO.forEach((c, i) => {
    const u = (t + i * 2.3) % 4.7, a = u < 0.5 ? (1 - u / 0.5) * (0.6 + 0.4 * Math.sin(u * 30)) : 0;
    zeuLuz(F.x + c.x * F.w, F.y + c.y * F.h, F.w * 0.3, 0.3 * a, true);
  });
}

CHEFES_NOVOS.zeus = {
  nome: 'Zeus', aviso: 'Roube o raio!', vencido: 'Zeus derrotado!', tema: 'pedra', som: 'zeusEntra',
  hp: ZEU_HP, terra: true, carrega: zeuCarrega, reset: zeuReset, init: zeuInit, geom: zeuGeom, tick: zeuTick, fight: zeuFight,
  alvo: zeuAlvo, acerto: zeuAcerto, imune: b => !b.golpe,                      // só os raios devolvidos tiram vida
  licao: b => b.passo === 'raio' && b.passoT > 0.6,
  desenha: zeuDesenha, fx: zeuFX,
  fundoOk: () => minoOk(ZEU.fundo), fundo: zeuFundo
};

// ---------- Traduções ----------
const ZEU_TR = {
  en: { 'Roube o raio!': 'Steal the lightning!', 'Zeus derrotado!': 'Zeus defeated!', 'Raio roubado!': 'Lightning stolen!', 'Espada carregada!': 'Sword charged!', 'Devolva os raios!': 'Return the lightning!', 'Outro raio!': 'Another bolt!', 'Fúria do Olimpo!': 'Fury of Olympus!' },
  es: { 'Roube o raio!': '¡Roba el rayo!', 'Zeus derrotado!': '¡Zeus derrotado!', 'Raio roubado!': '¡Rayo robado!', 'Espada carregada!': '¡Espada cargada!', 'Devolva os raios!': '¡Devuelve los rayos!', 'Outro raio!': '¡Otro rayo!', 'Fúria do Olimpo!': '¡Furia del Olimpo!' },
  it: { 'Roube o raio!': 'Ruba il fulmine!', 'Zeus derrotado!': 'Zeus sconfitto!', 'Raio roubado!': 'Fulmine rubato!', 'Espada carregada!': 'Spada carica!', 'Devolva os raios!': 'Restituisci i fulmini!', 'Outro raio!': 'Un altro fulmine!', 'Fúria do Olimpo!': "Furia dell'Olimpo!" },
  fr: { 'Roube o raio!': 'Vole la foudre !', 'Zeus derrotado!': 'Zeus vaincu !', 'Raio roubado!': 'Foudre volée !', 'Espada carregada!': 'Épée chargée !', 'Devolva os raios!': 'Renvoie la foudre !', 'Outro raio!': 'Encore un éclair !', 'Fúria do Olimpo!': "Fureur de l'Olympe !" },
  ja: { 'Zeus': 'ゼウス', 'Roube o raio!': '雷を奪え！', 'Zeus derrotado!': 'ゼウスを倒した！', 'Raio roubado!': '雷を奪った！', 'Espada carregada!': '剣に雷が宿った！', 'Devolva os raios!': '雷を返せ！', 'Outro raio!': 'もう一発の雷！', 'Fúria do Olimpo!': 'オリンポスの怒り！' }
};
for (const l in ZEU_TR) if (typeof TRADUCOES !== 'undefined' && TRADUCOES[l]) for (const k in ZEU_TR[l]) if (!(k in TRADUCOES[l])) TRADUCOES[l][k] = ZEU_TR[l][k];
