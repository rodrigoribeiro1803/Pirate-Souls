const canvas = document.getElementById('game');
let ctx = desenhoCtx(canvas);   // (let: impacto.js troca por um instante para tirar a foto do chefe)
let W = 0, H = 0;

// Nitidez máxima do desenho. 2 = tela "retina" cheia; 1.5 desenha quase metade dos pixels de 2 e
// quase não se nota no celular (esse é o maior alívio para o celular não esquentar).
const NITIDEZ_MAX = 2;   // (1.5 deixava as animações lentas andando aos pulinhos; voltou para 2 em 15-12)
let nitidez = NITIDEZ_MAX;   // só desce (nitidezVigia) se o aparelho não estiver aguentando; volta ao máximo ao abrir o jogo de novo
function telaDpr() { return Math.min(nitidez, window.devicePixelRatio || 1); }
function resize() {
    const dpr = telaDpr();
    const M = telaMede();   // sempre em pé (tela.js)
    W = M.w;
    H = M.h;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    telaPoe(canvas, W, H);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener('resize', resize);
resize();

// ---------- Fontes piratas (assets/fonts) ----------
for (const [nome, arq] of [['Rye', 'rye'], ['New Rocker', 'new-rocker']]) {
    try {
        const ff = new FontFace(nome, 'url(assets/fonts/' + arq + '.woff2)');
        ff.load().then(f => document.fonts.add(f)).catch(() => {});
    } catch (e) {}
}

// ---------- Salvamento no aparelho ----------
function load(key) {
    try { return Number(localStorage.getItem(key)) || 0; } catch (e) { return 0; }
}
function save(key, v) {
    try { localStorage.setItem(key, v); } catch (e) { }
}

// ---------- Desenho de formas ----------
function rrect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
}

const coinImg = new Image();
coinImg.src = 'assets/images/interface/moeda.png';

function drawCoin(x, y, r) {
    if (coinImg.complete && coinImg.naturalWidth) {
        const h = r * 2.2;
        const w = h * (coinImg.naturalWidth / coinImg.naturalHeight);
        ctx.drawImage(coinImg, x - w / 2, y - h / 2, w, h);
        return;
    }
    ctx.fillStyle = '#E0B341';
    ctx.strokeStyle = '#3b2a1a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, r * 0.55, 0, Math.PI * 2);
    ctx.stroke();
}

// ---------- Estado do jogo ----------
const SYMBOLS = SYMBOL_NAMES;   // coracao, espiral, raio, onda, gancho (vem do simbolos.js)
const DECK_H = 110;
const COIN_TIME = 0.9;   // tempo da moeda até o baú
const SHIP_H = DECK_H + 20;   // altura do navio desenhado (reserva enquanto o convés carrega)
const CHEST_H = 74;      // altura da imagem do baú (as 2 poses têm o mesmo tamanho)

let state = 'menu';   // (a tela 'Toque para zarpar!' saiu em 15-12 a pedido dele: a tela de carregamento já faz a abertura; a música entra no 1º toque no menu)
let enemies = [], pops = [], ghosts = [], floaters = [], debris = [];
let coins = [], shownGold = 0, coinBump = 0;
let gold = 0, lives = 3, spawnIn = 1, over = false, overEm = 0;
let livesOuro = 0;   // corações dourados (bônus do Rum de Vida): são os primeiros a sair e não contam estrela
const FIM_ESPERA = 0.8;        // segundos depois do fim de jogo até os botões funcionarem
let shake = 0, jump = 0, clock = 0;
// impacto (2026-12-15): a tela toda treme (só o cenário, os botões ficam parados), pisca vermelho ao perder vida e o celular vibra
let tremor = 0, danoFlash = 0, vidasAntes = 3;
const TREMOR_PX = 24;          // deslocamento máximo = tremor x 24 px (tremor 0.25 = 6 px)
// vibração liga/desliga nos Ajustes (botão ao lado de Créditos), salvo em 'pirateVibra'
let vibraLigada = (() => { try { return localStorage.getItem('pirateVibra') !== '0'; } catch (e) { return true; } })();
function vibraTroca() { vibraLigada = !vibraLigada; try { localStorage.setItem('pirateVibra', vibraLigada ? '1' : '0'); } catch (e) { } if (vibraLigada) vibra(60); }
function vibra(ms) { if (!vibraLigada) return; try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { } }
const VIBRA_TR = {
    en: { 'Vibração': 'Vibration' }, es: { 'Vibração': 'Vibración' }, it: { 'Vibração': 'Vibrazione' },
    fr: { 'Vibração': 'Vibration' }, ja: { 'Vibração': '振動' }
};
for (const l in VIBRA_TR) if (typeof TRADUCOES !== 'undefined' && TRADUCOES[l]) Object.assign(TRADUCOES[l], VIBRA_TR[l]);
function impacto(forca, ms) { tremor = Math.max(tremor, forca); if (ms) vibra(ms); }
let score = 0, shownScore = 0, scoreBump = 0;   // pontos (o ouro é outra coisa: vai para o baú)
let best = load('pirateBestPts');
let bestInicio = best;          // recorde de antes desta partida (para o 'Novo recorde!')
let paused = false;
let ajIdiomaAberto = false, ajIdiomaT = 0;   // lista de idiomas aberta (e quando abriu, para a animação)
let pauseAjustes = false;   // pausado com o pergaminho de Ajustes aberto (volume, idioma)
function sfx(n) { if (n === 'contraAtaque' && parryCala) return; if (typeof Som !== 'undefined') Som.tocar(n); }   // toca um efeito (som.js)
let chestOpenT = 0;             // baú 'recebendo ouro' (tempo restante)
// atalho: index.html?treino abre a tela de Treino de símbolos
if (new URLSearchParams(location.search).has('treino')) location.replace('treino.html');
let wallet = load('pirateGold');
// ECONOMIA (21-12, pedido dele: dobrar): 'gold' conta os acertos da partida e decide quando o Guardião e o chefe chegam;
// cada um vale MOEDA_VALE moedas na carteira e na tela. Mudar só este número muda os ganhos sem mexer na dificuldade.
const MOEDA_VALE = 2;
const PREMIO_ESTRELA = 20;   // moedas por estrela NOVA numa ilha (ilhas.js)
function ganhaOuro(n) { numSoma('ouro', n * MOEDA_VALE); gold += n; wallet += n * MOEDA_VALE; save('pirateGold', wallet); }
// só para testar no computador (TESTE_AQUI, capitulos.js): abrir o jogo com ?moedas no endereço deixa 99999 moedas
if (TESTE_AQUI && /[?&]moedas\b/.test(location.search)) { wallet = 99999; save('pirateGold', wallet); }
// 16-12: os capitães viraram roupas do Jasper. Decisão dele: quem tinha capitão perde a compra, sem devolver ouro.
// Só apaga as compras antigas da loja (a roupa equipada volta sozinha para a de sempre, conves.js).
if (CAPITAES_ANTIGOS.some(id => tavDono['capitaes:' + id])) { for (const id of CAPITAES_ANTIGOS) delete tavDono['capitaes:' + id]; tavSalvaDono(); }
for (const id in NAVIOS_RETIRADOS) if (tavDono['navios:' + id]) { delete tavDono['navios:' + id]; tavSalvaDono(); wallet += NAVIOS_RETIRADOS[id]; save('pirateGold', wallet); }   // navio que saiu da loja: devolve o ouro, uma vez só
// item de um capítulo que ainda não existe no jogo fica guardado (quem comprou continua vendo)
for (const [cat, lista] of [['navios', NAVIOS], ['capitaes', CAPITAES]]) TAV_CATALOGO[cat].itens = TAV_CATALOGO[cat].itens.filter(it => capTemIlhas((lista[it.id].capitulo || 1) - 1) || tavTem(cat, it.id));
let current = [];
let drawing = false;
let capPose = 'idle', capT = 0;   // pose do capitão e quanto tempo ela ainda dura
let cannonT = 0, balls = [];     // canhão: tempo do tiro e bolas no ar
const CONVES_ESQ = 35;        // capitão (e o canhão junto) mais para a esquerda, para o mascote caber entre ele e o baú (px)
const CAP_X = () => W / 2 - CONVES_ESQ * (1 - terraSuave()) - (terraLado() || terraDesvio) * terraSuave();   // onde o capitão fica no convés
let capShift = 0;               // deslocamento do capitão para perto do canhão (px)
let capQueue = null;             // próxima pose do capitão (ex.: tapando os ouvidos)

function restart() {
    conqPartidaNova();   // (conquistas.js)
    espZera();   // (barris.js)
    enemies = []; pops = []; ghosts = []; floaters = []; debris = [];
    gold = 0; lives = 3; livesOuro = 0; spawnIn = 1; over = false;
    score = 0; shownScore = 0; scoreBump = 0; paused = false; pauseAjustes = false; ajIdiomaAberto = false; chestOpenT = 0;
    shake = 0; jump = 0; tremor = 0; danoFlash = 0; vidasAntes = 3;
    coins = []; shownGold = 0; coinBump = 0;
    resetBoss();   // (chefes.js)
    subReset();   // subchefe da ilha (subchefes.js)
    resetGoldMode();   // (modo-ouro.js)
    rumReset();   // runs da partida (rum.js)
    armaReset();   // arma equipada (arsenal.js)
    reageReset(); capPose = 'idle'; capT = 0; cannonT = 0; balls = []; capQueue = null; capShift = 0;
    bestInicio = best;
    ilhaResultado = null;   // (ilhas.js)
}
restart();

function hit(sym) {
    if (licao && !licaoAcerta(sym)) return;   // na lição só vale o símbolo do chefe (terra.js)
    if (typeof krakenConchaHit === 'function') krakenConchaHit(sym);   // abre as conchas do Kraken (kraken.js)
    if (typeof musicoHit === 'function') musicoHit(sym);   // melodia do Músico Fantasma (musico.js)
    if (typeof bruxaHit === 'function') bruxaHit(sym);   // símbolo do boneco vodu arranca os alfinetes (bruxa.js)
    if (sym === 'moeda') { tryHitGold(); return; }   // C da moeda do Modo Ouro (modo-ouro.js)
    const targets = enemies.filter(e => !e.doomed && (e.kind === 'coco' ? cocoMira(e, sym) : e.sym === sym));   // coco: 2 símbolos (tartaruga.js)
    const alvoSub = subAlvo(sym); if (alvoSub) targets.push(alvoSub);   // subchefe da ilha (subchefes.js)
    const novo = boss && CHEFES_NOVOS[boss.kind], alvoChefe = novo && novo.alvo && novo.alvo(sym); if (alvoChefe) alvoChefe.uDefesa = alvoChefe.u; if (alvoChefe) targets.push(alvoChefe);   // símbolo no próprio chefe (minotauro.js)
    const alvoEsp = especialAlvo(sym); if (alvoEsp) { alvoEsp.uDefesa = alvoEsp.u; targets.push(alvoEsp); }   // golpe especial (especial.js)
    if (targets.length === 0) return;
    targets.forEach(e => { if (e.kind === 'coco') e.pend[sym] = true; });
    jump = 0.25;
    cannonShoot(targets);   // o canhão atira; cada alvo estoura quando a bola chega nele
}

// estoura um inimigo (chamado quando a bola de canhão chega)
function popEnemy(t) {
    if (t.kind === 'moedaOuro') { catchGoldCoin(t); return; }   // acertou a moeda: Modo Ouro!
    if (t.kind === 'subchefe') { subAcerto(t); return; }   // acertou o subchefe (subchefes.js)
    if (t.kind === 'alvoChefe') { const noFim = parryCala = parryNoFim(t); if (parryDefesa(t)) numSoma('defesas', 1); if (boss && boss.esp) especialAcerto(t); else if (boss && CHEFES_NOVOS[boss.kind] && CHEFES_NOVOS[boss.kind].acerto) CHEFES_NOVOS[boss.kind].acerto(t); parryCala = false; if (noFim) parryBrilha(t); return; }   // símbolo no próprio chefe (minotauro.js)
    if (!enemies.includes(t)) return;
    if (t.kind === 'coco' && cocoAcerto(t)) return;   // coco: o 1º acerto só racha (tartaruga.js)
    if (t.kind === 'barrilmed' && medusaAcerto(t)) return;   // barril de pedra: o 1º acerto só quebra a casca (medusa.js)
    enemies = enemies.filter(e => e !== t);
        if (t.kind !== 'perola') pops.push({ x: t.x, y: t.y, t: 0, rot: (Math.random() - 0.5) * 0.8, esp: t.esp });   // (a pérola tem os próprios cacos)
        if (!t.kind || t.kind === 'barrilmed') numSoma('barris', 1);   // só barril: peixe, concha, moeda e companhia não contam (numeros.js)
        const pts = 1;                     // 1 ponto por barril
        score += pts; scoreBump = 0.18;
        floaters.push({ x: t.x, y: t.y - 30, t: 0, text: '+' + pts, col: (t.combo || 1) > 1 ? '#FF9A4A' : undefined });
        const mult = goldMult() * (t.kind === 'moedinha' ? CARANG_POR_MOEDINHA : 1);   // Modo Ouro: x2 (modo-ouro.js); moedinha do Caranguejo: x3
        for (let i = 0; i < mult; i++) coins.push({ sx: t.x + i * 14, sy: t.y - i * 10, t: -Math.random() * 0.12 - i * 0.1 });

        // concha: estoura em cacos e bolhas (chefes.js)
        if (t.kind === 'aguaviva') { jellyBurst(t); sfx('concha'); } else
        if (t.kind === 'perola') { perolaBurst(t); sfx('concha'); } else   // pérola da Concha (subchefes.js)
        if (t.kind === 'bolha') { bolhaBurst(t); sfx('bolha'); } else
        if (t.kind === 'coco') { cocoBurst(t); sfx('cocoEstoura'); } else
        if (t.kind === 'faisca') { faiscaBurst(t); sfx('raio'); enguiaCadeia(t); } else
        if (t.kind === 'nota') { notaBurst(t); sfx('musicoNota'); } else
        if (t.kind === 'vodu') { voduBurst(t); sfx('bruxaVodu'); } else
        if (t.kind === 'peixe') { boneBurst(t); sfx('ossos'); } else
        if (t.kind === 'moedinha') { coinBurst(t); if (typeof Som !== 'undefined') for (let i = 0; i < 3; i++) setTimeout(() => Som.moeda(), i * 60); } else
        if (t.kind === 'concha' || t.kind === 'capanga') { shellBurst(t); sfx(t.kind === 'capanga' && typeof Som !== 'undefined' && Som.temAmostra('capangaEstouro') ? 'capangaEstouro' : 'concha'); } else {
        if (t.esp !== 'polvora') sfx('estouro');
        if (t.esp) espEstoura(t);   // (barris.js)

        // pedaços do barril voando
        const bImg = espImg(t) || barrilImg();
        if (bImg.complete && bImg.naturalWidth) {
            // o barril racha em tábuas, cada uma partida num ponto diferente
            const bh = 84;
            const bw = bh * (bImg.naturalWidth / bImg.naturalHeight);

            const addPiece = (poly, up) => {
                let cx = 0, cy = 0;
                for (const q of poly) { cx += q.x; cy += q.y; }
                cx /= poly.length; cy /= poly.length;
                debris.push({
                    x: t.x + cx, y: t.y + cy,
                    vx: (cx / (bw / 2)) * (60 + Math.random() * 120) + (Math.random() - 0.5) * 50,
                    vy: up ? -(120 + Math.random() * 160) : -(10 + Math.random() * 90),
                    rot: 0,
                    vr: (Math.random() - 0.5) * 8,
                    pts: poly.map(q => ({ x: q.x - cx, y: q.y - cy })),
                    cx: cx, cy: cy, bw: bw, bh: bh, img: bImg,
                    life: 1.0,
                    t: 0
                });
            };

            // tábuas verticais de larguras sorteadas
            const n = 4 + Math.floor(Math.random() * 2);
            const ws = []; let sum = 0;
            for (let i = 0; i < n; i++) { const w = 0.6 + Math.random() * 0.8; ws.push(w); sum += w; }
            let x0 = -bw / 2;
            for (let i = 0; i < n; i++) {
                const x1 = x0 + (ws[i] / sum) * bw;
                const cut = -bh / 2 + bh * (0.3 + Math.random() * 0.4);

                // linha de quebra em zigue-zague (farpada)
                const steps = 3, jag = [];
                for (let k = 0; k <= steps; k++) {
                    const edge = (k === 0 || k === steps);
                    jag.push({
                        x: x0 + (x1 - x0) * k / steps,
                        y: cut + (Math.random() - 0.5) * (edge ? 14 : bh * 0.22)
                    });
                }
                addPiece([{ x: x0, y: -bh / 2 }, { x: x1, y: -bh / 2 }, ...jag.slice().reverse()], true);
                addPiece([...jag, { x: x1, y: bh / 2 }, { x: x0, y: bh / 2 }], false);
                x0 = x1;
            }

            // farpas pequenas
            for (let i = 0; i < 7; i++) {
                const ang = Math.random() * Math.PI * 2;
                const vel = 100 + Math.random() * 200;
                debris.push({
                    x: t.x + (Math.random() - 0.5) * bw * 0.6,
                    y: t.y + (Math.random() - 0.5) * bh * 0.6,
                    vx: Math.cos(ang) * vel,
                    vy: Math.sin(ang) * vel - 150,
                    rot: Math.random() * 6.28,
                    vr: (Math.random() - 0.5) * 16,
                    dw: 10 + Math.random() * 8,
                    dh: 2 + Math.random() * 2,
                    life: 0.7,
                    t: 0
                });
            }
        } else {
            // sem imagem: pedacinhos de madeira simples
            for (let i = 0; i < 8; i++) {
                const ang = Math.random() * Math.PI * 2;
                const vel = 120 + Math.random() * 180;
                debris.push({
                    x: t.x, y: t.y,
                    vx: Math.cos(ang) * vel,
                    vy: Math.sin(ang) * vel - 120,
                    rot: Math.random() * 6.28,
                    vr: (Math.random() - 0.5) * 12,
                    dw: 8 + Math.random() * 10,
                    dh: 4 + Math.random() * 4,
                    t: 0
                });
            }
        }
    }   // fim do else (barril)

    ganhaOuro(mult);
    capReact('comemorando', 0.55);          // capitão comemora
    if (boss) bossDamage(1);                // tira vida do chefe
}

