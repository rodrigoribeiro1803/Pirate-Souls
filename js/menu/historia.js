// ============================================================
// HISTÓRIA DO MODO HISTÓRIA — Capítulo 1: "As Ilhas Amaldiçoadas"
// (segue a Bíblia Narrativa de 16-12-2026; carrega depois do ilhas.js; textos e traduções ficam todos aqui)
//
// - Prólogo: livro de 6 páginas, aparece só na 1ª vez que entra no Modo História.
// - Pergaminho: ao tocar numa ilha aberta, mostra o lugar, o chefe, o texto de antes e qual fragmento
//   do disco de bronze está na ilha; o botão "Zarpar!" começa a ilha.
// - Vitória: o cartão de "Ilha conquistada!" mostra a frase de depois e o disco recebendo a peça nova;
//   no mapa, a ilha vencida ganha a pecinha de bronze brilhando.
// - Aviso da Bruxa: ao vencer a Bruxa pela 1ª vez, abre um livro de 3 páginas ao voltar ao mapa.
// - Final: ao vencer o Kraken pela 1ª vez, abre o livro do final (5 páginas) ao voltar ao mapa.
// - O livrinho no canto do mapa relê tudo o que já foi desbloqueado (prólogo, aviso, final).
// - SEM LAMPIÕES (regra da Bíblia). O Navegador aparece sem nunca revelar quem é.
//
// CHEFE NOVO: acrescentar a linha dele em HIST_ILHAS (e as traduções em HIST_TR).
//
// Artes do livro: assets/images/historia/<img> (720x960). Sem a arte, usa a imagem provisória "prov"
// (caminho dentro de assets/images/).
// ============================================================

const HIST_CAB_PROLOGO = 'As Ilhas Amaldiçoadas', HIST_CAB_BRUXA = 'O Aviso da Bruxa', HIST_CAB_FINAL = 'Fim do Capítulo 1';
const HIST_ABERTURA = [
    { cab: HIST_CAB_PROLOGO, img: 'prologo-1.jpg', zoom: 1.05, prov: 'historia/abertura-3.jpg',
      texto: "Jasper sempre soube que tinha nascido para o mar. Enquanto os outros jovens do porto sonhavam com terra firme, ele passava as noites estudando cartas náuticas e ouvindo as histórias dos velhos marinheiros." },
    { cab: HIST_CAB_PROLOGO, img: 'prologo-2.jpg', zoom: 1.05, prov: 'modos/modo-dificil.jpg',
      texto: "Mas algo estava mudando nos mares. Navios sumiam sem deixar rastro, bússolas giravam enlouquecidas e, em noites sem vento, ondas gigantes surgiam do nada. Até os marinheiros mais corajosos tinham medo de zarpar." },
    { cab: HIST_CAB_PROLOGO, img: 'prologo-3.jpg', zoom: 1.05, prov: 'ilhas/ilhas-fundo.jpg',
      texto: "Na taverna, todos falavam de um arquipélago de dez ilhas amaldiçoadas. Uma sereia que encantava tripulações inteiras, um capitão que navegava mesmo depois de morto... e, no fundo de tudo, algo enorme se mexendo nas profundezas." },
    { cab: HIST_CAB_PROLOGO, img: 'prologo-4.jpg', prov: 'ilhas/chegada-fantasma.jpg',
      texto: "Naquela noite, um estranho surgiu no cais envolto em névoa. O rosto ficava escondido sob o chapéu e a gola do casaco. Sem dizer quem era, ele estendeu uma carta náutica antiga, com dez ilhas marcadas em tinta vermelha." },
    { cab: HIST_CAB_PROLOGO, img: 'prologo-5.jpg', prov: 'historia/abertura-3.jpg',
      texto: "\"Você vai precisar disto, Jasper. Comece pela Ilha dos Corais... e não dê ouvidos à canção. Pode me chamar de Navegador.\" E sumiu na névoa. Só então Jasper percebeu: nunca tinha dito seu nome a ninguém naquele porto." },
    { cab: HIST_CAB_PROLOGO, img: 'prologo-6.jpg', zoom: 1.05, prov: 'historia/abertura-1.jpg',
      texto: "Ao amanhecer, Jasper içou as velas. Ninguém acreditava que um único pirata pudesse enfrentar as Ilhas Amaldiçoadas. Mas Jasper nunca foi muito bom em ouvir conselhos sensatos. A aventura estava só começando!" },
];
// livro que abre ao vencer a Bruxa pela 1ª vez
const HIST_BRUXA = [
    { cab: HIST_CAB_BRUXA, img: 'bruxa-1.jpg', zoom: 1.08, prov: 'ilhas/chegada-bruxa.jpg',
      texto: "Mesmo derrotada, a Bruxa Vodu começou a rir no meio de seus bonecos. \"Você acha que fui eu quem amaldiçoou estes mares, pirata? Eu só escuto o que o oceano sussurra.\"" },
    { cab: HIST_CAB_BRUXA, img: 'bruxa-2.jpg', zoom: 1.06, prov: 'ilhas/chegada-bruxa.jpg',
      texto: "Ela jogou ossos e conchas no caldeirão, e a fumaça mostrou uma visão: templos enormes no fundo do mar, colunas de mármore e olhos antigos se abrindo na escuridão." },
    { cab: HIST_CAB_BRUXA, img: 'bruxa-3.jpg', prov: 'ilhas/chegada-bruxa.jpg',
      texto: "\"Algo muito antigo está despertando. As criaturas destas ilhas estão apenas inquietas, como bichos antes da tempestade. Desça ao abismo, pirata. O Kraken guarda a última peça do disco.\"" },
];
const HIST_FINAL = [
    { cab: HIST_CAB_FINAL, img: 'fim-1.jpg', zoom: 1.05, prov: 'ilhas/chegada-kraken.jpg',
      texto: "O Kraken afundou de volta para as profundezas, e um silêncio enorme tomou conta do oceano. Pela primeira vez em muito tempo, o mar das Ilhas Amaldiçoadas ficou calmo." },
    { cab: HIST_CAB_FINAL, img: 'fim-2.jpg', zoom: 1.07, prov: 'modos/modo-historia.jpg',
      texto: "Entre os destroços que o monstro deixou para trás, Jasper encontrou a última peça do disco de bronze. Quando as dez partes se encaixaram, as gravuras começaram a brilhar." },
    { cab: HIST_CAB_FINAL, img: 'fim-3.jpg', zoom: 1.06, prov: 'ilhas/ilhas-fundo.jpg',
      texto: "O disco revelou um mapa diferente de qualquer outro: ilhas com templos de mármore, montanhas sagradas e símbolos de deuses antigos. No centro, uma inscrição: \"O Mapa dos Deuses\"." },
    { cab: HIST_CAB_FINAL, img: 'fim-4.jpg', zoom: 1.04, prov: 'ilhas/chegada-fantasma.jpg',
      texto: "No alto de um rochedo, uma figura de chapéu observava em silêncio. \"Agora começa de verdade, Jasper\", murmurou o Navegador. Quando Jasper olhou para trás, não havia ninguém lá." },
    { cab: HIST_CAB_FINAL, img: 'fim-5.jpg', zoom: 1.1, prov: 'modos/modo-infinito.jpg',
      texto: "As Ilhas Amaldiçoadas eram só o começo. Em algum lugar além do horizonte, onde os mitos gregos são reais, o Mapa dos Deuses espera por Jasper. O Capítulo 2 chega em breve!" },
];

// lugar = nome da região; antes = pergaminho; depois = cartão de vitória. Cada ilha guarda 1 dos 10 fragmentos do disco de bronze.
const HIST_ILHAS = {
    sereia: { lugar: "Ilha dos Corais",
        antes: "Uma canção doce atravessa a névoa, como o Navegador avisou. Na Ilha dos Corais, uma sereia atrai navios para os recifes com sua voz encantada. Tape os ouvidos e segure firme o leme, Jasper!",
        depois: "A canção silenciou. Entre os corais, Jasper encontrou um estranho pedaço de bronze coberto de gravuras antigas. Parece fazer parte de algo maior..." },
    fantasma: { lugar: "Gruta das Brumas",
        antes: "Dentro da gruta navega um navio que não deveria mais existir. Seu capitão continua no leme mesmo depois da morte, preso a algo que aconteceu há muito tempo. E ele não gosta nada de visitas!",
        depois: "O Capitão Fantasma finalmente descansou. No diário de bordo, uma frase se repetia em todas as páginas: \"O mar acordou.\" Entre as folhas, outro pedaço de bronze." },
    tartaruga: { lugar: "Rochedo Verde",
        antes: "A Tartaruga Anciã é mais velha que qualquer mapa. Dizem que ela guarda um segredo esquecido e que pouquíssimos mortais conseguiram impressioná-la. Prepare-se para uma conversa difícil... e para muitos cocos!",
        depois: "A tartaruga aceitou a derrota com toda a calma do mundo. \"Faz mil anos que o mar não fica tão inquieto\", disse ela, antes de entregar o fragmento de bronze que guardava no casco." },
    tubarao: { lugar: "Recife dos Dentes",
        antes: "Barbatanas enormes cortam a água em volta do Recife dos Dentes. O tubarão que domina estas águas ataca qualquer barco que se aproxime. Rápido, feroz e sempre com fome!",
        depois: "O tubarão fugiu para o fundo. Presa entre os dentes que ele perdeu no recife, brilhava mais uma peça de bronze. Já são quatro, e as gravuras começam a se encaixar." },
    caranguejo: { lugar: "Praia do Tesouro",
        antes: "Uma praia coberta de ouro e pedras preciosas! O Caranguejo Gigante protege cada moeda como se fosse a própria vida. E, no meio do tesouro, alguma coisa brilha de um jeito diferente...",
        depois: "No meio de tanto ouro, o objeto mais valioso era um velho pedaço de bronze. O caranguejo o guardava como seu maior tesouro, sem nem saber o que era." },
    enguia: { lugar: "Águas Faiscantes",
        antes: "As águas brilham como se o céu tivesse caído no oceano. Uma enguia elétrica transformou a região numa armadilha de choques. Quem entra aqui sai, no mínimo, com o cabelo em pé!",
        depois: "As faíscas se apagaram. Jasper percebeu que a enguia não atacava por maldade: ela fugia de algo que vinha das profundezas. Na toca dela, outro fragmento de bronze." },
    musico: { lugar: "Salão Afogado",
        antes: "Nas profundezas existe um salão onde a música nunca termina. O Músico das Almas rege uma orquestra de fantasmas e hipnotiza quem escuta sua melodia. Alguém precisa interromper esse espetáculo!",
        depois: "A última nota ecoou e o salão ficou em silêncio. Sobre a estante de partituras estava mais um fragmento, gravado com a mesma melodia que o Músico tocava sem parar." },
    baleia: { lugar: "Mar Gelado",
        antes: "No Mar Gelado vive a Baleia Branca, uma lenda mais antiga que qualquer navio. Ela não parece malvada... mas não deixa ninguém passar. Prepare-se para enfrentar o maior animal dos mares!",
        depois: "A Baleia Branca mergulhou em paz e deixou um fragmento de bronze boiando entre o gelo. Na névoa, um bote passou ao longe. O Navegador acenou: \"A Bruxa está esperando por você, Jasper.\"" },
    bruxa: { lugar: "Pântano das Velas",
        antes: "No Pântano das Velas vive a Bruxa Vodu, que conhece forças antigas e magias proibidas. Dizem que ela já costurou um boneco com a sua cara, Jasper. Cuidado com os alfinetes!",
        depois: "\"Você ainda não entendeu, pirata\", riu a Bruxa, entregando o fragmento que escondia num boneco. \"Eu não amaldiçoei estes mares. Volte ao mapa... e eu lhe mostro o que está despertando.\"" },
    kraken: { lugar: "Abismo Sem Fundo",
        antes: "As pistas apontam para o abismo. O Kraken, a criatura mais temida dos sete mares, guarda a última peça do disco. Lá embaixo, só pérolas gigantes iluminam a escuridão, e ele vai tentar fechar cada uma delas. Hora de acabar com isso!",
        depois: "O Kraken afundou na escuridão e, entre os destroços, brilha a última peça do disco. Volte ao mapa: o disco está pronto para revelar seu segredo." },
};
function histIlha(i) { return HIST_ILHAS[ILHAS[i].chefe] || { lugar: '', antes: '', depois: '' }; }
function histFraseVitoria() { return histIlha(ilhaAtual).depois; }

// ---------- estado ----------
let histAberturaVista = (() => { try { return localStorage.getItem('pirateHistAbertura') === '1'; } catch (e) { return false; } })();
let histFinalPendente = false;   // venceu a última ilha agora: mostra o final ao chegar no mapa
let histBruxaPendente = false;   // venceu a Bruxa agora: mostra o Aviso da Bruxa ao chegar no mapa (ilhas.js liga)
let histAbrirIlha = -1;          // "Próxima ilha" na tela de vitória: abre o pergaminho dessa ilha ao chegar no mapa
let histPerg = null;             // pergaminho aberto no mapa: { i, t }
let histLivro = null;            // livro da abertura / do final: { pags, pag, vira, fim }
let histUltimo = 0, histArrasto = null, histAvisoT = -9;

const histImgs = {};
function histImg(p) {
    if (!histImgs[p.img]) { const im = new Image(); im.src = 'assets/images/historia/' + p.img; histImgs[p.img] = im; }
    if (ilhasOk(histImgs[p.img])) return histImgs[p.img];
    if (!p.prov) return null;                                       // provisório: outra imagem do jogo
    if (!histImgs[p.prov]) { const im = new Image(); im.src = 'assets/images/' + p.prov; histImgs[p.prov] = im; }
    return ilhasOk(histImgs[p.prov]) ? histImgs[p.prov] : null;
}

