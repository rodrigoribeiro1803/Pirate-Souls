// ======================================================
//  Fundo animado da Tartaruga Colossal (lagoa tropical ao pôr do sol + recife)
//  Uso: drawTartarugaBackground(ctx, W, H, tempo, entrada)
// ======================================================
const TBG2_W = 941, TBG2_H = 1672;
const TBG2_SOL = [505, 455, 230];             // x, y, raio do brilho do sol
const TBG2_ONDAS = [555, 830];                // faixa da superfície que balança (topo, pé)
// palmeiras (o pé fica preso, a copa balança): x0, x1, topo, pé, balanço, fase
const TBG2_PALMEIRAS = [
    [0, 400, 95, 480, 7, 0.0],
    [295, 470, 440, 520, 3, 1.3],
    [855, 941, 420, 520, 3, 2.1]
];
// navio pirata ao longe (balança de leve): x0, y0, x1, y1
const TBG2_NAVIO = [675, 295, 865, 552];
// peixinhos nadando: x0, y0, x1, y1, fase
const TBG2_PEIXES = [
    [205, 900, 315, 960, 0.0], [245, 965, 360, 1030, 1.1], [700, 965, 805, 1025, 2.3], [635, 1040, 745, 1100, 3.4]
];

const tbg2Base = new Image(); tbg2Base.src = 'assets/images/fundos/fundo-tartaruga-base.jpg';
const tbg2Ok = () => tbg2Base.complete && tbg2Base.naturalWidth > 0;
function tartarugaBackgroundReady() { return tbg2Ok(); }

const TBG2_BOLHAS = Array.from({ length: 12 }, (_, i) => ({
    x: 80 + ((i * 331) % 780), vel: 30 + (i * 17) % 35, r: 4 + (i * 5) % 6, fase: i * 0.91
}));

// fatias horizontais da superfície do mar (as mesmas na água da frente da tartaruga)
function tbg2Ondas(ctx, t) {
    const [o0, o1] = TBG2_ONDAS;
    for (let y = o0; y < o1; y += 6) {
        const h = Math.min(6, o1 - y);
        const borda = Math.min(1, (y - o0) / 50, (o1 - y) / 50);
        ctx.drawImage(tbg2Base, 0, y, TBG2_W, h, Math.sin(y * 0.05 + t * 1.6) * 4 * borda, y, TBG2_W, h + 0.6);
    }
}

