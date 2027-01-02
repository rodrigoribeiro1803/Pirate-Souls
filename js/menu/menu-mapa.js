// ============================================================
// Menu principal: MAPA DO TESOURO vivo (carrega antes do game.js)
// Camadas (de trás para frente):
//   papel do mapa -> ondinhas de tinta -> trilha tracejada -> navio do Jasper
//   navegando pela trilha -> ilhas (botões) -> logo e faixa de ouro/recorde
// Imagens em assets/images/menu/
// ============================================================

// onde cada ilha fica no mapa (pixels da imagem do mapa 756x1344) e a largura dela nessa mesma escala
// -> para mudar de lugar, edite mx/my aqui
const MAPA_ILHAS = {
    play:     { mx: 252, my: 560,  mw: 268, nome: 'Jogar',   img: 'ilha-jogar.png' },
    shop:     { mx: 505, my: 795,  mw: 268, nome: 'Taverna', img: 'ilha-taverna.png' },
    settings: { mx: 252, my: 1040, mw: 258, nome: 'Ajustes', img: 'ilha-config.png' }
};
const MAPA_W = 756, MAPA_H = 1344;

// trilhas do tesouro (curvas em pixels do mapa): p0 -> p3, com p1 e p2 puxando a curva
// (as pontas somem atrás das ilhas, parecendo que a trilha chega nelas)
const MAPA_TRILHAS = [
    { p0: [360, 590], p1: [470, 520], p2: [590, 560], p3: [540, 680] },     // Jogar -> Taverna
    { p0: [450, 960], p1: [430, 1070], p2: [470, 1130], p3: [340, 1110] },  // Taverna -> Ajustes
    { p0: [175, 770], p1: [95, 830], p2: [110, 900], p3: [190, 930] }       // Jogar -> Ajustes
];

// ondinhas de tinta que balançam no mar (x, y, tamanho)
const MAPA_ONDAS = [
    [130, 410, 1], [620, 430, 0.9], [640, 650, 1.1], [110, 760, 0.9], [400, 700, 0.8], [640, 950, 1],
    [120, 960, 1.1], [440, 1220, 0.9], [110, 1220, 0.8], [650, 1060, 0.8], [330, 1270, 0.9], [560, 1280, 0.8]
];

const mapaImgs = {};
function mapaLoad(nome) { const im = new Image(); im.src = 'assets/images/menu/' + nome; return im; }
mapaImgs.fundo = mapaLoad('mapa-fundo.jpg');
for (const k in MAPA_ILHAS) mapaImgs[k] = mapaLoad(MAPA_ILHAS[k].img);

mapaImgs.vela = mapaLoad('canto-vela.webp'); mapaImgs.chama = mapaLoad('canto-chama.webp');
mapaImgs.navio = mapaLoad('../ilhas/mapa-navio-noir.webp');   // (o mesmo do mapa das ilhas) mesmo traço das ilhas; proa para a esquerda, já vem com a água

const mapaOk = im => im && im.complete && im.naturalWidth > 0;

// leva um ponto da imagem do mapa para a tela. No celular em pé é igual ao desenho do fundo; em tela larga (computador,
// tablet, celular deitado) o papel cobre a tela toda, mas as ilhas seguem a altura para nenhuma ficar de fora.
function mapaTx(px, py, fundo) {
    const sc = fundo ? Math.max(W / MAPA_W, H / MAPA_H) : H / MAPA_H;
    const z = 1.01;   // (o mapa 'respirava' bem devagar: andava menos de 1 pixel por quadro e as letras dos botões trepidavam; 15-12 parado)
    return { x: W / 2 + (px - MAPA_W / 2) * sc * z, y: H / 2 + (py - MAPA_H / 2) * sc * z, k: sc * z };
}

function mapaPos(k) {
    const d = MAPA_ILHAS[k], im = mapaImgs[k];
    const ar = mapaOk(im) ? im.naturalHeight / im.naturalWidth : 1.2;
    const c = mapaTx(d.mx, d.my), w = d.mw * c.k;
    return { x: c.x, y: c.y, w: w, h: w * ar, k: c.k };
}

// ---------- papel do mapa ----------
function mapaFundo() {
    const im = mapaImgs.fundo, tem = mapaOk(im);
    fundoPronto(ctx, W, H, 'menu' + tem, g => {
        g.fillStyle = '#1c120b'; g.fillRect(0, 0, W, H);
        if (tem) { const c = mapaTx(0, 0, true); g.drawImage(im, c.x, c.y, MAPA_W * c.k, MAPA_H * c.k); }
        mapaCantos(g);
    });
    mapaLampiao();
}
// cantos escurecidos (também no mapa das ilhas)
function mapaCantos(g) {
    const v = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.45, W / 2, H / 2, Math.max(W, H) * 0.72);
    v.addColorStop(0, 'rgba(20,10,4,0)'); v.addColorStop(1, 'rgba(20,10,4,0.45)');
    g.fillStyle = v; g.fillRect(0, 0, W, H);
}
// luz de lampião passeando pelo papel
function mapaLampiao() {
    const lx = W * (0.5 + Math.sin(clock * 0.23) * 0.25), ly = H * (0.55 + Math.cos(clock * 0.17) * 0.2);
    if (mapaFase === 'noite') return [lx, ly, Math.max(W, H) * 0.6, 0.10];   // de noite entra no mapa de luz (mapaHora), que já cobre a tela
    if (ctx.luzNoFundo && ctx.luzNoFundo('255,200,110', lx, ly, Math.max(W, H) * 0.6, 0.10)) return;   // na mesma pintura do papel (desenho-gl.js)
    nevoaBola(ctx, '255,200,110', lx, ly, Math.max(W, H) * 0.6, 0.10);
}

