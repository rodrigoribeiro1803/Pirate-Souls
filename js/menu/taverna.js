// ============================================================
// TAVERNA (loja) - tela cheia, aberta pela ilha da Taverna no mapa
//   5 lojas lado a lado:  Mascotes ⟵ Alfaiataria ⟵ Taverna ⟶ Arsenal ⟶ Estaleiro
//   Taverna (meio): o polvo vende só os runs (as 4 garrafas nas prateleiras + a misteriosa embaixo)
//   Alfaiataria: roupas do Jasper   Estaleiro: navios   Mascotes: bichos   Arsenal: armas
//   setas dos lados da placa e o deslize do dedo levam à loja vizinha (dão a volta);
//   a fileira de bolinhas embaixo da placa pula direto para qualquer loja
// Imagens em assets/images/taverna/   (carregue ANTES do game.js, depois do rum.js)
// ============================================================

const TAV_W = 756, TAV_H = 1344;       // tamanho da imagem de fundo
// posições em pixels do fundo (756x1344)
const TAV = {
    // os itens ficam em zigue-zague (direita, meio, direita) para a placa de um não encostar no item de baixo
    // garrafas de rum expostas (cada uma abriria o livro na sua página). Pedido dele: nenhuma exposta, só a misteriosa.
    rums:    [],
    runs:    { x: 413, y: 540, h: 112 },             // garrafa misteriosa no meio da prateleira do meio (abre o livro de todos os runs)
    polvo:   { x: 285, y: 790, w: 320 },
    placa:   { x: 400, y: 905 },             // placa "Taverna" na frente do balcão             // y = linha do balcão (o polvo some atrás dela)
    lampiao: { x: 376, y: 215 },
    velas:   [[44, 518], [716, 518]]
};
// enfeites das prateleiras (só decoração, não estão à venda). x = meio do enfeite, y = tampo da prateleira, w = largura.
// sombras: uma para cada parte que encosta no tampo, em frações da imagem (x, y = centro; rx = meia largura).
// Todas usam o mesmo desenho (contato escuro + sombra suave), puxadas para longe do lampião.
// Cada um só aparece se o arquivo existir em assets/images/taverna/.
const TAV_ENFEITES = [];   // 16-12: luneta, garrafas, moedas, bússola, barril e dados agora vêm desenhados no fundo novo
const TAV_NAO_VENDE = 'Isso aí não está à venda!';
const TAV_FALAS = [
    'Bem-vindo, capitão!',
    'Rum fresquinho, direto do barril!',
    'Meu primo Kraken? Nem me fale dele...',
    'Oito braços e nenhum pra me ajudar a limpar!',
    'Pague com ouro, capitão. Fiado só amanhã!',
    'Tinta de polvo não é rum, capitão. Já tentaram.',
    'Esse barril aí? Não pergunte o que tem dentro.',
    'A Sereia canta bonito, mas não paga a conta.',
    'Lavo oito canecas de uma vez. Recorde da casa!',
    'Volte vivo, capitão. Morto não compra nada!',
    'O Capitão Fantasma deixou gorjeta... em moedas fantasmas.',
    'Um gole de rum e até o Kraken fica simpático.',
    'Não tenho ossos, mas tenho bom gosto!',
    'Cuidado com a Tartaruga. Ancorei nela achando que era ilha!',
    'A Enguia Elétrica só fica fraca quando acende. Espere a luz!',
    'O Músico Fantasma toca uma melodia. Repita na ordem e ele perde o compasso!',
    'A Bruxa Vodu tem um boneco com a sua cara. Desenhe o símbolo do peito dele e arranque os alfinetes!',
    'O mar está agitado hoje. Bom dia para gastar ouro!',
    'Garçom, cozinheiro e caixa. Ainda sobram cinco braços!',
    'Roupas novas ficam na Alfaiataria, logo à esquerda.',
    'Procurando um navio? O Estaleiro fica depois do Arsenal.'
];

// salas vizinhas (deslizam para o lado). Cada uma só abre se o fundo existir em assets/images/taverna/.
// vendedor: x = meio, y = linha dos pés, h = altura (pixels do fundo); falas[0] é a saudação ao entrar na sala.
// icone = imagem (em assets/images/) da bolinha da loja na fileira embaixo da placa; amb = som ambiente da sala (assets/audio/ambiente-<amb>.mp3)
const TAV_ORDEM = [-2, -1, 0, 1, 2, 3];   // da esquerda para a direita
const TAV_ICONE_TAVERNA = 'taverna/rum-misterio.png';
const TAV_SALAS = {
    '-2': { nome: 'Mascotes', fundo: 'mascotes-fundo.jpg', icone: 'barco/gaivota-1.png', amb: 'mascotes',
            zoom: 1.08, centroX: 438,   // a fonte aparece à direita
            alvos: [{ cat: 'mascotes', placa: 'Bichos', img: 'mascotes-gaiola.png', x: 285, y: 374, w: 147, base: 0, balanca: 0.025,
                      frente: { img: 'mascotes-gancho.png', dia: 'mascotes-gancho-dia.png', x: 262, y: 368, w: 31 / 1.5 } }],   // gaiola com tucano pendurada; 'frente' = ponta do gancho (recortada do fundo) por cima da argola
            enfeites: [{ img: 'mascotes-camaleao.png', x: 560, y: 434, h: 115, pe: 0.66, rot: -0.27, muda: true }],   // camaleão no poleiro (x = meio, y = pés, h = altura, pe = onde ficam os pés na imagem (0 topo, 1 base; o rabo passa do galho); muda = troca de cor a cada toque); só aparece se a imagem existir
            vendedor: { parado: 'orangotango-parado.png', acenando: 'orangotango-acenando.png', som: 'orangotangoFala', x: 500, y: 930, h: 445, falas: [
                'Bem-vindo, bem-vindo! Não pise no rato. Nem no outro rato.',
                'Todo bicho aqui tem nome. Eu é que esqueci os nomes.',
                'O papagaio repete tudo. Cuidado com o que fala!',
                'Esse caranguejo na barba? Foi ele que me adotou.',
                'Mascotes novos chegando! Assim que eu achar onde se esconderam.',
                'Um peixinho dourado dá sorte. Dois dão confusão.',
                'Já tentei vender o polvo. Ele não aceitou.',
                'Cuidado com o macaco! ...Ah não, o macaco sou eu.'
            ] } },
    '-1': { nome: 'Alfaiataria', fundo: 'alfaiataria-fundo.jpg', icone: 'taverna/prateleira-chapeu.png', amb: 'alfaiataria',
            zoom: 1.08, centroX: 375,   // mostra a mesa das velas, à esquerda
            alvos: [{ cat: 'capitaes', placa: 'Roupas', zona: { x: 452, y: 535, w: 150, h: 260 } }],   // manequim com o casaco (já desenhado no fundo)
            vendedor: { parado: 'garca-parada.png', acenando: 'garca-acenando.png', som: 'garcaFala', x: 276, y: 930, h: 455, falas: [
                'Bem-vindo à Alfaiataria. Cada roupa aqui foi costurada para o mar.',
                'Um bom casaco aguenta sal, vento e pólvora.',
                'Tiro as medidas com os olhos. Nunca errei um ponto.',
                'A roupa certa muda o jeito que a tripulação te olha.',
                'Linha encerada não arrebenta na tempestade.',
                'Tecidos novos chegam com os navios mercantes.'
            ] } },
    '1':  { nome: 'Arsenal',  fundo: 'arsenal-fundo.jpg', icone: 'taverna/arsenal-bacamarte.png', amb: 'arsenal',
            zoom: 1.08, centroX: 474,   // mostra a forja acesa, à direita
            // itens à venda da sala: x = meio, y = onde a imagem apoia (base = fração da altura da imagem que fica nesse y), w = largura, rot = inclinação (rad)
            // zona = retângulo de algo que já está desenhado no fundo (pixels do fundo); placa = plaquinha embaixo (opcional)
            alvos: [
                { cat: 'armas', semBrilho: true, clica: false, img: 'arsenal-arpao.png', x: 384, y: 437, w: 260, base: 0.4, sombra: { dx: 1, dy: 4, blur: 4, a: 0.28 } },           // arpão deitado na parede de cima (sem placa)
                { cat: 'armas', placa: 'Armas', zona: { x: 414, y: 548, w: 188, h: 150 } }               // espadas cruzadas (já desenhadas no fundo) com a placa
            ],
            vendedor: { parado: 'morsa-parada.png', acenando: 'morsa-acenando.png', som: 'morsaFala', x: 282, y: 925, h: 375, falas: [
                'Bem-vindo ao Arsenal. Não toque em nada... ainda.',
                'Canhão bom é canhão bem lubrificado.',
                'Essas presas? Já abri muito barril com elas.',
                'Pólvora seca, capitão. Molhada só serve pra chorar.',
                'Forjo de tudo. Menos paciência.',
                'Armas novas chegando. Volte logo, capitão!',
                'Cuidado com o barril da esquerda. Ou da direita. Esqueci qual.',
                'O polvo vende rum. Eu vendo o que faz o rum valer a pena.'
            ] } },
    '2':  { nome: 'Estaleiro', fundo: 'estaleiro-fundo.jpg', icone: 'taverna/prateleira-navio.png', amb: 'estaleiro',
            zoom: 1.08, centroX: 372,   // a maquete à esquerda e o pôr do sol à direita
            alvos: [{ cat: 'navios', placa: 'Navios', zona: { x: 95, y: 595, w: 185, h: 190 } }],   // maquete do navio na bancada (já desenhada no fundo)
            vendedor: { parado: 'castor-parado.png', acenando: 'castor-acenando.png', som: 'castorFala', x: 408, y: 930, h: 375, falas: [
                'Bem-vindo ao Estaleiro. Aqui nasce todo navio que vale a pena.',
                'Madeira boa se escolhe pelo som da batida.',
                'Cada casco que sai daqui foi calafetado à mão.',
                'Um navio é tão forte quanto a sua quilha.',
                'Escolha com calma. Um bom navio leva você até o fim do mapa.',
                'Tenho plantas de navios de todos os mares.'
            ] } },
    '3':  { nome: 'Espadaria', fundo: 'espadaria-fundo.jpg', icone: 'taverna/espada-classico.png', amb: 'espadaria',
            zoom: 1.08, centroX: 408, centroYDeitado: 625,   // tela deitada: a câmera desce para os botões das salas não cobrirem o quadro
            // as espadas que ainda não são suas ficam no quadro, 3 por vez; comprou uma, a próxima ocupa o lugar (tavVagaEspada). Tocar numa abre o livro na página dela
            alvos: Object.keys(ESPADAS).map(id => ({ cat: 'espadas', item: id, vaga: true, img: 'espada-' + id + '.png', x: 286, y: 0, w: 168, base: 0.5, semBrilho: true, sombra: { dx: 1, dy: 3, blur: 3, a: 0.35 } }))
                .concat([{ cat: 'espadas', placa: 'Espadas', zona: { x: 193, y: 543, w: 188, h: 156 }, frente: { img: 'espadaria-ganchos.png', x: 190.8, y: 541.2, w: 192.8 } }]),
            vendedor: { parado: 'espadarte-parado.png', acenando: 'espadarte-acenando.png', som: 'espadarteFala', x: 520, y: 925, h: 385, falas: [
                'Bem-vindo à Espadaria. Aqui nenhuma lâmina é igual à outra.',
                'Uma espada não faz o capitão. Mas anuncia a chegada dele.',
                'O corte é o mesmo em todas. O rastro é que conta quem você é.',
                'Esta cicatriz? Foi a última vez que baixei a guarda.',
                'Afio cada lâmina ao nascer do sol. Nunca faltei um dia.',
                'Firme o pulso, capitão. O resto a lâmina ensina.'
            ] } }
};
// DIA E NOITE: das 6h às 18h (hora do aparelho) cada sala mostra a arte de dia, com o lampião e as velas apagados; no resto, a de noite.
// O Estaleiro ainda tem o pôr do sol, das 17h às 19h. Para testar sem mudar o relógio: ?hora=12, ?hora=17 ou ?hora=22 no endereço.
const TAV_NOITE = { 0: 'taverna-fundo.jpg' }, TAV_DIA = { 0: 'taverna-dia.jpg', '-2': 'mascotes-dia.jpg', 3: 'espadaria-dia.jpg', 1: 'arsenal-dia.jpg', '-1': 'alfaiataria-dia.jpg', 2: 'estaleiro-dia.jpg' }, TAV_POR = { 2: 'estaleiro-por.jpg' };
for (const k in TAV_SALAS) TAV_NOITE[k] = TAV_SALAS[k].fundo;
let tavHora = 12;
const tavHoraAgora = () => horaAgora();   // (carregando.js)
// artes da sala na ordem de preferência para a hora: [arquivo, letra da chave em SALAS_VIVAS]
function tavArtes(s) {
    const dia = [TAV_DIA[s], 'd'], por = [TAV_POR[s], 'p'], noite = [TAV_NOITE[s], ''], h = tavHora, ehDia = h >= 6 && h < 18;
    return (h === 17 || h === 18 ? [por, ehDia ? dia : noite, ehDia ? noite : dia] : ehDia ? [dia, por, noite] : [noite, por, dia]).filter(a => a[0]);
}
function tavVeHora() {   // ao abrir o jogo, ao entrar na taverna e ao trocar de sala; só baixa as artes do horário
    tavHora = tavHoraAgora();
    for (const k in TAV_NOITE) { const n = tavArtes(k)[0][0]; if (!tavImgs[n]) { tavImgs[n] = new Image(); tavImgs[n].src = 'assets/images/taverna/' + n; } }
}
// arte da sala agora: a do horário; se ela ainda não chegou, outra que já esteja pronta. dia = lampião e velas apagados; viva = chave em SALAS_VIVAS
function tavArte(s) {
    const L = tavArtes(s), a = L.find(x => tavOk(tavImgs[x[0]])) || L[0];
    return { fundo: a[0], dia: a[1] === 'd', viva: s + a[1] };
}
const tavImgs = {};
tavVeHora();
for (const n of ['taverneiro-parado.png', 'taverneiro-acenando.png', 'rum-misterio.png', 'espadaria-quadro.png']) {
    tavImgs[n] = new Image(); tavImgs[n].src = 'assets/images/taverna/' + n;
}
for (const k in TAV_SALAS) {
    const S = TAV_SALAS[k], v = S.vendedor, nomes = [].concat(v ? [v.parado, v.acenando] : [], ...(S.alvos || []).map(a => (a.img ? [a.img] : []).concat(a.frente ? [a.frente.img, a.frente.dia].filter(Boolean) : [])), (S.enfeites || []).map(e => e.img));
    for (const n of nomes) if (!tavImgs[n]) { tavImgs[n] = new Image(); tavImgs[n].src = 'assets/images/taverna/' + n; }
}
// bolinhas da fileira embaixo da placa (uma por loja)
// ícone próprio da loja: assets/images/taverna/icones/loja-<nome>.png (enquanto não existe, usa a imagem de um item)
const TAV_ICONE_PROPRIO = { '-2': 'mascotes', '-1': 'alfaiataria', '0': 'taverna', '1': 'arsenal', '2': 'estaleiro', '3': 'espadaria' };
const tavIcoImgs = {};
for (const s of TAV_ORDEM) for (const f of [tavIcone(s), 'taverna/icones/loja-' + TAV_ICONE_PROPRIO[s] + '.png'])
    if (!tavIcoImgs[f]) { tavIcoImgs[f] = new Image(); tavIcoImgs[f].src = 'assets/images/' + f; }
