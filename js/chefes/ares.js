// ======================================================
//  ARES (Capítulo 2, Arena da Guerra) — luta em terra (terra.js) com CONTRA-ATAQUE: LADO A LADO
//  - Jasper fica à esquerda e MORGANA luta junto, à direita. Ares ataca um ou o outro
//  - o símbolo aparece em cima de quem vai ser atacado, com o anel fechando; desenhado a tempo, essa pessoa defende o golpe
//  - não desenhou: 1 vida a menos e as defesas seguidas voltam a zero
//  - defesas seguidas (os escudinhos no chão) abrem a guarda dele: um símbolo no peito faz os DOIS golpearem juntos. SÓ isso tira vida dele
//  - demorou: ele levanta o escudo e basta mais uma defesa
//  - FASE 2 (depois do 2º golpe duplo): ataca os dois em seguida. O segundo símbolo só aparece quando o primeiro golpe acaba (pedido dele: nunca dois anéis juntos)
//  Artes: assets/images/chefes/ares/ (poses presas pelo meio dos pés; escudo.png = marcador) — scripts/ares_jogo.py
//  (carregue DEPOIS do minotauro.js, que tem a poeira e as fagulhas, e ANTES do game.js)
// ======================================================

// ---------- Ajustes ----------
const ARE_HP = 30;                     // vida
const ARE_GOLPE = 5;                   // quanto tira cada golpe duplo (6 vencem)
const ARE_DEFESAS = [2, 2];            // defesas seguidas para abrir a guarda (fase 1, fase 2)
const ARE_FASE2 = 0.67;                // fração da vida em que ele passa a atacar os dois
const ARE_DESCANSO = [0.9, 0.7];       // segundos entre um ataque e outro
const ARE_ATAQUE = [2.4, 2.2];         // segundos até a espada chegar (é o tempo para desenhar)
const ARE_SEGUNDO = 2.2;               // fase 2: segundos para defender o segundo golpe (contados depois do primeiro)
const ARE_VIRA = 0.45;                 // fase 2: respiro entre um golpe e o outro, enquanto ele se vira
const ARE_ABERTA = [3.0, 2.5];         // segundos com a guarda aberta
const ARE_BARRIS = [3, 3];             // barris que caem depois de cada golpe duplo
const ARE_ALTURA = 270;                // do pé à ponta do penacho (o Jasper tem 175)
const ARE_MOR_ALTURA = 170;            // Morgana
const ARE_PE_Y = 0.69;                 // onde ele pisa (fração da altura da arte do fundo)
const ARE_FOGO = [{ x: 0.262, y: 0.565 }, { x: 0.738, y: 0.565 }];   // os braseiros na arte do fundo
// cada pose: meio dos pés (x, em fração da imagem). As poses do Ares olham para a direita (menos a parada, que olha para a esquerda)
const ARE_POSES = { parado: 0.436, ergue: 0.478, golpe: 0.45, dano: 0.417 };
const ARE_MOR_POSES = { parada: 0.564, golpe: 0.649, dano: 0.435 };

// ---------- Imagens (só baixam quando a ilha dele começa) ----------
const ARE = {};
function areCarrega() {
  if (ARE.parado) return;
  const cria = p => { const i = new Image(); i.src = 'assets/images/' + p; return i; };
  for (const k in ARE_POSES) ARE[k] = cria('chefes/ares/ares-' + k + '.png');
  for (const k in ARE_MOR_POSES) ARE['mor-' + k] = cria('chefes/ares/morgana-' + k + '.png');
  vivoLiga(ARE.parado, 'ares/ares-parado'); vivoLiga(ARE['mor-parada'], 'ares/morgana-parada'); vivoLiga(ARE.ergue, 'ares/ares-ergue');
  ARE.escudo = cria('chefes/ares/escudo.png');
  ARE.fundo = cria('fundos/fundo-ares-base.jpg'); cenaLiga(ARE.fundo, 'ares', cria);
}

