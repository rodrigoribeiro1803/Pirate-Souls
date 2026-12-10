// ============================================================
// TAVERNA (loja) - tela cheia, aberta pela ilha da Taverna no mapa
//   prateleira de cima  -> navio na garrafa  -> Navios
//   prateleira do meio  -> chapéu de capitão -> Capitães
//   prateleira de baixo -> 3 runs            -> Runs
//   o polvo taverneiro fica atrás do balcão, à esquerda
// Imagens em assets/images/taverna/   (carregue ANTES do game.js, depois do rum.js)
// ============================================================

const TAV_W = 756, TAV_H = 1344;       // tamanho da imagem de fundo
// posições em pixels do fundo (756x1344)
const TAV = {
    navio:   { x: 515, y: 400, w: 170 },             // em cima da prateleira de cima (y = tampo da prateleira)
    chapeu:  { x: 425, y: 540, w: 150 },             // prateleira do meio
    runs:    { x: 520, y: 682, h: 112, gap: 0 },    // prateleira de baixo (3 garrafas)
    polvo:   { x: 285, y: 790, w: 320 },
    placa:   { x: 400, y: 905 },             // placa "Taverna" na frente do balcão             // y = linha do balcão (o polvo some atrás dela)
    lampiao: { x: 378, y: 205 },
    velas:   [[45, 505], [715, 505]]
};
const TAV_FALAS = [
    'Bem-vindo, capitão!',
    'Rum fresquinho, direto do barril!',
    'Meu primo Kraken? Nem me fale dele...',
    'Oito braços e nenhum pra me ajudar a limpar!',
    'Pague com ouro, capitão. Fiado só amanhã!',
    'Esse navio na garrafa? Montei com um tentáculo só!'
];

const tavImgs = {};
for (const n of ['taverna-fundo.jpg', 'prateleira-navio.png', 'prateleira-chapeu.png', 'taverneiro-parado.png', 'taverneiro-acenando.png', 'rum-misterio.png']) {
    tavImgs[n] = new Image(); tavImgs[n].src = 'assets/images/taverna/' + n;
}
const tavOk = im => im && im.complete && im.naturalWidth > 0;

let tavSub = null;                 // null | 'navios' | 'capitaes' | 'runs'
let tavFala = TAV_FALAS[0], tavFalaT = 0, tavAceno = 0;   // tavAceno: tempo do aceno (só quando você aperta para comprar)
let tavAviso = null;               // { txt, t } mensagem rápida (comprou / sem ouro)
let tavUltimoT = null;

function tavAbre() { tavSub = null; tavFala = TAV_FALAS[0]; tavFalaT = 3.5; tavAceno = 0; tavUltimoT = null; }

const TAV_ZOOM = 1.25;                  // aproxima um pouco (corta parte do chão)
const TAV_CENTRO = { x: 400, y: 560 };  // ponto do fundo que fica no meio da tela
function tavTx(px, py) {
    const sc = Math.max(W / TAV_W, H / TAV_H) * TAV_ZOOM;
    // não deixa aparecer a borda da imagem
    let cx = TAV_CENTRO.x, cy = TAV_CENTRO.y;
    const mx = W / 2 / sc, my = H / 2 / sc;
    cx = Math.max(mx, Math.min(TAV_W - mx, cx)); cy = Math.max(my, Math.min(TAV_H - my, cy));
    return { x: W / 2 + (px - cx) * sc, y: H / 2 + (py - cy) * sc, k: sc };
}

function tavLuz(x, y, r, a) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(255,170,70,' + a + ')'); g.addColorStop(1, 'rgba(255,170,70,0)');
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
    ctx.restore();
}

// retângulos tocáveis de cada prateleira (na tela)
function tavAlvos() {
    const n = tavTx(TAV.navio.x, TAV.navio.y), c = tavTx(TAV.chapeu.x, TAV.chapeu.y), r = tavTx(TAV.runs.x, TAV.runs.y);
    const nw = TAV.navio.w * n.k, cw = TAV.chapeu.w * c.k, rw = 110 * r.k;
    return {
        navios:   { x: n.x - nw / 2, y: n.y - nw * 0.85, w: nw, h: nw * 0.9 },
        capitaes: { x: c.x - cw / 2, y: c.y - cw * 0.9, w: cw, h: cw * 0.95 },
        runs:     { x: r.x - rw / 2, y: r.y - TAV.runs.h * r.k - 6, w: rw, h: TAV.runs.h * r.k + 10 }
    };
}