function tavIconeImg(s) { const p = tavIcoImgs['taverna/icones/loja-' + TAV_ICONE_PROPRIO[s] + '.png']; return tavOk(p) ? p : tavIcoImgs[tavIcone(s)]; }
function tavIcone(s) { return s === 0 ? TAV_ICONE_TAVERNA : TAV_SALAS[s].icone; }
// som ambiente da sala aberta (game.js): sem o arquivo da sala, fica o da taverna
function tavAmbiente() { const S = TAV_SALAS[tavSala]; return S && S.amb ? [S.amb, 'taverna'] : 'taverna'; }
for (const e of TAV_ENFEITES) { e.im = new Image(); e.im.src = 'assets/images/taverna/' + e.img; }
const tavOk = im => im && im.complete && im.naturalWidth > 0;

// ---------- imagens com filtro "assado" ----------
// ctx.filter a cada quadro (sépia, sombra borrada, cinza) pesa muito no celular. Aqui o filtro é aplicado
// uma vez só numa tela à parte (no tamanho em que aparece) e depois só se desenha a cópia pronta.
const FILTRO_OK = (() => { try { const g = document.createElement('canvas').getContext('2d'); g.filter = 'blur(1px)'; return g.filter === 'blur(1px)'; } catch (e) { return false; } })();
const imFiltroCache = new Map();
// blurTela = raio do borrão em pixels da tela (0 = sem borrão)
function desenhaFiltrada(im, filtro, x, y, w, h, blurTela) {
    if (!im || !im.naturalWidth) return;
    if ((!filtro || filtro === 'none') && !blurTela) { ctx.drawImage(im, x, y, w, h); return; }
    if (!FILTRO_OK) { if (!/brightness\(0\)/.test(filtro)) ctx.drawImage(im, x, y, w, h); return; }   // sem filtro no navegador: desenha normal (e pula a sombra)
    const esc = Math.min(1, Math.ceil(Math.max(w / im.naturalWidth, h / im.naturalHeight) * 2 * 10) / 10);   // até 2x o tamanho na tela
    const cw = Math.max(1, Math.round(im.naturalWidth * esc)), ch = Math.max(1, Math.round(im.naturalHeight * esc));
    const b = blurTela ? Math.max(1, Math.round(blurTela * cw / w)) : 0, pad = b * 2;
    const key = im.src + '|' + filtro + '|' + b + '|' + cw;
    let c = imFiltroCache.get(key);
    if (!c) {
        if (imFiltroCache.size > 80) imFiltroCache.clear();     // não deixa a memória crescer sem limite
        c = document.createElement('canvas'); c.width = cw + pad * 2; c.height = ch + pad * 2;
        const g = c.getContext('2d'); g.filter = filtro + (b ? ' blur(' + b + 'px)' : ''); g.drawImage(im, pad, pad, cw, ch);
        imFiltroCache.set(key, c);
    }
    const kx = w / cw, ky = h / ch;
    ctx.drawImage(c, x - pad * kx, y - pad * ky, c.width * kx, c.height * ky);
}
// retângulo do enfeite na tela (null se a imagem não existe)
function tavEnfeiteRect(e) {
    if (!tavOk(e.im)) return null;
    const q = tavTx(e.x, e.y), w = e.w * q.k, h = w * e.im.naturalHeight / e.im.naturalWidth;
    return { x: q.x - w / 2, y: q.y - h + 10 * q.k, w: w, h: h, k: q.k };   // afunda um pouco no tampo
}

let tavSub = null;                 // null | 'navios' | 'capitaes' | 'runs' | 'armas' | 'mascotes' | 'espadas'
let tavFala = TAV_FALAS[0], tavFalaT = 0, tavAceno = 0;   // tavAceno: tempo do aceno (só quando você aperta para comprar)
let tavNegaT = -9;                 // sem ouro: o botão de comprar balança a partir daqui (a frase que subia na tela saiu: pedido dele, 31-12-2026)
let tavUltimoT = null;
let tavFalaSala = 0;                 // de que sala é quem está falando (o balão só aparece nela)
let tavSala = 0, tavDesliza = null;    // sala aberta (-2 mascotes, -1 alfaiataria, 0 taverna, 1 arsenal, 2 estaleiro, 3 espadaria) e animação { de, para, dir, t }
const TAV_DESLIZA_T = 0.62;          // duração da troca de sala (s)
const TAV_PARALLAX = 1.3;            // vendedores e itens andam 30% mais que o fundo (profundidade)
const TAV_MOLA = 1.1;                // quanto passa do ponto no fim e volta (0 = sem mola)
let tavFundoOff = 0, tavFrenteOff = 0;   // quanto o fundo e a frente da sala estão deslocados durante a troca
// curva da câmera: sai suave, passa um pouquinho do ponto e volta (mola)
function tavDeslizaCurva(u) { u = u * u * (2 - u); const c3 = TAV_MOLA + 1, v = u - 1;   // começa devagar (u²(2-u)) e termina com a mola
    return 1 + c3 * v * v * v + TAV_MOLA * v * v; }
// desenha algo preso ao fundo (anda junto com a parede, mais devagar que a frente)
function tavNoFundo(fn) { const dx = tavFundoOff - tavFrenteOff; if (!dx) { fn(); return; } ctx.save(); ctx.translate(dx, 0); fn(); ctx.restore(); }

// ---------- o polvo lembra da última partida ----------
// game.js e chefes.js avisam pelo tavLembra(); na próxima visita ele comenta (uma vez só) e depois esquece.
const TAV_FALAS_CHEFE = {
    sereia: 'Venceu a Sereia? Agora ela vai cantar em outra freguesia!',
    fantasma: 'Venceu o Capitão Fantasma? Já não era sem tempo!',
    caranguejo: 'Pegou o tesouro do Caranguejo? Gaste aqui, capitão!',
    tubarao: 'Venceu o Tubarão? Os peixes da casa agradecem!',
    kraken: 'Venceu o Kraken?! Não conte pro resto da família...',
    baleia: 'Venceu a Baleia Branca? Essa história vale uma rodada!',
    tartaruga: 'Venceu a Tartaruga Anciã? E eu achando que era só uma ilha!',
    enguia: 'Venceu a Enguia Elétrica? Meus oito braços ainda estão arrepiados!',
    musico: 'Venceu o Músico Fantasma? Finalmente um pouco de silêncio por aqui!',
    bruxa: 'Venceu a Bruxa Vodu? Ainda bem! Eu já estava sentindo umas agulhadas nos tentáculos...'
};
const TAV_FALAS_DERROTA = ['Voltou inteiro? Pensei que o mar tinha te levado!', 'Mais uma surra do mar? Senta aí, capitão.'];
let tavMemoria = { perdeu: false, recorde: false, chefe: null };
function tavLembra(o, valor) {
    if (o === 'chefe') tavMemoria.chefe = valor;                                   // chefe vencido (bossDie, chefes.js)
    else if (o === 'fim') { tavMemoria.perdeu = true; tavMemoria.recorde = !!valor; }   // fim de jogo (game.js); valor = bateu o recorde
}
function tavSaudacao() {
    const m = tavMemoria;
    tavMemoria = { perdeu: false, recorde: false, chefe: null };
    if (m.recorde) return 'Novo recorde, capitão! Essa merece um brinde!';
    if (m.chefe && TAV_FALAS_CHEFE[m.chefe]) return TAV_FALAS_CHEFE[m.chefe];
    if (m.perdeu) return TAV_FALAS_DERROTA[Math.floor(Math.random() * TAV_FALAS_DERROTA.length)];
    if (wallet < Math.min(...RUM_ORDEM.map(t => RUNS[t].preco))) return 'Bolsos vazios de novo, capitão?';   // não dá para comprar nem o rum mais barato
    return TAV_FALAS[0];
}

function tavAbre() { lisaAquece(); tavVeHora(); tavSala = 0; tavFalaSala = 0; tavDesliza = null; tavSub = null; tavEscolhe = null; tavFala = tavSaudacao(); tavFalaT = 3.5; tavAceno = 0; tavUltimoT = null; }

const TAV_ZOOM = 1.25;                  // aproxima um pouco (corta parte do chão)
const TAV_CENTRO = { x: 400, y: 560 };  // ponto do fundo que fica no meio da tela
let tavZoom = TAV_ZOOM;                    // cada sala pode mostrar mais ou menos do fundo (zoom em TAV_SALAS)
let tavCentroX = TAV_CENTRO.x, tavCentroYDeitado = TAV_CENTRO.y;           // cada sala pode olhar um pouco mais para um lado (centroX em TAV_SALAS)
const TAV_CAMERA_TAVERNA = { zoom: 1, centroX: 376 };   // a sala do polvo mostra as janelas e o kraken do balcão inteiros
function tavCamera(s) { const S = (s === 0 ? TAV_CAMERA_TAVERNA : TAV_SALAS[s]) || {}; tavZoom = S.zoom || TAV_ZOOM; tavCentroX = S.centroX || TAV_CENTRO.x; tavCentroYDeitado = S.centroYDeitado || TAV_CENTRO.y; }
function tavTx(px, py) {
    const sc = Math.max(W / TAV_W, H / TAV_H) * tavZoom;
    // não deixa aparecer a borda da imagem
    let cx = tavCentroX, cy = W > H ? tavCentroYDeitado : TAV_CENTRO.y;
    const mx = W / 2 / sc, my = H / 2 / sc;
    cx = Math.max(mx, Math.min(TAV_W - mx, cx)); cy = Math.max(my, Math.min(TAV_H - my, cy));
    return { x: W / 2 + (px - cx) * sc, y: H / 2 + (py - cy) * sc, k: sc };
}

