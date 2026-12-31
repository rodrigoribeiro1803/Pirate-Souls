'use strict';
// ============================================================
// BARRIS ESPECIAIS (Infinito e Difícil), regras aprovadas em 31-12-2026:
//   pólvora (60 pontos)       acertou: explode os barris que estão perto; cada um paga o ponto e o ouro normais
//   congelado (120 pontos)    acertou: tudo cai devagar por 3 segundos
//   amaldiçoado (200 pontos)  troca de símbolo UMA vez no meio da queda, com um aviso roxo antes
// Vem 1 a cada 10 barris, mais ou menos, nunca dois na tela. Se passar, tira a vida normal. Não nascem enquanto a arte não chega.
// Arte: assets/images/inimigos/barris/especial-<nome>.webp. Teste no computador: ?barril=polvora, gelo ou maldito
// ============================================================
const ESPECIAIS = {
    polvora: { pontos: 60, raio: 165, faisca: [0.785, -0.045] },   // faisca: ponta do pavio (fração do corpo do barril)
    gelo:    { pontos: 120, dura: 3 },
    maldito: { pontos: 200, onde: 0.42, aviso: 0.8 }           // onde: fração da queda em que o aviso começa
};
const ESP_IMG = {};
for (const n in ESPECIAIS) { ESP_IMG[n] = new Image(); ESP_IMG[n].src = 'assets/images/inimigos/barris/especial-' + n + '.webp'; }
const ESP_LENTO = 0.38;
let espConta = 6, espAntes = '', espGelo = 0, espFx = [], espFila = [];
const espTeste = (() => { const m = TESTE_AQUI && /[?&]barril=(\w+)/.exec(location.search); return m && ESPECIAIS[m[1]] ? m[1] : null; })();
const espImg = e => e && e.esp && ok(ESP_IMG[e.esp]) ? ESP_IMG[e.esp] : null;
function espZera() { espConta = 6; espAntes = ''; espGelo = 0; espFx = []; espFila = []; }   // restart (game.js)
function espSorteia() {   // chamado a cada barril que nasce
    if (modoJogo === 'historia' || enemies.some(e => e.esp) || --espConta > 0) return undefined;
    let L = Object.keys(ESPECIAIS).filter(n => (espTeste ? n === espTeste : score >= ESPECIAIS[n].pontos) && ok(ESP_IMG[n]));
    if (!L.length) return undefined;
    if (L.length > 1) L = L.filter(n => n !== espAntes);
    espConta = espTeste ? 3 : 8 + Math.floor(Math.random() * 5);
    espAntes = L[Math.floor(Math.random() * L.length)]; espNuvem(espAntes);   // já deixa a nuvem dele pintada
    return espAntes;
}
// o mesmo estouro do barril, em gelo ou em roxo (pintado uma vez)
const ESP_NUVEM = { gelo: ['#5FB4EE', 0.28], maldito: ['#9A3FE0', 0] }, espNuvemCv = {};
function espNuvem(n) {
    if (!ESP_NUVEM[n]) return null; if (espNuvemCv[n]) return espNuvemCv[n]; if (!ok(ESTOURO_V)) return null;
    const [cor, claro] = ESP_NUVEM[n], c = espNuvemCv[n] = document.createElement('canvas'), w = c.width = ESTOURO_V.naturalWidth, h = c.height = ESTOURO_V.naturalHeight, g = c.getContext('2d');
    g.drawImage(ESTOURO_V, 0, 0); g.globalCompositeOperation = 'color'; g.fillStyle = cor; g.fillRect(0, 0, w, h);
    if (claro) { g.globalCompositeOperation = 'source-over'; g.globalAlpha = claro; g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.globalAlpha = 1; }
    g.globalCompositeOperation = 'destination-in'; g.drawImage(ESTOURO_V, 0, 0); return c;
}
const espRitmo = () => { const u = Math.min(1, espGelo / 0.6, (ESPECIAIS.gelo.dura - espGelo) / 0.2 + 0.2); return espGelo > 0 ? 1 - (1 - ESP_LENTO) * Math.max(0, u) : 1; };   // entra e sai macio
function espTick(dt, chao) {
    espGelo = Math.max(0, espGelo - dt);
    for (const f of espFx) f.t += dt; espFx = espFx.filter(f => f.t < f.dura);
    for (const q of espFila) if ((q.t -= dt) <= 0 && enemies.includes(q.e)) popEnemy(q.e);
    espFila = espFila.filter(q => q.t > 0);
    for (const e of enemies) if (e.esp === 'maldito' && !e.doomed && !e.trocou) {
        if (e.aviso === undefined) { if (e.y > chao * ESPECIAIS.maldito.onde) { e.aviso = 0; sfx('maldicao'); } continue; }
        e.aviso += dt;
        if (e.aviso >= ESPECIAIS.maldito.aviso) { const L = SYMBOLS.filter(s => s !== e.sym); e.sym = L[Math.floor(Math.random() * L.length)]; e.trocou = true; espFx.push({ tipo: 'puf', x: e.x, y: e.y, t: 0, dura: 0.7 }); }
    }
}
function espEstoura(t) {   // o barril especial foi acertado (popEnemy)
    if (t.esp === 'polvora') {
        const R = ESPECIAIS.polvora.raio; espFx.push({ tipo: 'boom', x: t.x, y: t.y, t: 0, dura: 0.75 }); impacto(0.28, 60); sfx('polvora');
        for (const e of enemies) { const d = Math.hypot(e.x - t.x, e.y - t.y); if (!e.kind && d < R) { e.doomed = true; espFila.push({ e: e, t: 0.06 + d / R * 0.16 }); } }   // quem está perto vai junto, do mais perto para o mais longe
    } else if (t.esp === 'gelo') { espGelo = ESPECIAIS.gelo.dura; espFx.push({ tipo: 'frio', x: t.x, y: t.y, t: 0, dura: 0.9 }); sfx('gelo'); }
}
// a arte encaixa pelo CORPO do barril: gelo, pavio e correntes passam para fora. corpo = [x, y, largura, altura] em fração da arte
const ESP_CORPO = { polvora: [0.001, 0.067, 0.995, 0.931], gelo: [0, 0.016, 1, 0.983], maldito: [0.003, 0.002, 0.994, 0.996] };
function espArte(e, im) {
    const bh = 84, bw = bh * barrelImg.naturalWidth / barrelImg.naturalHeight, [x, y, w, h] = ESP_CORPO[e.esp], L = bw / w, A = bh / h;
    ctx.drawImage(im, -bw / 2 - x * L, -bh / 2 - y * A, L, A);
}
// por cima do barril: a faísca do pavio e o aviso da maldição (o símbolo continua limpo)
function espDesenha(e, bw, bh) {
    if (e.esp === 'polvora') {
        const [fx, fy] = ESPECIAIS.polvora.faisca, x = (fx - 0.5) * bw, y = (fy - 0.5) * bh, f = 0.75 + 0.25 * Math.sin(clock * 31) * Math.sin(clock * 17);
        mapaLuz(x, y, 20 * f, '255,170,60', 0.85); mapaLuz(x, y, 7, '255,245,200', 0.9);
        ctx.fillStyle = '#FFD873'; for (let i = 0; i < 5; i++) { const u = (clock * 2.3 + i * 0.2) % 1, a = i * 2.4 + Math.floor(clock * 2.3 + i * 0.2) * 1.7; ctx.globalAlpha = 1 - u; ctx.beginPath(); ctx.arc(x + Math.cos(a) * u * 15, y + Math.sin(a) * u * 12 + u * u * 9, 1.6 * (1 - u * 0.6), 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
    } else if (e.esp === 'maldito' && e.aviso !== undefined && !e.trocou) {
        const u = e.aviso / ESPECIAIS.maldito.aviso; mapaLuz(0, 4, 62, '190,70,255', 0.22 + 0.25 * u);
        ctx.strokeStyle = 'rgba(214,130,255,' + (0.5 + 0.5 * u) + ')'; ctx.lineWidth = 3;
        for (let i = 0; i < 3; i++) { const a = clock * 7 + i * 2.09, r = 47 - 14 * u; ctx.beginPath(); ctx.arc(0, 4, r, a, a + 1.1); ctx.stroke(); }
    }
}
// atrás dos barris: o frio nas bordas da tela enquanto tudo está lento
function espFundo() {
    const k = Math.min(1, espGelo / 0.6) * Math.min(1, (ESPECIAIS.gelo.dura - espGelo) / 0.25); if (espGelo <= 0 || k <= 0) return;
    const g = ctx.createRadialGradient(W / 2, H * 0.45, H * 0.28, W / 2, H * 0.45, H * 0.72); g.addColorStop(0, 'rgba(190,230,255,0)'); g.addColorStop(1, 'rgba(205,238,255,' + (0.62 * k).toFixed(3) + ')');
    ctx.save(); ctx.fillStyle = 'rgba(120,180,230,' + (0.14 * k).toFixed(3) + ')'; ctx.fillRect(-20, -20, W + 40, H + 40); ctx.fillStyle = g; ctx.fillRect(-20, -20, W + 40, H + 40);
    ctx.fillStyle = '#F2FBFF'; for (let i = 0; i < 26; i++) { const x = (espadaAcaso(i + 3) * W + Math.sin(clock + i) * 14 + W) % W, y = (espadaAcaso(i + 41) * H + clock * (22 + i % 5 * 8)) % H; ctx.globalAlpha = k * 0.8; ctx.beginPath(); ctx.arc(x, y, 1 + i % 3 * 0.8, 0, 7); ctx.fill(); }
    ctx.restore();
}
function espFrente() {   // estouros, por cima dos barris (curtos)
    for (const f of espFx) {
        const u = f.t / f.dura, s = 1 - Math.pow(1 - u, 3), R = ESPECIAIS.polvora.raio; ctx.save();
        if (f.tipo === 'boom') {
            for (let i = 0; i < 9; i++) { const a = i * 0.698 + 0.4, d = R * 0.62 * s * (0.75 + 0.35 * espadaAcaso(i + 7)); nevoaBola(ctx, i % 2 ? '70,58,52' : '110,92,80', f.x + Math.cos(a) * d, f.y + Math.sin(a) * d - u * 22, 34 + 30 * s, 0.55 * (1 - u)); }
            mapaLuz(f.x, f.y, R * (0.45 + 0.5 * s), '255,150,50', 0.95 * Math.pow(1 - u, 1.6)); mapaLuz(f.x, f.y, R * 0.35, '255,245,210', Math.max(0, 1 - u * 4));
            ctx.strokeStyle = 'rgba(255,214,140,' + (0.75 * Math.pow(1 - u, 2)).toFixed(3) + ')'; ctx.lineWidth = 7 * (1 - u); ctx.beginPath(); ctx.arc(f.x, f.y, R * s, 0, 7); ctx.stroke();
        } else {
            const c = f.tipo === 'frio' ? ['190,232,255', '235,250,255', H * 0.5] : ['176,60,240', '232,170,255', 64];
            mapaLuz(f.x, f.y, c[2] * (0.3 + 0.7 * s), c[0], 0.7 * (1 - u)); ctx.strokeStyle = 'rgba(' + c[1] + ',' + (0.8 * (1 - u)).toFixed(3) + ')'; ctx.lineWidth = 4 * (1 - u); ctx.beginPath(); ctx.arc(f.x, f.y, c[2] * s, 0, 7); ctx.stroke();
        }
        ctx.restore();
    }
}
