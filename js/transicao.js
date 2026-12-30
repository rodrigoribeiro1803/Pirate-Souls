// ============================================================
// TRANSIÇÕES DE TELA (tudo desenhado em código, sem imagens)
//
// Uso:  trocaTela('play', 'escotilha', () => restart())
//   1º = tela nova ('menu', 'play', 'shop', 'conquistas', 'livro', 'settings')
//   2º = tipo de transição:
//        'escotilha' → vigia de latão do navio fecha, fica escuro, e abre na tela nova (jogar de novo)
//        'fade'      → a tela antiga some devagar por cima da nova (painéis em cima do mapa)
//        'iris'      → "bolinha" de desenho animado: a câmera dá zoom num ponto, o preto fecha em círculo
//                      em volta dele, segura um instante, fecha tudo e abre na tela nova (mapa <-> ilhas, pausa/fim -> mapa)
//   3º = (opcional) o que fazer na hora exata da troca (ex.: restart, tavAbre)
//   4º = (opcional) { dur: 0.6 } fade mais lento, { mudo: true } fade sem som
//        iris: { foco: () => ({x, y, r}) }  ponto da tela antiga onde a bolinha fecha (r = raio da bolinha)
//              { focoNovo: () => ({x, y}) } ponto da tela nova de onde a bolinha abre (sem zoom)
//              { zoom: false } bolinha fecha no foco sem aproximar
//              (sem foco = meio da tela)
//
// Enquanto a transição acontece os toques são ignorados (game.js chama transOcupada()).
// Som: 'escotilha', e no fade 'transicaoAbre' / 'transicaoFecha' (som.js). Coloque assets/audio/sfx/escotilha.mp3 para trocar o da vigia.
// A íris não tem som próprio: quem chama toca o som certo (zarpar, portaTaverna, voltaMapa...).
// ============================================================
const TRANS_TEMPO = {
    escotilha: { fecha: 0.42, segura: 0.14, abre: 0.5 },
    fade: 0.28,
    iris: { fecha: 0.62, segura: 0.05, abre: 0.6 }   // segura = tempo no escuro (bem curtinho: fecha e já abre)
};
// a bolinha fecha num movimento só (sem parar no meio)
const IRIS_ZOOM = 1.9;                        // quanto a câmera aproxima do ponto
let transZoomBuf = null;
let trans = null;          // transição acontecendo agora
let transFoto = null;      // "foto" da tela antiga (para o fade)

function transOcupada() { return !!trans; }

// true = não precisa desenhar o jogo neste quadro (a tela está toda coberta pela foto ampliada ou pelo escuro)
function transEscondeTela() {
    if (!trans || trans.tipo !== 'iris') return false;
    const D = TRANS_TEMPO.iris;
    if (trans.zoomFoto && trans.t < D.fecha) return true;      // zoom: só a foto aparece
    return trans.t >= D.fecha - 0.02 && !trans.trocou;          // escuro antes da troca
}

function trocaTela(novo, tipo, aoTrocar, opc) {
    if (trans) return;
    tipo = tipo || 'fade';
    opc = opc || {};
    if (tipo === 'fade') {
        // tira uma foto da tela como está agora e troca na hora; a foto vai sumindo por cima
        if (!transFoto) transFoto = document.createElement('canvas');
        transFoto.width = canvas.width; transFoto.height = canvas.height;
        transFoto.getContext('2d').drawImage(canvas, 0, 0);
        const veioDe = state;
        if (aoTrocar) aoTrocar();
        state = novo;
        trans = { tipo: tipo, t: 0, dur: opc.dur || TRANS_TEMPO.fade, trocou: true };
        // som: abrir um painel = transicaoAbre (fuuush), voltar ao mapa = transicaoFecha (vela abrindo + brilho)
        // { mudo: true } quando a tela já tem som próprio
        if (!opc.mudo) sfx(novo === 'menu' ? 'transicaoFecha' : 'transicaoAbre');
        return;
    }
    trans = { tipo: tipo, novo: novo, aoTrocar: aoTrocar, t: 0, trocou: false, foco: opc.foco, focoNovo: opc.focoNovo };
    if (tipo === 'iris' && opc.foco && opc.zoom !== false) {   // zoom: tira UMA foto da tela agora
        if (!transZoomBuf) transZoomBuf = document.createElement('canvas');
        transZoomBuf.width = canvas.width; transZoomBuf.height = canvas.height;
        transZoomBuf.getContext('2d').drawImage(canvas, 0, 0);
        trans.zoomFoto = transZoomBuf;
    }
    if (tipo !== 'iris') sfx(tipo);   // 'escotilha' (a íris usa o som de quem chamou)
}

