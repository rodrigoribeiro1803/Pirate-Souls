// ======================================================
//  Fundo animado da Bruxa Vodu (manguezal assombrado onde o pântano encontra o mar)
//  Uso: drawBruxaBackground(ctx, W, H, tempo, entrada)
//  Usa assets/images/fundos/fundo-bruxa-base.jpg se existir; sem ela, pinta um manguezal no código.
// ======================================================
const xbgBase = new Image(); xbgBase.src = 'assets/images/fundos/fundo-bruxa-base.jpg';
const xbgOk = () => xbgBase.complete && xbgBase.naturalWidth > 0;
function bruxaBackgroundReady() { return true; }   // sempre pronto (tem o provisório)

// vaga-lumes (posição em fração da tela, fase)
const XBG_LUMES = Array.from({ length: 16 }, (_, i) => ({ x: (i * 0.377) % 1, y: 0.2 + ((i * 0.233) % 0.55), f: i * 1.7 }));

function drawBruxaBackground(ctx, W, H, t, entry) {
    if (entry === undefined) entry = 1;
    const e = 1 - Math.pow(1 - Math.min(Math.max(entry, 0), 1), 3);
    ctx.save();
    if (entry < 1) ctx.globalAlpha *= Math.min(1, entry * 2.2);
    const img = xbgOk();
    if (img) {
        const iw = xbgBase.naturalWidth, ih = xbgBase.naturalHeight;
        const s = Math.max(W / iw, H / ih), k = 1 + (1 - e) * 0.2;
        ctx.save();
        ctx.translate(W / 2, H / 2); ctx.scale(k, k); ctx.translate(-W / 2, -H / 2);
        ctx.drawImage(xbgBase, (W - iw * s) / 2, (H - ih * s) / 2, iw * s, ih * s);
        ctx.restore();
    } else {
        const mar = H * 0.5;
        let gr = ctx.createLinearGradient(0, 0, 0, mar);
        gr.addColorStop(0, '#0a1410'); gr.addColorStop(1, '#22402e');
        ctx.fillStyle = gr; ctx.fillRect(0, 0, W, mar + 1);
        ctx.fillStyle = 'rgba(230,245,210,0.9)';                     // lua
        ctx.beginPath(); ctx.arc(W * 0.8, H * 0.11, 24, 0, Math.PI * 2); ctx.fill();
        gr = ctx.createLinearGradient(0, mar, 0, H);
        gr.addColorStop(0, '#1c3326'); gr.addColorStop(1, '#07100b');
        ctx.fillStyle = gr; ctx.fillRect(0, mar, W, H - mar);
        // mangues dos lados (silhuetas com raízes)
        ctx.fillStyle = '#06100a';
        for (const lado of [0, 1]) {
            const bx = lado ? W : 0, d = lado ? -1 : 1;
            ctx.beginPath(); ctx.moveTo(bx, mar - H * 0.28);
            ctx.quadraticCurveTo(bx + d * W * 0.3, mar - H * 0.22, bx + d * W * 0.18, mar - H * 0.1);
            ctx.lineTo(bx + d * W * 0.12, mar + 6); ctx.lineTo(bx, mar + 6); ctx.closePath(); ctx.fill();
            ctx.strokeStyle = '#06100a'; ctx.lineWidth = 4;
            for (let i = 0; i < 4; i++) {
                ctx.beginPath(); ctx.moveTo(bx + d * W * (0.04 + i * 0.03), mar - H * 0.08);
                ctx.quadraticCurveTo(bx + d * W * (0.1 + i * 0.05), mar - H * 0.02, bx + d * W * (0.08 + i * 0.06), mar + 8); ctx.stroke();
            }
        }
        ctx.strokeStyle = 'rgba(160,255,140,0.14)'; ctx.lineWidth = 2;    // ondinhas
        for (let j = 0; j < 8; j++) {
            const y = mar + 10 + j * j * 10;
            ctx.beginPath();
            for (let x = 0; x <= W; x += 12) { const yy = y + Math.sin(x * 0.03 + t * 0.9 + j) * 2; if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy); }
            ctx.stroke();
        }
        ctx.fillStyle = 'rgba(140,230,120,0.06)';                         // neblina verde
        for (let i = 0; i < 4; i++) {
            const x = ((i * 0.33 + t * 0.012) % 1.4 - 0.2) * W;
            ctx.beginPath(); ctx.ellipse(x, H * (0.45 + i * 0.08), W * 0.4, 24, 0, 0, Math.PI * 2); ctx.fill();
        }
    }
    // vaga-lumes verdes piscando (com ou sem a imagem)
    for (const v of XBG_LUMES) {
        const a = Math.max(0, Math.sin(t * 1.4 + v.f));
        if (a <= 0.05) continue;
        const x = v.x * W + Math.sin(t * 0.7 + v.f) * 14, y = v.y * H + Math.cos(t * 0.9 + v.f) * 10;
        const g2 = ctx.createRadialGradient(x, y, 0, x, y, 9);
        g2.addColorStop(0, 'rgba(190,255,150,' + (0.8 * a) + ')'); g2.addColorStop(1, 'rgba(190,255,150,0)');
        ctx.fillStyle = g2; ctx.fillRect(x - 9, y - 9, 18, 18);
    }
    ctx.restore();
    return true;
}
