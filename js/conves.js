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
                texto: 'Seguiu o navio desde o primeiro porto e nunca mais partiu. É sempre a primeira a avistar terra.' },
    rato:     { nome: 'Rato',     preco: 400, pe: [0.5, 0.48], chao: [13, 4],  esc: 0.85, som: 'rato',
                texto: 'Sobreviveu a três naufrágios escondido no porão. Sempre sabe quando o casco está prestes a ceder.' },
    papagaio: { nome: 'Papagaio', preco: 800, pe: [0.475, 0.464], chao: [0, 0], som: 'papagaio',
                texto: 'Pertenceu a um capitão que desapareceu no mar. Ainda repete as últimas ordens que ele deu.' },
    tucano:   { nome: 'Tucano',   preco: 1000, pe: [0.459, 0.455], chao: [0, 0], som: 'tucano',
                texto: 'Veio das florestas das ilhas do sul. Seu grito ecoa entre as velas como um aviso.' },
    macaco:   { nome: 'Macaco',   preco: 1300, pe: [0.512, 0.48], chao: [2, 0],  esc: 0.95, som: 'macaco',
                texto: 'Subiu ao mastro num porto distante e decidiu ficar. Nenhum marinheiro é tão ágil nas cordas.' },
    arara:    { nome: 'Arara Azul', preco: 1600, pe: [0.486, 0.478], chao: [0, 0], som: 'arara',
                texto: 'Azul como o mar aberto. Voa à frente do navio e volta quando sente a tempestade chegando.' },
    coruja:   { nome: 'Coruja',   preco: 2000, pe: [0.534, 0.534], chao: [0, 0], som: 'coruja',
                texto: 'Velha e silenciosa. Vigia o convés a noite inteira enquanto o resto do navio dorme.' },
    gato:     { nome: 'Gato Preto', preco: 2500, pe: [0.54, 0.48], chao: [9, 17], som: 'gato',
                texto: 'Os marinheiros dizem que traz azar. Mesmo assim, nenhum rato se aproxima do porão enquanto ele estiver a bordo.' },
    cachorro: { nome: 'Cachorro', preco: 2500, pe: [0.49, 0.49], chao: [8, 28], som: 'cachorro',
                texto: 'Fiel até o fim. Fareja terra firme e tesouro enterrado a léguas de distância.' }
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
//   barco-conves.png (1600×319), mastro.png, bandeira-1.png (248×200, com o mastro na ponta esquerda)
//   e, opcional, garrafa.png (o navio na garrafa do livro; sem ela o livro mostra uma miniatura do convés).
// Sem as imagens, o navio aparece como "Em breve" no livro e não dá para comprar.
// NAVIOS POR CAPÍTULO (regra dele, 02-01-2027): cada capítulo tem 1 navio grátis (preco: 0) e 5 à venda, e eles só navegam na história daquele capítulo;
// no Infinito e no Difícil vale qualquer um. capitulo = de qual capítulo é (sem o campo: 1). ilha = chefe que precisa cair para liberar a COMPRA.
// Enquanto um capítulo não tem navio grátis, o clássico navega nele.
const NAVIOS = {
    classico: { nome: 'Navio Clássico', preco: 0, pasta: 'barco/',
                texto: 'O velho navio de Jasper. Range a cada onda e carrega as marcas de muitas tempestades, mas nunca afundou.' },
    jangada:  { nome: 'Jangada do Náufrago', preco: 800,
                texto: 'Troncos amarrados com as cordas de um naufrágio. Frágil, mas já levou mais de um sobrevivente de volta para casa.' },
    escuna:   { nome: 'Escuna Tropical', preco: 1500,
                texto: 'Leve e rápida, feita com a madeira das ilhas do sul. Corta as ondas antes que o inimigo perceba sua chegada.' },
    galeao:   { nome: 'Galeão Real', preco: 2500,
                texto: 'Tomado da frota do rei numa noite de tempestade. Até hoje a coroa oferece ouro por quem o comanda.' },
    fantasma: { nome: 'Navio Fantasma', preco: 4000,
                texto: 'Ninguém sabe quem era o dono. À noite, ainda se ouvem passos no convés vazio.' },
    tesouro:  { nome: 'Navio do Tesouro Amaldiçoado', preco: 6000,
                texto: 'Coberto de ouro roubado do casco à bandeira. Todos os que o comandaram desapareceram no mar.' },
    // Capítulo 2
    trirreme: { nome: 'Trirreme Grega', preco: 0, capitulo: 2,   // o grátis do capítulo (arte de 02-01-2027)
                texto: 'Navio de guerra dos antigos gregos, com esporão de bronze e remos em fila. O olho na proa vigia os perigos do mar.' },
    morgana:  { nome: 'Navio da Morgana', preco: 3000, capitulo: 2, ilha: 'medusa',   // arte de 02-01-2027
                texto: 'Casco escuro com frisos de ouro e uma rosa dourada na vela vermelha. De longe, todo o mar sabe de quem ele é.' },
    vulcao:   { nome: 'Navio Vulcânico', preco: 8000, capitulo: 2, ilha: 'ciclope',
                texto: 'Forjado na bigorna do Ciclope, com lava correndo pelas frestas. O mar ferve por onde ele passa.' },
    olimpo:   { nome: 'Navio do Olimpo', preco: 5000, capitulo: 2, ilha: 'zeus',   // arte de 02-01-2027
                texto: 'Madeira branca, ouro e o raio de Zeus na vela. Quando as nuvens se fecham, ele navega como se a tempestade fosse sua.' },
    submundo: { nome: 'Barca do Submundo', preco: 6000, capitulo: 2, ilha: 'hades',   // arte de 02-01-2027
                texto: 'Madeira negra, prata e duas lanternas que nunca se apagam. Foi feita para atravessar as águas onde ninguém mais navega.' },
    coral:    { nome: 'Navio de Coral', preco: 2000, capitulo: 2, ilha: 'afrodite',   // voltou em 02-01-2027 (pedido dele) como o navio da Afrodite
                texto: 'Erguido do fundo do mar por mãos que ninguém viu. A cada viagem, um novo coral cresce em seu casco.' },
    // Capítulo 4 (guardados: só aparecem na loja quando o capítulo existir, ou para quem já tem).
    // O Drakkar vira o grátis do capítulo: trocar o preço para 0 e devolver 3600 a quem comprou (combinado com ele em 02-01-2027)
    nordico:  { nome: 'Drakkar Nórdico', preco: 3600, capitulo: 4,
                texto: 'Escudos na amurada e uma cabeça de dragão na proa. Os guerreiros que o remavam nunca voltaram para casa.' },
    congelado: { nome: 'Navio Congelado', preco: 5000, capitulo: 4,
                texto: 'Passou cem anos preso no gelo do norte. Quando o gelo se partiu, voltou a navegar sozinho.' }
};
// saíram do Estaleiro em 2026-12-22 (não combinam com o tema pirata; as artes seguem em barco/navios/): quem tinha recebe o ouro de volta (game.js)
const NAVIOS_RETIRADOS = { robo: 7000, junco: 3200 };   // junco: 02-01-2027, nenhum capítulo é no Oriente
const NAVIO_PECAS = ['barco-conves', 'mastro', 'bandeira-1'];   // (bandeira-2 e -3 saíram de uso: o pano ondula por código, a partir da bandeira-1)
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
// navioEquip = o do Infinito e do Difícil (o último escolhido); navioCap = { capítulo: navio } na história
const navioCapDe = id => NAVIOS[id].capitulo || 1;
const navioGratis = c => Object.keys(NAVIOS).find(id => !NAVIOS[id].preco && navioCapDe(id) === c) || 'classico';
let navioCap = null;
try { navioCap = JSON.parse(localStorage.getItem('pirateNavioCap') || 'null'); } catch (e) { }
if (!navioCap || typeof navioCap !== 'object') navioCap = { [navioCapDe(navioEquip)]: navioEquip };   // quem já jogava: o navio dele vale no capítulo dele
function navioEquipa(id) {
    navioEquip = id;
    if (id === 'classico') for (const c in navioCap) if (navioGratis(+c) === 'classico') delete navioCap[c];   // capítulo ainda sem navio grátis: o clássico volta nele também
    navioCap[navioCapDe(id)] = id;
    try { localStorage.setItem('pirateNavio', id); localStorage.setItem('pirateNavioCap', JSON.stringify(navioCap)); } catch (e) { }
}
const navioEmUso = id => navioEquip === id && navioDoCap(navioCapDe(id)) === id;
function navioDoCap(c) { const id = navioCap[c]; return id && NAVIOS[id] && navioCapDe(id) === c ? id : navioGratis(c); }
function navioAtual() {
    const id = typeof modoJogo !== 'undefined' && modoJogo === 'historia' ? navioDoCap(ilhaCap(ilhaAtual) + 1) : navioEquip;
    return id !== 'classico' && navioOk(id) ? id : 'classico';
}   // sem as imagens, volta para o clássico
function navioImg(n) { return NAVIO_IMG[navioAtual() + ':' + n]; }   // peça do navio equipado (barco-conves, mastro, bandeira-1...)