// poeirinha flutuando devagar só em volta do lampião (não desce até as prateleiras)
const TAV_POEIRA = Array.from({ length: 22 }, (_, i) => ({ s: (i * 0.618) % 1, l: (i * 0.377 + 0.11) % 1, f: i * 2.4, v: 3 + (i * 7) % 5, tam: 0.9 + ((i * 5) % 7) / 6 }));
function tavPoeira() { tavNoFundo(tavPoeiraDesenha); }
function tavPoeiraDesenha() {
    const ALT = 150;                                   // altura da nuvem de poeira (pixels do fundo, abaixo do lampião)
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (const p of TAV_POEIRA) {
        const d = (p.s * ALT + clock * p.v) % ALT;                  // desce bem devagar e recomeça em cima
        const lado = (p.l * 1.6 - 0.8) + Math.sin(clock * 0.5 + p.f) * 0.2;    // posição dentro do cone (-1 a 1)
        const bx = TAV.lampiao.x + lado * (120 + d * 0.1), by = TAV.lampiao.y - 40 + d + Math.sin(clock * 0.8 + p.f) * 5;
        const q = tavTx(bx, by);
        const a = Math.sin(Math.PI * d / ALT) * (1 - 0.7 * Math.min(1, Math.abs(lado))) * (0.55 + 0.45 * Math.sin(clock * 1.7 + p.f));
        if (a <= 0.02) continue;
        ctx.fillStyle = 'rgba(255,214,140,' + Math.min(1, a).toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(q.x, q.y, Math.max(1.1, p.tam * 2.8 * q.k), 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
}
// mancha de sombra oval que vai sumindo nas bordas
function tavSombra(x, y, rx, ry, a) {
    ctx.save(); ctx.translate(x, y); ctx.scale(rx, ry);
    luzBola(ctx, 'sombraTav', [[0, '20,8,2', 1], [0.6, '20,8,2', 0.7], [1, '20,8,2', 0]], 0, 0, 1, a);
    ctx.restore();
}
function tavLuz(x, y, r, a) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    nevoaBola(ctx, '255,170,70', x, y, r, a);
    ctx.restore();
}

// retângulos tocáveis de cada prateleira (na tela)
function tavAlvos() {
    const r = tavTx(TAV.runs.x, TAV.runs.y), rw = 110 * r.k;
    return {
        rums: TAV.rums.map(g => {                  // cada garrafa (largura pela proporção da imagem; sem imagem, 0,55 da altura)
            const q = tavTx(g.x, g.y), im = rumImgs[g.t], h = g.h * q.k;
            const w = h * (tavOk(im) ? im.naturalWidth / im.naturalHeight : 0.55);
            return { t: g.t, x: q.x - w / 2, y: q.y - h - 4, w: w, h: h + 8, pe: q, ih: h };
        }),
        runs: { x: r.x - rw / 2, y: r.y - TAV.runs.h * r.k - 6, w: rw, h: TAV.runs.h * r.k + 10 }
    };
}

// a história das Espadas da Essência (historia.js): na 1ª visita à Espadaria o livro abre sozinho; depois fica o livrinho embaixo do X
const TAV_LIVRO_ESPADAS = () => ({ x: W - 34, y: 92, r: 20 });
function tavLivroEspadas() { return tavSala === 3 && !tavSub && !tavDesliza && histEspadasVista; }
let tavEspadasT = 0;
function tavHistoriaEspadas(dt) {
    if (tavSala !== 3 || tavSub || tavDesliza || histEspadasVista || transOcupada()) { tavEspadasT = 0; return; }
    HIST_ESPADAS.forEach(histImg);   // vai baixando as artes
    tavEspadasT += dt;
    if (tavEspadasT > 0.8 && (histImg(HIST_ESPADAS[0]) || tavEspadasT > 3)) { tavEspadasT = 0; histEspadasAbre(); }
}
function tavDesenha() {
    const dt = tavUltimoT === null ? 0 : Math.min(0.1, Math.max(0, clock - tavUltimoT));
    tavUltimoT = clock;
    tavFalaT = Math.max(0, tavFalaT - dt);
    tavAceno = Math.max(0, tavAceno - dt);

    ctx.fillStyle = '#1c120b'; ctx.fillRect(0, 0, W, H);
    // salas: durante o deslize desenha as duas, uma empurrando a outra
    // a câmera anda de uma sala para a outra: o fundo é contínuo e a frente (vendedor, itens, placa) anda mais (parallax)
    const cena = (s, off, slot) => {
        tavFundoOff = off; tavFrenteOff = off * TAV_PARALLAX;
        ctx.save(); ctx.translate(tavFrenteOff, 0);
        if (slot) { ctx.beginPath(); ctx.rect(slot[0] - tavFrenteOff, -10, slot[1] - slot[0], H + 20); ctx.clip(); }   // cada sala só aparece do lado dela da viga
        tavCamera(s);
        if (s === 0) tavCenaTaverna(); else tavCenaSala(s);
        ctx.restore();
        tavCamera(tavSala);
        tavFundoOff = tavFrenteOff = 0;
    };
    if (tavDesliza) {
        const D = tavDesliza; D.t += dt;
        const u = Math.min(1, D.t / TAV_DESLIZA_T), e = tavDeslizaCurva(u);
        const emenda = D.dir > 0 ? W * (1 - e) : W * e;               // onde uma parede encontra a outra
        const esq = [-1e4, emenda], dir = [emenda, 1e4];
        cena(D.de, -D.dir * e * W, D.dir > 0 ? esq : dir);
        cena(D.para, D.dir * (1 - e) * W, D.dir > 0 ? dir : esq);
        const g = ctx.createLinearGradient(emenda - 22, 0, emenda + 22, 0);   // sombra da viga entre as salas
        g.addColorStop(0, 'rgba(20,10,4,0)'); g.addColorStop(0.5, 'rgba(20,10,4,0.55)'); g.addColorStop(1, 'rgba(20,10,4,0)');
        ctx.fillStyle = g; ctx.fillRect(emenda - 22, 0, 44, H);
        if (u >= 1) tavDesliza = null;
    } else cena(tavSala, 0, null);
    if (!tavSub && !tavDesliza) tavDesenhaSetas();

    // ouro do jogador + botão de voltar + bolinhas das lojas
    tavOuro();
    uiBotaoFechar(W - 34, 40, 20);
    if (!tavSub) tavDesenhaIcones();
    if (tavLivroEspadas()) histDesenhaBotaoLivro(TAV_LIVRO_ESPADAS());
    tavHistoriaEspadas(dt);

    if (tavSub && !tavEscolhe) tavDesenhaSub();
    if (tavEscolhe) tavDesenhaEscolhe();
}

// fundo de uma sala + luz do lampião (as três salas têm o lampião no mesmo lugar)
const tavFlicker = s => 0.75 + 0.25 * Math.sin(clock * 9 + s) * Math.sin(clock * 5.3 + s * 2);
function tavFundo(sala) {
    const A = tavArte(sala), bg = tavImgs[A.fundo];
    tavNoFundo(() => {
        ctx.save();
        const o = tavTx(0, 0);
        if (tavOk(bg)) { ctx.drawImage(bg, o.x, o.y, TAV_W * o.k, TAV_H * o.k); salaVivaPedacos(A.viva); }
        if (!A.dia) { const l = tavTx(TAV.lampiao.x, TAV.lampiao.y); tavLuz(l.x, l.y, 130 * l.k, 0.28 * tavFlicker(0)); }
        ctx.restore();
        salaVivaDesenha(A.viva);   // fogo, luz e movimento da sala (salas-vivas.js)
    });
    return A;
}
// plaquinha embaixo de um item à venda (r = retângulo do item na tela)
function tavPlaquinha(txt, r) {
    if (typeof mapaPlaca !== 'function') return;
    ctx.save(); const s = Math.min(1, W / 430) * 0.62; ctx.translate(r.x + r.w / 2, r.y + r.h + 4); ctx.scale(s, s); mapaPlaca(txt, 0, 0); ctx.restore();
}
// placa grande com o nome da sala (na frente do balcão)
// altura da placa: no lugar dela na arte, mas sempre com espaço para as bolinhas das lojas embaixo (no tablet elas cobriam a placa)
const tavIconeR = () => Math.max(17, Math.min(23, W / 19));
function tavPlacaY() {   // na mesma altura em todas as salas, seja qual for o zoom do fundo
    const s = Math.min(1.3, W / 330), r = tavIconeR(), era = tavZoom; tavZoom = TAV_ZOOM; const y = tavTx(tavCentroX, TAV.placa.y).y; tavZoom = era;
    return Math.max(30 * s, Math.min(y, H - 2 * r - 32 - 44 * s));
}
function tavPlacaSala(txt) {
    const q = { x: W / 2 };   // placa sempre no meio da tela
    if (typeof mapaPlaca === 'function') { ctx.save(); const s = Math.min(1.3, W / 330); ctx.translate(q.x, tavPlacaY());
        ctx.scale(s, s); mapaPlaca(txt, 0, 0); ctx.restore(); }
}
// retângulo do vendedor da sala na tela (null se não tem ou a imagem não existe)
function tavVendedorRect(s) {
    const v = TAV_SALAS[s] && TAV_SALAS[s].vendedor; if (!v) return null;
    const im = tavImgs[tavAceno > 0 && tavOk(tavImgs[v.acenando]) ? v.acenando : v.parado];
    if (!tavOk(im)) return null;
    const q = tavTx(v.x, v.y), h = v.h * q.k, w = h * im.naturalWidth / im.naturalHeight;
    return { x: q.x - w / 2, y: q.y - h, w: w, h: h, k: q.k, im: im, pe: q };
}
// em que gancho do quadro está a espada (0 a 2; -1 = esperando vaga). Primeiro as que faltam comprar; os ganchos que sobram
// ficam com as que já são do jogador, para o quadro nunca esvaziar (tocar nela abre a página com "Usar")
const TAV_GANCHOS = [570, 621, 672];
// o jogador escolhe quais das espadas dele ficam no quadro e em que gancho (tela tavEscolhe); null = gancho livre,
// que a loja usa para mostrar as espadas que ainda faltam comprar
let tavQuadro = [null, null, null];
try { const l = JSON.parse(localStorage.getItem('pirateMostruario') || '[]') || []; tavQuadro = tavQuadro.map((_, i) => ESPADAS[l[i]] && l.indexOf(l[i]) === i ? l[i] : null); } catch (e) { }
function tavQuadroPoe(id, k) {                                   // no próprio gancho: tira. Em outro: vai para lá (se ela já estava no quadro, as duas trocam de lugar)
    const de = tavQuadro.indexOf(id);
    if (de === k) tavQuadro[k] = null;
    else { if (de >= 0) tavQuadro[de] = tavQuadro[k]; tavQuadro[k] = id; }
    try { localStorage.setItem('pirateMostruario', JSON.stringify(tavQuadro)); } catch (e) { }
}
function tavVagaEspada(id) {
    const no = tavQuadro.map(e => e && tavTem('espadas', e) ? e : null);
    if (no.includes(id)) return no.indexOf(id);
    const l = Object.keys(ESPADAS).filter(e => e !== 'classico' && !no.includes(e));
    const k = l.filter(e => !tavTem('espadas', e)).concat(l.filter(e => tavTem('espadas', e))).indexOf(id), livres = [0, 1, 2].filter(g => !no[g]);
    return k >= 0 && k < livres.length ? livres[k] : -1;
}
// retângulo de um item à venda da sala (null se a imagem não existe)
function tavSalaAlvoRect(a) {
    if (a.zona) { const q = tavTx(a.zona.x, a.zona.y); return { x: q.x, y: q.y, w: a.zona.w * q.k, h: a.zona.h * q.k, zona: true }; }
    const im = tavImgs[a.img]; if (!tavOk(im)) return null;
    const vaga = a.vaga ? tavVagaEspada(a.item) : 0; if (vaga < 0) return null;
    const q = tavTx(a.x, a.vaga ? TAV_GANCHOS[vaga] : a.y), w = a.w * q.k, h = w * im.naturalHeight / im.naturalWidth, rot = a.rot || 0;
    // caixa em volta da imagem já inclinada (para tocar e para a plaquinha)
    const bw = Math.abs(w * Math.cos(rot)) + Math.abs(h * Math.sin(rot)), bh = Math.abs(w * Math.sin(rot)) + Math.abs(h * Math.cos(rot));
    return { x: q.x - bw / 2, y: q.y - bh * (a.base != null ? a.base : 0.5), w: bw, h: bh, im: im, cx: q.x, cy: q.y, iw: w, ih: h, rot: rot, base: a.base };
}
// camaleão: fica verde; cada toque passa para a próxima cor real de camaleão (fica salva).
// h = graus de hue-rotate sobre o verde da imagem, s = saturação, b = brilho
const TAV_CAMALEAO_CORES = [
    { h: 0, s: 1, b: 1 },              // verde
    { h: 55, s: 1, b: 1 },             // turquesa
    { h: 95, s: 1.05, b: 0.95 },       // azul
    { h: -48, s: 1.35, b: 1.12 },      // amarelo
    { h: -75, s: 1.25, b: 1.02 },      // laranja
    { h: -103, s: 2.6, b: 0.72 },      // vermelho
    { h: -75, s: 0.45, b: 0.7 }        // marrom
];
let tavCamaleao = Math.min(TAV_CAMALEAO_CORES.length - 1, Math.max(0, parseInt(localStorage.getItem('pirateCamaleao'), 10) || 0));
let tavCamaleaoDe = tavCamaleao, tavCamaleaoT0 = -9;   // cor de onde está vindo e quando começou a trocar
function tavCamaleaoTroca() {
    tavCamaleaoDe = tavCamaleao; tavCamaleao = (tavCamaleao + 1) % TAV_CAMALEAO_CORES.length; tavCamaleaoT0 = clock;
    localStorage.setItem('pirateCamaleao', tavCamaleao);
}
function tavCamaleaoFiltro() {
    const a = TAV_CAMALEAO_CORES[tavCamaleaoDe], b = TAV_CAMALEAO_CORES[tavCamaleao];
    const f = Math.min(1, Math.max(0, (clock - tavCamaleaoT0) / 0.8)), m = (1 - Math.cos(f * Math.PI)) / 2;   // troca em 0,8 s
    const L = (x, y) => x + (y - x) * m;
    return ' hue-rotate(' + L(a.h, b.h).toFixed(0) + 'deg) saturate(' + L(a.s, b.s).toFixed(2) + ') brightness(' + L(a.b, b.b).toFixed(2) + ')';
}
// cada cor do camaleão já pintada numa imagem própria (feito uma vez, pixel a pixel).
// Assim funciona também onde o canvas não aceita ctx.filter (Safari do iPhone) e fica mais leve no celular.
// Se o navegador não deixar ler os pixels (abrindo o index.html direto do disco), cai no ctx.filter.
let tavCamaleaoTintas = null;
function tavCamaleaoPinta(im) {
    if (tavCamaleaoTintas !== null) return tavCamaleaoTintas;
    const sepia = a => { const q = 1 - a; return [[0.393 + 0.607 * q, 0.769 - 0.769 * q, 0.189 - 0.189 * q], [0.349 - 0.349 * q, 0.686 + 0.314 * q, 0.168 - 0.168 * q], [0.272 - 0.272 * q, 0.534 - 0.534 * q, 0.131 + 0.869 * q]]; };
    const satura = v => [[0.213 + 0.787 * v, 0.715 - 0.715 * v, 0.072 - 0.072 * v], [0.213 - 0.213 * v, 0.715 + 0.285 * v, 0.072 - 0.072 * v], [0.213 - 0.213 * v, 0.715 - 0.715 * v, 0.072 + 0.928 * v]];
    const gira = g => { const c = Math.cos(g * Math.PI / 180), n = Math.sin(g * Math.PI / 180); return [
        [0.213 + c * 0.787 - n * 0.213, 0.715 - c * 0.715 - n * 0.715, 0.072 - c * 0.072 + n * 0.928],
        [0.213 - c * 0.213 + n * 0.143, 0.715 + c * 0.285 + n * 0.140, 0.072 - c * 0.072 - n * 0.283],
        [0.213 - c * 0.213 - n * 0.787, 0.715 - c * 0.715 + n * 0.715, 0.072 + c * 0.928 + n * 0.072]]; };
    try {
        const w = im.naturalWidth, h = im.naturalHeight, base = document.createElement('canvas');
        base.width = w; base.height = h; const bx = base.getContext('2d'); bx.drawImage(im, 0, 0);
        const px = bx.getImageData(0, 0, w, h).data;
        tavCamaleaoTintas = TAV_CAMALEAO_CORES.map(cor => {
            // mesma ordem do filtro antigo: sepia(0.15) brightness(0.92) hue-rotate saturate brightness (matriz aplicada à linha da cor)
            const passos = [[sepia(0.15), 0.92], [gira(cor.h), 1], [satura(cor.s), cor.b]];
            const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
            const cx = cv.getContext('2d'), out = cx.createImageData(w, h), o = out.data;
            for (let i = 0; i < px.length; i += 4) {
                if (!px[i + 3]) continue;
                let r = px[i], g = px[i + 1], b = px[i + 2];
                for (const [M, k] of passos) {
                    const r2 = (M[0][0] * r + M[0][1] * g + M[0][2] * b) * k, g2 = (M[1][0] * r + M[1][1] * g + M[1][2] * b) * k, b2 = (M[2][0] * r + M[2][1] * g + M[2][2] * b) * k;
                    r = Math.min(255, Math.max(0, r2)); g = Math.min(255, Math.max(0, g2)); b = Math.min(255, Math.max(0, b2));
                }
                o[i] = r; o[i + 1] = g; o[i + 2] = b; o[i + 3] = px[i + 3];
            }
            cx.putImageData(out, 0, 0); return cv;
        });
    } catch (e) { tavCamaleaoTintas = false; }   // sem acesso aos pixels: usa ctx.filter
    return tavCamaleaoTintas;
}
// desenha o camaleão na cor atual (com a troca suave entre as duas cores)
// o rabo enrolado balança: da linha dos pés para baixo só tem rabo, e ele é desenhado em fatias que se deslocam cada vez mais
function tavCamaleaoRabo(im, x, y, w, h) {
    const iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height, C = 0.71, N = 26, sy = ih * C, fh = (ih - sy) / N;
    ctx.drawImage(im, 0, 0, iw, sy, x, y, w, h * C);
    for (let i = 0; i < N; i++) {
        const u = (i + 0.5) / N, dx = w * 0.05 * Math.pow(u, 1.4) * Math.sin(clock * 1.7 - u * 1.2), a = i === N - 1 ? 0 : fh * 0.35;
        ctx.drawImage(im, 0, sy + i * fh, iw, fh + a, x + dx, y + h * (C + (1 - C) * i / N), w, h * (1 - C) / N * (1 + a / fh));
    }
}
function tavCamaleaoDesenha(im, x, y, w, h) {
    const T = tavCamaleaoPinta(im);
    if (!T) { ctx.filter = 'sepia(0.15) brightness(0.92)' + tavCamaleaoFiltro(); ctx.drawImage(im, x, y, w, h); return; }
    const f = Math.min(1, Math.max(0, (clock - tavCamaleaoT0) / 0.8)), m = (1 - Math.cos(f * Math.PI)) / 2;
    if (m < 1) tavCamaleaoRabo(T[tavCamaleaoDe], x, y, w, h);
    if (m > 0) { ctx.globalAlpha = m < 1 ? m : 1; tavCamaleaoRabo(T[tavCamaleao], x, y, w, h); ctx.globalAlpha = 1; }
}
// enfeite da sala (bicho que não está à venda): retângulo com os pés em (x, y)
function tavSalaEnfeiteRect(e) {
    const im = tavImgs[e.img]; if (!tavOk(im)) return null;
    const q = tavTx(e.x, e.y), h = e.h * q.k, w = h * im.naturalWidth / im.naturalHeight;
    const pe = e.pe != null ? e.pe : 1;
    return { x: q.x - w / 2, y: q.y - h * pe, w: w, h: h, im: im, pe: q, peF: pe };
}
// salas vizinhas: fundo + itens à venda (com placa) + vendedor
function tavCenaSala(s) {
    const A = tavFundo(s);
    (TAV_SALAS[s].alvos || []).forEach((a, i) => {
        const R = tavSalaAlvoRect(a); if (!R) return;
        if (R.zona) {                                           // já está no fundo: só o brilhinho e a placa
            const fz = a.frente && tavImgs[a.frente.img];       // ponta dos ganchos, por cima das espadas penduradas
            if (tavOk(fz)) { const q = tavTx(a.frente.x, a.frente.y), w = a.frente.w * q.k; ctx.drawImage(fz, q.x, q.y, w, w * fz.naturalHeight / fz.naturalWidth); }
            const p = ((clock * 0.35 + i * 0.33) % 1);
            if (p < 0.2 && typeof mapaBrilho === 'function') mapaBrilho(R.x + R.w * (0.3 + p * 2), R.y + R.h * 0.3, 9 * Math.sin(p / 0.2 * Math.PI), 1);
            if (a.placa) tavPlaquinha(a.placa, R);
            return;
        }
        if (!a.semBrilho) tavLuz(R.cx, R.cy, R.w * 0.6, 0.16 + 0.04 * Math.sin(clock * 2 + i));   // luz quente atrás (destaca na parede)
        const ang = R.rot + (a.balanca ? Math.sin(clock * 1.3 + i) * a.balanca : 0);   // balanço leve (gaiola pendurada)
        const desenha = (dx, dy, filtro, blur) => { ctx.save(); ctx.translate(R.cx + dx, R.cy + dy); ctx.rotate(ang); desenhaFiltrada(R.im, filtro, -R.iw / 2, -R.ih * R.base, R.iw, R.ih, blur); ctx.restore(); };
        const sb = a.sombra || { dx: 6, dy: 8, blur: 3, a: 0.35 };   // sombra na parede (cada item pode ter a sua)
        ctx.save(); ctx.globalAlpha = sb.a; desenha(sb.dx, sb.dy, 'brightness(0)', sb.blur); ctx.restore();
        desenha(0, 0, a.semBrilho ? 'none' : 'brightness(1.08) saturate(1.15)');
        const fd = a.frente && tavArte(s).dia && tavImgs[a.frente.dia], fr = tavOk(fd) ? fd : a.frente && tavImgs[a.frente.img];   // pedaço do fundo que passa na frente (gancho atravessando a argola), tirado da arte do mesmo horário
        if (tavOk(fr)) { const q = tavTx(a.frente.x, a.frente.y), w = (a.frente.w || fr.naturalWidth) * q.k; ctx.drawImage(fr, q.x, q.y, w, w * fr.naturalHeight / fr.naturalWidth); }
        const p = ((clock * 0.35 + i * 0.33) % 1);              // brilhinho passando, igual às prateleiras
        if (!a.semBrilho && p < 0.2 && typeof mapaBrilho === 'function') mapaBrilho(R.x + R.w * (0.3 + p * 2), R.y + R.h * 0.3, 9 * Math.sin(p / 0.2 * Math.PI), 1);
        if (a.placa) tavPlaquinha(a.placa, R);
    });
    (TAV_SALAS[s].enfeites || []).forEach((e, i) => {
        const R = tavSalaEnfeiteRect(e); if (!R) return;
        const resp = 1 + Math.sin(clock * 2.6 + i * 1.7) * 0.015;   // respirando
        ctx.save(); ctx.translate(R.pe.x, R.pe.y); ctx.rotate(e.rot || 0); ctx.scale(1, resp);
        if (e.muda) tavCamaleaoDesenha(R.im, -R.w / 2, -R.h * R.peF, R.w, R.h);
        else desenhaFiltrada(R.im, 'sepia(0.15) brightness(0.92)', -R.w / 2, -R.h * R.peF, R.w, R.h);
        ctx.restore();
    });
    const r = tavVendedorRect(s);
    if (r) {
        tavSombra(r.pe.x + Math.sign(r.pe.x - tavTx(TAV.lampiao.x, 0).x) * 4 * r.k, r.pe.y - 2 * r.k, r.w * 0.42, 10 * r.k, 0.55);   // sombra no chão
        const V = TAV_SALAS[s].vendedor; for (const n of [V.parado, V.acenando]) if (tavOk(tavImgs[n])) vivoLiga(tavImgs[n], '../taverna/' + n.slice(0, -4));   // as folhas vivas só baixam quando a loja aparece
        const vivo = vivoOk(r.im), resp = vivo ? 1 : 1 + Math.sin(clock * 2.2) * 0.01;          // respirando
        ctx.save(); ctx.translate(r.pe.x, r.pe.y); ctx.scale(1, resp);
        if (vivo) vivoPinta(r.im, -r.w / 2, -r.h, r.w, r.h);   // (a luz da sala já vem na folha)
        else desenhaFiltrada(r.im, TAV_SALAS[s].vendedor.filtro || 'sepia(0.15) brightness(0.92)', -r.w / 2, -r.h, r.w, r.h);   // luz quente da sala (cada vendedor pode ter o seu)
        ctx.restore();
    }
    if (!A.dia) tavPoeira();
    if (!tavSub) tavPlacaSala(TAV_SALAS[s].nome);   // com o livro aberto a placa aparecia atrás do número da página
    if (r && tavFalaT > 0 && tavFalaSala === s) tavBalao(tavFala, r.pe.x + r.w * 0.15, r.y + r.h * (TAV_SALAS[s].vendedor.balao || 0.02), Math.min(1, tavFalaT * 3));
}
function tavSalaOk(s) { return s === 0 || (!!TAV_SALAS[s] && tavOk(tavImgs[tavArte(s).fundo])); }
// as setas dão a volta: depois do Estaleiro vem Mascotes de novo (e vice-versa)
function tavProxSala(dir) {
    const lista = TAV_ORDEM.filter(tavSalaOk);
    return lista[(lista.indexOf(tavSala) + dir + lista.length) % lista.length];
}
function tavIrSala(dir) { tavIrPara(tavProxSala(dir), dir); }
// vai direto para uma loja (dir = de que lado ela entra; sem dir, pelo lado em que ela fica)
function tavIrPara(para, dir) {
    if (tavDesliza || tavSub || para === tavSala || !tavSalaOk(para)) return;
    tavVeHora(); dir = dir || Math.sign(para - tavSala);
    tavDesliza = { de: tavSala, para: para, dir: dir, t: 0 };
    tavSala = para; tavFalaT = 0;
    const v = TAV_SALAS[para] && TAV_SALAS[para].vendedor;
    if (v) tavDiz(v.falas[0], true);     // o vendedor cumprimenta (e acena) quando você chega
    sfx(typeof Som !== 'undefined' && Som.temAmostra('passosTaverna') ? 'passosTaverna' : 'toque');   // passos na madeira (sem o arquivo: toque)
}
// setas dos lados da placa
function tavSetas() {
    const q = { x: W / 2 }, s = Math.min(1.3, W / 330), d = Math.min(W / 2 - 30, 125 * s);
    const y = tavPlacaY() + 2; return { esq: { x: q.x - d, y: y, r: 22 }, dir: { x: q.x + d, y: y, r: 22 } };
}
function tavDesenhaSetas() {
    const S = tavSetas();
    for (const [b, dir] of [[S.esq, -1], [S.dir, 1]]) {
        if (tavProxSala(dir) === tavSala) continue;
        const bx = b.x + dir * Math.max(0, Math.sin(clock * 3)) * 3;   // empurradinha chamando para o lado
        ctx.save();
        uiRedondo(bx, b.y, b.r);
        figura('setaSala' + dir, bx, b.y, 14, 14, () => {
            ctx.fillStyle = '#F6EBC8'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
            ctx.beginPath(); ctx.moveTo(dir * 9, 0); ctx.lineTo(-dir * 6, -9); ctx.lineTo(-dir * 6, 9); ctx.closePath();
            ctx.stroke(); ctx.fill();
        });
        ctx.restore();
    }
}

// fileira de bolinhas embaixo da placa: uma por loja, a aberta maior e com aro dourado
function tavIconesGeom() {
    const lista = TAV_ORDEM.filter(tavSalaOk);
    const r = tavIconeR(), passo = r * 2.55;
    const y = Math.min(H - r - 18, tavPlacaY() + Math.min(1.3, W / 330) * 44 + r + 14);   // no chão, embaixo da placa (perto do dedão)
    const x0 = W / 2 - passo * (lista.length - 1) / 2;
    return lista.map((s, i) => ({ s: s, x: x0 + passo * i, y: y, r: r }));
}
function tavDesenhaIcones() {
    const alvo = tavDesliza ? tavDesliza.para : tavSala;
    for (const b of tavIconesGeom()) {
        const ativo = b.s === alvo, r = b.r * (ativo ? 1.18 : 1);
        if (!ativo) botaoMarca(b.x - r, b.y - r, r * 2, r * 2, r);
        const pronta = tavOk(tavIconeImg(b.s));
        figura('loja' + b.s + ativo + pronta + r.toFixed(2), b.x, b.y, r + 5, r + 6, () => tavIconePinta({ s: b.s, x: 0, y: 0 }, ativo, r));   // (leve.js)
    }
}
function tavIconePinta(b, ativo, r) {
        ctx.save();
        ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.arc(b.x + 1.5, b.y + 3, r, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = ativo ? '#F6EBC8' : '#D9C49A'; ctx.beginPath(); ctx.arc(b.x, b.y, r, 0, Math.PI * 2); ctx.fill();
        const im = tavIconeImg(b.s);
        if (tavOk(im)) {
            ctx.save(); ctx.beginPath(); ctx.arc(b.x, b.y, r - 2.5, 0, Math.PI * 2); ctx.clip();
            const k = (r * 1.7) / Math.max(im.naturalWidth, im.naturalHeight), w = im.naturalWidth * k, h = im.naturalHeight * k;
            if (!ativo) ctx.globalAlpha = 0.72;
            ctx.drawImage(im, b.x - w / 2, b.y - h / 2, w, h);
            ctx.restore();
        }
        ctx.lineWidth = ativo ? 3.5 : 2.5; ctx.strokeStyle = ativo ? '#E0B341' : '#2a1a10';
        ctx.beginPath(); ctx.arc(b.x, b.y, r, 0, Math.PI * 2); ctx.stroke();
        if (ativo) { ctx.lineWidth = 1.5; ctx.strokeStyle = '#2a1a10'; ctx.beginPath(); ctx.arc(b.x, b.y, r + 2.2, 0, Math.PI * 2); ctx.stroke(); }
        ctx.restore();
}

// sala do meio: a taverna do polvo
function tavCenaTaverna() {
    const arte = tavFundo(0);
    const fl = tavFlicker;
    if (!arte.dia) tavNoFundo(() => TAV.velas.forEach(([vx, vy], i) => { const v = tavTx(vx, vy); tavLuz(v.x, v.y, 60 * v.k, 0.35 * fl(i + 1)); }));

    const A = tavAlvos();
    const brilho = (r, fase) => {              // brilhinho que passa de vez em quando em cada prateleira
        const p = ((clock * 0.35 + fase) % 1);
        if (p < 0.2 && typeof mapaBrilho === 'function') mapaBrilho(r.x + r.w * (0.3 + p * 2), r.y + r.h * 0.3, 9 * Math.sin(p / 0.2 * Math.PI), 1);
    };
    // enfeites (tom quente, sem placa e sem brilho): primeiro todas as sombras, depois as figuras
    for (const e of TAV_ENFEITES) {
        const r = tavEnfeiteRect(e); if (!r) continue;
        const lado = Math.sign(e.x - TAV.lampiao.x) * 3 * r.k;    // a sombra foge do lampião
        for (const sb of e.sombras || [{ x: 0.5, y: 1, rx: 0.45 }]) {   // sombra no tampo (para não parecer solto no ar)
            const sx = r.x + r.w * sb.x, sy = r.y + r.h * sb.y - r.k, rx = r.w * sb.rx;
            tavSombra(sx + lado, sy + 0.5 * r.k, rx + 5 * r.k, 4.5 * r.k, 0.45);   // sombra suave
            tavSombra(sx, sy, rx * 0.95, 2 * r.k, 0.7);                           // contato escuro
        }
    }
    for (const e of TAV_ENFEITES) { const r = tavEnfeiteRect(e); if (r) desenhaFiltrada(e.im, 'sepia(0.3) brightness(0.8) saturate(1.1)', r.x, r.y, r.w, r.h); }   // tom quente da luz da taverna
    // garrafas de rum à venda nas prateleiras (cada uma abre o livro na página dela)
    A.rums.forEach((g, i) => {
        tavSombra(g.pe.x + 3 * g.pe.k, g.pe.y - g.pe.k, g.w * 0.42, 4.5 * g.pe.k, 0.45);   // sombra no tampo
        tavLuz(g.pe.x, g.pe.y - g.ih * 0.5, g.ih * 0.55, 0.06 + 0.03 * Math.sin(clock * 2 + i));
        const im = rumImgs[g.t];
        if (tavOk(im)) ctx.drawImage(im, g.x, g.pe.y + 2 * g.pe.k - g.ih, g.w, g.ih);
        else rumDesenhaGarrafa(g.t, g.pe.x, g.pe.y + 2 * g.pe.k, g.ih, false);
    });
    // runs: garrafa misteriosa (coringa) representando todos os runs
    { const r = tavTx(TAV.runs.x, TAV.runs.y), h = TAV.runs.h * r.k, im = tavImgs['rum-misterio.png'];
      if (tavOk(im)) {
          const w = h * im.naturalWidth / im.naturalHeight;
          tavLuz(r.x, r.y - h * 0.5, h * 0.6, 0.08 + 0.03 * Math.sin(clock * 2));   // leve brilho mágico
          vidaPinta('rum-misterio', im, r.x - w / 2, r.y + 2 * r.k - h, w, h, 3);
      } else rumDesenhaGarrafa('ouro', r.x, r.y + 2 * r.k, h, false); }
    A.rums.forEach((g, i) => brilho(g, i * 0.21)); brilho(A.runs, 0.9);

    // placa da prateleira de baixo
    tavPlaquinha('Runs', A.runs);

    // polvo taverneiro (fica respirando; acena quando você aperta para comprar)
    { const p = tavTx(TAV.polvo.x, TAV.polvo.y);
      const im = tavImgs[tavAceno > 0 ? 'taverneiro-acenando.png' : 'taverneiro-parado.png'];
      if (tavOk(im)) {
          const k = TAV.polvo.w * p.k / 520, w = 520 * k, h = im.naturalHeight * k;   // (a arte parada tem 24 px a mais à direita, para o tentáculo da garrafa caber)
          for (const n of ['taverneiro-parado', 'taverneiro-acenando']) if (tavOk(tavImgs[n + '.png'])) vivoLiga(tavImgs[n + '.png'], '../taverna/' + n);
          const resp = vivoOk(im) ? 1 : 1 + Math.sin(clock * 2.2) * 0.012;
          ctx.save(); ctx.translate(p.x, p.y); ctx.scale(1, resp);
          vivoPinta(im, -w / 2, -h, im.naturalWidth * k, h); ctx.restore();
          if (!arte.dia) tavPoeira();   // na frente das prateleiras e do polvo, atrás do balão
          if (tavFalaT > 0 && tavFalaSala === 0) tavBalao(tavFala, p.x - w * 0.05, p.y - h - 4, Math.min(1, tavFalaT * 3), A.runs.x - 6);
      } }

    // placa do balcão
    if (!tavSub) tavPlacaSala('Taverna');
}

function tavOuro() {
    const txt = String(wallet);
    ctx.font = '24px ' + FONTE_NUM;
    const tw = ctx.measureText(txt).width, w = tw + 62, x = 14, y = 22;
    figura('ouroCaixa' + w.toFixed(1), x + w / 2, y + 19, w / 2 + 2, 21, () => {
        ctx.fillStyle = 'rgba(20,10,4,0.55)'; rrect(-w / 2, -19, w, 38, 19); ctx.fill();
        ctx.strokeStyle = '#E0B341'; ctx.lineWidth = 2; rrect(-w / 2, -19, w, 38, 19); ctx.stroke();
    });
    drawCoin(x + 20, y + 19, 12);
    uiTxt(txt, x + 40 + tw / 2, y + 20, 24, '#F6EBC8', '#2a1a10', FONTE_NUM, 5);
}

// balão de fala (x = ponta do balão, y = base)
// limite = x da tela que o balão não pode passar (a borda esquerda do chapéu da prateleira)
function tavBalao(txt, x, y, a, limite) {
    ctx.save(); ctx.globalAlpha = a;
    ctx.font = '17px ' + FONTE_TXT;
    const dir = limite == null ? W - 8 : limite;
    const maxW = Math.max(90, Math.min(W * 0.38, 150, dir - 8 - 26));   // estreito: não cobre o chapéu da prateleira
    const palavras = trPalavras(tr(txt)), linhas = []; let l = '';   // traduz antes de quebrar (idioma.js)
    for (const p of palavras) { const t = l ? l + trJunta() + p : p; if (ctx.measureText(t).width > maxW && l) { linhas.push(l); l = p; } else l = t; }
    linhas.push(l);
    const w = Math.max(...linhas.map(s => ctx.measureText(s).width)) + 26, h = linhas.length * 21 + 16;
    const bx = Math.max(8, Math.min(W - w - 8, dir - w, x - w * 0.8)), by = y - h - 12;   // cresce para a esquerda (longe das prateleiras)
    const cx = Math.max(bx + 16, Math.min(bx + w - 16, x));   // base da ponta sempre dentro do balão
    ctx.fillStyle = '#FBF1D4'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3;
    rrect(bx, by, w, h, 12); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 8, by + h - 1.5); ctx.lineTo(x, y); ctx.lineTo(cx + 8, by + h - 1.5); ctx.fillStyle = '#FBF1D4'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx - 8, by + h); ctx.lineTo(x, y); ctx.lineTo(cx + 8, by + h); ctx.stroke();
    ctx.fillStyle = '#3b2210'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    linhas.forEach((s, i) => ctx.fillText(s, bx + w / 2, by + 8 + 10.5 + i * 21));
    ctx.restore();
}

