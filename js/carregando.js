// ============================================================
//  TELA DE CARREGAMENTO
//  Conta as imagens criadas enquanto o jogo abre (new Image) e mostra uma
//  barra com um barquinho até todas chegarem. Depois some num esmaecer.
//  Fica logo depois do idioma.js no index.html (antes de qualquer imagem).
// ============================================================
const CARGA_MIN = 0.7;     // segundos mínimos na tela (não pisca)
const CARGA_MAX = 25;      // segundos máximos (se alguma imagem travar, o jogo abre assim mesmo)
const CARGA_SAI = 0.6;     // segundos do esmaecer no fim
const CARGA = { total: 0, prontas: 0, contando: true, t0: performance.now(), fim: -1, mostrado: 0, ult: performance.now() };

// ---------- carregamento em etapas ----------
// Na abertura só baixa o essencial (menu, mar, navio/capitão/mascote equipados, barris, interface).
// O resto (chefes e cenários deles, mapa das ilhas, taverna, outros navios e capitães...) fica na fila
// e baixa por trás depois que o menu aparece, 4 de cada vez, na ordem de CARGA_ORDEM.
// Imagem da fila que o jogo pedir (ao ler .complete / .naturalWidth) passa na frente na hora.
// Antes do chefe entrar, o aviso "Algo se aproxima..." espera as imagens dele (cargaChefePronto).
const CARGA_JUNTAS = 4;    // downloads ao mesmo tempo na fila de fundo
const CARGA_ESPERA_CHEFE = 20;   // segundos no máximo esperando as imagens do chefe
const CARGA_CHEFES = ['sereia', 'fantasma', 'tartaruga', 'tubarao', 'caranguejo', 'enguia', 'musico', 'baleia', 'bruxa', 'kraken'];   // ordem das ilhas
const CARGA_PETS = ['arara', 'cachorro', 'coruja', 'gaivota', 'gato', 'macaco', 'papagaio', 'rato', 'tucano'];
const CARGA_FILA = [];     // imagens esperando: { im, url, pri }
let CARGA_BAIXANDO = 0;
const CARGA_DESCENDO = new Set();   // urls da fila que estão baixando agora
const cargaLS = (k, pad) => { try { return localStorage.getItem(k) || pad; } catch (e) { return pad; } };
// prioridade na fila de fundo (menor = antes); -1 = essencial, baixa já na abertura
function cargaPrioridade(url) {
    const m = /assets\/images\/(.+)$/.exec(url); if (!m) return -1;
    const p = m[1];
    if (p.startsWith('ilhas/') && !p.startsWith('ilhas/chegada-')) return 0;   // mapa das ilhas (logo depois do menu)
    if (p.startsWith('modos/')) return 1;
    if (p === 'interface/pergaminho.png') return 2;   // ajustes/pausa: não precisa para o menu aparecer
    let r = /^chefes\/(\w+)\//.exec(p) || /^fundos\/fundo-(\w+?)-/.exec(p);
    if (r && r[1] !== 'mar') { const i = CARGA_CHEFES.indexOf(r[1]); return 10 + (i < 0 ? 10 : i); }
    if (p.startsWith('conquistas/') && !p.startsWith('conquistas/icone')) return 30;
    if (p.startsWith('taverna/')) return 40;
    r = /^barco\/(\w+)-\d\.png$/.exec(p);
    if (r && CARGA_PETS.includes(r[1])) return r[1] === cargaLS('pirateMascote', 'gaivota') ? -1 : 45;
    r = /^barco\/navios\/(\w+)\//.exec(p);
    if (r) return r[1] === cargaLS('pirateNavio', 'classico') ? -1 : 50;
    r = /^capitao\/(\w+)\//.exec(p);
    if (r) return r[1] === cargaLS('pirateCapitao', 'classico') ? -1 : 60;
    return -1;
}