// ---------- Estado (fica no boss: some junto com ele) ----------
// passo: parado | ataque | recua | aberta | juntos | dano
// golpes = [{ quem: 'j' ou 'm', dur, alvo (símbolo) }]: o golpe do momento; outro = quem ele ataca em seguida (fase 2)
// alvo = símbolo que falta defender (lição do contra-ataque)
// choque = a espada batendo agora em alguém { quem, t, defendeu }; peito = símbolo da guarda aberta
function areReset() {}
function areInit(b) {
  areCarrega(); terraCarrega('espada'); licaoCarrega();
  const c = areCasa();
  Object.assign(b, { passo: 'parado', passoT: -0.5, fase2: false, golpes: [], alvo: null, peito: null, defesas: 0, pulso: 0, choque: null, x: c.x, pe: c.pe, dx: 0, golpe: false, cai: [], vez: 0, lado: Math.random() < 0.5 ? 'j' : 'm', usados: [], mor: { pose: 'parada', t: 0, dx: 0 }, corte: 0 });
}
function areAltura() { return Math.max(150, Math.min(areCasa().pe - 150, ARE_ALTURA)); }
function areCasa() { const F = terraFundoRet(), deck = shipMetrics().deckY; return { x: F.x + F.w / 2, pe: Math.min(F.y + F.h * ARE_PE_Y, deck - 100) }; }
const areAfasta = () => Math.min(W * 0.31, 220);                               // distância de cada um até o meio da tela
const areMorX = () => W / 2 + areAfasta();
function areGeom() { const h = areAltura(); return { w: h * 0.6, h: h, x: boss.x, y: boss.pe - h * 0.55, pe: boss.pe, bottom: boss.pe }; }
const areGolpeAtual = b => b.golpes.find(g => g.alvo && !g.alvo.doomed) || b.golpes.find(g => g.alvo) || null;
function arePose(b) {                  // [pose, virado para a esquerda?]
  if (b.phase === 'dying' || b.phase === 'out' || b.passo === 'dano' || b.passo === 'aberta' || b.passo === 'juntos') return ['dano', false];
  if (b.choque) return ['golpe', b.choque.quem === 'j'];
  if (b.passo === 'ataque') { const g = areGolpeAtual(b); if (g) return [b.passoT > g.dur - 0.14 ? 'golpe' : 'ergue', g.quem === 'j']; }
  return ['parado', false];
}
const arePeito = b => ({ x: b.x, y: b.pe - areAltura() * 0.42 });

// ---------- lógica ----------
function areVai(b, passo) { b.passo = passo; b.passoT = 0; }
function areLetra(b, text, col) { floaters.push({ x: W / 2, y: Math.max(150, areCasa().pe - areAltura() - 26), t: 0, text: text, col: col }); }
function areSorteia(b) {               // nunca um dos dois últimos símbolos
  const l = SYMBOLS.filter(s => !b.usados.includes(s)), s = l[Math.floor(Math.random() * l.length)];
  b.usados = [s].concat(b.usados).slice(0, 2); return s;
}
function areLugar(b, quem) {           // onde fica cada símbolo: em cima de quem vai ser atacado, ou no peito dele
  if (quem === 'peito') return arePeito(b);
  const y = shipMetrics().deckY - 175 - 42;
  return quem === 'j' ? { x: Math.max(46, CAP_X()), y: y } : { x: Math.min(W - 46, areMorX()), y: y };
}
function areNovo(b, quem) { const p = areLugar(b, quem); return { kind: 'alvoChefe', quem: quem, sym: areSorteia(b), x: p.x, y: p.y, doomed: false, t: 0 }; }
function areAtaca(b, f) {
  const q = b.lado = Math.random() < 0.72 ? (b.lado === 'j' ? 'm' : 'j') : b.lado;
  b.outro = f ? (q === 'j' ? 'm' : 'j') : null;
  areVai(b, 'ataque'); areErgue(b, q, ARE_ATAQUE[f]);
}
function areErgue(b, quem, dur) { b.lado = quem; b.passoT = 0; b.golpes = [{ quem: quem, dur: dur, alvo: areNovo(b, quem) }]; sfx('aresAviso'); }
function areMorgana(pose, t) { boss.mor.pose = pose; boss.mor.t = t; }

