// ======================================================
//  ENFEITES DO CONVÉS (carregue ANTES do game.js)
//  bandeira tremulando no mastro (canto direito),
//  rolo de corda no chão e uma gaivota no poste da borda que às vezes abre as asas.
//  Tudo é desenhado dentro do drawShip(), então sobe e desce junto com o navio.
// ======================================================

const CONVES_IMG = {};
for (const n of ['mastro', 'bandeira-1', 'bandeira-2', 'bandeira-3', 'corda', 'gaivota-1', 'gaivota-2']) {
    CONVES_IMG[n] = new Image(); CONVES_IMG[n].src = 'assets/images/barco/' + n + '.png';
}
const convOk = n => { const im = CONVES_IMG[n]; return im && im.complete && im.naturalWidth > 0; };

// ---------- Ajustes ----------
const BANDEIRA_H = 112;        // altura do quadro da bandeira na tela (px)
const BANDEIRA_FPS = 7;        // velocidade do tremular
const CORDA_H = 34;            // altura do rolo de corda
const GAIVOTA_H = 60;          // altura do quadro da gaivota
const GAIVOTA_POSTE = 0.665;   // onde fica o poste da borda no desenho do convés (0 = esquerda, 1 = direita)
const GAIVOTA_PE = 0.455;      // onde ficam os pés dentro do quadro da gaivota (fração da largura)

let gaivotaAsas = 0, gaivotaProx = 4;   // tempo de asas abertas / tempo até abrir de novo
let gaivotaUltimo = null;

// mastro com a bandeira, encostado na beirada direita (atrás do baú)
function convesBandeira(m) {
    if (!convOk('mastro') || !convOk('bandeira-1')) return null;
    const fr = CONVES_IMG['bandeira-1'], k = BANDEIRA_H / fr.naturalHeight;
    const mast = CONVES_IMG['mastro'], mh = mast.naturalHeight * k, mw = mast.naturalWidth * k;
    const base = m.deckY + 4, topo = base - mh;
    const px = W - 8;                                      // onde o mastro encosta (lado direito)
    ctx.save();
    ctx.translate(px, topo); ctx.scale(-1, 1);             // espelhado: o pano voa para a esquerda
    ctx.drawImage(mast, 0, 0, mw, mh);
    const seq = [1, 2, 3, 2], n = seq[Math.floor(clock * BANDEIRA_FPS) % seq.length];
    const im = CONVES_IMG['bandeira-' + n];
    ctx.drawImage(im, 0, 0, im.naturalWidth * k, BANDEIRA_H);
    ctx.restore();
    return { x: px - mw * 0.5, topo: topo, baseBandeira: topo + BANDEIRA_H * 0.92 };
}

function convesCorda(m) {
    if (!convOk('corda')) return;
    const im = CONVES_IMG['corda'], h = CORDA_H, w = h * im.naturalWidth / im.naturalHeight;
    const c = cannonRect(), x = c ? Math.max(w * 0.55, c.x + 10) : W * 0.1;   // atrás do canhão, do lado esquerdo
    ctx.drawImage(im, x - w, m.deckY + 6 - h, w, h);
}

// gaivota no poste da borda; de vez em quando abre as asas (e quando o capitão leva dano)
function convesGaivota(m) {
    if (!convOk('gaivota-1') || !convOk('gaivota-2') || !m.deck) return;
    const dt = gaivotaUltimo === null ? 0 : Math.min(0.1, Math.max(0, clock - gaivotaUltimo)); gaivotaUltimo = clock;
    gaivotaAsas = Math.max(0, gaivotaAsas - dt);
    gaivotaProx -= dt;
    if (gaivotaProx <= 0) { gaivotaAsas = 0.7; gaivotaProx = 5 + Math.random() * 6; }
    if (capPose === 'dano' && capT > 0.5 && gaivotaAsas <= 0) gaivotaAsas = 0.6;   // susto junto com o capitão
    const im = CONVES_IMG[gaivotaAsas > 0 ? 'gaivota-2' : 'gaivota-1'];
    const h = GAIVOTA_H, w = h * im.naturalWidth / im.naturalHeight;
    const px = W / 2 - m.w / 2 + m.w * GAIVOTA_POSTE, py = m.top + 3;   // topo do poste
    const resp = gaivotaAsas > 0 ? 1 : 1 + Math.sin(clock * 2.6) * 0.015;
    ctx.save(); ctx.translate(px, py); ctx.scale(-1, resp);              // olhando para a esquerda (para o capitão)
    ctx.drawImage(im, -w * GAIVOTA_PE, -h, w, h);
    ctx.restore();
}

// chamado pelo drawShip() do game.js, logo depois de desenhar o convés
function drawConves(m) {
    const b = convesBandeira(m);
    convesCorda(m);
    convesGaivota(m);
}
