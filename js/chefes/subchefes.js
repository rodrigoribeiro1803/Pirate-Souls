// ============================================================
// SUBCHEFES do Modo História: 1 por ilha, no meio dos barris
// (carrega depois do chefes.js e antes do game.js)
//
// A ilha fica: barris → subchefe → barris → chefe.
// - O subchefe chega quando o ouro da partida passa da metade dos 'barris' da ilha (ver SUB_* abaixo).
// - Enquanto ele luta, os barris nascem mais devagar (SUB_BARRIS_MAIS_DEVAGAR) e, em alguns, saem dele.
// - Cada acerto no símbolo dele tira 1 de vida e troca o símbolo. A vida cresce de 3 (ilha 1) a 5 (ilha 10).
// - Vencido, o chefe da ilha só vem depois da outra metade dos barris.
// - Só existem no Modo História. Teste: index.html?ilhas&sub (subchefe logo no começo de qualquer ilha).
//
// SUBCHEFE NOVO: uma linha em SUBCHEFES (chave = id do chefe da ilha) e, se o jeito de lutar for novo,
// um caso em subMexe / subReage / subDesenhaCorpo.
//
// Artes (opcionais; sem elas usa imagens do jogo ou desenho no código):
//   assets/images/subchefes/<id>.png   (ex.: baiacu.png)
//   assets/images/subchefes/<id>-2.png → 2ª pose quando o jeito dele pede (baiacu cheio, ermitão fechado,
//                                        arraia acesa, narval na investida, tentáculo preparando o golpe)
// ============================================================

// jeito de lutar:
//  desce     = desce devagar até o navio; acerto empurra para cima (chegou = perde 1 vida e volta lá em cima)
//  some      = desce devagar; acerto faz sumir numa fumaça e aparecer em outro lugar
//  nevoa     = desce devagar; de tempos em tempos (e a cada acerto) vira névoa e reaparece em outro lugar, com o mesmo símbolo
//  fio       = desce pendurada num fio, balançando; acerto arrebenta o fio e ela desce de novo por outro lado
//  zigue     = desce em zigue-zague rápido
//  bau       = desce; acerto faz fechar o baú e ficar imune um tempinho
//  arremessa = fica lá em cima e os barris saem dele
//  acende    = plana de um lado para o outro; só leva dano aceso
//  sequencia = mostra 2 símbolos: desenhar os dois em ordem tira 1 de vida
//  investida = avisa a linha e desce rápido de uma vez
//  pula      = salta de um lado para o outro, cada salto mais perto do navio; acerto joga ele para trás
//  esconde   = desce de asas abertas mostrando o símbolo; fecha as asas, desce mais rápido e esconde o símbolo (acertar continua valendo)
//  muda      = desce devagar; de tempos em tempos relampeja e o símbolo TROCA (o de antes ainda vale por um instante)
//  devora    = desce devagar; abre a boca e puxa um barril próximo: se engolir, recupera 1 de vida (acertar o Guardião ou estourar o barril impede)
//  cospe     = desce devagar; de tempos em tempos abre e cospe uma pérola com símbolo, que cai mais rápido que os barris (acertar a concha aberta antes impede)
//  galopa    = cruza a tela galopando, sai de um lado e volta pelo outro mais baixo (com vários, correm em fila); de tempos em tempos empina: acertar nessa hora vale 2 golpes
//  golpe     = tentáculo do lado; de tempos em tempos prepara um golpe no navio (acertar cancela)
const SUBCHEFES = {
    sereia:     { id: 'baiacu',      nome: 'Baiacu Inflado',      jeito: 'desce', alt: 100 },
    fantasma:   { id: 'contramestre', nome: 'Contramestre Caveira', jeito: 'some',      prov: 'chefes/fantasma/capanga.png', alt: 160 },
    tartaruga:  { id: 'macaco',      nome: 'Macaco dos Cocos',    jeito: 'arremessa', prov: 'barco/macaco-1.png', alt: 190 },
    tubarao:    { id: 'remora',      nome: 'Rêmora Dentuça',      jeito: 'zigue', alt: 80 },
    caranguejo: { id: 'ermitao',     nome: 'Ermitão do Baú',      jeito: 'bau',       prov: 'barco/bau-1.png', alt: 105 },
    enguia:     { id: 'arraia',      nome: 'Arraia Elétrica',     jeito: 'acende', alt: 115 },
    musico:     { id: 'tambor',      nome: 'Tambor Fantasma',     jeito: 'sequencia', alt: 125 },
    baleia:     { id: 'narval',      nome: 'Narval',              jeito: 'investida', alt: 175 },
    bruxa:      { id: 'espantalho',  nome: 'Espantalho de Palha', jeito: 'arremessa', prov: 'chefes/bruxa/boneco.png', alt: 170 },
    kraken:     { id: 'tentaculo',   nome: 'Tentáculo Guardião',  jeito: 'golpe',     prov: 'chefes/kraken/kraken-tentaculo-3.png', alt: 0 },
    // Capítulo 2 (alt2 = altura da 2ª pose)
    medusa:     { id: 'serpente-pedra', nome: 'Serpente de Pedra', jeito: 'bau', alt: 130, alt2: 104 },  // enrolada vira pedra: imune
    minotauro:  { id: 'aranha',      nome: 'Aranha do Labirinto', jeito: 'fio', alt: 128 },
    ciclope:    { id: 'ave-bronze',  nome: 'Ave de Bronze',       jeito: 'acende', alt: 122 },
    hidra:      { id: 'sapo',        nome: 'Sapo do Pântano',     jeito: 'pula', alt: 108, alt2: 121 },
    cerbero:    { id: 'morcego',     nome: 'Morcego dos Portões', jeito: 'esconde', alt: 142 },  // as duas poses no mesmo quadro
    zeus:       { id: 'nuvem',       nome: 'Nuvem da Tempestade', jeito: 'muda', alt: 134 },
    hades:      { id: 'livro',       nome: 'Livro Devorador',     jeito: 'devora', alt: 138 },  // as duas poses no mesmo quadro
    ares:       { id: 'guerreiro',   nome: 'Guerreiro Afogado',   jeito: 'nevoa', alt: 146 },  // as duas poses no mesmo quadro
    afrodite:   { id: 'concha',      nome: 'Concha das Pérolas',  jeito: 'cospe', alt: 122 },  // as duas poses no mesmo quadro
    poseidon:   { id: 'cavalo-mares', nome: 'Cavalo das Marés',   jeito: 'galopa', alt: 143 }  // as duas poses no mesmo quadro
};
const SUB_BARRIS_MAIS_DEVAGAR = 1.3;  // durante a luta, o intervalo dos barris fica 1,3x maior (antes 1.7)
const SUB_DESCE = 0.38;               // velocidade de descida (x a dos barris)
const SUB_TOPO = 150;                 // altura onde ele fica / volta (px)
const SUB_OURO = 5;                   // ouro de presente ao vencer a última onda
// Ondas (2026-12-15, pedido dele para não chegar tão rápido no chefe): a ilha fica
//   barris → 1 Guardião → barris → 2 Guardiões juntos → barris → 3 juntos → barris → chefe
// (cada trecho de barris é 1/4 da ilha; os 3 escudos aparecem na barra de progresso).
// Cada Guardião tem um tempo: se não for vencido a tempo, tira 1 vida e vai embora.
const SUB_ONDAS = [1, 2, 3];
const SUB_HP_ONDA_MIN = 2, SUB_HP_ONDA_MAX = 4;   // vida de cada Guardião das ondas (1ª e última ilha)
const SUB_TEMPO_BASE = 7, SUB_TEMPO_POR_VIDA = 3; // segundos para vencer cada um (+ por vida; a sequência do tambor ganha 50% a mais)
const SUB_TRECHO = 0.25;                          // fração dos barris da ilha entre um confronto e o próximo
const SUB_OURO_ONDA = 2;                          // ouro de presente ao vencer cada onda (a última dá SUB_OURO)
const SUB_NARVAL_ESPERA = 2.6;                    // narval espera em cima antes de cada investida (antes 1.6 s)
const SUB_TESTE = TESTE_AQUI && /[?&]sub\b/.test(location.search);

let subs = [];           // Guardiões em cena (até 3)
let subAtivo = false;    // a luta das ondas está acontecendo
let subOnda = 0;         // onda atual (índice em SUB_ONDAS)
let subSegIni = 0;       // ouro no começo do trecho de barris atual (barra de progresso, ilhas.js)
let subFeito = false;    // já foi vencido nesta partida
let subAt = Infinity;    // ouro em que ele chega
let subAviso = -1;       // hora em que começou o aviso
let subSpawnIn = 1;
let subFios = [];        // fios arrebentados da aranha, caindo

