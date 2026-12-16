// ======================================================
//  CONQUISTAS
//  - Pontos numa partida: 100, 250, 500, 750 e 1000
//    (bloqueada: medalha apagada, mas já mostrando a meta)
//  - Um chefe derrotado = conquista com o rosto dele
//    (bloqueada: "?" no lugar do rosto)
//  Fica salvo no aparelho. Botão do troféu no menu, entre o ouro e o recorde.
//  (carregue ANTES do game.js)
// ======================================================

const CONQ_PONTOS = [100, 250, 500, 750, 1000];
// material de cada medalha. Se existir a arte própria (assets/images/conquistas/medalha-<material>.png), ela é usada;
// senão, a medalha de ouro é "pintada" no código com o filtro abaixo.
const CONQ_MATERIAL = {
  100: { nome: 'Bronze', img: 'medalha-bronze', filtro: 'sepia(1) saturate(2.6) hue-rotate(-22deg) brightness(0.68) contrast(1.15)', txt: '#3a1a06', cont: '#F1C9A0' },
  250: { nome: 'Prata', img: 'medalha-prata', filtro: 'grayscale(1) brightness(1.18) contrast(1.05)', txt: '#2a2e36', cont: '#F2F4F8' },
  500: { nome: 'Ouro', img: 'medalha', filtro: 'none', txt: '#7a2a0a', cont: '#FFF1C2' },
  750: { nome: 'Esmeralda', img: 'medalha-esmeralda', filtro: 'hue-rotate(100deg) saturate(1.8) brightness(0.72) contrast(1.15)', txt: '#073a22', cont: '#C9F7DD' },
  1000: { nome: 'Pérola Negra', img: 'medalha-perola-negra', filtro: 'grayscale(1) brightness(0.42) contrast(1.4)', txt: '#F4ECFF', cont: '#120c18' },
};

