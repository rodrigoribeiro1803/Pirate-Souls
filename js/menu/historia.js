// ============================================================
// HISTÓRIA DO MODO HISTÓRIA: "Oceano das Almas"
// (carrega depois do ilhas.js; os textos e as traduções deles ficam todos aqui)
//
// - Abertura: livro de 3 páginas, aparece só na 1ª vez que entra no Modo História
//   (dá para reler no botão do livrinho, no canto do mapa das ilhas).
// - Pergaminho: ao tocar numa ilha aberta, mostra o lugar, o chefe, o texto de antes e quem será
//   resgatado; o botão "Zarpar!" começa a ilha.
// - Vitória: a tela de "Ilha conquistada!" mostra a frase de depois (HIST_ILHAS[chefe].depois) e,
//   no mapa, a ilha ganha um lampião aceso (a alma resgatada).
// - Final: ao vencer a última ilha pela primeira vez, abre o livro do final ao voltar para o mapa.
//
// CHEFE NOVO: acrescentar a linha dele em HIST_ILHAS (e as traduções no fim do arquivo).
//
// Artes (opcionais; sem elas usa as ilustrações do livro de modos):
//   assets/images/historia/abertura-1.jpg, abertura-2.jpg, abertura-3.jpg, final-1.jpg, final-2.jpg
//   assets/images/ilhas/lampiao.png  → lampião aceso ao lado da ilha conquistada (sem ele, desenhado no código)
// ============================================================

const HIST_ABERTURA = [
    { titulo: 'O Ataque', img: 'abertura-1.jpg', prov: 'modo-infinito.jpg',
      texto: 'Era uma noite tranquila. O vento soprava, as velas estavam cheias e a tripulação navegava sem preocupações. Até que o mar começou a tremer...' },
    { titulo: 'A Maldição', img: 'abertura-2.jpg', prov: 'modo-dificil.jpg',
      texto: 'Do fundo das águas surgiu uma criatura colossal. O Kraken! Em poucos instantes, o navio foi destruído e as almas da tripulação foram arrancadas de seus corpos.' },
    { titulo: 'A Promessa', img: 'abertura-3.jpg', prov: 'modo-historia.jpg',
      texto: 'Quando o capitão despertou, estava sozinho. Diante dele, apenas um oceano desconhecido e dez territórios amaldiçoados. Sua tripulação ainda podia ser salva. Mas o tempo estava acabando...' }
];
const HIST_FINAL = [
    { titulo: 'O Reencontro', img: 'final-1.jpg', prov: 'modo-infinito.jpg',
      texto: 'Uma a uma, as almas subiram das profundezas como pequenas estrelas e retornaram ao navio. A tripulação estava completa novamente. Depois de tantas aventuras, o capitão finalmente tinha seus amigos de volta.' },
    { titulo: 'Continua...', img: 'final-2.jpg', prov: 'modo-historia.jpg',
      texto: 'Mas o oceano nunca fica em silêncio por muito tempo...' }
];

// lugar = nome da região; quem = tripulante resgatado; antes = pergaminho; depois = tela de vitória
const HIST_ILHAS = {
    sereia: { lugar: 'Ilha dos Corais', quem: 'Cozinheiro',
        antes: 'Uma bela canção atravessa a névoa. Na Ilha dos Corais, uma sereia traiçoeira mantém a alma do nosso cozinheiro presa dentro de uma concha encantada. Não se deixe enganar por sua voz!',
        depois: 'O cozinheiro está livre! Prometeu preparar um banquete para todos. Só fez uma exigência: nada de peixe no cardápio!' },
    fantasma: { lugar: 'Gruta das Brumas', quem: 'Imediato',
        antes: 'Dentro da gruta existe um navio que não deveria mais navegar. Seu capitão, uma alma condenada, mantém nosso imediato acorrentado ao leme. Prepare-se para enfrentar os mortos!',
        depois: 'O imediato está de volta! Entre os destroços, encontrou um mapa antigo que aponta para o Rochedo Verde.' },
    tartaruga: { lugar: 'Rochedo Verde', quem: 'Vigia',
        antes: 'No alto do Rochedo Verde vive uma tartaruga com mil anos de mau humor. Ela guarda a alma do nosso vigia e não parece disposta a receber visitas!',
        depois: 'O vigia está livre! Do alto do rochedo, avistou enormes barbatanas cortando o horizonte. Nosso próximo destino não parece nada amigável.' },
    tubarao: { lugar: 'Recife dos Dentes', quem: 'Artilheiro',
        antes: 'As barbatanas não eram de um peixe qualquer. Um tubarão monstruoso domina o Recife dos Dentes e mantém a alma do nosso artilheiro presa em seu território. E parece estar com muita fome!',
        depois: 'O artilheiro está de volta! Ao recuperar suas forças, promete colocar os canhões para trabalhar contra qualquer criatura que cruzar nosso caminho.' },
    caranguejo: { lugar: 'Praia do Tesouro', quem: 'Tesoureiro',
        antes: 'Uma praia coberta de ouro e pedras preciosas! Mas não se engane: o Caranguejo Gigante protege cada moeda como se fosse sua própria vida. Entre os tesouros está a alma do nosso tesoureiro.',
        depois: 'O tesoureiro está livre! Já começou a contar as moedas recuperadas. Estranhamente, a contagem nunca termina... e ninguém parece disposto a ajudá-lo.' },
    enguia: { lugar: 'Águas Faiscantes', quem: 'Carpinteiro',
        antes: 'As águas brilham como se o próprio céu tivesse caído no oceano. Nas profundezas, uma enguia elétrica mantém a alma do nosso carpinteiro presa em uma corrente de energia.',
        depois: 'O carpinteiro voltou! Depois de levar alguns choques, garante que consegue consertar o navio inteiro. Pelo menos agora temos alguém para cuidar do casco!' },
    musico: { lugar: 'Salão Afogado', quem: 'Grumete',
        antes: 'Nas profundezas existe um salão de baile onde a música nunca termina. Seu misterioso maestro aprisionou a alma do nosso grumete dentro de seu instrumento. Parece que alguém terá de interromper a apresentação!',
        depois: 'O grumete está livre! Agora não para de assobiar a música daquele salão. Esperamos que isso passe antes de chegarmos ao próximo destino.' },
    baleia: { lugar: 'Mar Gelado', quem: 'Navegadora',
        antes: 'No Mar Gelado vive uma baleia gigantesca. Dizem que ela engoliu embarcações inteiras e que carrega em seu interior a alma da nossa navegadora. Para resgatá-la, teremos de enfrentar o maior animal dos mares.',
        depois: 'A navegadora está de volta! Com seus mapas e instrumentos, encontrou uma rota que não aparece em nenhuma carta náutica. Ela leva diretamente ao Pântano das Velas.' },
    bruxa: { lugar: 'Pântano das Velas', quem: 'Médico',
        antes: 'No Pântano das Velas, uma bruxa costura bonecos com as almas dos marinheiros que captura. Entre suas criações está a alma do nosso médico. E dizem que ela já preparou um boneco com a sua aparência, capitão!',
        depois: 'O médico está livre! Mas a bruxa, antes de desaparecer, deixou um último aviso: "Todas as almas pertencem às profundezas. E seu verdadeiro carcereiro espera por você no abismo!"' },
    kraken: { lugar: 'Abismo das Almas', quem: 'Todas as almas',
        antes: 'Chegamos ao lugar onde tudo começou. No fundo do Abismo das Almas, o Kraken mantém a maldição que aprisionou nossa tripulação. Os lampiões que iluminam as profundezas são as almas que ainda aguardam libertação. Está na hora de acabar com isso, capitão!',
        depois: 'Com a queda do Kraken, a maldição foi quebrada! Agora volte ao mapa: a tripulação está esperando por você.' }
};
function histIlha(i) { return HIST_ILHAS[ILHAS[i].chefe] || { lugar: '', quem: '', antes: '', depois: '' }; }
function histFraseVitoria() { return histIlha(ilhaAtual).depois; }

// ---------- estado ----------
let histAberturaVista = (() => { try { return localStorage.getItem('pirateHistAbertura') === '1'; } catch (e) { return false; } })();
let histFinalPendente = false;   // venceu a última ilha agora: mostra o final ao chegar no mapa
let histAbrirIlha = -1;          // "Próxima ilha" na tela de vitória: abre o pergaminho dessa ilha ao chegar no mapa
let histPerg = null;             // pergaminho aberto no mapa: { i, t }
let histLivro = null;            // livro da abertura / do final: { pags, pag, vira, fim }
let histUltimo = 0, histArrasto = null, histAvisoT = -9;

const histImgs = {};
function histImg(p) {
    if (!histImgs[p.img]) { const im = new Image(); im.src = 'assets/images/historia/' + p.img; histImgs[p.img] = im; }
    if (ilhasOk(histImgs[p.img])) return histImgs[p.img];
    const m = MODOS.find(x => 'modo-' + x.id + '.jpg' === p.prov);   // provisório: ilustração do livro de modos
    return m ? m.im : null;
}
const histLampiaoImg = new Image(); histLampiaoImg.src = 'assets/images/ilhas/lampiao.png';

// ---------- entrar no Modo História (chamado pelo botão "Zarpar!" do livro de modos) ----------
function histEntra(foco) {
    if (histAberturaVista) { trocaTela('ilhas', 'iris', ilhasAbre, { foco: foco }); return; }
    trocaTela('historia', 'iris', () => histLivroAbre(HIST_ABERTURA, histFimAbertura), { foco: foco });
}
function histFimAbertura() {
    histAberturaVista = true;
    try { localStorage.setItem('pirateHistAbertura', '1'); } catch (e) { }
    trocaTela('ilhas', 'fade', ilhasAbre);
}
function histRelerAbertura() { trocaTela('historia', 'fade', () => histLivroAbre(HIST_ABERTURA, () => trocaTela('ilhas', 'fade'))); }
function histLivroAbre(pags, fim) { histLivro = { pags: pags, pag: 0, vira: null, fim: fim }; histUltimo = 0; }

// chamado pelo ilhasDesenha: coisas que esperam o mapa terminar de aparecer
function histNoMapa() {
    if (transOcupada()) return;
    if (histFinalPendente) { histFinalPendente = false; trocaTela('historia', 'fade', () => histLivroAbre(HIST_FINAL, () => trocaTela('ilhas', 'fade'))); return; }
    if (histAbrirIlha >= 0) { histAbreIlha(histAbrirIlha); histAbrirIlha = -1; }
}

