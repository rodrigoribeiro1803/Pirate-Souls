// ============================================================
// MODOS DE JOGO: tela de escolha (História / Infinito / Difícil) + mapa das ilhas do modo história
// (carrega depois do taverna.js e antes dos chefes; o game.js chama as funções daqui)
//
// - "Jogar" no mapa do tesouro abre a escolha de modo ('modos'). Modo História abre a carta náutica ('ilhas'),
//   que rola para cima e para baixo.
// - As ilhas destravam em linha reta: vencer o chefe de uma ilha abre a próxima.
// - Na ilha: barris até 'barris' de ouro, depois vem o chefe dela. Venceu = ilha conquistada.
//   Perdeu as vidas (ou o Caranguejo fugiu) = tenta de novo.
// - Modo Infinito = o jogo de sempre, mas só sorteia os chefes já vencidos na história.
// - Modo Difícil = o infinito bem mais rápido (DIFICIL_*), com recorde próprio ('pirateBestDificil').
//   Os dois abrem depois da 1ª ilha conquistada.
// - Teste: index.html?ilhas destrava todas as ilhas e os modos Infinito e Difícil (?boss=... também).
//
// Artes (opcionais; sem elas o código desenha provisórias):
//   assets/images/ilhas/ilhas-fundo.jpg   → papel da carta (756 de largura, emenda em cima e embaixo)
//   assets/images/ilhas/ilha-<chefe>.png  → ilha de cada chefe (ex.: ilha-sereia.png)
//   assets/images/modos/modo-<id>.jpg     → ilustração de cada modo no livro da escolha de modo
// ============================================================

// ---------- Ilhas (na ordem da trilha, de baixo para cima) ----------
// chefe  = id do chefe (o mesmo do ?boss=)
// barris = quanto ouro (estouros) até o chefe aparecer
// dific  = pontos de dificuldade de presente: os barris já começam mais rápidos (0 = começo normal do jogo)
// x      = (opcional) posição na largura do mapa (0 a 756); sem ele a trilha faz zigue-zague sozinha
// CHEFE NOVO: é só acrescentar uma linha no fim. O mapa cresce para cima sozinho.
const ILHAS = [
    // dific subiu em 2026-12-15 (ele achou fácil): antes 0, 20, 40, 60, 80, 100, 130, 160, 190, 220
    { chefe: 'sereia',     barris: 25, dific: 30 },
    { chefe: 'fantasma',   barris: 30, dific: 70 },
    { chefe: 'tartaruga',  barris: 30, dific: 110 },
    { chefe: 'tubarao',    barris: 35, dific: 150 },
    { chefe: 'caranguejo', barris: 35, dific: 190 },
    { chefe: 'enguia',     barris: 40, dific: 240 },
    { chefe: 'musico',     barris: 45, dific: 290 },
    { chefe: 'baleia',     barris: 50, dific: 340 },
    { chefe: 'bruxa',      barris: 55, dific: 400 },
    { chefe: 'kraken',     barris: 60, dific: 470 }
];

// ---------- Medidas do mapa (pixels do mapa, 756 de largura) ----------
const ILHAS_MW = 756;          // largura do mapa
const ILHAS_PASSO = 300;       // distância na altura entre uma ilha e a próxima
const ILHAS_TOPO = 580;        // espaço acima da última ilha (névoa do "em breve")
const ILHAS_BASE = 300;        // espaço abaixo da 1ª ilha
const ILHAS_LARG = 300;        // largura de cada ilha
const ILHAS_ZIGUE = [378, 215, 535, 245, 510, 225, 540, 260, 500, 230];   // x de cada ilha quando ela não tem 'x'
const ILHAS_FAIXA = { y: 330, h: 680 };   // faixa do mapa-fundo.jpg repetida enquanto não há ilhas-fundo.jpg

// ---------- Modo Difícil ----------
const DIFICIL_PONTOS = 150;    // já começa como se tivesse 150 pontos
const DIFICIL_VEL = 1.35;      // barris 35% mais rápidos (vale também para o teto de velocidade)
const DIFICIL_INTERVALO = 0.7; // e nascendo 30% mais seguido

// ---------- Estado ----------
let modoJogo = 'infinito';     // 'historia' (uma ilha), 'infinito' ou 'dificil'
let bestDificil = (() => { try { return Number(localStorage.getItem('pirateBestDificil')) || 0; } catch (e) { return 0; } })();
let bestDificilInicio = bestDificil;
let ilhaAtual = 0;             // índice da ilha sendo jogada
let ilhaResultado = null;      // fim da partida na ilha: 'vitoria' | 'fugiu' | null
let ilhasScroll = 0, ilhasVel = 0, ilhasUltimoT = null;
let ilhasToque = null;         // dedo na tela: { y0, x0, s0, ultY, ultT, moveu }
let ilhasNova = -1, ilhasNovaT = 0;   // ilha que acabou de destravar (animação)
const ILHAS_TESTE = /[?&](ilhas|boss)/.test(location.search);

// ---------- Imagens ----------
const ilhasImgs = {};
function ilhasLoad(nome) { const im = new Image(); im.src = 'assets/images/ilhas/' + nome; return im; }
ilhasImgs.fundo = ilhasLoad('ilhas-fundo.jpg');
for (const il of ILHAS) ilhasImgs[il.chefe] = ilhasLoad('ilha-' + il.chefe + '.png');
const ilhaProvisoria = new Image(); ilhaProvisoria.src = 'assets/images/menu/ilha-jogar.png';   // enquanto a ilha do chefe não chega
const ilhasOk = im => im && im.complete && im.naturalWidth > 0;

