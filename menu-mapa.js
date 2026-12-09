// ============================================================
// Menu principal em forma de MAPA DO TESOURO (carrega antes do game.js)
// Imagens (opcionais; sem elas o jogo desenha versões provisórias):
//   assets/images/mapa-fundo.jpg   (ou .png)  o mapa vazio, em pé
//   assets/images/ilha-jogar.png   ilha do "Jogar" (com o X)
//   assets/images/ilha-loja.png    ilha da loja
//   assets/images/ilha-config.png  ilha das configurações (leme)
// ============================================================

// onde cada ilha fica no mapa (0 a 1 da largura / altura) e o tamanho dela (fração da largura da tela)
// -> se a sua imagem do mapa tiver áreas diferentes, é só mexer nestes números
const MAPA_ILHAS = {
    // mx, my = centro da área vazia do mapa (em pixels da imagem 756x1344); mw = largura da ilha nessa mesma escala
    // x, y, w = posição de reserva (frações da tela) usada só se o mapa novo não existir
    play:     { mx: 248, my: 595,  mw: 290, anc: 0.745, x: 0.33, y: 0.45, w: 0.44, nome: 'Jogar',   img: 'ilha-jogar.png',  fase: 0.0 },
    shop:     { mx: 509, my: 811,  mw: 300, anc: 0.72, x: 0.66, y: 0.60, w: 0.42, nome: 'Loja',    img: 'ilha-loja.png',   fase: 2.1 },
    settings: { mx: 274, my: 1109, mw: 290, anc: 0.72, x: 0.36, y: 0.79, w: 0.40, nome: 'Ajustes', img: 'ilha-config.png', fase: 4.2 }
};
const MAPA_ANCORA = 0.7;   // padrão; cada ilha tem o seu 'anc': altura da imagem (0 topo, 1 base) que fica no centro da área vazia do mapa (a areia/água)