function tavDesenha() {
    const dt = tavUltimoT === null ? 0 : Math.min(0.1, Math.max(0, clock - tavUltimoT));
    tavUltimoT = clock;
    tavFalaT = Math.max(0, tavFalaT - dt);
    tavAceno = Math.max(0, tavAceno - dt);
    if (tavAviso) { tavAviso.t += dt; if (tavAviso.t > 1.6) tavAviso = null; }

    // fundo
    ctx.fillStyle = '#1c120b'; ctx.fillRect(0, 0, W, H);
    const bg = tavImgs['taverna-fundo.jpg'];
    if (tavOk(bg)) { const o = tavTx(0, 0); ctx.drawImage(bg, o.x, o.y, TAV_W * o.k, TAV_H * o.k); }
    const fl = s => 0.75 + 0.25 * Math.sin(clock * 9 + s) * Math.sin(clock * 5.3 + s * 2);
    { const l = tavTx(TAV.lampiao.x, TAV.lampiao.y); tavLuz(l.x, l.y, 130 * l.k, 0.28 * fl(0)); }
    TAV.velas.forEach(([vx, vy], i) => { const v = tavTx(vx, vy); tavLuz(v.x, v.y, 60 * v.k, 0.35 * fl(i + 1)); });

    const A = tavAlvos();
    const brilho = (r, fase) => {              // brilhinho que passa de vez em quando em cada prateleira
        const p = ((clock * 0.35 + fase) % 1);
        if (p < 0.2 && typeof mapaBrilho === 'function') mapaBrilho(r.x + r.w * (0.3 + p * 2), r.y + r.h * 0.3, 9 * Math.sin(p / 0.2 * Math.PI), 1);
    };
    // navio na garrafa
    { const n = tavTx(TAV.navio.x, TAV.navio.y), im = tavImgs['prateleira-navio.png'];
      if (tavOk(im)) { const w = TAV.navio.w * n.k, h = w * im.naturalHeight / im.naturalWidth; ctx.drawImage(im, n.x - w / 2, n.y - h + 4 * n.k, w, h); } }
    // chapéu
    { const c = tavTx(TAV.chapeu.x, TAV.chapeu.y), im = tavImgs['prateleira-chapeu.png'];
      if (tavOk(im)) { const w = TAV.chapeu.w * c.k, h = w * im.naturalHeight / im.naturalWidth; ctx.drawImage(im, c.x - w / 2, c.y - h + 6 * c.k, w, h); } }
    // runs: garrafa misteriosa (coringa) representando todos os runs
    { const r = tavTx(TAV.runs.x, TAV.runs.y), h = TAV.runs.h * r.k, im = tavImgs['rum-misterio.png'];
      if (tavOk(im)) {
          const w = h * im.naturalWidth / im.naturalHeight;
          tavLuz(r.x, r.y - h * 0.5, h * 0.6, 0.08 + 0.03 * Math.sin(clock * 2));   // leve brilho mágico
          ctx.drawImage(im, r.x - w / 2, r.y + 2 * r.k - h, w, h);
      } else rumDesenhaGarrafa('ouro', r.x, r.y + 2 * r.k, h, false); }
    brilho(A.navios, 0); brilho(A.capitaes, 0.33); brilho(A.runs, 0.66);

    // placas das prateleiras
    const placa = (txt, r) => { if (typeof mapaPlaca === 'function') { ctx.save(); const s = Math.min(1, W / 430) * 0.62; ctx.translate(r.x + r.w / 2, r.y + r.h + 4); ctx.scale(s, s); mapaPlaca(txt, 0, 0); ctx.restore(); } };
    placa('Navios', A.navios); placa('Capitães', A.capitaes); placa('Runs', A.runs);

    // polvo taverneiro (fica respirando; acena quando você aperta para comprar)
    { const p = tavTx(TAV.polvo.x, TAV.polvo.y);
      const im = tavImgs[tavAceno > 0 ? 'taverneiro-acenando.png' : 'taverneiro-parado.png'];
      if (tavOk(im)) {
          const w = TAV.polvo.w * p.k, h = w * im.naturalHeight / im.naturalWidth;
          const resp = 1 + Math.sin(clock * 2.2) * 0.012;
          ctx.save(); ctx.translate(p.x, p.y); ctx.scale(1, resp);
          ctx.drawImage(im, -w / 2, -h, w, h); ctx.restore();
          if (tavFalaT > 0) tavBalao(tavFala, p.x - w * 0.05, p.y - h - 4, Math.min(1, tavFalaT * 3));
      } }

    // placa do balcão
    if (!tavSub) { const q = tavTx(TAV.placa.x, TAV.placa.y); if (typeof mapaPlaca === 'function') { ctx.save(); ctx.translate(q.x, q.y); const s = Math.min(1.3, W / 330); ctx.scale(s, s); mapaPlaca('Taverna', 0, 0); ctx.restore(); } }

    // ouro do jogador + botão de voltar
    tavOuro();
    uiBotaoFechar(W - 34, 40, 20);

    if (tavSub) tavDesenhaSub();
    if (tavAviso) {
        const a = Math.min(1, (1.6 - tavAviso.t) * 3);
        const ay = tavSub ? tavLivroGeom().prev.y + 56 : H * 0.2;
        ctx.globalAlpha = a; uiTxt(tavAviso.txt, W / 2, ay - tavAviso.t * 20, 26, tavAviso.cor, '#2a1a10', FONTE_TXT, 6); ctx.globalAlpha = 1;
    }
}