function areTick(dt) {
  const b = boss;
  if (!b || b.kind !== 'ares') return;
  const c = areCasa(); b.pe = c.pe;
  b.pulso = Math.max(0, b.pulso - dt); b.corte = Math.max(0, b.corte - dt);
  if (b.choque && (b.choque.t -= dt) <= 0) b.choque = null;
  if (b.mor.t > 0 && (b.mor.t -= dt) <= 0) b.mor.pose = 'parada';
  // Ares avança para quem ele ataca; Morgana avança no golpe duplo
  const [pose, esq] = arePose(b), vai = b.phase === 'fight' ? (pose === 'golpe' ? 40 : pose === 'ergue' ? 10 : 0) * (esq ? -1 : 1) : 0;
  b.dx += (vai - b.dx) * Math.min(1, dt * 14); b.x = c.x + b.dx;
  b.mor.dx += ((b.passo === 'juntos' ? -areAfasta() * 0.36 : 0) - b.mor.dx) * Math.min(1, dt * 13);
  if (b.phase !== 'fight') { b.golpes = []; b.alvo = b.peito = null; if (b.phase !== 'entry') b.defesas = 0; return; }
  for (const g of b.golpes) if (g.alvo) { const p = areLugar(b, g.quem); g.alvo.t += dt; g.alvo.x = p.x; g.alvo.y = p.y; }
  const g = areGolpeAtual(b); b.alvo = g ? g.alvo : null;
  if (b.peito) { const p = areLugar(b, 'peito'); b.peito.t += dt; b.peito.x = p.x; b.peito.y = p.y; }
}
function areFight(b, dt) {
  const f = b.fase2 ? 1 : 0;
  b.passoT += dt;
  for (const c of b.cai) c.in -= dt;
  for (const c of b.cai.filter(c => c.in <= 0)) { enemies.push({ x: c.x, y: BOSS_NASCE_Y, sym: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)], seed: Math.random() * 6.28 }); sfx('inimigoAgua'); }
  b.cai = b.cai.filter(c => c.in > 0);

  if (b.passo === 'parado') {
    if (b.passoT >= ARE_DESCANSO[f]) {
      areAtaca(b, f);
      if (b.vez++ === 0) areLetra(b, 'Defenda os dois!', '#FFE27A');
    }
  } else if (b.passo === 'ataque') {
    for (const g of b.golpes) if (g.alvo && b.passoT >= g.dur && !(g.alvo.doomed && b.passoT < g.dur + 0.5)) {   // a espada chegou (corte já a caminho ainda salva)
      g.alvo = null; b.defesas = 0; b.pulso = 0.5; lives--; shake = 0.45; sfx('vida'); sfx('aresGolpe');
      b.choque = { quem: g.quem, t: 0.45 };
      const p = areOnde(g.quem);
      if (g.quem === 'j') capReact('dano', 0.7); else areMorgana('dano', 0.8);
      minoFaisca(p.x, p.y, 16);
    }
    if (b.golpes.every(g => !g.alvo)) {
      if (!b.outro) return areVai(b, 'recua');
      b.vira = (b.vira || 0) + dt;
      if (b.vira >= ARE_VIRA) { const o = b.outro; b.outro = null; b.vira = 0; b.choque = null; areErgue(b, o, ARE_SEGUNDO); }
    }
  } else if (b.passo === 'recua') {
    if (b.passoT >= 0.55) {
      if (b.defesas < ARE_DEFESAS[f]) return areVai(b, 'parado');
      b.choque = null; areVai(b, 'aberta'); b.peito = areNovo(b, 'peito'); sfx('aresGuarda'); shake = 0.2;   // a guarda abriu
      areLetra(b, 'Agora, juntos!', '#FFD773'); minoPoeira(b.x + areAltura() * 0.3, b.pe - 6, 10);
    }
  } else if (b.passo === 'aberta') {
    if (b.passoT >= ARE_ABERTA[f] && !(b.peito && b.peito.doomed)) { b.peito = null; b.defesas = ARE_DEFESAS[f] - 1; areVai(b, 'parado'); }
  } else if (b.passo === 'juntos') {
    if (b.passoT >= 0.3) areLeva(b);
  } else if (b.passo === 'dano') {
    if (b.passoT >= 1.2) areVai(b, 'parado');
  }
}
// onde a espada dele bate
const areOnde = quem => { const y = shipMetrics().deckY - 92; return quem === 'j' ? { x: CAP_X() + 40, y: y } : { x: areMorX() - 48, y: y }; };
// os dois golpearam juntos
function areLeva(b) {
  const p = arePeito(b);
  minoFaisca(p.x, p.y, 30); b.corte = 0.35; shake = 0.4; impacto(0.35, [60, 40, 90]); sfx('aresDor');
  score += 1; scoreBump = 0.18; ganhaOuro(1); coins.push({ sx: p.x, sy: p.y, t: 0 });
  b.defesas = 0; areVai(b, 'dano');
  b.golpe = true; bossDamage(ARE_GOLPE); b.golpe = false;
  if (b.phase !== 'fight') return;
  if (!b.fase2 && b.hp <= b.max * ARE_FASE2) { b.fase2 = true; areLetra(b, 'Ares ataca os dois!', '#FF8A5A'); sfx('aresEntra'); }
  const n = ARE_BARRIS[b.fase2 ? 1 : 0], ini = Math.random();
  b.cai = Array.from({ length: n }, (_, i) => ({ in: 0.4 + i * 0.7, x: 46 + (W - 92) * (((i + ini) / n) % 1) }));
}
// o golpe do jogador chegou (popEnemy do game.js)
function areAcerto(t) {
  const b = boss;
  if (b.phase !== 'fight') return;
  if (t === b.peito && b.passo === 'aberta') {
    b.peito = null; capReact('golpe', CORTE_POSE); areMorgana('golpe', 0.55); sfx('aresJuntos'); areVai(b, 'juntos');
    return;
  }
  const g = b.golpes.find(g => g.alvo === t);
  if (!g || b.passo !== 'ataque') return;
  const p = areOnde(g.quem);                                                    // defendeu: as lâminas se chocam
  g.alvo = null; b.choque = { quem: g.quem, t: 0.38 }; b.defesas++; b.pulso = 0.5;
  if (g.quem === 'm') areMorgana('golpe', 0.38); else capReact('golpe', CORTE_POSE);
  sfx('contraAtaque'); impacto(0.2, 50); minoFaisca(p.x, p.y, 16);
  score += 1; scoreBump = 0.18; ganhaOuro(1); coins.push({ sx: t.x, sy: t.y, t: 0 });
}
function areAlvo(sym) {
  const b = boss;
  if (b.phase !== 'fight') return null;
  for (const a of b.golpes.map(g => g.alvo).concat(b.peito)) if (a && !a.doomed && a.sym === sym) return a;
  return null;
}

