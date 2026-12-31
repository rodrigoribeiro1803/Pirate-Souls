'use strict';
// ============================================================
// VIDA DOS MENUS: botões que afundam no dedo, janelas que abrem com impulso, troca de pose sem pulo, contagem do fim de
// partida e folhas de movimento do menu e das lojas (assets/images/vida/<nome>.webp, 16 quadros 4x4, feitas por scripts/vida_lojas.py)
// ============================================================

// ---------- botões ----------
// Quem desenha um botão avisa onde ele está (botaoMarca); quem abre uma janela por cima apaga os de baixo (botoesZera).
// No toque, o botão afunda; a ação dele acontece BOTAO_ESPERA depois, para dar tempo de ver. Ao soltar, ele volta com um pulinho.
const BOTAO_ESPERA = 70, BOTAO_VOLTA = 210;
let botoes = [], botaoDedo = null, botaoEspera = 0, botaoMudo = 0, botaoCv = null;   // botaoMudo > 0: desenhando peças redondas que não são botão (controles de volume)
function botoesZera() { botoes = []; }
function botaoMarca(x, y, w, h, r, area) {   // area {x, y, w, h} pelo centro, em coordenadas da tela: também vale como toque
    if (botoes.length > 80) return;
    const m = ctx.getTransform(), d = telaDpr(), k = m.a / d;   // guarda em coordenadas da tela, mesmo se estiver desenhando ampliado
    botoes.push({ x: (m.a * x + m.e) / d, y: (m.d * y + m.f) / d, w: w * k, h: h * m.d / d, r: r * k, area: area });
}
function botaoEm(x, y) {
    for (let i = botoes.length - 1; i >= 0; i--) { const b = botoes[i]; if (x > b.x - 6 && x < b.x + b.w + 6 && y > b.y - 6 && y < b.y + b.h + 6) return b; const a = b.area; if (a && Math.abs(x - a.x) < a.w / 2 + 8 && y > a.y - a.h / 2 && y < a.y + a.h / 2 + 34) return b; }
    return null;
}
// toque na tela: devolve true se era um botão (a ação vem depois da espera, por faz())
function botaoToque(x, y, adia, faz) {
    const b = botaoEm(x, y); if (!b) return false;
    botaoDedo = { b: b, x: x, y: y, t: performance.now(), solto: 0, dedo: true };
    if (!adia) return false;
    botaoEspera = setTimeout(() => { botaoEspera = 0; faz(); }, BOTAO_ESPERA);
    return true;
}
window.addEventListener('pointerup', () => { if (botaoDedo) botaoDedo.dedo = false; }, true);
window.addEventListener('pointercancel', () => { if (botaoDedo) botaoDedo.dedo = false; }, true);
window.addEventListener('pointermove', e => { if (botaoDedo && botaoDedo.dedo && Math.hypot(e.clientX - botaoDedo.x, e.clientY - botaoDedo.y) > 14) botaoDedo.dedo = false; }, true);
// no fim do quadro: redesenha o pedaço da tela do botão tocado um pouco menor (dentro do encaixe escuro) ou maior (na volta)
function botaoDesenha() {
    const D = botaoDedo; if (!D) return;
    const agora = performance.now(), b = botoes.find(q => Math.abs(q.x - D.b.x) < 5 && Math.abs(q.y - D.b.y) < 5 && Math.abs(q.w - D.b.w) < 5);
    if (!b) { botaoDedo = null; return; }                       // a tela mudou
    if (!D.dedo && !D.solto && agora - D.t > BOTAO_ESPERA) D.solto = agora;
    let aperto = Math.min(1, (agora - D.t) / 45);               // 1 = todo apertado; negativo = passou do ponto na volta
    if (D.solto) {
        const u = (agora - D.solto) / BOTAO_VOLTA; if (u >= 1) { botaoDedo = null; return; }
        aperto = Math.cos(u * Math.PI * 1.5) * (1 - u) * (1 - u * 0.3);
    }
    const d = telaDpr(), pad = 5, px = Math.max(0, Math.floor((b.x - pad) * d)), py = Math.max(0, Math.floor((b.y - pad) * d)), pw = Math.ceil((b.w + pad * 2) * d), ph = Math.ceil((b.h + pad * 2) * d);
    if (pw < 4 || ph < 4) return;
    if (!botaoCv) botaoCv = document.createElement('canvas');
    if (botaoCv.width < pw || botaoCv.height < ph) { botaoCv.width = Math.max(botaoCv.width, pw); botaoCv.height = Math.max(botaoCv.height, ph); }
    const g = botaoCv.getContext('2d'); g.globalCompositeOperation = 'copy'; g.drawImage(ctx.canvas, px, py, pw, ph, 0, 0, pw, ph); g.globalCompositeOperation = 'source-over';
    const enc = 3.4 * aperto, kx = 1 - enc * 2 / b.w, ky = 1 - enc * 2 / b.h, cx = b.x + b.w / 2, cy = b.y + b.h / 2;
    ctx.save();
    if (aperto > 0) { ctx.fillStyle = '#24140a'; rrect(b.x - 1.5, b.y - 1.5, b.w + 3, b.h + 3, Math.min(b.r + 1.5, b.h / 2 + 1.5)); ctx.fill(); }   // o encaixe
    ctx.translate(cx, cy + Math.max(0, aperto) * 1.5); ctx.scale(kx, ky); ctx.translate(-cx, -cy);
    rrect(b.x - 1.5, b.y - 1.5, b.w + 3, b.h + 3, Math.min(b.r + 1.5, b.h / 2 + 1.5)); ctx.clip();
    ctx.drawImage(botaoCv, 0, 0, pw, ph, px / d, py / d, pw / d, ph / d);
    if (aperto > 0) { ctx.fillStyle = 'rgba(20,8,0,' + (0.2 * aperto).toFixed(3) + ')'; ctx.fillRect(b.x - 4, b.y - 4, b.w + 8, b.h + 8); }
    ctx.restore();
}