const subImgs = {};
function subImg(p) {
    if (!p) return null;
    if (!subImgs[p]) { const im = new Image(); im.src = 'assets/images/' + p; subImgs[p] = vivoLiga(im, '../' + p.slice(0, -4)); }   // (com a folha viva, se tiver: vivos.js)
    return ilhasOk(subImgs[p]) ? subImgs[p] : null;
}
function subDados() { return modoJogo === 'historia' && ILHAS[ilhaAtual] ? (SUBCHEFES[ILHAS[ilhaAtual].chefe] || SUBCHEFES[ilhaChefeLuta(ilhaAtual)]) : null; }

// chamado no restart()
function subReset() {
    subs = []; subFios = []; subQuedas = []; subGolpe = null; subAtivo = false; subOnda = 0; subSegIni = 0; subFeito = false; subAviso = -1; subSpawnIn = 1;
    subAt = subDados() ? (SUB_TESTE ? 2 : subTrecho()) : Infinity;
    const D = subDados();   // já baixa as artes do Guardião no começo da ilha: numa internet lenta ele não aparece com o desenho provisório
    if (D) { subImg('subchefes/' + D.id + '.png'); if (['desce', 'bau', 'acende', 'investida', 'golpe', 'pula', 'esconde', 'muda', 'devora', 'nevoa', 'cospe', 'galopa'].includes(D.jeito)) subImg('subchefes/' + D.id + '-2.png'); if (D.jeito === 'cospe') subImg('subchefes/concha-perola.png'); }
}
function subTrecho() { return Math.max(3, Math.round(ilhaBarris() * SUB_TRECHO)); }
// enquanto as 3 ondas não forem vencidas, o chefe não vem (chefes.js)
function subOcupado() { return subAtivo || (!subFeito && subAt !== Infinity); }

function subSimbolo(fora) {   // símbolo diferente do 'fora' e dos que os outros Guardiões em cena estão pedindo
    // tambor: os DOIS símbolos da sequência ficam reservados (senão um tambor rouba o acerto do outro).
    // Só há 5 símbolos: com 3 tambores não cabe tudo, aí reserva pelo menos o que cada um pede agora.
    const todos = [].concat(...subs.map(o => o.jeito === 'sequencia' ? o.seq : [o.sym]));
    const agora = subs.map(o => o.jeito === 'sequencia' ? o.seq[o.idx] : o.sym);
    for (const usados of [todos, agora, []]) {
        const lista = SYMBOLS.filter(x => x !== fora && !usados.includes(x));
        if (lista.length) return lista[Math.floor(Math.random() * lista.length)];
    }
    return SYMBOLS[0];
}
function subChao() { return shipMetrics().deckY - 75; }

function subNovo(k, n) {   // k-ésimo Guardião de uma onda com n
    const D = subDados();
    const hp = Math.round(SUB_HP_ONDA_MIN + (SUB_HP_ONDA_MAX - SUB_HP_ONDA_MIN) * ilhaNoCap(ilhaAtual) / Math.max(1, CAPITULOS[ilhaCap(ilhaAtual)].ilhas.length - 1));
    const base = n === 1 ? W / 2 : 50 + (W - 100) * (k + 0.5) / n;   // cada um na sua faixa da tela
    const s = { kind: 'subchefe', d: D, jeito: D.jeito, fase: 'entra', t: -k * 0.35, hp: hp, max: hp, k: k, n: n, base: base,
            esc: n === 1 ? 1 : n === 2 ? 0.82 : 0.7,
            x: base, y: -120 - k * 40, sym: null, hurt: 0, imune: 0, cx: base, estado: 'espera', et: 0,
            seq: [null, null], idx: 0, idxT: 0, golpeIn: 4 + k * 1.7, aceso: false, fase0: k * 1.2 };
    s.tempo = s.tempoMax = (SUB_TEMPO_BASE + SUB_TEMPO_POR_VIDA * hp) * (D.jeito === 'sequencia' ? 1.5 : D.jeito === 'investida' ? 1.3 : 1);
    subs.push(s);   // (antes de sortear: assim os símbolos não repetem entre eles)
    s.sym = subSimbolo();
    s.seq = [subSimbolo(), null]; s.seq[1] = subSimbolo(s.seq[0]);
    if (s.jeito === 'golpe') { s.x = n === 1 ? W * 0.74 : [W * 0.74, W * 0.26, W * 0.5][k]; s.base = s.x; s.y = H + 40; }
    if (s.jeito === 'acende') s.y = SUB_TOPO + 40 + k * 30;
    if (s.jeito === 'galopa') { if (!k) subGalopa0 = clock + 1.65 + 0.35 * (n - 1); s.nivel = SUB_TOPO + [0, 44, 22][k]; s.x = s.base = W * 0.72 - (W + subGalopaFora(s) * 2) * k / n; if (s.x < -subGalopaFora(s)) s.x = s.base += W + subGalopaFora(s) * 2; }
    if (s.jeito === 'investida') { s.x = 60 + Math.random() * (W - 120); s.et = -s.k * 1.2; }   // narvais não investem todos juntos
    return s;
}
function subLancaOnda() {
    const n = SUB_ONDAS[subOnda];
    for (let k = 0; k < n; k++) subNovo(k, n);
    subSpawnIn = 2.2;
    sfx(typeof Som !== 'undefined' && Som.temAmostra && Som.temAmostra('entraChefe') ? 'entraChefe' : 'chefeAviso');
}

// ---------- a cada quadro (game.js); devolve true enquanto os barris normais não devem nascer ----------
function subUpdate(dt) {
    if (subFios.length) { for (const f of subFios) f.t += dt; subFios = subFios.filter(f => f.t < 0.7); }
    if (!subAtivo) {
        if (subFeito || subAt === Infinity || gold < subAt || boss || bossPending) return false;
        if (subAviso < 0) subAviso = clock;
        if (enemies.length === 0 && clock - subAviso > 1.2) { subAtivo = true; subLancaOnda(); }   // espera a tela limpar
        return true;
    }
    // onda vencida: volta para os barris até o próximo confronto (ou, depois da 3ª, até o chefe)
    if (subs.length === 0) {
        subAtivo = false; subAviso = -1; subSegIni = gold;
        const ultima = subOnda + 1 >= SUB_ONDAS.length, premio = ultima ? SUB_OURO : SUB_OURO_ONDA;
        for (let i = 0; i < premio; i++) { ganhaOuro(1); coins.push({ sx: W / 2 + (i - 2) * 16, sy: H * 0.3 - i * 6, t: -i * 0.08 }); }
        sfx('guardiaoVence');
        subSegIni = gold;
        if (ultima) { subFeito = true; nextBossAt = gold + subTrecho(); }
        else { subOnda++; subAt = gold + subTrecho(); }
        spawnIn = 1;
        return false;
    }
    let lutando = null;
    for (const s of subs) {
        s.t += dt; s.hurt = Math.max(0, s.hurt - dt); s.imune = Math.max(0, s.imune - dt);
        if (s.fase === 'entra') {
            if (s.t < 0) continue;
            const alvoY = s.jeito === 'golpe' ? H * 0.52 : s.jeito === 'acende' ? SUB_TOPO + 40 + s.k * 30 : s.jeito === 'galopa' ? s.nivel : s.jeito === 'fio' ? subFioTopo() + s.k * 14 : SUB_TOPO + (s.n > 1 && s.jeito === 'desce' ? s.k * 25 : s.n > 1 && (s.jeito === 'esconde' || s.jeito === 'muda' || s.jeito === 'devora' || s.jeito === 'nevoa' || s.jeito === 'cospe') ? [0, 74, 22][s.k] : 0);
            s.alvoY = alvoY; subEntradaTick(s, dt);   // cada um chega do seu jeito (cena.js)
            s.y += (alvoY - s.y) * Math.min(1, dt * 3);
            if (s.t > 1.6) { if (SUB_ENTRADAS[s.d.id]) s.y = alvoY; s.fase = 'luta'; s.t = 0; }
            continue;
        }
        if (s.fase === 'morre' || s.fase === 'foge') { subLarga(s); continue; }
        subMexe(s, dt);
        // tempo acabou: tira 1 vida e vai embora
        s.tempo -= dt;
        if (s.tempo <= 0 && s.fase === 'luta') {
            lives--; shake = 0.35; capReact('dano', 0.7); sfx('vida'); impacto(0.3, [60, 40, 60]);
            floaters.push({ x: s.x, y: s.y - 60, t: 0, text: 'Tempo!', col: '#FF8A6A' });
            s.fase = 'foge'; s.t = 0;
            continue;
        }
        if (!lutando) lutando = s;
    }
    subs = subs.filter(s => !((s.fase === 'morre' || s.fase === 'foge') && s.t > 0.9));
    // barris durante a luta (alguns saem de um Guardião)
    if (lutando) {
        subSpawnIn -= dt;
        if (subSpawnIn <= 0) {
            const s = lutando, doSub = s.jeito === 'arremessa' || s.jeito === 'sequencia';
            enemies.push({ x: doSub ? Math.max(40, Math.min(W - 40, s.x + (Math.random() - 0.5) * 80)) : nasceX(),
                           y: doSub ? s.y + 30 : -40, sym: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)], seed: Math.random() * 6.28 });
            sfx(doSub ? 'toque' : 'inimigoAgua');
            if (doSub) s.joga = 0.3;
            subSpawnIn = dificIntervalo() * SUB_BARRIS_MAIS_DEVAGAR * (1 + 0.25 * (subs.length - 1));   // com mais Guardiões, um pouco menos barris
        }
    }
    if (lutando) subAfastaBarris(dt);
    for (const s of subs) if (s.joga) s.joga = Math.max(0, s.joga - dt);
    return true;
}