function tavOuro() {
    const txt = String(wallet);
    ctx.font = '24px ' + FONTE_NUM;
    const tw = ctx.measureText(txt).width, w = tw + 62, x = 14, y = 22;
    ctx.fillStyle = 'rgba(20,10,4,0.55)'; rrect(x, y, w, 38, 19); ctx.fill();
    ctx.strokeStyle = '#E0B341'; ctx.lineWidth = 2; rrect(x, y, w, 38, 19); ctx.stroke();
    drawCoin(x + 20, y + 19, 12);
    uiTxt(txt, x + 40 + tw / 2, y + 20, 24, '#F6EBC8', '#2a1a10', FONTE_NUM, 5);
}

// balão de fala (x = ponta do balão, y = base)
function tavBalao(txt, x, y, a) {
    ctx.save(); ctx.globalAlpha = a;
    ctx.font = '17px ' + FONTE_TXT;
    const maxW = Math.min(W * 0.38, 150);   // estreito: não cobre o chapéu da prateleira
    const palavras = trPalavras(tr(txt)), linhas = []; let l = '';   // traduz antes de quebrar (idioma.js)
    for (const p of palavras) { const t = l ? l + trJunta() + p : p; if (ctx.measureText(t).width > maxW && l) { linhas.push(l); l = p; } else l = t; }
    linhas.push(l);
    const w = Math.max(...linhas.map(s => ctx.measureText(s).width)) + 26, h = linhas.length * 21 + 16;
    let bx = Math.max(8, Math.min(W - w - 8, x - w * 0.8)), by = y - h - 12;   // cresce para a esquerda (longe das prateleiras)
    ctx.fillStyle = '#FBF1D4'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3;
    rrect(bx, by, w, h, 12); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 8, by + h - 1.5); ctx.lineTo(x, y); ctx.lineTo(x + 8, by + h - 1.5); ctx.fillStyle = '#FBF1D4'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - 8, by + h); ctx.lineTo(x, y); ctx.lineTo(x + 8, by + h); ctx.stroke();
    ctx.fillStyle = '#3b2210'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    linhas.forEach((s, i) => ctx.fillText(s, bx + w / 2, by + 8 + 10.5 + i * 21));
    ctx.restore();
}

