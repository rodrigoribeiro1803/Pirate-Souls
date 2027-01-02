// ============================================================
//  TELA DE CARREGAMENTO
//  Conta as imagens criadas enquanto o jogo abre (new Image) e mostra uma
//  barra com um barquinho até todas chegarem. Depois some num esmaecer.
//  Fica logo depois do idioma.js no index.html (antes de qualquer imagem).
// ============================================================
const CARGA_MIN = 0.7;     // segundos mínimos na tela (não pisca)
const CARGA_MAX = 25;      // segundos máximos (se alguma imagem travar, o jogo abre assim mesmo)
const CARGA_SAI = 0.6;     // segundos do esmaecer no fim
const CARGA = { total: 0, prontas: 0, contando: true, t0: performance.now(), fim: -1, mostrado: 0, ult: performance.now() };

// ---------- carregamento em etapas ----------
// Na abertura só baixa o essencial (menu, mar, navio/capitão/mascote equipados, barris, interface).
// O resto (chefes e cenários deles, mapa das ilhas, taverna, outros navios e capitães...) fica na fila
// e baixa por trás depois que o menu aparece, 4 de cada vez, na ordem de CARGA_ORDEM.
// Imagem da fila que o jogo pedir (ao ler .complete / .naturalWidth) passa na frente na hora.
// Antes do chefe entrar, o aviso "Algo se aproxima..." espera as imagens dele (cargaChefePronto).
const CARGA_JUNTAS = 4;    // downloads ao mesmo tempo na fila de fundo
const CARGA_ESPERA_CHEFE = 20;   // segundos no máximo esperando as imagens do chefe
const CARGA_CHEFES = ['sereia', 'fantasma', 'tartaruga', 'tubarao', 'caranguejo', 'enguia', 'musico', 'baleia', 'bruxa', 'kraken', 'medusa', 'minotauro', 'ciclope', 'hidra', 'cerbero', 'zeus', 'hades', 'ares', 'afrodite', 'poseidon'];   // ordem das ilhas
const CARGA_PETS = ['arara', 'cachorro', 'coruja', 'gaivota', 'gato', 'macaco', 'papagaio', 'rato', 'tucano'];
const CARGA_FILA = [];     // imagens esperando: { im, url, pri }
let CARGA_BAIXANDO = 0;
const CARGA_DESCENDO = new Set();   // urls da fila que estão baixando agora
const cargaLS = (k, pad) => { try { return localStorage.getItem(k) || pad; } catch (e) { return pad; } };
const CARGA_GRATIS = { trirreme: 'kraken' };   // navio grátis de cada capítulo: o chefe que abre o capítulo
// prioridade na fila de fundo (menor = antes); -1 = essencial, baixa já na abertura
function cargaPrioridade(url) {
    const m = /assets\/images\/(.+)$/.exec(url); if (!m) return -1;
    const p = m[1];
    if (p.startsWith('ilhas/') && !p.startsWith('ilhas/chegada-')) return 0;   // mapa das ilhas (logo depois do menu)
    if (p.includes('/capitao-golpe-')) return 5;   // golpe com a lâmina (terra.js só pede na ilha com chefe de terra)
    if (p.startsWith('modos/')) return 1;
    if (p.startsWith('fundos/surpresas/') || p.includes('barris/especial-')) return 3;
    if (/^interface\/(faixa|quadro|placa)\.webp$/.test(p)) return 1;   // letreiros, fim de partida e botões largos (placas.js)
    if (p === 'interface/pergaminho.png') return 2;   // ajustes/pausa: não precisa para o menu aparecer
    let r = /^chefes\/(\w+)\//.exec(p) || /^fundos\/(?:fundo|vivo)-(\w+?)-/.exec(p);
    if (r && r[1] !== 'mar') { const i = CARGA_CHEFES.indexOf(r[1]); return 10 + (i < 0 ? 10 : i); }
    if (p.startsWith('conquistas/') && !p.startsWith('conquistas/icone')) return 30;
    if (p.startsWith('taverna/')) return 40;
    r = /^barco\/(\w+)-\d\.png$/.exec(p);
    if (r && CARGA_PETS.includes(r[1])) return r[1] === cargaLS('pirateMascote', 'gaivota') ? -1 : 45;
    r = /^barco\/navios\/(\w+)\//.exec(p);
    if (r && CARGA_GRATIS[r[1]] && cargaLS('pirateIlhas', '').includes(CARGA_GRATIS[r[1]])) return -1;   // navio grátis de capítulo já aberto
    if (r) return r[1] === cargaLS('pirateNavio', 'classico') || cargaLS('pirateNavioCap', '').includes('"' + r[1] + '"') ? -1 : 50;
    r = /^capitao\/(?:roupas\/)?(\w+)\//.exec(p);   // roupas do Jasper: assets/images/capitao/roupas/<id>/
    if (r) return r[1] === cargaLS('pirateCapitao', 'classico') ? -1 : 60;
    return -1;
}

