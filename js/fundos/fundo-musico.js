// ======================================================
//  Fundo animado do Músico Fantasma (salão de concertos fantasma afundado no mar)
//  Uso: drawMusicoBackground(ctx, W, H, tempo, entrada)
//  Usa assets/images/fundos/fundo-musico-base.jpg se existir; sem ela, pinta um mar de neblina no código.
// ======================================================
const mbgBase = new Image(); mbgBase.src = 'assets/images/fundos/fundo-musico-base.jpg';
const mbgOk = () => mbgBase.complete && mbgBase.naturalWidth > 0;
function musicoBackgroundReady() { return true; }   // sempre pronto (tem o provisório)

// velas flutuando (posição em fração da tela, fase)
const MBG_VELAS = Array.from({ length: 9 }, (_, i) => ({ x: 0.08 + ((i * 0.317) % 0.84), y: 0.18 + ((i * 0.211) % 0.3), f: i * 1.3 }));

function drawMusicoBackground(ctx, W, H, t, entry) {
    if (entry === undefined) entry = 1;
    const e = 1 - Math.pow(1 - Math.min(Math.max(entry, 0), 1), 3);
    ctx.save();
    if (entry < 1) ctx.globalAlpha *= Math.min(1, entry * 2.2);
    if (mbgOk()) {
        const iw = mbgBase.naturalWidth, ih = mbgBase.naturalHeight;
        const s = Math.max(W / iw, H / ih), k = 1 + (1 - e) * 0.2;
        ctx.save();
        ctx.translate(W / 2, H / 2); ctx.scale(k, k); ctx.translate(-W / 2, -H / 2);
        ctx.drawImage(mbgBase, (W - iw * s) / 2, (H - ih * s) / 2, iw * s, ih * s);
        ctx.restore();
    } else {
        const mar = H * 0.5;
        let gr = ctx.createLinearGradient(0, 0, 0, mar);
        gr.addColorStop(0, '#120c24'); gr.addColorStop(1, '#3a2a5a');
        ctx.fillStyle = gr; ctx.fillRect(0, 0, W, mar + 1);
        ctx.fillStyle = 'rgba(240,235,255,0.9)';                 // lua
        ctx.beginPath(); ctx.arc(W * 0.78, H * 0.12, 26, 0, Math.PI * 2); ctx.fill();
        gr = ctx.createLinearGradient(0, mar, 0, H);
        gr.addColorStop(0, '#2a2348'); gr.addColorStop(1, '#0c0a1c');
        ctx.fillStyle = gr; ctx.fillRect(0, mar, W, H - mar);
        ctx.strokeStyle = 'rgba(200,180,255,0.18)'; ctx.lineWidth = 2;   // ondas
        for (let j = 0; j < 8; j++) {
            const y = mar + 8 + j * j * 10;
            ctx.beginPath();
            for (let x = 0; x <= W; x += 12) { const yy = y + Math.sin(x * 0.03 + t * 1.1 + j) * 2; if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy); }
            ctx.stroke();
        }
    }
    const img = mbgOk();
    // salão afundado (com a imagem): bolhinhas subindo e notas roxas pulsando de leve
    if (img) {
        ctx.strokeStyle = 'rgba(220,240,255,0.55)'; ctx.lineWidth = 1.5; ctx.beginPath();   // todas num traço só
        for (let i = 0; i < 14; i++) {
            const x = ((i * 0.271) % 1) * W + Math.sin(t * 1.3 + i) * 6, y = H - ((t * (18 + (i % 5) * 7) + i * 97) % (H + 40)) + 20;
            const r = 2 + (i % 3); ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, Math.PI * 2);
        }
        ctx.stroke();
    }
    // velas fantasmas flutuando (só no provisório, sem a imagem)
    for (const v of img ? [] : MBG_VELAS) {
        const x = v.x * W, y = v.y * H + Math.sin(t * 1.2 + v.f) * 6, fl = 0.8 + Math.sin(t * 9 + v.f) * 0.15;
        const g2 = ctx.createRadialGradient(x, y - 8, 0, x, y - 8, 22 * fl);
        g2.addColorStop(0, 'rgba(200,160,255,0.45)'); g2.addColorStop(1, 'rgba(200,160,255,0)');
        ctx.fillStyle = g2; ctx.fillRect(x - 24, y - 32, 48, 48);
        ctx.fillStyle = 'rgba(235,228,250,0.85)'; ctx.fillRect(x - 3, y - 4, 6, 12);
        ctx.fillStyle = 'rgba(200,160,255,0.9)'; ctx.beginPath(); ctx.ellipse(x, y - 8, 2.5, 5 * fl, 0, 0, Math.PI * 2); ctx.fill();
    }
    // neblina passando (só no provisório)
    if (!img) {
    ctx.fillStyle = 'rgba(190,170,230,0.07)';
    for (let i = 0; i < 4; i++) {
        const x = ((i * 0.33 + t * 0.012) % 1.4 - 0.2) * W;
        ctx.beginPath(); ctx.ellipse(x, H * (0.45 + i * 0.08), W * 0.4, 26, 0, 0, Math.PI * 2); ctx.fill();
    }
    }
    ctx.restore();
    return true;
}