// ---------- Progresso (salvo no aparelho) ----------
function ilhasVencidas() {
    try { const v = JSON.parse(localStorage.getItem('pirateIlhas') || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; }
}
function ilhaVencida(i) { return ilhasVencidas().includes(ILHAS[i].chefe); }
function ilhaAberta(i) {   // destravada: todas as de antes foram vencidas
    if (ILHAS_TESTE) return true;
    for (let j = 0; j < i; j++) if (!ilhaVencida(j)) return false;
    return true;
}
function ilhaDaVez() {     // primeira ilha aberta e ainda não vencida (ou a última, se venceu todas)
    for (let i = 0; i < ILHAS.length; i++) if (!ilhaVencida(i)) return i;
    return ILHAS.length - 1;
}
function infinitoAberto() { return ILHAS_TESTE || ilhasVencidas().length > 0; }
// chefes que podem aparecer nos modos Infinito e Difícil
function chefesDoInfinito() {
    const v = ilhasVencidas();
    return CHEFES_TODOS.filter(k => v.includes(k));
}
// dificuldade de presente da ilha (game.js soma aos pontos na hora de acelerar os barris)
function ilhaDific() { return modoJogo === 'historia' ? (ILHAS[ilhaAtual].dific || 0) : modoJogo === 'dificil' ? DIFICIL_PONTOS : 0; }
function modoVelMult() { return modoJogo === 'dificil' ? DIFICIL_VEL : 1; }
function modoIntMult() { return modoJogo === 'dificil' ? DIFICIL_INTERVALO : 1; }
// recorde: o do Infinito fica no 'pirateBestPts' (game.js); o do Difícil é separado
function modoGuardaRecorde() {
    if (modoJogo === 'infinito' && score > best) { best = score; save('pirateBestPts', best); }
    if (modoJogo === 'dificil' && score > bestDificil) { bestDificil = score; save('pirateBestDificil', bestDificil); }
}
function modoRecorde() { return modoJogo === 'dificil' ? bestDificil : best; }
function modoRecordeInicio() { return modoJogo === 'dificil' ? bestDificilInicio : bestInicio; }
function ilhaBarris() { return ILHAS[ilhaAtual].barris; }

// ---------- Barra de progresso da ilha (modo história) ----------
// Mostra quanto falta para o Guardião (no meio) e para a Lenda do Oceano (no fim).
// Some enquanto o Guardião ou o chefe estão em cena (eles têm a barra de vida deles).
let ilhaProgVis = 0, ilhaProgShown = 0, ilhaProgUlt = null;
function ilhaProgresso() {   // 0..1: 4 trechos de barris (antes de cada um dos 3 confrontos com Guardiões e antes do chefe)
    const temSub = typeof subAt !== 'undefined' && subAt !== Infinity;
    if (!temSub) return Math.min(1, gold / Math.max(1, nextBossAt));
    const feitos = subFeito ? SUB_ONDAS.length : subOnda, n = SUB_ONDAS.length + 1;
    if (subAtivo) return feitos / n;
    const fim = subFeito ? nextBossAt : subAt;
    return (feitos + Math.max(0, Math.min(1, (gold - subSegIni) / Math.max(1, fim - subSegIni)))) / n;
}
function ilhaProgressoDesenha() {
    const dt = ilhaProgUlt === null ? 0 : Math.min(0.05, Math.max(0, clock - ilhaProgUlt)); ilhaProgUlt = clock;
    if (modoJogo !== 'historia' || !ILHAS[ilhaAtual]) return;
    const some = over || boss || bossPending || subAtivo || (subAviso >= 0 && !subFeito);
    ilhaProgVis = Math.max(0, Math.min(1, ilhaProgVis + (some ? -dt * 4 : dt * 3)));
    const alvo = ilhaProgresso();
    ilhaProgShown += (alvo - ilhaProgShown) * Math.min(1, dt * 6);
    if (ilhaProgShown > alvo) ilhaProgShown = alvo;   // reinício da partida: volta na hora
    if (ilhaProgVis <= 0) return;
    const temSub = subAt !== Infinity;
    const bw = Math.min(W * 0.45, 180), bh = 12, bx = W / 2 - bw / 2 - 44, by = 32 - (1 - ilhaProgVis) * 50;
    ctx.save();
    ctx.globalAlpha = ilhaProgVis;
    ctx.fillStyle = 'rgba(42,26,16,0.85)'; rrect(bx - 3, by - 3, bw + 6, bh + 6, 8); ctx.fill();
    ctx.fillStyle = '#1d1410'; rrect(bx, by, bw, bh, 6); ctx.fill();
    ctx.save(); rrect(bx, by, bw, bh, 6); ctx.clip();
    const g = ctx.createLinearGradient(0, by, 0, by + bh);
    g.addColorStop(0, '#FFE08A'); g.addColorStop(1, '#D99A1E');
    ctx.fillStyle = g; ctx.fillRect(bx, by, bw * ilhaProgShown, bh);
    ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(bx, by + 2, bw * ilhaProgShown, 3);
    ctx.restore();
    ctx.strokeStyle = '#F6EBC8'; ctx.lineWidth = 2; rrect(bx, by, bw, bh, 6); ctx.stroke();
    // marcos dos 3 confrontos com Guardiões: escudinhos (dourados depois de vencidos)
    if (temSub) { const n = SUB_ONDAS.length, feitos = subFeito ? n : subOnda; for (let i = 0; i < n; i++) ilhaProgEscudo(bx + bw * (i + 1) / (n + 1), by + bh / 2, 10, i < feitos); }
    // fim: retrato da Lenda do Oceano da ilha
    const c = typeof CONQ_CHEFES !== 'undefined' && CONQ_CHEFES.find(x => x.id === ILHAS[ilhaAtual].chefe);
    const ex = bx + bw + 4, ey = by + bh / 2;
    if (c && typeof conqDesenhaChefe === 'function') conqDesenhaChefe(ex, ey, 42, c, true);
    else { ctx.fillStyle = '#7a1c14'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(ex, ey, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
    ctx.restore();
}
function ilhaProgEscudo(x, y, r, feito) {
    ctx.save(); ctx.translate(x, y);
    ctx.beginPath();
    ctx.moveTo(0, -r); ctx.lineTo(r * 0.85, -r * 0.6); ctx.lineTo(r * 0.75, r * 0.25);
    ctx.quadraticCurveTo(r * 0.5, r * 0.75, 0, r * 1.05); ctx.quadraticCurveTo(-r * 0.5, r * 0.75, -r * 0.75, r * 0.25);
    ctx.lineTo(-r * 0.85, -r * 0.6); ctx.closePath();
    ctx.fillStyle = feito ? '#F2C14E' : '#8a8f99'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 2.5; ctx.lineJoin = 'round';
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = feito ? '#7a4a10' : '#4a4e58'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, -r * 0.65); ctx.lineTo(0, r * 0.7); ctx.moveTo(-r * 0.5, -r * 0.1); ctx.lineTo(r * 0.5, -r * 0.1); ctx.stroke();
    ctx.restore();
}

// ---------- Fim da luta na ilha (chamado pelo chefes.js quando o chefe sai de cena) ----------
// devolve true se a partida acabou aqui (modo história)
function ilhaFimChefe(b) {
    if (modoJogo !== 'historia') return false;
    over = true; overEm = clock;
    shownGold = gold; shownScore = score;
    if (b.fugiu) {                                   // o Caranguejo fugiu com o tesouro: tenta de novo
        ilhaResultado = 'fugiu';
        setTimeout(() => sfx('fimDeJogo'), 300);
        return true;
    }
    ilhaResultado = 'vitoria';
    ilhaGuardaEstrelas(Math.max(1, Math.min(3, lives)));
    const v = ilhasVencidas();
    if (!v.includes(ILHAS[ilhaAtual].chefe)) {
        v.push(ILHAS[ilhaAtual].chefe);
        try { localStorage.setItem('pirateIlhas', JSON.stringify(v)); } catch (e) { }
        if (ilhaAtual + 1 < ILHAS.length) { ilhasNova = ilhaAtual + 1; ilhasNovaT = 0; }   // a próxima destrava com festa no mapa
        else { ilhasNova = -1; histFinalPendente = true; }   // venceu a última: o livro do final abre no mapa (historia.js)
    }
    return true;
}
// ---------- Estrelas da ilha (2026-12-15) ----------
// vidas no fim da ilha: 3 = 3 estrelas, 2 = 2, 1 = 1 (com o Rum de Vida, 4 vidas ainda dá 3). Guarda a melhor de cada ilha.
let ilhaEstrelasGanhas = 0, ilhaEstrelasMelhorou = false;
function ilhasEstrelas() {
    try { const o = JSON.parse(localStorage.getItem('pirateEstrelas') || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; }
}
function ilhaEstrelas(i) { return ilhasEstrelas()[ILHAS[i].chefe] || 0; }
function ilhasEstrelasTotal() { const o = ilhasEstrelas(); return ILHAS.reduce((s, il) => s + (o[il.chefe] || 0), 0); }
function ilhaGuardaEstrelas(n) {
    const o = ilhasEstrelas(), id = ILHAS[ilhaAtual].chefe, antes = o[id] || 0;
    ilhaEstrelasGanhas = n; ilhaEstrelasMelhorou = antes > 0 && n > antes;
    if (n > antes) { o[id] = n; try { localStorage.setItem('pirateEstrelas', JSON.stringify(o)); } catch (e) { } }
    for (let k = 0; k < n; k++) setTimeout(() => { sfx('estrela'); vibra(20); }, (ESTRELA_ESPERA + k * ESTRELA_PASSO) * 1000);
    setTimeout(() => sfx('almaLibertada'), (ESTRELA_ESPERA + n * ESTRELA_PASSO + 0.25) * 1000);   // tripulante livre (medalhão colorido)
}
const ESTRELA_ESPERA = 0.7, ESTRELA_PASSO = 0.35;   // no cartão de vitória: 1ª estrela aparece em 0,7 s, depois uma a cada 0,35 s
// estrela de 5 pontas: cheia = dourada, vazia = buraco escuro
function estrelaDesenha(x, y, r, cheia) {
    ctx.save();
    ctx.beginPath();
    for (let k = 0; k < 10; k++) {
        const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * 0.45 : r;
        ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    ctx.closePath();
    ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(2, r * 0.22); ctx.strokeStyle = '#2a1a10';
    if (cheia) {
        const g = ctx.createLinearGradient(0, y - r, 0, y + r);
        g.addColorStop(0, '#FFE98A'); g.addColorStop(1, '#E0A21E');
        ctx.fillStyle = g;
    } else ctx.fillStyle = 'rgba(60,40,25,0.55)';
    ctx.stroke(); ctx.fill();
    if (cheia) { ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.ellipse(x - r * 0.15, y - r * 0.3, r * 0.18, r * 0.1, -0.5, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
}
function estrelasFila(x, y, r, n, pop) {   // 3 estrelas lado a lado; pop(k) devolve a escala da k-ésima (animação)
    for (let k = 0; k < 3; k++) {
        const sx = x + (k - 1) * r * 2.3, sy = y + (k === 1 ? -r * 0.25 : 0);
        estrelaDesenha(sx, sy, r, false);
        if (k < n) {
            const e = pop ? pop(k) : 1;
            if (e > 0) { ctx.save(); ctx.translate(sx, sy); ctx.scale(e, e); estrelaDesenha(0, 0, r, true); ctx.restore(); }
        }
    }
}

function ilhaTemProxima() { return modoJogo === 'historia' && ilhaAtual + 1 < ILHAS.length; }

// começar uma partida (modo, ilha) — chamado na hora da troca de tela
function ilhaComeca(modo, i) {
    modoJogo = modo;
    if (modo === 'historia') ilhaAtual = i;
    ilhaResultado = null;
    if (modo === 'historia' && i === ilhasNova) ilhasNova = -1;
    bestDificilInicio = bestDificil;
    modosPag = Math.max(0, MODOS.findIndex(m => m.id === modo));   // ao voltar, o livro abre na página do modo jogado
    if (typeof cargaPrioriza === 'function') cargaPrioriza(modo === 'historia' ? [ILHAS[i].chefe] : null);   // imagens do chefe passam na frente (carregando.js)
    restart();
}

// ---------- Geometria ----------
function ilhasK() { return Math.min(W / ILHAS_MW, H / 900); }
function ilhasAltura() { return ILHAS_TOPO + (ILHAS.length - 1) * ILHAS_PASSO + ILHAS_BASE; }
function ilhaMapaPos(i) {
    const il = ILHAS[i];
    return { x: il.x !== undefined ? il.x : ILHAS_ZIGUE[i % ILHAS_ZIGUE.length], y: ilhasAltura() - ILHAS_BASE - i * ILHAS_PASSO };
}
function ilhasScrollLim() {
    const vis = H / ilhasK(), sobra = ilhasAltura() - vis;
    return sobra > 0 ? [0, sobra] : [sobra / 2, sobra / 2];   // mapa menor que a tela: fica centralizado
}
function ilhasTx(mx, my) {
    const k = ilhasK();
    return { x: (W - ILHAS_MW * k) / 2 + mx * k, y: (my - ilhasScroll) * k, k: k };
}
function ilhaImg(i) { const im = ilhasImgs[ILHAS[i].chefe]; return ilhasOk(im) ? im : ilhaProvisoria; }
function ilhaTela(i) {   // posição e tamanho na tela
    const p = ilhaMapaPos(i), c = ilhasTx(p.x, p.y), im = ilhaImg(i);
    const ar = ilhasOk(im) ? im.naturalHeight / im.naturalWidth : 1.2;
    const w = ILHAS_LARG * c.k;
    return { x: c.x, y: c.y, w: w, h: w * ar, k: c.k };
}
function focoIlhaHist(i) { return () => { const r = ilhaTela(i); return { x: r.x, y: r.y, r: r.w * 0.5 }; }; }
function ilhasBotaoVolta() { return { x: 38, y: 42, r: 24 }; }

// abre o mapa das ilhas centrado na ilha da vez (ou na que acabou de destravar)
function ilhasAbre() {
    const alvo = ilhasNova >= 0 ? ilhasNova : (modoJogo === 'historia' ? ilhaAtual : ilhaDaVez());
    const L = ilhasScrollLim(), p = ilhaMapaPos(alvo);
    ilhasScroll = Math.max(L[0], Math.min(L[1], p.y - (H / ilhasK()) * 0.5));
    ilhasVel = 0; ilhasToque = null; ilhasNovaT = 0;
}
// para onde a bolinha abre ao voltar de uma partida
function focoVoltaIlhas() {
    return () => {
        if (modoJogo !== 'historia') return modosFocoVolta();
        return focoIlhaHist(ilhasNova >= 0 ? ilhasNova : ilhaAtual)();
    };
}

// ---------- Toques (o game.js repassa os eventos quando state === 'ilhas') ----------
function ilhasAperta(x, y) { ilhasToque = { x0: x, y0: y, s0: ilhasScroll, ultY: y, ultT: performance.now(), moveu: false }; ilhasVel = 0; }
function ilhasArrasta(x, y) {
    const T = ilhasToque; if (!T) return;
    if (histPerg) { T.moveu = Math.abs(y - T.y0) > 10 || T.moveu; return; }
    if (Math.abs(y - T.y0) > 10) T.moveu = true;
    const k = ilhasK(), L = ilhasScrollLim();
    let s = T.s0 - (y - T.y0) / k;
    if (s < L[0]) s = L[0] - (L[0] - s) * 0.35; else if (s > L[1]) s = L[1] + (s - L[1]) * 0.35;   // estica um pouco na ponta
    ilhasScroll = s;
    const agora = performance.now(), dtm = Math.max(1, agora - T.ultT);
    ilhasVel = -((y - T.ultY) / k) / (dtm / 1000) * 0.9;
    T.ultY = y; T.ultT = agora;
}
function ilhasSolta(x, y) {
    const T = ilhasToque; ilhasToque = null;
    if (!T) return;
    if (performance.now() - T.ultT > 90) ilhasVel = 0;   // parou o dedo antes de soltar
    if (!T.moveu) { ilhasVel = 0; ilhasTap(x, y); }
}
function ilhasRoda(dy) { ilhasScroll += dy / ilhasK(); ilhasVel = 0; const L = ilhasScrollLim(); ilhasScroll = Math.max(L[0], Math.min(L[1], ilhasScroll)); }
window.addEventListener('wheel', e => { if (typeof state !== 'undefined' && state === 'ilhas' && !transOcupada() && !histPerg) ilhasRoda(e.deltaY); }, { passive: true });

function ilhasTap(x, y) {
    if (histPerg) { histPergTap(x, y); return; }   // pergaminho da ilha aberto (historia.js)
    const LB = histBotaoLivro();
    if (Math.hypot(x - LB.x, y - LB.y) < LB.r + 12) { histRelerAbertura(); sfx('toque'); return; }   // reler a abertura
    const V = ilhasBotaoVolta();
    if (Math.hypot(x - V.x, y - V.y) < V.r + 12) {
        trocaTela('modos', 'fade'); sfx('toque'); return;   // volta para a escolha de modo
    }
    for (let i = ILHAS.length - 1; i >= 0; i--) {
        const r = ilhaTela(i);
        if (x > r.x - r.w / 2 && x < r.x + r.w / 2 && y > r.y - r.h / 2 && y < r.y + r.h / 2 + 40 * r.k) {
            if (!ilhaAberta(i)) { sfx('erro'); ilhasTrancadaT = clock; ilhasTrancadaI = i; return; }
            histAbreIlha(i); sfx('toque'); return;   // pergaminho com a história da ilha e o "Zarpar!" (historia.js)
        }
    }
}
let ilhasAvisoT = -9, ilhasTrancadaT = -9, ilhasTrancadaI = -1;

// ---------- Desenho ----------
function ilhasDesenha() {
    const dt = ilhasUltimoT === null ? 0 : Math.min(0.1, Math.max(0, clock - ilhasUltimoT));
    ilhasUltimoT = clock;
    // rolagem com embalo e mola nas pontas
    if (!ilhasToque) {
        const L = ilhasScrollLim();
        ilhasScroll += ilhasVel * dt;
        ilhasVel *= Math.pow(0.04, dt);
        if (Math.abs(ilhasVel) < 5) ilhasVel = 0;
        if (ilhasScroll < L[0]) { ilhasScroll += (L[0] - ilhasScroll) * Math.min(1, dt * 10); ilhasVel = 0; }
        if (ilhasScroll > L[1]) { ilhasScroll += (L[1] - ilhasScroll) * Math.min(1, dt * 10); ilhasVel = 0; }
    }
    if (ilhasNova > 0 && ilhasNovaT === 0 && dt > 0) { sfx('maldicaoSome'); setTimeout(() => sfx('ilhaDestrava'), 350); }   // voltou de uma vitória: cor voltando + barquinho navegando
    if (ilhasNova >= 0) ilhasNovaT += dt;

    ilhasFundo();
    ilhasTrilha();
    ilhasEmBreve();
    ilhasFaixaCapitulo();
    ilhasMaldicao();   // mar sombrio que ganha cor a cada alma resgatada
    for (let i = 0; i < ILHAS.length; i++) ilhasDesenhaIlha(i);
    ilhasBarquinho();
    ilhasCabecalho();
    histPergDesenha(dt);   // pergaminho da ilha (historia.js)
    histNoMapa();
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

function ilhasFundo() {
    ctx.fillStyle = '#1c120b'; ctx.fillRect(0, 0, W, H);
    const k = ilhasK(), x0 = (W - ILHAS_MW * k) / 2;
    const arte = ilhasOk(ilhasImgs.fundo);
    const im = arte ? ilhasImgs.fundo : mapaImgs.fundo;
    if (ilhasOk(im)) {
        const sy = arte ? 0 : ILHAS_FAIXA.y, sh = arte ? im.naturalHeight * ILHAS_MW / im.naturalWidth : ILHAS_FAIXA.h;
        const shSrc = arte ? im.naturalHeight : ILHAS_FAIXA.h;
        const primeiro = Math.floor(ilhasScroll / sh) - 1, ultimo = Math.floor((ilhasScroll + H / k) / sh) + 1;
        for (let n = primeiro; n <= ultimo; n++) {
            const y = (n * sh - ilhasScroll) * k;
            ctx.save();
            if (!arte && (n & 1)) {   // a faixa provisória vira de ponta-cabeça uma sim, outra não (assim não aparece emenda)
                ctx.translate(0, y + sh * k); ctx.scale(1, -1);
                ctx.drawImage(im, 0, sy, im.naturalWidth, shSrc, x0, 0, ILHAS_MW * k, sh * k);
            } else ctx.drawImage(im, 0, sy, im.naturalWidth, shSrc, x0, y, ILHAS_MW * k, sh * k + 1);
            ctx.restore();
        }
    } else {
        ctx.fillStyle = '#D9B98A'; ctx.fillRect(x0, 0, ILHAS_MW * k, H);
    }
    // luz de lampião e cantos escuros (igual ao mapa do tesouro)
    const lx = W * (0.5 + Math.sin(clock * 0.23) * 0.25), ly = H * (0.55 + Math.cos(clock * 0.17) * 0.2);
    const g = ctx.createRadialGradient(lx, ly, 0, lx, ly, Math.max(W, H) * 0.6);
    g.addColorStop(0, 'rgba(255,200,110,0.10)'); g.addColorStop(1, 'rgba(255,200,110,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const v = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.45, W / 2, H / 2, Math.max(W, H) * 0.72);
    v.addColorStop(0, 'rgba(20,10,4,0)'); v.addColorStop(1, 'rgba(20,10,4,0.45)');
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
}

// trilha tracejada de tinta ligando as ilhas (fraca nas trancadas)
function ilhasTrilha() {
    ctx.save();
    ctx.lineCap = 'round';
    for (let i = 0; i + 1 < ILHAS.length; i++) {
        const a = ilhaMapaPos(i), b = ilhaMapaPos(i + 1);
        const p0 = ilhasTx(a.x, a.y - 20), p3 = ilhasTx(b.x, b.y + 40);
        const meio = ilhasTx((a.x + b.x) / 2 + (i % 2 ? -60 : 60), (a.y + b.y) / 2);
        const aberta = ilhaAberta(i + 1);
        ctx.strokeStyle = aberta ? 'rgba(' + TINTA + ',0.95)' : 'rgba(' + TINTA + ',0.4)';
        ctx.lineWidth = Math.max(3, 7 * p0.k);
        ctx.setLineDash([16 * p0.k, 14 * p0.k]);
        ctx.lineDashOffset = aberta && !ilhaVencida(i + 1) ? -clock * 18 * p0.k : 0;   // a trilha da ilha da vez "anda"
        ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.quadraticCurveTo(meio.x, meio.y, p3.x, p3.y); ctx.stroke();
    }
    ctx.restore();
}

// névoa no topo: mais ilhas vêm aí
function ilhasEmBreve() {
    const ult = ilhaMapaPos(ILHAS.length - 1), c = ilhasTx(ILHAS_MW / 2, ult.y - 330);
    if (c.y < -150 * c.k || c.y > H + 150 * c.k) return;
    ctx.save();
    for (let n = 0; n < 7; n++) {
        const ox = Math.sin(clock * 0.3 + n * 1.7) * 30 * c.k + (n - 3) * 70 * c.k, oy = Math.cos(clock * 0.25 + n) * 10 * c.k;
        const r = (90 + (n % 3) * 25) * c.k;
        const g = ctx.createRadialGradient(c.x + ox, c.y + oy, 0, c.x + ox, c.y + oy, r);
        g.addColorStop(0, 'rgba(245,235,215,0.55)'); g.addColorStop(1, 'rgba(245,235,215,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(c.x + ox, c.y + oy, r, 0, Math.PI * 2); ctx.fill();
    }
    // trilha apagada saindo do Kraken para dentro da névoa
    const k0 = ilhasTx(ult.x + 20, ult.y - 120);
    ctx.strokeStyle = 'rgba(' + TINTA + ',0.35)'; ctx.lineWidth = Math.max(3, 7 * c.k); ctx.lineCap = 'round';
    ctx.setLineDash([16 * c.k, 14 * c.k]);
    ctx.beginPath(); ctx.moveTo(k0.x, k0.y); ctx.quadraticCurveTo(k0.x + 80 * c.k, (k0.y + c.y) / 2, c.x, c.y + 40 * c.k); ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
    ilhasFita('Novos capítulos em breve...', c, 26);
}
// faixa "Capítulo 1" no começo do mapa, abaixo da 1ª ilha
function ilhasFaixaCapitulo() {
    const p = ilhaMapaPos(0);
    ilhasFita('Capítulo 1', ilhasTx(ILHAS_MW / 2, p.y + 205), 30);
}
function ilhasFita(texto, c, tam0) {   // fita de pergaminho com texto
    if (c.y < -60 || c.y > H + 60) return;
    const tam = Math.max(15, tam0 * c.k);
    ctx.save();
    ctx.font = tam + 'px ' + FONTE_TXT;
    const txt = typeof tr === 'function' ? tr(texto) : texto;
    const w = ctx.measureText(txt).width + 70 * c.k, h = tam * 1.7, x = c.x - w / 2, y = c.y - h / 2;
    ctx.fillStyle = '#E9D3A0'; ctx.strokeStyle = '#5a3a1a'; ctx.lineWidth = Math.max(2, 3 * c.k); ctx.lineJoin = 'round';
    for (const l of [-1, 1]) {   // pontas da fita
        const bx = l < 0 ? x + 6 * c.k : x + w - 6 * c.k, fx = bx + l * 34 * c.k;
        ctx.beginPath(); ctx.moveTo(bx, y + h * 0.25); ctx.lineTo(fx, y + h * 0.25); ctx.lineTo(fx - l * 12 * c.k, y + h * 0.62); ctx.lineTo(fx, y + h); ctx.lineTo(bx, y + h); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.beginPath(); ctx.rect(x, y, w, h * 0.85); ctx.fill(); ctx.stroke();
    uiTxt(texto, c.x, y + h * 0.43, tam, '#5a3a1a', '#F4E6BC', FONTE_TXT, 3);
    ctx.restore();
}

// ---------- maldição do mapa ----------
// O Oceano das Almas começa cinzento e com névoa (a maldição do Kraken). Cada ilha vencida
// devolve a cor ao mar em volta dela; quanto mais almas salvas, mais fraca fica a maldição.
// Vencido o Kraken, o mapa fica todo colorido.
const MALD_FORCA = 0.92, MALD_MIN = 0.45;   // força com 0 ilhas e com 9 ilhas vencidas
const MALD_RAIO = 1.2;                      // raio da cor devolvida, em larguras da ilha
const MALD_REVELA = 1.8;                     // segundos da cor se espalhando na ilha recém-vencida
let maldCanvas = null, maldCtx = null, maldBase = null, maldBaseCtx = null, maldBaseScroll = -1e9, maldBaseT = -1e9;
function ilhasMaldicao() {
    const venc = ILHAS.map((il, i) => ilhaVencida(i));
    const n = venc.filter(Boolean).length;
    const recem = ilhasNova > 0 ? ilhasNova - 1 : -1;   // acabou de vencer: a cor vem se espalhando
    if (n >= ILHAS.length && recem < 0) return;          // capítulo completo: mapa livre da maldição
    const forca = n >= ILHAS.length ? MALD_MIN : MALD_FORCA - (MALD_FORCA - MALD_MIN) * n / Math.max(1, ILHAS.length - 1);
    // Desempenho (celular esquentando): a camada da maldição é feita na resolução da tela em pontos
    // (1x, um quarto dos pixels num celular 2x) e o mapa "sem cor" só é refeito quando o mapa rola
    // ou a cada 0,3 s; a névoa e a cor das ilhas vencidas continuam animando todo quadro.
    const cw = Math.max(1, Math.round(W)), chh = Math.max(1, Math.round(H));
    if (!maldCanvas) { maldCanvas = document.createElement('canvas'); maldCtx = maldCanvas.getContext('2d'); maldBase = document.createElement('canvas'); maldBaseCtx = maldBase.getContext('2d'); }
    let refaz = false;
    if (maldCanvas.width !== cw || maldCanvas.height !== chh) { maldCanvas.width = maldBase.width = cw; maldCanvas.height = maldBase.height = chh; refaz = true; }
    if (refaz || Math.abs(ilhasScroll - maldBaseScroll) > 0.5 || clock - maldBaseT > 0.3 || clock < maldBaseT) {
        const b = maldBaseCtx;
        b.setTransform(1, 0, 0, 1, 0, 0);
        b.globalCompositeOperation = 'source-over'; b.globalAlpha = 1;
        b.drawImage(canvas, 0, 0, cw, chh);                                 // o mapa como está agora...
        b.globalCompositeOperation = 'saturation'; b.fillStyle = '#808080';  // ...sem cor
        b.fillRect(0, 0, cw, chh);
        b.globalCompositeOperation = 'source-over';
        b.fillStyle = 'rgba(28,34,52,0.42)';                                // e num tom frio de assombração
        b.fillRect(0, 0, cw, chh);
        maldBaseScroll = ilhasScroll; maldBaseT = clock;
    }
    const m = maldCtx;
    m.setTransform(1, 0, 0, 1, 0, 0);
    m.globalCompositeOperation = 'copy'; m.globalAlpha = 1;
    m.drawImage(maldBase, 0, 0);
    m.globalCompositeOperation = 'source-over';
    for (let k = 0; k < 6; k++) {                                       // névoa arrastando pelo mapa
        const x = W * (((k * 0.37 + clock * (0.012 + k * 0.003)) % 1.4) - 0.2), y = H * (0.12 + k * 0.16) + Math.sin(clock * 0.3 + k) * 20;
        const r = Math.max(W, 260) * (0.35 + (k % 3) * 0.08);
        const g = m.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, 'rgba(200,205,220,0.22)'); g.addColorStop(1, 'rgba(200,205,220,0)');
        m.fillStyle = g; m.beginPath(); m.arc(x, y, r, 0, Math.PI * 2); m.fill();
    }
    // a cor volta em volta das ilhas vencidas
    m.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < ILHAS.length; i++) {
        if (!venc[i]) continue;
        const r = ilhaTela(i);
        if (r.y < -r.h * 2 || r.y > H + r.h * 2) continue;
        let u = 1;
        if (i === recem) { u = Math.min(1, ilhasNovaT / MALD_REVELA); u = 1 - Math.pow(1 - u, 3); }
        if (u <= 0) continue;
        const R = r.w * MALD_RAIO * u, cy = r.y + r.h * 0.1;
        const g = m.createRadialGradient(r.x, cy, R * 0.3, r.x, cy, R);
        g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.5, 'rgba(0,0,0,0.8)'); g.addColorStop(1, 'rgba(0,0,0,0)');
        m.fillStyle = g; m.beginPath(); m.arc(r.x, cy, R, 0, Math.PI * 2); m.fill();
        // e no caminho até a ilha vencida antes dela, para a cor virar uma rota só
        if (i > 0 && venc[i - 1]) {
            const a = ilhaMapaPos(i - 1), b = ilhaMapaPos(i);
            const p0 = ilhasTx(a.x, a.y - 20), p3 = ilhasTx(b.x, b.y + 40), meio = ilhasTx((a.x + b.x) / 2 + ((i - 1) % 2 ? -60 : 60), (a.y + b.y) / 2);
            const rr = r.w * 0.55;
            for (let k = 1; k < 8; k++) {
                const t = k / 8 * u, x = (1 - t) * (1 - t) * p0.x + 2 * (1 - t) * t * meio.x + t * t * p3.x, y = (1 - t) * (1 - t) * p0.y + 2 * (1 - t) * t * meio.y + t * t * p3.y;
                const gk = m.createRadialGradient(x, y, 0, x, y, rr);
                gk.addColorStop(0, 'rgba(0,0,0,0.55)'); gk.addColorStop(1, 'rgba(0,0,0,0)');
                m.fillStyle = gk; m.beginPath(); m.arc(x, y, rr, 0, Math.PI * 2); m.fill();
            }
        }
    }
    m.globalCompositeOperation = 'source-over';
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = forca;
    ctx.drawImage(maldCanvas, 0, 0, canvas.width, canvas.height);
    ctx.restore();
    // brilho dourado da cor chegando na ilha recém-vencida
    if (recem >= 0 && ilhasNovaT < MALD_REVELA + 0.6) {
        const r = ilhaTela(recem), u = Math.min(1, ilhasNovaT / MALD_REVELA), cy = r.y + r.h * 0.1;
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - ilhasNovaT / (MALD_REVELA + 0.6)) * 0.8;
        ctx.strokeStyle = '#FFE9A8'; ctx.lineWidth = 5 * r.k;
        ctx.beginPath(); ctx.arc(r.x, cy, r.w * MALD_RAIO * (1 - Math.pow(1 - u, 3)) * 0.85, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
    }
}

function ilhasDesenhaIlha(i) {
    const r = ilhaTela(i);
    if (r.y < -r.h || r.y > H + r.h) return;
    const vencida = ilhaVencida(i), aberta = ilhaAberta(i), daVez = aberta && !vencida;
    const c = CONQ_CHEFES.find(x => x.id === ILHAS[i].chefe);
    let esc = 1;
    if (daVez) esc = 1 + Math.sin(clock * 3) * 0.02;
    if (ilhasNova === i && ilhasNovaT < 0.7) esc = 0.85 + 0.15 * easeBack(ilhasNovaT / 0.7);   // acabou de destravar: "pula"
    if (ilhasTrancadaI === i && clock - ilhasTrancadaT < 0.4) r.x += Math.sin((clock - ilhasTrancadaT) * 60) * 5;   // trancada: treme

    // brilho em volta da ilha da vez
    if (daVez) {
        const g = ctx.createRadialGradient(r.x, r.y + r.h * 0.2, 0, r.x, r.y + r.h * 0.2, r.w * 0.75);
        g.addColorStop(0, 'rgba(255,225,140,' + (0.35 + 0.15 * Math.sin(clock * 3)) + ')'); g.addColorStop(1, 'rgba(255,225,140,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(r.x, r.y + r.h * 0.2, r.w * 0.75, 0, Math.PI * 2); ctx.fill();
    }
    // ilha
    const im = ilhaImg(i), w = r.w * esc, h = r.h * esc;
    if (ilhasOk(im)) {
        if (aberta) ctx.drawImage(im, r.x - w / 2, r.y - h / 2, w, h);
        else desenhaFiltrada(im, 'grayscale(1) sepia(0.35) brightness(0.72)', r.x - w / 2, r.y - h / 2, w, h);
    }
    // névoa nas trancadas
    if (!aberta) {
        for (let n = 0; n < 3; n++) {
            const ox = Math.sin(clock * 0.4 + i + n * 2) * r.w * 0.18, oy = r.h * (0.05 + n * 0.12);
            const g = ctx.createRadialGradient(r.x + ox, r.y + oy, 0, r.x + ox, r.y + oy, r.w * 0.45);
            g.addColorStop(0, 'rgba(235,228,212,0.45)'); g.addColorStop(1, 'rgba(235,228,212,0)');
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(r.x + ox, r.y + oy, r.w * 0.45, 0, Math.PI * 2); ctx.fill();
        }
    }
    // retrato do chefe (com "?" enquanto a ilha está trancada)
    const ms = 104 * r.k, mx = r.x - r.w * 0.36, my = r.y - r.h * 0.3;
    if (c && typeof conqDesenhaChefe === 'function') conqDesenhaChefe(mx, my, ms, c, aberta);
    // número da ilha
    ctx.save();
    ctx.fillStyle = aberta ? '#7a1c14' : '#5a4a3a'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(mx + ms * 0.36, my + ms * 0.34, 15 * r.k + 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    uiTxt(String(i + 1), mx + ms * 0.36, my + ms * 0.35, Math.round(17 * r.k + 5), '#F6EBC8', '#2a1a10', FONTE_NUM, 3);
    // cadeado / selo de conquista / seta da vez
    if (!aberta) ilhasCadeado(r.x, r.y + r.h * 0.05, r.k);
    else if (vencida) histLampiao(r.x + r.w * 0.42, r.y - r.h * 0.12, 70 * r.k, true);   // alma resgatada (historia.js)
    else if (!ilhasOk(ilhasBarcoImg)) {   // sem o barquinho: seta de tinta
        const by = r.y - r.h * 0.5 - 14 * r.k + Math.sin(clock * 5) * 7 * r.k;
        ilhasSeta(r.x + r.w * 0.12, by, r.k);
    }
    // estrelas da ilha vencida (a melhor partida)
    if (vencida) estrelasFila(r.x, r.y + r.h * 0.5 - 24 * r.k, 11 * r.k + 3, ilhaEstrelas(i));
    // nome
    const nome = c ? c.nome : ILHAS[i].chefe;
    uiTxt(nome, r.x, r.y + r.h * 0.5 + 16 * r.k, Math.max(15, Math.round(25 * r.k)), aberta ? '#F6EBC8' : '#CFC3A8', '#2a1a10', FONTE_TXT, 5);
    // destravou agora
    if (ilhasNova === i && ilhasNovaT < 3) {
        const u = ilhasNovaT / 3;
        ctx.save();
        ctx.strokeStyle = 'rgba(255,225,140,' + (1 - u) + ')'; ctx.lineWidth = 6 * r.k;
        ctx.beginPath(); ctx.arc(r.x, r.y, r.w * (0.4 + u * 0.6), 0, Math.PI * 2); ctx.stroke();
        ctx.globalAlpha = Math.min(1, (1 - u) * 3);
        uiTxt('Nova ilha!', r.x, r.y - r.h * 0.62 - u * 30 * r.k, Math.max(18, Math.round(30 * r.k)), '#FFE9A8', '#2a1a10', FONTE_TXT, 6);
        ctx.restore();
    }
    if (ilhasTrancadaI === i && clock - ilhasTrancadaT < 1.4) {
        ctx.save(); ctx.globalAlpha = Math.min(1, (1.4 - (clock - ilhasTrancadaT)) * 3);
        uiTxt('Vença a ilha anterior', r.x, r.y - r.h * 0.55, Math.max(15, Math.round(22 * r.k)), '#F6EBC8', '#2a1a10', FONTE_TXT, 5);
        ctx.restore();
    }
}

function ilhasCadeado(x, y, k) {
    const s = 26 * k + 6;
    ctx.save(); ctx.translate(x, y);
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = s * 0.34;
    ctx.beginPath(); ctx.arc(0, -s * 0.35, s * 0.5, Math.PI, 0); ctx.stroke();
    ctx.strokeStyle = '#B8B0A0'; ctx.lineWidth = s * 0.16;
    ctx.beginPath(); ctx.arc(0, -s * 0.35, s * 0.5, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = '#8a6a3a'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3;
    rrect(-s * 0.8, -s * 0.38, s * 1.6, s * 1.25, s * 0.2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#2a1a10';
    ctx.beginPath(); ctx.arc(0, s * 0.1, s * 0.17, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(-s * 0.07, s * 0.1, s * 0.14, s * 0.4);
    ctx.restore();
}
function ilhasSelo(x, y, k) {   // selo de cera vermelho com ✔
    const s = 30 * k + 6;
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.15);
    ctx.fillStyle = 'rgba(30,10,5,0.35)'; ctx.beginPath(); ctx.arc(2, 4, s, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#A82418'; ctx.strokeStyle = '#4a0c08'; ctx.lineWidth = 3;
    ctx.beginPath();
    for (let n = 0; n <= 24; n++) { const a = n / 24 * Math.PI * 2, rr = s * (n % 2 ? 0.92 : 1); ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,190,170,0.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, s * 0.72, 0, Math.PI * 2); ctx.stroke();
    ctx.lineCap = 'round';
    for (const [lw, col] of [[s * 0.3, '#4a0c08'], [s * 0.16, '#FFE9A8']]) {
        ctx.strokeStyle = col; ctx.lineWidth = lw;
        ctx.beginPath(); ctx.moveTo(-s * 0.38, 0); ctx.lineTo(-s * 0.1, s * 0.3); ctx.lineTo(s * 0.4, -s * 0.32); ctx.stroke();
    }
    ctx.restore();
}
// ---------- barquinho do capitão: fica ao lado da ilha da vez e navega até a próxima quando ela destrava ----------
const ilhasBarcoImg = ilhasLoad('mapa-barquinho.png');   // desenhado com a proa para a esquerda
const BARCO_LARG = 170;      // largura no mapa (px do mapa)
const BARCO_VIAGEM = 2.2;    // segundos navegando até a ilha nova
function ilhasBarcoPonto(i) {   // na água, do lado de fora da ilha
    const p = ilhaMapaPos(i), lado = p.x > ILHAS_MW / 2 ? -1 : 1;
    return { x: p.x + lado * ILHAS_LARG * 0.62, y: p.y + 70, lado: lado };
}
function ilhasBarquinho() {
    if (!ilhasOk(ilhasBarcoImg)) return;
    const alvo = ilhasNova >= 0 ? ilhasNova : (modoJogo === 'historia' ? ilhaAtual : ilhaDaVez());
    const b = ilhasBarcoPonto(alvo);
    let x = b.x, y = b.y, olha = -b.lado, inc = 0;   // olha: -1 = esquerda (como a imagem), 1 = direita
    if (ilhasNova > 0 && ilhasNovaT < BARCO_VIAGEM) {   // viagem desde a ilha vencida
        const a = ilhasBarcoPonto(ilhasNova - 1), u = ilhasNovaT / BARCO_VIAGEM, e = u * u * (3 - 2 * u);
        const mx = (a.x + b.x) / 2 + (a.x < b.x ? -90 : 90), my = (a.y + b.y) / 2;
        x = (1 - e) * (1 - e) * a.x + 2 * (1 - e) * e * mx + e * e * b.x;
        y = (1 - e) * (1 - e) * a.y + 2 * (1 - e) * e * my + e * e * b.y;
        const dx = 2 * (1 - e) * (mx - a.x) + 2 * e * (b.x - mx);
        olha = dx >= 0 ? 1 : -1; inc = Math.sin(u * Math.PI) * 0.12;
    }
    const c = ilhasTx(x, y), w = BARCO_LARG * c.k, h = w * ilhasBarcoImg.naturalHeight / ilhasBarcoImg.naturalWidth;
    if (c.y < -h || c.y > H + h) return;
    ctx.save();
    ctx.translate(c.x, c.y + Math.sin(clock * 2.4) * 3 * c.k);
    ctx.rotate(Math.sin(clock * 1.8) * 0.05 + inc * olha);
    // marolinha embaixo
    ctx.strokeStyle = 'rgba(' + TINTA + ',0.45)'; ctx.lineWidth = Math.max(1.5, 3 * c.k); ctx.lineCap = 'round';
    for (let n = 0; n < 2; n++) { const ww = w * (0.5 + n * 0.18) + Math.sin(clock * 3 + n) * 4 * c.k; ctx.beginPath(); ctx.ellipse(0, h * 0.42 + n * 6 * c.k, ww / 2, 5 * c.k, 0, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); }
    ctx.scale(-olha, 1);
    ctx.drawImage(ilhasBarcoImg, -w / 2, -h * 0.55, w, h);
    ctx.restore();
}
function ilhasSeta(x, y, k) {   // seta de tinta apontando para a ilha da vez
    const s = 22 * k + 6;
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = '#C0392B'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3.5; ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-s * 0.35, -s * 1.1); ctx.lineTo(s * 0.35, -s * 1.1); ctx.lineTo(s * 0.35, -s * 0.2); ctx.lineTo(s * 0.8, -s * 0.2);
    ctx.lineTo(0, s * 0.7); ctx.lineTo(-s * 0.8, -s * 0.2); ctx.lineTo(-s * 0.35, -s * 0.2); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
}

function ilhasCabecalho() {
    // faixa escura em cima para o título aparecer bem
    const g = ctx.createLinearGradient(0, 0, 0, 110);
    g.addColorStop(0, 'rgba(20,10,4,0.75)'); g.addColorStop(1, 'rgba(20,10,4,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, 110);
    // título encolhe se não couber entre a seta de voltar e a borda (qualquer idioma)
    const V = ilhasBotaoVolta(), titulo = 'Oceano das Almas', livre = W - 2 * (V.x + V.r + 8);
    let tam = Math.min(W * 0.09, 38);
    ctx.font = tam + 'px ' + FONTE_TXT;
    const larg = ctx.measureText(typeof tr === 'function' ? tr(titulo) : titulo).width + 7;
    if (larg > livre) tam *= livre / larg;
    uiTxt(titulo, W / 2, 44, tam, '#FFE9A8', '#2a1a10', FONTE_TXT, 7);
    ilhasPlacaCapitulo(W / 2, 78);   // "Capítulo 1  ★ 5/30" numa plaquinha só, sob o título
    uiRedondo(V.x, V.y, V.r, false);
    ilhasSetaVolta(V.x, V.y, V.r);
    histDesenhaBotaoLivro();   // reler a abertura (historia.js)
}
function ilhasPlacaCapitulo(cx, cy) {   // capítulo + estrelas do capítulo, longe do mapa e dos botões
    const cap = 'Capítulo 1', tot = ilhasEstrelasTotal() + '/' + ILHAS.length * 3;
    const fc = Math.min(W * 0.04, 16), fn = 16, er = 9, gap = 14;
    ctx.font = fc + 'px ' + FONTE_TXT; const wc = ctx.measureText(cap).width;
    ctx.font = fn + 'px ' + FONTE_NUM; const wn = ctx.measureText(tot).width;
    const wTot = wc + gap + er * 2 + 5 + wn, ph = 28, pw = wTot + 30, x0 = cx - wTot / 2;
    ctx.save();
    ctx.fillStyle = 'rgba(30,16,6,0.78)'; rrect(cx - pw / 2, cy - ph / 2, pw, ph, ph / 2); ctx.fill();
    ctx.strokeStyle = 'rgba(232,201,138,0.75)'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.strokeStyle = 'rgba(232,201,138,0.45)'; ctx.lineWidth = 1;   // risquinho entre o capítulo e as estrelas
    ctx.beginPath(); ctx.moveTo(x0 + wc + gap / 2, cy - 7); ctx.lineTo(x0 + wc + gap / 2, cy + 7); ctx.stroke();
    ctx.restore();
    uiTxt(cap, x0 + wc / 2, cy + 1, fc, '#E8C98A', '#2a1a10', FONTE_TXT, 4);
    estrelaDesenha(x0 + wc + gap + er, cy, er, ilhasEstrelasTotal() > 0);
    uiTxt(tot, x0 + wc + gap + er * 2 + 5 + wn / 2, cy + 1, fn, '#FFE9A8', '#2a1a10', FONTE_NUM, 4);
}
function ilhasSetaVolta(x, y, r) {   // seta para a esquerda (voltar)
    const k = r / 32;
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = '#F6EBC8'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(14 * k, -6 * k); ctx.lineTo(-2 * k, -6 * k); ctx.lineTo(-2 * k, -15 * k); ctx.lineTo(-16 * k, 0);
    ctx.lineTo(-2 * k, 15 * k); ctx.lineTo(-2 * k, 6 * k); ctx.lineTo(14 * k, 6 * k); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
}

// ============================================================
// ESCOLHA DE MODO (state 'modos'): um livro aberto por cima do mapa do tesouro,
// uma página dupla por modo (vira com as setas ou arrastando o dedo para o lado).
// Esquerda = ilustração do modo; direita = texto, recorde e o botão "Zarpar!".
// Mesmo livro do Livro dos Chefes (livroGeom e FONTE_LIVRO do conquistas.js).
// Ilustrações: assets/images/modos/modo-<id>.jpg (sem elas, desenho provisório)
// ============================================================
const MODOS = [
    { id: 'historia', nome: 'Modo História',
      texto: 'Cada ilha destes mares esconde um chefe terrível. Derrote um por um, siga a trilha do mapa e escreva o seu nome nas lendas dos sete mares.' },
    { id: 'infinito', nome: 'Modo Infinito',
      texto: 'O mar não tem fim, e os barris também não. Os chefes que você já venceu voltam querendo revanche. Até onde você aguenta, capitão?' },
    { id: 'dificil',  nome: 'Modo Difícil',
      texto: 'Só para os piratas mais corajosos. Os barris descem muito mais rápido desde o começo e não dão trégua. Um vacilo e é o fundo do mar.' }
];
const MODOS_VIRA_T = 0.45;
for (const m of MODOS) m.im = ilhasLoadModo('modo-' + m.id + '.jpg');
function ilhasLoadModo(nome) { const im = new Image(); im.src = 'assets/images/modos/' + nome; return im; }
let modosPag = 0, modosVira = null, modosUltimo = 0, modosAvisoT = -9, modosArrasto = null;
function modoAberto(id) { return id === 'historia' || infinitoAberto(); }

function modosBotao(G) { const R = G.dir; return { x: R.x + R.w * 0.1, y: R.y + R.h * 0.78, w: R.w * 0.8, h: Math.min(50, R.h * 0.11) }; }
function modosVirar(dir) {
    if (modosVira) return;
    const para = modosPag + dir;
    if (para < 0 || para >= MODOS.length) return;
    modosVira = { de: modosPag, para: para, t: 0 };
    sfx('folha');
}
function modosTap(x, y) {
    const G = livroGeom();
    if (Math.hypot(x - G.close.x, y - G.close.y) < G.close.r + 12) { modosFecha(); return; }
    if (Math.hypot(x - G.prev.x, y - G.prev.y) < G.prev.r + 12) { modosVirar(-1); return; }
    if (Math.hypot(x - G.next.x, y - G.next.y) < G.next.r + 12) { modosVirar(1); return; }
    if (modosVira) return;
    const m = MODOS[modosPag], Bt = modosBotao(G);
    if (x > Bt.x && x < Bt.x + Bt.w && y > Bt.y - 6 && y < Bt.y + Bt.h + 6) {
        if (!modoAberto(m.id)) { sfx('erro'); modosAvisoT = clock; return; }
        const foco = () => ({ x: Bt.x + Bt.w / 2, y: Bt.y + Bt.h / 2, r: Bt.w * 0.5 });
        if (m.id === 'historia') { histEntra(foco); sfx('toque'); }   // 1ª vez: livro da abertura (historia.js)
        else { trocaTela('play', 'iris', () => ilhaComeca(m.id), { foco: foco }); sfx('toque'); sfx('zarpar'); }
        return;
    }
    const B = G.B;
    if (x < B.x || x > B.x + B.w || y < B.y - 30 || y > B.y + B.h + 70) modosFecha();
}
function modosFecha() { trocaTela('menu', 'iris', null, { focoNovo: focoIlha('play') }); sfx('toque'); sfx('voltaMapa'); }
// arrastar o dedo para o lado vira a página
window.addEventListener('pointerdown', e => { if (typeof state !== 'undefined' && state === 'modos') modosArrasto = { x: e.clientX, y: e.clientY }; });
window.addEventListener('pointerup', e => {
    if (typeof state === 'undefined' || state !== 'modos' || !modosArrasto) return;
    const dx = e.clientX - modosArrasto.x, dy = e.clientY - modosArrasto.y;
    modosArrasto = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) modosVirar(dx < 0 ? 1 : -1);
});
// ponto do livro de onde a bolinha abre ao voltar de uma partida
function modosFocoVolta() { const G = livroGeom(), Bt = modosBotao(G); return { x: Bt.x + Bt.w / 2, y: Bt.y + Bt.h / 2 }; }

function modosDesenha() {
    mapMenuDraw();
    const agora = performance.now() / 1000;
    const dt = Math.min(0.05, modosUltimo ? agora - modosUltimo : 0); modosUltimo = agora;
    ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fillRect(0, 0, W, H);
    const G = livroGeom(), B = G.B;
    uiTxt('Escolha o modo', W / 2, Math.max(36, B.y - 34), Math.min(W * 0.09, 36), '#FFE9A8', '#2a1a10', FONTE_TXT, 7);
    // capa de couro (igual ao Livro dos Chefes)
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; rrect(B.x + 4, B.y + 8, B.w, B.h, 14); ctx.fill();
    const g = ctx.createLinearGradient(0, B.y, 0, B.y + B.h);
    g.addColorStop(0, '#7a3a1a'); g.addColorStop(1, '#4a1f0e');
    ctx.fillStyle = g; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 4;
    rrect(B.x, B.y, B.w, B.h, 14); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#E0B341'; ctx.lineWidth = 2; rrect(B.x + 4, B.y + 4, B.w - 8, B.h - 8, 11); ctx.stroke();
    ctx.restore();
    if (modosVira) {
        modosVira.t += dt;
        const u = Math.min(1, modosVira.t / MODOS_VIRA_T), e = u * u * (3 - 2 * u);
        const { de, para } = modosVira;
        if (para > de) {
            modosPagEsq(de, G); modosPagDir(para, G);
            if (e < 0.5) modosPagVirando(modosPagDir, de, G, 1 - e * 2);
            else modosPagVirando(modosPagEsq, para, G, e * 2 - 1);
        } else {
            modosPagEsq(para, G); modosPagDir(de, G);
            if (e < 0.5) modosPagVirando(modosPagEsq, de, G, 1 - e * 2);
            else modosPagVirando(modosPagDir, para, G, e * 2 - 1);
        }
        if (u >= 1) { modosPag = para; modosVira = null; }
    } else { modosPagEsq(modosPag, G); modosPagDir(modosPag, G); }
    ctx.fillStyle = 'rgba(20,10,4,0.6)'; ctx.fillRect(G.gx - 1.5, G.S.y, 3, G.S.h);   // lombada
    // setas, marcador de página e fechar
    const alvo = modosVira ? modosVira.para : modosPag;
    for (const [b, dir, ativo] of [[G.prev, -1, alvo > 0], [G.next, 1, alvo < MODOS.length - 1]]) {
        ctx.save(); if (!ativo) ctx.globalAlpha = 0.35;
        uiRedondo(b.x, b.y, b.r);
        ctx.fillStyle = '#F6EBC8'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(b.x + dir * 9, b.y); ctx.lineTo(b.x - dir * 6, b.y - 9); ctx.lineTo(b.x - dir * 6, b.y + 9); ctx.closePath();
        ctx.stroke(); ctx.fill();
        ctx.restore();
    }
    for (let n = 0; n < MODOS.length; n++) {   // bolinhas: em qual página está
        ctx.fillStyle = n === alvo ? '#E0B341' : 'rgba(246,235,200,0.35)'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(W / 2 + (n - (MODOS.length - 1) / 2) * 18, G.prev.y, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    uiBotaoFechar(G.close.x, G.close.y, G.close.r);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

function modosPagVirando(fn, i, G, k) {
    ctx.save();
    ctx.translate(G.gx, 0); ctx.scale(Math.max(0.001, k), 1); ctx.translate(-G.gx, 0);
    fn(i, G);
    const R = fn === modosPagEsq ? G.esq : G.dir;
    ctx.fillStyle = 'rgba(20,10,4,' + (0.45 * (1 - k)) + ')'; ctx.fillRect(R.x, R.y, R.w, R.h);
    ctx.restore();
}
function modosPapel(R, G) {   // folha de papel velho com a sombra da lombada
    const g = ctx.createRadialGradient(R.x + R.w / 2, R.y + R.h / 2, R.w * 0.2, R.x + R.w / 2, R.y + R.h / 2, R.h * 0.7);
    g.addColorStop(0, '#F4E4BC'); g.addColorStop(1, '#D6BA80');
    ctx.fillStyle = g; ctx.fillRect(R.x, R.y, R.w, R.h);
}
function modosSombra(R, G) {
    const esq = R.x < G.gx - 1;
    const sg = ctx.createLinearGradient(G.gx, 0, esq ? G.gx - R.w * 0.22 : G.gx + R.w * 0.22, 0);
    sg.addColorStop(0, 'rgba(20,10,4,0.55)'); sg.addColorStop(1, 'rgba(20,10,4,0)');
    ctx.fillStyle = sg; ctx.fillRect(R.x, R.y, R.w, R.h);
    ctx.strokeStyle = 'rgba(60,35,15,0.5)'; ctx.lineWidth = 3;
    rrect(R.x + 1.5, R.y + 1.5, R.w - 3, R.h - 3, 4); ctx.stroke();
}

// página esquerda: ilustração do modo
function modosPagEsq(i, G) {
    const m = MODOS[i], R = G.esq, aberto = modoAberto(m.id);
    ctx.save();
    ctx.beginPath(); ctx.rect(R.x, R.y, R.w, R.h); ctx.clip();
    modosPapel(R, G);
    if (ilhasOk(m.im)) {   // arte: cobre a página inteira (corta as sobras dos lados)
        const sc = Math.max(R.w / m.im.naturalWidth, R.h / m.im.naturalHeight), iw = m.im.naturalWidth * sc, ih = m.im.naturalHeight * sc;
        if (aberto) ctx.drawImage(m.im, R.x + (R.w - iw) / 2, R.y + (R.h - ih) / 2, iw, ih);
        else desenhaFiltrada(m.im, 'grayscale(1) brightness(0.6)', R.x + (R.w - iw) / 2, R.y + (R.h - ih) / 2, iw, ih);
        ctx.fillStyle = 'rgba(232,206,150,0.15)'; ctx.fillRect(R.x, R.y, R.w, R.h);   // tom de papel velho
    } else {               // provisório: ilha ou redemoinho no meio da folha
        const cx = R.x + R.w / 2, cy = R.y + R.h * 0.45, raio = Math.min(R.w * 0.42, R.h * 0.25);
        if (m.id === 'historia') {
            const im = ilhaImg(Math.min(ilhaDaVez(), ILHAS.length - 1));
            if (ilhasOk(im)) { const s = (raio * 2.2) / im.naturalWidth, w = im.naturalWidth * s, h = im.naturalHeight * s; ctx.drawImage(im, cx - w / 2, cy - h / 2, w, h); }
        } else modosIconeRedemoinho(cx, cy, raio, aberto, m.id === 'dificil');
    }
    if (!aberto) ilhasCadeado(R.x + R.w / 2, R.y + R.h * 0.45, 1.1);
    modosSombra(R, G);
    ctx.restore();
}

// página direita: nome, texto, recorde e o botão Zarpar
function modosPagDir(i, G) {
    const m = MODOS[i], R = G.dir, aberto = modoAberto(m.id);
    ctx.save();
    modosPapel(R, G);
    const cx = R.x + R.w / 2, pw = R.w * 0.86;
    let ts = Math.min(R.w * 0.13, 24);
    ctx.font = ts + 'px ' + FONTE_TXT;
    const tw = ctx.measureText(m.nome).width;
    if (tw > pw) ts *= pw / tw;
    uiTxt(m.nome, cx, R.y + R.h * 0.08, ts, '#6a1a0e', '#F4E6BC', FONTE_TXT, 2);
    ctx.strokeStyle = 'rgba(90,55,20,0.6)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(R.x + R.w * 0.2, R.y + R.h * 0.08 + ts * 0.85); ctx.lineTo(R.x + R.w * 0.8, R.y + R.h * 0.08 + ts * 0.85); ctx.stroke();
    // texto (diminui a letra até caber)
    const texto = aberto ? m.texto : 'Este caminho ainda está trancado. Vença a primeira ilha do Modo História para abrir esta página.';
    const areaW = pw * 0.92, top = R.y + R.h * 0.08 + ts * 1.4, areaH = R.h * 0.5;
    let fs = Math.min(R.w * 0.095, 17), linhas, lh;
    for (let k = 0; k < 12; k++) {
        ctx.font = (aberto ? '' : 'italic ') + fs + 'px ' + FONTE_LIVRO;
        linhas = livroLinhas(texto, areaW); lh = fs * 1.28;
        if (linhas.length * lh <= areaH) break;
        fs *= 0.93;
    }
    ctx.font = (aberto ? '' : 'italic ') + fs + 'px ' + FONTE_LIVRO;
    ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    ctx.fillStyle = aberto ? '#3a2410' : '#6a5440';
    linhas.forEach((l, n) => ctx.fillText(l, R.x + (R.w - areaW) / 2, top + n * lh));
    // recorde / ilhas vencidas
    const Bt = modosBotao(G);
    let info = '';
    if (m.id === 'historia') info = ILHAS.filter((il, n) => ilhaVencida(n)).length + ' / ' + ILHAS.length;
    else if (aberto) info = 'Recorde: ' + (m.id === 'dificil' ? bestDificil : best);
    if (info) uiTxt(info, cx, Bt.y - Math.min(26, R.h * 0.06), Math.min(18, R.w * 0.1), '#6a4220', '#F4E6BC', FONTE_NUM, 3);
    modosSombra(R, G);
    ctx.restore();
    // botão
    const treme = clock - modosAvisoT < 0.4 ? Math.sin((clock - modosAvisoT) * 60) * 5 : 0;
    const bx = Bt.x + treme;
    ctx.save();
    ctx.fillStyle = 'rgba(20,10,4,0.35)'; rrect(bx + 2, Bt.y + 4, Bt.w, Bt.h, 12); ctx.fill();
    const gb = ctx.createLinearGradient(0, Bt.y, 0, Bt.y + Bt.h);
    if (aberto) { gb.addColorStop(0, '#B07A44'); gb.addColorStop(1, '#5E381C'); } else { gb.addColorStop(0, '#9a948a'); gb.addColorStop(1, '#5e5a52'); }
    ctx.fillStyle = gb; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3;
    rrect(bx, Bt.y, Bt.w, Bt.h, 12); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = aberto ? '#E0B341' : '#8a8478'; ctx.lineWidth = 2; rrect(bx + 4, Bt.y + 4, Bt.w - 8, Bt.h - 8, 9); ctx.stroke();
    ctx.restore();
    if (aberto) uiTxt('Zarpar!', bx + Bt.w / 2, Bt.y + Bt.h / 2 + 1, Math.min(24, Bt.h * 0.5), '#FFE9A8', '#2a1a10', FONTE_TXT, 5);
    else ilhasCadeado(bx + Bt.w / 2, Bt.y + Bt.h / 2 + 2, 0.5);
}

function modosIconeRedemoinho(x, y, R, aberto, dificil) {
    const giro = aberto ? -clock * (dificil ? 4.5 : 2.2) : 0;   // o do Difícil gira mais rápido
    ctx.save(); ctx.translate(x, y); ctx.scale(1, 0.6);
    ctx.strokeStyle = !aberto ? '#4a463e' : dificil ? '#7a1a10' : '#1d4a66'; ctx.lineCap = 'round';
    for (let n = 0; n < 4; n++) {
        const rr = R * (0.3 + n * 0.24);
        ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(0, 0, rr, giro + n * 0.9, giro + n * 0.9 + Math.PI * 1.5); ctx.stroke();
    }
    ctx.restore();
    if (dificil) modosCaveira(x, y - R * 0.05, R * 0.5, aberto);
}
function modosCaveira(x, y, s, aberto) {   // caveirinha do Modo Difícil
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = aberto ? '#F6EBC8' : '#CFC6B4'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, -s * 0.1, s * 0.62, Math.PI * 0.85, Math.PI * 2.15); ctx.lineTo(s * 0.32, s * 0.62); ctx.lineTo(-s * 0.32, s * 0.62); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#2a1a10';
    ctx.beginPath(); ctx.arc(-s * 0.24, -s * 0.05, s * 0.16, 0, Math.PI * 2); ctx.arc(s * 0.24, -s * 0.05, s * 0.16, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, s * 0.12); ctx.lineTo(-s * 0.08, s * 0.28); ctx.lineTo(s * 0.08, s * 0.28); ctx.closePath(); ctx.fill();
    ctx.restore();
}
