'use strict';
// ============================================================
// CRÉDITOS (botão nos Ajustes): tela cheia, os nomes nascem na linha do mar, acima do navio, e sobem pelo céu do pôr do sol.
// Arte: interface/carregando-fundo.jpg; o mar e o navio se mexem com vida/creditos-mar (scripts/creditos_mar.py + vida-lisa.js).
// Para mudar o texto, é só editar a lista CREDITOS (e as traduções em idioma.js).
// ============================================================
const CREDITOS = [
    { t: 'logo' },
    { t: 'secao', s: 'Criação, direção e história' },
    { t: 'nome', s: 'Rodrigo Ribeiro' },
    { t: 'espaco' },
    { t: 'secao', s: 'Músicas' },
    { t: 'nome', s: 'Ebunny' },
    { t: 'espaco' },
    { t: 'espaco' },
    { t: 'fim', s: 'Obrigado por navegar conosco.' },   // daqui para baixo fica na tela no final
    { t: 'instagram', s: 'rodrigoribeiro_18' },
];
const CRED_VEL = 0.052, CRED_ENTRA = 0.6, CRED_SAI = 0.35;   // alturas de tela por segundo; segundos para aparecer e sumir
const CRED = { u: -9, t: 0, rola: 0, sai: 0, dedo: false, mar: null };
function credX() { return { x: W - 34, y: 40, r: 20 }; }
function credAberto() { return ajTela === 'creditos' && (state === 'settings' || (state === 'play' && paused && pauseAjustes)); }
function credAbre() {
    if (!CRED.ceu) { CRED.ceu = new Image(); CRED.ceu.src = 'assets/images/interface/carregando-fundo.jpg'; }   // sempre o pôr do sol
    if (!CRED.mar) { CRED.mar = new Image(); CRED.mar.src = 'assets/images/vida/creditos-mar.webp'; }
    ajTela = 'creditos'; CRED.u = -9; CRED.sai = 0; }
// toque com os créditos abertos: o X volta para os Ajustes; o resto da tela só apressa (dedo parado)
function credTap(x, y) {
    if (ajTela !== 'creditos') return false;
    const b = credX();
    if (!CRED.sai && Math.hypot(x - b.x, y - b.y) < 32) { CRED.sai = performance.now() / 1000; sfx('toque'); }
    return true;
}
window.addEventListener('pointerdown', () => { CRED.dedo = true; }, true);
['pointerup', 'pointercancel', 'blur'].forEach(ev => window.addEventListener(ev, () => { CRED.dedo = false; }, true));