(() => {
    const D = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
    const DC = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'complete');
    const DW = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'naturalWidth');
    const conta = im => {                     // imagem da abertura: entra na barra de carregamento
        CARGA.total++;
        const pronta = () => { CARGA.prontas++; im.removeEventListener('load', pronta); im.removeEventListener('error', pronta); };
        im.addEventListener('load', pronta); im.addEventListener('error', pronta);
    };
    const solta = it => {                     // tira da fila e baixa de verdade
        const k = CARGA_FILA.indexOf(it); if (k >= 0) CARGA_FILA.splice(k, 1);
        if (it.im.__cargaFila !== it) return;
        it.im.__cargaFila = null; CARGA_BAIXANDO++; CARGA_DESCENDO.add(it.url);
        const fim = () => { CARGA_BAIXANDO--; CARGA_DESCENDO.delete(it.url); it.im.removeEventListener('load', fim); it.im.removeEventListener('error', fim); cargaBomba(); };
        it.im.addEventListener('load', fim); it.im.addEventListener('error', fim);
        D.set.call(it.im, it.url);
    };
    window.cargaSolta = solta;
    Object.defineProperty(HTMLImageElement.prototype, 'src', {
        configurable: true, enumerable: D.enumerable,
        get() { return this.__cargaFila ? this.__cargaFila.url : D.get.call(this); },
        set(v) {
            const url = String(v), pri = cargaPrioridade(url);
            if (this.__cargaFila) { const k = CARGA_FILA.indexOf(this.__cargaFila); if (k >= 0) CARGA_FILA.splice(k, 1); this.__cargaFila = null; }
            if (pri < 0 || CARGA.liberado) {   // essencial (ou a fila já acabou): baixa já
                if (CARGA.contando && pri < 0) conta(this);
                D.set.call(this, v); return;
            }
            const it = { im: this, url: v, pri: pri };
            this.__cargaFila = it; CARGA_FILA.push(it);
            if (CARGA.fim >= 0) cargaBomba();
        }
    });
    // o jogo perguntou se a imagem está pronta: se ainda está na fila, passa na frente
    Object.defineProperty(HTMLImageElement.prototype, 'complete', {
        configurable: true, enumerable: DC.enumerable,
        get() { if (this.__cargaFila) { solta(this.__cargaFila); return false; } return DC.get.call(this); }
    });
    Object.defineProperty(HTMLImageElement.prototype, 'naturalWidth', {
        configurable: true, enumerable: DW.enumerable,
        get() { if (this.__cargaFila) { solta(this.__cargaFila); return 0; } return DW.get.call(this); }
    });
})();
// fila de fundo: só anda depois que a tela de carregamento sumiu
function cargaBomba() {
    if (CARGA.fim < 0) return;
    if (!CARGA_FILA.length) { if (!CARGA_BAIXANDO) CARGA.liberado = true; return; }
    CARGA_FILA.sort((a, b) => a.pri - b.pri);
    while (CARGA_BAIXANDO < CARGA_JUNTAS && CARGA_FILA.length) cargaSolta(CARGA_FILA[0]);
}
// passa na frente tudo do chefe (null = todos os chefes)
function cargaPrioriza(chefes) {
    const lista = chefes || CARGA_CHEFES;
    for (const it of CARGA_FILA.slice()) {
        const r = /chefes\/(\w+)\//.exec(it.url) || /fundos\/fundo-(\w+?)-/.exec(it.url);
        if (r && lista.includes(r[1])) it.pri = -1;
    }
    cargaBomba();
}
// o chefe pode entrar? (imagens dele já chegaram, ou já esperou demais)
// Enquanto devolve false, o aviso "Algo se aproxima..." / "Confronto principal!" continua na tela.
let cargaEsperaChefe = -1;
const cargaDoChefe = (url, lista) => { const r = /chefes\/(\w+)\//.exec(url) || /fundos\/fundo-(\w+?)-/.exec(url); return url.includes('/capitao-golpe-') || !!r && lista.includes(r[1]); };
function cargaChefePronto() {
    const lista = typeof modoJogo !== 'undefined' && modoJogo === 'historia' && typeof ILHAS !== 'undefined' && ILHAS[ilhaAtual] ? [ilhaChefeLuta(ilhaAtual)] : CARGA_CHEFES;
    const naFila = CARGA_FILA.some(it => cargaDoChefe(it.url, lista));
    const descendo = [...CARGA_DESCENDO].some(u => cargaDoChefe(u, lista));
    if (!naFila && !descendo) { cargaEsperaChefe = -1; return true; }
    if (naFila) cargaPrioriza(lista);
    const agora = performance.now() / 1000;
    if (cargaEsperaChefe < 0) cargaEsperaChefe = agora;
    if (agora - cargaEsperaChefe > CARGA_ESPERA_CHEFE) { cargaEsperaChefe = -1; return true; }
    return false;
}

// dicas que passam embaixo da barra (uma a cada CARGA_DICA_T segundos)
const CARGA_DICAS = [
    'Desenhe o símbolo do barril para estourá-lo.',
    'Os Guardiões aparecem na metade de cada ilha.',
    'Termine a ilha sem perder vidas para ganhar 3 estrelas.',
    'Gaste seu ouro na taverna: navios, capitães e mascotes.',
    'Cada Lenda do Oceano vencida deixa um fragmento de um antigo disco de bronze.',
    'Quanto mais rápido você desenha, mais longe o navio vai.',
    'Vença as Lendas na história para enfrentá-las no modo Infinito.'
];
const CARGA_DICA_T = 4;
const CARGA_TR = {
    en: { 'Carregando...': 'Loading...', 'Içando as velas...': 'Hoisting the sails...', 'Dica': 'Tip',
          'Desenhe o símbolo do barril para estourá-lo.': 'Draw the symbol on a barrel to blow it up.',
          'Os Guardiões aparecem na metade de cada ilha.': 'Guardians show up halfway through each island.',
          'Termine a ilha sem perder vidas para ganhar 3 estrelas.': 'Finish an island without losing a life to earn 3 stars.',
          'Gaste seu ouro na taverna: navios, capitães e mascotes.': 'Spend your gold at the tavern: ships, captains and pets.',
          'Cada Lenda do Oceano vencida deixa um fragmento de um antigo disco de bronze.': 'Every Ocean Legend you defeat leaves behind a fragment of an ancient bronze disc.',
          'Quanto mais rápido você desenha, mais longe o navio vai.': 'The faster you draw, the farther your ship sails.',
          'Vença as Lendas na história para enfrentá-las no modo Infinito.': 'Beat the Legends in the story to face them in Endless mode.' },
    es: { 'Carregando...': 'Cargando...', 'Içando as velas...': 'Izando las velas...', 'Dica': 'Consejo',
          'Desenhe o símbolo do barril para estourá-lo.': 'Dibuja el símbolo del barril para hacerlo estallar.',
          'Os Guardiões aparecem na metade de cada ilha.': 'Los Guardianes aparecen a mitad de cada isla.',
          'Termine a ilha sem perder vidas para ganhar 3 estrelas.': 'Termina la isla sin perder vidas para ganar 3 estrellas.',
          'Gaste seu ouro na taverna: navios, capitães e mascotes.': 'Gasta tu oro en la taberna: barcos, capitanes y mascotas.',
          'Cada Lenda do Oceano vencida deixa um fragmento de um antigo disco de bronze.': 'Cada Leyenda del Océano vencida deja un fragmento de un antiguo disco de bronce.',
          'Quanto mais rápido você desenha, mais longe o navio vai.': 'Cuanto más rápido dibujes, más lejos llegará el barco.',
          'Vença as Lendas na história para enfrentá-las no modo Infinito.': 'Vence a las Leyendas en la historia para enfrentarlas en el modo Infinito.' },
    it: { 'Carregando...': 'Caricamento...', 'Içando as velas...': 'Issando le vele...', 'Dica': 'Consiglio',
          'Desenhe o símbolo do barril para estourá-lo.': 'Disegna il simbolo del barile per farlo esplodere.',
          'Os Guardiões aparecem na metade de cada ilha.': 'I Guardiani arrivano a metà di ogni isola.',
          'Termine a ilha sem perder vidas para ganhar 3 estrelas.': "Finisci l'isola senza perdere vite per ottenere 3 stelle.",
          'Gaste seu ouro na taverna: navios, capitães e mascotes.': "Spendi l'oro alla taverna: navi, capitani e mascotte.",
          'Cada Lenda do Oceano vencida deixa um fragmento de um antigo disco de bronze.': "Ogni Leggenda dell'Oceano sconfitta lascia un frammento di un antico disco di bronzo.",
          'Quanto mais rápido você desenha, mais longe o navio vai.': 'Più veloce disegni, più lontano va la nave.',
          'Vença as Lendas na história para enfrentá-las no modo Infinito.': 'Batti le Leggende nella storia per affrontarle in modalità Infinita.' },
    fr: { 'Carregando...': 'Chargement...', 'Içando as velas...': 'On hisse les voiles...', 'Dica': 'Astuce',
          'Desenhe o símbolo do barril para estourá-lo.': 'Dessine le symbole du tonneau pour le faire exploser.',
          'Os Guardiões aparecem na metade de cada ilha.': 'Les Gardiens arrivent au milieu de chaque île.',
          'Termine a ilha sem perder vidas para ganhar 3 estrelas.': "Termine l'île sans perdre de vie pour gagner 3 étoiles.",
          'Gaste seu ouro na taverna: navios, capitães e mascotes.': "Dépense ton or à la taverne : navires, capitaines et compagnons.",
          'Cada Lenda do Oceano vencida deixa um fragmento de um antigo disco de bronze.': "Chaque Légende de l'Océan vaincue laisse un fragment d'un ancien disque de bronze.",
          'Quanto mais rápido você desenha, mais longe o navio vai.': 'Plus tu dessines vite, plus ton navire va loin.',
          'Vença as Lendas na história para enfrentá-las no modo Infinito.': "Bats les Légendes dans l'histoire pour les affronter en mode Infini." },
    ja: { 'Carregando...': 'よみこみ中...', 'Içando as velas...': '帆をあげているよ...', 'Dica': 'ヒント',
          'Desenhe o símbolo do barril para estourá-lo.': 'たるのマークをなぞって、ばくはつさせよう。',
          'Os Guardiões aparecem na metade de cada ilha.': 'ガーディアンは島のとちゅうであらわれる。',
          'Termine a ilha sem perder vidas para ganhar 3 estrelas.': 'ライフをへらさずに島をクリアすると星3つ！',
          'Gaste seu ouro na taverna: navios, capitães e mascotes.': 'ゴールドは酒場で使おう：船、船長、ペット。',
          'Cada Lenda do Oceano vencida deixa um fragmento de um antigo disco de bronze.': '海の伝説をたおすたびに、古い青銅の円盤のかけらが見つかる。',
          'Quanto mais rápido você desenha, mais longe o navio vai.': 'はやくなぞるほど、船は遠くまで進む。',
          'Vença as Lendas na história para enfrentá-las no modo Infinito.': 'ストーリーで伝説をたおすと、エンドレスモードでも戦える。' }
};
for (const l in CARGA_TR) if (typeof TRADUCOES !== 'undefined' && TRADUCOES[l]) Object.assign(TRADUCOES[l], CARGA_TR[l]);

// ---------- hora do dia: vale para o carregamento, o menu, as salas da taverna e o mar das partidas ----------
// teste sem mudar o relógio: ?hora=12, ?hora=17 ou ?hora=22 no endereço
function horaAgora() { const q = /[?&]hora=(\d+)/.exec(location.search); return q ? +q[1] : new Date().getHours(); }
function faseDaHora() { const h = horaAgora(); return h === 17 || h === 18 ? 'por' : h >= 6 && h < 17 ? 'dia' : 'noite'; }
const CARGA_CEU = ['interface/carregando-noir.jpg', '#081a24', '#2a5a63', '#16424c', '#07181f'];   // arte noir (a mesma a qualquer hora) e cores dela, enquanto não chega
// lugares na arte (1000 x 1930): horizonte, base do holofote e lanterna do navio. O facho saiu da arte para poder girar (feito por script)
const CARGA_ARTE = { horizonte: 1093, holofote: [847, 1006], lanterna: [102, 1047], facho: [66, 285] };
const CARGA_IMG = {};
for (const [k, u] of [['fundo', CARGA_CEU[0]], ['facho', 'interface/carregando-facho.webp'], ['logo', 'interface/logo.webp']]) {
    CARGA_IMG[k] = new Image(); CARGA_IMG[k].src = 'assets/images/' + u;
}
const cargaOk = im => im && im.complete && im.naturalWidth > 0;
const CARGA_DICA0 = Math.floor(Math.random() * CARGA_DICAS.length);

function cargaSeg() { return (performance.now() - CARGA.t0) / 1000; }
function cargaFracao() { return CARGA.total ? CARGA.prontas / CARGA.total : 0; }
// true enquanto a tela de carregamento cobre o jogo todo (o jogo ainda não desenha por baixo)
function cargaCobrindo() {
    if (CARGA.fim >= 0) return false;
    const s = cargaSeg();
    const acabou = (CARGA.total > 0 && CARGA.prontas >= CARGA.total) || s > CARGA_MAX;
    if (acabou && s > CARGA_MIN && CARGA.mostrado > 0.985) { CARGA.fim = s; CARGA.contando = false; cargaBomba(); return false; }
    return true;
}
// o que se mexe na arte: o holofote da cidade varre o céu e a lanterna do navio treme
function cargaLuzes(ox, oy, e, s) {
    const C = CARGA_ARTE, L = CARGA_IMG.facho, base = ctx.globalAlpha;
    ctx.globalCompositeOperation = 'lighter';
    if (cargaOk(L)) {   // entre a lua e a torre, uma ida e volta a cada 9 s
        const a = (32 + 18 * Math.sin(s * 0.7 + 0.3)) * Math.PI / 180;
        ctx.save(); ctx.translate(ox + C.holofote[0] * e, oy + C.holofote[1] * e); ctx.rotate(-a);
        ctx.drawImage(L, -C.facho[0] * e, -C.facho[1] * e, L.naturalWidth * e, L.naturalHeight * e); ctx.restore();
    }
    if (typeof luzBola === 'function') {   // chama: três ondas de ritmos diferentes, sem repetir
        const f = 0.5 + 0.22 * Math.sin(s * 7.3) + 0.16 * Math.sin(s * 12.7 + 1) + 0.12 * Math.sin(s * 3.1 + 2);
        luzBola(ctx, 'cargaLanterna', [[0, '255,214,130', 0.9], [0.18, '255,176,84', 0.45], [1, '255,150,60', 0]], ox + C.lanterna[0] * e, oy + C.lanterna[1] * e, (40 + 8 * f) * e, base * (0.15 + 0.6 * f));
    }
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = base;
}
// desenha por cima de tudo; devolve false quando já sumiu
function cargaDesenha() {
    const agora = performance.now(), dt = Math.min(0.05, (agora - CARGA.ult) / 1000); CARGA.ult = agora;
    const s = cargaSeg();
    if (CARGA.fim >= 0 && s - CARGA.fim > CARGA_SAI) return false;
    const alvo = (CARGA.total > 0 && CARGA.prontas >= CARGA.total) || s > CARGA_MAX ? 1 : cargaFracao();
    CARGA.mostrado += (alvo - CARGA.mostrado) * Math.min(1, dt * 5);
    if (alvo >= 1 && CARGA.mostrado > 0.98) CARGA.mostrado = Math.min(1, CARGA.mostrado + dt);
    const a = CARGA.fim >= 0 ? 1 - (s - CARGA.fim) / CARGA_SAI : 1;
    ctx.save();
    ctx.globalAlpha = Math.max(0, a);
    // visual limpo: a arte noir, logo no céu e barra fina
    const g = ctx.createLinearGradient(0, 0, 0, H);   // enquanto a arte não chega: as cores dela
    g.addColorStop(0, CARGA_CEU[1]); g.addColorStop(0.54, CARGA_CEU[2]); g.addColorStop(0.56, CARGA_CEU[3]); g.addColorStop(1, CARGA_CEU[4]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const F = CARGA_IMG.fundo;
    if (cargaOk(F)) {
        if (CARGA.fundoT === undefined) CARGA.fundoT = s;
        const k = Math.max(W / F.naturalWidth, H / F.naturalHeight), fw = F.naturalWidth * k, fh = F.naturalHeight * k;
        ctx.save(); ctx.globalAlpha *= Math.min(1, (s - CARGA.fundoT) / 0.5);
        const C = CARGA_ARTE, e = fw / 1000, ox = (W - fw) / 2, oy = Math.min(0, Math.max(H - fh, H * 0.56 - C.horizonte * e));   // tela larga: o horizonte continua no meio
        ctx.drawImage(F, ox, oy, fw, fh);
        cargaLuzes(ox, oy, e, s);
        ctx.restore();
    }
    const L = CARGA_IMG.logo, bob = Math.sin(s * 1.6) * 3;
    if (cargaOk(L)) {
        const lw = Math.min(W * 0.85, 400, H * 0.42), lh = lw * L.naturalHeight / L.naturalWidth;
        ctx.drawImage(L, W / 2 - lw / 2, H * 0.24 - lh / 2 + bob, lw, lh);
    } else uiTxt('Pirate Noir', W / 2, H * 0.24 + bob, Math.min(W * 0.13, 56), '#FFE9A8', '#1a0f08', FONTE_TXT, 6);
    const bw = Math.min(W * 0.56, 260), bh = 6, bx = (W - bw) / 2, by = H * 0.8;
    ctx.fillStyle = 'rgba(140,190,195,0.28)'; rrect(bx, by, bw, bh, 3); ctx.fill();
    const f = bw * CARGA.mostrado;
    ctx.fillStyle = '#F2C866'; rrect(bx, by, Math.max(bh, f), bh, 3); ctx.fill();
    const pct = Math.round(CARGA.mostrado * 100);
    ctx.save(); ctx.globalAlpha *= 0.85;
    uiTxt(pct + '%', W / 2, by + 26, 15, '#F6EBC8', 'rgba(0,0,0,0)', FONTE_NUM, 1);
    ctx.restore();
    // dica da vez (troca com esmaecer)
    const n = Math.floor(s / CARGA_DICA_T), fase = s - n * CARGA_DICA_T;
    const da = Math.min(1, fase / 0.4, (CARGA_DICA_T - fase) / 0.4);
    const dica = (typeof tr === 'function' ? tr('Dica') : 'Dica') + ': ' + (typeof tr === 'function' ? tr(CARGA_DICAS[(CARGA_DICA0 + n) % CARGA_DICAS.length]) : CARGA_DICAS[(CARGA_DICA0 + n) % CARGA_DICAS.length]);
    ctx.save(); ctx.globalAlpha *= Math.max(0, da);
    const tam = Math.max(12, Math.min(14, W * 0.034));
    ctx.font = tam + 'px ' + FONTE_TXT;
    const linhas = [], max = Math.min(W * 0.86, 420), sep = /[\u3040-\u30ff\u4e00-\u9faf]/.test(dica) ? '' : ' ';
    let cur = '';
    for (const p of (sep ? dica.split(' ') : [...dica])) {
        const t = cur ? cur + sep + p : p;
        if (ctx.measureText(t).width > max && cur) { linhas.push(cur); cur = p; } else cur = t;
    }
    if (cur) linhas.push(cur);
    const ly0 = H - 40 - (linhas.length - 1) * (tam + 6);
    ctx.globalAlpha *= 0.7;
    linhas.forEach((l, i) => uiTxt(l, W / 2, ly0 + i * (tam + 6), tam, '#CFE3EC', 'rgba(0,0,0,0)', FONTE_TXT, 1));
    ctx.restore();
    ctx.restore();
    return true;
}

// imagem que falhou ao baixar (internet ruim) não pode travar o jogo: o desenho dela é só pulado
(() => {
    const P = CanvasRenderingContext2D.prototype, desenha = P.drawImage;
    P.drawImage = function (im, ...a) {
        if (im instanceof HTMLImageElement && (!im.complete || im.naturalWidth === 0)) return;
        return desenha.call(this, im, ...a);
    };
})();
