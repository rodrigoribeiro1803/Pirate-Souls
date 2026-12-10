// ============================================================
// Menu principal: MAPA DO TESOURO vivo (carrega antes do game.js)
// Camadas (de trás para frente):
//   papel do mapa -> ondinhas de tinta -> trilha tracejada -> rosa dos ventos
//   -> criaturas que aparecem de vez em quando -> ilhas (botões) -> logo e faixa de ouro/recorde
// Imagens em assets/images/menu/
// ============================================================

// onde cada ilha fica no mapa (pixels da imagem do mapa 756x1344) e a largura dela nessa mesma escala
// -> para mudar, abra com ?ajustar e arraste as ilhas
const MAPA_ILHAS = {
    play:     { mx: 252, my: 560,  mw: 268, nome: 'Jogar',   img: 'ilha-jogar.png' },
    shop:     { mx: 505, my: 795,  mw: 268, nome: 'Taverna', img: 'ilha-taverna.png' },
    settings: { mx: 252, my: 1040, mw: 258, nome: 'Ajustes', img: 'ilha-config.png' }
};
const MAPA_W = 756, MAPA_H = 1344;
const MAPA_ROSA = { x: 590, y: 1160, s: 140 };   // rosa dos ventos (desenhada em tinta pelo código)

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
const MAPA_BICHOS_IMG = {
    kraken: mapaLoad('mapa-kraken.png'), tubarao: mapaLoad('mapa-tubarao.png'),
    navio: mapaLoad('mapa-navio.png'), baleia: mapaLoad('mapa-baleia.png')
};

const mapaOk = im => im && im.complete && im.naturalWidth > 0;

