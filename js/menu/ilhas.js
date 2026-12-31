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
const ILHAS_CAP1 = [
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
// ---------- Capítulo 2: O Oceano dos Deuses (em preparo: fechado para o jogador, ver capitulos.js) ----------
// nome = nome do chefe (letreiros e cartão); prov = chefe do Cap. 1 que luta no lugar dele
// enquanto a luta própria não fica pronta (arte e mecânica chegam um chefe por vez).
const ILHAS_CAP2 = [
    { chefe: 'medusa',    nome: 'Medusa',    barris: 50, dific: 500 },
    { chefe: 'minotauro', nome: 'Minotauro', barris: 55, dific: 530 },
    { chefe: 'ciclope',   nome: 'Ciclope',   barris: 55, dific: 560 },
    { chefe: 'hidra',     nome: 'Hidra',     barris: 60, dific: 590 },
    { chefe: 'cerbero',   nome: 'Cérbero',   barris: 60, dific: 620 },
    { chefe: 'zeus',      nome: 'Zeus',      barris: 65, dific: 650 },
    { chefe: 'hades',     nome: 'Hades',     barris: 65, dific: 680 },
    { chefe: 'ares',      nome: 'Ares', barris: 70, dific: 710 },
    { chefe: 'afrodite',  nome: 'Afrodite',  barris: 70, dific: 740 },
    { chefe: 'poseidon',  nome: 'Poseidon',  barris: 80, dific: 780 }
];
// os 7 capítulos e os 70 chefes ficam em capitulos.js; aqui só entram as ilhas dos que já têm mapa
CAPITULOS[0].ilhas = ILHAS_CAP1;
CAPITULOS[1].ilhas = ILHAS_CAP2;
// O MAPA É UM SÓ: ILHAS = as ilhas de todos os capítulos abertos, em fila (0 a 9 = Cap. 1, 10 a 19 = Cap. 2).
// Quando o último chefe de um capítulo cai, o mapa cresce para cima e a viagem segue (ilhasMonta).
let ILHAS = ILHAS_CAP1;
function capTemIlhas(c) { return !!(CAPITULOS[c] && CAPITULOS[c].ilhas); }
function capVencido(c) { return capTemIlhas(c) && CAPITULOS[c].ilhas.every(il => ilhasVencidas().includes(il.chefe)); }
// aberto = tem ilhas, está pronto e o capítulo anterior foi vencido (?ilhas abre também os que estão em preparo)
function capAberto(c) {
    if (!capTemIlhas(c)) return false;
    return c === 0 || ILHAS_TESTE || (CAPITULOS[c].pronto && capVencido(c - 1));
}
let capInis = [0];             // índice da 1ª ilha de cada capítulo aberto
function ilhasMonta() {
    const l = [], n = [];
    for (let c = 0; c < CAPITULOS.length && capAberto(c); c++) { n.push(l.length); l.push(...CAPITULOS[c].ilhas); }
    ILHAS = l; capInis = n;
}
function ilhaCap(i) { let c = 0; while (c + 1 < capInis.length && i >= capInis[c + 1]) c++; return c; }   // capítulo da ilha (0 = Cap. 1)
function ilhaNoCap(i) { return i - capInis[ilhaCap(i)]; }                                                // posição dela dentro do capítulo (0 a 9)
function capUltima(c) { return capInis[c] + CAPITULOS[c].ilhas.length - 1; }                             // última ilha do capítulo
function ilhaFechaCap(i) { return i === capUltima(ilhaCap(i)); }
// o prólogo do Cap. 2 abre sozinho: falta ler e o Kraken já caiu
function prologoFalta() { return capVencido(0) && capAberto(1) && !histAbertura2Vista; }
setTimeout(() => { ilhasMonta(); ilhaAtual = ilhaDaVez(); }, 0);
// Cap. 1 sempre pela lista dele (diário, selos da jornada, Mapa dos Deuses)
function ilhaVencidaCap1(i) { return ilhasVencidas().includes(ILHAS_CAP1[i].chefe); }
function ilhaChefeNome(i) { const il = ILHAS[i]; if (!il) return ''; if (il.nome) return il.nome; const c = typeof CONQ_CHEFES !== 'undefined' && CONQ_CHEFES.find(x => x.id === il.chefe); return c ? c.nome : ''; }
function ilhaChefeLuta(i) { const il = ILHAS[i]; return il ? (il.prov || il.chefe) : null; }   // chefe que realmente luta na ilha

// ---------- Medidas do mapa (pixels do mapa, 756 de largura) ----------
const ILHAS_MW = 756;          // largura do mapa
const ILHAS_PASSO = 300;       // distância na altura entre uma ilha e a próxima
const ILHAS_TOPO = 580;        // espaço acima da última ilha (névoa do "em breve")
const ILHAS_BASE = 345;        // espaço abaixo da 1ª ilha
const ILHAS_VAO = 270;         // espaço a mais entre um capítulo e outro (a fita do capítulo novo)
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
const ILHAS_TESTE = TESTE_AQUI && /[?&](ilhas|boss)/.test(location.search);

// ---------- Imagens ----------
const ilhasImgs = {};
function ilhasLoad(nome) { const im = new Image(); im.src = 'assets/images/ilhas/' + nome; return im; }
ilhasImgs.fundo = ilhasLoad('ilhas-fundo.jpg');
ilhasImgs.ondas = ilhasLoad('ilhas-ondas.webp');
ilhasImgs.nuvens = ilhasLoad('nuvens.webp');
for (const il of ILHAS_CAP1.concat(CAPITULOS[1].pronto || ILHAS_TESTE ? ILHAS_CAP2 : [])) ilhasImgs[il.chefe] = ilhasLoad('ilha-' + il.chefe + '.png');
// Ilhas vivas: a água bate em volta, a lava e as cachoeiras correm, o fogo, a névoa, as palmeiras e os tentáculos se mexem.
// viva-<chefe>.webp = 16 quadros em ciclo (4x4), feitos por scripts/ilhas_vivas.py a partir da própria ilha. Só as ilhas abertas
// têm vida (as trancadas seguem paradas e sem cor), e a folha só baixa quando a ilha aparece no mapa. Sem a folha: ilha parada.
const ILHA_VIVA = { n: 16, col: 4, seg: 2.6, folga: 10 };
const ilhasVivas = {};
// Rolagem sem engasgo: com o mapa correndo, ninguém repara na água batendo. Nessa hora nenhuma folha nova entra (preparar uma
// folha grande no meio do movimento dava uma travadinha) e as que já estavam vivas ficam no quadro em que pararam.
// Parou: elas voltam, uma de cada vez. As de ilhas longe da tela são soltas (menos memória, celular mais frio).
let ilhasRapidoT = -9, ilhasRapidoS = null, ilhaEntrouT = -9;
const ilhasCorre = () => clock - ilhasRapidoT < 0.15 && clock >= ilhasRapidoT;
function ilhasMedeRolagem(dt) {
    if (ilhasRapidoS !== null && dt > 0 && Math.abs(ilhasScroll - ilhasRapidoS) / dt > 450) ilhasRapidoT = clock;
    ilhasRapidoS = ilhasScroll;
}
function ilhaVivaPede(id) {
    const v = ilhasVivas[id] = { im: null, ok: false }, url = 'assets/images/ilhas/viva-' + id + '.webp';
    const porImagem = () => { const im = new Image(), foi = () => { if (!v.solta && ilhasOk(im)) { v.im = im; v.ok = true; } }; im.src = url; im.decode().then(foi, foi); };
    if (typeof createImageBitmap !== 'function') { porImagem(); return v; }
    fetch(url).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => createImageBitmap(b)).then(b => { if (v.solta) b.close(); else { v.im = b; v.ok = true; } }).catch(porImagem);   // decodifica fora do caminho do desenho
    return v;
}
function ilhasSoltaLonge() {
    const meio = ilhasScroll + H / ilhasK() / 2, longe = H / ilhasK() / 2 + ILHAS_PASSO * 2.5;
    ILHAS.forEach((il, i) => { const v = ilhasVivas[il.chefe]; if (v && Math.abs(ilhaMapaPos(i).y - meio) > longe) ilhaVivaSolta(il.chefe); });
}
function ilhaVivaSolta(id) { const v = ilhasVivas[id]; v.solta = true; if (v.im && v.im.close) v.im.close(); delete ilhasVivas[id]; }
function ilhasSoltaTudo() { for (const id in ilhasVivas) ilhaVivaSolta(id); }
function ilhaPinta(i, im, x, y, w, h) {
    const id = ILHAS[i].chefe, corre = ilhasCorre();
    let v = ilhasVivas[id];
    if (!v && im === ilhasImgs[id] && !corre) v = ilhaVivaPede(id);
    if (v && v.ok && !v.entrou && !corre && (clock - ilhaEntrouT > 0.12 || clock < ilhaEntrouT)) { v.entrou = true; ilhaEntrouT = clock; }
    if (!v || !v.entrou || (corre && !v.im.liso)) { ctx.drawImage(im, x, y, w, h); return; }
    const V = ILHA_VIVA, q = (clock + i * 0.7) / V.seg * V.n % V.n, fw = (v.im.naturalWidth || v.im.width) / V.col, fh = (v.im.naturalHeight || v.im.height) / V.col;
    const fx = V.folga * w / im.naturalWidth, fy = V.folga * h / im.naturalHeight;
    ctx.drawImage(corre ? v.im.liso : vivoLiso(v.im, V.col, V.n, q, fw, fh, w + 2 * fx), x - fx, y - fy, w + 2 * fx, h + 2 * fy);
}
// Com o mapa parado, vai deixando prontas as peças das ilhas que ainda vão aparecer (retrato, ilha sem cor), uma de cada vez
let ilhasPronta = {}, ilhasProntaT = 0, ilhasProntaK = '';
function ilhasAdianta() {
    const k = W + 'x' + H + ILHAS.length;
    if (k !== ilhasProntaK) { ilhasProntaK = k; ilhasPronta = {}; }
    if (ilhasToque || ilhasVel || ilhasCorre() || fecho || (clock - ilhasProntaT < 0.05 && clock >= ilhasProntaT)) return;
    ilhasProntaT = clock;
    const meio = ilhasScroll + H / ilhasK() / 2;
    let i = -1, d = 1e9;
    ILHAS.forEach((il, n) => { const q = Math.abs(ilhaMapaPos(n).y - meio), a = ilhaAberta(n); if (ilhasPronta[il.chefe] !== a && ilhasOk(ilhasImgs[il.chefe]) && q < d) { d = q; i = n; } });
    if (i < 0) { ilhasSoltaLonge(); return; }
    const il = ILHAS[i], a = ilhaAberta(i), r = ilhaTela(i), c = a ? chefeRetrato(il.chefe) : { id: il.chefe };
    ilhasPronta[il.chefe] = a;
    ctx.save(); ctx.globalAlpha = 0.004;                             // invisível: só para deixar pronto
    if (a) ctx.drawImage(ilhasImgs[il.chefe], 0, 0, r.w, r.h); else desenhaFiltrada(ilhasImgs[il.chefe], ILHA_CINZA, 0, 0, r.w, r.h);
    ctx.restore();
    if (c) conqMoldura(104 * r.k, c, a);
}
const ILHA_CINZA = 'grayscale(1) sepia(0.35) brightness(0.72)';
const ilhaProvisoria = new Image(); ilhaProvisoria.src = 'assets/images/menu/ilha-jogar.png';   // enquanto a ilha do chefe não chega
const ilhasOk = im => im && im.complete && im.naturalWidth > 0;