// os barris desviam de leve para o lado da plaquinha do Guardião: assim nenhum dos dois símbolos fica tampado
function subAfastaBarris(dt) {
    for (const e of enemies) {
        if (e.kind || e.doomed || e.puxado) continue;   // só barris comuns; os que já têm bala a caminho seguem reto
        let f = 0;
        for (const s of subs) {
            if (s.fase !== 'luta') continue;
            const dx = e.x - subSimboloX(s), dy = subSimboloY(s) + 10 - e.y, livre = s.jeito === 'sequencia' ? 92 : 64;
            if (dy < -75 || dy > 150 || Math.abs(dx) >= livre) continue;
            f += (dx >= 0 ? 1 : -1) * (livre - Math.abs(dx));
        }
        if (f) e.x = Math.max(40, Math.min(W - 40, e.x + Math.max(-150, Math.min(150, f * 6)) * dt));
    }
}
function subSimboloX(s) { if (s.jeito === 'galopa') return Math.max(36, Math.min(W - 36, s.x)); return s.x + (s.jeito === 'investida' ? (s.x > W / 2 ? -74 : 74) : 0); }   // narval: ao lado do corpo

function subChega(s) {   // chegou ao navio: perde 1 vida e volta lá para cima
    lives--; shake = 0.35; capReact('dano', 0.7); sfx('vida');
    for (let i = 0; i < 10; i++) debris.push({ x: s.x, y: s.y, vx: (Math.random() - 0.5) * 420, vy: -Math.random() * 300, rot: 0, vr: 8, dw: 10, dh: 3, life: 0.7, t: 0 });
    s.y = -60; s.x = 60 + Math.random() * (W - 120); s.cx = s.x;
}

function subMexe(s, dt) {
    const chao = subChao(), curto = Math.min(1, s.jeito === 'acende' ? Math.max(60, chao - SUB_TOPO - 40) / 500 : (chao + 50) / 750 * (s.jeito === 'fio' ? 1.7 : 1));   // celular deitado: caminho curto, todos descem mais devagar para dar o mesmo tempo
    const vel = dificVelocidade() * SUB_DESCE * curto;
    switch (s.jeito) {
        case 'desce': case 'some': case 'bau':
            if (!(s.jeito === 'bau' && s.imune > 0)) s.y += vel * dt;
            s.x = s.cx + Math.sin(s.t * 1.3) * 24;
            if (s.y > chao) subChega(s);
            break;
        case 'esconde': {
            s.et += dt;
            if (s.et > (s.fechado ? SUB_ASA_FECHA : SUB_ASA_ABRE + s.k * 0.35)) { s.fechado = !s.fechado; s.et = 0; sfx('morcegoAsa'); }
            s.y += vel * (s.fechado ? 1.45 : 0.75) * dt;
            s.x += (s.cx + Math.sin(s.t * 1.2 + s.k) * 20 - s.x) * Math.min(1, dt * 5);
            if (s.y > chao) { subChega(s); s.fechado = false; s.et = 0; }
            break;
        }
        case 'muda':
            s.et += dt; s.graca = Math.max(0, (s.graca || 0) - dt);
            if (!s.pisca && s.et > SUB_MUDA_CADA + s.k * 0.5) { s.pisca = true; s.et = 0; sfx('nuvemPisca'); }
            else if (s.pisca && s.et > SUB_MUDA_PISCA) { s.pisca = false; s.et = 0; s.velho = s.sym; s.graca = SUB_MUDA_GRACA; s.sym = subSimbolo(s.sym); }
            s.y += vel * 0.85 * dt;
            s.x = s.cx + Math.sin(s.t * 1.1 + s.k) * 20;
            if (s.y > chao) subChega(s);
            break;
        case 'nevoa': {                                                   // inteiro → desfaz → muda de lado → refaz
            s.et += dt;
            const inteiro = SUB_NEVOA_CADA + s.k * 0.5;
            if (!s.desfaz && s.et > inteiro) { s.desfaz = true; sfx('guerreiroNevoa'); }
            if (s.desfaz && s.et > inteiro + SUB_NEVOA_SOME && !s.mudou) { s.mudou = true; s.cx = subFioLado(s); s.x = s.cx; }
            if (s.et > inteiro + SUB_NEVOA_SOME * 2) { s.et = 0; s.desfaz = s.mudou = false; }
            s.vulto = s.desfaz ? Math.max(0.12, Math.abs(s.et - inteiro - SUB_NEVOA_SOME) / SUB_NEVOA_SOME) : 1;
            s.y += vel * dt;
            if (!s.desfaz) s.x += (s.cx + Math.sin(s.t * 1.3 + s.k) * 16 - s.x) * Math.min(1, dt * 4);
            if (s.y > chao) subChega(s);
            break;
        }
        case 'cospe':
            s.et += dt; s.cuspiu = Math.max(0, (s.cuspiu || 0) - dt);
            if (!s.aberta && s.et > SUB_COSPE_CADA * (1 + 0.35 * (subs.length - 1)) + s.k * 0.7) { s.aberta = true; s.et = 0; s.perola = false; }
            if (s.aberta && !s.perola && s.et > SUB_COSPE_AVISO) {
                s.perola = true; s.cuspiu = 0.25; sfx('conchaCospe'); subSpawnIn += 0.8;         // a pérola entra no lugar de um barril
                if (s.y < chao - 120) enemies.push({ kind: 'perola', x: s.x, y: s.y + s.d.alt * 0.3 * s.esc, sym: subSimbolo(), seed: 0 });
            }
            if (s.aberta && s.et > SUB_COSPE_AVISO + 0.45) { s.aberta = false; s.et = 0; }
            s.y += vel * 0.85 * dt;
            s.x = s.cx + Math.sin(s.t * 1.1 + s.k) * 22;
            if (s.y > chao) { subChega(s); s.aberta = false; s.et = 0; }
            break;
        case 'devora': {
            s.et += dt;
            const p = s.presa;
            if (p && (!enemies.includes(p) || p.doomed)) { p.puxado = false; subLarga(s); }      // o jogador estourou o barril antes
            else if (p) {
                const bx = s.x + s.d.alt * 0.08 * s.esc, by = s.y + s.d.alt * 0.12 * s.esc, u = Math.max(0, (s.et - SUB_BOCA_AVISO) / SUB_BOCA_PUXA);
                if (u > 0) { const q = Math.min(1, u); p.x = s.px + (bx - s.px) * q * q; p.y = s.py + (by - s.py) * q * q; }
                if (u >= 1) {
                    enemies = enemies.filter(e => e !== p); s.presa = null; s.et = 0; s.mordeu = 0.3; sfx('mordida');
                    if (s.hp < s.max) { s.hp++; floaters.push({ x: s.x, y: s.y - 60, t: 0, text: '+1', col: '#FF6A5A' }); }
                }
            } else if (s.et > SUB_BOCA_CADA + s.k * 0.6 && s.y < chao - 90) {
                const perto = enemies.filter(e => !e.doomed && !e.kind && !e.puxado && e.y > 60 && e.y < chao - 60 && Math.hypot(e.x - s.x, e.y - s.y) < SUB_BOCA_ALCANCE).sort((a, b) => Math.hypot(a.x - s.x, a.y - s.y) - Math.hypot(b.x - s.x, b.y - s.y))[0];
                if (perto) { s.presa = perto; perto.puxado = true; s.px = perto.x; s.py = perto.y; s.et = 0; sfx('hadesAbre'); }
            }
            s.mordeu = Math.max(0, (s.mordeu || 0) - dt);
            if (!s.presa) { s.y += vel * 0.85 * dt; s.x = s.cx + Math.sin(s.t * 1.2 + s.k) * 20; }
            if (s.y > chao) { subLarga(s); subChega(s); }
            break;
        }
        case 'fio':
            if (s.alvo && s.y < s.alvo) s.y += Math.max(vel, (s.alvo - s.y) * 3) * dt;   // fio novo: escorrega rápido até a altura de luta
            else { s.alvo = 0; s.y += vel * dt; }
            s.x = s.cx + Math.sin(s.t * 1.6 + s.k) * 26;
            if (s.y > chao) subChega(s);
            break;
        case 'pula':
            s.et += dt;
            if (s.estado !== 'salta') {                                   // sentado, tomando impulso
                s.ar = 0;
                if (s.et > SUB_PULO_ESPERA + (s.k ? s.k * 0.18 : 0)) subPula(s, subFioLado(s), s.y + vel * (SUB_PULO_ESPERA + SUB_PULO_TEMPO));
            } else {
                const u = Math.min(1, s.et / SUB_PULO_TEMPO);
                s.x = s.pulo.x + (s.cx - s.pulo.x) * u; s.y = s.pulo.y + (s.pulo.ate - s.pulo.y) * u; s.ar = Math.sin(u * Math.PI) * 70;
                if (u >= 1) { s.estado = 'espera'; s.et = 0; s.ar = 0; subRespinga(s); }
            }
            if (s.y > chao) { subChega(s); s.estado = 'espera'; s.et = 0; s.ar = 0; }
            break;
        case 'galopa': {                                                  // correm em fila para a esquerda e empinam todos juntos
            const volta = W + subGalopaFora(s) * 2, ciclo = SUB_GALOPA_CORRE + SUB_GALOPA_EMPINA, T = Math.max(0, clock - subGalopa0), u = T % ciclo, empina = u > SUB_GALOPA_CORRE;
            if (empina && !s.empina && s === subs.find(o => o.fase === 'luta')) sfx('cavaloRelincha');
            if (!empina) s.pego = false;
            s.empina = empina;
            if (!empina) s.et += dt;
            const andou = (Math.floor(T / ciclo) * SUB_GALOPA_CORRE + Math.min(u, SUB_GALOPA_CORRE)) * Math.max(150, W * 0.42), f = subGalopaFora(s);
            s.x = (((s.base + f - andou) % volta) + volta) % volta - f;     // a mesma conta para todos: a distância entre eles nunca muda
            s.ar = empina ? 0 : Math.abs(Math.sin(s.et * 6.5 + s.k)) * 16;
            s.nivel += vel * dt;
            s.y += (s.nivel - s.y) * Math.min(1, dt * 6);
            if (s.y > chao) { const x = s.x; subChega(s); s.x = x; s.nivel = SUB_TOPO; }
            break;
        }
        case 'zigue':
            s.y += vel * 1.35 * dt;
            s.x = W / 2 + Math.sin(s.t * 2.6 + s.k * 2.1) * (W / 2 - 60);
            if (s.y > chao) subChega(s);
            break;
        case 'arremessa':
            s.x = s.base + Math.sin(s.t * 0.7 + s.k) * W * 0.22 / s.n;
            break;
        case 'acende': {
            const ciclo = 3.6, u = (((s.t + s.fase0) % ciclo) + ciclo) % ciclo / ciclo;   // apagada 1,8 s, acesa 1,8 s (cada uma no seu tempo)
            s.aceso = u >= 0.5;
            s.x = W / 2 + Math.sin(s.t * 0.9 + s.k * 2.1) * (W / 2 - 70);
            s.y += vel * 0.45 * dt;
            if (s.y > chao) subChega(s);
            break;
        }
        case 'sequencia':
            s.x = s.base + Math.sin(s.t * 0.8) * W * 0.18 / s.n;
            s.y = SUB_TOPO + s.k * 40 + Math.sin(s.t * 3.06) * 8;   // no ritmo
            if (s.idx > 0) { s.idxT += dt; if (s.idxT > 4) { s.idx = 0; floaters.push({ x: s.x, y: s.y - 60, t: 0, text: 'Desafinou!', col: '#C9A6FF' }); } }
            break;
        case 'investida':
            s.et += dt;
            if (s.estado === 'espera') {
                s.y += (SUB_TOPO - s.y) * Math.min(1, dt * 4);
                if (s.et > SUB_NARVAL_ESPERA) { s.estado = 'vai'; s.et = 0; sfx('chefeAviso'); }
            } else {
                s.y += Math.max(vel * 2.1, H * 0.21) * dt;   // investida mais lenta (antes vel*3.2 / H*0.32; ele achou difícil 15/12)
                if (s.y > chao) { subChega(s); s.estado = 'espera'; s.et = 0; }
            }
            break;
        case 'golpe':
            s.x = s.base + Math.sin(s.t * 0.9) * 14;
            s.golpeIn -= dt;
            if (s.golpeIn <= 0 && s.estado !== 'prepara') { s.estado = 'prepara'; s.et = 0; sfx('chefeAviso'); }
            if (s.estado === 'prepara') {
                s.et += dt;
                if (s.et > 1.6) {   // pancada no navio
                    lives--; shake = 0.5; capReact('dano', 0.7); sfx('vida');
                    s.estado = 'espera'; s.golpeIn = 4.5;
                }
            }
            break;
    }
}