// ---------- LIVRO DE VENDAS: uma página para cada item, botão de comprar embaixo ----------
// Navios e capitães: compra uma vez e fica seu ("Adquirido"). Runs: compra quantos quiser.
// img: arquivo em assets/images/ (opcional)   desenho: função que desenha a figura (opcional)
const TAV_CATALOGO = {
    navios: { titulo: 'Navios', itens: [
        { id: 'classico', nome: 'Navio Clássico', preco: 0, img: 'taverna/prateleira-navio.png',
          texto: 'O velho navio de sempre. Range, balança, faz água nos dias de chuva... mas nunca afundou.' },
        { id: 'embreve', emBreve: true, nome: 'Em breve',
          texto: 'Novos navios estão chegando ao porto. O polvo jura que vale a espera!' }
    ] },
    capitaes: { titulo: 'Capitães', itens: [
        { id: 'classico', nome: 'Capitão Clássico', preco: 0, img: 'capitao/capitao-parado1.png',
          texto: 'O capitão de sempre: chapéu torto, sorriso maroto e um pavio mais curto que o do canhão.' },
        { id: 'embreve', emBreve: true, nome: 'Em breve',
          texto: 'Outros capitães andam perguntando pelo seu navio. Logo eles aparecem por aqui!' }
    ] },
    runs: { titulo: 'Runs', itens: [
        { id: 'vida', rum: 'vida', nome: RUNS.vida.nome, preco: RUNS.vida.preco,
          texto: 'Um gole e o coração bate mais forte: +1 coração na hora.' },
        { id: 'tempo', rum: 'tempo', nome: RUNS.tempo.nome, preco: RUNS.tempo.preco,
          texto: 'Destilado com areia de ampulheta. O mar inteiro fica em câmera lenta por ' + RUM_TEMPO_DUR + ' segundos.' },
        { id: 'ouro', rum: 'ouro', nome: RUNS.ouro.nome, preco: RUNS.ouro.preco,
          texto: 'Brilha no escuro e atrai moedas. Ouro em dobro por ' + RUM_OURO_DUR + ' segundos (x4 junto com o Modo Ouro).' },
        { id: 'vigor', rum: 'vigor', nome: RUNS.vigor.nome, preco: RUNS.vigor.preco,
          texto: 'Engarrafado numa tempestade. Por ' + RUM_VIGOR_DUR + ' s, cada inimigo estourado solta um raio que estoura o mais próximo.' }
    ] }
};
const tavCatImgs = {};
for (const k in TAV_CATALOGO) for (const it of TAV_CATALOGO[k].itens) if (it.img && !tavCatImgs[it.img]) {
    tavCatImgs[it.img] = new Image(); tavCatImgs[it.img].src = 'assets/images/' + it.img;
}

// o que é seu (navios e capitães). Os clássicos já vêm de graça.
let tavDono = {};
try { tavDono = JSON.parse(localStorage.getItem('pirateLoja') || '{}') || {}; } catch (e) { tavDono = {}; }
function tavTem(cat, id) { return id === 'classico' || !!tavDono[cat + ':' + id]; }
function tavSalvaDono() { try { localStorage.setItem('pirateLoja', JSON.stringify(tavDono)); } catch (e) { } }

let tavPag = 0, tavVira = null;     // página aberta e animação de virar { de, para, t }
const TAV_VIRA_T = 0.42;

function tavLivroGeom() {
    const bw = Math.min(W * 0.88, 400);
    const bh = Math.min(H * 0.7, bw * 1.5);
    const x = (W - bw) / 2, y = (H - bh) / 2 - H * 0.04;
    const pg = { x: x + 12, y: y + 12, w: bw - 24, h: bh - 24 };
    const bw2 = pg.w * 0.72, bh2 = Math.min(54, pg.h * 0.1);
    return {
        B: { x: x, y: y, w: bw, h: bh }, P: pg,
        comprar: { x: pg.x + (pg.w - bw2) / 2, y: pg.y + pg.h - bh2 - pg.h * 0.08, w: bw2, h: bh2 },
        prev: { x: W / 2 - 70, y: y + bh + 40, r: 24 },
        next: { x: W / 2 + 70, y: y + bh + 40, r: 24 },
        close: { x: x + bw - 12, y: y - 6, r: 20 }
    };
}