// ---------- janelas ----------
// abre com um leve impulso: cresce, passa um tiquinho do tamanho e assenta. nome = uma janela; atraso em segundos
const JANELA_T = 0.3, janelas = {};
function janelaAbre(nome, cx, cy, atraso) {   // sempre fechar com janelaFim()
    const q = performance.now() / 1000, J = janelas[nome] || (janelas[nome] = { t: q, u: 0 });
    if (q - J.u > 0.25) J.t = q;               // não estava na tela: começa de novo
    J.u = q;
    const u = Math.max(0, Math.min(1, (q - J.t - (atraso || 0)) / JANELA_T)), v = u - 1, e = 1 + 2.1 * v * v * v + 1.1 * v * v;
    ctx.save();
    if (u < 1) { const k = 0.86 + 0.14 * e; ctx.translate(cx, cy); ctx.scale(k, k); ctx.translate(-cx, -cy); }
}
function janelaFim() { ctx.restore(); }

// ---------- troca de pose ----------
// O desenho anterior some em POSE_T por cima do novo, e o corpo estica e assenta a partir dos pés. Só visual: o golpe sai na mesma hora.
const POSE_T = 0.1, POSE_MOLA = 0.3, POSE_FORCA = 0.05, poses = {};
let poseQuadro = 0;
function poseNome(im) {   // chefes/ares/ares-ergue.png -> grupo 'ares/ares', jeito 'ares-ergue'; os quadros -1, -2 são o mesmo jeito
    if (im.poseG === undefined) {
        const m = /([^/]+)\/([^/]+)\.\w+(\?.*)?$/.exec(im.src || '');
        im.poseG = m ? m[1] + '/' + m[2].split('-')[0] : ''; im.poseJ = m ? m[2].replace(/-?\d+$/, '') : '';
    }
    return im.poseG;
}
function vivoPinta(im, x, y, w, h, fase, grupo) {
    const nome = grupo || poseNome(im);
    if (!nome) { vivoQuadro(im, x, y, w, h, fase); return; }
    const jeito = im.src ? (poseNome(im), im.poseJ) : 'golpe', id = nome + '|' + (fase || 0), P = poses[id] || (poses[id] = { im: im, jeito: jeito, q: poseQuadro, t: -9, mola: false, varias: -99 }), varias = () => poseQuadro - P.varias < 30;
    if (P.im !== im) {
        if (P.q === poseQuadro) P.varias = poseQuadro;           // peças diferentes do mesmo bicho no mesmo quadro: não é troca
        else if (!varias() && poseQuadro - P.q <= 2) { P.ant = { im: P.im, x: P.x, y: P.y, w: P.w, h: P.h }; P.t = clock; P.mola = P.jeito !== jeito; }
        else P.ant = null;
        P.im = im; P.jeito = jeito;
    }
    P.q = poseQuadro; P.x = x; P.y = y; P.w = w; P.h = h;
    const a = clock - P.t;
    if (varias() || a < 0 || a >= POSE_MOLA || !P.ant) { P.ant = null; vivoQuadro(im, x, y, w, h, fase); return; }
    ctx.save();
    if (P.mola) {
        const k = POSE_FORCA * Math.exp(-a * 9) * Math.cos(a * 21) * (1 - a / POSE_MOLA), cx = x + w / 2, pe = y + h;
        ctx.translate(cx, pe); ctx.scale(1 + k * 0.7, 1 - k); ctx.translate(-cx, -pe);
    }
    vivoQuadro(im, x, y, w, h, fase);
    if (a < POSE_T) { const A = P.ant; ctx.globalAlpha *= 1 - a / POSE_T; vivoQuadro(A.im, A.x, A.y, A.w, A.h, fase); }
    ctx.restore();
}