// ---------- acertos ----------
// hit() do game.js: devolve o subchefe como alvo se o símbolo bate (o canhão atira nele)
function subAlvo(sym) {   // com vários, mira o que está mais perto do navio
    // tambor no meio da sequência vem primeiro (o 2º símbolo dele não vai parar no outro tambor); depois o mais perto do navio
    const ordem = subs.filter(s => s.fase === 'luta').sort((a, b) => ((b.jeito === 'sequencia' && b.idx > 0) - (a.jeito === 'sequencia' && a.idx > 0)) || (b.y - a.y));
    for (const s of ordem) { const a = subAlvo1(s, sym); if (a) return a; }
    return null;
}
function subAlvo1(s, sym) {
    if (s.jeito === 'sequencia') return sym === s.seq[s.idx] ? s : null;
    if (sym !== s.sym && !(s.jeito === 'muda' && s.graca > 0 && sym === s.velho)) return null;
    if (s.jeito === 'acende' && !s.aceso) { floaters.push({ x: s.x, y: s.y - 50, t: 0, text: 'Apagada!', col: '#9FE4FF' }); sfx('erro'); return null; }
    if (s.jeito === 'bau' && s.imune > 0) { floaters.push({ x: s.x, y: s.y - 50, t: 0, text: 'Plin!', col: '#D8D8D8' }); sfx('erro'); return null; }
    return s;
}
// a bola chegou nele (popEnemy do game.js)
function subAcerto(s) {
    if (!subs.includes(s) || s.fase !== 'luta') return;
    if (s.jeito === 'sequencia') {
        s.idx++; s.idxT = 0;
        if (s.idx < s.seq.length) { floaters.push({ x: s.x, y: s.y - 60, t: 0, text: s.idx + '/' + s.seq.length, col: '#C9A6FF' }); sfx('musicoNota'); return; }
        s.idx = 0; s.seq = [null, null]; s.seq[0] = subSimbolo(); s.seq[1] = subSimbolo(s.seq[0]);
    }
    const duplo = s.jeito === 'galopa' && s.empina && !s.pego && s.hp > 1;     // pego empinando: vale por dois
    s.hp -= duplo ? 2 : 1; s.hurt = 0.35; impacto(duplo ? 0.25 : 0.12, 25);
    if (duplo) s.pego = true;
    if (duplo) floaters.push({ x: subSimboloX(s), y: s.y - s.d.alt * 0.6 * s.esc, t: 0, text: 'Golpe duplo!', col: '#FFD773' });
    if (s.hp > 0) pops.push({ x: s.x, y: s.y, t: 0, rot: (Math.random() - 0.5) * 0.8 });   // (no último golpe, a explosão taparia a queda)
    score += 1; scoreBump = 0.18; floaters.push({ x: s.x, y: s.y - 40, t: 0, text: '+1' });
    ganhaOuro(1); coins.push({ sx: s.x, sy: s.y, t: 0 });
    capReact('comemorando', 0.55); sfx('estouro');
    if (s.hp <= 0) {
        s.fase = 'morre'; s.t = 0;
        if (typeof conqGuardiao === 'function') conqGuardiao();   // selo Caçador de Guardiões (conquistas.js)
        s.caiu = subCai(s);   // golpe final e a queda própria (cena.js)
        if (!s.caiu) for (let i = 0; i < 16; i++) { const a = Math.random() * 6.28, v = 150 + Math.random() * 250; debris.push({ x: s.x, y: s.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 150, rot: 0, vr: 10, dw: 12, dh: 4, life: 0.9, t: 0 }); }
        shake = 0.3; impacto(0.35, [50, 40, 90]);
        return;
    }
    s.sym = subSimbolo(s.sym);
    subReage(s);
}
const SUB_GALOPA_CORRE = 2.7, SUB_GALOPA_EMPINA = 1.4;   // cavalo: segundos galopando e segundos empinado (o golpe vale por dois)
let subGalopa0 = 0;                                 // quando a fila de cavalos começou a correr
function subGalopaFora(s) { return s.d.alt * 0.62 * s.esc + 10; }   // quanto ele passa da borda antes de voltar pelo outro lado
const SUB_ASA_ABRE = 2.1, SUB_ASA_FECHA = 1.9;     // morcego: segundos de asas abertas (símbolo à vista) e fechadas
const SUB_MUDA_CADA = 2.4, SUB_MUDA_PISCA = 0.55, SUB_MUDA_GRACA = 0.7;   // nuvem: segundos com o mesmo símbolo, tempo do relâmpago e quanto o símbolo de antes ainda vale
const SUB_NEVOA_CADA = 2.6, SUB_NEVOA_SOME = 0.38;   // guerreiro: segundos inteiro e tempo para se desfazer (e o mesmo para voltar)
const SUB_COSPE_CADA = 2.0, SUB_COSPE_AVISO = 0.5, SUB_PEROLA_VELOZ = 1.45;   // concha: segundos fechada, aberta antes de cuspir, e a pressa da pérola (x a dos barris)
const SUB_BOCA_CADA = 2.0, SUB_BOCA_AVISO = 0.55, SUB_BOCA_PUXA = 0.75, SUB_BOCA_ALCANCE = 250;   // livro: segundos entre uma mordida e outra, boca aberta antes de puxar, tempo puxando e distância (px)
function subLarga(s) { if (s.presa) s.presa.puxado = false; s.presa = null; s.et = 0; }   // solta o barril
const SUB_PULO_ESPERA = 1.15, SUB_PULO_TEMPO = 0.6;   // sapo: segundos sentado e segundos no ar
function subPula(s, x, y) { s.pulo = { x: s.x, y: s.y - (s.ar || 0), ate: y }; s.cx = x; s.estado = 'salta'; s.et = 0; sfx('sapoPula'); }
function subRespinga(s) {
    for (let i = 0; i < 9; i++) debris.push({ x: s.x + (Math.random() - 0.5) * 70 * s.esc, y: s.y + s.d.alt * 0.42 * s.esc, vx: (Math.random() - 0.5) * 200, vy: -70 - Math.random() * 130, g: 520, rot: 0, vr: 0, dw: 3 + Math.random() * 4, dh: 0, col: i % 2 ? 'rgba(214,236,236,0.85)' : 'rgba(150,196,200,0.85)', round: true, life: 0.55, t: 0 });
}
function drawPerola(e) {              // pérola da concha: brilha e gira de leve
    const im = subImg('subchefes/concha-perola.png'), r = 36;
    if (im) ctx.drawImage(im, e.x - r, e.y - r, r * 2, r * 2);
    else { ctx.fillStyle = '#F4F0E4'; ctx.strokeStyle = '#4A6A78'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(e.x, e.y, r, 0, 6.29); ctx.fill(); ctx.stroke(); }
    drawSymbolTile(e.sym, e.x, e.y, 36);
}
function perolaBurst(t) {
    for (let i = 0; i < 12; i++) { const a = Math.random() * 6.28, v = 90 + Math.random() * 190; debris.push({ x: t.x, y: t.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 90, rot: 0, vr: 0, dw: 5 + Math.random() * 9, dh: 0, round: true, col: ['#FFFFFF', '#E9E2D0', '#BFD9E2'][i % 3], life: 0.7, t: 0 }); }
}
function subFioTopo() { return Math.min(SUB_TOPO, H * 0.2); }   // celular deitado: mais alto, para não tampar o Jasper
// lado novo da aranha: longe de onde ela estava e das outras
function subFioLado(s) {
    let melhor = W / 2, nota = -1;
    for (let i = 0; i < 8; i++) {
        const x = 70 + Math.random() * (W - 140);
        const n = Math.min(Math.abs(x - s.cx), ...subs.filter(o => o !== s && o.fase === 'luta').map(o => Math.abs(x - o.cx)));
        if (n > nota) { nota = n; melhor = x; }
    }
    return melhor;
}
function subReage(s) {
    switch (s.jeito) {
        case 'desce': case 'zigue': s.y = Math.max(SUB_TOPO * 0.6, s.y - 130); break;
        case 'some': {
            for (let i = 0; i < 10; i++) debris.push({ x: s.x, y: s.y, vx: (Math.random() - 0.5) * 160, vy: -40 - Math.random() * 80, rot: 0, vr: 0, bub: 6 + Math.random() * 10, life: 0.8, t: 0, g: 0 });
            s.cx = 60 + Math.random() * (W - 120); s.x = s.cx; s.y = SUB_TOPO * 0.7 + Math.random() * 120;
            break;
        }
        case 'fio':
            subFios.push({ x: s.x, y0: Math.max(20, s.y * 0.35), y: s.y - s.d.alt * 0.4 * s.esc, t: 0 });
            s.cx = subFioLado(s); s.x = s.cx; s.y = -70; s.alvo = subFioTopo() + Math.random() * Math.min(80, H * 0.08);
            break;
        case 'pula': subPula(s, subFioLado(s), Math.max(SUB_TOPO * 0.8, s.y - 130)); break;
        case 'bau': s.imune = 1.6; break;
        case 'esconde': s.y = Math.max(SUB_TOPO * 0.7, s.y - 120); s.fechado = false; s.et = 0; break;   // abre as asas e mostra o próximo
        case 'muda': s.y = Math.max(SUB_TOPO * 0.7, s.y - 120); s.pisca = false; s.et = 0; s.graca = 0; break;
        case 'nevoa': s.y = Math.max(SUB_TOPO * 0.7, s.y - 120); s.et = SUB_NEVOA_CADA + s.k * 0.5; s.desfaz = true; s.mudou = false; sfx('guerreiroNevoa'); break;
        case 'cospe': s.y = Math.max(SUB_TOPO * 0.7, s.y - 120); s.aberta = false; s.et = 0; break;   // fecha na hora
        case 'galopa': s.nivel = Math.max(SUB_TOPO * 0.7, s.nivel - 110); break;
        case 'devora': subLarga(s); s.y = Math.max(SUB_TOPO * 0.7, s.y - 120); break;
        case 'acende': s.fase0 = -s.t + 0.01; break;   // apaga na hora
        case 'investida': s.estado = 'espera'; s.et = 0; s.y = Math.min(s.y, SUB_TOPO); s.x = 60 + Math.random() * (W - 120); break;
        case 'golpe': if (s.estado === 'prepara') { s.estado = 'espera'; s.golpeIn = 4.5; floaters.push({ x: s.x, y: s.y - 80, t: 0, text: 'Bloqueado!', col: '#FFE9A8' }); } break;
    }
}

