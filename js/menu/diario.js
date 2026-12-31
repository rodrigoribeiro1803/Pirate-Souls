// ======================================================
//  DIÁRIO DO JASPER, MAPA DOS DEUSES E O VIAJANTE NO MAPA (2ª edição do Capítulo 1, 16-12)
//  - Diário do Jasper (estado 'diario', abre pela estante das Conquistas): capa com a rota das 10 ilhas,
//    uma página dupla por ilha (foto colada da chegada, estrelas, anotação do Jasper em tinta azul,
//    o fragmento achado, o diário de bordo e o bilhete vermelho do Viajante) e, depois do Kraken,
//    a página do Mapa dos Deuses. Ilha ainda não vencida = página em branco.
//  - Viajante: uma silhueta de chapéu num rochedo perto da ilha da vez; tocar e ele some na névoa
//    (uma vez por ilha; dá o selo Sombra na Névoa).
//  Usa: livroGeom/livroLinhas/FONTE_LIVRO (conquistas.js), histDisco/histGravura/HIST_ILHAS/histSombra (historia.js),
//       ILHAS/ilhaVencida/ilhaEstrelas/ilhasTx (ilhas.js), folhaFoto/folhaVira (folha.js).
//  (carregue DEPOIS do conquistas.js)
// ======================================================

// anotações do Jasper na margem (tinta azul), uma por ilha
const DIARIO_NOTAS = {
    sereia: "Lembrete: comprar mais cera de ouvido.",
    fantasma: "Ele tirou o chapéu. Eu também. Gente educada se reconhece.",
    tartaruga: "Mil anos de idade e ainda dá conselho que ninguém pediu.",
    tubarao: "Contei os dentes. Parei no cem. Tinha mais.",
    caranguejo: "A adaga é bonita demais para ser de um pirata qualquer.",
    enguia: "Meu cabelo ficou em pé por dois dias.",
    musico: "Duas vezes? Como assim, duas vezes?",
    baleia: "Ela me olhou como quem já me conhecia. Todo mundo anda fazendo isso.",
    bruxa: "O boneco tinha o meu nariz. Achei exagerado.",
    kraken: "Cinco tentáculos aqui em cima. Prefiro não saber quantos ficaram lá embaixo.",
};
const DIARIO_MAPA_TEXTO = "Encaixei a última peça e o disco girou sozinho na minha mão. As gravuras se acenderam uma a uma, como ilhas num mapa que nenhum cartógrafo desenhou. No centro, o tridente apontou para um mar que não existe em carta nenhuma: o Oceano dos Deuses. Amanhã eu zarpo.";
const DIARIO_MAPA_NOTA = "Agora começa de verdade.";

// ---------- páginas ----------
let diarioPag = 0, diarioVira = null, diarioUlt = 0, diarioArrasto = null;
const DIARIO_VIRA_T = 0.75;
const diarioFotos = {};
function diarioPaginas() {   // páginas duplas por capítulo: capa (rota), 10 ilhas; no Cap. 1, depois do Kraken, o Mapa dos Deuses
    const p = [{ tipo: 'capa', cap: 0 }];
    for (let k = 0; k < ILHAS_CAP1.length; k++) p.push({ tipo: 'ilha', cap: 0, k: k });
    if (ilhaVencidaCap1(ILHAS_CAP1.length - 1)) p.push({ tipo: 'mapa', cap: 0 });
    if (typeof CAPITULOS !== 'undefined') for (let c = 1; c < CAPITULOS.length; c++) {
        if (typeof salaCapAberto === 'function' && !salaCapAberto(c)) continue;
        p.push({ tipo: 'capa', cap: c });
        for (let k = 0; k < CAPITULOS[c].ilhas.length; k++) p.push({ tipo: 'ilha', cap: c, k: k });
    }
    return p;
}
function diarioIlhas(cap) { return typeof CAPITULOS !== 'undefined' && CAPITULOS[cap] ? CAPITULOS[cap].ilhas : ILHAS_CAP1; }
function diarioVenc(cap, k) { const l = diarioIlhas(cap); return !!l[k] && ilhasVencidas().includes(l[k].chefe); }
function diarioAbre() {
    diarioVira = null; diarioUlt = 0;
    if (typeof salaCapAberto !== 'function' || salaCapAberto(1)) { pedraImg('pedra-egito'); pedraImg('pedra-egito-areia'); }
    const v = ILHAS_CAP1.reduce((n, il, k) => n + (ilhaVencidaCap1(k) ? 1 : 0), 0);
    diarioAdianta(0);
    diarioAdianta(diarioPaginas().findIndex(P => P.cap === 1));   // e as primeiras do Capítulo 2: a fichinha II pula direto para lá
    diarioPag = 0;   // sempre abre na capa (a rota mostra o que já foi escrito)
}
function diarioAdianta(i) {     // as fotos das próximas páginas já escritas vêm vindo antes de virar
    if (i < 0) return;
    diarioPaginas().slice(i, i + 5).forEach(P => { if (P.tipo === 'ilha' && diarioVenc(P.cap, P.k)) { const c = diarioIlhas(P.cap)[P.k].chefe; diarioFoto(c); const im = diarioFotos['assets/images/historia/diario-' + c + '.jpg']; if (im.decode && !im.pedida) { im.pedida = true; im.decode().catch(() => { }); } } });
}
function diarioFoto(chefe) {   // a arte do diário daquela ilha (historia/diario-<chefe>.jpg); sem ela, a arte de chegada
    for (const src of ['assets/images/historia/diario-' + chefe + '.jpg', 'assets/images/ilhas/chegada-' + chefe + '.jpg']) {
        if (!diarioFotos[src]) { const im = new Image(); im.src = src; diarioFotos[src] = im; }
        if (ilhasOk(diarioFotos[src])) return diarioFotos[src];
        const im = diarioFotos[src];
        if (!histFalhou(im)) return null;   // ainda chegando: não pede a de reserva junto
        if (!im.falhou) im.falhou = performance.now();
        else if (performance.now() - im.falhou > 3000) { const n = new Image(); n.src = src; n.addEventListener('load', () => { diarioFotos[src] = n; }); im.falhou = performance.now(); }   // a internet falhou: tenta de novo a cada 3 s
    }
    return null;
}