// ---------- desenho ----------
function areSprite(im, px, h, x, pe, esq, sy) {
  if (!minoOk(im)) return;
  const w = h * im.naturalWidth / im.naturalHeight;
  ctx.save(); ctx.translate(x, pe); ctx.scale(esq ? -1 : 1, sy); vivoPinta(im, -w * px, -h, w, h); ctx.restore();
}
const ARE_CHEGA = 1.0;                 // segundos da entrada em que ele salta na arena
function areDesenha() {
  const b = boss;
  if (b.phase === 'entry' && b.t < ARE_CHEGA) return;
  const [pose, esq] = arePose(b), im = minoOk(ARE[pose]) ? ARE[pose] : ARE.parado, k = areAltura() / 640, fim = b.phase === 'dying' || b.phase === 'out' ? (b.phase === 'out' ? 2.6 + b.outT : b.dyingT) : 0;
  let alpha = 1, x = b.x, pe = b.pe, sy = vivoOk(im) ? 1 : 1 + Math.sin(b.t * 2.1) * 0.008;
  if (!minoOk(im)) return;
  if (b.phase === 'entry') {                                                   // salta das arquibancadas e cai na areia
    const u = (b.t - ARE_CHEGA) / 0.32;
    if (u < 1) { pe -= (1 - u * u) * (b.pe + 40); alpha = Math.min(1, u * 5); }
    else { sy = 1 - 0.1 * Math.max(0, 1 - (u - 1) * 1.6); if (!b.caiu) { b.caiu = true; shake = 0.4; minoPoeira(x - 40, b.pe - 4, 14); minoPoeira(x + 40, b.pe - 4, 14); } }
  }
  if (fim) { alpha = Math.max(0, 1 - Math.max(0, fim - 1.5) / 1.0); sy = 1 - 0.05 * bossEase(fim / 1.4); }
  if (b.phase === 'fight') {
    if (b.hurt > 0 || (b.passo === 'dano' && b.passoT < 0.5)) x += Math.sin(clock * 80) * 4;
    if (pose === 'ergue') x += Math.sin(b.passoT * 34) * 0.9;
    if (b.passo === 'aberta') sy += Math.sin(clock * 9) * 0.012;                // sem fôlego
  }
  ctx.save(); ctx.globalAlpha = alpha;
  terraSombra(x, b.pe - 5, areAltura() * 0.3 * (pe < b.pe ? 0.5 : 1), 0.75);
  areSprite(im, ARE_POSES[pose], im.naturalHeight * k, x, pe, esq, sy);
  ctx.restore();
}
// Morgana (na mesma linha do Jasper): entra correndo pela direita e sai de cena com o fim da luta
function areDesenhaMorgana(b) {
  const deck = shipMetrics().deckY, k = ARE_MOR_ALTURA / 440, im = minoOk(ARE['mor-' + b.mor.pose]) ? ARE['mor-' + b.mor.pose] : ARE['mor-parada'];
  if (!minoOk(im)) return;
  const ent = b.phase === 'entry' ? bossEase((b.t - 0.35) / 0.8) : 1, anda = ent < 1 ? Math.abs(Math.sin(b.t * 13)) * 7 : 0;
  const x = areMorX() + b.mor.dx + (1 - ent) * (W - areMorX() + 90) + (b.mor.pose === 'dano' ? Math.sin(clock * 60) * 3 * Math.min(1, b.mor.t / 0.7) : 0);
  ctx.save(); if (b.phase === 'out') ctx.globalAlpha = Math.max(0, 1 - b.outT * 1.6);
  terraSombra(x, deck + 3, 44, 1);
  areSprite(im, ARE_MOR_POSES[b.mor.pose], im.naturalHeight * k, x, deck + 4 - anda - terraPulo, false, vivoOk(im) ? 1 : 1 + Math.sin(b.t * 2.6) * 0.008);
  ctx.restore();
}
// por cima dos barris: Morgana, os escudinhos, os símbolos e o corte em X
function areFX() {
  const b = boss;
  if (!b || b.kind !== 'ares') return;
  areDesenhaMorgana(b);
  if (b.phase !== 'fight') return;
  const deck = shipMetrics().deckY, n = ARE_DEFESAS[b.fase2 ? 1 : 0], passo = 48, y = deck + 36, im = ARE.escudo;
  // escudinhos entre os dois: quantas defesas seguidas faltam
  ctx.save(); ctx.fillStyle = 'rgba(16,12,8,0.5)'; rrect(W / 2 - passo * n / 2 - 8, y - 23, passo * n + 16, 46, 23); ctx.fill(); ctx.restore();
  if (minoOk(im)) for (let i = 0; i < n; i++) {
    const tem = i < b.defesas, h = 38 * (tem && i === b.defesas - 1 ? 1 + 0.35 * Math.sin(Math.min(1, b.pulso / 0.5) * Math.PI) : 1), w = h * im.naturalWidth / im.naturalHeight;
    ctx.save(); ctx.globalAlpha = tem ? 1 : 0.38; ctx.drawImage(im, W / 2 + (i - (n - 1) / 2) * passo - w / 2, y - h / 2, w, h); ctx.restore();
  }
  if (b.corte > 0) {                                                           // as duas lâminas cruzadas no peito dele
    const p = arePeito(b), u = 1 - b.corte / 0.35, t = 82 * Math.min(1, u * 3), a = Math.min(1, (1 - u) * 2);
    ctx.save(); ctx.translate(p.x, p.y); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const s of [1, -1]) espadaLamina(Array.from({ length: 9 }, (_, i) => { const q = i / 8 * 2 - 1; return { x: s * q * t, y: q * t * 0.8 - (1 - q * q) * 10 }; }), a, LAMINA_LARG * 2);
    ctx.restore();
  }
  if (b.peito) { areLuz(b.peito.x, b.peito.y, 62 + 5 * Math.sin(clock * 5), 0.5); chefeAnel(b.peito, Math.min(1, b.passoT / ARE_ABERTA[b.fase2 ? 1 : 0])); chefeAlvo(b.peito); }
  for (const g of b.golpes) if (g.alvo) { chefeAnel(g.alvo, Math.min(1, b.passoT / g.dur)); chefeAlvo(g.alvo); }
}
function areLuz(x, y, r, a) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, 'rgba(255,214,130,' + a + ')'); g.addColorStop(1, 'rgba(255,214,130,0)');
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore();
}