// ============================================================
// DESENHO
// ============================================================
function subFio(x1, y1, x2, y2, barriga) {
    ctx.lineCap = 'round';
    for (const [cor, lw] of [['#2a1a10', 5], ['#F3EBD6', 2.4]]) {
        ctx.strokeStyle = cor; ctx.lineWidth = lw;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo((x1 + x2) / 2 + barriga, (y1 + y2) / 2, x2, y2); ctx.stroke();
    }
}
function subDesenhaFios() {
    for (const f of subFios) {
        const u = f.t / 0.7, q = f.t * f.t * 700;
        ctx.save(); ctx.globalAlpha = Math.max(0, 1 - u);
        subFio(f.x, -10, f.x, f.y0 * (1 - u), 0);                       // a ponta de cima recolhe
        subFio(f.x - 10 * u, f.y0 + q, f.x + 22 * u, f.y + q, 30 * u);   // a de baixo cai
        ctx.restore();
    }
}
function subDesenha() { subDesenhaFios(); subQuedasDesenha(); for (const s of subs) if (!(s.fase === 'entra' && s.t < 0)) subDesenha1(s); }
function subDesenha1(s) {
    if (s.fase === 'morre' && s.caiu) return;   // a queda (cena.js) desenha
    ctx.save();
    if (s.fase === 'morre' || s.fase === 'foge') { ctx.globalAlpha = Math.max(0, 1 - s.t / 0.9); }
    if (s.fase === 'foge') ctx.translate(0, -s.t * 160);
    // aviso da investida do narval: linha até o navio
    if (s.jeito === 'investida' && s.fase === 'luta' && s.estado === 'espera' && s.et > 0.4) {
        ctx.save(); ctx.globalAlpha = 0.25 + 0.25 * Math.sin(clock * 14);
        ctx.strokeStyle = '#FF5A3A'; ctx.lineWidth = 6; ctx.setLineDash([14, 12]);
        ctx.beginPath(); ctx.moveTo(s.x, s.y + 40); ctx.lineTo(s.x, subChao()); ctx.stroke();
        ctx.restore();
    }
    const tremor = s.hurt > 0 ? Math.sin(s.hurt * 60) * 6 : (s.jeito === 'golpe' && s.estado === 'prepara' ? Math.sin(clock * 40) * 4 : 0);
    if (s.jeito === 'fio' && s.fase !== 'morre') subFio(s.cx, -10, s.x + tremor, s.y - s.d.alt * 0.44 * (s.esc || 1), 0);
    const En = subEntrada(s);
    if (En) subEntradaNevoa(s);
    if (En) {                                                    // chegando: o giro e o tamanho partem do meio (ou do pé) dele
        const pe = En.pe ? s.d.alt * 0.5 * (s.esc || 1) : 0;
        ctx.globalAlpha *= En.a; ctx.translate(s.x + En.dx, s.alvoY + En.dy + pe); ctx.rotate(En.giro); ctx.scale(En.ex, En.ey); ctx.translate(0, -pe);
    } else ctx.translate(s.x + tremor, s.y - (s.ar || 0));
    if (s.jeito === 'fio') ctx.rotate((s.cx - s.x) / Math.max(160, s.y + 60));
    subDesenhaCorpo(s);
    if (s.hurt > 0) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= s.hurt * 1.5; subDesenhaCorpo(s); ctx.globalCompositeOperation = 'source-over'; }
    ctx.restore();
    if (s.fase !== 'luta') return;
    // símbolo(s) e vida
    const tile = 46, ty = subSimboloY(s), tx = subSimboloX(s);
    if (s.jeito === 'sequencia') {
        for (let n = 0; n < 2; n++) {
            ctx.save(); if (n < s.idx) ctx.globalAlpha = 0.35;
            drawSymbolTile(s.seq[n], s.x + (n - 0.5) * (tile + 8), ty, tile);
            ctx.restore();
        }
        uiTxt('→', s.x, ty, 18, '#F6EBC8', '#2a1a10', FONTE_TXT, 3);
    } else if (!s.fechado) {
        ctx.save();
        if ((s.jeito === 'acende' && !s.aceso) || (s.jeito === 'bau' && s.imune > 0)) ctx.globalAlpha = 0.3;
        drawSymbolTile(s.sym, tx, ty, tile);
        ctx.restore();
    }
    const pw = 14, gap = 5, tot = s.max * pw + (s.max - 1) * gap, py = ty + tile / 2 + 12;
    for (let i = 0; i < s.max; i++) {
        ctx.fillStyle = i < s.hp ? '#D2402E' : 'rgba(40,20,10,0.55)'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 2;
        rrect(tx - tot / 2 + i * (pw + gap), py, pw, 8, 3); ctx.fill(); ctx.stroke();
    }
    // tempo que falta (barra que vai esvaziando; fica vermelha e pisca no fim)
    const u = Math.max(0, s.tempo / s.tempoMax), bw = Math.max(tot, 56), by = py + 13;
    ctx.fillStyle = 'rgba(40,20,10,0.6)'; rrect(tx - bw / 2, by, bw, 6, 3); ctx.fill();
    ctx.fillStyle = u > 0.3 ? '#F2C14E' : (Math.sin(clock * 16) > 0 ? '#FF5A3A' : '#B8301E');
    if (u > 0) { rrect(tx - bw / 2, by, bw * u, 6, 3); ctx.fill(); }
    ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 1.5; rrect(tx - bw / 2, by, bw, 6, 3); ctx.stroke();
}
function subSimboloY(s) {   // plaquinha do símbolo logo abaixo do corpo
    if (s.jeito === 'golpe') return s.y - 150;
    if (s.jeito === 'arremessa') return s.y + (s.d.alt || 110) * 0.62;
    if (s.jeito === 'desce') return s.y + 50 * (1 + 0.7 * Math.max(0, Math.min(1, s.y / subChao()))) + 30;   // o baiacu incha
    if (s.jeito === 'some' || s.jeito === 'fio') return s.y + (s.d.alt || 120) * 0.5 + 26;
    if (s.jeito === 'pula') return s.y - (s.ar || 0) + s.d.alt * 0.5 * (s.esc || 1) + 28;
    if (s.jeito === 'investida') return s.y - 10;
    if (s.jeito === 'esconde' || s.jeito === 'muda' || s.jeito === 'devora' || s.jeito === 'nevoa' || s.jeito === 'cospe' || s.jeito === 'galopa') return s.y + s.d.alt * 0.5 * (s.esc || 1) + 26;
    return s.y + 62;
}
// letreiro de chegada (atrás dos barris, junto do drawBossLetreiros)
function subLetreiros() {
    if (!subAtivo && subAviso >= 0 && !subFeito) letreiro(['Primeiro confronto!', 'Segundo confronto!', 'Terceiro confronto!'][subOnda] || 'Primeiro confronto!', subOnda > 0 ? 'Guardiões' : 'Guardião', Math.min((clock - subAviso) / 3, 0.8), 'aviso', true);
    const s = subs[0];
    if (s && s.fase === 'entra' && s.t >= 0) letreiro(s.d.nome, s.n > 1 ? 'Guardiões x' + s.n : 'Guardião', Math.min(s.t / 1.6, 0.99), 'chefe');
}