// papel do caderno: pautado em azul, margem vermelha na página da direita
function diarioPapel(R, G, margem) {
    const g = ctx.createRadialGradient(R.x + R.w / 2, R.y + R.h / 2, R.w * 0.2, R.x + R.w / 2, R.y + R.h / 2, R.h * 0.75);
    g.addColorStop(0, '#FAF0D4'); g.addColorStop(1, '#E2C996');
    ctx.fillStyle = g; ctx.fillRect(R.x, R.y, R.w, R.h);
    ctx.save();
    ctx.strokeStyle = 'rgba(70,110,160,0.18)'; ctx.lineWidth = 1;
    for (let yy = R.y + 30; yy < R.y + R.h - 8; yy += 17) { ctx.beginPath(); ctx.moveTo(R.x + 4, yy); ctx.lineTo(R.x + R.w - 4, yy); ctx.stroke(); }
    if (margem) { ctx.strokeStyle = 'rgba(180,50,40,0.25)'; ctx.beginPath(); ctx.moveTo(R.x + 16, R.y + 4); ctx.lineTo(R.x + 16, R.y + R.h - 4); ctx.stroke(); }
    // manchinhas de uso
    ctx.fillStyle = 'rgba(120,80,30,0.06)';
    ctx.beginPath(); ctx.arc(R.x + R.w * 0.8, R.y + R.h * 0.12, R.w * 0.12, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    histSombra(R, G);
}
// texto que diminui até caber numa caixa; devolve a altura usada
function diarioTexto(texto, x, y, w, hMax, fs0, cor, estilo, alinha) {
    let fs = fs0, linhas, lh;
    for (let k = 0; k < 14; k++) {
        ctx.font = (estilo || '') + fs + 'px ' + FONTE_LIVRO;
        linhas = livroLinhas(texto, w); lh = fs * 1.22;
        if (linhas.length * lh <= hMax) break;
        fs *= 0.93;
    }
    ctx.save();
    ctx.font = (estilo || '') + fs + 'px ' + FONTE_LIVRO;
    ctx.fillStyle = cor; ctx.textBaseline = 'top'; ctx.textAlign = alinha || 'left';
    const ax = alinha === 'center' ? x + w / 2 : x;
    linhas.forEach((l, n) => ctx.fillText(l, ax, y + n * lh));
    ctx.restore();
    return linhas.length * lh;
}
function diarioTitulo(txt, x, y, maxW, tam, cor) {
    let t = tam; ctx.font = t + 'px ' + FONTE_TXT;
    const w = ctx.measureText(typeof tr === 'function' ? tr(txt) : txt).width;
    if (w > maxW) t *= maxW / w;
    uiTxt(txt, x, y, t, cor || '#5a2f12', '#FAF0D4', FONTE_TXT, 2);
}
// bilhete do Viajante preso com alfinete (tinta vermelha)
function diarioBilhete(texto, x, y, w, h, gira) {
    ctx.save();
    ctx.translate(x + w / 2, y + h / 2); ctx.rotate(gira || 0.03);
    ctx.fillStyle = 'rgba(40,20,8,0.25)'; ctx.fillRect(-w / 2 + 3, -h / 2 + 4, w, h);
    ctx.fillStyle = '#F3E3BC'; ctx.strokeStyle = 'rgba(90,55,20,0.6)'; ctx.lineWidth = 1;
    ctx.beginPath();   // borda de baixo rasgada
    ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(w / 2, -h / 2); ctx.lineTo(w / 2, h / 2);
    for (let n = 1; n <= 10; n++) ctx.lineTo(w / 2 - n * w / 10, h / 2 - (n % 2 ? 4 : 0));
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.translate(-w / 2, -h / 2);
    const usado = diarioTexto(texto, 10, 10, w - 20, h - 32, 13, '#9a1e12', 'italic ', 'left');
    ctx.font = 'italic 13px ' + FONTE_LIVRO; ctx.fillStyle = '#9a1e12'; ctx.textAlign = 'right'; ctx.textBaseline = 'top';
    ctx.fillText(typeof tr === 'function' ? tr('— V.') : '— V.', w - 10, Math.min(h - 20, 14 + usado));
    // alfinete
    ctx.fillStyle = '#B8241A'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(w / 2, 2, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
}
// fita adesiva segurando a foto
function diarioFita(x, y, a) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    ctx.fillStyle = 'rgba(232,214,160,0.75)'; ctx.fillRect(-16, -6, 32, 12);
    ctx.strokeStyle = 'rgba(150,120,60,0.35)'; ctx.lineWidth = 1; ctx.strokeRect(-16, -6, 32, 12);
    ctx.restore();
}

// ---------- a pedra do sol (capa do Capítulo 2) ----------
// Como o disco do Cap. 1 mostra os chefes do Cap. 2, a pedra mostra os do Cap. 3: cada chefe vencido escorre a areia
// de um quadro (na ordem das ilhas); o último descobre também o sol. Duas artes iguais: a pedra limpa e a coberta de areia.
const PEDRA_COL = [[0.056, 0.481], [0.512, 0.942]], PEDRA_LIN = [[0.2135, 0.3545], [0.3675, 0.5095], [0.5220, 0.6625], [0.6765, 0.8165], [0.8300, 0.9715]];
const PEDRA_SOL = [0.056, 0.022, 0.942, 0.2125], PEDRA_T = 1.5, PEDRA_ESPERA = 0.45;
const pedraImgs = {};
let pedraVistos = +(localStorage.getItem('pirateDiarioPedra') || 0), pedraT = 0, pedraUlt = 0;
function pedraImg(n) {
    if (!pedraImgs[n]) { pedraImgs[n] = new Image(); pedraImgs[n].src = 'assets/images/historia/' + n + '.png'; }
    return ilhasOk(pedraImgs[n]) ? pedraImgs[n] : null;
}
function pedraDesenha(cx, y, lw, lh) {   // cabe em lw x lh, centrada em cx, com o topo em y
    const limpa = pedraImg('pedra-egito'), areia = pedraImg('pedra-egito-areia');
    if (!limpa || !areia) return;
    const pr = limpa.naturalWidth / limpa.naturalHeight, h = Math.min(lh, lw / pr), w = h * pr, x = cx - w / 2;
    y += (lh - h) / 2;
    let n = 0; while (n < 10 && diarioVenc(1, n)) n++;
    if (pedraVistos > n) pedraVistos = n;   // progresso recomeçado
    const dt = Math.min(0.05, Math.max(0, clock - pedraUlt)); pedraUlt = clock;
    if (pedraVistos < n && !diarioVira) {   // a areia escorre só com a página parada
        pedraT += dt;
        if (pedraT >= PEDRA_ESPERA + PEDRA_T) { pedraT = 0; pedraVistos = n; try { localStorage.setItem('pirateDiarioPedra', n); } catch (e) { } }
    } else pedraT = 0;
    const f = Math.max(0, Math.min(1, (pedraT - PEDRA_ESPERA) / PEDRA_T)), desce = f * f * (3 - 2 * f);
    ctx.save();
    ctx.shadowColor = 'rgba(40,20,8,0.45)'; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3;
    ctx.drawImage(areia, x, y, w, h);
    ctx.restore();
    const quadro = (q, tudo) => {
        const qx = x + q[0] * w, qy = y + q[1] * h, qw = (q[2] - q[0]) * w, qh = (q[3] - q[1]) * h, m = qy + qh * (tudo ? 1.02 : desce);
        ctx.save(); ctx.beginPath(); ctx.moveTo(qx, qy); ctx.lineTo(qx + qw, qy);
        for (let i = 10; i >= 0; i--) ctx.lineTo(qx + qw * i / 10, Math.min(qy + qh, m + (tudo ? qh : Math.sin(i * 1.3 + clock * 3) * qh * 0.045 * Math.sin(f * Math.PI))));   // beira ondulada da areia
        ctx.closePath(); ctx.clip();
        ctx.drawImage(limpa, x, y, w, h);
        ctx.restore();
        if (!tudo && f > 0 && f < 1) {   // grãos caindo da beira
            ctx.save(); ctx.fillStyle = '#e6bd6c';
            for (let i = 0; i < 16; i++) {
                const c = (clock * 1.6 + i * 0.377) % 1, g = Math.max(0.8, w * 0.007);
                ctx.globalAlpha = (1 - c) * 0.9; ctx.fillRect(qx + qw * ((i * 0.618) % 1), Math.min(y + h, m + c * qh * 0.7), g, g);
            }
            ctx.restore();
        }
    };
    for (let k = 0; k < n; k++) quadro([PEDRA_COL[k % 2][0], PEDRA_LIN[k >> 1][0], PEDRA_COL[k % 2][1], PEDRA_LIN[k >> 1][1] + 0.012], k < pedraVistos);
    if (n >= 10) quadro(PEDRA_SOL, pedraVistos >= 10);
}

// no cartão da vitória: só o quadro desta ilha, com a areia escorrendo (t = segundos desde que ele entra; h = altura do quadro)
function pedraPeca(cx, cy, h, k, t) {
    const limpa = pedraImg('pedra-egito'), areia = pedraImg('pedra-egito-areia'); if (!limpa || !areia || t < -0.3) return;
    const [a, b] = PEDRA_COL[k % 2], [c, d] = PEDRA_LIN[k >> 1], iw = limpa.naturalWidth, ih = limpa.naturalHeight, m = 0.008;
    const sx = (a - m) * iw, sy = (c - m * 0.6) * ih, sw = (b - a + m * 2) * iw, sh = (d - c + m * 1.2) * ih, w = h * sw / sh, x = cx - w / 2, y = cy - h / 2;
    const f = Math.max(0, Math.min(1, (t - 0.2) / 1.1)), desce = f * f * (3 - 2 * f), z = t < 0 ? 0.92 + 0.08 * (t + 0.3) / 0.3 : 1;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-cx, -cy); if (t < 0) ctx.globalAlpha *= (t + 0.3) / 0.3;
    ctx.save(); ctx.shadowColor = 'rgba(40,20,8,0.5)'; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; ctx.fillStyle = '#c79a5a'; rrect(x, y, w, h, 5); ctx.fill(); ctx.restore();
    rrect(x, y, w, h, 5); ctx.clip();
    ctx.drawImage(areia, sx, sy, sw, sh, x, y, w, h);
    if (f > 0) {
        const lim = y + h * desce * 1.05;
        ctx.save(); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y);
        for (let i = 10; i >= 0; i--) ctx.lineTo(x + w * i / 10, f >= 1 ? y + h : lim + Math.sin(i * 1.3 + clock * 3) * h * 0.04 * Math.sin(f * Math.PI));
        ctx.closePath(); ctx.clip(); ctx.drawImage(limpa, sx, sy, sw, sh, x, y, w, h); ctx.restore();
        if (f < 1) { ctx.fillStyle = '#e6bd6c'; for (let i = 0; i < 16; i++) { const q = (clock * 1.6 + i * 0.377) % 1; ctx.globalAlpha = (1 - q) * 0.9; ctx.fillRect(x + w * ((i * 0.618) % 1), lim + q * h * 0.5, 1.4, 1.4); } }
    }
    ctx.restore();
}