CHEFES_NOVOS.ares = {
  nome: 'Ares', aviso: 'Lutem lado a lado!', vencido: 'Ares derrotado!', tema: 'pedra', som: 'aresEntra',
  hp: ARE_HP, terra: true, carrega: areCarrega, reset: areReset, init: areInit, geom: areGeom, tick: areTick, fight: areFight,
  alvo: areAlvo, acerto: areAcerto, imune: b => !b.golpe,                      // só o golpe duplo tira vida
  licao: b => b.passo === 'ataque' && b.passoT > 0.6,
  desvio: b => areAfasta() * (b.passo === 'juntos' ? 0.64 : 1),                 // o Jasper fica à esquerda e avança no golpe duplo (terra.js)
  pulo: b => b.passo === 'juntos' ? 62 : 0,                                    // os dois saltam para golpear
  parceiro: t => t.quem === 'm' && { mao: { x: areMorX() - 60, y: shipMetrics().deckY - 92 }, golpe: () => areMorgana('golpe', 0.6) },   // quem defende a Morgana é ela mesma (terra.js)
  desenha: areDesenha, fx: areFX,
  fundoOk: () => minoOk(ARE.fundo), fundo: (t, entry) => terraFundo(ARE.fundo, ARE_FOGO, t, entry)
};

