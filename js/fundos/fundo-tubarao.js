// ======================================================
//  Fundo animado do Tubarão Acorrentado (cemitério de navios e ossadas)
//  Uso: drawTubaraoBackground(ctx, W, H, tempo, entrada, vermelho)
//    tempo    = segundos desde o começo da luta (sobe sempre)
//    entrada  = 0 a 1 (0 = começou a entrar, 1 = já entrou)
//    vermelho = 0 a 1 (água ficando vermelha na hora do bote)
// ======================================================
const TBG_W = 941, TBG_H = 1672;
// velas rasgadas penduradas (o topo fica preso, a ponta balança): x0, x1, topo, pé, balanço, fase
const TBG_VELAS = [
    [400, 670, 385, 615, 7, 0.0],
    [200, 315, 300, 460, 6, 1.4],
    [540, 675, 245, 325, 4, 2.6]
];
// algas (o pé fica preso, a ponta balança): x0, x1, topo, pé, balanço, fase
const TBG_ALGAS = [
    [235, 315, 485, 635, 7, 0.3],
    [740, 795, 740, 885, 6, 1.9],
    [795, 890, 1385, 1560, 7, 3.1]
];
// corais (balançam bem pouquinho)
const TBG_CORAIS = [
    [0, 165, 880, 1080, 3, 0.8],
    [795, 935, 770, 940, 3, 2.2]
];
const TBG_BANDEIRA = [628, 862, 168, 335];   // x0 (mastro), x1 (ponta), y0, y1

const tbgBase = new Image(); tbgBase.src = 'assets/images/fundos/fundo-tubarao-base.jpg';
const tbgOk = () => tbgBase.complete && tbgBase.naturalWidth > 0;
function tubaraoBackgroundReady() { return tbgOk(); }

// fatias horizontais deslocadas de lado
function tbgFatiasH(ctx, x0, x1, y0, y1, passo, desl) {
    for (let y = y0; y < y1; y += passo) {
        const h = Math.min(passo, y1 - y);
        ctx.drawImage(tbgBase, x0, y, x1 - x0, h, x0 + desl(y + h / 2), y, x1 - x0, h + 0.6);
    }
}
// fatias verticais deslocadas para cima/baixo (bandeira tremulando)
function tbgFatiasV(ctx, x0, x1, y0, y1, passo, desl) {
    for (let x = x0; x < x1; x += passo) {
        const w = Math.min(passo, x1 - x);
        ctx.drawImage(tbgBase, x, y0, w, y1 - y0, x, y0 + desl(x + w / 2), w + 0.6, y1 - y0);
    }
}

function drawTubaraoBackground(ctx, W, H, t, entry, vermelho) {
    if (!tbgOk()) return false;
    if (entry === undefined) entry = 1;
    vermelho = vermelho || 0;
    const e = 1 - Math.pow(1 - Math.min(Math.max(entry, 0), 1), 3);

    ctx.save();
    // entrada: a cena surge do escuro, aproximando
    if (entry < 1) {
        const k = 1 + (1 - e) * 0.3;
        ctx.globalAlpha = Math.min(1, entry * 2.2);
        ctx.translate(W / 2, H / 2); ctx.scale(k, k); ctx.translate(-W / 2, -H / 2);
    }
    const s = Math.max(W / TBG_W, H / TBG_H);
    ctx.translate((W - TBG_W * s) / 2, (H - TBG_H * s) / 2);
    ctx.scale(s, s);

    // 1) fundo parado
    ctx.drawImage(tbgBase, 0, 0, TBG_W, TBG_H);

    // 2) superfície da água lá em cima ondulando
    tbgFatiasH(ctx, 0, TBG_W, 0, 140, 5, y => Math.sin(t * 1.3 + y * 0.06) * 4);

    // 3) bandeira pirata tremulando (presa no mastro, a ponta mexe mais)
    {
        const [x0, x1, y0, y1] = TBG_BANDEIRA;
        tbgFatiasV(ctx, x0, x1, y0, y1, 4, x => {
            const d = (x - x0) / (x1 - x0);
            return Math.sin(t * 3 - d * 6) * 7 * d;
        });
    }
    // 4) velas rasgadas balançando com a corrente
    for (const [x0, x1, yTop, yBase, amp, fase] of TBG_VELAS) {
        tbgFatiasH(ctx, x0, x1, yTop, yBase, 5, y => {
            const d = Math.max(0, (y - yTop) / (yBase - yTop));          // 0 no topo (preso), 1 na ponta
            return Math.sin(t * 1.2 + fase + d * 2.2) * amp * d;
        });
    }
    // 5) algas e corais
    for (const [x0, x1, yTop, yBase, amp, fase] of TBG_ALGAS.concat(TBG_CORAIS)) {
        tbgFatiasH(ctx, x0, x1, yTop, yBase, 5, y => {
            const d = Math.max(0, (yBase - y) / (yBase - yTop));          // 0 no pé, 1 na ponta
            return Math.sin(t * 1.4 + fase + d * 2.6) * amp * d * d;
        });
    }

    // 6) raios de luz vermelha pulsando
    ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < 4; i++) {
        const x = 300 + i * 110 + Math.sin(t * 0.5 + i * 1.6) * 25;
        const a = 0.09 + Math.max(0, Math.sin(t * 1.1 + i * 1.9)) * 0.09;
        const g = ctx.createLinearGradient(0, 0, 0, 760);
        g.addColorStop(0, 'rgba(255,110,80,' + a + ')'); g.addColorStop(1, 'rgba(255,110,80,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(x - 30, 0); ctx.lineTo(x + 30, 0); ctx.lineTo(x + 150 - i * 40, 760); ctx.lineTo(x - 60 - i * 40, 760); ctx.closePath(); ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';

    // 7) água ficando vermelha (bote do tubarão)
    if (vermelho > 0.01) {
        ctx.fillStyle = 'rgba(170,15,20,' + (0.38 * vermelho) + ')';
        ctx.fillRect(0, 0, TBG_W, TBG_H);
        const g = ctx.createRadialGradient(TBG_W / 2, TBG_H * 0.45, TBG_W * 0.2, TBG_W / 2, TBG_H * 0.45, TBG_H * 0.75);
        g.addColorStop(0, 'rgba(120,0,0,0)'); g.addColorStop(1, 'rgba(90,0,0,' + (0.55 * vermelho) + ')');
        ctx.fillStyle = g; ctx.fillRect(0, 0, TBG_W, TBG_H);
    }

    // 8) clarão vermelho na entrada
    if (entry < 1) {
        ctx.fillStyle = 'rgba(200,40,30,' + (0.4 * (1 - e)) + ')';
        ctx.fillRect(-50, -50, TBG_W + 100, TBG_H + 100);
    }
    ctx.restore();
    return true;
}