// ---------- fim de partida ----------
const fimConta = (v, atraso) => { const u = Math.max(0, Math.min(1, (clock - overEm - (atraso || 0.35)) / 0.9)); return Math.round(v * (1 - Math.pow(1 - u, 3))); };

// ---------- folhas do menu e das lojas ----------
const VIDA_FO = 10, vidaFolhas = {};
function vidaPede(nome) {
    if (!vidaFolhas[nome]) { const F = vidaFolhas[nome] = new Image(); F.src = 'assets/images/vida/' + nome + '.webp'; if (F.decode) F.decode().catch(() => { }); }
    return vidaFolhas[nome];
}
// no lugar de ctx.drawImage(im, x, y, w, h); sem a folha (ainda baixando), aparece a arte parada
function vidaPinta(nome, im, x, y, w, h, ciclo, fase) {
    if (!nome.startsWith('menu-') && lisaPinta(nome, im, x, y, w, h, ciclo || 3.4, typeof tavVira !== 'undefined' && !!tavVira)) return;   // loja: movimento contínuo (vida-lisa.js)
    const F = vidaPede(nome);
    if (!F.complete || !F.naturalWidth) { ctx.drawImage(im, x, y, w, h); return; }
    const fw = F.naturalWidth / 4, fh = F.naturalHeight / 4, kx = w / im.naturalWidth * VIDA_FO, ky = h / im.naturalHeight * VIDA_FO;
    ctx.drawImage(vivoLiso(F, 4, 16, (clock + (fase || 0)) / (ciclo || 3.4) * 16 % 16, fw, fh, w + 2 * kx), x - kx, y - ky, w + 2 * kx, h + 2 * ky);
}
// ilustração da escolha de modo com movimento (a placa de vídeo entorta a arte: livro-vivo.js); devolve o que desenhar
const modosVivos = {};
function modoVivo(im, id, larg) {
    const M = modosVivos[id] || (modosVivos[id] = { cv: null, t: -9 });
    if (M.cv && Math.abs(clock - M.t) < 1 / 31) return M.cv;
    const w = Math.min(im.naturalWidth, Math.ceil(larg * telaDpr())), v = pagViva(im, 'modo-' + id, w); if (v === im) return M.cv || im;
    const h = Math.round(w * im.naturalHeight / im.naturalWidth);
    if (!M.cv) M.cv = document.createElement('canvas');
    if (M.cv.width !== w || M.cv.height !== h) { M.cv.width = w; M.cv.height = h; }
    M.cv.getContext('2d').drawImage(v, 0, 0, w, h); M.t = clock;
    return M.cv;
}
