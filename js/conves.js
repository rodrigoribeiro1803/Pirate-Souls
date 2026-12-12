// ======================================================
//  ENFEITES DO CONVÉS (carregue ANTES do game.js)
//  bandeira tremulando no mastro (canto direito),
//  rolo de corda no chão e o mascote no poste da borda (gaivota, ou o que você comprou
//  na sala dos Mascotes da taverna), que às vezes abre as asas / faz graça.
//  Tudo é desenhado dentro do drawShip(), então sobe e desce junto com o navio.
//  Carregue ANTES do taverna.js (o livro da sala dos Mascotes usa a lista MASCOTES).
// ======================================================

// ---------- Mascotes (só enfeite, não mudam o jogo) ----------
// Cada um precisa de assets/images/barco/<id>-1.png (parado) e <id>-2.png (fazendo graça),
// desenhados olhando para a DIREITA (o jogo espelha), com os pés embaixo do quadro.
// pe = [pose 1, pose 2]: onde ficam os pés no quadro (fração da largura), em cima do poste. som = efeito tocado quando faz graça.
// chao = [pose 1, pose 2]: quantos px (no quadro de 180 px de altura) há entre os pés e o fim da imagem
// (rabo pendurado, pulo...), para os pés pisarem certinho no poste.
// Sem as imagens, ele aparece como "Em breve" no livro e não dá para comprar.
const MASCOTES = {
    gaivota:  { nome: 'Gaivota',  preco: 0,   pe: [0.453, 0.42], chao: [3, 3], som: 'gaivota',
                texto: 'Chegou sozinha e nunca mais foi embora. Grita de susto junto com o capitão.' },
    rato:     { nome: 'Rato',     preco: 400, pe: [0.5, 0.48], chao: [13, 4],  esc: 0.85, som: 'rato',
                texto: 'Mora no porão, come o queijo do capitão e jura que não foi ele.' },
    papagaio: { nome: 'Papagaio', preco: 800, pe: [0.475, 0.464], chao: [0, 0], som: 'papagaio',
                texto: 'Fala mais que o capitão e repete todos os palavrões do navio.' },
    tucano:   { nome: 'Tucano',   preco: 1000, pe: [0.459, 0.455], chao: [0, 0], som: 'tucano',
                texto: 'Bico enorme, juízo pequeno. Usa o bico para abrir cocos e roubar o rum do capitão.' },
    macaco:   { nome: 'Macaco',   preco: 1300, pe: [0.512, 0.48], chao: [2, 0],  esc: 0.95, som: 'macaco',
                texto: 'Rouba bananas, moedas e de vez em quando o chapéu do capitão.' },
    arara:    { nome: 'Arara Azul', preco: 1600, pe: [0.486, 0.478], chao: [0, 0], som: 'arara',
                texto: 'Azul como o mar e barulhenta como uma tempestade. Grita mais alto que o capitão.' },
    coruja:   { nome: 'Coruja',   preco: 2000, pe: [0.534, 0.534], chao: [0, 0], som: 'coruja',
                texto: 'Velha e ranzinza. Dorme o dia inteiro e vigia o navio a noite toda.' },
    gato:     { nome: 'Gato Preto', preco: 2500, pe: [0.54, 0.48], chao: [9, 17], som: 'gato',
                texto: 'Dizem que dá azar. O capitão diz que azar é ficar sem ele para caçar os ratos.' },
    cachorro: { nome: 'Cachorro', preco: 2500, pe: [0.49, 0.49], chao: [8, 28], som: 'cachorro',
                texto: 'Fareja tesouro a léguas de distância. Pena que sempre cava no lugar errado.' }
};
const MASCOTE_IMG = {};
for (const id in MASCOTES) for (const f of [1, 2]) { const im = new Image(); im.src = 'assets/images/barco/' + id + '-' + f + '.png'; MASCOTE_IMG[id + '-' + f] = im; }
const mascoteOk = id => [1, 2].every(f => { const im = MASCOTE_IMG[id + '-' + f]; return im && im.complete && im.naturalWidth > 0; });
let mascoteEquip = 'gaivota';
try { mascoteEquip = localStorage.getItem('pirateMascote') || 'gaivota'; } catch (e) { }
if (!MASCOTES[mascoteEquip]) mascoteEquip = 'gaivota';
function mascoteEquipa(id) { mascoteEquip = id; try { localStorage.setItem('pirateMascote', id); } catch (e) { } }
function mascoteAtual() { return mascoteOk(mascoteEquip) ? mascoteEquip : 'gaivota'; }   // sem as imagens, volta para a gaivota