// estado do botão de um item: { txt, pode, feito }
function tavBotaoEstado(cat, it) {
    if (it.emBreve) return { txt: 'Em breve', pode: false, feito: false };
    if (cat !== 'runs' && tavTem(cat, it.id)) return { txt: 'Adquirido', pode: false, feito: true };
    return { txt: 'Comprar', preco: it.preco, pode: wallet >= it.preco, feito: false };
}

function tavPagina(cat, i, G) {
    const it = TAV_CATALOGO[cat].itens[i], R = G.P;
    // papel
    ctx.save();
    const g = ctx.createRadialGradient(R.x + R.w / 2, R.y + R.h * 0.45, R.w * 0.2, R.x + R.w / 2, R.y + R.h / 2, R.h * 0.75);
    g.addColorStop(0, '#F6E7C1'); g.addColorStop(1, '#D9B97C');
    ctx.fillStyle = g; rrect(R.x, R.y, R.w, R.h, 6); ctx.fill();
    ctx.strokeStyle = 'rgba(90,55,20,0.55)'; ctx.lineWidth = 1.5; rrect(R.x + 6, R.y + 6, R.w - 12, R.h - 12, 4); ctx.stroke();
    // sombra da lombada (à esquerda)
    const sg = ctx.createLinearGradient(R.x, 0, R.x + R.w * 0.12, 0);
    sg.addColorStop(0, 'rgba(60,30,10,0.35)'); sg.addColorStop(1, 'rgba(60,30,10,0)');
    ctx.fillStyle = sg; ctx.fillRect(R.x, R.y, R.w * 0.12, R.h);
    ctx.restore();

    const cx = R.x + R.w / 2;
    // categoria no topo
    { const ts = Math.min(28, R.w * 0.085), ty = R.y + R.h * 0.07;
      ctx.font = ts + 'px ' + FONTE_TXT; const tw = ctx.measureText(TAV_CATALOGO[cat].titulo).width;
      uiTxt(TAV_CATALOGO[cat].titulo, cx, ty, ts, '#6a1a0e', '#F4E6BC', FONTE_TXT, 4);
      ctx.strokeStyle = 'rgba(106,26,14,0.7)'; ctx.lineWidth = 2;
      for (const d of [-1, 1]) {                       // enfeite: risquinho com pontinho dos dois lados
          const x1 = cx + d * (tw / 2 + 10), x2 = cx + d * (tw / 2 + 10 + R.w * 0.12);
          ctx.beginPath(); ctx.moveTo(x1, ty); ctx.lineTo(x2, ty); ctx.stroke();
          ctx.fillStyle = 'rgba(106,26,14,0.8)'; ctx.beginPath(); ctx.arc(x2 + d * 4, ty, 2.6, 0, Math.PI * 2); ctx.fill();
      } }
    // figura, num medalhão
    const fy = R.y + R.h * 0.325, fr = Math.min(R.w * 0.33, R.h * 0.19);
    ctx.save();
    const mg = ctx.createRadialGradient(cx, fy, 0, cx, fy, fr * 1.1);
    mg.addColorStop(0, 'rgba(255,235,180,0.9)'); mg.addColorStop(1, 'rgba(200,160,90,0)');
    ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(cx, fy, fr * 1.15, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    if (it.emBreve) {
        uiTxt('?', cx, fy + 4, fr * 1.1, '#6a4a2a', '#F4E6BC', FONTE_TXT, 6);
    } else if (it.rum) {
        rumDesenhaGarrafa(it.rum, cx, fy + fr * 0.95, fr * 1.9, false);
    } else {
        const im = tavCatImgs[it.img];
        if (tavOk(im)) {
            const caixa = fr * 2.1, ar = im.naturalWidth / im.naturalHeight;
            const w = ar >= 1 ? caixa : caixa * ar, h = ar >= 1 ? caixa / ar : caixa;
            ctx.drawImage(im, cx - w / 2, fy - h / 2, w, h);
        }
    }
    // nome
    let ts = Math.min(R.w * 0.09, 26);
    ctx.font = ts + 'px ' + FONTE_TXT;
    const tw = ctx.measureText(it.nome).width;
    if (tw > R.w * 0.84) ts *= R.w * 0.84 / tw;
    uiTxt(it.nome, cx, R.y + R.h * 0.575, ts, '#6a1a0e', '#F4E6BC', FONTE_TXT, 3);
    ctx.strokeStyle = 'rgba(90,55,20,0.6)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(R.x + R.w * 0.25, R.y + R.h * 0.62); ctx.lineTo(R.x + R.w * 0.75, R.y + R.h * 0.62); ctx.stroke();
    // texto (palavras com número, como "+1" e "12", saem em negrito vermelho para destacar)
    const areaW = R.w * 0.8, top = R.y + R.h * 0.645, areaH = R.h * 0.14;
    let fs = Math.min(R.w * 0.055, 17), linhas, lh;
    for (let k = 0; k < 12; k++) {
        linhas = tavQuebra(it.texto, areaW, fs); lh = fs * 1.3;
        if (linhas.length * lh <= areaH) break; fs *= 0.93;
    }
    linhas.forEach((l, n) => tavLinhaMista(l, cx, top + n * lh, fs));
    // quantos runs tem
    if (it.rum) uiTxt('Você tem: ' + rumEstoque[it.rum], cx, G.comprar.y - 16, Math.min(18, R.w * 0.055), '#7a4a20', '#F4E6BC', FONTE_TXT, 3);
    // botão de comprar
    const B = G.comprar, E = tavBotaoEstado(cat, it);
    ctx.save();
    if (!E.pode && !E.feito) ctx.globalAlpha = 0.55;
    const bg = ctx.createLinearGradient(0, B.y, 0, B.y + B.h);
    if (E.feito) { bg.addColorStop(0, '#6E9A4A'); bg.addColorStop(1, '#3F6A2A'); }
    else { bg.addColorStop(0, '#A9743F'); bg.addColorStop(1, '#6A4020'); }
    ctx.fillStyle = 'rgba(30,15,5,0.35)'; rrect(B.x + 2, B.y + 5, B.w, B.h, 14); ctx.fill();
    ctx.fillStyle = bg; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 4; rrect(B.x, B.y, B.w, B.h, 14); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(246,235,200,0.4)'; ctx.lineWidth = 2; rrect(B.x + 5, B.y + 5, B.w - 10, B.h - 10, 10); ctx.stroke();
    const fsb = B.h * 0.44;
    if (E.preco !== undefined) {
        ctx.font = fsb + 'px ' + FONTE_TXT; const w1 = ctx.measureText(E.txt).width;
        ctx.font = fsb + 'px ' + FONTE_NUM; const w2 = ctx.measureText(String(E.preco)).width;
        const tot = w1 + 14 + fsb * 0.9 + 6 + w2, x0 = B.x + (B.w - tot) / 2;
        uiTxt(E.txt, x0 + w1 / 2, B.y + B.h / 2 + 1, fsb, '#FBEFC8', '#2a1a10', FONTE_TXT, 5);
        drawCoin(x0 + w1 + 14 + fsb * 0.45, B.y + B.h / 2, fsb * 0.45);
        uiTxt(String(E.preco), x0 + w1 + 14 + fsb * 0.9 + 6 + w2 / 2, B.y + B.h / 2 + 1, fsb, '#FBEFC8', '#2a1a10', FONTE_NUM, 5);
    } else {
        uiTxt((E.feito ? '✔ ' : '') + E.txt, B.x + B.w / 2, B.y + B.h / 2 + 1, fsb, '#FBEFC8', '#2a1a10', FONTE_TXT, 5);
    }
    ctx.restore();
    // número da página
    uiTxt('— ' + romano(i + 1) + ' —', cx, R.y + R.h - 14, Math.min(20, R.w * 0.06), '#4a2a10', '#F4E6BC', FONTE_TXT, 4);
}

// número em destaque: fonte grossa, negrito e vermelho escuro
const tavEhNum = w => /\d/.test(w);
function tavFonte(w, fs) { return tavEhNum(w) ? (fs * 1.0) + 'px ' + FONTE_NUM : fs + 'px ' + FONTE_LIVRO; }   // números na fonte Rye (a mesma do preço): bem legível
function tavLargura(palavras, fs) {
    let w = 0;
    ctx.font = fs + 'px ' + FONTE_LIVRO; const esp = trJunta() ? ctx.measureText(' ').width : 0;
    palavras.forEach((p, i) => { ctx.font = tavFonte(p, fs); w += ctx.measureText(p).width + (i ? esp : 0); });
    return w;
}
function tavQuebra(texto, maxW, fs) {
    const out = []; let linha = [];
    for (const p of trPalavras(tr(texto))) {                       // traduz antes de quebrar (idioma.js)
        const t = linha.concat(p);
        if (tavLargura(t, fs) > maxW && linha.length) { out.push(linha); linha = [p]; } else linha = t;
    }
    if (linha.length) out.push(linha);
    return out;
}
function tavLinhaMista(palavras, cx, y, fs) {
    ctx.save(); ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    ctx.font = fs + 'px ' + FONTE_LIVRO; const esp = trJunta() ? ctx.measureText(' ').width : 0;
    let x = cx - tavLargura(palavras, fs) / 2;
    for (const p of palavras) {
        ctx.font = tavFonte(p, fs);
        const num = tavEhNum(p);
        if (num) { ctx.lineWidth = 3; ctx.strokeStyle = '#F4E6BC'; ctx.lineJoin = 'round'; ctx.strokeText(p, x, y - fs * 0.04); }
        ctx.fillStyle = num ? '#8a1c14' : '#3a2410';
        ctx.fillText(p, x, y - (num ? fs * 0.04 : 0));
        x += ctx.measureText(p).width + esp;
    }
    ctx.restore();
}

let tavLivroUltimo = 0;
function tavDesenhaSub() {
    const agora = performance.now() / 1000;
    const dt = Math.min(0.05, tavLivroUltimo ? agora - tavLivroUltimo : 0); tavLivroUltimo = agora;
    const cat = tavSub, n = TAV_CATALOGO[cat].itens.length;
    ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(0, 0, W, H);
    const G = tavLivroGeom(), B = G.B;
    // capa de couro
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; rrect(B.x + 4, B.y + 8, B.w, B.h, 14); ctx.fill();
    const g = ctx.createLinearGradient(0, B.y, 0, B.y + B.h);
    g.addColorStop(0, '#7a3a1a'); g.addColorStop(1, '#4a1f0e');
    ctx.fillStyle = g; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 4; rrect(B.x, B.y, B.w, B.h, 14); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#E0B341'; ctx.lineWidth = 2; rrect(B.x + 4, B.y + 4, B.w - 8, B.h - 8, 11); ctx.stroke();
    ctx.restore();
    // páginas por baixo (dá volume de livro)
    ctx.fillStyle = '#C9A46A'; rrect(G.P.x + 3, G.P.y + 3, G.P.w, G.P.h, 6); ctx.fill();

    if (tavVira) {
        tavVira.t += dt;
        const u = Math.min(1, tavVira.t / TAV_VIRA_T), e = u * u * (3 - 2 * u);
        const antes = e < 0.5, i = antes ? tavVira.de : tavVira.para, k = antes ? 1 - e * 2 : e * 2 - 1;
        ctx.save();
        const ax = G.P.x;                          // vira presa na lombada (esquerda)
        ctx.translate(ax, 0); ctx.scale(Math.max(0.001, k), 1); ctx.translate(-ax, 0);
        tavPagina(cat, i, G);
        ctx.fillStyle = 'rgba(20,10,4,' + (0.4 * (1 - k)) + ')'; ctx.fillRect(G.P.x, G.P.y, G.P.w, G.P.h);
        ctx.restore();
        if (u >= 1) { tavPag = tavVira.para; tavVira = null; }
    } else tavPagina(cat, tavPag, G);

    const alvo = tavVira ? tavVira.para : tavPag;
    for (const [b, dir, ativo] of [[G.prev, -1, alvo > 0], [G.next, 1, alvo < n - 1]]) {
        ctx.save(); if (!ativo) ctx.globalAlpha = 0.35;
        uiRedondo(b.x, b.y, b.r);
        ctx.fillStyle = '#F6EBC8'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(b.x + dir * 9, b.y); ctx.lineTo(b.x - dir * 6, b.y - 9); ctx.lineTo(b.x - dir * 6, b.y + 9); ctx.closePath();
        ctx.stroke(); ctx.fill(); ctx.restore();
    }
    uiTxt((alvo + 1) + ' / ' + n, W / 2, G.prev.y + 1, 18, '#F6EBC8', '#2a1a10', FONTE_NUM, 4);
    uiBotaoFechar(G.close.x, G.close.y, G.close.r);
}

function tavVirar(dir) {
    if (tavVira || !tavSub) return;
    const para = tavPag + dir;
    if (para < 0 || para >= TAV_CATALOGO[tavSub].itens.length) return;
    tavVira = { de: tavPag, para: para, t: 0 };
    sfx('folha');
}

function tavCompra(cat, it) {
    const E = tavBotaoEstado(cat, it);
    if (it.emBreve || E.feito) { sfx('erro'); return; }
    if (wallet < it.preco) {
        sfx('erro'); tavAvisa('Ouro insuficiente', '#E25B4A'); tavDiz('Sem ouro, sem negócio, capitão!', true); return;
    }
    wallet -= it.preco; save('pirateGold', wallet);
    if (it.rum) { rumEstoque[it.rum]++; rumSalva(it.rum); tavAvisa('+1 ' + it.nome, '#F2C14E'); }
    else { tavDono[cat + ':' + it.id] = true; tavSalvaDono(); tavAvisa(it.nome + ' é seu!', '#F2C14E'); }
    sfx('compra'); tavDiz('Ótima escolha, capitão!', true);
}

// arrastar o dedo para o lado vira a página do livro
let tavArrasto = null;
window.addEventListener('pointerdown', e => { if (state === 'shop' && tavSub) tavArrasto = { x: e.clientX, y: e.clientY }; });
window.addEventListener('pointerup', e => {
    if (state !== 'shop' || !tavSub || !tavArrasto) return;
    const dx = e.clientX - tavArrasto.x, dy = e.clientY - tavArrasto.y;
    tavArrasto = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) tavVirar(dx < 0 ? 1 : -1);
});

