// ======================================================
//  ENFEITES DO CONVÉS (carregue ANTES do game.js)
//  navio escolhido (NAVIOS: convés, mastro e bandeira), bandeira tremulando no mastro (canto direito),
//  rolo de corda no chão e o mascote no chão, entre o capitão e o baú (gaivota, ou o que você comprou
//  na sala dos Mascotes da taverna), que às vezes abre as asas / faz graça.
//  Tudo é desenhado dentro do drawShip(), então sobe e desce junto com o navio.
//  Carregue ANTES do taverna.js (o livro da sala dos Mascotes usa a lista MASCOTES).
// ======================================================

// ---------- Mascotes (só enfeite, não mudam o jogo) ----------
// Cada um precisa de assets/images/barco/<id>-1.png (parado) e <id>-2.png (fazendo graça),
// desenhados olhando para a DIREITA (o jogo espelha), com os pés embaixo do quadro.
// pe = [pose 1, pose 2]: onde ficam os pés no quadro (fração da largura), no chão. som = efeito tocado quando faz graça.
// chao = [pose 1, pose 2]: quantos px (no quadro de 180 px de altura) há entre os pés e o fim da imagem
// (rabo pendurado, pulo...), para os pés pisarem certinho no chão.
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

// ---------- Navios (só visuais: trocam convés, mastro e bandeira) ----------
// O baú, o canhão e o mascote continuam iguais em todos.
// Cada navio novo fica em assets/images/barco/navios/<id>/ com:
//   barco-conves.png (1600×319), mastro.png, bandeira-1/2/3.png (248×200)
//   e, opcional, garrafa.png (o navio na garrafa do livro; sem ela o livro mostra uma miniatura do convés).
// Sem as imagens, o navio aparece como "Em breve" no livro e não dá para comprar.
const NAVIOS = {
    classico: { nome: 'Navio Clássico', preco: 0, pasta: 'barco/',
                texto: 'O velho navio de sempre. Range, balança, faz água nos dias de chuva... mas nunca afundou.' },
    jangada:  { nome: 'Jangada do Náufrago', preco: 800,
                texto: 'Troncos, cordas e muita fé. A bandeira é a camisa do último náufrago que subiu nela.' },
    escuna:   { nome: 'Escuna Tropical', preco: 1500,
                texto: 'Leve como uma folha de coqueiro e cheirando a flor. Os inimigos até esquecem que é um navio pirata.' },
    coral:    { nome: 'Navio de Coral', preco: 2000,
                texto: 'Presente de uma sereia arrependida. Cresce um coral novo a cada viagem e as conchas cantam baixinho.' },
    galeao:   { nome: 'Galeão Real', preco: 2500,
                texto: 'Roubado da marinha do rei, com ouro em cada canto. O rei ainda está procurando.' },
    junco:    { nome: 'Junco do Dragão', preco: 3200,
                texto: 'Veio do outro lado do mundo, com lanternas acesas e um dragão de ouro na bandeira. Dá sorte, dizem.' },
    nordico:  { nome: 'Drakkar Nórdico', preco: 3600,
                texto: 'Escudos na amurada e uma cabeça de dragão na proa. Os remadores sumiram, mas o grito de guerra ficou.' },
    fantasma: { nome: 'Navio Fantasma', preco: 4000,
                texto: 'Ninguém sabe quem era o dono. À noite, dá para ouvir os passos de alguém no convés vazio.' },
    congelado: { nome: 'Navio Congelado', preco: 5000,
                texto: 'Passou cem anos preso no gelo e voltou a navegar. O convés ainda escorrega e o rum vem gelado.' },
    tesouro:  { nome: 'Navio do Tesouro Amaldiçoado', preco: 6000,
                texto: 'Coberto de ouro do casco à bandeira. Dizem que quem navega nele nunca mais quer descer.' },
    robo:     { nome: 'Navio Robô', preco: 7000,
                texto: 'Movido a engrenagens, vapor e parafusos. Faz bip-bop, solta fumaça e ninguém sabe quem construiu.' },
    vulcao:   { nome: 'Navio Vulcânico', preco: 8000,
                texto: 'Feito de pedra de vulcão, com lava correndo nas frestas. O mar ferve onde ele passa, e o capitão nunca passa frio.' }
};
const NAVIO_PECAS = ['barco-conves', 'mastro', 'bandeira-1', 'bandeira-2', 'bandeira-3'];
const NAVIO_IMG = {};
for (const id in NAVIOS) {
    const pasta = 'assets/images/' + (NAVIOS[id].pasta || 'barco/navios/' + id + '/');
    for (const n of NAVIO_PECAS.concat(id === 'classico' ? [] : ['garrafa'])) {
        const im = new Image(); im.src = pasta + n + '.png'; NAVIO_IMG[id + ':' + n] = im;
    }
}
const navioImgOk = (id, n) => { const im = NAVIO_IMG[id + ':' + n]; return !!im && im.complete && im.naturalWidth > 0; };
const navioOk = id => NAVIO_PECAS.every(n => navioImgOk(id, n));
let navioEquip = 'classico';
try { navioEquip = localStorage.getItem('pirateNavio') || 'classico'; } catch (e) { }
if (!NAVIOS[navioEquip]) navioEquip = 'classico';
function navioEquipa(id) { navioEquip = id; try { localStorage.setItem('pirateNavio', id); } catch (e) { } }
function navioAtual() { return navioEquip !== 'classico' && navioOk(navioEquip) ? navioEquip : 'classico'; }   // sem as imagens, volta para o clássico
function navioImg(n) { return NAVIO_IMG[navioAtual() + ':' + n]; }   // peça do navio equipado (barco-conves, mastro, bandeira-1...)