// ---------- página da esquerda ----------
function diarioPagEsq(i, G) {
    const P = diarioPaginas()[i], R = G.esq;
    diarioPapel(R, G, false);
    if (!P) return;
    const cx = R.x + R.w / 2;
    if (P.tipo === 'capa' && P.cap > 0) {   // abertura de um capítulo novo
        diarioTitulo('Capítulo ' + (P.cap + 1), cx, R.y + R.h * 0.1, R.w * 0.86, Math.min(R.w * 0.1, 20));
        diarioTitulo(CAPITULOS[P.cap].titulo, cx, R.y + R.h * 0.18, R.w * 0.86, Math.min(R.w * 0.12, 24));
        if (P.cap === 1) pedraDesenha(cx, R.y + R.h * 0.245, R.w * 0.86, R.h * 0.72);
        return;
    }
    if (P.tipo === 'capa') {
        diarioTitulo('Diário de Bordo', cx, R.y + R.h * 0.1, R.w * 0.86, Math.min(R.w * 0.13, 26));
        const h = diarioTexto('Propriedade de Jasper. Se encontrar este diário, devolva.', R.x + R.w * 0.1, R.y + R.h * 0.17, R.w * 0.8, R.h * 0.2, 14, '#1f3a6a', 'italic ', 'center');
        diarioTexto('Recompensa: um aperto de mão.', R.x + R.w * 0.1, R.y + R.h * 0.19 + h, R.w * 0.8, R.h * 0.12, 13, '#1f3a6a', 'italic ', 'center');
        const r = Math.min(R.w * 0.36, R.h * 0.2);
        histDisco(cx, R.y + R.h * 0.62, r, histTemPeca, -1);
        return;
    }
    if (P.tipo === 'mapa') {
        diarioTitulo('O Mapa dos Deuses', cx, R.y + R.h * 0.08, R.w * 0.86, Math.min(R.w * 0.12, 22));
        mapaDeusesDesenha(R.x + 8, R.y + R.h * 0.15, R.w - 16, R.h * 0.78, 0.5);
        return;
    }
    const k = P.k, chefe = diarioIlhas(P.cap)[k].chefe, venc = diarioVenc(P.cap, k), Hd = HIST_ILHAS[chefe] || {};
    // foto colada (arte de chegada da ilha)
    const fw = R.w * 0.82, fh = Math.min(R.h * 0.34, fw * 1.05), fy = R.y + R.h * 0.05;
    ctx.save(); ctx.translate(cx, fy + fh / 2); ctx.rotate(k % 2 ? 0.04 : -0.035);
    if (venc) {
        ctx.fillStyle = 'rgba(40,20,8,0.3)'; ctx.fillRect(-fw / 2 + 3, -fh / 2 + 4, fw, fh);
        ctx.fillStyle = '#FBF6EA'; ctx.fillRect(-fw / 2, -fh / 2, fw, fh);
        const im = diarioFoto(chefe), b = 6;
        const chega = im ? (im.chegou || (im.chegou = clock)) : clock, claro = im ? Math.min(1, (clock - chega) / 0.35) : 0;
        if (claro < 1) {   // foto ainda chegando: papel de foto se revelando, nunca um quadro branco
            const g = ctx.createLinearGradient(-fw / 2, -fh / 2, fw / 2, fh / 2), q = (clock * 0.7) % 1.6 - 0.3;
            g.addColorStop(0, '#8d7350'); g.addColorStop(Math.max(0.01, Math.min(0.99, q)), '#b0946a'); g.addColorStop(1, '#7c6344');
            ctx.fillStyle = g; ctx.fillRect(-fw / 2 + b, -fh / 2 + b, fw - b * 2, fh - b * 2);
        }
        if (im) {
            const sc = Math.max((fw - b * 2) / im.naturalWidth, (fh - b * 2) / im.naturalHeight), sw = (fw - b * 2) / sc, sh = (fh - b * 2) / sc;
            ctx.globalAlpha = claro; desenhaFiltrada(im, 'sepia(0.35) saturate(0.85)', -fw / 2 + b, -fh / 2 + b, fw - b * 2, fh - b * 2);
            ctx.globalAlpha = 1; void sw; void sh;
        }
        diarioFita(-fw / 2 + 8, -fh / 2 + 4, -0.6); diarioFita(fw / 2 - 8, fh / 2 - 4, -0.6);
    } else {
        ctx.strokeStyle = 'rgba(90,55,20,0.45)'; ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
        ctx.strokeRect(-fw / 2, -fh / 2, fw, fh); ctx.setLineDash([]);
        uiTxt('?', 0, 4, fh * 0.35, 'rgba(90,55,20,0.55)', '#FAF0D4', FONTE_NUM, 2);
    }
    ctx.restore();
    let y = fy + fh + 22;
    diarioTitulo(venc ? Hd.lugar : '???', cx, y, R.w * 0.88, Math.min(R.w * 0.1, 19));
    y += 22;
    if (venc) estrelasFila(cx, y, 8, ilhasEstrelas()[chefe] || 0);
    y += 18;
    // anotação do Jasper (tinta azul) com uma setinha apontando para a foto
    if (venc && DIARIO_NOTAS[chefe]) {
        ctx.save(); ctx.strokeStyle = '#1f3a6a'; ctx.lineWidth = 1.5; ctx.lineCap = 'round';
        const ax = R.x + R.w * 0.12, ay = y + 8;
        ctx.beginPath(); ctx.moveTo(ax, ay + 10); ctx.quadraticCurveTo(ax - 6, ay - 10, ax + 4, ay - 22); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(ax - 2, ay - 15); ctx.lineTo(ax + 4, ay - 22); ctx.lineTo(ax + 8, ay - 15); ctx.stroke();
        ctx.restore();
        diarioTexto(DIARIO_NOTAS[chefe], R.x + R.w * 0.2, y, R.w * 0.74, R.h * 0.2, 14, '#1f3a6a', 'italic ', 'left');
    }
    // o fragmento achado, desenhado a lápis (só o Cap. 1 tem fragmentos)
    if (P.cap > 0) return;
    const gy = R.y + R.h * 0.84, gr = Math.min(R.w * 0.18, 34);
    ctx.save(); ctx.strokeStyle = 'rgba(90,55,20,0.5)'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.arc(cx, gy, gr, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    if (venc) histGravura(k, cx, gy, gr * 0.6, 'rgba(70,34,8,0.85)');
    else uiTxt('?', cx, gy + 2, gr, 'rgba(90,55,20,0.45)', '#FAF0D4', FONTE_NUM, 2);
}

// ---------- página da direita ----------
function diarioPagDir(i, G) {
    const P = diarioPaginas()[i], R = G.dir;
    diarioPapel(R, G, true);
    if (!P) return;
    const tx = R.x + 22, tw = R.w - 30;
    if (P.tipo === 'capa') {   // o lema e a rota das 10 ilhas do capítulo
        const IL = diarioIlhas(P.cap);
        diarioTexto('Grandes tesouros exigem grandes sacrifícios!', tx, R.y + R.h * 0.05, tw, R.h * 0.12, 15, '#1f3a6a', 'italic ', 'center');
        diarioTitulo('Rota', R.x + R.w / 2 + 4, R.y + R.h * 0.22, tw, 20);
        const y0 = R.y + R.h * 0.28, lh = Math.min(R.h * 0.066, 30);
        for (let k = 0; k < IL.length; k++) {
            const y = y0 + k * lh, venc = diarioVenc(P.cap, k), aberta = ILHAS_TESTE || k === 0 || diarioVenc(P.cap, k - 1);
            const nome = aberta ? (HIST_ILHAS[IL[k].chefe] || {}).lugar || '' : '???';
            uiTxt(String(k + 1), tx + 6, y + lh / 2, 12, venc ? '#7a1c14' : 'rgba(90,55,20,0.6)', '#FAF0D4', FONTE_NUM, 2);
            ctx.save(); let fs = 12.5; ctx.font = fs + 'px ' + FONTE_LIVRO;
            const nt = typeof tr === 'function' ? tr(nome) : nome, mw = tw - 46, w0 = ctx.measureText(nt).width;
            if (w0 > mw) { fs *= mw / w0; ctx.font = fs + 'px ' + FONTE_LIVRO; }
            ctx.fillStyle = venc ? '#3a2410' : 'rgba(90,55,20,0.55)'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
            ctx.fillText(nt, tx + 16, y + lh / 2 + 1);
            ctx.restore();
            if (venc) {   // risquinho de "feito"
                ctx.save(); ctx.strokeStyle = '#1f3a6a'; ctx.lineWidth = 2; ctx.lineCap = 'round';
                const vx = R.x + R.w - 18, vy = y + lh / 2;
                ctx.beginPath(); ctx.moveTo(vx - 7, vy); ctx.lineTo(vx - 2, vy + 5); ctx.lineTo(vx + 7, vy - 7); ctx.stroke(); ctx.restore();
            }
        }
        return;
    }
    if (P.tipo === 'mapa') {
        const h = diarioTexto('Diário de bordo. ' + DIARIO_MAPA_TEXTO, tx, R.y + 14, tw, R.h * 0.62, 14, '#2a1a10', '', 'left');
        diarioBilhete(DIARIO_MAPA_NOTA, R.x + R.w * 0.12, R.y + Math.max(R.h * 0.68, 26 + h), R.w * 0.76, R.h * 0.16, -0.04);
        return;
    }
    const k = P.k, chefe = diarioIlhas(P.cap)[k].chefe, venc = diarioVenc(P.cap, k), Hd = HIST_ILHAS[chefe] || {};
    if (!venc) {
        diarioTexto('Esta página ainda está em branco.', tx, R.y + R.h * 0.42, tw, R.h * 0.2, 15, 'rgba(90,55,20,0.6)', 'italic ', 'center');
        return;
    }
    diarioTexto(Hd.depois || '', tx, R.y + 14, tw, R.h * 0.68, 14, '#2a1a10', '', 'left');
    if (Hd.nota) diarioBilhete(Hd.nota, R.x + R.w * 0.1, R.y + R.h * 0.73, R.w * 0.8, R.h * 0.22, k % 2 ? 0.035 : -0.03);
}

// ---------- livro na tela ----------
function diarioDesenha() {
    const agora = performance.now() / 1000;
    const dt = Math.min(0.05, diarioUlt ? agora - diarioUlt : 0); diarioUlt = agora;
    ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fillRect(0, 0, W, H); botoesZera();
    janelaAbre('diario', W / 2, H / 2);
    const G = livroGeom(), B = G.B, pags = diarioPaginas();
    diarioPag = Math.min(diarioPag, pags.length - 1);
    // capa de couro escuro, com costura
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; rrect(B.x + 4, B.y + 8, B.w, B.h, 14); ctx.fill();
    const g = ctx.createLinearGradient(0, B.y, 0, B.y + B.h);
    g.addColorStop(0, '#5a4028'); g.addColorStop(1, '#2c2016');
    ctx.fillStyle = g; ctx.strokeStyle = '#1a100a'; ctx.lineWidth = 4;
    rrect(B.x, B.y, B.w, B.h, 14); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(232,201,138,0.55)'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
    rrect(B.x + 4, B.y + 4, B.w - 8, B.h - 8, 11); ctx.stroke(); ctx.setLineDash([]);
    ctx.restore();
    if (diarioVira) {
        diarioVira.t += dt;
        const u = Math.min(1, diarioVira.t / DIARIO_VIRA_T), e = u * u * (3 - 2 * u);
        const { de, para } = diarioVira, frente = para > de;
        const A = frente ? de : para, Z = frente ? para : de;
        if (!diarioVira.fotos) diarioVira.fotos = [folhaFoto(0, G.dir, () => diarioPagDir(A, G)), folhaFoto(1, G.esq, () => diarioPagEsq(Z, G))];
        diarioPagEsq(A, G); diarioPagDir(Z, G);
        folhaVira(G.dir, frente ? e : 1 - e, diarioVira.fotos[0], diarioVira.fotos[1]);
        if (u >= 1) { diarioPag = para; diarioVira = null; }
    } else { diarioPagEsq(diarioPag, G); diarioPagDir(diarioPag, G); }
    if (!diarioVira) { ctx.fillStyle = 'rgba(20,10,4,0.6)'; ctx.fillRect(G.gx - 1.5, G.S.y, 3, G.S.h); }
    // fitinha marcadora vermelha saindo de baixo
    ctx.fillStyle = '#9a1e12'; ctx.beginPath(); ctx.moveTo(G.gx + 18, B.y + B.h - 4); ctx.lineTo(G.gx + 30, B.y + B.h - 4); ctx.lineTo(G.gx + 30, B.y + B.h + 22); ctx.lineTo(G.gx + 24, B.y + B.h + 16); ctx.lineTo(G.gx + 18, B.y + B.h + 22); ctx.closePath(); ctx.fill();
    const alvo = diarioVira ? diarioVira.para : diarioPag, Pa = pags[alvo] || pags[0];
    const doCap = pags.filter(q => q.cap === Pa.cap);
    if (typeof livroCapChipsDesenha === 'function') livroCapChipsDesenha(G, Pa.cap);
    for (const [b, dir, ativo] of [[G.prev, -1, alvo > 0], [G.next, 1, alvo < pags.length - 1]]) {
        ctx.save(); if (!ativo) ctx.globalAlpha = 0.35;
        uiRedondo(b.x, b.y, b.r);
        ctx.fillStyle = '#F6EBC8'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(b.x + dir * 9, b.y); ctx.lineTo(b.x - dir * 6, b.y - 9); ctx.lineTo(b.x - dir * 6, b.y + 9); ctx.closePath();
        ctx.stroke(); ctx.fill();
        ctx.restore();
    }
    uiTxt((doCap.indexOf(Pa) + 1) + ' / ' + doCap.length, W / 2, G.prev.y + 1, 18, '#F6EBC8', '#2a1a10', FONTE_NUM, 4);
    uiBotaoFechar(G.close.x, G.close.y, G.close.r);
    janelaFim();
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
function diarioVirar(dir) {
    if (diarioVira) return;
    const para = diarioPag + dir;
    if (para < 0 || para >= diarioPaginas().length) return;
    diarioAdianta(para);
    diarioVira = { de: diarioPag, para: para, t: 0 };
    sfx('folha');
}
function diarioTap(x, y) {
    const G = livroGeom(), B = G.B;
    if (Math.hypot(x - G.close.x, y - G.close.y) < G.close.r + 12) { trocaTela('conquistas', 'fade'); sfx('toque'); return; }
    if (Math.hypot(x - G.prev.x, y - G.prev.y) < G.prev.r + 12) { diarioVirar(-1); return; }
    if (Math.hypot(x - G.next.x, y - G.next.y) < G.next.r + 12) { diarioVirar(1); return; }
    if (typeof livroCapTap === 'function' && livroCapTap(G, x, y, c => { const i = diarioPaginas().findIndex(q => q.cap === c); if (i >= 0 && i !== diarioPag && !diarioVira) { diarioAdianta(i); diarioVira = { de: diarioPag, para: i, t: 0 }; sfx('folha'); } })) return;
    if (x < B.x || x > B.x + B.w || y < B.y - 30 || y > B.y + B.h + 70) { trocaTela('conquistas', 'fade'); sfx('toque'); }
}
window.addEventListener('pointerdown', e => { if (typeof state !== 'undefined' && state === 'diario') diarioArrasto = { x: e.clientX, y: e.clientY }; });
window.addEventListener('pointerup', e => {
    if (typeof state === 'undefined' || state !== 'diario' || !diarioArrasto) return;
    const dx = e.clientX - diarioArrasto.x, dy = e.clientY - diarioArrasto.y;
    diarioArrasto = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) diarioVirar(dx < 0 ? 1 : -1);
});

// ======================================================
//  MAPA DOS DEUSES (desenhado no código)
//  Nove ilhas em volta e o Oceano dos Deuses no meio; cada ilha leva a gravura do fragmento que aponta para ela.
// ======================================================
const MAPA_DEUSES_POS = [   // posição de cada ilha (0..1) na ordem dos fragmentos; a última fica no centro
    [0.18, 0.84], [0.12, 0.6], [0.2, 0.34], [0.38, 0.14], [0.64, 0.12], [0.84, 0.3], [0.88, 0.58], [0.78, 0.84], [0.5, 0.9], [0.5, 0.5]];
function mapaDeusesIlha(x, y, r, sem) {   // ilhota de tinta com contorno tremido
    ctx.beginPath();
    for (let n = 0; n <= 14; n++) { const a = n / 14 * Math.PI * 2, rr = r * (0.88 + 0.12 * Math.sin(n * 2.7 + sem * 1.3)); n ? ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr * 0.72) : ctx.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr * 0.72); }
    ctx.closePath();
    ctx.fillStyle = '#C9A866'; ctx.fill();
    ctx.strokeStyle = 'rgba(70,40,14,0.8)'; ctx.lineWidth = 1.5; ctx.stroke();
}
const mapaDeusesImg = new Image(); mapaDeusesImg.src = 'assets/images/historia/mapa-deuses.jpg';
function mapaDeusesDesenha(x, y, w, h, brilho) {
    if (ilhasOk(mapaDeusesImg)) {   // arte do mapa (inteira, cabe no espaço; o pergaminho tem bordas queimadas)
        const im = mapaDeusesImg, sc = Math.min(w / im.naturalWidth, h / im.naturalHeight);
        const iw = im.naturalWidth * sc, ih = im.naturalHeight * sc, ix = x + (w - iw) / 2, iy = y + (h - ih) / 2;
        ctx.save();
        ctx.fillStyle = 'rgba(20,10,4,0.3)'; ctx.fillRect(ix + 3, iy + 5, iw, ih);
        ctx.drawImage(im, ix, iy, iw, ih);
        // o Oceano dos Deuses pulsa em dourado
        const cx = ix + iw * 0.5, cy = iy + ih * 0.47, r = iw * 0.3, f = 0.5 + 0.5 * Math.sin(clock * 2);
        const g = ctx.createRadialGradient(cx, cy, r * 0.2, cx, cy, r);
        g.addColorStop(0, 'rgba(255,220,120,' + (0.18 + 0.17 * f * (brilho || 0)) + ')'); g.addColorStop(1, 'rgba(255,220,120,0)');
        ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        return;
    }
    ctx.save();
    rrect(x, y, w, h, 8); ctx.clip();
    const g = ctx.createRadialGradient(x + w / 2, y + h / 2, w * 0.1, x + w / 2, y + h / 2, Math.max(w, h) * 0.7);
    g.addColorStop(0, '#F3E2B6'); g.addColorStop(1, '#C9A46A');
    ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    // ondinhas de tinta
    ctx.strokeStyle = 'rgba(60,90,120,0.3)'; ctx.lineWidth = 1;
    for (let n = 0; n < 22; n++) {
        const ox = x + ((n * 0.618) % 1) * w, oy = y + ((n * 0.382 + 0.1) % 1) * h, s = Math.min(w, h) * 0.035;
        ctx.beginPath(); ctx.moveTo(ox - s, oy); ctx.quadraticCurveTo(ox - s / 2, oy - s * 0.6, ox, oy); ctx.quadraticCurveTo(ox + s / 2, oy - s * 0.6, ox + s, oy); ctx.stroke();
    }
    const P = MAPA_DEUSES_POS.map(p => [x + p[0] * w, y + p[1] * h]);
    // rota tracejada passando pelas 9 ilhas e entrando no Oceano dos Deuses
    ctx.strokeStyle = 'rgba(154,30,18,0.7)'; ctx.lineWidth = 2; ctx.setLineDash([6, 5]); ctx.lineDashOffset = -clock * 10;
    ctx.beginPath(); P.forEach((p, n) => n ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); ctx.setLineDash([]);
    const r = Math.min(w * 0.1, h * 0.075);
    P.forEach((p, n) => {
        const centro = n === P.length - 1, rr = centro ? r * 1.9 : r;
        if (centro) {   // brilho do Oceano dos Deuses
            const gg = ctx.createRadialGradient(p[0], p[1], rr * 0.3, p[0], p[1], rr * 2.2);
            gg.addColorStop(0, 'rgba(255,220,120,' + (0.35 + 0.25 * (brilho || 0) * (0.5 + 0.5 * Math.sin(clock * 2))) + ')'); gg.addColorStop(1, 'rgba(255,220,120,0)');
            ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(p[0], p[1], rr * 2.2, 0, Math.PI * 2); ctx.fill();
        }
        mapaDeusesIlha(p[0], p[1], rr, n);
        histGravura(n, p[0], p[1] - rr * 0.05, rr * (centro ? 0.42 : 0.55), 'rgba(70,34,8,0.9)');
    });
    // rosa dos ventos no canto
    const rx = x + w * 0.88, ry = y + h * 0.1, rs = Math.min(w, h) * 0.06;
    ctx.fillStyle = 'rgba(70,40,14,0.7)';
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2; ctx.beginPath(); ctx.moveTo(rx + Math.cos(a) * rs, ry + Math.sin(a) * rs); ctx.lineTo(rx + Math.cos(a + 0.7) * rs * 0.25, ry + Math.sin(a + 0.7) * rs * 0.25); ctx.lineTo(rx + Math.cos(a - 0.7) * rs * 0.25, ry + Math.sin(a - 0.7) * rs * 0.25); ctx.closePath(); ctx.fill(); }
    ctx.restore();
    ctx.save(); ctx.strokeStyle = 'rgba(70,40,14,0.7)'; ctx.lineWidth = 2; rrect(x, y, w, h, 8); ctx.stroke(); ctx.restore();
    const c = P[P.length - 1];
    let fs = Math.min(w * 0.06, 15); ctx.font = fs + 'px ' + FONTE_TXT;
    const tw = ctx.measureText(typeof tr === 'function' ? tr('Oceano dos Deuses') : 'Oceano dos Deuses').width;
    if (tw > w * 0.5) fs *= w * 0.5 / tw;
    uiTxt('Oceano dos Deuses', c[0], c[1] + r * 1.9, fs, '#6a1a0e', '#F3E2B6', FONTE_TXT, 3);
}

