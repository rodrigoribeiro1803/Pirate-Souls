// ======================================================
//  Fundo animado da Baleia Branca (mar gelado à noite, lua cheia e icebergs)
//  Uso: drawBaleiaBackground(ctx, W, H, tempo, entrada)
//    tempo   = segundos desde o começo da luta (sobe sempre)
//    entrada = 0 a 1 (0 = começou a entrar, 1 = já entrou)
// ======================================================
const BBG_W = 941, BBG_H = 1672;
const BBG_LUA = [430, 200, 260];            // x, y, raio do brilho da lua
const BBG_ONDAS = [560, 1010];              // faixa da superfície que balança (topo, pé)
// coisas boiando (sobem e descem): x0, y0, x1, y1, fase
const BBG_BOIANDO = [
    [70, 690, 360, 840, 0.0],     // barril
    [590, 660, 820, 950, 1.7],    // arpão
    [745, 845, 935, 1015, 3.1]    // corda
];
// algas do fundo (o pé fica preso, a ponta balança): x0, x1, topo, pé, balanço, fase
const BBG_ALGAS = [
    [0, 180, 1190, 1480, 7, 0.4],
    [835, 941, 1215, 1470, 6, 2.2]
];

const bbgBase = new Image(); bbgBase.src = 'assets/images/fundos/fundo-baleia-base.jpg';
const bbgOk = () => bbgBase.complete && bbgBase.naturalWidth > 0;
function baleiaBackgroundReady() { return bbgOk(); }

// bolhinhas subindo debaixo d'água (posições fixas, só o tempo muda)
const BBG_BOLHAS = Array.from({ length: 14 }, (_, i) => ({
    x: 60 + ((i * 397) % 820), vel: 35 + (i * 13) % 40, r: 4 + (i * 7) % 7, fase: i * 0.77
}));