// ============================================================
// PERGAMINHO DA ILHA (por cima do mapa das ilhas)
// ============================================================
function histAbreIlha(i) { histPerg = { i: i, t: 0 }; sfx('folha'); }
function histPergGeom() {
    const w = Math.min(W * 0.9, 400), h = Math.min(H * 0.82, 620);
    const x = (W - w) / 2, y = (H - h) / 2 + 10;
    return { x: x, y: y, w: w, h: h, close: { x: x + w - 12, y: y - 4, r: 20 },
             bt: { x: x + w * 0.18, y: y + h * 0.86, w: w * 0.64, h: Math.min(52, h * 0.085) } };
}
function histPergTap(x, y) {
    const P = histPergGeom(), i = histPerg.i;
    if (Math.hypot(x - P.close.x, y - P.close.y) < P.close.r + 12) { histPerg = null; sfx('toque'); return; }
    const B = P.bt;
    if (x > B.x && x < B.x + B.w && y > B.y - 6 && y < B.y + B.h + 6) {
        histPerg = null; ilhasNova = -1;
        const foco = () => ({ x: B.x + B.w / 2, y: B.y + B.h / 2, r: B.w * 0.5 });
        trocaTela('play', 'iris', () => ilhaComeca('historia', i), { foco: foco });
        sfx('toque'); sfx('zarpar'); return;
    }
    if (x < P.x || x > P.x + P.w || y < P.y - 30 || y > P.y + P.h + 30) { histPerg = null; sfx('toque'); }   // tocou fora: fecha
}
function histPergDesenha(dt) {
    if (!histPerg) return;
    histPerg.t += dt;
    const P = histPergGeom(), i = histPerg.i, H_ = histIlha(i), vencida = ilhaVencida(i);
    const u = Math.min(1, histPerg.t / 0.25), e = 0.85 + 0.15 * easeBack(u);
    ctx.save();
    ctx.fillStyle = 'rgba(10,6,2,' + (0.6 * u) + ')'; ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = u;
    ctx.translate(W / 2, H / 2); ctx.scale(e, e); ctx.translate(-W / 2, -H / 2);
    // papel
    ctx.fillStyle = 'rgba(20,10,4,0.45)'; rrect(P.x + 3, P.y + 8, P.w, P.h, 18); ctx.fill();
    const g = ctx.createRadialGradient(P.x + P.w / 2, P.y + P.h * 0.45, P.w * 0.2, P.x + P.w / 2, P.y + P.h * 0.45, P.h * 0.7);
    g.addColorStop(0, '#F6E8C2'); g.addColorStop(1, '#D4B47A');
    ctx.fillStyle = g; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 4;
    rrect(P.x, P.y, P.w, P.h, 18); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#8a5a2a'; ctx.lineWidth = 1.8; rrect(P.x + 7, P.y + 7, P.w - 14, P.h - 14, 13); ctx.stroke();
    // ilha + retrato do chefe
    const im = ilhaImg(i), ih = P.h * 0.22, cxp = P.x + P.w / 2;
    if (ilhasOk(im)) { const s = ih / im.naturalHeight, w = Math.min(im.naturalWidth * s, P.w * 0.6), h = w * im.naturalHeight / im.naturalWidth; ctx.drawImage(im, cxp - w / 2 + P.w * 0.08, P.y + 18 + (ih - h) / 2, w, h); }
    const c = CONQ_CHEFES.find(x => x.id === ILHAS[i].chefe), ms = Math.min(P.w * 0.3, ih * 1.05);
    if (c && typeof conqDesenhaChefe === 'function') conqDesenhaChefe(P.x + P.w * 0.2, P.y + 18 + ih * 0.5, ms, c, true);
    if (vencida) histLampiao(P.x + P.w * 0.84, P.y + 18 + ih * 0.55, ih * 0.5, true);
    // número, lugar e chefe
    let y = P.y + 18 + ih + 26;
    let ts = Math.min(P.w * 0.085, 30);
    ctx.font = ts + 'px ' + FONTE_TXT;
    const tw = ctx.measureText(H_.lugar).width;
    if (tw > P.w * 0.84) ts *= P.w * 0.84 / tw;
    uiTxt(H_.lugar, cxp, y, ts, '#6a1a0e', '#F4E6BC', FONTE_TXT, 3);
    y += ts * 0.95;
    uiTxt(c ? c.nome : '', cxp, y, Math.min(18, P.w * 0.05), '#5a3a1a', '#F4E6BC', FONTE_TXT, 2);
    y += 16;
    ctx.strokeStyle = 'rgba(90,55,20,0.6)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(P.x + P.w * 0.22, y); ctx.lineTo(P.x + P.w * 0.78, y); ctx.stroke();
    // texto de antes (diminui a letra até caber)
    const areaW = P.w * 0.82, top = y + 12, quemY = P.bt.y - Math.min(40, P.h * 0.07), areaH = quemY - 22 - top;
    let fs = Math.min(P.w * 0.056, 21), linhas, lh;
    for (let k = 0; k < 14; k++) {
        ctx.font = fs + 'px ' + FONTE_LIVRO;
        linhas = livroLinhas(H_.antes, areaW); lh = fs * 1.32;
        if (linhas.length * lh <= areaH) break;
        fs *= 0.93;
    }
    ctx.font = fs + 'px ' + FONTE_LIVRO; ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillStyle = '#3a2410';
    const ty = top + Math.max(0, (areaH - linhas.length * lh) * 0.4);   // texto no meio do espaço
    linhas.forEach((l, n) => ctx.fillText(l, P.x + (P.w - areaW) / 2, ty + n * lh));
    // quem será resgatado (ou já foi)
    const qs = Math.min(19, P.w * 0.05);
    ctx.font = qs + 'px ' + FONTE_TXT;
    const rot = vencida ? 'Resgatado:' : 'Resgatar:', w1 = ctx.measureText(rot).width, w2 = ctx.measureText(H_.quem).width;
    const lx = cxp - (w1 + w2 + qs * 1.9) / 2;
    histLampiao(lx + qs * 0.5, quemY, qs * 1.5, vencida);
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.lineWidth = 3; ctx.strokeStyle = '#F4E6BC'; ctx.lineJoin = 'round';
    ctx.fillStyle = vencida ? '#1E6A4A' : '#5a3a1a';
    ctx.strokeText(rot, lx + qs * 1.4, quemY); ctx.fillText(rot, lx + qs * 1.4, quemY);
    ctx.fillStyle = '#6a1a0e';
    ctx.strokeText(H_.quem, lx + qs * 1.9 + w1, quemY); ctx.fillText(H_.quem, lx + qs * 1.9 + w1, quemY);
    // botão Zarpar
    histBotaoMadeira(P.bt, 'Zarpar!', true);
    ctx.restore();
    uiBotaoFechar(P.close.x, P.close.y, P.close.r);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
function histBotaoMadeira(Bt, txt, aberto, treme) {
    const bx = Bt.x + (treme || 0);
    ctx.save();
    ctx.fillStyle = 'rgba(20,10,4,0.35)'; rrect(bx + 2, Bt.y + 4, Bt.w, Bt.h, 12); ctx.fill();
    const gb = ctx.createLinearGradient(0, Bt.y, 0, Bt.y + Bt.h);
    gb.addColorStop(0, '#B07A44'); gb.addColorStop(1, '#5E381C');
    ctx.fillStyle = gb; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3;
    rrect(bx, Bt.y, Bt.w, Bt.h, 12); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#E0B341'; ctx.lineWidth = 2; rrect(bx + 4, Bt.y + 4, Bt.w - 8, Bt.h - 8, 9); ctx.stroke();
    ctx.restore();
    let ts = Math.min(24, Bt.h * 0.5);
    ctx.font = ts + 'px ' + FONTE_TXT;
    const tw = ctx.measureText(txt).width;
    if (tw > Bt.w * 0.86) ts *= Bt.w * 0.86 / tw;
    uiTxt(txt, bx + Bt.w / 2, Bt.y + Bt.h / 2 + 1, ts, '#FFE9A8', '#2a1a10', FONTE_TXT, 5);
}

// ---------- lampião (alma resgatada) ----------
// x, y = centro; s = altura
function histLampiao(x, y, s, aceso) {
    ctx.save();
    if (aceso) {   // brilho que tremula
        const f = 0.85 + 0.15 * Math.sin(clock * 7 + x) * Math.sin(clock * 3.1 + y);
        const g = ctx.createRadialGradient(x, y + s * 0.05, 0, x, y + s * 0.05, s * 1.1 * f);
        g.addColorStop(0, 'rgba(150,215,255,0.55)'); g.addColorStop(1, 'rgba(150,215,255,0)');   // chama azul das almas
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y + s * 0.05, s * 1.1 * f, 0, Math.PI * 2); ctx.fill();
    }
    if (ilhasOk(histLampiaoImg)) {
        const h = s, w = h * histLampiaoImg.naturalWidth / histLampiaoImg.naturalHeight;
        if (aceso) ctx.drawImage(histLampiaoImg, x - w / 2, y - h / 2, w, h);
        else desenhaFiltrada(histLampiaoImg, 'grayscale(1) brightness(0.6)', x - w / 2, y - h / 2, w, h);
        ctx.restore(); return;
    }
    // provisório desenhado
    const k = s / 100;
    ctx.translate(x, y); ctx.scale(k, k);
    ctx.lineJoin = 'round'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(0, -46, 9, Math.PI, 0); ctx.stroke();                          // alça
    ctx.fillStyle = '#3a2a1a'; rrect(-20, -40, 40, 10, 3); ctx.fill(); ctx.stroke();      // tampa
    const gv = ctx.createRadialGradient(0, 2, 2, 0, 2, 26);                                 // vidro
    if (aceso) { gv.addColorStop(0, '#FFF6C8'); gv.addColorStop(0.5, '#FFC94A'); gv.addColorStop(1, '#C06A1A'); }
    else { gv.addColorStop(0, '#7a7a80'); gv.addColorStop(1, '#3a3a40'); }
    ctx.fillStyle = gv; rrect(-17, -30, 34, 56, 6); ctx.fill(); ctx.stroke();
    if (aceso) {   // chaminha da alma
        const fl = Math.sin(clock * 9 + x) * 2;
        ctx.fillStyle = '#E8FFFF';
        ctx.beginPath(); ctx.moveTo(0, -18 + fl); ctx.quadraticCurveTo(9, 2, 0, 12); ctx.quadraticCurveTo(-9, 2, 0, -18 + fl); ctx.fill();
    }
    ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-6, -30); ctx.lineTo(-6, 26); ctx.moveTo(6, -30); ctx.lineTo(6, 26); ctx.stroke();   // grades
    ctx.lineWidth = 5; ctx.fillStyle = '#3a2a1a'; rrect(-22, 26, 44, 12, 3); ctx.fill(); ctx.stroke();   // base
    ctx.restore();
}

