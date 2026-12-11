// ======================================================
//  Fundo animado da Enguia Elétrica (mar de tempestade à noite, com a água formigando de eletricidade)
//  Uso: drawEnguiaBackground(ctx, W, H, tempo, entrada)
//  Usa assets/images/fundos/fundo-enguia-base.jpg (756×1344) se existir; sem ela, pinta um mar de tempestade no código.
// ======================================================
const EBG_W = 756, EBG_H = 1344;
const EBG_MAR = 748;                          // altura da linha do mar (horizonte) na imagem: a enguia nada nela
const ebgBase = new Image(); ebgBase.src = 'assets/images/fundos/fundo-enguia-base.jpg';
const ebgOk = () => ebgBase.complete && ebgBase.naturalWidth > 0;
function enguiaBackgroundReady() { return true; }   // sempre pronto (tem o provisório)

// clarões de relâmpago no céu: momento (s, repete a cada EBG_CICLO) e posição x (fração)
const EBG_CICLO = 9;
const EBG_RELAMPAGOS = [[1.2, 0.22], [4.9, 0.74], [5.25, 0.7], [7.6, 0.4]];
// brilhos elétricos na água (posições fixas, piscando)
const EBG_BRILHOS = Array.from({ length: 14 }, (_, i) => ({ x: ((i * 0.377) % 1), y: 0.5 + ((i * 0.293) % 1) * 0.45, f: i * 1.7 }));

function drawEnguiaBackground(ctx, W, H, t, entry) {
    if (entry === undefined) entry = 1;
    const e = 1 - Math.pow(1 - Math.min(Math.max(entry, 0), 1), 3);
    ctx.save();
    if (entry < 1) ctx.globalAlpha *= Math.min(1, entry * 2.2);
    if (ebgOk()) {
        const s = Math.max(W / EBG_W, H / EBG_H);
        const k = 1 + (1 - e) * 0.2;                           // entrada: começa com zoom e assenta
        ctx.save();
        ctx.translate(W / 2, H / 2); ctx.scale(k, k); ctx.translate(-W / 2, -H / 2);
        ctx.drawImage(ebgBase, (W - EBG_W * s) / 2, (H - EBG_H * s) / 2, EBG_W * s, EBG_H * s);
        ctx.restore();
    } else {
        const ceu = H * 0.36;
        let gr = ctx.createLinearGradient(0, 0, 0, ceu);
        gr.addColorStop(0, '#0f1430'); gr.addColorStop(1, '#2a2f5a');
        ctx.fillStyle = gr; ctx.fillRect(0, 0, W, ceu + 1);
        gr = ctx.createLinearGradient(0, ceu, 0, H);
        gr.addColorStop(0, '#0e4a55'); gr.addColorStop(0.5, '#0a3440'); gr.addColorStop(1, '#051c24');
        ctx.fillStyle = gr; ctx.fillRect(0, ceu, W, H - ceu);
        ctx.fillStyle = 'rgba(20,22,48,0.85)';                 // nuvens pesadas
        for (let i = 0; i < 6; i++) {
            const x = ((i * 0.21 + t * 0.006) % 1.2 - 0.1) * W, y = ceu * (0.25 + (i % 3) * 0.18);
            ctx.beginPath(); ctx.ellipse(x, y, W * 0.22, ceu * 0.12, 0, 0, Math.PI * 2); ctx.fill();
        }
        ctx.strokeStyle = 'rgba(160,230,240,0.25)'; ctx.lineWidth = 2;   // ondas
        for (let j = 0; j < 9; j++) {
            const y = ceu + 8 + j * j * 9;
            ctx.beginPath();
            for (let x = 0; x <= W; x += 12) { const yy = y + Math.sin(x * 0.03 + t * 1.4 + j) * (2 + j * 0.4); if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy); }
            ctx.stroke();
        }
    }
    // a água formigando: brilhinhos elétricos que piscam
    for (const b of EBG_BRILHOS) {
        const k = Math.max(0, Math.sin(t * 2.3 + b.f));
        if (k < 0.6) continue;
        const x = b.x * W + Math.sin(t * 0.7 + b.f) * 10, y = b.y * H, r = 10 + 14 * k;
        const g2 = ctx.createRadialGradient(x, y, 0, x, y, r);
        g2.addColorStop(0, 'rgba(255,240,130,' + 0.35 * (k - 0.6) / 0.4 + ')'); g2.addColorStop(1, 'rgba(120,230,255,0)');
        ctx.fillStyle = g2; ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    // relâmpagos ao longe: clarão no céu
    const c = t % EBG_CICLO;
    for (const [m, px] of EBG_RELAMPAGOS) {
        const d = c - m;
        if (d < 0 || d > 0.35) continue;
        const a = (d < 0.08 ? 1 : Math.max(0, 1 - (d - 0.08) / 0.27)) * 0.35;
        const g3 = ctx.createRadialGradient(px * W, H * 0.1, 0, px * W, H * 0.1, W * 0.7);
        g3.addColorStop(0, 'rgba(210,200,255,' + a + ')'); g3.addColorStop(1, 'rgba(210,200,255,0)');
        ctx.fillStyle = g3; ctx.fillRect(0, 0, W, H * 0.6);
    }
    ctx.restore();
    return true;
}