function drawBaleiaBackground(ctx, W, H, t, entry) {
    if (!bbgOk()) return false;
    if (entry === undefined) entry = 1;
    const e = 1 - Math.pow(1 - Math.min(Math.max(entry, 0), 1), 3);
    ctx.save();
    if (entry < 1) {                                   // a cena surge da névoa, aproximando
        const k = 1 + (1 - e) * 0.25;
        ctx.globalAlpha = Math.min(1, entry * 2.2);
        ctx.translate(W / 2, H / 2); ctx.scale(k, k); ctx.translate(-W / 2, -H / 2);
    }
    const s = Math.max(W / BBG_W, H / BBG_H);
    ctx.translate((W - BBG_W * s) / 2, (H - BBG_H * s) / 2);
    ctx.scale(s, s);
    ctx.drawImage(bbgBase, 0, 0, BBG_W, BBG_H);

    // superfície do mar balançando de lado (fatias horizontais)
    const [o0, o1] = BBG_ONDAS;
    for (let y = o0; y < o1; y += 6) {
        const h = Math.min(6, o1 - y);
        const borda = Math.min(1, (y - o0) / 60, (o1 - y) / 60);           // some nas bordas da faixa
        const dx = Math.sin(y * 0.045 + t * 1.5) * 4 * borda;
        ctx.drawImage(bbgBase, 0, y, BBG_W, h, dx, y, BBG_W, h + 0.6);
    }
    // coisas boiando
    for (const [x0, y0, x1, y1, f] of BBG_BOIANDO) {
        const dy = Math.sin(t * 1.4 + f) * 5, rot = Math.sin(t * 1.1 + f) * 0.03;
        const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
        ctx.save(); ctx.translate(cx, cy + dy); ctx.rotate(rot);
        ctx.drawImage(bbgBase, x0, y0, x1 - x0, y1 - y0, x0 - cx, y0 - cy, x1 - x0, y1 - y0);
        ctx.restore();
    }
    // algas balançando
    for (const [x0, x1, topo, pe, bal, f] of BBG_ALGAS) {
        for (let y = topo; y < pe; y += 5) {
            const h = Math.min(5, pe - y), k = (pe - y) / (pe - topo);
            ctx.drawImage(bbgBase, x0, y, x1 - x0, h, x0 + Math.sin(t * 1.3 + f + y * 0.01) * bal * k, y, x1 - x0, h + 0.6);
        }
    }
    ctx.globalCompositeOperation = 'screen';
    {   // lua respirando
        const [x, y, r] = BBG_LUA, a = 0.18 + Math.sin(t * 0.7) * 0.07;
        const g = ctx.createRadialGradient(x, y, r * 0.4, x, y, r);
        g.addColorStop(0, 'rgba(255,240,190,' + a + ')'); g.addColorStop(1, 'rgba(255,240,190,0)');
        ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    // raios de luz debaixo d'água tremendo
    for (let i = 0; i < 4; i++) {
        const x = 260 + i * 140 + Math.sin(t * 0.5 + i * 1.7) * 25;
        const a = 0.05 + Math.max(0, Math.sin(t * 0.9 + i * 2.1)) * 0.06;
        const g = ctx.createLinearGradient(0, 1000, 0, 1550);
        g.addColorStop(0, 'rgba(170,230,220,' + a + ')'); g.addColorStop(1, 'rgba(170,230,220,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(x - 30, 1000); ctx.lineTo(x + 30, 1000); ctx.lineTo(x + 110, 1550); ctx.lineTo(x - 10, 1550); ctx.closePath(); ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
    // bolhinhas subindo
    ctx.strokeStyle = 'rgba(190,235,230,0.55)'; ctx.lineWidth = 2;
    for (const b of BBG_BOLHAS) {
        const vida = 1600 - 1040, y = 1600 - ((t * b.vel + b.fase * 300) % vida);
        const x = b.x + Math.sin(t * 2 + b.fase * 3) * 6;
        ctx.beginPath(); ctx.arc(x, y, b.r, 0, Math.PI * 2); ctx.stroke();
    }
    if (entry < 1) {
        ctx.fillStyle = 'rgba(200,220,230,' + (0.5 * (1 - e)) + ')';      // névoa clareando
        ctx.fillRect(-50, -50, BBG_W + 100, BBG_H + 100);
    }
    ctx.restore();
    return true;
}

// ---------- mar "na frente" da baleia ----------
// onde fica (em pixels da tela) uma altura y da imagem do fundo
function baleiaMarY(W, H, yImg) {
    const s = Math.max(W / BBG_W, H / BBG_H);
    return (H - BBG_H * s) / 2 + yImg * s;
}
// redesenha um pedaço da água do fundo por cima da baleia: assim a parte de baixo dela
// fica DENTRO do mar (com a mesma água do cenário), em vez de parecer colada por cima.
//   x0, x1 = faixa da tela; topo(x) = altura da superfície (com ondinhas); pe = até onde cobre
function drawBaleiaMarNaFrente(ctx, W, H, t, x0, x1, topo, pe, alpha) {
    if (!bbgOk()) return;
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.beginPath();
    ctx.moveTo(x0, pe);
    for (let x = x0; x <= x1; x += 6) ctx.lineTo(x, topo(x));
    ctx.lineTo(x1, topo(x1)); ctx.lineTo(x1, pe); ctx.closePath();
    ctx.clip();
    const s = Math.max(W / BBG_W, H / BBG_H);
    ctx.translate((W - BBG_W * s) / 2, (H - BBG_H * s) / 2);
    ctx.scale(s, s);
    const [o0, o1] = BBG_ONDAS;
    ctx.drawImage(bbgBase, 0, 0, BBG_W, BBG_H);
    for (let y = o0; y < o1; y += 6) {                     // as mesmas ondas mexendo do fundo
        const h = Math.min(6, o1 - y);
        const borda = Math.min(1, (y - o0) / 60, (o1 - y) / 60);
        ctx.drawImage(bbgBase, 0, y, BBG_W, h, Math.sin(y * 0.045 + t * 1.5) * 4 * borda, y, BBG_W, h + 0.6);
    }
    ctx.restore();
}
