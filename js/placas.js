'use strict';
// ============================================================
// FAIXA, QUADRO E PLACAS: a arte de madeira, latão e pergaminho da pausa, do fim de partida, dos letreiros e dos botões largos.
// Folha original e recorte: reestruturacao/fim-pausa (corta.py). Enquanto a arte não chega, quem chama desenha a versão simples.
// ============================================================
const PLACAS = {};
for (const n of ['faixa', 'quadro', 'placa']) { PLACAS[n] = new Image(); PLACAS[n].src = 'assets/images/interface/' + n + '.webp'; }
const placaPronta = n => PLACAS[n].complete && PLACAS[n].naturalWidth > 0;

// ---------- placa de madeira com aro de latão (botões largos): as pontas não esticam ----------
function placaPinta(x, y, w, h) {
    if (!placaPronta('placa')) return false;
    const im = PLACAS.placa, P = 48, k = h / 163, c = Math.min(P * k, w / 2), m = 620 - P * 2;
    ctx.fillStyle = 'rgba(20,10,4,0.35)'; rrect(x + 1, y + 4, w - 2, h, h * 0.2); ctx.fill();
    ctx.drawImage(im, 0, 0, P, 163, x, y, c, h);
    ctx.drawImage(im, 620 - P, 0, P, 163, x + w - c, y, c, h);
    if (w > c * 2) ctx.drawImage(im, P, 0, m, 163, x + c - 0.4, y, w - c * 2 + 0.8, h);
    return true;
}

// ---------- quadro do resultado: cantos e caveira do tamanho certo, só os lados esticam ----------
// x, y, w, h = o cartão (onde vai o texto); a moldura passa para fora dele
const quadroCv = { cv: null, ch: '' };
function quadroPinta(x, y, w, h) {
    if (!placaPronta('quadro')) return false;
    const W0 = w + 36, k = W0 / 800, H0 = h + 36 + 26, d = telaDpr(), ch = [W0, H0, d].join();
    if (quadroCv.ch !== ch) {   // monta uma vez por tamanho
        const cv = quadroCv.cv || (quadroCv.cv = document.createElement('canvas')), g = (cv.width = Math.ceil(W0 * d), cv.height = Math.ceil(H0 * d), cv.getContext('2d'));
        g.imageSmoothingQuality = 'high'; g.scale(d, d);
        const a = 140 * k, b = 122 * k;
        g.drawImage(PLACAS.quadro, 0, 140, 800, 370, 0, a - 0.5, W0, H0 - a - b + 1);
        g.drawImage(PLACAS.quadro, 0, 0, 800, 140, 0, 0, W0, a);
        g.drawImage(PLACAS.quadro, 0, 510, 800, 122, 0, H0 - b, W0, b);
        quadroCv.ch = ch;
    }
    ctx.fillStyle = 'rgba(10,5,2,0.35)'; rrect(x - 14, y - 18, w + 32, h + 50, 14); ctx.fill();
    ctx.drawImage(quadroCv.cv, x - 18, y - 36, W0, H0);
    return true;
}

// ---------- faixa de pano dos letreiros, tingida com a cor de cada chefe ----------
const faixaCores = {};
function faixaDe(cor) {
    let c = faixaCores[cor];
    if (!c) {
        c = faixaCores[cor] = document.createElement('canvas'); c.width = 820; c.height = 242;
        const g = c.getContext('2d'), n = parseInt(cor.slice(1), 16), t = [[n >> 16, 0.95], [n >> 8 & 255, 0.87], [n & 255, 0.70]].map(([v, k]) => Math.min(255, Math.round(v / k)));
        g.drawImage(PLACAS.faixa, 0, 0);
        if (cor !== '#E6D3A0') {
            g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(' + t + ')'; g.fillRect(0, 0, 820, 242);
            g.globalCompositeOperation = 'destination-in'; g.drawImage(PLACAS.faixa, 0, 0);
        }
    }
    return c;
}
// texto acompanhando a curva da faixa (r = raio da curva)
function faixaTexto(txt, y, r, cor) {
    txt = tr(txt); const L = [...txt], tw = ctx.measureText(txt).width;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    let ant = 0, ate = '';
    for (const c of L) {
        ate += c; const w = ctx.measureText(ate).width, a = ((ant + w) / 2 - tw / 2) / r; ant = w;
        if (c === ' ') continue;
        ctx.save(); ctx.translate(Math.sin(a) * r, r - Math.cos(a) * r + y); ctx.rotate(a);
        ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillText(c, 1.5, 2.5);
        ctx.fillStyle = cor; ctx.fillText(c, 0, 0);
        ctx.restore();
    }
}
// o centro da faixa (onde fica o texto) cai no ponto 0,0; o letreiro() já deixou o lugar, o balanço e a abertura prontos
function faixaPinta(title, sub, T) {
    if (!placaPronta('faixa')) return false;
    const F = '"New Rocker", Georgia, serif', util = 0.67;
    let fs = Math.min(W * 0.092, 40), f2 = fs * 0.5;
    const mede = (t, f) => { ctx.font = f + 'px ' + F; return ctx.measureText(t).width; };
    const tw = mede(title, fs), sw = sub ? mede(sub, f2) : 0, w = Math.min(Math.max(tw / util, sw / util + 14, 300), W - 10);
    fs *= Math.min(1, w * util / tw); if (sub) f2 *= Math.min(1, (w - 14) * util / sw);
    const kx = w / 820, ky = Math.max(Math.min(0.62, kx * (sub ? 1.4 : 1.08)), sub ? (fs * 1.3 + f2 * 1.75) / 145 : 0), r = 1200 * kx * kx / ky;
    ctx.drawImage(faixaDe(T.fill), -w / 2, -77 * ky, w, 242 * ky);
    ctx.font = fs + 'px ' + F; faixaTexto(title, sub ? -23 * ky : 1, r, T.title);
    if (sub) { ctx.font = f2 + 'px ' + F; faixaTexto(sub, 35 * ky, r, T.sub); }
    return true;
}

// ---------- derrota: o mar sobe e cobre o convés ----------
function derrotaMar(t) {   // t = segundos desde o fim; atrás do escuro e do quadro
    if (!MAR_CAMADAS.every(c => ok(c.im))) return;
    const u = Math.max(0, Math.min(1, (t - 0.15) / 2.6)), sobe = u * u * (3 - 2 * u) * H * 0.145, tw = Math.max(W * 1.25, 420);
    if (sobe < 1) return;
    [0, 1, 2, 1, 2].forEach((i, n) => {
        const c = MAR_CAMADAS[i], th = tw * c.im.naturalHeight / c.im.naturalWidth, y = H - 30 - sobe * (1.12 - n * 0.27) + Math.sin(clock * 1.1 + c.fase + n) * 6;
        const per = tw * 2, off = (((clock * c.vel * 1.3 + n * 90) % per) + per) % per;
        ctx.fillStyle = '#0b3338'; ctx.fillRect(0, y + th - 4, W, H);
        for (let k = -2; ; k++) {
            const x = off + k * tw - tw; if (x > W) break; if (x + tw < 0) continue;
            if (((k % 2) + 2) % 2) { ctx.save(); ctx.translate(x + tw, y); ctx.scale(-1, 1); ctx.drawImage(c.im, -0.5, 0, tw + 1, th); ctx.restore(); }
            else ctx.drawImage(c.im, x - 0.5, y, tw + 1, th);
        }
    });
}