(() => {
    const D = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
    const DC = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'complete');
    const DW = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'naturalWidth');
    const conta = im => {                     // imagem da abertura: entra na barra de carregamento
        CARGA.total++;
        const pronta = () => { CARGA.prontas++; im.removeEventListener('load', pronta); im.removeEventListener('error', pronta); };
        im.addEventListener('load', pronta); im.addEventListener('error', pronta);
    };
    const solta = it => {                     // tira da fila e baixa de verdade
        const k = CARGA_FILA.indexOf(it); if (k >= 0) CARGA_FILA.splice(k, 1);
        if (it.im.__cargaFila !== it) return;
        it.im.__cargaFila = null; CARGA_BAIXANDO++; CARGA_DESCENDO.add(it.url);
        const fim = () => { CARGA_BAIXANDO--; CARGA_DESCENDO.delete(it.url); it.im.removeEventListener('load', fim); it.im.removeEventListener('error', fim); cargaBomba(); };
        it.im.addEventListener('load', fim); it.im.addEventListener('error', fim);
        D.set.call(it.im, it.url);
    };
    window.cargaSolta = solta;
    Object.defineProperty(HTMLImageElement.prototype, 'src', {
        configurable: true, enumerable: D.enumerable,
        get() { return this.__cargaFila ? this.__cargaFila.url : D.get.call(this); },
        set(v) {
            const url = String(v), pri = cargaPrioridade(url);
            if (this.__cargaFila) { const k = CARGA_FILA.indexOf(this.__cargaFila); if (k >= 0) CARGA_FILA.splice(k, 1); this.__cargaFila = null; }
            if (pri < 0 || CARGA.liberado) {   // essencial (ou a fila já acabou): baixa já
                if (CARGA.contando && pri < 0) conta(this);
                D.set.call(this, v); return;
            }
            const it = { im: this, url: v, pri: pri };
            this.__cargaFila = it; CARGA_FILA.push(it);
            if (CARGA.fim >= 0) cargaBomba();
        }
    });
    // o jogo perguntou se a imagem está pronta: se ainda está na fila, passa na frente
    Object.defineProperty(HTMLImageElement.prototype, 'complete', {
        configurable: true, enumerable: DC.enumerable,
        get() { if (this.__cargaFila) { solta(this.__cargaFila); return false; } return DC.get.call(this); }
    });
    Object.defineProperty(HTMLImageElement.prototype, 'naturalWidth', {
        configurable: true, enumerable: DW.enumerable,
        get() { if (this.__cargaFila) { solta(this.__cargaFila); return 0; } return DW.get.call(this); }
    });
})();
// fila de fundo: só anda depois que a tela de carregamento sumiu
function cargaBomba() {
    if (CARGA.fim < 0) return;
    if (!CARGA_FILA.length) { if (!CARGA_BAIXANDO) CARGA.liberado = true; return; }
    CARGA_FILA.sort((a, b) => a.pri - b.pri);
    while (CARGA_BAIXANDO < CARGA_JUNTAS && CARGA_FILA.length) cargaSolta(CARGA_FILA[0]);
}
// passa na frente tudo do chefe (null = todos os chefes)
function cargaPrioriza(chefes) {
    const lista = chefes || CARGA_CHEFES;
    for (const it of CARGA_FILA.slice()) {
        const r = /chefes\/(\w+)\//.exec(it.url) || /fundos\/fundo-(\w+?)-/.exec(it.url);
        if (r && lista.includes(r[1])) it.pri = -1;
    }
    cargaBomba();
}
// o chefe pode entrar? (imagens dele já chegaram, ou já esperou demais)
// Enquanto devolve false, o aviso "Algo se aproxima..." / "Confronto principal!" continua na tela.
let cargaEsperaChefe = -1;
const cargaDoChefe = (url, lista) => { const r = /chefes\/(\w+)\//.exec(url) || /fundos\/fundo-(\w+?)-/.exec(url); return !!r && lista.includes(r[1]); };
function cargaChefePronto() {
    const lista = typeof modoJogo !== 'undefined' && modoJogo === 'historia' && typeof ILHAS !== 'undefined' && ILHAS[ilhaAtual] ? [ILHAS[ilhaAtual].chefe] : CARGA_CHEFES;
    const naFila = CARGA_FILA.some(it => cargaDoChefe(it.url, lista));
    const descendo = [...CARGA_DESCENDO].some(u => cargaDoChefe(u, lista));
    if (!naFila && !descendo) { cargaEsperaChefe = -1; return true; }
    if (naFila) cargaPrioriza(lista);
    const agora = performance.now() / 1000;
    if (cargaEsperaChefe < 0) cargaEsperaChefe = agora;
    if (agora - cargaEsperaChefe > CARGA_ESPERA_CHEFE) { cargaEsperaChefe = -1; return true; }
    return false;
}

const CARGA_TR = {
    en: { 'Carregando...': 'Loading...', 'Içando as velas...': 'Hoisting the sails...' },
    es: { 'Carregando...': 'Cargando...', 'Içando as velas...': 'Izando las velas...' },
    it: { 'Carregando...': 'Caricamento...', 'Içando as velas...': 'Issando le vele...' },
    fr: { 'Carregando...': 'Chargement...', 'Içando as velas...': 'On hisse les voiles...' },
    ja: { 'Carregando...': 'よみこみ中...', 'Içando as velas...': '帆をあげているよ...' }
};
for (const l in CARGA_TR) if (typeof TRADUCOES !== 'undefined' && TRADUCOES[l]) Object.assign(TRADUCOES[l], CARGA_TR[l]);

function cargaSeg() { return (performance.now() - CARGA.t0) / 1000; }
function cargaFracao() { return CARGA.total ? CARGA.prontas / CARGA.total : 0; }
// true enquanto a tela de carregamento cobre o jogo todo (o jogo ainda não desenha por baixo)
function cargaCobrindo() {
    if (CARGA.fim >= 0) return false;
    const s = cargaSeg();
    const acabou = (CARGA.total > 0 && CARGA.prontas >= CARGA.total) || s > CARGA_MAX;
    if (acabou && s > CARGA_MIN && CARGA.mostrado > 0.985) { CARGA.fim = s; CARGA.contando = false; cargaBomba(); return false; }
    return true;
}
// desenha por cima de tudo; devolve false quando já sumiu
function cargaDesenha() {
    const agora = performance.now(), dt = Math.min(0.05, (agora - CARGA.ult) / 1000); CARGA.ult = agora;
    const s = cargaSeg();
    if (CARGA.fim >= 0 && s - CARGA.fim > CARGA_SAI) return false;
    const alvo = (CARGA.total > 0 && CARGA.prontas >= CARGA.total) || s > CARGA_MAX ? 1 : cargaFracao();
    CARGA.mostrado += (alvo - CARGA.mostrado) * Math.min(1, dt * 5);
    if (alvo >= 1 && CARGA.mostrado > 0.98) CARGA.mostrado = Math.min(1, CARGA.mostrado + dt);
    const a = CARGA.fim >= 0 ? 1 - (s - CARGA.fim) / CARGA_SAI : 1;
    ctx.save();
    ctx.globalAlpha = Math.max(0, a);
    // fundo de madeira escura com cantos sombreados
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#2a1a10'); g.addColorStop(1, '#140c06');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const v = ctx.createRadialGradient(W / 2, H * 0.45, Math.min(W, H) * 0.2, W / 2, H * 0.45, Math.max(W, H) * 0.7);
    v.addColorStop(0, 'rgba(255,200,110,0.10)'); v.addColorStop(1, 'rgba(0,0,0,0.5)');
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
    // título
    const tt = Math.min(W * 0.13, 56);
    uiTxt('Pirate Souls', W / 2, H * 0.4, tt, '#FFE9A8', '#1a0f08', FONTE_TXT, 8);
    // barra (corda e mar) com o barquinho navegando na ponta
    const bw = Math.min(W * 0.7, 320), bh = 16, bx = (W - bw) / 2, by = H * 0.56;
    ctx.fillStyle = '#0f0905'; rrect(bx - 4, by - 4, bw + 8, bh + 8, 11); ctx.fill();
    ctx.fillStyle = '#1d2a33'; rrect(bx, by, bw, bh, 8); ctx.fill();
    ctx.save(); rrect(bx, by, bw, bh, 8); ctx.clip();
    const f = bw * CARGA.mostrado;
    const ag = ctx.createLinearGradient(0, by, 0, by + bh);
    ag.addColorStop(0, '#FFE08A'); ag.addColorStop(1, '#D99A1E');
    ctx.fillStyle = ag; ctx.fillRect(bx, by, f, bh);
    ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(bx, by + 3, f, 3);
    ctx.restore();
    ctx.strokeStyle = '#E8C98A'; ctx.lineWidth = 2; rrect(bx, by, bw, bh, 8); ctx.stroke();
    cargaBarquinho(bx + f, by - 2 + Math.sin(s * 4) * 2, 1 + Math.min(W, 500) / 1000, Math.sin(s * 3) * 0.08);
    const pct = Math.round(CARGA.mostrado * 100);
    uiTxt(pct + '%', W / 2, by + bh + 30, 20, '#FFE9A8', '#1a0f08', FONTE_NUM, 4);
    uiTxt(pct < 100 ? 'Carregando...' : 'Içando as velas...', W / 2, by + bh + 60, 17, '#E8C98A', '#1a0f08', FONTE_TXT, 4);
    ctx.restore();
    return true;
}
function cargaBarquinho(x, y, k, rot) {   // desenhado no código: não depende de imagem nenhuma
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
    ctx.lineJoin = 'round'; ctx.strokeStyle = '#1a0f08'; ctx.lineWidth = 2.5;
    ctx.fillStyle = '#F6EBC8';                                  // vela
    ctx.beginPath(); ctx.moveTo(1, -34); ctx.quadraticCurveTo(16, -22, 13, -8); ctx.lineTo(1, -8); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-2, -30); ctx.quadraticCurveTo(-14, -20, -12, -9); ctx.lineTo(-2, -9); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(0, -4); ctx.stroke();   // mastro
    ctx.fillStyle = '#1a0f08';                                  // bandeirinha
    ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(9, -37); ctx.lineTo(0, -34); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#8a4b22';                                  // casco
    ctx.beginPath(); ctx.moveTo(-18, -6); ctx.lineTo(18, -6); ctx.quadraticCurveTo(14, 6, 9, 7); ctx.lineTo(-11, 7); ctx.quadraticCurveTo(-16, 4, -18, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
}

// imagem que falhou ao baixar (internet ruim) não pode travar o jogo: o desenho dela é só pulado
(() => {
    const P = CanvasRenderingContext2D.prototype, desenha = P.drawImage;
    P.drawImage = function (im, ...a) {
        if (im instanceof HTMLImageElement && (!im.complete || im.naturalWidth === 0)) return;
        return desenha.call(this, im, ...a);
    };
})();
