'use strict';
// ============================================================
// COMPARTILHAR O RESULTADO: no fim da partida, monta uma imagem em pé (1080 x 1920) com o mar da hora, o logo, o Jasper com a roupa dele
// e os pontos, e abre o "compartilhar" do aparelho (WhatsApp, Instagram...). Onde isso não existe, a imagem é baixada.
// ============================================================
let compBlob = null, compDe = -1, compToque = false;
const compTem = () => over && (modoJogo !== 'historia' ? score > 0 : ilhaResultado === 'vitoria');
function compImagem() {
    const cv = document.createElement('canvas'), A = 1080, B = 1920; cv.width = A; cv.height = B;
    const guarda = [ctx, W, H], g = cv.getContext('2d', { alpha: false });
    ctx = g; W = A / 2.6; H = B / 2.6; g.scale(2.6, 2.6); g.imageSmoothingQuality = 'high';
    try {
        marPinta(g, W, H, 4, marFaseDaHora());
        let v = g.createLinearGradient(0, 0, 0, H); v.addColorStop(0, 'rgba(8,16,30,0.45)'); v.addColorStop(0.35, 'rgba(8,16,30,0)'); v.addColorStop(0.7, 'rgba(8,16,30,0)'); v.addColorStop(1, 'rgba(8,16,30,0.6)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
        const L = CARGA_IMG.logo; if (ok(L)) { const w = W * 0.7, h = w * L.naturalHeight / L.naturalWidth; g.drawImage(L, (W - w) / 2, H * 0.025, w, h); }
        const dk = navioImg('barco-conves'); if (ok(dk)) { const h = 150, w = h * dk.naturalWidth / dk.naturalHeight; g.drawImage(dk, (W - w) / 2, H - h + 12, w, h); }
        const J = CAP_IMG[capitaoAtual()], im = [J.comemorando2, J.parado1].find(capImgOk);
        if (im) { const h = 318, w = h * im.naturalWidth / im.naturalHeight, x = (W - w) / 2, y = H - h - 26; g.fillStyle = 'rgba(0,0,0,0.35)'; g.beginPath(); g.ellipse(W / 2, y + h - 6, 74, 11, 0, 0, 7); g.fill(); g.drawImage(im, x, y, w, h); }
        const cw = W * 0.72, ch = 122, cx = W / 2, cy = H * 0.425, venceu = modoJogo === 'historia'; quadroPinta(cx - cw / 2, cy - ch / 2, cw, ch); quadroCv.ch = '';
        if (venceu) {
            uiTxt('Vitória!', cx, cy - 34, 24, '#6a4220', '#F4E6BC', FONTE_TXT, 3); const nome = ilhaChefeNome(ilhaAtual); uiTxt(nome, cx, cy + 4, credFonte(nome, 36, FONTE_TXT, cw * 0.86), '#1E6A4A', '#F4E6BC', FONTE_TXT, 4);
            const n = compEstrelas(); for (let i = 0; i < 3; i++) estrelaDesenha(cx + (i - 1) * 34, cy + 42, 13, i < n);
        } else {
            uiTxt('Meus pontos', cx, cy - 38, 22, '#6a4220', '#F4E6BC', FONTE_TXT, 3); uiTxt(String(score), cx, cy + 6, 60, '#4a2a10', '#F4E6BC', FONTE_NUM, 6);
            uiTxt(modoJogo === 'dificil' ? 'Difícil' : 'Infinito', cx, cy + 46, 20, '#8a1c14', '#F4E6BC', FONTE_TXT, 3);
        }
    } finally { ctx = guarda[0]; W = guarda[1]; H = guarda[2]; }
    return new Promise(r => cv.toBlob(r, 'image/jpeg', 0.92));
}
const compEstrelas = () => { try { return ilhaEstrelas(ilhaAtual); } catch (e) { return 3; } };
async function compVai() {
    if (compDe !== overEm) { compBlob = null; compDe = overEm; }
    const b = compBlob || (compBlob = await compImagem()), nome = 'pirate-souls.jpg', f = new File([b], nome, { type: 'image/jpeg' });
    if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f], title: 'Pirate Souls' }); } catch (e) { } return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 20000);
}
// o aparelho só abre o "compartilhar" quando o dedo SOLTA: por isso é no click, e não no toque do jogo
function compEm(e) { const b = state === 'play' && compTem() && clock - overEm >= FIM_ESPERA && !transOcupada() && fimBotoes().comp; return b && Math.hypot(e.clientX - b.x, e.clientY - b.y) < b.r + 10; }
canvas.addEventListener('pointerdown', e => { compToque = !!compEm(e); if (compToque) sfx('toque'); }, true);
canvas.addEventListener('click', e => { if (compToque && compEm(e)) compVai(); compToque = false; });
function compIcone(x, y, r) {   // três pontos ligados
    const k = r / 32, P = [[-9, 0], [9, -11], [9, 11]]; ctx.save(); ctx.translate(x - k, y); ctx.lineCap = 'round';
    for (const [cor, l, q] of [['#2a1a10', 9, 8.6], ['#F6EBC8', 4, 6]]) { ctx.strokeStyle = ctx.fillStyle = cor; ctx.lineWidth = l * k; ctx.beginPath(); ctx.moveTo(P[1][0] * k, P[1][1] * k); ctx.lineTo(P[0][0] * k, 0); ctx.lineTo(P[2][0] * k, P[2][1] * k); ctx.stroke(); for (const [a, b] of P) { ctx.beginPath(); ctx.arc(a * k, b * k, q * k, 0, 7); ctx.fill(); } }
    ctx.restore();
}