// leva um ponto da imagem do mapa para a tela (igual ao desenho do fundo, com o zoom que respira)
function mapaTx(px, py) {
    const sc = Math.max(W / MAPA_W, H / MAPA_H);
    const z = 1 + Math.sin(clock * 0.5) * 0.006 + 0.01;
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
    ctx.fillStyle = '#1c120b'; ctx.fillRect(0, 0, W, H);
    const im = mapaImgs.fundo;
    if (mapaOk(im)) {
        const c = mapaTx(0, 0);
        ctx.drawImage(im, c.x, c.y, MAPA_W * c.k, MAPA_H * c.k);
    }
    // luz de lampião passeando pelo papel
    const lx = W * (0.5 + Math.sin(clock * 0.23) * 0.25), ly = H * (0.55 + Math.cos(clock * 0.17) * 0.2);
    const g = ctx.createRadialGradient(lx, ly, 0, lx, ly, Math.max(W, H) * 0.6);
    g.addColorStop(0, 'rgba(255,200,110,0.10)'); g.addColorStop(1, 'rgba(255,200,110,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // cantos escurecidos
    const v = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.45, W / 2, H / 2, Math.max(W, H) * 0.72);
    v.addColorStop(0, 'rgba(20,10,4,0)'); v.addColorStop(1, 'rgba(20,10,4,0.45)');
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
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
function mapaTracejado() {
    ctx.save();
    const k = mapaTx(0, 0).k;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.setLineDash([14 * k, 11 * k]);
    ctx.lineDashOffset = -clock * 18 * k;                 // as risquinhas andam pelo caminho
    for (const [cor, lw] of [['rgba(250,225,170,0.4)', 8], ['rgba(140,28,18,0.9)', 4.6]]) {
        ctx.strokeStyle = cor; ctx.lineWidth = lw * k;
        for (const t of MAPA_TRILHAS) {
            ctx.beginPath();
            for (let s = 0; s <= 40; s++) { const p = mapaBez(t, s / 40), q = mapaTx(p[0], p[1]); if (s) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); }
            ctx.stroke();
        }
    }
    ctx.setLineDash([]);
    // pegadinha que caminha pela trilha (um pontinho de tinta)
    MAPA_TRILHAS.forEach((t, i) => {
        const u = ((clock * 0.18 + i * 0.5) % 1), p = mapaBez(t, u), q = mapaTx(p[0], p[1]);
        const a = Math.sin(u * Math.PI);
        ctx.fillStyle = 'rgba(140,28,18,' + (0.9 * a) + ')';
        ctx.beginPath(); ctx.arc(q.x, q.y, 4.2 * k, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
}

// ---------- rosa dos ventos (tinta) ----------
function mapaRosa() {
    const c = mapaTx(MAPA_ROSA.x, MAPA_ROSA.y), R = MAPA_ROSA.s * c.k / 2;
    const T = 10, f = (clock % T) / T, giro = 0.12;
    let spin = 0;
    if (f < giro) { const u = f / giro; spin = u * u * (3 - 2 * u) * Math.PI * 2; }    // de vez em quando dá uma volta
    const ang = spin + Math.sin(clock * 0.8) * 0.12 + Math.sin(clock * 2.3) * 0.03;
    ctx.save();
    ctx.translate(c.x, c.y);
    const tinta = a => 'rgba(' + TINTA + ',' + a + ')';
    ctx.strokeStyle = tinta(0.75); ctx.lineWidth = 2 * c.k;
    ctx.beginPath(); ctx.arc(0, 0, R * 0.78, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 1.2 * c.k;
    ctx.beginPath(); ctx.arc(0, 0, R * 0.7, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 32; i++) {                                         // marquinhas do círculo
        const a = i * Math.PI / 16, r1 = R * 0.7, r2 = R * (i % 4 ? 0.74 : 0.78);
        ctx.beginPath(); ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1); ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2); ctx.stroke();
    }
    ctx.rotate(ang);
    const ponta = (a, comp, larg, claro) => {                               // cada ponta da estrela em 2 metades
        for (const lado of [-1, 1]) {
            ctx.beginPath(); ctx.moveTo(0, 0);
            ctx.lineTo(Math.cos(a) * comp, Math.sin(a) * comp);
            ctx.lineTo(Math.cos(a + lado * Math.PI / 2) * larg, Math.sin(a + lado * Math.PI / 2) * larg);
            ctx.closePath();
            ctx.fillStyle = (lado > 0) === claro ? 'rgba(244,222,170,0.95)' : tinta(0.85);
            ctx.fill(); ctx.strokeStyle = tinta(0.9); ctx.lineWidth = 1.3 * c.k; ctx.stroke();
        }
    };
    for (let i = 0; i < 4; i++) ponta(Math.PI / 4 + i * Math.PI / 2, R * 0.55, R * 0.11, false);
    for (let i = 0; i < 4; i++) ponta(-Math.PI / 2 + i * Math.PI / 2, R * (i === 0 ? 1.05 : 0.92), R * 0.15, true);
    ctx.fillStyle = '#8c1c12'; ctx.beginPath(); ctx.arc(0, 0, R * 0.07, 0, Math.PI * 2); ctx.fill();
    ctx.font = 'bold ' + R * 0.34 + 'px "New Rocker", Georgia, serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#8c1c12'; ctx.fillText('N', 0, -R * 1.22);
    ctx.restore();
}

// ---------- criaturas que aparecem de vez em quando ----------
// lugares de mar livre (pixels do mapa) para quem sobe da água, e "raias" para quem atravessa
const MAPA_LUGARES = [[575, 505], [175, 815], [480, 1175]];
const MAPA_RAIAS = [455, 690, 900, 1190];
const MAPA_BICHOS = {
    //            largura (px do mapa), duração (s)
    kraken:  { w: 185, dur: 4.6, tipo: 'sobe' },
    baleia:  { w: 180, dur: 5.2, tipo: 'sobe' },
    tubarao: { w: 120, dur: 7.0, tipo: 'passa', vel: 70 },
    navio:   { w: 150, dur: 16,  tipo: 'passa', vel: 52 }
};
let mapaBicho = null, mapaBichoEspera = 1.2, mapaUltimoBicho = '';
function mapaSorteiaBicho() {
    const nomes = Object.keys(MAPA_BICHOS).filter(n => n !== mapaUltimoBicho && mapaOk(MAPA_BICHOS_IMG[n]));
    if (!nomes.length) return null;
    const nome = nomes[Math.floor(Math.random() * nomes.length)], d = MAPA_BICHOS[nome];
    mapaUltimoBicho = nome;
    const b = { nome: nome, t: 0, dur: d.dur };
    if (d.tipo === 'sobe') {
        const l = MAPA_LUGARES[Math.floor(Math.random() * MAPA_LUGARES.length)];
        b.x = l[0]; b.y = l[1]; b.dir = Math.random() < 0.5 ? 1 : -1;
    } else {
        b.dir = Math.random() < 0.5 ? 1 : -1;                     // 1 = vai para a direita
        b.y = MAPA_RAIAS[Math.floor(Math.random() * MAPA_RAIAS.length)];
        const margem = d.w * 0.7;
        b.x0 = b.dir > 0 ? -margem : MAPA_W + margem;
        b.dur = (MAPA_W + margem * 2) / d.vel;
    }
    return b;
}
function mapaBichos(dt) {
    if (!mapaBicho) {
        mapaBichoEspera -= dt;
        if (mapaBichoEspera <= 0) { mapaBicho = mapaSorteiaBicho(); mapaBichoEspera = 2.5 + Math.random() * 4; }
        if (!mapaBicho) return;
    }
    const b = mapaBicho, d = MAPA_BICHOS[b.nome], im = MAPA_BICHOS_IMG[b.nome];
    b.t += dt;
    if (b.t >= b.dur) { mapaBicho = null; return; }
    const ar = im.naturalHeight / im.naturalWidth;
    if (d.tipo === 'sobe') {
        // sobe da água, fica balançando e afunda de novo
        const subir = 0.9, u = b.t < subir ? b.t / subir : b.t > b.dur - subir ? (b.dur - b.t) / subir : 1;
        const e = u * u * (3 - 2 * u);
        const c = mapaTx(b.x, b.y), w = d.w * c.k, h = w * ar;
        const base = c.y + h * 0.42;                             // linha d'água
        // anéis de água em tinta
        ctx.save();
        for (let i = 0; i < 2; i++) {
            const r = ((b.t * 0.6 + i * 0.5) % 1);
            ctx.strokeStyle = 'rgba(' + TINTA + ',' + (0.4 * (1 - r) * Math.min(1, b.t * 2) * Math.min(1, (b.dur - b.t) * 2)) + ')';
            ctx.lineWidth = 2 * c.k;
            ctx.beginPath(); ctx.ellipse(c.x, base - 4 * c.k, w * (0.35 + r * 0.35), h * (0.08 + r * 0.06), 0, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.beginPath(); ctx.rect(c.x - w, base - h * 2, w * 2, h * 2); ctx.clip();   // só aparece acima da linha d'água
        ctx.globalAlpha = Math.min(1, e * 1.5);
        ctx.translate(c.x, base);
        ctx.rotate(Math.sin(clock * 1.7 + b.x) * 0.05);
        if (b.dir < 0) ctx.scale(-1, 1);
        ctx.drawImage(im, -w / 2, -h + (1 - e) * h * 0.95, w, h);
        ctx.restore();
    } else {
        // atravessa o mapa
        const px = b.x0 + b.dir * d.vel * b.t;
        const c = mapaTx(px, b.y), w = d.w * c.k, h = w * ar;
        const a = Math.min(1, b.t / 0.8, (b.dur - b.t) / 0.8);
        ctx.save();
        ctx.globalAlpha = Math.max(0, a);
        ctx.translate(c.x, c.y + Math.sin(clock * 2.2) * 3 * c.k);
        ctx.rotate(Math.sin(clock * (b.nome === 'navio' ? 1.3 : 3)) * (b.nome === 'navio' ? 0.06 : 0.03));
        if (b.dir > 0) ctx.scale(-1, 1);                          // as artes olham para a esquerda
        ctx.drawImage(im, -w / 2, -h / 2, w, h);
        ctx.restore();
        // rastro de tinta atrás
        ctx.save();
        ctx.strokeStyle = 'rgba(' + TINTA + ',' + (0.35 * a) + ')'; ctx.lineWidth = 2 * c.k; ctx.lineCap = 'round';
        const tras = -b.dir;
        for (let i = 1; i <= 3; i++) {
            const tx = c.x + tras * (w * 0.45 + i * 14 * c.k), ty = c.y + h * 0.32;
            ctx.beginPath(); ctx.moveTo(tx, ty - i * 2 * c.k); ctx.lineTo(tx + tras * 10 * c.k, ty - i * 2 * c.k + Math.sin(clock * 4 + i) * 2 * c.k); ctx.stroke();
        }
        ctx.restore();
    }
}

// ---------- ilhas (botões) ----------
function mapaPlaca(texto, x, y) {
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
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(' + cor + ',' + a + ')'); g.addColorStop(1, 'rgba(' + cor + ',0)');
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
    ctx.restore();
}
// fumacinha da chaminé
function mapaFumaca(x, y, k) {
    for (let i = 0; i < 5; i++) {
        const u = (clock * 0.35 + i / 5) % 1;
        const px = x + Math.sin(u * 5 + i) * 6 * k + u * 18 * k, py = y - u * 70 * k, r = (5 + u * 13) * k;
        ctx.fillStyle = 'rgba(205,195,180,' + (0.55 * Math.sin(u * Math.PI)) + ')';
        ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();
    }
}
function mapaIlhaProvisoria(w, h) {
    ctx.fillStyle = '#C9A56A'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(0, h * 0.2, w * 0.45, h * 0.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
}
function mapaIlha(k) {
    const d = MAPA_ILHAS[k], r = mapaPos(k), im = mapaImgs[k];
    const ox = r.x - r.w / 2, oy = r.y - r.h / 2;
    const P = (fx, fy) => [ox + fx * r.w, oy + fy * r.h];   // ponto da ilha (fração da imagem) -> tela
    // sombra na água
    ctx.fillStyle = 'rgba(30,15,5,0.25)';
    ctx.beginPath(); ctx.ellipse(r.x, oy + r.h * 0.9, r.w * 0.46, r.h * 0.07, 0, 0, Math.PI * 2); ctx.fill();
    if (k === 'shop' && mapaOk(im)) { const [cx, cy] = P(0.345, 0.03); mapaFumaca(cx, cy, r.k); }
    if (mapaOk(im)) ctx.drawImage(im, ox, oy, r.w, r.h);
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
    mapaPlaca(d.nome, r.x, oy + r.h + 6);
}

let mapaUltimoT = null;
// ---------- logo ----------
function mapaLogoGeom() {
    let lw = Math.min(W * 0.86, 440);
    let lh = ok(logoImg) ? lw * logoImg.naturalHeight / logoImg.naturalWidth : 90;
    if (lh > H * 0.17) { const k = H * 0.17 / lh; lw *= k; lh *= k; }   // logo alta demais: encolhe para caber no topo
    return { lw: lw, lh: lh, lx: W / 2, ly: Math.max(H * 0.04, 18) + lh / 2 };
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
        ctx.strokeText('Pirate Souls', 0, 0);
        ctx.fillStyle = '#E0B341'; ctx.fillText('Pirate Souls', 0, 0);
    }
    // brilhinho que pisca num canto do logo
    const a = Math.max(0, Math.sin(clock * 1.3 - 1)) ** 4;
    if (a > 0.02) {
        const sx = lw * 0.3, sy = -lh * 0.22, s = 6 + a * 14;
        ctx.globalAlpha = a; ctx.fillStyle = '#FFF6D0';
        ctx.beginPath();
        ctx.moveTo(sx, sy - s); ctx.lineTo(sx + s * 0.22, sy - s * 0.22); ctx.lineTo(sx + s, sy); ctx.lineTo(sx + s * 0.22, sy + s * 0.22);
        ctx.lineTo(sx, sy + s); ctx.lineTo(sx - s * 0.22, sy + s * 0.22); ctx.lineTo(sx - s, sy); ctx.lineTo(sx - s * 0.22, sy - s * 0.22);
        ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
    }
    ctx.restore();
}

// ---------- ouro, conquistas e recorde: uma faixa abaixo do logo ----------
// [ coroa + recorde ]  ( troféu )  [ moeda + ouro ]
function mapaEtiqueta(x, y, w, h) {                     // plaquinha de pergaminho com borda de tinta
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
// -> para mudar, use o modo ajuste (?ajustar) e arraste a faixa
const MAPA_STATS = { dx: 0, dy: -12 };
let mapaStatsRect = null;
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
    mapaStatsRect = { x: x1, y: y - r, w: x2 + w2 - x1, h: r * 2 };
}

// ---------- chamadas usadas pelo game.js ----------
function mapMenuDraw() {
    const dt = mapaUltimoT === null ? 0 : Math.min(0.1, Math.max(0, clock - mapaUltimoT));
    mapaUltimoT = clock;
    mapaFundo();
    mapaOndas();
    mapaTracejado();
    mapaRosa();
    mapaBichos(dt);
    for (const k of ['play', 'shop', 'settings']) mapaIlha(k);
    mapaLogo();
    mapMenuStats();
    if (MAPA_AJUSTAR) mapaDesenhaAjuste();
}
// toque: devolve 'play' | 'shop' | 'settings' | null
function mapMenuHit(x, y) {
    if (MAPA_AJUSTAR) return null;   // no modo ajuste, tocar não abre nada
    for (const k of ['play', 'shop', 'settings']) {
        const r = mapaPos(k);
        if (x > r.x - r.w / 2 - 8 && x < r.x + r.w / 2 + 8 && y > r.y - r.h / 2 && y < r.y + r.h / 2 + 34) return k;
    }
    return null;
}


// ============================================================
// MODO AJUSTE: abra o jogo com  ?ajustar  no final do endereço (ex.: .../index.html?ajustar)
// Arraste cada ilha com o dedo até o lugar certo; os números aparecem na tela.
// Tire um print e mande para mim, ou copie os números para MAPA_ILHAS.
// ============================================================
const MAPA_AJUSTAR = /[?&]ajustar/.test(location.search);
let mapaArrasta = null;
if (MAPA_AJUSTAR) {
    const canvas = document.getElementById('game');
    canvas.addEventListener('pointerdown', e => {
        if (state !== 'menu') return;
        const R = mapaStatsRect;
        if (R && e.clientX > R.x - 10 && e.clientX < R.x + R.w + 10 && e.clientY > R.y - 10 && e.clientY < R.y + R.h + 10) {
            mapaArrasta = { k: 'stats', x: e.clientX, y: e.clientY }; return;   // a faixa de ouro / conquistas / recorde
        }
        const k = mapaIlhaEm(e.clientX, e.clientY);
        if (k) mapaArrasta = { k: k, x: e.clientX, y: e.clientY };
    });
    canvas.addEventListener('pointermove', e => {
        if (!mapaArrasta) return;
        const d = mapaArrasta.k === 'stats' ? { get mx() { return MAPA_STATS.dx; }, set mx(v) { MAPA_STATS.dx = v; }, get my() { return MAPA_STATS.dy; }, set my(v) { MAPA_STATS.dy = v; } } : MAPA_ILHAS[mapaArrasta.k];
        const kk = mapaTx(0, 0).k;
        d.mx += (e.clientX - mapaArrasta.x) / kk; d.my += (e.clientY - mapaArrasta.y) / kk;
        mapaArrasta.x = e.clientX; mapaArrasta.y = e.clientY;
    });
    const solta = () => { mapaArrasta = null; };
    canvas.addEventListener('pointerup', solta); canvas.addEventListener('pointercancel', solta);
}
function mapaIlhaEm(x, y) {
    for (const k of ['play', 'shop', 'settings']) {
        const r = mapaPos(k);
        if (x > r.x - r.w / 2 && x < r.x + r.w / 2 && y > r.y - r.h / 2 && y < r.y + r.h / 2 + 50) return k;
    }
    return null;
}
function mapaDesenhaAjuste() {
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fillRect(0, H - 88, W, 88);
    ctx.fillStyle = '#fff'; ctx.font = '12px monospace'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.fillText('AJUSTAR: arraste as ilhas e a faixa.  tela ' + W + 'x' + H, 8, H - 72);
    ctx.fillText('faixa: dx ' + Math.round(MAPA_STATS.dx) + '  dy ' + Math.round(MAPA_STATS.dy), 8, H - 56);
    let y = H - 40;
    for (const k of ['play', 'shop', 'settings']) {
        const d = MAPA_ILHAS[k]; ctx.fillText(k + ': mx ' + Math.round(d.mx) + '  my ' + Math.round(d.my), 8, y); y += 14;
    }
    ctx.restore();
}