// chamado todo quadro pelo loop do game.js (com o tempo de verdade, sem câmera lenta)
function transTick(dt) {
    transPreaquece();
    if (!trans) return;
    // abrindo um livro da história: a tela anterior (ou o escuro da íris) espera a primeira ilustração chegar, no máximo LIVRO_ESPERA
    if (trans.trocou && histAbrindo() && (trans.esp = (trans.esp || 0) + dt) < LIVRO_ESPERA) { if (trans.tipo === 'fade') trans.t = 0; else trans.t = TRANS_TEMPO[trans.tipo].fecha + TRANS_TEMPO[trans.tipo].segura; return; }
    // um quadro atrasado (o celular engasgou) não pode virar um "pulo" na animação: anda no máximo 1/40 s por quadro
    if (trans.pula > 0) trans.pula--;          // logo depois da troca: não conta o quadro pesado
    else trans.t += Math.min(dt, 1 / 40);
    if (trans.tipo === 'fade') { if (trans.t >= trans.dur) trans = null; return; }
    const D = TRANS_TEMPO[trans.tipo];
    const hora = trans.tipo === 'iris' ? D.fecha : D.fecha + D.segura / 2;   // íris troca logo que fecha (sobra o escuro para a tela nova "aquecer")
    if (!trans.trocou && trans.t >= hora) {   // tela toda coberta: troca por baixo
        trans.trocou = true;
        if (trans.aoTrocar) trans.aoTrocar();
        state = trans.novo;
        trans.pula = 1;
    }
    if (trans.t >= D.fecha + D.segura + D.abre) trans = null;
}

const transSuave = u => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };

// 0 = tela livre ... 1 = tela toda coberta
function transCobre() {
    const D = TRANS_TEMPO[trans.tipo], t = trans.t;
    if (t < D.fecha) return transSuave(t / D.fecha);
    if (t < D.fecha + D.segura) return 1;
    return 1 - transSuave((t - D.fecha - D.segura) / D.abre);
}

