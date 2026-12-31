'use strict';
// ============================================================
// CLIMA (Modo Infinito e Difícil): garoa vira chuva, neblina ou tempestade, que chegam e vão embora durante a partida.
// Só muda o cenário, nunca a regra do jogo. Tudo é pintado ATRÁS dos barris, para o símbolo ficar sempre limpo.
// Na luta contra chefe o tempo para. Teste no computador: ?clima=chuva, ?clima=neblina ou ?clima=tempestade
// ============================================================
const CLIMAS = {
    //           chuva: 0 a 1   nevoa: 0 a 1   escuro: quanto o céu fecha   mar: ondas maiores   raio: relâmpagos
    limpo:      { chuva: 0,    nevoa: 0,    escuro: 0,    mar: 0,    raio: 0 },
    chuva:      { chuva: 0.55, nevoa: 0.12, escuro: 0.42, mar: 0.25, raio: 0 },
    neblina:    { chuva: 0,    nevoa: 1,    escuro: 0.16, mar: -0.35, raio: 0 },
    tempestade: { chuva: 1,    nevoa: 0.2,  escuro: 0.8,  mar: 0.8,  raio: 1 }
};
const CLIMA_CEU = 38, CLIMA_DURA = 34, CLIMA_VIRA = 6;   // segundos: céu limpo entre um e outro, duração, e quanto leva para mudar
const clima = { nome: 'limpo', falta: 26, v: { ...CLIMAS.limpo }, pontos: 0, ult: -1, ant: '', raio: null, prox: 5, arco: 0 };
const climaTeste = (() => { const m = TESTE_AQUI && /[?&]clima=(\w+)/.exec(location.search); return m && CLIMAS[m[1]] ? m[1] : null; })();
const climaVale = () => modoJogo !== 'historia';
function climaZera() { Object.assign(clima, { nome: 'limpo', falta: 20 + Math.random() * 16, v: { ...CLIMAS.limpo }, ant: '', raio: null, arco: 0 }); }
function climaTick() {
    const C = clima, dt = clock - C.ult; C.ult = clock;
    if (score < C.pontos || dt < 0) climaZera();                 // partida nova
    C.pontos = score;
    if (!(dt > 0 && dt < 0.3)) return;
    if (clock > 6) marImagem('tempestade');                       // baixa o céu fechado com calma, antes de precisar
    const lutando = !!boss || bossPending;
    if (climaTeste) C.nome = climaTeste;
    else if (!lutando && !over && (C.falta -= dt) <= 0) {
        if (C.nome === 'limpo') {
            const L = ['chuva', 'neblina', 'tempestade'].filter(n => n !== C.ant && (n !== 'tempestade' || score >= 40));   // a tempestade só depois de aquecer
            C.nome = C.ant = L[Math.floor(Math.random() * L.length)]; C.falta = CLIMA_DURA * (0.85 + Math.random() * 0.4);
        } else {
            if (C.nome !== 'neblina') C.arco = 1;                 // depois da chuva pode vir o arco-íris
            C.nome = 'limpo'; C.falta = CLIMA_CEU * (0.8 + Math.random() * 0.5);
        }
    }
    const A = CLIMAS[C.nome], p = Math.min(1, dt / (CLIMA_VIRA * 0.42));
    for (const k in A) C.v[k] += (A[k] - C.v[k]) * p;
    if (C.arco > 0 && C.nome === 'limpo') C.arco = Math.max(0, C.arco - dt / 20);
    // relâmpago: um clarão macio dentro das nuvens (nada de tela branca piscando)
    if (C.raio && clock - C.raio.t > 1.3) C.raio = null;
    if (C.v.raio > 0.6 && !lutando && (C.prox -= dt) <= 0) {
        C.raio = { t: clock, x: 0.12 + Math.random() * 0.76, y: 0.06 + Math.random() * 0.2 }; C.prox = 5 + Math.random() * 6;
        if (typeof temSom === 'function' && temSom('trovao')) setTimeout(() => sfx('trovao'), 500 + Math.random() * 700);
    }
}
// quanto do céu de tempestade aparece (0 a 1); na luta contra chefe ninguém vê o céu, então não pesa
function climaCeu() {
    if (typeof climaVale !== 'function' || !climaVale() || clima.v.raio < 0.02) return 0;
    if (!seaOk(marImagem('tempestade'))) return 0;
    const u = Math.min(1, clima.v.raio * 1.04); return u * u * (3 - 2 * u);
}
const climaOnda = () => climaVale() ? 1 + clima.v.mar * 0.7 : 1;   // (fundo-mar.js) tamanho das ondas

