// ======================================================
//  Fundo animado do Caranguejo Guardião (caverna do tesouro)
//  Uso: drawCaranguejoBackground(ctx, W, H, tempo, entrada)
//    tempo   = segundos desde o começo da luta (sobe sempre)
//    entrada = 0 a 1 (0 = começou a entrar, 1 = já entrou)
// ======================================================
const CBG_W = 941, CBG_H = 1672;
// pedras preciosas que brilham: x, y, raio do brilho, cor
const CBG_JOIAS = [
    [88, 420, 110, '255,90,90'], [215, 290, 80, '120,255,140'], [880, 410, 95, '255,90,90'],
    [795, 560, 90, '140,255,120'], [893, 668, 90, '210,120,255'], [150, 1195, 70, '120,255,140'],
    [92, 1405, 85, '255,90,90'], [868, 1505, 70, '110,170,255'], [735, 1290, 60, '255,215,90']
];
const CBG_AGUA = [380, 1290, 780, 1560];               // x0, y0, x1, y1 da poça no chão
const CBG_ALGAS = [                                    // x0, x1, topo, pé, balanço, fase
    [220, 330, 500, 720, 6, 0.0], [520, 640, 690, 860, 6, 1.8]
];

const cbgBase = new Image(); cbgBase.src = 'assets/images/fundos/fundo-caranguejo-base.jpg';
const cbgOk = () => cbgBase.complete && cbgBase.naturalWidth > 0;
function caranguejoBackgroundReady() { return cbgOk(); }

function cbgFatias(ctx, x0, x1, y0, y1, passo, deslocamento) {
    for (let y = y0; y < y1; y += passo) {
        const h = Math.min(passo, y1 - y);
        ctx.drawImage(cbgBase, x0, y, x1 - x0, h, x0 + deslocamento(y + h / 2), y, x1 - x0, h + 0.6);
    }
}
function cbgEstrela(ctx, x, y, r, a) {
    ctx.globalAlpha = a; ctx.fillStyle = '#FFF8D8';
    ctx.beginPath();
    ctx.moveTo(x, y - r); ctx.lineTo(x + r * 0.22, y - r * 0.22); ctx.lineTo(x + r, y); ctx.lineTo(x + r * 0.22, y + r * 0.22);
    ctx.lineTo(x, y + r); ctx.lineTo(x - r * 0.22, y + r * 0.22); ctx.lineTo(x - r, y); ctx.lineTo(x - r * 0.22, y - r * 0.22);
    ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}

function drawCaranguejoBackground(ctx, W, H, t, entry) {
    if (!cbgOk()) return false;
    if (entry === undefined) entry = 1;
    const e = 1 - Math.pow(1 - Math.min(Math.max(entry, 0), 1), 3);

    ctx.save();
    // entrada: a caverna "acende" com um clarão dourado, aproximando
    if (entry < 1) {
        const k = 1 + (1 - e) * 0.3;
        ctx.globalAlpha = Math.min(1, entry * 2.2);
        ctx.translate(W / 2, H / 2); ctx.scale(k, k); ctx.translate(-W / 2, -H / 2);
    }
    const s = Math.max(W / CBG_W, H / CBG_H);
    ctx.translate((W - CBG_W * s) / 2, (H - CBG_H * s) / 2);
    ctx.scale(s, s);

    // 1) fundo parado
    ctx.drawImage(cbgBase, 0, 0, CBG_W, CBG_H);

    // 2) água do fundo da caverna ondulando de leve (parte de cima, onde entra a luz)
    cbgFatias(ctx, 230, 720, 60, 560, 6, y => Math.sin(t * 1.1 + y * 0.02) * 3);
    // 3) algas balançando
    for (const [x0, x1, yTop, yBase, amp, fase] of CBG_ALGAS) {
        cbgFatias(ctx, x0, x1, yTop, yBase, 5, y => {
            const d = Math.max(0, (yBase - y) / (yBase - yTop));
            return Math.sin(t * 1.4 + fase + d * 2.4) * amp * d * d;
        });
    }
    // 4) poça do chão refletindo o ouro
    const [ax0, ay0, ax1, ay1] = CBG_AGUA;
    cbgFatias(ctx, ax0, ax1, ay0, ay1, 4, y => Math.sin(t * 2.2 + y * 0.08) * 2.5);

    ctx.globalCompositeOperation = 'screen';
    // 5) raios de luz vindo do alto, balançando
    for (let i = 0; i < 3; i++) {
        const x = 420 + i * 70 + Math.sin(t * 0.6 + i * 1.7) * 30;
        const a = 0.10 + Math.sin(t * 0.9 + i * 2.1) * 0.05;
        const g = ctx.createLinearGradient(0, 0, 0, 900);
        g.addColorStop(0, 'rgba(190,255,220,' + a + ')'); g.addColorStop(1, 'rgba(190,255,220,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(x - 25, 0); ctx.lineTo(x + 25, 0); ctx.lineTo(x + 120, 900); ctx.lineTo(x - 70, 900); ctx.closePath(); ctx.fill();
    }
    // 6) pedras preciosas pulsando
    CBG_JOIAS.forEach(([x, y, r, cor], i) => {
        const a = 0.25 + Math.max(0, Math.sin(t * 1.6 + i * 1.3)) * 0.4;
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, 'rgba(' + cor + ',' + a + ')'); g.addColorStop(1, 'rgba(' + cor + ',0)');
        ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
    });
    // 7) bolhinhas subindo
    for (let i = 0; i < 14; i++) {
        const v = 40 + (i * 29) % 30, ciclo = 900 / v;
        const u = ((t + i * 1.3) % ciclo) / ciclo;
        const x = 260 + (i * 97) % 440 + Math.sin(t * 1.3 + i) * 12;
        const y = 1000 - u * 900, r = 4 + (i % 3) * 3;
        ctx.globalAlpha = Math.sin(u * Math.PI) * 0.7;
        ctx.strokeStyle = '#DFFFF4'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    // 8) estrelinhas piscando no ouro e nas joias
    for (let i = 0; i < 12; i++) {
        const a = Math.max(0, Math.sin(t * 2.3 + i * 2.7)) ** 6;
        if (a < 0.05) continue;
        const j = CBG_JOIAS[i % CBG_JOIAS.length];
        const x = i < CBG_JOIAS.length ? j[0] + 10 : 60 + (i * 173) % 820;
        const y = i < CBG_JOIAS.length ? j[1] - 15 : 1120 + (i * 97) % 450;
        cbgEstrela(ctx, x, y, 10 + a * 14, a);
    }

    // 9) clarão dourado na entrada
    if (entry < 1) {
        ctx.fillStyle = 'rgba(255,215,110,' + (0.45 * (1 - e)) + ')';
        ctx.fillRect(-50, -50, CBG_W + 100, CBG_H + 100);
    }
    ctx.restore();
    return true;
}