// ---------- LIVRO DE VENDAS: uma página para cada item, botão de comprar embaixo ----------
// Navios e capitães: compra uma vez e fica seu ("Adquirido"). Runs: compra quantos quiser.
// img: arquivo em assets/images/ (opcional)   desenho: função que desenha a figura (opcional)
const TAV_CATALOGO = {
    navios: { titulo: 'Navios', itens: Object.keys(NAVIOS).map(id => ({   // (conves.js)
        id: id, navio: id, nome: NAVIOS[id].nome, preco: NAVIOS[id].preco, texto: NAVIOS[id].texto,
        img: id === 'classico' ? 'taverna/prateleira-navio.png' : null })) },
    capitaes: { titulo: 'Roupas', itens: Object.keys(CAPITAES).map(id => ({   // roupas do Jasper em conves.js
        id: id, capitao: id, nome: CAPITAES[id].nome, preco: CAPITAES[id].preco, texto: CAPITAES[id].texto,
        img: CAPITAES[id].retrato || 'capitao/roupas/' + id + '/retrato.png' })) },
    mascotes: { titulo: 'Mascotes', itens: Object.keys(MASCOTES).map(id => ({
        id: id, mascote: id, nome: MASCOTES[id].nome, preco: MASCOTES[id].preco, img: 'barco/' + id + '-1.png', texto: MASCOTES[id].texto })) },
    espadas: { titulo: 'Espadas', itens: Object.keys(ESPADAS).map(id => ({   // só mudam o traço e o corte (espadas.js)
        id: id, espada: id, nome: ESPADAS[id].nome, preco: ESPADAS[id].preco, img: 'taverna/espada-' + id + '.png', texto: ESPADAS[id].texto })) },
    armas: { titulo: 'Armas', itens: [
        { id: 'arpao', arma: 'arpao', nome: ARMAS.arpao.nome, preco: ARMAS.arpao.preco, img: ARMAS.arpao.img,
          texto: 'A cada ' + ARPAO_CADA + ' segundos, o arpão atravessa o mar e estoura todos os inimigos na linha do mais perto do navio.' },
        { id: 'rede', arma: 'rede', nome: ARMAS.rede.nome, preco: ARMAS.rede.preco, img: ARMAS.rede.img,
          texto: 'A cada ' + REDE_CADA + ' segundos, uma rede cai no inimigo mais perto do navio e prende todos em volta por ' + REDE_PRESO + ' segundos.' },
        { id: 'bacamarte', arma: 'bacamarte', nome: ARMAS.bacamarte.nome, preco: ARMAS.bacamarte.preco, img: ARMAS.bacamarte.img,
          texto: 'A cada ' + BACA_CADA + ' segundos, um tiro em leque estoura os ' + BACA_ALVOS + ' inimigos mais perto do navio.' },
        { id: 'polvora', arma: 'polvora', nome: ARMAS.polvora.nome, preco: ARMAS.polvora.preco, img: ARMAS.polvora.img,
          texto: 'A cada ' + POLV_CADA + ' segundos, um barril voa até o maior grupo de inimigos e explode, estourando todos em volta.' }
    ] },
    runs: { titulo: 'Runs', itens: [
        { id: 'vida', rum: 'vida', nome: RUNS.vida.nome, preco: RUNS.vida.preco,
          texto: 'Um gole e o coração bate mais forte: +1 coração na hora.' },
        { id: 'tempo', rum: 'tempo', nome: RUNS.tempo.nome, preco: RUNS.tempo.preco,
          texto: 'Destilado com areia de ampulheta. O mar inteiro fica em câmera lenta por ' + RUM_TEMPO_DUR + ' segundos.' },
        { id: 'ouro', rum: 'ouro', nome: RUNS.ouro.nome, preco: RUNS.ouro.preco,
          texto: 'Brilha no escuro e atrai moedas. Ouro em dobro por ' + RUM_OURO_DUR + ' segundos (x4 junto com o Modo Ouro).' },
        { id: 'vigor', rum: 'vigor', nome: RUNS.vigor.nome, preco: RUNS.vigor.preco,
          texto: 'Engarrafado numa tempestade. Por ' + RUM_VIGOR_DUR + ' s, cada inimigo estourado solta um raio que estoura o mais próximo.' }
    ] }
};
const tavCatImgs = {};
for (const k in TAV_CATALOGO) for (const it of TAV_CATALOGO[k].itens) if (it.img && !tavCatImgs[it.img]) {
    tavCatImgs[it.img] = new Image(); tavCatImgs[it.img].src = 'assets/images/' + it.img;
}