// ======================================================
//  O VIAJANTE NO MAPA: silhueta num rochedo perto da ilha da vez
// ======================================================
let navSome = null;   // { t, x, y } sumindo na névoa
const navImg = new Image(); navImg.src = 'assets/images/ilhas/navegador-mapa.png';
const NAV_ALT = 155;   // altura da arte no mapa (px do mapa)
function navVistos() { try { const v = JSON.parse(localStorage.getItem('pirateNavegador') || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
function navIlha() {   // em que ilha ele aparece agora (-1 = em nenhuma)
    if (typeof ILHAS === 'undefined' || histPerg) return -1;
    if (ilhasNova >= 0 && ilhasNovaT < 4.9) return -1;   // deixa o barquinho chegar primeiro
    const i = ilhaDaVez();
    if (!ilhaAberta(i) || ilhaVencida(i) || navVistos().includes(ILHAS[i].chefe)) return -1;
    return i;
}
function navPonto(i) {   // do lado de fora da ilha, oposto ao barquinho
    const p = ilhaMapaPos(i), lado = p.x >= ILHAS_MW / 2 ? 1 : -1;   // (>=: na 1ª ilha, que fica no meio, ele cobria o nome da 2ª)
    return { x: Math.max(95, Math.min(ILHAS_MW - 95, p.x + lado * ILHAS_LARG * 0.5)), y: p.y - 150, olha: -lado };
}
function navDesenhaFigura(x, y, k, a, olha) {   // x, y = pés; k = escala do mapa; olha = 1 direita, -1 esquerda
    const s = 92 * k;   // altura da figura
    ctx.save(); ctx.globalAlpha = a;
    if (olha < 0) { ctx.translate(x, 0); ctx.scale(-1, 1); ctx.translate(-x, 0); }
    if (ilhasOk(navImg)) {   // arte do Viajante no rochedo (assets/images/ilhas/navegador-mapa.png)
        const h = NAV_ALT * k, w = h * navImg.naturalWidth / navImg.naturalHeight;
        ctx.drawImage(navImg, x - w * 0.5, y - h * 0.83 + Math.sin(clock * 1.6) * 1.5 * k, w, h);
        ctx.restore(); return;
    }
    // rochedo
    ctx.fillStyle = '#4a3a2c'; ctx.strokeStyle = 'rgba(30,18,8,0.9)'; ctx.lineWidth = Math.max(1.5, 2.5 * k);
    ctx.beginPath(); ctx.moveTo(x - s * 0.45, y + s * 0.12); ctx.lineTo(x - s * 0.3, y - s * 0.02); ctx.lineTo(x - s * 0.05, y - s * 0.06); ctx.lineTo(x + s * 0.25, y - s * 0.03); ctx.lineTo(x + s * 0.42, y + s * 0.12); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(' + TINTA + ',0.45)'; ctx.lineWidth = Math.max(1, 2 * k);
    ctx.beginPath(); ctx.ellipse(x, y + s * 0.13, s * 0.55, s * 0.06, 0, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
    // casaco comprido ao vento
    const ond = Math.sin(clock * 2.2) * s * 0.03;
    ctx.fillStyle = '#17141c';
    ctx.beginPath();
    ctx.moveTo(x - s * 0.12, y - s * 0.72); ctx.lineTo(x + s * 0.12, y - s * 0.72);
    ctx.quadraticCurveTo(x + s * 0.2, y - s * 0.35, x + s * 0.24 + ond, y - s * 0.04);
    ctx.lineTo(x + s * 0.1 + ond * 0.5, y - s * 0.08); ctx.lineTo(x - s * 0.02, y - s * 0.03); ctx.lineTo(x - s * 0.2, y - s * 0.05);
    ctx.quadraticCurveTo(x - s * 0.2, y - s * 0.4, x - s * 0.12, y - s * 0.72); ctx.closePath(); ctx.fill();
    // gola alta e cabeça sem rosto
    ctx.beginPath(); ctx.moveTo(x - s * 0.13, y - s * 0.7); ctx.lineTo(x - s * 0.1, y - s * 0.84); ctx.lineTo(x + s * 0.1, y - s * 0.84); ctx.lineTo(x + s * 0.13, y - s * 0.7); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.arc(x, y - s * 0.86, s * 0.07, 0, Math.PI * 2); ctx.fill();
    // chapéu de três pontas
    ctx.beginPath(); ctx.moveTo(x - s * 0.2, y - s * 0.9); ctx.quadraticCurveTo(x, y - s * 0.86, x + s * 0.2, y - s * 0.9); ctx.quadraticCurveTo(x + s * 0.1, y - s * 0.95, x + s * 0.08, y - s * 1.02);
    ctx.quadraticCurveTo(x, y - s * 1.08, x - s * 0.08, y - s * 1.02); ctx.quadraticCurveTo(x - s * 0.1, y - s * 0.95, x - s * 0.2, y - s * 0.9); ctx.fill();
    // braço com a luneta apontada para o mar
    ctx.strokeStyle = '#17141c'; ctx.lineWidth = s * 0.07; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x + s * 0.06, y - s * 0.66); ctx.lineTo(x + s * 0.2, y - s * 0.76); ctx.stroke();
    ctx.lineWidth = s * 0.05; ctx.beginPath(); ctx.moveTo(x + s * 0.12, y - s * 0.79); ctx.lineTo(x + s * 0.36, y - s * 0.85); ctx.stroke();
    ctx.restore();
}
function navDesenha() {
    const i = navIlha();
    if (i >= 0) {
        const q = navPonto(i), c = ilhasTx(q.x, q.y);
        if (c.y > -120 && c.y < H + 60) {
            // névoa nos pés
            for (let n = 0; n < 3; n++) {
                const ox = Math.sin(clock * 0.5 + n * 2) * 22 * c.k + (n - 1) * 24 * c.k, r = 34 * c.k;
                const g = ctx.createRadialGradient(c.x + ox, c.y + 6 * c.k, 0, c.x + ox, c.y + 6 * c.k, r);
                g.addColorStop(0, 'rgba(235,228,212,0.45)'); g.addColorStop(1, 'rgba(235,228,212,0)');
                ctx.fillStyle = g; ctx.beginPath(); ctx.arc(c.x + ox, c.y + 6 * c.k, r, 0, Math.PI * 2); ctx.fill();
            }
            navDesenhaFigura(c.x, c.y, c.k, 0.92, q.olha);
        }
    }
    if (navSome) {   // sumindo na névoa
        const u = navSome.t / 1.4, c = ilhasTx(navSome.x, navSome.y);
        if (u < 1) {
            navDesenhaFigura(c.x, c.y - u * 10 * c.k, c.k, 0.92 * (1 - u), navSome.olha);
            for (let n = 0; n < 6; n++) {
                const a = n / 6 * Math.PI * 2, d = (20 + u * 50) * c.k, r = (26 + u * 30) * c.k;
                const px = c.x + Math.cos(a) * d, py = c.y - 45 * c.k + Math.sin(a) * d * 0.6;
                const g = ctx.createRadialGradient(px, py, 0, px, py, r);
                g.addColorStop(0, 'rgba(240,234,220,' + (0.6 * (1 - u)) + ')'); g.addColorStop(1, 'rgba(240,234,220,0)');
                ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();
            }
        }
        if (navSome.t < 2.6) {   // o sussurro em tinta vermelha
            ctx.save(); ctx.globalAlpha = Math.min(1, navSome.t / 0.3, (2.6 - navSome.t) / 0.6);
            ctx.font = 'italic ' + Math.max(15, Math.round(22 * c.k)) + 'px ' + FONTE_LIVRO;
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            const t = typeof tr === 'function' ? tr('Vale a pena, Jasper.') : 'Vale a pena, Jasper.';
            const tx = Math.max(ctx.measureText(t).width / 2 + 10, Math.min(W - ctx.measureText(t).width / 2 - 10, c.x)), ty = c.y - 140 * c.k - navSome.t * 12;
            ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(250,240,212,0.9)'; ctx.strokeText(t, tx, ty);
            ctx.fillStyle = '#9a1e12'; ctx.fillText(t, tx, ty);
            ctx.restore();
        } else navSome = null;
    }
}
function navTap(x, y) {
    const i = navIlha();
    if (i < 0) return false;
    const q = navPonto(i), c = ilhasTx(q.x, q.y);
    if (Math.abs(x - c.x) > 46 * c.k + 14 || y < c.y - 135 * c.k - 10 || y > c.y + 20 * c.k + 10) return false;
    const v = navVistos(); v.push(ILHAS[i].chefe);
    try { localStorage.setItem('pirateNavegador', JSON.stringify(v)); } catch (e) { }
    navSome = { t: 0, x: q.x, y: q.y, olha: q.olha };
    sfx('maldicaoSome');
    if (typeof conqSelo === 'function') setTimeout(() => conqSelo('sombra'), 900);
    return true;
}

// ---------- ganchos chamados pelo ilhas.js ----------
function jornadaMapaFundo() { navDesenha(); }                  // depois do barquinho, antes do cabeçalho
let jornadaUltT = null;
function jornadaMapaTopo() {                                    // por cima de tudo no mapa das ilhas
    const dt = jornadaUltT === null ? 0 : Math.min(0.05, Math.max(0, clock - jornadaUltT)); jornadaUltT = clock;
    if (navSome) navSome.t += dt;
    conqUpdate(dt); conqDesenhaAviso();                         // "Conquista desbloqueada!" também aparece no mapa
}
function jornadaMapaTap(x, y) {                                 // devolve true se tratou o toque
    return navTap(x, y);
}

// ======================================================
//  TRADUÇÕES (en, es, it, fr, ja) dos textos novos desta parte
// ======================================================
const DIARIO_MAPA_PT = 'Diário de bordo. ' + DIARIO_MAPA_TEXTO;
const DIARIO_TR = {
 en: {
  'Selos da Jornada': 'Voyage Seals', 'Biblioteca de Bordo': "Ship's Library", 'Diário do Jasper': "Jasper's Journal",
  'Terra à Vista!': 'Land Ho!', 'Conquiste a primeira ilha.': 'Conquer the first island.',
  'A Adaga da Rosa': 'The Rose Dagger', 'Encontre a adaga perdida na Praia do Tesouro.': 'Find the lost dagger on Treasure Beach.',
  'Sombra na Névoa': 'Shadow in the Mist', 'Toque no Viajante quando ele aparecer no mapa.': 'Tap the Traveler when he appears on the map.',
  'Caçador de Guardiões': 'Guardian Hunter', 'Derrote 30 Guardiões.': 'Defeat 30 Guardians.',
  'Ilha Perfeita': 'Perfect Island', 'Conquiste uma ilha com 3 estrelas.': 'Conquer an island with 3 stars.',
  'Lobo do Mar': 'Sea Wolf', 'Faça 500 pontos no modo Difícil.': 'Score 500 points in Hard mode.',
  'Derrote 3 chefes numa só partida do Infinito ou do Difícil.': 'Defeat 3 bosses in a single Endless or Hard run.',
  'Lenda dos Sete Mares': 'Legend of the Seven Seas', 'Faça 1500 pontos numa partida do Infinito ou do Difícil.': 'Score 1500 points in one Endless or Hard game.', 'Por um Fio': 'By a Thread', 'Vença um chefe com uma única vida restante.': 'Defeat a boss with a single life left.', 'Casco Intacto': 'Unbroken Hull', 'Faça 300 pontos no Infinito ou no Difícil sem perder nenhuma vida.': 'Score 300 points in Endless or Hard without losing a life.', 'Os Três Tronos': 'The Three Thrones', 'Vença Zeus, Hades e Poseidon.': 'Defeat Zeus, Hades and Poseidon.', 'Queda do Trovão': 'Fall of Thunder', 'Vença Zeus.': 'Defeat Zeus.', 'Nome Riscado': 'Struck from the Book', 'Vença Hades.': 'Defeat Hades.', 'No Último Instante': 'At the Last Moment', 'Faça 10 defesas perfeitas.': 'Make 10 perfect parries.', 'Guardas do Olimpo': 'Guards of Olympus', 'Derrote 30 Guardiões do Capítulo 2.': 'Defeat 30 Guardians of Chapter 2.', 'Favor dos Deuses': 'Favor of the Gods', 'Conquiste uma ilha do Capítulo 2 com 3 estrelas.': 'Conquer a Chapter 2 island with 3 stars.', 'Senhor das Marés': 'Lord of the Tides', 'Vença Poseidon sem perder nenhuma vida.': 'Defeat Poseidon without losing a single life.', 'Chegue ao reino de Poseidon.': 'Reach the realm of Poseidon.', 'Louros de Ouro': 'Golden Laurels', 'Junte as 30 estrelas do Capítulo 2.': 'Collect all 30 stars of Chapter 2.',
  'Imbatível': 'Unbeatable', 'Vença o Kraken sem perder nenhuma vida.': 'Defeat the Kraken without losing a single life.',
  'O Mapa dos Deuses': 'The Map of the Gods', 'Complete o Capítulo 1.': 'Complete Chapter 1.',
  'Selo Dourado': 'Golden Seal', 'Junte as 30 estrelas do Capítulo 1.': 'Collect all 30 stars of Chapter 1.',
  'Lembrete: comprar mais cera de ouvido.': 'Note to self: buy more earwax.',
  'Ele tirou o chapéu. Eu também. Gente educada se reconhece.': 'He tipped his hat. So did I. Polite folk recognize each other.',
  'Mil anos de idade e ainda dá conselho que ninguém pediu.': 'A thousand years old and still giving advice nobody asked for.',
  'Contei os dentes. Parei no cem. Tinha mais.': 'I counted the teeth. I stopped at a hundred. There were more.',
  'A adaga é bonita demais para ser de um pirata qualquer.': 'This dagger is too fine to belong to just any pirate.',
  'Meu cabelo ficou em pé por dois dias.': 'My hair stood on end for two days.',
  'Duas vezes? Como assim, duas vezes?': 'Twice? What do you mean, twice?',
  'Ela me olhou como quem já me conhecia. Todo mundo anda fazendo isso.': 'She looked at me as if she already knew me. Everyone keeps doing that.',
  'O boneco tinha o meu nariz. Achei exagerado.': 'The doll had my nose. I thought it was exaggerated.',
  'Cinco tentáculos aqui em cima. Prefiro não saber quantos ficaram lá embaixo.': "Five tentacles up here. I'd rather not know how many stayed down below.",
  [DIARIO_MAPA_PT]: "Ship's log. I fitted the last piece and the disc turned by itself in my hand. The engravings lit up one by one, like islands on a map no cartographer ever drew. In the center, the trident pointed to a sea that exists on no chart: the Ocean of the Gods. Tomorrow I set sail.",
  'Agora começa de verdade.': 'Now it truly begins.',
  'Propriedade de Jasper. Se encontrar este diário, devolva.': 'Property of Jasper. If you find this journal, return it.',
  'Recompensa: um aperto de mão.': 'Reward: a handshake.',
  'Grandes tesouros exigem grandes sacrifícios!': 'Great treasures demand great sacrifices!',
  'Rota': 'Route', 'Esta página ainda está em branco.': 'This page is still blank.',
  'Oceano dos Deuses': 'Ocean of the Gods', 'Capítulo 2': 'Chapter 2', 'Novo!': 'New!', 'Vale a pena, Jasper.': 'It\'s worth it, Jasper.',
 },
 es: {
  'Selos da Jornada': 'Sellos de la Travesía', 'Biblioteca de Bordo': 'Biblioteca de a Bordo', 'Diário do Jasper': 'Diario de Jasper',
  'Terra à Vista!': '¡Tierra a la vista!', 'Conquiste a primeira ilha.': 'Conquista la primera isla.',
  'A Adaga da Rosa': 'La Daga de la Rosa', 'Encontre a adaga perdida na Praia do Tesouro.': 'Encuentra la daga perdida en la Playa del Tesoro.',
  'Sombra na Névoa': 'Sombra en la Niebla', 'Toque no Viajante quando ele aparecer no mapa.': 'Toca al Viajero cuando aparezca en el mapa.',
  'Caçador de Guardiões': 'Cazador de Guardianes', 'Derrote 30 Guardiões.': 'Derrota a 30 Guardianes.',
  'Ilha Perfeita': 'Isla Perfecta', 'Conquiste uma ilha com 3 estrelas.': 'Conquista una isla con 3 estrellas.',
  'Lobo do Mar': 'Lobo de Mar', 'Faça 500 pontos no modo Difícil.': 'Consigue 500 puntos en el modo Difícil.',
  'Derrote 3 chefes numa só partida do Infinito ou do Difícil.': 'Derrota a 3 jefes en una sola partida del Infinito o del Difícil.',
  'Lenda dos Sete Mares': 'Leyenda de los Siete Mares', 'Faça 1500 pontos numa partida do Infinito ou do Difícil.': 'Consigue 1500 puntos en una partida del Infinito o del Difícil.', 'Por um Fio': 'Por un Hilo', 'Vença um chefe com uma única vida restante.': 'Vence a un jefe con una sola vida restante.', 'Casco Intacto': 'Casco Intacto', 'Faça 300 pontos no Infinito ou no Difícil sem perder nenhuma vida.': 'Consigue 300 puntos en el Infinito o el Difícil sin perder ninguna vida.', 'Os Três Tronos': 'Los Tres Tronos', 'Vença Zeus, Hades e Poseidon.': 'Vence a Zeus, Hades y Poseidón.', 'Queda do Trovão': 'Caída del Trueno', 'Vença Zeus.': 'Vence a Zeus.', 'Nome Riscado': 'Nombre Tachado', 'Vença Hades.': 'Vence a Hades.', 'No Último Instante': 'En el Último Instante', 'Faça 10 defesas perfeitas.': 'Haz 10 defensas perfectas.', 'Guardas do Olimpo': 'Guardias del Olimpo', 'Derrote 30 Guardiões do Capítulo 2.': 'Derrota a 30 Guardianes del Capítulo 2.', 'Favor dos Deuses': 'Favor de los Dioses', 'Conquiste uma ilha do Capítulo 2 com 3 estrelas.': 'Conquista una isla del Capítulo 2 con 3 estrellas.', 'Senhor das Marés': 'Señor de las Mareas', 'Vença Poseidon sem perder nenhuma vida.': 'Vence a Poseidón sin perder ninguna vida.', 'Chegue ao reino de Poseidon.': 'Llega al reino de Poseidón.', 'Louros de Ouro': 'Laureles de Oro', 'Junte as 30 estrelas do Capítulo 2.': 'Reúne las 30 estrellas del Capítulo 2.',
  'Imbatível': 'Imbatible', 'Vença o Kraken sem perder nenhuma vida.': 'Vence al Kraken sin perder ninguna vida.',
  'O Mapa dos Deuses': 'El Mapa de los Dioses', 'Complete o Capítulo 1.': 'Completa el Capítulo 1.',
  'Selo Dourado': 'Sello Dorado', 'Junte as 30 estrelas do Capítulo 1.': 'Reúne las 30 estrellas del Capítulo 1.',
  'Lembrete: comprar mais cera de ouvido.': 'Recordatorio: comprar más cera para los oídos.',
  'Ele tirou o chapéu. Eu também. Gente educada se reconhece.': 'Se quitó el sombrero. Yo también. La gente educada se reconoce.',
  'Mil anos de idade e ainda dá conselho que ninguém pediu.': 'Mil años de edad y todavía da consejos que nadie pidió.',
  'Contei os dentes. Parei no cem. Tinha mais.': 'Conté los dientes. Me detuve en cien. Había más.',
  'A adaga é bonita demais para ser de um pirata qualquer.': 'La daga es demasiado bonita para ser de un pirata cualquiera.',
  'Meu cabelo ficou em pé por dois dias.': 'Se me quedó el pelo de punta dos días.',
  'Duas vezes? Como assim, duas vezes?': '¿Dos veces? ¿Cómo que dos veces?',
  'Ela me olhou como quem já me conhecia. Todo mundo anda fazendo isso.': 'Me miró como si ya me conociera. Todo el mundo anda haciendo eso.',
  'O boneco tinha o meu nariz. Achei exagerado.': 'El muñeco tenía mi nariz. Me pareció exagerado.',
  'Cinco tentáculos aqui em cima. Prefiro não saber quantos ficaram lá embaixo.': 'Cinco tentáculos aquí arriba. Prefiero no saber cuántos se quedaron allá abajo.',
  [DIARIO_MAPA_PT]: 'Diario de a bordo. Encajé la última pieza y el disco giró solo en mi mano. Los grabados se encendieron uno a uno, como islas en un mapa que ningún cartógrafo dibujó. En el centro, el tridente señaló un mar que no existe en ninguna carta: el Océano de los Dioses. Mañana zarpo.',
  'Agora começa de verdade.': 'Ahora empieza de verdad.',
  'Propriedade de Jasper. Se encontrar este diário, devolva.': 'Propiedad de Jasper. Si encuentras este diario, devuélvelo.',
  'Recompensa: um aperto de mão.': 'Recompensa: un apretón de manos.',
  'Grandes tesouros exigem grandes sacrifícios!': '¡Los grandes tesoros exigen grandes sacrificios!',
  'Rota': 'Ruta', 'Esta página ainda está em branco.': 'Esta página todavía está en blanco.',
  'Oceano dos Deuses': 'Océano de los Dioses', 'Capítulo 2': 'Capítulo 2', 'Novo!': '¡Nuevo!', 'Vale a pena, Jasper.': 'Vale la pena, Jasper.',
 },
 it: {
  'Selos da Jornada': 'Sigilli del Viaggio', 'Biblioteca de Bordo': 'Biblioteca di Bordo', 'Diário do Jasper': 'Diario di Jasper',
  'Terra à Vista!': 'Terra in vista!', 'Conquiste a primeira ilha.': 'Conquista la prima isola.',
  'A Adaga da Rosa': 'Il Pugnale della Rosa', 'Encontre a adaga perdida na Praia do Tesouro.': 'Trova il pugnale perduto sulla Spiaggia del Tesoro.',
  'Sombra na Névoa': 'Ombra nella Nebbia', 'Toque no Viajante quando ele aparecer no mapa.': 'Tocca il Viaggiatore quando appare sulla mappa.',
  'Caçador de Guardiões': 'Cacciatore di Guardiani', 'Derrote 30 Guardiões.': 'Sconfiggi 30 Guardiani.',
  'Ilha Perfeita': 'Isola Perfetta', 'Conquiste uma ilha com 3 estrelas.': "Conquista un'isola con 3 stelle.",
  'Lobo do Mar': 'Lupo di Mare', 'Faça 500 pontos no modo Difícil.': 'Fai 500 punti in modalità Difficile.',
  'Derrote 3 chefes numa só partida do Infinito ou do Difícil.': 'Sconfiggi 3 boss in una sola partita in Infinito o Difficile.',
  'Lenda dos Sete Mares': 'Leggenda dei Sette Mari', 'Faça 1500 pontos numa partida do Infinito ou do Difícil.': 'Fai 1500 punti in una partita dell\'Infinito o del Difficile.', 'Por um Fio': 'Appeso a un Filo', 'Vença um chefe com uma única vida restante.': 'Sconfiggi un boss con una sola vita rimasta.', 'Casco Intacto': 'Scafo Intatto', 'Faça 300 pontos no Infinito ou no Difícil sem perder nenhuma vida.': 'Fai 300 punti in Infinito o Difficile senza perdere nessuna vita.', 'Os Três Tronos': 'I Tre Troni', 'Vença Zeus, Hades e Poseidon.': 'Sconfiggi Zeus, Ade e Poseidone.', 'Queda do Trovão': 'Caduta del Tuono', 'Vença Zeus.': 'Sconfiggi Zeus.', 'Nome Riscado': 'Nome Cancellato', 'Vença Hades.': 'Sconfiggi Ade.', 'No Último Instante': 'All\'Ultimo Istante', 'Faça 10 defesas perfeitas.': 'Esegui 10 parate perfette.', 'Guardas do Olimpo': 'Guardie dell\'Olimpo', 'Derrote 30 Guardiões do Capítulo 2.': 'Sconfiggi 30 Guardiani del Capitolo 2.', 'Favor dos Deuses': 'Favore degli Dei', 'Conquiste uma ilha do Capítulo 2 com 3 estrelas.': 'Conquista un\'isola del Capitolo 2 con 3 stelle.', 'Senhor das Marés': 'Signore delle Maree', 'Vença Poseidon sem perder nenhuma vida.': 'Sconfiggi Poseidone senza perdere nessuna vita.', 'Chegue ao reino de Poseidon.': 'Raggiungi il regno di Poseidone.', 'Louros de Ouro': 'Allori d\'Oro', 'Junte as 30 estrelas do Capítulo 2.': 'Raccogli le 30 stelle del Capitolo 2.',
  'Imbatível': 'Imbattibile', 'Vença o Kraken sem perder nenhuma vida.': 'Sconfiggi il Kraken senza perdere nessuna vita.',
  'O Mapa dos Deuses': 'La Mappa degli Dei', 'Complete o Capítulo 1.': 'Completa il Capitolo 1.',
  'Selo Dourado': 'Sigillo Dorato', 'Junte as 30 estrelas do Capítulo 1.': 'Raccogli tutte le 30 stelle del Capitolo 1.',
  'Lembrete: comprar mais cera de ouvido.': 'Promemoria: comprare altra cera per le orecchie.',
  'Ele tirou o chapéu. Eu também. Gente educada se reconhece.': 'Si è tolto il cappello. Anch\'io. Le persone educate si riconoscono.',
  'Mil anos de idade e ainda dá conselho que ninguém pediu.': 'Mille anni di età e dà ancora consigli che nessuno ha chiesto.',
  'Contei os dentes. Parei no cem. Tinha mais.': 'Ho contato i denti. Mi sono fermato a cento. Ce n\'erano altri.',
  'A adaga é bonita demais para ser de um pirata qualquer.': 'Questo pugnale è troppo bello per essere di un pirata qualunque.',
  'Meu cabelo ficou em pé por dois dias.': 'Ho avuto i capelli dritti per due giorni.',
  'Duas vezes? Como assim, duas vezes?': 'Due volte? Come sarebbe, due volte?',
  'Ela me olhou como quem já me conhecia. Todo mundo anda fazendo isso.': 'Mi ha guardato come se mi conoscesse già. Lo fanno tutti, ultimamente.',
  'O boneco tinha o meu nariz. Achei exagerado.': 'La bambola aveva il mio naso. Mi è sembrato esagerato.',
  'Cinco tentáculos aqui em cima. Prefiro não saber quantos ficaram lá embaixo.': 'Cinque tentacoli quassù. Preferisco non sapere quanti ne sono rimasti laggiù.',
  [DIARIO_MAPA_PT]: "Diario di bordo. Ho incastrato l'ultimo pezzo e il disco ha girato da solo nella mia mano. Le incisioni si sono accese una a una, come isole su una mappa che nessun cartografo ha mai disegnato. Al centro, il tridente indicava un mare che non esiste su nessuna carta: l'Oceano degli Dei. Domani salpo.",
  'Agora começa de verdade.': 'Ora comincia davvero.',
  'Propriedade de Jasper. Se encontrar este diário, devolva.': 'Proprietà di Jasper. Se trovi questo diario, restituiscilo.',
  'Recompensa: um aperto de mão.': 'Ricompensa: una stretta di mano.',
  'Grandes tesouros exigem grandes sacrifícios!': 'I grandi tesori esigono grandi sacrifici!',
  'Rota': 'Rotta', 'Esta página ainda está em branco.': 'Questa pagina è ancora bianca.',
  'Oceano dos Deuses': 'Oceano degli Dei', 'Capítulo 2': 'Capitolo 2', 'Novo!': 'Nuovo!', 'Vale a pena, Jasper.': 'Ne vale la pena, Jasper.',
 },
 fr: {
  'Selos da Jornada': 'Sceaux du Voyage', 'Biblioteca de Bordo': 'Bibliothèque de Bord', 'Diário do Jasper': 'Journal de Jasper',
  'Terra à Vista!': 'Terre en vue !', 'Conquiste a primeira ilha.': 'Conquiers la première île.',
  'A Adaga da Rosa': 'La Dague à la Rose', 'Encontre a adaga perdida na Praia do Tesouro.': 'Trouve la dague perdue sur la Plage du Trésor.',
  'Sombra na Névoa': 'Ombre dans la Brume', 'Toque no Viajante quando ele aparecer no mapa.': 'Touche le Voyageur quand il apparaît sur la carte.',
  'Caçador de Guardiões': 'Chasseur de Gardiens', 'Derrote 30 Guardiões.': 'Vaincs 30 Gardiens.',
  'Ilha Perfeita': 'Île Parfaite', 'Conquiste uma ilha com 3 estrelas.': 'Conquiers une île avec 3 étoiles.',
  'Lobo do Mar': 'Loup de Mer', 'Faça 500 pontos no modo Difícil.': 'Marque 500 points en mode Difficile.',
  'Derrote 3 chefes numa só partida do Infinito ou do Difícil.': 'Vaincs 3 boss en une seule partie en Infini ou en Difficile.',
  'Lenda dos Sete Mares': 'Légende des Sept Mers', 'Faça 1500 pontos numa partida do Infinito ou do Difícil.': 'Marquez 1500 points en une partie Infini ou Difficile.', 'Por um Fio': 'À un Fil', 'Vença um chefe com uma única vida restante.': 'Vaincs un boss avec une seule vie restante.', 'Casco Intacto': 'Coque Intacte', 'Faça 300 pontos no Infinito ou no Difícil sem perder nenhuma vida.': 'Marque 300 points en Infini ou en Difficile sans perdre une seule vie.', 'Os Três Tronos': 'Les Trois Trônes', 'Vença Zeus, Hades e Poseidon.': 'Vaincs Zeus, Hadès et Poséidon.', 'Queda do Trovão': 'Chute du Tonnerre', 'Vença Zeus.': 'Vaincs Zeus.', 'Nome Riscado': 'Nom Rayé', 'Vença Hades.': 'Vaincs Hadès.', 'No Último Instante': 'Au Dernier Instant', 'Faça 10 defesas perfeitas.': 'Réussis 10 parades parfaites.', 'Guardas do Olimpo': 'Gardes de l\'Olympe', 'Derrote 30 Guardiões do Capítulo 2.': 'Vaincs 30 Gardiens du Chapitre 2.', 'Favor dos Deuses': 'Faveur des Dieux', 'Conquiste uma ilha do Capítulo 2 com 3 estrelas.': 'Conquiers une île du Chapitre 2 avec 3 étoiles.', 'Senhor das Marés': 'Seigneur des Marées', 'Vença Poseidon sem perder nenhuma vida.': 'Vaincs Poséidon sans perdre une seule vie.', 'Chegue ao reino de Poseidon.': 'Atteins le royaume de Poséidon.', 'Louros de Ouro': 'Lauriers d\'Or', 'Junte as 30 estrelas do Capítulo 2.': 'Réunis les 30 étoiles du Chapitre 2.',
  'Imbatível': 'Imbattable', 'Vença o Kraken sem perder nenhuma vida.': 'Vaincs le Kraken sans perdre une seule vie.',
  'O Mapa dos Deuses': 'La Carte des Dieux', 'Complete o Capítulo 1.': 'Termine le Chapitre 1.',
  'Selo Dourado': 'Sceau Doré', 'Junte as 30 estrelas do Capítulo 1.': 'Réunis les 30 étoiles du Chapitre 1.',
  'Lembrete: comprar mais cera de ouvido.': "Note : racheter de la cire pour les oreilles.",
  'Ele tirou o chapéu. Eu também. Gente educada se reconhece.': 'Il a ôté son chapeau. Moi aussi. Les gens polis se reconnaissent.',
  'Mil anos de idade e ainda dá conselho que ninguém pediu.': 'Mille ans et elle donne encore des conseils que personne ne demande.',
  'Contei os dentes. Parei no cem. Tinha mais.': "J'ai compté les dents. Je me suis arrêté à cent. Il y en avait plus.",
  'A adaga é bonita demais para ser de um pirata qualquer.': "Cette dague est trop belle pour appartenir à n'importe quel pirate.",
  'Meu cabelo ficou em pé por dois dias.': "J'ai eu les cheveux dressés sur la tête pendant deux jours.",
  'Duas vezes? Como assim, duas vezes?': 'Deux fois ? Comment ça, deux fois ?',
  'Ela me olhou como quem já me conhecia. Todo mundo anda fazendo isso.': "Elle m'a regardé comme si elle me connaissait déjà. Tout le monde fait ça, ces temps-ci.",
  'O boneco tinha o meu nariz. Achei exagerado.': "La poupée avait mon nez. J'ai trouvé ça exagéré.",
  'Cinco tentáculos aqui em cima. Prefiro não saber quantos ficaram lá embaixo.': "Cinq tentacules ici en haut. Je préfère ne pas savoir combien sont restés en bas.",
  [DIARIO_MAPA_PT]: "Journal de bord. J'ai posé la dernière pièce et le disque a tourné tout seul dans ma main. Les gravures se sont allumées une à une, comme des îles sur une carte qu'aucun cartographe n'a jamais dessinée. Au centre, le trident désignait une mer qui n'existe sur aucune carte : l'Océan des Dieux. Demain, je lève l'ancre.",
  'Agora começa de verdade.': 'Maintenant, ça commence vraiment.',
  'Propriedade de Jasper. Se encontrar este diário, devolva.': 'Propriété de Jasper. Si vous trouvez ce journal, rendez-le.',
  'Recompensa: um aperto de mão.': 'Récompense : une poignée de main.',
  'Grandes tesouros exigem grandes sacrifícios!': 'Les grands trésors exigent de grands sacrifices !',
  'Rota': 'Route', 'Esta página ainda está em branco.': 'Cette page est encore blanche.',
  'Oceano dos Deuses': 'Océan des Dieux', 'Capítulo 2': 'Chapitre 2', 'Novo!': 'Nouveau !', 'Vale a pena, Jasper.': 'Ça en vaut la peine, Jasper.',
 },
 ja: {
  'Selos da Jornada': '航海の封印', 'Biblioteca de Bordo': '船の書庫', 'Diário do Jasper': 'ジャスパーの日誌',
  'Terra à Vista!': '陸が見えたぞ！', 'Conquiste a primeira ilha.': '最初の島を制覇する。',
  'A Adaga da Rosa': 'バラの短剣', 'Encontre a adaga perdida na Praia do Tesouro.': '宝の浜で失われた短剣を見つける。',
  'Sombra na Névoa': '霧の中の影', 'Toque no Viajante quando ele aparecer no mapa.': '地図に〈旅人〉が現れたらタッチする。',
  'Caçador de Guardiões': '番人ハンター', 'Derrote 30 Guardiões.': '番人を30体倒す。',
  'Ilha Perfeita': '完璧な島', 'Conquiste uma ilha com 3 estrelas.': '星3つで島を制覇する。',
  'Lobo do Mar': '海の狼', 'Faça 500 pontos no modo Difícil.': 'ハードモードで500点を取る。',
  'Derrote 3 chefes numa só partida do Infinito ou do Difícil.': 'エンドレスかハードの1回のプレイでボスを3体倒す。',
  'Lenda dos Sete Mares': '七つの海の伝説', 'Faça 1500 pontos numa partida do Infinito ou do Difícil.': 'エンドレスかハードの1回のプレイで1500点を取る。', 'Por um Fio': '間一髪', 'Vença um chefe com uma única vida restante.': '残りライフ1つでボスを倒す。', 'Casco Intacto': '無傷の船体', 'Faça 300 pontos no Infinito ou no Difícil sem perder nenhuma vida.': 'エンドレスかハードでライフを失わずに300点を取る。', 'Os Três Tronos': '三つの玉座', 'Vença Zeus, Hades e Poseidon.': 'ゼウス、ハデス、ポセイドンを倒す。', 'Queda do Trovão': '雷の失墜', 'Vença Zeus.': 'ゼウスを倒す。', 'Nome Riscado': '消された名前', 'Vença Hades.': 'ハデスを倒す。', 'No Último Instante': '最後の瞬間', 'Faça 10 defesas perfeitas.': '完璧な防御を10回決める。', 'Guardas do Olimpo': 'オリンポスの番人', 'Derrote 30 Guardiões do Capítulo 2.': '第2章のガーディアンを30体倒す。', 'Favor dos Deuses': '神々の寵愛', 'Conquiste uma ilha do Capítulo 2 com 3 estrelas.': '第2章の島を星3つで制覇する。', 'Senhor das Marés': '潮の支配者', 'Vença Poseidon sem perder nenhuma vida.': 'ライフを1つも失わずにポセイドンを倒す。', 'Chegue ao reino de Poseidon.': 'ポセイドンの王国にたどり着く。', 'Louros de Ouro': '黄金の月桂冠', 'Junte as 30 estrelas do Capítulo 2.': '第2章の星30個をすべて集める。',
  'Imbatível': '無敵', 'Vença o Kraken sem perder nenhuma vida.': 'ライフを1つも失わずにクラーケンを倒す。',
  'O Mapa dos Deuses': '神々の地図', 'Complete o Capítulo 1.': '第1章をクリアする。',
  'Selo Dourado': '黄金の封印', 'Junte as 30 estrelas do Capítulo 1.': '第1章の星30個をすべて集める。',
  'Lembrete: comprar mais cera de ouvido.': 'メモ：耳栓用のロウを買い足すこと。',
  'Ele tirou o chapéu. Eu também. Gente educada se reconhece.': '彼は帽子を取った。俺も取った。礼儀正しい者同士はわかり合える。',
  'Mil anos de idade e ainda dá conselho que ninguém pediu.': '千歳にもなって、まだ頼まれてもいない助言をくれる。',
  'Contei os dentes. Parei no cem. Tinha mais.': '歯を数えた。百でやめた。まだあった。',
  'A adaga é bonita demais para ser de um pirata qualquer.': 'この短剣は、ただの海賊のものにしては美しすぎる。',
  'Meu cabelo ficou em pé por dois dias.': '髪が二日間逆立ったままだった。',
  'Duas vezes? Como assim, duas vezes?': '二度？　二度ってどういうことだ？',
  'Ela me olhou como quem já me conhecia. Todo mundo anda fazendo isso.': '彼女は俺を知っているかのように見つめた。最近みんなそうだ。',
  'O boneco tinha o meu nariz. Achei exagerado.': '人形には俺の鼻がついていた。大げさだと思う。',
  'Cinco tentáculos aqui em cima. Prefiro não saber quantos ficaram lá embaixo.': '上に出てきた触手は五本。下に何本残っていたかは知りたくない。',
  [DIARIO_MAPA_PT]: '航海日誌。最後のかけらをはめると、円盤が手の中でひとりでに回った。刻まれた絵がひとつずつ光り、どんな地図職人も描いたことのない地図の島々のようになった。中央の三叉の矛は、どの海図にも載っていない海を指していた。神々の海だ。明日、出航する。',
  'Agora começa de verdade.': 'ここからが本当の始まりだ。',
  'Propriedade de Jasper. Se encontrar este diário, devolva.': 'ジャスパーの持ち物。この日誌を見つけたら返すこと。',
  'Recompensa: um aperto de mão.': 'お礼：握手ひとつ。',
  'Grandes tesouros exigem grandes sacrifícios!': '大きな宝には、大きな犠牲がつきものだ！',
  'Rota': '航路', 'Esta página ainda está em branco.': 'このページはまだ白紙だ。',
  'Oceano dos Deuses': '神々の海', 'Capítulo 2': '第2章', 'Novo!': '新着！', 'Vale a pena, Jasper.': 'その価値はある、ジャスパー。',
 },
};
for (const l in DIARIO_TR) if (typeof TRADUCOES !== 'undefined' && TRADUCOES[l]) Object.assign(TRADUCOES[l], DIARIO_TR[l]);