// Chefes: para colocar um novo (Tubarão, Kraken, Caranguejo...), copie uma linha.
//  id  = o mesmo 'kind' do chefe no chefes.js
//  img = arte do chefe;  cx, cy = centro do rosto na imagem (0 a 1);  r = tamanho do recorte (fração da largura)
const CONQ_CHEFES = [
  {
    id: 'fantasma', nome: 'Capitão Fantasma', img: 'fantasma/capitao-fantasma-parado.png', cx: 0.50, cy: 0.24, r: 0.24,
    fundo: 'fundo-fantasma-base.jpg',
    historia: 'Dizem que este capitão afundou com o próprio navio numa noite sem lua, amaldiçoado pelo tesouro que roubou. Mas o mar não quis a sua alma. Hoje ele navega pela névoa, comanda uma tripulação de mortos e embaralha os símbolos com a sua maldição. Se ouvir uma risada ao longe... reme depressa.'
  },
  {
    id: 'sereia', nome: 'Sereia Traiçoeira', fem: true, img: 'sereia/sereia-parada.png', cx: 0.55, cy: 0.19, r: 0.33,
    fundo: 'fundo-sereia-base.jpg',
    historia: 'Nas noites calmas, um canto doce atravessa a névoa perto dos recifes. Quem escuta esquece o leme, esquece o próprio nome e segue a luz da sua lanterna até as pedras. Poucos voltaram para contar. Enquanto canta, ela lança poções e chama as conchas do fundo do mar. Se ouvir essa melodia... tape os ouvidos. O sorriso é doce, mas os dentes são de tubarão.'
  },
  {
    id: 'caranguejo', nome: 'Caranguejo Guardião', img: 'caranguejo/caranguejo-parado.png', cx: 0.5, cy: 0.33, r: 0.22,
    fundo: 'fundo-caranguejo-base.jpg',
    historia: 'Numa caverna escondida sob as ondas, um caranguejo ganancioso guarda o maior tesouro dos sete mares. Cada moeda perdida por um navio afundado acaba grudada na sua carapaça. Ele não luta: corre, se esconde e se tranca como um cofre. Encontrá-lo é raro... e quem for rápido sai com os bolsos cheios de ouro.'
  },
  {
    id: 'tubarao', nome: 'Tubarão Acorrentado', img: 'tubarao/tubarao-parado.png', cx: 0.36, cy: 0.42, r: 0.24,
    fundo: 'fundo-tubarao-base.jpg',
    historia: 'Dizem que ele perdeu o olho na luta contra um navio inteiro, e que as correntes no seu corpo são da âncora que tentou prendê-lo. Não adiantou. Desde então, ele patrulha o cemitério de navios, onde os ossos de quem o enfrentou viraram peixes que nadam para ele. Quando a água fica vermelha... é hora de rezar.'
  },
  {
    id: 'kraken', nome: 'Kraken', img: 'kraken/kraken-corpo.png', cx: 0.5, cy: 0.33, r: 0.3,
    fundo: 'fundo-kraken-base.jpg',
    historia: 'No ponto mais fundo do mar, onde a luz do sol nunca chegou, dorme o Kraken. Os marinheiros contam que ele odeia qualquer luz: apaga lanternas, faróis e até as estrelas refletidas na água. Dizem que é preciso arrancar cada um dos seus cinco tentáculos para vencê-lo... e que, enquanto houver um aceso, ainda há esperança.'
  },
  {
    id: 'tartaruga', nome: 'Tartaruga Colossal', fem: true, img: 'tartaruga/tartaruga-parada.png', cx: 0.17, cy: 0.5, r: 0.16,
    fundo: 'fundo-tartaruga-base.jpg',
    historia: 'Muitos piratas já enterraram tesouros numa ilhazinha com duas palmeiras... e nunca mais acharam o lugar. Não era culpa do mapa: a ilha era o casco de uma tartaruga tão velha que dormiu por cem anos boiando no mar. Quando ela acorda brava, sacode as palmeiras e joga cocos duros como balas de canhão. Dizem que o baú nas costas dela ainda está cheio.'
  },
  {
    id: 'baleia', nome: 'Baleia Branca', fem: true, img: 'baleia/baleia-parada.png', cx: 0.24, cy: 0.52, r: 0.2,
    fundo: 'fundo-baleia-base.jpg',
    historia: 'Nos mares gelados do norte, os baleeiros contam histórias de uma baleia branca como a neve, com o corpo cheio de cicatrizes e arpões quebrados de quem tentou caçá-la. Nenhum navio conseguiu. Ela some no fundo do mar e volta onde ninguém espera, e o seu esguicho derruba marinheiros do convés. Quando o mar ficar calmo demais... segure firme no leme.'
  },
  {
    id: 'enguia', nome: 'Enguia Elétrica', fem: true, img: 'enguia/enguia-apagada.png', cx: 0.13, cy: 0.42, r: 0.15,
    fundo: 'fundo-enguia-base.jpg',
    historia: 'Os marinheiros juram que algumas tempestades não vêm do céu, vêm do fundo do mar. Lá embaixo vive uma enguia tão carregada que acende a água inteira quando fica brava. Apagada, nada a atinge; acesa, brilha como um farol e fica exposta. Dizem que numa noite ela apagou todas as estrelas para caçar no escuro. Se a água começar a formigar... prepare o canhão.'
  },
  {
    id: 'musico', nome: 'Músico das Almas', img: 'musico/musico-tocando.png', cx: 0.5, cy: 0.2, r: 0.22,
    fundo: 'fundo-musico-base.jpg',
    historia: 'Dizem que ele era o melhor violinista dos sete mares, e que tocou tão bonito na noite do naufrágio que nem a morte teve coragem de interromper. Hoje ele toca para as almas dos afogados num palco feito do navio afundado. Cada nota do violino vira um espírito. Quem repete a sua melodia sem errar arranca aplausos até dos mortos... quem desafina passa a eternidade na plateia.'
  },
  {
    id: 'bruxa', nome: 'Bruxa Vodu', fem: true, img: 'bruxa/bruxa-costurando.png', cx: 0.5, cy: 0.24, r: 0.22,
    fundo: 'fundo-bruxa-base.jpg',
    historia: 'No fundo de um manguezal onde o pântano encontra o mar mora uma bruxa que nenhum pirata ousa enfrentar de frente. Ela não precisa de canhões: basta um fio do seu cabelo, um retalho do seu casaco, e ela costura um boneco com a sua cara. Cada alfinete que ela espeta no boneco, você sente no corpo. Dizem que o único jeito de vencê-la é arrancar os alfinetes antes que ela termine o feitiço.'
  },
];
// páginas na mesma ordem das ilhas do Modo História (pedido dele 15/12; igual à lista ILHAS do ilhas.js)
const CONQ_ORDEM = ['sereia', 'fantasma', 'tartaruga', 'tubarao', 'caranguejo', 'enguia', 'musico', 'baleia', 'bruxa', 'kraken'];
CONQ_CHEFES.sort((a, b) => CONQ_ORDEM.indexOf(a.id) - CONQ_ORDEM.indexOf(b.id));