// nuvem macia de neblina, pintada uma vez
const climaNevoaCv = {};
function climaNevoaArte(cor) {
    if (climaNevoaCv[cor]) return climaNevoaCv[cor];
    const c = climaNevoaCv[cor] = document.createElement('canvas'); c.width = 512; c.height = 160; const g = c.getContext('2d');
    for (let i = 0; i < 60; i++) {   // bolas espalhadas por igual (sem monte no meio) e mais ralas nas pontas
        const a = (i + 0.5) / 60, b = (i * 0.618) % 1, p = Math.min(1, a * 4, (1 - a) * 4), r = 34 + 34 * ((i * 0.377) % 1), x = 72 + a * 368, y = 80 + (b - 0.5) * 34, q = g.createRadialGradient(x, y, 0, x, y, r);
        q.addColorStop(0, 'rgba(' + cor + ',' + (0.13 * p).toFixed(3) + ')'); q.addColorStop(1, 'rgba(' + cor + ',0)'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    return c;
}
// as quatro nuvens já emendadas numa faixa que dá a volta sem fim: cada camada é um ou dois desenhos do tamanho da tela, em vez de quatro maiores que ela
const climaFaixaCv = {};
function climaFaixa(cor) {
    if (climaFaixaCv[cor]) return climaFaixaCv[cor];
    const im = climaNevoaArte(cor), c = climaFaixaCv[cor] = document.createElement('canvas'), g = c.getContext('2d'), passo = 266; c.width = passo * 4; c.height = 176;
    for (let i = 0; i < 4; i++) for (const v of [0, -c.width]) g.drawImage(im, i * passo + v, 8 + Math.sin(i * 2) * 7, 512, 160);
    return c;
}
function climaNevoa(y, alt, vel, a, cor) {
    const im = climaFaixa(cor || CLIMA_COR[marHora.agora][1]), k = Math.max(W, 420) * 1.25 / 512, total = im.width, larg = W / k, cy = y + Math.sin(clock * 0.3 + vel) * 8 - alt * 0.05, ch = alt * 1.1;
    let sx = ((-clock * vel / k) % total + total) % total, x = 0;
    ctx.globalAlpha = a;
    while (x < larg) { const w = Math.min(total - sx, larg - x); ctx.drawImage(im, sx, 0, w, im.height, x * k, cy, w * k, ch); x += w; sx = 0; }
}
const CLIMA_NOITE = { dia: 0, por: 0.4, noite: 1.12 };
const CLIMA_COR = { dia: [[84, 98, 122], '226,236,242', '62,76,98'], por: [[112, 84, 112], '255,216,198', '78,56,88'], noite: [[84, 92, 124], '118,142,184', '20,28,50'] };   // céu fechado e neblina em cada hora
// logo depois do mar e antes do navio
function climaFundo() {
    if (!climaVale()) return;
    climaTick(); surpTick(clock);
    const V = clima.v, [cor] = CLIMA_COR[marHora.agora], mar = marHorizonte();
    ctx.save();
    if (clima.arco > 0.01 && marHora.agora === 'dia') climaArco(Math.min(1, clima.arco * 5, (1 - clima.arco) * 3), mar);
    const ceu = climaCeu(), esc = V.escuro * (1 - ceu * (1 - CLIMA_NOITE[marHora.agora]));   // o céu pintado já é escuro: aqui só entra a cor da hora
    if (esc > 0.01) {
        const c = k => 'rgb(' + cor.map(v => Math.round(255 + (v - 255) * esc * k)) + ')', g = degradeReto(ctx, 0, 0, 0, H, c(1), c(0.72), c(0.6));
        ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = g; ctx.fillRect(-20, -20, W + 40, H + 40); ctx.globalCompositeOperation = 'source-over';
    }
    if (V.escuro > 0.45 && ceu < 1) {   // nuvem carregada fechando o alto do céu, enquanto a arte dele chega
        const a = (V.escuro - 0.45) / 0.35 * (1 - ceu), nv = CLIMA_COR[marHora.agora][2]; climaNevoa(-H * 0.09, H * 0.3, 9, a, nv); climaNevoa(-H * 0.02, H * 0.26, -6, a * 0.8, nv); climaNevoa(-H * 0.12, H * 0.24, 14, a, nv); ctx.globalAlpha = 1;
    }
    if (clima.raio) climaRaio(clima.raio, V.escuro);
    if (V.nevoa > 0.03) { climaNevoa(mar - H * 0.13, H * 0.2, 7, V.nevoa * 0.85); climaNevoa(mar - H * 0.02, H * 0.2, -11, V.nevoa * 0.7); }
    if (V.chuva > 0.02) climaChuva(V.chuva, 0);
    ctx.restore();
}
// relâmpago dentro das nuvens (também nas ilhas de tempestade, em historia.js)
function climaRaio(R, forca) {
        const t = clock - R.t, s = (t0, d) => t < t0 ? 0 : Math.min(1, (t - t0) / 0.06) * Math.exp(-Math.max(0, t - t0 - 0.06) / d), a = (0.4 * s(0, 0.12) + 0.7 * s(0.24, 0.32)) * forca;
        if (a < 0.004) return;
        ctx.globalCompositeOperation = 'lighter'; const x = R.x * W, y = R.y * H, r = Math.max(W, H) * 0.55, g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, 'rgba(200,215,255,' + (0.6 * a).toFixed(3) + ')'); g.addColorStop(0.3, 'rgba(130,155,220,' + (0.3 * a).toFixed(3) + ')'); g.addColorStop(1, 'rgba(90,110,180,0)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over';
}
// depois do convés e da espuma, antes dos barris
function climaFrente() {
    if (!climaVale()) return;
    const V = clima.v, k = marHora.luz; if (k < 0.02) return;
    ctx.save();
    if (V.nevoa > 0.03) { climaNevoa(H * 0.66, H * 0.24, 16, V.nevoa * 0.5 * k); climaNevoa(H * 0.83, H * 0.2, -20, V.nevoa * 0.42 * k); }
    if (V.chuva > 0.02) { climaChuva(V.chuva * k, 1); climaPingos(V.chuva * k); }
    ctx.restore();
}
// riscos de chuva: longe (finos e lentos) e perto (compridos e rápidos)
function climaChuva(f, perto) {
    const n = Math.round((perto ? 60 : 130) * f), v = perto ? 1050 : 720, comp = perto ? 38 : 20, vento = 0.16 + 0.14 * f, alt = H + 80;
    ctx.globalAlpha = 1; ctx.lineCap = 'round'; ctx.lineWidth = perto ? 2.1 : 1.3; ctx.strokeStyle = 'rgba(214,230,248,' + (perto ? 0.55 : 0.46) * Math.min(1, f * 1.4) + ')'; ctx.beginPath();
    for (let i = 0; i < n; i++) {
        const q = i * 0.618 + clock * v * (0.86 + (i % 5) * 0.06) / alt, volta = Math.floor(q), y = (q - volta) * alt - 40, x = ((i * 0.377 + volta * 0.271) % 1) * (W + alt * vento) - y * vento;
        ctx.moveTo(x, y); ctx.lineTo(x - comp * vento, y + comp);
    }
    ctx.stroke();
}
// pingos estourando no convés
function climaPingos(f) {
    const n = Math.round(20 * f), top = H - DECK_H * 0.42; ctx.lineWidth = 1.3; ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) {
        const q = clock * 2.6 + i * 0.618, volta = Math.floor(q), u = q - volta, x = espadaAcaso(i * 13 + volta * 7) * W, y = top + espadaAcaso(i * 29 + volta * 3) * DECK_H * 0.3, a = (1 - u) * 0.6, r = 2 + u * 6;
        ctx.strokeStyle = 'rgba(225,238,250,' + a.toFixed(3) + ')'; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.35, 0, 0, Math.PI * 2);
        if (u < 0.45) for (const d of [-1, 0, 1]) { ctx.moveTo(x + d * 2, y - 1); ctx.lineTo(x + d * (3 + u * 9), y - 3 - u * 14 * (d ? 0.7 : 1)); }
        ctx.stroke();
    }
}
// arco-íris fraquinho atrás da ilha, no fim da chuva de dia
function climaArco(a, mar) {
    const R = Math.max(W * 0.62, 260), cx = W * 0.56, cy = mar + R * 0.18, cores = ['255,90,80', '255,165,70', '255,230,100', '120,215,120', '90,175,240', '150,120,220'];
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, mar); ctx.clip(); ctx.globalCompositeOperation = 'lighter'; ctx.lineWidth = R * 0.03;
    cores.forEach((c, i) => { ctx.strokeStyle = 'rgba(' + c + ',' + (0.17 * a).toFixed(3) + ')'; ctx.lineWidth = R * 0.034; ctx.beginPath(); ctx.arc(cx, cy, R - i * R * 0.026, Math.PI, Math.PI * 2); ctx.stroke(); });
    ctx.restore();
}