// botão do livrinho no canto do mapa das ilhas (rever a abertura)
function histBotaoLivro() { return { x: W - 38, y: 42, r: 24 }; }
function histDesenhaBotaoLivro() {
    const b = histBotaoLivro();
    uiRedondo(b.x, b.y, b.r, false);
    ctx.save(); ctx.translate(b.x, b.y);
    ctx.lineJoin = 'round'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 2.5; ctx.fillStyle = '#F6EBC8';
    for (const s of [-1, 1]) {
        ctx.beginPath(); ctx.moveTo(0, -7); ctx.quadraticCurveTo(s * 6, -11, s * 13, -9); ctx.lineTo(s * 13, 9); ctx.quadraticCurveTo(s * 6, 7, 0, 11); ctx.closePath();
        ctx.fill(); ctx.stroke();
    }
    ctx.restore();
}

// ============================================================
// LIVRO DA ABERTURA / DO FINAL (estado 'historia'), no visual do Livro dos Chefes
// ============================================================
function histBotao(G) { const R = G.dir; return { x: R.x + R.w * 0.1, y: R.y + R.h * 0.8, w: R.w * 0.8, h: Math.min(50, R.h * 0.11) }; }
function histVirar(dir) {
    const L = histLivro;
    if (!L || L.vira) return;
    const para = L.pag + dir;
    if (para < 0) return;
    if (para >= L.pags.length) { histLivroFim(); return; }
    L.vira = { de: L.pag, para: para, t: 0 };
    sfx('folha');
}
function histLivroFim() { const L = histLivro; if (!L) return; const f = L.fim; histLivro = null; sfx('toque'); if (f) f(); }
function histTap(x, y) {
    const L = histLivro; if (!L) return;
    const G = livroGeom();
    if (Math.hypot(x - G.close.x, y - G.close.y) < G.close.r + 12) { histLivroFim(); return; }   // pular
    if (Math.hypot(x - G.prev.x, y - G.prev.y) < G.prev.r + 12) { histVirar(-1); return; }
    if (Math.hypot(x - G.next.x, y - G.next.y) < G.next.r + 12) { histVirar(1); return; }
    if (L.vira) return;
    const Bt = histBotao(G);
    if (x > Bt.x && x < Bt.x + Bt.w && y > Bt.y - 6 && y < Bt.y + Bt.h + 6) { histVirar(1); return; }
}
window.addEventListener('pointerdown', e => { if (typeof state !== 'undefined' && state === 'historia') histArrasto = { x: e.clientX, y: e.clientY }; });
window.addEventListener('pointerup', e => {
    if (typeof state === 'undefined' || state !== 'historia' || !histArrasto) return;
    const dx = e.clientX - histArrasto.x, dy = e.clientY - histArrasto.y;
    histArrasto = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) && !(dx < 0 && histLivro && histLivro.pag === histLivro.pags.length - 1)) histVirar(dx < 0 ? 1 : -1);
});