const conqImgs = {};
for (const n of ['icone-conquistas', 'medalha', 'moldura-chefe', 'livro-fechado', 'medalha-bronze', 'medalha-prata', 'medalha-esmeralda', 'medalha-perola-negra']) {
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
function conqTotal() { return CONQ_PONTOS.length + CONQ_CHEFES.length; }
function conqQuantas() {
  let n = 0;
  for (const p of CONQ_PONTOS) if (conqTem('pts' + p)) n++;
  for (const c of CONQ_CHEFES) if (conqTem('chefe-' + c.id)) n++;
  return n;
}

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
  for (const p of CONQ_PONTOS) {
    if (score >= p && !conqTem('pts' + p)) conqGanhar('pts' + p, p + ' pontos', { tipo: 'pts', valor: p });
  }
}
// chamado quando um chefe morre (chefes.js)
function conqChefe(kind) {
  const c = CONQ_CHEFES.find(x => x.id === kind);
  if (c) conqGanhar('chefe-' + c.id, c.nome + (c.fem ? ' derrotada' : ' derrotado'), { tipo: 'chefe', chefe: c });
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
  // brilho girando nas duas mais raras
  if (feita && (valor === 750 || valor === 1000)) {
    const a = Math.max(0, Math.sin(clock * 2 + valor)) ** 8;
    if (a > 0.05) {
      ctx.globalAlpha = a; ctx.fillStyle = valor === 750 ? '#E8FFF2' : '#F2E8FF';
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
function conqDesenhaChefe(x, y, s, c, feita) {
  const hx = x + (0.498 - 0.5) * s, hy = y + (0.527 - 0.5) * s, hr = s * 0.325;   // buraco da moldura
  ctx.save();
  ctx.beginPath(); ctx.arc(hx, hy, hr, 0, Math.PI * 2); ctx.clip();
  if (feita && okc(c.im)) {
    ctx.fillStyle = '#2c3a44'; ctx.fillRect(hx - hr, hy - hr, hr * 2, hr * 2);
    const iw = c.im.naturalWidth, ih = c.im.naturalHeight;
    const rr = c.r * iw;                      // raio do recorte, em pixels da imagem
    const k = hr / rr;
    ctx.drawImage(c.im, hx - c.cx * iw * k, hy - c.cy * ih * k, iw * k, ih * k);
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
function conqDesenhaTela() {
  const P = drawPanel('Conquistas');
  const cx = P.x + P.w / 2;
  uiTxt(conqQuantas() + ' / ' + conqTotal(), cx, P.y + P.h * 0.215, P.w * 0.055, '#6a4220', '#F4E6BC', FONTE_NUM, 3);

  // pontos: 3 em cima, 2 embaixo
  uiTxt('Façanhas no Mar', cx, P.y + P.h * 0.275, P.w * 0.052, '#4a2a10', '#F4E6BC', FONTE_TXT, 3);
  const ms = Math.min(P.w * 0.24, P.h * 0.15);
  const lin = [CONQ_PONTOS.slice(0, 3), CONQ_PONTOS.slice(3)];
  lin.forEach((linha, li) => {
    const yy = P.y + P.h * (0.385 + li * 0.13);   // mais espaço entre o título e as medalhas
    linha.forEach((p, i) => {
      const xx = cx + (i - (linha.length - 1) / 2) * ms * 0.95;
      conqDesenhaMedalha(xx, yy, ms, p, conqTem('pts' + p));
    });
  });

  // livro dos chefes (fechado): tocar abre o livro
  uiTxt('Livro dos Chefes', cx, P.y + P.h * 0.625, P.w * 0.052, '#4a2a10', '#F4E6BC', FONTE_TXT, 3);
  const L = conqLivroFechadoRect(P);
  conqDesenhaLivroFechado(L);
  let derrotados = 0;
  for (const c of CONQ_CHEFES) if (conqTem('chefe-' + c.id)) derrotados++;
  uiTxt(derrotados + ' / ' + CONQ_CHEFES.length + ' chefes', cx, L.y + L.h + 18, P.w * 0.045, '#6a4220', '#F4E6BC', FONTE_NUM, 3);

}

// ---------- aviso "Conquista desbloqueada!" (no topo, durante o jogo) ----------
const CONQ_AVISO_T = 2.8;
function conqUpdate(dt) {
  if (!conqAvisos.length) return;
  const a = conqAvisos[0];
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
let livroVira = null;          // animação de virar: { de, para, t }
const LIVRO_VIRA_T = 0.5;

// livro fechado na tela de conquistas
function conqLivroFechadoRect(P) {
  const h = P.h * 0.15, w = h * 0.78;
  return { x: P.x + P.w / 2 - w / 2, y: P.y + P.h * 0.66, w: w, h: h };
}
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
function conqTocouLivroFechado(x, y) {
  const L = conqLivroFechadoRect(panelRect());
  return x > L.x - 20 && x < L.x + L.w + 20 && y > L.y - 30 && y < L.y + L.h + 30;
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
  const t = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  let out = '';
  for (const [v, l] of t) while (n >= v) { out += l; n -= v; }
  return out;
}

// quebra o texto em linhas que cabem na largura
function livroLinhas(texto, maxW) {
  const out = []; let linha = '';
  for (const p of trPalavras(tr(texto))) {          // traduz antes de quebrar (idioma.js)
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
  const c = CONQ_CHEFES[i], feita = conqTem('chefe-' + c.id), R = G.esq;
  livroFundo(c, feita, G, R);
  const s = Math.min(R.w * 0.88, R.h * 0.5);
  conqDesenhaChefe(R.x + R.w / 2, R.y + R.h * 0.4, s, c, feita);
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
  const c = CONQ_CHEFES[i], feita = conqTem('chefe-' + c.id), R = G.dir;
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

// desenha uma página virando (anchorada na lombada; k = 1 aberta, 0 de lado)
function livroPaginaVirando(fn, i, G, k) {
  ctx.save();
  ctx.translate(G.gx, 0); ctx.scale(Math.max(0.001, k), 1); ctx.translate(-G.gx, 0);
  fn(i, G);
  ctx.fillStyle = 'rgba(20,10,4,' + (0.45 * (1 - k)) + ')';   // escurece enquanto vira
  const R = fn === livroPaginaEsq ? G.esq : G.dir;
  ctx.fillRect(R.x, R.y, R.w, R.h);
  ctx.restore();
}

let livroUltimo = 0;
function conqDesenhaLivro() {
  const agora = performance.now() / 1000;
  const dt = Math.min(0.05, livroUltimo ? agora - livroUltimo : 0); livroUltimo = agora;
  ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fillRect(0, 0, W, H);
  const G = livroGeom(), B = G.B;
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
    const { de, para } = livroVira;
    if (para > de) {   // virando para frente
      livroPaginaEsq(de, G); livroPaginaDir(para, G);
      if (e < 0.5) livroPaginaVirando(livroPaginaDir, de, G, 1 - e * 2);
      else livroPaginaVirando(livroPaginaEsq, para, G, e * 2 - 1);
    } else {           // virando para trás
      livroPaginaEsq(para, G); livroPaginaDir(de, G);
      if (e < 0.5) livroPaginaVirando(livroPaginaEsq, de, G, 1 - e * 2);
      else livroPaginaVirando(livroPaginaDir, para, G, e * 2 - 1);
    }
    if (u >= 1) { livroPag = para; livroVira = null; }
  } else {
    livroPaginaEsq(livroPag, G); livroPaginaDir(livroPag, G);
  }
  // lombada
  ctx.fillStyle = 'rgba(20,10,4,0.6)'; ctx.fillRect(G.gx - 1.5, G.S.y, 3, G.S.h);

  // setas e fechar
  const alvo = livroVira ? livroVira.para : livroPag;
  for (const [b, dir, ativo] of [[G.prev, -1, alvo > 0], [G.next, 1, alvo < CONQ_CHEFES.length - 1]]) {
    ctx.save(); if (!ativo) ctx.globalAlpha = 0.35;
    uiRedondo(b.x, b.y, b.r);
    ctx.fillStyle = '#F6EBC8'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(b.x + dir * 9, b.y); ctx.lineTo(b.x - dir * 6, b.y - 9); ctx.lineTo(b.x - dir * 6, b.y + 9); ctx.closePath();
    ctx.stroke(); ctx.fill();
    ctx.restore();
  }
  uiTxt((alvo + 1) + ' / ' + CONQ_CHEFES.length, W / 2, G.prev.y + 1, 18, '#F6EBC8', '#2a1a10', FONTE_NUM, 4);
  uiBotaoFechar(G.close.x, G.close.y, G.close.r);
}

function livroVirar(dir) {
  if (livroVira) return;
  const para = livroPag + dir;
  if (para < 0 || para >= CONQ_CHEFES.length) return;
  livroVira = { de: livroPag, para: para, t: 0 };
  sfx('folha');
}

// toques no livro (chamado pelo menuTap do game.js). Devolve true se tratou o toque.
function livroTap(x, y) {
  const G = livroGeom();
  if (Math.hypot(x - G.close.x, y - G.close.y) < G.close.r + 12) { trocaTela('conquistas', 'fade'); sfx('toque'); return true; }
  if (Math.hypot(x - G.prev.x, y - G.prev.y) < G.prev.r + 12) { livroVirar(-1); return true; }
  if (Math.hypot(x - G.next.x, y - G.next.y) < G.next.r + 12) { livroVirar(1); return true; }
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