// desenha por cima de tudo (chamado depois do render() no game.js)
function transDesenha() {
    if (!trans) return;
    ctx.save();
    if (trans.tipo === 'fade') {
        ctx.globalAlpha = 1 - transSuave(trans.t / trans.dur);
        ctx.drawImage(transFoto, 0, 0, W, H);
    } else if (trans.tipo === 'escotilha') transEscotilha(transCobre());
    else if (trans.tipo === 'iris') transIris();
    ctx.restore();
    ctx.globalAlpha = 1; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

// ---------- vigia (escotilha redonda de latão) ----------
function transEscotilha(c) {
    const cx = W / 2, cy = H / 2;
    const anel = Math.max(18, Math.min(W, H) * 0.05);           // grossura do aro de latão
    const rMax = Math.hypot(W, H) / 2 + anel * 1.5;
    const r = rMax * (1 - c);
    // escuro do lado de fora do buraco
    ctx.fillStyle = '#0d0905';
    ctx.beginPath();
    ctx.rect(0, 0, W, H);
    if (r > 1) ctx.arc(cx, cy, r, 0, Math.PI * 2, true);
    ctx.fill('evenodd');
    // madeira escura em volta (tábuas) dá um pouco de textura ao escuro
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, W, H); if (r > 1) ctx.arc(cx, cy, r + anel, 0, Math.PI * 2, true); ctx.clip('evenodd');
    ctx.strokeStyle = 'rgba(90,58,28,0.35)'; ctx.lineWidth = 2;
    for (let y = 18; y < H; y += 36) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.restore();
    if (r < 2) return;
    // aro de latão
    const gr = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
    gr.addColorStop(0, '#F2D27A'); gr.addColorStop(0.45, '#B8862E'); gr.addColorStop(1, '#6E4A16');
    ctx.lineWidth = anel; ctx.strokeStyle = gr;
    ctx.beginPath(); ctx.arc(cx, cy, r + anel / 2, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 3; ctx.strokeStyle = '#2a1a10';
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, r + anel, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(255,240,190,0.55)';
    ctx.beginPath(); ctx.arc(cx, cy, r + anel * 0.3, Math.PI * 0.9, Math.PI * 1.6); ctx.stroke();
    // rebites (giram um pouco enquanto a vigia fecha, como se fosse rosqueada)
    const n = 12, giro = c * Math.PI * 0.6, rr = Math.max(2.5, anel * 0.16);
    for (let i = 0; i < n; i++) {
        const a = giro + i * Math.PI * 2 / n, x = cx + Math.cos(a) * (r + anel / 2), y = cy + Math.sin(a) * (r + anel / 2);
        ctx.fillStyle = '#5a3c12'; ctx.beginPath(); ctx.arc(x + 1, y + 1.5, rr, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#F6DE96'; ctx.beginPath(); ctx.arc(x, y, rr, 0, Math.PI * 2); ctx.fill();
    }
    // vidro levemente azulado quando quase fechada
    if (c > 0.55) {
        ctx.fillStyle = 'rgba(40,80,100,' + ((c - 0.55) * 0.5).toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    }
}

// ---------- íris de desenho animado (bolinha com zoom) ----------
// O zoom usa UMA foto da tela tirada no começo (não copia a tela a cada quadro: assim não trava no celular).
function transIris() {
    const D = TRANS_TEMPO.iris, t = trans.t;
    const meio = { x: W / 2, y: H / 2, r: Math.min(W, H) * 0.2 };
    const fechando = t < D.fecha + D.segura / 2;
    const f = (fechando ? (trans.foco && trans.foco()) : (trans.focoNovo && trans.focoNovo())) || meio;
    let px = f.x, py = f.y, raio;
    if (fechando) {
        const temZoom = trans.zoomFoto && t < D.fecha;
        const u = transSuave(Math.min(1, t / D.fecha));                 // zoom contínuo e suave do começo ao fim
        const z = temZoom ? 1 + (IRIS_ZOOM - 1) * u : 1;
        if (temZoom) { px = f.x + (W / 2 - f.x) * u; py = f.y + (H * 0.45 - f.y) * u; }   // a ilha desliza para o meio
        const rMax = Math.hypot(Math.max(px, W - px), Math.max(py, H - py)) + 4;
        const k = Math.min(1, t / D.fecha);
        raio = rMax * (1 - k * k * (1.6 - 0.6 * k));   // começa devagar e acelera até fechar, sem parar
        if (temZoom) {                                                  // foto ampliada em volta da ilha
            ctx.fillStyle = '#0d0905'; ctx.fillRect(0, 0, W, H);
            ctx.save();
            ctx.translate(px, py); ctx.scale(z, z); ctx.translate(-f.x, -f.y);
            ctx.drawImage(trans.zoomFoto, 0, 0, W, H);
            ctx.restore();
        }
    } else {                                                            // abrindo: só a bolinha, sem zoom
        const k = Math.min(1, Math.max(0, (t - D.fecha - D.segura) / D.abre));
        const rMax = Math.hypot(Math.max(px, W - px), Math.max(py, H - py)) + 4;
        raio = rMax * (1 - Math.pow(1 - k, 2.4));
    }
    // o preto em volta da bolinha
    ctx.fillStyle = '#0d0905';
    ctx.beginPath(); ctx.rect(0, 0, W, H);
    if (raio > 0.5) ctx.arc(px, py, raio, 0, Math.PI * 2, true);
    ctx.fill('evenodd');
    if (raio > 2) {                                   // contorno de tinta, bem desenho antigo
        ctx.strokeStyle = 'rgba(0,0,0,0.9)'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(px, py, raio, 0, Math.PI * 2); ctx.stroke();
    }
}

// ---------- pré-aquecimento das imagens ----------
// O celular só "abre" (decodifica) uma imagem na 1ª vez que ela é desenhada, e isso engasga.
// Aqui, logo que o jogo abre, cada imagem das outras telas é desenhada uma vez num canvas
// minúsculo e escondido (umas poucas por quadro), para a troca de tela já encontrar tudo pronto.
const TRANS_IMAGENS = [
    () => tavImgs, () => tavCatImgs, () => rumImgs, () => mapaImgs,
    () => [seaBase, seaPecas, deckImg, barrelImg, logoImg, scrollImg, heartFullImg, heartEmptyImg, coinImg, goldCoinImg],
    () => capQ, () => canhaoQ, () => bauQ, () => fxImgs, () => CONVES_IMG, () => conqImgs, () => icons, () => iconesFim,
    () => MAR_CAMADAS.map(c => c.im)
];
let transAquecidas = new Set(), transAqCanvas = null, transAqFim = false;
function transPreaquece() {
    if (transAqFim) return;
    if (!transAqCanvas) { transAqCanvas = document.createElement('canvas'); transAqCanvas.width = transAqCanvas.height = 2; }
    const c2 = transAqCanvas.getContext('2d');
    let feitas = 0, faltam = false;
    for (const pega of TRANS_IMAGENS) {
        let lista; try { lista = pega(); } catch (e) { continue; }   // (se alguma lista não existir, pula)
        if (!lista) continue;
        for (const im of Object.values(lista)) {
            if (!(im instanceof HTMLImageElement) || transAquecidas.has(im)) continue;
            if (!im.complete) { faltam = true; continue; }              // ainda baixando: tenta no próximo quadro
            transAquecidas.add(im);
            if (im.naturalWidth > 0) { try { if (im.decode) im.decode().catch(() => { }); c2.drawImage(im, 0, 0, 2, 2); } catch (e) { } }
            if (++feitas >= 2) return;                                   // poucas por quadro (não engasga o menu)
        }
    }
    if (!faltam) transAqFim = true;
}