function histDesenha() {
    mapMenuDraw();
    const agora = performance.now() / 1000;
    const dt = Math.min(0.05, histUltimo ? agora - histUltimo : 0); histUltimo = agora;
    ctx.fillStyle = 'rgba(0,0,0,0.72)'; ctx.fillRect(0, 0, W, H);
    const L = histLivro; if (!L) return;
    const G = livroGeom(), B = G.B;
    uiTxt(L.pags === HIST_FINAL ? 'Fim da jornada' : 'Oceano das Almas', W / 2, Math.max(36, B.y - 34), Math.min(W * 0.09, 36), '#FFE9A8', '#2a1a10', FONTE_TXT, 7);
    // capa de couro
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; rrect(B.x + 4, B.y + 8, B.w, B.h, 14); ctx.fill();
    const g = ctx.createLinearGradient(0, B.y, 0, B.y + B.h);
    g.addColorStop(0, '#7a3a1a'); g.addColorStop(1, '#4a1f0e');
    ctx.fillStyle = g; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 4;
    rrect(B.x, B.y, B.w, B.h, 14); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#E0B341'; ctx.lineWidth = 2; rrect(B.x + 4, B.y + 4, B.w - 8, B.h - 8, 11); ctx.stroke();
    ctx.restore();
    if (L.vira) {
        L.vira.t += dt;
        const u = Math.min(1, L.vira.t / MODOS_VIRA_T), e = u * u * (3 - 2 * u);
        const { de, para } = L.vira;
        if (para > de) {
            histPagEsq(de, G); histPagDir(para, G);
            if (e < 0.5) histVirando(histPagDir, G.dir, de, G, 1 - e * 2);
            else histVirando(histPagEsq, G.esq, para, G, e * 2 - 1);
        } else {
            histPagEsq(para, G); histPagDir(de, G);
            if (e < 0.5) histVirando(histPagEsq, G.esq, de, G, 1 - e * 2);
            else histVirando(histPagDir, G.dir, para, G, e * 2 - 1);
        }
        if (u >= 1) { L.pag = para; L.vira = null; }
    } else { histPagEsq(L.pag, G); histPagDir(L.pag, G); }
    ctx.fillStyle = 'rgba(20,10,4,0.6)'; ctx.fillRect(G.gx - 1.5, G.S.y, 3, G.S.h);   // lombada
    const alvo = L.vira ? L.vira.para : L.pag;
    for (const [b, dir, ativo] of [[G.prev, -1, alvo > 0], [G.next, 1, true]]) {
        ctx.save(); if (!ativo) ctx.globalAlpha = 0.35;
        uiRedondo(b.x, b.y, b.r);
        ctx.fillStyle = '#F6EBC8'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(b.x + dir * 9, b.y); ctx.lineTo(b.x - dir * 6, b.y - 9); ctx.lineTo(b.x - dir * 6, b.y + 9); ctx.closePath();
        ctx.stroke(); ctx.fill();
        ctx.restore();
    }
    for (let n = 0; n < L.pags.length; n++) {
        ctx.fillStyle = n === alvo ? '#E0B341' : 'rgba(246,235,200,0.35)'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(W / 2 + (n - (L.pags.length - 1) / 2) * 18, G.prev.y, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    uiBotaoFechar(G.close.x, G.close.y, G.close.r);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
function histVirando(fn, R, i, G, k) {
    ctx.save();
    ctx.translate(G.gx, 0); ctx.scale(Math.max(0.001, k), 1); ctx.translate(-G.gx, 0);
    fn(i, G);
    ctx.fillStyle = 'rgba(20,10,4,' + (0.45 * (1 - k)) + ')'; ctx.fillRect(R.x, R.y, R.w, R.h);
    ctx.restore();
}
function histPagEsq(i, G) {
    const p = histLivro.pags[i], R = G.esq, im = histImg(p);
    ctx.save();
    ctx.beginPath(); ctx.rect(R.x, R.y, R.w, R.h); ctx.clip();
    modosPapel(R, G);
    if (ilhasOk(im)) {
        const sc = Math.max(R.w / im.naturalWidth, R.h / im.naturalHeight), iw = im.naturalWidth * sc, ih = im.naturalHeight * sc;
        ctx.drawImage(im, R.x + (R.w - iw) / 2, R.y + (R.h - ih) / 2, iw, ih);
        ctx.fillStyle = 'rgba(232,206,150,0.15)'; ctx.fillRect(R.x, R.y, R.w, R.h);
    }
    modosSombra(R, G);
    ctx.restore();
    uiTxt(romano(i * 2 + 1), R.x + R.w / 2, R.y + R.h - 16, 13, '#4a2a10', '#F4E6BC', FONTE_LIVRO, 3);
}
function histPagDir(i, G) {
    const L = histLivro, p = L.pags[i], R = G.dir;
    ctx.save();
    modosPapel(R, G);
    const cx = R.x + R.w / 2, pw = R.w * 0.86;
    let ts = Math.min(R.w * 0.13, 24);
    ctx.font = ts + 'px ' + FONTE_TXT;
    const tw = ctx.measureText(p.titulo).width;
    if (tw > pw) ts *= pw / tw;
    uiTxt(p.titulo, cx, R.y + R.h * 0.08, ts, '#6a1a0e', '#F4E6BC', FONTE_TXT, 2);
    ctx.strokeStyle = 'rgba(90,55,20,0.6)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(R.x + R.w * 0.2, R.y + R.h * 0.08 + ts * 0.85); ctx.lineTo(R.x + R.w * 0.8, R.y + R.h * 0.08 + ts * 0.85); ctx.stroke();
    const areaW = pw * 0.92, top = R.y + R.h * 0.08 + ts * 1.4, areaH = R.h * 0.8 - 20 - top + R.y;
    let fs = Math.min(R.w * 0.095, 17), linhas, lh;
    for (let k = 0; k < 14; k++) {
        ctx.font = 'italic ' + fs + 'px ' + FONTE_LIVRO;
        linhas = livroLinhas(p.texto, areaW); lh = fs * 1.3;
        if (linhas.length * lh <= areaH) break;
        fs *= 0.93;
    }
    ctx.font = 'italic ' + fs + 'px ' + FONTE_LIVRO;
    ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillStyle = '#3a2410';
    linhas.forEach((l, n) => ctx.fillText(l, R.x + (R.w - areaW) / 2, top + n * lh));
    modosSombra(R, G);
    ctx.restore();
    histBotaoMadeira(histBotao(G), i === L.pags.length - 1 ? 'Ver o mapa' : 'Continuar', true);
    uiTxt(romano(i * 2 + 2), R.x + R.w / 2, R.y + R.h - 16, 13, '#4a2a10', '#F4E6BC', FONTE_LIVRO, 3);
}

// ============================================================
// TRADUÇÕES dos textos da história (juntadas na tabela do idioma.js)
// ============================================================
const HIST_TR = {
 en: {
  'O Ataque': 'The Attack', 'A Maldição': 'The Curse', 'A Promessa': 'The Promise', 'O Reencontro': 'The Reunion', 'Continua...': 'To be continued...',
  'Fim da jornada': 'Journey\'s end', 'Continuar': 'Continue', 'Ver o mapa': 'See the map', 'Resgatar:': 'Rescue:', 'Resgatado:': 'Rescued:',
  'Era uma noite tranquila. O vento soprava, as velas estavam cheias e a tripulação navegava sem preocupações. Até que o mar começou a tremer...': 'It was a quiet night. The wind was blowing, the sails were full and the crew sailed without a care. Until the sea began to shake...',
  'Do fundo das águas surgiu uma criatura colossal. O Kraken! Em poucos instantes, o navio foi destruído e as almas da tripulação foram arrancadas de seus corpos.': 'From the depths rose a colossal creature. The Kraken! In moments the ship was destroyed and the souls of the crew were torn from their bodies.',
  'Quando o capitão despertou, estava sozinho. Diante dele, apenas um oceano desconhecido e dez territórios amaldiçoados. Sua tripulação ainda podia ser salva. Mas o tempo estava acabando...': 'When the captain woke up, he was alone. Before him lay only an unknown ocean and ten cursed lands. His crew could still be saved. But time was running out...',
  'Uma a uma, as almas subiram das profundezas como pequenas estrelas e retornaram ao navio. A tripulação estava completa novamente. Depois de tantas aventuras, o capitão finalmente tinha seus amigos de volta.': 'One by one, the souls rose from the depths like little stars and returned to the ship. The crew was whole again. After so many adventures, the captain finally had his friends back.',
  'Mas o oceano nunca fica em silêncio por muito tempo...': 'But the ocean never stays silent for long...',
  'Ilha dos Corais': 'Coral Island', 'Gruta das Brumas': 'Misty Grotto', 'Rochedo Verde': 'Green Crag', 'Recife dos Dentes': 'Reef of Teeth', 'Praia do Tesouro': 'Treasure Beach',
  'Águas Faiscantes': 'Sparkling Waters', 'Salão Afogado': 'Drowned Hall', 'Mar Gelado': 'Frozen Sea', 'Pântano das Velas': 'Candle Swamp', 'Abismo das Almas': 'Abyss of Souls',
  'Cozinheiro': 'the Cook', 'Imediato': 'the First Mate', 'Vigia': 'the Lookout', 'Artilheiro': 'the Gunner', 'Tesoureiro': 'the Treasurer', 'Carpinteiro': 'the Carpenter',
  'Grumete': 'the Cabin Boy', 'Navegadora': 'the Navigator', 'Médico': 'the Doctor', 'Todas as almas': 'Every soul',
  'Uma bela canção atravessa a névoa. Na Ilha dos Corais, uma sereia traiçoeira mantém a alma do nosso cozinheiro presa dentro de uma concha encantada. Não se deixe enganar por sua voz!': 'A beautiful song drifts through the mist. On Coral Island, a treacherous mermaid keeps our cook\'s soul trapped inside an enchanted shell. Don\'t be fooled by her voice!',
  'O cozinheiro está livre! Prometeu preparar um banquete para todos. Só fez uma exigência: nada de peixe no cardápio!': 'The cook is free! He promised to make a feast for everyone. Just one demand: no fish on the menu!',
  'Dentro da gruta existe um navio que não deveria mais navegar. Seu capitão, uma alma condenada, mantém nosso imediato acorrentado ao leme. Prepare-se para enfrentar os mortos!': 'Inside the grotto lies a ship that should never sail again. Its captain, a doomed soul, keeps our first mate chained to the helm. Get ready to face the dead!',
  'O imediato está de volta! Entre os destroços, encontrou um mapa antigo que aponta para o Rochedo Verde.': 'The first mate is back! Among the wreckage he found an old map pointing to the Green Crag.',
  'No alto do Rochedo Verde vive uma tartaruga com mil anos de mau humor. Ela guarda a alma do nosso vigia e não parece disposta a receber visitas!': 'On top of the Green Crag lives a turtle with a thousand years of bad temper. She guards our lookout\'s soul and doesn\'t look happy to have visitors!',
  'O vigia está livre! Do alto do rochedo, avistou enormes barbatanas cortando o horizonte. Nosso próximo destino não parece nada amigável.': 'The lookout is free! From the top of the crag he spotted huge fins slicing the horizon. Our next stop doesn\'t look friendly at all.',
  'As barbatanas não eram de um peixe qualquer. Um tubarão monstruoso domina o Recife dos Dentes e mantém a alma do nosso artilheiro presa em seu território. E parece estar com muita fome!': 'Those fins weren\'t from just any fish. A monstrous shark rules the Reef of Teeth and keeps our gunner\'s soul trapped in its waters. And it looks very hungry!',
  'O artilheiro está de volta! Ao recuperar suas forças, promete colocar os canhões para trabalhar contra qualquer criatura que cruzar nosso caminho.': 'The gunner is back! Once he gets his strength back, he promises to put the cannons to work on any creature that crosses our path.',
  'Uma praia coberta de ouro e pedras preciosas! Mas não se engane: o Caranguejo Gigante protege cada moeda como se fosse sua própria vida. Entre os tesouros está a alma do nosso tesoureiro.': 'A beach covered in gold and gems! But make no mistake: the Giant Crab guards every coin with its life. Among the treasures lies the soul of our treasurer.',
  'O tesoureiro está livre! Já começou a contar as moedas recuperadas. Estranhamente, a contagem nunca termina... e ninguém parece disposto a ajudá-lo.': 'The treasurer is free! He has already started counting the coins we got back. Strangely, the count never ends... and nobody seems willing to help him.',
  'As águas brilham como se o próprio céu tivesse caído no oceano. Nas profundezas, uma enguia elétrica mantém a alma do nosso carpinteiro presa em uma corrente de energia.': 'The waters glow as if the sky itself had fallen into the ocean. In the depths, an electric eel keeps our carpenter\'s soul trapped in a current of energy.',
  'O carpinteiro voltou! Depois de levar alguns choques, garante que consegue consertar o navio inteiro. Pelo menos agora temos alguém para cuidar do casco!': 'The carpenter is back! After a few shocks, he swears he can fix the whole ship. At least now someone will look after the hull!',
  'Nas profundezas existe um salão de baile onde a música nunca termina. Seu misterioso maestro aprisionou a alma do nosso grumete dentro de seu instrumento. Parece que alguém terá de interromper a apresentação!': 'Deep below lies a ballroom where the music never stops. Its mysterious conductor has trapped our cabin boy\'s soul inside his instrument. Looks like someone will have to stop the show!',
  'O grumete está livre! Agora não para de assobiar a música daquele salão. Esperamos que isso passe antes de chegarmos ao próximo destino.': 'The cabin boy is free! Now he won\'t stop whistling the music from that hall. We hope it wears off before we reach our next stop.',
  'No Mar Gelado vive uma baleia gigantesca. Dizem que ela engoliu embarcações inteiras e que carrega em seu interior a alma da nossa navegadora. Para resgatá-la, teremos de enfrentar o maior animal dos mares.': 'A gigantic whale lives in the Frozen Sea. They say it has swallowed whole ships and carries our navigator\'s soul inside it. To rescue her, we will have to face the biggest beast of the seas.',
  'A navegadora está de volta! Com seus mapas e instrumentos, encontrou uma rota que não aparece em nenhuma carta náutica. Ela leva diretamente ao Pântano das Velas.': 'The navigator is back! With her maps and instruments, she found a route that appears on no sea chart. It leads straight to Candle Swamp.',
  'No Pântano das Velas, uma bruxa costura bonecos com as almas dos marinheiros que captura. Entre suas criações está a alma do nosso médico. E dizem que ela já preparou um boneco com a sua aparência, capitão!': 'In Candle Swamp, a witch sews dolls out of the souls of the sailors she captures. Among her creations is our doctor\'s soul. And they say she already made a doll that looks just like you, captain!',
  'O médico está livre! Mas a bruxa, antes de desaparecer, deixou um último aviso: "Todas as almas pertencem às profundezas. E seu verdadeiro carcereiro espera por você no abismo!"': 'The doctor is free! But before vanishing, the witch left one last warning: "Every soul belongs to the deep. And your true jailer awaits you in the abyss!"',
  'Chegamos ao lugar onde tudo começou. No fundo do Abismo das Almas, o Kraken mantém a maldição que aprisionou nossa tripulação. Os lampiões que iluminam as profundezas são as almas que ainda aguardam libertação. Está na hora de acabar com isso, capitão!': 'We have reached the place where it all began. At the bottom of the Abyss of Souls, the Kraken holds the curse that trapped our crew. The lanterns lighting the depths are the souls still waiting to be freed. Time to end this, captain!',
  'Com a queda do Kraken, a maldição foi quebrada! Agora volte ao mapa: a tripulação está esperando por você.': 'With the Kraken\'s fall, the curse is broken! Now head back to the map: the crew is waiting for you.'
 },
 es: {
  'O Ataque': 'El Ataque', 'A Maldição': 'La Maldición', 'A Promessa': 'La Promesa', 'O Reencontro': 'El Reencuentro', 'Continua...': 'Continuará...',
  'Fim da jornada': 'Fin del viaje', 'Continuar': 'Continuar', 'Ver o mapa': 'Ver el mapa', 'Resgatar:': 'Rescatar:', 'Resgatado:': 'Rescatado:',
  'Era uma noite tranquila. O vento soprava, as velas estavam cheias e a tripulação navegava sem preocupações. Até que o mar começou a tremer...': 'Era una noche tranquila. El viento soplaba, las velas estaban llenas y la tripulación navegaba sin preocupaciones. Hasta que el mar empezó a temblar...',
  'Do fundo das águas surgiu uma criatura colossal. O Kraken! Em poucos instantes, o navio foi destruído e as almas da tripulação foram arrancadas de seus corpos.': 'Del fondo de las aguas surgió una criatura colosal. ¡El Kraken! En pocos instantes, el barco fue destruido y las almas de la tripulación fueron arrancadas de sus cuerpos.',
  'Quando o capitão despertou, estava sozinho. Diante dele, apenas um oceano desconhecido e dez territórios amaldiçoados. Sua tripulação ainda podia ser salva. Mas o tempo estava acabando...': 'Cuando el capitán despertó, estaba solo. Ante él, solo un océano desconocido y diez territorios malditos. Su tripulación aún podía salvarse. Pero el tiempo se acababa...',
  'Uma a uma, as almas subiram das profundezas como pequenas estrelas e retornaram ao navio. A tripulação estava completa novamente. Depois de tantas aventuras, o capitão finalmente tinha seus amigos de volta.': 'Una a una, las almas subieron de las profundidades como pequeñas estrellas y volvieron al barco. La tripulación estaba completa otra vez. Después de tantas aventuras, el capitán por fin tenía a sus amigos de vuelta.',
  'Mas o oceano nunca fica em silêncio por muito tempo...': 'Pero el océano nunca se queda en silencio por mucho tiempo...',
  'Ilha dos Corais': 'Isla de los Corales', 'Gruta das Brumas': 'Gruta de las Brumas', 'Rochedo Verde': 'Peñasco Verde', 'Recife dos Dentes': 'Arrecife de los Dientes', 'Praia do Tesouro': 'Playa del Tesoro',
  'Águas Faiscantes': 'Aguas Chispeantes', 'Salão Afogado': 'Salón Ahogado', 'Mar Gelado': 'Mar Helado', 'Pântano das Velas': 'Pantano de las Velas', 'Abismo das Almas': 'Abismo de las Almas',
  'Cozinheiro': 'el Cocinero', 'Imediato': 'el Segundo de a bordo', 'Vigia': 'el Vigía', 'Artilheiro': 'el Artillero', 'Tesoureiro': 'el Tesorero', 'Carpinteiro': 'el Carpintero',
  'Grumete': 'el Grumete', 'Navegadora': 'la Navegante', 'Médico': 'el Médico', 'Todas as almas': 'Todas las almas',
  'Uma bela canção atravessa a névoa. Na Ilha dos Corais, uma sereia traiçoeira mantém a alma do nosso cozinheiro presa dentro de uma concha encantada. Não se deixe enganar por sua voz!': 'Una bella canción atraviesa la niebla. En la Isla de los Corales, una sirena traicionera tiene el alma de nuestro cocinero atrapada en una concha encantada. ¡No te dejes engañar por su voz!',
  'O cozinheiro está livre! Prometeu preparar um banquete para todos. Só fez uma exigência: nada de peixe no cardápio!': '¡El cocinero está libre! Prometió preparar un banquete para todos. Solo puso una condición: ¡nada de pescado en el menú!',
  'Dentro da gruta existe um navio que não deveria mais navegar. Seu capitão, uma alma condenada, mantém nosso imediato acorrentado ao leme. Prepare-se para enfrentar os mortos!': 'Dentro de la gruta hay un barco que ya no debería navegar. Su capitán, un alma condenada, tiene a nuestro segundo encadenado al timón. ¡Prepárate para enfrentar a los muertos!',
  'O imediato está de volta! Entre os destroços, encontrou um mapa antigo que aponta para o Rochedo Verde.': '¡El segundo está de vuelta! Entre los restos encontró un mapa antiguo que apunta al Peñasco Verde.',
  'No alto do Rochedo Verde vive uma tartaruga com mil anos de mau humor. Ela guarda a alma do nosso vigia e não parece disposta a receber visitas!': 'En lo alto del Peñasco Verde vive una tortuga con mil años de mal humor. Guarda el alma de nuestro vigía y no parece dispuesta a recibir visitas.',
  'O vigia está livre! Do alto do rochedo, avistou enormes barbatanas cortando o horizonte. Nosso próximo destino não parece nada amigável.': '¡El vigía está libre! Desde lo alto del peñasco vio enormes aletas cortando el horizonte. Nuestro próximo destino no parece nada amistoso.',
  'As barbatanas não eram de um peixe qualquer. Um tubarão monstruoso domina o Recife dos Dentes e mantém a alma do nosso artilheiro presa em seu território. E parece estar com muita fome!': 'Esas aletas no eran de un pez cualquiera. Un tiburón monstruoso domina el Arrecife de los Dientes y tiene el alma de nuestro artillero atrapada en su territorio. ¡Y parece tener mucha hambre!',
  'O artilheiro está de volta! Ao recuperar suas forças, promete colocar os canhões para trabalhar contra qualquer criatura que cruzar nosso caminho.': '¡El artillero está de vuelta! Al recuperar fuerzas, promete poner los cañones a trabajar contra cualquier criatura que se cruce en nuestro camino.',
  'Uma praia coberta de ouro e pedras preciosas! Mas não se engane: o Caranguejo Gigante protege cada moeda como se fosse sua própria vida. Entre os tesouros está a alma do nosso tesoureiro.': '¡Una playa cubierta de oro y piedras preciosas! Pero no te engañes: el Cangrejo Gigante protege cada moneda como si fuera su vida. Entre los tesoros está el alma de nuestro tesorero.',
  'O tesoureiro está livre! Já começou a contar as moedas recuperadas. Estranhamente, a contagem nunca termina... e ninguém parece disposto a ajudá-lo.': '¡El tesorero está libre! Ya empezó a contar las monedas recuperadas. Curiosamente, la cuenta nunca termina... y nadie parece dispuesto a ayudarlo.',
  'As águas brilham como se o próprio céu tivesse caído no oceano. Nas profundezas, uma enguia elétrica mantém a alma do nosso carpinteiro presa em uma corrente de energia.': 'Las aguas brillan como si el propio cielo hubiera caído al océano. En las profundidades, una anguila eléctrica tiene el alma de nuestro carpintero atrapada en una corriente de energía.',
  'O carpinteiro voltou! Depois de levar alguns choques, garante que consegue consertar o navio inteiro. Pelo menos agora temos alguém para cuidar do casco!': '¡El carpintero volvió! Después de unos cuantos calambrazos, asegura que puede arreglar el barco entero. ¡Por lo menos ahora alguien cuidará del casco!',
  'Nas profundezas existe um salão de baile onde a música nunca termina. Seu misterioso maestro aprisionou a alma do nosso grumete dentro de seu instrumento. Parece que alguém terá de interromper a apresentação!': 'En las profundidades hay un salón de baile donde la música nunca termina. Su misterioso maestro encerró el alma de nuestro grumete dentro de su instrumento. ¡Parece que alguien tendrá que interrumpir la función!',
  'O grumete está livre! Agora não para de assobiar a música daquele salão. Esperamos que isso passe antes de chegarmos ao próximo destino.': '¡El grumete está libre! Ahora no para de silbar la música de aquel salón. Esperamos que se le pase antes de llegar al próximo destino.',
  'No Mar Gelado vive uma baleia gigantesca. Dizem que ela engoliu embarcações inteiras e que carrega em seu interior a alma da nossa navegadora. Para resgatá-la, teremos de enfrentar o maior animal dos mares.': 'En el Mar Helado vive una ballena gigantesca. Dicen que se tragó barcos enteros y que lleva dentro el alma de nuestra navegante. Para rescatarla, tendremos que enfrentar al animal más grande de los mares.',
  'A navegadora está de volta! Com seus mapas e instrumentos, encontrou uma rota que não aparece em nenhuma carta náutica. Ela leva diretamente ao Pântano das Velas.': '¡La navegante está de vuelta! Con sus mapas e instrumentos encontró una ruta que no aparece en ninguna carta náutica. Lleva directo al Pantano de las Velas.',
  'No Pântano das Velas, uma bruxa costura bonecos com as almas dos marinheiros que captura. Entre suas criações está a alma do nosso médico. E dizem que ela já preparou um boneco com a sua aparência, capitão!': 'En el Pantano de las Velas, una bruja cose muñecos con las almas de los marineros que captura. Entre sus creaciones está el alma de nuestro médico. ¡Y dicen que ya preparó un muñeco con tu cara, capitán!',
  'O médico está livre! Mas a bruxa, antes de desaparecer, deixou um último aviso: "Todas as almas pertencem às profundezas. E seu verdadeiro carcereiro espera por você no abismo!"': '¡El médico está libre! Pero la bruja, antes de desaparecer, dejó un último aviso: "Todas las almas pertenecen a las profundidades. ¡Y tu verdadero carcelero te espera en el abismo!"',
  'Chegamos ao lugar onde tudo começou. No fundo do Abismo das Almas, o Kraken mantém a maldição que aprisionou nossa tripulação. Os lampiões que iluminam as profundezas são as almas que ainda aguardam libertação. Está na hora de acabar com isso, capitão!': 'Llegamos al lugar donde todo empezó. En el fondo del Abismo de las Almas, el Kraken mantiene la maldición que atrapó a nuestra tripulación. Los faroles que iluminan las profundidades son las almas que aún esperan ser liberadas. ¡Es hora de acabar con esto, capitán!',
  'Com a queda do Kraken, a maldição foi quebrada! Agora volte ao mapa: a tripulação está esperando por você.': '¡Con la caída del Kraken, la maldición se rompió! Ahora vuelve al mapa: la tripulación te está esperando.'
 },
 it: {
  'O Ataque': 'L\'Attacco', 'A Maldição': 'La Maledizione', 'A Promessa': 'La Promessa', 'O Reencontro': 'Il Ritorno', 'Continua...': 'Continua...',
  'Fim da jornada': 'Fine del viaggio', 'Continuar': 'Continua', 'Ver o mapa': 'Vedi la mappa', 'Resgatar:': 'Salva:', 'Resgatado:': 'Salvato:',
  'Era uma noite tranquila. O vento soprava, as velas estavam cheias e a tripulação navegava sem preocupações. Até que o mar começou a tremer...': 'Era una notte tranquilla. Il vento soffiava, le vele erano gonfie e la ciurma navigava senza pensieri. Finché il mare cominciò a tremare...',
  'Do fundo das águas surgiu uma criatura colossal. O Kraken! Em poucos instantes, o navio foi destruído e as almas da tripulação foram arrancadas de seus corpos.': 'Dal fondo delle acque emerse una creatura colossale. Il Kraken! In pochi istanti la nave fu distrutta e le anime della ciurma furono strappate dai loro corpi.',
  'Quando o capitão despertou, estava sozinho. Diante dele, apenas um oceano desconhecido e dez territórios amaldiçoados. Sua tripulação ainda podia ser salva. Mas o tempo estava acabando...': 'Quando il capitano si svegliò, era solo. Davanti a lui, soltanto un oceano sconosciuto e dieci terre maledette. La sua ciurma poteva ancora essere salvata. Ma il tempo stava per scadere...',
  'Uma a uma, as almas subiram das profundezas como pequenas estrelas e retornaram ao navio. A tripulação estava completa novamente. Depois de tantas aventuras, o capitão finalmente tinha seus amigos de volta.': 'Una dopo l\'altra, le anime risalirono dagli abissi come piccole stelle e tornarono sulla nave. La ciurma era di nuovo al completo. Dopo tante avventure, il capitano aveva finalmente di nuovo i suoi amici.',
  'Mas o oceano nunca fica em silêncio por muito tempo...': 'Ma l\'oceano non resta mai in silenzio a lungo...',
  'Ilha dos Corais': 'Isola dei Coralli', 'Gruta das Brumas': 'Grotta delle Nebbie', 'Rochedo Verde': 'Rupe Verde', 'Recife dos Dentes': 'Scogliera dei Denti', 'Praia do Tesouro': 'Spiaggia del Tesoro',
  'Águas Faiscantes': 'Acque Scintillanti', 'Salão Afogado': 'Salone Sommerso', 'Mar Gelado': 'Mare Gelato', 'Pântano das Velas': 'Palude delle Candele', 'Abismo das Almas': 'Abisso delle Anime',
  'Cozinheiro': 'il Cuoco', 'Imediato': 'il Secondo', 'Vigia': 'la Vedetta', 'Artilheiro': 'l\'Artigliere', 'Tesoureiro': 'il Tesoriere', 'Carpinteiro': 'il Carpentiere',
  'Grumete': 'il Mozzo', 'Navegadora': 'la Navigatrice', 'Médico': 'il Medico', 'Todas as almas': 'Tutte le anime',
  'Uma bela canção atravessa a névoa. Na Ilha dos Corais, uma sereia traiçoeira mantém a alma do nosso cozinheiro presa dentro de uma concha encantada. Não se deixe enganar por sua voz!': 'Una bella canzone attraversa la nebbia. Sull\'Isola dei Coralli, una sirena traditrice tiene l\'anima del nostro cuoco chiusa in una conchiglia incantata. Non farti ingannare dalla sua voce!',
  'O cozinheiro está livre! Prometeu preparar um banquete para todos. Só fez uma exigência: nada de peixe no cardápio!': 'Il cuoco è libero! Ha promesso un banchetto per tutti. Ha solo una condizione: niente pesce nel menù!',
  'Dentro da gruta existe um navio que não deveria mais navegar. Seu capitão, uma alma condenada, mantém nosso imediato acorrentado ao leme. Prepare-se para enfrentar os mortos!': 'Dentro la grotta c\'è una nave che non dovrebbe più navigare. Il suo capitano, un\'anima dannata, tiene il nostro secondo incatenato al timone. Preparati ad affrontare i morti!',
  'O imediato está de volta! Entre os destroços, encontrou um mapa antigo que aponta para o Rochedo Verde.': 'Il secondo è tornato! Tra i rottami ha trovato una vecchia mappa che indica la Rupe Verde.',
  'No alto do Rochedo Verde vive uma tartaruga com mil anos de mau humor. Ela guarda a alma do nosso vigia e não parece disposta a receber visitas!': 'In cima alla Rupe Verde vive una tartaruga con mille anni di malumore. Custodisce l\'anima della nostra vedetta e non sembra gradire le visite!',
  'O vigia está livre! Do alto do rochedo, avistou enormes barbatanas cortando o horizonte. Nosso próximo destino não parece nada amigável.': 'La vedetta è libera! Dall\'alto della rupe ha avvistato enormi pinne che tagliano l\'orizzonte. La prossima meta non sembra affatto amichevole.',
  'As barbatanas não eram de um peixe qualquer. Um tubarão monstruoso domina o Recife dos Dentes e mantém a alma do nosso artilheiro presa em seu território. E parece estar com muita fome!': 'Quelle pinne non erano di un pesce qualunque. Uno squalo mostruoso domina la Scogliera dei Denti e tiene prigioniera l\'anima del nostro artigliere. E sembra molto affamato!',
  'O artilheiro está de volta! Ao recuperar suas forças, promete colocar os canhões para trabalhar contra qualquer criatura que cruzar nosso caminho.': 'L\'artigliere è tornato! Appena riprese le forze, promette di far lavorare i cannoni contro qualsiasi creatura sulla nostra rotta.',
  'Uma praia coberta de ouro e pedras preciosas! Mas não se engane: o Caranguejo Gigante protege cada moeda como se fosse sua própria vida. Entre os tesouros está a alma do nosso tesoureiro.': 'Una spiaggia coperta d\'oro e pietre preziose! Ma attenzione: il Granchio Gigante difende ogni moneta come la propria vita. Tra i tesori c\'è l\'anima del nostro tesoriere.',
  'O tesoureiro está livre! Já começou a contar as moedas recuperadas. Estranhamente, a contagem nunca termina... e ninguém parece disposto a ajudá-lo.': 'Il tesoriere è libero! Ha già cominciato a contare le monete recuperate. Stranamente, il conto non finisce mai... e nessuno sembra voler aiutarlo.',
  'As águas brilham como se o próprio céu tivesse caído no oceano. Nas profundezas, uma enguia elétrica mantém a alma do nosso carpinteiro presa em uma corrente de energia.': 'Le acque brillano come se il cielo stesso fosse caduto nell\'oceano. Negli abissi, un\'anguilla elettrica tiene l\'anima del nostro carpentiere prigioniera in una corrente di energia.',
  'O carpinteiro voltou! Depois de levar alguns choques, garante que consegue consertar o navio inteiro. Pelo menos agora temos alguém para cuidar do casco!': 'Il carpentiere è tornato! Dopo qualche scossa, giura di poter aggiustare tutta la nave. Almeno ora qualcuno si occuperà dello scafo!',
  'Nas profundezas existe um salão de baile onde a música nunca termina. Seu misterioso maestro aprisionou a alma do nosso grumete dentro de seu instrumento. Parece que alguém terá de interromper a apresentação!': 'Negli abissi c\'è una sala da ballo dove la musica non finisce mai. Il suo misterioso maestro ha imprigionato l\'anima del nostro mozzo nel suo strumento. Sembra che qualcuno dovrà interrompere lo spettacolo!',
  'O grumete está livre! Agora não para de assobiar a música daquele salão. Esperamos que isso passe antes de chegarmos ao próximo destino.': 'Il mozzo è libero! Ora non smette di fischiettare la musica di quella sala. Speriamo che gli passi prima della prossima meta.',
  'No Mar Gelado vive uma baleia gigantesca. Dizem que ela engoliu embarcações inteiras e que carrega em seu interior a alma da nossa navegadora. Para resgatá-la, teremos de enfrentar o maior animal dos mares.': 'Nel Mare Gelato vive una balena gigantesca. Si dice che abbia inghiottito navi intere e che porti dentro di sé l\'anima della nostra navigatrice. Per salvarla, dovremo affrontare l\'animale più grande dei mari.',
  'A navegadora está de volta! Com seus mapas e instrumentos, encontrou uma rota que não aparece em nenhuma carta náutica. Ela leva diretamente ao Pântano das Velas.': 'La navigatrice è tornata! Con mappe e strumenti ha trovato una rotta che non compare su nessuna carta nautica. Porta dritta alla Palude delle Candele.',
  'No Pântano das Velas, uma bruxa costura bonecos com as almas dos marinheiros que captura. Entre suas criações está a alma do nosso médico. E dizem que ela já preparou um boneco com a sua aparência, capitão!': 'Nella Palude delle Candele, una strega cuce bambole con le anime dei marinai che cattura. Tra le sue creazioni c\'è l\'anima del nostro medico. E dicono che abbia già preparato una bambola con la tua faccia, capitano!',
  'O médico está livre! Mas a bruxa, antes de desaparecer, deixou um último aviso: "Todas as almas pertencem às profundezas. E seu verdadeiro carcereiro espera por você no abismo!"': 'Il medico è libero! Ma la strega, prima di sparire, ha lasciato un ultimo avvertimento: "Tutte le anime appartengono agli abissi. E il tuo vero carceriere ti aspetta laggiù!"',
  'Chegamos ao lugar onde tudo começou. No fundo do Abismo das Almas, o Kraken mantém a maldição que aprisionou nossa tripulação. Os lampiões que iluminam as profundezas são as almas que ainda aguardam libertação. Está na hora de acabar com isso, capitão!': 'Siamo arrivati dove tutto è cominciato. In fondo all\'Abisso delle Anime, il Kraken custodisce la maledizione che ha imprigionato la nostra ciurma. Le lanterne che illuminano gli abissi sono le anime che aspettano ancora di essere liberate. È ora di farla finita, capitano!',
  'Com a queda do Kraken, a maldição foi quebrada! Agora volte ao mapa: a tripulação está esperando por você.': 'Con la caduta del Kraken, la maledizione è spezzata! Ora torna alla mappa: la ciurma ti aspetta.'
 },
 fr: {
  'O Ataque': 'L\'Attaque', 'A Maldição': 'La Malédiction', 'A Promessa': 'La Promesse', 'O Reencontro': 'Les Retrouvailles', 'Continua...': 'À suivre...',
  'Fim da jornada': 'Fin du voyage', 'Continuar': 'Continuer', 'Ver o mapa': 'Voir la carte', 'Resgatar:': 'Sauver :', 'Resgatado:': 'Sauvé :',
  'Era uma noite tranquila. O vento soprava, as velas estavam cheias e a tripulação navegava sem preocupações. Até que o mar começou a tremer...': 'C\'était une nuit tranquille. Le vent soufflait, les voiles étaient gonflées et l\'équipage naviguait sans souci. Jusqu\'à ce que la mer se mette à trembler...',
  'Do fundo das águas surgiu uma criatura colossal. O Kraken! Em poucos instantes, o navio foi destruído e as almas da tripulação foram arrancadas de seus corpos.': 'Des profondeurs surgit une créature colossale. Le Kraken ! En quelques instants, le navire fut détruit et les âmes de l\'équipage arrachées à leurs corps.',
  'Quando o capitão despertou, estava sozinho. Diante dele, apenas um oceano desconhecido e dez territórios amaldiçoados. Sua tripulação ainda podia ser salva. Mas o tempo estava acabando...': 'Quand le capitaine se réveilla, il était seul. Devant lui, seulement un océan inconnu et dix territoires maudits. Son équipage pouvait encore être sauvé. Mais le temps pressait...',
  'Uma a uma, as almas subiram das profundezas como pequenas estrelas e retornaram ao navio. A tripulação estava completa novamente. Depois de tantas aventuras, o capitão finalmente tinha seus amigos de volta.': 'Une à une, les âmes remontèrent des profondeurs comme de petites étoiles et revinrent sur le navire. L\'équipage était de nouveau au complet. Après tant d\'aventures, le capitaine avait enfin retrouvé ses amis.',
  'Mas o oceano nunca fica em silêncio por muito tempo...': 'Mais l\'océan ne reste jamais silencieux bien longtemps...',
  'Ilha dos Corais': 'Île des Coraux', 'Gruta das Brumas': 'Grotte des Brumes', 'Rochedo Verde': 'Rocher Vert', 'Recife dos Dentes': 'Récif des Dents', 'Praia do Tesouro': 'Plage du Trésor',
  'Águas Faiscantes': 'Eaux Étincelantes', 'Salão Afogado': 'Salle Engloutie', 'Mar Gelado': 'Mer Gelée', 'Pântano das Velas': 'Marais des Bougies', 'Abismo das Almas': 'Abîme des Âmes',
  'Cozinheiro': 'le Cuisinier', 'Imediato': 'le Second', 'Vigia': 'la Vigie', 'Artilheiro': 'le Canonnier', 'Tesoureiro': 'le Trésorier', 'Carpinteiro': 'le Charpentier',
  'Grumete': 'le Mousse', 'Navegadora': 'la Navigatrice', 'Médico': 'le Médecin', 'Todas as almas': 'Toutes les âmes',
  'Uma bela canção atravessa a névoa. Na Ilha dos Corais, uma sereia traiçoeira mantém a alma do nosso cozinheiro presa dentro de uma concha encantada. Não se deixe enganar por sua voz!': 'Un beau chant traverse la brume. Sur l\'Île des Coraux, une sirène perfide garde l\'âme de notre cuisinier prisonnière d\'un coquillage enchanté. Ne te laisse pas tromper par sa voix !',
  'O cozinheiro está livre! Prometeu preparar um banquete para todos. Só fez uma exigência: nada de peixe no cardápio!': 'Le cuisinier est libre ! Il a promis un festin pour tous. Une seule exigence : pas de poisson au menu !',
  'Dentro da gruta existe um navio que não deveria mais navegar. Seu capitão, uma alma condenada, mantém nosso imediato acorrentado ao leme. Prepare-se para enfrentar os mortos!': 'Dans la grotte se trouve un navire qui ne devrait plus naviguer. Son capitaine, une âme damnée, garde notre second enchaîné à la barre. Prépare-toi à affronter les morts !',
  'O imediato está de volta! Entre os destroços, encontrou um mapa antigo que aponta para o Rochedo Verde.': 'Le second est de retour ! Parmi les débris, il a trouvé une vieille carte qui mène au Rocher Vert.',
  'No alto do Rochedo Verde vive uma tartaruga com mil anos de mau humor. Ela guarda a alma do nosso vigia e não parece disposta a receber visitas!': 'Au sommet du Rocher Vert vit une tortue avec mille ans de mauvaise humeur. Elle garde l\'âme de notre vigie et ne semble pas aimer les visites !',
  'O vigia está livre! Do alto do rochedo, avistou enormes barbatanas cortando o horizonte. Nosso próximo destino não parece nada amigável.': 'La vigie est libre ! Du haut du rocher, elle a aperçu d\'énormes ailerons fendre l\'horizon. Notre prochaine escale n\'a rien d\'accueillant.',
  'As barbatanas não eram de um peixe qualquer. Um tubarão monstruoso domina o Recife dos Dentes e mantém a alma do nosso artilheiro presa em seu território. E parece estar com muita fome!': 'Ces ailerons n\'étaient pas ceux d\'un poisson ordinaire. Un requin monstrueux règne sur le Récif des Dents et retient l\'âme de notre canonnier. Et il a l\'air d\'avoir très faim !',
  'O artilheiro está de volta! Ao recuperar suas forças, promete colocar os canhões para trabalhar contra qualquer criatura que cruzar nosso caminho.': 'Le canonnier est de retour ! Une fois ses forces revenues, il promet de faire parler les canons contre toute créature sur notre route.',
  'Uma praia coberta de ouro e pedras preciosas! Mas não se engane: o Caranguejo Gigante protege cada moeda como se fosse sua própria vida. Entre os tesouros está a alma do nosso tesoureiro.': 'Une plage couverte d\'or et de pierres précieuses ! Mais attention : le Crabe Géant protège chaque pièce comme sa propre vie. Parmi les trésors se trouve l\'âme de notre trésorier.',
  'O tesoureiro está livre! Já começou a contar as moedas recuperadas. Estranhamente, a contagem nunca termina... e ninguém parece disposto a ajudá-lo.': 'Le trésorier est libre ! Il a déjà commencé à compter les pièces récupérées. Étrangement, le compte ne finit jamais... et personne ne veut l\'aider.',
  'As águas brilham como se o próprio céu tivesse caído no oceano. Nas profundezas, uma enguia elétrica mantém a alma do nosso carpinteiro presa em uma corrente de energia.': 'Les eaux brillent comme si le ciel lui-même était tombé dans l\'océan. Dans les profondeurs, une anguille électrique retient l\'âme de notre charpentier dans un courant d\'énergie.',
  'O carpinteiro voltou! Depois de levar alguns choques, garante que consegue consertar o navio inteiro. Pelo menos agora temos alguém para cuidar do casco!': 'Le charpentier est revenu ! Après quelques décharges, il jure pouvoir réparer tout le navire. Au moins, quelqu\'un s\'occupera de la coque !',
  'Nas profundezas existe um salão de baile onde a música nunca termina. Seu misterioso maestro aprisionou a alma do nosso grumete dentro de seu instrumento. Parece que alguém terá de interromper a apresentação!': 'Dans les profondeurs se cache une salle de bal où la musique ne s\'arrête jamais. Son mystérieux chef d\'orchestre a enfermé l\'âme de notre mousse dans son instrument. Il va falloir interrompre le spectacle !',
  'O grumete está livre! Agora não para de assobiar a música daquele salão. Esperamos que isso passe antes de chegarmos ao próximo destino.': 'Le mousse est libre ! Maintenant il n\'arrête pas de siffler la musique de cette salle. Espérons que ça lui passe avant la prochaine escale.',
  'No Mar Gelado vive uma baleia gigantesca. Dizem que ela engoliu embarcações inteiras e que carrega em seu interior a alma da nossa navegadora. Para resgatá-la, teremos de enfrentar o maior animal dos mares.': 'Dans la Mer Gelée vit une baleine gigantesque. On dit qu\'elle a avalé des navires entiers et qu\'elle porte en elle l\'âme de notre navigatrice. Pour la sauver, il faudra affronter le plus grand animal des mers.',
  'A navegadora está de volta! Com seus mapas e instrumentos, encontrou uma rota que não aparece em nenhuma carta náutica. Ela leva diretamente ao Pântano das Velas.': 'La navigatrice est de retour ! Avec ses cartes et ses instruments, elle a trouvé une route qui n\'apparaît sur aucune carte marine. Elle mène tout droit au Marais des Bougies.',
  'No Pântano das Velas, uma bruxa costura bonecos com as almas dos marinheiros que captura. Entre suas criações está a alma do nosso médico. E dizem que ela já preparou um boneco com a sua aparência, capitão!': 'Dans le Marais des Bougies, une sorcière coud des poupées avec les âmes des marins qu\'elle capture. Parmi ses créations se trouve l\'âme de notre médecin. Et on dit qu\'elle a déjà une poupée à ton image, capitaine !',
  'O médico está livre! Mas a bruxa, antes de desaparecer, deixou um último aviso: "Todas as almas pertencem às profundezas. E seu verdadeiro carcereiro espera por você no abismo!"': 'Le médecin est libre ! Mais avant de disparaître, la sorcière a laissé un dernier avertissement : « Toutes les âmes appartiennent aux profondeurs. Et ton vrai geôlier t\'attend dans l\'abîme ! »',
  'Chegamos ao lugar onde tudo começou. No fundo do Abismo das Almas, o Kraken mantém a maldição que aprisionou nossa tripulação. Os lampiões que iluminam as profundezas são as almas que ainda aguardam libertação. Está na hora de acabar com isso, capitão!': 'Nous voici là où tout a commencé. Au fond de l\'Abîme des Âmes, le Kraken entretient la malédiction qui a emprisonné notre équipage. Les lanternes qui éclairent les profondeurs sont les âmes qui attendent encore d\'être libérées. Il est temps d\'en finir, capitaine !',
  'Com a queda do Kraken, a maldição foi quebrada! Agora volte ao mapa: a tripulação está esperando por você.': 'Avec la chute du Kraken, la malédiction est brisée ! Retourne à la carte : l\'équipage t\'attend.'
 },
 ja: {
  'O Ataque': '襲撃', 'A Maldição': 'のろい', 'A Promessa': 'ちかい', 'O Reencontro': '再会', 'Continua...': 'つづく…',
  'Fim da jornada': '旅の終わり', 'Continuar': 'つぎへ', 'Ver o mapa': '地図を見る', 'Resgatar:': '救出：', 'Resgatado:': '救出ずみ：',
  'Era uma noite tranquila. O vento soprava, as velas estavam cheias e a tripulação navegava sem preocupações. Até que o mar começou a tremer...': 'しずかな夜だった。風がふき、帆はいっぱいにふくらみ、船員たちはのんびり航海していた。海がふるえだすまでは…',
  'Do fundo das águas surgiu uma criatura colossal. O Kraken! Em poucos instantes, o navio foi destruído e as almas da tripulação foram arrancadas de seus corpos.': '海の底から巨大な怪物があらわれた。クラーケンだ！あっというまに船はこわされ、船員たちの魂は体からうばわれてしまった。',
  'Quando o capitão despertou, estava sozinho. Diante dele, apenas um oceano desconhecido e dez territórios amaldiçoados. Sua tripulação ainda podia ser salva. Mas o tempo estava acabando...': '船長が目をさますと、ひとりぼっちだった。目の前には見知らぬ海と、のろわれた十の土地だけ。仲間はまだ救える。でも時間はもうあまりない…',
  'Uma a uma, as almas subiram das profundezas como pequenas estrelas e retornaram ao navio. A tripulação estava completa novamente. Depois de tantas aventuras, o capitão finalmente tinha seus amigos de volta.': '魂はひとつ、またひとつと小さな星のように海の底からのぼり、船へもどってきた。船員はふたたび全員そろった。長い冒険のすえ、船長はついに仲間をとりもどしたのだ。',
  'Mas o oceano nunca fica em silêncio por muito tempo...': 'でも、海がしずかなままでいることは、そう長くない…',
  'Ilha dos Corais': 'サンゴの島', 'Gruta das Brumas': '霧の洞くつ', 'Rochedo Verde': 'みどりの岩山', 'Recife dos Dentes': 'キバの岩礁', 'Praia do Tesouro': '宝の浜',
  'Águas Faiscantes': '火花の海', 'Salão Afogado': '沈んだ大広間', 'Mar Gelado': '氷の海', 'Pântano das Velas': 'ろうそくの沼', 'Abismo das Almas': '魂の深淵',
  'Cozinheiro': 'コック', 'Imediato': '副船長', 'Vigia': '見張り番', 'Artilheiro': '砲手', 'Tesoureiro': '会計係', 'Carpinteiro': '船大工',
  'Grumete': '見習い', 'Navegadora': '航海士', 'Médico': '船医', 'Todas as almas': 'すべての魂',
  'Uma bela canção atravessa a névoa. Na Ilha dos Corais, uma sereia traiçoeira mantém a alma do nosso cozinheiro presa dentro de uma concha encantada. Não se deixe enganar por sua voz!': '霧のむこうから美しい歌がきこえる。サンゴの島では、ずるがしこい人魚がコックの魂を魔法の貝にとじこめている。その声にだまされるな！',
  'O cozinheiro está livre! Prometeu preparar um banquete para todos. Só fez uma exigência: nada de peixe no cardápio!': 'コックが自由になった！みんなにごちそうを作ると約束した。条件はひとつだけ。メニューに魚はなし！',
  'Dentro da gruta existe um navio que não deveria mais navegar. Seu capitão, uma alma condenada, mantém nosso imediato acorrentado ao leme. Prepare-se para enfrentar os mortos!': '洞くつの中には、もう走るはずのない船がある。その船長はのろわれた魂で、副船長を舵にくさりでつないでいる。死者とたたかう覚悟をしろ！',
  'O imediato está de volta! Entre os destroços, encontrou um mapa antigo que aponta para o Rochedo Verde.': '副船長がもどった！がれきの中で、みどりの岩山をしめす古い地図を見つけた。',
  'No alto do Rochedo Verde vive uma tartaruga com mil anos de mau humor. Ela guarda a alma do nosso vigia e não parece disposta a receber visitas!': 'みどりの岩山のてっぺんには、千年ふきげんなカメがすんでいる。見張り番の魂をまもっていて、客をむかえる気はなさそうだ！',
  'O vigia está livre! Do alto do rochedo, avistou enormes barbatanas cortando o horizonte. Nosso próximo destino não parece nada amigável.': '見張り番が自由になった！岩山の上から、水平線をきりさく大きなヒレを見つけた。つぎの行き先は、ぜんぜんやさしくなさそうだ。',
  'As barbatanas não eram de um peixe qualquer. Um tubarão monstruoso domina o Recife dos Dentes e mantém a alma do nosso artilheiro presa em seu território. E parece estar com muita fome!': 'あのヒレはただの魚じゃなかった。怪物ザメがキバの岩礁をしはいし、砲手の魂をとじこめている。しかも、すごくおなかがすいているようだ！',
  'O artilheiro está de volta! Ao recuperar suas forças, promete colocar os canhões para trabalhar contra qualquer criatura que cruzar nosso caminho.': '砲手がもどった！元気になったら、行く手をじゃまする怪物には大砲をおみまいすると約束した。',
  'Uma praia coberta de ouro e pedras preciosas! Mas não se engane: o Caranguejo Gigante protege cada moeda como se fosse sua própria vida. Entre os tesouros está a alma do nosso tesoureiro.': '金と宝石でうめつくされた浜！でも油断するな。巨大ガニはコイン一枚まで命がけでまもる。宝の中に会計係の魂がある。',
  'O tesoureiro está livre! Já começou a contar as moedas recuperadas. Estranhamente, a contagem nunca termina... e ninguém parece disposto a ajudá-lo.': '会計係が自由になった！とりもどしたコインをもう数えはじめた。ふしぎなことに、数えおわらない…そして手つだう人はだれもいない。',
  'As águas brilham como se o próprio céu tivesse caído no oceano. Nas profundezas, uma enguia elétrica mantém a alma do nosso carpinteiro presa em uma corrente de energia.': '空が海におちてきたように水がかがやいている。海の底では、電気ウナギが船大工の魂を電流の中にとじこめている。',
  'O carpinteiro voltou! Depois de levar alguns choques, garante que consegue consertar o navio inteiro. Pelo menos agora temos alguém para cuidar do casco!': '船大工がもどった！何度かしびれたあと、船ぜんぶをなおせるといいはっている。これで船体のめんどうを見る人ができた！',
  'Nas profundezas existe um salão de baile onde a música nunca termina. Seu misterioso maestro aprisionou a alma do nosso grumete dentro de seu instrumento. Parece que alguém terá de interromper a apresentação!': '海の底には音楽がおわらない舞踏会の大広間がある。なぞの指揮者が見習いの魂を楽器にとじこめた。だれかが演奏をとめなければ！',
  'O grumete está livre! Agora não para de assobiar a música daquele salão. Esperamos que isso passe antes de chegarmos ao próximo destino.': '見習いが自由になった！でもあの大広間の曲を口笛でふきつづけている。つぎの行き先につくまでにおさまるといいが。',
  'No Mar Gelado vive uma baleia gigantesca. Dizem que ela engoliu embarcações inteiras e que carrega em seu interior a alma da nossa navegadora. Para resgatá-la, teremos de enfrentar o maior animal dos mares.': '氷の海には巨大なクジラがすんでいる。船をまるごとのみこみ、そのおなかに航海士の魂があるという。救うには、海でいちばん大きな生き物とたたかうしかない。',
  'A navegadora está de volta! Com seus mapas e instrumentos, encontrou uma rota que não aparece em nenhuma carta náutica. Ela leva diretamente ao Pântano das Velas.': '航海士がもどった！地図と道具で、どの海図にものっていない航路を見つけた。それはろうそくの沼へまっすぐつづいている。',
  'No Pântano das Velas, uma bruxa costura bonecos com as almas dos marinheiros que captura. Entre suas criações está a alma do nosso médico. E dizem que ela já preparou um boneco com a sua aparência, capitão!': 'ろうそくの沼では、魔女がつかまえた船乗りの魂で人形をぬっている。その中に船医の魂もある。しかも船長、あなたそっくりの人形ももうできているらしい！',
  'O médico está livre! Mas a bruxa, antes de desaparecer, deixou um último aviso: "Todas as almas pertencem às profundezas. E seu verdadeiro carcereiro espera por você no abismo!"': '船医が自由になった！でも魔女は消えるまえに、さいごの言葉をのこした。「すべての魂は深海のもの。本当の番人は深淵でおまえを待っている！」',
  'Chegamos ao lugar onde tudo começou. No fundo do Abismo das Almas, o Kraken mantém a maldição que aprisionou nossa tripulação. Os lampiões que iluminam as profundezas são as almas que ainda aguardam libertação. Está na hora de acabar com isso, capitão!': 'すべてがはじまった場所にたどりついた。魂の深淵の底で、クラーケンが仲間をとじこめたのろいをまもっている。深海をてらすランプは、まだ自由を待つ魂たちだ。終わりにしよう、船長！',
  'Com a queda do Kraken, a maldição foi quebrada! Agora volte ao mapa: a tripulação está esperando por você.': 'クラーケンがたおれ、のろいはとけた！地図にもどろう。仲間たちが待っている。'
 }
};
for (const l in HIST_TR) if (typeof TRADUCOES !== 'undefined' && TRADUCOES[l]) Object.assign(TRADUCOES[l], HIST_TR[l]);

// ---------- cartão do fim de partida na vitória do modo história (chamado pelo game.js) ----------
// x = centro; y0 = topo do cartão; o ouro é desenhado pelo game.js embaixo
function fimCardHistoria(cx, y0, cw, ch) {
    const H_ = histIlha(ilhaAtual);
    uiTxt('Pontos', cx - 34, y0 + 30, 20, '#6a4220', '#F4E6BC', FONTE_TXT, 3);
    uiTxt(String(score), cx + 40, y0 + 30, 28, '#4a2a10', '#F4E6BC', FONTE_NUM, 4);
    ctx.strokeStyle = 'rgba(90,55,20,0.6)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(cx - cw * 0.3, y0 + 50); ctx.lineTo(cx + cw * 0.3, y0 + 50); ctx.stroke();
    const areaW = cw * 0.84, top = y0 + 60, areaH = ch - 60 - 56;
    let fs = 17, linhas, lh;
    for (let k = 0; k < 14; k++) {
        ctx.font = 'italic ' + fs + 'px ' + FONTE_LIVRO;
        linhas = livroLinhas(H_.depois, areaW); lh = fs * 1.25;
        if (linhas.length * lh <= areaH) break;
        fs *= 0.93;
    }
    ctx.font = 'italic ' + fs + 'px ' + FONTE_LIVRO;
    ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillStyle = '#3a2410';
    const y1 = top + (areaH - linhas.length * lh) / 2;
    linhas.forEach((l, n) => ctx.fillText(l, cx, y1 + n * lh));
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