// ---------- Capitães (só visuais: trocam o capitão do convés e o retrato do livro) ----------
// Cada capitão novo fica em assets/images/capitao/<id>/ com:
//   os 11 quadros capitao-parado-1, capitao-comemorando-1..3, capitao-dano-1..3, capitao-canhao-1..4
//   (418×277, mesmo enquadramento do clássico), retrato.png (o do livro). O boneco da Bruxa é o coringa, igual para todos.
// Sem os quadros, o capitão aparece como "Em breve" no livro e não dá para comprar.
const CAPITAES = {
    classico:   { nome: 'Capitão Jasper', preco: 0, pasta: 'capitao/', retrato: 'capitao/retrato.png',
                  texto: 'O capitão de sempre: chapéu torto, sorriso maroto e um pavio mais curto que o do canhão.' },
    mare:       { nome: 'Capitã Talia', preco: 1000,
                  texto: 'Nasceu numa ilha, aprendeu a nadar antes de andar e conversa com as ondas. Elas respondem.' },
    cozinheiro: { nome: 'Capitão Pasquale', preco: 1500,
                  texto: 'Cozinheiro de bordo promovido a capitão. Nunca perde uma batalha nem a hora do almoço.' },
    monoculo:   { nome: 'Capitão Leopold', preco: 2000,
                  texto: 'Nobre, perfumado e cheio de pose. Pede licença antes de saquear e agradece depois.' },
    ruiva:      { nome: 'Capitã Morgana', preco: 2500,
                  texto: 'Casaco escarlate e pontaria certeira. Os sete mares já aprenderam a não discutir com ela.' },
    tempestade: { nome: 'Capitã Selene', preco: 3200,
                  texto: 'Onde ela navega, o céu escurece e os trovões batem continência.' },
    barbaferro: { nome: 'Capitão Oswald', preco: 4000,
                  texto: 'Velho, rabugento e duro na queda. Tem uma perna de pau, uma luva de ferro e mil histórias.' },
    urso:       { nome: 'Capitão Baltazar', preco: 5000,
                  texto: 'Grande feito um armário e forte feito um mastro. Abre barris com uma mão só e abraça com as duas.' }
};
const BONECO_CORINGA = 'assets/images/chefes/bruxa/boneco.png';   // boneco vodu da Bruxa: um só, igual para todos os capitães
const CAP_QUADROS = { parado: 1, comemorando: 3, dano: 3, canhao: 4 };   // poses e quantos quadros cada uma tem
const CAP_IMG = {};          // CAP_IMG[id] = { parado1: Image, comemorando1: Image, ..., retrato: Image, boneco: Image }
for (const id in CAPITAES) {
    const c = CAPITAES[id], pasta = 'assets/images/' + (c.pasta || 'capitao/' + id + '/'), q = CAP_IMG[id] = {};
    for (const p in CAP_QUADROS) for (let i = 1; i <= CAP_QUADROS[p]; i++) {
        const im = new Image(); im.src = pasta + 'capitao-' + p + '-' + i + '.png'; q[p + i] = im;
    }
    for (const n of ['retrato', 'boneco']) { const im = new Image(); im.src = c[n] ? 'assets/images/' + c[n] : n === 'boneco' ? BONECO_CORINGA : pasta + n + '.png'; q[n] = im; }
}
const capImgOk = im => !!im && im.complete && im.naturalWidth > 0;
const capitaoOk = id => Object.keys(CAP_IMG[id]).every(k => k === 'retrato' || k === 'boneco' || capImgOk(CAP_IMG[id][k]));   // os 11 quadros
let capitaoEquip = 'classico';
try { capitaoEquip = localStorage.getItem('pirateCapitao') || 'classico'; } catch (e) { }
if (!CAPITAES[capitaoEquip]) capitaoEquip = 'classico';
function capitaoEquipa(id) { capitaoEquip = id; try { localStorage.setItem('pirateCapitao', id); } catch (e) { } }
function capitaoAtual() { return capitaoEquip !== 'classico' && capitaoOk(capitaoEquip) ? capitaoEquip : 'classico'; }   // sem as imagens, volta para o clássico