// caminhos do tracejado, em pixels da imagem do mapa (756 x 1344)
const MAPA_TRILHAS = {"A":[[385.0,607.0],[391.3,607.7],[398.4,607.6],[405.3,606.5],[412.2,604.9],[418.7,602.6],[425.0,600.0],[431.3,597.1],[437.6,594.2],[444.0,591.4],[450.5,588.8],[457.2,586.4],[463.7,584.5],[470.1,583.0],[476.5,581.8],[482.8,581.0],[489.0,580.5],[495.2,580.5],[501.9,580.8],[509.1,581.7],[515.9,582.9],[522.0,584.2],[528.0,586.7],[533.3,590.4],[539.6,596.9],[544.0,601.9],[548.4,607.2],[552.3,612.3],[555.9,617.5],[559.2,623.5],[562.0,629.7],[564.0,635.6],[565.4,641.6],[566.0,648.5],[565.4,655.4],[563.9,662.2],[561.7,668.9],[558.8,675.5],[555.3,682.1],[551.6,687.6],[548.0,688.0]],"B":[[184.0,745.0],[188.2,752.7],[189.6,758.9],[187.6,765.0],[184.0,771.1],[181.1,777.2],[179.1,783.3],[177.9,789.5],[177.3,795.9],[177.3,802.4],[178.2,809.1],[179.8,815.9],[182.2,822.4],[185.3,828.3],[189.0,833.6],[193.3,838.4],[198.2,842.6],[203.3,846.2],[208.5,849.3],[214.6,851.7],[221.1,853.1],[227.5,853.7],[234.6,854.2],[241.8,854.3],[248.2,854.0],[255.9,850.5],[258.7,844.6],[260.9,837.9],[264.1,831.6],[268.0,825.7],[272.3,820.4],[277.0,815.7],[282.0,811.7],[287.0,808.1],[293.0,805.2],[299.3,803.3],[305.2,801.8],[311.5,800.4],[318.4,799.5],[325.5,799.9],[331.9,801.8],[339.4,806.5],[344.3,810.8],[349.3,815.8],[354.4,821.1],[359.2,826.4],[363.7,831.3],[369.6,837.3],[378.9,839.9],[380.0,835.0]],"C":[[258.0,850.0],[259.6,843.3],[254.8,849.2],[253.1,855.9],[252.6,862.0],[253.3,868.9],[254.6,875.5],[256.3,881.4],[258.4,887.8],[260.7,894.3],[263.0,900.5],[265.4,906.0],[268.8,911.9],[273.1,917.1],[277.9,921.3],[283.1,925.4],[288.5,929.2],[294.1,932.7],[299.9,935.9],[305.8,938.8],[311.7,941.2],[317.6,943.3],[323.5,945.2],[331.3,947.5],[339.8,949.4],[346.2,950.5],[354.6,951.7],[360.9,952.5],[367.5,953.3],[374.3,954.1],[381.0,954.9],[387.3,955.6],[393.5,956.2],[400.4,956.8],[407.5,957.2],[414.0,957.6],[420.0,957.9],[428.7,958.5],[435.1,959.2],[443.5,960.3],[452.5,961.9],[458.8,963.2],[465.1,964.8],[471.8,966.6],[478.5,968.8],[484.6,970.9],[493.0,974.4],[498.8,977.8],[503.7,981.4],[508.6,985.4],[513.7,989.8],[518.7,994.2],[523.2,998.5],[527.4,1003.0],[531.5,1008.6],[534.4,1014.3],[536.7,1020.3],[538.7,1026.6],[540.3,1033.0],[541.4,1039.3],[542.0,1045.5],[542.0,1051.7],[541.6,1058.0],[540.7,1064.4],[539.3,1070.6],[537.5,1076.7],[535.1,1082.6],[532.3,1088.2],[529.1,1093.5],[525.5,1098.4],[521.4,1103.1],[517.0,1107.5],[512.2,1111.8],[507.1,1115.7],[501.8,1119.2],[496.5,1122.2],[490.9,1124.8],[485.0,1127.0],[478.7,1128.9],[472.3,1130.4],[465.5,1131.4],[458.4,1132.1],[451.9,1132.6],[445.9,1133.0],[445.0,1133.0]],"D":[[350.0,457.0],[342.9,463.0],[337.2,467.1],[331.1,470.2],[325.0,472.5],[318.7,474.6],[312.5,476.5],[306.4,478.2],[301.0,481.8],[297.3,486.6],[294.1,492.4],[290.8,498.9],[287.7,505.3],[285.0,510.8],[283.0,515.0]]};
const MAPA_W = 756, MAPA_H = 1344;
const MAPA_ROSA = { x: 600, y: 1184, s: 200 };   // onde a rosa dos ventos fica no mapa

const mapaImgs = {};
function mapaLoad(nome, ...alt) {
    const im = new Image();
    let i = 0;
    const lista = [nome].concat(alt);
    im.onerror = () => { i++; if (i < lista.length) im.src = 'assets/images/' + lista[i]; };
    im.src = 'assets/images/' + lista[0];
    return im;
}
mapaImgs.rosa = mapaLoad('rosa-dos-ventos.png');
mapaImgs.fundo = mapaLoad('mapa-fundo.jpg', 'mapa-fundo.png', 'mapa-fundo.jpeg');
for (const k in MAPA_ILHAS) mapaImgs[k] = mapaLoad(MAPA_ILHAS[k].img);
mapaImgs.jogarBase = mapaLoad('ilha-jogar-base.png');    // ilha sem o X (o X é desenhado piscando)
mapaImgs.jogarX = mapaLoad('ilha-jogar-x.png');
mapaImgs.configBase = mapaLoad('ilha-config-base.png');  // ilha sem a agulha da bússola
mapaImgs.configAgulha = mapaLoad('ilha-config-agulha.png');

const mapaOk = im => im && im.complete && im.naturalWidth > 0;