const TINTA = '58,32,16';    // cor da tinta do mapa (r,g,b)

// ---------- ondinhas de tinta ----------
function mapaOndas() {
    ctx.save();
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    MAPA_ONDAS.forEach(([x, y, s], i) => {
        const c = mapaTx(x, y), k = c.k * s;
        const fase = clock * 1.4 + i * 1.7;
        const dx = Math.sin(fase * 0.5) * 6 * k;          // vai e vem
        const a = 0.35 + 0.25 * (0.5 + 0.5 * Math.sin(fase * 0.7));
        ctx.strokeStyle = 'rgba(' + TINTA + ',' + a + ')';
        ctx.lineWidth = 2.6 * k;
        ctx.beginPath();
        for (let j = 0; j < 3; j++) {                     // 3 cristinhas: ︵︵︵
            const bx = c.x + dx + (j - 1) * 17 * k, sobe = Math.sin(fase + j * 1.2) * 2.5 * k;
            ctx.moveTo(bx - 8 * k, c.y);
            ctx.quadraticCurveTo(bx, c.y - 9 * k + sobe, bx + 8 * k, c.y);
        }
        ctx.stroke();
    });
    ctx.restore();
}

// ---------- trilha do tesouro ----------
function mapaBez(t, u) {
    const q = 1 - u, P = (a) => q * q * q * t.p0[a] + 3 * q * q * u * t.p1[a] + 3 * q * u * u * t.p2[a] + u * u * u * t.p3[a];
    return [P(0), P(1)];
}
let mapaTrilhaP = null, mapaTrilhaK = '';
function mapaTrilhaPath() {   // o caminho só muda se a tela mudar
    const o = mapaTx(0, 0), k = o.x + '|' + o.y + '|' + o.k; if (k === mapaTrilhaK) return mapaTrilhaP;
    mapaTrilhaK = k; mapaTrilhaP = new Path2D();
    for (const t of MAPA_TRILHAS) for (let s = 0; s <= 40; s++) { const p = mapaBez(t, s / 40), q = mapaTx(p[0], p[1]); if (s) mapaTrilhaP.lineTo(q.x, q.y); else mapaTrilhaP.moveTo(q.x, q.y); }
    return mapaTrilhaP;
}
function mapaTracejado() {
    ctx.save();
    const k = mapaTx(0, 0).k;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.setLineDash([14 * k, 11 * k]);
    ctx.lineDashOffset = -clock * 18 * k;                 // as risquinhas andam pelo caminho
    for (const [cor, lw] of [['rgba(250,225,170,0.4)', 8], ['rgba(140,28,18,0.9)', 4.6]]) {
        ctx.strokeStyle = cor; ctx.lineWidth = lw * k;
        ctx.stroke(mapaTrilhaPath());
    }
    ctx.setLineDash([]);
    ctx.restore();
}

// ---------- o navio do Jasper navegando pela trilha ----------
// dá a volta no mapa sem parar: Jogar -> Taverna -> Ajustes -> Jogar. Some atrás de cada ilha e aparece do outro lado.
const MAPA_VIAGEM = [{ i: 0, vai: true }, { i: 1, vai: true }, { i: 2, vai: false }];   // a 3ª trilha é feita ao contrário
const MAPA_NAVIO = { w: 122, perna: 9, porto: 1.6 };   // largura (px do mapa), segundos em cada trilha e parado atrás da ilha
const mapaNavioVira = { v: 1, quer: 1, ult: -9 };
function mapaNavio() {
    const im = mapaImgs.navio; if (!mapaOk(im)) return;
    const N = MAPA_NAVIO, T = N.perna + N.porto, q = (clock + 3) % (T * MAPA_VIAGEM.length), v = MAPA_VIAGEM[Math.floor(q / T)], u0 = (q % T) / N.perna;
    if (u0 >= 1) return;
    const e = u0 + Math.sin(u0 * Math.PI * 2) * -0.06, t = MAPA_TRILHAS[v.i], em = a => { a = Math.max(0, Math.min(1, a)); return mapaBez(t, v.vai ? a : 1 - a); };   // sai e chega mais devagar
    const p = em(e), a = em(e - 0.03), b = em(e + 0.03), dx = b[0] - a[0], dy = b[1] - a[1], c = mapaTx(p[0], p[1]);
    const V = mapaNavioVira, dt = clock - V.ult; V.ult = clock;                              // vira de lado numa manobra curta, sem pulo
    const quer = Math.abs(dx) > 0.15 * Math.hypot(dx, dy) ? Math.sign(dx) : V.quer; V.quer = quer;
    V.v = dt > 0.3 || dt < 0 ? quer : V.v + Math.max(-dt / 0.4, Math.min(dt / 0.4, quer - V.v));
    const olha = Math.sin(V.v * Math.PI / 2), ponta = Math.min(1, u0 / 0.12, (1 - u0) / 0.12), some = ponta * ponta * (3 - 2 * ponta);
    const w = N.w * c.k, h = w * im.naturalHeight / im.naturalWidth, onda = Math.sin(clock * 1.7);
    ctx.save(); ctx.globalAlpha = some; ctx.lineCap = 'round';
    // rastro em tinta: cristinhas que ficam para trás e se apagam
    for (let k = 1; k <= 5; k++) {
        const f = (k - (clock * 0.9) % 1) * 0.045 + 0.05, z = em(e - f), y = mapaTx(z[0], z[1]), g = Math.max(0, 1 - f / 0.28), l = (9 + f * 60) * c.k;
        if (e - f < 0.02 || g <= 0) continue;
        ctx.strokeStyle = 'rgba(' + TINTA + ',' + (0.5 * g).toFixed(3) + ')'; ctx.lineWidth = 2.2 * c.k;
        ctx.beginPath(); ctx.moveTo(y.x - l, y.y + 3 * c.k); ctx.quadraticCurveTo(y.x, y.y - 6 * c.k, y.x + l, y.y + 3 * c.k); ctx.stroke();
    }
    ctx.translate(c.x, c.y + onda * 2 * c.k); ctx.scale(0.75 + 0.25 * some, 0.75 + 0.25 * some);
    ctx.save(); ctx.rotate(Math.sin(clock * 1.7 - 0.9) * 0.05); ctx.scale(-olha || 0.01, 1);         // a arte tem a proa para a esquerda
    ctx.drawImage(im, -w / 2, -h * 0.86, w, h); ctx.restore();
    ctx.restore();
}