// corpo (origem no centro dele)
function subDesenhaCorpo(s) {
    const id = s.d.id;
    const segunda = (s.jeito === 'desce' && s.y > subChao() * 0.55) || (s.jeito === 'bau' && s.imune > 0) || (s.jeito === 'acende' && s.aceso)
                 || (s.jeito === 'investida' && s.estado === 'vai') || (s.jeito === 'golpe' && s.estado === 'prepara') || (s.jeito === 'pula' && s.estado === 'salta') || (s.jeito === 'esconde' && s.fechado) || (s.jeito === 'muda' && s.pisca) || (s.jeito === 'devora' && s.presa) || (s.jeito === 'nevoa' && s.desfaz) || (s.jeito === 'cospe' && s.aberta && !s.perola) || (s.jeito === 'galopa' && s.empina);
    let im = (segunda && subImg('subchefes/' + id + '-2.png')) || subImg('subchefes/' + id + '.png');
    const arte = !!im;   // arte final (senão, provisória)
    if (!im && s.d.prov) im = subImg(s.d.prov);
    if (im) {
        let h = ((segunda && arte && s.d.alt2) || s.d.alt || 120) * (s.esc || 1);
        if (s.jeito === 'golpe') h = H * 0.6 * (s.esc || 1);
        if (s.jeito === 'desce') h *= 1 + 0.6 * Math.max(0, Math.min(1, s.y / subChao()));   // baiacu incha descendo
        const w = h * im.naturalWidth / im.naturalHeight;
        if (s.jeito === 'arremessa' && id === 'macaco' && !arte) subPalmeira(h);   // a arte final já tem a palmeira
        if (s.jeito === 'pula' && !segunda) { const c = Math.max(0, Math.min(1, (s.et - SUB_PULO_ESPERA + 0.3) / 0.3)); ctx.translate(0, h / 2); ctx.scale(1 + 0.06 * c, 1 - 0.1 * c); ctx.translate(0, -h / 2); }   // abaixa antes de pular
        if (s.jeito === 'esconde') { if (segunda) ctx.scale(1, 1 + 0.05 * Math.max(0, 1 - s.et * 5)); else { const a = Math.sin(s.t * 6.5 + s.k); ctx.translate(0, a * 4); ctx.scale(1 - 0.07 * (0.5 + 0.5 * a), 1 + 0.03 * a); } }   // bate as asas
        if (s.jeito === 'nevoa') { const v = s.fase === 'luta' && s.desfaz ? s.vulto : 1; ctx.globalAlpha *= v; ctx.translate(0, Math.sin(s.t * 2.4 + s.k) * 4 - (1 - v) * 10); ctx.scale(1 + 0.12 * (1 - v), 1); }   // flutua e se desfaz
        if (s.jeito === 'cospe') { const m = s.cuspiu ? Math.sin(s.cuspiu / 0.25 * Math.PI) : 0; ctx.translate(0, Math.sin(s.t * 2.6 + s.k) * 4); ctx.rotate(s.aberta && !s.perola ? Math.sin(s.et * 34) * 0.025 : 0); ctx.scale(1 + 0.08 * m, 1 - 0.1 * m); }   // flutua, treme e dá um tranco ao cuspir
        if (s.jeito === 'devora') { const m = s.mordeu ? Math.sin(s.mordeu / 0.3 * Math.PI) : 0; ctx.translate(0, Math.sin(s.t * 3 + s.k) * 4); ctx.rotate(s.presa ? Math.sin(s.et * 30) * 0.02 : 0); ctx.scale(1 + 0.12 * m, 1 - 0.1 * m); }   // flutua, treme de boca aberta e mastiga
        if (s.jeito === 'galopa') { if (s.empina) ctx.rotate(Math.sin(s.t * 9) * 0.03); else ctx.rotate(Math.sin(s.et * 13 + s.k * 2) * 0.05); }   // galope
        if (s.jeito === 'zigue') ctx.scale(Math.cos(s.t * 2.6) >= 0 ? 1 : -1, 1);   // rêmora vira para o lado em que nada
        if (id === 'ermitao' && !arte) subErmitao(s, w, h, im);
        else vivoPinta(im, -w / 2, s.jeito === 'golpe' ? -h * 0.35 : -h / 2, w, h, (s.k || 0) * 0.37);
        if (s.jeito === 'golpe' && s.estado === 'prepara') { ctx.fillStyle = 'rgba(255,60,40,' + (0.25 + 0.2 * Math.sin(clock * 20)) + ')'; ctx.beginPath(); ctx.arc(0, -h * 0.25, 50, 0, 6.28); ctx.fill(); }
        return;
    }
    if (id === 'baiacu') subBaiacu(s);
    else if (id === 'remora') subRemora(s);
    else if (id === 'arraia') subArraia(s);
    else if (id === 'tambor') subTambor(s);
    else if (id === 'narval') subNarval(s);
}