// ---------- disco de bronze (10 fragmentos, 1 por ilha) ----------
// x, y = centro; r = raio; tem(k) diz se a peça k já foi achada; brilha = peça em destaque (-1 = nenhuma)
function histDisco(x, y, r, tem, brilha) {
    const N = 10, rc = r * 0.3;
    ctx.save();
    ctx.lineJoin = 'round';
    if (brilha >= 0) {                                              // brilho dourado em volta
        const f = 0.85 + 0.15 * Math.sin(clock * 4);
        const g = ctx.createRadialGradient(x, y, r * 0.5, x, y, r * 1.6 * f);
        g.addColorStop(0, 'rgba(255,214,110,0.5)'); g.addColorStop(1, 'rgba(255,214,110,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 1.6 * f, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = 'rgba(40,24,12,0.55)'; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();   // encaixe vazio
    for (let k = 0; k < N; k++) {
        const a0 = -Math.PI / 2 + k * Math.PI * 2 / N + 0.035, a1 = a0 + Math.PI * 2 / N - 0.07;
        ctx.beginPath(); ctx.arc(x, y, r * 0.95, a0, a1); ctx.arc(x, y, rc + r * 0.04, a1, a0, true); ctx.closePath();
        if (tem(k)) {
            const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.1, x, y, r);
            g.addColorStop(0, k === brilha ? '#FFE9A0' : '#F1C46A'); g.addColorStop(1, '#9A5A1E');
            ctx.fillStyle = g; ctx.fill();
            ctx.strokeStyle = '#4a2a10'; ctx.lineWidth = Math.max(1, r * 0.04); ctx.stroke();
            const am = (a0 + a1) / 2, rm = (r * 0.95 + rc) / 2;     // gravura: risquinho + ponto
            ctx.strokeStyle = 'rgba(80,40,10,0.7)'; ctx.lineWidth = Math.max(1, r * 0.035);
            ctx.beginPath(); ctx.moveTo(x + Math.cos(am - 0.18) * rm, y + Math.sin(am - 0.18) * rm); ctx.lineTo(x + Math.cos(am + 0.18) * rm, y + Math.sin(am + 0.18) * rm); ctx.stroke();
            ctx.fillStyle = 'rgba(80,40,10,0.7)'; ctx.beginPath(); ctx.arc(x + Math.cos(am) * r * 0.82, y + Math.sin(am) * r * 0.82, Math.max(1, r * 0.035), 0, Math.PI * 2); ctx.fill();
        } else {
            ctx.setLineDash([Math.max(2, r * 0.08), Math.max(2, r * 0.07)]);
            ctx.strokeStyle = 'rgba(246,235,200,0.45)'; ctx.lineWidth = Math.max(1, r * 0.03); ctx.stroke();
            ctx.setLineDash([]);
        }
    }
    // miolo com um tridente gravado (pista dos deuses do mar)
    const gm = ctx.createRadialGradient(x - rc * 0.3, y - rc * 0.3, 1, x, y, rc);
    gm.addColorStop(0, '#E8B860'); gm.addColorStop(1, '#7A4416');
    ctx.fillStyle = gm; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = Math.max(1.5, r * 0.05);
    ctx.beginPath(); ctx.arc(x, y, rc, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#4a2408'; ctx.lineWidth = Math.max(1, rc * 0.12); ctx.lineCap = 'round';
    const t = rc * 0.62;
    ctx.beginPath();
    ctx.moveTo(x, y + t); ctx.lineTo(x, y - t);
    ctx.moveTo(x - t * 0.55, y - t * 0.7); ctx.quadraticCurveTo(x - t * 0.55, y - t * 0.05, x, y - t * 0.05); ctx.quadraticCurveTo(x + t * 0.55, y - t * 0.05, x + t * 0.55, y - t * 0.7);
    ctx.stroke();
    ctx.lineWidth = Math.max(2, r * 0.07); ctx.strokeStyle = '#2a1a10';
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
}
// uma pecinha do disco sozinha (no mapa, ao lado da ilha vencida)
function histPeca(x, y, s) {
    ctx.save();
    const f = 0.85 + 0.15 * Math.sin(clock * 3 + x);
    const g = ctx.createRadialGradient(x, y, 0, x, y, s * 0.9 * f);
    g.addColorStop(0, 'rgba(255,214,110,0.55)'); g.addColorStop(1, 'rgba(255,214,110,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, s * 0.9 * f, 0, Math.PI * 2); ctx.fill();
    const R = s * 0.95, a0 = -Math.PI / 2 - 0.36, a1 = -Math.PI / 2 + 0.36, cy = y + R * 0.62;
    ctx.beginPath(); ctx.arc(x, cy, R, a0, a1); ctx.arc(x, cy, R * 0.32, a1, a0, true); ctx.closePath();
    const gb = ctx.createLinearGradient(x, cy - R, x, cy - R * 0.3);
    gb.addColorStop(0, '#FFE39A'); gb.addColorStop(1, '#A8662A');
    ctx.fillStyle = gb; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = Math.max(2, s * 0.07); ctx.lineJoin = 'round';
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(80,40,10,0.75)'; ctx.lineWidth = Math.max(1, s * 0.04);
    ctx.beginPath(); ctx.moveTo(x - R * 0.12, cy - R * 0.68); ctx.lineTo(x + R * 0.12, cy - R * 0.68); ctx.stroke();
    ctx.restore();
}
function histTemPeca(k) { return ilhaVencida(k); }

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
function histLivroCompleto() {   // tudo o que já foi desbloqueado, na ordem da história
    const v = ilhasVencidas();
    return HIST_ABERTURA.concat(v.includes('bruxa') ? HIST_BRUXA : [], v.includes('kraken') ? HIST_FINAL : []);
}
function histRelerAbertura() { trocaTela('historia', 'fade', () => histLivroAbre(histLivroCompleto(), () => trocaTela('ilhas', 'fade'))); }
function histLivroAbre(pags, fim) { histLivro = { pags: pags, pag: 0, vira: null, fim: fim }; histUltimo = 0; }

// chamado pelo ilhasDesenha: coisas que esperam o mapa terminar de aparecer
function histNoMapa() {
    if (transOcupada()) return;
    if (histBruxaPendente) {   // a festa da ilha nova recomeça ao voltar do livro
        histBruxaPendente = false;
        trocaTela('historia', 'fade', () => histLivroAbre(HIST_BRUXA, () => trocaTela('ilhas', 'fade', () => { ilhasNovaT = 0; })));
        return;
    }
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
    if (vencida) histPeca(P.x + P.w * 0.84, P.y + 18 + ih * 0.55, ih * 0.36);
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
    const qr = Math.min(26, P.w * 0.07);   // raio do disquinho de bronze
    const areaW = P.w * 0.82, top = y + 12, quemY = P.bt.y - Math.min(40, P.h * 0.07) - qr * 0.6, areaH = quemY - 22 - qr * 0.9 - top;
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
    // fragmento do disco que está nesta ilha (dourado e brilhando se já foi achado)
    const qs = Math.min(19, P.w * 0.05);
    ctx.font = qs + 'px ' + FONTE_TXT;
    const rot = 'Fragmento do disco', num = (i + 1) + '/' + ILHAS.length;
    const w1 = ctx.measureText(typeof tr === 'function' ? tr(rot) : rot).width;
    ctx.font = qs + 'px ' + FONTE_NUM; const w2 = ctx.measureText(num).width;
    const ic = qr * 2.3, lx = cxp - (ic + w1 + qs * 0.4 + w2) / 2;
    histDisco(lx + qr, quemY, qr, histTemPeca, vencida ? i : -1);
    if (!vencida) {   // contorno pulsando na peça que falta
        const a0 = -Math.PI / 2 + i * Math.PI * 2 / 10, a1 = a0 + Math.PI * 2 / 10;
        ctx.save(); ctx.strokeStyle = 'rgba(255,225,140,' + (0.55 + 0.45 * Math.sin(clock * 5)) + ')'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(lx + qr, quemY, qr * 0.95, a0, a1); ctx.arc(lx + qr, quemY, qr * 0.34, a1, a0, true); ctx.closePath(); ctx.stroke(); ctx.restore();
    }
    uiTxt(rot, lx + ic + w1 / 2, quemY + 1, qs, vencida ? '#1E6A4A' : '#5a3a1a', '#F4E6BC', FONTE_TXT, 3);
    uiTxt(num, lx + ic + w1 + qs * 0.4 + w2 / 2, quemY + 1, qs, '#6a1a0e', '#F4E6BC', FONTE_NUM, 3);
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

// botão do livrinho no canto do mapa das ilhas (reler a história desbloqueada)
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
// geometria do livro com as setas afastadas das bolinhas de página (pedido dele 16-12: estavam coladas)
function histPasso() { return histLivro && histLivro.pags.length > 9 ? 12 : 16; }   // distância entre as bolinhas
function histGeom() {
    const G = livroGeom(), n = histLivro ? histLivro.pags.length : 1;
    const meio = (n - 1) / 2 * histPasso() + 6;              // metade da fila de bolinhas
    const d = Math.min(W / 2 - 34, Math.max(70, meio + G.prev.r + 22));
    G.prev = Object.assign({}, G.prev, { x: W / 2 - d }); G.next = Object.assign({}, G.next, { x: W / 2 + d });
    return G;
}
function histLivroFim() { const L = histLivro; if (!L) return; const f = L.fim; histLivro = null; sfx('toque'); if (f) f(); }
function histTap(x, y) {
    const L = histLivro; if (!L) return;
    const G = histGeom();
    if (Math.hypot(x - G.close.x, y - G.close.y) < G.close.r + 12) { histLivroFim(); return; }   // pular
    if (Math.hypot(x - G.prev.x, y - G.prev.y) < G.prev.r + 12) { histVirar(-1); return; }
    if (Math.hypot(x - G.next.x, y - G.next.y) < G.next.r + 12) { histVirar(1); return; }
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
    const G = histGeom(), B = G.B;
    const pCab = L.pags[L.vira ? L.vira.para : L.pag];
    const cabTxt = pCab && pCab.cab ? pCab.cab : HIST_CAB_PROLOGO;
    let cabTam = Math.min(W * 0.09, 36);
    ctx.font = cabTam + 'px ' + FONTE_TXT;
    const cabW = ctx.measureText(typeof tr === 'function' ? tr(cabTxt) : cabTxt).width + 8;
    if (cabW > W * 0.92) cabTam *= W * 0.92 / cabW;
    uiTxt(cabTxt, W / 2, Math.max(36, B.y - 34), cabTam, '#FFE9A8', '#2a1a10', FONTE_TXT, 7);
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
        const u = Math.min(1, L.vira.t / HIST_VIRA_T), e = u * u * (3 - 2 * u);
        const { de, para } = L.vira, frente = para > de;
        const A = frente ? de : para, Z = frente ? para : de;   // A = a página dupla da esquerda do livro, Z = a seguinte
        // a folha que vira tem a página da direita de A de um lado e a da esquerda de Z do outro (folha.js)
        if (!L.vira.fotos) L.vira.fotos = [folhaFoto(0, G.dir, () => histPagDir(A, G)), folhaFoto(1, G.esq, () => histPagEsq(Z, G))];
        histPagEsq(A, G); histPagDir(Z, G);
        folhaVira(G.dir, frente ? e : 1 - e, L.vira.fotos[0], L.vira.fotos[1]);
        if (u >= 1) { L.pag = para; L.vira = null; }
    } else { histPagEsq(L.pag, G); histPagDir(L.pag, G); }
    if (!L.vira) { ctx.fillStyle = 'rgba(20,10,4,0.6)'; ctx.fillRect(G.gx - 1.5, G.S.y, 3, G.S.h); }   // lombada (some enquanto a folha passa)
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
        ctx.beginPath(); ctx.arc(W / 2 + (n - (L.pags.length - 1) / 2) * histPasso(), G.prev.y, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    uiBotaoFechar(G.close.x, G.close.y, G.close.r);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
// papel das páginas e sombra da lombada (próprios do livro da história; antes vinham do livro de modos, que virou cartões)
const HIST_VIRA_T = 0.75;   // segundos para virar uma página
function histPapel(R, G) {
    const g = ctx.createRadialGradient(R.x + R.w / 2, R.y + R.h / 2, R.w * 0.2, R.x + R.w / 2, R.y + R.h / 2, R.h * 0.75);
    g.addColorStop(0, '#F6E8C2'); g.addColorStop(1, '#D9BC84');
    ctx.fillStyle = g; ctx.fillRect(R.x, R.y, R.w, R.h);
}
function histSombra(R, G) {
    const esq = R.x < G.gx - 1;
    const sg = ctx.createLinearGradient(G.gx, 0, esq ? G.gx - R.w * 0.22 : G.gx + R.w * 0.22, 0);
    sg.addColorStop(0, 'rgba(20,10,4,0.5)'); sg.addColorStop(1, 'rgba(20,10,4,0)');
    ctx.fillStyle = sg; ctx.fillRect(R.x, R.y, R.w, R.h);
    ctx.strokeStyle = 'rgba(60,35,15,0.5)'; ctx.lineWidth = 3;
    rrect(R.x + 1.5, R.y + 1.5, R.w - 3, R.h - 3, 4); ctx.stroke();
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
    histPapel(R, G);
    if (ilhasOk(im)) {   // zoom da página: corta a margem clara pintada em algumas artes
        const sc = Math.max(R.w / im.naturalWidth, R.h / im.naturalHeight) * (p.zoom || 1), iw = im.naturalWidth * sc, ih = im.naturalHeight * sc;
        ctx.drawImage(im, R.x + (R.w - iw) / 2, R.y + (R.h - ih) / 2, iw, ih);
        ctx.fillStyle = 'rgba(232,206,150,0.15)'; ctx.fillRect(R.x, R.y, R.w, R.h);
    }
    histSombra(R, G);
    ctx.restore();
}
function histPagDir(i, G) {
    const L = histLivro, p = L.pags[i], R = G.dir;
    ctx.save();
    histPapel(R, G);
    const cx = R.x + R.w / 2, pw = R.w * 0.86;
    // (sem título e sem botão desde 15-12, pedido dele: o texto ocupa a página e vira-se pelas setas)
    const areaW = pw * 0.92, top = R.y + R.h * 0.08, areaH = R.h * 0.84;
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
    // enfeite no fim do texto: traço - losango - traço
    const oy = Math.min(R.y + R.h - 18, top + linhas.length * lh + fs * 0.9), ow = Math.min(areaW * 0.32, 60);
    ctx.strokeStyle = 'rgba(106,26,14,0.65)'; ctx.fillStyle = 'rgba(106,26,14,0.75)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(cx - ow, oy); ctx.lineTo(cx - 7, oy); ctx.moveTo(cx + 7, oy); ctx.lineTo(cx + ow, oy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, oy - 4.5); ctx.lineTo(cx + 4.5, oy); ctx.lineTo(cx, oy + 4.5); ctx.lineTo(cx - 4.5, oy); ctx.closePath(); ctx.fill();
    histSombra(R, G);
    ctx.restore();
}

// ============================================================
// TRADUÇÕES dos textos da história (juntadas na tabela do idioma.js)
// ============================================================
// ---------- Chegada na ilha (2026-12-15) ----------
// Antes do chefe, a partida na ilha usa o mar de sempre, mas com a ilha do mapa no horizonte (por cima da ilha
// genérica do fundo) e um clima próprio. Quando o chefe chega, o fundo dele cobre tudo (chefes.js).
// Arte final opcional: assets/images/ilhas/chegada-<chefe>.jpg (tela inteira, 941x1672); se existir, substitui ilha + tinta.
const CHEGADA = {
    sereia:     { tinta: 'rgba(255,150,190,0.10)', clima: 'bolhas' },
    fantasma:   { tinta: 'rgba(30,60,55,0.30)',    clima: 'nevoa' },
    tartaruga:  { tinta: 'rgba(120,200,90,0.08)',  clima: 'folhas' },
    tubarao:    { tinta: 'rgba(30,55,85,0.18)',    clima: 'garoa' },
    caranguejo: { tinta: 'rgba(255,200,90,0.12)',  clima: 'brilhos' },
    enguia:     { tinta: 'rgba(15,35,85,0.32)',    clima: 'faiscas' },
    musico:     { tinta: 'rgba(80,35,115,0.28)',   clima: 'notas' },
    baleia:     { tinta: 'rgba(200,230,255,0.25)', clima: 'neve' },
    bruxa:      { tinta: 'rgba(45,75,25,0.32)',    clima: 'vagalumes' },
    kraken:     { tinta: 'rgba(15,8,35,0.40)',     clima: 'chuva' }
};
const CHEGADA_LARG = 560;      // largura da ilha no horizonte (pixels da imagem do mar, que tem 941)
const CHEGADA_AFUNDA = 0.2;    // quanto da ilha fica abaixo da linha do horizonte
const CHEGADA_FILTRO = 'saturate(0.85) brightness(0.95) contrast(0.92)';   // um pouco apagada, de longe
const chegadaArte = {};
function chegadaAtiva() { return state === 'play' && typeof modoJogo !== 'undefined' && modoJogo === 'historia' && ILHAS[ilhaAtual]; }
function chegadaArteDe(id) {
    if (!(id in chegadaArte)) { const im = new Image(); im.src = 'assets/images/ilhas/chegada-' + id + '.jpg'; chegadaArte[id] = im; }
    const im = chegadaArte[id]; return im.complete && im.naturalWidth ? im : null;
}
function chegadaBase() { return chegadaAtiva() ? chegadaArteDe(ILHAS[ilhaAtual].chefe) : null; }   // arte de chegada (o fundo-mar.js usa no lugar do mar)
function chegadaIlha(ctx, t) {   // chamado pelo fundo-mar.js (sem arte de chegada), já na escala da imagem do mar
    if (!chegadaAtiva()) return;
    const id = ILHAS[ilhaAtual].chefe;
    const im = ilhasImgs[id]; if (!ilhasOk(im)) return;
    const w = CHEGADA_LARG, h = w * im.naturalHeight / im.naturalWidth;
    const x = (SEA_W - w) / 2, y = SEA_HORIZON + h * CHEGADA_AFUNDA - h + Math.sin(t * 0.7) * 2;
    desenhaFiltrada(im, CHEGADA_FILTRO, x, y, w, h);
}
function chegadaClima() {
    if (!chegadaAtiva()) return;
    const id = ILHAS[ilhaAtual].chefe, C = CHEGADA[id]; if (!C) return;
    if (!chegadaArteDe(id)) { ctx.fillStyle = C.tinta; ctx.fillRect(0, 0, W, H); }
    const t = clock, r1 = n => (Math.sin(n * 127.1) * 43758.5453) % 1, r = n => Math.abs(r1(n));
    const mar = H * 0.6;   // altura aproximada do horizonte na tela
    ctx.save();
    switch (C.clima) {
        case 'neve': ctx.fillStyle = 'rgba(255,255,255,0.85)';
            for (let i = 0; i < 70; i++) { const v = 25 + r(i) * 30, x = (r(i + 1) * W + Math.sin(t * 0.8 + i) * 18) % W, y = (r(i + 2) * H + t * v) % H;
                ctx.beginPath(); ctx.arc(x, y, 1.2 + r(i + 3) * 2.2, 0, 6.28); ctx.fill(); } break;
        case 'chuva': case 'garoa': { const forte = C.clima === 'chuva';
            ctx.strokeStyle = forte ? 'rgba(200,215,240,0.45)' : 'rgba(220,230,245,0.3)'; ctx.lineWidth = forte ? 1.6 : 1.1;
            ctx.beginPath();
            for (let i = 0; i < (forte ? 90 : 40); i++) { const v = (forte ? 700 : 420) + r(i) * 200, x = (r(i + 1) * (W + 100) - t * v * 0.25) % (W + 100), y = (r(i + 2) * H + t * v) % H;
                const xx = x < 0 ? x + W + 100 : x; ctx.moveTo(xx, y); ctx.lineTo(xx - 5, y + (forte ? 18 : 11)); }
            ctx.stroke();
            if (forte) { const f = (t % 7.3); if (f < 0.12 || (f > 0.2 && f < 0.27)) { ctx.fillStyle = 'rgba(220,225,255,0.18)'; ctx.fillRect(0, 0, W, H); } }   // relâmpago
            break; }
        case 'bolhas': ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 1.5;
            for (let i = 0; i < 22; i++) { const v = 20 + r(i) * 25, x = r(i + 1) * W + Math.sin(t * 1.5 + i) * 8, y = H - ((r(i + 2) * H + t * v) % (H - mar * 0.9));
                ctx.beginPath(); ctx.arc(x, y, 2 + r(i + 3) * 4, 0, 6.28); ctx.stroke(); } break;
        case 'nevoa':
            for (let i = 0; i < 6; i++) { const x = ((r(i) * W + t * (10 + i * 3)) % (W + 300)) - 150, y = mar - 40 + r(i + 1) * 160, rr = 120 + r(i + 2) * 90;
                const g = ctx.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, 'rgba(200,235,215,0.22)'); g.addColorStop(1, 'rgba(200,235,215,0)');
                ctx.fillStyle = g; ctx.fillRect(x - rr, y - rr, rr * 2, rr * 2); } break;
        case 'folhas':
            for (let i = 0; i < 14; i++) { const v = 30 + r(i) * 25, x = (r(i + 1) * W + Math.sin(t + i) * 30) % W, y = (r(i + 2) * H + t * v) % H;
                ctx.save(); ctx.translate(x, y); ctx.rotate(t * (1 + r(i + 3)) + i); ctx.fillStyle = i % 3 ? 'rgba(90,160,60,0.75)' : 'rgba(150,190,70,0.75)';
                ctx.beginPath(); ctx.ellipse(0, 0, 6, 2.6, 0, 0, 6.28); ctx.fill(); ctx.restore(); } break;
        case 'brilhos':
            for (let i = 0; i < 18; i++) { const a = Math.max(0, Math.sin(t * (1.5 + r(i) * 2) + i * 3)); if (a < 0.2) continue;
                const x = r(i + 1) * W, y = mar + r(i + 2) * (H - mar) * 0.5, s = 2 + a * 4;
                ctx.fillStyle = 'rgba(255,230,140,' + a * 0.9 + ')'; ctx.beginPath();
                ctx.moveTo(x, y - s * 2); ctx.lineTo(x + s * 0.5, y); ctx.lineTo(x, y + s * 2); ctx.lineTo(x - s * 0.5, y); ctx.closePath(); ctx.fill();
                ctx.beginPath(); ctx.moveTo(x - s * 2, y); ctx.lineTo(x, y + s * 0.5); ctx.lineTo(x + s * 2, y); ctx.lineTo(x, y - s * 0.5); ctx.closePath(); ctx.fill(); } break;
        case 'faiscas': ctx.strokeStyle = 'rgba(150,220,255,0.85)'; ctx.lineWidth = 2; ctx.shadowColor = '#7FD8FF'; ctx.shadowBlur = 8;
            for (let i = 0; i < 6; i++) { const ciclo = 1.3 + r(i) * 1.5, k = Math.floor(t / ciclo), f = (t % ciclo) / ciclo; if (f > 0.12) continue;
                const x = r(i * 7 + k) * W, y = mar - 60 + r(i * 3 + k + 1) * 220; ctx.beginPath(); ctx.moveTo(x, y);
                for (let j = 1; j < 5; j++) ctx.lineTo(x + (r(i + j + k) - 0.5) * 30, y + j * 9); ctx.stroke(); } break;
        case 'notas': ctx.fillStyle = 'rgba(205,170,255,0.55)'; ctx.font = '22px serif'; ctx.textAlign = 'center';
            for (let i = 0; i < 12; i++) { const v = 18 + r(i) * 16, x = r(i + 1) * W + Math.sin(t + i) * 14, y = H - ((r(i + 2) * H + t * v) % H);
                ctx.fillText(i % 2 ? '♪' : '♫', x, y); } break;
        case 'vagalumes':
            for (let i = 0; i < 16; i++) { const x = r(i) * W + Math.sin(t * 0.7 + i * 2) * 30, y = mar - 120 + r(i + 1) * 260 + Math.cos(t * 0.9 + i) * 20, a = 0.35 + 0.65 * Math.max(0, Math.sin(t * 2 + i * 1.7));
                const g = ctx.createRadialGradient(x, y, 0, x, y, 9); g.addColorStop(0, 'rgba(200,255,120,' + a + ')'); g.addColorStop(1, 'rgba(200,255,120,0)');
                ctx.fillStyle = g; ctx.fillRect(x - 9, y - 9, 18, 18); } break;
    }
    ctx.restore();
}

// ---------- Tutorial da 1ª ilha (2026-12-15) ----------
// Só na 1ª vez ('pirateTutorial'): o 1º barril para no alto, uma mãozinha desenha o símbolo dele no meio da tela
// e nada mais nasce até o jogador estourar esse barril.
const TUT_Y = 0.3;          // altura (fração da tela) onde o 1º barril para e espera
const TUT_TRACO = 1.6;      // segundos que a mãozinha leva para desenhar o símbolo
const TUT_PAUSA = 0.8;      // pausa antes de repetir
let tut = null, tutBravoT = -9;
function tutFeito() { try { return localStorage.getItem('pirateTutorial') === '1'; } catch (e) { return true; } }
function tutTick(dt) {
    if (modoJogo !== 'historia' || ilhaAtual !== 0 || tutFeito()) { tut = null; return false; }
    if (tut && !enemies.includes(tut.alvo)) {
        if (score > 0) {   // estourou o barril: pronto!
            try { localStorage.setItem('pirateTutorial', '1'); } catch (e) { }
            tut = null; tutBravoT = clock; sfx('toque');
            return false;
        }
        tut = null;        // a partida recomeçou
    }
    if (!tut) {
        const e = enemies.find(e => !e.kind);
        if (!e) return false;   // deixa nascer o 1º barril
        tut = { alvo: e, t: 0, mostra: false };
    }
    if (!tut.mostra && tut.alvo.y >= H * TUT_Y) { tut.mostra = true; tut.t = 0; tut.y = tut.alvo.y; sfx('tutorialDica'); }
    if (tut.mostra) { tut.t += dt; tut.alvo.y = tut.y; }   // segura o barril parado (o 'parada' é zerado pelo musico.js)
    return true;   // segura os outros barris
}
function tutDesenha() {
    if (paused) return;
    if (clock - tutBravoT < 1.4) {   // "Muito bem!" depois do 1º estouro
        ctx.save(); ctx.globalAlpha = Math.min(1, (1.4 - (clock - tutBravoT)) * 3);
        uiTxt('Muito bem!', W / 2, H * 0.42 - (clock - tutBravoT) * 20, Math.min(W * 0.1, 40), '#FFE9A8', '#2a1a10', FONTE_TXT, 7);
        ctx.restore();
    }
    if (!tut || !tut.mostra || over) return;
    const P = SYMBOL_PATHS[tut.alvo.sym]; if (!P) return;
    ctx.save();
    ctx.globalAlpha = Math.min(1, tut.t * 3) * (drawing ? 0.35 : 1);
    const ty = tut.alvo.y - 70, tam = Math.min(W * 0.058, 24);
    uiTxt('Desenhe o símbolo do barril', W / 2, ty, tam, '#FFE9A8', '#2a1a10', FONTE_TXT, 6);
    // o símbolo em tamanho grande, no meio da tela
    let x0 = 1, x1 = 0, y0 = 1, y1 = 0;
    for (const [x, y] of P) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const box = Math.min(W * 0.5, 190), esc = box / Math.max(x1 - x0, y1 - y0), cx = W / 2, cy = H * 0.56;
    const pt = k => ({ x: cx + (P[k][0] - (x0 + x1) / 2) * esc, y: cy + (P[k][1] - (y0 + y1) / 2) * esc });
    const ciclo = tut.t % (TUT_TRACO + TUT_PAUSA), u = Math.min(1, ciclo / TUT_TRACO);
    const fim = u * (P.length - 1), kf = Math.floor(fim);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    // caminho inteiro, apagado e tracejado
    ctx.setLineDash([2, 14]); ctx.strokeStyle = 'rgba(246,235,200,0.55)'; ctx.lineWidth = 6;
    ctx.beginPath(); for (let k = 0; k < P.length; k++) { const q = pt(k); k ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); } ctx.stroke();
    ctx.setLineDash([]);
    // parte já desenhada pela mãozinha
    const ponta = (() => { const a = pt(kf), b = pt(Math.min(P.length - 1, kf + 1)), f = fim - kf; return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f }; })();
    for (const [cor, lw] of [['rgba(42,26,16,0.8)', 13], ['#FFF4D6', 8]]) {
        ctx.strokeStyle = cor; ctx.lineWidth = lw;
        ctx.beginPath(); for (let k = 0; k <= kf; k++) { const q = pt(k); k ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); } ctx.lineTo(ponta.x, ponta.y); ctx.stroke();
    }
    // mãozinha (o dedo fica na ponta do traço)
    if (ciclo < TUT_TRACO + 0.4) {
        ctx.font = '46px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
        ctx.fillText('👆', ponta.x + 6, ponta.y - 4);
    }
    uiTxt('em qualquer lugar da tela', W / 2, cy + box / 2 + 34, tam * 0.8, '#F6EBC8', '#2a1a10', FONTE_TXT, 5);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.restore();
}

const HIST_TR = {
 en: {
  "Novos capítulos em breve...": "New chapters coming soon...",
  "Capítulo 1": "Chapter 1",
  "Desenhe o símbolo do barril": "Draw the barrel's symbol",
  "em qualquer lugar da tela": "anywhere on the screen",
  "Muito bem!": "Well done!",
  "Fim do Capítulo 1": "End of Chapter 1",
  "Ilha dos Corais": "Coral Island",
  "Gruta das Brumas": "Misty Grotto",
  "Rochedo Verde": "Green Crag",
  "Recife dos Dentes": "Reef of Teeth",
  "Praia do Tesouro": "Treasure Beach",
  "Águas Faiscantes": "Sparkling Waters",
  "Salão Afogado": "Drowned Hall",
  "Mar Gelado": "Frozen Sea",
  "Pântano das Velas": "Candle Swamp",
  "Jasper sempre soube que tinha nascido para o mar. Enquanto os outros jovens do porto sonhavam com terra firme, ele passava as noites estudando cartas náuticas e ouvindo as histórias dos velhos marinheiros.": "Jasper always knew he was born for the sea. While the other youngsters at the port dreamed of solid ground, he spent his nights studying sea charts and listening to the old sailors' tales.",
  "Mas algo estava mudando nos mares. Navios sumiam sem deixar rastro, bússolas giravam enlouquecidas e, em noites sem vento, ondas gigantes surgiam do nada. Até os marinheiros mais corajosos tinham medo de zarpar.": "But something was changing in the seas. Ships vanished without a trace, compasses spun like mad and, on windless nights, giant waves rose out of nowhere. Even the bravest sailors were afraid to set sail.",
  "Na taverna, todos falavam de um arquipélago de dez ilhas amaldiçoadas. Uma sereia que encantava tripulações inteiras, um capitão que navegava mesmo depois de morto... e, no fundo de tudo, algo enorme se mexendo nas profundezas.": "At the tavern, everyone talked about an archipelago of ten cursed islands. A mermaid who bewitched whole crews, a captain who kept sailing even after death... and, beneath it all, something huge stirring in the depths.",
  "Naquela noite, um estranho surgiu no cais envolto em névoa. O rosto ficava escondido sob o chapéu e a gola do casaco. Sem dizer quem era, ele estendeu uma carta náutica antiga, com dez ilhas marcadas em tinta vermelha.": "That night, a stranger appeared on the dock, wrapped in fog. His face was hidden under his hat and the collar of his coat. Without saying who he was, he held out an old sea chart with ten islands marked in red ink.",
  "\"Você vai precisar disto, Jasper. Comece pela Ilha dos Corais... e não dê ouvidos à canção. Pode me chamar de Navegador.\" E sumiu na névoa. Só então Jasper percebeu: nunca tinha dito seu nome a ninguém naquele porto.": "\"You'll need this, Jasper. Start with Coral Island... and don't listen to the song. You can call me the Navigator.\" And he vanished into the fog. Only then did Jasper realize: he had never told anyone at that port his name.",
  "Ao amanhecer, Jasper içou as velas. Ninguém acreditava que um único pirata pudesse enfrentar as Ilhas Amaldiçoadas. Mas Jasper nunca foi muito bom em ouvir conselhos sensatos. A aventura estava só começando!": "At dawn, Jasper hoisted the sails. Nobody believed a single pirate could take on the Cursed Isles. But Jasper was never very good at listening to sensible advice. The adventure was only beginning!",
  "Mesmo derrotada, a Bruxa Vodu começou a rir no meio de seus bonecos. \"Você acha que fui eu quem amaldiçoou estes mares, pirata? Eu só escuto o que o oceano sussurra.\"": "Even in defeat, the Voodoo Witch began to laugh among her dolls. \"You think I'm the one who cursed these seas, pirate? I only listen to what the ocean whispers.\"",
  "Ela jogou ossos e conchas no caldeirão, e a fumaça mostrou uma visão: templos enormes no fundo do mar, colunas de mármore e olhos antigos se abrindo na escuridão.": "She tossed bones and shells into the cauldron, and the smoke showed a vision: enormous temples at the bottom of the sea, marble columns and ancient eyes opening in the dark.",
  "\"Algo muito antigo está despertando. As criaturas destas ilhas estão apenas inquietas, como bichos antes da tempestade. Desça ao abismo, pirata. O Kraken guarda a última peça do disco.\"": "\"Something very old is waking up. The creatures of these islands are just restless, like animals before a storm. Go down into the abyss, pirate. The Kraken guards the last piece of the disc.\"",
  "O Kraken afundou de volta para as profundezas, e um silêncio enorme tomou conta do oceano. Pela primeira vez em muito tempo, o mar das Ilhas Amaldiçoadas ficou calmo.": "The Kraken sank back into the depths, and a vast silence fell over the ocean. For the first time in a long while, the sea of the Cursed Isles was calm.",
  "Entre os destroços que o monstro deixou para trás, Jasper encontrou a última peça do disco de bronze. Quando as dez partes se encaixaram, as gravuras começaram a brilhar.": "Among the wreckage the monster left behind, Jasper found the last piece of the bronze disc. When all ten parts clicked together, the engravings began to glow.",
  "O disco revelou um mapa diferente de qualquer outro: ilhas com templos de mármore, montanhas sagradas e símbolos de deuses antigos. No centro, uma inscrição: \"O Mapa dos Deuses\".": "The disc revealed a map unlike any other: islands with marble temples, sacred mountains and symbols of ancient gods. In the center, an inscription: \"The Map of the Gods\".",
  "No alto de um rochedo, uma figura de chapéu observava em silêncio. \"Agora começa de verdade, Jasper\", murmurou o Navegador. Quando Jasper olhou para trás, não havia ninguém lá.": "High on a crag, a hatted figure watched in silence. \"Now it truly begins, Jasper,\" murmured the Navigator. When Jasper looked back, there was no one there.",
  "As Ilhas Amaldiçoadas eram só o começo. Em algum lugar além do horizonte, onde os mitos gregos são reais, o Mapa dos Deuses espera por Jasper. O Capítulo 2 chega em breve!": "The Cursed Isles were only the beginning. Somewhere beyond the horizon, where the Greek myths are real, the Map of the Gods awaits Jasper. Chapter 2 is coming soon!",
  "Uma canção doce atravessa a névoa, como o Navegador avisou. Na Ilha dos Corais, uma sereia atrai navios para os recifes com sua voz encantada. Tape os ouvidos e segure firme o leme, Jasper!": "A sweet song drifts through the fog, just as the Navigator warned. On Coral Island, a mermaid lures ships onto the reefs with her enchanted voice. Cover your ears and hold the helm steady, Jasper!",
  "A canção silenciou. Entre os corais, Jasper encontrou um estranho pedaço de bronze coberto de gravuras antigas. Parece fazer parte de algo maior...": "The song has fallen silent. Among the corals, Jasper found a strange piece of bronze covered in ancient engravings. It seems to be part of something bigger...",
  "Dentro da gruta navega um navio que não deveria mais existir. Seu capitão continua no leme mesmo depois da morte, preso a algo que aconteceu há muito tempo. E ele não gosta nada de visitas!": "Inside the grotto sails a ship that should no longer exist. Its captain stays at the helm even after death, bound to something that happened long ago. And he does not like visitors one bit!",
  "O Capitão Fantasma finalmente descansou. No diário de bordo, uma frase se repetia em todas as páginas: \"O mar acordou.\" Entre as folhas, outro pedaço de bronze.": "The Ghost Captain is finally at rest. In his logbook, one sentence was repeated on every page: \"The sea has woken up.\" Between the pages, another piece of bronze.",
  "A Tartaruga Anciã é mais velha que qualquer mapa. Dizem que ela guarda um segredo esquecido e que pouquíssimos mortais conseguiram impressioná-la. Prepare-se para uma conversa difícil... e para muitos cocos!": "The Ancient Turtle is older than any map. They say she guards a forgotten secret and that very few mortals have ever impressed her. Get ready for a tough conversation... and for lots of coconuts!",
  "A tartaruga aceitou a derrota com toda a calma do mundo. \"Faz mil anos que o mar não fica tão inquieto\", disse ela, antes de entregar o fragmento de bronze que guardava no casco.": "The turtle accepted defeat with all the calm in the world. \"The sea hasn't been this restless in a thousand years,\" she said, before handing over the bronze fragment she kept in her shell.",
  "Barbatanas enormes cortam a água em volta do Recife dos Dentes. O tubarão que domina estas águas ataca qualquer barco que se aproxime. Rápido, feroz e sempre com fome!": "Huge fins slice through the water around the Reef of Teeth. The shark that rules these waters attacks any boat that comes near. Fast, fierce and always hungry!",
  "O tubarão fugiu para o fundo. Presa entre os dentes que ele perdeu no recife, brilhava mais uma peça de bronze. Já são quatro, e as gravuras começam a se encaixar.": "The shark fled to the deep. Stuck among the teeth he lost on the reef, another piece of bronze was shining. That makes four, and the engravings are starting to fit together.",
  "Uma praia coberta de ouro e pedras preciosas! O Caranguejo Gigante protege cada moeda como se fosse a própria vida. E, no meio do tesouro, alguma coisa brilha de um jeito diferente...": "A beach covered in gold and gems! The Giant Crab guards every coin as if it were his own life. And, in the middle of the treasure, something shines in a different way...",
  "No meio de tanto ouro, o objeto mais valioso era um velho pedaço de bronze. O caranguejo o guardava como seu maior tesouro, sem nem saber o que era.": "Among all that gold, the most valuable thing was an old piece of bronze. The crab kept it as his greatest treasure without even knowing what it was.",
  "As águas brilham como se o céu tivesse caído no oceano. Uma enguia elétrica transformou a região numa armadilha de choques. Quem entra aqui sai, no mínimo, com o cabelo em pé!": "The waters glow as if the sky had fallen into the ocean. An electric eel has turned the area into a shocking trap. Whoever comes in here leaves with their hair standing on end, at the very least!",
  "As faíscas se apagaram. Jasper percebeu que a enguia não atacava por maldade: ela fugia de algo que vinha das profundezas. Na toca dela, outro fragmento de bronze.": "The sparks have died out. Jasper realized the eel wasn't attacking out of malice: she was fleeing from something coming up from the depths. In her lair, another bronze fragment.",
  "Nas profundezas existe um salão onde a música nunca termina. O Músico das Almas rege uma orquestra de fantasmas e hipnotiza quem escuta sua melodia. Alguém precisa interromper esse espetáculo!": "Deep below there is a hall where the music never ends. The Soul Musician conducts an orchestra of ghosts and hypnotizes anyone who hears his melody. Someone has to stop this show!",
  "A última nota ecoou e o salão ficou em silêncio. Sobre a estante de partituras estava mais um fragmento, gravado com a mesma melodia que o Músico tocava sem parar.": "The last note echoed and the hall fell silent. On the music stand lay another fragment, engraved with the same melody the Musician played over and over.",
  "No Mar Gelado vive a Baleia Branca, uma lenda mais antiga que qualquer navio. Ela não parece malvada... mas não deixa ninguém passar. Prepare-se para enfrentar o maior animal dos mares!": "The White Whale lives in the Frozen Sea, a legend older than any ship. She doesn't seem wicked... but she won't let anyone through. Get ready to face the biggest animal in the seas!",
  "A Baleia Branca mergulhou em paz e deixou um fragmento de bronze boiando entre o gelo. Na névoa, um bote passou ao longe. O Navegador acenou: \"A Bruxa está esperando por você, Jasper.\"": "The White Whale dove away in peace, leaving a bronze fragment floating among the ice. In the fog, a rowboat passed in the distance. The Navigator waved: \"The Witch is waiting for you, Jasper.\"",
  "No Pântano das Velas vive a Bruxa Vodu, que conhece forças antigas e magias proibidas. Dizem que ela já costurou um boneco com a sua cara, Jasper. Cuidado com os alfinetes!": "In Candle Swamp lives the Voodoo Witch, who knows ancient forces and forbidden magic. They say she has already sewn a doll with your face, Jasper. Watch out for the pins!",
  "\"Você ainda não entendeu, pirata\", riu a Bruxa, entregando o fragmento que escondia num boneco. \"Eu não amaldiçoei estes mares. Volte ao mapa... e eu lhe mostro o que está despertando.\"": "\"You still don't get it, pirate,\" the Witch laughed, handing over the fragment she had hidden in a doll. \"I didn't curse these seas. Go back to the map... and I'll show you what is waking up.\"",
  "As pistas apontam para o abismo. O Kraken, a criatura mais temida dos sete mares, guarda a última peça do disco. Lá embaixo, só pérolas gigantes iluminam a escuridão, e ele vai tentar fechar cada uma delas. Hora de acabar com isso!": "The clues point to the abyss. The Kraken, the most feared creature of the seven seas, guards the last piece of the disc. Down there, only giant pearls light up the darkness, and he will try to shut every one of them. Time to end this!",
  "O Kraken afundou na escuridão e, entre os destroços, brilha a última peça do disco. Volte ao mapa: o disco está pronto para revelar seu segredo.": "The Kraken sank into the darkness and, among the wreckage, the last piece of the disc is shining. Go back to the map: the disc is ready to reveal its secret.",
  "As Ilhas Amaldiçoadas": "The Cursed Isles",
  "O Aviso da Bruxa": "The Witch's Warning",
  "Fragmento do disco": "Disc fragment",
  "Abismo Sem Fundo": "Bottomless Abyss",
  "Fechou!": "Shut!"
 },
 es: {
  "Novos capítulos em breve...": "Nuevos capítulos muy pronto...",
  "Capítulo 1": "Capítulo 1",
  "Desenhe o símbolo do barril": "Dibuja el símbolo del barril",
  "em qualquer lugar da tela": "en cualquier parte de la pantalla",
  "Muito bem!": "¡Muy bien!",
  "Fim do Capítulo 1": "Fin del Capítulo 1",
  "Ilha dos Corais": "Isla de los Corales",
  "Gruta das Brumas": "Gruta de las Brumas",
  "Rochedo Verde": "Peñasco Verde",
  "Recife dos Dentes": "Arrecife de los Dientes",
  "Praia do Tesouro": "Playa del Tesoro",
  "Águas Faiscantes": "Aguas Chispeantes",
  "Salão Afogado": "Salón Ahogado",
  "Mar Gelado": "Mar Helado",
  "Pântano das Velas": "Pantano de las Velas",
  "Jasper sempre soube que tinha nascido para o mar. Enquanto os outros jovens do porto sonhavam com terra firme, ele passava as noites estudando cartas náuticas e ouvindo as histórias dos velhos marinheiros.": "Jasper siempre supo que había nacido para el mar. Mientras los otros jóvenes del puerto soñaban con tierra firme, él pasaba las noches estudiando cartas náuticas y escuchando las historias de los viejos marineros.",
  "Mas algo estava mudando nos mares. Navios sumiam sem deixar rastro, bússolas giravam enlouquecidas e, em noites sem vento, ondas gigantes surgiam do nada. Até os marinheiros mais corajosos tinham medo de zarpar.": "Pero algo estaba cambiando en los mares. Los barcos desaparecían sin dejar rastro, las brújulas giraban enloquecidas y, en noches sin viento, olas gigantes surgían de la nada. Hasta los marineros más valientes temían zarpar.",
  "Na taverna, todos falavam de um arquipélago de dez ilhas amaldiçoadas. Uma sereia que encantava tripulações inteiras, um capitão que navegava mesmo depois de morto... e, no fundo de tudo, algo enorme se mexendo nas profundezas.": "En la taberna, todos hablaban de un archipiélago de diez islas malditas. Una sirena que hechizaba tripulaciones enteras, un capitán que navegaba incluso después de muerto... y, en el fondo de todo, algo enorme moviéndose en las profundidades.",
  "Naquela noite, um estranho surgiu no cais envolto em névoa. O rosto ficava escondido sob o chapéu e a gola do casaco. Sem dizer quem era, ele estendeu uma carta náutica antiga, com dez ilhas marcadas em tinta vermelha.": "Esa noche, un desconocido apareció en el muelle envuelto en niebla. Su rostro quedaba oculto bajo el sombrero y el cuello del abrigo. Sin decir quién era, le tendió una vieja carta náutica con diez islas marcadas en tinta roja.",
  "\"Você vai precisar disto, Jasper. Comece pela Ilha dos Corais... e não dê ouvidos à canção. Pode me chamar de Navegador.\" E sumiu na névoa. Só então Jasper percebeu: nunca tinha dito seu nome a ninguém naquele porto.": "\"Vas a necesitar esto, Jasper. Empieza por la Isla de los Corales... y no escuches la canción. Puedes llamarme Navegante.\" Y desapareció en la niebla. Solo entonces Jasper se dio cuenta: nunca le había dicho su nombre a nadie en aquel puerto.",
  "Ao amanhecer, Jasper içou as velas. Ninguém acreditava que um único pirata pudesse enfrentar as Ilhas Amaldiçoadas. Mas Jasper nunca foi muito bom em ouvir conselhos sensatos. A aventura estava só começando!": "Al amanecer, Jasper izó las velas. Nadie creía que un solo pirata pudiera enfrentarse a las Islas Malditas. Pero a Jasper nunca se le dio bien hacer caso a los consejos sensatos. ¡La aventura apenas comenzaba!",
  "Mesmo derrotada, a Bruxa Vodu começou a rir no meio de seus bonecos. \"Você acha que fui eu quem amaldiçoou estes mares, pirata? Eu só escuto o que o oceano sussurra.\"": "Aun derrotada, la Bruja Vudú empezó a reír entre sus muñecos. \"¿Crees que fui yo quien maldijo estos mares, pirata? Yo solo escucho lo que susurra el océano.\"",
  "Ela jogou ossos e conchas no caldeirão, e a fumaça mostrou uma visão: templos enormes no fundo do mar, colunas de mármore e olhos antigos se abrindo na escuridão.": "Echó huesos y conchas al caldero, y el humo mostró una visión: templos enormes en el fondo del mar, columnas de mármol y ojos antiguos abriéndose en la oscuridad.",
  "\"Algo muito antigo está despertando. As criaturas destas ilhas estão apenas inquietas, como bichos antes da tempestade. Desça ao abismo, pirata. O Kraken guarda a última peça do disco.\"": "\"Algo muy antiguo está despertando. Las criaturas de estas islas solo están inquietas, como animales antes de la tormenta. Baja al abismo, pirata. El Kraken guarda la última pieza del disco.\"",
  "O Kraken afundou de volta para as profundezas, e um silêncio enorme tomou conta do oceano. Pela primeira vez em muito tempo, o mar das Ilhas Amaldiçoadas ficou calmo.": "El Kraken se hundió de nuevo en las profundidades y un enorme silencio se adueñó del océano. Por primera vez en mucho tiempo, el mar de las Islas Malditas quedó en calma.",
  "Entre os destroços que o monstro deixou para trás, Jasper encontrou a última peça do disco de bronze. Quando as dez partes se encaixaram, as gravuras começaram a brilhar.": "Entre los restos que dejó el monstruo, Jasper encontró la última pieza del disco de bronce. Cuando las diez partes encajaron, los grabados empezaron a brillar.",
  "O disco revelou um mapa diferente de qualquer outro: ilhas com templos de mármore, montanhas sagradas e símbolos de deuses antigos. No centro, uma inscrição: \"O Mapa dos Deuses\".": "El disco reveló un mapa distinto a cualquier otro: islas con templos de mármol, montañas sagradas y símbolos de dioses antiguos. En el centro, una inscripción: \"El Mapa de los Dioses\".",
  "No alto de um rochedo, uma figura de chapéu observava em silêncio. \"Agora começa de verdade, Jasper\", murmurou o Navegador. Quando Jasper olhou para trás, não havia ninguém lá.": "En lo alto de un peñasco, una figura con sombrero observaba en silencio. \"Ahora empieza de verdad, Jasper\", murmuró el Navegante. Cuando Jasper miró atrás, no había nadie.",
  "As Ilhas Amaldiçoadas eram só o começo. Em algum lugar além do horizonte, onde os mitos gregos são reais, o Mapa dos Deuses espera por Jasper. O Capítulo 2 chega em breve!": "Las Islas Malditas eran solo el comienzo. En algún lugar más allá del horizonte, donde los mitos griegos son reales, el Mapa de los Dioses espera a Jasper. ¡El Capítulo 2 llega muy pronto!",
  "Uma canção doce atravessa a névoa, como o Navegador avisou. Na Ilha dos Corais, uma sereia atrai navios para os recifes com sua voz encantada. Tape os ouvidos e segure firme o leme, Jasper!": "Una canción dulce atraviesa la niebla, tal como avisó el Navegante. En la Isla de los Corales, una sirena atrae los barcos hacia los arrecifes con su voz encantada. ¡Tápate los oídos y sujeta firme el timón, Jasper!",
  "A canção silenciou. Entre os corais, Jasper encontrou um estranho pedaço de bronze coberto de gravuras antigas. Parece fazer parte de algo maior...": "La canción se apagó. Entre los corales, Jasper encontró un extraño trozo de bronce cubierto de grabados antiguos. Parece formar parte de algo más grande...",
  "Dentro da gruta navega um navio que não deveria mais existir. Seu capitão continua no leme mesmo depois da morte, preso a algo que aconteceu há muito tempo. E ele não gosta nada de visitas!": "Dentro de la gruta navega un barco que ya no debería existir. Su capitán sigue al timón incluso después de muerto, atado a algo que ocurrió hace mucho tiempo. ¡Y no le gustan nada las visitas!",
  "O Capitão Fantasma finalmente descansou. No diário de bordo, uma frase se repetia em todas as páginas: \"O mar acordou.\" Entre as folhas, outro pedaço de bronze.": "El Capitán Fantasma por fin descansa. En su cuaderno de bitácora, una frase se repetía en todas las páginas: \"El mar ha despertado.\" Entre las hojas, otro trozo de bronce.",
  "A Tartaruga Anciã é mais velha que qualquer mapa. Dizem que ela guarda um segredo esquecido e que pouquíssimos mortais conseguiram impressioná-la. Prepare-se para uma conversa difícil... e para muitos cocos!": "La Tortuga Anciana es más vieja que cualquier mapa. Dicen que guarda un secreto olvidado y que poquísimos mortales lograron impresionarla. ¡Prepárate para una conversación difícil... y para muchos cocos!",
  "A tartaruga aceitou a derrota com toda a calma do mundo. \"Faz mil anos que o mar não fica tão inquieto\", disse ela, antes de entregar o fragmento de bronze que guardava no casco.": "La tortuga aceptó la derrota con toda la calma del mundo. \"Hace mil años que el mar no estaba tan inquieto\", dijo, antes de entregar el fragmento de bronce que guardaba en su caparazón.",
  "Barbatanas enormes cortam a água em volta do Recife dos Dentes. O tubarão que domina estas águas ataca qualquer barco que se aproxime. Rápido, feroz e sempre com fome!": "Aletas enormes cortan el agua alrededor del Arrecife de los Dientes. El tiburón que domina estas aguas ataca a cualquier barco que se acerque. ¡Rápido, feroz y siempre con hambre!",
  "O tubarão fugiu para o fundo. Presa entre os dentes que ele perdeu no recife, brilhava mais uma peça de bronze. Já são quatro, e as gravuras começam a se encaixar.": "El tiburón huyó al fondo. Atrapada entre los dientes que perdió en el arrecife, brillaba otra pieza de bronce. Ya van cuatro, y los grabados empiezan a encajar.",
  "Uma praia coberta de ouro e pedras preciosas! O Caranguejo Gigante protege cada moeda como se fosse a própria vida. E, no meio do tesouro, alguma coisa brilha de um jeito diferente...": "¡Una playa cubierta de oro y piedras preciosas! El Cangrejo Gigante protege cada moneda como si fuera su propia vida. Y, en medio del tesoro, algo brilla de una forma distinta...",
  "No meio de tanto ouro, o objeto mais valioso era um velho pedaço de bronze. O caranguejo o guardava como seu maior tesouro, sem nem saber o que era.": "Entre tanto oro, el objeto más valioso era un viejo trozo de bronce. El cangrejo lo guardaba como su mayor tesoro, sin siquiera saber qué era.",
  "As águas brilham como se o céu tivesse caído no oceano. Uma enguia elétrica transformou a região numa armadilha de choques. Quem entra aqui sai, no mínimo, com o cabelo em pé!": "Las aguas brillan como si el cielo hubiera caído al océano. Una anguila eléctrica convirtió la zona en una trampa de descargas. ¡Quien entra aquí sale, como mínimo, con los pelos de punta!",
  "As faíscas se apagaram. Jasper percebeu que a enguia não atacava por maldade: ela fugia de algo que vinha das profundezas. Na toca dela, outro fragmento de bronze.": "Las chispas se apagaron. Jasper se dio cuenta de que la anguila no atacaba por maldad: huía de algo que venía de las profundidades. En su guarida, otro fragmento de bronce.",
  "Nas profundezas existe um salão onde a música nunca termina. O Músico das Almas rege uma orquestra de fantasmas e hipnotiza quem escuta sua melodia. Alguém precisa interromper esse espetáculo!": "En las profundidades hay un salón donde la música nunca termina. El Músico de las Almas dirige una orquesta de fantasmas e hipnotiza a quien escucha su melodía. ¡Alguien tiene que interrumpir este espectáculo!",
  "A última nota ecoou e o salão ficou em silêncio. Sobre a estante de partituras estava mais um fragmento, gravado com a mesma melodia que o Músico tocava sem parar.": "La última nota resonó y el salón quedó en silencio. Sobre el atril había otro fragmento, grabado con la misma melodía que el Músico tocaba sin parar.",
  "No Mar Gelado vive a Baleia Branca, uma lenda mais antiga que qualquer navio. Ela não parece malvada... mas não deixa ninguém passar. Prepare-se para enfrentar o maior animal dos mares!": "En el Mar Helado vive la Ballena Blanca, una leyenda más antigua que cualquier barco. No parece malvada... pero no deja pasar a nadie. ¡Prepárate para enfrentar al animal más grande de los mares!",
  "A Baleia Branca mergulhou em paz e deixou um fragmento de bronze boiando entre o gelo. Na névoa, um bote passou ao longe. O Navegador acenou: \"A Bruxa está esperando por você, Jasper.\"": "La Ballena Blanca se sumergió en paz y dejó un fragmento de bronce flotando entre el hielo. En la niebla, un bote pasó a lo lejos. El Navegante saludó: \"La Bruja te está esperando, Jasper.\"",
  "No Pântano das Velas vive a Bruxa Vodu, que conhece forças antigas e magias proibidas. Dizem que ela já costurou um boneco com a sua cara, Jasper. Cuidado com os alfinetes!": "En el Pantano de las Velas vive la Bruja Vudú, que conoce fuerzas antiguas y magias prohibidas. Dicen que ya cosió un muñeco con tu cara, Jasper. ¡Cuidado con los alfileres!",
  "\"Você ainda não entendeu, pirata\", riu a Bruxa, entregando o fragmento que escondia num boneco. \"Eu não amaldiçoei estes mares. Volte ao mapa... e eu lhe mostro o que está despertando.\"": "\"Todavía no lo entiendes, pirata\", rió la Bruja, entregando el fragmento que escondía en un muñeco. \"Yo no maldije estos mares. Vuelve al mapa... y te mostraré lo que está despertando.\"",
  "As pistas apontam para o abismo. O Kraken, a criatura mais temida dos sete mares, guarda a última peça do disco. Lá embaixo, só pérolas gigantes iluminam a escuridão, e ele vai tentar fechar cada uma delas. Hora de acabar com isso!": "Las pistas apuntan al abismo. El Kraken, la criatura más temida de los siete mares, guarda la última pieza del disco. Allá abajo, solo unas perlas gigantes iluminan la oscuridad, y él intentará cerrar cada una de ellas. ¡Hora de acabar con esto!",
  "O Kraken afundou na escuridão e, entre os destroços, brilha a última peça do disco. Volte ao mapa: o disco está pronto para revelar seu segredo.": "El Kraken se hundió en la oscuridad y, entre los restos, brilla la última pieza del disco. Vuelve al mapa: el disco está listo para revelar su secreto.",
  "As Ilhas Amaldiçoadas": "Las Islas Malditas",
  "O Aviso da Bruxa": "La Advertencia de la Bruja",
  "Fragmento do disco": "Fragmento del disco",
  "Abismo Sem Fundo": "Abismo Sin Fondo",
  "Fechou!": "¡Se cerró!"
 },
 it: {
  "Novos capítulos em breve...": "Nuovi capitoli in arrivo...",
  "Capítulo 1": "Capitolo 1",
  "Desenhe o símbolo do barril": "Disegna il simbolo del barile",
  "em qualquer lugar da tela": "in qualsiasi punto dello schermo",
  "Muito bem!": "Ben fatto!",
  "Fim do Capítulo 1": "Fine del Capitolo 1",
  "Ilha dos Corais": "Isola dei Coralli",
  "Gruta das Brumas": "Grotta delle Nebbie",
  "Rochedo Verde": "Rupe Verde",
  "Recife dos Dentes": "Scogliera dei Denti",
  "Praia do Tesouro": "Spiaggia del Tesoro",
  "Águas Faiscantes": "Acque Scintillanti",
  "Salão Afogado": "Salone Sommerso",
  "Mar Gelado": "Mare Gelato",
  "Pântano das Velas": "Palude delle Candele",
  "Jasper sempre soube que tinha nascido para o mar. Enquanto os outros jovens do porto sonhavam com terra firme, ele passava as noites estudando cartas náuticas e ouvindo as histórias dos velhos marinheiros.": "Jasper ha sempre saputo di essere nato per il mare. Mentre gli altri ragazzi del porto sognavano la terraferma, lui passava le notti a studiare carte nautiche e ad ascoltare le storie dei vecchi marinai.",
  "Mas algo estava mudando nos mares. Navios sumiam sem deixar rastro, bússolas giravam enlouquecidas e, em noites sem vento, ondas gigantes surgiam do nada. Até os marinheiros mais corajosos tinham medo de zarpar.": "Ma qualcosa stava cambiando nei mari. Le navi sparivano senza lasciare traccia, le bussole giravano impazzite e, nelle notti senza vento, onde giganti spuntavano dal nulla. Persino i marinai più coraggiosi avevano paura di salpare.",
  "Na taverna, todos falavam de um arquipélago de dez ilhas amaldiçoadas. Uma sereia que encantava tripulações inteiras, um capitão que navegava mesmo depois de morto... e, no fundo de tudo, algo enorme se mexendo nas profundezas.": "Alla taverna tutti parlavano di un arcipelago di dieci isole maledette. Una sirena che stregava interi equipaggi, un capitano che navigava anche dopo la morte... e, sotto a tutto, qualcosa di enorme che si muoveva negli abissi.",
  "Naquela noite, um estranho surgiu no cais envolto em névoa. O rosto ficava escondido sob o chapéu e a gola do casaco. Sem dizer quem era, ele estendeu uma carta náutica antiga, com dez ilhas marcadas em tinta vermelha.": "Quella notte, uno sconosciuto comparve sul molo avvolto nella nebbia. Il volto era nascosto sotto il cappello e il bavero del cappotto. Senza dire chi fosse, porse una vecchia carta nautica con dieci isole segnate in inchiostro rosso.",
  "\"Você vai precisar disto, Jasper. Comece pela Ilha dos Corais... e não dê ouvidos à canção. Pode me chamar de Navegador.\" E sumiu na névoa. Só então Jasper percebeu: nunca tinha dito seu nome a ninguém naquele porto.": "\"Ti servirà, Jasper. Comincia dall'Isola dei Coralli... e non dare retta alla canzone. Puoi chiamarmi Navigatore.\" E sparì nella nebbia. Solo allora Jasper si accorse di non aver mai detto il suo nome a nessuno in quel porto.",
  "Ao amanhecer, Jasper içou as velas. Ninguém acreditava que um único pirata pudesse enfrentar as Ilhas Amaldiçoadas. Mas Jasper nunca foi muito bom em ouvir conselhos sensatos. A aventura estava só começando!": "All'alba Jasper issò le vele. Nessuno credeva che un solo pirata potesse affrontare le Isole Maledette. Ma Jasper non è mai stato bravo ad ascoltare i consigli sensati. L'avventura era appena cominciata!",
  "Mesmo derrotada, a Bruxa Vodu começou a rir no meio de seus bonecos. \"Você acha que fui eu quem amaldiçoou estes mares, pirata? Eu só escuto o que o oceano sussurra.\"": "Anche sconfitta, la Strega Voodoo cominciò a ridere tra le sue bambole. \"Credi che sia stata io a maledire questi mari, pirata? Io ascolto soltanto ciò che sussurra l'oceano.\"",
  "Ela jogou ossos e conchas no caldeirão, e a fumaça mostrou uma visão: templos enormes no fundo do mar, colunas de mármore e olhos antigos se abrindo na escuridão.": "Gettò ossa e conchiglie nel calderone, e il fumo mostrò una visione: templi enormi in fondo al mare, colonne di marmo e occhi antichi che si aprivano nel buio.",
  "\"Algo muito antigo está despertando. As criaturas destas ilhas estão apenas inquietas, como bichos antes da tempestade. Desça ao abismo, pirata. O Kraken guarda a última peça do disco.\"": "\"Qualcosa di molto antico si sta risvegliando. Le creature di queste isole sono solo inquiete, come animali prima della tempesta. Scendi nell'abisso, pirata. Il Kraken custodisce l'ultimo pezzo del disco.\"",
  "O Kraken afundou de volta para as profundezas, e um silêncio enorme tomou conta do oceano. Pela primeira vez em muito tempo, o mar das Ilhas Amaldiçoadas ficou calmo.": "Il Kraken sprofondò di nuovo negli abissi e un silenzio immenso calò sull'oceano. Per la prima volta da molto tempo, il mare delle Isole Maledette era calmo.",
  "Entre os destroços que o monstro deixou para trás, Jasper encontrou a última peça do disco de bronze. Quando as dez partes se encaixaram, as gravuras começaram a brilhar.": "Tra i relitti lasciati dal mostro, Jasper trovò l'ultimo pezzo del disco di bronzo. Quando le dieci parti si incastrarono, le incisioni cominciarono a brillare.",
  "O disco revelou um mapa diferente de qualquer outro: ilhas com templos de mármore, montanhas sagradas e símbolos de deuses antigos. No centro, uma inscrição: \"O Mapa dos Deuses\".": "Il disco rivelò una mappa diversa da qualsiasi altra: isole con templi di marmo, montagne sacre e simboli di antichi dèi. Al centro, un'iscrizione: \"La Mappa degli Dèi\".",
  "No alto de um rochedo, uma figura de chapéu observava em silêncio. \"Agora começa de verdade, Jasper\", murmurou o Navegador. Quando Jasper olhou para trás, não havia ninguém lá.": "In cima a una rupe, una figura col cappello osservava in silenzio. \"Ora comincia davvero, Jasper\", mormorò il Navigatore. Quando Jasper si voltò, non c'era nessuno.",
  "As Ilhas Amaldiçoadas eram só o começo. Em algum lugar além do horizonte, onde os mitos gregos são reais, o Mapa dos Deuses espera por Jasper. O Capítulo 2 chega em breve!": "Le Isole Maledette erano solo l'inizio. Da qualche parte oltre l'orizzonte, dove i miti greci sono reali, la Mappa degli Dèi aspetta Jasper. Il Capitolo 2 arriva presto!",
  "Uma canção doce atravessa a névoa, como o Navegador avisou. Na Ilha dos Corais, uma sereia atrai navios para os recifes com sua voz encantada. Tape os ouvidos e segure firme o leme, Jasper!": "Una canzone dolce attraversa la nebbia, proprio come aveva avvertito il Navigatore. Sull'Isola dei Coralli, una sirena attira le navi sugli scogli con la sua voce incantata. Tappati le orecchie e tieni saldo il timone, Jasper!",
  "A canção silenciou. Entre os corais, Jasper encontrou um estranho pedaço de bronze coberto de gravuras antigas. Parece fazer parte de algo maior...": "La canzone si è spenta. Tra i coralli, Jasper ha trovato uno strano pezzo di bronzo coperto di antiche incisioni. Sembra far parte di qualcosa di più grande...",
  "Dentro da gruta navega um navio que não deveria mais existir. Seu capitão continua no leme mesmo depois da morte, preso a algo que aconteceu há muito tempo. E ele não gosta nada de visitas!": "Dentro la grotta naviga una nave che non dovrebbe più esistere. Il suo capitano resta al timone anche dopo la morte, legato a qualcosa accaduto molto tempo fa. E le visite non gli piacciono affatto!",
  "O Capitão Fantasma finalmente descansou. No diário de bordo, uma frase se repetia em todas as páginas: \"O mar acordou.\" Entre as folhas, outro pedaço de bronze.": "Il Capitano Fantasma finalmente riposa. Nel suo diario di bordo, una frase si ripeteva su ogni pagina: \"Il mare si è svegliato.\" Tra i fogli, un altro pezzo di bronzo.",
  "A Tartaruga Anciã é mais velha que qualquer mapa. Dizem que ela guarda um segredo esquecido e que pouquíssimos mortais conseguiram impressioná-la. Prepare-se para uma conversa difícil... e para muitos cocos!": "La Tartaruga Anziana è più vecchia di qualsiasi mappa. Dicono che custodisca un segreto dimenticato e che pochissimi mortali siano riusciti a impressionarla. Preparati a una conversazione difficile... e a tante noci di cocco!",
  "A tartaruga aceitou a derrota com toda a calma do mundo. \"Faz mil anos que o mar não fica tão inquieto\", disse ela, antes de entregar o fragmento de bronze que guardava no casco.": "La tartaruga accettò la sconfitta con tutta la calma del mondo. \"Sono mille anni che il mare non è così inquieto\", disse, prima di consegnare il frammento di bronzo che teneva nel guscio.",
  "Barbatanas enormes cortam a água em volta do Recife dos Dentes. O tubarão que domina estas águas ataca qualquer barco que se aproxime. Rápido, feroz e sempre com fome!": "Pinne enormi tagliano l'acqua intorno alla Scogliera dei Denti. Lo squalo che domina queste acque attacca qualsiasi barca si avvicini. Veloce, feroce e sempre affamato!",
  "O tubarão fugiu para o fundo. Presa entre os dentes que ele perdeu no recife, brilhava mais uma peça de bronze. Já são quatro, e as gravuras começam a se encaixar.": "Lo squalo è fuggito sul fondo. Incastrato tra i denti che ha perso sulla scogliera, brillava un altro pezzo di bronzo. Sono già quattro, e le incisioni cominciano a combaciare.",
  "Uma praia coberta de ouro e pedras preciosas! O Caranguejo Gigante protege cada moeda como se fosse a própria vida. E, no meio do tesouro, alguma coisa brilha de um jeito diferente...": "Una spiaggia coperta d'oro e pietre preziose! Il Granchio Gigante protegge ogni moneta come se fosse la sua stessa vita. E, in mezzo al tesoro, qualcosa brilla in modo diverso...",
  "No meio de tanto ouro, o objeto mais valioso era um velho pedaço de bronze. O caranguejo o guardava como seu maior tesouro, sem nem saber o que era.": "In mezzo a tanto oro, l'oggetto più prezioso era un vecchio pezzo di bronzo. Il granchio lo custodiva come il suo più grande tesoro, senza nemmeno sapere cosa fosse.",
  "As águas brilham como se o céu tivesse caído no oceano. Uma enguia elétrica transformou a região numa armadilha de choques. Quem entra aqui sai, no mínimo, com o cabelo em pé!": "Le acque brillano come se il cielo fosse caduto nell'oceano. Un'anguilla elettrica ha trasformato la zona in una trappola di scosse. Chi entra qui esce, come minimo, con i capelli dritti!",
  "As faíscas se apagaram. Jasper percebeu que a enguia não atacava por maldade: ela fugia de algo que vinha das profundezas. Na toca dela, outro fragmento de bronze.": "Le scintille si sono spente. Jasper ha capito che l'anguilla non attaccava per cattiveria: fuggiva da qualcosa che saliva dagli abissi. Nella sua tana, un altro frammento di bronzo.",
  "Nas profundezas existe um salão onde a música nunca termina. O Músico das Almas rege uma orquestra de fantasmas e hipnotiza quem escuta sua melodia. Alguém precisa interromper esse espetáculo!": "Negli abissi c'è un salone dove la musica non finisce mai. Il Musicista delle Anime dirige un'orchestra di fantasmi e ipnotizza chiunque ascolti la sua melodia. Qualcuno deve interrompere questo spettacolo!",
  "A última nota ecoou e o salão ficou em silêncio. Sobre a estante de partituras estava mais um fragmento, gravado com a mesma melodia que o Músico tocava sem parar.": "L'ultima nota risuonò e il salone restò in silenzio. Sul leggio c'era un altro frammento, inciso con la stessa melodia che il Musicista suonava senza sosta.",
  "No Mar Gelado vive a Baleia Branca, uma lenda mais antiga que qualquer navio. Ela não parece malvada... mas não deixa ninguém passar. Prepare-se para enfrentar o maior animal dos mares!": "Nel Mare Gelato vive la Balena Bianca, una leggenda più antica di qualsiasi nave. Non sembra cattiva... ma non lascia passare nessuno. Preparati ad affrontare l'animale più grande dei mari!",
  "A Baleia Branca mergulhou em paz e deixou um fragmento de bronze boiando entre o gelo. Na névoa, um bote passou ao longe. O Navegador acenou: \"A Bruxa está esperando por você, Jasper.\"": "La Balena Bianca si è immersa in pace, lasciando un frammento di bronzo a galla tra il ghiaccio. Nella nebbia, una scialuppa passò in lontananza. Il Navigatore fece un cenno: \"La Strega ti sta aspettando, Jasper.\"",
  "No Pântano das Velas vive a Bruxa Vodu, que conhece forças antigas e magias proibidas. Dizem que ela já costurou um boneco com a sua cara, Jasper. Cuidado com os alfinetes!": "Nella Palude delle Candele vive la Strega Voodoo, che conosce forze antiche e magie proibite. Dicono che abbia già cucito una bambola con la tua faccia, Jasper. Attento agli spilli!",
  "\"Você ainda não entendeu, pirata\", riu a Bruxa, entregando o fragmento que escondia num boneco. \"Eu não amaldiçoei estes mares. Volte ao mapa... e eu lhe mostro o que está despertando.\"": "\"Non hai ancora capito, pirata\", rise la Strega, consegnando il frammento che nascondeva in una bambola. \"Non sono io ad aver maledetto questi mari. Torna alla mappa... e ti mostrerò cosa si sta risvegliando.\"",
  "As pistas apontam para o abismo. O Kraken, a criatura mais temida dos sete mares, guarda a última peça do disco. Lá embaixo, só pérolas gigantes iluminam a escuridão, e ele vai tentar fechar cada uma delas. Hora de acabar com isso!": "Gli indizi portano all'abisso. Il Kraken, la creatura più temuta dei sette mari, custodisce l'ultimo pezzo del disco. Laggiù solo perle giganti illuminano il buio, e lui cercherà di chiuderle tutte. È ora di farla finita!",
  "O Kraken afundou na escuridão e, entre os destroços, brilha a última peça do disco. Volte ao mapa: o disco está pronto para revelar seu segredo.": "Il Kraken è sprofondato nel buio e, tra i relitti, brilla l'ultimo pezzo del disco. Torna alla mappa: il disco è pronto a rivelare il suo segreto.",
  "As Ilhas Amaldiçoadas": "Le Isole Maledette",
  "O Aviso da Bruxa": "L'Avvertimento della Strega",
  "Fragmento do disco": "Frammento del disco",
  "Abismo Sem Fundo": "Abisso Senza Fondo",
  "Fechou!": "Chiusa!"
 },
 fr: {
  "Novos capítulos em breve...": "Nouveaux chapitres bientôt...",
  "Capítulo 1": "Chapitre 1",
  "Desenhe o símbolo do barril": "Dessine le symbole du tonneau",
  "em qualquer lugar da tela": "n'importe où sur l'écran",
  "Muito bem!": "Bravo !",
  "Fim do Capítulo 1": "Fin du Chapitre 1",
  "Ilha dos Corais": "Île des Coraux",
  "Gruta das Brumas": "Grotte des Brumes",
  "Rochedo Verde": "Rocher Vert",
  "Recife dos Dentes": "Récif des Dents",
  "Praia do Tesouro": "Plage du Trésor",
  "Águas Faiscantes": "Eaux Étincelantes",
  "Salão Afogado": "Salle Engloutie",
  "Mar Gelado": "Mer Gelée",
  "Pântano das Velas": "Marais des Bougies",
  "Jasper sempre soube que tinha nascido para o mar. Enquanto os outros jovens do porto sonhavam com terra firme, ele passava as noites estudando cartas náuticas e ouvindo as histórias dos velhos marinheiros.": "Jasper a toujours su qu'il était né pour la mer. Pendant que les autres jeunes du port rêvaient de terre ferme, il passait ses nuits à étudier les cartes marines et à écouter les histoires des vieux marins.",
  "Mas algo estava mudando nos mares. Navios sumiam sem deixar rastro, bússolas giravam enlouquecidas e, em noites sem vento, ondas gigantes surgiam do nada. Até os marinheiros mais corajosos tinham medo de zarpar.": "Mais quelque chose changeait sur les mers. Les navires disparaissaient sans laisser de trace, les boussoles tournaient comme folles et, les nuits sans vent, des vagues géantes surgissaient de nulle part. Même les marins les plus courageux avaient peur de lever l'ancre.",
  "Na taverna, todos falavam de um arquipélago de dez ilhas amaldiçoadas. Uma sereia que encantava tripulações inteiras, um capitão que navegava mesmo depois de morto... e, no fundo de tudo, algo enorme se mexendo nas profundezas.": "À la taverne, tout le monde parlait d'un archipel de dix îles maudites. Une sirène qui ensorcelait des équipages entiers, un capitaine qui naviguait même après sa mort... et, tout au fond, quelque chose d'énorme qui remuait dans les profondeurs.",
  "Naquela noite, um estranho surgiu no cais envolto em névoa. O rosto ficava escondido sob o chapéu e a gola do casaco. Sem dizer quem era, ele estendeu uma carta náutica antiga, com dez ilhas marcadas em tinta vermelha.": "Cette nuit-là, un inconnu apparut sur le quai, enveloppé de brume. Son visage restait caché sous son chapeau et le col de son manteau. Sans dire qui il était, il tendit une vieille carte marine où dix îles étaient marquées à l'encre rouge.",
  "\"Você vai precisar disto, Jasper. Comece pela Ilha dos Corais... e não dê ouvidos à canção. Pode me chamar de Navegador.\" E sumiu na névoa. Só então Jasper percebeu: nunca tinha dito seu nome a ninguém naquele porto.": "« Tu vas en avoir besoin, Jasper. Commence par l'Île des Coraux... et n'écoute pas la chanson. Tu peux m'appeler le Navigateur. » Et il disparut dans la brume. C'est seulement là que Jasper comprit : il n'avait jamais dit son nom à personne dans ce port.",
  "Ao amanhecer, Jasper içou as velas. Ninguém acreditava que um único pirata pudesse enfrentar as Ilhas Amaldiçoadas. Mas Jasper nunca foi muito bom em ouvir conselhos sensatos. A aventura estava só começando!": "À l'aube, Jasper hissa les voiles. Personne ne croyait qu'un seul pirate puisse affronter les Îles Maudites. Mais Jasper n'a jamais été doué pour écouter les conseils raisonnables. L'aventure ne faisait que commencer !",
  "Mesmo derrotada, a Bruxa Vodu começou a rir no meio de seus bonecos. \"Você acha que fui eu quem amaldiçoou estes mares, pirata? Eu só escuto o que o oceano sussurra.\"": "Même vaincue, la Sorcière Vaudou se mit à rire au milieu de ses poupées. « Tu crois que c'est moi qui ai maudit ces mers, pirate ? Je ne fais qu'écouter ce que murmure l'océan. »",
  "Ela jogou ossos e conchas no caldeirão, e a fumaça mostrou uma visão: templos enormes no fundo do mar, colunas de mármore e olhos antigos se abrindo na escuridão.": "Elle jeta des os et des coquillages dans le chaudron, et la fumée montra une vision : d'immenses temples au fond de la mer, des colonnes de marbre et des yeux anciens s'ouvrant dans l'obscurité.",
  "\"Algo muito antigo está despertando. As criaturas destas ilhas estão apenas inquietas, como bichos antes da tempestade. Desça ao abismo, pirata. O Kraken guarda a última peça do disco.\"": "« Quelque chose de très ancien est en train de s'éveiller. Les créatures de ces îles sont seulement agitées, comme des bêtes avant la tempête. Descends dans l'abîme, pirate. Le Kraken garde la dernière pièce du disque. »",
  "O Kraken afundou de volta para as profundezas, e um silêncio enorme tomou conta do oceano. Pela primeira vez em muito tempo, o mar das Ilhas Amaldiçoadas ficou calmo.": "Le Kraken replongea dans les profondeurs, et un immense silence envahit l'océan. Pour la première fois depuis longtemps, la mer des Îles Maudites était calme.",
  "Entre os destroços que o monstro deixou para trás, Jasper encontrou a última peça do disco de bronze. Quando as dez partes se encaixaram, as gravuras começaram a brilhar.": "Parmi les débris laissés par le monstre, Jasper trouva la dernière pièce du disque de bronze. Quand les dix morceaux s'emboîtèrent, les gravures se mirent à briller.",
  "O disco revelou um mapa diferente de qualquer outro: ilhas com templos de mármore, montanhas sagradas e símbolos de deuses antigos. No centro, uma inscrição: \"O Mapa dos Deuses\".": "Le disque révéla une carte unique en son genre : des îles aux temples de marbre, des montagnes sacrées et des symboles de dieux anciens. Au centre, une inscription : « La Carte des Dieux ».",
  "No alto de um rochedo, uma figura de chapéu observava em silêncio. \"Agora começa de verdade, Jasper\", murmurou o Navegador. Quando Jasper olhou para trás, não havia ninguém lá.": "Au sommet d'un rocher, une silhouette au chapeau observait en silence. « Maintenant, ça commence vraiment, Jasper », murmura le Navigateur. Quand Jasper se retourna, il n'y avait personne.",
  "As Ilhas Amaldiçoadas eram só o começo. Em algum lugar além do horizonte, onde os mitos gregos são reais, o Mapa dos Deuses espera por Jasper. O Capítulo 2 chega em breve!": "Les Îles Maudites n'étaient qu'un début. Quelque part au-delà de l'horizon, là où les mythes grecs sont réels, la Carte des Dieux attend Jasper. Le Chapitre 2 arrive bientôt !",
  "Uma canção doce atravessa a névoa, como o Navegador avisou. Na Ilha dos Corais, uma sereia atrai navios para os recifes com sua voz encantada. Tape os ouvidos e segure firme o leme, Jasper!": "Une douce chanson traverse la brume, comme l'avait prévenu le Navigateur. Sur l'Île des Coraux, une sirène attire les navires sur les récifs avec sa voix enchantée. Bouche-toi les oreilles et tiens bien la barre, Jasper !",
  "A canção silenciou. Entre os corais, Jasper encontrou um estranho pedaço de bronze coberto de gravuras antigas. Parece fazer parte de algo maior...": "La chanson s'est tue. Parmi les coraux, Jasper a trouvé un étrange morceau de bronze couvert de gravures anciennes. On dirait qu'il fait partie de quelque chose de plus grand...",
  "Dentro da gruta navega um navio que não deveria mais existir. Seu capitão continua no leme mesmo depois da morte, preso a algo que aconteceu há muito tempo. E ele não gosta nada de visitas!": "Dans la grotte navigue un navire qui ne devrait plus exister. Son capitaine reste à la barre même après la mort, prisonnier de quelque chose qui s'est passé il y a longtemps. Et il n'aime pas du tout les visites !",
  "O Capitão Fantasma finalmente descansou. No diário de bordo, uma frase se repetia em todas as páginas: \"O mar acordou.\" Entre as folhas, outro pedaço de bronze.": "Le Capitaine Fantôme repose enfin. Dans son journal de bord, une phrase revenait à chaque page : « La mer s'est réveillée. » Entre les feuilles, un autre morceau de bronze.",
  "A Tartaruga Anciã é mais velha que qualquer mapa. Dizem que ela guarda um segredo esquecido e que pouquíssimos mortais conseguiram impressioná-la. Prepare-se para uma conversa difícil... e para muitos cocos!": "La Tortue Ancienne est plus vieille que n'importe quelle carte. On dit qu'elle garde un secret oublié et que très peu de mortels ont réussi à l'impressionner. Prépare-toi à une discussion difficile... et à beaucoup de noix de coco !",
  "A tartaruga aceitou a derrota com toda a calma do mundo. \"Faz mil anos que o mar não fica tão inquieto\", disse ela, antes de entregar o fragmento de bronze que guardava no casco.": "La tortue accepta la défaite avec tout le calme du monde. « Cela fait mille ans que la mer n'a pas été aussi agitée », dit-elle, avant de remettre le fragment de bronze qu'elle gardait dans sa carapace.",
  "Barbatanas enormes cortam a água em volta do Recife dos Dentes. O tubarão que domina estas águas ataca qualquer barco que se aproxime. Rápido, feroz e sempre com fome!": "D'énormes ailerons fendent l'eau autour du Récif des Dents. Le requin qui règne sur ces eaux attaque tout bateau qui s'approche. Rapide, féroce et toujours affamé !",
  "O tubarão fugiu para o fundo. Presa entre os dentes que ele perdeu no recife, brilhava mais uma peça de bronze. Já são quatro, e as gravuras começam a se encaixar.": "Le requin s'est enfui vers le fond. Coincé entre les dents qu'il a perdues sur le récif, un autre morceau de bronze brillait. Ça fait quatre, et les gravures commencent à s'assembler.",
  "Uma praia coberta de ouro e pedras preciosas! O Caranguejo Gigante protege cada moeda como se fosse a própria vida. E, no meio do tesouro, alguma coisa brilha de um jeito diferente...": "Une plage couverte d'or et de pierres précieuses ! Le Crabe Géant protège chaque pièce comme si c'était sa propre vie. Et, au milieu du trésor, quelque chose brille d'une façon différente...",
  "No meio de tanto ouro, o objeto mais valioso era um velho pedaço de bronze. O caranguejo o guardava como seu maior tesouro, sem nem saber o que era.": "Au milieu de tout cet or, l'objet le plus précieux était un vieux morceau de bronze. Le crabe le gardait comme son plus grand trésor, sans même savoir ce que c'était.",
  "As águas brilham como se o céu tivesse caído no oceano. Uma enguia elétrica transformou a região numa armadilha de choques. Quem entra aqui sai, no mínimo, com o cabelo em pé!": "Les eaux brillent comme si le ciel était tombé dans l'océan. Une anguille électrique a transformé la région en piège à décharges. Qui entre ici en ressort, au minimum, les cheveux dressés sur la tête !",
  "As faíscas se apagaram. Jasper percebeu que a enguia não atacava por maldade: ela fugia de algo que vinha das profundezas. Na toca dela, outro fragmento de bronze.": "Les étincelles se sont éteintes. Jasper a compris que l'anguille n'attaquait pas par méchanceté : elle fuyait quelque chose qui montait des profondeurs. Dans son repaire, un autre fragment de bronze.",
  "Nas profundezas existe um salão onde a música nunca termina. O Músico das Almas rege uma orquestra de fantasmas e hipnotiza quem escuta sua melodia. Alguém precisa interromper esse espetáculo!": "Dans les profondeurs se trouve une salle où la musique ne s'arrête jamais. Le Musicien des Âmes dirige un orchestre de fantômes et hypnotise quiconque entend sa mélodie. Quelqu'un doit interrompre ce spectacle !",
  "A última nota ecoou e o salão ficou em silêncio. Sobre a estante de partituras estava mais um fragmento, gravado com a mesma melodia que o Músico tocava sem parar.": "La dernière note résonna et la salle se tut. Sur le pupitre se trouvait un autre fragment, gravé de la même mélodie que le Musicien jouait sans arrêt.",
  "No Mar Gelado vive a Baleia Branca, uma lenda mais antiga que qualquer navio. Ela não parece malvada... mas não deixa ninguém passar. Prepare-se para enfrentar o maior animal dos mares!": "Dans la Mer Gelée vit la Baleine Blanche, une légende plus ancienne que n'importe quel navire. Elle n'a pas l'air méchante... mais elle ne laisse passer personne. Prépare-toi à affronter le plus grand animal des mers !",
  "A Baleia Branca mergulhou em paz e deixou um fragmento de bronze boiando entre o gelo. Na névoa, um bote passou ao longe. O Navegador acenou: \"A Bruxa está esperando por você, Jasper.\"": "La Baleine Blanche a plongé en paix et laissé un fragment de bronze flotter entre les glaces. Dans la brume, une barque passa au loin. Le Navigateur fit un signe : « La Sorcière t'attend, Jasper. »",
  "No Pântano das Velas vive a Bruxa Vodu, que conhece forças antigas e magias proibidas. Dizem que ela já costurou um boneco com a sua cara, Jasper. Cuidado com os alfinetes!": "Dans le Marais des Bougies vit la Sorcière Vaudou, qui connaît des forces anciennes et des magies interdites. On dit qu'elle a déjà cousu une poupée à ton visage, Jasper. Attention aux épingles !",
  "\"Você ainda não entendeu, pirata\", riu a Bruxa, entregando o fragmento que escondia num boneco. \"Eu não amaldiçoei estes mares. Volte ao mapa... e eu lhe mostro o que está despertando.\"": "« Tu n'as toujours pas compris, pirate », ricana la Sorcière en lui remettant le fragment caché dans une poupée. « Ce n'est pas moi qui ai maudit ces mers. Retourne à la carte... et je te montrerai ce qui s'éveille. »",
  "As pistas apontam para o abismo. O Kraken, a criatura mais temida dos sete mares, guarda a última peça do disco. Lá embaixo, só pérolas gigantes iluminam a escuridão, e ele vai tentar fechar cada uma delas. Hora de acabar com isso!": "Les indices mènent à l'abîme. Le Kraken, la créature la plus redoutée des sept mers, garde la dernière pièce du disque. Là-dessous, seules des perles géantes éclairent l'obscurité, et il va essayer de toutes les refermer. Il est temps d'en finir !",
  "O Kraken afundou na escuridão e, entre os destroços, brilha a última peça do disco. Volte ao mapa: o disco está pronto para revelar seu segredo.": "Le Kraken a sombré dans l'obscurité et, parmi les débris, brille la dernière pièce du disque. Retourne à la carte : le disque est prêt à révéler son secret.",
  "As Ilhas Amaldiçoadas": "Les Îles Maudites",
  "O Aviso da Bruxa": "L'Avertissement de la Sorcière",
  "Fragmento do disco": "Fragment du disque",
  "Abismo Sem Fundo": "Abîme Sans Fond",
  "Fechou!": "Fermée !"
 },
 ja: {
  "Novos capítulos em breve...": "新しい章、もうすぐ…",
  "Capítulo 1": "第1章",
  "Desenhe o símbolo do barril": "樽の記号を描こう",
  "em qualquer lugar da tela": "画面のどこでもOK",
  "Muito bem!": "よくできました！",
  "Fim do Capítulo 1": "第1章 おわり",
  "Ilha dos Corais": "サンゴの島",
  "Gruta das Brumas": "霧の洞くつ",
  "Rochedo Verde": "みどりの岩山",
  "Recife dos Dentes": "キバの岩礁",
  "Praia do Tesouro": "宝の浜",
  "Águas Faiscantes": "火花の海",
  "Salão Afogado": "沈んだ大広間",
  "Mar Gelado": "氷の海",
  "Pântano das Velas": "ろうそくの沼",
  "Jasper sempre soube que tinha nascido para o mar. Enquanto os outros jovens do porto sonhavam com terra firme, ele passava as noites estudando cartas náuticas e ouvindo as histórias dos velhos marinheiros.": "ジャスパーは、自分が海のために生まれたと知っていた。港の若者たちが陸の暮らしを夢見るあいだ、彼は夜な夜な海図をながめ、年老いた船乗りたちの話に耳をかたむけていた。",
  "Mas algo estava mudando nos mares. Navios sumiam sem deixar rastro, bússolas giravam enlouquecidas e, em noites sem vento, ondas gigantes surgiam do nada. Até os marinheiros mais corajosos tinham medo de zarpar.": "けれど、海では何かが変わりはじめていた。船は跡形もなく消え、羅針盤はくるくると狂い、風のない夜には巨大な波がどこからともなく押しよせた。勇敢な船乗りでさえ、出航をこわがるほどだった。",
  "Na taverna, todos falavam de um arquipélago de dez ilhas amaldiçoadas. Uma sereia que encantava tripulações inteiras, um capitão que navegava mesmo depois de morto... e, no fundo de tudo, algo enorme se mexendo nas profundezas.": "酒場では、だれもが呪われた十の島々のうわさをしていた。船乗りたちをまるごと魅了する人魚、死んでもなお航海をつづける船長…そして、そのすべての底で、深海にうごめく巨大な何か。",
  "Naquela noite, um estranho surgiu no cais envolto em névoa. O rosto ficava escondido sob o chapéu e a gola do casaco. Sem dizer quem era, ele estendeu uma carta náutica antiga, com dez ilhas marcadas em tinta vermelha.": "その夜、霧につつまれた桟橋に、ひとりの見知らぬ男があらわれた。顔は帽子とコートのえりにかくれて見えない。名のりもせずに、男は赤いインクで十の島がしるされた古い海図をさしだした。",
  "\"Você vai precisar disto, Jasper. Comece pela Ilha dos Corais... e não dê ouvidos à canção. Pode me chamar de Navegador.\" E sumiu na névoa. Só então Jasper percebeu: nunca tinha dito seu nome a ninguém naquele porto.": "「これが必要になる、ジャスパー。まずはサンゴの島へ…歌には耳をかすな。わたしのことは〈航海者〉と呼べばいい」男は霧の中に消えた。そのときジャスパーは気づいた。この港で、自分の名前をだれにも名のったことはなかったのだ。",
  "Ao amanhecer, Jasper içou as velas. Ninguém acreditava que um único pirata pudesse enfrentar as Ilhas Amaldiçoadas. Mas Jasper nunca foi muito bom em ouvir conselhos sensatos. A aventura estava só começando!": "夜明け、ジャスパーは帆をあげた。たったひとりの海賊が呪われた島々に立ちむかえるなんて、だれも信じなかった。でもジャスパーは、まともな忠告を聞くのがむかしから苦手なのだ。冒険はまだ始まったばかり！",
  "Mesmo derrotada, a Bruxa Vodu começou a rir no meio de seus bonecos. \"Você acha que fui eu quem amaldiçoou estes mares, pirata? Eu só escuto o que o oceano sussurra.\"": "負けたというのに、ブードゥーの魔女は人形にかこまれて笑いだした。「この海を呪ったのがわたしだと思ってるのかい、海賊さん？ わたしは海のささやきを聞いているだけさ」",
  "Ela jogou ossos e conchas no caldeirão, e a fumaça mostrou uma visão: templos enormes no fundo do mar, colunas de mármore e olhos antigos se abrindo na escuridão.": "魔女が骨と貝がらを大釜に投げこむと、煙の中にまぼろしがうかんだ。海の底にそびえる巨大な神殿、大理石の柱、そして暗闇の中でひらく古い瞳。",
  "\"Algo muito antigo está despertando. As criaturas destas ilhas estão apenas inquietas, como bichos antes da tempestade. Desça ao abismo, pirata. O Kraken guarda a última peça do disco.\"": "「とても古い何かが目をさましつつある。この島々の生きものたちは、嵐の前の動物みたいにさわいでいるだけさ。深淵へおりな、海賊さん。円盤の最後のかけらは、クラーケンが守っている」",
  "O Kraken afundou de volta para as profundezas, e um silêncio enorme tomou conta do oceano. Pela primeira vez em muito tempo, o mar das Ilhas Amaldiçoadas ficou calmo.": "クラーケンは深海へとしずんでいき、海は大きな静けさにつつまれた。ずいぶん久しぶりに、呪われた島々の海がおだやかになった。",
  "Entre os destroços que o monstro deixou para trás, Jasper encontrou a última peça do disco de bronze. Quando as dez partes se encaixaram, as gravuras começaram a brilhar.": "怪物がのこしたがれきの中で、ジャスパーは青銅の円盤の最後のかけらを見つけた。十のかけらがぴたりとはまると、きざまれた模様が光りはじめた。",
  "O disco revelou um mapa diferente de qualquer outro: ilhas com templos de mármore, montanhas sagradas e símbolos de deuses antigos. No centro, uma inscrição: \"O Mapa dos Deuses\".": "円盤がうかびあがらせたのは、見たこともない地図だった。大理石の神殿がたつ島々、聖なる山、古の神々のしるし。そのまん中には「神々の地図」ときざまれていた。",
  "No alto de um rochedo, uma figura de chapéu observava em silêncio. \"Agora começa de verdade, Jasper\", murmurou o Navegador. Quando Jasper olhou para trás, não havia ninguém lá.": "岩山の上から、帽子の人影がだまって見つめていた。「ここからが本当の始まりだ、ジャスパー」と〈航海者〉はつぶやいた。ジャスパーがふりかえったとき、そこにはだれもいなかった。",
  "As Ilhas Amaldiçoadas eram só o começo. Em algum lugar além do horizonte, onde os mitos gregos são reais, o Mapa dos Deuses espera por Jasper. O Capítulo 2 chega em breve!": "呪われた島々は、ほんの始まりにすぎなかった。水平線のかなた、ギリシャの神話が本当に生きている場所で、神々の地図がジャスパーを待っている。第2章、もうすぐ！",
  "Uma canção doce atravessa a névoa, como o Navegador avisou. Na Ilha dos Corais, uma sereia atrai navios para os recifes com sua voz encantada. Tape os ouvidos e segure firme o leme, Jasper!": "〈航海者〉が言ったとおり、霧のむこうから甘い歌声が聞こえてくる。サンゴの島では、人魚が魔法の声で船を岩礁へさそいこむ。耳をふさいで、舵をしっかりにぎれ、ジャスパー！",
  "A canção silenciou. Entre os corais, Jasper encontrou um estranho pedaço de bronze coberto de gravuras antigas. Parece fazer parte de algo maior...": "歌声がやんだ。サンゴのあいだで、ジャスパーは古い模様がきざまれたふしぎな青銅のかけらを見つけた。何か大きなものの一部みたいだ…",
  "Dentro da gruta navega um navio que não deveria mais existir. Seu capitão continua no leme mesmo depois da morte, preso a algo que aconteceu há muito tempo. E ele não gosta nada de visitas!": "洞くつの中には、もう存在しないはずの船がただよっている。その船長は死んでもなお舵をにぎり、遠いむかしの出来事にしばられている。そして、お客がだいきらいだ！",
  "O Capitão Fantasma finalmente descansou. No diário de bordo, uma frase se repetia em todas as páginas: \"O mar acordou.\" Entre as folhas, outro pedaço de bronze.": "幽霊船長はようやく眠りについた。航海日誌のどのページにも、同じ一文がくり返されていた。「海が目をさました」ページのあいだには、もうひとつの青銅のかけら。",
  "A Tartaruga Anciã é mais velha que qualquer mapa. Dizem que ela guarda um segredo esquecido e que pouquíssimos mortais conseguiram impressioná-la. Prepare-se para uma conversa difícil... e para muitos cocos!": "長老ガメはどんな地図よりも年をとっている。忘れられた秘密を守っていて、彼女を感心させた人間はほとんどいないという。むずかしい話し合いと、たくさんのココナッツを覚悟しよう！",
  "A tartaruga aceitou a derrota com toda a calma do mundo. \"Faz mil anos que o mar não fica tão inquieto\", disse ela, antes de entregar o fragmento de bronze que guardava no casco.": "カメは、このうえなく落ちついて負けをみとめた。「海がこんなにさわがしいのは千年ぶりじゃ」そう言って、こうらにしまっていた青銅のかけらをわたしてくれた。",
  "Barbatanas enormes cortam a água em volta do Recife dos Dentes. O tubarão que domina estas águas ataca qualquer barco que se aproxime. Rápido, feroz e sempre com fome!": "牙の岩礁のまわりを、巨大な背びれが切りさいていく。この海を支配するサメは、近づく船をかたっぱしからおそう。速くて、どうもうで、いつも腹ぺこだ！",
  "O tubarão fugiu para o fundo. Presa entre os dentes que ele perdeu no recife, brilhava mais uma peça de bronze. Já são quatro, e as gravuras começam a se encaixar.": "サメは海の底へにげていった。岩礁にのこされた歯のあいだで、またひとつ青銅のかけらが光っていた。これで四つ。模様がつながりはじめている。",
  "Uma praia coberta de ouro e pedras preciosas! O Caranguejo Gigante protege cada moeda como se fosse a própria vida. E, no meio do tesouro, alguma coisa brilha de um jeito diferente...": "金と宝石におおわれた浜辺！ 巨大ガニは、一枚一枚の金貨を自分の命みたいに守っている。そして宝の山のまん中で、何かがちがう光をはなっている…",
  "No meio de tanto ouro, o objeto mais valioso era um velho pedaço de bronze. O caranguejo o guardava como seu maior tesouro, sem nem saber o que era.": "あれほどの金貨の中で、いちばん価値があったのは古い青銅のかけらだった。カニはそれが何かも知らずに、いちばんの宝物として守っていたのだ。",
  "As águas brilham como se o céu tivesse caído no oceano. Uma enguia elétrica transformou a região numa armadilha de choques. Quem entra aqui sai, no mínimo, com o cabelo em pé!": "まるで空が海に落ちてきたみたいに、水が光っている。電気ウナギがこのあたりをビリビリのわなに変えてしまった。ここに入った者は、少なくとも髪の毛が逆立って出てくる！",
  "As faíscas se apagaram. Jasper percebeu que a enguia não atacava por maldade: ela fugia de algo que vinha das profundezas. Na toca dela, outro fragmento de bronze.": "火花が消えた。ジャスパーは気づいた。ウナギは悪意でおそっていたんじゃない。深海からやってくる何かからにげていたのだ。ウナギのすみかには、また青銅のかけらがあった。",
  "Nas profundezas existe um salão onde a música nunca termina. O Músico das Almas rege uma orquestra de fantasmas e hipnotiza quem escuta sua melodia. Alguém precisa interromper esse espetáculo!": "深海には、音楽が鳴りやまない大広間がある。魂の音楽家は幽霊のオーケストラを指揮し、その旋律を聞いた者をとりこにしてしまう。だれかがこのショーを止めなくては！",
  "A última nota ecoou e o salão ficou em silêncio. Sobre a estante de partituras estava mais um fragmento, gravado com a mesma melodia que o Músico tocava sem parar.": "最後の一音がひびき、大広間は静まりかえった。譜面台の上には、音楽家がずっと弾きつづけていたのと同じ旋律がきざまれた、もうひとつのかけらがあった。",
  "No Mar Gelado vive a Baleia Branca, uma lenda mais antiga que qualquer navio. Ela não parece malvada... mas não deixa ninguém passar. Prepare-se para enfrentar o maior animal dos mares!": "氷の海には、どんな船よりも古い伝説、白鯨がすんでいる。悪いやつには見えない…でも、だれひとり通してはくれない。海でいちばん大きな生きものに立ちむかう準備をしよう！",
  "A Baleia Branca mergulhou em paz e deixou um fragmento de bronze boiando entre o gelo. Na névoa, um bote passou ao longe. O Navegador acenou: \"A Bruxa está esperando por você, Jasper.\"": "白鯨はしずかにもぐっていき、氷のあいだに青銅のかけらをのこしていった。霧の中、遠くを小舟が通りすぎる。〈航海者〉が手をふった。「魔女が待っているぞ、ジャスパー」",
  "No Pântano das Velas vive a Bruxa Vodu, que conhece forças antigas e magias proibidas. Dizem que ela já costurou um boneco com a sua cara, Jasper. Cuidado com os alfinetes!": "ろうそくの沼には、古の力と禁じられた魔術を知るブードゥーの魔女がすんでいる。もうきみの顔の人形をぬいあげたといううわさだ、ジャスパー。まち針に気をつけて！",
  "\"Você ainda não entendeu, pirata\", riu a Bruxa, entregando o fragmento que escondia num boneco. \"Eu não amaldiçoei estes mares. Volte ao mapa... e eu lhe mostro o que está despertando.\"": "「まだわかってないね、海賊さん」魔女は笑いながら、人形の中にかくしていたかけらをさしだした。「この海を呪ったのはわたしじゃない。地図にもどりな…目ざめつつあるものを見せてあげるよ」",
  "As pistas apontam para o abismo. O Kraken, a criatura mais temida dos sete mares, guarda a última peça do disco. Lá embaixo, só pérolas gigantes iluminam a escuridão, e ele vai tentar fechar cada uma delas. Hora de acabar com isso!": "手がかりは深淵をさしている。七つの海でもっともおそれられる怪物クラーケンが、円盤の最後のかけらを守っているのだ。海の底では巨大な真珠だけが闇をてらし、クラーケンはそのすべてをとじようとする。決着をつけよう！",
  "O Kraken afundou na escuridão e, entre os destroços, brilha a última peça do disco. Volte ao mapa: o disco está pronto para revelar seu segredo.": "クラーケンは闇の中へしずみ、がれきのあいだで円盤の最後のかけらが光っている。地図にもどろう。円盤が秘密をあかすときがきた。",
  "As Ilhas Amaldiçoadas": "呪われた島々",
  "O Aviso da Bruxa": "魔女のお告げ",
  "Fragmento do disco": "円盤のかけら",
  "Abismo Sem Fundo": "底なしの深淵",
  "Fechou!": "とじた！"
 },
};
for (const l in HIST_TR) if (typeof TRADUCOES !== 'undefined' && TRADUCOES[l]) Object.assign(TRADUCOES[l], HIST_TR[l]);

// ---------- cartão do fim de partida na vitória do modo história (chamado pelo game.js) ----------
// x = centro; y0 = topo do cartão; o ouro é desenhado pelo game.js embaixo
function fimCardHistExtra() { return H >= 720 ? 88 : 0; }   // altura a mais do cartão com o disco (tela baixa: sem disco, para os botões caberem)
const FIM_ESTRELAS_H = 46;   // altura da fila de estrelas no topo do cartão de vitória (game.js soma na altura do cartão)
function fimCardHistoria(cx, y0, cw, ch) {
    const H_ = histIlha(ilhaAtual);
    // estrelas ganhas nesta partida, uma de cada vez com um pulinho
    estrelasFila(cx, y0 + 30, 17, ilhaEstrelasGanhas, k => {
        const t = clock - overEm - ESTRELA_ESPERA - k * ESTRELA_PASSO;
        return t <= 0 ? 0 : t < 0.3 ? 0.4 + 0.6 * easeBack(t / 0.3) : 1;
    });
    if (ilhaEstrelasMelhorou && clock - overEm > ESTRELA_ESPERA + ilhaEstrelasGanhas * ESTRELA_PASSO)
        uiTxt('Novo recorde!', cx + cw * 0.36, y0 + 14, 12, '#B8301E', '#F4E6BC', FONTE_TXT, 3);
    y0 += FIM_ESTRELAS_H; ch -= FIM_ESTRELAS_H;
    uiTxt('Pontos', cx - 34, y0 + 30, 20, '#6a4220', '#F4E6BC', FONTE_TXT, 3);
    uiTxt(String(score), cx + 40, y0 + 30, 28, '#4a2a10', '#F4E6BC', FONTE_NUM, 4);
    ctx.strokeStyle = 'rgba(90,55,20,0.6)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(cx - cw * 0.3, y0 + 50); ctx.lineTo(cx + cw * 0.3, y0 + 50); ctx.stroke();
    const comDisco = fimCardHistExtra() > 0, rr = 38;
    if (comDisco) {   // o disco de bronze recebendo a peça desta ilha (ela entra com um pulinho)
        const t = clock - overEm - ESTRELA_ESPERA - ilhaEstrelasGanhas * ESTRELA_PASSO - 0.2;
        histDisco(cx, y0 + 60 + rr + 4, rr, k => k !== ilhaAtual ? ilhaVencida(k) : t > 0, t > 0 ? ilhaAtual : -1);
    }
    const extra = comDisco ? rr * 2 + 12 : 0;
    const areaW = cw * 0.84, top = y0 + 60 + extra, areaH = ch - 60 - 56 - extra;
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
