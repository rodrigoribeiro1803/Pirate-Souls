// =====================================================================
// O jogo é SEMPRE em pé (pedido dele, 2026-12-22), sem aviso nenhum:
//  - celular/tablet virado de lado: o jogo não gira junto, fica travado em pé no aparelho (e a partida continua)
//    (instalado como app, o manifest.json já trava; aqui é para quem joga pelo navegador)
//  - computador ou tela larga: o jogo fica numa coluna em pé, no meio da tela
// (carrega antes de tudo que lê toques; o resize() do game.js usa telaMede e telaPoe)
// =====================================================================
const TELA_LARGA = 0.8;       // largura/altura acima disto já não é "em pé" (tablet em pé = 0,75)
const TELA_COLUNA = 0.6;      // largura da coluna no computador (fração da altura)
let telaX = 0;                // onde a coluna começa, em px da janela (0 = tela cheia)
let telaGiro = 0;             // aparelho de lado: giro do jogo para continuar em pé (-90 ou 90; 0 = normal)

const telaDeDedo = () => { try { return matchMedia('(pointer: coarse)').matches; } catch (e) { return false; } };
function telaAngulo() { const o = window.screen && screen.orientation; return o && typeof o.angle === 'number' ? o.angle : (window.orientation || 0); }

// tamanho do jogo na janela
function telaMede() {
    const w = innerWidth, h = innerHeight;
    telaX = 0; telaGiro = 0;
    if (telaDeDedo() && w > h * 1.05) { telaGiro = (telaAngulo() + 360) % 360 === 270 ? 90 : -90; return { w: h, h: w }; }
    if (w <= h * TELA_LARGA) return { w: w, h: h };
    const c = Math.round(h * (telaDeDedo() ? 0.75 : TELA_COLUNA));
    telaX = Math.round((w - c) / 2);
    return { w: c, h: h };
}
function telaPoe(canvas, w, h) {
    const s = canvas.style;
    s.width = w + 'px'; s.height = h + 'px'; s.marginLeft = telaX + 'px';
    s.transformOrigin = '0 0';
    s.transform = telaGiro === -90 ? 'translate(0,' + w + 'px) rotate(-90deg)' : telaGiro === 90 ? 'translate(' + h + 'px,0) rotate(90deg)' : '';
}

// ---------- fundo pronto ----------
// O papel dos mapas e os cantos escuros não mudam de um quadro para o outro: enquanto a chave for a mesma, são pintados
// uma vez só numa folha do tamanho da tela e reaproveitados (menos trabalho = celular mais frio). Rolando o mapa, pinta direto.
let fundoFolha = null, fundoChave = '', fundoVista = '';
function fundoPronto(ctx, W, H, chave, pinta) {
    const dw = ctx.canvas.width, dh = ctx.canvas.height, k = chave + '|' + dw + 'x' + dh;
    if (k !== fundoChave) {
        if (k !== fundoVista) { fundoVista = k; pinta(ctx); return; }   // acabou de mudar: só guarda se ficar parado
        if (!fundoFolha) { fundoFolha = document.createElement('canvas'); fundoFolha._opaca = true; }
        fundoFolha.width = dw; fundoFolha.height = dh;
        const g = fundoFolha.getContext('2d', { alpha: false });
        g.setTransform(dw / W, 0, 0, dh / H, 0, 0); pinta(g); fundoChave = k;
    }
    fundoVista = k;
    ctx.drawImage(fundoFolha, 0, 0, W, H);
}
window.addEventListener('orientationchange', () => setTimeout(() => window.dispatchEvent(new Event('resize')), 60));   // alguns celulares só informam o ângulo depois

// os toques passam a valer na posição do jogo (roda antes de todos os outros ouvintes)
['pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'click'].forEach(ev => window.addEventListener(ev, e => {
    if (!telaX && !telaGiro) return;
    if (e.target && e.target.closest && e.target.closest('#aviso-versao')) return;   // (o aviso de versão não gira)
    const cx = e.clientX, cy = e.clientY;
    const x = telaGiro === -90 ? innerHeight - cy : telaGiro === 90 ? cy : cx - telaX, y = telaGiro === -90 ? cx : telaGiro === 90 ? innerWidth - cx : cy;
    Object.defineProperty(e, 'clientX', { get: () => x }); Object.defineProperty(e, 'clientY', { get: () => y });
}, true));
