// ============================================================
// FOLHA VIRANDO: a página se curva e passa por cima da lombada, como um livro de verdade.
// Usada nos livros da história, dos chefes (conquistas) e da taverna.
//
//   folhaFoto(n, R, desenha): desenha a página na tela (dentro de R) e guarda uma "foto" dela.
//                             n = 0 frente, 1 verso (duas fotos podem existir ao mesmo tempo).
//   folhaVira(R, p, frente, verso, opc): desenha a folha presa na borda esquerda de R (a lombada)
//                             virando para a esquerda. p = 0 (deitada em R) até 1 (deitada do outro lado).
//       frente = foto da face de cima; verso = foto da página que aparece quando ela pousa do outro lado
//       (null = papel liso). opc.some = a folha some no fim (livro de uma página só, como o da taverna).
//   Para virar para trás: a mesma chamada com as páginas trocadas e p = 1 - p.
// (carregue antes dos livros; usa ctx e canvas do game.js na hora de desenhar)
// ============================================================
const FOLHA_FATIAS = 72;      // fatias verticais da folha (mais = curva mais lisa)
const FOLHA_CURVA = 0.6;      // quanto a ponta solta vai na frente da lombada (0 = folha dura, sem curvar)
const FOLHA_PAPEL = '#E3CFA0'; // cor do verso quando não há página atrás
const folhaCv = [document.createElement('canvas'), document.createElement('canvas')];

function folhaFoto(n, R, desenha) {
    const m = ctx.getTransform(), c = folhaCv[n];
    const sx = R.x * m.a + m.e, sy = R.y * m.d + m.f;
    const sw = Math.max(1, Math.round(R.w * m.a)), sh = Math.max(1, Math.round(R.h * m.d));
    if (c.width !== sw || c.height !== sh) { c.width = sw; c.height = sh; }
    ctx.save(); ctx.beginPath(); ctx.rect(R.x, R.y, R.w, R.h); ctx.clip(); desenha(); ctx.restore();
    const g = c.getContext('2d'); g.clearRect(0, 0, sw, sh);
    try { g.drawImage(canvas, sx, sy, sw, sh, 0, 0, sw, sh); } catch (e) { }
    return c;
}

function folhaVira(R, p, frente, verso, opc) {
    opc = opc || {};
    p = Math.min(1, Math.max(0, p));
    const L = R.w, x0 = R.x, cy = R.y + R.h / 2, N = FOLHA_FATIAS, B = FOLHA_CURVA;
    const D = L * 5.5;                                   // distância da "câmera": a folha levantada fica um pouco maior
    // ângulo de cada ponto da folha (s = 0 na lombada, 1 na ponta solta): a ponta vai na frente e a folha curva
    const ang = s => Math.PI * Math.min(1, Math.max(0, p * (1 + B) - B * (1 - s)));
    const pts = [{ x: 0, z: 0 }];
    for (let i = 0; i < N; i++) {
        const t = ang((i + 0.5) / N), a = pts[i];
        pts.push({ x: a.x + (L / N) * Math.cos(t), z: a.z + (L / N) * Math.sin(t) });
    }
    const proj = q => x0 + q.x * D / (D - q.z);
    const alfa = opc.some ? Math.min(1, Math.max(0, (1 - p) / 0.3)) : 1;
    if (alfa <= 0) return;
    const ergue = Math.sin(Math.PI * p);

    ctx.save();
    // sombra da folha levantada nas páginas de baixo
    if (ergue > 0.01) {
        const pe = proj(pts[N]);
        const sl = Math.min(pe, x0) - L * 0.12, sr = Math.max(pe, x0) + L * 0.12;
        const sg = ctx.createLinearGradient(sl, 0, sr, 0);
        sg.addColorStop(0, 'rgba(20,10,4,0)'); sg.addColorStop(0.5, 'rgba(20,10,4,' + (0.28 * ergue * alfa) + ')'); sg.addColorStop(1, 'rgba(20,10,4,0)');
        ctx.fillStyle = sg; ctx.fillRect(Math.max(sl, x0 - L), R.y, Math.min(sr, x0 + L) - Math.max(sl, x0 - L), R.h);
    }
    ctx.globalAlpha = alfa;
    for (let i = 0; i < N; i++) {
        const a = pts[i], b = pts[i + 1], t = ang((i + 0.5) / N), c = Math.cos(t);
        const xa = proj(a), xb = proj(b), zm = (a.z + b.z) / 2;
        const h = R.h * D / (D - zm), y = cy - h / 2;
        const dx = Math.min(xa, xb), dw = Math.abs(xb - xa) + 0.7;   // um fio a mais para não aparecer emenda
        if (c >= 0) {                                    // face de cima ainda virada para nós
            const fw = frente.width / N;
            ctx.drawImage(frente, i * fw, 0, fw, frente.height, dx, y, dw, h);
            ctx.fillStyle = 'rgba(20,10,4,' + (0.42 * (1 - c)) + ')';    // escurece ao ficar de pé
        } else {                                         // já passou da metade: aparece o verso
            if (verso) {
                const vw = verso.width / N;
                ctx.drawImage(verso, (N - 1 - i) * vw, 0, vw, verso.height, dx, y, dw, h);
            } else { ctx.fillStyle = FOLHA_PAPEL; ctx.fillRect(dx, y, dw, h); }
            ctx.fillStyle = 'rgba(20,10,4,' + (0.42 * (1 + c)) + ')';
        }
        ctx.fillRect(dx, y, dw, h);
    }
    // brilho na dobra (luz batendo na curva do papel)
    if (ergue > 0.05) {
        let k = 0, best = 1;
        for (let i = 0; i <= N; i++) { const t = Math.abs(Math.cos(ang(i / N))); if (t < best) { best = t; k = i; } }
        const xk = proj(pts[k]), hk = R.h * D / (D - pts[k].z);
        const lg = ctx.createLinearGradient(xk - 10, 0, xk + 10, 0);
        lg.addColorStop(0, 'rgba(255,240,200,0)'); lg.addColorStop(0.5, 'rgba(255,240,200,' + (0.22 * ergue) + ')'); lg.addColorStop(1, 'rgba(255,240,200,0)');
        ctx.fillStyle = lg; ctx.fillRect(xk - 10, cy - hk / 2, 20, hk);
    }
    ctx.restore();
}