// o que é seu (navios e capitães). Os clássicos já vêm de graça.
let tavDono = {};
try { tavDono = JSON.parse(localStorage.getItem('pirateLoja') || '{}') || {}; } catch (e) { tavDono = {}; }
function tavTem(cat, id) { return id === 'classico' || id === 'gaivota' || !!tavDono[cat + ':' + id] || (cat === 'navios' && !!NAVIOS[id] && !NAVIOS[id].preco && capAberto(navioCapDe(id) - 1)); }   // os clássicos (e a gaivota) já vêm de graça
function tavSalvaDono() { try { localStorage.setItem('pirateLoja', JSON.stringify(tavDono)); } catch (e) { } }

let tavPag = 0, tavVira = null;     // página aberta e animação de virar { de, para, t }
const TAV_VIRA_T = 0.6;

function tavLivroGeom() {
    const bw = Math.min(W * 0.88, 400);
    const bh = Math.min(H * 0.7, bw * 1.5);
    const x = (W - bw) / 2, y = (H - bh) / 2 - H * 0.04;
    const pg = { x: x + 12, y: y + 12, w: bw - 24, h: bh - 24 };
    const bw2 = pg.w * 0.72, bh2 = Math.min(54, pg.h * 0.1);
    return {
        B: { x: x, y: y, w: bw, h: bh }, P: pg,
        comprar: { x: pg.x + (pg.w - bw2) / 2, y: pg.y + pg.h - bh2 - pg.h * 0.08, w: bw2, h: bh2 },
        prev: { x: W / 2 - 70, y: y + bh + 40, r: 24 },
        next: { x: W / 2 + 70, y: y + bh + 40, r: 24 },
        close: { x: x + bw - 12, y: y - 6, r: 20 }
    };
}