// ---------- Progresso (salvo no aparelho) ----------
// (o texto salvo só é interpretado de novo quando muda: o mapa pergunta isso dezenas de vezes por quadro)
let ilhasVencTxt = null, ilhasVencLista = [], ilhasEstTxt = null, ilhasEstLista = {};
function ilhasVencidas() {
    try {
        const t = localStorage.getItem('pirateIlhas') || '[]';
        if (t !== ilhasVencTxt) { const v = JSON.parse(t); ilhasVencLista = Array.isArray(v) ? v : []; ilhasVencTxt = t; }
        return ilhasVencLista.slice();
    } catch (e) { return []; }
}
function ilhaVencida(i) { return ilhasVencidas().includes(ILHAS[i].chefe); }
function ilhaAberta(i) {   // destravada: todas as de antes foram vencidas
    if (ILHAS_TESTE) return true;
    if (ilhaCap(i) === 1 && !histAbertura2Vista) return false;   // o Cap. 2 só abre depois do prólogo
    const v = ilhasVencidas();
    for (let j = 0; j < i; j++) if (!v.includes(ILHAS[j].chefe)) return false;
    return true;
}
function ilhaDaVez() {     // primeira ilha aberta e ainda não vencida (ou a última, se venceu todas)
    const v = ilhasVencidas();
    for (let i = 0; i < ILHAS.length; i++) if (!v.includes(ILHAS[i].chefe)) return i;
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
let ilhaProgClaro = 1, ilhaProgVis = 0, ilhaProgShown = 0, ilhaProgUlt = null;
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
    // o símbolo do barril manda: a barra clareia enquanto um passa atrás dela
    const passa = enemies.some(e => e.y > -20 && e.y < 82 && e.x > bx - 34 && e.x < bx + bw + 58);
    ilhaProgClaro += ((passa ? 0.42 : 1) - ilhaProgClaro) * Math.min(1, dt * (passa ? 10 : 5));
    ctx.globalAlpha = ilhaProgVis * ilhaProgClaro;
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
    const c = typeof CONQ_CHEFES !== 'undefined' && (CONQ_CHEFES.find(x => x.id === ILHAS[ilhaAtual].chefe) || (LIVRO_ARTE_NOVA[ILHAS[ilhaAtual].chefe] && livroChefeDe(ILHAS[ilhaAtual])));   // (Cap. 2 em diante: conquistas.js)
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
    ilhaGuardaEstrelas(Math.max(1, Math.min(3, Math.floor(lives - livesOuro))));   // só os corações vermelhos contam (o dourado do rum não)
    const v = ilhasVencidas();
    if (!v.includes(ILHAS[ilhaAtual].chefe)) {
        v.push(ILHAS[ilhaAtual].chefe);
        try { localStorage.setItem('pirateIlhas', JSON.stringify(v)); } catch (e) { }
        if (HIST_LIVROS_MEIO[ILHAS[ilhaAtual].chefe]) histMeioPendente = ILHAS[ilhaAtual].chefe;   // livros do meio do capítulo (historia.js)
        ilhasMonta();   // venceu a última do capítulo: o mapa cresce
        if (!ilhaFechaCap(ilhaAtual)) { ilhasNova = ilhaAtual + 1; ilhasNovaT = 0; }   // a próxima destrava com festa no mapa
        else { ilhasNova = -1; histFinalPendente = true; }   // venceu a última: o livro do final abre no mapa (historia.js)
    }
    if (typeof conqJornadaCheck === 'function') conqJornadaCheck();   // Selos da Jornada (conquistas.js)
    return true;
}
// ---------- Estrelas da ilha (2026-12-15) ----------
// corações VERMELHOS no fim da ilha: 3 = 3 estrelas, 2 = 2, 1 = 1 (o dourado do Rum de Vida não conta). Guarda a melhor de cada ilha.
let ilhaEstrelasGanhas = 0, ilhaEstrelasMelhorou = false, ilhaPremioEstrelas = 0;
function ilhasEstrelas() {
    try {
        const t = localStorage.getItem('pirateEstrelas') || '{}';
        if (t !== ilhasEstTxt) { const o = JSON.parse(t); ilhasEstLista = o && typeof o === 'object' ? o : {}; ilhasEstTxt = t; }
        return Object.assign({}, ilhasEstLista);
    } catch (e) { return {}; }
}
function ilhaEstrelas(i) { return ilhasEstrelas()[ILHAS[i].chefe] || 0; }
function ilhasEstrelasTotal(lista) { const o = ilhasEstrelas(); return (lista || ILHAS).reduce((s, il) => s + (o[il.chefe] || 0), 0); }
function ilhaGuardaEstrelas(n) {
    const o = ilhasEstrelas(), id = ILHAS[ilhaAtual].chefe, antes = o[id] || 0;
    ilhaEstrelasGanhas = n; ilhaEstrelasMelhorou = antes > 0 && n > antes;
    ilhaPremioEstrelas = Math.max(0, n - antes) * PREMIO_ESTRELA;   // só estrela nova paga (game.js)
    if (ilhaPremioEstrelas) { wallet += ilhaPremioEstrelas; numSoma('ouro', ilhaPremioEstrelas); save('pirateGold', wallet); }
    if (n > antes) { o[id] = n; try { localStorage.setItem('pirateEstrelas', JSON.stringify(o)); } catch (e) { } }
    for (let k = 0; k < n; k++) setTimeout(() => { sfx('estrela'); vibra(20); }, (ESTRELA_ESPERA + k * ESTRELA_PASSO) * 1000);
    setTimeout(() => sfx('almaLibertada'), (ESTRELA_ESPERA + n * ESTRELA_PASSO + 0.25) * 1000);   // peça nova encaixando no disco (cartão de vitória)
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
        ctx.fillStyle = degradeReto(ctx, 0, y - r, 0, y + r, '#FFE98A', '#E0A21E');
    } else ctx.fillStyle = 'rgba(60,40,25,0.55)';
    ctx.stroke(); ctx.fill();
    if (cheia) { ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.ellipse(x - r * 0.15, y - r * 0.3, r * 0.18, r * 0.1, -0.5, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
}
function estrelasFila(x, y, r, n, pop) {   // 3 estrelas lado a lado; pop(k) devolve a escala da k-ésima (animação)
    if (pop) estrelasPinta(x, y, r, n, pop); else figura('estrelas' + r.toFixed(2) + n, x, y, r * 3.8, r * 1.7, () => estrelasPinta(0, 0, r, n));   // (leve.js)
}
function estrelasPinta(x, y, r, n, pop) {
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
    if (modo === 'historia') { ilhaAtual = i; livroAdivinhaLuta(i); }
    ilhaResultado = null;
    if (modo === 'historia' && i === ilhasNova) ilhasNova = -1;
    bestDificilInicio = bestDificil;
    modosPag = Math.max(0, MODOS.findIndex(m => m.id === modo));   // ao voltar, o livro abre na página do modo jogado
    if (typeof cargaPrioriza === 'function') cargaPrioriza(modo === 'historia' ? [ilhaChefeLuta(i)] : null);   // imagens do chefe passam na frente (carregando.js)
    numSoma('partidas', 1);   // (numeros.js)
    restart();
}

// ---------- Geometria ----------
function ilhasK() { return Math.min(W / ILHAS_MW, H / 900); }
function ilhasAltura() { return ILHAS_TOPO + (ILHAS.length - 1) * ILHAS_PASSO + (capInis.length - 1) * ILHAS_VAO + ILHAS_BASE; }
function ilhaMapaPos(i) {
    const il = ILHAS[i];
    return { x: il.x !== undefined ? il.x : ILHAS_ZIGUE[ilhaNoCap(i) % ILHAS_ZIGUE.length], y: ilhasAltura() - ILHAS_BASE - i * ILHAS_PASSO - ilhaCap(i) * ILHAS_VAO };
}
function capDivisa(c) { return ilhaMapaPos(capInis[c]).y + 270; }   // altura (px do mapa) em que o capítulo c começa
function capVista() {          // capítulo no meio da tela (título, estrelas e livrinho do canto)
    const y = ilhasScroll + H / ilhasK() * 0.55;
    let c = 0; while (c + 1 < capInis.length && y < capDivisa(c + 1)) c++;
    return c;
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
    ilhasRapidoS = null; ilhasSegue = ilhasNova > 0 && ilhasOk(ilhasBarcoImg);
    ilhasScroll = ilhasScrollDe(ilhasSegue ? ilhasNova - 1 : alvo);
    ilhasVel = 0; ilhasToque = null; ilhasNovaT = 0;
    livroAdivinhaMapa();   // ilustrações dos livros que podem abrir daqui (historia.js)
    fecho = null; if (histFinalPendente && ilhaFechaCap(ilhaAtual)) fechoComeca();   // venceu a última ilha: o mapa inteiro ganha cor (reage.js)
}
let ilhasSegue = false;
function ilhasScrollDe(i) { const L = ilhasScrollLim(); return Math.max(L[0], Math.min(L[1], ilhaMapaPos(i).y - (H / ilhasK()) * 0.5)); }   // rolagem com a ilha no meio
function ilhasViagem() { const u = Math.min(1, ilhasNovaT / BARCO_VIAGEM); return u * u * (3 - 2 * u); }                                 // 0 a 1: quanto o barquinho já andou
const ILHA_ABRE = 1.75;        // segundos até a ilha nova se abrir (o barquinho chegando)
function ilhaNovaT(i) { return ilhasNova === i && i > 0 ? ilhasNovaT - ILHA_ABRE : ilhasNova === i ? ilhasNovaT : 99; }   // tempo desde que ela se abriu (negativo = ainda fechada)
// para onde a bolinha abre ao voltar de uma partida
function focoVoltaIlhas() {
    return () => {
        if (modoJogo !== 'historia') return modosFocoVolta();
        if (fecho) return focoIlhaHist(fecho.b)();
        return focoIlhaHist(ilhasNova >= 0 ? ilhasNova : ilhaAtual)();
    };
}

// ---------- Toques (o game.js repassa os eventos quando state === 'ilhas') ----------
function ilhasAperta(x, y) { if (fecho) { fechoPula(); return; } ilhasToque = { x0: x, y0: y, s0: ilhasScroll, ultY: y, ultT: performance.now(), moveu: false }; ilhasVel = 0; }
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
window.addEventListener('wheel', e => { if (typeof state !== 'undefined' && state === 'ilhas' && !transOcupada() && !histPerg && !fecho) ilhasRoda(e.deltaY); }, { passive: true });

function ilhasTap(x, y) {
    if (histPerg) { histPergTap(x, y); return; }   // pergaminho da ilha aberto (historia.js)
    if (typeof jornadaMapaTap === 'function' && jornadaMapaTap(x, y)) return;   // o Viajante (diario.js)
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
let ilhasTrancadaT = -9, ilhasTrancadaI = -1;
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
    if (ilhasNova > 0 && ilhasNovaT === 0 && dt > 0) { sfx('maldicaoSome'); setTimeout(() => sfx('ilhaDestrava'), ILHA_ABRE * 1000); }   // voltou de uma vitória: cor voltando + barquinho navegando
    if (ilhasNova >= 0) ilhasNovaT += dt;
    if (ilhasSegue) {                                    // o mapa acompanha o barquinho, da ilha vencida até a nova
        if (!(ilhasNova > 0) || ilhasToque || ilhasVel || ilhasNovaT > BARCO_VIAGEM + 0.1) ilhasSegue = false;
        else { const e = ilhasViagem(), a = ilhasScrollDe(ilhasNova - 1); ilhasScroll = a + (ilhasScrollDe(ilhasNova) - a) * e; }
    }

    fechoTick(dt);   // fim de capítulo (reage.js)
    ilhasMedeRolagem(dt);
    ilhasFundo();
    ilhasEmBreve();
    ilhasMaldicao();   // mar sombrio que ganha cor a cada ilha vencida
    ilhasOndas();
    ilhasTrilha();
    ilhasFaixaCapitulo();   // por cima da maldição: a fita do capítulo novo fica dourada
    fechoBrilho();
    for (let i = 0; i < ILHAS.length; i++) ilhasDesenhaIlha(i);
    ilhasBarquinho();
    if (typeof jornadaMapaFundo === 'function') jornadaMapaFundo();   // o Viajante num rochedo (diario.js)
    ilhasCabecalho();
    histPergDesenha(dt);   // pergaminho da ilha (historia.js)
    histNoMapa();
    ilhasAdianta();
    if (typeof jornadaMapaTopo === 'function') jornadaMapaTopo();   // avisos de conquista (diario.js)
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

function ilhasFundo() {
    const arte = ilhasOk(ilhasImgs.fundo);
    fundoPronto(ctx, W, H, 'ilhas' + ILHAS.length + arte + ilhasScroll, g => { ilhasPapel(g, arte); mapaCantos(g); });
    mapaLampiao();
}
function ilhasPapel(ctx, arte) {
    ctx.fillStyle = '#1c120b'; ctx.fillRect(0, 0, W, H);
    const k = ilhasK(), x0 = (W - ILHAS_MW * k) / 2;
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
    if (capInis.length > 1) {   // Oceano dos Deuses: da divisa para cima o papel vai puxando para o azul do mar grego
        const y = (capDivisa(1) - ilhasScroll) * k, f = 170 * k;
        if (y > -f) {
            const g = ctx.createLinearGradient(0, y - f, 0, y + f); g.addColorStop(0, 'rgba(40,130,150,0.16)'); g.addColorStop(1, 'rgba(40,130,150,0)');
            ctx.fillStyle = g; ctx.fillRect(x0, 0, ILHAS_MW * k, Math.min(H, y + f));
        }
    }
}

// As ondas de tinta do mapa ficam numa folha separada do papel (scripts/mapa_ondas.py) e correm como mar de verdade:
// cada grupo é desenhado em tirinhas, e uma onda passa por elas. [x, y no papel, linha na folha, largura, altura]
const ILHAS_ONDAS = [[93, 8, 0, 229, 82], [76, 57, 82, 246, 144], [392, 192, 226, 196, 75], [473, 338, 301, 204, 107], [114, 394, 408, 177, 87], [413, 505, 495, 206, 77],
    [52, 592, 572, 185, 72], [534, 678, 644, 171, 89], [167, 757, 733, 193, 108], [421, 888, 841, 201, 76], [77, 987, 917, 220, 93], [437, 1092, 1010, 224, 154]];
const ILHAS_PAPEL_H = 1184;
function ilhasOndas() {
    const im = ilhasImgs.ondas; if (!ilhasOk(im) || !ilhasOk(ilhasImgs.fundo)) return;
    const k = ilhasK(), dpr = canvas.width / W, x0 = (W - ILHAS_MW * k) / 2, L = Math.max(2, Math.round(40 * k * dpr)) / dpr;   // fatia em pixels inteiros: sem emenda
    ctx.save(); const M = ctx.getTransform();
    for (let n = Math.floor(ilhasScroll / ILHAS_PAPEL_H) - 1; n <= Math.floor((ilhasScroll + H / k) / ILHAS_PAPEL_H); n++) ILHAS_ONDAS.forEach(([ox, oy, sy, w, h], i) => {
        const y = (oy + n * ILHAS_PAPEL_H - ilhasScroll) * k; if (y > H + 10 || y + h * k < -10) return;
        const f = i * 2.4 + n * 1.3, anda = Math.sin(clock * 0.35 + f) * 9;          // o grupo todo vai e volta devagar na maré
        const a = Math.round((x0 + (ox - 10) * k) * dpr) / dpr, fim = x0 + (ox + w + 10) * k;
        ctx.globalAlpha = 0.86 + 0.14 * Math.sin(clock * 0.8 + f);
        for (let x = a; x < fim; x += L) {
            const u = (x - x0) / k - ox - anda, e = Math.min(L / k, w - u); if (e <= 0 || u < 0) continue;
            const sobe = q => { const s = q / 30 - clock * 1.9 + f; return (Math.sin(s) * 4.4 + Math.sin(s * 0.47 + 1) * 1.8) * k; }, y0 = sobe(u), c = (sobe(u + L / k) - y0) / L;   // a fatia se inclina até a próxima: linha contínua
            poeM(ctx, M, 1, c, 0, 1, 0, y + y0 - c * x); ctx.drawImage(im, u, sy, e, h, x, 0, e * k, h * k);
        }
    });
    ctx.restore();
}

// trilha tracejada de tinta ligando as ilhas (fraca nas trancadas)
function ilhasTrilha() {
    ctx.save();
    ctx.lineCap = 'round';
    for (let i = 0; i + 1 < ILHAS.length; i++) {
        const a = ilhaMapaPos(i), b = ilhaMapaPos(i + 1);
        const p0 = ilhasTx(a.x, a.y - 20), p3 = ilhasTx(b.x, b.y + 40);
        if (p3.y > H + 40 || p0.y < -40) continue;   // fora da tela
        const meio = ilhasTx((a.x + b.x) / 2 + (i % 2 ? -60 : 60), (a.y + b.y) / 2);
        const nova = ilhasNova === i + 1 && ilhasNovaT < BARCO_VIAGEM, aberta = ilhaAberta(i + 1) && !nova;
        ctx.strokeStyle = aberta ? 'rgba(' + TINTA + ',0.95)' : 'rgba(' + TINTA + ',0.4)';
        ctx.lineWidth = Math.max(3, 7 * p0.k);
        ctx.setLineDash([16 * p0.k, 14 * p0.k]);
        ctx.lineDashOffset = aberta && !ilhaVencida(i + 1) ? -clock * 18 * p0.k : 0;   // a trilha da ilha da vez "anda"
        ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.quadraticCurveTo(meio.x, meio.y, p3.x, p3.y); ctx.stroke();
        if (nova) {                                       // o caminho se desenha na frente do barquinho
            const e = Math.min(1, ilhasViagem() * 1.12), l = (a, b) => a + (b - a) * e, q = { x: l(p0.x, meio.x), y: l(p0.y, meio.y) }, r = { x: l(meio.x, p3.x), y: l(meio.y, p3.y) }, f = { x: l(q.x, r.x), y: l(q.y, r.y) };
            for (const [cor, larg] of [['rgba(255,214,110,0.55)', 16], ['rgba(' + TINTA + ',0.95)', 7]]) { ctx.strokeStyle = cor; ctx.lineWidth = Math.max(3, larg * p0.k); ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.quadraticCurveTo(q.x, q.y, f.x, f.y); ctx.stroke(); }
        }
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
        nevoaBola(ctx, '245,235,215', c.x + ox, c.y + oy, r, 0.55);
    }
    // trilha apagada saindo do Kraken para dentro da névoa
    const k0 = ilhasTx(ult.x + 20, ult.y - 120);
    ctx.strokeStyle = 'rgba(' + TINTA + ',0.35)'; ctx.lineWidth = Math.max(3, 7 * c.k); ctx.lineCap = 'round';
    ctx.setLineDash([16 * c.k, 14 * c.k]);
    ctx.beginPath(); ctx.moveTo(k0.x, k0.y); ctx.quadraticCurveTo(k0.x + 80 * c.k, (k0.y + c.y) / 2, c.x, c.y + 40 * c.k); ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
    const prox = CAPITULOS[capInis.length];
    if (prox && prox.pronto) { ilhasCadeado(c.x, c.y - 52 * c.k, c.k * 1.15); ilhasFita('Capítulo ' + prox.num, { x: c.x, y: c.y + 26 * c.k, k: c.k }, 26); }   // o próximo capítulo, fechado: abre sozinho quando o último chefe cair
    else ilhasFita('Novos capítulos em breve...', c, 26);
}
// a fita de cada capítulo, abaixo da 1ª ilha dele
function ilhasFaixaCapitulo() {
    capInis.forEach((ini, n) => ilhasFita(n ? 'Capítulo ' + (n + 1) + ': ' + CAPITULOS[n].titulo : 'Capítulo 1', ilhasTx(ILHAS_MW / 2, ilhaMapaPos(ini).y + (n ? 265 : 205)), 30));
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
// As Ilhas Amaldiçoadas começam cinzentas e com névoa (a maldição do Kraken). Cada ilha vencida
// devolve a cor ao mar em volta dela; quanto mais ilhas vencidas, mais fraca fica a maldição.
// Vencido o Kraken, o mapa fica todo colorido.
const MALD_FORCA = 0.92, MALD_MIN = 0.45;   // força com 0 ilhas e com 9 ilhas vencidas
const MALD_RAIO = 1.2;                      // raio da cor devolvida, em larguras da ilha
const MALD_REVELA = 1.8;                     // segundos da cor se espalhando na ilha recém-vencida
let maldCanvas = null, maldCtx = null;
// O mapa inteiro sem cor é pintado UMA vez, numa folha comprida, e rolar só muda o pedaço que aparece (antes ele era refeito a
// cada quadro da rolagem, e era isso que dava a travadinha). 'cinza' = sem cor; 'fura' = já com a cor aberta nas ilhas vencidas.
const MALD_SOBRA = 200;        // folga em cima e embaixo: o mapa estica um pouco nas pontas
let maldFolha = { chave: '', cinza: null, fura: null, furaChave: '' };
function maldTela(c, w, h) { c = c || document.createElement('canvas'); c.width = w; c.height = h; return c; }
function maldFolhaCinza() {
    const k = ilhasK(), arte = ilhasOk(ilhasImgs.fundo), F = maldFolha;
    const chave = [W, H, ILHAS.length, arte, typeof idioma !== 'undefined' ? idioma : '', document.fonts ? document.fonts.status : ''].join('|');
    if (chave === F.chave) return F;
    F.chave = chave; F.furaChave = '';
    const tam = Math.ceil(ilhasAltura() * k) + MALD_SOBRA * 2, c = F.cinza = maldTela(F.cinza, Math.round(W), tam), g = c.getContext('2d');
    const era = ctx, eraS = ilhasScroll;
    ctx = g;
    try {
        for (let y = 0; y < tam; y += H) {
            ilhasScroll = (y - MALD_SOBRA) / k;
            g.save(); g.setTransform(1, 0, 0, 1, 0, y); g.beginPath(); g.rect(0, 0, W, H); g.clip();
            ilhasPapel(g, arte); ilhasEmBreve(); g.restore();
        }
    } finally { ctx = era; ilhasScroll = eraS; }
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1;
    g.globalCompositeOperation = 'saturation'; g.fillStyle = '#808080'; g.fillRect(0, 0, c.width, tam);       // sem cor...
    g.globalCompositeOperation = 'source-over'; g.fillStyle = 'rgba(28,34,52,0.42)'; g.fillRect(0, 0, c.width, tam);   // ...e num tom frio de assombração
    return F;
}
let maldCantosCv = null, maldFeito = '', maldFeitoT = -9;
function maldCantos(w, h) {
    if (!maldCantosCv || maldCantosCv.width !== w || maldCantosCv.height !== h) { maldCantosCv = maldTela(maldCantosCv, w, h); mapaCantos(maldCantosCv.getContext('2d')); }
    return maldCantosCv;
}
// apaga a maldição em volta das ilhas vencidas (e nos capítulos já livres); alt = altura da folha
function maldFura(m, venc, recem, cUlt, ini, alt) {
    const divisa = cUlt ? ilhasTx(0, capDivisa(cUlt)).y : Infinity, fd = 170 * ilhasK();
    m.globalCompositeOperation = 'destination-out';
    if (divisa < alt + fd && !(fecho && fecho.b < ini)) {             // da divisa para baixo: capítulo já livre
        const g = m.createLinearGradient(0, divisa - fd, 0, divisa + fd); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)');
        m.fillStyle = g; m.fillRect(0, divisa - fd, W, alt - divisa + fd + 4);
    }
    for (let i = 0; i < ILHAS.length; i++) {
        if (!venc[i] || (fecho && i === fecho.b + fecho.n)) continue;
        const r = ilhaTela(i);
        if (r.y < -r.h * 2 || r.y > alt + r.h * 2) continue;
        let u = 1;
        if (i === recem && !ilhaFechaCap(i)) { u = Math.min(1, ilhasNovaT / MALD_REVELA); u = 1 - Math.pow(1 - u, 3); }
        if (u <= 0) continue;
        const R = r.w * MALD_RAIO * u, cy = r.y + r.h * 0.1;
        const g = m.createRadialGradient(r.x, cy, R * 0.3, r.x, cy, R);
        g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.5, 'rgba(0,0,0,0.8)'); g.addColorStop(1, 'rgba(0,0,0,0)');
        m.fillStyle = g; m.beginPath(); m.arc(r.x, cy, R, 0, Math.PI * 2); m.fill();
        // e no caminho até a ilha vencida antes dela, para a cor virar uma rota só
        if (i > 0 && venc[i - 1]) {
            const a = ilhaMapaPos(i - 1), b = ilhaMapaPos(i);
            const p0 = ilhasTx(a.x, a.y - 20), p3 = ilhasTx(b.x, b.y + 40), meio = ilhasTx((a.x + b.x) / 2 + ((i - 1) % 2 ? -60 : 60), (a.y + b.y) / 2);
            for (let k = 1; k < 8; k++) {
                const t = k / 8 * u, x = (1 - t) * (1 - t) * p0.x + 2 * (1 - t) * t * meio.x + t * t * p3.x, y = (1 - t) * (1 - t) * p0.y + 2 * (1 - t) * t * meio.y + t * t * p3.y;
                nevoaBola(m, '0,0,0', x, y, r.w * 0.55, 0.55);
            }
        }
    }
}
function ilhasMaldicao() {
    const venc = ILHAS.map((il, i) => ilhaVencida(i));
    const n = venc.filter(Boolean).length;
    const recem = ilhasNova > 0 ? ilhasNova - 1 : -1;   // acabou de vencer: a cor vem se espalhando
    if (n >= ILHAS.length && recem < 0 && !fecho) return;          // tudo vencido: mapa livre da maldição
    const cUlt = capInis.length - 1, ini = capInis[cUlt], tam = ILHAS.length - ini, nCap = Math.max(0, n - ini);   // a maldição é a do último capítulo aberto (os de antes já estão livres)
    const divisa = cUlt ? ilhasTx(0, capDivisa(cUlt)).y : Infinity, fd = 170 * ilhasK();
    if (divisa < -fd && !fecho) return;                            // só o capítulo já livre está na tela
    const forca = fecho ? 0.85 : nCap >= tam ? MALD_MIN : MALD_FORCA - (MALD_FORCA - MALD_MIN) * nCap / Math.max(1, tam - 1);
    const cw = Math.max(1, Math.round(W)), chh = Math.max(1, Math.round(H)), k = ilhasK();
    if (!maldCanvas) { maldCanvas = document.createElement('canvas'); maldCtx = maldCanvas.getContext('2d'); }
    if (maldCanvas.width !== cw || maldCanvas.height !== chh) { maldCanvas.width = cw; maldCanvas.height = chh; }
    const F = maldFolhaCinza(), mexe = fecho || (recem >= 0 && ilhasNovaT < MALD_REVELA);   // mexe: a cor está se espalhando agora
    if (!mexe) {
        const fk = venc.join();
        if (F.furaChave !== fk) {                                       // abre a cor nas ilhas vencidas, no mapa inteiro de uma vez
            F.furaChave = fk; F.fura = maldTela(F.fura, F.cinza.width, F.cinza.height);
            const g = F.fura.getContext('2d'), eraS = ilhasScroll;
            g.drawImage(F.cinza, 0, 0); ilhasScroll = -MALD_SOBRA / k;
            maldFura(g, venc, -1, cUlt, ini, F.fura.height); ilhasScroll = eraS;
        }
    }
    const m = maldCtx, sy = ilhasScroll * k + MALD_SOBRA, mk = F.chave + '|' + F.furaChave + '|' + sy;
    if (mexe || mk !== maldFeito || clock - maldFeitoT > 0.05 || clock < maldFeitoT) {   // mapa parado: a névoa anda tão devagar que 20 vezes por segundo bastam
    maldFeito = mexe ? '' : mk; maldFeitoT = clock;
    m.setTransform(1, 0, 0, 1, 0, 0); m.globalAlpha = 1;
    m.globalCompositeOperation = 'copy';
    m.drawImage(mexe ? F.cinza : F.fura, 0, -sy);
    m.globalCompositeOperation = 'source-atop';                         // só onde ainda há maldição
    m.drawImage(maldCantos(cw, chh), 0, 0);
    for (let n = 0; n < 6; n++) {                                       // névoa arrastando pelo mapa
        const x = W * (((n * 0.37 + clock * (0.012 + n * 0.003)) % 1.4) - 0.2), y = H * (0.12 + n * 0.16) + Math.sin(clock * 0.3 + n) * 20;
        nevoaBola(m, '200,205,220', x, y, Math.max(W, 260) * (0.35 + (n % 3) * 0.08), 0.22);
    }
    if (mexe) maldFura(m, venc, recem, cUlt, ini, H);
    m.globalCompositeOperation = 'destination-out';
    if (fecho) fechoApaga(m);
    m.globalCompositeOperation = 'source-over';
    }
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = forca;
    ctx.drawImage(maldCanvas, 0, 0, canvas.width, canvas.height);
    ctx.restore();
    // brilho dourado da cor chegando na ilha recém-vencida
    if (recem >= 0 && !ilhaFechaCap(recem) && ilhasNovaT < MALD_REVELA + 0.6) {
        const r = ilhaTela(recem), u = Math.min(1, ilhasNovaT / MALD_REVELA), cy = r.y + r.h * 0.1;
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - ilhasNovaT / (MALD_REVELA + 0.6)) * 0.8;
        ctx.strokeStyle = '#FFE9A8'; ctx.lineWidth = 5 * r.k;
        ctx.beginPath(); ctx.arc(r.x, cy, r.w * MALD_RAIO * (1 - Math.pow(1 - u, 3)) * 0.85, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
    }
}

// Nuvens da maldição (nuvens.webp, recorte em reestruturacao/mapa-nuvens/corta.py): cercam cada ilha trancada e, quando o chefe
// de antes cai, se afastam para os lados e somem. A última ilha de cada capítulo tem a nuvem da caveira.
const NUVENS = [[2, 359, 204], [210, 374, 195], [409, 334, 185], [598, 352, 191], [793, 272, 159], [956, 364, 184]];   // [linha, largura, altura] na folha
function ilhaNuvens(i, r, u) {   // u: 0 = fechada, 1 = já se abriu
    const im = ilhasImgs.nuvens; if (!ilhasOk(im) || u >= 1) return;
    const e = 1 - (1 - u) * (1 - u), par = i % 2, v = par ? -1 : 1;
    // [nuvem, x, y, largura (em ilhas), espelhada, para onde foge]
    const L = [[par ? 1 : 0, 0.03 * v, -0.27, 0.6, par, 0, -1], [2, -0.36, 0.22, 0.6, 0, -1, 0.25], [3, 0.37, 0.16, 0.62, 0, 1, 0.15]];
    if (ilhaFechaCap(i)) L[0] = [5, 0, -0.26, 0.74, 0, 0, -1];
    ctx.save();
    const era = ctx.globalAlpha;
    L.forEach(([q, x, y, l, esp, fx, fy], n) => {
        const [sy, sw, sh] = NUVENS[q], f = i * 1.9 + n * 2.1, w = l * r.w * (1 + 0.25 * e), h = w * sh / sw;
        const inf = Math.sin(clock * 0.9 + f) * 0.025;                       // incha e desincha devagar
        ctx.save();
        ctx.globalAlpha = era * 0.94 * Math.min(1, (1 - e) * 1.6);
        ctx.translate(r.x + (x + fx * e * 0.75 + Math.sin(clock * 0.45 + f) * 0.028) * r.w, r.y + (y + fy * e * 0.7 + Math.sin(clock * 0.6 + f * 1.3) * 0.02) * r.h);
        ctx.scale((esp ? -1 : 1) * (1 + inf), 1 - inf);
        ctx.drawImage(im, 2, sy, sw, sh, -w / 2, -h / 2, w, h);
        ctx.restore();
    });
    ctx.restore();
}
function ilhasDesenhaIlha(i) {
    const r = ilhaTela(i);
    if (r.y < -r.h || r.y > H + r.h) return;
    const tn = ilhaNovaT(i), abrindo = tn < 1.6;   // acabou de ser alcançada: a névoa se abre
    const vencida = ilhaVencida(i), aberta = ilhaAberta(i) && tn >= 0, daVez = aberta && !vencida;
    const c = aberta ? chefeRetrato(ILHAS[i].chefe) : { id: ILHAS[i].chefe };
    let esc = 1;
    if (daVez) esc = 1 + Math.sin(clock * 3) * 0.02;
    if (tn >= 0 && tn < 0.7) esc = 0.85 + 0.15 * easeBack(tn / 0.7);   // acabou de destravar: "pula"
    esc *= fechoEscala(i);
    if (ilhasTrancadaI === i && clock - ilhasTrancadaT < 0.4) r.x += Math.sin((clock - ilhasTrancadaT) * 60) * 5;   // trancada: treme

    // brilho em volta da ilha da vez
    if (daVez) {
        nevoaBola(ctx, '255,225,140', r.x, r.y + r.h * 0.2, r.w * 0.75, 0.35 + 0.15 * Math.sin(clock * 3));
    }
    // ilha
    const im = ilhaImg(i), w = r.w * esc, h = r.h * esc;
    if (ilhasOk(im)) {
        if (aberta) ilhaPinta(i, im, r.x - w / 2, r.y - h / 2, w, h);
        else desenhaFiltrada(im, ILHA_CINZA, r.x - w / 2, r.y - h / 2, w, h);
    }
    if (aberta && abrindo && tn < 0.6 && ilhasOk(im)) { ctx.save(); ctx.globalAlpha = 1 - tn / 0.6; desenhaFiltrada(im, ILHA_CINZA, r.x - w / 2, r.y - h / 2, w, h); ctx.restore(); }   // a cor chega
    if (fecho && i === fecho.b + fecho.n && fechoDesde(i) < 0.5 && ilhasOk(im)) { ctx.save(); ctx.globalAlpha = 1 - Math.max(0, fechoDesde(i)) * 2; desenhaFiltrada(im, ILHA_CINZA, r.x - w / 2, r.y - h / 2, w, h); ctx.restore(); }
    // névoa nas trancadas
    if (aberta && abrindo) {                             // ela se abre em volta da ilha
        const u = tn / 1.6, e = 1 - (1 - u) * (1 - u);
        for (let n = 0; n < 9; n++) {
            const a = n * 0.698 + i, x = r.x + Math.cos(a) * r.w * (0.12 + 0.75 * e), y = r.y + r.h * 0.12 + Math.sin(a) * r.h * (0.1 + 0.55 * e), R = r.w * (0.42 - 0.14 * u);
            nevoaBola(ctx, '240,233,218', x, y, R, 0.5 * (1 - u));
        }
    }
    if (!aberta) {
        for (let n = 0; n < 3; n++) {
            const ox = Math.sin(clock * 0.4 + i + n * 2) * r.w * 0.18, oy = r.h * (0.05 + n * 0.12);
            nevoaBola(ctx, '235,228,212', r.x + ox, r.y + oy, r.w * 0.45, 0.45);
        }
    }
    // rabisco vermelho do Viajante nas ilhas que faltam (historia.js)
    if (!vencida && typeof histRabisco === 'function') histRabisco(r.x, r.y, w, h, r.k, i);
    if (!aberta || abrindo) ilhaNuvens(i, r, aberta ? tn / 1.6 : 0);
    // retrato do chefe (com "?" enquanto a ilha está trancada)
    const ms = 104 * r.k, mx = r.x - r.w * 0.36, my = r.y - r.h * 0.3;
    if (c && typeof conqDesenhaChefe === 'function') conqDesenhaChefe(mx, my, ms, c, aberta);
    // número da ilha
    const nr = 15 * r.k + 4;
    figura('ilhaN' + aberta + nr.toFixed(2), mx + ms * 0.36, my + ms * 0.34, nr + 3, nr + 3, () => {
        ctx.fillStyle = aberta ? '#7a1c14' : '#5a4a3a'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(0, 0, nr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    uiTxt(String(ilhaNoCap(i) + 1), mx + ms * 0.36, my + ms * 0.35, Math.round(17 * r.k + 5), '#F6EBC8', '#2a1a10', FONTE_NUM, 3);
    // cadeado / selo de conquista / seta da vez
    if (!aberta) ilhasCadeado(r.x, r.y + r.h * 0.05, r.k);
    else if (vencida) histPeca(r.x + r.w * 0.42, r.y - r.h * 0.12, 40 * r.k, ilhaNoCap(i));   // fragmento do disco achado (historia.js)
    else if (!ilhasOk(ilhasBarcoImg)) {   // sem o barquinho: seta de tinta
        const by = r.y - r.h * 0.5 - 14 * r.k + Math.sin(clock * 5) * 7 * r.k;
        ilhasSeta(r.x + r.w * 0.12, by, r.k);
    }
    if (aberta && tn < 0.8) { ctx.save(); ctx.globalAlpha = 1 - tn / 0.8; ctx.translate(r.x, r.y + r.h * 0.05 + (260 * tn * tn - 60 * tn) * r.k); ctx.rotate(tn * 1.3); ilhasCadeado(0, 0, r.k); ctx.restore(); }   // o cadeado cai
    // estrelas da ilha vencida (a melhor partida)
    if (vencida) estrelasFila(r.x, r.y + r.h * 0.5 - 24 * r.k, 11 * r.k + 3, ilhaEstrelas(i));
    // nome
    const nome = ilhaChefeNome(i) || ILHAS[i].chefe;
    uiTxt(nome, r.x, r.y + r.h * 0.5 + 16 * r.k, Math.max(15, Math.round(25 * r.k)), aberta ? '#F6EBC8' : '#CFC3A8', '#2a1a10', FONTE_TXT, 5);
    // destravou agora
    if (tn >= 0 && tn < 3) {
        const u = tn / 3;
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

const cadeadoImg = new Image(); cadeadoImg.src = 'assets/images/interface/cadeado.png';
function ilhasCadeado(x, y, k) {   // capítulo, ilha ou modo fechado (se a arte não carregar, desenha no código)
    const s = 26 * k + 6;
    if (ilhasOk(cadeadoImg)) { const h = s * 2.15, w = h * cadeadoImg.naturalWidth / cadeadoImg.naturalHeight; ctx.drawImage(cadeadoImg, x - w / 2, y - h / 2, w, h); return; }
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
    if (fecho) { const f = fechoPonto(fecho.v); x = f.x; y = f.y; if (!f.ultimo) { olha = f.dir; inc = 0.06; } }   // refaz a rota inteira (reage.js)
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
    const V = ilhasBotaoVolta(), titulo = CAPITULOS[ilhasCapTitulo()].titulo, livre = W - 2 * (V.x + V.r + 8);
    let tam = Math.min(W * 0.09, 38);
    ctx.font = tam + 'px ' + FONTE_TXT;
    const larg = ctx.measureText(typeof tr === 'function' ? tr(titulo) : titulo).width + 7;
    if (larg > livre) tam *= livre / larg;
    ctx.save(); ctx.globalAlpha = capTit.a;
    uiTxt(titulo, W / 2, 44, tam, '#FFE9A8', '#2a1a10', FONTE_TXT, 7);
    ctx.restore();
    ilhasPlacaCapitulo(W / 2, 78);   // "Capítulo 1  ★ 5/30" numa plaquinha só, sob o título
    uiRedondo(V.x, V.y, V.r, false);
    ilhasSetaVolta(V.x, V.y, V.r);
    histDesenhaBotaoLivro();   // reler a abertura (historia.js)
}
let capTit = { c: -1, a: 1, t: 0 };   // título do capítulo na tela: apaga e acende ao passar de um para o outro
function ilhasCapTitulo() {
    const v = capVista(), dt = Math.min(0.1, Math.max(0, clock - capTit.t)); capTit.t = clock;
    if (capTit.c < 0 || capTit.c >= capInis.length || dt >= 0.1) { capTit.c = v; capTit.a = 1; }
    if (capTit.c !== v) { capTit.a -= dt * 6; if (capTit.a <= 0) { capTit.a = 0; capTit.c = v; } } else capTit.a = Math.min(1, capTit.a + dt * 6);
    return capTit.c;
}
function ilhasPlacaCapitulo(cx, cy) {   // capítulo + estrelas do capítulo, longe do mapa e dos botões
    const cap = 'Capítulo ' + (capTit.c + 1), L = CAPITULOS[capTit.c].ilhas, tot = ilhasEstrelasTotal(L) + '/' + L.length * 3;
    const fc = Math.min(W * 0.04, 16), fn = 16, er = 9, gap = 14;
    ctx.font = fc + 'px ' + FONTE_TXT; const wc = ctx.measureText(cap).width;
    ctx.font = fn + 'px ' + FONTE_NUM; const wn = ctx.measureText(tot).width;
    const wTot = wc + gap + er * 2 + 5 + wn, ph = 28, pw = wTot + 30, x0 = cx - wTot / 2;
    figura('placaCap' + pw.toFixed(1) + '|' + wc.toFixed(1), cx, cy, pw / 2 + 3, ph / 2 + 3, () => {
        ctx.fillStyle = 'rgba(30,16,6,0.78)'; rrect(-pw / 2, -ph / 2, pw, ph, ph / 2); ctx.fill();
        ctx.strokeStyle = 'rgba(232,201,138,0.75)'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.strokeStyle = 'rgba(232,201,138,0.45)'; ctx.lineWidth = 1;   // risquinho entre o capítulo e as estrelas
        ctx.beginPath(); ctx.moveTo(x0 - cx + wc + gap / 2, -7); ctx.lineTo(x0 - cx + wc + gap / 2, 7); ctx.stroke();
    });
    uiTxt(cap, x0 + wc / 2, cy + 1, fc, '#E8C98A', '#2a1a10', FONTE_TXT, 4);
    figura('estrela1', x0 + wc + gap + er, cy, er + 3, er + 3, () => estrelaDesenha(0, 0, er, true));   // sempre dourada: apagada sumia no fundo escuro
    uiTxt(tot, x0 + wc + gap + er * 2 + 5 + wn / 2, cy + 1, fn, '#FFE9A8', '#2a1a10', FONTE_NUM, 4);
}
function ilhasSetaVolta(x, y, r) {   // seta para a esquerda (voltar)
    figura('setaVolta' + r, x, y, r * 0.7, r * 0.7, () => ilhasSetaVoltaPinta(r));
}
function ilhasSetaVoltaPinta(r) {
    const k = r / 32;
    ctx.save();
    ctx.fillStyle = '#F6EBC8'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(14 * k, -6 * k); ctx.lineTo(-2 * k, -6 * k); ctx.lineTo(-2 * k, -15 * k); ctx.lineTo(-16 * k, 0);
    ctx.lineTo(-2 * k, 15 * k); ctx.lineTo(-2 * k, 6 * k); ctx.lineTo(14 * k, 6 * k); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
}

// ============================================================
// ESCOLHA DE MODO (state 'modos'): um livro aberto por cima do mapa do tesouro,
// três cards (um por modo): ilustração à esquerda; nome, texto, recorde e "Zarpar!" à direita.
// Toque no card zarpa. Usa FONTE_LIVRO/livroLinhas do conquistas.js.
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
for (const m of MODOS) m.im = ilhasLoadModo('modo-' + m.id + '.jpg');
function ilhasLoadModo(nome) { const im = new Image(); im.src = 'assets/images/modos/' + nome; return im; }
let modosPag = 0, modosUltimo = 0, modosAvisoT = -9;   // modosPag = último modo jogado
function modoAberto(id) { return id === 'historia' || infinitoAberto(); }

// três cards empilhados (pedido dele 15/12: o livro ficava esquisito). Toque no card = zarpar.
function modosGeom() {
    const cw = Math.min(W * 0.9, 460), topo = Math.max(84, H * 0.12), base = H - Math.max(24, H * 0.04);
    const gap = Math.min(18, H * 0.02);
    const ch = Math.min(220, (base - topo - gap * 2) / 3);
    const y0 = topo + ((base - topo) - (ch * 3 + gap * 2)) / 2;
    const cards = MODOS.map((m, i) => ({ x: (W - cw) / 2, y: y0 + i * (ch + gap), w: cw, h: ch }));
    return { cards: cards, close: { x: (W + cw) / 2 - 16, y: Math.max(38, topo - 44), r: 20 }, tituloY: Math.max(38, topo - 44) };
}
let modosAbriuEm = 0, modosAvisoI = -1;
function modosTap(x, y) {
    const G = modosGeom();
    if (Math.hypot(x - G.close.x, y - G.close.y) < G.close.r + 12) { modosFecha(); return; }
    for (let i = 0; i < MODOS.length; i++) {
        const C = G.cards[i], m = MODOS[i];
        if (x > C.x && x < C.x + C.w && y > C.y && y < C.y + C.h) {
            if (!modoAberto(m.id)) { sfx('erro'); modosAvisoT = clock; modosAvisoI = i; return; }
            modosPag = i;
            const foco = () => ({ x: C.x + C.w / 2, y: C.y + C.h / 2, r: C.w * 0.5 });
            if (m.id === 'historia') { histEntra(foco); sfx('toque'); }   // 1ª vez: livro da abertura (historia.js)
            else { trocaTela('play', 'iris', () => ilhaComeca(m.id), { foco: foco }); sfx('toque'); sfx('zarpar'); }
            return;
        }
    }
    modosFecha();   // tocou fora dos cards
}
function modosFecha() { trocaTela('menu', 'iris', null, { focoNovo: focoIlha('play') }); sfx('toque'); sfx('voltaMapa'); }
// ponto de onde a bolinha abre ao voltar de uma partida: o card do modo jogado
function modosFocoVolta() { const C = modosGeom().cards[Math.min(modosPag, MODOS.length - 1)]; return { x: C.x + C.w / 2, y: C.y + C.h / 2 }; }

function modosDesenha() {
    mapMenuDraw();
    const agora = performance.now() / 1000;
    if (!modosUltimo || agora - modosUltimo > 0.5) modosAbriuEm = agora;   // tela acabou de abrir: cards entram
    modosUltimo = agora;
    ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fillRect(0, 0, W, H); botoesZera();
    const G = modosGeom();
    uiTxt('Escolha o modo', W / 2, G.tituloY, Math.min(W * 0.08, 32), '#FFE9A8', '#2a1a10', FONTE_TXT, 7);
    for (let i = 0; i < MODOS.length; i++) {
        const u = Math.max(0, Math.min(1, (agora - modosAbriuEm - i * 0.07) / 0.35)), e = 1 - Math.pow(1 - u, 3);
        if (u <= 0) continue;
        ctx.save();
        ctx.globalAlpha = e;
        ctx.translate(0, (1 - e) * 40);
        modosCard(i, G.cards[i]);
        ctx.restore();
    }
    uiBotaoFechar(G.close.x, G.close.y, G.close.r);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

function modosCard(i, C0) {
    const m = MODOS[i], aberto = modoAberto(m.id);
    const treme = (modosAvisoI === i && clock - modosAvisoT < 0.4) ? Math.sin((clock - modosAvisoT) * 60) * 5 : 0;
    const C = { x: C0.x + treme, y: C0.y, w: C0.w, h: C0.h }, rad = 14;
    // sombra + moldura de madeira
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; rrect(C.x + 3, C.y + 6, C.w, C.h, rad); ctx.fill();
    const g = ctx.createLinearGradient(0, C.y, 0, C.y + C.h);
    if (aberto) { g.addColorStop(0, '#7a3a1a'); g.addColorStop(1, '#4a1f0e'); } else { g.addColorStop(0, '#5a5650'); g.addColorStop(1, '#3a3732'); }
    ctx.fillStyle = g; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 4;
    rrect(C.x, C.y, C.w, C.h, rad); ctx.fill(); ctx.stroke();
    // ilustração à esquerda
    const pad = 7, iw = Math.min(C.h - pad * 2, C.w * 0.4), ih = C.h - pad * 2, ix = C.x + pad, iy = C.y + pad;
    ctx.save();
    rrect(ix, iy, iw, ih, rad - 4); ctx.clip();
    if (ilhasOk(m.im)) {
        const sc = Math.max(iw / m.im.naturalWidth, ih / m.im.naturalHeight), w = m.im.naturalWidth * sc, h = m.im.naturalHeight * sc;
        if (aberto) ctx.drawImage(modoVivo(m.im, m.id, w), ix + (iw - w) / 2, iy + (ih - h) / 2, w, h);
        else desenhaFiltrada(m.im, 'grayscale(1) brightness(0.6)', ix + (iw - w) / 2, iy + (ih - h) / 2, w, h);
    } else {
        ctx.fillStyle = '#E8D3A0'; ctx.fillRect(ix, iy, iw, ih);
        const cx = ix + iw / 2, cy = iy + ih / 2, raio = Math.min(iw, ih) * 0.38;
        if (m.id === 'historia') {
            const im = ilhaImg(Math.min(ilhaDaVez(), ILHAS.length - 1));
            if (ilhasOk(im)) { const s2 = (raio * 2.2) / im.naturalWidth; ctx.drawImage(im, cx - im.naturalWidth * s2 / 2, cy - im.naturalHeight * s2 / 2, im.naturalWidth * s2, im.naturalHeight * s2); }
        } else modosIconeRedemoinho(cx, cy, raio, aberto, m.id === 'dificil');
    }
    ctx.restore();
    ctx.strokeStyle = aberto ? '#E0B341' : '#8a8478'; ctx.lineWidth = 2; rrect(ix, iy, iw, ih, rad - 4); ctx.stroke();
    if (!aberto) ilhasCadeado(ix + iw / 2, iy + ih / 2, 0.8);
    // lado direito: papel com nome, texto e recorde
    const px = ix + iw + pad, pw = C.x + C.w - pad - px, py = iy, ph = ih;
    const gp = ctx.createLinearGradient(0, py, 0, py + ph);
    gp.addColorStop(0, aberto ? '#F4E4BC' : '#DCD6CA'); gp.addColorStop(1, aberto ? '#DCC28A' : '#B8B2A6');
    ctx.fillStyle = gp; rrect(px, py, pw, ph, rad - 4); ctx.fill();
    const cx = px + pw / 2, inner = pw * 0.9;
    let ts = Math.min(22, ph * 0.14);
    ctx.font = ts + 'px ' + FONTE_TXT;
    const tw = ctx.measureText(m.nome).width; if (tw > inner) ts *= inner / tw;
    const nomeY = py + ph * 0.05 + ts * 0.6;
    uiTxt(m.nome, cx, nomeY, ts, aberto ? '#6a1a0e' : '#4a463e', '#F4E6BC', FONTE_TXT, 2);
    // recorde / estrelas: linha própria logo abaixo do nome
    let info = '';
    if (m.id === 'historia') info = '★ ' + ilhasEstrelasTotal() + '/' + ILHAS.length * 3;
    else if (aberto) info = 'Recorde: ' + (m.id === 'dificil' ? bestDificil : best);
    const infoS = Math.min(14, ph * 0.085), infoY = nomeY + ts * 0.62 + infoS * 0.75;
    if (info) {
        ctx.font = infoS + 'px ' + FONTE_NUM;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#6a4220';
        ctx.fillText(info, cx, infoY);
    }
    // botão Zarpar largo no rodapé do card
    const rodH = Math.min(32, ph * 0.19), rodY = py + ph - rodH - 6, rodX = px + (pw - inner) / 2;
    // texto do meio (diminui a letra até caber)
    const texto = aberto ? m.texto : 'Vença a primeira ilha do Modo História para abrir este modo.';
    const top = (info ? infoY + infoS * 0.8 : nomeY + ts * 0.75), areaH = rodY - top - 6;
    let fs = Math.min(15, pw * 0.075), linhas, lh;
    for (let k = 0; k < 16; k++) {
        ctx.font = (aberto ? '' : 'italic ') + fs + 'px ' + FONTE_LIVRO;
        linhas = livroLinhas(texto, inner); lh = fs * 1.2;
        if (linhas.length * lh <= areaH) break;
        fs *= 0.93;
    }
    ctx.font = (aberto ? '' : 'italic ') + fs + 'px ' + FONTE_LIVRO;
    ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    ctx.fillStyle = aberto ? '#3a2410' : '#5a5448';
    const ty = top + Math.max(0, (areaH - linhas.length * lh) / 2);
    linhas.forEach((l, n) => ctx.fillText(l, rodX, ty + n * lh));
    const gz = ctx.createLinearGradient(0, rodY, 0, rodY + rodH);
    if (aberto) { gz.addColorStop(0, '#B07A44'); gz.addColorStop(1, '#5E381C'); } else { gz.addColorStop(0, '#9a948a'); gz.addColorStop(1, '#5e5a52'); }
    if (aberto && placaPinta(rodX, rodY, inner, rodH)) botaoMarca(rodX, rodY, inner, rodH, 7);   // arte (placas.js)
    else {
    ctx.fillStyle = 'rgba(20,10,4,0.3)'; rrect(rodX + 1, rodY + 3, inner, rodH, 9); ctx.fill();
    ctx.fillStyle = gz; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 2;
    rrect(rodX, rodY, inner, rodH, 9); ctx.fill(); ctx.stroke(); if (aberto) botaoMarca(rodX, rodY, inner, rodH, 9);
    ctx.strokeStyle = aberto ? '#E0B341' : '#8a8478'; ctx.lineWidth = 1.5; rrect(rodX + 3, rodY + 3, inner - 6, rodH - 6, 7); ctx.stroke();
    }
    let zs = Math.min(19, rodH * 0.6); ctx.font = zs + 'px ' + FONTE_TXT; zs *= Math.min(1, inner * 0.8 / ctx.measureText('Zarpar!').width);
    uiTxt('Zarpar!', rodX + inner / 2, rodY + rodH / 2 + 1, zs, aberto ? '#FFE9A8' : '#C9C3B6', aberto ? '#2a1a10' : '#4a463e', FONTE_TXT, 4);   // fechado: só cinza (o cadeado já está na ilustração)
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
