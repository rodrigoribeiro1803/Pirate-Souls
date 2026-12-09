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
    play:     { x: 0.33, y: 0.45, w: 0.44, nome: 'Jogar',  img: 'ilha-jogar.png',  fase: 0.0 },
    shop:     { x: 0.66, y: 0.60, w: 0.42, nome: 'Loja',   img: 'ilha-loja.png',   fase: 2.1 },
    settings: { x: 0.36, y: 0.79, w: 0.40, nome: 'Ajustes', img: 'ilha-config.png', fase: 4.2 }
};

const mapaImgs = {};
function mapaLoad(nome, ...alt) {
    const im = new Image();
    let i = 0;
    const lista = [nome].concat(alt);
    im.onerror = () => { i++; if (i < lista.length) im.src = 'assets/images/' + lista[i]; };
    im.src = 'assets/images/' + lista[0];
    return im;
}
mapaImgs.fundo = mapaLoad('mapa-fundo.jpg', 'mapa-fundo.png', 'mapa-fundo.jpeg');
for (const k in MAPA_ILHAS) mapaImgs[k] = mapaLoad(MAPA_ILHAS[k].img);

const mapaOk = im => im && im.complete && im.naturalWidth > 0;

function mapaPos(k) {
    const d = MAPA_ILHAS[k];
    const w = Math.min(W * d.w, 260);
    const im = mapaImgs[k];
    const h = mapaOk(im) ? w * im.naturalHeight / im.naturalWidth : w * 0.7;
    return { x: W * d.x, y: H * d.y, w: w, h: h };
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
function mapaTrilha() {
    if (mapaOk(mapaImgs.fundo)) {   // o mapa já tem a trilha pintada: só um navio balançando no mar
        const x = W * 0.2 + Math.sin(clock * 0.5) * 10, y = H * 0.665 + Math.sin(clock * 1.7) * 3;
        ctx.globalAlpha = 0.5; ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.ellipse(x, y + 8, 22 + Math.sin(clock * 2) * 2, 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
        mapaNavio(x, y, Math.sin(clock * 1.9) * 0.06, 1);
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
    // navio navegando pela trilha, indo e voltando
    if (mapaIntroT < 2.2) return;
    const T = 14, ph = (clock % T) / T, tri = ph < 0.5 ? ph * 2 : (1 - ph) * 2;   // 0..1..0
    const e = tri * tri * (3 - 2 * tri) * 2;
    const ci = Math.min(1, Math.floor(e)), u = e - ci;
    const p = bez(curvas[ci], Math.min(1, u)), q = bez(curvas[ci], Math.min(1, u + 0.02));
    const dir = (ph < 0.5 ? 1 : -1) * (q.x >= p.x ? 1 : -1);
    mapaNavio(p.x, p.y + Math.sin(clock * 3) * 1.5, Math.sin(clock * 2.4) * 0.07, dir);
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
function mapaIlha(k) {
    const d = MAPA_ILHAS[k], r = mapaPos(k), im = mapaImgs[k];
    // ilha parada (sem movimento); só as placas são botões bem visíveis
    if (mapaOk(im)) ctx.drawImage(im, r.x - r.w / 2, r.y - r.h / 2, r.w, r.h);
    else { ctx.save(); ctx.translate(r.x, r.y); mapaIlhaProvisoria(k, r.w, r.h); ctx.restore(); }
    mapaPlaca(d.nome, r.x, r.y + r.h / 2 + 16);
}

// ---------- logo ----------
function mapaLogo() {
    const lw = Math.min(W * 0.86, 440);
    const lh = ok(logoImg) ? lw * logoImg.naturalHeight / logoImg.naturalWidth : 90;
    const lx = W / 2, ly = Math.max(H * 0.04, 18) + lh / 2;
    const bob = Math.sin(clock * 1.4) * 2, sc = 1 + Math.sin(clock * 1.1) * 0.004, rot = Math.sin(clock * 0.8) * 0.004;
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

// ---------- ouro e recorde, como uma plaquinha do mapa ----------
function mapMenuStats() {
    const w = Math.min(W * 0.84, 330), h = 66, x = W / 2, y = H * 0.225;
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.fillStyle = 'rgba(60,30,10,0.3)';
    rrect(x - w / 2 + 2, y - h / 2 + 5, w, h, 16); ctx.fill();
    const g = ctx.createLinearGradient(0, y - h / 2, 0, y + h / 2);
    g.addColorStop(0, '#EFDDA9'); g.addColorStop(1, '#D3B878');
    ctx.fillStyle = g; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 4.5;
    rrect(x - w / 2, y - h / 2, w, h, 16); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#8a5a2a'; ctx.lineWidth = 1.8;
    rrect(x - w / 2 + 5, y - h / 2 + 5, w - 10, h - 10, 12); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, y - h / 2 + 12); ctx.lineTo(x, y + h / 2 - 12); ctx.setLineDash([3, 5]); ctx.stroke(); ctx.setLineDash([]);
    ctx.textBaseline = 'middle';
    const cell = (cx, label, valor) => {
        ctx.textAlign = 'center';
        ctx.font = '16px "New Rocker", Georgia, serif'; ctx.fillStyle = '#6a4220';
        ctx.fillText(label, cx, y - 15);
        ctx.font = '28px Rye, "New Rocker", Georgia, serif';
        ctx.lineWidth = 5; ctx.strokeStyle = '#FBEFC8'; ctx.strokeText(String(valor), cx, y + 12);
        ctx.fillStyle = '#4a2a10'; ctx.fillText(String(valor), cx, y + 12);
    };
    const c1 = x - w / 4, c2 = x + w / 4;
    cell(c1 + 14, 'Ouro', wallet); cell(c2, 'Recorde', best);
    ctx.font = '28px Rye, "New Rocker", Georgia, serif';
    const vw = ctx.measureText(String(wallet)).width;
    drawCoin(c1 + 14 - Math.max(vw / 2, 22) - 18, y + 6, 14);
    ctx.restore();
}

// ---------- chamadas usadas pelo game.js ----------
function mapMenuDraw() {
    mapaFundo();
    mapaTrilha();
    for (const k of ['shop', 'settings', 'play']) mapaIlha(k);
    mapaLogo();
    mapMenuStats();
}
// toque: devolve 'play' | 'shop' | 'settings' | null
function mapMenuHit(x, y) {
    for (const k of ['play', 'shop', 'settings']) {
        const r = mapaPos(k);
        if (x > r.x - r.w / 2 - 8 && x < r.x + r.w / 2 + 8 && y > r.y - r.h / 2 - 8 && y < r.y + r.h / 2 + 50) return k;
    }
    return null;
}
