// ======================================================
//  Chefes: Sereia Traiçoeira e Capitão Fantasma (sorteados)
//  Carrega DEPOIS de simbolos.js e fundo-sereia.js e ANTES de game.js
//  (usa variáveis do game.js: ctx, W, H, clock, enemies, gold, etc.)
// ======================================================

// ---------- Ajustes (mexa aqui para equilibrar) ----------
const BOSS_MIN = 40;         // o chefe aparece depois de um número ALEATÓRIO de estouros,
const BOSS_MAX = 90;         // sorteado entre esses dois valores (vale para o 1º e para os próximos)
const BOSS_POINTS = 25;        // pontos por derrotar o chefe
const BOSS_REWARD = 15;      // moedas de prêmio ao derrotar
const SEREIA_HP = 24;        // vida da Sereia (cada concha destruída tira 1)
const BOSS_ENTRY = 2.4;      // segundos da entrada com o fundo girando
const GHOST_HP = Math.round(SEREIA_HP * 1.25);   // o Capitão Fantasma tem 25% a mais de vida
const BLUR_TIME = 4;         // segundos de visão embaçada depois da poção
const BLUR_STRENGTH = 5;     // maior = mais embaçado (3 a 8)
const SHELL_W = 88;          // largura da concha na tela
const SHELL_TILE = 34;       // tamanho do símbolo em cima da concha
const CAPANGA_W = 118;       // largura do capanga (tripulação do Capitão Fantasma)
const CAPANGA_TILE = 33;     // tamanho do símbolo no escudo do capanga
const CAPANGA_SHIELD = -0.249; // altura do centro do escudo (fração da altura, a partir do centro da imagem) — ajuste se trocar a imagem
const CAPANGA_SHIELD_X = -0.022; // posição do escudo na horizontal (fração da largura)

// ---------- Caranguejo Guardião (chefe do tesouro: raro, não ataca, foge com o tempo) ----------
const CARANG_CHANCE = 0.2;    // chance de o chefe sorteado ser o Caranguejo (os outros dividem o resto)
const CARANG_HP = 20;         // vida (cada moedinha estourada tira 1)
const CARANG_TEMPO = 25;      // segundos até ele fugir com o tesouro
const CARANG_REWARD = 20;     // moedas ao derrotar (era 50; 15-12 ele pediu para a ilha não virar fazenda de ouro)
const CARANG_POR_MOEDINHA = 2;   // moedas por moedinha estourada (em vez de 1; era 3)
const CARANG_CASCO = [5, 8];  // a cada quantos segundos ele se esconde na carapaça (sorteado)
const CARANG_CASCO_DUR = 2;   // quanto tempo fica escondido (imune)
const CARANG_SPAWN = 0.75;    // segundos entre uma moedinha e outra
const MOEDINHA_W = 112;       // largura da imagem da moedinha (com braços e pernas)
const MOEDINHA_TILE = 32;     // tamanho do símbolo na moedinha
const MOEDINHA_FACE = { x: 0.05, y: -0.11 };  // centro da face da moeda, a partir do meio da imagem (fração da largura/altura)

// ---------- Tubarão Acorrentado (bote que engole os esqueletos e cospe de volta) ----------
const TUBARAO_HP = 32;        // vida (o mais resistente dos chefes)
const BOTE_INTERVALO = [4.5, 6];   // segundos entre um bote e outro (sorteado)
const BOTE_IDA_E_VOLTA = true;     // depois de atravessar, ele volta pelo outro lado em outra fileira
const CUSPE_MULTIPLICA = 2;        // cada esqueleto engolido volta como 2
const CURA_POR_MORDIDA = 1;        // vida que ele recupera por esqueleto engolido
const TUB_W0 = 1068;          // largura da pose 'parado' (referência de escala)
const TUB_COMPR = { parado: 1068, preparando: 1100, bote: 1200 };   // comprimento do corpo em cada imagem (deixa o tubarão do mesmo tamanho em todas)
const BOTE_TEMPO = 0.9;       // segundos atravessando a tela
const BOTE_FAIXA = 85;        // altura (px) da faixa que ele engole no bote
const CUSPIR_DEPOIS = 2;      // segundos até cuspir de volta o que engoliu
const PEIXE_W = 130;          // largura do esqueleto de peixe
const PEIXE_TILE = 32;        // tamanho do símbolo nas costelas
const PEIXE_FACE = { x: -0.005, y: 0.047 };   // centro do espaço do símbolo (fração da largura/altura a partir do meio) — ajuste se trocar a imagem

// ---------- Imagens ----------
function bossImg(name) { const i = new Image(); i.src = 'assets/images/chefes/' + name; return i; }
const SEREIA_POSES = {
  // ax, ay = ponto do peito (mantém o corpo no mesmo lugar ao trocar de pose)
  parada:     { img: bossImg('sereia/sereia-parada.png'),     ax: 225, ay: 235 },
  preparando: { img: bossImg('sereia/sereia-preparando.png'), ax: 205, ay: 235 },
  arremesso:  { img: bossImg('sereia/sereia-arremesso.png'),  ax: 225, ay: 245 }
};
// Capitão Fantasma: ax, ay = fivela do cinto (âncora do corpo)
const FANT_POSES = {
  parado:     { img: bossImg('fantasma/capitao-fantasma-parado.png'),     ax: 262, ay: 435 },
  preparando: { img: bossImg('fantasma/capitao-fantasma-preparando.png'), ax: 275, ay: 383 },
  ataque:     { img: bossImg('fantasma/capitao-fantasma-ataque.png'),     ax: 232, ay: 400 }
};
const FANT_H = 680;          // altura de referência do desenho (para escala)
const trocaImg = bossImg('fantasma/maldicao-troca.png');     // redemoinho que aparece no escudo quando o símbolo troca (opcional)
const maldicaoImg = bossImg('fantasma/maldicao-onda.png');   // opcional: sem o arquivo, desenha um arco de luz
// a onda em vídeo: folha de 16 quadros (4x4), só baixa quando a luta dele começa. larg = largura da maldicao-onda.png dentro do quadro; cx,cy = centro dela
const MALDICAO_V = { w: 720, h: 368, larg: 665, cx: 360, cy: 210, n: 16, img: null };
const capangaImg = bossImg('fantasma/capanga.png');    // opcional: sem o arquivo, desenha um capanga provisório
const potionImg = bossImg('sereia/pocao.png');
const shellImg = bossImg('sereia/concha.png');
const CARANG_POSES = { parado: bossImg('caranguejo/caranguejo-parado.png'), fugindo: bossImg('caranguejo/caranguejo-fugindo.png'), fechado: bossImg('caranguejo/caranguejo-fechado.png') };
const TUB_POSES = { parado: bossImg('tubarao/tubarao-parado.png'), preparando: bossImg('tubarao/tubarao-preparando.png'), bote: bossImg('tubarao/tubarao-bote.png') };
const peixeImg = bossImg('tubarao/esqueleto-peixe.png');   // opcional: sem o arquivo, desenha um esqueleto provisório
const CARANG_W0 = 893;       // largura da pose 'parado' (referência de escala)
const moedinhaCorrida = bossImg('caranguejo/moeda-corrida.png');   // animação de corrida: 6 quadros lado a lado (usada se existir)
const CORRIDA_QUADROS = 6;
const CORRIDA_FACE = { x: 0.042, y: -0.092 };            // centro da face em cada quadro, a partir do meio do quadro
// onde fica a poção na mão (nas imagens originais)
const POTION_IN_HAND = { x: 50, y: 88 };    // pose "preparando"
const HAND_THROW = { x: 415, y: 248 };      // pose "arremesso"

// ---------- Estado ----------
let boss = null;             // chefe ativo (ou null)
let warnStart = -1;           // quando o aviso 'Algo se aproxima' começou
let bossPending = false;     // hora do chefe: barris pararam, esperando a tela limpar
let nextBossAt = 0;
let potions = [];            // poções voando
let splashes = [];           // respingos roxos
let blurT = 0, blurMix = 0;  // tempo restante de embaçado / intensidade suave 0..1
let potionFlash = 0;
let curses = [];             // ondas de maldição do Capitão Fantasma
let curseFlash = 0;

// sorteia em qual estouro o próximo chefe aparece
function rollBossAt(from) {
  return from + BOSS_MIN + Math.floor(Math.random() * (BOSS_MAX - BOSS_MIN + 1));
}

const CHEFES_TODOS = ['sereia', 'fantasma', 'caranguejo', 'tubarao', 'kraken', 'baleia', 'tartaruga', 'enguia', 'musico', 'bruxa', 'medusa', 'minotauro', 'ciclope', 'hidra', 'cerbero', 'zeus', 'hades', 'ares', 'afrodite', 'poseidon'];
// chefes do Capítulo 2 em diante: cada um se registra no próprio arquivo (ex.: medusa.js) com
// nome, aviso, vencido, tema, som, hp, terra (luta a pé: terra.js), carrega, reset, init, geom, tick, fight, desenha, fx, fundoOk e fundo
// opcionais: alvo(sym) e acerto(t) = símbolo no próprio chefe; imune(b) = quando os acertos não tiram vida dele (minotauro.js)
const CHEFES_NOVOS = {};
let chefesFaltam = [], ultimoChefe = null;   // chefes que ainda não apareceram nesta partida

// chefes que podem ser sorteados no Mar Sem Fim (modo infinito): só os já vencidos no modo história (ilhas.js)
function chefesSorteaveis() {
  const v = typeof chefesDoInfinito === 'function' ? chefesDoInfinito() : CHEFES_TODOS.slice();
  return v.length ? v : CHEFES_TODOS.filter(k => !CHEFES_NOVOS[k]);   // (lista vazia só acontece no teste com ?boss)
}
function chefeNaPartida() {   // vai ter chefe nesta partida?
  if (TESTE_AQUI && /[?&]boss/.test(location.search)) return true;
  if (typeof modoJogo !== 'undefined' && modoJogo === 'historia') return true;
  return typeof chefesDoInfinito !== 'function' || chefesDoInfinito().length > 0;
}

function resetBoss() {
  chefesFaltam = chefesSorteaveis(); ultimoChefe = null;
  if (typeof krakenReset === 'function') krakenReset();
  if (typeof baleiaReset === 'function') baleiaReset();
  if (typeof tartarugaReset === 'function') tartarugaReset();
  if (typeof enguiaReset === 'function') enguiaReset();
  if (typeof musicoReset === 'function') musicoReset();
  if (typeof bruxaReset === 'function') bruxaReset();
  for (const k in CHEFES_NOVOS) CHEFES_NOVOS[k].reset();
  terraReset();   // (terra.js)
  const novo = typeof modoJogo !== 'undefined' && (modoJogo === 'historia' ? (ILHAS[ilhaAtual] ? [ilhaChefeLuta(ilhaAtual)] : []) : chefesFaltam);   // artes dos chefes novos: só baixam quando podem aparecer
  if (novo) for (const k of novo) if (CHEFES_NOVOS[k]) { CHEFES_NOVOS[k].carrega(); if (CHEFES_NOVOS[k].terra) terraCarrega(); }
  boss = null; bossPending = false; potions = []; splashes = [];
  blurT = 0; blurMix = 0; potionFlash = 0; curses = []; curseFlash = 0;
  nextBossAt = TESTE_AQUI && /[?&]boss/.test(location.search) ? 1                    // ?boss no endereço = chefe logo (teste)
    : (typeof modoJogo !== 'undefined' && modoJogo === 'historia') ? ilhaBarris()   // ilha: o chefe dela vem depois de X de ouro (ilhas.js)
    : chefeNaPartida() ? rollBossAt(0) : Infinity;
}