// leva um ponto da imagem do mapa para a tela (igual ao desenho do fundo, com o zoom que respira)
function mapaTx(px, py) {
    const sc = Math.max(W / MAPA_W, H / MAPA_H);
    const z = 1 + Math.sin(clock * 0.5) * 0.008 + 0.012;
    return { x: W / 2 + (px - MAPA_W / 2) * sc * z, y: H / 2 + (py - MAPA_H / 2) * sc * z, k: sc * z };
}

function mapaPos(k) {
    const d = MAPA_ILHAS[k], im = mapaImgs[k];
    const ar = mapaOk(im) ? im.naturalHeight / im.naturalWidth : 0.7;
    if (mapaOk(mapaImgs.fundo)) {            // acompanha o mapa (mesmo recorte e zoom do fundo)
        const c = mapaTx(d.mx, d.my), w = d.mw * c.k, h = w * ar;
        return { x: c.x, y: c.y - h * ((d.anc || MAPA_ANCORA) - 0.5), w: w, h: h };
    }
    const w = Math.min(W * d.w, 260);
    return { x: W * d.x, y: H * d.y, w: w, h: w * ar };
}

// ---------- fundo ----------
function mapaFundoProvisorio() {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#EAD9A8'); g.addColorStop(1, '#CDB07A');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // manchas de mar
    for (let i = 0; i < 5; i++) {
        const cx = W * (0.2 + 0.6 * ((i * 0.37) % 1)), cy = H * (0.3 + 0.12 * i);
        const r = W * 0.5;
        const gr = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        gr.addColorStop(0, 'rgba(70,130,140,0.28)'); gr.addColorStop(1, 'rgba(70,130,140,0)');
        ctx.fillStyle = gr; ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    }
    // bordas queimadas
    const v = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.75);
    v.addColorStop(0, 'rgba(60,30,10,0)'); v.addColorStop(1, 'rgba(60,30,10,0.55)');
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(70,40,15,0.7)'; ctx.lineWidth = 3; ctx.setLineDash([10, 6]);
    ctx.strokeRect(14, 14, W - 28, H - 28); ctx.setLineDash([]);
}
function mapaFundo() {
    const im = mapaImgs.fundo;
    if (mapaOk(im)) {
        const sc = Math.max(W / im.naturalWidth, H / im.naturalHeight);
        const iw = im.naturalWidth * sc, ih = im.naturalHeight * sc;
        // "respira" bem de leve (zoom de 1.5%)
        const z = 1 + Math.sin(clock * 0.5) * 0.008 + 0.012;
        ctx.save();
        ctx.translate(W / 2, H / 2); ctx.scale(z, z);
        ctx.drawImage(im, -iw / 2, -ih / 2, iw, ih);
        ctx.restore();
    } else mapaFundoProvisorio();
    // brilhos no mar
    for (let i = 0; i < 14; i++) {
        const px = ((i * 0.6180339) % 1) * W, py = H * (0.22 + (((i * 0.7548776) % 1) * 0.7));
        const a = Math.max(0, Math.sin(clock * 1.6 + i * 2.3));
        if (a < 0.05) continue;
        ctx.globalAlpha = a * 0.6; ctx.fillStyle = '#FFF6D0';
        const s = 2 + a * 3;
        ctx.beginPath();
        ctx.moveTo(px, py - s * 1.6); ctx.lineTo(px + s * 0.4, py - s * 0.4); ctx.lineTo(px + s * 1.6, py);
        ctx.lineTo(px + s * 0.4, py + s * 0.4); ctx.lineTo(px, py + s * 1.6); ctx.lineTo(px - s * 0.4, py + s * 0.4);
        ctx.lineTo(px - s * 1.6, py); ctx.lineTo(px - s * 0.4, py - s * 0.4); ctx.closePath(); ctx.fill();
        ctx.globalAlpha = 1;
    }
}