// ---------- coisas do Jasper em cima do mapa: caveira com vela, moedas e adaga ----------
// (arte e recorte: canto-vela.webp sem a chama; canto-chama.webp só a chama, que balança em fatias)
const MAPA_VELA = { x: 588, y: 1172, w: 214, chama: [0.4525, -0.0045, 0.1019, 0.1668], cresce: 1.2 };   // chama: x, y, largura e altura em frações da arte
let mapaChamaCv = null;
function mapaVela() {
    const im = mapaImgs.vela, fo = mapaImgs.chama; if (!mapaOk(im)) return;
    const V = MAPA_VELA, c = mapaTx(V.x, V.y), w = V.w * c.k;
    c.x = Math.min(c.x, W - w / 2 - 9);   // celular estreito: não corta o cabo da adaga
    const h = w * im.naturalHeight / im.naturalWidth, x = c.x - w / 2, y = c.y - h / 2, t = clock;
    const vento = 0.55 * Math.sin(t * 1.9) + 0.3 * Math.sin(t * 3.7 + 1) + 0.15 * Math.sin(t * 6.1 + 2);                  // para onde a chama pende
    const forca = 1 + 0.06 * Math.sin(t * 7.3) + 0.05 * Math.sin(t * 11.9 + 1.3) + 0.04 * Math.sin(t * 4.1 + 0.4);           // tamanho e brilho tremendo
    const fw = w * V.chama[2] * V.cresce, fh = h * V.chama[3] * V.cresce, px = x + w * (V.chama[0] + V.chama[2] / 2), pe = y + h * (V.chama[1] + V.chama[3]), lx = px + vento * fw * 0.12, ly = pe - fh * 0.45;
    ctx.save();
    // luz da vela no papel, por baixo de tudo
    ctx.globalCompositeOperation = 'lighter';
    if (mapaFase !== 'noite') luzBola(ctx, 'velaPapel', [[0, '255,150,50', 1], [0.45, '255,130,40', 0.433], [1, '255,120,30', 0]], lx, ly + h * 0.25, w * 1.05 * (0.94 + 0.06 * forca), 0.3 * forca);
    ctx.globalCompositeOperation = 'source-over';
    // sombra no mapa: foge da luz e treme junto
    ctx.fillStyle = 'rgba(40,18,6,0.34)'; ctx.beginPath(); ctx.ellipse(c.x - vento * 1.5 * c.k, y + h * 0.86, w * 0.5, h * 0.115 * (0.97 + 0.03 * forca), 0, 0, Math.PI * 2); ctx.fill();
    if (mapaOk(fo)) {
        const iw = fo.naturalWidth, ih = fo.naturalHeight, sob = 14, N = 24, a = ih / N;
        const C = mapaChamaCv || (mapaChamaCv = document.createElement('canvas'));
        if (C.width !== iw + sob * 2) { C.width = iw + sob * 2; C.height = ih; }
        const q = C.getContext('2d'); q.clearRect(0, 0, C.width, ih);
        for (let i = 0; i < N; i++) {                              // o pé fica no pavio; quanto mais alto, mais balança, com uma onda subindo
            const u = 1 - (i + 0.5) / N, dx = u * u * vento * 9 + u * 3.2 * Math.sin(t * 9 - u * 5) * (0.4 + u), ap = 1 - 0.1 * u * (forca - 1) * 5;
            q.drawImage(fo, 0, i * a, iw, a, sob + dx + iw * (1 - ap) / 2, i * a, iw * ap, a);
        }
        const k = fw / iw, alt = fh * (0.9 + (forca - 1) * 1.6 + 0.06);
        ctx.drawImage(C, px - C.width * k / 2, pe - alt, C.width * k, alt);
    }
    ctx.drawImage(im, x, y, w, h);
    // clarão em volta da chama e na cera
    ctx.globalCompositeOperation = 'lighter';
    luzBola(ctx, 'velaClarao', [[0, '255,190,90', 1], [0.35, '255,150,60', 0.567], [1, '255,130,40', 0]], lx, ly, w * 0.34 * forca, 0.3 * forca);
    ctx.restore();
    // de vez em quando um brilho corre pela lâmina e numa moeda
    const p = (t % 6.5) / 6.5;
    if (p < 0.13) { const b = p / 0.13; mapaBrilho(x + w * (0.72 - 0.34 * b), y + h * (0.78 + 0.17 * b), 10 * c.k * Math.sin(b * Math.PI), Math.sin(b * Math.PI)); }
    else if (p > 0.55 && p < 0.65) { const b = Math.sin((p - 0.55) / 0.1 * Math.PI); mapaBrilho(x + w * 0.17, y + h * 0.83, 9 * c.k * b, b); }
}