const bossEase = u => 1 - Math.pow(1 - Math.min(Math.max(u, 0), 1), 3);
const easeBack = u => { u = Math.min(Math.max(u, 0), 1); const c = 1.70158; return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); };

// sorteia o chefe (?boss=fantasma ou ?boss=sereia no endereço força um deles, para teste)
// nome do chefe na tela: no Cap. 2 a ilha tem o nome do chefe dela (enquanto luta um chefe provisório do Cap. 1)
function chefeNomeTela(padrao) {
  if (typeof modoJogo !== 'undefined' && modoJogo === 'historia' && ILHAS[ilhaAtual] && ILHAS[ilhaAtual].nome) return ILHAS[ilhaAtual].nome;
  return padrao;
}
function pickBossKind() {
  const m = TESTE_AQUI && /[?&]boss=(\w+)/.exec(location.search);
  if (m && CHEFES_TODOS.includes(m[1])) return m[1];
  if (typeof modoJogo !== 'undefined' && modoJogo === 'historia') return ilhaChefeLuta(ilhaAtual);   // ilha: sempre o chefe dela (ilhas.js; no Cap. 2, o provisório)
  // Mar Sem Fim: na mesma partida nenhum chefe repete até todos aparecerem (depois começa outra rodada)
  const lista = chefesSorteaveis();
  if (lista.length === 1) { ultimoChefe = lista[0]; return lista[0]; }
  chefesFaltam = chefesFaltam.filter(k => lista.includes(k));
  if (!chefesFaltam.length) chefesFaltam = lista.filter(k => k !== ultimoChefe);
  const outros = chefesFaltam.filter(k => k !== 'caranguejo');
  const k = chefesFaltam.includes('caranguejo') && (!outros.length || Math.random() < CARANG_CHANCE) ? 'caranguejo' : outros[Math.floor(Math.random() * outros.length)];
  chefesFaltam = chefesFaltam.filter(x => x !== k);
  if (!chefesFaltam.length) chefesFaltam = lista.filter(x => x !== k);   // nova rodada (sem repetir o que acabou de sair)
  ultimoChefe = k;
  return k;
}
function startBoss() {
  const kind = pickBossKind(), novo = CHEFES_NOVOS[kind];
  const hp = novo ? novo.hp : kind === 'fantasma' ? GHOST_HP : kind === 'caranguejo' ? CARANG_HP : kind === 'tubarao' ? TUBARAO_HP : kind === 'kraken' ? KRAKEN_HP_FASE : kind === 'baleia' ? BALEIA_HP : kind === 'tartaruga' ? TARTARUGA_HP : kind === 'enguia' ? ENGUIA_HP : kind === 'musico' ? MUSICO_HP : kind === 'bruxa' ? BRUXA_HP : SEREIA_HP;
  boss = {
    kind: kind, phase: 'entry', t: 0,
    hp: hp, max: hp, shownHp: 0, trail: 0,
    pose: kind === 'sereia' ? 'parada' : 'parado', poseT: 0, atkIn: 3.5,
    hurt: 0, dyingT: 0, outT: 0, spawnIn: 1,
    tempo: CARANG_TEMPO, cascoIn: CARANG_CASCO[0], fleeT: 0, fugiu: false,
    vermelho: 0, bote: null, engolidos: []
  };
  if (kind === 'poseidon' && typeof modoJogo !== 'undefined' && modoJogo === 'historia') conqSelo('oceano');   // chegou ao reino dele (conquistas.js)
  bossPending = false;
  enemies = [];
  spawnIn = 1;
  if (kind === 'fantasma' && !MALDICAO_V.img) MALDICAO_V.img = bossImg('fantasma/maldicao-video.webp');
  vivoDoChefe(kind);                         // a pose parada respira e pisca (vivos.js)
  if (kind === 'kraken') krakenInit(boss);   // (kraken.js)
  if (kind === 'baleia') baleiaInit(boss);   // (baleia.js)
  if (kind === 'tartaruga') tartarugaInit(boss);   // (tartaruga.js)
  if (kind === 'enguia') enguiaInit(boss);   // (enguia.js)
  if (kind === 'musico') musicoInit(boss);   // (musico.js)
  if (kind === 'bruxa') bruxaInit(boss);   // (bruxa.js)
  if (novo) { novo.init(boss); sfx(novo.som); }
  else if (kind === 'sereia') sfx('sereiaEntra'); else if (kind === 'caranguejo') sfx('caranguejoEntra'); else if (kind === 'tubarao') sfx('tubaraoEntra'); else if (kind === 'kraken') sfx('krakenEntra'); else if (kind === 'baleia') sfx('baleiaEntra'); else if (kind === 'tartaruga') sfx('tartarugaEntra'); else if (kind === 'enguia') sfx('enguiaEntra'); else if (kind === 'musico') sfx('musicoEntra'); else if (kind === 'bruxa') sfx('bruxaEntra'); else sfx('fantasmaEntra');   // (a risada só toca se o arquivo existir)
}

// posição do Capitão Fantasma na tela
function ghostGeom() {
  const s = Math.min(Math.max(H * 0.27, 150), 215) / FANT_H;
  const sway = Math.sin(boss.t * 0.9) * Math.min(W * 0.1, 44);
  const bob = Math.sin(boss.t * 1.8) * 8;
  return { s: s, x: W / 2 + sway, y: 118 + 435 * s + bob, bottom: 118 + 690 * s };
}
function bossGeom() { return CHEFES_NOVOS[boss.kind] ? CHEFES_NOVOS[boss.kind].geom() : boss.kind === 'fantasma' ? ghostGeom() : boss.kind === 'caranguejo' ? carangGeom() : boss.kind === 'tubarao' ? tubGeom() : boss.kind === 'kraken' ? krakenGeom() : boss.kind === 'baleia' ? baleiaGeom() : boss.kind === 'tartaruga' ? tartarugaGeom() : boss.kind === 'enguia' ? enguiaGeom() : boss.kind === 'musico' ? musicoGeom() : boss.kind === 'bruxa' ? bruxaGeom() : sereiaGeom(); }

// posição do Tubarão no alto da tela (nadando de um lado para o outro)
function tubGeom() {
  const w = Math.min(W * 0.62, 260), s = w / TUB_W0, h = 845 * s;
  const sway = Math.sin(boss.t * 0.8) * Math.min(W * 0.16, 70);
  const bob = Math.sin(boss.t * 1.7) * 7;
  const y = 120 + h / 2;
  return { s: s, w: w, h: h, x: W / 2 + sway, y: y + bob, bottom: y + h / 2 };
}

// posição do Caranguejo: anda de lado de um canto ao outro (caranguejo anda de lado!)
function carangGeom() {
  const w = Math.min(W * 0.62, 270), s = w / CARANG_W0, h = 553 * s;
  const sway = Math.sin(boss.t * 1.3) * Math.min(W * 0.2, 90);
  const bob = Math.abs(Math.sin(boss.t * 7)) * -4;                 // passinhos
  const y = 142 + h / 2;   // abaixo da barra do tempo (os olhos não cobrem a ampulheta)
  return { s: s, w: w, h: h, x: W / 2 + sway, y: y + bob, bottom: y + h / 2 };
}

// posição e tamanho da Sereia na tela
function sereiaGeom() {
  const s = Math.min(Math.max(H * 0.26, 140), 210) / 610;
  const sway = Math.sin(boss.t * 1.1) * Math.min(W * 0.12, 50);
  const bob = Math.sin(boss.t * 2.2) * 6;
  return { s: s, x: W / 2 + sway, y: 120 + 235 * s + bob, bottom: 120 + 615 * s };
}

// ---------- Lógica (chamada pelo update do game.js) ----------
// devolve true quando o chefe está no comando (então os barris não nascem)
function bossUpdate(dt) {
  // efeitos que existem mesmo sem chefe
  blurT = Math.max(0, blurT - dt);
  blurMix += ((blurT > 0 ? 1 : 0) - blurMix) * Math.min(1, dt * 6);
  potionFlash = Math.max(0, potionFlash - dt);
  if (typeof krakenTick === 'function') krakenTick(dt);
  if (typeof baleiaTick === 'function') baleiaTick(dt);
  if (typeof tartarugaTick === 'function') tartarugaTick(dt);
  if (typeof enguiaTick === 'function') enguiaTick(dt);
  if (typeof musicoTick === 'function') musicoTick(dt);
  if (typeof bruxaTick === 'function') bruxaTick(dt);
  for (const k in CHEFES_NOVOS) CHEFES_NOVOS[k].tick(dt);
  terraTick(dt);   // desembarque (terra.js)
  impactoTick(dt);   // quedas e fúria (impacto.js)
  splashes.forEach(s => s.t += dt);
  splashes = splashes.filter(s => s.t < 0.9);
  for (const p of potions) {
    p.t += dt;
    if (!p.done && p.t >= p.dur) { p.done = true; potionLanded(p); }
  }
  potions = potions.filter(p => !p.done);
  curseFlash = Math.max(0, curseFlash - dt);
  for (const cu of curses) {
    cu.t += dt;
    if (!cu.done && cu.t >= 0.45) { cu.done = true; curseHit(); }
  }
  curses = curses.filter(cu => cu.t < 1.0);
  enemies.forEach(e => { if (e.swap > 0) e.swap = Math.max(0, e.swap - dt); });

  if (!boss) {
    if (!bossPending && gold >= nextBossAt && !subOcupado()) { bossPending = true; sfx(temSom('entraChefe') ? 'entraChefe' : 'chefeAviso'); }   // 'Algo se aproxima...' (o subchefe da ilha vem antes: subchefes.js)
    if (bossPending && enemies.length === 0 && (typeof cargaChefePronto !== 'function' || cargaChefePronto())) startBoss();   // (espera as imagens do chefe chegarem: carregando.js)
    return bossPending || !!boss;
  }

  const b = boss;
  if (b.pula && b.phase !== 'entry') b.pula = false;
  b.t += dt * (b.pula ? ENTRADA_PRESSA : 1);   // tocou na tela: a entrada corre (cena.js)
  b.hurt = Math.max(0, b.hurt - dt);
  if (b.kind === 'tubarao') {             // água vermelha: sobe no bote, volta devagar
    const alvo = b.phase === 'fight' && (b.pose === 'preparando' || b.pose === 'bote') ? 1 : 0;
    b.vermelho += (alvo - b.vermelho) * Math.min(1, dt * (alvo ? 4 : 1.2));
  }
  enemies.forEach(e => { if (e.born !== undefined) e.born += dt; });
  moedinhasFugindo(dt);
  enemies.forEach(e => { if (e.vx && !e.doomed) { e.x += e.vx * dt; if (e.x < 34 || e.x > W - 34) { e.vx *= -1; e.x = Math.min(W - 34, Math.max(34, e.x)); } } });   // moedinhas correndo de lado

  if (b.phase === 'entry') {
    b.shownHp = b.trail = b.max * Math.min(1, Math.max(0, (b.t - 0.6) / 1.2));
    if (b.t >= BOSS_ENTRY) { b.phase = 'fight'; b.atkIn = 3.5; }
  } else if (b.phase === 'fight') {
    b.shownHp += (b.hp - b.shownHp) * Math.min(1, dt * 10);
    b.trail += (b.hp - b.trail) * Math.min(1, dt * 2);

    if (CHEFES_NOVOS[b.kind]) { CHEFES_NOVOS[b.kind].fight(b, dt); return true; }
    if (b.kind === 'caranguejo') { carangFight(b, dt); return true; }
    if (b.kind === 'tubarao') { tubFight(b, dt); return true; }
    if (b.kind === 'kraken') { krakenFight(b, dt); return true; }
    if (b.kind === 'baleia') { baleiaFight(b, dt); return true; }
    if (b.kind === 'tartaruga') { tartarugaFight(b, dt); return true; }
    if (b.kind === 'enguia') { enguiaFight(b, dt); return true; }
    if (b.kind === 'musico') { musicoFight(b, dt); return true; }
    if (b.kind === 'bruxa') { bruxaFight(b, dt); return true; }
    // ciclo de ataque: parada -> preparando (aviso) -> ataque
    const gh = b.kind === 'fantasma';
    const P0 = gh ? 'parado' : 'parada', P2 = gh ? 'ataque' : 'arremesso';
    if (b.pose === P0) {
      b.atkIn -= dt;
      if (b.atkIn <= 0) { b.pose = 'preparando'; b.poseT = 0; }
    } else if (b.pose === 'preparando') {
      b.poseT += dt;
      if (b.poseT >= 1.0) { b.pose = P2; b.poseT = 0; if (gh) launchCurse(); else launchPotion(); }
    } else {
      b.poseT += dt;
      if (b.poseT >= 0.5) { b.pose = P0; b.atkIn = 6 + Math.random() * 2.5; }
    }

    // conchas (Sereia) ou capangas (Fantasma) nascem perto do chefe e caem
    b.spawnIn -= dt;
    if (b.spawnIn <= 0 && enemies.length < 6) {
      spawnBossMinion();
      b.spawnIn = 1.9 - (1 - b.hp / b.max) * 0.6;
    }
  } else if (b.phase === 'flee') {           // Caranguejo fugindo com o tesouro
    b.fleeT += dt;
    b.shownHp += (b.hp - b.shownHp) * Math.min(1, dt * 10);
    for (const e of enemies) if (!e.fugindo) moedinhaFoge(e, e.y, 1);   // as moedinhas fogem junto com ele
    if (b.fleeT >= 2.4) { b.phase = 'out'; b.outT = 0; enemies = []; }
  } else if (b.phase === 'dying') {
    b.dyingT += dt;
    b.shownHp += (0 - b.shownHp) * Math.min(1, dt * 10);
    b.trail += (0 - b.trail) * Math.min(1, dt * 4);
    if (b.dyingT >= 2.6) { b.phase = 'out'; b.outT = 0; }
  } else if (b.phase === 'out') {
    b.outT += dt;
    if (b.outT >= 1.0) {
      boss = null; bossPending = false;
      if (typeof ilhaFimChefe === 'function' && ilhaFimChefe(b)) return false;   // modo história: a luta da ilha acabou (ilhas.js)
      nextBossAt = rollBossAt(gold);
      spawnIn = 1.2;
      return false;
    }
  }
  return true;
}