// símbolo do Instagram (x, y = centro; s = lado)
function desenhaInstagram(x, y, s) {
    ctx.save(); ctx.translate(x - s / 2, y - s / 2);
    let g = ctx.createRadialGradient(s * 0.27, s * 1.08, 0, s * 0.27, s * 1.08, s);
    g.addColorStop(0, '#FFDD55'); g.addColorStop(0.1, '#FFDD55'); g.addColorStop(0.5, '#FF543E'); g.addColorStop(1, '#C837AB');
    ctx.fillStyle = g; rrect(0, 0, s, s, s * 0.24); ctx.fill();
    g = ctx.createRadialGradient(-s * 0.17, s * 0.07, 0, -s * 0.17, s * 0.07, s * 0.9);
    g.addColorStop(0, '#3771C8'); g.addColorStop(0.13, '#3771C8'); g.addColorStop(1, 'rgba(102,0,255,0)');
    ctx.fillStyle = g; rrect(0, 0, s, s, s * 0.24); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.fillStyle = '#fff'; ctx.lineWidth = s * 0.075;
    rrect(s * 0.18, s * 0.18, s * 0.64, s * 0.64, s * 0.18); ctx.stroke();
    ctx.beginPath(); ctx.arc(s / 2, s / 2, s * 0.155, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(s * 0.675, s * 0.325, s * 0.045, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
}
// tocar no Instagram dos créditos abre o perfil. Usa o 'click' porque o navegador do celular só deixa abrir
// outra página quando o dedo solta; o toque precisa começar E terminar em cima do nome.
let credLink = null, credLinkToque = false;
function credLinkEm(e) {
    return credAberto() && !CRED.sai && credLink && e.target === canvas && !transOcupada() && inRect(e.clientX, e.clientY, credLink);
}
window.addEventListener('pointerdown', e => { credLinkToque = !!credLinkEm(e); }, true);   // antes do toque do jogo: o toque que abre os créditos não conta
canvas.addEventListener('click', e => {
    if (credLinkToque && credLinkEm(e)) { sfx('toque'); window.open(credLink.url, '_blank', 'noopener'); }
    credLinkToque = false;
});

function credFonte(s, fs, fonte, max) {   // letra que cabe na largura
    ctx.font = fs + 'px ' + fonte;
    const tw = ctx.measureText(s).width;
    return tw > max ? fs * max / tw : fs;
}
// a tela inteira; com transparência ao entrar e ao sair (os Ajustes já estão pintados por baixo)
function credDesenha() {
    const q = performance.now() / 1000, D = CRED;
    if (q - D.u > 0.5) { D.t = 0; D.rola = Math.min(W, 460, H * 0.6) * 0.3; D.sai = 0; }
    const dt = Math.min(0.05, Math.max(0, q - D.u)); D.u = q; D.t += dt;
    const some = D.sai ? (q - D.sai) / CRED_SAI : 0;
    if (some >= 1) { D.sai = 0; ajTela = 'ajustes'; credLink = null; return; }
    botoesZera();
    ctx.save();
    ctx.globalAlpha = Math.min(1, D.t / CRED_ENTRA) * (1 - some);
    // céu, sol, navio e mar
    if (!ok(CRED.ceu)) { ctx.fillStyle = '#c27a63'; ctx.fillRect(0, 0, W, H); }   // a cor dele, enquanto a arte chega
    const F = CRED.ceu, k = Math.max(W / 720, H / 1280), ox = (W - 720 * k) / 2, oy = (H - 1280 * k) / 2, mar = oy + 704 * k;
    const vivo = ok(D.mar) && LISA.ok;
    ctx.save();
    if (vivo && ctx.globalAlpha < 1) { ctx.beginPath(); ctx.rect(0, 0, W, oy + 631 * k); ctx.clip(); }   // sumindo ou aparecendo: a faixa do mar não pode pintar duas vezes
    ctx.drawImage(F, ox, oy, 720 * k, 1280 * k);
    ctx.restore();
    if (vivo) {
        const c = clock; clock = q;   // na pausa o relógio do jogo para, mas o mar não
        lisaPinta('creditos-mar', D.mar, ox, oy + 630 * k, 720 * k, 650 * k, 6.5);
        clock = c;
    }
    // coluna de nomes
    const L = Math.min(W * 0.84, 460), b = Math.min(W, 460, H * 0.6), max = L;
    const A = { logo: b * 0.62, secao: b * 0.085, nome: b * 0.15, espaco: b * 0.17, fim: b * 0.17, instagram: b * 0.17 };
    let y = 0, fimY = 0;
    for (const l of CREDITOS) { if (l.t === 'fim') fimY = y; y += A[l.t]; }
    const nasce = mar - 66 * k, topo = Math.max(18, H * 0.03), faixa = b * 0.16;
    const alvo = nasce - (topo + (nasce - topo) * 0.4) + fimY;          // para com o agradecimento no meio do céu
    const falta = alvo - D.rola, vel = H * CRED_VEL * (D.dedo && !D.sai ? 4 : 1);
    if (D.t > 0.4) D.rola += Math.min(falta, dt * vel * Math.min(1, (D.t - 0.4) / 1.2) * Math.min(1, 0.06 + falta / (H * 0.09)));   // começa e para macio
    const base = ctx.globalAlpha; y = nasce - D.rola + b * 0.02; credLink = null;
    for (const l of CREDITOS) {
        const h = A[l.t], cy = y + h / 2; y += h;
        const nas = (nasce - (l.t === 'logo' ? cy + h * 0.2 : cy)) / faixa, foi = (cy - topo - h * 0.3) / faixa;
        const a = Math.max(0, Math.min(1, nas, foi));
        if (l.t === 'espaco' || !a) continue;
        ctx.globalAlpha = base * a * a * (3 - 2 * a);
        if (l.t === 'logo') {
            const I = CARGA_IMG.logo;
            if (ok(I)) { const lh = h * 0.92, lw = lh * I.naturalWidth / I.naturalHeight; ctx.drawImage(I, W / 2 - lw / 2, cy - lh / 2, lw, lh); }
        } else if (l.t === 'instagram') {
            const fs = credFonte(l.s, b * 0.055, FONTE_TXT, max * 0.7), alto = fs * 2.2;
            ctx.font = fs + 'px ' + FONTE_TXT;
            const tw = ctx.measureText(l.s).width + fs * 1.55, R = { x: W / 2 - tw / 2 - fs * 0.7, y: cy - alto / 2, w: tw + fs * 1.4, h: alto, url: 'https://www.instagram.com/' + l.s + '/' };
            histBotaoMadeira(R, '', true);
            desenhaInstagram(W / 2 - tw / 2 + fs * 0.6, cy, fs * 1.2);
            uiTxt(l.s, W / 2 + fs * 0.78, cy, fs, '#FFE9A8', '#2a1a10', FONTE_TXT, 4);
            if (a > 0.6) credLink = R;
        } else {
            const sec = l.t === 'secao', fs = credFonte(l.s, b * (sec ? 0.05 : l.t === 'fim' ? 0.075 : 0.098), FONTE_TXT, max);
            uiTxt(l.s, W / 2, cy, fs, sec ? '#FFD98A' : '#FFF3D2', '#3a1c34', FONTE_TXT, Math.max(3.5, fs * 0.16));
        }
    }
    ctx.globalAlpha = base;
    const X = credX(); uiBotaoFechar(X.x, X.y, X.r);
    ctx.restore();
}