// ---------- Controles (toque e mouse) ----------
canvas.addEventListener('pointerdown', e => {
    if (typeof Som !== 'undefined') Som.destravar();
    if (transOcupada() || botaoEspera) return;    // durante a transição de tela os toques não valem (transicao.js)
    // botão: afunda e só depois age (vida.js); na partida e nas telas que rolam, afunda sem atrasar nada
    const adia = state !== 'ilhas' && state !== 'conquistas' && !(state === 'play' && !paused && !over);
    if (botaoToque(e.clientX, e.clientY, adia, () => { if (!transOcupada()) canvasToque(e); })) return;
    canvasToque(e);
});
function canvasToque(e) {
    if (state === 'ilhas') { ilhasAperta(e.clientX, e.clientY); canvas.setPointerCapture(e.pointerId); return; }   // mapa das ilhas: arrasta para rolar (ilhas.js)
    if (state === 'conquistas') { conqAperta(e.clientX, e.clientY); canvas.setPointerCapture(e.pointerId); return; }   // Sala de Troféus: arrasta para rolar (conquistas.js)
    if (state !== 'play') {
        menuTap(e.clientX, e.clientY);
        if (ajArraste) canvas.setPointerCapture(e.pointerId);   // segue o dedo mesmo se sair do controle
        return;
    }
    if (paused) { pauseTap(e.clientX, e.clientY); if (ajArraste) canvas.setPointerCapture(e.pointerId); return; }
    if (over) {                                   // fim de jogo: casinha = menu, seta = jogar de novo
        if (clock - overEm < FIM_ESPERA) return;  // espera um pouquinho (não aperta sem querer)
        const FB = fimBotoes(), x = e.clientX, y = e.clientY;
        if (Math.hypot(x - FB.menu.x, y - FB.menu.y) < FB.menu.r + 12) { voltaIlhas(); sfx('toque'); sfx('voltaMapa'); }   // volta para o mapa das ilhas (ilhas.js)
        else if (Math.hypot(x - FB.denovo.x, y - FB.denovo.y) < FB.denovo.r + 12) {
            const prox = ilhaResultado === 'vitoria' && ilhaTemProxima();   // venceu a ilha: o botão leva para a próxima
            if (prox) { histAbrirIlha = ilhaAberta(ilhaAtual + 1) ? ilhaAtual + 1 : -1; voltaIlhas(); sfx('toque'); }   // abre o pergaminho da próxima ilha no mapa (historia.js)
            else { trocaTela('play', 'escotilha', () => ilhaComeca(modoJogo, ilhaAtual)); sfx('toque'); }
        }
        return;
    }
    if (Math.hypot(e.clientX - (W - 30), e.clientY - PAUSE_BTN.y) < PAUSE_BTN.r + 10) { paused = true; sfx('toque'); drawing = false; current = []; return; }
    if (rumTap(e.clientX, e.clientY)) return;   // tocou numa garrafa de rum no convés (rum.js)
    drawing = true;
    current = [{ x: e.clientX, y: e.clientY }];
    canvas.setPointerCapture(e.pointerId);
}
canvas.addEventListener('pointermove', e => {
    if (state === 'ilhas') { ilhasArrasta(e.clientX, e.clientY); return; }   // rolando o mapa das ilhas (ilhas.js)
    if (state === 'conquistas') { conqArrasta(e.clientX, e.clientY); return; }   // rolando a Sala de Troféus (conquistas.js)
    if (ajArraste) { ajArrasta(e.clientX); return; }   // controle de volume dos Ajustes
    if (drawing) current.push({ x: e.clientX, y: e.clientY });
});
function endStroke() {
    if (!drawing) return;
    drawing = false;
    entradaPula(current);   // toque rápido adianta a chegada do chefe (cena.js)
    const sym = recognizeSymbol(current);
    if (sym) { terraGuardaTraco(current); hit(sym); } else if (current.length > 12) sfx('erro');
    ghosts.push({ pts: current, a: 1 });
    current = [];
}
canvas.addEventListener('pointerup', e => { if (state === 'ilhas' && !transOcupada()) ilhasSolta(e.clientX, e.clientY); if (state === 'conquistas' && !transOcupada()) conqSolta(e.clientX, e.clientY); ajSolta(); endStroke(); });
canvas.addEventListener('pointercancel', () => { ilhasToque = null; salaToque = null; ajSolta(); endStroke(); });

// ---------- Kit de interface pirata (botões redondos de madeira, textos com contorno) ----------
const FONTE_TXT = '"New Rocker", Georgia, serif';
const FONTE_NUM = 'Rye, "New Rocker", Georgia, serif';
function uiTxt(text, x, y, size, col, contorno, fonte, grossura) {
    ctx.font = size + 'px ' + (fonte || FONTE_TXT);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    ctx.lineWidth = grossura || Math.max(4, size * 0.17);
    ctx.strokeStyle = contorno || '#2a1a10';
    ctx.fillStyle = col || '#F6EBC8';
    if (document.fonts && document.fonts.status === 'loading') { ctx.strokeText(text, x, y); ctx.fillText(text, x, y); return; }
    const F = ctx.font, L = ctx.lineWidth, C = ctx.strokeStyle, P = ctx.fillStyle;
    figura('txt' + text + '|' + F + L + C + P + (typeof idioma !== 'undefined' ? idioma : '') + (document.fonts ? document.fonts.size : ''), x, y, () => ctx.measureText(text).width / 2 + L + 4, size * 0.9 + L, () => {   // (leve.js)
        ctx.font = F; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = L; ctx.strokeStyle = C; ctx.fillStyle = P;
        ctx.strokeText(text, 0, 0); ctx.fillText(text, 0, 0);
    });
}
// botão redondo de madeira com aro de latão
function uiRedondo(x, y, r, pressionado) {
    if (!botaoMudo) botaoMarca(x - r, y - r, r * 2, r * 2, r);   // afunda no toque (vida.js)
    figura('redondo' + r + (pressionado ? 'p' : ''), x, y, r + 4, r + 6, () => uiRedondoPinta(r, pressionado ? 0.92 : 1));   // (leve.js)
}
function uiRedondoPinta(r, k) {
    ctx.save(); ctx.scale(k, k);
    ctx.fillStyle = 'rgba(20,10,4,0.4)';
    ctx.beginPath(); ctx.arc(1.5, 4, r, 0, Math.PI * 2); ctx.fill();                 // sombra
    const g = ctx.createLinearGradient(0, -r, 0, r);
    g.addColorStop(0, '#B07A44'); g.addColorStop(1, '#5E381C');
    ctx.fillStyle = g; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();       // madeira
    ctx.strokeStyle = '#E0B341'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(0, 0, r - 4, 0, Math.PI * 2); ctx.stroke();               // aro dourado
    ctx.strokeStyle = 'rgba(255,240,200,0.35)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 0, r - 4, Math.PI * 1.1, Math.PI * 1.55); ctx.stroke(); // brilho
    ctx.restore();
}
function uiBotaoFechar(x, y, r) {
    uiRedondo(x, y, r);
    const d = r * 0.36;
    ctx.lineCap = 'round';
    for (const [w, c] of [[r * 0.3, '#2a1a10'], [r * 0.16, '#F6EBC8']]) {
        ctx.lineWidth = w; ctx.strokeStyle = c;
        ctx.beginPath(); ctx.moveTo(x - d, y - d); ctx.lineTo(x + d, y + d); ctx.moveTo(x + d, y - d); ctx.lineTo(x - d, y + d); ctx.stroke();
    }
    ctx.lineCap = 'butt';
}

// ---------- Pause ----------
const PAUSE_BTN = { x: 0, y: 86, r: 18 };   // x é ajustado em baixo (canto direito, abaixo dos corações)
function pauseButtons() {
    PAUSE_BTN.x = W - 30;
    const y0 = H * 0.44;
    return { resume: { x: W / 2 - 110, y: y0, w: 220, h: 56 }, ajustes: { x: W / 2 - 110, y: y0 + 72, w: 220, h: 56 }, menu: { x: W / 2 - 110, y: y0 + 144, w: 220, h: 56 } };
}
function pauseTap(x, y) {
    if (pauseAjustes) {   // pergaminho de Ajustes por cima da pausa
        const P = panelRect(), closeX = P.x + P.w - 34, closeY = P.y + 34;
        if (ajIdiomaAberto) { ajustesTap(x, y, P); return; }   // lista de idiomas aberta: o toque só escolhe/fecha
        if (credTap(x, y)) return;   // créditos em tela cheia (creditos.js)
        if (Math.hypot(x - closeX, y - closeY) < 32 || !inRect(x, y, P)) { pauseAjustes = false; ajTela = 'ajustes'; ajIdiomaAberto = false; sfx('toque'); return; }
        ajustesTap(x, y, P);
        return;
    }
    const B = pauseButtons();
    if (inRect(x, y, B.resume)) { paused = false; sfx('toque'); }
    else if (inRect(x, y, B.ajustes)) { pauseAjustes = true; ajTela = 'ajustes'; sfx('toque'); }
    else if (inRect(x, y, B.menu)) { voltaIlhas(() => { paused = false; }); sfx('toque'); sfx('voltaMapa'); }
}
document.addEventListener('visibilitychange', () => { if (document.hidden && state === 'play' && !over) paused = true;
    if (document.hidden && typeof Som !== 'undefined') Som.volumeMusica(0); });
function drawPauseButton() {
    PAUSE_BTN.x = W - 30;
    const b = PAUSE_BTN;
    const r = b.r + 3; if (!botaoMudo) botaoMarca(b.x - r, b.y - r, r * 2, r * 2, r);
    figura('pausa', b.x, b.y, r + 4, r + 6, () => {
        uiRedondoPinta(r, 1);
        // duas barras creme com contorno escuro
        for (const [pad, c] of [[2.2, '#2a1a10'], [0, '#F6EBC8']]) {
            ctx.fillStyle = c;
            rrect(-7.5 - pad, -8 - pad, 5.6 + pad * 2, 16 + pad * 2, 2); ctx.fill();
            rrect(1.9 - pad, -8 - pad, 5.6 + pad * 2, 16 + pad * 2, 2); ctx.fill();
        }
    });
}
function woodButton(r, text) {
    if (placaPinta(r.x, r.y, r.w, r.h)) {   // arte (placas.js)
        botaoMarca(r.x, r.y, r.w, r.h, 10);
        let fs = 27; ctx.font = fs + 'px ' + FONTE_TXT; const tw = ctx.measureText(text).width; if (tw > r.w * 0.8) fs *= r.w * 0.8 / tw;
        uiTxt(text, r.x + r.w / 2, r.y + r.h / 2 + 1, fs, '#FFE9A8');
        return;
    }
    const g = ctx.createLinearGradient(0, r.y, 0, r.y + r.h);
    g.addColorStop(0, '#9a6a3a'); g.addColorStop(1, '#6a4020');
    ctx.fillStyle = g; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 4;
    rrect(r.x, r.y, r.w, r.h, 12); ctx.fill(); ctx.stroke(); botaoMarca(r.x, r.y, r.w, r.h, 12);
    ctx.strokeStyle = 'rgba(246,235,200,0.35)'; ctx.lineWidth = 2;
    rrect(r.x + 5, r.y + 5, r.w - 10, r.h - 10, 8); ctx.stroke();
    uiTxt(text, r.x + r.w / 2, r.y + r.h / 2 + 1, 28);
}
// pergaminho de Ajustes, abrindo com impulso (os controles redondos de volume não são botões)
function ajustesJanela() {
    janelaAbre('painel-ajustes', W / 2, H / 2);
    const P = drawPanel('Ajustes');
    botaoMudo++; desenhaAjustes(P); botaoMudo--;
    janelaFim();
    if (ajTela === 'creditos') credDesenha();   // tela cheia por cima (creditos.js)
}
function drawPauseScreen() {
    ctx.fillStyle = 'rgba(8,14,20,0.62)'; ctx.fillRect(0, 0, W, H); botoesZera();
    if (pauseAjustes) {
        ajustesJanela();
        ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
        return;
    }
    janelaAbre('pausa', W / 2, H * 0.34); letreiro('Pausado', '', 0.5, 'pausa'); janelaFim();
    const B = pauseButtons();
    [[B.resume, 'Continuar'], [B.ajustes, 'Ajustes'], [B.menu, 'Menu']].forEach(([b, t], i) => { janelaAbre('pausa' + i, b.x + b.w / 2, b.y + b.h / 2, 0.05 + i * 0.05); woodButton(b, t); janelaFim(); });
    ctx.textBaseline = 'alphabetic';
}

