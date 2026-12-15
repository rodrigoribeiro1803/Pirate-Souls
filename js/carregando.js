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

(() => {   // toda imagem criada enquanto carrega entra na conta
    const Orig = window.Image;
    function ImagemContada(w, h) {
        const im = w === undefined ? new Orig() : new Orig(w, h);
        if (CARGA.contando) {
            CARGA.total++;
            const pronta = () => { CARGA.prontas++; im.removeEventListener('load', pronta); im.removeEventListener('error', pronta); };
            im.addEventListener('load', pronta); im.addEventListener('error', pronta);
        }
        return im;
    }
    ImagemContada.prototype = Orig.prototype;
    window.Image = ImagemContada;
})();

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
    if (acabou && s > CARGA_MIN && CARGA.mostrado > 0.985) { CARGA.fim = s; CARGA.contando = false; return false; }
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
