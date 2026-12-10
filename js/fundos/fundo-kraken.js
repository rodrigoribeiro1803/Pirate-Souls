// ======================================================
//  Fundo animado do Kraken (abismo escuro)
//  Uso: drawKrakenBackground(ctx, W, H, tempo, entrada)
// ======================================================
const KBG_W = 1024, KBG_H = 1536;
// cogumelos / corais que brilham: x, y, raio, cor
const KBG_BRILHOS = [
    [95, 880, 70, '90,170,255'], [655, 985, 55, '90,255,200'], [885, 1140, 60, '90,170,255'],
    [120, 1410, 55, '90,255,200'], [945, 1405, 55, '90,170,255'], [950, 760, 60, '120,255,160'], [770, 575, 45, '120,255,160']
];
// águas-vivas pequenas do fundo: x, y
const KBG_AGUAS = [[735, 170, 50], [185, 575, 55], [740, 700, 60]];
const KBG_FENDA = [470, 1230, 120];   // x, y, raio do brilho da fenda no chão

const kbgBase = new Image(); kbgBase.src = 'assets/images/fundos/fundo-kraken-base.jpg';
const kbgOk = () => kbgBase.complete && kbgBase.naturalWidth > 0;
function krakenBackgroundReady() { return kbgOk(); }

function drawKrakenBackground(ctx, W, H, t, entry) {
    if (!kbgOk()) return false;
    if (entry === undefined) entry = 1;
    const e = 1 - Math.pow(1 - Math.min(Math.max(entry, 0), 1), 3);
    ctx.save();
    if (entry < 1) {                                   // o abismo surge do escuro
        const k = 1 + (1 - e) * 0.25;
        ctx.globalAlpha = Math.min(1, entry * 2);
        ctx.translate(W / 2, H / 2); ctx.scale(k, k); ctx.translate(-W / 2, -H / 2);
    }
    const s = Math.max(W / KBG_W, H / KBG_H);
    ctx.translate((W - KBG_W * s) / 2, (H - KBG_H * s) / 2);
    ctx.scale(s, s);
    ctx.drawImage(kbgBase, 0, 0, KBG_W, KBG_H);

    // águas-vivas do fundo flutuando (recorta o pedaço e desloca para cima e para baixo)
    for (const [x, y, r] of KBG_AGUAS) {
        const dy = Math.sin(t * 0.9 + x) * 10;
        ctx.drawImage(kbgBase, x - r, y - r, r * 2, r * 2.4, x - r, y - r + dy, r * 2, r * 2.4);
    }
    ctx.globalCompositeOperation = 'screen';
    // brilhos pulsando
    KBG_BRILHOS.forEach(([x, y, r, cor], i) => {
        const a = 0.22 + Math.max(0, Math.sin(t * 1.3 + i * 1.7)) * 0.3;
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, 'rgba(' + cor + ',' + a + ')'); g.addColorStop(1, 'rgba(' + cor + ',0)');
        ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
    });
    for (const [x, y, r] of KBG_AGUAS) {
        const a = 0.25 + Math.sin(t * 2 + y) * 0.12, yy = y + Math.sin(t * 0.9 + x) * 10;
        const g = ctx.createRadialGradient(x, yy, 0, x, yy, r);
        g.addColorStop(0, 'rgba(120,255,230,' + a + ')'); g.addColorStop(1, 'rgba(120,255,230,0)');
        ctx.fillStyle = g; ctx.fillRect(x - r, yy - r, r * 2, r * 2);
    }
    {   // fenda do chão respirando
        const [x, y, r] = KBG_FENDA, a = 0.25 + Math.sin(t * 0.8) * 0.15;
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, 'rgba(80,255,190,' + a + ')'); g.addColorStop(1, 'rgba(80,255,190,0)');
        ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    ctx.globalCompositeOperation = 'source-over';
    if (entry < 1) {
        ctx.fillStyle = 'rgba(0,0,10,' + (0.6 * (1 - e)) + ')';
        ctx.fillRect(-50, -50, KBG_W + 100, KBG_H + 100);
    }
    ctx.restore();
    return true;
}