// onde nasce quem cai do alto: longe da coluna do botão de pausa, para o símbolo nunca ficar escondido
const nasceX = () => 44 + Math.random() * (W - 44 - Math.max(78, W * 0.1));
// os corações ficam transparentes enquanto um barril passa por trás deles
let hudClaro = 1;
function hudClareia() {
    const passa = enemies.some(e => e.y > -25 && e.y < 92 && e.x > W - 160);
    hudClaro += ((passa ? 0.34 : 1) - hudClaro) * (passa ? 0.18 : 0.08); return hudClaro;
}

// ---------- Pontuação grande ao fundo ----------
// (o número é pintado uma vez quando muda e reaproveitado: letra desse tamanho é cara de desenhar a cada quadro)
let placarCv = null, placarK = '';
function drawBigScore() {
    const txt = String(Math.round(shownScore)), dpr = telaDpr(), id = txt + '|' + W + '|' + dpr + '|' + document.fonts.size;
    if (id !== placarK) {
        placarK = id; if (!placarCv) placarCv = document.createElement('canvas');
        let size = Math.min(W * 0.62, 300);
        const c = placarCv, g = c.getContext('2d'), fonte = () => size + 'px Rye, "New Rocker", Georgia, serif';
        g.font = fonte(); const mw = g.measureText(txt).width; if (mw > W * 0.9) size *= W * 0.9 / mw;
        c.larg = Math.min(mw, W * 0.9) + size * 0.2; c.alt = size * 1.3; c.width = Math.ceil(c.larg * dpr); c.height = Math.ceil(c.alt * dpr);
        g.setTransform(dpr, 0, 0, dpr, 0, 0); g.translate(c.larg / 2, c.alt / 2); g.font = fonte(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
        g.globalAlpha = 0.2; g.lineWidth = size * 0.035; g.strokeStyle = '#150c06'; g.strokeText(txt, 0, 0); g.fillStyle = '#F2D58A'; g.fillText(txt, 0, 0);
    }
    const k = 1 + scoreBump * 0.35, w = placarCv.larg * k, h = placarCv.alt * k;
    const poe = a => { ctx.globalAlpha = a; ctx.drawImage(placarCv, W / 2 - w / 2, H * 0.4 - h / 2, w, h); };
    poe(1); if (scoreBump > 0.02) { poe(Math.min(1, scoreBump * 1.2)); poe(Math.min(1, scoreBump * 1.2)); }   // acende um pouco quando pontua
    ctx.globalAlpha = 1;
}

// ---------- Atualização ----------
function update(dt) {
    if (paused) return;
    clock += dt;
    if (state !== 'play') return;
    shownScore += (score - shownScore) * Math.min(1, dt * 8); if (Math.abs(score - shownScore) < 0.5) shownScore = score;
    scoreBump = Math.max(0, scoreBump - dt); chestOpenT = Math.max(0, chestOpenT - dt);

    pops.forEach(p => p.t += dt);
    pops = pops.filter(p => p.t < POP_DURA);
    floaters.forEach(f => f.t += dt);
    floaters = floaters.filter(f => f.t < 0.8);
    ghosts.forEach(g => g.a -= dt * 3);
    ghosts = ghosts.filter(g => g.a > 0);
    debris.forEach(d => {
        d.t += dt;
        d.vy += (d.g === undefined ? 900 : d.g) * dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.rot += d.vr * dt;
    });
    debris = debris.filter(d => d.t < (d.life || 0.9));
    shake = Math.max(0, shake - dt);
    tremor = Math.max(0, tremor - dt); danoFlash = Math.max(0, danoFlash - dt);
    jump = Math.max(0, jump - dt);
    capT = Math.max(0, capT - dt);
    if (cannonT > CANNON_FIRE && cannonT - dt <= CANNON_FIRE) canhaoDispara();   // a hora do tiro: clarão, coice e fumaça (navio-vivo.js)
    cannonT = Math.max(0, cannonT - dt);
    capShift += (((capPose === 'acendendo' && capT > 0) ? -18 : 0) - capShift) * Math.min(1, dt * 14);   // chega perto do canhão para acender
    if (capQueue) { capQueue.at -= dt; if (capQueue.at <= 0) { capReact(capQueue.pose, capQueue.secs); capQueue = null; } }
    balls.forEach(b => b.t += dt);
    for (const b of balls) {
        if (!b.done && b.t >= b.dur) { b.done = true; espadaImpacto(b.target.x, b.target.y); popEnemy(b.target); rumVigorEncadeia(b.target); }   // a bola chegou: estoura
    }
    balls = balls.filter(b => !b.done);

    // moedas voando até o contador
    coins.forEach(c => c.t += dt);
    coins = coins.filter(c => {
        if (c.t >= COIN_TIME) {
            if (shownGold < gold) shownGold++;
            coinBump = 0.12; chestOpenT = 0.32; if (typeof Som !== 'undefined') Som.moeda();
            return false;
        }
        return true;
    });
    coinBump = Math.max(0, coinBump - dt);
    conqUpdate(dt);   // aviso de conquista (conquistas.js)

    if (over) return;
    if (licaoTick(dt)) return;   // lição do contra-ataque: a luta espera (terra.js)
    armaTick(dt);   // arma equipada age sozinha (arsenal.js)

    // chefe no comando? então os barris não nascem (chefes.js)
    reageTick(dt);   // Jasper reagindo à luta (reage.js)
    cenaTick(dt);   // quedas dos Guardiões e entradas dos chefes (cena.js)
    const bossBusy = bossUpdate(dt) | subUpdate(dt) | (typeof tutTick === 'function' && tutTick(dt));   // tutorial da 1ª ilha também segura (historia.js)   // subchefe da ilha também segura os barris (subchefes.js)

    espTick(dt, shipMetrics().deckY - 75);   // barris especiais (barris.js)
    if (!bossBusy) spawnIn -= dt * espRitmo();
    if (!bossBusy && spawnIn <= 0) {
        enemies.push({
            x: nasceX(),
            y: -40,
            sym: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
            seed: Math.random() * 6.28,
            esp: espSorteia()   // pólvora, congelado ou amaldiçoado (barris.js)
        });
        sfx('inimigoAgua');   // "plop" baixinho de barril novo (assets/audio/sfx/inimigoAgua.mp3)
        spawnIn = dificIntervalo();   // começa devagar e vai apertando com os pontos
    }

    // velocidade de queda: começa calma e continua subindo com os pontos (cada vez mais devagar, com teto)
    const speed = dificVelocidade() * espRitmo();
    const ground = shipMetrics().deckY - 75;   // chão: na altura do peito do capitão
    enemies.forEach(e => { if (!e.fugindo && !e.parada && !e.puxado && !(e.preso > 0)) e.y += speed * (e.pedra ? PEDRA_LENTA : e.kind === 'perola' ? SUB_PEROLA_VELOZ : 1) * dt; });   // (parada: notas congeladas na melodia do Músico)   // (moedinha fugindo corre sozinha: chefes.js)
    goldUpdate(dt, speed, ground);   // moeda e tempo do Modo Ouro (modo-ouro.js)
    enemies = enemies.filter(e => {
        if (e.y > ground && !e.doomed && e.kind === 'moedinha') { moedinhaFoge(e, ground); return true; }   // moedinha do Caranguejo: não tira vida, sai correndo (chefes.js)
        if (e.y > ground && !e.doomed && e.kind === 'vodu' && bruxaEspeta(e)) return false;   // bonequinho da Bruxa: espeta um alfinete no boneco (bruxa.js)
        if (e.y > ground && !e.doomed) { barrilBate(e); lives--; shake = 0.35; capReact('dano', 0.7); sfx('vida'); return false; }
        return true;
    });

    // perdeu vida (barril, Guardião, alfinete da Bruxa...): pisca vermelho, treme e vibra
    if (lives < vidasAntes) { danoFlash = 0.45; impacto(0.3, 160); livesOuro = Math.max(0, livesOuro - Math.round(vidasAntes - lives)); }   // o dourado sai primeiro
    if (livesOuro > Math.floor(lives)) livesOuro = Math.max(0, Math.floor(lives));
    vidasAntes = lives;

    // recorde salvo na hora (assim não se perde se você sair pelo pause ou fechar o jogo)
    modoGuardaRecorde();   // recorde do Infinito e do Difícil, cada um no seu (ilhas.js); a história não tem recorde
    numTempo(dt);   // tempo no mar (numeros.js)
    conqCheckPontos();   // conquistas de pontos (conquistas.js)

    if (lives <= 0) {
        over = true; overEm = clock;
        if (typeof tavLembra === 'function') tavLembra('fim', score > bestInicio);   // o polvo da taverna comenta na próxima visita
        sfx('marSobe');
        setTimeout(() => sfx('fimDeJogo'), 450);   // som de derrota (sem voz, decisão dele 15/12)
        shownGold = gold; shownScore = score;
    }
}

// ---------- Dificuldade ----------
// Até 100 pontos sobe aos pouquinhos como sempre foi; depois, a cada 100 pontos, dá mais um degrau pequeno (sem parar, até o limite).
const DIFIC_VEL_INI = 0.09, DIFIC_VEL_100 = 0.15;   // 2026-12-15: mais difícil (antes 0.07 / 0.13)
// velocidade dos barris (fração da altura da tela por segundo)
const DIFIC_VEL_DEGRAU = 0.01, DIFIC_VEL_MAX = 0.30;   // antes 0.007 / 0.26
// +1% da tela por segundo a cada 100 pontos, até o limite
const DIFIC_INT_INI = 1.8, DIFIC_INT_100 = 0.95;   // antes 2.4 / 1.1
// tempo entre barris (s)
const DIFIC_INT_DEGRAU = 0.05, DIFIC_INT_MIN = 0.5;   // antes 0.04 / 0.55
// -0,05 s a cada 100 pontos, até o mínimo
function dificDegraus(n) { return n < 100 ? 0 : Math.floor(n / 100); }   // 100-199 = 1 degrau, 200-299 = 2...
function dificPontos() { return score + ilhaDific(); }   // nas ilhas mais adiante os barris já começam mais rápidos (ilhas.js)
function dificVelocidade() { return dificVelBase() * modoVelMult(); }   // Modo Difícil: mais rápido (ilhas.js)
function dificIntervalo() { return dificIntBase() * modoIntMult(); }
function dificVelBase() {
    const sc = dificPontos();
    if (boss) return H * (0.095 + 0.035 * Math.min(1, sc / 500));   // capangas dos chefes também apertam (antes 0.08 + 0.025 até 600 pts)
    if (sc < 100) return H * (DIFIC_VEL_INI + (DIFIC_VEL_100 - DIFIC_VEL_INI) * sc / 100);
    return H * Math.min(DIFIC_VEL_MAX, DIFIC_VEL_100 + DIFIC_VEL_DEGRAU * (dificDegraus(sc) - 1));
}
function dificIntBase() {
    const sc = dificPontos();
    if (sc < 100) return DIFIC_INT_INI + (DIFIC_INT_100 - DIFIC_INT_INI) * sc / 100;
    return Math.max(DIFIC_INT_MIN, DIFIC_INT_100 - DIFIC_INT_DEGRAU * (dificDegraus(sc) - 1));
}

// ---------- Desenho ----------
function drawStroke(pts, color, alpha) {
    if (pts.length < 2) return;
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (const p of pts) ctx.lineTo(p.x, p.y);
    ctx.stroke();
    ctx.globalAlpha = 1;
}

function drawWaves(baseY, gap) {
    const cores = ['#8FC3C6', '#3E7C84', '#2c5d64'];
    for (let k = 0; k < 3; k++) {
        ctx.fillStyle = cores[k];
        ctx.beginPath();
        ctx.moveTo(0, H);
        for (let x = 0; x <= W; x += 10) {
            ctx.lineTo(x, baseY + k * gap + Math.sin(x / 40 + clock * (1.5 + k * 0.4) + k) * 8);
        }
        ctx.lineTo(W, H);
        ctx.closePath();
        ctx.fill();
    }
}

const barrelImg = new Image();
barrelImg.src = 'assets/images/inimigos/barril.png';

// barris com a cara de cada ilha (assets/images/inimigos/barris/barril-<chefe>.png), só no modo história;
// na luta em terra vale o barril do chefe em qualquer modo; no resto do infinito/difícil, ou se faltar a imagem, o barril normal
const BARRIS_ILHA = {};
function barrilImg() {
    const emTerra = boss && CHEFES_NOVOS[boss.kind] && CHEFES_NOVOS[boss.kind].terra;
    if (!emTerra && (typeof modoJogo === 'undefined' || modoJogo !== 'historia')) return barrelImg;
    const id = emTerra ? boss.kind : ILHAS[ilhaAtual] && ILHAS[ilhaAtual].chefe;
    if (!id) return barrelImg;
    let im = BARRIS_ILHA[id];
    if (!im) { im = BARRIS_ILHA[id] = new Image(); im.src = 'assets/images/inimigos/barris/barril-' + id + '.png'; }
    return im.complete && im.naturalWidth ? im : barrelImg;
}

// Imagens do navio, do capitão e do baú (ajuste os nomes se precisar)
// o convés vem do navio escolhido na taverna (NAVIOS em conves.js); sem imagem, o clássico
const deckImg = NAVIO_IMG['classico:barco-conves'];
const DECK_TARGET_H = 120;     // altura do barco na tela (mexa aqui para mudar o tamanho)
// ---------- Canhão (apontado para cima) ----------
// O capitão acende o pavio, o canhão dispara e a bola sobe e cai em arco no alvo.
const CANNON_LIT = 0.14;      // pavio aceso, antes do tiro
const CANNON_FIRE = 0.32;     // pose de disparo
const BALL_TIME = 0.36;       // tempo da bola no ar

// ---------- canhão animado (medidas da arte canhao-1.png) ----------
const CANHAO_Q_META = { w: 346, h: 688, mx: 0.486, my: 0.40, bodyH: 415, base: 2 };   // medidas dos quadros
const CANHAO_Q_CORPO = 92;    // altura do canhão na tela, sem o fogo e a fumaça (px)
const canhaoQ = [null, new Image()];   // só o canhão parado: o tiro é animado em cima dele (navio-vivo.js)
canhaoQ[1].src = 'assets/images/barco/canhao-1.png';
function canhaoNovo() { return ok(canhaoQ[1]); }

function cannonRect() {
    if (!canhaoNovo()) return null;                           // (imagens ainda carregando)
    const M = CANHAO_Q_META, k = CANHAO_Q_CORPO / M.bodyH, w = M.w * k, h = M.h * k;
    const corpoW = w * 0.62;                                  // largura das rodas (para não sair da tela)
    const cx = Math.max(corpoW / 2 + 4, CAP_X() - 80 - corpoW / 2);
    return { x: cx - w / 2, y: shipMetrics().deckY + 6 - h + M.base * k, w: w, h: h };
}
function cannonMuzzle() {
    const r = cannonRect();
    return r ? { x: r.x + r.w * CANHAO_Q_META.mx, y: r.y + r.h * CANHAO_Q_META.my } : null;
}
function drawCannon() {
    const r = cannonRect();
    if (!r) return;
    canhaoDesenha(r);   // corpo, pavio, clarão e fumaça (navio-vivo.js)
}
const fxImgs = {};
for (const n of ['bala', 'explosao']) { fxImgs[n] = new Image(); fxImgs[n].src = 'assets/images/barco/' + n + '.png'; }
// estouro animado, tirado do vídeo dele (scripts/barril_video.py): folha com 16 quadros, 4 por linha; sem ela, usa explosao.png
const ESTOURO_V = new Image();
ESTOURO_V.src = 'assets/images/barco/estouro-video.webp';
const ESTOURO_V_LARG = 262;                    // largura de um quadro na tela (px); a fumaça fica com uns 180
const ESTOURO_V_RITMO = [.028, .028, .028, .028, .032, .034, .038, .04, .042, .042, .042, .042, .044, .044, .046, .046];   // duração de cada quadro (s)
const POP_DURA = ESTOURO_V_RITMO.reduce((a, b) => a + b, 0);
function estouroVideo(p) {
    let q = 0, t = p.t; while (q < 15 && t >= ESTOURO_V_RITMO[q]) t -= ESTOURO_V_RITMO[q++];
    const fw = ESTOURO_V.naturalWidth / 4, fh = ESTOURO_V.naturalHeight / 4, w = ESTOURO_V_LARG, h = w * fh / fw;
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot || 0);
    ctx.drawImage(espNuvem(p.esp) || ESTOURO_V, q % 4 * fw, (q >> 2) * fh, fw, fh, -w / 2, -h / 2, w, h);
    ctx.restore();
}
// marca o alvo como já acertado. Coco: só quando os 2 símbolos já foram desenhados. Barril de pedra: só no 2º golpe (medusa.js)
function alvoMarca(t) {
    if (t.kind === 'barrilmed') { t.mira++; t.doomed = t.mira >= (t.pedra ? 2 : 1); }
    else t.doomed = t.kind === 'coco' ? t.syms.every(s => t.pend[s]) : true;
}
function cannonShoot(targets) {
    if (emTerra()) { terraGolpe(targets); return; }   // desembarcado: golpe com a lâmina (terra.js)
    if (!cannonRect()) { targets.forEach(popEnemy); return; }   // sem a imagem do canhão: estoura na hora
    cannonT = CANNON_LIT + CANNON_FIRE;
    capReact('acendendo', CANNON_LIT + 0.05);
    capQueue = { at: CANNON_LIT, pose: 'tampando', secs: CANNON_FIRE + 0.1 };
    targets.forEach((t, i) => {
        alvoMarca(t); t.combo = targets.length;   // vários de uma vez valem mais
        balls.push({ target: t, t: -(CANNON_LIT + i * 0.07), dur: BALL_TIME, done: false });
    });
}
// posição da bola: sobe da boca do canhão e cai em arco no alvo (curva)
function ballPos(b, u) {
    const m = cannonMuzzle(), t = b.target;
    const cx = m.x + (t.x - m.x) * 0.2, cy = Math.min(m.y, t.y) - 170;
    const q = 1 - u;
    return { x: q * q * m.x + 2 * q * u * cx + u * u * t.x, y: q * q * m.y + 2 * q * u * cy + u * u * t.y };
}
function drawBalls() {
    for (const b of balls) {
        if (b.corte !== undefined) { terraDesenhaCorte(b); continue; }
        if (b.t < 0 || !cannonMuzzle()) continue;
        const u = Math.min(1, b.t / b.dur);
        const p = ballPos(b, u), pr = ballPos(b, Math.max(0, u - 0.12));
        ctx.strokeStyle = 'rgba(246,235,200,0.55)'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(pr.x, pr.y); ctx.lineTo(p.x, p.y); ctx.stroke();
        balaRastro(b, u);
        if (ok(fxImgs.bala)) ctx.drawImage(fxImgs.bala, p.x - 11, p.y - 11, 22, 22);
        else { ctx.fillStyle = '#2b2b33'; ctx.beginPath(); ctx.arc(p.x, p.y, 8, 0, Math.PI * 2); ctx.fill(); }
    }
}