function drawTartarugaBackground(ctx, W, H, t, entry) {
    if (!tbg2Ok()) return false;
    if (entry === undefined) entry = 1;
    const e = 1 - Math.pow(1 - Math.min(Math.max(entry, 0), 1), 3);
    ctx.save();
    if (entry < 1) {
        const k = 1 + (1 - e) * 0.25;
        ctx.globalAlpha = Math.min(1, entry * 2.2);
        ctx.translate(W / 2, H / 2); ctx.scale(k, k); ctx.translate(-W / 2, -H / 2);
    }
    const s = Math.max(W / TBG2_W, H / TBG2_H);
    ctx.translate((W - TBG2_W * s) / 2, (H - TBG2_H * s) / 2);
    ctx.scale(s, s);
    ctx.drawImage(tbg2Base, 0, 0, TBG2_W, TBG2_H);

    // palmeiras balançando com o vento
    for (const [x0, x1, topo, pe, bal, f] of TBG2_PALMEIRAS) {
        for (let y = topo; y < pe; y += 5) {
            const h = Math.min(5, pe - y), k = (pe - y) / (pe - topo);
            ctx.drawImage(tbg2Base, x0, y, x1 - x0, h, x0 + Math.sin(t * 1.1 + f) * bal * k * k, y, x1 - x0, h + 0.6);
        }
    }
    {   // navio ao longe balançando
        const [x0, y0, x1, y1] = TBG2_NAVIO, cx = (x0 + x1) / 2;
        ctx.save(); ctx.translate(cx, y1); ctx.rotate(Math.sin(t * 0.9) * 0.02); ctx.translate(0, Math.sin(t * 1.2) * 2);
        ctx.drawImage(tbg2Base, x0, y0, x1 - x0, y1 - y0, x0 - cx, y0 - y1, x1 - x0, y1 - y0);
        ctx.restore();
    }
    tbg2Ondas(ctx, t);
    // peixinhos indo e voltando
    for (const [x0, y0, x1, y1, f] of TBG2_PEIXES) {
        const dx = Math.sin(t * 0.8 + f) * 5, dy = Math.sin(t * 2 + f) * 2;
        ctx.drawImage(tbg2Base, x0, y0, x1 - x0, y1 - y0, x0 + dx, y0 + dy, x1 - x0, y1 - y0);
    }
    ctx.globalCompositeOperation = 'screen';
    {   // sol pulsando
        const [x, y, r] = TBG2_SOL, a = 0.2 + Math.sin(t * 0.8) * 0.07;
        const g = ctx.createRadialGradient(x, y, r * 0.3, x, y, r);
        g.addColorStop(0, 'rgba(255,220,130,' + a + ')'); g.addColorStop(1, 'rgba(255,170,80,0)');
        ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    // brilho do sol tremendo na água
    for (let i = 0; i < 7; i++) {
        const y = 575 + i * 22, w = 120 - i * 10 + Math.sin(t * 3 + i * 1.7) * 18;
        ctx.fillStyle = 'rgba(255,210,120,' + (0.10 + Math.max(0, Math.sin(t * 2.4 + i * 2.2)) * 0.12) + ')';
        ctx.fillRect(505 - w / 2 + Math.sin(t * 1.3 + i) * 10, y, w, 5);
    }
    // raios de luz debaixo d'água
    for (let i = 0; i < 4; i++) {
        const x = 300 + i * 120 + Math.sin(t * 0.5 + i * 1.7) * 25;
        const a = 0.05 + Math.max(0, Math.sin(t * 0.9 + i * 2.1)) * 0.06;
        const g = ctx.createLinearGradient(0, 830, 0, 1350);
        g.addColorStop(0, 'rgba(200,255,230,' + a + ')'); g.addColorStop(1, 'rgba(200,255,230,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(x - 30, 830); ctx.lineTo(x + 30, 830); ctx.lineTo(x + 100, 1350); ctx.lineTo(x - 20, 1350); ctx.closePath(); ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
    ctx.strokeStyle = 'rgba(210,255,245,0.6)'; ctx.lineWidth = 2;
    for (const b of TBG2_BOLHAS) {
        const vida = 1450 - 850, y = 1450 - ((t * b.vel + b.fase * 300) % vida);
        ctx.beginPath(); ctx.arc(b.x + Math.sin(t * 2 + b.fase * 3) * 6, y, b.r, 0, Math.PI * 2); ctx.stroke();
    }
    if (entry < 1) {
        ctx.fillStyle = 'rgba(255,200,140,' + (0.45 * (1 - e)) + ')';
        ctx.fillRect(-50, -50, TBG2_W + 100, TBG2_H + 100);
    }
    ctx.restore();
    return true;
}

// ---------- mar "na frente" da tartaruga (igual ao da Baleia) ----------
function tartarugaMarY(W, H, yImg) {
    const s = Math.max(W / TBG2_W, H / TBG2_H);
    return (H - TBG2_H * s) / 2 + yImg * s;
}
function drawTartarugaMarNaFrente(ctx, W, H, t, x0, x1, topo, pe, alpha) {
    if (!tbg2Ok()) return;
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.beginPath();
    ctx.moveTo(x0, pe);
    for (let x = x0; x <= x1; x += 6) ctx.lineTo(x, topo(x));
    ctx.lineTo(x1, topo(x1)); ctx.lineTo(x1, pe); ctx.closePath();
    ctx.clip();
    const s = Math.max(W / TBG2_W, H / TBG2_H);
    ctx.translate((W - TBG2_W * s) / 2, (H - TBG2_H * s) / 2);
    ctx.scale(s, s);
    ctx.drawImage(tbg2Base, 0, 0, TBG2_W, TBG2_H);
    tbg2Ondas(ctx, t);
    ctx.restore();
}