function tavDiz(txt, acena) { tavFala = txt; tavFalaT = 3; if (acena) tavAceno = 1.1; }
function tavAvisa(txt, cor) { tavAviso = { txt: txt, t: 0, cor: cor }; }

// ---------- toques ----------
function tavTap(x, y) {
    if (tavSub) {
        const G = tavLivroGeom(), B = G.B;
        if (Math.hypot(x - G.close.x, y - G.close.y) < G.close.r + 12) { tavSub = null; sfx('toque'); return; }
        if (Math.hypot(x - G.prev.x, y - G.prev.y) < G.prev.r + 12) { tavVirar(-1); return; }
        if (Math.hypot(x - G.next.x, y - G.next.y) < G.next.r + 12) { tavVirar(1); return; }
        if (!tavVira && inRect(x, y, G.comprar)) { tavCompra(tavSub, TAV_CATALOGO[tavSub].itens[tavPag]); return; }
        if (x < B.x || x > B.x + B.w || y < B.y - 30 || y > B.y + B.h + 70) { tavSub = null; sfx('toque'); }
        return;
    }
    if (Math.hypot(x - (W - 34), y - 40) < 30) { state = 'menu'; sfx('toque'); return; }
    const A = tavAlvos();
    for (const k of ['navios', 'capitaes', 'runs']) {
        if (inRect(x, y, A[k])) { tavSub = k; tavPag = 0; tavVira = null; sfx('livroAbre'); return; }
    }
    // tocou no polvo: ele fala outra coisa
    const p = tavTx(TAV.polvo.x, TAV.polvo.y), w = TAV.polvo.w * p.k;
    if (Math.abs(x - p.x) < w / 2 && y < p.y && y > p.y - w * 0.75) {
        let f; do { f = TAV_FALAS[Math.floor(Math.random() * TAV_FALAS.length)]; } while (f === tavFala && TAV_FALAS.length > 1);
        tavDiz(f); sfx('boing');
    }
}
