// ============================================================
// SALAS VIVAS DA TAVERNA: fogo, correntes, fagulhas, vapor e luz de cada loja, por cima do fundo e atrás do vendedor.
// pedacos: recorte do próprio fundo que se mexe pela placa de vídeo (vida-lisa.js), feito por reestruturacao/scripts/salas_vivas.py
//          [arte, x, y, largura, altura, segundos do ciclo], em pixels do fundo (756x1344). Sem placa de vídeo ficam parados.
// luz:     [x, y, raio, força, cor]: clarão que tremula como fogo.   fagulhas: [x, y, largura, até onde sobem, quantas]
// vapor:   [x, y, raio, cor]
// brilho:  [x, y, raio, força, cor, segundos]: luz calma, que respira devagar (luar)
// cintila: [x, y, largura, altura, quantos, comprimento, cor]: risquinhos de luz que acendem e apagam (lua no mar, estrelas, seda)
// raios:   [x em cima, y em cima, largura, x embaixo, y embaixo, largura, força, cor]: fachos de sol, cada um respirando no seu tempo
// vagalumes: [x, y, largura, altura, quantos]
// espelho: [x, y, meia largura, meia altura]: um reflexo atravessa o vidro de tempos em tempos
// tempestade: chuva e relâmpagos só dentro dos vidros da janela
// pendulos: folha com a faixa do teto sem as peças (em cima) e as peças penduradas (embaixo): [x na folha, largura, altura, x, y, gancho x, gancho y]. Feita por taverna_pendurados.py
// poeira:  [x, y, largura, altura, quantos, cor]: pó flutuando num facho de luz
// ============================================================
// chave = número da sala; com 'd' no fim, a mesma sala de dia; com 'p', o pôr do sol (tavArte em taverna.js diz qual está na tela)
const SALAS_VIVAS = {
    '0': { pedacos: [['sala-taverna-ceu', 160, 276, 436, 318, 13], ['sala-taverna-mar', 160, 590, 436, 160, 4.2], ['sala-taverna-vela-esq', 26, 482, 36, 54, 1.5], ['sala-taverna-vela-dir', 698, 482, 36, 54, 1.7]],
           pendulos: { arte: 'sala-taverna-pendurados', faixa: [30, 60, 700, 180], pecas: [[0, 110, 237, 44.7, 73.3, 80, 74], [112, 127, 135, 99.3, 80, 134, 80], [241, 110, 230, 166.7, 73.3, 202, 74], [353, 125, 127, 222.7, 81.3, 259, 80],
               [480, 105, 231, 510.7, 79.3, 546, 80], [587, 131, 138, 443.3, 79.3, 493, 80], [720, 110, 118, 541.3, 79.3, 584, 80], [832, 110, 207, 605.3, 73.3, 642, 74]] },
           tempestade: { arte: 'sala-taverna-vidros', x: 160, y: 276, w: 436, h: 474, olhos: [[360, 965], [397, 965]] } },
    '0d': { pedacos: [['sala-taverna-dia-ceu', 160, 376, 436, 216, 19], ['sala-taverna-dia-mar', 160, 590, 436, 160, 4.8]],
            pendulos: { arte: 'sala-taverna-dia-pendurados', faixa: [30, 60, 700, 180], calmo: 0.55, pecas: [[0, 106, 235, 46.7, 73.3, 80, 74], [108, 127, 135, 99.3, 80, 134, 80], [237, 112, 231, 164.7, 73.3, 202, 74], [351, 126, 128, 222, 80.7, 259, 80],
                [479, 105, 227, 510.7, 79.3, 546, 80], [586, 131, 136, 443.3, 80, 493, 80], [719, 110, 117, 542, 80, 584, 80], [831, 110, 207, 605.3, 73.3, 642, 74]] },
            cintila: [[372, 612, 90, 26, 12, 9, '255,252,225'], [378, 648, 120, 34, 9, 11, '255,250,215']],
            raios: [[300, 420, 70, 170, 1180, 150, 0.12, '255,240,196'], [420, 420, 80, 400, 1200, 190, 0.13, '255,240,196'], [530, 430, 50, 600, 1180, 130, 0.1, '255,240,196']],
            brilho: [[378, 1230, 230, 0.12, '255,226,160', 9]], poeira: [[378, 760, 420, 620, 30, '255,240,200']] },
    '-2': { pedacos: [['sala-mascotes-fonte', 586, 728, 158, 152, 0.95], ['sala-mascotes-trepadeiras', 150, 484, 462, 170, 4.7], ['sala-mascotes-folhas-esq', 0, 358, 184, 292, 5.6], ['sala-mascotes-folhas-dir', 640, 524, 116, 184, 5.1]],
            brilho: [[427, 409, 78, 0.3, '190,220,255', 7], [400, 940, 210, 0.13, '150,190,255', 9]],
            raios: [[400, 440, 90, 350, 960, 190, 0.09, '170,205,255']],
            cintila: [[668, 860, 96, 14, 8, 8, '225,242,255'], [330, 392, 130, 40, 7, 1.3, '225,238,255'], [250, 385, 60, 26, 3, 1.2, '225,238,255']],
            vagalumes: [[380, 640, 560, 420, 15]] },
    '-2d': { pedacos: [['sala-mascotes-dia-fonte', 586, 728, 158, 152, 0.95], ['sala-mascotes-dia-trepadeiras', 150, 484, 462, 170, 4.7], ['sala-mascotes-dia-folhas-esq', 0, 358, 184, 292, 5.6], ['sala-mascotes-dia-folhas-dir', 640, 524, 116, 184, 5.1]],
            raios: [[250, 370, 60, 130, 940, 110, 0.15, '255,246,200'], [360, 366, 80, 270, 960, 150, 0.17, '255,246,200'], [470, 370, 50, 410, 940, 100, 0.13, '255,246,200']],
            cintila: [[668, 860, 96, 14, 7, 8, '225,250,255']], brilho: [[380, 930, 210, 0.12, '255,235,170', 8]],
            poeira: [[330, 660, 420, 480, 30, '255,244,190']] },
    '-1d': { pedacos: [['sala-alfaiataria-dia-sedas', 168, 366, 434, 236, 6.2]],
             raios: [[770, 330, 130, 430, 1010, 230, 0.14, '255,242,210'], [720, 300, 90, 260, 980, 170, 0.1, '255,242,210']],
             poeira: [[430, 660, 420, 480, 30, '255,244,212']], espelho: [298, 673, 47, 99] },
    '-1': { pedacos: [['sala-alfaiataria-sedas', 168, 366, 434, 236, 5.8], ['sala-alfaiataria-velas', 96, 652, 72, 48, 1.7]],
            luz: [[131, 682, 130, 0.3, '255,170,70'], [110.5, 686, 20, 0.4, '255,200,110'], [131, 674, 20, 0.4, '255,200,110'], [151.5, 686, 20, 0.4, '255,200,110']],
            poeira: [[380, 560, 420, 380, 20, '255,214,150']], espelho: [298, 673, 47, 99] },
    '1d': { pedacos: [['sala-arsenal-dia-fogo', 630, 600, 94, 134, 1.25], ['sala-arsenal-dia-correntes', 76, 236, 226, 260, 5.2]],
           luz: [[677, 692, 200, 0.2, '255,130,40'], [677, 712, 80, 0.2, '255,190,80']],
           raios: [[-10, 330, 130, 330, 1010, 230, 0.14, '255,240,200'], [40, 300, 90, 500, 980, 170, 0.1, '255,240,200']],
           fagulhas: [[677, 716, 44, 130, 10]], vapor: [[36, 780, 26, '235,240,244']], poeira: [[250, 680, 420, 460, 26, '255,244,210']] },
    '1': { pedacos: [['sala-arsenal-fogo', 630, 600, 94, 134, 1.25], ['sala-arsenal-correntes', 76, 236, 226, 260, 5.2]],
           luz: [[677, 692, 250, 0.34, '255,130,40'], [677, 712, 80, 0.26, '255,190,80'], [600, 905, 190, 0.14, '255,130,40']],
           fagulhas: [[677, 716, 44, 150, 14]], vapor: [[36, 780, 26, '225,232,238']] },
    '2d': { pedacos: [['sala-estaleiro-dia-porto', 326, 606, 290, 240, 4.4], ['sala-estaleiro-dia-guincho', 488, 340, 100, 226, 5.4]],
            brilho: [[530, 690, 110, 0.12, '255,255,235', 6], [420, 920, 220, 0.11, '255,236,190', 8]],
            cintila: [[530, 700, 60, 40, 9, 11, '255,255,240'], [522, 764, 52, 26, 5, 13, '255,255,235'], [410, 790, 120, 70, 9, 13, '240,255,250']],
            poeira: [[470, 720, 320, 380, 20, '255,246,214']] },
    '2p': { pedacos: [['sala-estaleiro-por-porto', 326, 606, 290, 240, 3.9], ['sala-estaleiro-por-guincho', 488, 340, 100, 226, 5]],
           brilho: [[530, 636, 130, 0.26, '255,200,110', 7], [530, 636, 40, 0.3, '255,245,200', 5], [500, 880, 200, 0.12, '255,170,80', 7]],
           cintila: [[530, 700, 46, 34, 9, 11, '255,240,180'], [522, 764, 52, 26, 5, 13, '255,232,165'], [410, 790, 120, 70, 9, 13, '255,225,160']],
           poeira: [[470, 720, 300, 330, 18, '255,214,150']] },
    '2': { pedacos: [['sala-estaleiro-porto', 326, 606, 290, 240, 4.2], ['sala-estaleiro-guincho', 488, 340, 100, 226, 5]],
           brilho: [[483, 444, 66, 0.3, '190,220,255', 7], [508, 700, 90, 0.16, '170,210,255', 6], [440, 900, 210, 0.12, '150,190,255', 9]], luz: [[419, 645, 34, 0.32, '255,190,110']],
           cintila: [[508, 704, 60, 44, 10, 12, '225,242,255'], [522, 764, 52, 26, 5, 13, '225,242,255'], [410, 790, 120, 70, 8, 13, '200,228,255'], [420, 420, 110, 90, 7, 1.3, '230,240,255'], [560, 520, 70, 60, 4, 1.3, '230,240,255']],
           poeira: [[470, 720, 300, 330, 14, '190,215,255']] },
    '3d': { pedacos: [['sala-espadaria-dia-panos', 630, 428, 126, 306, 5.4], ['sala-espadaria-dia-vitral', 240, 440, 280, 60, 5]],
           raios: [[330, 470, 100, 270, 1080, 170, 0.12, '255,236,180'], [440, 470, 110, 440, 1100, 210, 0.15, '255,236,180']],
           brilho: [[378, 1000, 220, 0.13, '255,214,130', 8]], cintila: [[378, 476, 240, 14, 9, 7, '255,252,230']],
           poeira: [[400, 720, 300, 520, 34, '255,240,195']] },
    '3': { pedacos: [['sala-espadaria-panos', 630, 428, 126, 306, 4.6]],
           brilho: [[421, 417, 60, 0.3, '190,220,255', 6], [470, 560, 170, 0.16, '110,170,255', 9], [420, 850, 170, 0.12, '110,170,255', 9]],
           cintila: [[416, 477, 56, 15, 12, 9, '225,242,255'], [330, 440, 150, 24, 5, 1.2, '225,240,255'], [482, 430, 40, 20, 3, 1.2, '225,240,255']],
           poeira: [[455, 640, 170, 300, 26, '180,215,255']] }
};
const salasVivasImg = {};
function salaVivaImg(n) { let im = salasVivasImg[n]; if (!im) { im = salasVivasImg[n] = new Image(); im.src = 'assets/images/vida/' + n + '.webp'; lisaPrepara([n]); } return im; }
// tremor de fogo: três ritmos que nunca se repetem juntos (0 a 1)
const salaFogo = f => 0.62 + 0.17 * Math.sin(clock * 7.3 + f) + 0.13 * Math.sin(clock * 12.1 + f * 2.7) + 0.08 * Math.sin(clock * 19.7 + f * 1.3);
// tempestade atrás dos vidros: chuva correndo e, de vez em quando, um relâmpago macio. A arte é a máscara dos vidros (só o que está do lado de fora).
let salaChuva = null, salaClarao = null;
function salaTempestade(T) {
    const m = salaFolha(T.arte); if (!tavOk(m)) return;
    const q = tavTx(T.x, T.y), w = T.w * q.k, h = T.h * q.k, d = Math.min(1.25, 440 / w), cw = Math.ceil(w * d), ch = Math.ceil(h * d);
    if (!salaChuva) salaChuva = document.createElement('canvas'); if (salaChuva.width !== cw || salaChuva.height !== ch) { salaChuva.width = cw; salaChuva.height = ch; }
    const g = salaChuva.getContext('2d'), k = q.k * d; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, cw, ch); g.lineCap = 'round';
    for (const [n, v, comp, larg, a, f] of [[60, 620, 24, 0.9, 0.34, 0], [34, 860, 40, 1.4, 0.42, 7]]) {      // chuva de longe e de perto
        g.strokeStyle = 'rgba(198,222,245,' + a + ')'; g.lineWidth = Math.max(0.8, larg * k); g.beginPath();
        for (let i = 0; i < n; i++) {
            const u = (i * 0.618 + f + clock * v * (0.85 + (i % 5) * 0.07) / (T.h + 80)) % 1, volta = Math.floor(i * 0.618 + f + clock * v * (0.85 + (i % 5) * 0.07) / (T.h + 80));
            const y = u * (T.h + 80) - 40, x = ((i * 0.377 + volta * 0.271) % 1) * (T.w + 160) - y * 0.3; g.moveTo(x * k, y * k); g.lineTo((x - comp * 0.3) * k, (y + comp) * k);
        }
        g.stroke();
    }
    g.globalCompositeOperation = 'destination-in'; g.drawImage(m, 0, 0, cw, ch);
    ctx.drawImage(salaChuva, q.x, q.y, w, h);
    const ciclo = 11, vez = Math.floor(clock / ciclo), t = clock % ciclo - 2 - (vez * 0.618 % 1) * 6;            // um relâmpago a cada 11 s, em hora diferente
    if (t < 0 || t > 1.9) return;
    const sobe = (t0, dura) => t < t0 ? 0 : Math.min(1, (t - t0) / 0.07) * Math.exp(-Math.max(0, t - t0 - 0.07) / dura), a = Math.min(1, 0.45 * sobe(0, 0.12) + 0.8 * sobe(0.26, 0.34));
    if (!salaClarao) { salaClarao = document.createElement('canvas'); salaClarao.width = m.naturalWidth; salaClarao.height = m.naturalHeight; const c = salaClarao.getContext('2d'), l = c.createLinearGradient(0, 0, 0, salaClarao.height);
        l.addColorStop(0, '#cfe2ff'); l.addColorStop(0.55, '#8fb4e6'); l.addColorStop(1, '#40608c'); c.drawImage(m, 0, 0); c.globalCompositeOperation = 'source-in'; c.fillStyle = l; c.fillRect(0, 0, salaClarao.width, salaClarao.height); }
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a * 0.62; ctx.drawImage(salaClarao, q.x, q.y, w, h); ctx.globalAlpha = 1;
    const c = tavTx(T.x + T.w / 2, 800); nevoaBola(ctx, '130,170,235', c.x, c.y, 330 * c.k, a * 0.22);           // o clarão entra e bate no balcão
    for (const [x, y] of T.olhos || []) { const o = tavTx(x, y); nevoaBola(ctx, '255,214,120', o.x, o.y, 15 * o.k, sobe(0.26, 0.6) * 0.95); }   // os olhos do kraken do balcão respondem
    ctx.restore();
}
function salaFolha(n) { let m = salasVivasImg[n]; if (!m) { m = salasVivasImg[n] = new Image(); m.src = 'assets/images/vida/' + n + '.webp'; } return m; }
// canecas e boias: o navio joga e cada uma balança inteira no seu gancho, quase juntas (as compridas demoram mais)
function salaPendulos(P) {
    const m = salaFolha(P.arte); if (!tavOk(m)) return;
    const [fx, fy, fw, fh] = P.faixa, q = tavTx(fx, fy), k = q.k; ctx.drawImage(m, 0, 0, fw * 1.5, fh * 1.5, q.x, q.y, fw * k, fh * k);
    P.pecas.forEach(([sx, w, h, x, y, gx, gy], i) => {
        const g = tavTx(gx, gy), calmo = P.calmo || 1, t = clock * 6.283 / (w > 115 ? 4.6 : 5.4), a = calmo * (0.045 * Math.sin(t - gx * 0.0025) + 0.014 * Math.sin(clock * 1.9 + i * 1.7));
        ctx.save(); ctx.translate(g.x, g.y); ctx.rotate(a); ctx.drawImage(m, sx, 272, w, h, (x - gx) * k, (y - gy) * k, w / 1.5 * k, h / 1.5 * k); ctx.restore();
    });
}
// o que é do próprio fundo e se mexe: vem antes da luz do lampião (tavFundo), para a luz cair por cima
function salaVivaPedacos(sala) {
    const S = SALAS_VIVAS[sala]; if (!S) return;
    for (const [n, x, y, w, h, c] of S.pedacos || []) {
        const im = salaVivaImg(n), q = tavTx(x, y); if (!tavOk(im) || q.x > W * 1.5 || q.x + w * q.k < -W * 0.5) continue;
        lisaPinta(n, im, q.x, q.y, w * q.k, h * q.k, c, !!tavDesliza);
    }
    if (S.pendulos) salaPendulos(S.pendulos);
}
function salaVivaDesenha(sala) {
    const S = SALAS_VIVAS[sala]; if (!S) return;
    ctx.save();
    if (S.tempestade) salaTempestade(S.tempestade);
    ctx.globalCompositeOperation = 'lighter';
    (S.luz || []).forEach(([x, y, r, a, cor], i) => { const q = tavTx(x, y); nevoaBola(ctx, cor, q.x, q.y, r * q.k * (0.94 + 0.1 * salaFogo(i)), a * salaFogo(i * 1.7)); });
    for (const [x, y, larg, sobe, n] of S.fagulhas || []) for (let i = 0; i < n; i++) {
        const vida = 1.1 + (i * 0.37) % 0.9, t = (clock + i * 1.618) / vida, u = t % 1, r = Math.sin(Math.floor(t) * 12.9898 + i * 78.233) * 43758.5453, s = r - Math.floor(r);   // cada volta nasce num lugar
        const q = tavTx(x + (s - 0.5) * larg + Math.sin(u * 6 + i) * 5 + (s - 0.5) * 26 * u, y - sobe * (0.45 + 0.55 * ((s * 7) % 1)) * (1 - (1 - u) * (1 - u)));
        const a = Math.min(1, u * 8) * (1 - u) * (0.7 + 0.3 * Math.sin(clock * 23 + i));
        nevoaBola(ctx, '255,140,40', q.x, q.y, 5.5 * q.k, a * 0.7);
        ctx.fillStyle = 'rgba(255,232,160,' + a.toFixed(3) + ')'; ctx.beginPath(); ctx.arc(q.x, q.y, Math.max(0.7, (1.5 - u * 0.7) * q.k), 0, Math.PI * 2); ctx.fill();
    }
    (S.brilho || []).forEach(([x, y, r, a, cor, seg], i) => { const q = tavTx(x, y); nevoaBola(ctx, cor, q.x, q.y, r * q.k, a * (0.72 + 0.28 * Math.sin(clock * 6.283 / seg + i))); });
    (S.raios || []).forEach(([x1, y1, l1, x2, y2, l2, a, cor], i) => {
        const A = tavTx(x1, y1), B = tavTx(x2 + Math.sin(clock * 0.21 + i) * 10, y2), k = A.k, f = a * (0.65 + 0.35 * Math.sin(clock * (0.33 + i * 0.09) + i * 2));
        for (const p of [1, 0.6]) {                                     // dois fachos, um dentro do outro: borda macia
            const g = ctx.createLinearGradient(A.x, A.y, B.x, B.y); g.addColorStop(0, 'rgba(' + cor + ',0)'); g.addColorStop(0.22, 'rgba(' + cor + ',' + (f * 0.6).toFixed(3) + ')'); g.addColorStop(1, 'rgba(' + cor + ',0)');   // nasce e some sem borda
            ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(A.x - l1 / 2 * p * k, A.y); ctx.lineTo(A.x + l1 / 2 * p * k, A.y); ctx.lineTo(B.x + l2 / 2 * p * k, B.y); ctx.lineTo(B.x - l2 / 2 * p * k, B.y); ctx.fill();
        }
    });
    for (const [x, y, larg, alt, n, comp, cor] of S.cintila || []) for (let i = 0; i < n; i++) {
        const a = Math.max(0, Math.sin(clock * (0.9 + (i * 0.37) % 0.8) + i * 2.4)); if (a < 0.03) continue;
        const q = tavTx(x + ((i * 0.618) % 1 - 0.5) * larg + Math.sin(clock * 0.7 + i) * 1.5, y + ((i * 0.377 + 0.13) % 1 - 0.5) * alt), l = comp * (0.6 + (i * 0.29) % 0.8) * q.k;
        ctx.fillStyle = 'rgba(' + cor + ',' + (a * 0.8).toFixed(3) + ')'; ctx.beginPath(); ctx.ellipse(q.x, q.y, l / 2, Math.max(0.55, 0.8 * q.k), 0, 0, Math.PI * 2); ctx.fill();
    }
    for (const [x, y, larg, alt, n] of S.vagalumes || []) for (let i = 0; i < n; i++) {        // cada um passeia num laço só seu e pisca devagar
        const f = i * 2.399, v = 0.16 + (i % 4) * 0.03, a = Math.pow(Math.max(0, Math.sin(clock * (0.75 + (i % 5) * 0.13) + f * 3)), 1.6); if (a < 0.03) continue;
        const q = tavTx(x + ((i * 0.618) % 1 - 0.5) * larg + Math.sin(clock * v * 2.1 + f) * 38 + Math.sin(clock * v * 5.3 + f * 2) * 9, y + ((i * 0.377 + 0.2) % 1 - 0.5) * alt + Math.sin(clock * v * 2.9 + f * 1.7) * 24 + Math.cos(clock * v * 6.1 + f) * 6);
        nevoaBola(ctx, '190,235,90', q.x, q.y, 13 * q.k, a * 0.55);
        ctx.fillStyle = 'rgba(244,255,190,' + a.toFixed(3) + ')'; ctx.beginPath(); ctx.arc(q.x, q.y, Math.max(0.9, 1.9 * q.k), 0, Math.PI * 2); ctx.fill();
    }
    if (S.espelho) {
        const [x, y, rx, ry] = S.espelho, u = (clock % 5.5) / 1.6; if (u < 1) {
            const q = tavTx(x, y), k = q.k, c = q.x + (u * 2 - 1) * rx * 2.6 * k, g = ctx.createLinearGradient(c - 22 * k, q.y - 10 * k, c + 22 * k, q.y + 10 * k), a = 0.5 * Math.sin(u * Math.PI);
            g.addColorStop(0, 'rgba(255,245,220,0)'); g.addColorStop(0.45, 'rgba(255,245,220,' + a.toFixed(3) + ')'); g.addColorStop(0.55, 'rgba(255,245,220,' + (a * 0.5).toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,245,220,0)');
            ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(q.x, q.y, rx * k, ry * k, 0, 0, Math.PI * 2); ctx.fill();
        }
    }
    for (const [x, y, larg, alt, n, cor] of S.poeira || []) for (let i = 0; i < n; i++) {
        const u = ((i * 0.618) % 1 + clock * (0.012 + (i % 5) * 0.003)) % 1, a = Math.sin(u * Math.PI) * (0.35 + 0.35 * Math.sin(clock * 1.3 + i * 2.1)); if (a < 0.02) continue;
        const q = tavTx(x + ((i * 0.377 + 0.1) % 1 - 0.5) * larg + Math.sin(clock * 0.4 + i) * 12, y + (u - 0.5) * alt);
        ctx.fillStyle = 'rgba(' + cor + ',' + a.toFixed(3) + ')'; ctx.beginPath(); ctx.arc(q.x, q.y, Math.max(0.8, (0.9 + (i % 4) * 0.35) * q.k), 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
    for (const [x, y, r, cor] of S.vapor || []) for (let i = 0; i < 6; i++) {
        const u = (clock * 0.16 + i / 6) % 1, q = tavTx(x + Math.sin(u * 5 + i * 2) * 9, y - u * 120);
        nevoaBola(ctx, cor, q.x, q.y, r * (0.5 + u) * q.k, 0.2 * Math.sin(u * Math.PI));
    }
    ctx.restore();
}
