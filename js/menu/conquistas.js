// ======================================================
//  CONQUISTAS
//  - Pontos numa partida: 100, 250, 500, 750, 1000 e 1500
//    (bloqueada: medalha apagada, mas já mostrando a meta)
//  - Um chefe derrotado = conquista com o rosto dele
//    (bloqueada: "?" no lugar do rosto)
//  Fica salvo no aparelho. Botão do troféu no menu, entre o ouro e o recorde.
//  (carregue ANTES do game.js)
// ======================================================

const CONQ_PONTOS = [100, 250, 500, 750, 1000, 1500];
// material de cada medalha. Se existir a arte própria (assets/images/conquistas/medalha-<material>.png), ela é usada;
// senão, a medalha de ouro é "pintada" no código com o filtro abaixo.
const CONQ_MATERIAL = {
  100: { nome: 'Bronze', img: 'medalha-bronze', filtro: 'sepia(1) saturate(2.6) hue-rotate(-22deg) brightness(0.68) contrast(1.15)', txt: '#3a1a06', cont: '#F1C9A0' },
  250: { nome: 'Prata', img: 'medalha-prata', filtro: 'grayscale(1) brightness(1.18) contrast(1.05)', txt: '#2a2e36', cont: '#F2F4F8' },
  500: { nome: 'Ouro', img: 'medalha', filtro: 'none', txt: '#7a2a0a', cont: '#FFF1C2' },
  750: { nome: 'Esmeralda', img: 'medalha-esmeralda', filtro: 'hue-rotate(100deg) saturate(1.8) brightness(0.72) contrast(1.15)', txt: '#073a22', cont: '#C9F7DD' },
  1000: { nome: 'Diamante Azul', img: 'medalha-diamante-azul', filtro: 'hue-rotate(180deg) saturate(1.8) brightness(0.7) contrast(1.15)', txt: '#F2F8FF', cont: '#0a1a4e' },
  1500: { nome: 'Pérola Negra', img: 'medalha-perola-negra', filtro: 'grayscale(1) brightness(0.42) contrast(1.4)', txt: '#F4ECFF', cont: '#120c18' },
};

// Chefes: para colocar um novo (Tubarão, Kraken, Caranguejo...), copie uma linha.
//  id  = o mesmo 'kind' do chefe no chefes.js
//  img = arte do chefe;  cx, cy = centro do rosto na imagem (0 a 1);  r = tamanho do recorte (fração da largura)
const CONQ_CHEFES = [
  {
    id: 'fantasma', nome: 'Capitão Fantasma', img: 'fantasma/capitao-fantasma-parado.png', cx: 0.50, cy: 0.24, r: 0.24,
    fundo: 'fundo-fantasma-base.jpg',
    historia: 'Dizem que este capitão afundou com o próprio navio numa noite sem lua, amaldiçoado pelo tesouro que roubou. Mas o mar não quis a sua alma. Hoje ele navega pela névoa à frente de uma tripulação de mortos e confunde os símbolos com a sua maldição. Quem ouve a sua risada ao longe raramente vê o amanhecer.'
  },
  {
    id: 'sereia', nome: 'Sereia Traiçoeira', fem: true, img: 'sereia/sereia-parada.png', cx: 0.55, cy: 0.19, r: 0.33,
    fundo: 'fundo-sereia-base.jpg',
    historia: 'Nas noites calmas, um canto atravessa a névoa perto dos recifes. Quem escuta esquece o leme, esquece o próprio nome e segue a voz dela até as pedras. Poucos voltaram para contar. Enquanto canta, ela lança poções e chama as conchas do fundo do mar. Por trás do sorriso, os dentes são de tubarão.'
  },
  {
    id: 'caranguejo', nome: 'Caranguejo Guardião', img: 'caranguejo/caranguejo-parado.png', cx: 0.5, cy: 0.33, r: 0.22,
    fundo: 'fundo-caranguejo-base.jpg',
    historia: 'Numa praia escondida entre os recifes, um caranguejo colossal guarda o ouro de séculos de naufrágios. Cada moeda perdida no fundo do mar acaba presa à sua carapaça. Ele não enfrenta ninguém: foge, se esconde e se fecha como um cofre. Poucos o encontraram, e menos ainda conseguiram arrancar dele uma única moeda.'
  },
  {
    id: 'tubarao', nome: 'Tubarão Acorrentado', img: 'tubarao/tubarao-parado.png', cx: 0.36, cy: 0.42, r: 0.24,
    fundo: 'fundo-tubarao-base.jpg',
    historia: 'Dizem que ele perdeu o olho lutando contra um navio inteiro, e que as correntes em seu corpo são da âncora que tentou prendê-lo. Não bastou. Desde então ele patrulha o cemitério de navios, onde os ossos de quem o enfrentou viraram peixes que lhe obedecem. Quando a água fica vermelha, já é tarde demais.'
  },
  {
    id: 'kraken', nome: 'Kraken', img: 'kraken/kraken-corpo.png', cx: 0.5, cy: 0.33, r: 0.3,
    fundo: 'fundo-kraken-base.jpg',
    historia: 'No ponto mais fundo do mar, onde a luz do sol nunca chegou, dorme o Kraken. Há séculos ele guarda o Abismo Sem Fundo e tudo o que foi esquecido lá embaixo. Quem desce até ele precisa enfrentar cinco tentáculos e as conchas gigantes que o protegem. Nenhum navio que o despertou voltou à superfície.'
  },
  {
    id: 'tartaruga', nome: 'Tartaruga Anciã', fem: true, img: 'tartaruga/tartaruga-parada.png', cx: 0.17, cy: 0.5, r: 0.16,
    fundo: 'fundo-tartaruga-base.jpg',
    historia: 'Muitos piratas enterraram tesouros numa pequena ilha de duas palmeiras e nunca mais a encontraram. Não era culpa do mapa: a ilha era o casco de uma tartaruga tão antiga que dormiu por séculos à deriva. Quando desperta, sacode as palmeiras e lança cocos duros como balas de canhão. O baú em suas costas nunca foi aberto.'
  },
  {
    id: 'baleia', nome: 'Baleia Branca', fem: true, img: 'baleia/baleia-parada.png', cx: 0.24, cy: 0.52, r: 0.2,
    fundo: 'fundo-baleia-base.jpg',
    historia: 'Nos mares gelados do norte, os baleeiros falam de uma baleia branca como a neve, coberta de cicatrizes e de arpões quebrados de quem tentou caçá-la. Nenhum navio conseguiu. Ela desaparece nas profundezas e volta onde ninguém espera, e seu esguicho arranca homens do convés. Quando o mar fica calmo demais, ela já está por perto.'
  },
  {
    id: 'enguia', nome: 'Enguia Elétrica', fem: true, img: 'enguia/enguia-apagada.png', cx: 0.13, cy: 0.42, r: 0.15,
    fundo: 'fundo-enguia-base.jpg',
    historia: 'Os marinheiros juram que algumas tempestades não vêm do céu, mas do fundo do mar. Lá embaixo vive uma enguia tão carregada que acende a água inteira quando desperta. Apagada, nada a atinge; acesa, fica exposta. Dizem que numa noite ela apagou todas as estrelas para caçar no escuro. Se a água começar a formigar, prepare o canhão.'
  },
  {
    id: 'musico', nome: 'Músico Fantasma', img: 'musico/musico-tocando.png', cx: 0.5, cy: 0.2, r: 0.22,
    fundo: 'fundo-musico-base.jpg',
    historia: 'Dizem que ele era o maior violinista dos sete mares, e que tocou na noite do naufrágio até a última onda cobrir o convés. Nem a morte interrompeu a música. Hoje ele toca para os afogados num palco feito do navio afundado, e cada nota se torna um espírito. Quem erra a sua melodia passa a eternidade ouvindo-a.'
  },
  {
    id: 'bruxa', nome: 'Bruxa Vodu', fem: true, img: 'bruxa/bruxa-costurando.png', cx: 0.5, cy: 0.24, r: 0.22,
    fundo: 'fundo-bruxa-base.jpg',
    historia: 'No fundo de um manguezal, onde o pântano encontra o mar, vive uma bruxa que nenhum pirata ousa enfrentar. Ela não precisa de canhões: basta um fio de cabelo ou um retalho de casaco para costurar um boneco com o rosto da vítima. Cada alfinete cravado no boneco é sentido no corpo. Só sobrevive quem arranca os alfinetes antes do fim do feitiço.'
  },
];
// páginas na mesma ordem das ilhas do Modo História (pedido dele 15/12; igual à lista ILHAS do ilhas.js)
const CONQ_ORDEM = ['sereia', 'fantasma', 'tartaruga', 'tubarao', 'caranguejo', 'enguia', 'musico', 'baleia', 'bruxa', 'kraken'];
CONQ_CHEFES.sort((a, b) => CONQ_ORDEM.indexOf(a.id) - CONQ_ORDEM.indexOf(b.id));

const conqImgs = {};
for (const n of ['icone-conquistas', 'medalha', 'moldura-chefe', 'livro-fechado', 'medalha-bronze', 'medalha-prata', 'medalha-esmeralda', 'medalha-diamante-azul', 'medalha-perola-negra', 'diario-fechado']) {
  conqImgs[n] = new Image(); conqImgs[n].src = 'assets/images/conquistas/' + n + '.png';
}
for (const c of CONQ_CHEFES) {
  c.im = new Image(); c.im.src = 'assets/images/chefes/' + c.img;
  c.bg = new Image(); c.bg.src = 'assets/images/fundos/' + c.fundo;
}
// fonte de livro antigo (assets/fonts/im-fell-english.woff2)
const FONTE_LIVRO = '"IM Fell English", Georgia, serif';
try { const ff = new FontFace('IM Fell English', 'url(assets/fonts/im-fell-english.woff2)'); ff.load().then(f => document.fonts.add(f)).catch(() => {}); } catch (e) {}

// ---------- salvar / carregar ----------
let conqFeitas = {};
try { conqFeitas = JSON.parse(localStorage.getItem('pirateConquistas') || '{}') || {}; } catch (e) { conqFeitas = {}; }
function conqSalvar() { try { localStorage.setItem('pirateConquistas', JSON.stringify(conqFeitas)); } catch (e) { } }
function conqTem(id) { return !!conqFeitas[id]; }
function conqTotal() { return CONQ_PONTOS.length + CONQ_CHEFES.length + CONQ_SELOS.length; }
function conqQuantas() {
  let n = 0;
  for (const p of CONQ_PONTOS) if (conqTem('pts' + p)) n++;
  for (const c of CONQ_CHEFES) if (conqTem('chefe-' + c.id)) n++;
  for (const s of CONQ_SELOS) if (conqTem('selo-' + s.id)) n++;
  return n;
}

// ---------- Selos da Jornada (Capítulo 1, 2ª edição) ----------
// Nove por aba (pedido dele, 30-12-2026). aba: 'facanhas' (Desafios), 'cap2'; sem nada = Capítulo 1. 'conta' = progresso mostrado no balãozinho (ex.: 12/30).
// Quem já tinha progresso ganha os selos em silêncio ao abrir o jogo (conqJornadaCheck(false)).
const CONQ_GUARD_META = 30, CONQ_PARRY_META = 10, CONQ_CASCO_META = 300;
const CONQ_SELOS = [
  { id: 'terra', nome: 'Terra à Vista!', desc: 'Conquiste a primeira ilha.', cor: '#2d6a4a' },
  { id: 'adaga', nome: 'A Adaga da Rosa', desc: 'Encontre a adaga perdida na Praia do Tesouro.', cor: '#8a1c2a' },
  { id: 'sombra', nome: 'Sombra na Névoa', desc: 'Toque no Viajante quando ele aparecer no mapa.', cor: '#3a3448' },
  { id: 'guardioes', nome: 'Caçador de Guardiões', desc: 'Derrote 30 Guardiões.', cor: '#2a4f8a',
    conta: () => Math.min(CONQ_GUARD_META, conqGuardTotal()) + '/' + CONQ_GUARD_META },
  { id: 'perfeita', nome: 'Ilha Perfeita', desc: 'Conquiste uma ilha com 3 estrelas.', cor: '#a8641a' },
  { id: 'porumfio', nome: 'Por um Fio', desc: 'Vença um chefe com uma única vida restante.', cor: '#b0566a' },
  { id: 'lobo', aba: 'facanhas', nome: 'Lobo do Mar', desc: 'Faça 500 pontos no modo Difícil.', cor: '#5a2a1a' },
  { id: 'marsemfim', aba: 'facanhas', nome: 'Mar Sem Fim', desc: 'Derrote 3 chefes numa só partida do Infinito ou do Difícil.', cor: '#1d5a66' },
  { id: 'casco', aba: 'facanhas', nome: 'Casco Intacto', desc: 'Faça 300 pontos no Infinito ou no Difícil sem perder nenhuma vida.', cor: '#5f6b78' },
  { id: 'imbativel', nome: 'Imbatível', desc: 'Vença o Kraken sem perder nenhuma vida.', cor: '#6a2a78' },
  { id: 'mapa', nome: 'O Mapa dos Deuses', desc: 'Complete o Capítulo 1.', cor: '#9a3a12' },
  { id: 'dourado', nome: 'Selo Dourado', desc: 'Junte as 30 estrelas do Capítulo 1.', cor: 'ouro',
    conta: () => (typeof ILHAS_CAP1 !== 'undefined' ? ILHAS_CAP1.reduce((n, il) => n + (ilhasEstrelas()[il.chefe] || 0), 0) : 0) + '/30' },
  // Capítulo 2: O Oceano dos Deuses
  { id: 'trovao', aba: 'cap2', nome: 'Queda do Trovão', desc: 'Vença Zeus.', cor: '#3f8fc8' },
  { id: 'nome', aba: 'cap2', nome: 'Nome Riscado', desc: 'Vença Hades.', cor: '#33343a' },
  { id: 'instante', aba: 'cap2', nome: 'No Último Instante', desc: 'Faça 10 defesas perfeitas.', cor: '#a01f2a',
    conta: () => Math.min(CONQ_PARRY_META, conqConta('pirateDefesas')) + '/' + CONQ_PARRY_META },
  { id: 'olimpo', aba: 'cap2', nome: 'Guardas do Olimpo', desc: 'Derrote 30 Guardiões do Capítulo 2.', cor: '#8a5a2a',
    conta: () => Math.min(CONQ_GUARD_META, conqGuard2Total()) + '/' + CONQ_GUARD_META },
  { id: 'favor', aba: 'cap2', nome: 'Favor dos Deuses', desc: 'Conquiste uma ilha do Capítulo 2 com 3 estrelas.', cor: '#b9b2a2' },
  { id: 'mares', aba: 'cap2', nome: 'Senhor das Marés', desc: 'Vença Poseidon sem perder nenhuma vida.', cor: '#12606a' },
  { id: 'tronos', aba: 'cap2', nome: 'Os Três Tronos', desc: 'Vença Zeus, Hades e Poseidon.', cor: '#1e2c5c' },
  { id: 'oceano', aba: 'cap2', nome: 'O Oceano dos Deuses', desc: 'Chegue ao reino de Poseidon.', cor: '#5a2f8a' },
  { id: 'louros', aba: 'cap2', nome: 'Louros de Ouro', desc: 'Junte as 30 estrelas do Capítulo 2.', cor: 'ouro',
    conta: () => (typeof ILHAS_CAP2 !== 'undefined' ? ilhasEstrelasTotal(ILHAS_CAP2) : 0) + '/30' },
];
function conqConta(k) { try { return +localStorage.getItem(k) || 0; } catch (e) { return 0; } }
function conqMais(k) { const n = conqConta(k) + 1; try { localStorage.setItem(k, String(n)); } catch (e) { } return n; }
// Guardiões do Capítulo 2: quem já tinha vencido ilhas de lá começa com os três de cada uma
function conqGuard2Total() { return Math.max(conqConta('pirateGuardioes2'), typeof ILHAS_CAP2 !== 'undefined' ? 3 * ILHAS_CAP2.filter(il => ilhasVencidas().includes(il.chefe)).length : 0); }
function conqGuardTotal() { try { return +localStorage.getItem('pirateGuardioes') || 0; } catch (e) { return 0; } }
function conqSelo(id, aviso) {
  const s = CONQ_SELOS.find(x => x.id === id);
  if (!s || conqTem('selo-' + id)) return;
  if (aviso === false) { conqFeitas['selo-' + id] = Date.now(); conqSalvar(); return; }
  conqGanhar('selo-' + id, s.nome, { tipo: 'selo', selo: s });
}
// confere os selos que dependem do progresso da história (estrelas, ilhas vencidas)
function conqJornadaCheck(aviso) {
  if (typeof ILHAS === 'undefined' || typeof ilhasVencidas !== 'function') return;
  const v = ilhasVencidas(), est = ilhasEstrelas();
  if (v.length >= 1) conqSelo('terra', aviso);
  if (v.includes('caranguejo')) conqSelo('adaga', aviso);
  if (ILHAS_CAP1.some(il => (est[il.chefe] || 0) >= 3)) conqSelo('perfeita', aviso);
  if (v.includes('kraken')) conqSelo('mapa', aviso);
  if ((est.kraken || 0) >= 3) conqSelo('imbativel', aviso);
  if (ILHAS_CAP1.reduce((n, il) => n + (est[il.chefe] || 0), 0) >= ILHAS_CAP1.length * 3) conqSelo('dourado', aviso);
  if (conqGuardTotal() >= CONQ_GUARD_META) conqSelo('guardioes', aviso);
  if (typeof ILHAS_CAP2 === 'undefined') return;                 // Capítulo 2
  if (v.includes('zeus')) conqSelo('trovao', aviso);
  if (v.includes('hades')) conqSelo('nome', aviso);
  if (['zeus', 'hades', 'poseidon'].every(d => v.includes(d))) conqSelo('tronos', aviso);
  if (ILHAS_CAP2.some(il => (est[il.chefe] || 0) >= 3)) conqSelo('favor', aviso);
  if ((est.poseidon || 0) >= 3) conqSelo('mares', aviso);
  if (v.includes('poseidon')) conqSelo('oceano', aviso);         // (cai no começo da luta: startBoss, em chefes.js)
  if (ilhasEstrelasTotal(ILHAS_CAP2) >= ILHAS_CAP2.length * 3) conqSelo('louros', aviso);
  if (conqGuard2Total() >= CONQ_GUARD_META) conqSelo('olimpo', aviso);
}
// uma defesa perfeita: parry no último instante (parryBrilha, em impacto.js)
function conqDefesa() { if (conqMais('pirateDefesas') >= CONQ_PARRY_META) conqSelo('instante'); }
// um Guardião derrotado (subchefes.js)
function conqGuardiao() {
  const n = conqGuardTotal() + 1;
  try { localStorage.setItem('pirateGuardioes', String(n)); } catch (e) { }
  if (n >= CONQ_GUARD_META) conqSelo('guardioes');
  if (modoJogo === 'historia' && ilhaCap(ilhaAtual) === 1) {
    const m = conqGuard2Total() + 1; try { localStorage.setItem('pirateGuardioes2', String(m)); } catch (e) { }
    if (m >= CONQ_GUARD_META) conqSelo('olimpo');
  }
}
let conqPartidaChefes = 0, conqUltPts = 0;   // chefes vencidos na partida atual (Mar Sem Fim)
let conqVidas = null, conqFerido = false;    // perdeu alguma vida nesta partida? (Casco Intacto)
function conqPartidaNova() { conqPartidaChefes = 0; conqUltPts = 0; conqVidas = null; conqFerido = false; }   // restart(), em game.js