// espada que já é do jogador: o botão se divide em dois, "Usar" e "Pôr no quadro" (null = página comum, um botão só)
function tavBotoesEspada(cat, it, G) {
    if (!it.espada || !tavTem(cat, it.id)) return null;
    const vao = G.P.w * 0.03, w = (G.P.w * 0.88 - vao) / 2, x = G.P.x + G.P.w * 0.06, c = G.comprar;
    return { usar: { x: x, y: c.y, w: w, h: c.h }, quadro: { x: x + w + vao, y: c.y, w: w, h: c.h } };
}

// navios e roupas de capítulo (3 estados, regra dele de 17-12): 'misterio' = capítulo não alcançado, só a silhueta;
// 'trancado' = vê, mas falta vencer a ilha (campo ilha); null = à venda (ou já é seu)
function tavTrava(cat, it) {
    const d = cat === 'navios' ? NAVIOS[it.id] : cat === 'capitaes' ? CAPITAES[it.id] : null;
    if (!d || tavTem(cat, it.id)) return null;
    if (!capAberto((d.capitulo || 1) - 1)) return 'misterio';
    return d.ilha && !ILHAS_TESTE && !ilhasVencidas().includes(d.ilha) ? 'trancado' : null;
}
// linha pequena em cima do botão: de qual capítulo é, ou o que falta para liberar
function tavNota(cat, it, trava) {
    const d = cat === 'navios' ? NAVIOS[it.id] : cat === 'capitaes' ? CAPITAES[it.id] : null;
    if (!d) return null;
    const c = d.capitulo || 1;
    if (trava === 'misterio') return 'Chegue ao Capítulo ' + c + ' para descobrir';
    if (trava) { const i = ILHAS.findIndex(x => x.chefe === d.ilha); return 'Para liberar, vença: ' + ilhaChefeNome(i); }
    if (cat !== 'navios') return null;
    return (tavTem(cat, it.id) && capAberto(c - 1) && navioDoCap(c) === it.id ? 'Em uso no Capítulo ' : 'Navio do Capítulo ') + c;
}

// estado do botão de um item: { txt, pode, feito }
function tavBotaoEstado(cat, it) {
    if (it.emBreve) return { txt: 'Em breve', pode: false, feito: false };
    if (it.mascote && !mascoteOk(it.mascote)) return { txt: 'Em breve', pode: false, feito: false };   // mascote sem as imagens ainda
    if (it.navio && !navioOk(it.navio)) return { txt: 'Em breve', pode: false, feito: false };         // navio sem as imagens ainda
    if (it.capitao && !capitaoOk(it.capitao)) return { txt: 'Em breve', pode: false, feito: false };   // roupa sem os quadros ainda
    if (tavTrava(cat, it)) return { txt: 'Trancado', pode: false, feito: false };
    if (it.capitao && tavTem(cat, it.id)) return capitaoAtual() === it.capitao ? { txt: 'Vestindo', pode: false, feito: true } : { txt: 'Vestir', pode: true, feito: false };   // uma roupa por vez
    if (it.navio && tavTem(cat, it.id)) return navioEmUso(it.navio) ? { txt: 'Navegando', pode: false, feito: true } : { txt: 'Navegar', pode: true, feito: false };   // um navio por vez
    if (it.mascote && tavTem(cat, it.id)) return mascoteEquip === it.mascote ? { txt: 'No navio', pode: false, feito: true } : { txt: 'Levar', pode: true, feito: false };   // mascotes: um no navio por vez
    if (it.arma && tavTem(cat, it.id)) return armaEquip === it.arma ? { txt: 'Equipado', pode: false, feito: true } : { txt: 'Equipar', pode: true, feito: false };   // armas: uma equipada por vez
    if (it.espada && tavTem(cat, it.id)) return espadaEquip === it.espada ? { txt: 'Em uso', pode: false, feito: true } : { txt: 'Usar', pode: true, feito: false };   // uma espada por vez
    if (cat !== 'runs' && tavTem(cat, it.id)) return { txt: 'Adquirido', pode: false, feito: true };
    return { txt: 'Comprar', preco: it.preco, pode: wallet >= it.preco, feito: false };
}