// ---------- ilhas (botões) ----------
// a placa não muda: fica pronta numa figura do tamanho exato da tela (nome, idioma, letra carregada e escala)
const mapaPlacas = new Map();
function mapaPlaca(texto, x, y) {
    const M = ctx.getTransform(), e = Math.hypot(M.a, M.b), id = [texto, idioma, e.toFixed(3), document.fonts.size].join('|');
    let P = mapaPlacas.get(id);
    if (!P) {
        if (mapaPlacas.size > 24) mapaPlacas.clear();
        const era = ctx, c = document.createElement('canvas'); ctx.font = '30px "New Rocker", Georgia, serif'; const L = Math.max(ctx.measureText(texto).width + 52, 128) + 16;
        c.width = Math.ceil(L * e); c.height = Math.ceil(68 * e); ctx = c.getContext('2d'); ctx.scale(e, e); ctx.translate(L / 2, 30);
        try { P = { c: c, L: c.width / e, A: c.height / e, m: L / 2, w: mapaPlacaPinta(texto, 0, 0) }; } finally { ctx = era; }
        mapaPlacas.set(id, P);
    }
    ctx.drawImage(P.c, x - P.m, y - 30, P.L, P.A);
    return P.w;
}
function mapaPlacaPinta(texto, x, y) {
    ctx.font = '30px "New Rocker", Georgia, serif';
    const tw = ctx.measureText(texto).width, w = Math.max(tw + 52, 128), h = 48;
    ctx.fillStyle = 'rgba(30,15,5,0.4)';
    rrect(x - w / 2 + 2, y - h / 2 + 5, w, h, 14); ctx.fill();
    const g = ctx.createLinearGradient(0, y - h / 2, 0, y + h / 2);
    g.addColorStop(0, '#A9743F'); g.addColorStop(1, '#6A4020');
    ctx.fillStyle = g; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 4.5; ctx.lineJoin = 'round';
    rrect(x - w / 2, y - h / 2, w, h, 14); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(246,235,200,0.4)'; ctx.lineWidth = 2;
    rrect(x - w / 2 + 5, y - h / 2 + 5, w - 10, h - 10, 10); ctx.stroke();
    ctx.fillStyle = '#E8D9A8';
    for (const px of [x - w / 2 + 11, x + w / 2 - 11]) { ctx.beginPath(); ctx.arc(px, y, 2.4, 0, Math.PI * 2); ctx.fill(); }
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineWidth = 6; ctx.strokeStyle = '#2a1a10';
    ctx.strokeText(texto, x, y + 1);
    ctx.fillStyle = '#FBEFC8'; ctx.fillText(texto, x, y + 1);
    return w;
}
// brilhinho de 4 pontas
function mapaBrilho(x, y, s, a) {
    if (a <= 0.02 || s <= 0) return;
    ctx.globalAlpha = a; ctx.fillStyle = '#FFF3B8';
    ctx.beginPath();
    ctx.moveTo(x, y - s); ctx.lineTo(x + s * 0.22, y - s * 0.22); ctx.lineTo(x + s, y); ctx.lineTo(x + s * 0.22, y + s * 0.22);
    ctx.lineTo(x, y + s); ctx.lineTo(x - s * 0.22, y + s * 0.22); ctx.lineTo(x - s, y); ctx.lineTo(x - s * 0.22, y - s * 0.22);
    ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
// luz quente (lampião, janela, X do tesouro)
function mapaLuz(x, y, r, cor, a) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    nevoaBola(ctx, cor, x, y, r, a);
    ctx.restore();
}
// fumacinha da chaminé
function mapaFumo() { ctx.fillStyle = 'rgb(205,195,180)'; ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.fill(); }
function mapaFumaca(x, y, k) {
    const era = ctx.globalAlpha;
    for (let i = 0; i < 5; i++) {
        const u = (clock * 0.35 + i / 5) % 1;
        const px = x + Math.sin(u * 5 + i) * 6 * k + u * 18 * k, py = y - u * 70 * k, r = (5 + u * 13) * k;
        ctx.globalAlpha = era * 0.55 * Math.sin(u * Math.PI); figura('fumaca', px, py, 20, 20, mapaFumo, true, r / 18); ctx.globalAlpha = era;
    }
}
function mapaIlhaProvisoria(w, h) {
    ctx.fillStyle = '#C9A56A'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(0, h * 0.2, w * 0.45, h * 0.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
}
const MAPA_VIDA = { play: 'menu-jogar', shop: 'menu-taverna', settings: 'menu-ajustes' };   // palmeira, bandeira, placa, lampião, leme e bússola (vida.js)
function mapaIlha(k) {
    const d = MAPA_ILHAS[k], r = mapaPos(k), im = mapaImgs[k];
    const ox = r.x - r.w / 2, oy = r.y - r.h / 2;
    const P = (fx, fy) => [ox + fx * r.w, oy + fy * r.h];   // ponto da ilha (fração da imagem) -> tela
    // sombra na água
    ctx.fillStyle = 'rgba(30,15,5,0.25)';
    ctx.beginPath(); ctx.ellipse(r.x, oy + r.h * 0.9, r.w * 0.46, r.h * 0.07, 0, 0, Math.PI * 2); ctx.fill();
    if (k === 'shop' && mapaOk(im)) { const [cx, cy] = P(0.345, 0.03); mapaFumaca(cx, cy, r.k); }
    if (mapaOk(im)) vidaPinta(MAPA_VIDA[k], im, ox, oy, r.w, r.h, 3.2, k === 'shop' ? 1 : 0);
    else { ctx.save(); ctx.translate(r.x, r.y); mapaIlhaProvisoria(r.w, r.h); ctx.restore(); }
    if (mapaOk(im)) {
        if (k === 'play') {                 // o X do tesouro pulsa e solta brilhinhos
            const [cx, cy] = P(0.57, 0.705), pul = 0.5 + 0.5 * Math.sin(clock * 3);
            mapaLuz(cx, cy, 48 * r.k, '255,80,40', 0.18 + 0.22 * pul);
            for (let i = 0; i < 3; i++) {
                const ph = (clock * 0.6 + i / 3) % 1, a = Math.sin(ph * Math.PI);
                mapaBrilho(cx + (i - 1) * 26 * r.k, cy - (8 + ph * 40) * r.k, 7 * r.k * a, a);
            }
        } else if (k === 'shop') {          // lampião e janelas tremulando como fogo
            const fl = t => 0.75 + 0.25 * Math.sin(clock * 9 + t) * Math.sin(clock * 5.3 + t * 2);
            const [lx, ly] = P(0.113, 0.414);
            mapaLuz(lx, ly, 46 * r.k, '255,180,70', 0.5 * fl(0));
            for (const [fx, fy, i] of [[0.338, 0.479, 1], [0.527, 0.508, 2], [0.732, 0.508, 3], [0.624, 0.272, 4]]) {
                const [wx, wy] = P(fx, fy); mapaLuz(wx, wy, 26 * r.k, '255,170,60', 0.32 * fl(i));
            }
        } else if (k === 'settings') {      // brilho que corre pela bússola e pelo leme
            const T = 4, p = (clock % T) / T;
            if (p < 0.25) { const [bx, by] = P(0.73, 0.53); mapaBrilho(bx + 10 * r.k, by - 12 * r.k, 11 * r.k * Math.sin(p / 0.25 * Math.PI), 1); }
            else if (p > 0.5 && p < 0.72) { const [bx, by] = P(0.5, 0.18); mapaBrilho(bx, by, 9 * r.k * Math.sin((p - 0.5) / 0.22 * Math.PI), 1); }
        }
    }
    const kp = Math.min(1, r.k / 0.45);   // celular deitado: a placa encolhe junto com a ilha
    ctx.save(); ctx.translate(r.x, oy + r.h + 6 * kp); ctx.scale(kp, kp); const pw = mapaPlaca(d.nome, 0, 0);
    botaoMarca(-pw / 2, -24, pw, 48, 14, r);   // tocar em qualquer ponto da ilha afunda a placa
    ctx.restore();
}

// ---------- logo ----------
function mapaLogoGeom() {
    let lw = Math.min(W * 0.86, 440);
    let lh = ok(logoImg) ? lw * logoImg.naturalHeight / logoImg.naturalWidth : 90;
    const pe = Math.max(H * 0.04, 18) + H * 0.17, cabe = pe - Math.max(H * 0.018, 10);   // pe: onde a logo termina (a faixa de ouro fica logo abaixo)
    if (lh > cabe) { const k = cabe / lh; lw *= k; lh *= k; }   // logo alta demais: encolhe para caber no topo
    return { lw: lw, lh: lh, lx: W / 2, ly: pe - lh / 2 };
}
// reflexo de aço afiado: uma faixa de luz corre a lâmina da espada, do cabo à ponta, mais forte no fio, e acende a pontinha
const LOGO_FIO_T = 5.2, LOGO_FIO_VAI = 0.95;   // segundos entre um reflexo e outro, e quanto ele leva para correr
const LOGO_FIO = [[222, 249], [200, 241], [160, 225.5], [120, 209], [100, 199.5], [80, 189], [60, 176], [40, 158], [30, 146.5], [22, 133], [16, 118], [12, 101], [10, 88]];      // fio, na arte do logo
const LOGO_COSTAS = [[236, 232], [200, 215.5], [160, 197.5], [120, 175], [100, 163], [80, 149], [60, 134.5], [40, 119], [30, 110.5], [22, 102.5], [16, 96], [12, 91], [10, 88]];  // costas da lâmina
function logoPonto(L, u) { const n = L.length - 1, q = Math.max(0, Math.min(0.9999, u)) * n, i = Math.floor(q), f = q - i; return [L[i][0] + (L[i + 1][0] - L[i][0]) * f, L[i][1] + (L[i + 1][1] - L[i][1]) * f]; }
function logoLamina(t) {
    const fim = t - LOGO_FIO_VAI * 0.86;   // a ponta acende quando a luz chega nela
    if (fim > 0 && fim < 0.5) mapaBrilho(10, 87, 3 + 9 * Math.sin(fim / 0.5 * Math.PI), Math.sin(fim / 0.5 * Math.PI));
    if (t > LOGO_FIO_VAI) return;
    const k = t / LOGO_FIO_VAI, u = -0.15 + 1.3 * k * (0.6 + 0.4 * k), forca = Math.min(1, k * 6);
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = ctx.fillStyle = '#FFFFFF';
    for (const [meia, a, larga] of [[0.13, 0.2, 5], [0.08, 0.28, 6], [0.04, 0.5, 7]]) {
        const u0 = u - meia, u1 = u + meia; if (u1 <= 0 || u0 >= 1) continue;
        ctx.globalAlpha = a * forca; ctx.beginPath();   // faixa atravessada, um pouco inclinada
        for (let i = 0; i <= 6; i++) { const p = logoPonto(LOGO_FIO, u0 + (u1 - u0) * i / 6); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
        for (let i = 6; i >= 0; i--) { const p = logoPonto(LOGO_COSTAS, u0 + 0.05 + (u1 - u0) * i / 6); ctx.lineTo(p[0], p[1]); }
        ctx.closePath(); ctx.fill();
        ctx.globalAlpha = Math.min(1, a * 1.9) * forca; ctx.lineWidth = larga; ctx.beginPath();   // o fio
        for (let i = 0; i <= 8; i++) { const p = logoPonto(LOGO_FIO, u0 - 0.03 + (u1 - u0 + 0.06) * i / 8); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
        ctx.stroke();
    }
    ctx.restore();
}
// poder azul da blaster: a luz sobe pelo cano anel por anel, junta na lente e sai num pulso curto, na direção do cano (medidas na arte do logo)
const LOGO_TIRO = 2.1, LOGO_ANEIS = [[778.8, 182], [800, 170.5], [820, 160.5], [840, 150]], LOGO_LENTE = [881.7, 128.8], LOGO_CANO = -0.476;   // LOGO_TIRO: segundos depois do reflexo da espada começar
const LOGO_FAISCAS = [[-0.9, 42, 3.6], [-0.35, 62, 3], [0.1, 50, 4], [0.55, 66, 3], [1.1, 40, 3.4], [-1.9, 30, 2.6], [2, 32, 2.6]];   // ângulo, distância e tamanho
// (mistura normal de propósito: somando luz, o azul virava branco no papel claro do dia)
function logoBlaster(t, longe) {
    if (t < 0 || t > 2.1) return;
    const SAI = 1.12, VOO = 0.42, [lx, ly] = LOGO_LENTE, azul = '30,130,255', claro = '150,230,255', sobe = (a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
    const apaga = 1 - sobe(SAI, SAI + 0.35);
    ctx.save(); ctx.lineCap = 'round';
    const c = sobe(0, 0.3) * apaga;                                   // a cápsula do corpo enche primeiro
    if (c > 0) nevoaBola(ctx, azul, 684, 229, 34, 0.6 * c);
    LOGO_ANEIS.forEach(([x, y], i) => {                                // anéis, um depois do outro
        const n = t - 0.2 - i * 0.17; if (n < 0) return; const pico = Math.exp(-Math.max(0, n - 0.08) * 5), a = Math.min(1, n / 0.08) * (0.45 + 0.55 * pico) * apaga; if (a <= 0) return;
        nevoaBola(ctx, azul, x, y, 40, 0.65 * a);
        ctx.globalAlpha = a; ctx.strokeStyle = 'rgb(' + claro + ')'; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.ellipse(x, y, 25, 8, 1.12, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1;
    });
    const j = sobe(0.72, SAI) ** 2 * (1 - sobe(SAI + 0.05, SAI + 0.3));   // a lente junta a energia
    if (j > 0) { nevoaBola(ctx, azul, lx, ly, 20 + 34 * j, 0.9 * j); nevoaBola(ctx, '235,250,255', lx, ly, 8 + 12 * j, j); }
    const v = (t - SAI) / VOO, dx = Math.cos(LOGO_CANO), dy = Math.sin(LOGO_CANO);
    if (v > 0 && v < 1) {                                             // o pulso: cabeça clara e cauda azul
        const d = 14 + (longe - 14) * (1 - (1 - v) * (1 - v)), a = Math.min(1, v * 8) * (1 - v * v * 0.35);
        ctx.save(); ctx.translate(lx + dx * d, ly + dy * d); ctx.rotate(LOGO_CANO);
        ctx.save(); ctx.scale(2.1, 1); nevoaBola(ctx, azul, -10, 0, 40, a); nevoaBola(ctx, claro, -3, 0, 21, a); ctx.restore();
        ctx.scale(1.7, 1); nevoaBola(ctx, '255,255,255', 5, 0, 11, a, 0.35); ctx.restore();
    }
    const f = (t - SAI - VOO * 0.9) / 0.5;
    if (f > 0 && f < 1) {                                             // e se desfaz em faíscas
        const x = lx + dx * longe, y = ly + dy * longe, s = 1 - (1 - f) * (1 - f);
        nevoaBola(ctx, azul, x, y, 30 + 26 * s, 0.8 * (1 - f) * (1 - f));
        for (const [g, l, r] of LOGO_FAISCAS) ponto(ctx, claro, x + Math.cos(LOGO_CANO + g) * l * s, y + Math.sin(LOGO_CANO + g) * l * s + 14 * f * f, r * (1 - f * 0.6), 1 - f);
    }
    ctx.restore();
}
function mapaLogo() {
    const { lw, lh, lx, ly } = mapaLogoGeom();
    const bob = 0, sc = 1, rot = 0;   // logo parada (só o brilho pisca)
    ctx.save();
    ctx.translate(lx, ly + bob); ctx.rotate(rot); ctx.scale(sc, sc);
    if (ok(logoImg)) ctx.drawImage(logoImg, -lw / 2, -lh / 2, lw, lh);
    else {
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.font = Math.min(W * 0.13, 64) + 'px Rye, Georgia, serif';
        ctx.lineJoin = 'round'; ctx.lineWidth = 8; ctx.strokeStyle = '#2a1a10';
        ctx.strokeText('Pirate Noir', 0, 0);
        ctx.fillStyle = '#E0B341'; ctx.fillText('Pirate Noir', 0, 0);
    }
    if (ok(logoImg)) {
        const e = lw / 900;   // tamanho de um pontinho da arte (900 de largura) na tela
        ctx.translate(-lw / 2, -lh / 2); ctx.scale(e, e); logoLamina(clock % LOGO_FIO_T); logoBlaster(clock % LOGO_FIO_T - LOGO_TIRO, Math.min(215, (W - 12 - lx - lw * 0.48) / e / 0.889));   // primeiro a espada, depois o tiro
    }
    ctx.restore();
}

// ---------- ouro, conquistas e recorde: uma faixa abaixo do logo ----------
// [ coroa + recorde ]  ( troféu )  [ moeda + ouro ]
function mapaEtiqueta(x, y, w, h) {                     // plaquinha de pergaminho com borda de tinta
    figura('etiqueta' + w.toFixed(1) + '|' + h.toFixed(1), x + w / 2, y + h / 2, w / 2 + 4, h / 2 + 6, () => mapaEtiquetaPinta(-w / 2, -h / 2, w, h));   // (leve.js)
}
function mapaEtiquetaPinta(x, y, w, h) {
    ctx.save();
    ctx.fillStyle = 'rgba(60,35,15,0.25)'; rrect(x + 1, y + 3, w, h, h / 2); ctx.fill();   // sombra
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, '#F3E3B8'); g.addColorStop(1, '#DCC28A');
    ctx.fillStyle = g; ctx.strokeStyle = '#5a3416'; ctx.lineWidth = 2.5;
    rrect(x, y, w, h, h / 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(90,52,22,0.35)'; ctx.lineWidth = 1;
    rrect(x + 3.5, y + 3.5, w - 7, h - 7, (h - 7) / 2); ctx.stroke();
    ctx.restore();
}
// posição da faixa: dx, dy = deslocamento (em pixels da imagem do mapa) a partir do lugar padrão, logo abaixo do logo
const MAPA_STATS = { dx: 0, dy: -12 };
// coroa dourada = recorde (se existir assets/images/interface/icone-recorde.png, usa a imagem)
const recordeImg = new Image(); recordeImg.src = 'assets/images/interface/icone-recorde.png';
function mapaCoroa(x, y, s) {
    if (mapaOk(recordeImg)) {   // mantém a proporção da imagem (cabe num quadrado s x s)
        const k = s * 1.1 / Math.max(recordeImg.naturalWidth, recordeImg.naturalHeight), iw = recordeImg.naturalWidth * k, ih = recordeImg.naturalHeight * k;
        ctx.drawImage(recordeImg, x - iw / 2, y - ih / 2, iw, ih); return;
    }
    const w = s, h = s * 0.72, l = x - w / 2, t = y - h / 2;
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(l, t + h * 0.3);                    // ponta esquerda
    ctx.lineTo(l + w * 0.27, t + h * 0.58);
    ctx.lineTo(l + w * 0.5, t);                    // ponta do meio
    ctx.lineTo(l + w * 0.73, t + h * 0.58);
    ctx.lineTo(l + w, t + h * 0.3);                // ponta direita
    ctx.lineTo(l + w * 0.9, t + h);
    ctx.lineTo(l + w * 0.1, t + h);
    ctx.closePath();
    const g = ctx.createLinearGradient(0, t, 0, t + h);
    g.addColorStop(0, '#FFE07A'); g.addColorStop(1, '#D49A1E');
    ctx.fillStyle = g; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 2;
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(42,26,16,0.6)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(l + w * 0.12, t + h * 0.8); ctx.lineTo(l + w * 0.88, t + h * 0.8); ctx.stroke();   // faixa da coroa
    for (const [px, py, c] of [[0, 0.3, '#C0392B'], [0.5, 0, '#2E86C1'], [1, 0.3, '#C0392B']]) {               // joias nas pontas
        ctx.fillStyle = c; ctx.beginPath(); ctx.arc(l + w * px, t + h * py, s * 0.09, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
}
function mapMenuStats() {
    const G = mapaLogoGeom();
    const kk = mapaTx(0, 0).k;
    const y = G.ly + G.lh / 2 + Math.max(H * 0.045, 30) + MAPA_STATS.dy * kk;   // abaixo do logo (+ ajuste)
    const cxF = W / 2 + MAPA_STATS.dx * kk;
    const h = 34, r = 26, folga = 12;                                 // altura das plaquinhas, raio do botão
    ctx.save();
    ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const fonte = '20px "New Rocker", Georgia, serif';
    ctx.font = fonte;
    const t1 = String(best), t2 = String(wallet);
    const w1 = 16 + 22 + 6 + ctx.measureText(t1).width + 16;
    const w2 = 16 + 22 + 6 + ctx.measureText(t2).width + 16;

    // recorde (à esquerda do botão)
    const x1 = cxF - r - folga - w1;
    mapaEtiqueta(x1, y - h / 2, w1, h);
    ctx.font = fonte; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    mapaCoroa(x1 + 16 + 11, y, 22);
    ctx.font = fonte; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#4a2a10'; ctx.fillText(t1, x1 + 16 + 22 + 6, y + 1);

    // ouro (à direita do botão)
    const x2 = cxF + r + folga;
    mapaEtiqueta(x2, y - h / 2, w2, h);
    drawCoin(x2 + 16 + 11, y, 10);
    ctx.font = fonte; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#4a2a10'; ctx.fillText(t2, x2 + 16 + 22 + 6, y + 1);
    ctx.restore();

    // botão das conquistas no meio (conquistas.js)
    conqDesenhaBotao(cxF, y, r);
}

// ---------- hora do dia no mapa ----------
// De noite o papel escurece e quem ilumina é a vela da caveira, o lampião e as janelas da taverna; na tardezinha tudo fica alaranjado.
// Mapa de luz pequeno (1/4 da tela) multiplicado por cima: barato e sem borda dura.
const MAPA_HORA = { por: { base: [255, 214, 178], luz: 0.35 }, noite: { base: [112, 108, 158], luz: 1 } };
let mapaLuzCv = null, mapaFase = '', mapaFaseVista = -99;
function mapaHora() {
    const q = performance.now() / 1000; if (q - mapaFaseVista > 10) { mapaFaseVista = q; mapaFase = faseDaHora(); }
    const F = MAPA_HORA[mapaFase]; if (!F) return;
    const cv = mapaLuzCv || (mapaLuzCv = document.createElement('canvas')), w = Math.ceil(W / 4), h = Math.ceil(H / 4);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    const g = cv.getContext('2d'); g.globalCompositeOperation = 'source-over'; g.fillStyle = 'rgb(' + F.base + ')'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'lighter';
    const treme = 1 + 0.035 * Math.sin(clock * 7.3) + 0.03 * Math.sin(clock * 11.9 + 1.3) + 0.03 * Math.sin(clock * 4.1), luz = (x, y, r, a) => {
        luzBola(g, 'luzMapa', [[0, '255,205,135', 1], [0.4, '255,175,95', 0.5], [1, '255,150,70', 0]], x / 4, y / 4, r / 4, a * F.luz);
    };
    const V = mapaTx(MAPA_VELA.x, MAPA_VELA.y - 70), T = mapaPos('shop'), J = mapaPos('play'), A = mapaPos('settings'), P = (fx, fy) => [T.x + (fx - 0.5) * T.w, T.y + (fy - 0.5) * T.h];
    luz(Math.min(V.x, W - 40), V.y, 330 * V.k * treme, 0.95);   // (de noite é esta luz que clareia o papel em volta da vela)
    if (F.luz === 1) luz(...mapaLampiao());
    luz(...P(0.55, 0.5), 250 * T.k, 0.72); luz(...P(0.113, 0.414), 130 * T.k * treme, 0.75);
    for (const I of [J, T, A]) luz(I.x, I.y + I.h * 0.5 + 6, I.w * 0.62, 0.62);
    for (const I of [J, A]) luz(I.x, I.y + I.h * 0.1, I.w * 0.8, 0.28);          // um pouco de luz para os botões continuarem fáceis de achar
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.imageSmoothingEnabled = true; ctx.drawImage(cv, 0, 0, W, H);
    if (F.luz === 1) {                                                             // as janelas acesas brilham por cima do escuro
        ctx.restore(); mapaLuz(...P(0.113, 0.414), 58 * T.k, '255,180,80', 0.5 * treme);
        for (const [fx, fy, i] of [[0.338, 0.479, 1], [0.527, 0.508, 2], [0.732, 0.508, 3], [0.624, 0.272, 4]]) mapaLuz(...P(fx, fy), 36 * T.k, '255,170,70', 0.42 + 0.06 * Math.sin(clock * 6 + i * 2));
        return;
    }
    ctx.restore();
}

// ---------- chamadas usadas pelo game.js ----------
function mapMenuDraw() {
    mapaFundo();
    mapaOndas();
    mapaTracejado();
    mapaVela();
    mapaNavio();
    for (const k of ['play', 'shop', 'settings']) mapaIlha(k);
    mapaHora();
    mapaLogo();
    mapMenuStats();
}
// toque: devolve 'play' | 'shop' | 'settings' | null
function mapMenuHit(x, y) {
    for (const k of ['play', 'shop', 'settings']) {
        const r = mapaPos(k);
        if (x > r.x - r.w / 2 - 8 && x < r.x + r.w / 2 + 8 && y > r.y - r.h / 2 && y < r.y + r.h / 2 + 34) return k;
    }
    return null;
}

