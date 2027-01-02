'use strict';
// ============================================================
// LEVE: desenhos prontos que se repetem o jogo inteiro. Criar degradê e recortar tirinhas a cada quadro é o que mais
// esquenta o celular; aqui tudo é feito uma vez e reaproveitado, com a mesma cara.
// ============================================================
// bola de luz ou de névoa: degradê redondo pintado uma vez por chave. paradas: [posição 0 a 1, 'r,g,b', força]
const luzBolas = {};
function luzBola(g, chave, paradas, x, y, r, a) {
    if (!(a > 0) || !(r > 0)) return;
    let c = luzBolas[chave];
    if (!c) {
        c = luzBolas[chave] = document.createElement('canvas'); c.width = c.height = 128;
        const q = c.getContext('2d'), l = q.createRadialGradient(64, 64, 0, 64, 64, 64);
        for (const [p, cor, f] of paradas) l.addColorStop(p, 'rgba(' + cor + ',' + f + ')');
        q.fillStyle = l; q.fillRect(0, 0, 128, 128);
    }
    const era = g.globalAlpha; g.globalAlpha = era * Math.min(1, a); g.drawImage(c, x - r, y - r, r * 2, r * 2); g.globalAlpha = era;
}
// a mais comum: cheia no meio e some na borda. miolo (0 a 1) = até onde ela fica cheia
function nevoaBola(g, cor, x, y, r, a, miolo) {
    const k = miolo ? cor + '|' + miolo : cor;
    luzBola(g, k, luzBolas[k] ? null : miolo ? [[0, cor, 1], [miolo, cor, 1], [1, cor, 0]] : [[0, cor, 1], [1, cor, 0]], x, y, r, a);
}
// degradê que não muda de lugar: feito uma vez por chave (quem usa muda só a transparência, com globalAlpha)
const degrades = new Map();
function degrade(chave, faz) {
    let g = degrades.get(chave);
    if (!g) { if (degrades.size > 160) degrades.clear(); degrades.set(chave, g = faz()); }
    return g;
}
const degradeReto = (g, x0, y0, x1, y1, ...cores) => degrade([x0, y0, x1, y1, ...cores].join('|'), () => {
    const d = g.createLinearGradient(x0, y0, x1, y1); cores.forEach((c, i) => d.addColorStop(i / (cores.length - 1), c)); return d;
});
// posição de um pedaço, contada a partir de M (getTransform de antes do laço): uma ordem só por pedaço, em vez de ir e voltar
const poeM = (g, M, a, b, c, d, e, f) => g.setTransform(M.a * a + M.c * b, M.b * a + M.d * b, M.a * c + M.c * d, M.b * c + M.d * d, M.a * e + M.c * f + M.e, M.b * e + M.d * f + M.f);
// balanço contínuo: a imagem é cortada em faixas largas e cada faixa é INCLINADA até encontrar a próxima. Fica sem degrau
// nenhum e usa de 3 a 4 vezes menos desenhos que as tirinhas soltas.
// (medidas iguais na arte e no destino) desl(y) = quanto aquela altura anda para o lado
function faixasLado(g, im, x0, x1, y0, y1, passo, desl) {
    const n = Math.max(1, Math.round((y1 - y0) / passo)), h = (y1 - y0) / n, M = g.getTransform(); let a = desl(y0);
    for (let i = 0; i < n; i++) {
        const y = y0 + i * h, b = desl(y + h), c = (b - a) / h, hh = Math.min(h + 1, y1 - y);   // 1 a mais por baixo da próxima: sem fresta
        poeM(g, M, 1, 0, c, 1, a - c * y, 0); g.drawImage(im, x0, y, x1 - x0, hh, x0, y, x1 - x0, hh);
        a = b;
    }
    g.setTransform(M);
}
// o mesmo de pé: desl(x) = quanto aquela coluna sobe ou desce
function faixasPe(g, im, x0, x1, y0, y1, passo, desl) {
    const n = Math.max(1, Math.round((x1 - x0) / passo)), w = (x1 - x0) / n, M = g.getTransform(); let a = desl(x0);
    for (let i = 0; i < n; i++) {
        const x = x0 + i * w, b = desl(x + w), c = (b - a) / w, ww = Math.min(w + 1, x1 - x);
        poeM(g, M, 1, c, 0, 1, 0, a - c * x); g.drawImage(im, x, y0, ww, y1 - y0, x, y0, ww, y1 - y0);
        a = b;
    }
    g.setTransform(M);
}
// FIGURA PRONTA: botão, plaquinha, estrela ou texto que não muda é desenhado uma vez numa telinha do tamanho certo e depois só
// carimbado. chave = tudo o que muda a cara dele; mx, my = meia largura e meia altura; pinta() desenha com o centro em 0,0.
// Quem acabou de mudar de cara (crescendo, contando) é desenhado direto: só vira telinha se for pedido igual de novo.
const figuras = new Map(), figuraVista = new Map();
function figura(chave, x, y, mx, my, pinta, solta, z = 1) {   // mx pode ser uma função (só é medida quando a telinha nasce); solta = pode estar girada ou crescendo; z = tamanho
    const d = telaDpr(), k = chave + '|' + d, naTela = ctx.canvas === canvas, M = naTela ? ctx.getTransform() : null; let c = figuras.get(k);
    const serve = naTela && (solta || (Math.abs(M.a - d) < 1e-4 && Math.abs(M.d - d) < 1e-4 && !M.b && !M.c));   // ampliada ou girada: desenha direto, para não perder nitidez
    if (!serve || (!c && !figuraVista.has(k))) {
        if (serve) { if (figuraVista.size > 300) figuraVista.clear(); figuraVista.set(k, 1); }
        ctx.save(); ctx.translate(x, y); if (z !== 1) ctx.scale(z, z); pinta(); ctx.restore(); return;
    }
    if (!c) {
        if (figuras.size > 140) figuras.clear();
        c = document.createElement('canvas'); c.mx = Math.ceil(typeof mx === 'function' ? mx() : mx); c.my = Math.ceil(my); c.width = Math.ceil(c.mx * 2 * d); c.height = Math.ceil(c.my * 2 * d); c.onde = []; figuras.set(k, c);
        const era = ctx; ctx = c.getContext('2d'); ctx.scale(d, d); ctx.translate(c.mx, c.my);
        try { pinta(); } finally { ctx = era; }
    }
    // parada no lugar: encaixa nos pixels da tela, para ficar nítida; andando: posição exata, para deslizar liso
    let X = x - c.mx * z, Y = y - c.my * z;
    if (!solta) {
        const id = x + ',' + y; if (c.onde.includes(id)) { X = (Math.round(M.e + X * d) - M.e) / d; Y = (Math.round(M.f + Y * d) - M.f) / d; } else { c.onde.push(id); if (c.onde.length > 24) c.onde.shift(); }
    }
    ctx.drawImage(c, X, Y, c.width / d * z, c.height / d * z);
}
// PONTO: bolinha cheia (faísca, poeira, brasa) sem traçar um círculo por vez. ry = altura, se for oval
const pontos = {};
function ponto(g, cor, x, y, r, a, ry) {
    if (!(a > 0) || !(r > 0)) return;
    let c = pontos[cor];
    if (!c) { c = pontos[cor] = document.createElement('canvas'); c.width = c.height = 16; const q = c.getContext('2d'); q.fillStyle = cor[0] === '#' ? cor : 'rgb(' + cor + ')'; q.beginPath(); q.arc(8, 8, 7, 0, 6.2832); q.fill(); }
    const era = g.globalAlpha, w = r * 8 / 7, h = (ry || r) * 8 / 7; g.globalAlpha = era * Math.min(1, a); g.drawImage(c, x - w, y - h, w * 2, h * 2); g.globalAlpha = era;
}
// NÉVOA JUNTA: várias bolas de névoa enormes, uma por cima da outra, são somadas numa telinha pequena (névoa não tem detalhe) e
// vão para a tela de uma vez. Só para quem usa a mistura 'screen': a conta dá exatamente a mesma cor.
let nevoaCv = null;
function nevoaJunta(ctx, x, y, w, h, pinta) {
    const c = nevoaCv || (nevoaCv = document.createElement('canvas')), q = c.g || (c.g = c.getContext('2d', { alpha: false })), k = 160 / Math.max(w, h);
    const cw = Math.ceil(w * k), ch = Math.ceil(h * k); if (c.width !== cw || c.height !== ch) { c.width = cw; c.height = ch; }
    q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-over'; q.globalAlpha = 1; q.fillStyle = '#000'; q.fillRect(0, 0, cw, ch);
    q.setTransform(k, 0, 0, k, -x * k, -y * k); q.globalCompositeOperation = 'screen'; pinta(q);
    ctx.drawImage(c, 0, 0, cw, ch, x, y, cw / k, ch / k);
}
// a memória do aparelho (localStorage) é lida dezenas de vezes por quadro no mapa e nas conquistas: cada leitura vai ao disco.
// Aqui cada chave é lida uma vez e fica guardada; quem escreve ou apaga atualiza a cópia na hora.
(() => {
    try {
        const P = Storage.prototype, le = P.getItem, poe = P.setItem, tira = P.removeItem, limpa = P.clear, copia = new Map(), eu = window.localStorage;
        P.getItem = function (k) {
            if (this !== eu) return le.call(this, k);
            k = String(k); if (!copia.has(k)) copia.set(k, le.call(this, k)); return copia.get(k);
        };
        P.setItem = function (k, v) { if (this === eu) copia.delete(String(k)); poe.call(this, k, v); };   // (se faltar espaço, dá erro como antes e a cópia é relida)
        P.removeItem = function (k) { if (this === eu) copia.delete(String(k)); tira.call(this, k); };
        P.clear = function () { if (this === eu) copia.clear(); limpa.call(this); };
        window.addEventListener('storage', () => copia.clear());                                           // mudou em outra aba
    } catch (e) { }
})();
// foto da cena: na pausa nada muda atrás da janela, então o jogo desenha a cena uma vez e só mostra a foto
let fotoCv = null, fotoTem = false;
function fotoCena(parada) {
    if (!parada) { fotoTem = false; return false; }
    if (!fotoTem || fotoCv.width !== canvas.width || fotoCv.height !== canvas.height) return false;
    ctx.drawImage(fotoCv, 0, 0, W, H); return true;
}
function fotoGuarda() {
    if (!fotoCv) { fotoCv = document.createElement('canvas'); fotoCv._opaca = true; }
    if (fotoCv.width !== canvas.width || fotoCv.height !== canvas.height) { fotoCv.width = canvas.width; fotoCv.height = canvas.height; }
    const g = fotoCv.getContext('2d', { alpha: false }); g.drawImage(canvas, 0, 0); fotoTem = true;
}