// ---------- ganhar ----------
let conqAvisos = [];   // fila de avisos "Conquista!" na tela

function conqGanhar(id, titulo, desenho) {
  if (conqTem(id)) return;
  conqFeitas[id] = Date.now();
  conqSalvar();
  conqAvisos.push({ titulo: titulo, desenho: desenho, t: 0 });
}

// chamado todo quadro durante a partida (game.js)
function conqCheckPontos() {
  if (score < conqUltPts) conqPartidaChefes = 0;   // partida nova
  conqUltPts = score;
  if (conqVidas !== null && lives < conqVidas) conqFerido = true;
  conqVidas = lives;
  if (typeof modoJogo !== 'undefined' && modoJogo === 'dificil' && score >= 500) conqSelo('lobo');
  if (typeof modoJogo !== 'undefined' && modoJogo === 'historia') return;   // medalhas de pontos: só Infinito/Difícil
  if (!conqFerido && score >= CONQ_CASCO_META) conqSelo('casco');
  for (const p of CONQ_PONTOS) {
    if (score >= p && !conqTem('pts' + p)) conqGanhar('pts' + p, p + ' pontos', { tipo: 'pts', valor: p });
  }
}
// chamado quando um chefe morre (chefes.js)
function conqChefe(kind) {
  numSoma('lendas', 1);
  const c = CONQ_CHEFES.find(x => x.id === kind);
  if (c) conqGanhar('chefe-' + c.id, c.nome + (c.fem ? ' derrotada' : ' derrotado'), { tipo: 'chefe', chefe: c });
  if (typeof modoJogo !== 'undefined' && modoJogo !== 'historia' && ++conqPartidaChefes >= 3) conqSelo('marsemfim');
  if (lives > 0 && lives <= 1) conqSelo('porumfio');
}

// ---------- desenhos ----------
const okc = im => im && im.complete && im.naturalWidth > 0;

// medalha com o número no meio (apagada se ainda não ganhou)
function conqDesenhaMedalha(x, y, s, valor, feita) {
  const M = CONQ_MATERIAL[valor] || CONQ_MATERIAL[500];
  const propria = okc(conqImgs[M.img]);                       // tem arte própria desse material?
  const im = propria ? conqImgs[M.img] : conqImgs.medalha;
  ctx.save();
  if (!feita) ctx.globalAlpha = 0.35;
  const filtro = !feita ? 'grayscale(1)' : (!propria && M.filtro !== 'none') ? M.filtro : 'none';
  if (okc(im)) desenhaFiltrada(im, filtro, x - s / 2, y - s / 2, s, s);
  else { ctx.fillStyle = '#E0B341'; ctx.beginPath(); ctx.arc(x, y + s * 0.1, s * 0.38, 0, Math.PI * 2); ctx.fill(); }
  // brilho girando nas três mais raras
  if (feita && valor >= 750) {
    const a = Math.max(0, Math.sin(clock * 2 + valor)) ** 8;
    if (a > 0.05) {
      ctx.globalAlpha = a; ctx.fillStyle = valor === 750 ? '#E8FFF2' : valor === 1000 ? '#E6F6FF' : '#F2E8FF';
      const pequeno = valor === 750;                                   // esmeralda: brilho bem discreto
      if (pequeno) ctx.globalAlpha = a * 0.5;
      const sx = x + s * 0.2, sy = y - s * 0.02, r = s * (pequeno ? 0.05 : 0.12) * (0.5 + a);
      ctx.beginPath(); ctx.moveTo(sx, sy - r); ctx.lineTo(sx + r * 0.22, sy - r * 0.22); ctx.lineTo(sx + r, sy); ctx.lineTo(sx + r * 0.22, sy + r * 0.22);
      ctx.lineTo(sx, sy + r); ctx.lineTo(sx - r * 0.22, sy + r * 0.22); ctx.lineTo(sx - r, sy); ctx.lineTo(sx - r * 0.22, sy - r * 0.22); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 1;
    }
  }
  const txt = String(valor);
  let fs = s * 0.24;
  ctx.font = fs + 'px ' + FONTE_NUM;
  const tw = ctx.measureText(txt).width;
  if (tw > s * 0.44) fs *= (s * 0.44) / tw;
  uiTxt(txt, x, y + s * 0.11, fs, feita ? M.txt : '#5a4a3a', feita ? M.cont : '#d8ccb0', FONTE_NUM, Math.max(2, fs * 0.16));
  ctx.restore();
}

// moldura com o rosto do chefe (ou "?" se ainda não derrotou)
// retrato pronto: a moldura com o rosto é montada uma vez por tamanho e reaproveitada (a arte do chefe é grande para um retrato tão pequeno)
const conqMolduras = new Map();
function conqMoldura(s, c, feita) {
  const k = Math.min(2, typeof telaDpr === 'function' ? telaDpr() : 1), t = Math.ceil(s * 1.1 * k), id = c.id + '|' + !!feita + '|' + t;
  let m = conqMolduras.get(id);
  if (m) return m;
  if (!okc(conqImgs['moldura-chefe']) || (feita && !okc(c.im)) || (document.fonts && document.fonts.status !== 'loaded')) return null;
  if (conqMolduras.size > 90) conqMolduras.clear();
  m = document.createElement('canvas'); m.width = m.height = t;
  const era = ctx; ctx = m.getContext('2d'); ctx.scale(t / (s * 1.1), t / (s * 1.1));
  try { conqPintaChefe(s * 0.55, s * 0.55, s, c, feita); } finally { ctx = era; }
  conqMolduras.set(id, m);
  return m;
}
function conqDesenhaChefe(x, y, s, c, feita, vivo) {
  if (vivo && feita && okc(c.im)) { conqPintaChefe(x, y, s, c, feita, true); return; }   // livro aberto na página dele: respira e pisca
  const m = conqMoldura(s, c, feita);
  if (m) ctx.drawImage(m, x - s * 0.55, y - s * 0.55, s * 1.1, s * 1.1); else conqPintaChefe(x, y, s, c, feita);
}
function conqPintaChefe(x, y, s, c, feita, vivo) {
  const hx = x + (0.498 - 0.5) * s, hy = y + (0.527 - 0.5) * s, hr = s * 0.325;   // buraco da moldura
  ctx.save();
  ctx.beginPath(); ctx.arc(hx, hy, hr, 0, Math.PI * 2); ctx.clip();
  if (feita && okc(c.im)) {
    ctx.fillStyle = '#2c3a44'; ctx.fillRect(hx - hr, hy - hr, hr * 2, hr * 2);
    const iw = c.im.naturalWidth, ih = c.im.naturalHeight;
    const rr = c.r * iw;                      // raio do recorte, em pixels da imagem
    const k = hr / rr;
    if (vivo) { const n = /chefes\/(.+)\.\w+$/.exec(c.im.src); if (n) vivoLiga(c.im, n[1]); vivoQuadro(c.im, hx - c.cx * iw * k, hy - c.cy * ih * k, iw * k, ih * k); }
    else ctx.drawImage(c.im, hx - c.cx * iw * k, hy - c.cy * ih * k, iw * k, ih * k);
  } else {
    const g = ctx.createRadialGradient(hx, hy - hr * 0.3, hr * 0.1, hx, hy, hr);
    g.addColorStop(0, '#4a3624'); g.addColorStop(1, '#22160c');
    ctx.fillStyle = g; ctx.fillRect(hx - hr, hy - hr, hr * 2, hr * 2);
  }
  ctx.restore();
  if (!feita) uiTxt('?', hx, hy + hr * 0.06, hr * 1.2, '#E0B341', '#2a1a10', FONTE_NUM, Math.max(3, hr * 0.14));
  ctx.save();
  if (!feita) ctx.globalAlpha = 0.6;
  if (okc(conqImgs['moldura-chefe'])) ctx.drawImage(conqImgs['moldura-chefe'], x - s / 2, y - s / 2, s, s);
  else { ctx.strokeStyle = '#E0B341'; ctx.lineWidth = s * 0.06; ctx.beginPath(); ctx.arc(hx, hy, hr, 0, Math.PI * 2); ctx.stroke(); }
  ctx.restore();
}

// ---------- botão do troféu no menu (posição definida pelo menu-mapa.js) ----------
let conqBotao = null;   // { x, y, r }
function conqDesenhaBotao(x, y, r) {
  conqBotao = { x: x, y: y, r: r + 10 };
  uiRedondo(x, y, r, conqApertado > 0);                     // botão redondo de madeira, igual ao do pause
  const s = r * 1.3;
  if (okc(conqImgs['icone-conquistas'])) ctx.drawImage(conqImgs['icone-conquistas'], x - s / 2, y - s / 2 + 1, s, s);
  else uiTxt('?', x, y, r);
}
let conqApertado = 0;   // efeito de apertar o botão
function conqTocouBotao(x, y) {
  return conqBotao && Math.hypot(x - conqBotao.x, y - conqBotao.y) < conqBotao.r;
}