// ---------- trilha pontilhada e navio ----------
function mapaCurvas() {
    const a = mapaPos('play'), b = mapaPos('shop'), c = mapaPos('settings');
    const pts = [{ x: a.x, y: a.y + a.h * 0.35 }, { x: b.x, y: b.y + b.h * 0.3 }, { x: c.x, y: c.y + c.h * 0.3 }];
    // duas curvas suaves: a -> b -> c
    return [
        { p0: pts[0], p1: { x: pts[0].x + W * 0.35, y: pts[0].y + 10 }, p2: { x: pts[1].x - W * 0.3, y: pts[1].y - 60 }, p3: pts[1] },
        { p0: pts[1], p1: { x: pts[1].x + W * 0.05, y: pts[1].y + 110 }, p2: { x: pts[2].x + W * 0.25, y: pts[2].y - 70 }, p3: pts[2] }
    ];
}
function bez(c, u) {
    const q = 1 - u;
    return {
        x: q * q * q * c.p0.x + 3 * q * q * u * c.p1.x + 3 * q * u * u * c.p2.x + u * u * u * c.p3.x,
        y: q * q * q * c.p0.y + 3 * q * q * u * c.p1.y + 3 * q * u * u * c.p2.y + u * u * u * c.p3.y
    };
}
let mapaIntroT = 0;
// tracejado "andando": as risquinhas correm pelo caminho, como as pegadas do Mapa do Maroto
function mapaTracejado() {
    ctx.save();
    ctx.lineCap = 'butt'; ctx.lineJoin = 'round';
    const k = mapaTx(0, 0).k;
    ctx.strokeStyle = 'rgba(96,102,100,0.92)';
    ctx.lineWidth = 3.4 * k;
    ctx.setLineDash([15 * k, 13 * k]);
    ctx.lineDashOffset = -clock * 22 * k;
    for (const nome in MAPA_TRILHAS) {
        const pts = MAPA_TRILHAS[nome];
        ctx.beginPath();
        pts.forEach((p, i) => { const q = mapaTx(p[0], p[1]); if (i === 0) ctx.moveTo(q.x, q.y); else ctx.lineTo(q.x, q.y); });
        ctx.stroke();
    }
    ctx.restore();
}
// rosa dos ventos: balança como uma bússola e, de tempos em tempos, dá uma volta mágica
function mapaRosa() {
    const im = mapaImgs.rosa;
    if (!mapaOk(im)) return;
    const c = mapaTx(MAPA_ROSA.x, MAPA_ROSA.y), s = MAPA_ROSA.s * c.k;
    const T = 9, f = (clock % T) / T, spinDur = 0.13;
    let spin = 0;
    if (f < spinDur) { const u = f / spinDur; spin = (u * u * (3 - 2 * u)) * Math.PI * 2; }
    const ang = spin + Math.sin(clock * 0.8) * 0.16 + Math.sin(clock * 2.1) * 0.03;
    // brilho dourado que pulsa quando ela gira
    const g = Math.max(0, Math.sin(Math.min(1, f / spinDur) * Math.PI));
    if (g > 0.02) {
        const gr = ctx.createRadialGradient(c.x, c.y, s * 0.2, c.x, c.y, s * 0.75);
        gr.addColorStop(0, 'rgba(255,225,130,' + 0.45 * g + ')'); gr.addColorStop(1, 'rgba(255,225,130,0)');
        ctx.fillStyle = gr; ctx.fillRect(c.x - s, c.y - s, s * 2, s * 2);
    }
    ctx.save();
    ctx.translate(c.x, c.y); ctx.rotate(ang);
    ctx.drawImage(im, -s / 2, -s / 2, s, s);
    ctx.restore();
}
function mapaTrilha() {
    if (mapaOk(mapaImgs.fundo)) {   // mapa novo (sem tracejado pintado): desenha o tracejado andando + rosa dos ventos
        mapaTracejado();
        mapaRosa();
        return;
    }
    const curvas = mapaCurvas();
    mapaIntroT = Math.min(mapaIntroT + 1 / 60, 3);
    const total = 2, prog = Math.min(1, mapaIntroT / 2.2) * total;   // a trilha se desenha sozinha
    ctx.save();
    ctx.lineCap = 'round'; ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(120,35,25,0.8)';
    ctx.setLineDash([2, 11]); ctx.lineDashOffset = -clock * 14;
    curvas.forEach((c, i) => {
        const f = Math.max(0, Math.min(1, prog - i));
        if (f <= 0) return;
        ctx.beginPath();
        const n = Math.max(2, Math.round(40 * f));
        for (let s = 0; s <= n; s++) {
            const p = bez(c, (s / n) * f);
            if (s === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
    });
    ctx.restore();
}
function mapaNavio(x, y, rot, dir) {
    ctx.save();
    ctx.translate(x, y); ctx.rotate(rot); ctx.scale(dir >= 0 ? 1 : -1, 1);
    const s = Math.min(1, W / 390) * 1.1;
    ctx.scale(s, s);
    ctx.lineJoin = 'round'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 2.5;
    // casco
    ctx.fillStyle = '#7a4a22';
    ctx.beginPath(); ctx.moveTo(-17, -4); ctx.lineTo(17, -4); ctx.lineTo(11, 7); ctx.lineTo(-11, 7); ctx.closePath(); ctx.fill(); ctx.stroke();
    // mastro e velas
    ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(0, -28); ctx.stroke();
    ctx.fillStyle = '#F4E8C4';
    ctx.beginPath(); ctx.moveTo(1, -27); ctx.quadraticCurveTo(15, -18, 12, -7); ctx.lineTo(1, -7); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-1, -24); ctx.quadraticCurveTo(-11, -17, -9, -8); ctx.lineTo(-1, -8); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#B22A22';
    ctx.beginPath(); ctx.moveTo(0, -28); ctx.lineTo(8, -25); ctx.lineTo(0, -22); ctx.closePath(); ctx.fill();
    ctx.restore();
    // espuma da proa
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.beginPath(); ctx.ellipse(x, y + 8, 14, 3, 0, 0, Math.PI * 2); ctx.fill();
}

// ---------- ilhas (botões) ----------
function mapaIlhaProvisoria(k, w, h) {
    ctx.lineJoin = 'round'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 4;
    // espuma + areia + grama
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.beginPath(); ctx.ellipse(0, h * 0.28, w * 0.5, h * 0.2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#E3C77E';
    ctx.beginPath(); ctx.ellipse(0, h * 0.22, w * 0.42, h * 0.16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#5D8A4A';
    ctx.beginPath(); ctx.ellipse(0, h * 0.12, w * 0.3, h * 0.11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (k === 'play') {                                   // X vermelho
        ctx.strokeStyle = '#B22A22'; ctx.lineWidth = 7; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-w * 0.12, -h * 0.05); ctx.lineTo(w * 0.12, h * 0.18); ctx.moveTo(w * 0.12, -h * 0.05); ctx.lineTo(-w * 0.12, h * 0.18); ctx.stroke();
    } else if (k === 'shop') {                            // cabana
        ctx.fillStyle = '#9a6a3a'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3;
        ctx.fillRect(-w * 0.14, -h * 0.12, w * 0.28, h * 0.2); ctx.strokeRect(-w * 0.14, -h * 0.12, w * 0.28, h * 0.2);
        ctx.fillStyle = '#B22A22';
        ctx.beginPath(); ctx.moveTo(-w * 0.18, -h * 0.12); ctx.lineTo(0, -h * 0.3); ctx.lineTo(w * 0.18, -h * 0.12); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {                                              // leme
        ctx.strokeStyle = '#6B4A22'; ctx.lineWidth = 6; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(0, -h * 0.05, w * 0.13, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(Math.cos(a) * w * 0.2, -h * 0.05 + Math.sin(a) * w * 0.2); ctx.lineTo(-Math.cos(a) * w * 0.2, -h * 0.05 - Math.sin(a) * w * 0.2); ctx.stroke(); }
    }
}
function mapaPlaca(texto, x, y) {
    ctx.font = '30px "New Rocker", Georgia, serif';
    const tw = ctx.measureText(texto).width, w = Math.max(tw + 52, 128), h = 48;
    // sombra
    ctx.fillStyle = 'rgba(30,15,5,0.35)';
    rrect(x - w / 2 + 2, y - h / 2 + 5, w, h, 14); ctx.fill();
    // madeira
    const g = ctx.createLinearGradient(0, y - h / 2, 0, y + h / 2);
    g.addColorStop(0, '#A9743F'); g.addColorStop(1, '#6A4020');
    ctx.fillStyle = g; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 4.5; ctx.lineJoin = 'round';
    rrect(x - w / 2, y - h / 2, w, h, 14); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(246,235,200,0.4)'; ctx.lineWidth = 2;
    rrect(x - w / 2 + 5, y - h / 2 + 5, w - 10, h - 10, 10); ctx.stroke();
    // pregos
    ctx.fillStyle = '#E8D9A8';
    for (const px of [x - w / 2 + 11, x + w / 2 - 11]) { ctx.beginPath(); ctx.arc(px, y, 2.4, 0, Math.PI * 2); ctx.fill(); }
    // texto
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineWidth = 6; ctx.strokeStyle = '#2a1a10';
    ctx.strokeText(texto, x, y + 1);
    ctx.fillStyle = '#FBEFC8'; ctx.fillText(texto, x, y + 1);
}
// brilhinho de 4 pontas
function mapaBrilho(x, y, s, a) {
    if (a <= 0.02) return;
    ctx.globalAlpha = a; ctx.fillStyle = '#FFF3B8';
    ctx.beginPath();
    ctx.moveTo(x, y - s); ctx.lineTo(x + s * 0.22, y - s * 0.22); ctx.lineTo(x + s, y); ctx.lineTo(x + s * 0.22, y + s * 0.22);
    ctx.lineTo(x, y + s); ctx.lineTo(x - s * 0.22, y + s * 0.22); ctx.lineTo(x - s, y); ctx.lineTo(x - s * 0.22, y - s * 0.22);
    ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function mapaIlha(k) {
    const d = MAPA_ILHAS[k], r = mapaPos(k);
    let im = mapaImgs[k];
    // versões "sem a parte que mexe" (se ainda não existirem, usa a ilha inteira e não anima)
    const vJogar = k === 'play' && mapaOk(mapaImgs.jogarBase) && mapaOk(mapaImgs.jogarX);
    const vConfig = k === 'settings' && mapaOk(mapaImgs.configBase) && mapaOk(mapaImgs.configAgulha);
    if (vJogar) im = mapaImgs.jogarBase; else if (vConfig) im = mapaImgs.configBase;
    const natW = mapaOk(mapaImgs[k]) ? mapaImgs[k].naturalWidth : 420;
    const sc = r.w / natW, ox = r.x - r.w / 2, oy = r.y - r.h / 2;   // converte "pixel da imagem da ilha" -> tela
    if (mapaOk(im)) ctx.drawImage(im, ox, oy, r.w, r.h);
    else { ctx.save(); ctx.translate(r.x, r.y); mapaIlhaProvisoria(k, r.w, r.h); ctx.restore(); }

    if (vJogar) {                      // o X do tesouro some e aparece
        const T = 5.4, p = clock % T;
        const a = p < 0.5 ? p / 0.5 : p < 3.6 ? 1 : p < 4.2 ? 1 - (p - 3.6) / 0.6 : 0;
        if (a > 0.01) {
            const xi = mapaImgs.jogarX, cx = ox + (200 + xi.naturalWidth / 2) * sc, cy = oy + (221 + xi.naturalHeight / 2) * sc;
            const pop = p < 0.5 ? 0.7 + 0.3 * (1 - Math.pow(1 - p / 0.5, 3)) : 1;
            ctx.save(); ctx.globalAlpha = a; ctx.translate(cx, cy); ctx.scale(pop, pop);
            ctx.drawImage(xi, -xi.naturalWidth * sc / 2, -xi.naturalHeight * sc / 2, xi.naturalWidth * sc, xi.naturalHeight * sc);
            ctx.restore();
            if (p < 0.9) mapaBrilho(cx + 18 * sc, cy - 14 * sc, 7 * sc * (1 - p / 0.9), 1 - p / 0.9);
        }
    }
    if (vConfig) {                     // a agulha da bússola procura o norte
        const ag = mapaImgs.configAgulha, hx = ox + 268 * sc, hy = oy + 200 * sc;
        const ang = Math.sin(clock * 1.1) * 0.5 + Math.sin(clock * 2.9) * 0.12;
        ctx.save(); ctx.translate(hx, hy); ctx.rotate(ang);
        ctx.drawImage(ag, -ag.naturalWidth * sc / 2, -ag.naturalHeight * sc / 2, ag.naturalWidth * sc, ag.naturalHeight * sc);
        ctx.restore();
    }
    if (k === 'shop' && mapaOk(im)) {  // o baú brilha, solta brilhinhos e uma moeda pula
        const gx = ox + 178 * sc, gy = oy + 200 * sc;
        const pulso = 0.5 + 0.5 * Math.sin(clock * 2.2);
        const gr = ctx.createRadialGradient(gx, gy, 1, gx, gy, 26 * sc);
        gr.addColorStop(0, 'rgba(255,220,110,' + (0.22 + pulso * 0.2) + ')'); gr.addColorStop(1, 'rgba(255,220,110,0)');
        ctx.fillStyle = gr; ctx.fillRect(gx - 30 * sc, gy - 30 * sc, 60 * sc, 60 * sc);
        for (let i = 0; i < 3; i++) {
            const ph = (clock * 0.7 + i * 0.37) % 1, a = Math.sin(ph * Math.PI);
            mapaBrilho(gx + (-16 + i * 17) * sc, gy - (6 + 14 * ph + i * 3) * sc, 5.5 * sc * a, a * 0.95);
        }
        const hp = (clock % 3.2) / 3.2;      // moeda que pula do baú
        if (hp < 0.4) {
            const u = hp / 0.4, cy2 = gy - 4 * sc - Math.sin(u * Math.PI) * 26 * sc;
            if (typeof drawCoin === 'function') drawCoin(gx + (u - 0.5) * 14 * sc, cy2, 6 * sc * (0.4 + 0.6 * Math.abs(Math.cos(u * 9))));
        }
    }
    mapaPlaca(d.nome, r.x, r.y + r.h / 2 + 16);
}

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
// coroa dourada = recorde (se existir assets/images/icone-recorde.png, usa a imagem)
const recordeImg = new Image(); recordeImg.src = 'assets/images/icone-recorde.png';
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
    const kk = mapaOk(mapaImgs.fundo) ? mapaTx(0, 0).k : 1;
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
    mapaFundo();
    mapaTrilha();
    for (const k of ['shop', 'settings', 'play']) mapaIlha(k);
    mapaLogo();
    mapMenuStats();
    if (MAPA_AJUSTAR) mapaDesenhaAjuste();
}
// toque: devolve 'play' | 'shop' | 'settings' | null
function mapMenuHit(x, y) {
    if (MAPA_AJUSTAR) return null;   // no modo ajuste, tocar não abre nada
    for (const k of ['play', 'shop', 'settings']) {
        const r = mapaPos(k);
        if (x > r.x - r.w / 2 - 8 && x < r.x + r.w / 2 + 8 && y > r.y - r.h / 2 - 8 && y < r.y + r.h / 2 + 50) return k;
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
        const kk = mapaOk(mapaImgs.fundo) ? mapaTx(0, 0).k : 1;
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
        const d = MAPA_ILHAS[k]; ctx.fillText(k + ': mx ' + Math.round(d.mx) + '  my ' + Math.round(d.my) + '  anc ' + d.anc, 8, y); y += 14;
    }
    ctx.restore();
}