function tavPagina(cat, i, G) {
    const it = TAV_CATALOGO[cat].itens[i], R = G.P, trava = tavTrava(cat, it), some = trava === 'misterio';
    if (cat !== 'mascotes') lisaPrepara([i - 1, i, i + 1].map(k => TAV_CATALOGO[cat].itens[k]).filter(q => q && (q.navio || q.capitao || q.rum)).map(q => q.navio ? 'garrafa-' + q.navio : q.capitao ? 'roupa-' + q.capitao : 'rum-' + q.rum));
    else for (const k of [i - 1, i + 1]) { const q = TAV_CATALOGO[cat].itens[k]; if (q && tavOk(tavCatImgs[q.img])) vivoLiga(tavCatImgs[q.img], '../barco/' + q.mascote + '-1'); }   // os vizinhos já vêm vindo
    // papel
    ctx.save();
    const g = ctx.createRadialGradient(R.x + R.w / 2, R.y + R.h * 0.45, R.w * 0.2, R.x + R.w / 2, R.y + R.h / 2, R.h * 0.75);
    g.addColorStop(0, '#F6E7C1'); g.addColorStop(1, '#D9B97C');
    ctx.fillStyle = g; rrect(R.x, R.y, R.w, R.h, 6); ctx.fill();
    ctx.strokeStyle = 'rgba(90,55,20,0.55)'; ctx.lineWidth = 1.5; rrect(R.x + 6, R.y + 6, R.w - 12, R.h - 12, 4); ctx.stroke();
    // sombra da lombada (à esquerda)
    const sg = ctx.createLinearGradient(R.x, 0, R.x + R.w * 0.12, 0);
    sg.addColorStop(0, 'rgba(60,30,10,0.35)'); sg.addColorStop(1, 'rgba(60,30,10,0)');
    ctx.fillStyle = sg; ctx.fillRect(R.x, R.y, R.w * 0.12, R.h);
    ctx.restore();

    const cx = R.x + R.w / 2;
    // categoria no topo
    { const ts = Math.min(28, R.w * 0.085), ty = R.y + R.h * 0.07;
      ctx.font = ts + 'px ' + FONTE_TXT; const tw = ctx.measureText(TAV_CATALOGO[cat].titulo).width;
      uiTxt(TAV_CATALOGO[cat].titulo, cx, ty, ts, '#6a1a0e', '#F4E6BC', FONTE_TXT, 4);
      ctx.strokeStyle = 'rgba(106,26,14,0.7)'; ctx.lineWidth = 2;
      for (const d of [-1, 1]) {                       // enfeite: risquinho com pontinho dos dois lados
          const x1 = cx + d * (tw / 2 + 10), x2 = cx + d * (tw / 2 + 10 + R.w * 0.12);
          ctx.beginPath(); ctx.moveTo(x1, ty); ctx.lineTo(x2, ty); ctx.stroke();
          ctx.fillStyle = 'rgba(106,26,14,0.8)'; ctx.beginPath(); ctx.arc(x2 + d * 4, ty, 2.6, 0, Math.PI * 2); ctx.fill();
      } }
    // figura, num medalhão
    const fy = R.y + R.h * 0.325, fr = Math.min(R.w * 0.33, R.h * 0.19);
    ctx.save();
    const mg = ctx.createRadialGradient(cx, fy, 0, cx, fy, fr * 1.1);
    mg.addColorStop(0, 'rgba(255,235,180,0.9)'); mg.addColorStop(1, 'rgba(200,160,90,0)');
    ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(cx, fy, fr * 1.15, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    if (it.emBreve || (it.mascote && !mascoteOk(it.mascote)) || (it.navio && !navioOk(it.navio)) || (it.capitao && !capitaoOk(it.capitao))) {   // ainda não chegou: interrogação
        uiTxt('?', cx, fy + 4, fr * 1.1, '#6a4a2a', '#F4E6BC', FONTE_TXT, 6);
    } else if (some) {
        silhuetaDesenha(it.navio ? NAVIO_IMG[it.navio + ':garrafa'] : tavCatImgs[it.img], cx, fy, fr * 2.1);
    } else if (it.rum) {
        const im = rumImgs[it.rum], h = fr * 1.9;                // a bebida mexe na garrafa (vida.js)
        if (rumOk(im)) { const w = h * im.naturalWidth / im.naturalHeight; vidaPinta('rum-' + it.rum, im, cx - w / 2, fy + fr * 0.95 - h, w, h, 3); }
        else rumDesenhaGarrafa(it.rum, cx, fy + fr * 0.95, h, false);
    } else if (it.navio === 'classico' && tavOk(tavCatImgs[it.img])) {   // a garrafa do primeiro navio tem outra arte, mas balança como as outras
        const im = tavCatImgs[it.img], w = fr * 2.1, h = w * im.naturalHeight / im.naturalWidth;
        vidaPinta('garrafa-classico', im, cx - w / 2, fy - h / 2, w, h, 3.8);
    } else if (it.navio && it.navio !== 'classico') {
        navioMiniatura(it.navio, cx, fy, fr);                    // garrafa do navio, ou miniatura do convés (conves.js)
    } else if (it.espada) {                                      // a espada e, embaixo, o traço que ela deixa
        const im = tavCatImgs[it.img];
        if (tavOk(im)) { const w = Math.min(R.w * 0.84, fr * 2.6), h = w * im.naturalHeight / im.naturalWidth; ctx.drawImage(im, cx - w / 2, fy - fr * 0.42 - h / 2 + Math.sin(clock * 1.8) * fr * 0.03, w, h); }
        espadaAmostra(it.espada, cx, fy + fr * 0.55, Math.min(R.w * 0.6, fr * 2.1));
    } else {
        const im = tavCatImgs[it.img];
        if (tavOk(im)) {
            const caixa = fr * 2.1, ar = im.naturalWidth / im.naturalHeight;
            const w = ar >= 1 ? caixa : caixa * ar, h = ar >= 1 ? caixa / ar : caixa;
            if (it.capitao) vidaPinta('roupa-' + it.capitao, im, cx - w / 2, fy - h / 2, w, h, 3.4);   // Jasper respira e acena
            else if (it.mascote) { vivoLiga(im, '../barco/' + it.mascote + '-1'); vivoQuadro(im, cx - w / 2, fy - h / 2, w, h); }
            else ctx.drawImage(im, cx - w / 2, fy - h / 2 + Math.sin(clock * 1.8) * fr * 0.025, w, h);
        } else if (it.arma) armaIcone(it.arma, cx, fy, fr * 0.9);   // arma sem imagem ainda: desenho provisório (arsenal.js)
    }
    // nome
    let ts = Math.min(R.w * 0.09, 26);
    ctx.font = ts + 'px ' + FONTE_TXT;
    const nome = some ? (it.navio ? 'Navio misterioso' : 'Roupa misteriosa') : it.nome, tw = ctx.measureText(nome).width;
    if (tw > R.w * 0.84) ts *= R.w * 0.84 / tw;
    uiTxt(nome, cx, R.y + R.h * 0.575, ts, '#6a1a0e', '#F4E6BC', FONTE_TXT, 3);
    ctx.strokeStyle = 'rgba(90,55,20,0.6)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(R.x + R.w * 0.25, R.y + R.h * 0.62); ctx.lineTo(R.x + R.w * 0.75, R.y + R.h * 0.62); ctx.stroke();
    // texto (palavras com número, como "+1" e "12", saem em negrito vermelho para destacar)
    const areaW = R.w * 0.8, top = R.y + R.h * 0.645, areaH = R.h * (cat === 'navios' || trava ? 0.115 : 0.14);   // com a linha do capítulo, sobra menos espaço
    let fs = Math.min(R.w * 0.055, 17), linhas, lh;
    for (let k = 0; k < 12; k++) {
        linhas = tavQuebra(some ? 'Está em águas que você ainda não alcançou.' : it.texto, areaW, fs); lh = fs * 1.3;
        if (linhas.length * lh <= areaH) break; fs *= 0.93;
    }
    linhas.forEach((l, n) => tavLinhaMista(l, cx, top + n * lh, fs));
    // quantos runs tem
    if (it.rum) uiTxt('Você tem: ' + rumEstoque[it.rum], cx, G.comprar.y - 16, Math.min(18, R.w * 0.055), '#7a4a20', '#F4E6BC', FONTE_TXT, 3);
    const nota = tavNota(cat, it, trava);
    if (nota) { let ns = Math.min(18, R.w * 0.055); ctx.font = ns + 'px ' + FONTE_TXT; ns *= Math.min(1, R.w * 0.84 / ctx.measureText(nota).width); uiTxt(nota, cx, G.comprar.y - 16, ns, '#7a4a20', '#F4E6BC', FONTE_TXT, 3); }
    // botão de comprar
    const dois = tavBotoesEspada(cat, it, G), B = dois ? dois.usar : G.comprar, E = tavBotaoEstado(cat, it);
    ctx.save();
    if (!E.pode && !E.feito) ctx.globalAlpha = 0.55;
    const nega = (clock - tavNegaT) / 0.4; if (nega >= 0 && nega < 1) ctx.translate(Math.sin(nega * 22) * 7 * (1 - nega), 0);
    const bg = ctx.createLinearGradient(0, B.y, 0, B.y + B.h);
    if (E.feito) { bg.addColorStop(0, '#6E9A4A'); bg.addColorStop(1, '#3F6A2A'); }
    else { bg.addColorStop(0, '#A9743F'); bg.addColorStop(1, '#6A4020'); }
    ctx.fillStyle = 'rgba(30,15,5,0.35)'; rrect(B.x + 2, B.y + 5, B.w, B.h, 14); ctx.fill();
    ctx.fillStyle = bg; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 4; rrect(B.x, B.y, B.w, B.h, 14); ctx.fill(); ctx.stroke(); if (!E.feito) botaoMarca(B.x, B.y, B.w, B.h, 14);
    ctx.strokeStyle = 'rgba(246,235,200,0.4)'; ctx.lineWidth = 2; rrect(B.x + 5, B.y + 5, B.w - 10, B.h - 10, 10); ctx.stroke();
    const fsb = B.h * 0.44;
    if (E.preco !== undefined) {
        ctx.font = fsb + 'px ' + FONTE_TXT; const w1 = ctx.measureText(E.txt).width;
        ctx.font = fsb + 'px ' + FONTE_NUM; const w2 = ctx.measureText(String(E.preco)).width;
        const tot = w1 + 14 + fsb * 0.9 + 6 + w2, x0 = B.x + (B.w - tot) / 2;
        uiTxt(E.txt, x0 + w1 / 2, B.y + B.h / 2 + 1, fsb, '#FBEFC8', '#2a1a10', FONTE_TXT, 5);
        drawCoin(x0 + w1 + 14 + fsb * 0.45, B.y + B.h / 2, fsb * 0.45);
        uiTxt(String(E.preco), x0 + w1 + 14 + fsb * 0.9 + 6 + w2 / 2, B.y + B.h / 2 + 1, fsb, '#FBEFC8', '#2a1a10', FONTE_NUM, 5);
    } else {
        uiTxt((E.feito ? '✔ ' : '') + tr(E.txt), B.x + B.w / 2, B.y + B.h / 2 + 1, fsb, '#FBEFC8', '#2a1a10', FONTE_TXT, 5);
    }
    ctx.restore();
    if (dois) histBotaoMadeira(dois.quadro, tavQuadro.includes(it.id) ? 'Mudar no quadro' : 'Pôr no quadro', true);
}

// número em destaque: fonte grossa, negrito e vermelho escuro
const tavEhNum = w => /\d/.test(w);
function tavFonte(w, fs) { return tavEhNum(w) ? (fs * 1.0) + 'px ' + FONTE_NUM : fs + 'px ' + FONTE_LIVRO; }   // números na fonte Rye (a mesma do preço): bem legível
function tavLargura(palavras, fs) {
    let w = 0;
    ctx.font = fs + 'px ' + FONTE_LIVRO; const esp = trJunta() ? ctx.measureText(' ').width : 0;
    palavras.forEach((p, i) => { ctx.font = tavFonte(p, fs); w += ctx.measureText(p).width + (i ? esp : 0); });
    return w;
}
function tavQuebra(texto, maxW, fs) {
    const out = []; let linha = [];
    for (const p of trPalavras(tr(texto))) {                       // traduz antes de quebrar (idioma.js)
        const t = linha.concat(p);
        if (tavLargura(t, fs) > maxW && linha.length) { out.push(linha); linha = [p]; } else linha = t;
    }
    if (linha.length) out.push(linha);
    return out;
}
function tavLinhaMista(palavras, cx, y, fs) {
    ctx.save(); ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    ctx.font = fs + 'px ' + FONTE_LIVRO; const esp = trJunta() ? ctx.measureText(' ').width : 0;
    let x = cx - tavLargura(palavras, fs) / 2;
    for (const p of palavras) {
        ctx.font = tavFonte(p, fs);
        const num = tavEhNum(p);
        if (num) { ctx.lineWidth = 3; ctx.strokeStyle = '#F4E6BC'; ctx.lineJoin = 'round'; ctx.strokeText(p, x, y - fs * 0.04); }
        ctx.fillStyle = num ? '#8a1c14' : '#3a2410';
        ctx.fillText(p, x, y - (num ? fs * 0.04 : 0));
        x += ctx.measureText(p).width + esp;
    }
    ctx.restore();
}

let tavLivroUltimo = 0;
function tavDesenhaSub() {
    const agora = performance.now() / 1000;
    const dt = Math.min(0.05, tavLivroUltimo ? agora - tavLivroUltimo : 0); tavLivroUltimo = agora;
    const cat = tavSub, n = TAV_CATALOGO[cat].itens.length;
    ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(0, 0, W, H); botoesZera();
    const G = tavLivroGeom(), B = G.B;
    janelaAbre('loja', W / 2, H / 2);
    // capa de couro
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; rrect(B.x + 4, B.y + 8, B.w, B.h, 14); ctx.fill();
    const g = ctx.createLinearGradient(0, B.y, 0, B.y + B.h);
    g.addColorStop(0, '#7a3a1a'); g.addColorStop(1, '#4a1f0e');
    ctx.fillStyle = g; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 4; rrect(B.x, B.y, B.w, B.h, 14); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#E0B341'; ctx.lineWidth = 2; rrect(B.x + 4, B.y + 4, B.w - 8, B.h - 8, 11); ctx.stroke();
    ctx.restore();
    // páginas por baixo (dá volume de livro)
    ctx.fillStyle = '#C9A46A'; rrect(G.P.x + 3, G.P.y + 3, G.P.w, G.P.h, 6); ctx.fill();

    if (tavVira) {
        tavVira.t += dt;
        const u = Math.min(1, tavVira.t / TAV_VIRA_T), e = u * u * (3 - 2 * u);
        // a folha de cima se curva e passa por cima da lombada (folha.js); para trás, a mesma coisa ao contrário
        const frente = tavVira.para > tavVira.de, A = frente ? tavVira.de : tavVira.para, Z = frente ? tavVira.para : tavVira.de;
        if (!tavVira.foto) tavVira.foto = folhaFoto(0, G.P, () => tavPagina(cat, A, G));
        tavPagina(cat, Z, G);
        folhaVira(G.P, frente ? e : 1 - e, tavVira.foto, null, { some: true });
        if (u >= 1) { tavPag = tavVira.para; tavVira = null; }
    } else tavPagina(cat, tavPag, G);

    const alvo = tavVira ? tavVira.para : tavPag;
    for (const [b, dir, ativo] of [[G.prev, -1, alvo > 0], [G.next, 1, alvo < n - 1]]) {
        ctx.save(); if (!ativo) ctx.globalAlpha = 0.35;
        uiRedondo(b.x, b.y, b.r);
        ctx.fillStyle = '#F6EBC8'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(b.x + dir * 9, b.y); ctx.lineTo(b.x - dir * 6, b.y - 9); ctx.lineTo(b.x - dir * 6, b.y + 9); ctx.closePath();
        ctx.stroke(); ctx.fill(); ctx.restore();
    }
    uiTxt((alvo + 1) + ' / ' + n, W / 2, G.prev.y + 1, 18, '#F6EBC8', '#2a1a10', FONTE_NUM, 4);
    uiBotaoFechar(G.close.x, G.close.y, G.close.r);
    janelaFim();
}

// ---------- escolher o gancho: o quadro de perto, com as três espadas que estão nele ----------
let tavEscolhe = null;              // { id, nome, voo: { de, para, t0 } } enquanto a tela está aberta
const TAV_Q = { ar: 912 / 1094, espX: 0.5, espW: 0.76, esp: [0.175, 0.505, 0.83], bot: [0.335, 0.665, 0.94], botW: 0.4, botH: 0.105 };   // frações do quadro (espadaria-quadro.png)
function tavEscolheGeom() {
    const deitado = W > H, qw = deitado ? Math.min(W * 0.5, 560, H * 0.84 / TAV_Q.ar) : Math.min(W * 0.92, 460, H * 0.5 / TAV_Q.ar), qh = qw * TAV_Q.ar;
    const vao = deitado ? Math.min(40, W * 0.03) : 0, lado = deitado ? Math.min(W - qw - vao * 3, 400) : Math.min(W * 0.86, 420);
    const Q = deitado ? { x: (W + lado + vao - qw) / 2, y: (H - qh) / 2, w: qw, h: qh } : { x: (W - qw) / 2, y: H * 0.39, w: qw, h: qh };
    const cx = deitado ? Q.x - vao - lado / 2 : W / 2, y0 = deitado ? H / 2 - Math.min(H * 0.38, 190) : H * 0.12, alt = deitado ? Math.min(H * 0.76, 380) : H * 0.26;
    const bw = Math.min(lado * 0.62, 220), bh = Math.min(54, H * 0.12), eh = Math.min(alt * 0.36, lado * 0.8 * 0.32);
    return {
        Q: Q, cx: cx, lado: lado,
        titulo: y0 + alt * 0.06, espada: { x: cx, y: y0 + alt * (deitado ? 0.38 : 0.5), w: eh / 0.32 }, nome: y0 + alt * (deitado ? 0.64 : 0.86),
        pronto: { x: cx - bw / 2, y: deitado ? y0 + alt - bh : Math.min(Q.y + Q.h + H * 0.025, H - bh - 10), w: bw, h: bh },
        ganchos: TAV_Q.esp.map((f, k) => ({ x: Q.x + Q.w * TAV_Q.espX, y: Q.y + Q.h * f, w: Q.w * TAV_Q.espW,
            bot: { x: Q.x + Q.w * (0.5 - TAV_Q.botW / 2), y: Q.y + Q.h * (TAV_Q.bot[k] - TAV_Q.botH / 2), w: Q.w * TAV_Q.botW, h: Q.h * TAV_Q.botH } }))
    };
}
function tavEscolheEspada(id, x, y, w) {
    const im = tavImgs['espada-' + id + '.png']; if (!tavOk(im)) return;
    const h = w * im.naturalHeight / im.naturalWidth; ctx.drawImage(im, x - w / 2, y - h / 2, w, h);
}
function tavTxtCabe(txt, x, y, ts, larg, cor) {
    ctx.font = ts + 'px ' + FONTE_TXT; const tw = ctx.measureText(txt).width;
    uiTxt(txt, x, y, tw > larg ? ts * larg / tw : ts, cor, '#2a1a10', FONTE_TXT, 5);
}
function tavDesenhaEscolhe() {
    const E = tavEscolhe, G = tavEscolheGeom(), q = tavImgs['espadaria-quadro.png'];
    ctx.fillStyle = 'rgba(16,8,3,0.93)'; ctx.fillRect(0, 0, W, H); botoesZera();
    tavTxtCabe('Escolha o gancho', G.cx, G.titulo, Math.min(34, G.lado * 0.1), G.lado, '#F2C14E');
    ctx.save(); if (tavQuadro.includes(E.id)) ctx.globalAlpha = 0.3;              // já está no quadro: em cima fica só a lembrança dela
    tavEscolheEspada(E.id, G.espada.x, G.espada.y, G.espada.w); ctx.restore();
    tavTxtCabe(E.nome, G.cx, G.nome, Math.min(24, G.lado * 0.07), G.lado, '#F6EBC8');
    if (tavOk(q)) ctx.drawImage(q, G.Q.x, G.Q.y, G.Q.w, G.Q.h);
    const v = E.voo, u = v ? Math.min(1, (performance.now() - v.t0) / 320) : 1, e = u * (2 - u);
    G.ganchos.forEach((g, k) => {
        const id = tavQuadro[k], dela = id === E.id;
        if (dela) {                                                                  // luz atrás da espada escolhida
            const lz = ctx.createRadialGradient(0, 0, 0, 0, 0, g.w * 0.5); lz.addColorStop(0, 'rgba(255,205,110,0.6)'); lz.addColorStop(1, 'rgba(255,205,110,0)');
            ctx.save(); ctx.translate(g.x, g.y); ctx.scale(1, 0.3); ctx.fillStyle = lz; ctx.beginPath(); ctx.arc(0, 0, g.w * 0.5, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        }
        if (id && !(dela && u < 1)) tavEscolheEspada(id, g.x, g.y, g.w);
    });
    const pontas = tavImgs['espadaria-ganchos.png'];                                 // a ponta dos ganchos segura a espada pela frente
    if (tavOk(pontas)) ctx.drawImage(pontas, G.Q.x, G.Q.y, G.Q.w, G.Q.h);
    G.ganchos.forEach((g, k) => histBotaoMadeira(g.bot, !tavQuadro[k] ? 'Colocar' : tavQuadro[k] === E.id ? 'Tirar' : 'Trocar', true));
    if (u < 1 && tavQuadro.includes(E.id)) {                                         // voando até o gancho
        const a = v.de < 0 ? G.espada : G.ganchos[v.de], b = G.ganchos[tavQuadro.indexOf(E.id)];
        tavEscolheEspada(E.id, a.x + (b.x - a.x) * e, a.y + (b.y - a.y) * e, a.w + (b.w - a.w) * e);
    }
    histBotaoMadeira(G.pronto, 'Pronto', true);
}
function tavEscolheTap(x, y) {
    const E = tavEscolhe, G = tavEscolheGeom(), Q = G.Q;
    if (inRect(x, y, G.pronto)) { tavEscolhe = null; sfx('toque'); return; }
    if (!inRect(x, y, Q)) return;
    const f = (y - Q.y) / Q.h, k = f < 0.4 ? 0 : f < 0.73 ? 1 : 2;                    // a faixa inteira do gancho vale: espada e botão
    E.voo = { de: tavQuadro.indexOf(E.id), t0: performance.now() };
    tavQuadroPoe(E.id, k); sfx('toque');
}

function tavVirar(dir) {
    if (tavVira || !tavSub || tavEscolhe) return;
    const para = tavPag + dir;
    if (para < 0 || para >= TAV_CATALOGO[tavSub].itens.length) return;
    tavVira = { de: tavPag, para: para, t: 0 };
    sfx('folha');
}

function tavCompra(cat, it) {
    const E = tavBotaoEstado(cat, it);
    if (E.txt === 'Trancado') { sfx('erro'); tavNegaT = clock; return; }
    if (it.emBreve || E.feito || E.txt === 'Em breve') { sfx('erro'); return; }
    if (it.arma && tavTem(cat, it.id)) { armaEquipa(it.arma); sfx('toque'); return; }   // já é sua: só equipa
    if (it.mascote && tavTem(cat, it.id)) { mascoteEquipa(it.mascote); sfx('toque'); return; }
    if (it.espada && tavTem(cat, it.id)) { espadaEquipa(it.espada); sfx('toque'); return; }
    if (it.capitao && tavTem(cat, it.id)) { capitaoEquipa(it.capitao); sfx('toque'); return; }
    if (it.navio && tavTem(cat, it.id)) { navioEquipa(it.navio); sfx('toque'); return; }
    if (wallet < it.preco) {
        sfx('erro'); tavNegaT = clock; tavDiz('Sem ouro, sem negócio, capitão!', true); return;
    }
    wallet -= it.preco; save('pirateGold', wallet);
    if (it.rum) { rumEstoque[it.rum]++; rumSalva(it.rum); }
    else { tavDono[cat + ':' + it.id] = true; tavSalvaDono(); if (it.arma) armaEquipa(it.arma); if (it.mascote) mascoteEquipa(it.mascote); if (it.navio) navioEquipa(it.navio); if (it.capitao) capitaoEquipa(it.capitao); if (it.espada) espadaEquipa(it.espada); }
    sfx('compra'); tavDiz('Ótima escolha, capitão!', true);
}

// arrastar o dedo para o lado vira a página do livro
let tavArrasto = null;
// (sem o livro aberto, arrastar troca de sala)
window.addEventListener('pointerdown', e => { if (state === 'shop') tavArrasto = { x: e.clientX, y: e.clientY }; });
window.addEventListener('pointerup', e => {
    if (state !== 'shop' || !tavArrasto) return;
    const dx = e.clientX - tavArrasto.x, dy = e.clientY - tavArrasto.y;
    tavArrasto = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { if (tavSub) tavVirar(dx < 0 ? 1 : -1); else tavIrSala(dx < 0 ? 1 : -1); }
});

function tavDiz(txt, acena) { tavFala = txt; tavFalaT = 3; tavFalaSala = tavSala; if (acena) tavAceno = 1.1; }

// ---------- toques ----------
function tavTap(x, y) {
    tavCamera(tavSala);
    if (tavEscolhe) { tavEscolheTap(x, y); return; }
    if (tavSub) {
        const G = tavLivroGeom(), B = G.B;
        if (Math.hypot(x - G.close.x, y - G.close.y) < G.close.r + 12) { tavSub = null; sfx('toque'); return; }
        if (Math.hypot(x - G.prev.x, y - G.prev.y) < G.prev.r + 12) { tavVirar(-1); return; }
        if (Math.hypot(x - G.next.x, y - G.next.y) < G.next.r + 12) { tavVirar(1); return; }
        const it = TAV_CATALOGO[tavSub].itens[tavPag], dois = tavBotoesEspada(tavSub, it, G);
        if (!tavVira && dois && inRect(x, y, dois.quadro)) { tavEscolhe = { id: it.id, nome: it.nome, voo: null }; sfx('toque'); return; }
        if (!tavVira && inRect(x, y, dois ? dois.usar : G.comprar)) { tavCompra(tavSub, it); return; }
        if (x < B.x || x > B.x + B.w || y < B.y - 30 || y > B.y + B.h + 70) { tavSub = null; sfx('toque'); }
        return;
    }
    if (Math.hypot(x - (W - 34), y - 40) < 30) { trocaTela('menu', 'iris', null, { focoNovo: focoIlha('shop') }); sfx('toque'); sfx('portaTavernaFecha'); return; }   // bolinha abre de volta na ilha da Taverna (transicao.js)
    if (tavDesliza) return;
    for (const b of tavIconesGeom()) if (Math.hypot(x - b.x, y - b.y) < b.r + 6) { if (b.s !== tavSala) tavIrPara(b.s); return; }   // bolinhas das lojas
    const LE = TAV_LIVRO_ESPADAS();
    if (tavLivroEspadas() && Math.hypot(x - LE.x, y - LE.y) < LE.r + 8) { histEspadasAbre(); sfx('toque'); return; }   // reler a história das espadas
    const S = tavSetas();
    if (Math.hypot(x - S.esq.x, y - S.esq.y) < S.esq.r + 14) { tavIrSala(-1); return; }
    if (Math.hypot(x - S.dir.x, y - S.dir.y) < S.dir.r + 14) { tavIrSala(1); return; }
    if (tavSala !== 0) {                // salas vizinhas: itens à venda abrem o livro; tocar no vendedor faz ele falar
        for (const a of TAV_SALAS[tavSala].alvos || []) {
            const R = a.clica === false ? null : tavSalaAlvoRect(a);   // clica: false = só enfeite (o arpão da parede; as armas abrem pelas espadas)
            if (R && inRect(x, y, a.vaga ? { x: R.x, y: R.cy - R.iw * 0.15, w: R.w, h: R.iw * 0.3 } : { x: R.x, y: R.y - 10, w: R.w, h: R.h + 40 })) { tavSub = a.cat; tavPag = a.item ? TAV_CATALOGO[a.cat].itens.findIndex(it => it.id === a.item) : 0; tavVira = null; sfx('livroAbre'); return; }
        }
        for (const e of TAV_SALAS[tavSala].enfeites || []) {   // bicho de enfeite: o vendedor avisa que não vende
            const R = tavSalaEnfeiteRect(e);
            if (R && inRect(x, y, R)) { if (e.muda) { tavCamaleaoTroca(); sfx('toque'); return; } tavDiz(TAV_NAO_VENDE); sfx('erro'); return; }
        }
        const r = tavVendedorRect(tavSala), v = r && TAV_SALAS[tavSala].vendedor;
        if (r && inRect(x, y, r)) {
            let f; do { f = v.falas[Math.floor(Math.random() * v.falas.length)]; } while (f === tavFala && v.falas.length > 1);
            tavDiz(f); sfx(v.som && typeof Som !== 'undefined' && Som.temAmostra(v.som) ? v.som : 'boing');   // murmúrio do vendedor (sem o arquivo: boing)
        }
        return;
    }
    const A = tavAlvos();
    for (const g of A.rums) if (inRect(x, y, g)) { tavSub = 'runs'; tavPag = Math.max(0, TAV_CATALOGO.runs.itens.findIndex(it => it.rum === g.t)); tavVira = null; sfx('livroAbre'); return; }
    if (inRect(x, y, A.runs)) { tavSub = 'runs'; tavPag = 0; tavVira = null; sfx('livroAbre'); return; }
    // tocou num enfeite: o polvo avisa que não vende
    for (const e of TAV_ENFEITES) { const r = tavEnfeiteRect(e); if (r && inRect(x, y, r)) { tavDiz(TAV_NAO_VENDE); sfx('erro'); return; } }
    // tocou no polvo: ele fala outra coisa
    const p = tavTx(TAV.polvo.x, TAV.polvo.y), w = TAV.polvo.w * p.k;
    if (Math.abs(x - p.x) < w / 2 && y < p.y && y > p.y - w * 0.75) {
        let f; do { f = TAV_FALAS[Math.floor(Math.random() * TAV_FALAS.length)]; } while (f === tavFala && TAV_FALAS.length > 1);
        tavDiz(f); sfx(typeof Som !== 'undefined' && Som.temAmostra('polvoFala') ? 'polvoFala' : 'boing');   // polvo fala (sem o arquivo: boing)
    }
}