// ----- provisórios desenhados no código -----
function subContorno(lw) { ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = lw || 4; }
function subOlho(x, y, r, bravo) {
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.28); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1a1008'; ctx.beginPath(); ctx.arc(x + r * 0.2, y + r * 0.1, r * 0.5, 0, 6.28); ctx.fill();
    if (bravo) { ctx.beginPath(); ctx.moveTo(x - r * 1.2, y - r * 1.3); ctx.lineTo(x + r * 1.1, y - r * 0.7); ctx.stroke(); }
}
function subBaiacu(s) {
    const k = 1 + 0.7 * Math.max(0, Math.min(1, s.y / subChao())), r = 38 * k;
    subContorno(4);
    ctx.fillStyle = '#E8C25A';
    for (let i = 0; i < 16; i++) {   // espinhos
        const a = i / 16 * 6.28 + s.t * 0.3;
        ctx.beginPath(); ctx.moveTo(Math.cos(a - 0.12) * r, Math.sin(a - 0.12) * r); ctx.lineTo(Math.cos(a) * (r + 12 * k), Math.sin(a) * (r + 12 * k)); ctx.lineTo(Math.cos(a + 0.12) * r, Math.sin(a + 0.12) * r); ctx.fill(); ctx.stroke();
    }
    const g = ctx.createRadialGradient(-r * 0.3, -r * 0.3, 2, 0, 0, r); g.addColorStop(0, '#FFF0A0'); g.addColorStop(1, '#D9A23A');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, 6.28); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#F6E6C0'; ctx.beginPath(); ctx.ellipse(0, r * 0.4, r * 0.7, r * 0.45, 0, 0, 6.28); ctx.fill();
    subOlho(-r * 0.35, -r * 0.2, 9 * Math.sqrt(k), true); subOlho(r * 0.35, -r * 0.2, 9 * Math.sqrt(k), true);
    ctx.beginPath(); ctx.ellipse(0, r * 0.18, 8, 5 + 2 * Math.sin(s.t * 6), 0, 0, 6.28); ctx.fillStyle = '#7a2a1a'; ctx.fill(); ctx.stroke();
}
function subRemora(s) {
    const vira = Math.cos(s.t * 2.6) >= 0 ? 1 : -1;
    ctx.scale(vira, 1); subContorno(4);
    ctx.fillStyle = '#7C8C96';
    ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(-84, -20); ctx.lineTo(-80, 0); ctx.lineTo(-84, 20); ctx.closePath(); ctx.fill(); ctx.stroke();   // rabo
    ctx.beginPath(); ctx.ellipse(0, 0, 62, 24, 0, 0, 6.28); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#B8C6CC'; ctx.beginPath(); ctx.ellipse(6, 9, 48, 11, 0, 0, 6.28); ctx.fill();
    ctx.fillStyle = '#fff'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(30 + i * 6, 6); ctx.lineTo(33 + i * 6, 15); ctx.lineTo(36 + i * 6, 6); ctx.fill(); ctx.stroke(); }   // dentuça
    subOlho(36, -8, 7, true);
}
function subArraia(s) {
    subContorno(4);
    if (s.aceso) { const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 110); g.addColorStop(0, 'rgba(140,230,255,0.6)'); g.addColorStop(1, 'rgba(140,230,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 110, 0, 6.28); ctx.fill(); }
    const bate = Math.sin(s.t * 4) * 8;
    ctx.fillStyle = s.aceso ? '#5FC6E8' : '#3A4A66';
    ctx.beginPath(); ctx.moveTo(0, -36); ctx.quadraticCurveTo(70, -20 + bate, 84, 6 + bate); ctx.quadraticCurveTo(40, 22, 0, 34); ctx.quadraticCurveTo(-40, 22, -84, 6 + bate); ctx.quadraticCurveTo(-70, -20 + bate, 0, -36); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 34); ctx.quadraticCurveTo(6, 70, -4, 96); ctx.stroke();   // rabo
    subOlho(-14, -10, 6, true); subOlho(14, -10, 6, true);
    if (s.aceso) { ctx.strokeStyle = '#E8FFFF'; ctx.lineWidth = 3; for (let i = 0; i < 3; i++) { const a = clock * 9 + i * 2.1; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 40, Math.sin(a) * 20); ctx.lineTo(Math.cos(a) * 70, Math.sin(a) * 34 + 8); ctx.stroke(); } }
}
function subTambor(s) {
    const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 90); g.addColorStop(0, 'rgba(180,140,255,0.4)'); g.addColorStop(1, 'rgba(180,140,255,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 90, 0, 6.28); ctx.fill();
    subContorno(4);
    ctx.fillStyle = '#7A3A6A'; ctx.beginPath(); ctx.ellipse(0, 24, 46, 14, 0, 0, 6.28); ctx.fill(); ctx.stroke();
    ctx.fillRect(-46, -24, 92, 48); ctx.beginPath(); ctx.moveTo(-46, -24); ctx.lineTo(-46, 24); ctx.moveTo(46, -24); ctx.lineTo(46, 24); ctx.stroke();
    ctx.strokeStyle = '#E0B341'; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i < 5; i++) { ctx.moveTo(-46 + i * 23, -20); ctx.lineTo(-34 + i * 23, 20); } ctx.stroke();
    subContorno(4); ctx.fillStyle = '#EDE2C8'; ctx.beginPath(); ctx.ellipse(0, -24, 46, 14, 0, 0, 6.28); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#2a1a10'; ctx.beginPath(); ctx.arc(-14, -24, 4, 0, 6.28); ctx.arc(14, -24, 4, 0, 6.28); ctx.fill();   // carinha de fantasma no couro
    const b = Math.sin(s.t * 6.4) * 10;   // baquetas
    ctx.strokeStyle = '#C9A6FF'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-60, -60 + b); ctx.lineTo(-20, -30); ctx.moveTo(60, -60 - b); ctx.lineTo(20, -30); ctx.stroke();
}
function subNarval(s) {
    const vai = s.estado === 'vai';
    ctx.rotate(Math.PI / 2);   // de cabeça para baixo, apontando o chifre para o navio
    subContorno(4);
    ctx.fillStyle = '#9FB6C8';
    ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(-86, -22); ctx.lineTo(-80, 0); ctx.lineTo(-86, 22); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, 64, 30, 0, 0, 6.28); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#E6EEF2'; ctx.beginPath(); ctx.ellipse(8, 12, 46, 12, 0, 0, 6.28); ctx.fill();
    ctx.fillStyle = '#F4ECD0'; ctx.beginPath(); ctx.moveTo(60, -6); ctx.lineTo(130 + (vai ? 10 : 0), 0); ctx.lineTo(60, 6); ctx.closePath(); ctx.fill(); ctx.stroke();   // chifre
    subOlho(40, -8, 7, true);
}
function subPalmeira(h) {
    ctx.save(); subContorno(4);
    ctx.strokeStyle = '#6a4220'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(-90, h * 0.9); ctx.quadraticCurveTo(-60, -h * 0.2, -10, -h * 0.55); ctx.stroke();
    ctx.fillStyle = '#3E8A3A'; ctx.strokeStyle = '#1e3a1a'; ctx.lineWidth = 3;
    for (let i = 0; i < 5; i++) { const a = -2.6 + i * 0.6; ctx.beginPath(); ctx.ellipse(-10 + Math.cos(a) * 40, -h * 0.55 + Math.sin(a) * 18, 44, 10, a, 0, 6.28); ctx.fill(); ctx.stroke(); }
    ctx.restore();
}
function subErmitao(s, w, h, im) {   // baú do jogo como concha, com olhos e patas
    subContorno(4); ctx.fillStyle = '#D2603A';
    for (const lado of [-1, 1]) for (let i = 0; i < 2; i++) {
        const a = Math.sin(s.t * 8 + i * 2) * 6;
        ctx.beginPath(); ctx.moveTo(lado * w * 0.3, h * 0.2); ctx.lineTo(lado * (w * 0.55 + i * 10), h * 0.42 + a); ctx.stroke();
    }
    if (s.imune <= 0) {   // aberto: olhos de fora
        for (const lado of [-1, 1]) { ctx.beginPath(); ctx.moveTo(lado * 12, -h * 0.3); ctx.lineTo(lado * 16, -h * 0.62); ctx.stroke(); subOlho(lado * 16, -h * 0.66, 8, true); }
    }
    ctx.drawImage(im, -w / 2, -h / 2, w, h);
}

