// ======================================================
//  Fundo animado do Capitão Fantasma (mar assombrado sob a lua verde)
//  Uso: drawFantasmaBackground(ctx, W, H, tempo, entrada)
//    tempo   = segundos desde o começo da luta (sobe sempre)
//    entrada = 0 a 1 (0 = começou a entrar, 1 = já entrou)
// ======================================================
const FBG_W = 878, FBG_H = 1791;
const FBG_LUA = [300, 190, 190];                      // x, y, raio da lua (imagem original)
const FBG_LANTERNAS = [[125, 575, 95], [322, 705, 70], [775, 745, 80]];   // x, y, raio do brilho
const FBG_NEBLINA = [                                  // manchas de névoa que passeiam: y, tamanho, velocidade, fase
    [300, 330, 16, 0.0], [480, 380, 12, 1.7], [700, 420, 18, 3.1], [880, 380, 11, 4.4], [1030, 340, 14, 5.2], [1180, 360, 10, 2.4]
];

const FBG_ALGAS = [                                    // x0, x1, topo, pé, balanço (px), fase
    [10, 165, 1340, 1735, 7, 0.0],                     // canto esquerdo
    [758, 878, 1415, 1640, 7, 2.1]                      // canto direito
];

const fbgBase = new Image(); fbgBase.src = 'assets/images/fundos/fundo-fantasma-base.jpg';
const fbgOk = () => fbgBase.complete && fbgBase.naturalWidth > 0;
function fantasmaBackgroundReady() { return fbgOk(); }

// pedaços horizontais da imagem deslocados de lado (efeito de água ondulando / navio balançando)
function fbgFatias(ctx, x0, x1, y0, y1, passo, deslocamento) {
    for (let y = y0; y < y1; y += passo) {
        const h = Math.min(passo, y1 - y);
        const off = deslocamento(y + h / 2);
        ctx.drawImage(fbgBase, x0, y, x1 - x0, h, x0 + off, y, x1 - x0, h + 0.6);
    }
}

function drawFantasmaBackground(ctx, W, H, t, entry) {
    if (!fbgOk()) return false;
    if (entry === undefined) entry = 1;
    const e = 1 - Math.pow(1 - Math.min(Math.max(entry, 0), 1), 3);   // freia no final

    ctx.save();
    // entrada: a cena aparece da névoa, aproximando devagar
    if (entry < 1) {
        const k = 1 + (1 - e) * 0.35;
        ctx.globalAlpha = Math.min(1, entry * 2.2);
        ctx.translate(W / 2, H / 2); ctx.scale(k, k); ctx.translate(-W / 2, -H / 2);
    }
    // a imagem preenche a tela toda
    const s = Math.max(W / FBG_W, H / FBG_H);
    ctx.translate((W - FBG_W * s) / 2, (H - FBG_H * s) / 2);
    ctx.scale(s, s);

    // 1) fundo parado
    ctx.drawImage(fbgBase, 0, 0, FBG_W, FBG_H);

    // 2) céu e névoa "escorrendo" (ondulação lenta) + navio fantasma balançando
    fbgFatias(ctx, 0, FBG_W, 0, 1060, 6, y => Math.sin(t * 0.8 + y * 0.011) * 6 + Math.sin(t * 1.9 + y * 0.03) * 2);
    fbgFatias(ctx, 380, FBG_W, 200, 800, 6, y => Math.sin(t * 0.8 + y * 0.011) * 6 + Math.sin(t * 1.9 + y * 0.03) * 2
        + Math.sin(t * 0.9) * 9 * ((800 - y) / 600) + Math.sin(t * 1.7 + 1) * 2);

    // 3) mar ondulando
    fbgFatias(ctx, 0, FBG_W, 1060, 1400, 5, y => {
        const d = (y - 1060) / 340;
        return Math.sin(t * 1.5 + y * 0.035) * (3 + d * 8) + Math.sin(t * 2.6 + y * 0.09) * 2;
    });

    // 3b) algas dos cantinhos balançando (o pé fica parado, a ponta balança)
    for (const [x0, x1, yTop, yBase, amp, fase] of FBG_ALGAS) {
        fbgFatias(ctx, x0, x1, yTop, yBase, 5, y => {
            const d = Math.max(0, (yBase - y) / (yBase - yTop));        // 0 no pé, 1 na ponta
            return Math.sin(t * 1.5 + fase + d * 2.6) * amp * d * d + Math.sin(t * 2.7 + fase * 2) * 2.5 * d;
        });
    }

    // 4) névoa verde passeando
    ctx.globalCompositeOperation = 'screen';
    FBG_NEBLINA.forEach(([y, r, v, fase]) => {
        const x = ((fase * 120 + t * v * 9) % (FBG_W + 2 * r)) - r;
        const yy = y + Math.sin(t * 0.5 + fase) * 25;
        const g = ctx.createRadialGradient(x, yy, 0, x, yy, r);
        g.addColorStop(0, 'rgba(130,240,150,0.30)'); g.addColorStop(1, 'rgba(130,240,150,0)');
        ctx.fillStyle = g;
        ctx.fillRect(x - r, yy - r, r * 2, r * 2);
    });

    // 5) a lua pulsa devagar
    {
        const [lx, ly, lr] = FBG_LUA;
        const a = 0.28 + Math.sin(t * 1.1) * 0.12;
        const g = ctx.createRadialGradient(lx, ly, lr * 0.3, lx, ly, lr * 1.5);
        g.addColorStop(0, 'rgba(210,255,170,' + a + ')'); g.addColorStop(1, 'rgba(210,255,170,0)');
        ctx.fillStyle = g;
        ctx.fillRect(lx - lr * 1.6, ly - lr * 1.6, lr * 3.2, lr * 3.2);
    }

    // 6) lanternas piscando
    FBG_LANTERNAS.forEach(([lx, ly, lr], i) => {
        const f = 0.7 + Math.sin(t * 3.1 + i * 2.2) * 0.25 + Math.sin(t * 7.3 + i) * 0.15;
        const g = ctx.createRadialGradient(lx, ly, 0, lx, ly, lr);
        g.addColorStop(0, 'rgba(190,255,120,' + (f * 0.55) + ')'); g.addColorStop(1, 'rgba(190,255,120,0)');
        ctx.fillStyle = g;
        ctx.fillRect(lx - lr, ly - lr, lr * 2, lr * 2);
    });
    // 6b) faíscas fantasmas subindo do mar
    for (let i = 0; i < 26; i++) {
        const v = 28 + (i * 37) % 34, ciclo = (FBG_H * 0.75) / v;
        const u = ((t + i * 1.7) % ciclo) / ciclo;                         // 0..1 ao longo da subida
        const x = (i * 211) % FBG_W + Math.sin(t * 0.9 + i) * 22;
        const y = FBG_H * 0.82 - u * FBG_H * 0.75;
        const r = 3 + (i % 4) * 2.2, a = Math.sin(u * Math.PI) * 0.75;
        const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3);
        g.addColorStop(0, 'rgba(210,255,190,' + a + ')'); g.addColorStop(1, 'rgba(150,255,150,0)');
        ctx.fillStyle = g; ctx.fillRect(x - r * 3, y - r * 3, r * 6, r * 6);
    }
    ctx.globalCompositeOperation = 'source-over';

    // 7) clarão verde no começo da entrada
    if (entry < 1) {
        ctx.fillStyle = 'rgba(160,255,150,' + (0.35 * (1 - e)) + ')';
        ctx.fillRect(-50, -50, FBG_W + 100, FBG_H + 100);
    }
    ctx.restore();
    return true;
}