// ---------- Roupas do Jasper (só visuais: trocam a roupa do capitão no convés e o retrato do livro) ----------
// 16-12 (pedido dele): o jogo tem um personagem só, o Jasper. Os capitães da loja viraram roupas dele.
// (o nome CAPITAES e a aba 'capitaes' continuam no código para não mexer no resto; na tela aparece "Roupas")
// Cada roupa nova fica em assets/images/capitao/roupas/<id>/ com:
//   os 11 quadros capitao-parado-1, capitao-comemorando-1..3, capitao-dano-1..3, capitao-canhao-1..4
//   (418×277, mesmo enquadramento do clássico), retrato.png (o do livro). O boneco da Bruxa é o coringa, igual para todas.
// Sem os quadros, a roupa aparece como "Em breve" no livro e não dá para comprar.
// capitulo e ilha funcionam como nos navios, mas só para aparecer e liberar a compra: a roupa comprada serve em qualquer capítulo. Meta dele: 5 por capítulo.
const CAPITAES = {   // coleção de 7 roupas criada por ele (16-12); preços provisórios, raro = caro
    classico:   { nome: 'Pirata Clássico', preco: 0, pasta: 'capitao/', retrato: 'capitao/retrato.png',
                  texto: 'A roupa com que Jasper deixou o porto. Gasta pelo sal e pelo vento, mas sempre pronta para a próxima viagem.' },
    explorador: { nome: 'Explorador', preco: 1000,
                  texto: 'Feita para quem segue os mapas até onde eles terminam. Lenço, luneta e uma bolsa para cada descoberta.' },
    almirante:  { nome: 'Almirante', preco: 1500,
                  texto: 'Azul-marinho e dourado, o uniforme de quem comanda frotas inteiras. Impõe respeito em qualquer porto.' },
    fantasma:   { nome: 'Pirata Fantasma', preco: 2500,
                  texto: 'Tecida com a névoa dos navios perdidos. Quem a veste carrega o brilho frio de outro mundo.' },
    esqueleto:  { nome: 'Esqueleto Amaldiçoado', preco: 3200,
                  texto: 'Ossos e caveiras costurados num casaco amaldiçoado. Dizem que pertenceu a um capitão que desafiou a morte.' },
    corsario:   { nome: 'Corsário das Trevas', preco: 4000,
                  texto: 'Preto e vermelho, o traje dos corsários que atacavam sem bandeira. Quando ele surge no horizonte, o mar se cala.' },
    rei:        { nome: 'Rei dos Sete Mares', preco: 6000,
                  texto: 'Ouro, joias e uma coroa forjada com o tesouro de sete reinos. A roupa mais rara já vista nos sete mares.' },
    // Capítulo 2 (artes de 02-01-2027)
    labirinto:  { nome: 'Herói do Labirinto', preco: 2000, capitulo: 2, ilha: 'minotauro',
                  texto: 'Couro, bronze e um novelo de fio vermelho no cinto. Quem entra no labirinto com ele sempre encontra o caminho de volta.' },
    gladiador:  { nome: 'Gladiador', preco: 3000, capitulo: 2, ilha: 'ares',
                  texto: 'Aço, bronze e a crista dos campeões. Só veste esta armadura quem saiu de pé da arena do deus da guerra.' },
    olimpo:     { nome: 'Toga do Olimpo', preco: 3500, capitulo: 2, ilha: 'zeus',
                  texto: 'Pano cor de marfim, ouro e louros no chapéu. Traje de quem subiu ao Olimpo e enfrentou o raio de frente.' },
    submundo:   { nome: 'Manto do Submundo', preco: 4500, capitulo: 2, ilha: 'hades',
                  texto: 'Prata fosca e forro cor de vinho. O manto de quem desceu ao reino dos mortos e voltou para contar.' },
    mares:      { nome: 'Armadura das Marés', preco: 6000, capitulo: 2, ilha: 'poseidon',
                  texto: 'Bronze marcado pelo sal e coroa de coral. A armadura de quem enfrentou o senhor dos mares e ficou de pé.' }
};
// capitães antigos (até a v1.1.7): saíram do jogo sem devolver o ouro (decisão dele, 16-12). A compra é apagada da loja.
const CAPITAES_ANTIGOS = ['mare', 'cozinheiro', 'monoculo', 'ruiva', 'tempestade', 'barbaferro', 'urso'];
const BONECO_CORINGA = 'assets/images/chefes/bruxa/boneco.png';   // boneco vodu da Bruxa: um só, igual para todas as roupas
const CAP_QUADROS = { parado: 1, comemorando: 3, dano: 3, canhao: 4 };   // poses e quantos quadros cada uma tem
const CAP_IMG = {};          // CAP_IMG[id] = { parado1: Image, comemorando1: Image, ..., retrato: Image, boneco: Image }
for (const id in CAPITAES) {
    const c = CAPITAES[id], pasta = 'assets/images/' + (c.pasta || 'capitao/roupas/' + id + '/'), q = CAP_IMG[id] = {};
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

// silhueta de um item de capítulo que o jogador ainda não alcançou (pintada uma vez; sem ctx.filter, que o iPhone não tem)
const SILHUETAS = new Map();
function silhuetaDesenha(im, cx, cy, caixa) {
    if (!im || !im.complete || !im.naturalWidth) return;
    let c = SILHUETAS.get(im.src);
    if (!c) {
        c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight;
        const q = c.getContext('2d'); q.drawImage(im, 0, 0);
        q.globalCompositeOperation = 'source-atop'; q.globalAlpha = 0.9; q.fillStyle = '#3A2413'; q.fillRect(0, 0, c.width, c.height);
        SILHUETAS.set(im.src, c);
    }
    const ar = c.width / c.height, w = ar >= 1 ? caixa : caixa * ar, h = w / ar;
    ctx.drawImage(c, cx - w / 2, cy - h / 2, w, h);
}

// figura do navio no livro da taverna: a garrafa, ou uma miniatura (convés + mastro com a bandeira)
function navioMiniatura(id, cx, cy, r) {
    if (navioImgOk(id, 'garrafa')) {
        const im = NAVIO_IMG[id + ':garrafa'], caixa = r * 2.1, ar = im.naturalWidth / im.naturalHeight;
        const w = ar >= 1 ? caixa : caixa * ar, h = ar >= 1 ? caixa / ar : caixa;
        vidaPinta('garrafa-' + id, im, cx - w / 2, cy - h / 2, w, h, 3.8); return;   // o naviozinho balança na garrafa (vida.js)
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
// o vento na bandeira: a mesma arte (bandeira-1) ondula do mastro até as pontas, com sombra e luz nas dobras
const VENTO = { n: 20, ciclo: 1.15, preso: 50, onda: 175, alto: 11, esc: 1.5, folga: 16, luz: 0.24 };
//  n = quadros do ciclo; ciclo = segundos de cada volta; preso = até onde o pano fica parado (mastro e cordas, px da arte);
//  onda = distância entre duas dobras; alto = quanto a ponta sobe e desce; esc = nitidez; folga = espaço em cima e embaixo; luz = força das dobras
const CORDA_H = 34;            // altura do rolo de corda
const PET_VAO = { x: 0, y: -5, cap: 40, bau: 38 };   // mascote: x (+ direita, - esquerda) e y (+ desce, - sobe) em px. Ele fica no meio do vão entre o capitão e o baú (cap/bau = folga de cada lado)
const GAIVOTA_H = 60;          // altura do quadro do mascote (gaivota e os outros)

let gaivotaAsas = 0, gaivotaProx = 4;   // tempo de asas abertas / tempo até abrir de novo
let gaivotaUltimo = null;

// ---------- bandeira ao vento ----------
// os quadros são montados uma vez por navio, aos poucos (não engasga: um a cada 3 desenhos da tela), e depois só repetem
let ventoNavio = '', ventoQ = [], ventoVez = 0;
function ventoQuadro(im, i) {
    const V = VENTO, lw = im.naturalWidth, lh = im.naturalHeight, e = V.esc, fase = i / V.n * Math.PI * 2;
    const c = document.createElement('canvas'), q = c.getContext('2d');
    c.width = Math.ceil((lw + 8) * e); c.height = Math.ceil((lh + V.folga * 2) * e);
    q.scale(e, e); q.translate(0, V.folga); q.imageSmoothingQuality = 'high';
    q.drawImage(im, 0, 0, V.preso, lh, 0, 0, V.preso, lh);                       // mastro e cordas: parados
    const solta = x => Math.pow(Math.max(0, (x - V.preso) / (lw - V.preso)), 1.15);   // quanto mais longe do mastro, mais solto
    const sobe = (x, atraso) => { const a = x / V.onda * Math.PI * 2 - fase - atraso; return V.alto * solta(x) * (Math.sin(a) + 0.22 * Math.sin(2 * a + 1)); };
    const anda = x => -3.5 * solta(x) * (1 + Math.sin(x / V.onda * Math.PI * 2 - fase + 1.2));   // o pano encolhe um pouco quando dobra
    for (let x = V.preso; x < lw; x++) {
        const alto = sobe(x, 0), baixo = sobe(x, 0.7), x0 = x + anda(x), x1 = x + 1 + anda(x + 1);
        q.drawImage(im, x, 0, 1, lh, x0, alto, x1 - x0 + 0.7, lh + baixo - alto);
    }
    q.globalCompositeOperation = 'source-atop';                                    // dobras: sombra de um lado, luz do outro
    const g = q.createLinearGradient(V.preso, 0, lw, 0);
    for (let k = 0; k <= 16; k++) {
        const x = V.preso + (lw - V.preso) * k / 16, s = Math.cos(x / V.onda * Math.PI * 2 - fase - 0.35) * Math.min(1, solta(x) * 2.2);
        g.addColorStop(k / 16, s > 0 ? 'rgba(0,0,0,' + (V.luz * s).toFixed(3) + ')' : 'rgba(255,255,255,' + (-V.luz * 0.6 * s).toFixed(3) + ')');
    }
    q.fillStyle = g; q.fillRect(V.preso, -V.folga, lw + 8 - V.preso, lh + V.folga * 2);
    return c;
}
function ventoDesenha(nv, im, k) {
    if (ventoNavio !== nv) { ventoNavio = nv; ventoQ = []; }
    if (ventoQ.length < VENTO.n && ventoVez++ % 3 === 0) ventoQ.push(ventoQuadro(im, ventoQ.length));
    if (ventoQ.length < VENTO.n) { ctx.drawImage(im, 0, 0, im.naturalWidth * k, im.naturalHeight * k); return; }
    const c = ventoQ[Math.floor(clock / VENTO.ciclo * VENTO.n) % VENTO.n];
    ctx.drawImage(c, 0, -VENTO.folga * k, c.width / VENTO.esc * k, c.height / VENTO.esc * k);
}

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
    ventoDesenha(nv, fr, k);
    ctx.restore();
    return { x: px - mw * 0.5, topo: topo, baseBandeira: topo + BANDEIRA_H * 0.92 };
}

function convesCorda(m) {
    if (!convOk('corda')) return;
    const im = CONVES_IMG['corda'], h = CORDA_H, w = h * im.naturalWidth / im.naturalHeight;
    const c = cannonRect(), x = c ? Math.max(w * 0.55, c.x + 10) : W * 0.1;   // atrás do canhão, do lado esquerdo
    ctx.drawImage(im, x - w, m.deckY + 6 - h, w, h);
}

const mascoteX = () => { const s = terraSuave(); return ((W / 2 - CONVES_ESQ + PET_VAO.cap + chestPos().x - PET_VAO.bau) / 2 + PET_VAO.x) * (1 - s) + (CAP_X() + 122) * s; };   // em terra fica ao lado do Jasper
// mascote no chão, entre o capitão e o baú; de vez em quando faz graça (e leva susto quando o capitão leva dano)
function convesGaivota(m) {
    const id = mascoteAtual(), M = MASCOTES[id];
    if (!mascoteOk(id) || !m.deck) return;
    const dt = gaivotaUltimo === null ? 0 : Math.min(0.1, Math.max(0, clock - gaivotaUltimo)); gaivotaUltimo = clock;
    const P = mascoteVida(dt, M, id), im = MASCOTE_IMG[id + '-' + P.pose];   // pose, pulo e virada (navio-vivo.js)
    for (const f of [1, 2]) vivoLiga(MASCOTE_IMG[id + '-' + f], '../barco/' + id + '-' + f);   // a folha viva só baixa para o mascote escolhido
    const h = GAIVOTA_H * (M.esc || 1), w = h * im.naturalWidth / im.naturalHeight;   // esc: tamanho do bicho (1 = gaivota)
    const cp = chestPos(), px = mascoteX(), py = cp.base + PET_VAO.y;   // no chão do convés, no vão entre o capitão e o baú
    ctx.save(); ctx.translate(px + P.x, py + P.y); ctx.scale(-P.sx, P.sy);     // olhando para a esquerda (para o capitão)
    const chao = M.chao ? M.chao[P.pose - 1] * h / im.naturalHeight : 0;   // desce o que sobra embaixo dos pés
    const pe = Array.isArray(M.pe) ? M.pe[P.pose - 1] : M.pe;
    vivoPinta(im, -w * pe, -h + chao, w, h);
    ctx.restore();
}

// chamado pelo drawShip() do game.js, logo depois de desenhar o convés
function drawConves(m) {
    convesBandeira(m);
    convesCorda(m);
}