// ---------- tela de conquistas (abre por cima do menu, no pergaminho) ----------
// 2ª edição (16-12): três partes. Façanhas no Mar (as 5 medalhas de sempre, numa fila),
// Selos da Jornada (10 selos de cera do Capítulo 1) e a estante com o Livro dos Chefes e o Diário do Jasper.
// Tocar num selo mostra um balãozinho com o nome e como ganhar.
// ---------- selo de cera ----------
function conqDesenhaSelo(x, y, s, selo, feita) {
  const r = s / 2, ouro = selo.cor === 'ouro';
  ctx.save(); ctx.translate(x, y);
  if (feita && ouro) {   // o Selo Dourado brilha
    const f = 0.85 + 0.15 * Math.sin(clock * 3);
    const g = ctx.createRadialGradient(0, 0, r * 0.6, 0, 0, r * 1.7 * f);
    g.addColorStop(0, 'rgba(255,220,120,0.65)'); g.addColorStop(1, 'rgba(255,220,120,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r * 1.7 * f, 0, Math.PI * 2); ctx.fill();
  }
  ctx.rotate(((selo.id.length * 37) % 10 - 5) * 0.025);   // cada selo um pouquinho torto
  if (!selo.im) { selo.im = new Image(); selo.im.src = 'assets/images/conquistas/selos/selo-' + selo.id + '.png'; }
  if (okc(selo.im)) {   // arte do selo (assets/images/conquistas/selos/selo-<id>.png); trancado = cinza e apagado
    const t = s * 1.1;
    if (feita) ctx.drawImage(selo.im, -t / 2, -t / 2, t, t);
    else { ctx.globalAlpha = 0.55; desenhaFiltrada(selo.im, 'grayscale(1) brightness(1.05)', -t / 2, -t / 2, t, t); }
    ctx.restore(); return;
  }
  ctx.fillStyle = 'rgba(30,10,5,0.3)'; ctx.beginPath(); ctx.arc(1.5, 3, r, 0, Math.PI * 2); ctx.fill();
  // borda derretida
  ctx.beginPath();
  for (let n = 0; n <= 28; n++) { const a = n / 28 * Math.PI * 2, rr = r * (n % 2 ? 0.9 : 1) * (1 + 0.04 * Math.sin(n * 2.3 + selo.id.length)); ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
  ctx.closePath();
  let base = feita ? (ouro ? '#E0A82E' : selo.cor) : '#9a9284';
  const g = ctx.createRadialGradient(-r * 0.3, -r * 0.35, r * 0.1, 0, 0, r);
  g.addColorStop(0, feita ? (ouro ? '#FFF0A8' : 'rgba(255,255,255,0.28)') : '#bdb5a5'); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = base; ctx.fill();
  ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = feita ? (ouro ? '#6a4208' : 'rgba(20,8,4,0.85)') : '#5a5248'; ctx.lineWidth = Math.max(1.5, r * 0.08); ctx.lineJoin = 'round'; ctx.stroke();
  // anel do carimbo
  ctx.strokeStyle = feita ? (ouro ? 'rgba(120,70,10,0.6)' : 'rgba(255,235,200,0.45)') : 'rgba(255,255,255,0.3)';
  ctx.lineWidth = Math.max(1, r * 0.06); ctx.beginPath(); ctx.arc(0, 0, r * 0.7, 0, Math.PI * 2); ctx.stroke();
  // desenho do selo
  ctx.globalAlpha = feita ? 1 : 0.45;
  conqSeloIcone(selo.id, r * 0.58, feita ? (ouro ? '#5a3406' : '#FFE9C4') : '#4a443c', feita);
  ctx.restore();
}
function conqSeloIcone(id, s, cor, feita) {   // desenha centrado em (0,0); s = meia altura
  ctx.save();
  ctx.strokeStyle = cor; ctx.fillStyle = cor; ctx.lineWidth = Math.max(1.5, s * 0.16); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const L = (pts) => { ctx.beginPath(); pts.forEach((q, n) => n ? ctx.lineTo(q[0] * s, q[1] * s) : ctx.moveTo(q[0] * s, q[1] * s)); ctx.stroke(); };
  if (id === 'terra') {          // ilha com palmeira
    ctx.beginPath(); ctx.ellipse(0, s * 0.62, s * 0.85, s * 0.28, 0, Math.PI, 0); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-s * 0.05, s * 0.4); ctx.quadraticCurveTo(s * 0.05, -s * 0.2, -s * 0.2, -s * 0.55); ctx.stroke();
    for (const a of [-2.6, -1.9, -0.9, -0.2]) { ctx.beginPath(); ctx.moveTo(-s * 0.2, -s * 0.55); ctx.quadraticCurveTo(-s * 0.2 + Math.cos(a) * s * 0.4, -s * 0.75 + Math.sin(a) * s * 0.2, -s * 0.2 + Math.cos(a) * s * 0.65, -s * 0.5 + Math.sin(a) * s * 0.15 + s * 0.25); ctx.stroke(); }
  } else if (id === 'adaga') {   // adaga com a rosa
    ctx.rotate(-0.6);
    ctx.beginPath(); ctx.moveTo(-s * 0.12, -s * 0.05); ctx.lineTo(0, -s * 0.95); ctx.lineTo(s * 0.12, -s * 0.05); ctx.closePath(); ctx.fill();
    L([[-0.32, 0], [0.32, 0]]); L([[0, 0], [0, 0.55]]);
    ctx.beginPath(); ctx.arc(0, s * 0.72, s * 0.17, 0, Math.PI * 2); ctx.fill();
  } else if (id === 'sombra') {  // o Viajante: chapéu de três pontas e casaco de gola alta, sem rosto
    ctx.beginPath(); ctx.moveTo(-s * 0.2, s * 0.02); ctx.lineTo(s * 0.2, s * 0.02); ctx.lineTo(s * 0.7, s * 0.95); ctx.lineTo(-s * 0.7, s * 0.95); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -s * 0.12, s * 0.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-s * 0.85, -s * 0.28); ctx.quadraticCurveTo(0, -s * 0.12, s * 0.85, -s * 0.28); ctx.quadraticCurveTo(s * 0.4, -s * 0.42, s * 0.32, -s * 0.62);
    ctx.quadraticCurveTo(0, -s * 0.9, -s * 0.32, -s * 0.62); ctx.quadraticCurveTo(-s * 0.4, -s * 0.42, -s * 0.85, -s * 0.28); ctx.fill();
  } else if (id === 'guardioes') {   // escudo
    ctx.beginPath(); ctx.moveTo(0, -s * 0.9); ctx.lineTo(s * 0.75, -s * 0.55); ctx.lineTo(s * 0.65, s * 0.2); ctx.quadraticCurveTo(s * 0.4, s * 0.7, 0, s * 0.95);
    ctx.quadraticCurveTo(-s * 0.4, s * 0.7, -s * 0.65, s * 0.2); ctx.lineTo(-s * 0.75, -s * 0.55); ctx.closePath(); ctx.stroke();
    L([[0, -0.55], [0, 0.6]]); L([[-0.42, -0.1], [0.42, -0.1]]);
  } else if (id === 'perfeita' || id === 'dourado') {   // estrelas
    const est = (cx, cy, rr) => { ctx.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, q = k % 2 ? rr * 0.45 : rr; ctx.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q); } ctx.closePath(); ctx.fill(); };
    if (id === 'perfeita') { est(-s * 0.58, s * 0.18, s * 0.34); est(s * 0.58, s * 0.18, s * 0.34); est(0, -s * 0.22, s * 0.46); }
    else { est(0, -s * 0.1, s * 0.85); ctx.font = (s * 0.62) + 'px ' + FONTE_NUM; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = feita ? '#FFF4C8' : '#bdb5a5'; ctx.fillText('30', 0, s * 0.02); }
  } else if (id === 'lobo') {    // caveira com ossos cruzados
    L([[-0.75, 0.25], [0.75, 0.9]]); L([[0.75, 0.25], [-0.75, 0.9]]);
    ctx.beginPath(); ctx.arc(0, -s * 0.2, s * 0.52, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(-s * 0.3, s * 0.15, s * 0.6, s * 0.32);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath(); ctx.arc(-s * 0.2, -s * 0.2, s * 0.14, 0, Math.PI * 2); ctx.arc(s * 0.2, -s * 0.2, s * 0.14, 0, Math.PI * 2); ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
  } else if (id === 'marsemfim') {   // redemoinho
    ctx.beginPath();
    for (let k = 0; k <= 40; k++) { const t = k / 40, a = t * Math.PI * 4.2, rr = s * (0.08 + 0.85 * t); k ? ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr * 0.8) : ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr * 0.8); }
    ctx.stroke();
  } else if (id === 'imbativel') {   // tentáculo enrolado
    ctx.lineWidth = s * 0.34;
    ctx.beginPath(); ctx.moveTo(-s * 0.55, s * 0.9); ctx.quadraticCurveTo(-s * 0.7, -s * 0.2, 0, -s * 0.55); ctx.quadraticCurveTo(s * 0.7, -s * 0.75, s * 0.55, -s * 0.05);
    ctx.quadraticCurveTo(s * 0.4, s * 0.3, s * 0.1, s * 0.1); ctx.stroke();
  } else if (id === 'mapa') {    // disco com o tridente
    ctx.beginPath(); ctx.arc(0, 0, s * 0.88, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = Math.max(1, s * 0.08); ctx.setLineDash([s * 0.12, s * 0.1]);
    ctx.beginPath(); ctx.arc(0, 0, s * 0.62, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    ctx.lineWidth = Math.max(1.5, s * 0.16);
    L([[0, 0.62], [0, -0.55]]);
    ctx.beginPath(); ctx.moveTo(-s * 0.36, -s * 0.5); ctx.quadraticCurveTo(-s * 0.36, -s * 0.08, 0, -s * 0.08); ctx.quadraticCurveTo(s * 0.36, -s * 0.08, s * 0.36, -s * 0.5); ctx.stroke();
  }
  ctx.restore();
}

// ---------- Diário do Jasper fechado (caderno de couro com tira e uma rosa dos ventos) ----------
function conqDesenhaDiarioFechado(L) {
  const x = L.x, y = L.y, w = L.w, h = L.h * 1.02;
  if (okc(conqImgs['diario-fechado'])) {   // arte do diário (assets/images/conquistas/diario-fechado.png)
    const im = conqImgs['diario-fechado'], ih = L.h * 1.08, iw = ih * im.naturalWidth / im.naturalHeight;
    ctx.save(); ctx.fillStyle = 'rgba(30,15,5,0.3)';
    ctx.beginPath(); ctx.ellipse(x + w / 2, y + L.h * 1.02, iw * 0.42, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    ctx.drawImage(im, x + w / 2 - iw / 2, y + L.h / 2 - ih / 2, iw, ih);
    const a = Math.max(0, Math.sin(clock * 2.4 + 1.7)) ** 6;
    if (a > 0.05) { ctx.globalAlpha = a; ctx.fillStyle = '#FFF6D0'; ctx.beginPath(); ctx.arc(x + w / 2 - iw * 0.05, y + L.h * 0.22, 3 + a * 4, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1; }
    return;
  }
  ctx.save();
  ctx.fillStyle = 'rgba(30,15,5,0.3)'; ctx.beginPath(); ctx.ellipse(x + w / 2, y + h * 1.0, w * 0.55, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#EFE2C0'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 2;
  rrect(x + 5, y + 4, w - 4, h - 6, 4); ctx.fill(); ctx.stroke();                         // folhas
  for (let k = 1; k < 4; k++) { ctx.strokeStyle = 'rgba(120,90,50,0.4)'; ctx.beginPath(); ctx.moveTo(x + w - 2, y + 4 + k * (h - 10) / 4); ctx.lineTo(x + w + 1, y + 4 + k * (h - 10) / 4); ctx.stroke(); }
  const g = ctx.createLinearGradient(x, 0, x + w, 0);
  g.addColorStop(0, '#2c2016'); g.addColorStop(0.15, '#5a4028'); g.addColorStop(1, '#3e2c1a');
  ctx.fillStyle = g; ctx.strokeStyle = '#1a100a'; ctx.lineWidth = 3;
  rrect(x, y, w - 4, h, 6); ctx.fill(); ctx.stroke();                                        // capa de couro escuro
  ctx.strokeStyle = 'rgba(232,201,138,0.5)'; ctx.lineWidth = 1.5; ctx.setLineDash([3, 3]);
  rrect(x + 6, y + 6, w - 16, h - 12, 4); ctx.stroke(); ctx.setLineDash([]);                 // costura
  // rosa dos ventos gravada
  const cx = x + (w - 4) / 2, cy = y + h * 0.42, r = w * 0.27;
  ctx.fillStyle = '#C8962E'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 1.5;
  for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    ctx.lineTo(cx + Math.cos(a + Math.PI / 4) * r * 0.25, cy + Math.sin(a + Math.PI / 4) * r * 0.25); ctx.lineTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a - Math.PI / 4) * r * 0.25, cy + Math.sin(a - Math.PI / 4) * r * 0.25); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  ctx.beginPath(); ctx.arc(cx, cy, r * 0.62, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(200,150,46,0.8)'; ctx.stroke();
  // inicial J
  uiTxt('J', cx, y + h * 0.78, h * 0.2, '#E0B341', '#1a100a', FONTE_TXT, 3);
  // tira de couro com fivela
  ctx.fillStyle = '#7a4a24'; ctx.strokeStyle = '#1a100a'; ctx.lineWidth = 2;
  ctx.fillRect(x + w * 0.72, y - 1, w * 0.14, h + 2); ctx.strokeRect(x + w * 0.72, y - 1, w * 0.14, h + 2);
  ctx.fillStyle = '#C8962E'; rrect(x + w * 0.68, y + h * 0.58, w * 0.22, h * 0.1, 2); ctx.fill(); ctx.stroke();
  ctx.restore();
  const a = Math.max(0, Math.sin(clock * 2.4 + 1.7)) ** 6;
  if (a > 0.05) { ctx.globalAlpha = a; ctx.fillStyle = '#FFF6D0'; ctx.beginPath(); ctx.arc(x + w * 0.2, y + h * 0.15, 3 + a * 4, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1; }
}

// ---------- aviso "Conquista desbloqueada!" (no topo, durante o jogo) ----------
const CONQ_AVISO_T = 2.8;
function conqUpdate(dt) {
  if (!conqAvisos.length) return;
  const a = conqAvisos[0];
  if (a.t === 0 && typeof boss !== 'undefined' && boss && (boss.phase === 'entry' || boss.t < 3.4) && boss.phase !== 'dying' && boss.phase !== 'out') return;   // espera a faixa com o nome do chefe sair
  if (a.t === 0 && typeof Som !== 'undefined') {
    if (Som.temAmostra('medalha')) Som.tocar('medalha');                          // fanfarra da medalha (assets/audio/sfx/medalha.mp3)
    else for (let i = 0; i < 3; i++) setTimeout(() => Som.moeda(), i * 90);     // sem o arquivo: 3 moedas
  }
  a.t += dt;
  if (a.t >= CONQ_AVISO_T) conqAvisos.shift();
}
function conqDesenhaAviso() {
  if (!conqAvisos.length) return;
  const a = conqAvisos[0];
  const ent = Math.min(1, a.t / 0.35), sai = Math.min(1, (CONQ_AVISO_T - a.t) / 0.35);
  const k = Math.min(ent, sai), e = 1 - Math.pow(1 - k, 3);
  const w = Math.min(W * 0.86, 340), h = 66;
  const x = (W - w) / 2, y = -h - 10 + e * (h + 10 + 132);   // desce até abaixo da barra de vida do chefe
  ctx.save();
  ctx.fillStyle = 'rgba(30,15,5,0.4)'; rrect(x + 2, y + 5, w, h, 14); ctx.fill();
  const gr = ctx.createLinearGradient(0, y, 0, y + h);
  gr.addColorStop(0, '#EFDDA9'); gr.addColorStop(1, '#D3B878');
  ctx.fillStyle = gr; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3.5;
  rrect(x, y, w, h, 14); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#E0A82E'; ctx.lineWidth = 2; rrect(x + 5, y + 5, w - 10, h - 10, 10); ctx.stroke();
  ctx.restore();
  const is = h * 1.05, ix = x + 12 + is / 2, iy = y + h / 2;
  if (a.desenho.tipo === 'pts') conqDesenhaMedalha(ix, iy - 2, is, a.desenho.valor, true);
  else if (a.desenho.tipo === 'selo') conqDesenhaSelo(ix, iy, is * 0.82, a.desenho.selo, true);
  else conqDesenhaChefe(ix, iy, is, a.desenho.chefe, true);
  const tx = x + 24 + is + (w - 36 - is) / 2;
  uiTxt('Conquista desbloqueada!', tx, y + 22, 15, '#8a1c14', '#F4E6BC', FONTE_TXT, 3);
  let ts = 20;
  ctx.font = ts + 'px ' + FONTE_TXT;
  const tw = ctx.measureText(a.titulo).width;
  if (tw > w - 48 - is) ts *= (w - 48 - is) / tw;
  uiTxt(a.titulo, tx, y + 45, ts, '#4a2a10', '#F4E6BC', FONTE_TXT, 3);
}

// ======================================================
//  LIVRO DOS CHEFES
//  Uma página dupla por chefe (ordem fixa da lista CONQ_CHEFES):
//  esquerda = medalha com o rosto, direita = a história, escrita como num livro antigo.
//  O fundo das páginas é o cenário do chefe. Chefe não derrotado: página escura com "?".
// ======================================================
let livroPag = 0;              // página (chefe) aberta
// ---------- Bestiário dos Mares: os chefes de todos os capítulos abertos, 10 por capítulo ----------
const LIVRO_CAPS = CAPITULOS.length;                                  // capítulos da saga (fichinhas em cima do livro)
const LIVRO_FEM = ['medusa', 'hidra', 'afrodite'];
const livroChefesNovos = {};
// arte e fundo dos chefes novos no livro (só baixam quando a página deles existe)
const LIVRO_ARTE_NOVA = { medusa: ['chefes/medusa/medusa-parada.png', 'fundos/fundo-medusa-base.jpg', 0.5, 0.17, 0.3],
    minotauro: ['chefes/minotauro/minotauro-parado.png', 'fundos/fundo-minotauro-base.jpg', 0.4, 0.19, 0.26],
    ciclope: ['chefes/ciclope/ciclope-parado.png', 'fundos/fundo-ciclope-base.jpg', 0.55, 0.13, 0.2],
    hidra: ['chefes/hidra/hidra-inteira.png', 'fundos/fundo-hidra-base.jpg', 0.39, 0.13, 0.17],
    cerbero: ['chefes/cerbero/parado.png', 'fundos/fundo-cerbero-base.jpg', 0.31, 0.19, 0.2],
    zeus: ['chefes/zeus/zeus-parado.png', 'fundos/fundo-zeus-base.jpg', 0.52, 0.15, 0.24],
    hades: ['chefes/hades/hades-parado.png', 'fundos/fundo-hades-base.jpg', 0.55, 0.17, 0.25],
    ares: ['chefes/ares/ares-parado.png', 'fundos/fundo-ares-base.jpg', 0.47, 0.235, 0.4],
    afrodite: ['chefes/afrodite/afrodite-parada.png', 'fundos/fundo-afrodite-base.jpg', 0.5, 0.18, 0.34],
    poseidon: ['chefes/poseidon/poseidon-parado.png', 'fundos/fundo-poseidon-base.jpg', 0.6, 0.15, 0.26] };   // [arte, fundo, rosto: x, y e raio em fração da largura/altura]
function livroArteNova(p) { const i = new Image(); i.src = 'assets/images/' + p; return i; }
function livroChefeDe(il) {   // chefe de capítulo novo, montado a partir da ilha (arte: quando existir, pôr img/fundo aqui)
  if (livroChefesNovos[il.chefe]) return livroChefesNovos[il.chefe];
  const Hd = typeof HIST_ILHAS !== 'undefined' ? HIST_ILHAS[il.chefe] || {} : {};
  return livroChefesNovos[il.chefe] = { id: il.chefe, nome: il.nome || il.chefe, fem: LIVRO_FEM.includes(il.chefe), im: LIVRO_ARTE_NOVA[il.chefe] ? livroArteNova(LIVRO_ARTE_NOVA[il.chefe][0]) : null, bg: LIVRO_ARTE_NOVA[il.chefe] ? livroArteNova(LIVRO_ARTE_NOVA[il.chefe][1])  : null, cx: (LIVRO_ARTE_NOVA[il.chefe] || [])[2], cy: (LIVRO_ARTE_NOVA[il.chefe] || [])[3], r: (LIVRO_ARTE_NOVA[il.chefe] || [])[4], historia: Hd.antes || '' };
}
// arte e recorte do rosto de qualquer chefe, de qualquer capítulo (barra de vida, mapa das ilhas)
function chefeRetrato(id) { return CONQ_CHEFES.find(q => q.id === id) || (LIVRO_ARTE_NOVA[id] ? livroChefeDe({ chefe: id }) : null); }
function livroEntradas() {
  const out = CONQ_CHEFES.map(c => ({ cap: 0, c: c, feita: conqTem('chefe-' + c.id) }));
  if (typeof CAPITULOS !== 'undefined') {
    const venc = typeof ilhasVencidas === 'function' ? ilhasVencidas() : [];
    for (let k = 1; k < CAPITULOS.length; k++) {
      if (!salaCapAberto(k)) continue;
      for (const il of CAPITULOS[k].ilhas) out.push({ cap: k, c: livroChefeDe(il), feita: venc.includes(il.chefe) });
    }
  }
  return out;
}
function livroAbreCap() { livroVira = null; livroPag = Math.max(0, Math.min(livroPag, livroEntradas().length - 1)); }
// fichinhas dos capítulos em cima do livro (I, II, III...): tocar pula para o capítulo; fechado = cadeado
function livroCapChips(G) {
  const n = LIVRO_CAPS, w = Math.min(56, (Math.min(W, 520) - 130) / n), h = 30, y = G.B.y - h - 18;
  const out = [];
  for (let c = 0; c < n; c++) out.push({ c: c, x: W / 2 - (n * w) / 2 + c * w + 3, y: y, w: w - 6, h: h, aberto: salaCapAberto(c) });
  return out;
}
function livroCapChipsDesenha(G, atual) {
  for (const b of livroCapChips(G)) {
    const on = b.c === atual;
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; rrect(b.x + 2, b.y + 4, b.w, b.h, 8); ctx.fill();
    ctx.fillStyle = on ? '#E0B341' : b.aberto ? '#7a4a22' : '#4a3828'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3;
    rrect(b.x, b.y - (on ? 3 : 0), b.w, b.h, 8); ctx.fill(); ctx.stroke(); if (b.aberto && !on) botaoMarca(b.x, b.y, b.w, b.h, 8);
    ctx.restore();
    if (b.aberto) uiTxt(romano(b.c + 1), b.x + b.w / 2, b.y + b.h / 2 - (on ? 2 : 0), 17, on ? '#3a1a08' : '#F6EBC8', on ? '#FFF1C0' : '#2a1a10', FONTE_LIVRO, 3);
    else if (typeof ilhasCadeado === 'function') ilhasCadeado(b.x + b.w / 2, b.y + b.h / 2 + 2, 0.2);
  }
  const t = 'Capítulo ' + (atual + 1);
  uiTxt(t, W / 2, G.B.y - 62 > 8 ? G.B.y - 62 : G.B.y - 56, 16, '#FFE9A8', '#2a1a10', FONTE_TXT, 4);
}
function livroCapTap(G, x, y, pula) {   // devolve true se tocou numa fichinha
  for (const b of livroCapChips(G)) if (x >= b.x - 2 && x <= b.x + b.w + 2 && y >= b.y - 6 && y <= b.y + b.h + 4) { if (b.aberto) pula(b.c); else sfx('toque'); return true; }
  return false;
}
let livroVira = null;          // animação de virar: { de, para, t }
const LIVRO_VIRA_T = 0.75;

function conqDesenhaLivroFechado(L) {
  const bob = 0;   // parado (só o brilhinho pisca)
  const x = L.x, y = L.y + bob, w = L.w, h = L.h;
  if (okc(conqImgs['livro-fechado'])) {   // arte do livro (assets/images/conquistas/livro-fechado.png)
    const im = conqImgs['livro-fechado'], ih = h * 1.08, iw = ih * im.naturalWidth / im.naturalHeight;
    ctx.save(); ctx.fillStyle = 'rgba(30,15,5,0.3)';
    ctx.beginPath(); ctx.ellipse(x + w / 2, y + h * 1.02, iw * 0.42, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    ctx.drawImage(im, x + w / 2 - iw / 2, y + h / 2 - ih / 2, iw, ih);
  } else {
  ctx.save();
  ctx.fillStyle = 'rgba(30,15,5,0.35)'; rrect(x + 4, y + 6, w, h, 6); ctx.fill();          // sombra
  ctx.fillStyle = '#EFE2C0'; rrect(x + 4, y + 3, w - 4, h - 6, 4); ctx.fill();               // folhas
  const g = ctx.createLinearGradient(x, 0, x + w, 0);
  g.addColorStop(0, '#4a1f0e'); g.addColorStop(0.12, '#7a3a1a'); g.addColorStop(1, '#5e2a12');
  ctx.fillStyle = g; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3;
  rrect(x, y, w - 6, h, 6); ctx.fill(); ctx.stroke();                                         // capa de couro
  ctx.strokeStyle = '#E0B341'; ctx.lineWidth = 2;
  rrect(x + 7, y + 7, w - 20, h - 14, 4); ctx.stroke();                                       // friso dourado
  ctx.fillStyle = '#2a1a10'; ctx.fillRect(x + w * 0.1, y, 3, h);                               // lombada
  ctx.restore();
  // rosto de caveira dourado (moldura pequena) no centro da capa
  uiTxt('?', x + (w - 6) / 2, y + h * 0.47, h * 0.36, '#E0B341', '#2a1a10', FONTE_NUM, 4);
  }
  // brilhinho chamando para tocar
  const a = Math.max(0, Math.sin(clock * 2.4)) ** 6;
  if (a > 0.05) { ctx.globalAlpha = a; ctx.fillStyle = '#FFF6D0'; ctx.beginPath(); ctx.arc(x + w * 0.78, y + h * 0.18, 3 + a * 4, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1; }
}

// ---------- geometria do livro aberto ----------
function livroGeom() {
  const bw = Math.min(W * 0.96, 600);
  const bh = Math.min(H * 0.62, bw * 1.15);
  const x = (W - bw) / 2, y = (H - bh) / 2 - H * 0.03;
  const m = 10;                                    // margem da capa
  const S = { x: x + m, y: y + m, w: bw - m * 2, h: bh - m * 2 };   // as duas páginas juntas
  const gx = S.x + S.w / 2;                        // lombada (meio)
  return {
    B: { x: x, y: y, w: bw, h: bh }, S: S, gx: gx,
    esq: { x: S.x, y: S.y, w: S.w / 2, h: S.h },
    dir: { x: gx, y: S.y, w: S.w / 2, h: S.h },
    prev: { x: W / 2 - 70, y: y + bh + 42, r: 24 },
    next: { x: W / 2 + 70, y: y + bh + 42, r: 24 },
    close: { x: x + bw - 14, y: y - 8, r: 20 },
  };
}

// números da página em algarismos romanos (I, II, III...): nessa fonte antiga
// os números comuns têm alturas diferentes; as letras romanas ficam todas do mesmo tamanho
function romano(n) {
  const t = [[50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  let out = '';
  for (const [v, l] of t) while (n >= v) { out += l; n -= v; }
  return out;
}

// quebra o texto em linhas que cabem na largura
// (medir palavra por palavra é caro: o resultado fica guardado por texto, letra, largura e idioma)
const livroLinhasTem = new Map();
if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', () => livroLinhasTem.clear());   // letra nova chegou: mede de novo
function livroLinhas(texto, maxW) {
  const id = ctx.font + '|' + maxW.toFixed(1) + '|' + idioma + '|' + document.fonts.size + '|' + texto, tem = livroLinhasTem.get(id);
  if (tem) return tem.slice();
  if (livroLinhasTem.size > 400) livroLinhasTem.clear();
  const out = livroQuebra(texto, maxW); livroLinhasTem.set(id, out); return out.slice();
}
function livroQuebra(texto, maxW) {
  const out = []; let linha = '';
  let abre = true;
  const txt = tr(texto).replace(/"/g, () => { const c = abre ? '\u201c' : '\u201d'; abre = !abre; return c; });   // aspas de livro: a que abre e a que fecha
  for (const p of trPalavras(txt)) {          // traduz antes de quebrar (idioma.js)
    const t = linha ? linha + trJunta() + p : p;
    if (ctx.measureText(t).width > maxW && linha) { out.push(linha); linha = p; } else linha = t;
  }
  if (linha) out.push(linha);
  return out;
}

// fundo do chefe, contínuo nas duas páginas, recortado só na página 'R'
function livroFundo(c, feita, G, R) {
  ctx.save();
  rrect(R.x, R.y, R.w, R.h, 4); ctx.clip();
  ctx.fillStyle = '#2a2018'; ctx.fillRect(R.x, R.y, R.w, R.h);
  if (okc(c.bg)) {
    const S = G.S, sc = Math.max(S.w / c.bg.naturalWidth, S.h / c.bg.naturalHeight);
    const iw = c.bg.naturalWidth * sc, ih = c.bg.naturalHeight * sc;
    if (!feita) desenhaFiltrada(c.bg, 'grayscale(1) brightness(0.35)', S.x + (S.w - iw) / 2, S.y + (S.h - ih) / 2, iw, ih, 3);
    else ctx.drawImage(c.bg, S.x + (S.w - iw) / 2, S.y + (S.h - ih) / 2, iw, ih);
  }
  // tom de papel velho por cima (deixa com cara de ilustração de livro)
  ctx.fillStyle = feita ? 'rgba(232,206,150,0.22)' : 'rgba(40,28,18,0.35)';
  ctx.fillRect(R.x, R.y, R.w, R.h);
  // sombra da lombada
  const esq = R.x < G.gx - 1;
  const sg = ctx.createLinearGradient(G.gx, 0, esq ? G.gx - R.w * 0.22 : G.gx + R.w * 0.22, 0);
  sg.addColorStop(0, 'rgba(20,10,4,0.55)'); sg.addColorStop(1, 'rgba(20,10,4,0)');
  ctx.fillStyle = sg; ctx.fillRect(R.x, R.y, R.w, R.h);
  // bordas gastas
  ctx.strokeStyle = 'rgba(60,35,15,0.5)'; ctx.lineWidth = 3;
  rrect(R.x + 1.5, R.y + 1.5, R.w - 3, R.h - 3, 4); ctx.stroke();
  ctx.restore();
}

// página esquerda: a conquista (moldura com o rosto) e o nome
function livroPaginaEsq(i, G) {
  const E = livroEntradas()[i] || livroEntradas()[0], c = E.c, feita = E.feita, R = G.esq;
  livroFundo(c, feita, G, R);
  const s = Math.min(R.w * 0.88, R.h * 0.5);
  conqDesenhaChefe(R.x + R.w / 2, R.y + R.h * 0.4, s, c, feita, !livroVira);
  let ts = Math.min(R.w * 0.11, 22);
  ctx.font = ts + 'px ' + FONTE_TXT;
  const nome = feita ? c.nome : '???';
  const tw = ctx.measureText(nome).width;
  if (tw > R.w * 0.86) ts *= R.w * 0.86 / tw;
  uiTxt(nome, R.x + R.w / 2, R.y + R.h * 0.72, ts, '#F6EBC8', '#2a1a10', FONTE_TXT, 4);
  if (feita) uiTxt(c.fem ? 'Derrotada!' : 'Derrotado!', R.x + R.w / 2, R.y + R.h * 0.8, ts * 0.75, '#FFD54A', '#2a1a10', FONTE_TXT, 3);
  uiTxt(romano(i * 2 + 1), R.x + R.w / 2, R.y + R.h - 16, 13, '#4a2a10', '#F4E6BC', FONTE_LIVRO, 3);   // mesmo estilo das páginas pares
}

// página direita: a história, escrita a tinta num pedaço de papel antigo sobre o cenário
function livroPaginaDir(i, G) {
  const E = livroEntradas()[i] || livroEntradas()[0], c = E.c, feita = E.feita, R = G.dir;
  livroFundo(c, feita, G, R);
  // papel envelhecido para o texto (meio transparente, deixa ver o cenário nas bordas)
  const px = R.x + R.w * 0.07, py = R.y + R.h * 0.06, pw = R.w * 0.86, ph = R.h * 0.88;
  ctx.save();
  const g = ctx.createRadialGradient(px + pw / 2, py + ph / 2, pw * 0.2, px + pw / 2, py + ph / 2, ph * 0.7);
  g.addColorStop(0, 'rgba(244,228,188,0.93)'); g.addColorStop(1, 'rgba(214,186,128,0.9)');
  ctx.fillStyle = g; rrect(px, py, pw, ph, 6); ctx.fill();
  ctx.strokeStyle = 'rgba(90,55,20,0.55)'; ctx.lineWidth = 1.5; rrect(px + 4, py + 4, pw - 8, ph - 8, 4); ctx.stroke();
  ctx.restore();

  const cx = px + pw / 2;
  let ts = Math.min(pw * 0.11, 20);
  ctx.font = ts + 'px ' + FONTE_TXT;
  const nome = feita ? c.nome : '???';
  const tw = ctx.measureText(nome).width;
  if (tw > pw * 0.86) ts *= pw * 0.86 / tw;
  uiTxt(nome, cx, py + 24, ts, '#6a1a0e', '#F4E6BC', FONTE_TXT, 2);
  ctx.strokeStyle = 'rgba(90,55,20,0.6)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(px + pw * 0.2, py + 40); ctx.lineTo(px + pw * 0.8, py + 40); ctx.stroke();

  // texto: diminui a letra até caber na página
  const texto = feita ? c.historia : 'Esta página ainda está em branco... Derrote este chefe para que a sua história seja escrita.';
  const areaW = pw * 0.84, top = py + 56, areaH = ph - 56 - 22;
  let fs = Math.min(pw * 0.095, 17), linhas, lh;
  for (let k = 0; k < 12; k++) {
    ctx.font = (feita ? '' : 'italic ') + fs + 'px ' + FONTE_LIVRO;
    linhas = livroLinhas(texto, areaW); lh = fs * 1.28;
    if (linhas.length * lh <= areaH) break;
    fs *= 0.93;
  }
  ctx.save();
  ctx.font = (feita ? '' : 'italic ') + fs + 'px ' + FONTE_LIVRO;
  ctx.textAlign = 'left'; ctx.textBaseline = 'top';
  ctx.fillStyle = feita ? '#3a2410' : '#6a5440';
  linhas.forEach((l, n) => ctx.fillText(l, px + (pw - areaW) / 2, top + n * lh));
  ctx.restore();
  uiTxt(romano(i * 2 + 2), R.x + R.w / 2, R.y + R.h - 16, 13, '#4a2a10', '#F4E6BC', FONTE_LIVRO, 3);
}


let livroUltimo = 0;
function conqDesenhaLivro() {
  const agora = performance.now() / 1000;
  const dt = Math.min(0.05, livroUltimo ? agora - livroUltimo : 0); livroUltimo = agora;
  ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fillRect(0, 0, W, H); botoesZera();
  const G = livroGeom(), B = G.B;
  janelaAbre('livro', W / 2, H / 2);
  // capa de couro
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; rrect(B.x + 4, B.y + 8, B.w, B.h, 14); ctx.fill();
  const g = ctx.createLinearGradient(0, B.y, 0, B.y + B.h);
  g.addColorStop(0, '#7a3a1a'); g.addColorStop(1, '#4a1f0e');
  ctx.fillStyle = g; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 4;
  rrect(B.x, B.y, B.w, B.h, 14); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#E0B341'; ctx.lineWidth = 2; rrect(B.x + 4, B.y + 4, B.w - 8, B.h - 8, 11); ctx.stroke();
  ctx.restore();

  if (livroVira) {
    livroVira.t += dt;
    const u = Math.min(1, livroVira.t / LIVRO_VIRA_T), e = u * u * (3 - 2 * u);
    const { de, para } = livroVira, frente = para > de;
    const A = frente ? de : para, Z = frente ? para : de;   // A = a página dupla da esquerda do livro, Z = a seguinte
    // a folha que vira tem a página da direita de A de um lado e a da esquerda de Z do outro (folha.js)
    if (!livroVira.fotos) livroVira.fotos = [folhaFoto(0, G.dir, () => livroPaginaDir(A, G)), folhaFoto(1, G.esq, () => livroPaginaEsq(Z, G))];
    livroPaginaEsq(A, G); livroPaginaDir(Z, G);
    folhaVira(G.dir, frente ? e : 1 - e, livroVira.fotos[0], livroVira.fotos[1]);
    if (u >= 1) { livroPag = para; livroVira = null; }
  } else {
    livroPaginaEsq(livroPag, G); livroPaginaDir(livroPag, G);
  }
  // lombada (some enquanto a folha passa por cima)
  if (!livroVira) { ctx.fillStyle = 'rgba(20,10,4,0.6)'; ctx.fillRect(G.gx - 1.5, G.S.y, 3, G.S.h); }

  // setas e fechar
  const alvo = livroVira ? livroVira.para : livroPag, ents = livroEntradas(), Ea = ents[alvo] || ents[0];
  const doCap = ents.filter(e => e.cap === Ea.cap);
  livroCapChipsDesenha(G, Ea.cap);
  for (const [b, dir, ativo] of [[G.prev, -1, alvo > 0], [G.next, 1, alvo < ents.length - 1]]) {
    ctx.save(); if (!ativo) ctx.globalAlpha = 0.35;
    uiRedondo(b.x, b.y, b.r);
    ctx.fillStyle = '#F6EBC8'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(b.x + dir * 9, b.y); ctx.lineTo(b.x - dir * 6, b.y - 9); ctx.lineTo(b.x - dir * 6, b.y + 9); ctx.closePath();
    ctx.stroke(); ctx.fill();
    ctx.restore();
  }
  uiTxt((doCap.indexOf(Ea) + 1) + ' / ' + doCap.length, W / 2, G.prev.y + 1, 18, '#F6EBC8', '#2a1a10', FONTE_NUM, 4);
  uiBotaoFechar(G.close.x, G.close.y, G.close.r);
  janelaFim();
}

function livroVirar(dir) {
  if (livroVira) return;
  const para = livroPag + dir;
  if (para < 0 || para >= livroEntradas().length) return;
  livroVira = { de: livroPag, para: para, t: 0 };
  sfx('folha');
}

// toques no livro (chamado pelo menuTap do game.js). Devolve true se tratou o toque.
function livroTap(x, y) {
  const G = livroGeom();
  if (Math.hypot(x - G.close.x, y - G.close.y) < G.close.r + 12) { trocaTela('conquistas', 'fade'); sfx('toque'); return true; }
  if (Math.hypot(x - G.prev.x, y - G.prev.y) < G.prev.r + 12) { livroVirar(-1); return true; }
  if (Math.hypot(x - G.next.x, y - G.next.y) < G.next.r + 12) { livroVirar(1); return true; }
  if (livroCapTap(G, x, y, c => { const i = livroEntradas().findIndex(e => e.cap === c); if (i >= 0 && i !== livroPag && !livroVira) { livroVira = { de: livroPag, para: i, t: 0 }; sfx('folha'); } })) return true;
  const B = G.B;
  if (x < B.x || x > B.x + B.w || y < B.y - 30 || y > B.y + B.h + 70) { trocaTela('conquistas', 'fade'); sfx('toque'); }
  return true;
}
// arrastar o dedo para o lado também vira a página
let livroArrasto = null;
window.addEventListener('pointerdown', e => { if (state === 'livro') livroArrasto = { x: e.clientX, y: e.clientY }; });
window.addEventListener('pointerup', e => {
  if (state !== 'livro' || !livroArrasto) return;
  const dx = e.clientX - livroArrasto.x, dy = e.clientY - livroArrasto.y;
  livroArrasto = null;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) livroVirar(dx < 0 ? 1 : -1);
});

// selos que o progresso já garante (quem jogou antes desta versão ganha sem aviso)
conqJornadaCheck(false);

// ======================================================
//  SALA DE TROFÉUS (v1.1.65, pedido dele: página melhor para as conquistas)
//  Tela cheia: placa com o total, abas (Desafios / Capítulo 1 / ...) e UM quadro de pergaminho com os selos em grade
//  (v1.1.89, pedido dele: a pilha de faixas estava bagunçada). No quadro só o selo e o nome; o que fazer, a data e o
//  carimbo ficam na janela que abre ao tocar. Se não couber, a grade rola com o dedo.
//  Artes próprias (se existirem; senão desenho provisório): assets/images/conquistas/
//    sala-fundo.jpg (cabine), sala-aba.png (aba),
//    sala-placa.png (placa do título), sala-carimbo.png ("Conquistado"), sala-detalhe.png (quadro dos selos e janela de uma conquista).
// ======================================================
const SALA_IMGS = {};
for (const n of ['sala-fundo.jpg', 'sala-aba.png', 'sala-placa.png', 'sala-carimbo.png', 'sala-estante.png', 'sala-detalhe.png']) {
  SALA_IMGS[n.split('.')[0]] = new Image(); SALA_IMGS[n.split('.')[0]].src = 'assets/images/conquistas/' + n;
}
// medalhas de pontos: nome e descrição de cada uma
const SALA_MEDALHAS = {
  100: { nome: 'Grumete', desc: 'Faça 100 pontos numa partida do Infinito ou do Difícil.' },
  250: { nome: 'Marujo', desc: 'Faça 250 pontos numa partida do Infinito ou do Difícil.' },
  500: { nome: 'Contramestre', desc: 'Faça 500 pontos numa partida do Infinito ou do Difícil.' },
  750: { nome: 'Imediato', desc: 'Faça 750 pontos numa partida do Infinito ou do Difícil.' },
  1000: { nome: 'Senhor dos Mares', desc: 'Faça 1000 pontos numa partida do Infinito ou do Difícil.' },
  1500: { nome: 'Lenda dos Sete Mares', desc: 'Faça 1500 pontos numa partida do Infinito ou do Difícil.' },
};
// selos secretos: só mostram uma dica até serem conquistados
const SALA_SECRETOS = {
  adaga: 'Algo brilha na areia de uma das praias.',
  sombra: 'Ele só surge quando os ponteiros estão prestes a se encontrar.',
};
// abas: Desafios (Infinito e Difícil) e uma por capítulo; deslizam para o lado, então cabem quantos capítulos vierem.
// cap = índice em CAPITULOS (ilhas.js); capítulo que ainda não existe ou não abriu = cadeado.
const SALA_ABAS = [
  { id: 'numeros', nome: 'Números' },   // (numeros.js)
  { id: 'facanhas', nome: 'Desafios' },
  { id: 'cap1', nome: 'Capítulo 1', cap: 0, titulo: 'As Ilhas Amaldiçoadas' },
  { id: 'cap2', nome: 'Capítulo 2', cap: 1, titulo: 'O Oceano dos Deuses' },
  { id: 'cap3', nome: 'Capítulo 3', cap: 2 },
  { id: 'cap4', nome: 'Capítulo 4', cap: 3 },
  { id: 'cap5', nome: 'Capítulo 5', cap: 4 },
  { id: 'cap6', nome: 'Capítulo 6', cap: 5 },
  { id: 'cap7', nome: 'Capítulo 7', cap: 6 },
];
let salaAba = 'cap1', salaRola = 0, salaVel = 0, salaToque = null, salaUltT = 0, salaMax = 0;
let salaAbaRola = 0, salaAbaMax = 0, salaAbaAlvo = null, salaAbaCentra = true;
function salaCapExiste(c) { return typeof capTemIlhas === 'function' && capTemIlhas(c); }
function salaCapAberto(c) { return c === 0 || (salaCapExiste(c) && typeof capAberto === 'function' && capAberto(c)); }
function salaAbaTrancada(a) { return a.cap !== undefined && !salaCapAberto(a.cap); }

function salaRecorde() {
  const a = typeof best !== 'undefined' ? +best || 0 : 0, b = typeof bestDificil !== 'undefined' ? +bestDificil || 0 : 0;
  return Math.max(a, b);
}
function salaGeom() {
  const deitado = W > H * 1.2 && H < 560;   // celular deitado: placa e livros à esquerda, quadro à direita
  const topo = Math.max(12, Math.min(H * 0.03, 26));
  const pim = SALA_IMGS['sala-placa'], prop = okc(pim) ? pim.naturalHeight / pim.naturalWidth : 0.26;
  let rw, cx, placa, abaY, est, base;
  if (deitado) {
    const tot = Math.min(W - 24, 900), x0 = (W - tot) / 2, ew = tot * 0.34;
    rw = tot - ew - 16; cx = x0 + ew + 16 + rw / 2;
    placa = { x: x0, y: topo, w: ew, h: ew * prop };
    est = { x: x0, y: topo + placa.h + 12, w: ew, h: H - topo - placa.h - 24, empilha: true };
    abaY = topo; base = H - 10;
  } else {
    rw = Math.min(W * 0.92, W > 900 ? 640 : 470); cx = W / 2;
    const ph = Math.min(H * 0.17, Math.min(rw, 470) * prop), pw = ph / prop;
    placa = { x: cx - pw / 2, y: topo, w: pw, h: ph };
    const bibH = Math.max(112, Math.min(H * 0.17, 150)), ew = Math.min(rw, 470);
    est = { x: cx - ew / 2, y: H - bibH - 8, w: ew, h: bibH };
    abaY = topo + ph + 10; base = est.y - 14;
  }
  const abaH = Math.min(44, Math.max(36, H * 0.052));
  const quadro = { x: cx - rw / 2, y: abaY + abaH + 8, w: rw, h: base - (abaY + abaH + 8) };
  // dentro do quadro: título do capítulo em cima e a grade embaixo (por dentro da corda)
  const borda = Math.min(rw, 400) * 0.075, titH = Math.min(46, Math.max(34, quadro.h * 0.11));
  const lista = { x: quadro.x + borda, y: quadro.y + borda + titH, w: rw - borda * 2, h: quadro.h - borda * 2 - titH };
  // abas: sempre 3 inteiras à vista, com um botão de seta de cada lado
  const seta = 34, F = { x: cx - rw / 2 + seta, y: abaY, w: rw - seta * 2 - (deitado ? 34 : 0), h: abaH }, aw = F.w / 3;
  const abas = SALA_ABAS.map((a, n) => ({ id: a.id, nome: a.nome, cap: a.cap, tranc: salaAbaTrancada(a), x0: n * aw, x: F.x + n * aw - salaAbaRola, y: abaY, w: aw, h: abaH }));
  salaAbaMax = Math.max(0, abas.length * aw - F.w);
  return { cx: cx, rw: rw, placa: placa, abas: abas, faixaAbas: F, setas: [{ x: F.x - 18, y: abaY + abaH / 2, r: 15, d: -1 }, { x: F.x + F.w + 18, y: abaY + abaH / 2, r: 15, d: 1 }], quadro: quadro, titH: titH, borda: borda, lista: lista, est: est, cols: 3,   // nove por aba: três fileiras de três
   
    fechar: { x: deitado ? W - 28 : Math.min(W - 30, placa.x + placa.w - 4), y: topo + 14, r: deitado ? 18 : 20 } };
}
function salaAbaPara(a, F) { const w = a.w; return Math.max(0, Math.min(salaAbaMax, Math.round((a.x0 - w) / w) * w)); }   // a aba escolhida no meio, sem cortar as vizinhas
function salaItens(aba) {
  aba = aba || salaAba;
  if (aba === 'numeros') return [{ tipo: 'titulo', nome: 'Números do Capitão' }];
  const selo = s => {
    const feita = conqTem('selo-' + s.id), secreto = !feita && SALA_SECRETOS[s.id];
    let prog = null;
    if (s.conta) { const m = String(s.conta()).split('/'); prog = [+m[0] || 0, +m[1] || 1]; }
    return { tipo: 'selo', cid: 'selo-' + s.id, s: s, feita: feita, nome: secreto ? '???' : s.nome, desc: secreto ? SALA_SECRETOS[s.id] : s.desc, prog: prog, secreto: !!secreto,
      grupo: s.aba === 'facanhas' ? 'Desafios' : s.aba === 'cap2' ? 'Capítulo 2' : 'Capítulo 1' };
  };
  if (aba === 'facanhas') {
    const rec = salaRecorde();
    return [{ tipo: 'titulo', nome: 'Modos Infinito e Difícil' }]
      .concat(CONQ_PONTOS.map(p => ({ tipo: 'medalha', cid: 'pts' + p, p: p, feita: conqTem('pts' + p), nome: SALA_MEDALHAS[p].nome, desc: SALA_MEDALHAS[p].desc, grupo: 'Desafios',
        prog: [conqTem('pts' + p) ? p : Math.min(rec, p), p] })))
      .concat(CONQ_SELOS.filter(s => s.aba === 'facanhas').map(selo));
  }
  if (aba === 'cap1') {
    return [{ tipo: 'titulo', nome: 'As Ilhas Amaldiçoadas' }].concat(CONQ_SELOS.filter(s => !s.aba).map(selo));
  }
  if (aba === 'cap2' && salaCapAberto(1)) return [{ tipo: 'titulo', nome: 'O Oceano dos Deuses' }].concat(CONQ_SELOS.filter(s => s.aba === 'cap2').map(selo));
  const a = SALA_ABAS.find(x => x.id === aba);
  return [{ tipo: 'titulo', nome: a ? a.nome : '???' }, { tipo: 'aviso', tranca: true, nome: '???', desc: 'Esta parte da lenda ainda não foi revelada.' }];
}
function salaLivros() {
    const bib = [];
    const caps = typeof CAPITULOS !== 'undefined' ? CAPITULOS.length : 1;
    let abertos = 0; for (let c = 0; c < caps; c++) if (salaCapAberto(c)) abertos++;
    const venc = typeof ilhasVencidas === 'function' ? ilhasVencidas() : [];
    let derrotados = 0;
    for (const e of livroEntradas()) if (e.feita) derrotados++;
    let paginas = 0;
    for (let c = 0; c < caps; c++) if (salaCapAberto(c) && CAPITULOS[c]) paginas += CAPITULOS[c].ilhas.filter(il => venc.includes(il.chefe)).length;
    bib.push({ tipo: 'livro', qual: 'livro', nome: 'Bestiário dos Mares', sub: 'Chefes derrotados', prog: [derrotados, 10 * Math.max(1, abertos)] });
    bib.push({ tipo: 'livro', qual: 'diario', nome: 'Diário de Bordo', sub: 'Páginas escritas', prog: [paginas, 10 * Math.max(1, abertos)] });
    return bib;
}
// fundo provisório: tábuas de madeira escura (até chegar sala-fundo.jpg)
function salaFundo() {
  const im = SALA_IMGS['sala-fundo'];
  if (okc(im)) {
    const k = Math.max(W / im.naturalWidth, H / im.naturalHeight), w = im.naturalWidth * k, h = im.naturalHeight * k;
    fundoPronto(ctx, W, H, 'sala', g => { g.drawImage(im, (W - w) / 2, (H - h) / 2, w, h); g.fillStyle = 'rgba(18,9,4,0.58)'; g.fillRect(0, 0, W, H); });   // cabine na penumbra: cordas, escotilha e barris não brigam com os selos
    return;
  }
  ctx.fillStyle = '#3a2414'; ctx.fillRect(0, 0, W, H);
  const tw = 58;
  for (let x = -((W / 2) % tw), n = 0; x < W; x += tw, n++) {
    const g = ctx.createLinearGradient(x, 0, x + tw, 0);
    const c = n % 3 === 0 ? ['#4a2e18', '#3a2312'] : n % 3 === 1 ? ['#553420', '#432815'] : ['#4e301a', '#3c2413'];
    g.addColorStop(0, c[0]); g.addColorStop(1, c[1]);
    ctx.fillStyle = g; ctx.fillRect(x, 0, tw, H);
    ctx.fillStyle = 'rgba(15,8,3,0.55)'; ctx.fillRect(x, 0, 2, H);
  }
  const v = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.75);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.55)');
  ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
}
function salaPlaca(G) {
  const P = G.placa, w = P.w, h = P.h, x = P.x, y = P.y, cx = x + w / 2;
  const im = SALA_IMGS['sala-placa'];
  if (okc(im)) { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 5; ctx.drawImage(im, x, y, w, h); ctx.restore(); }
  else {
    ctx.fillStyle = 'rgba(10,5,2,0.45)'; rrect(x + 3, y + 6, w, h, 14); ctx.fill();
    const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#9a6a3a'); g.addColorStop(1, '#5e381c');
    ctx.fillStyle = g; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 4; rrect(x, y, w, h, 14); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#E0B341'; ctx.lineWidth = 2; rrect(x + 7, y + 7, w - 14, h - 14, 10); ctx.stroke();
  }
  let fs = Math.min(h * 0.34, 40); ctx.font = fs + 'px ' + FONTE_TXT;
  const nw = ctx.measureText(tr('Conquistas')).width; if (nw > w * 0.7) fs *= w * 0.7 / nw;
  uiTxt('Conquistas', cx, y + h * 0.34, fs, '#FFE9A8', '#2a1a10', FONTE_TXT, fs * 0.2);
  // barra com o total escrito dentro dela
  const q = conqQuantas(), t = conqTotal();
  const bw = w * 0.6, bh = Math.max(15, h * 0.2), bx = cx - bw / 2, by = y + h * 0.6;
  ctx.fillStyle = '#2a1a10'; rrect(bx - 3, by - 3, bw + 6, bh + 6, (bh + 6) / 2); ctx.fill();
  ctx.fillStyle = '#5a3a20'; rrect(bx, by, bw, bh, bh / 2); ctx.fill();
  if (q > 0) { const gg = ctx.createLinearGradient(0, by, 0, by + bh); gg.addColorStop(0, '#FFE08A'); gg.addColorStop(1, '#C88A1E');
    ctx.fillStyle = gg; rrect(bx, by, Math.max(bh, bw * q / t), bh, bh / 2); ctx.fill(); }
  uiTxt(q + ' / ' + t, cx, by + bh / 2 + 1, bh * 0.82, '#FFF3D0', '#2a1a10', FONTE_NUM, 4);
}
function salaAbas(G) {
  const im = SALA_IMGS['sala-aba'], F = G.faixaAbas;
  if (salaAbaCentra) {   // ao abrir: a aba escolhida à vista
    salaAbaCentra = false;
    const a = G.abas.find(b => b.id === salaAba);
    if (a) { salaAbaRola = salaAbaPara(a, F); for (const b of G.abas) b.x = F.x + b.x0 - salaAbaRola; }
  }
  ctx.save(); ctx.beginPath(); ctx.rect(F.x, F.y - 6, F.w, F.h + 12); ctx.clip();
  for (const a of G.abas) {
    if (a.x + a.w < F.x - 4 || a.x > F.x + F.w + 4) continue;
    const on = a.id === salaAba, x = a.x + 3, w = a.w - 6, y = a.y + (on ? 0 : 4), h = a.h - (on ? 0 : 4);
    ctx.save(); if (!on) ctx.globalAlpha = a.tranc ? 0.6 : 0.8;
    if (okc(im)) { if (on) ctx.drawImage(im, x, y, w, h); else desenhaFiltrada(im, a.tranc ? 'brightness(0.55) saturate(0.3)' : 'brightness(0.7) saturate(0.7)', x, y, w, h); }
    else {
      ctx.fillStyle = on ? '#EFDDB0' : '#B89A6A'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3;
      rrect(x, y, w, h, 10); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
    const lk = a.tranc ? 22 : 0;
    let fs = Math.min(a.h * 0.42, 17); ctx.font = fs + 'px ' + FONTE_TXT;
    const lim = okc(im) ? 0.74 : 0.88, tw = ctx.measureText(tr(a.nome)).width; if (tw > w * lim - lk) fs *= (w * lim - lk) / tw;   // (arte: rebites nas pontas)
    const tx = a.x + a.w / 2 + lk / 2;
    uiTxt(a.nome, tx, y + h / 2 + 1, fs, on ? '#FFE9A8' : a.tranc ? '#BDAE92' : '#E8D3A8', '#2a1a10', FONTE_TXT, 4);
    if (a.tranc && typeof ilhasCadeado === 'function') {
      ctx.font = fs + 'px ' + FONTE_TXT;
      ilhasCadeado(tx - ctx.measureText(tr(a.nome)).width / 2 - 13, y + h / 2 + 2, 0.22);
    }
    if (salaAbaTemNovo(a.id)) {   // bolinha: conquista nova nesta aba
      const px = a.x + a.w - 16, py = y + 9, pu = 1 + Math.sin(clock * 5) * 0.12;
      ctx.fillStyle = '#2a1a10'; ctx.beginPath(); ctx.arc(px, py, 7.5 * pu, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#D23A22'; ctx.beginPath(); ctx.arc(px, py, 5.5 * pu, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
  // setas: passam para a aba anterior / seguinte (apagadas quando não há mais)
  const n = SALA_ABAS.findIndex(a => a.id === salaAba);
  for (const b of G.setas) {
    ctx.save(); if (!SALA_ABAS[n + b.d]) ctx.globalAlpha = 0.35;
    uiRedondo(b.x, b.y, b.r);
    ctx.fillStyle = '#F6EBC8'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 2.5; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(b.x + b.d * 6, b.y); ctx.lineTo(b.x - b.d * 4, b.y - 6.5); ctx.lineTo(b.x - b.d * 4, b.y + 6.5); ctx.closePath();
    ctx.stroke(); ctx.fill();
    ctx.restore();
  }
}
function salaEscolheAba(id, G) {
  if (salaAba !== id) { salaMarcaVistas(); salaAba = id; salaRola = 0; salaVel = 0; sfx('folha'); }
  salaAbaAlvo = salaAbaPara(G.abas.find(a => a.id === id), G.faixaAbas);
}
function salaTxtEsq(txt, x, y, size, col, cont, fonte, gross) {
  ctx.font = size + 'px ' + fonte; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  if (gross) { ctx.lineWidth = gross; ctx.strokeStyle = cont; ctx.strokeText(txt, x, y); }
  ctx.fillStyle = col; ctx.fillText(txt, x, y);
}
function salaCarimbo(x, y, s) {
  const im = SALA_IMGS['sala-carimbo'];
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.18);
  if (okc(im)) { ctx.globalAlpha *= 0.72; ctx.drawImage(im, -s / 2, -s / 2, s, s); ctx.restore(); return; }   // arte redonda, s = diâmetro
  ctx.globalAlpha = 0.8; ctx.strokeStyle = '#9a1c14'; ctx.lineWidth = 2.5;
  const fs = s * 0.36; ctx.font = fs + 'px ' + FONTE_TXT;
  const w = ctx.measureText(tr('Conquistado')).width + 14;
  rrect(-w / 2, -fs * 0.75, w, fs * 1.5, 5); ctx.stroke();
  ctx.fillStyle = '#9a1c14'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('Conquistado', 0, 1);
  ctx.restore();
}
function salaBarra(x, y, w, h, a, b) {
  ctx.fillStyle = 'rgba(42,26,16,0.85)'; rrect(x - 2, y - 2, w + 4, h + 4, (h + 4) / 2); ctx.fill();
  ctx.fillStyle = '#8a7350'; rrect(x, y, w, h, h / 2); ctx.fill();
  if (a > 0) { ctx.fillStyle = a >= b ? '#3f8f4f' : '#D9A030'; rrect(x, y, Math.max(h, w * Math.min(1, a / b)), h, h / 2); ctx.fill(); }
}
// título do capítulo no alto do quadro, com quantos selos já foram conquistados
function salaTitulo(G, itens) {
  const Q = G.quadro, tit = itens.find(i => i.tipo === 'titulo'), selos = itens.filter(i => i.cid), y = Q.y + G.borda + G.titH * 0.4;
  let fs = Math.min(23, G.titH * 0.52); ctx.font = fs + 'px ' + FONTE_TXT;
  const conta = selos.length ? selos.filter(i => i.feita).length + ' / ' + selos.length : '';
  ctx.font = '16px ' + FONTE_NUM; const cw = conta ? ctx.measureText(conta).width + 14 : 0;
  ctx.font = fs + 'px ' + FONTE_TXT;
  const lim = G.lista.w - cw - 12, tw0 = ctx.measureText(tr(tit.nome)).width; if (tw0 > lim) fs *= lim / tw0;
  const x0 = G.lista.x + 6;
  if (conta) {
    salaTxtEsq(tit.nome, x0, y, fs, '#4a2208', '#F4E6BC', FONTE_TXT, 3);
    salaTxtEsq(conta, G.lista.x + G.lista.w - cw + 8, y + 1, 16, '#7a4a1a', '#F4E6BC', FONTE_NUM, 3);
  } else uiTxt(tit.nome, Q.x + Q.w / 2, y, fs, '#4a2208', '#F4E6BC', FONTE_TXT, 3);
  const ly = Q.y + G.borda + G.titH * 0.86;
  ctx.strokeStyle = 'rgba(106,66,32,0.45)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x0, ly); ctx.lineTo(G.lista.x + G.lista.w - 6, ly); ctx.stroke();
}
// um selo/medalha da grade: figura e nome embaixo (e a barrinha, se falta progresso)
function salaDesenhaCelula(it, x, y, w, h) {
  const novo = salaNovo(it.cid);
  if (novo && !salaNovoT[it.cid]) salaNovoT[it.cid] = clock;
  const nk = novo ? clock - salaNovoT[it.cid] : 9;   // segundos desde que a conquista nova apareceu na tela
  const falta = it.prog && !it.feita;
  const fs0 = Math.min(15.5, w * 0.135), rodape = fs0 * 2.15 + 13;   // 2 linhas de nome + barrinha: tudo alinhado entre as células
  const s = Math.min(w * 0.72, h - rodape - 8, 96), cx = x + w / 2, topo = y + Math.max(2, (h - rodape - s) / 2), iy = topo + s / 2;
  ctx.save();
  if (nk < 0.5) { const u = nk / 0.5, k = 1 + 0.5 * Math.pow(1 - u, 2); ctx.translate(cx, iy); ctx.scale(k, k); ctx.translate(-cx, -iy); ctx.globalAlpha = Math.min(1, u * 2); }   // conquista nova: o selo bate no quadro
  if (it.tipo === 'medalha') conqDesenhaMedalha(cx, iy, s * 1.06, it.p, it.feita);
  else if (it.secreto) {
    ctx.save(); ctx.fillStyle = 'rgba(106,90,68,0.4)'; ctx.beginPath(); ctx.arc(cx, iy, s * 0.45, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    uiTxt('?', cx, iy + 2, s * 0.46, '#F4E6BC', '#5a4a36', FONTE_NUM, 4);
  } else conqDesenhaSelo(cx, iy, s * 0.92, it.s, it.feita);
  ctx.restore();
  if (it.feita) salaBrilho(cx, iy, s, it.cid, nk);
  // nome em 1 ou 2 linhas
  let fs = fs0, linhas;
  for (let n = 0; n < 8; n++) {
    ctx.font = fs + 'px ' + FONTE_TXT; linhas = livroLinhas(it.nome, w - 6);
    if (linhas.length <= 2 && linhas.every(l => ctx.measureText(l).width <= w - 4)) break; fs *= 0.93;
  }
  const ny = topo + s + 5;
  ctx.fillStyle = it.feita ? '#4a2208' : '#75603e'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  linhas.slice(0, 2).forEach((l, n) => ctx.fillText(l, cx, ny + fs * (0.55 + n * 1.05)));
  if (falta) {
    const bw = Math.min(w * 0.62, 84), by = ny + fs * 1.05 * Math.min(2, linhas.length) + 5;
    ctx.fillStyle = 'rgba(90,60,25,0.28)'; rrect(cx - bw / 2, by, bw, 6, 3); ctx.fill();
    if (it.prog[0] > 0) { ctx.fillStyle = '#C98A22'; rrect(cx - bw / 2, by, Math.max(6, bw * Math.min(1, it.prog[0] / it.prog[1])), 6, 3); ctx.fill(); }
  }
  if (novo) salaFitaNovo(cx - s * 0.5 - 8, topo + 5, nk);
}
// capítulo que ainda não abriu: figura e frase no meio do quadro
function salaDesenhaAviso(it, L) {
  const s = Math.min(L.h * 0.42, 110), cx = L.x + L.w / 2, tam = Math.min(17, L.w * 0.055);
  ctx.font = 'italic ' + tam + 'px ' + FONTE_LIVRO;
  const linhas = livroLinhas(it.desc, L.w * 0.8), y0 = L.y + Math.max(0, (L.h - s - 16 - linhas.length * tam * 1.3) / 2);
  if (it.tranca) { if (typeof ilhasCadeado === 'function') ilhasCadeado(cx, y0 + s * 0.55, s / 85); }
  else if (typeof histDiscoComArte === 'function' && typeof histDiscoArte === 'function' && okc(histDiscoArte())) { ctx.save(); ctx.globalAlpha = 0.85; histDiscoComArte(histDiscoArte(), cx, y0 + s / 2, s * 0.48, () => true, false); ctx.restore(); }
  ctx.font = 'italic ' + tam + 'px ' + FONTE_LIVRO; ctx.fillStyle = '#5a4022'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
  linhas.forEach((l, n) => ctx.fillText(l, cx, y0 + s + 16 + n * tam * 1.3));
}
// brilhinho que passa de vez em quando sobre a medalha/selo conquistado; na conquista nova, um anel de luz
function salaBrilho(x, y, s, cid, nk) {
  ctx.save();
  if (nk < 2.5) {
    const u = Math.min(1, nk / 0.9), a = (1 - Math.min(1, Math.max(0, nk - 1.2) / 1.3));
    const g = ctx.createRadialGradient(x, y, s * 0.2, x, y, s * (0.75 + u * 0.25));
    g.addColorStop(0, 'rgba(255,226,140,' + (0.55 * a) + ')'); g.addColorStop(1, 'rgba(255,226,140,0)');
    ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, s, 0, Math.PI * 2); ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    for (let n = 0; n < 6; n++) {   // faíscas que se abrem
      const ang = n / 6 * Math.PI * 2 + nk * 1.5, r = s * (0.35 + u * 0.4);
      salaEstrelinha(x + Math.cos(ang) * r, y + Math.sin(ang) * r, 3 + 4 * a, a);
    }
  }
  let hsh = 0; for (const ch of String(cid)) hsh = (hsh * 31 + ch.charCodeAt(0)) % 997;
  const b = Math.max(0, Math.sin(clock * 1.3 + hsh)) ** 14;
  if (b > 0.04) salaEstrelinha(x + s * 0.3, y - s * 0.3, 2 + b * 6, b);
  ctx.restore();
}
function salaEstrelinha(x, y, r, a) {
  ctx.save(); ctx.globalAlpha = Math.max(0, Math.min(1, a)); ctx.fillStyle = '#FFF6D0';
  ctx.beginPath();
  for (let n = 0; n < 8; n++) { const ang = n / 8 * Math.PI * 2, rr = n % 2 ? r * 0.28 : r; ctx.lineTo(x + Math.cos(ang) * rr, y + Math.sin(ang) * rr); }
  ctx.closePath(); ctx.fill(); ctx.restore();
}
// fitinha vermelha "Novo!" no canto da faixa (entra balançando)
function salaFitaNovo(x, y, nk) {
  const u = Math.min(1, nk / 0.35), e = 1 - Math.pow(1 - u, 3);
  ctx.save(); ctx.translate(x + 30, y + 10); ctx.rotate(-0.12 + Math.sin(clock * 3) * 0.03); ctx.scale(e, e);
  ctx.font = '15px ' + FONTE_TXT;
  const w = ctx.measureText(tr('Novo!')).width + 18;
  ctx.fillStyle = 'rgba(20,8,4,0.35)'; rrect(-w / 2 + 2, -11 + 3, w, 22, 4); ctx.fill();
  ctx.fillStyle = '#B3261A'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 2.5; rrect(-w / 2, -11, w, 22, 4); ctx.fill(); ctx.stroke();
  uiTxt('Novo!', 0, 1, 15, '#FFE9A8', '#2a1a10', FONTE_TXT, 3);
  ctx.restore();
}
function conqDesenhaTela() {
  const agora = typeof clock !== 'undefined' ? clock : 0, dt = Math.min(0.05, Math.max(0, agora - salaUltT)); salaUltT = agora;
  if (salaAbaAlvo !== null) {   // aba tocada desliza para o meio
    salaAbaRola += (salaAbaAlvo - salaAbaRola) * Math.min(1, dt * 10);
    if (Math.abs(salaAbaAlvo - salaAbaRola) < 0.5) { salaAbaRola = salaAbaAlvo; salaAbaAlvo = null; }
  }
  const G = salaGeom(), L = G.lista;
  salaFundo();
  salaPlaca(G);
  salaAbas(G);
  let itens = []; try { itens = salaItens(); } catch (e) { console.error(e); }
  const pim = SALA_IMGS['sala-detalhe'];
  if (okc(pim)) salaPapel(pim, G.quadro);
  else { ctx.fillStyle = '#EFDDB0'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 4; rrect(G.quadro.x, G.quadro.y, G.quadro.w, G.quadro.h, 12); ctx.fill(); ctx.stroke(); }
  if (itens.length) salaTitulo(G, itens);
  const selos = itens.filter(it => it.cid), aviso = itens.find(it => it.tipo === 'aviso');
  const cw = L.w / G.cols, nl = Math.ceil(selos.length / G.cols), ch = nl ? Math.max(84, Math.min(158, L.h / nl)) : 0;
  salaMax = Math.max(0, nl * ch - L.h); if (salaMax < 2) salaMax = 0;
  if (!salaToque) {   // inércia e volta elástica
    salaRola += salaVel * dt; salaVel *= Math.pow(0.04, dt);
    if (salaRola < 0) { salaRola += (0 - salaRola) * Math.min(1, dt * 12); salaVel = 0; }
    if (salaRola > salaMax) { salaRola += (salaMax - salaRola) * Math.min(1, dt * 12); salaVel = 0; }
  }
  ctx.save(); ctx.beginPath(); ctx.rect(L.x - 6, L.y, L.w + 12, L.h + 4); ctx.clip();
  const sobra = salaMax ? 0 : Math.max(0, (L.h - nl * ch) / 2);   // poucas linhas: a grade fica no meio do quadro
  selos.forEach((it, n) => {
    const lin = Math.floor(n / G.cols), naLinha = Math.min(G.cols, selos.length - lin * G.cols);
    it.x = L.x + (L.w - naLinha * cw) / 2 + (n % G.cols) * cw; it.y = L.y + sobra + lin * ch - salaRola; it.w = cw; it.h = ch;   // última linha centralizada
    if (it.y + ch > L.y && it.y < L.y + L.h) { ctx.save(); try { salaDesenhaCelula(it, it.x, it.y, cw, ch); } catch (e) { console.error(e); } ctx.restore(); }   // um item com erro não apaga a grade
  });
  if (aviso) salaDesenhaAviso(aviso, L);
  if (salaAba === 'numeros') numDesenha(L);
  ctx.restore();
  salaItensVistos = itens;
  if (salaMax > 0) {   // barrinha que mostra que rola
    const th = Math.max(30, L.h * L.h / (L.h + salaMax)), ty = L.y + (L.h - th) * Math.max(0, Math.min(1, salaRola / salaMax));
    ctx.fillStyle = 'rgba(106,66,32,0.45)'; rrect(L.x + L.w + 1, ty, 4, th, 2); ctx.fill();
  }
  salaEstante(G);
  uiBotaoFechar(G.fechar.x, G.fechar.y, G.fechar.r);
  salaDetDesenha(dt);
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
// estante fixa: Bestiário e Diário lado a lado (celular deitado: um embaixo do outro)
function salaEstanteRects(G) {
  const E = G.est;
  return salaLivros().map((l, i) => Object.assign(l, E.empilha ? { x: E.x, y: E.y + i * E.h / 2, w: E.w, h: E.h / 2 } : { x: E.x + i * E.w / 2, y: E.y, w: E.w / 2, h: E.h }));
}
function salaEstante(G) {
  const E = G.est, ei = SALA_IMGS['sala-estante'];
  let base = null;
  if (okc(ei) && !E.empilha) {   // arte da prateleira; os livros ficam em pé em cima dela
    const w = E.w * 1.04, h = w * ei.naturalHeight / ei.naturalWidth, y = E.y + E.h - h * 0.86;
    ctx.drawImage(ei, E.x + E.w / 2 - w / 2, y, w, h);
    base = y + h * 0.33;
  }
  for (const l of salaEstanteRects(G)) {
    const bh = Math.min((base ? base - l.y : l.h * 0.92), l.w * 0.44 / 0.78), bw = bh * 0.78;
    const bx = l.x + l.w * 0.05, by = base ? base - bh : l.y + (l.h - bh) / 2;
    const L = { x: bx, y: by, w: bw, h: bh };
    if (l.qual === 'livro') conqDesenhaLivroFechado(L); else conqDesenhaDiarioFechado(L);
    // à direita do livro: nome (até 2 linhas) e a contagem com a legenda
    const tx = bx + bw + 10, tmax = l.x + l.w - tx - 4;
    let fs = Math.min(bh * 0.2, 19), linhas = [];
    for (let n = 0; n < 12; n++) {
      ctx.font = fs + 'px ' + FONTE_TXT; linhas = livroLinhas(l.nome, tmax);
      if (linhas.length <= 2 && linhas.every(t => ctx.measureText(t).width <= tmax)) break;
      fs *= 0.94;
    }
    let sub = 13; ctx.font = sub + 'px ' + FONTE_LIVRO; const sw = ctx.measureText(tr(l.sub)).width; if (sw > tmax) sub *= tmax / sw;
    const top = by + (bh - (linhas.length * fs * 1.08 + 40)) / 2;
    linhas.forEach((t, n) => salaTxtEsq(t, tx, top + fs * 0.55 + n * fs * 1.08, fs, '#FFE9A8', '#2a1a10', FONTE_TXT, 4));
    const cy = top + linhas.length * fs * 1.08 + 15;
    salaTxtEsq(l.prog[0] + ' / ' + l.prog[1], tx, cy, 17, '#F2C14E', '#2a1a10', FONTE_NUM, 4);
    salaTxtEsq(l.sub, tx, cy + 17, sub, '#E8D3A8', '#2a1a10', FONTE_LIVRO, 3);
  }
}
let salaItensVistos = [];
// ---------- conquistas novas: ganhas desde a última visita à Sala ganham carimbo animado, brilho e fitinha "Novo!" ----------
let salaVistas = null;
const salaNovoT = {};   // cid -> quando apareceu na tela
function salaVistasGet() {
  if (salaVistas) return salaVistas;
  try {
    const v = localStorage.getItem('pirateConqVistas');
    if (v === null) { salaVistas = Object.keys(conqFeitas); salaVistasSalva(); }   // 1ª vez: o que já tinha não conta como novo
    else { salaVistas = JSON.parse(v); if (!Array.isArray(salaVistas)) salaVistas = []; }
  } catch (e) { salaVistas = []; }
  return salaVistas;
}
function salaVistasSalva() { try { localStorage.setItem('pirateConqVistas', JSON.stringify(salaVistas || [])); } catch (e) { } }
function salaNovo(cid) { return conqTem(cid) && !salaVistasGet().includes(cid); }
function salaAbaTemNovo(id) {
  if (id === salaAba) return false;
  try { return salaItens(id).some(it => it.cid && salaNovo(it.cid)); } catch (e) { return false; }
}
function salaMarcaVistas(tudo) {   // as que já apareceram (ou todas da aba) passam a "vistas"
  const v = salaVistasGet(); let mudou = false;
  for (const cid in salaNovoT) if ((tudo || clock - salaNovoT[cid] > 0.8) && !v.includes(cid) && conqTem(cid)) { v.push(cid); mudou = true; delete salaNovoT[cid]; }
  if (mudou) salaVistasSalva();
}
// ---------- janela de detalhes (tocar numa conquista) ----------
let salaDet = null;   // { it, t }
function salaDetGeom() {
  const w = Math.min(W * 0.88, 400), h = Math.min(Math.max(H * 0.64, Math.min(H * 0.92, 370)), 440, w * (salaDet && salaDet.it.prog ? 1.25 : 1.08));   // no celular deitado a janela usa quase a altura toda
  const x = (W - w) / 2, y = (H - h) / 2;
  return { x: x, y: y, w: w, h: h, fechar: { x: x + w - 10, y: y + 10, r: 20 } };
}
function salaDetAbre(it) { salaDet = { it: it, t: 0 }; sfx('folha'); }
function salaDetData(cid) {
  const v = conqFeitas[cid];
  if (typeof v !== 'number' || v < 1e12) return null;
  try { return new Date(v).toLocaleDateString(typeof idioma !== 'undefined' ? idioma : 'pt', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return new Date(v).toLocaleDateString(); }
}
// pergaminho de qualquer tamanho (quadro dos selos e janela): cantos de latão e corda ficam na proporção da arte, só o meio
// estica. O desenho pronto, já com a sombra, fica guardado por tamanho.
const salaPapeis = {};
function salaPapel(im, G) {
  const iw = im.naturalWidth, ih = im.naturalHeight, c = Math.round(ih * 0.1), k = iw / Math.min(G.w, 400), m = 40;
  const w = Math.round(G.w * k), h = Math.round(G.h * k), chave = w + 'x' + h;
  if (!salaPapeis[chave]) {
    if (Object.keys(salaPapeis).length > 5) for (const x in salaPapeis) delete salaPapeis[x];   // tela girou ou mudou de tamanho
    const p = document.createElement('canvas'); p.width = w; p.height = h;
    const a = p.getContext('2d'), sx = [0, c, iw - c, iw], sy = [0, c, ih - c, ih], dx = [0, c, w - c, w], dy = [0, c, h - c, h];
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) a.drawImage(im, sx[i], sy[j], sx[i + 1] - sx[i], sy[j + 1] - sy[j], dx[i], dy[j], dx[i + 1] - dx[i], dy[j + 1] - dy[j]);
    const q = document.createElement('canvas'); q.width = w + m * 2; q.height = h + m * 2;
    const b = q.getContext('2d'); b.shadowColor = 'rgba(0,0,0,0.5)'; b.shadowBlur = 26; b.shadowOffsetY = 11; b.drawImage(p, m, m);
    salaPapeis[chave] = q;
  }
  ctx.drawImage(salaPapeis[chave], G.x - m / k, G.y - m / k, G.w + m * 2 / k, G.h + m * 2 / k);
}
function salaDetDesenha(dt) {
  const D = salaDet; if (!D) return;
  D.t += dt;
  const u = Math.min(1, D.t / 0.22), e = 1 - Math.pow(1 - u, 3), it = D.it, feita = !!it.feita;
  ctx.save();
  ctx.fillStyle = 'rgba(8,4,2,' + (0.62 * e) + ')'; ctx.fillRect(0, 0, W, H); botoesZera();
  const G = salaDetGeom(), sc = 0.86 + 0.14 * e;
  ctx.globalAlpha = e;
  ctx.translate(W / 2, H / 2); ctx.scale(sc, sc); ctx.translate(-W / 2, -H / 2);
  // pergaminho (arte sala-detalhe.png, se existir)
  const im = SALA_IMGS['sala-detalhe'];
  if (okc(im)) salaPapel(im, G);
  else {
    ctx.fillStyle = 'rgba(10,5,2,0.5)'; rrect(G.x + 4, G.y + 8, G.w, G.h, 16); ctx.fill();
    const g = ctx.createRadialGradient(G.x + G.w / 2, G.y + G.h * 0.4, G.w * 0.1, G.x + G.w / 2, G.y + G.h / 2, G.h * 0.75);
    g.addColorStop(0, '#F6E8C2'); g.addColorStop(1, '#D8BC84');
    ctx.fillStyle = g; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 4; rrect(G.x, G.y, G.w, G.h, 16); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(150,100,35,0.75)'; ctx.lineWidth = 2; rrect(G.x + 9, G.y + 9, G.w - 18, G.h - 18, 11); ctx.stroke();
  }
  const cx = G.x + G.w / 2, mx = G.w * 0.1;
  // medalha / selo grande
  const s = Math.min(G.h * 0.25, 112), iy = G.y + G.h * (it.tipo === 'medalha' ? 0.09 : 0.07) + s / 2;
  if (feita) { const gl = ctx.createRadialGradient(cx, iy, s * 0.2, cx, iy, s * 0.85); gl.addColorStop(0, 'rgba(255,226,140,0.55)'); gl.addColorStop(1, 'rgba(255,226,140,0)'); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(cx, iy, s * 0.85, 0, Math.PI * 2); ctx.fill(); }
  if (it.tipo === 'medalha') conqDesenhaMedalha(cx, iy, s * 1.1, it.p, feita);
  else if (it.secreto) { ctx.save(); ctx.globalAlpha *= 0.5; ctx.fillStyle = '#6a5a44'; ctx.beginPath(); ctx.arc(cx, iy, s * 0.46, 0, Math.PI * 2); ctx.fill(); ctx.restore(); uiTxt('?', cx, iy + 2, s * 0.5, '#E8DCC0', '#2a1a10', FONTE_NUM, 4); }
  else if (it.s) conqDesenhaSelo(cx, iy, s * 0.92, it.s, feita);
  if (feita) salaBrilho(cx, iy, s, it.cid, 9);
  let y = iy + s / 2 + 22;
  // nome
  let fs = Math.min(G.w * 0.075, 26); ctx.font = fs + 'px ' + FONTE_TXT;
  const nw = ctx.measureText(tr(it.nome)).width; if (nw > G.w - mx * 2) fs *= (G.w - mx * 2) / nw;
  uiTxt(it.nome, cx, y, fs, '#4a2208', '#F4E6BC', FONTE_TXT, 3);
  y += fs * 0.6 + 12;
  // grupo (Desafios / Capítulo 1)
  if (it.grupo) { uiTxt(it.grupo, cx, y, 14, '#7a5a30', '#F4E6BC', FONTE_TXT, 2); y += 16; }
  // situação: conquistada em / ainda não
  const data = feita ? salaDetData(it.cid) : null;
  const sit = feita ? (data ? tr('Conquistada em') + ' ' + data : tr('Conquistada')) : tr('Ainda não conquistada');
  ctx.font = 'italic 15px ' + FONTE_LIVRO; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = feita ? '#8a1c14' : '#6a5440'; ctx.fillText(sit, cx, y + 4);
  y += 22;
  ctx.strokeStyle = 'rgba(90,55,20,0.5)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(G.x + G.w * 0.22, y); ctx.lineTo(G.x + G.w * 0.78, y); ctx.stroke();
  y += 18;
  // requisito
  uiTxt(it.secreto ? 'Pista' : 'Como conseguir', cx, y, 16, '#6a1a0e', '#F4E6BC', FONTE_TXT, 2);
  y += 16;
  const progH = it.prog ? 44 : 0, areaH = G.y + G.h - 22 - progH - y;
  let df = 17, linhas, lh;
  for (let n = 0; n < 8; n++) {
    ctx.font = (it.secreto ? 'italic ' : '') + df + 'px ' + FONTE_LIVRO; linhas = livroLinhas(it.desc, G.w - mx * 2); lh = df * 1.25;
    if (linhas.length * lh <= areaH) break; df *= 0.92;
  }
  ctx.fillStyle = '#3a2410'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
  linhas.forEach((l, n) => ctx.fillText(l, cx, y + n * lh));
  // progresso
  if (it.prog) {
    const by = G.y + G.h - 22 - progH + 10, bw = G.w * 0.62, bh = 14;
    salaBarra(cx - bw / 2, by, bw, bh, it.prog[0], it.prog[1]);
    uiTxt(it.prog[0] + ' / ' + it.prog[1], cx, by + bh + 14, 16, '#4a2a10', '#F4E6BC', FONTE_NUM, 3);
  }
  if (feita && okc(SALA_IMGS['sala-carimbo'])) salaCarimbo(G.x + G.w - Math.max(62, G.w * 0.185), iy + 6, Math.min(84, s * 0.8));
  uiBotaoFechar(G.fechar.x, G.fechar.y, G.fechar.r);
  ctx.restore();
}
// controles (game.js): aperta, arrasta e solta. Toque sem arrastar = tocar.
function conqAperta(x, y) {
  const G = salaGeom(), F = G.faixaAbas;
  const abas = !salaDet && y >= F.y - 4 && y <= F.y + F.h + 4;
  salaToque = { x0: x, y0: y, r0: salaRola, a0: salaAbaRola, abas: abas, ult: y, t: performance.now(), moveu: false }; salaVel = 0;
}
function conqArrasta(x, y) {
  if (!salaToque || salaDet) return;
  if (salaToque.abas) {   // desliza a fileira de abas
    if (Math.abs(x - salaToque.x0) > 8) salaToque.moveu = true;
    if (salaToque.moveu) { salaAbaAlvo = null; salaAbaRola = Math.max(0, Math.min(salaAbaMax, salaToque.a0 - (x - salaToque.x0))); }
    return;
  }
  if (Math.abs(y - salaToque.y0) > 8) salaToque.moveu = true;
  if (!salaToque.moveu) return;
  let r = salaToque.r0 - (y - salaToque.y0);
  if (r < 0) r *= 0.4; if (r > salaMax) r = salaMax + (r - salaMax) * 0.4;   // passa um pouco da ponta e volta
  const agora = performance.now(), d = Math.max(1, agora - salaToque.t);
  salaVel = 0.8 * salaVel + 0.2 * (-(y - salaToque.ult) / d * 1000);
  salaToque.ult = y; salaToque.t = agora;
  salaRola = r;
}
function conqSolta(x, y) {
  const T = salaToque; salaToque = null;
  if (!T) return;
  if (T.moveu) {
    if (T.abas) { const a = salaGeom().abas[0]; salaAbaAlvo = Math.max(0, Math.min(salaAbaMax, Math.round(salaAbaRola / a.w) * a.w)); }   // para sempre com 3 abas inteiras
    if (performance.now() - T.t > 90) salaVel = 0; return;
  }
  salaVel = 0;
  conqTelaTap(T.x0, T.y0);
}
function conqTelaTap(x, y) {
  if (salaDet) {   // janela aberta: fechar (X ou fora dela)
    const D = salaDetGeom();
    if (Math.hypot(x - D.fechar.x, y - D.fechar.y) < D.fechar.r + 14 || !inRect(x, y, D)) { if (salaDet.it.cid) salaNovoT[salaDet.it.cid] = -9; salaMarcaVistas(); salaDet = null; sfx('toque'); }
    return true;
  }
  const G = salaGeom(), L = G.lista;
  if (Math.hypot(x - G.fechar.x, y - G.fechar.y) < G.fechar.r + 14) { salaMarcaVistas(); salaAbaCentra = true; trocaTela('menu', 'fade'); sfx('toque'); return true; }
  const F = G.faixaAbas;
  for (const b of G.setas) if (Math.hypot(x - b.x, y - b.y) < b.r + 7) {
    const a = SALA_ABAS[SALA_ABAS.findIndex(q => q.id === salaAba) + b.d];
    if (a) salaEscolheAba(a.id, G);
    return true;
  }
  if (y >= F.y - 4 && y <= F.y + F.h + 4) {
    for (const a of G.abas) if (x >= Math.max(a.x, F.x) && x <= Math.min(a.x + a.w, F.x + F.w) && x >= a.x && x <= a.x + a.w) {
      salaEscolheAba(a.id, G);
      return true;
    }
    return true;
  }
  for (const it of salaEstanteRects(G)) {
    if (!inRect(x, y, it)) continue;
    salaMarcaVistas();
    if (it.qual === 'livro') { if (typeof livroAbreCap === 'function') livroAbreCap(); trocaTela('livro', 'fade', null, { dur: 0.35, mudo: true }); sfx('livroAbre'); }
    else if (typeof diarioAbre === 'function') { trocaTela('diario', 'fade', diarioAbre, { dur: 0.35, mudo: true }); sfx('livroAbre'); }
    return true;
  }
  if (y >= L.y && y <= L.y + L.h) {   // tocar numa conquista: janela de detalhes
    for (const it of salaItensVistos) if ((it.tipo === 'medalha' || it.tipo === 'selo') && it.y !== undefined && y >= it.y && y <= it.y + it.h && x >= it.x && x <= it.x + it.w) { salaDetAbre(it); return true; }
  }
  return false;
}
window.addEventListener('wheel', e => { if (typeof state !== 'undefined' && state === 'conquistas' && !transOcupada() && !salaDet) { salaRola = Math.max(0, Math.min(salaMax, salaRola + e.deltaY)); salaVel = 0; } }, { passive: true });

// traduções da Sala de Troféus
const SALA_TR = {
  en: { 'Capítulo 6': 'Chapter 6', 'Capítulo 7': 'Chapter 7', 'Capítulo 2: O Oceano dos Deuses': 'Chapter 2: The Ocean of the Gods', 'Voltar ao Capítulo 1': 'Back to Chapter 1', '— V.': '— T.', 'Desafios': 'Challenges', 'Capítulo 1': 'Chapter 1', 'Capítulo 3': 'Chapter 3', 'Capítulo 4': 'Chapter 4', 'Capítulo 5': 'Chapter 5', 'Esta parte da lenda ainda não foi revelada.': 'This part of the legend has not yet been revealed.', 'Bestiário dos Mares': 'Bestiary of the Seas', 'Diário de Bordo': 'Logbook', 'Chefes derrotados': 'Bosses defeated', 'Páginas escritas': 'Pages written', 'Conquistada em': 'Achieved on', 'Conquistada': 'Achieved', 'Ainda não conquistada': 'Not achieved yet', 'Como conseguir': 'How to earn it', 'Pista': 'Clue', 'Novo!': 'New!', 'Infinito': 'Endless', 'Modos Infinito e Difícil': 'Endless and Hard Modes', 'As Ilhas Amaldiçoadas': 'The Cursed Islands', 'O Oceano dos Deuses': 'The Ocean of the Gods', 'Façanhas': 'Feats', 'Capítulo 2': 'Chapter 2', 'Conquistado': 'Achieved', 'Grumete': 'Cabin Boy', 'Marujo': 'Sailor', 'Contramestre': 'Boatswain', 'Imediato': 'First Mate', 'Senhor dos Mares': 'Lord of the Seas',
    'Faça 100 pontos numa partida do Infinito ou do Difícil.': 'Score 100 points in one Endless or Hard game.', 'Faça 250 pontos numa partida do Infinito ou do Difícil.': 'Score 250 points in one Endless or Hard game.', 'Faça 500 pontos numa partida do Infinito ou do Difícil.': 'Score 500 points in one Endless or Hard game.', 'Faça 750 pontos numa partida do Infinito ou do Difícil.': 'Score 750 points in one Endless or Hard game.', 'Faça 1000 pontos numa partida do Infinito ou do Difícil.': 'Score 1000 points in one Endless or Hard game.',
    'Algo brilha na areia de uma das praias.': 'Something glints in the sand of one of the beaches.', 'Alguém observa o mar de longe. Fique atento.': 'Someone watches the sea from afar. Stay alert.',
    'A lenda de cada chefe que você derrotou.': 'The legend of every boss you have defeated.', 'As anotações do Jasper sobre cada ilha.': 'Jasper\'s notes on every island.',
    'O Oceano dos Deuses': 'The Ocean of the Gods', 'Os selos desta jornada ainda estão por vir. Uma nova lenda aguarda além do horizonte.': 'The seals of this journey are yet to come. A new legend awaits beyond the horizon.' },
  es: { 'Capítulo 6': 'Capítulo 6', 'Capítulo 7': 'Capítulo 7', 'Capítulo 2: O Oceano dos Deuses': 'Capítulo 2: El Océano de los Dioses', 'Voltar ao Capítulo 1': 'Volver al Capítulo 1', '— V.': '— V.', 'Desafios': 'Desafíos', 'Capítulo 1': 'Capítulo 1', 'Capítulo 3': 'Capítulo 3', 'Capítulo 4': 'Capítulo 4', 'Capítulo 5': 'Capítulo 5', 'Esta parte da lenda ainda não foi revelada.': 'Esta parte de la leyenda aún no ha sido revelada.', 'Bestiário dos Mares': 'Bestiario de los Mares', 'Diário de Bordo': 'Diario de a Bordo', 'Chefes derrotados': 'Jefes derrotados', 'Páginas escritas': 'Páginas escritas', 'Conquistada em': 'Conseguida el', 'Conquistada': 'Conseguida', 'Ainda não conquistada': 'Aún no conseguida', 'Como conseguir': 'Cómo conseguirla', 'Pista': 'Pista', 'Novo!': '¡Nuevo!', 'Infinito': 'Infinito', 'Modos Infinito e Difícil': 'Modos Infinito y Difícil', 'As Ilhas Amaldiçoadas': 'Las Islas Malditas', 'O Oceano dos Deuses': 'El Océano de los Dioses', 'Façanhas': 'Hazañas', 'Capítulo 2': 'Capítulo 2', 'Conquistado': 'Conseguido', 'Grumete': 'Grumete', 'Marujo': 'Marinero', 'Contramestre': 'Contramaestre', 'Imediato': 'Primer Oficial', 'Senhor dos Mares': 'Señor de los Mares',
    'Faça 100 pontos numa partida do Infinito ou do Difícil.': 'Consigue 100 puntos en una partida del Infinito o del Difícil.', 'Faça 250 pontos numa partida do Infinito ou do Difícil.': 'Consigue 250 puntos en una partida del Infinito o del Difícil.', 'Faça 500 pontos numa partida do Infinito ou do Difícil.': 'Consigue 500 puntos en una partida del Infinito o del Difícil.', 'Faça 750 pontos numa partida do Infinito ou do Difícil.': 'Consigue 750 puntos en una partida del Infinito o del Difícil.', 'Faça 1000 pontos numa partida do Infinito ou do Difícil.': 'Consigue 1000 puntos en una partida del Infinito o del Difícil.',
    'Algo brilha na areia de uma das praias.': 'Algo brilla en la arena de una de las playas.', 'Alguém observa o mar de longe. Fique atento.': 'Alguien observa el mar desde lejos. Mantente atento.',
    'A lenda de cada chefe que você derrotou.': 'La leyenda de cada jefe que has derrotado.', 'As anotações do Jasper sobre cada ilha.': 'Las notas de Jasper sobre cada isla.',
    'O Oceano dos Deuses': 'El Océano de los Dioses', 'Os selos desta jornada ainda estão por vir. Uma nova lenda aguarda além do horizonte.': 'Los sellos de esta travesía aún están por llegar. Una nueva leyenda aguarda más allá del horizonte.' },
  it: { 'Capítulo 6': 'Capitolo 6', 'Capítulo 7': 'Capitolo 7', 'Capítulo 2: O Oceano dos Deuses': 'Capitolo 2: L\'Oceano degli Dei', 'Voltar ao Capítulo 1': 'Torna al Capitolo 1', '— V.': '— V.', 'Desafios': 'Sfide', 'Capítulo 1': 'Capitolo 1', 'Capítulo 3': 'Capitolo 3', 'Capítulo 4': 'Capitolo 4', 'Capítulo 5': 'Capitolo 5', 'Esta parte da lenda ainda não foi revelada.': 'Questa parte della leggenda non è ancora stata rivelata.', 'Bestiário dos Mares': 'Bestiario dei Mari', 'Diário de Bordo': 'Diario di Bordo', 'Chefes derrotados': 'Boss sconfitti', 'Páginas escritas': 'Pagine scritte', 'Conquistada em': 'Ottenuta il', 'Conquistada': 'Ottenuta', 'Ainda não conquistada': 'Non ancora ottenuta', 'Como conseguir': 'Come ottenerla', 'Pista': 'Indizio', 'Novo!': 'Nuovo!', 'Infinito': 'Infinito', 'Modos Infinito e Difícil': 'Modalità Infinito e Difficile', 'As Ilhas Amaldiçoadas': 'Le Isole Maledette', 'O Oceano dos Deuses': 'L\'Oceano degli Dei', 'Façanhas': 'Imprese', 'Capítulo 2': 'Capitolo 2', 'Conquistado': 'Ottenuto', 'Grumete': 'Mozzo', 'Marujo': 'Marinaio', 'Contramestre': 'Nostromo', 'Imediato': 'Primo Ufficiale', 'Senhor dos Mares': 'Signore dei Mari',
    'Faça 100 pontos numa partida do Infinito ou do Difícil.': 'Fai 100 punti in una partita dell\'Infinito o del Difficile.', 'Faça 250 pontos numa partida do Infinito ou do Difícil.': 'Fai 250 punti in una partita dell\'Infinito o del Difficile.', 'Faça 500 pontos numa partida do Infinito ou do Difícil.': 'Fai 500 punti in una partita dell\'Infinito o del Difficile.', 'Faça 750 pontos numa partida do Infinito ou do Difícil.': 'Fai 750 punti in una partita dell\'Infinito o del Difficile.', 'Faça 1000 pontos numa partida do Infinito ou do Difícil.': 'Fai 1000 punti in una partita dell\'Infinito o del Difficile.',
    'Algo brilha na areia de uma das praias.': 'Qualcosa luccica nella sabbia di una delle spiagge.', 'Alguém observa o mar de longe. Fique atento.': 'Qualcuno osserva il mare da lontano. Resta all\'erta.',
    'A lenda de cada chefe que você derrotou.': 'La leggenda di ogni boss che hai sconfitto.', 'As anotações do Jasper sobre cada ilha.': 'Gli appunti di Jasper su ogni isola.',
    'O Oceano dos Deuses': 'L\'Oceano degli Dei', 'Os selos desta jornada ainda estão por vir. Uma nova lenda aguarda além do horizonte.': 'I sigilli di questo viaggio devono ancora arrivare. Una nuova leggenda attende oltre l\'orizzonte.' },
  fr: { 'Capítulo 6': 'Chapitre 6', 'Capítulo 7': 'Chapitre 7', 'Capítulo 2: O Oceano dos Deuses': 'Chapitre 2 : L\'Océan des Dieux', 'Voltar ao Capítulo 1': 'Retour au Chapitre 1', '— V.': '— V.', 'Desafios': 'Défis', 'Capítulo 1': 'Chapitre 1', 'Capítulo 3': 'Chapitre 3', 'Capítulo 4': 'Chapitre 4', 'Capítulo 5': 'Chapitre 5', 'Esta parte da lenda ainda não foi revelada.': 'Cette partie de la légende n\'a pas encore été révélée.', 'Bestiário dos Mares': 'Bestiaire des Mers', 'Diário de Bordo': 'Journal de Bord', 'Chefes derrotados': 'Boss vaincus', 'Páginas escritas': 'Pages écrites', 'Conquistada em': 'Obtenu le', 'Conquistada': 'Obtenu', 'Ainda não conquistada': 'Pas encore obtenu', 'Como conseguir': 'Comment l\'obtenir', 'Pista': 'Indice', 'Novo!': 'Nouveau !', 'Infinito': 'Infini', 'Modos Infinito e Difícil': 'Modes Infini et Difficile', 'As Ilhas Amaldiçoadas': 'Les Îles Maudites', 'O Oceano dos Deuses': 'L\'Océan des Dieux', 'Façanhas': 'Exploits', 'Capítulo 2': 'Chapitre 2', 'Conquistado': 'Obtenu', 'Grumete': 'Mousse', 'Marujo': 'Matelot', 'Contramestre': 'Maître d\'équipage', 'Imediato': 'Second', 'Senhor dos Mares': 'Seigneur des Mers',
    'Faça 100 pontos numa partida do Infinito ou do Difícil.': 'Marquez 100 points en une partie Infini ou Difficile.', 'Faça 250 pontos numa partida do Infinito ou do Difícil.': 'Marquez 250 points en une partie Infini ou Difficile.', 'Faça 500 pontos numa partida do Infinito ou do Difícil.': 'Marquez 500 points en une partie Infini ou Difficile.', 'Faça 750 pontos numa partida do Infinito ou do Difícil.': 'Marquez 750 points en une partie Infini ou Difficile.', 'Faça 1000 pontos numa partida do Infinito ou do Difícil.': 'Marquez 1000 points en une partie Infini ou Difficile.',
    'Algo brilha na areia de uma das praias.': 'Quelque chose brille dans le sable d\'une des plages.', 'Alguém observa o mar de longe. Fique atento.': 'Quelqu\'un observe la mer de loin. Restez attentif.',
    'A lenda de cada chefe que você derrotou.': 'La légende de chaque boss que vous avez vaincu.', 'As anotações do Jasper sobre cada ilha.': 'Les notes de Jasper sur chaque île.',
    'O Oceano dos Deuses': 'L\'Océan des Dieux', 'Os selos desta jornada ainda estão por vir. Uma nova lenda aguarda além do horizonte.': 'Les sceaux de ce voyage restent à venir. Une nouvelle légende attend au-delà de l\'horizon.' },
  ja: { 'Capítulo 6': '第6章', 'Capítulo 7': '第7章', 'Capítulo 2: O Oceano dos Deuses': '第2章：神々の海', 'Voltar ao Capítulo 1': '第1章に戻る', '— V.': '— 旅人', 'Desafios': 'チャレンジ', 'Capítulo 1': '第1章', 'Capítulo 3': '第3章', 'Capítulo 4': '第4章', 'Capítulo 5': '第5章', 'Esta parte da lenda ainda não foi revelada.': 'この伝説の続きは、まだ明かされていない。', 'Bestiário dos Mares': '海の怪物図鑑', 'Diário de Bordo': '航海日誌', 'Chefes derrotados': '倒したボス', 'Páginas escritas': '書かれたページ', 'Conquistada em': '達成日：', 'Conquistada': '達成', 'Ainda não conquistada': '未達成', 'Como conseguir': '達成条件', 'Pista': '手がかり', 'Novo!': 'NEW!', 'Infinito': 'エンドレス', 'Modos Infinito e Difícil': 'エンドレス・ハードモード', 'As Ilhas Amaldiçoadas': '呪われた島々', 'O Oceano dos Deuses': '神々の海', 'Façanhas': '偉業', 'Capítulo 2': '第2章', 'Conquistado': '達成', 'Grumete': '見習い水夫', 'Marujo': '水夫', 'Contramestre': '甲板長', 'Imediato': '一等航海士', 'Senhor dos Mares': '七つの海の覇者',
    'Faça 100 pontos numa partida do Infinito ou do Difícil.': 'エンドレスかハードの1回のプレイで100点を取る。', 'Faça 250 pontos numa partida do Infinito ou do Difícil.': 'エンドレスかハードの1回のプレイで250点を取る。', 'Faça 500 pontos numa partida do Infinito ou do Difícil.': 'エンドレスかハードの1回のプレイで500点を取る。', 'Faça 750 pontos numa partida do Infinito ou do Difícil.': 'エンドレスかハードの1回のプレイで750点を取る。', 'Faça 1000 pontos numa partida do Infinito ou do Difícil.': 'エンドレスかハードの1回のプレイで1000点を取る。',
    'Algo brilha na areia de uma das praias.': 'どこかの浜辺の砂の中で、何かが光っている。', 'Alguém observa o mar de longe. Fique atento.': '誰かが遠くから海を見ている。目をこらせ。',
    'A lenda de cada chefe que você derrotou.': '倒したボスたちの伝説。', 'As anotações do Jasper sobre cada ilha.': '島ごとのジャスパーの記録。',
    'O Oceano dos Deuses': '神々の海', 'Os selos desta jornada ainda estão por vir. Uma nova lenda aguarda além do horizonte.': 'この旅の印章はまだ先にある。新たな伝説が、水平線の彼方で待っている。' },
};
for (const l in SALA_TR) if (typeof TRADUCOES !== 'undefined' && TRADUCOES[l]) { for (const k in SALA_TR[l]) if (!TRADUCOES[l][k]) TRADUCOES[l][k] = SALA_TR[l][k]; }