// moedinha que chegou ao chão (ou quando o Caranguejo foge): vira e sai correndo pela borda mais perto
const MOEDINHA_FUGA_VEL = 300;   // px por segundo correndo
function moedinhaFoge(e, chao, dir) {
  if (e.fugindo) return;
  e.doomed = true;                                    // não pode mais ser acertada
  e.fugindo = { dir: dir || (e.x < W / 2 ? -1 : 1), t: 0, chao: chao, poeira: 0 };
  e.vx = 0;
  if (!dir) {                                          // (quando o Caranguejo foge, todas vão juntas, sem aviso)
    floaters.push({ x: e.x, y: chao - 40, t: 0, text: 'Fugiu!', col: '#F6EBC8' });
    sfx('apito');
  }
}
function moedinhasFugindo(dt) {
  for (const e of enemies) {
    const f = e.fugindo;
    if (!f) continue;
    f.t += dt;
    const arranque = Math.min(1, f.t / 0.25);          // pega impulso
    e.x += f.dir * MOEDINHA_FUGA_VEL * arranque * dt;
    e.y += (f.chao - e.y) * Math.min(1, dt * 10);       // desce até o chão
    f.poeira -= dt;
    if (f.poeira <= 0) {                                // nuvenzinhas de poeira atrás
      f.poeira = 0.07;
      debris.push({ x: e.x - f.dir * 26, y: e.y + 34, vx: -f.dir * (30 + Math.random() * 40), vy: -15 - Math.random() * 25, g: 0,
        rot: 0, vr: 0, dw: 12 + Math.random() * 10, dh: 0, col: 'rgba(245,228,190,0.75)', round: true, life: 0.45, t: 0 });
    }
  }
  enemies = enemies.filter(e => !e.fugindo || (e.x > -80 && e.x < W + 80));
}

// luta do Tubarão: nada -> mostra os dentes (aviso) -> BOTE atravessando a tela -> cospe de volta o que engoliu
function tubFight(b, dt) {
  if (b.pose === 'parado') {
    b.atkIn -= dt;
    if (b.atkIn <= 0) { b.pose = 'preparando'; b.poseT = 0; sfx('chefeAviso'); }
  } else if (b.pose === 'preparando') {
    b.poseT += dt;
    if (b.poseT >= 1.1) tubBote(b);
  } else if (b.pose === 'bote') {
    const B = b.bote;
    B.t += dt;
    const u = Math.min(1, B.t / BOTE_TEMPO);
    const ida = B.dir > 0 ? u : 1 - u;
    B.x = -B.w * 0.6 + (W + B.w * 1.2) * ida;                        // atravessa (ida: esquerda -> direita; volta: direita -> esquerda)
    // engole o que estiver na frente da boca, dentro da faixa
    const boca = B.x + B.dir * B.w * 0.42;
    for (const e of enemies) {
      if (e.doomed || Math.abs(e.y - B.y) > BOTE_FAIXA) continue;
      const naBoca = B.dir > 0 ? (e.x < boca && e.x > boca - B.w * 0.5) : (e.x > boca && e.x < boca + B.w * 0.5);
      if (naBoca) {
        e.doomed = true; e.engolido = true;
        b.engolidos.push({ sym: e.sym });
        pops.push({ x: e.x, y: e.y, t: 0, rot: 0 });
        sfx('mordida');
        if (CURA_POR_MORDIDA > 0 && (B.dir < 0 || !BOTE_IDA_E_VOLTA) && b.hp < b.max) {   // engolir dá vida para ele (só na última passada: a volta)
          b.hp = Math.min(b.max, b.hp + CURA_POR_MORDIDA);
          floaters.push({ x: e.x, y: e.y - 30, t: 0, text: '+' + CURA_POR_MORDIDA, col: '#7CF07A' });
        }
      }
    }
    enemies = enemies.filter(e => !e.engolido);
    if (u >= 1) {
      if (B.dir > 0 && BOTE_IDA_E_VOLTA) { tubBote(b, -1); return; }   // volta pelo outro lado
      b.pose = 'parado'; b.atkIn = BOTE_INTERVALO[0] + Math.random() * (BOTE_INTERVALO[1] - BOTE_INTERVALO[0]);
      b.cospeIn = b.engolidos.length ? CUSPIR_DEPOIS : 0; b.voltaT = 0;
    }
  }
  if (b.voltaT !== undefined) b.voltaT += dt;
  // cospe de volta, com símbolos novos (um de cada vez, em leque)
  if (b.cospeIn > 0) {
    b.cospeIn -= dt;
    if (b.cospeIn <= 0 && b.engolidos.length) {
      shake = Math.max(shake, 0.2);
      sfx('pocaoSplash');
      const g = tubGeom();
      floaters.push({ x: g.x, y: g.bottom, t: 0, text: 'Ptui!', col: '#FF8A7A' });
      b.cuspir = Math.min(8, b.engolidos.length * CUSPE_MULTIPLICA);   // volta em dobro (no máximo 8)
      b.cuspidos = 0; b.cuspeT = 0;
      b.engolidos = [];
    }
  }
  if (b.cuspir > 0) {
    b.cuspeT -= dt;
    if (b.cuspeT <= 0) {
      const n = b.cuspidos;
      const col = n % 3, lin = Math.floor(n / 3);
      enemies.push({
        x: W * (0.2 + col * 0.3) + (lin % 2 ? 1 : -1) * W * 0.06,     // 3 por fileira, espalhados
        y: BOSS_NASCE_Y - lin * 68,                                   // fileiras bem separadas, entrando por cima
        sym: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
        seed: Math.random() * 6.28, kind: 'peixe', born: 0
      });
      sfx('mordida');
      b.cuspidos++; b.cuspir--; b.cuspeT = 0.14;
    }
  }
  // esqueletos nascem perto dele
  b.spawnIn -= dt;
  if (b.pose !== 'bote' && b.spawnIn <= 0 && enemies.length < 6) {
    spawnBossMinion();
    b.spawnIn = 1.45 - (1 - b.hp / b.max) * 0.5;
  }
}
function tubBote(b, dir) {
  dir = dir || 1;
  b.pose = 'bote'; b.poseT = 0;
  // mira na faixa com mais esqueletos (na volta, evita a mesma fileira da ida)
  const antes = b.bote ? b.bote.y : null;
  const alvos = enemies.filter(e => !e.doomed && e.y > 170 && e.y < H * 0.62 && (dir > 0 || antes === null || Math.abs(e.y - antes) > BOTE_FAIXA));   // (não passa por cima do capitão)
  let y = alvos.length ? alvos[Math.floor(Math.random() * alvos.length)].y : H * (0.4 + Math.random() * 0.15);
  let melhor = -1;
  for (const e of alvos) { const n = alvos.filter(o => Math.abs(o.y - e.y) < BOTE_FAIXA).length; if (n > melhor) { melhor = n; y = e.y; } }
  const w = Math.min(W * 0.85, 360);
  b.bote = { t: 0, x: dir > 0 ? -w : W + w, y: y, w: w, dir: dir };
  shake = Math.max(shake, 0.25);
  sfx('bote');
}

// luta do Caranguejo: relógio de areia, esconde na carapaça, solta moedinhas
function carangFight(b, dt) {
  b.tempo -= dt;
  if (b.tempo <= 0) { carangFoge(); return; }
  if (b.pose === 'fechado') {
    b.poseT += dt;
    if (b.poseT >= CARANG_CASCO_DUR) { b.pose = 'parado'; b.cascoIn = CARANG_CASCO[0] + Math.random() * (CARANG_CASCO[1] - CARANG_CASCO[0]); }
  } else {
    b.cascoIn -= dt;
    if (b.cascoIn <= 0) {
      b.pose = 'fechado'; b.poseT = 0;
      sfx('casco');
      const g = carangGeom();
      floaters.push({ x: g.x, y: g.y - 30, t: 0, text: 'Escondeu!', col: '#F2C14E' });
    }
  }
  b.spawnIn -= dt;
  if (b.spawnIn <= 0 && enemies.length < 8) {
    spawnBossMinion();
    b.spawnIn = CARANG_SPAWN;
  }
}
function carangFoge() {
  const b = boss;
  b.phase = 'fleeStart'; b.phase = 'flee'; b.fleeT = 0; b.pose = 'fugindo'; b.fugiu = true;
  sfx('apitoBaixo');
  const g = carangGeom();
  b.fleeX = g.x;
}