// ---------- Traduções ----------
const ARE_TR = {
  en: { 'Lutem lado a lado!': 'Fight side by side!', 'Ares derrotado!': 'Ares defeated!', 'Defenda os dois!': 'Defend both of you!', 'Agora, juntos!': 'Now, together!', 'Ares ataca os dois!': 'Ares attacks you both!' },
  es: { 'Lutem lado a lado!': '¡Luchen codo con codo!', 'Ares derrotado!': '¡Ares derrotado!', 'Defenda os dois!': '¡Defiende a los dos!', 'Agora, juntos!': '¡Ahora, juntos!', 'Ares ataca os dois!': '¡Ares ataca a los dos!' },
  it: { 'Lutem lado a lado!': 'Combattete fianco a fianco!', 'Ares derrotado!': 'Ares sconfitto!', 'Defenda os dois!': 'Difendi entrambi!', 'Agora, juntos!': 'Ora, insieme!', 'Ares ataca os dois!': 'Ares attacca entrambi!' },
  fr: { 'Ares': 'Arès', 'Lutem lado a lado!': 'Battez-vous côte à côte !', 'Ares derrotado!': 'Arès vaincu !', 'Defenda os dois!': 'Protège les deux !', 'Agora, juntos!': 'Maintenant, ensemble !', 'Ares ataca os dois!': 'Arès vous attaque tous les deux !' },
  ja: { 'Ares': 'アレス', 'Lutem lado a lado!': '肩を並べて戦え！', 'Ares derrotado!': 'アレスを倒した！', 'Defenda os dois!': '二人とも守れ！', 'Agora, juntos!': '今だ、一緒に！', 'Ares ataca os dois!': 'アレスが二人を狙う！' }
};
for (const l in ARE_TR) if (typeof TRADUCOES !== 'undefined' && TRADUCOES[l]) for (const k in ARE_TR[l]) if (!(k in TRADUCOES[l])) TRADUCOES[l][k] = ARE_TR[l][k];