// figura do navio no livro da taverna: a garrafa, ou uma miniatura (convés + mastro com a bandeira)
function navioMiniatura(id, cx, cy, r) {
    if (navioImgOk(id, 'garrafa')) {
        const im = NAVIO_IMG[id + ':garrafa'], caixa = r * 2.1, ar = im.naturalWidth / im.naturalHeight;
        const w = ar >= 1 ? caixa : caixa * ar, h = ar >= 1 ? caixa / ar : caixa;
        ctx.drawImage(im, cx - w / 2, cy - h / 2, w, h); return;
    }
    const dk = NAVIO_IMG[id + ':barco-conves'], ms = NAVIO_IMG[id + ':mastro'], bd = NAVIO_IMG[id + ':bandeira-1'];
    const corte = 0.42, sw = dk.naturalWidth * corte, sh = dk.naturalHeight;   // um pedaço do meio do convés
    const w = r * 2.3, h = w * sh / sw, base = cy + r * 0.95;
    ctx.save();
    ctx.drawImage(dk, (dk.naturalWidth - sw) / 2, 0, sw, sh, cx - w / 2, base - h, w, h);
    const k = h * 0.9 / bd.naturalHeight, mh = ms.naturalHeight * 0.62, px = cx + w * 0.18, topo = base - h * 0.62 - mh * k;
    ctx.translate(px, topo); ctx.scale(-1, 1);
    ctx.drawImage(ms, 0, 0, ms.naturalWidth, mh, 0, 0, ms.naturalWidth * k, mh * k);   // só a parte de cima do mastro
    ctx.drawImage(bd, 0, 0, bd.naturalWidth * k, bd.naturalHeight * k);
    ctx.restore();
}

const CONVES_IMG = {};
for (const n of ['corda']) {
    CONVES_IMG[n] = new Image(); CONVES_IMG[n].src = 'assets/images/barco/' + n + '.png';
}
const convOk = n => { const im = CONVES_IMG[n]; return im && im.complete && im.naturalWidth > 0; };

// ---------- Ajustes ----------
const BANDEIRA_H = 112;        // altura do quadro da bandeira na tela (px)
const BANDEIRA_FPS = 7;        // velocidade do tremular
const CORDA_H = 34;            // altura do rolo de corda
const PET_VAO = { x: 0, y: -5, cap: 40, bau: 38 };   // mascote: x (+ direita, - esquerda) e y (+ desce, - sobe) em px. Ele fica no meio do vão entre o capitão e o baú (cap/bau = folga de cada lado)
const GAIVOTA_H = 60;          // altura do quadro do mascote (gaivota e os outros)

let gaivotaAsas = 0, gaivotaProx = 4;   // tempo de asas abertas / tempo até abrir de novo
let gaivotaUltimo = null;

// mastro com a bandeira, encostado na beirada direita (atrás do baú)
function convesBandeira(m) {
    const nv = navioAtual();
    if (!navioImgOk(nv, 'mastro') || !navioImgOk(nv, 'bandeira-1')) return null;
    const fr = navioImg('bandeira-1'), k = BANDEIRA_H / fr.naturalHeight;
    const mast = navioImg('mastro'), mh = mast.naturalHeight * k, mw = mast.naturalWidth * k;
    const base = m.deckY + 4, topo = base - mh;
    const px = W - 8;                                      // onde o mastro encosta (lado direito)
    ctx.save();
    ctx.translate(px, topo); ctx.scale(-1, 1);             // espelhado: o pano voa para a esquerda
    ctx.drawImage(mast, 0, 0, mw, mh);
    const seq = [1, 2, 3, 2], n = seq[Math.floor(clock * BANDEIRA_FPS) % seq.length];
    const im = navioImg('bandeira-' + n);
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

// mascote no chão, entre o capitão e o baú; de vez em quando faz graça (e leva susto quando o capitão leva dano)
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
    const cp = chestPos(), px = (CAP_X() + PET_VAO.cap + cp.x - PET_VAO.bau) / 2 + PET_VAO.x, py = cp.base + PET_VAO.y;   // no chão do convés, no vão entre o capitão e o baú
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
}