// onde nascem os bichos dos chefes: logo abaixo da barra de vida e do nome do chefe (drawBossUI), para dar tempo de estourar
const BOSS_NASCE_Y = 130;
function spawnBossMinion() {
  const g = bossGeom();
  if (boss.kind === 'enguia') { enguiaSolta(g); return; }   // faísca (enguia.js)
  if (boss.kind === 'musico') { musicoSolta(g); return; }   // nota musical (musico.js)
  if (boss.kind === 'bruxa') { bruxaSolta(g); return; }   // bonequinho de palha (bruxa.js)
  if (boss.kind === 'tartaruga') { enemies.push(novoCoco(40 + Math.random() * (W - 80), BOSS_NASCE_Y)); return; }   // coco com 2 símbolos (tartaruga.js)
  const cr = boss.kind === 'caranguejo';
  enemies.push({
    x: cr ? Math.min(W - 40, Math.max(40, g.x + (Math.random() - 0.5) * g.w * 0.8)) : 40 + Math.random() * (W - 80),
    y: BOSS_NASCE_Y,
    vx: cr ? (Math.random() - 0.5) * 70 : 0,
    sym: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
    seed: Math.random() * 6.28,
    kind: boss.kind === 'fantasma' ? 'capanga' : cr ? 'moedinha' : boss.kind === 'tubarao' ? 'peixe' : boss.kind === 'kraken' ? 'aguaviva' : boss.kind === 'baleia' ? 'bolha' : 'concha', born: 0
  });
}

// Maldição do Capitão Fantasma: uma onda verde varre a tela e TROCA os símbolos de todos os capangas
function temSom(n) { return typeof Som !== 'undefined' && Som.temAmostra(n); }
function launchCurse() {
  sfx(temSom('maldicao') ? 'maldicao' : 'pocaoLanca');
  const g = ghostGeom();
  curses.push({ t: 0, done: false, x: g.x, y: g.y });
  // o ataque também chama reforços
  for (let i = 0; i < 2 && enemies.length < 5; i++) spawnBossMinion();
}
function curseHit() {
  if (!temSom('maldicao')) sfx('chefeAviso');
  curseFlash = 0.4; shake = Math.max(shake, 0.18);
  for (const e of enemies) {
    if (e.doomed) continue;
    const outros = SYMBOLS.filter(s => s !== e.sym);
    e.sym = outros[Math.floor(Math.random() * outros.length)];
    e.swap = 0.55;
  }
  floaters.push({ x: W / 2, y: H * 0.36, t: 0, text: 'Maldição!', col: '#9BF08A' });
}

function bossDamage(n) {
  const b = boss;
  if (!b || b.phase !== 'fight') return;
  if (b.kind === 'caranguejo' && b.pose === 'fechado') {      // escondido na carapaça: imune
    const g = carangGeom();
    floaters.push({ x: g.x + (Math.random() - 0.5) * 60, y: g.y - 40, t: 0, text: 'Plin!', col: '#D8D8D8' });
    sfx('erro');
    return;
  }
  if (b.kind === 'baleia' && baleiaImune(b)) {                // lá embaixo d'água: imune
    floaters.push({ x: b.cx || W / 2, y: baleiaGeom().agua - 30, t: 0, text: 'Mergulhou!', col: '#9FE4FF' });
    sfx('erro');
    return;
  }
  const novo = CHEFES_NOVOS[b.kind];
  if (novo && novo.imune && novo.imune(b)) return;
  if (b.kind === 'enguia' && !b.acesa) { enguiaImune(b); return; }   // apagada: imune (enguia.js)
  b.hp = Math.max(0, b.hp - n);
  if (b.kind === 'kraken' && b.hp <= 0 && b.vidas > 1) { b.hurt = 0.25; sfx('chefeDano'); impacto(0.35, 90); krakenPerdeTentaculo(b); return; }   // Kraken: perde um tentáculo e continua
  b.hurt = 0.25;
  sfx('chefeDano');
  impacto(0.12 + Math.min(0.15, n * 0.03), 30);   // tremidinha a cada golpe no chefe (game.js)
  const g = bossGeom();
  floaters.push({ x: g.x + (Math.random() - 0.5) * 60, y: g.y - 40, t: 0, text: '-' + n, col: '#FF6B5A' });
  if (b.hp <= 0) bossDie();
}

function bossDie() {
  const b = boss;
  conqChefe(b.kind);   // conquista do chefe (conquistas.js)
  if (typeof modoJogo !== 'undefined' && modoJogo !== 'historia' && lives - livesOuro < 3) {   // infinito/difícil: cada chefe vencido cura meio coração vermelho
    lives = Math.min(3 + livesOuro, lives + 0.5); vidasAntes = lives;
    floaters.push({ x: W - 60, y: 70, t: 0, text: '+½ ♥', col: '#E25B4A' });
  }
  if (typeof tavLembra === 'function') tavLembra('chefe', b.kind);   // o polvo da taverna comenta na próxima visita
  impacto(0.45, [70, 50, 140]); finalGolpe();   // golpe final (impacto.js)
  b.phase = 'dying'; b.dyingT = 0; b.pose = b.kind === 'sereia' ? 'parada' : 'parado'; b.bote = null; b.acesa = false; b.seq = null;
  sfx('golpeFinal'); setTimeout(() => sfx('vitoria'), 650);   // o golpe soa antes da fanfarra. Som de vitória (sem voz, decisão dele 15/12)
  blurT = 0; potions = []; curses = []; curseFlash = 0;
  const g = bossGeom();
  // as conchas / capangas que sobraram estouram (sem ouro)
  for (const e of enemies) { pops.push({ x: e.x, y: e.y, t: 0 }); if (e.kind === 'moedinha') coinBurst(e); else if (e.kind === 'peixe') boneBurst(e); else if (e.kind === 'aguaviva') jellyBurst(e); else if (e.kind === 'bolha') bolhaBurst(e); else if (e.kind === 'coco') cocoBurst(e); else if (e.kind === 'faisca') faiscaBurst(e); else if (e.kind === 'nota') notaBurst(e); else if (e.kind === 'vodu') voduBurst(e); else shellBurst(e); }
  b.engolidos = []; b.cospeIn = 0;
  enemies = [];
  // prêmio: chuva de moedas direto para o baú
  const premio = bossPremio();
  score += BOSS_POINTS; ganhaOuro(premio);
  for (let i = 0; i < premio; i++) {
    coins.push({ sx: g.x + (Math.random() - 0.5) * 120, sy: g.y + (Math.random() - 0.5) * 80, t: -0.3 - i * 0.08 });
  }
  floaters.push({ x: g.x, y: g.y - 70, t: 0, text: '+' + premio * MOEDA_VALE, col: '#E0B341' });
  shake = 0.2;
  reageVence(b);   // capitão ergue a espada (reage.js)
}

function launchPotion() {
  sfx('pocaoLanca');
  const g = sereiaGeom();
  const P = SEREIA_POSES.arremesso;
  const sx = g.x + (HAND_THROW.x - P.ax) * g.s;
  const sy = g.y + (HAND_THROW.y - P.ay) * g.s;
  potions.push({
    sx: sx, sy: sy,
    tx: W * (0.2 + Math.random() * 0.6),
    ty: H * (0.42 + Math.random() * 0.15),
    t: 0, dur: 0.85, done: false
  });
}

function potionLanded(p) {
  sfx('pocaoSplash');
  blurT = BLUR_TIME;
  potionFlash = 0.35;
  splashes.push({ x: p.tx, y: p.ty, t: 0 });
  for (let i = 0; i < 16; i++) {
    const a = Math.random() * Math.PI * 2, v = 90 + Math.random() * 220;
    debris.push({
      x: p.tx, y: p.ty, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120,
      rot: Math.random() * 6, vr: (Math.random() - 0.5) * 10,
      dw: 8 + Math.random() * 8, dh: 8 + Math.random() * 8,
      col: Math.random() < 0.5 ? '#8E44AD' : '#B07CD0', round: true, life: 0.8, t: 0
    });
  }
  floaters.push({ x: p.tx, y: p.ty - 30, t: 0, text: 'Visão turva!', col: '#C9A0F0' });
}

function bossPremio() { return boss && boss.kind === 'caranguejo' ? CARANG_REWARD : BOSS_REWARD; }

// moedinha estourando: faíscas douradas
function coinBurst(t) {
  for (let i = 0; i < 12; i++) {
    const a = Math.random() * Math.PI * 2, v = 100 + Math.random() * 220;
    debris.push({
      x: t.x, y: t.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 140,
      rot: 0, vr: 0, dw: 6 + Math.random() * 7, dh: 0,
      col: Math.random() < 0.6 ? '#FFD54A' : '#FFF3B0', round: true, life: 0.8, t: 0
    });
  }
}

// esqueleto de peixe estourando: ossinhos voando
function boneBurst(t) {
  for (let i = 0; i < 10; i++) {
    const a = Math.random() * Math.PI * 2, v = 100 + Math.random() * 220;
    debris.push({
      x: t.x, y: t.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 130,
      rot: Math.random() * 6, vr: (Math.random() - 0.5) * 16,
      dw: 12 + Math.random() * 10, dh: 3 + Math.random() * 3,
      col: Math.random() < 0.5 ? '#EFE6D2' : '#D8CBB0', life: 0.75, t: 0
    });
  }
}

// concha estourando: cacos rosa e bolhas
function shellBurst(t) {
  const cols = ['#F2A9B5', '#D9A6D6', '#F7C6CE', '#B98AC4'];
  for (let i = 0; i < 9; i++) {
    const a = Math.random() * Math.PI * 2, v = 90 + Math.random() * 200;
    debris.push({
      x: t.x, y: t.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 130,
      rot: Math.random() * 6, vr: (Math.random() - 0.5) * 14,
      dw: 9 + Math.random() * 9, dh: 5 + Math.random() * 5,
      col: cols[i % cols.length], life: 0.75, t: 0
    });
  }
  for (let i = 0; i < 7; i++) {
    debris.push({
      x: t.x + (Math.random() - 0.5) * 40, y: t.y + (Math.random() - 0.5) * 30,
      vx: (Math.random() - 0.5) * 80, vy: -40 - Math.random() * 90, g: -60,
      rot: 0, vr: 0, bub: 3 + Math.random() * 6, life: 0.9, t: 0
    });
  }
}

// ---------- Desenho ----------
// símbolo embaçado (guardado pronto, para ser leve no iPhone)
const blurCache = {};
function blurredTile(name) {
  if (blurCache[name]) return blurCache[name];
  const im = symbolImgs[name];
  if (!im || !im.complete || !im.naturalWidth) return null;
  const ar = im.naturalHeight / im.naturalWidth;
  const S = 64, h = Math.round(S * ar);
  const a = document.createElement('canvas'); a.width = S; a.height = h;
  const ac = a.getContext('2d');
  // várias cópias levemente deslocadas = mancha suave
  const taps = 10, rad = 3.5;
  for (let i = 0; i < taps; i++) {
    const ang = i / taps * Math.PI * 2;
    ac.globalAlpha = i === 0 ? 0.5 : 0.18;
    ac.drawImage(im, Math.cos(ang) * rad, Math.sin(ang) * rad, S, h);
  }
  ac.globalAlpha = 0.5;
  ac.drawImage(im, 0, 0, S, h);
  // encolhe e estica de novo: suaviza ainda mais
  const sw = Math.max(6, Math.round(SHELL_TILE / BLUR_STRENGTH));
  const b = document.createElement('canvas'); b.width = sw; b.height = Math.max(6, Math.round(sw * ar));
  const bc = b.getContext('2d');
  bc.imageSmoothingEnabled = true;
  bc.drawImage(a, 0, 0, b.width, b.height);
  blurCache[name] = { c: b, ar: ar };
  return blurCache[name];
}