const DECK_STAND = 0.37;       // onde os pés pisam no convés (0 = topo da imagem, 1 = base)
const CHEST_MOUTH = 0.55;       // altura da boca do baú (0 = chão, 1 = topo) onde as moedas caem

const ok = img => img.complete && img.naturalWidth > 0;

// ---------- Capitão com poses (parado, comemorando, dano, canhão) ----------
function capReact(pose, secs) { capPose = pose; capT = secs; capDur = secs; }
let capDur = 1;

// ---------- capitão animado (quadros) ----------
// assets/images/capitao/capitao-<pose>-<n>.png : todos do mesmo tamanho, pés no meio da base
// (os quadros de cada roupa do Jasper são carregados em conves.js: CAP_QUADROS, CAP_IMG, capitaoAtual)
const CAP_Q_ALTURA = 175;        // altura do capitão PARADO na tela (px)
const CAP_Q_META = { w: 418, h: 277, fig: 261, base: 6 };   // medidas dos quadros (fig = altura do capitão parado no quadro)
const capQ = CAP_IMG.classico;     // quadros do capitão clássico (o transicao.js pré-carrega)
function capQuadrosProntos() { return capitaoOk('classico'); }
// qual quadro mostrar agora
function capQuadroAtual() {
    const u = capDur > 0 ? Math.min(0.999, Math.max(0, 1 - capT / capDur)) : 0;   // 0 = começou, 1 = acabou
    const pega = (pose, seq) => pose + seq[Math.floor(u * seq.length)];
    const novo = reageQuadro(u); if (novo) return novo;   // última vida, fúria e vitória (reage.js)
    if (over) return ilhaResultado === 'vitoria' ? 'comemorando2' : 'dano2';   // venceu a ilha: comemora
    if (capT > 0) {
        if (capPose === 'comemorando') return pega('comemorando', [1, 2, 2, 3]);
        if (capPose === 'dano') return pega('dano', [1, 2, 2, 3]);
        if (capPose === 'golpe') return pega('comemorando', [1, 1, 2]);   // roupa que ainda não tem as poses da lâmina (terra.js)
        if (capPose === 'acendendo') return pega('canhao', [1, 2]);
        if (capPose === 'tampando') return pega('canhao', [3, 3, 3, 4]);
    }
    return 'parado1';                                     // parado
}

// desenha o capitão; devolve false se as imagens novas ainda não existem
function drawCaptainSprite(jy) {
    if (capQuadrosProntos()) {                          // capitão animado (quadros novos)
        const k = CAP_Q_ALTURA / CAP_Q_META.fig, w = CAP_Q_META.w * k, h = CAP_Q_META.h * k;
        ctx.save();
        ctx.translate(CAP_X() + capShift, shipMetrics().deckY - jy - terraPulo + CAP_Q_META.base * k);
        if (capPose === 'dano' && capT > 0 && !over && !medJasper) ctx.translate(Math.sin(clock * 60) * 3 * Math.min(1, capT / 0.7), 0);
        if (terraVira()) ctx.scale(-1, 1);   // chefe atrás dele (terra.js)
        const gu = capPose === 'golpe' && capT > 0 && !over ? 1 - capT / capDur : -1, golpe = gu >= 0 ? terraPoseGolpe(gu) : null;   // golpe com a lâmina (terra.js)
        if (golpe) ctx.translate(terraAvanco(gu), 0);
        reageCorpo(); reageEspada(k, w, h);   // (reage.js)
        const roupa = capitaoAtual();                    // Jasper com a roupa equipada (conves.js); parado, ele respira e pisca (vivos.js)
        vivoLiga(CAP_IMG[roupa].parado1, '../' + (CAPITAES[roupa].pasta || 'capitao/roupas/' + roupa + '/') + 'capitao-parado-1');
        vivoPinta(golpe || (medJasper && medJasper.cv) || CAP_IMG[roupa][capQuadroAtual()], -w / 2, -h, w, h, 0, 'jasper');
        ctx.restore();
        return true;
    }
    return false;                                       // (quadros ainda carregando)
}