// ============================================================
// TRADUÇÕES
// ============================================================
const SUB_TR = {
    en: { 'Segundo confronto!': 'Second clash!', 'Terceiro confronto!': 'Third clash!', 'Guardiões': 'Guardians', 'Guardiões x2': 'Guardians x2', 'Guardiões x3': 'Guardians x3', 'Tempo!': 'Time\'s up!', 'Primeiro confronto!': 'First clash!', 'Guardião': 'Guardian', 'Confronto principal!': 'Main clash!', 'Lenda do Oceano': 'Legend of the Ocean', 'Subchefe': 'Mini-boss', 'Subchefe à vista!': 'Mini-boss ahead!', 'Apagada!': 'Dark!', 'Bloqueado!': 'Blocked!', 'Desafinou!': 'Off-beat!',
          'Ave de Bronze': 'Bronze Bird', 'Sapo do Pântano': 'Swamp Toad', 'Morcego dos Portões': 'Bat of the Gates', 'Livro Devorador': 'Devouring Tome', 'Guerreiro Afogado': 'Drowned Warrior', 'Cavalo das Marés': 'Horse of the Tides', 'Golpe duplo!': 'Double hit!', 'Concha das Pérolas': 'Pearl Scallop', 'Nuvem da Tempestade': 'Storm Cloud', 'Baiacu Inflado': 'Puffed Pufferfish', 'Contramestre Caveira': 'Skull Bosun', 'Macaco dos Cocos': 'Coconut Monkey', 'Rêmora Dentuça': 'Bucktooth Remora', 'Ermitão do Baú': 'Chest Hermit',
          'Aranha do Labirinto': 'Labyrinth Spider', 'Arraia Elétrica': 'Electric Ray', 'Tambor Fantasma': 'Ghost Drum', 'Narval': 'Narwhal', 'Espantalho de Palha': 'Straw Scarecrow', 'Tentáculo Guardião': 'Guardian Tentacle', 'Serpente de Pedra': 'Stone Serpent' },
    es: { 'Segundo confronto!': '¡Segundo enfrentamiento!', 'Terceiro confronto!': '¡Tercer enfrentamiento!', 'Guardiões': 'Guardianes', 'Guardiões x2': 'Guardianes x2', 'Guardiões x3': 'Guardianes x3', 'Tempo!': '¡Tiempo!', 'Primeiro confronto!': '¡Primer enfrentamiento!', 'Guardião': 'Guardián', 'Confronto principal!': '¡Enfrentamiento principal!', 'Lenda do Oceano': 'Leyenda del Océano', 'Subchefe': 'Subjefe', 'Subchefe à vista!': '¡Subjefe a la vista!', 'Apagada!': '¡Apagada!', 'Bloqueado!': '¡Bloqueado!', 'Desafinou!': '¡Desafinó!',
          'Ave de Bronze': 'Ave de Bronce', 'Sapo do Pântano': 'Sapo del Pantano', 'Morcego dos Portões': 'Murciélago de las Puertas', 'Livro Devorador': 'Libro Devorador', 'Guerreiro Afogado': 'Guerrero Ahogado', 'Cavalo das Marés': 'Caballo de las Mareas', 'Golpe duplo!': '¡Golpe doble!', 'Concha das Pérolas': 'Concha de las Perlas', 'Nuvem da Tempestade': 'Nube de la Tormenta', 'Baiacu Inflado': 'Pez Globo Inflado', 'Contramestre Caveira': 'Contramaestre Calavera', 'Macaco dos Cocos': 'Mono de los Cocos', 'Rêmora Dentuça': 'Rémora Dientona', 'Ermitão do Baú': 'Ermitaño del Cofre',
          'Aranha do Labirinto': 'Araña del Laberinto', 'Arraia Elétrica': 'Raya Eléctrica', 'Tambor Fantasma': 'Tambor Fantasma', 'Narval': 'Narval', 'Espantalho de Palha': 'Espantapájaros de Paja', 'Tentáculo Guardião': 'Tentáculo Guardián', 'Serpente de Pedra': 'Serpiente de Piedra' },
    it: { 'Segundo confronto!': 'Secondo scontro!', 'Terceiro confronto!': 'Terzo scontro!', 'Guardiões': 'Guardiani', 'Guardiões x2': 'Guardiani x2', 'Guardiões x3': 'Guardiani x3', 'Tempo!': 'Tempo!', 'Primeiro confronto!': 'Primo scontro!', 'Guardião': 'Guardiano', 'Confronto principal!': 'Scontro principale!', 'Lenda do Oceano': 'Leggenda dell\'Oceano', 'Subchefe': 'Sottocapo', 'Subchefe à vista!': 'Sottocapo in vista!', 'Apagada!': 'Spenta!', 'Bloqueado!': 'Bloccato!', 'Desafinou!': 'Stonato!',
          'Ave de Bronze': 'Uccello di Bronzo', 'Sapo do Pântano': 'Rospo della Palude', 'Morcego dos Portões': 'Pipistrello dei Cancelli', 'Livro Devorador': 'Libro Divoratore', 'Guerreiro Afogado': 'Guerriero Annegato', 'Cavalo das Marés': 'Cavallo delle Maree', 'Golpe duplo!': 'Colpo doppio!', 'Concha das Pérolas': 'Conchiglia delle Perle', 'Nuvem da Tempestade': 'Nube della Tempesta', 'Baiacu Inflado': 'Pesce Palla Gonfio', 'Contramestre Caveira': 'Nostromo Teschio', 'Macaco dos Cocos': 'Scimmia dei Cocchi', 'Rêmora Dentuça': 'Remora Dentona', 'Ermitão do Baú': 'Paguro del Forziere',
          'Arraia Elétrica': 'Razza Elettrica', 'Tambor Fantasma': 'Tamburo Fantasma', 'Narval': 'Narvalo', 'Espantalho de Palha': 'Spaventapasseri di Paglia', 'Tentáculo Guardião': 'Tentacolo Guardiano' },
    fr: { 'Segundo confronto!': 'Deuxième affrontement !', 'Terceiro confronto!': 'Troisième affrontement !', 'Guardiões': 'Gardiens', 'Guardiões x2': 'Gardiens x2', 'Guardiões x3': 'Gardiens x3', 'Tempo!': 'Temps écoulé !', 'Primeiro confronto!': 'Premier affrontement !', 'Guardião': 'Gardien', 'Confronto principal!': 'Affrontement principal !', 'Lenda do Oceano': 'Légende de l\'Océan', 'Subchefe': 'Sous-boss', 'Subchefe à vista!': 'Sous-boss en vue !', 'Apagada!': 'Éteinte !', 'Bloqueado!': 'Bloqué !', 'Desafinou!': 'Fausse note !',
          'Ave de Bronze': 'Oiseau de Bronze', 'Sapo do Pântano': 'Crapaud du Marais', 'Morcego dos Portões': 'Chauve-souris des Portes', 'Livro Devorador': 'Livre Dévoreur', 'Guerreiro Afogado': 'Guerrier Noyé', 'Cavalo das Marés': 'Cheval des Marées', 'Golpe duplo!': 'Coup double !', 'Concha das Pérolas': 'Coquille aux Perles', 'Nuvem da Tempestade': 'Nuage d\'Orage', 'Baiacu Inflado': 'Poisson-Globe Gonflé', 'Contramestre Caveira': 'Maître d\'Équipage Crâne', 'Macaco dos Cocos': 'Singe aux Noix de Coco', 'Rêmora Dentuça': 'Rémora Dentue', 'Ermitão do Baú': 'Bernard du Coffre',
          'Arraia Elétrica': 'Raie Électrique', 'Tambor Fantasma': 'Tambour Fantôme', 'Narval': 'Narval', 'Espantalho de Palha': 'Épouvantail de Paille', 'Tentáculo Guardião': 'Tentacule Gardien' },
    ja: { 'Segundo confronto!': '2回目の対決！', 'Terceiro confronto!': '3回目の対決！', 'Guardiões': 'ガーディアンたち', 'Guardiões x2': 'ガーディアン x2', 'Guardiões x3': 'ガーディアン x3', 'Tempo!': '時間切れ！', 'Primeiro confronto!': '最初の対決！', 'Guardião': '番人', 'Confronto principal!': '決戦！', 'Lenda do Oceano': '海の伝説', 'Subchefe': '中ボス', 'Subchefe à vista!': '中ボスあらわる！', 'Apagada!': '光ってない！', 'Bloqueado!': 'ふせいだ！', 'Desafinou!': 'リズムがずれた！',
          'Ave de Bronze': '青銅の鳥', 'Sapo do Pântano': '沼のヒキガエル', 'Morcego dos Portões': '門のコウモリ', 'Livro Devorador': '貪り食う書', 'Guerreiro Afogado': '溺れた戦士', 'Cavalo das Marés': '潮の馬', 'Golpe duplo!': 'ダブルヒット！', 'Concha das Pérolas': '真珠の貝', 'Nuvem da Tempestade': '嵐の雲', 'Baiacu Inflado': 'ふくれフグ', 'Contramestre Caveira': 'ドクロ甲板長', 'Macaco dos Cocos': 'ヤシの実ザル', 'Rêmora Dentuça': '出っ歯コバンザメ', 'Ermitão do Baú': '宝箱ヤドカリ',
          'Arraia Elétrica': 'デンキエイ', 'Tambor Fantasma': 'おばけ太鼓', 'Narval': 'イッカク', 'Espantalho de Palha': 'わらのかかし', 'Tentáculo Guardião': '番人の触手' }
};
for (const l in SUB_TR) if (typeof TRADUCOES !== 'undefined' && TRADUCOES[l]) Object.assign(TRADUCOES[l], SUB_TR[l]);