function drawShell(e) {
  const sc = e.born !== undefined ? easeBack(e.born / 0.35) : 1;
  const w = SHELL_W;
  const h = ok(shellImg) ? w * shellImg.naturalHeight / shellImg.naturalWidth : w * 0.85;
  ctx.save();
  ctx.translate(e.x, e.y);
  ctx.rotate(Math.sin(clock * 3 + e.seed) * 0.1);
  ctx.scale(sc, sc * (1 + 0.04 * Math.sin(clock * 5 + e.seed)));
  if (ok(shellImg)) {
    ctx.drawImage(shellImg, -w / 2, -h / 2, w, h);
  } else {
    ctx.fillStyle = '#F2A9B5'; ctx.strokeStyle = '#3b2a1a'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(0, 0, w / 2, h / 2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
  const tx = -w * 0.018, ty = h * 0.011;   // centro do círculo liso da concha
  if (blurMix > 0.02) {
    const bl = blurredTile(e.sym);
    if (blurMix < 0.98 || !bl) { ctx.globalAlpha = 1 - blurMix; drawSymbolTile(e.sym, tx, ty, SHELL_TILE); }
    if (bl) {
      ctx.globalAlpha = blurMix;
      ctx.imageSmoothingEnabled = true;
      const bh = SHELL_TILE * bl.ar;
      ctx.drawImage(bl.c, tx - SHELL_TILE / 2, ty - bh / 2, SHELL_TILE, bh);
    }
    ctx.globalAlpha = 1;
  } else {
    drawSymbolTile(e.sym, tx, ty, SHELL_TILE);
  }
  ctx.restore();
}

// capanga do Capitão Fantasma: fantasminha marujo com escudo de madeira onde fica o símbolo
function drawCapanga(e) {
  const sc = e.born !== undefined ? easeBack(e.born / 0.35) : 1;
  const w = CAPANGA_W;
  const temImg = ok(capangaImg);
  const h = temImg ? w * capangaImg.naturalHeight / capangaImg.naturalWidth : w * 1.15;
  ctx.save();
  ctx.translate(e.x, e.y + Math.sin(clock * 2.6 + e.seed) * 4);      // flutua
  ctx.rotate(Math.sin(clock * 2 + e.seed) * 0.07);
  ctx.scale(sc, sc);
  if (temImg) {
    ctx.drawImage(capangaImg, -w / 2, -h / 2, w, h);
  } else {
    // capanga provisório (desenhado por código) até existir assets/images/chefes/fantasma/capanga.png
    ctx.lineJoin = 'round'; ctx.lineWidth = 3; ctx.strokeStyle = '#1d2a22';
    ctx.beginPath(); ctx.arc(0, -h * 0.14, w * 0.4, Math.PI, 0);
    const b = h * 0.4;
    ctx.lineTo(w * 0.4, b);
    for (let i = 0; i < 4; i++) { const x1 = w * 0.4 - (i + 0.5) * w * 0.2, x2 = w * 0.4 - (i + 1) * w * 0.2; ctx.quadraticCurveTo(x1, b + (i % 2 ? -10 : 12), x2, b); }
    ctx.closePath(); ctx.fillStyle = '#C6E8C8'; ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#B03A2E'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, -h * 0.14, w * 0.36, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke();
    ctx.fillStyle = '#1d2a22';
    ctx.beginPath(); ctx.ellipse(-w * 0.14, -h * 0.17, 6, 8, 0, 0, 7); ctx.ellipse(w * 0.14, -h * 0.17, 6, 8, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#9BF08A';
    ctx.beginPath(); ctx.arc(-w * 0.14, -h * 0.16, 2.4, 0, 7); ctx.arc(w * 0.14, -h * 0.16, 2.4, 0, 7); ctx.fill();
    ctx.fillStyle = '#1d2a22'; ctx.fillRect(-9, -h * 0.04, 18, 6);
    const sh = w * 0.62;                                                        // escudo
    ctx.fillStyle = '#A8733C'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3;
    rrect(-sh / 2, h * CAPANGA_SHIELD - sh * 0.1, sh, sh, 9); ctx.fill(); ctx.stroke();
  }
  const sx = temImg ? w * CAPANGA_SHIELD_X : 0;
  drawSymbolTile(e.sym, sx, h * CAPANGA_SHIELD + (temImg ? 0 : w * 0.21), CAPANGA_TILE);
  if (e.swap > 0) {                                                              // maldição: anel verde
    const u = 1 - e.swap / 0.55;
    if (ok(trocaImg)) {                                     // redemoinho girando por cima do escudo
      const sz = 62 * (0.75 + 0.55 * u);
      ctx.save(); ctx.translate(sx, h * CAPANGA_SHIELD); ctx.rotate(u * 5);
      ctx.globalAlpha = Math.pow(1 - u, 0.7);
      ctx.drawImage(trocaImg, -sz / 2, -sz / 2, sz, sz);
      ctx.restore();
    } else {
      ctx.globalAlpha = (1 - u) * 0.9; ctx.strokeStyle = '#9BF08A'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(sx, h * CAPANGA_SHIELD, 24 + u * 40, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

// moedinha com perninhas (inimigo do Caranguejo)
function drawMoedinha(e) {
  const sc = e.born !== undefined ? easeBack(e.born / 0.35) : 1;
  const w = MOEDINHA_W;
  const temFolha = ok(moedinhaCorrida);
  const qw = temFolha ? moedinhaCorrida.naturalWidth / CORRIDA_QUADROS : 0;
  const h = temFolha ? w * moedinhaCorrida.naturalHeight / qw : w;
  const face = temFolha ? CORRIDA_FACE : MOEDINHA_FACE;
  ctx.save();
  const f = e.fugindo;
  const ritmo = f ? 18 : 10;                                            // fugindo: perninhas bem mais rápidas
  ctx.translate(e.x, e.y + Math.abs(Math.sin(clock * ritmo + e.seed)) * (f ? -9 : -4));   // pulinhos correndo
  if (f) {
    ctx.rotate(f.dir * 0.22 + Math.sin(clock * ritmo) * 0.05);           // inclina para a frente, apressada
    ctx.scale(sc * f.dir, sc);                                          // vira para o lado em que foge
    // tremidinha de susto no começo
    if (f.t < 0.2) ctx.translate(Math.sin(f.t * 120) * 3, 0);
  } else {
    ctx.rotate(Math.sin(clock * 10 + e.seed) * 0.08);
    ctx.scale(sc, sc);
  }
  if (temFolha) {                                          // 6 quadros de corrida em loop
    const q = Math.floor(clock * (f ? 18 : 10) + e.seed * 5) % CORRIDA_QUADROS;
    ctx.drawImage(moedinhaCorrida, q * qw, 0, qw, moedinhaCorrida.naturalHeight, -w / 2, -h / 2, w, h);
  } else {
    // moedinha desenhada por código (só aparece enquanto a imagem carrega)
    const r = w * 0.42, pa = Math.sin(clock * 14 + e.seed) * 6;
    ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-r * 0.4, r * 0.8); ctx.lineTo(-r * 0.5 + pa, r * 1.35);
    ctx.moveTo(r * 0.4, r * 0.8); ctx.lineTo(r * 0.5 - pa, r * 1.35); ctx.stroke();
    ctx.fillStyle = '#E0B341'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#B07A1E'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, r * 0.82, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#2a1a10'; ctx.beginPath(); ctx.arc(-r * 0.25, -r * 0.62, 3, 0, 7); ctx.arc(r * 0.25, -r * 0.62, 3, 0, 7); ctx.fill();
  }
  if (f && f.dir < 0) ctx.scale(-1, 1);   // desvira só o símbolo (não fica espelhado)
  drawSymbolTile(e.sym, (f && f.dir < 0 ? -1 : 1) * w * face.x, h * face.y + (temFolha ? 0 : 4), MOEDINHA_TILE);
  ctx.restore();
}

// esqueleto de peixe (inimigo do Tubarão): nada balançando
function drawPeixe(e) {
  const sc = e.born !== undefined ? easeBack(e.born / 0.35) : 1;
  const w = PEIXE_W;
  const temImg = ok(peixeImg);
  const h = temImg ? w * peixeImg.naturalHeight / peixeImg.naturalWidth : w * 0.55;
  ctx.save();
  ctx.translate(e.x + Math.sin(clock * 2.2 + e.seed) * 10, e.y);
  ctx.rotate(Math.sin(clock * 4 + e.seed) * 0.08);
  ctx.scale(sc, sc);
  if (temImg) {
    ctx.drawImage(peixeImg, -w / 2, -h / 2, w, h);
  } else {
    // esqueleto provisório (código) até existir assets/images/chefes/tubarao/esqueleto-peixe.png
    const ab = Math.sin(clock * 8 + e.seed) * 6;
    ctx.strokeStyle = '#2a1a10'; ctx.fillStyle = '#EFE6D2'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-w * 0.5, -h * 0.35 + ab); ctx.lineTo(-w * 0.3, 0); ctx.lineTo(-w * 0.5, h * 0.35 + ab); ctx.closePath(); ctx.fill(); ctx.stroke();   // rabo
    ctx.beginPath(); ctx.moveTo(-w * 0.3, 0); ctx.lineTo(w * 0.22, 0); ctx.stroke();                                                                          // espinha
    for (let i = 0; i < 4; i++) { const x = -w * 0.18 + i * w * 0.1; ctx.beginPath(); ctx.moveTo(x, -h * 0.32); ctx.quadraticCurveTo(x + 6, 0, x, h * 0.32); ctx.stroke(); }   // costelas
    ctx.beginPath(); ctx.ellipse(w * 0.32, 0, w * 0.17, h * 0.36, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();                                              // cabeça
    ctx.fillStyle = '#E0302A'; ctx.beginPath(); ctx.arc(w * 0.36, -h * 0.08, 4, 0, 7); ctx.fill();
  }
  drawSymbolTile(e.sym, w * PEIXE_FACE.x, h * PEIXE_FACE.y, PEIXE_TILE);
  ctx.restore();
}

// o bote: tubarão atravessando a tela de lado, por cima de tudo
function drawTubaraoBote() {
  const b = boss;
  if (!b || b.kind !== 'tubarao' || b.pose !== 'bote' || !b.bote) return;
  const im = TUB_POSES.bote, B = b.bote;
  if (!ok(im)) return;
  const iw = B.w * im.naturalWidth / TUB_COMPR.bote, ih = iw * im.naturalHeight / im.naturalWidth;
  ctx.save(); ctx.translate(B.x, B.y + Math.sin(B.t * 20) * 3);
  if (B.dir < 0) ctx.scale(-1, 1);                    // na volta, nada virado para a esquerda
  ctx.drawImage(im, -iw / 2, -ih / 2, iw, ih);
  ctx.restore();
}

// Tubarão Acorrentado
function drawTubarao() {
  const b = boss;
  if (b.phase === 'entry' && b.t < 1.0) return;
  const g = tubGeom();
  // no bote ele atravessa a tela de lado (não aparece lá em cima)
  if (b.pose === 'bote') return;   // (o bote é desenhado por cima dos esqueletos: drawTubaraoBote)
  const im = TUB_POSES[b.pose] || TUB_POSES.parado;
  if (!ok(im)) return;
  let x = g.x, y = g.y, alpha = 1, rot = 0;
  if (b.phase === 'entry') y -= (1 - bossEase((b.t - 1.0) / 1.2)) * 360;              // desce nadando
  if (b.voltaT !== undefined && b.voltaT < 0.6 && b.phase === 'fight') {                 // volta do bote: surge de novo
    alpha = b.voltaT / 0.6; y -= (1 - bossEase(b.voltaT / 0.6)) * 80;
  }
  if (b.pose === 'preparando') x += Math.sin(clock * 50) * 2.5;                           // treme: aviso!
  if (b.hurt > 0) x += Math.sin(clock * 80) * 4 * (b.hurt / 0.25);
  if (b.phase === 'dying' || b.phase === 'out') {                                         // vira de barriga e afunda
    const d = b.phase === 'out' ? 2.6 + b.outT : b.dyingT;
    rot = Math.min(d / 0.8, 1) * Math.PI; y += d * d * 20; alpha = Math.max(0, 1 - d / 3);
  }
  const s = g.w / TUB_COMPR.parado * (TUB_COMPR.parado / (TUB_COMPR[b.pose] || TUB_COMPR.parado));
  const iw = im.naturalWidth * s, ih = im.naturalHeight * s;
  const pulse = 1 + (b.hurt > 0 ? 0.05 * (b.hurt / 0.25) : 0);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y); ctx.rotate(rot); ctx.scale(pulse, pulse);
  if (b.pose === 'preparando') {                       // aviso: brilho vermelho pulsando
    const k = 0.5 + 0.5 * Math.sin(b.poseT * 18), r = Math.max(iw, ih) * (0.55 + k * 0.1);
    const gr = ctx.createRadialGradient(0, 0, 4, 0, 0, r);
    gr.addColorStop(0, 'rgba(255,60,50,0.45)'); gr.addColorStop(1, 'rgba(255,60,50,0)');
    ctx.fillStyle = gr; ctx.fillRect(-r, -r, r * 2, r * 2);
  }
  vivoPinta(im, -iw / 2, -ih / 2, iw, ih);
  ctx.restore();
}

// Caranguejo Guardião
function drawCaranguejo() {
  const b = boss;
  if (b.phase === 'entry' && b.t < 1.0) return;
  const im = CARANG_POSES[b.pose] || CARANG_POSES.parado;
  if (!ok(im)) return;
  const g = carangGeom();
  let x = g.x, y = g.y, alpha = 1, rot = 0, flip = 1;
  if (b.phase === 'entry') x = -g.w + (g.x + g.w) * bossEase((b.t - 1.0) / 1.2);   // entra andando de lado
  if (b.hurt > 0) x += Math.sin(clock * 80) * 4 * (b.hurt / 0.25);
  if (b.phase === 'flee' || (b.phase === 'out' && b.fugiu)) {                      // corre para fora da tela
    const d = b.phase === 'out' ? 2.4 + b.outT : b.fleeT;
    x = (b.fleeX || g.x) + d * d * 120; y = g.y + Math.abs(Math.sin(d * 14)) * -6;
    if (Math.random() < 0.35) debris.push({ x: x - g.w * 0.3, y: g.bottom - 10, vx: -60, vy: -20, g: 0, rot: 0, vr: 0, dw: 14 + Math.random() * 10, dh: 0, col: 'rgba(240,220,170,0.7)', round: true, life: 0.5, t: 0 });
  } else if (b.phase === 'dying' || b.phase === 'out') {                           // vira de barriga para cima e afunda
    const d = b.phase === 'out' ? 2.6 + b.outT : b.dyingT;
    rot = Math.min(d / 0.6, 1) * Math.PI; y += d * d * 18; alpha = Math.max(0, 1 - d / 3);
    if (Math.random() < 0.25) coinBurst({ x: x + (Math.random() - 0.5) * g.w * 0.6, y: y });
  }
  const s = g.w / im.naturalWidth * (b.pose === 'parado' ? 1 : (im.naturalWidth / CARANG_W0));
  const iw = im.naturalWidth * s, ih = im.naturalHeight * s;
  const pulse = 1 + (b.hurt > 0 ? 0.05 * (b.hurt / 0.25) : 0);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y + (g.h - ih) / 2);   // pés sempre na mesma altura, qualquer pose
  ctx.rotate(rot); ctx.scale(pulse * flip, pulse);
  vivoPinta(im, -iw / 2, -ih / 2, iw, ih);
  if (b.pose === 'fechado') {             // brilho metálico de "cofre trancado"
    const k = 0.5 + 0.5 * Math.sin(clock * 10);
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = alpha * (0.15 + k * 0.15);
    ctx.drawImage(im, -iw / 2, -ih / 2, iw, ih);
    ctx.globalCompositeOperation = 'source-over';
  }
  ctx.restore();
}

// fundo do chefe por cima do fundo normal
// o cenário deste chefe já carregou?
function chefeFundoPronto() {
  const nv = CHEFES_NOVOS[boss.kind], k = boss.kind;
  if (nv) return !!nv.fundoOk();
  const pronto = { bruxa: bruxaBackgroundReady, musico: musicoBackgroundReady, enguia: enguiaBackgroundReady, tartaruga: tartarugaBackgroundReady, baleia: baleiaBackgroundReady,
    kraken: krakenBackgroundReady, caranguejo: caranguejoBackgroundReady, tubarao: tubaraoBackgroundReady, fantasma: fantasmaBackgroundReady }[k] || sereiaBackgroundReady;
  return !!pronto();
}
// o cenário do chefe já tapa a tela toda? (aí o mar e o clima da ilha, que ficam atrás, nem são desenhados: metade do trabalho a menos)
function chefeTapaTudo() { return !!boss && boss.phase !== 'out' && (boss.phase !== 'entry' || boss.t > BOSS_ENTRY) && chefeFundoPronto(); }
function drawBossBackground() {
  if (!boss || !chefeFundoPronto()) return;
  const nv = CHEFES_NOVOS[boss.kind];
  const gh = boss.kind === 'fantasma', cr = boss.kind === 'caranguejo', tb = boss.kind === 'tubarao', kr = boss.kind === 'kraken', bl = boss.kind === 'baleia';
  const tt = boss.kind === 'tartaruga', eg = boss.kind === 'enguia', ms = boss.kind === 'musico', bx = boss.kind === 'bruxa';
  const b = boss;
  const desenha = (e) => nv ? nv.fundo(b.t, e) : bx ? drawBruxaBackground(ctx, W, H, b.t, e) : ms ? drawMusicoBackground(ctx, W, H, b.t, e) : eg ? drawEnguiaBackground(ctx, W, H, b.t, e) : tt ? drawTartarugaBackground(ctx, W, H, b.t, e) : bl ? drawBaleiaBackground(ctx, W, H, b.t, e) : kr ? drawKrakenBackground(ctx, W, H, b.t, e) : cr ? drawCaranguejoBackground(ctx, W, H, b.t, e) : tb ? drawTubaraoBackground(ctx, W, H, b.t, e, b.vermelho) : gh ? drawFantasmaBackground(ctx, W, H, b.t, e) : drawSereiaBackground(ctx, W, H, b.t, e);
  if (b.phase === 'out') {
    ctx.globalAlpha = Math.max(0, 1 - b.outT / 1.0);
    desenha(1);
    ctx.globalAlpha = 1;
  } else {
    desenha(b.phase === 'entry' ? b.t / BOSS_ENTRY : 1);
  }
}

// Capitão Fantasma (o corpo)
function drawFantasma() {
  const b = boss;
  if (b.phase === 'entry' && b.t < 1.2) return;
  const P = FANT_POSES[b.pose];
  if (!ok(P.img)) return;
  const g = ghostGeom();
  let x = g.x, y = g.y, alpha = 1;
  if (b.phase === 'entry') y -= (1 - bossEase((b.t - 1.2) / 1.0)) * 320;
  if (b.pose === 'preparando') x += Math.sin(clock * 45) * 1.6;
  if (b.hurt > 0) x += Math.sin(clock * 80) * 4 * (b.hurt / 0.25);
  if (b.phase === 'dying' || b.phase === 'out') {      // vira fumaça e sobe, sumindo
    const d = b.phase === 'out' ? 2.6 + b.outT : b.dyingT;
    y -= d * d * 18; alpha = Math.max(0, 1 - d / 2.6);
    x += Math.sin(d * 6) * 6;
  }
  const pulse = 1 + (b.hurt > 0 ? 0.05 * (b.hurt / 0.25) : 0);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y); ctx.scale(pulse, pulse);
  // aviso: brilho verde pulsando em volta dele
  if (b.pose === 'preparando') {
    const k = 0.5 + 0.5 * Math.sin(b.poseT * 18), r = (90 + k * 24) * g.s * 3;
    const gr = ctx.createRadialGradient(0, -40, 4, 0, -40, r);
    gr.addColorStop(0, 'rgba(150,255,140,0.55)'); gr.addColorStop(1, 'rgba(150,255,140,0)');
    ctx.fillStyle = gr; ctx.fillRect(-r, -40 - r, r * 2, r * 2);
  }
  vivoPinta(P.img, -P.ax * g.s, -P.ay * g.s, P.img.naturalWidth * g.s, P.img.naturalHeight * g.s);
  ctx.restore();
}

function drawSereia() { if (!quedaDesenha()) chefeDesenhaCorpo(); }   // (impacto.js: a queda de cada um)
function chefeDesenhaCorpo() {
  const b = boss;
  if (!b) return;
  if (CHEFES_NOVOS[b.kind]) { CHEFES_NOVOS[b.kind].desenha(); return; }
  if (b.kind === 'fantasma') { drawFantasma(); return; }
  if (b.kind === 'caranguejo') { drawCaranguejo(); return; }
  if (b.kind === 'tubarao') { drawTubarao(); return; }
  if (b.kind === 'kraken') { drawKraken(); return; }
  if (b.kind === 'baleia') { drawBaleia(); return; }
  if (b.kind === 'tartaruga') { drawTartaruga(); return; }
  if (b.kind === 'enguia') { drawEnguia(); return; }
  if (b.kind === 'musico') { drawMusico(); return; }
  if (b.kind === 'bruxa') { drawBruxa(); return; }
  if (b.phase === 'entry' && b.t < 1.2) return;
  const P = SEREIA_POSES[b.pose];
  if (!ok(P.img)) return;
  const g = sereiaGeom();
  let x = g.x, y = g.y, rot = 0, alpha = 1;

  if (b.phase === 'entry') y -= (1 - bossEase((b.t - 1.2) / 1.0)) * 320;       // desce de cima
  if (b.pose === 'preparando') x += Math.sin(clock * 45) * 1.6;                   // treme: aviso!
  if (b.hurt > 0) x += Math.sin(clock * 80) * 4 * (b.hurt / 0.25);
  if (b.phase === 'dying' || b.phase === 'out') {
    const d = b.phase === 'out' ? 2.6 + b.outT : b.dyingT;
    y += d * d * 22; rot = Math.min(d, 2.6) * 0.25;
    alpha = Math.max(0, 1 - d / 2.8);
    if (Math.random() < 0.3) debris.push({ x: x + (Math.random() - 0.5) * 80, y: y, vx: 0, vy: -50, g: -40, rot: 0, vr: 0, bub: 3 + Math.random() * 7, life: 0.9, t: 0 });
  }
  const pulse = 1 + (b.hurt > 0 ? 0.05 * (b.hurt / 0.25) : 0);

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(pulse, pulse);
  vivoPinta(P.img, -P.ax * g.s, -P.ay * g.s, P.img.naturalWidth * g.s, P.img.naturalHeight * g.s);

  // aviso: brilho roxo pulsando em volta da poção
  if (b.pose === 'preparando') {
    const px = (POTION_IN_HAND.x - P.ax) * g.s, py = (POTION_IN_HAND.y - P.ay) * g.s;
    const k = 0.5 + 0.5 * Math.sin(b.poseT * 18);
    const r = 26 + k * 12;
    const grad = ctx.createRadialGradient(px, py, 2, px, py, r);
    grad.addColorStop(0, 'rgba(200,140,255,0.8)');
    grad.addColorStop(1, 'rgba(150,60,220,0)');
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

// poções no ar e respingos (por cima das conchas)
function drawBossFX() {
  drawTubaraoBote();
  drawKrakenFX();   // tentáculo agarrando, escuridão e conchas (kraken.js)
  drawBaleiaFX();   // jato d'água e tela molhada (baleia.js)
  drawEnguiaFX();   // raios e ligações das faíscas (enguia.js)
  drawMusicoFX();   // faixa da melodia (musico.js)
  drawBruxaFX();   // boneco vodu e alfinetes (bruxa.js)
  for (const k in CHEFES_NOVOS) CHEFES_NOVOS[k].fx();
  for (const cu of curses) {          // onda verde varrendo a tela
    const u = cu.t / 1.0;
    ctx.save();
    if (ok(maldicaoImg)) {
      const w = W * (0.75 + 0.9 * u), h = w * maldicaoImg.naturalHeight / maldicaoImg.naturalWidth;
      const y = cu.y + 20 + u * (H - cu.y + h * 0.8);
      ctx.globalAlpha = Math.min(1, u / 0.12) * Math.min(1, (1 - u) / 0.3) * 0.95;
      ctx.translate(W / 2 + (cu.x - W / 2) * (1 - u), y);
      ctx.rotate(Math.sin(u * 7) * 0.05);
      if (ok(MALDICAO_V.img)) {         // o fogo vivo: a energia corre pela onda e as caveiras abrem a boca
        const V = MALDICAO_V, k = w / V.larg, q = Math.min(V.n - 1, Math.floor(u * V.n));
        ctx.drawImage(V.img, q % 4 * V.w, Math.floor(q / 4) * V.h, V.w, V.h, -V.cx * k, -V.cy * k, V.w * k, V.h * k);
      } else ctx.drawImage(maldicaoImg, -w / 2, -h / 2, w, h);
    } else {
      ctx.globalAlpha = Math.max(0, 1 - u) * 0.9;
      ctx.lineCap = 'round';
      const r = 40 + u * Math.max(W, H) * 1.05;
      for (const [w, col] of [[34 * (1 - u) + 8, 'rgba(120,255,140,0.35)'], [14 * (1 - u) + 4, '#C8FFB8']]) {
        ctx.lineWidth = w; ctx.strokeStyle = col;
        ctx.beginPath(); ctx.arc(cu.x, cu.y, r, Math.PI * 0.12, Math.PI * 0.88); ctx.stroke();
      }
    }
    ctx.restore();
  }
  for (const p of potions) {
    const u = Math.min(p.t / p.dur, 1);
    const x = p.sx + (p.tx - p.sx) * u;
    const y = p.sy + (p.ty - p.sy) * u - Math.sin(u * Math.PI) * 70;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(u * Math.PI * 5);
    if (ok(potionImg)) {
      const w = 46, h = w * potionImg.naturalHeight / potionImg.naturalWidth;
      ctx.drawImage(potionImg, -w / 2, -h / 2, w, h);
    } else {
      ctx.fillStyle = '#8E44AD'; ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
  for (const s of splashes) {
    const u = s.t / 0.9;
    ctx.globalAlpha = (1 - u) * 0.8;
    ctx.fillStyle = '#8E44AD';
    ctx.beginPath(); ctx.ellipse(s.x, s.y, 30 + u * 70, (30 + u * 70) * 0.45, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#D6B3F2'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(s.x, s.y, 20 + u * 110, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

// texto grande com contorno (fonte pirata New Rocker, carregada no game.js)
function bossText(text, x, y, size, col, stroke) {
  ctx.font = size + 'px "New Rocker", Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(5, size * 0.16);
  ctx.strokeStyle = stroke || '#2a1a24';
  ctx.strokeText(text, x, y);
  ctx.fillStyle = col || '#F6EBC8';
  ctx.fillText(text, x, y);
}

// letreiro: faixa de pergaminho com pontas em V que se abre, balança e fecha
const LETREIROS = {
  aviso:  { fill: '#3a2f55', fill2: '#2a2140', edge: '#1a1226', line: '#C9A0F0', title: '#E8D4FF', sub: '#C9A0F0', tail: '#241a38' },
  chefe:  { fill: '#E6D3A0', fill2: '#CFB67A', edge: '#2a1a10', line: '#8a5a2a', title: '#6B2A8A', sub: '#5a3a1a', tail: '#B99A5E' },
  pausa:  { fill: '#E6D3A0', fill2: '#CFB67A', edge: '#2a1a10', line: '#8a5a2a', title: '#5a2f12', sub: '#5a3a1a', tail: '#B99A5E' },
  fim:    { fill: '#E6D3A0', fill2: '#CFB67A', edge: '#2a1a10', line: '#8a5a2a', title: '#8a1c14', sub: '#5a3a1a', tail: '#B99A5E' },
  fantasma:{ fill: '#D5E6C6', fill2: '#A9C79C', edge: '#14221a', line: '#3f6a4a', title: '#1f5a34', sub: '#2f4a38', tail: '#86A98A' },
  sangue: { fill: '#C9C2B4', fill2: '#9E968A', edge: '#1a0c0c', line: '#7a1a16', title: '#8a1414', sub: '#3a2420', tail: '#7f776c' },
  tropical:{ fill: '#F6D98A', fill2: '#E8A24E', edge: '#2a1a10', line: '#2E8A6A', title: '#1E6A4A', sub: '#6a3a1a', tail: '#C8823A' },
  gelo:   { fill: '#DCEEF2', fill2: '#A9CCD6', edge: '#0e2026', line: '#3d7a8a', title: '#1d5566', sub: '#2f4a52', tail: '#86AEB8' },
  eletrico:{ fill: '#2a3550', fill2: '#1a2238', edge: '#0a0e1a', line: '#FFE35A', title: '#FFF3A0', sub: '#8FE8FF', tail: '#151c30' },
  vodu:   { fill: '#24382a', fill2: '#16251a', edge: '#08100a', line: '#9CFF8A', title: '#D8FFC8', sub: '#9CFF8A', tail: '#132018' },
  musica: { fill: '#3a2850', fill2: '#25183a', edge: '#0e0818', line: '#C9A0F0', title: '#F0DFFF', sub: '#B8A0E8', tail: '#1e1430' },
  abismo: { fill: '#3a3458', fill2: '#241f3a', edge: '#0d0a18', line: '#7CF0C8', title: '#C9FFF0', sub: '#9FB8FF', tail: '#1c1830' },
  pedra:  { fill: '#D9D6CA', fill2: '#B3AFA2', edge: '#1c1a18', line: '#7a5a2a', title: '#4a2a5a', sub: '#3f4a2a', tail: '#8f8b80' },
  tesouro:{ fill: '#F6D77A', fill2: '#D9A33A', edge: '#2a1a10', line: '#8a5a14', title: '#8a1c14', sub: '#5a3a1a', tail: '#B8841E' },
  vitoria:{ fill: '#F2C14E', fill2: '#D9962E', edge: '#2a1a10', line: '#7a4a14', title: '#5a2a08', sub: '#5a3a1a', tail: '#B8741E' }
};
let letreiroCentroY = null;   // quem precisar põe o letreiro em outra altura (fim de partida com cartão alto: game.js)
const letreiroSom = { nome: '', t: -9 };
function letreiro(title, sub, u, tema, wobble) {
  if (u <= 0 || u >= 1) return;
  if (u < 0.25 && !paused && title !== letreiroSom.nome) sfx('faixa');   // o pano desenrola uma vez por letreiro
  if (!paused) { if (clock - letreiroSom.t > 0.3 && u < 0.25 && title === letreiroSom.nome) sfx('faixa'); letreiroSom.nome = title; letreiroSom.t = clock; }
  const T = LETREIROS[tema] || LETREIROS.chefe;
  const openU = easeBack(u / 0.18);
  const closeU = u > 0.84 ? (1 - u) / 0.16 : 1;
  let size = Math.min(W * 0.095, 40);
  ctx.save();
  ctx.font = size + 'px "New Rocker", Georgia, serif';
  let tw = ctx.measureText(title).width;
  if (tw + 110 > W - 16) { size *= (W - 126) / tw; ctx.font = size + 'px "New Rocker", Georgia, serif'; tw = ctx.measureText(title).width; }   // título longo: letra menor para caber
  let subSize = size * 0.5, sw = 0;
  if (sub) {                                                     // o subtítulo também precisa caber na faixa
    ctx.font = subSize + 'px "New Rocker", Georgia, serif';
    sw = ctx.measureText(sub).width;
    if (sw + 100 > W - 16) { subSize *= (W - 116) / sw; sw = W - 116; }
    ctx.font = size + 'px "New Rocker", Georgia, serif';
  }
  const w = Math.min(Math.max(tw + 110, sw + 100, 240), W - 16);
  const h = size * 1.55 + (sub ? size * 0.62 : 0) + 20;
  ctx.globalAlpha = closeU;
  ctx.translate(W / 2, letreiroCentroY !== null ? letreiroCentroY : H * 0.34);
  ctx.rotate(Math.sin(clock * (wobble ? 3 : 1.2)) * (wobble ? 0.018 : 0.006) - 0.012);
  ctx.scale(Math.max(0.01, openU), Math.max(0.01, openU) * closeU);
  if (faixaPinta(title, sub, T)) { ctx.restore(); return; }   // arte (placas.js)
  const bw = w - 44, x0 = -bw / 2, y0 = -h / 2;
  // pontas em V, atrás
  for (const side of [-1, 1]) {
    const ox = side * bw / 2, ex = side * (w / 2);
    ctx.beginPath();
    ctx.moveTo(ox, y0 + 14); ctx.lineTo(ex, y0 + 14);
    ctx.lineTo(ex - side * 18, y0 + 14 + h / 2); ctx.lineTo(ex, y0 + 14 + h);
    ctx.lineTo(ox, y0 + 14 + h); ctx.closePath();
    ctx.fillStyle = T.tail; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = T.edge; ctx.lineJoin = 'round'; ctx.stroke();
  }
  // faixa principal
  const g = ctx.createLinearGradient(0, y0, 0, y0 + h);
  g.addColorStop(0, T.fill); g.addColorStop(1, T.fill2);
  ctx.fillStyle = g; ctx.strokeStyle = T.edge; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.rect(x0, y0, bw, h); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = T.line; ctx.lineWidth = 2; ctx.globalAlpha = closeU * 0.8;
  ctx.strokeRect(x0 + 7, y0 + 7, bw - 14, h - 14);
  ctx.globalAlpha = closeU;
  // texto
  const ty = sub ? -size * 0.28 : 0;
  ctx.font = size + 'px "New Rocker", Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillText(title, 2, ty + 3);
  ctx.fillStyle = T.title; ctx.fillText(title, 0, ty);
  if (sub) {
    ctx.font = subSize + 'px "New Rocker", Georgia, serif';
    ctx.fillStyle = T.sub; ctx.fillText(sub, 0, size * 0.78);
  }
  ctx.restore();
}

// letreiros do chefe (chegada, nome, vitória): desenhados ANTES dos barris e dos bichos, que passam na frente (game.js)
function drawBossLetreiros() {
  if (bossPending && !boss) {
    if (warnStart < 0) warnStart = clock;
    const wt = clock - warnStart;
    if (typeof modoJogo !== 'undefined' && modoJogo === 'historia') letreiro('Confronto principal!', 'Lenda do Oceano', Math.min(wt / 3.4, 0.8), 'aviso', true);
    else letreiro('Algo se aproxima...', 'o mar está agitado', Math.min(wt / 3.4, 0.8), 'aviso', true);   // fica aberto até a Sereia chegar
  } else warnStart = -1;
  const b = boss;
  if (!b) return;
  if (b.phase === 'entry' || b.t < 3.4) {
    const nv = CHEFES_NOVOS[b.kind];
    letreiroCentroY = nv && H < 740 ? H * 0.87 : nv || b.kind === 'enguia' ? Math.max(166, H * 0.215) : H * 0.54;   // a faixa não tapa o rosto dele: em terra (e na Enguia) fica em cima, ou no chão se a tela é baixa; no mar, embaixo
    if (nv) letreiro(chefeNomeTela(nv.nome), nv.aviso, (b.t - 0.9) / 2.5, nv.tema);
    else if (b.kind === 'fantasma') letreiro(chefeNomeTela('Capitão Fantasma'), 'Cuidado com a maldição!', (b.t - 0.9) / 2.5, 'fantasma');
    else if (b.kind === 'caranguejo') letreiro(chefeNomeTela('Caranguejo Guardião'), 'Pegue o tesouro antes que ele fuja!', (b.t - 0.9) / 2.5, 'tesouro');
    else if (b.kind === 'tubarao') letreiro(chefeNomeTela('Tubarão Acorrentado'), 'Cuidado com o bote!', (b.t - 0.9) / 2.5, 'sangue');
    else if (b.kind === 'kraken') letreiro(chefeNomeTela('Kraken'), 'Não deixe as luzes se apagarem!', (b.t - 0.9) / 2.5, 'abismo');
    else if (b.kind === 'tartaruga') letreiro(chefeNomeTela('Tartaruga Anciã'), 'Cada coco tem 2 símbolos!', (b.t - 0.9) / 2.5, 'tropical');
    else if (b.kind === 'musico') letreiro(chefeNomeTela('Músico Fantasma'), 'Repita a melodia!', (b.t - 0.9) / 2.5, 'musica');
    else if (b.kind === 'bruxa') letreiro(chefeNomeTela('Bruxa Vodu'), 'Arranque os alfinetes do boneco!', (b.t - 0.9) / 2.5, 'vodu');
    else if (b.kind === 'enguia') letreiro(chefeNomeTela('Enguia Elétrica'), 'Só leva dano quando acende!', (b.t - 0.9) / 2.5, 'eletrico');
    else if (b.kind === 'baleia') letreiro(chefeNomeTela('Baleia Branca'), 'Acerte quando ela estiver à tona!', (b.t - 0.9) / 2.5, 'gelo');
    else letreiro(chefeNomeTela('Sereia Traiçoeira'), 'Cuidado com a poção!', (b.t - 0.9) / 2.5, 'chefe');
  }
  letreiroCentroY = null;
  if (b.phase === 'dying' || b.phase === 'out') letreiroCentroY = CHEFES_NOVOS[b.kind] ? null : H * 0.54;   // Capítulo 1: a faixa fica embaixo dele, para não tapar a queda
  if (b.phase === 'dying') letreiro(chefeNomeTela(null) ? 'Lenda vencida!' : CHEFES_NOVOS[b.kind] ? CHEFES_NOVOS[b.kind].vencido : b.kind === 'fantasma' ? 'Capitão derrotado!' : b.kind === 'caranguejo' ? 'Tesouro conquistado!' : b.kind === 'tubarao' ? 'Tubarão derrotado!' : b.kind === 'kraken' ? 'Kraken derrotado!' : b.kind === 'baleia' ? 'Baleia derrotada!' : b.kind === 'tartaruga' ? 'Tartaruga derrotada!' : b.kind === 'enguia' ? 'Enguia derrotada!' : b.kind === 'musico' ? 'Músico derrotado!' : b.kind === 'bruxa' ? 'Bruxa derrotada!' : 'Sereia derrotada!', '+' + bossPremio() + ' de ouro  •  +' + BOSS_POINTS + ' pontos', (b.dyingT - 0.3) / 2.4, 'vitoria');
  letreiroCentroY = null;
  if (b.phase === 'flee') letreiro('Ele fugiu!', 'e levou o resto do tesouro', (b.fleeT - 0.1) / 2.3, 'fim');
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

// barra de vida e avisos (por cima de tudo, menos o "fim de jogo")
function drawBossUI() {
  if (curseFlash > 0) { ctx.fillStyle = 'rgba(120,255,150,' + (0.3 * curseFlash / 0.4) + ')'; ctx.fillRect(0, 0, W, H); }

  // névoa roxa enquanto está embaçado
  if (blurMix > 0.02 || potionFlash > 0) {
    const m = blurMix;
    ctx.fillStyle = 'rgba(100,40,150,' + (0.18 * m + potionFlash * 0.5) + ')';
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 4; i++) {
      const cx = W * (0.5 + 0.4 * Math.sin(clock * 0.7 + i * 1.9));
      const cy = H * (0.45 + 0.25 * Math.cos(clock * 0.5 + i * 2.3));
      const r = Math.max(W, H) * 0.35;
      const gr = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      gr.addColorStop(0, 'rgba(170,100,230,' + 0.28 * m + ')');
      gr.addColorStop(1, 'rgba(170,100,230,0)');
      ctx.fillStyle = gr;
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    }
  }

  const b = boss;
  if (!b) return;

  // barra de vida
  const slide = b.phase === 'entry' ? bossEase((b.t - 0.3) / 0.8) : 1;
  const alpha = b.phase === 'out' ? Math.max(0, 1 - b.outT / 0.6) : 1;
  const bw = Math.min(W * 0.72, 330), bh = 20;
  const bx = (W - bw) / 2 + (b.hurt > 0 && b.phase === 'fight' ? Math.sin(clock * 85) * 4 * Math.min(1, b.hurt * 4) : 0), by = 64 - (1 - slide) * 90;
  ctx.save();
  ctx.globalAlpha = alpha;
  const nova = barraDesenha(b, by + bh / 2 - (1 - slide) * 60, bx - (W - bw) / 2), cxNome = nova ? barraMeio() : W / 2;   // moldura de ferro com o rosto do chefe (barra-vida.js)
  if (!nova) {   // a arte ainda não chegou: barra simples
  ctx.fillStyle = '#3b2a1a';
  rrect(bx - 4, by - 4, bw + 8, bh + 8, 10); ctx.fill();
  ctx.fillStyle = '#1d1410';
  rrect(bx, by, bw, bh, 7); ctx.fill();
  const frac = v => Math.max(0, Math.min(1, v / b.max));
  ctx.save();
  rrect(bx, by, bw, bh, 7); ctx.clip();
  ctx.fillStyle = '#F2C14E';                       // rastro do dano
  ctx.fillRect(bx, by, bw * frac(b.trail), bh);
  ctx.fillStyle = '#C0392B';                       // vida
  ctx.fillRect(bx, by, bw * frac(b.shownHp), bh);
  ctx.fillStyle = 'rgba(255,255,255,0.22)';        // brilho
  ctx.fillRect(bx, by + 2, bw * frac(b.shownHp), 4);
  ctx.restore();
  ctx.strokeStyle = '#F6EBC8'; ctx.lineWidth = 2;
  rrect(bx, by, bw, bh, 7); ctx.stroke();
  if (b.furia > 0.05 && FURIA[b.kind]) { ctx.strokeStyle = 'rgba(' + FURIA[b.kind].aura + ',' + b.furia * (0.6 + 0.3 * Math.sin(clock * 7)) + ')'; ctx.lineWidth = 3.5; rrect(bx - 4, by - 4, bw + 8, bh + 8, 10); ctx.stroke(); }   // em fúria, a moldura acende
  }
  bossText(chefeNomeTela(null) || (CHEFES_NOVOS[b.kind] ? CHEFES_NOVOS[b.kind].nome : b.kind === 'fantasma' ? 'Capitão Fantasma' : b.kind === 'caranguejo' ? 'Caranguejo Guardião' : b.kind === 'tubarao' ? 'Tubarão Acorrentado' : b.kind === 'kraken' ? 'Kraken' : b.kind === 'baleia' ? 'Baleia Branca' : b.kind === 'tartaruga' ? 'Tartaruga Anciã' : b.kind === 'enguia' ? 'Enguia Elétrica' : b.kind === 'musico' ? 'Músico Fantasma' : b.kind === 'bruxa' ? 'Bruxa Vodu' : 'Sereia Traiçoeira'), cxNome, by + bh + (nova ? 26 : 20), 16, '#F6EBC8');
  if (b.kind === 'kraken') drawKrakenVidas(b, by + bh + (nova ? 48 : 42), alpha, cxNome);
  ctx.restore();
  if (b.kind === 'caranguejo' && (b.phase === 'entry' || b.phase === 'fight')) drawAmpulheta(b, by + bh + (nova ? 50 : 44), alpha);

  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

// relógio de areia do Caranguejo (abaixo do nome): o tempo até ele fugir
function drawAmpulheta(b, y, alpha) {
  const frac = Math.max(0, Math.min(1, b.tempo / CARANG_TEMPO));
  const urg = b.tempo < 6;                       // últimos segundos: fica vermelho e treme
  const w = Math.min(W * 0.5, 200), h = 14, x = (W - w) / 2 + (urg ? Math.sin(clock * 40) * 1.5 : 0);
  ctx.save();
  ctx.globalAlpha = alpha;
  // ampulheta desenhada
  const ax = x - 18, ay = y;
  ctx.fillStyle = '#F6EBC8'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 2.5; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(ax - 8, ay - 11); ctx.lineTo(ax + 8, ay - 11); ctx.lineTo(ax, ay); ctx.lineTo(ax + 8, ay + 11); ctx.lineTo(ax - 8, ay + 11); ctx.lineTo(ax, ay); ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#E0A82E';
  ctx.beginPath(); ctx.moveTo(ax - 6 * frac, ay - 9 * frac + 0); ctx.lineTo(ax + 6 * frac, ay - 9 * frac); ctx.lineTo(ax, ay - 1); ctx.closePath(); ctx.fill();          // areia em cima
  ctx.beginPath(); ctx.moveTo(ax - 7 * (1 - frac), ay + 10); ctx.lineTo(ax + 7 * (1 - frac), ay + 10); ctx.lineTo(ax, ay + 10 - 9 * (1 - frac)); ctx.closePath(); ctx.fill();   // embaixo
  ctx.fillStyle = '#2a1a10'; ctx.fillRect(ax - 10, ay - 13, 20, 3); ctx.fillRect(ax - 10, ay + 10, 20, 3);
  // barra de areia
  ctx.fillStyle = '#3b2a1a'; rrect(x - 3, y - h / 2 - 3, w + 6, h + 6, 8); ctx.fill();
  ctx.fillStyle = '#1d1410'; rrect(x, y - h / 2, w, h, 6); ctx.fill();
  ctx.fillStyle = urg ? '#E0533A' : '#E0B341';
  if (frac > 0.01) { rrect(x, y - h / 2, w * frac, h, 6); ctx.fill(); }
  ctx.restore();
  bossText(Math.ceil(b.tempo) + 's', x + w + 22, y + 1, 15, urg ? '#FF8A6A' : '#F6EBC8');
}