const CONVES_IMG = {};
for (const n of ['mastro', 'bandeira-1', 'bandeira-2', 'bandeira-3', 'corda']) {
    CONVES_IMG[n] = new Image(); CONVES_IMG[n].src = 'assets/images/barco/' + n + '.png';
}
const convOk = n => { const im = CONVES_IMG[n]; return im && im.complete && im.naturalWidth > 0; };

// ---------- Ajustes ----------
const BANDEIRA_H = 112;        // altura do quadro da bandeira na tela (px)
const BANDEIRA_FPS = 7;        // velocidade do tremular
const CORDA_H = 34;            // altura do rolo de corda
const GAIVOTA_H = 60;          // altura do quadro do mascote (gaivota e os outros)
const GAIVOTA_POSTE = 0.665;   // onde fica o poste da borda no desenho do convés (0 = esquerda, 1 = direita)

let gaivotaAsas = 0, gaivotaProx = 4;   // tempo de asas abertas / tempo até abrir de novo
let gaivotaUltimo = null;

// mastro com a bandeira, encostado na beirada direita (atrás do baú)
function convesBandeira(m) {
    if (!convOk('mastro') || !convOk('bandeira-1')) return null;
    const fr = CONVES_IMG['bandeira-1'], k = BANDEIRA_H / fr.naturalHeight;
    const mast = CONVES_IMG['mastro'], mh = mast.naturalHeight * k, mw = mast.naturalWidth * k;
    const base = m.deckY + 4, topo = base - mh;
    const px = W - 8;                                      // onde o mastro encosta (lado direito)
    ctx.save();
    ctx.translate(px, topo); ctx.scale(-1, 1);             // espelhado: o pano voa para a esquerda
    ctx.drawImage(mast, 0, 0, mw, mh);
    const seq = [1, 2, 3, 2], n = seq[Math.floor(clock * BANDEIRA_FPS) % seq.length];
    const im = CONVES_IMG['bandeira-' + n];
    ctx.drawImage(im, 0, 0, im.naturalWidth * k, BANDEIRA_H);
    ctx.restore();
    return { x: px - mw * 0.5, topo: topo, baseBandeira: topo + BANDEIRA_H * 0.92 };
}

function convesCorda(m) {
    if (!convOk('corda')) return;
    const im = CONVES_IMG['corda'], h = CORDA_H, w = h * im.naturalWidth / im.naturalHeight;
    const c = cannonRect(), x = c ? Math.max(w * 0.55, c.x + 10) : W * 0.1;   // atrás do canhão, do lado esquerdo
    ctx.drawImage(im, x - w, m.deckY + 6 - h, w, h);
}

// mascote no poste da borda; de vez em quando faz graça (e leva susto quando o capitão leva dano)
function convesGaivota(m) {
    const id = mascoteAtual(), M = MASCOTES[id];
    if (!mascoteOk(id) || !m.deck) return;
    const dt = gaivotaUltimo === null ? 0 : Math.min(0.1, Math.max(0, clock - gaivotaUltimo)); gaivotaUltimo = clock;
    gaivotaAsas = Math.max(0, gaivotaAsas - dt);
    gaivotaProx -= dt;
    const gaivotaGrita = () => { if (state === 'play' && !paused) sfx(M.som); };   // (assets/audio/sfx/<som>.mp3)
    if (gaivotaProx <= 0) { gaivotaAsas = 0.7; gaivotaProx = 5 + Math.random() * 6; if (Math.random() < 0.5) gaivotaGrita(); }   // grita em metade das vezes (para não cansar)
    if (capPose === 'dano' && capT > 0.5 && gaivotaAsas <= 0) { gaivotaAsas = 0.6; gaivotaGrita(); }   // susto junto com o capitão
    const pose = gaivotaAsas > 0 ? 2 : 1, im = MASCOTE_IMG[id + '-' + pose];
    const h = GAIVOTA_H * (M.esc || 1), w = h * im.naturalWidth / im.naturalHeight;   // esc: tamanho do bicho (1 = gaivota)
    const px = W / 2 - m.w / 2 + m.w * GAIVOTA_POSTE, py = m.top + 7;   // topo do poste (as patas encostam na tampa)
    const resp = gaivotaAsas > 0 ? 1 : 1 + Math.sin(clock * 2.6) * 0.015;
    ctx.save(); ctx.translate(px, py); ctx.scale(-1, resp);              // olhando para a esquerda (para o capitão)
    const chao = M.chao ? M.chao[pose - 1] * h / im.naturalHeight : 0;   // desce o que sobra embaixo dos pés
    const pe = Array.isArray(M.pe) ? M.pe[pose - 1] : M.pe;
    ctx.drawImage(im, -w * pe, -h + chao, w, h);
    ctx.restore();
}

// chamado pelo drawShip() do game.js, logo depois de desenhar o convés
function drawConves(m) {
    convesBandeira(m);
    convesCorda(m);
    convesGaivota(m);
}