function drawBackground() {
    // fundo animado (fundo-mar.js): céu, sol, nuvens e mar em movimento
    if (drawSeaBackground(ctx, W, H, clock)) return;
    ctx.fillStyle = '#EAD9B0';
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = '#F6EBC8';
    ctx.strokeStyle = '#3b2a1a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(W * 0.8, H * 0.12, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    for (let i = 0; i < 3; i++) {
        const cx = ((clock * (8 + i * 4) + i * 170) % (W + 240)) - 120;
        const cy = H * (0.2 + i * 0.1);
        ctx.beginPath();
        ctx.ellipse(cx, cy, 60, 16, 0, 0, Math.PI * 2);
        ctx.ellipse(cx + 28, cy - 10, 36, 14, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    drawWaves(H * 0.5, 60);
}

// Barril desenhado por código (usado só se a imagem não carregar)
function drawBarrelShape(w, h) {
    ctx.fillStyle = '#9a6a3a';
    ctx.strokeStyle = '#3b2a1a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-w * 0.42, -h / 2);
    ctx.quadraticCurveTo(-w * 0.62, 0, -w * 0.42, h / 2);
    ctx.lineTo(w * 0.42, h / 2);
    ctx.quadraticCurveTo(w * 0.62, 0, w * 0.42, -h / 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    for (const yy of [-h * 0.28, h * 0.28]) {
        const hw = w * (0.42 + 0.1 * (1 - (2 * yy / h) ** 2));
        ctx.lineCap = 'butt';
        ctx.strokeStyle = '#3b2a1a';
        ctx.lineWidth = 10;
        ctx.beginPath(); ctx.moveTo(-hw, yy); ctx.lineTo(hw, yy); ctx.stroke();
        ctx.strokeStyle = '#6a6a78';
        ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(-hw, yy); ctx.lineTo(hw, yy); ctx.stroke();
        ctx.lineCap = 'round';
    }
}

function drawBarrel(x, y, sym, seed, e) {
    const w = 62, h = 72;
    ctx.save();
    ctx.translate(x, y);
    barrilBalanca(x, y, seed);   // (reage.js)

    const esp = espImg(e), bImg = esp || barrilImg();
    if (bImg.complete && bImg.naturalWidth) {
        // mantém a proporção da imagem, com a altura do barril
        const bh = 84;
        const bw = bh * (bImg.naturalWidth / bImg.naturalHeight);
        if (esp) espArte(e, bImg); else ctx.drawImage(bImg, -bw / 2, -bh / 2, bw, bh);
    } else {
        drawBarrelShape(w, h);
    }

    // plaquinha de pergaminho com o símbolo (o 42 é o tamanho)
    drawSymbolTile(sym, 0, 4, 42);
    if (esp) espDesenha(e, 84 * barrelImg.naturalWidth / barrelImg.naturalHeight, 84);
    ctx.restore();
}

// Capitão desenhado por código (plano B)
function drawCaptainShape(top, jy) {
    ctx.save();
    ctx.translate(CAP_X(), top + 8 - jy);
    ctx.strokeStyle = '#120a06';
    ctx.lineWidth = 4;
    ctx.fillStyle = '#2E5A88';
    ctx.beginPath(); ctx.ellipse(0, -18, 18, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#F2C9A0';
    ctx.beginPath(); ctx.arc(0, -54, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#2B2B3A';
    ctx.beginPath();
    ctx.moveTo(-24, -56); ctx.lineTo(-12, -74); ctx.lineTo(0, -78);
    ctx.lineTo(12, -74); ctx.lineTo(24, -56); ctx.lineTo(0, -62);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#120a06';
    ctx.beginPath(); ctx.arc(7, -52, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.arc(-26, -30 - jy * 0.5, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(26, -30 - jy * 0.5, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

}

// Convés desenhado por código (plano B)
function drawDeckShape(top) {
    ctx.fillStyle = '#6b3e1e';
    ctx.strokeStyle = '#120a06';
    ctx.lineWidth = 4;
    ctx.fillRect(-20, top + 14, W + 40, DECK_H + 20);
    ctx.beginPath(); ctx.moveTo(-20, top + 14); ctx.lineTo(W + 20, top + 14); ctx.stroke();

    ctx.strokeStyle = '#4a2a12';
    ctx.lineWidth = 3;
    for (const yy of [top + 44, top + 74]) {
        ctx.beginPath(); ctx.moveTo(-20, yy); ctx.lineTo(W + 20, yy); ctx.stroke();
    }
    ctx.fillStyle = '#EAD9B0';
    ctx.strokeStyle = '#120a06';
    for (let x = 45; x < W; x += 90) {
        ctx.beginPath(); ctx.arc(x, top + 60, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    ctx.fillStyle = '#8a5a2e';
    ctx.lineWidth = 4;
    ctx.fillRect(-20, top, W + 40, 14);
    ctx.strokeRect(-20, top, W + 40, 14);
    for (let x = 20; x < W; x += 60) {
        ctx.fillRect(x, top - 14, 8, 14);
        ctx.strokeRect(x, top - 14, 8, 14);
    }
}

// medidas do navio: altura da imagem e linha do chão do convés (onde os pés pisam)
function shipMetrics() {
    const dk = navioImg('barco-conves');
    if (ok(dk)) {
        // preenche a largura; se ficar largo demais, corta as pontas igualmente
        const s = Math.max((W + 16) / dk.naturalWidth, DECK_TARGET_H / dk.naturalHeight);
        const h = dk.naturalHeight * s;
        const top = H - h + 10;            // 10px a mais para baixo: sem fresta quando balança
        return { deck: true, s: s, w: dk.naturalWidth * s, h: h, top: top, deckY: top + h * DECK_STAND };
    }
    return { h: SHIP_H, deckY: H - DECK_H + 24 };
}

function chestPos() {
    const w = 76;                          // largura do baú na tela
    return { x: W - w / 2 - 10, base: shipMetrics().deckY + 6 };
}

// ponto onde as moedas caem (boca do baú)
function chestTarget() {
    if (emTerra()) return hudOuroPos();   // sem baú em terra: as moedas voam para o contador
    const cp = chestPos();
    return { x: cp.x, y: cp.base - CHEST_H * CHEST_MOUTH };
}

// ---------- baú animado ----------
const bauQ = [];
// o baú em vídeo: folha de 16 quadros (4x4). 0 = fechado, 1 a 7 = a tampa abrindo, 8 a 15 = aberto com brilhos (em ciclo)
const BAU_V = { w: 380, h: 393, cx: 180, pe: 383.6, k: 0.3109 };   // quadro, meio e pé do baú dentro dele, tamanho na tela
bauQ[0] = new Image();
bauQ[0].src = 'assets/images/barco/bau-video.webp';
let bauAbre = 0, bauUltimo = null;   // 0 = fechado, 1 = aberto

function drawChest() {
    const cp = chestPos();
    if (ok(bauQ[0])) {
        const dt = bauUltimo === null ? 0 : Math.min(0.1, Math.max(0, clock - bauUltimo)); bauUltimo = clock;
        const vindo = coins.some(c => c.t > COIN_TIME * 0.35);     // moeda já no meio do caminho
        const alvo = (chestOpenT > 0 || vindo) ? 1 : 0;            // abre antes da moeda chegar
        bauAbre += Math.sign(alvo - bauAbre) * Math.min(Math.abs(alvo - bauAbre), dt * (alvo ? 5 : 4));
        const V = BAU_V, n = bauAbre >= 1 ? 8 + Math.floor(clock * 11) % 8 : Math.min(7, Math.ceil(bauAbre * 7));
        const p = bauAbre >= 1 ? 1 + coinBump * 0.6 : 1;         // dá um pulinho quando a moeda cai dentro
        ctx.save(); ctx.translate(cp.x, cp.base + 0.4); ctx.scale(p * V.k, p * V.k);
        ctx.drawImage(bauQ[0], n % 4 * V.w, (n >> 2) * V.h, V.w, V.h, -V.cx, -V.pe, V.w, V.h);
        ctx.restore();
        return;
    }
    ctx.save();                                           // (reserva enquanto as imagens carregam)
    ctx.translate(cp.x, cp.base);
    ctx.fillStyle = '#9a6a3a'; ctx.strokeStyle = '#3b2a1a'; ctx.lineWidth = 4;
    rrect(-28, -40, 56, 40, 6); ctx.fill(); ctx.stroke();
    ctx.restore();
}

function drawShip() {
    const top = H - DECK_H;
    const sx = shake > 0 ? Math.sin(clock * 70) * (shake / 0.35) * 7 : 0;
    ctx.save();
    const mar = 1 - terraSuave();                               // em terra nada balança
    ctx.translate(sx, Math.sin(clock * 1.6) * 3 * mar);         // o barco sobe e desce nas ondas
    ctx.translate(W / 2, H);
    ctx.rotate(Math.sin(clock * 1.2) * 0.012 * mar);                  // e balança de leve
    ctx.translate(-W / 2, -H);

    const jy = jump > 0 ? Math.sin((jump / 0.25) * Math.PI) * 14 : 0;
    const m = shipMetrics();

    // em terra o navio (convés, bandeira, canhão e baú) desce e some; Jasper e o mascote ficam (terra.js)
    const tq = terraSuave();
    ctx.save();
    ctx.globalAlpha = 1 - tq; ctx.translate(0, tq * 150);
    if (tq < 1) {

    // 1) navio (fundo)
    if (m.deck) {
        ctx.drawImage(navioImg('barco-conves'), W / 2 - m.w / 2, m.top, m.w, m.h);
    } else {
        drawDeckShape(top);
    }

    barrilSombras(m.deckY);   // sombra de quem está chegando (reage.js)
    drawConves(m);   // bandeira, corda e gaivota (conves.js)

    // 2) baú e canhão (na frente da borda, em cima do convés)
    drawChest();
    if (!tq) convesGaivota(m);   // mascote no chão, entre o capitão e o baú (conves.js)
    drawCannon();
    }
    ctx.restore();
    if (tq) {
        terraSombra(CAP_X(), m.deckY + 3, 46, tq); terraSombra(mascoteX(), m.deckY + 3, 24, mascoteOk(mascoteAtual()) ? tq : 0);
        convesGaivota(m);
    }

    // 3) capitão (na frente de tudo, com os pés no convés)
    if (!drawCaptainSprite(jy)) drawCaptainShape(top, jy);   // desenho de reserva enquanto as imagens carregam

    ctx.restore();
}

// mar na frente do navio: 3 faixas de ondas (trás, meio, frente) correndo em sentidos diferentes.
// Cada faixa se repete espelhada lado a lado, assim emenda sem costura e nunca acaba.
const MAR_CAMADAS = [
    //  arquivo           sobe (px)  velocidade (px/s)  balanço (px)
    { img: 'mar-tras',   sobe: 16,  vel: -10,          bal: 3, fase: 0 },
    { img: 'mar-meio',   sobe: 8,   vel: 16,           bal: 4, fase: 2 },
    { img: 'mar-frente', sobe: 0,   vel: -26,          bal: 3, fase: 4 }
];
const MAR_ALTURA = 46;          // quanto da faixa da frente aparece acima do fim da tela (px)
for (const c of MAR_CAMADAS) { c.im = new Image(); c.im.src = 'assets/images/barco/' + c.img + '.png'; }
function drawFoam() {
    const prontas = MAR_CAMADAS.every(c => ok(c.im));
    if (!prontas) return;
    const tw = Math.max(W * 1.25, 420), seca = terraSuave();   // largura de cada pedaço na tela; em terra as ondas descem e somem
    if (seca >= 1) return;
    MAR_CAMADAS.forEach((c, n) => {
        if (n === 2) marGotasDesenha(seca);   // gotas entre a faixa do meio e a da frente
        const im = c.im, th = tw * im.naturalHeight / im.naturalWidth;
        const y = H - MAR_ALTURA - c.sobe + seca * 90 + Math.sin(clock * 1.3 + c.fase) * c.bal;
        const per = tw * 2, off = (((clock * c.vel) % per) + per) % per;
        for (let k = -2; ; k++) {
            const x = off + k * tw - tw;
            if (x > W + 30) break;
            if (x + tw < -30) continue;
            marPedaco(n, im, x, y, tw, th, ((k % 2) + 2) % 2 === 1);   // a água se dobra e corre (navio-vivo.js); um pedaço sim, outro não, espelhado
        }
    });
}

// ---------- Menu ----------
const logoImg = new Image();
logoImg.src = 'assets/images/interface/logo.webp';
const scrollImg = new Image();
scrollImg.src = 'assets/images/interface/pergaminho.png';
const icons = {};
for (const n of ['som', 'mudo']) {
    icons[n] = new Image();
    icons[n].src = 'assets/images/interface/icone-' + n + '.png';
}

const heartFullImg = new Image();
heartFullImg.src = 'assets/images/interface/coracao-cheio.png';
const heartEmptyImg = new Image();
heartEmptyImg.src = 'assets/images/interface/coracao-vazio.png';
// coração dourado do Rum de Vida: o mesmo coração cheio, pintado de ouro uma vez só
let coracaoOuro = null;
function coracaoOuroImg() {
    if (coracaoOuro) return coracaoOuro;
    if (!ok(heartFullImg)) return null;
    try {
        const c = document.createElement('canvas');
        c.width = heartFullImg.naturalWidth; c.height = heartFullImg.naturalHeight;
        const g = c.getContext('2d');
        g.drawImage(heartFullImg, 0, 0);
        const d = g.getImageData(0, 0, c.width, c.height), p = d.data;
        for (let k = 0; k < p.length; k += 4) {
            const r = p[k], gg = p[k + 1], b = p[k + 2];
            if (r > 60 && r > gg * 1.5 && r > b * 1.5) {   // só o vermelho (contorno escuro e brilho ficam)
                p[k] = Math.min(255, r * 1.15); p[k + 1] = Math.min(255, r * 0.86 + gg * 0.2); p[k + 2] = Math.min(255, r * 0.22 + b * 0.2);
            }
        }
        g.putImageData(d, 0, 0);
        coracaoOuro = c;
    } catch (e) { coracaoOuro = heartFullImg; }
    return coracaoOuro;
}

let ajTela = 'ajustes';      // tela de Ajustes: 'ajustes' ou 'creditos' (o pergaminho troca de conteúdo)
let ajArraste = null;        // controle de volume sendo arrastado: 'musica' | 'efeitos' | null

function drawIcon(name, cx, cy, size) {
    const im = icons[name];
    if (!ok(im)) return;
    ctx.drawImage(im, cx - size / 2, cy - size / 2, size, size);
}

function inRect(x, y, r) {
    return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

function panelRect() {
    const ar = ok(scrollImg) ? scrollImg.naturalHeight / scrollImg.naturalWidth : 1.5;
    let w = Math.min(W * 0.9, 440);
    let h = w * ar;
    if (h > H * 0.86) { h = H * 0.86; w = h / ar; }
    return { x: (W - w) / 2, y: (H - h) / 2, w: w, h: h };
}

function drawPanel(title) {
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(-W, -H, W * 3, H * 3); botoesZera();   // (maior que a tela: a janela abre crescendo)
    const P = panelRect();
    if (ok(scrollImg)) {
        ctx.drawImage(scrollImg, P.x, P.y, P.w, P.h);
    } else {
        ctx.fillStyle = '#EAD9B0';
        ctx.strokeStyle = '#3b2a1a';
        ctx.lineWidth = 6;
        rrect(P.x, P.y, P.w, P.h, 18);
        ctx.fill();
        ctx.stroke();
    }
    let fs = Math.min(P.w * 0.11, 42);
    ctx.font = fs + 'px ' + FONTE_TXT;
    const tw = ctx.measureText(title).width;
    if (tw > P.w * 0.62) fs *= (P.w * 0.62) / tw;
    uiTxt(title, P.x + P.w / 2, P.y + P.h * 0.15, fs, '#5a2f12', '#F4E6BC', FONTE_TXT, fs * 0.2);
    uiBotaoFechar(P.x + P.w - 34, P.y + 34, 20);
    return P;
}

function drawMenu() {
    if (state === 'shop') { tavDesenha(); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; return; }   // taverna em tela cheia (taverna.js)
    if (state === 'ilhas') { ilhasDesenha(); return; }   // mapa das ilhas do modo história (ilhas.js)
    if (state === 'modos') { modosDesenha(); return; }   // escolha de modo (ilhas.js)
    if (state === 'historia') { histDesenha(); return; }   // livro da abertura / do final (historia.js)
    if (state === 'conquistas') { conqDesenhaTela(); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; return; }   // Sala de Troféus em tela cheia (conquistas.js)
    mapMenuDraw();   // menu em forma de mapa do tesouro (menu-mapa.js)

    if (state === 'livro') {
        conqDesenhaLivro();   // livro dos chefes (conquistas.js)
    } else if (state === 'diario') {
        diarioDesenha();   // diário do Jasper (diario.js)
    } else if (state === 'settings') {
        ajustesJanela();
    }

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
}

// sai da partida: modo história volta para o mapa das ilhas; Infinito e Difícil voltam para a escolha de modo
function voltaIlhas(aoTrocar) {
    const tela = modoJogo === 'historia' ? 'ilhas' : 'modos';
    trocaTela(tela, 'iris', () => { if (aoTrocar) aoTrocar(); if (tela === 'ilhas') ilhasAbre(); }, { focoNovo: focoVoltaIlhas() });
}

// foco da bolinha (transicao.js) numa ilha do mapa: { x, y, r }
function focoIlha(k) { return () => { const r = mapaPos(k); return { x: r.x, y: r.y, r: r.w * 0.5 }; }; }


// toques no menu e nas telas de loja / configurações
function menuTap(x, y) {
    if (state === 'menu') {
        if (conqTocouBotao(x, y)) { trocaTela('conquistas', 'fade', null, { mudo: true }); sfx('toque'); return; }   // troféu (conquistas.js)
        const alvo = mapMenuHit(x, y);   // ilha tocada no mapa (menu-mapa.js)
        if (alvo === 'play') { trocaTela('modos', 'iris', null, { foco: focoIlha('play') }); sfx('toque'); }   // abre a escolha de modo (ilhas.js)
        else if (alvo === 'shop') {   // bolinha de desenho animado fechando na ilha da Taverna (transicao.js)
            trocaTela('shop', 'iris', tavAbre, { foco: focoIlha('shop') });
            sfx('toque'); sfx('portaTaverna');
        }
        else if (alvo) { trocaTela(alvo, 'iris', null, { foco: focoIlha(alvo) }); sfx('toque'); }   // Ajustes: bolinha com zoom na ilha
        return;
    }
    if (state === 'modos') { modosTap(x, y); return; }   // escolha de modo (ilhas.js)
    if (state === 'historia') { histTap(x, y); return; }   // livro da abertura / do final (historia.js)
    if (state === 'shop') { tavTap(x, y); return; }   // taverna (taverna.js)
    if (state === 'livro') { livroTap(x, y); return; }   // livro dos chefes (conquistas.js)
    if (state === 'diario') { diarioTap(x, y); return; }   // diário do Jasper (diario.js)
    const P = panelRect();
    const closeX = P.x + P.w - 34, closeY = P.y + 34;
    if (state === 'settings' && ajIdiomaAberto) { ajustesTap(x, y, P); return; }   // lista de idiomas aberta: o toque só escolhe/fecha
    if (state === 'settings' && credTap(x, y)) return;   // créditos em tela cheia (creditos.js)
    if (Math.hypot(x - closeX, y - closeY) < 32 || !inRect(x, y, P)) {
        if (state === 'settings') { ajTela = 'ajustes'; ajIdiomaAberto = false; }
        if (state === 'settings') trocaTela('menu', 'iris', null, { focoNovo: focoIlha('settings') });   // volta abrindo na ilha
        else trocaTela('menu', 'fade');
        sfx('toque');
        return;
    }
    if (state === 'conquistas' && conqTelaTap(x, y)) return;   // selos, Livro dos Chefes e Diário do Jasper (conquistas.js)
    if (state === 'settings') ajustesTap(x, y, P);
}
// toques dentro do pergaminho de Ajustes (tela de Ajustes do menu e Ajustes da pausa)
function ajustesTap(x, y, P) {
    const A = ajustesGeom(P);
    if (ajIdiomaAberto) {   // lista de idiomas aberta: escolher um ou fechar
        const b = A.lista.itens.find(b => inRect(x, y, b));
        if (b && b.id !== idioma) mudaIdioma(b.id);   // (idioma.js)
        if (!b && inRect(x, y, A.idioma)) { /* tocou no campo: só fecha */ }
        ajIdiomaAberto = false; sfx('toque');
        return;
    }
    // tocar no alto-falante muta na hora (e tocar de novo volta ao volume de antes)
    const ic = A.sliders.find(s => Math.abs(x - s.icX) < s.r * 1.5 && Math.abs(y - s.y) < s.toque);
    if (ic && typeof Som !== 'undefined') { ajMutaTroca(ic.tipo); return; }
    const sl = A.sliders.find(s => x > s.x0 - s.r - 14 && x < s.x1 + s.r + 14 && Math.abs(y - s.y) < s.toque);
    if (sl) { ajArraste = sl.tipo; ajArrasta(x); return; }   // começa a arrastar (o pointermove continua)
    if (inRect(x, y, A.idioma)) { ajIdiomaAberto = true; ajIdiomaT = clock; sfx('toque'); return; }
    if (inRect(x, y, A.vibra)) { vibraTroca(); sfx('toque'); return; }
    if (inRect(x, y, A.creditos)) { credAbre(); sfx('toque'); return; }
    if (inRect(x, y, A.progresso)) { setTimeout(progAbreJanela, 60); sfx('toque'); return; }   // guardar e trazer o progresso (numeros.js)
}
// arrastando o controle de volume: anda de 10 em 10%
function ajArrasta(x) {
    if (!ajArraste || typeof Som === 'undefined') return;
    const s = ajustesGeom(panelRect()).sliders.find(s => s.tipo === ajArraste);
    const antes = Som.volume(s.tipo);
    const v = Som.volume(s.tipo, (x - s.x0) / (s.x1 - s.x0));
    if (v !== antes) Som.tocar('toque', s.tipo === 'musica' ? { musica: true } : null);   // ouve na hora como ficou o volume (o da música toca no canal da música)
}
function ajSolta() { ajArraste = null; }
function ajMutaTroca(tipo) {
    const k = 'pirateVolAntes_' + tipo, atual = Som.volume(tipo);
    if (atual > 0) {
        try { localStorage.setItem(k, atual); } catch (e) { }
        Som.volume(tipo, 0);
    } else {
        let antes = 1;
        try { const v = Number(localStorage.getItem(k)); if (v > 0) antes = v; } catch (e) { }
        Som.volume(tipo, antes);
    }
    sfx('toque');   // (com os efeitos no zero não se ouve, como deve ser)
}

// ---------- tela de Ajustes: volume da música, volume dos efeitos, idioma e créditos ----------
// Cada volume fica num "cartão" próprio: nome à esquerda e porcentagem à direita na linha de cima,
// alto-falante e trilho com o pino na linha de baixo (assim o nome nunca fica atrás do pino).
// Arranjo (2026-12-15, pedido dele): Música, Efeitos, Idioma (campo que abre uma lista), Vibração (chave) e Créditos embaixo.
// O espaço que sobra é dividido igualmente entre os blocos.
function ajustesGeom(P) {
    const cx = P.x + P.w / 2;
    const r = Math.min(P.w * 0.05, 20), fs = Math.min(P.w * 0.056, 21);
    const cardX = P.x + P.w * 0.135, cardW = P.w * 0.73;   // folga até a borda rasgada do pergaminho
    const topo = P.y + P.h * 0.195, fim = P.y + P.h * 0.915;
    let cardH = Math.max(P.h * 0.125, fs * 1.3 + r * 3.2);
    const secH = Math.min(P.h * 0.05, 30);                 // título "Idioma"
    const campoH = Math.min(P.h * 0.085, 54);               // campo do idioma
    const vibH = Math.min(P.h * 0.085, 54);                // linha da vibração
    const credH = Math.min(P.h * 0.075, 48), credW = P.w * 0.355;
    const fixo = () => 2 * cardH + secH + campoH + vibH + credH;
    if (fixo() > (fim - topo) * 0.92) cardH = Math.max(fs * 1.15 + r * 2.5, cardH - (fixo() - (fim - topo) * 0.92) / 2);
    const gap = Math.max(4, (fim - topo - fixo()) / 5);    // 5 vãos: entre os cartões, antes do idioma, antes da vibração, antes dos créditos (+ 1 dividido em cima/embaixo)
    let y = topo + gap * 0.5;
    const sliders = [['musica', 'Música'], ['efeitos', 'Efeitos sonoros']].map(([tipo, nome]) => {
        const y0 = y; y += cardH + gap;
        const icX = cardX + r * 1.35;
        return { tipo: tipo, nome: nome, card: { x: cardX, y: y0, w: cardW, h: cardH }, fs: fs,
            txtY: y0 + cardH * 0.26, y: y0 + cardH * 0.64,
            icX: icX, x0: icX + r * 2.1, x1: cardX + cardW - r * 1.75,
            r: r, toque: Math.max(24, cardH * 0.4) };
    });
    const txtIdioma = y + secH * 0.5; y += secH;
    const idiomaR = { x: cardX, y: y, w: cardW, h: campoH }; y += campoH + gap;
    const vibra = { x: cardX, y: y, w: cardW, h: vibH }; y += vibH + gap;
    const progresso = { x: cardX, y: y, w: credW, h: credH }, creditos = { x: cardX + cardW - credW, y: y, w: credW, h: credH };
    // lista de idiomas: abre para baixo se couber no pergaminho, senão para cima
    const linhaH = Math.min(campoH * 0.92, 46), listaH = IDIOMAS.length * linhaH + 12;
    let ly = idiomaR.y + idiomaR.h + 4;
    if (ly + listaH > P.y + P.h - 10) ly = idiomaR.y - 4 - listaH;
    const itens = IDIOMAS.map((l, i) => ({ id: l.id, nome: l.nome, bandeira: l.bandeira, x: cardX + 6, y: ly + 6 + i * linhaH, w: cardW - 12, h: linhaH }));
    return { sliders: sliders, txtIdioma: txtIdioma, idioma: idiomaR, vibra: vibra, creditos: creditos, progresso: progresso,
        lista: { x: cardX, y: ly, w: cardW, h: listaH, itens: itens, paraCima: ly < idiomaR.y } };
}
// título de seção com risquinhos e pontinhos dos dois lados (igual ao do livro da taverna)
function ajSecao(txt, cx, y, fs, largura) {
    uiTxt(txt, cx, y, fs, '#4a2a10', '#F4E6BC', FONTE_TXT, 4);
    ctx.font = fs + 'px ' + FONTE_TXT; const tw = ctx.measureText(txt).width;
    ctx.save(); ctx.strokeStyle = 'rgba(90,55,20,0.6)'; ctx.fillStyle = 'rgba(90,55,20,0.7)'; ctx.lineWidth = 2;
    for (const d of [-1, 1]) {
        const x1 = cx + d * (tw / 2 + 10), x2 = cx + d * Math.max(tw / 2 + 22, largura / 2);
        ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x2, y); ctx.stroke();
        ctx.beginPath(); ctx.arc(x2 + d * 4, y, 2.6, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
}
function desenhaAjustes(P) {
    const A = ajustesGeom(P), cx = P.x + P.w / 2;
    for (const s of A.sliders) desenhaSlider(P, s);
    ajSecao('Idioma', cx, A.txtIdioma, Math.min(P.w * 0.062, 24), P.w * 0.71);
    // campo do idioma: bandeira + nome do atual e a seta (vira para cima quando a lista está aberta)
    const atual = IDIOMAS.find(l => l.id === idioma) || IDIOMAS[0];
    ajCartao(A.idioma, ajIdiomaAberto);
    ajLinhaIdioma(atual, A.idioma, true);
    ajSetinha(A.idioma.x + A.idioma.w - A.idioma.h * 0.5, A.idioma.y + A.idioma.h / 2, A.idioma.h * 0.17, ajIdiomaAberto);
    // vibração: nome à esquerda e chave à direita
    const V = A.vibra;
    ajCartao(V, false);
    ajIconeVibra(V.x + V.h * 0.68, V.y + V.h / 2, Math.min(14, V.h * 0.26), vibraLigada);
    let vf = Math.min(P.w * 0.056, 21); ctx.font = vf + 'px ' + FONTE_TXT;
    const vw = ctx.measureText(tr('Vibração')).width, vMax = V.w - V.h * 3.4;
    if (vw > vMax) vf *= vMax / vw;
    ctx.save(); ctx.textAlign = 'left';
    ajTxtEsq('Vibração', V.x + V.h * 1.3, V.y + V.h / 2 + 1, vf, '#4a2a10', '#F4E6BC');
    ctx.restore();
    ajChave(V.x + V.w - V.h * 0.88, V.y + V.h / 2, V.h * 0.5, vibraLigada);
    // botões Progresso e Créditos: tábuas de madeira com aro dourado
    const C = A.creditos;
    for (const [C, txt] of [[A.progresso, 'Progresso'], [A.creditos, 'Créditos']]) {
    ctx.save();
    if (placaPinta(C.x, C.y, C.w, C.h)) botaoMarca(C.x, C.y, C.w, C.h, 9);
    else {
    ctx.fillStyle = 'rgba(20,10,4,0.35)'; rrect(C.x + 1.5, C.y + 4, C.w, C.h, 12); ctx.fill();
    const g = ctx.createLinearGradient(0, C.y, 0, C.y + C.h);
    g.addColorStop(0, '#B07A44'); g.addColorStop(1, '#5E381C');
    ctx.fillStyle = g; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3;
    rrect(C.x, C.y, C.w, C.h, 12); ctx.fill(); ctx.stroke(); botaoMarca(C.x, C.y, C.w, C.h, 12);
    ctx.strokeStyle = '#E0B341'; ctx.lineWidth = 1.8;
    rrect(C.x + 4, C.y + 4, C.w - 8, C.h - 8, 9); ctx.stroke();
    }
    ctx.restore();
    let fs = Math.min(C.h * 0.48, 20);
    ctx.font = fs + 'px ' + FONTE_TXT;
    const tw = ctx.measureText(txt).width;
    if (tw > C.w * 0.82) fs *= C.w * 0.82 / tw;
    uiTxt(txt, C.x + C.w / 2, C.y + C.h / 2 + 1, fs, '#FFE9A8', '#2a1a10', FONTE_TXT, 4);
    }
    // versão instalada, embaixo dos botões (vem do sw.js; aberto direto do computador não aparece)
    if (window.VERSAO_JOGO) {
        ctx.save(); ctx.globalAlpha = 0.75;
        const vf = Math.min(P.w * 0.032, 14); ctx.font = vf + 'px ' + FONTE_TXT;
        ajTxtEsq(window.VERSAO_JOGO, cx - ctx.measureText(window.VERSAO_JOGO).width / 2, C.y + C.h + vf * 0.95, vf, '#F4E6BC', '#2a1a10');
        ctx.restore();
    }
    // lista de idiomas aberta: por cima de tudo, desenrolando como um pergaminho
    if (ajIdiomaAberto) {
        const L = A.lista, u = Math.min(1, (clock - ajIdiomaT) / 0.16), e = 1 - Math.pow(1 - u, 3);
        ctx.save();
        ctx.fillStyle = 'rgba(20,10,4,0.25)'; ctx.fillRect(P.x, P.y, P.w, P.h);   // escurece o resto do pergaminho
        const hh = L.h * e, yy = L.paraCima ? L.y + L.h - hh : L.y;
        ctx.beginPath(); ctx.rect(L.x - 6, yy - 6, L.w + 12, hh + 14); ctx.clip();
        ctx.fillStyle = 'rgba(30,15,5,0.35)'; rrect(L.x + 2, L.y + 5, L.w, L.h, 12); ctx.fill();
        const gl = ctx.createLinearGradient(0, L.y, 0, L.y + L.h);
        gl.addColorStop(0, '#FBF1D3'); gl.addColorStop(1, '#EBD8A6');
        ctx.fillStyle = gl; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3;
        rrect(L.x, L.y, L.w, L.h, 12); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = 'rgba(122,74,20,0.5)'; ctx.lineWidth = 1.5; rrect(L.x + 4, L.y + 4, L.w - 8, L.h - 8, 9); ctx.stroke();
        for (const b of L.itens) {
            const sel = b.id === idioma;
            if (sel) { ctx.fillStyle = '#F2C14E'; ctx.strokeStyle = '#7a4a14'; ctx.lineWidth = 2; rrect(b.x, b.y + 2, b.w, b.h - 4, 8); ctx.fill(); ctx.stroke(); }
            ajLinhaIdioma(b, b, false, sel);
        }
        ctx.restore();
    }
}
// cartão claro de pergaminho (mesmo dos volumes); 'ativo' = contorno mais forte
function ajCartao(R, ativo) {
    ctx.save();
    ctx.fillStyle = ativo ? 'rgba(255,246,220,0.75)' : 'rgba(120,75,30,0.13)';
    ctx.strokeStyle = ativo ? '#7a4a14' : 'rgba(90,55,20,0.45)'; ctx.lineWidth = ativo ? 2.6 : 2;
    rrect(R.x, R.y, R.w, R.h, 12); ctx.fill(); ctx.stroke();
    ctx.restore();
}
function ajTxtEsq(txt, x, y, fs, col, contorno) {   // texto alinhado à esquerda com contorno (uiTxt é centralizado)
    ctx.font = fs + 'px ' + FONTE_TXT; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    ctx.lineWidth = 3; ctx.strokeStyle = contorno; ctx.strokeText(txt, x, y);
    ctx.fillStyle = col; ctx.fillText(txt, x, y);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
// bandeira + nome do idioma numa linha (no campo ou na lista)
function ajLinhaIdioma(l, R, campo, sel) {
    const fh = R.h * (campo ? 0.46 : 0.5), fw = fh * 1.5, fx = R.x + (campo ? R.h * 0.32 : 10);
    desenhaBandeira(ctx, l.bandeira, fx, R.y + (R.h - fh) / 2, fw, fh);   // (idioma.js)
    let fs = Math.min(R.h * 0.46, campo ? 22 : 20);
    const tx = fx + fw + 10, maxW = R.x + R.w - (campo ? R.h * 1.1 : 12) - tx;
    ctx.font = fs + 'px ' + FONTE_TXT;
    const tw = ctx.measureText(l.nome).width; if (tw > maxW) fs *= maxW / tw;
    ajTxtEsq(l.nome, tx, R.y + R.h / 2 + 1, fs, sel ? '#4a1a06' : '#4a2a10', sel ? '#FFE9A8' : '#F4E6BC');
}
// botãozinho redondo de madeira com a seta para baixo (ou para cima, aberto)
function ajSetinha(x, y, s, cima) {
    uiRedondo(x, y, s * 1.9, false);
    ctx.save(); ctx.translate(x, y + (cima ? -1 : 1)); if (cima) ctx.scale(1, -1);
    for (const [pad, c] of [[2.2, '#2a1a10'], [0, '#F6EBC8']]) {
        ctx.fillStyle = c; ctx.beginPath();
        ctx.moveTo(-s - pad, -s * 0.45 - pad * 0.6); ctx.lineTo(s + pad, -s * 0.45 - pad * 0.6); ctx.lineTo(0, s * 0.65 + pad); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
}
// celularzinho creme com tremidas dos lados (some as tremidas quando desligada)
function ajIconeVibra(x, y, s, liga) {
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.fillStyle = '#F6EBC8'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 2.5;
    rrect(x - s * 0.6, y - s, s * 1.2, s * 2, s * 0.28); ctx.fill(); ctx.stroke();   // o celular
    ctx.fillStyle = '#2a1a10'; ctx.beginPath(); ctx.arc(x, y + s * 0.68, s * 0.14, 0, Math.PI * 2); ctx.fill();   // botão
    rrect(x - s * 0.38, y - s * 0.75, s * 0.76, s * 1.15, s * 0.1); ctx.fill();   // tela
    if (liga) for (const d of [-1, 1]) for (const [lw, c] of [[4.5, '#2a1a10'], [2, '#F6EBC8']]) {   // tremidas
        ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath();
        ctx.moveTo(x + d * s * 1.0, y - s * 0.6); ctx.lineTo(x + d * s * 1.35, y - s * 0.25); ctx.lineTo(x + d * s * 1.0, y + s * 0.1); ctx.lineTo(x + d * s * 1.35, y + s * 0.45); ctx.stroke();
    }
    ctx.restore();
}
// chave liga/desliga: trilho de madeira, pino de latão; verde quando ligada
function ajChave(x, y, h, liga) {
    const w = h * 1.9, rr = h / 2;
    ctx.save();
    ctx.fillStyle = liga ? '#4E8F3A' : '#6a5a4a'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 2.5;
    rrect(x - w / 2, y - rr, w, h, rr); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(0,0,0,0.18)'; rrect(x - w / 2 + 3, y - rr + 3, w - 6, h * 0.35, rr * 0.6); ctx.fill();
    ctx.restore();
    uiRedondo(x + (liga ? w / 2 - rr : -w / 2 + rr), y, rr * 0.95, false);
    ctx.save(); ctx.fillStyle = '#E0B341'; ctx.beginPath(); ctx.arc(x + (liga ? w / 2 - rr : -w / 2 + rr), y, rr * 0.27, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
// cartão de volume: nome e porcentagem em cima; alto-falante, trilho com 11 marquinhas (0 a 100) e pino embaixo
function desenhaSlider(P, s) {
    const v = typeof Som !== 'undefined' ? Som.volume(s.tipo) : 1, K = s.card;
    ctx.save();                                                                      // o cartão
    ctx.fillStyle = 'rgba(120,75,30,0.13)'; ctx.strokeStyle = 'rgba(90,55,20,0.45)'; ctx.lineWidth = 2;
    rrect(K.x, K.y, K.w, K.h, 12); ctx.fill(); ctx.stroke();
    ctx.restore();
    // nome (à esquerda) e porcentagem (à direita), na linha de cima
    const pctTxt = Math.round(v * 100) + '%';
    ctx.font = s.fs + 'px ' + FONTE_NUM; const pw = ctx.measureText('100%').width;
    let fs = s.fs; ctx.font = fs + 'px ' + FONTE_TXT;
    const nx = K.x + K.w * 0.06, maxN = K.w * 0.88 - pw - 10, nw = ctx.measureText(s.nome).width;
    if (nw > maxN) fs *= maxN / nw;
    ctx.font = fs + 'px ' + FONTE_TXT;
    uiTxt(s.nome, nx + Math.min(nw, maxN) / 2, s.txtY, fs, '#4a2a10', '#F4E6BC', FONTE_TXT, 4);
    ctx.font = s.fs + 'px ' + FONTE_NUM; const tw = ctx.measureText(pctTxt).width;
    uiTxt(pctTxt, K.x + K.w * 0.94 - tw / 2, s.txtY + 1, s.fs, v > 0 ? '#4a2a10' : '#8a1c14', '#F4E6BC', FONTE_NUM, 3);
    // alto-falante e trilho
    drawIcon(v > 0 ? 'som' : 'mudo', s.icX, s.y, s.r * 1.7);
    const th = Math.max(8, s.r * 0.55), kx = s.x0 + (s.x1 - s.x0) * v;
    ctx.save();
    ctx.fillStyle = '#5E381C'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 2.5;     // trilho vazio
    rrect(s.x0 - th / 2, s.y - th / 2, s.x1 - s.x0 + th, th, th / 2); ctx.fill(); ctx.stroke();
    if (v > 0) {                                                                     // parte cheia, dourada
        const g = ctx.createLinearGradient(0, s.y - th / 2, 0, s.y + th / 2);
        g.addColorStop(0, '#FFE08A'); g.addColorStop(1, '#C98B1E');
        ctx.fillStyle = g;
        rrect(s.x0 - th / 2 + 2, s.y - th / 2 + 2, kx - s.x0 + th - 4, th - 4, th / 2 - 2); ctx.fill();
    }
    ctx.strokeStyle = 'rgba(90,55,20,0.7)'; ctx.lineWidth = 1.6;                    // marquinhas de 10 em 10
    for (let i = 0; i <= 10; i++) {
        const mx = s.x0 + (s.x1 - s.x0) * i / 10, mh = i % 5 === 0 ? 6 : 3.5;
        ctx.beginPath(); ctx.moveTo(mx, s.y + th / 2 + 3); ctx.lineTo(mx, s.y + th / 2 + 3 + mh); ctx.stroke();
    }
    ctx.restore();
    uiRedondo(kx, s.y, s.r * (ajArraste === s.tipo ? 1.12 : 1));                     // pino (cresce um pouco quando arrasta)
    ctx.save(); ctx.fillStyle = '#E0B341'; ctx.beginPath(); ctx.arc(kx, s.y, s.r * 0.28, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}

// ---------- botões do fim de jogo ----------
// cartão do fim: mais alto na vitória do modo história (cabe a frase da história)
// celular deitado: não cabe tudo empilhado, então o cartão fica largo e os botões vão para os lados dele
function fimDeitado() { return W > H && H < 560; }
function fimCardLargura() { return fimDeitado() ? Math.min(W - 280, modoJogo === 'historia' && ilhaResultado === 'vitoria' ? 520 : 320) : Math.min(W * 0.8, 320); }
function fimCardAltura() { return fimDeitado() ? Math.min(H - 118, modoJogo === 'historia' && ilhaResultado === 'vitoria' ? 316 : 190) : modoJogo === 'historia' && ilhaResultado === 'vitoria' ? 270 + FIM_ESTRELAS_H + fimCardHistExtra() : 190; }
// altura do letreiro do fim: sobe quando o cartão + botões (com o nome embaixo) não cabem na tela
function fimBaseY() {
    if (fimDeitado()) return 46;
    const precisa = 62 + fimCardAltura() + 72 + 32 + 36;
    return Math.max(H * 0.16, Math.min(H * 0.34, H - 8 - precisa));
}
function fimBotoes() {
    const ch = fimCardAltura(), cy = fimBaseY() + 62 + ch / 2, y = cy + ch / 2 + 72, r = 32;   // abaixo da moldura do quadro
    if (fimDeitado()) { const d = fimCardLargura() / 2 + 70; return { menu: { x: W / 2 - d, y: cy, r: r }, denovo: { x: W / 2 + d, y: cy, r: r } }; }
    if (compTem()) { const d = Math.min(112, W * 0.29); return { menu: { x: W / 2 - d, y: y, r: r }, comp: { x: W / 2, y: y, r: r }, denovo: { x: W / 2 + d, y: y, r: r } }; }   // com o Compartilhar no meio (compartilha.js)
    return { menu: { x: W / 2 - 70, y: y, r: r }, denovo: { x: W / 2 + 70, y: y, r: r } };
}
const iconesFim = { menu: new Image(), denovo: new Image() };
iconesFim.menu.src = 'assets/images/interface/icone-menu.png';   // botão Menu (o mesmo em todos os modos)
iconesFim.denovo.src = 'assets/images/interface/icone-denovo.png';
function desenhaIconeFim(ic, x, y, r) {
    const im = iconesFim[ic];
    if (im && ok(im)) {                                         // arte do ícone
        const caixa = r * 1.3, s = caixa / Math.max(im.naturalWidth, im.naturalHeight);
        const w = im.naturalWidth * s, h = im.naturalHeight * s;
        ctx.drawImage(im, x - w / 2, y - h / 2 + 1, w, h);
        return;
    }
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = '#F6EBC8'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    const k = r / 32;
    if (ic === 'menu') {                                  // casinha (sem a imagem)
        ctx.beginPath();
        ctx.moveTo(-15 * k, -1 * k); ctx.lineTo(0, -15 * k); ctx.lineTo(15 * k, -1 * k);
        ctx.lineTo(11 * k, -1 * k); ctx.lineTo(11 * k, 13 * k); ctx.lineTo(-11 * k, 13 * k); ctx.lineTo(-11 * k, -1 * k); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#6A4020'; ctx.beginPath(); ctx.rect(-4 * k, 3 * k, 8 * k, 10 * k); ctx.fill(); ctx.stroke();   // porta
    } else if (ic === 'proxima') {                        // seta para a frente (próxima ilha)
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-14 * k, -6 * k); ctx.lineTo(2 * k, -6 * k); ctx.lineTo(2 * k, -15 * k); ctx.lineTo(16 * k, 0);
        ctx.lineTo(2 * k, 15 * k); ctx.lineTo(2 * k, 6 * k); ctx.lineTo(-14 * k, 6 * k); ctx.closePath();
        ctx.fill(); ctx.stroke();
    } else {                                              // seta em loop
        const R = 12 * k;
        ctx.lineWidth = 9 * k; ctx.strokeStyle = '#2a1a10';
        ctx.beginPath(); ctx.arc(0, 1 * k, R, -Math.PI * 0.35, Math.PI * 1.45); ctx.stroke();
        ctx.lineWidth = 4.5 * k; ctx.strokeStyle = '#F6EBC8';
        ctx.beginPath(); ctx.arc(0, 1 * k, R, -Math.PI * 0.35, Math.PI * 1.45); ctx.stroke();
        // ponta da seta
        const a = -Math.PI * 0.35, px = Math.cos(a) * R, py = 1 * k + Math.sin(a) * R;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(px + 9 * k, py - 1 * k); ctx.lineTo(px - 3 * k, py - 9 * k); ctx.lineTo(px - 2 * k, py + 7 * k); ctx.closePath();
        ctx.fillStyle = '#F6EBC8'; ctx.fill(); ctx.stroke();
    }
    ctx.restore();
}

function render() {
    botoesZera(); poseQuadro++;
    if (state !== 'play' || !W) ctx.clearRect(0, 0, W, H);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (state !== 'play') { drawMenu(); return; }

    const parada = paused || (over && clock - overEm > 12);   // pausa (e fim de partida esquecido na tela): a cena vira foto (leve.js)
    if (!fotoCena(parada)) { partidaPinta(); if (parada) fotoGuarda(); }
    conqDesenhaAviso();   // "Conquista desbloqueada!"
    fimPinta();
}
function partidaPinta() {
    ctx.save();   // tremor: mexe o cenário inteiro (o save fecha antes do botão de pausa)
    if (tremor > 0 && !paused) ctx.translate(Math.sin(clock * 83) * tremor * TREMOR_PX, Math.cos(clock * 67) * tremor * TREMOR_PX * 0.6);
    finalCamera();   // golpe final: chega perto do chefe (impacto.js)

    const tapado = chefeTapaTudo();   // (chefes.js) na luta, o cenário do chefe cobre o mar inteiro
    if (!tapado) drawBackground();
    if (!tapado && typeof chegadaClima === 'function') chegadaClima();   // modo história: clima da ilha por cima do mar (historia.js)
    if (!tapado) climaFundo();   // chuva, neblina e tempestade no Infinito e no Difícil (clima.js)
    drawBossBackground();   // fundo do chefe (chefes.js)
    fechoLuta();   // última ilha do capítulo: raios de sol (reage.js)
    furiaFundo();   // metade da vida: aura e cenário em fúria (impacto.js)
    drawBigScore();   // pontos grandes e apagados, na frente do cenário e atrás de tudo
    drawShip();
    drawFoam();
    if (!tapado) marLuz(ctx, W, H, clock);   // luz da hora no convés (fundo-mar.js)
    if (!tapado) { climaFrente(); chegadaFrente(); }
    espFundo();   // frio nas bordas (barris.js)
    especialFundo();   // (especial.js)
    drawSereia();
    entradaDesenha();   // o chefe se impõe (cena.js)
    // Guardiões e letreiros ficam ATRÁS dos barris: o jogador precisa ver sempre o símbolo de quem está descendo
    subDesenha();   // subchefe da ilha (subchefes.js)
    if (!over) { drawBossLetreiros(); subLetreiros(); }

    for (const e of enemies) {
        if (e.kind === 'concha') drawShell(e);
        else if (e.kind === 'capanga') drawCapanga(e);
        else if (e.kind === 'moedinha') drawMoedinha(e);
        else if (e.kind === 'peixe') drawPeixe(e);
        else if (e.kind === 'aguaviva') drawAguaViva(e);
        else if (e.kind === 'bolha') drawBolha(e);
        else if (e.kind === 'coco') drawCoco(e);
        else if (e.kind === 'faisca') drawFaisca(e);
        else if (e.kind === 'nota') drawNota(e);
        else if (e.kind === 'vodu') drawVodu(e);
        else if (e.kind === 'barrilmed') drawBarrilMed(e);
        else if (e.kind === 'perola') drawPerola(e);
        else drawBarrel(e.x, e.y, e.sym, e.seed, e);
    }
    drawGoldCoin();   // moeda do Modo Ouro caindo
    drawBalls();
    espFrente();   // explosão, gelo e maldição (barris.js)
    drawBossFX();

    for (const d of debris) {
        ctx.save();
        const life = d.life || 0.9;
        ctx.globalAlpha = Math.max(0, Math.min(1, (life - d.t) / (life * 0.4)));
        ctx.translate(d.x, d.y);
        ctx.rotate(d.rot);
        if (d.pts) {
            ctx.beginPath();
            ctx.moveTo(d.pts[0].x, d.pts[0].y);
            for (let i = 1; i < d.pts.length; i++) ctx.lineTo(d.pts[i].x, d.pts[i].y);
            ctx.closePath();
            ctx.clip();
            ctx.drawImage(d.img || barrelImg, -d.bw / 2 - d.cx, -d.bh / 2 - d.cy, d.bw, d.bh);
        } else if (d.bub) {
            ctx.strokeStyle = '#F6EBC8';
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(0, 0, d.bub, 0, Math.PI * 2); ctx.stroke();
        } else if (d.round) {
            ctx.fillStyle = d.col;
            ctx.beginPath(); ctx.arc(0, 0, d.dw / 2, 0, Math.PI * 2); ctx.fill();
        } else {
            ctx.fillStyle = d.col || '#9a6a3a';
            ctx.strokeStyle = '#3b2a1a';
            ctx.lineWidth = 2;
            ctx.fillRect(-d.dw / 2, -d.dh / 2, d.dw, d.dh);
            ctx.strokeRect(-d.dw / 2, -d.dh / 2, d.dw, d.dh);
        }
        ctx.restore();
    }

    for (const p of pops) {
        if (ok(ESTOURO_V)) { estouroVideo(p); continue; }
        if (p.t >= 0.4) continue;
        if (ok(fxImgs.explosao)) {
            const u = p.t / 0.4, sz = 70 + u * 60;
            ctx.globalAlpha = 1 - u * u;
            ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot || 0);
            ctx.drawImage(fxImgs.explosao, -sz / 2, -sz / 2, sz, sz);
            ctx.restore(); ctx.globalAlpha = 1;
            continue;
        }
        ctx.globalAlpha = 1 - p.t / 0.4;
        ctx.strokeStyle = '#E0B341';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 30 + p.t * 120, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
    }

    ctx.textAlign = 'center';
    ctx.font = '26px ' + FONTE_NUM;
    for (const f of floaters) {
        ctx.globalAlpha = 1 - f.t / 0.8;
        const fy = f.y - f.t * 60;
        ctx.lineWidth = 5;
        ctx.strokeStyle = '#3b2a1a';
        ctx.strokeText(f.text, f.x, fy);
        ctx.fillStyle = f.col || '#E0B341';
        ctx.fillText(f.text, f.x, fy);
        ctx.globalAlpha = 1;
    }

    // moedas caindo no baú
    for (const c of coins) {
        if (c.t < 0) continue;
        const tgt = chestTarget();
        const u = c.t / COIN_TIME;
        const e = u * u * (3 - 2 * u);
        const cx = c.sx + (tgt.x - c.sx) * e;
        const cy = c.sy + (tgt.y - c.sy) * e - Math.sin(u * Math.PI) * 40;
        const sc = u > 0.75 ? 1 - ((u - 0.75) / 0.25) * 0.5 : 1;
        ctx.save();
        ctx.globalAlpha = u > 0.85 ? Math.max(0, (1 - u) / 0.15) : 1;
        ctx.translate(cx, cy);
        ctx.scale(sc * (0.25 + 0.75 * Math.abs(Math.cos(c.t * 12))), sc);
        drawCoin(0, 0, 13);
        ctx.restore();
    }

    impactoDesenha();   // golpe final e parry no último instante (impacto.js)
    espadaDesenhaImpactos();   // o elemento da espada explode no alvo (espadas.js)
    drawGoldOverlay();   // tela dourada do Modo Ouro
    rumDesenhaEfeitos();   // câmera lenta do Rum de Tempo (rum.js)
    ghosts.forEach(g => { if (!espadaTraco(g.pts, Math.max(g.a, 0))) drawStroke(g.pts, '#E0B341', Math.max(g.a, 0)); });   // a espada equipada muda o traço (espadas.js)
    if (!espadaTraco(current, 1)) drawStroke(current, '#E0B341', 1);

    const HO = hudOuroPos();
    drawCoin(HO.x, HO.y, 12 + coinBump * 30);
    ctx.font = '24px ' + FONTE_NUM;
    const txtOuro = String(shownGold * MOEDA_VALE), gw = ctx.measureText(txtOuro).width;
    uiTxt(txtOuro, HO.x + 18 + gw / 2, HO.y + 1, 24, '#F6EBC8', '#2a1a10', FONTE_NUM, 5);
    // vidas: coração cheio ou vazio
    const hs = 30, hgap = 6;
    const vermelhas = lives - livesOuro;                // pode ter meio coração (cura do infinito)
    const cheiosV = Math.ceil(vermelhas - 1e-6);
    const nHearts = Math.max(3, cheiosV + livesOuro);   // 4º coração aparece com o Rum de Vida (rum.js)
    const heartGold = coracaoOuroImg(), bate = tensaoLiga() ? tensaoBate() : 0;   // na última vida, o coração bate
    ctx.globalAlpha = hudClareia();
    for (let i = 0; i < nHearts; i++) {
        const hx = W - 16 - hs / 2 - i * (hs + hgap);   // da direita para a esquerda
        const j = nHearts - 1 - i;                      // posição a partir da esquerda: vermelhos, depois dourados
        let tipo = 'vazio', parte = 1;
        if (j < cheiosV) { tipo = 'vermelho'; parte = Math.min(1, vermelhas - j); }
        else if (j < cheiosV + livesOuro) tipo = 'ouro';
        const hy = 38 - hs / 2 - 6;
        const pulsa = bate > 0.02 && tipo !== 'vazio';
        if (pulsa) { const z = 1 + 0.22 * bate; ctx.save(); ctx.translate(hx, hy + hs / 2); ctx.scale(z, z); ctx.translate(-hx, -hy - hs / 2); }
        if (ok(heartFullImg) && ok(heartEmptyImg)) {
            if (tipo === 'vazio' || parte < 1) ctx.drawImage(heartEmptyImg, hx - hs / 2, hy, hs, hs);
            const img = tipo === 'ouro' ? (heartGold || heartFullImg) : heartFullImg;
            if (tipo !== 'vazio') {
                if (parte < 1) {   // meio coração: só a metade esquerda
                    const iw = img.width || img.naturalWidth, ih = img.height || img.naturalHeight;
                    ctx.drawImage(img, 0, 0, iw * parte, ih, hx - hs / 2, hy, hs * parte, hs);
                } else ctx.drawImage(img, hx - hs / 2, hy, hs, hs);
            }
        } else if (tipo !== 'vazio') {
            ctx.textAlign = 'center';
            ctx.font = '22px ' + FONTE_TXT;
            ctx.fillStyle = tipo === 'ouro' ? '#F2C14E' : '#C0392B';
            ctx.fillText(parte < 1 ? '♡' : '♥', hx, 38);
        }
        if (pulsa) ctx.restore();
    }
    ctx.globalAlpha = 1;

    ctx.restore();   // fim do tremor
    tensaoDesenha();   // última vida (cena.js)
    if (danoFlash > 0) {   // borda vermelha ao perder vida
        const a = Math.min(1, danoFlash / 0.45) * 0.55;
        const g = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.75);
        g.addColorStop(0, 'rgba(200,20,10,0)'); g.addColorStop(1, 'rgba(200,20,10,' + a + ')');
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }
    if (typeof tutDesenha === 'function') tutDesenha();   // mãozinha do tutorial (historia.js)
    licaoDesenha();   // lição do contra-ataque (terra.js)
    drawPauseButton();
    armaDesenha();   // arpão voando (arsenal.js)
    rumDesenhaConves();   // botões dos runs no casco (rum.js)
    drawBossUI();   // barra de vida, avisos, névoa (chefes.js)
    ilhaProgressoDesenha();   // quanto falta para o Guardião e o chefe (ilhas.js)
    drawGoldTimer();   // contador do Modo Ouro
}
function fimPinta() {   // o que fica por cima da cena: pausa e fim de partida
    if (paused) drawPauseScreen();
    if (over) {
        const fimU = Math.min(1, (clock - overEm) / 0.3); botoesZera();
        const venceu = ilhaResultado === 'vitoria', naIlha = modoJogo === 'historia';
        if (!venceu && ilhaResultado !== 'fugiu') derrotaMar(clock - overEm);   // (placas.js)
        ctx.fillStyle = 'rgba(8,14,20,' + (0.66 * fimU).toFixed(3) + ')'; ctx.fillRect(0, 0, W, H);
        letreiroCentroY = fimBaseY();
        if (venceu) fechoVitoria(clock - overEm);   // (reage.js)
        if (venceu) vitoriaChuva(clock - overEm);   // (cena.js)
        // cartão de pergaminho com o resultado
        const cw = fimCardLargura(), ch = fimCardAltura(), cx = W / 2, cy = fimBaseY() + 62 + ch / 2;
        janelaAbre('fimcartao', cx, cy, 0.06);
        if (!quadroPinta(cx - cw / 2, cy - ch / 2, cw, ch)) {   // arte (placas.js)
        ctx.fillStyle = 'rgba(30,15,5,0.35)'; rrect(cx - cw / 2 + 2, cy - ch / 2 + 6, cw, ch, 16); ctx.fill();
        const gr = ctx.createLinearGradient(0, cy - ch / 2, 0, cy + ch / 2);
        gr.addColorStop(0, '#EFDDA9'); gr.addColorStop(1, '#D3B878');
        ctx.fillStyle = gr; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 4.5; ctx.lineJoin = 'round';
        rrect(cx - cw / 2, cy - ch / 2, cw, ch, 16); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#8a5a2a'; ctx.lineWidth = 1.8; rrect(cx - cw / 2 + 6, cy - ch / 2 + 6, cw - 12, ch - 12, 12); ctx.stroke();
        }
        if (naIlha && venceu) fimCardHistoria(cx, cy - ch / 2, cw, ch);   // frase da história (historia.js)
        else {
        uiTxt('Pontos', cx, cy - ch / 2 + 32, 22, '#6a4220', '#F4E6BC', FONTE_TXT, 3);
        uiTxt(String(fimConta(score)), cx, cy - ch / 2 + 78, 54, '#4a2a10', '#F4E6BC', FONTE_NUM, 6);
        if (naIlha) { uiTxt(ilhaChefeNome(ilhaAtual), cx, cy - ch / 2 + 118, 22, venceu ? '#1E6A4A' : '#6a4220', '#F4E6BC', FONTE_TXT, 3); }   // nome do chefe da ilha
        else if (score > modoRecordeInicio()) { if (clock - overEm > 1.25) uiTxt('Novo recorde!', cx, cy - ch / 2 + 118, 22, '#8a1c14', '#F4E6BC', FONTE_TXT, 3); }   // depois que os pontos terminam de contar
        else uiTxt('Recorde: ' + modoRecorde(), cx, cy - ch / 2 + 118, 22, '#6a4220', '#F4E6BC', FONTE_TXT, 3);
        }
        const premio = naIlha && venceu ? ilhaPremioEstrelas : 0, mx = cx - (premio ? 42 : 0), my = cy + ch / 2 - 34;
        drawCoin(mx - 38, my, 11);
        uiTxt(String(fimConta(gold * MOEDA_VALE, 0.6)), mx + 4, my + 1, 24, '#4a2a10', '#F4E6BC', FONTE_NUM, 4);
        if (premio) {   // prêmio das estrelas novas
            uiTxt('+' + premio, cx + 40, my + 1, 20, '#B8301E', '#F4E6BC', FONTE_NUM, 4);
            estrelaDesenha(cx + 76, my - 1, 9, true);
        }
        janelaFim();
        // a faixa por último: ela passa por cima do quadro
        janelaAbre('fim', W / 2, letreiroCentroY);
        if (venceu) letreiro('Ilha conquistada!', '', 0.5, 'vitoria');
        else letreiro(ilhaResultado === 'fugiu' ? 'Ele fugiu!' : 'Fim de jogo', '', 0.5, 'fim');
        janelaFim();
        letreiroCentroY = null;
        // botões: casinha (menu) e seta em loop (jogar de novo)
        const FB = fimBotoes(), on = clock - overEm > FIM_ESPERA;
        ctx.save(); if (!on) ctx.globalAlpha = 0.5;
        const prox = venceu && ilhaTemProxima();
        for (const [b, ic, txt] of [[FB.menu, 'menu', 'Menu'], [FB.denovo, prox ? 'proxima' : 'denovo', prox ? 'Próxima ilha' : 'Jogar de novo']].concat(FB.comp ? [[FB.comp, 'comp', 'Compartilhar']] : [])) {
            uiRedondo(b.x, b.y, b.r, false);
            if (ic === 'comp') compIcone(b.x, b.y, b.r); else desenhaIconeFim(ic, b.x, b.y, b.r);
            uiTxt(txt, b.x, b.y + b.r + 18, credFonte(tr(txt), 17, FONTE_TXT, FB.comp ? FB.comp.x - FB.menu.x - 8 : 160), '#F6EBC8', '#2a1a10', FONTE_TXT, 4);
        }
        ctx.restore();
    }
}

// ouro da partida: no canto esquerdo, colado na borda, logo abaixo do sol do fundo (fundo-mar.js)
function hudOuroPos() {
    const s = Math.max(W / SEA_W, H / SEA_H);
    const baseSol = (H - SEA_H * s) / 2 + (SEA_SOL[1] + SEA_SOL[2]) * s;   // pé do sol na tela
    let y = Math.min(160, Math.max(31, baseSol + 16));
    if (boss && W < 480) { const u = boss.phase === 'entry' ? Math.max(0, Math.min(1, (boss.t - 0.3) / 0.8)) : boss.phase === 'out' ? Math.max(0, 1 - boss.outT / 0.6) : 1; y += Math.max(0, 132 - y) * u * u * (3 - 2 * u); }   // desce para baixo do medalhão da barra do chefe
    return { x: 16, y: y };
}

// ---------- Música: qual faixa toca em cada tela ----------
function musicTick() {
    if (typeof Som === 'undefined') return;
    let faixa = 'menu';
    if (state === 'play') faixa = over ? null : (boss && boss.phase !== 'out' ? 'chefe' : 'jogo');
    Som.musica(faixa);   // com a música no zero, o som.js não toca nada
    Som.volumeMusica(state === 'play' && paused ? 0.3 : 1);
    // som ambiente por baixo da música (assets/audio/ambiente-<nome>.mp3; se não existir, fica quieto)
    let amb = 'mapa';
    if (state === 'shop') amb = tavAmbiente();   // cada loja tem o seu (taverna.js; sem o arquivo da sala, fica o da taverna)
    else if (state === 'play') amb = climaVale() && !boss && clima.v.chuva > 0.25 ? ['chuva', 'mar'] : climaVale() && !boss && marHora.agora === 'noite' ? ['noite', 'mar'] : 'mar';   // chuva e noite só no Infinito e no Difícil; o mar também toca nas lutas contra chefes
    Som.ambiente(amb);
}

// ---------- Loop principal ----------
let last = performance.now();
const QUADRO_MIN = 1000 / 61;   // no máximo ~60 quadros por segundo (tela de 90/120 Hz não precisa desenhar o dobro e esquenta o celular)
const QUADRO_CALMO = 1000 / 31; // telas paradas (menus, pausa, fim de partida) sem ninguém tocando: ~30 quadros por segundo
let ultimoToque = 0;
['pointerdown', 'pointermove', 'wheel', 'keydown'].forEach(ev => window.addEventListener(ev, () => { ultimoToque = performance.now(); }, { passive: true }));
function telaCalma(now) {
    if (now - ultimoToque < 1500) return false;                  // dedo na tela ou acabou de tocar: 60 quadros
    if (typeof transOcupada === 'function' && transOcupada()) return false;
    if (state === 'play') return (paused || over && clock - overEm > 12) && !credAberto();   // os primeiros segundos do fim (moedas, mar subindo) ficam lisos
    if (state === 'ilhas' && (ilhasVel || fecho || (ilhasNova >= 0 && ilhasNovaT < 5))) return false;   // mapa rolando no embalo ou barquinho navegando
    // menu e taverna têm mar, navio e vendedores mexendo: a 30 quadros eles trepidam (ele reparou), ficam a 60
    return false;   // telas de menu sempre a 60 (a 30 ele achou que o jogo parecia travado); só pausa e fim de partida economizam
}
// Celular fraco ou quente: se a partida ficar uns 4 segundos abaixo de ~38 quadros por segundo, desenha com um pouco menos de nitidez.
// Em aparelho que aguenta, nada muda.
const NITIDEZ_MIN = 1.25, NITIDEZ_LENTO = 26, NITIDEZ_CONTA = 150;
let nitN = 0, nitSoma = 0;
function nitidezVigia(ms) {
    if (state !== 'play' || paused || over || ms > 250 || document.hidden) { nitN = nitSoma = 0; return; }   // (250 ms = travada solta ou volta de outra aba)
    nitSoma += ms;
    if (++nitN < NITIDEZ_CONTA) return;
    const media = nitSoma / nitN; nitN = nitSoma = 0;
    if (media > NITIDEZ_LENTO && telaDpr() > NITIDEZ_MIN) { nitidez = Math.max(NITIDEZ_MIN, telaDpr() - 0.25); resize(); }
}
function loop(now) {
    if (now - last < (telaCalma(now) ? QUADRO_CALMO : QUADRO_MIN) - 2) { requestAnimationFrame(loop); return; }
    if (typeof cargaCobrindo === 'function' && cargaCobrindo()) { last = now; cargaDesenha(); requestAnimationFrame(loop); return; }   // tela de carregamento (carregando.js)
    nitidezVigia(now - last);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    try {   // um erro num quadro não pode parar o jogo inteiro: registra e segue no próximo quadro
        update(rumTick(dt) * finalRitmo(dt));   // Rum de Tempo deixa o jogo em câmera lenta (rum.js)
        transTick(dt);         // transição de tela (transicao.js)
        musicTick();
        if (!transEscondeTela()) { render(); botaoDesenha(); }   // durante o zoom da bolinha só a foto aparece: economiza o celular
        transDesenha();        // a transição fica por cima de tudo
        if (typeof cargaDesenha === 'function') cargaDesenha();   // carregamento sumindo por cima do menu
    } catch (e) {
        if (!loop.avisou) { console.error('Erro no quadro:', e); loop.avisou = true; }
        ctx.setTransform(telaDpr(), 0, 0, telaDpr(), 0, 0);
    }
    requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
