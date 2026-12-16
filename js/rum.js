// ======================================================
//  RUNS
//  Garrafas compradas na Taverna. Ficam no convés, perto do canhão.
//  Toque na garrafa e o capitão bebe na hora:
//    Rum de Vida  -> +1 coração
//    Rum de Tempo -> câmera lenta por alguns segundos
//    Rum de Ouro  -> ouro em dobro por alguns segundos (x4 junto com o Modo Ouro)
//    Rum de Vigor -> cada inimigo estourado solta um raio que estoura o mais próximo
//  Só dá para tomar 1 de cada tipo por partida.
//  (carregue ANTES do game.js; usa ctx, W, H, clock, lives, sfx... do game.js)
// ======================================================

// ---------- Ajustes (mexa aqui para equilibrar) ----------
const RUNS = {
    vida:  { nome: 'Rum de Vida',  preco: 200, cor: '#B3261E', cor2: '#E25B4A', simbolo: 'coracao' },
    tempo: { nome: 'Rum de Tempo', preco: 250, cor: '#1F4E8C', cor2: '#4F8BD6', simbolo: 'ampulheta' },
    ouro:  { nome: 'Rum de Ouro',  preco: 350, cor: '#B9801A', cor2: '#F2C14E', simbolo: 'moeda' },
    vigor: { nome: 'Rum de Vigor', preco: 400, cor: '#1E7A2E', cor2: '#5BD06A', simbolo: 'raio' }
};
const RUM_VIDA_MAX = 4;         // com o Rum de Vida dá para ficar com até 4 corações
const RUM_ORDEM = ['vida', 'tempo', 'ouro', 'vigor'];
const RUM_TEMPO_DUR = 8;        // segundos de câmera lenta
const RUM_TEMPO_VEL = 0.5;      // velocidade do jogo na câmera lenta (0.5 = metade)
const RUM_OURO_DUR = 20;        // segundos de ouro em dobro
const RUM_OURO_MULT = 2;
const RUM_VIGOR_DUR = 12;       // segundos de raios em cadeia
const RUM_RAIO_T = 0.14;        // quanto o raio demora para chegar no próximo inimigo

// arte (opcional): assets/images/taverna/rum-vida.png, rum-tempo.png, rum-ouro.png
// sem a arte, a garrafa é desenhada pelo código
const rumImgs = {};
for (const t of RUM_ORDEM) { rumImgs[t] = new Image(); rumImgs[t].src = 'assets/images/taverna/rum-' + t + '.png'; }
const rumOk = im => im && im.complete && im.naturalWidth > 0;

// ---------- estoque (fica salvo no aparelho) ----------
const rumEstoque = {};
for (const t of RUM_ORDEM) { try { rumEstoque[t] = Number(localStorage.getItem('pirateRum_' + t)) || 0; } catch (e) { rumEstoque[t] = 0; } }
function rumSalva(t) { try { localStorage.setItem('pirateRum_' + t, rumEstoque[t]); } catch (e) { } }

// ---------- estado da partida ----------
let rumUsado = {}, rumTempoT = 0, rumOuroT = 0, rumVigorT = 0, rumGole = null;   // rumGole: animação do gole
let rumRaios = [];             // raios do Rum de Vigor: { de: {x,y}, alvo, t, feito }
function rumReset() { rumUsado = {}; rumTempoT = 0; rumOuroT = 0; rumVigorT = 0; rumGole = null; rumRaios = []; }

// chamado pelo loop do game.js com o tempo real; devolve o tempo que o jogo deve andar
function rumTick(dt) {
    if (state !== 'play' || paused || over) return dt;
    const tempoAntes = rumTempoT;
    rumTempoT = Math.max(0, rumTempoT - dt);
    if (tempoAntes > 0 && rumTempoT === 0) sfx('camaraLentaFim');   // acabou a câmera lenta
    const ouroAntes = rumOuroT;
    rumOuroT = Math.max(0, rumOuroT - dt);
    if (ouroAntes > 0 && rumOuroT === 0) sfx('modoOuroFim');   // acabou o Rum de Ouro
    rumVigorT = Math.max(0, rumVigorT - dt);
    rumRaiosTick(dt);
    if (rumGole) { rumGole.t += dt; if (rumGole.t > 1.1) rumGole = null; }
    return rumTempoT > 0 ? dt * RUM_TEMPO_VEL : dt;
}
function rumOuroMult() { return rumOuroT > 0 ? RUM_OURO_MULT : 1; }

// dá para tomar agora?
function rumPode(t) {
    if (rumEstoque[t] <= 0 || rumUsado[t]) return false;
    if (t === 'vida' && lives >= RUM_VIDA_MAX) return false;
    return true;
}

// ---------- seletor de rum: um botão grande com o rum escolhido + uma bolinha de seta para trocar ----------
const RUM_BOTAO_R = 30;          // raio do botão principal (px)
const RUM_SETA_R = 15;           // raio da bolinha de seta
let rumSel = 0;                  // qual rum está escolhido (entre os que você tem)
// só entram os runs que você tem (ou que já tomou nesta partida)
function rumVisiveis() { return RUM_ORDEM.filter(t => rumEstoque[t] > 0 || rumUsado[t]); }
function rumAtual() { const v = rumVisiveis(); if (!v.length) return null; rumSel = ((rumSel % v.length) + v.length) % v.length; return v[rumSel]; }
function rumGeom() {
    const r = RUM_BOTAO_R;
    const b = { x: 16 + r, y: H - r - 16, r: r };
    return { botao: b, seta: { x: b.x + r + RUM_SETA_R + 6, y: b.y + r * 0.35, r: RUM_SETA_R } };
}
function rumAtivo(t) { return (t === 'tempo' && rumTempoT > 0) || (t === 'ouro' && rumOuroT > 0) || (t === 'vigor' && rumVigorT > 0); }
function rumResto(t) { return t === 'tempo' ? rumTempoT / RUM_TEMPO_DUR : t === 'ouro' ? rumOuroT / RUM_OURO_DUR : rumVigorT / RUM_VIGOR_DUR; }
// ---------- desenho de uma garrafa (arte ou código) ----------
// (x, y) = centro da base; h = altura
function rumDesenhaGarrafa(t, x, y, h, apagada, cinza) {
    const R = RUNS[t], im = rumImgs[t];
    ctx.save();
    if (apagada) ctx.globalAlpha *= 0.4;
    if (rumOk(im)) {
        const w = h * im.naturalWidth / im.naturalHeight;
        desenhaFiltrada(im, cinza ? 'grayscale(1)' : 'none', x - w / 2, y - h, w, h);   // cinza: filtro já assado (taverna.js)
        ctx.restore();
        return;
    }
    const w = h * 0.5, corpoH = h * 0.62, pescH = h * 0.26;
    ctx.translate(x, y);
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = Math.max(1.5, h * 0.045);
    // corpo
    const g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0);
    g.addColorStop(0, R.cor); g.addColorStop(0.35, R.cor2); g.addColorStop(1, R.cor);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-w / 2, -h * 0.06);
    ctx.quadraticCurveTo(-w / 2, 0, -w / 2 + h * 0.06, 0);
    ctx.lineTo(w / 2 - h * 0.06, 0); ctx.quadraticCurveTo(w / 2, 0, w / 2, -h * 0.06);
    ctx.lineTo(w / 2, -corpoH);
    ctx.quadraticCurveTo(w / 2, -corpoH - h * 0.08, w * 0.17, -corpoH - h * 0.1);
    ctx.lineTo(w * 0.17, -corpoH - pescH); ctx.lineTo(-w * 0.17, -corpoH - pescH);
    ctx.lineTo(-w * 0.17, -corpoH - h * 0.1);
    ctx.quadraticCurveTo(-w / 2, -corpoH - h * 0.08, -w / 2, -corpoH);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // rolha
    ctx.fillStyle = '#B8834A';
    ctx.beginPath(); ctx.rect(-w * 0.2, -h, w * 0.4, h * 0.13); ctx.fill(); ctx.stroke();
    // brilho do vidro
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = h * 0.04;
    ctx.beginPath(); ctx.moveTo(-w * 0.3, -h * 0.12); ctx.lineTo(-w * 0.3, -corpoH + h * 0.04); ctx.stroke();
    // rótulo de pergaminho
    const ly = -corpoH * 0.62, lh = corpoH * 0.5, lw = w * 0.78;
    ctx.fillStyle = '#F1DDAA'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = Math.max(1, h * 0.03);
    ctx.beginPath(); ctx.rect(-lw / 2, ly - lh / 2, lw, lh); ctx.fill(); ctx.stroke();
    rumDesenhaSimbolo(R.simbolo, 0, ly, lh * 0.36);
    ctx.restore();
}
function rumDesenhaSimbolo(s, x, y, r) {
    ctx.save(); ctx.translate(x, y);
    ctx.lineWidth = Math.max(1, r * 0.18); ctx.strokeStyle = '#2a1a10';
    if (s === 'coracao') {
        ctx.fillStyle = '#C0392B';
        ctx.beginPath();
        ctx.moveTo(0, r * 0.9);
        ctx.bezierCurveTo(-r * 1.4, -r * 0.1, -r * 0.7, -r * 1.1, 0, -r * 0.4);
        ctx.bezierCurveTo(r * 0.7, -r * 1.1, r * 1.4, -r * 0.1, 0, r * 0.9);
        ctx.fill(); ctx.stroke();
    } else if (s === 'ampulheta') {
        ctx.fillStyle = '#E8C46A';
        ctx.beginPath(); ctx.moveTo(-r * 0.7, -r); ctx.lineTo(r * 0.7, -r); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-r * 0.7, r); ctx.lineTo(r * 0.7, r); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (s === 'raio') {
        ctx.fillStyle = '#D8E83A';
        ctx.beginPath(); ctx.moveTo(r * 0.3, -r); ctx.lineTo(-r * 0.6, r * 0.15); ctx.lineTo(0, r * 0.15); ctx.lineTo(-r * 0.3, r);
        ctx.lineTo(r * 0.6, -r * 0.15); ctx.lineTo(0, -r * 0.15); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {
        ctx.fillStyle = '#F2C14E';
        ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#2a1a10'; ctx.beginPath(); ctx.arc(0, -r * 0.1, r * 0.35, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
}

// ---------- seletor no casco ----------
let rumTrocaT = 0;               // animação de troca (a garrafa entra deslizando)
function rumDesenhaConves() {
    const vis = rumVisiveis(), t = rumAtual();
    if (!t) return;
    const G = rumGeom(), p = G.botao, r = p.r;
    rumTrocaT = Math.max(0, rumTrocaT - 1 / 60);
    const pode = rumPode(t), ativo = rumAtivo(t);

    // runs que estão valendo agora (mas não estão escolhidos): mostradores pequenos em cima
    let k = 0;
    for (const o of RUM_ORDEM) {
        if (o === t || !rumAtivo(o)) continue;
        const mx = p.x - r * 0.4 + k * 30, my = p.y - r - 22; k++;
        ctx.fillStyle = 'rgba(20,10,4,0.55)'; ctx.beginPath(); ctx.arc(mx, my, 13, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#FFE08A'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(mx, my, 13, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * rumResto(o)); ctx.stroke();
        rumDesenhaGarrafa(o, mx, my + 9, 19, false);
    }

    // botão principal
    let rot = 0, dy = 0, esc = 1;
    if (rumGole && rumGole.tipo === t) {                        // a garrafa pula e vira
        const u = rumGole.t / 1.1;
        dy = -Math.sin(Math.min(1, u * 2) * Math.PI) * 22;
        rot = Math.sin(u * Math.PI) * -0.9;
        esc = 1 + Math.sin(Math.min(1, u * 2) * Math.PI) * 0.15;
    }
    ctx.save();
    if (!pode && !ativo) ctx.globalAlpha = 0.5;
    uiRedondo(p.x, p.y, r, false);
    if (ativo) {
        const pul = 0.6 + 0.4 * Math.sin(clock * 8);
        ctx.strokeStyle = 'rgba(255,230,140,' + pul + ')'; ctx.lineWidth = 5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(p.x, p.y, r + 5, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * rumResto(t)); ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(p.x, p.y, r - 3, 0, Math.PI * 2); ctx.clip();   // a garrafa entra deslizando por dentro do botão
    const desliza = rumTrocaT > 0 ? (rumTrocaT / 0.2) * r * 1.6 : 0;
    ctx.translate(p.x + desliza, p.y + r * 0.72 + dy); ctx.rotate(rot); ctx.scale(esc, esc);
    rumDesenhaGarrafa(t, 0, 0, r * 1.65, false, !pode && !ativo);
    ctx.restore();
    if (rumEstoque[t] > 0) {                                    // quantas garrafas desse rum
        const bx = p.x + r * 0.74, by = p.y - r * 0.74;
        ctx.fillStyle = '#8a1c14'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(bx, by, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        uiTxt(String(rumEstoque[t]), bx, by + 1, 13, '#FBEFC8', '#2a1a10', FONTE_NUM, 3);
    }
    if (rumUsado[t] && !ativo) uiTxt('✔', p.x, p.y + 1, r * 0.9, '#9BE07A', '#2a1a10', FONTE_TXT, 4);

    // bolinha de seta (só se tiver mais de um rum para escolher)
    if (vis.length > 1) {
        const s = G.seta;
        uiRedondo(s.x, s.y, s.r, false);
        ctx.fillStyle = '#F6EBC8'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 2.5; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(s.x + 6, s.y); ctx.lineTo(s.x - 4, s.y - 6.5); ctx.lineTo(s.x - 4, s.y + 6.5); ctx.closePath();
        ctx.stroke(); ctx.fill();
        // pontinhos: qual está escolhido
        vis.forEach((o, n) => {
            ctx.fillStyle = n === rumSel ? '#FFE08A' : 'rgba(246,235,200,0.45)';
            ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.arc(p.x - (vis.length - 1) * 5 + n * 10, p.y + r + 9, 3.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });
    }
}
// tinta azulada da câmera lenta + raios do Rum de Vigor
function rumDesenhaEfeitos() {
    rumDesenhaRaios();
    if (rumVigorT > 0) {                                      // brilho verde nas bordas
        const a = Math.min(1, rumVigorT * 2, (RUM_VIGOR_DUR - rumVigorT) * 4) * 0.16 * (0.8 + 0.2 * Math.sin(clock * 10));
        const g = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.7);
        g.addColorStop(0, 'rgba(90,220,90,0)'); g.addColorStop(1, 'rgba(90,220,90,' + a * 2 + ')');
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }
    if (rumTempoT > 0) {
        const a = Math.min(1, rumTempoT * 2, (RUM_TEMPO_DUR - rumTempoT) * 4) * 0.22;
        const g = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.7);
        g.addColorStop(0, 'rgba(60,110,200,0)'); g.addColorStop(1, 'rgba(60,110,200,' + a * 2 + ')');
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }
}

// toques: seta troca o rum, botão grande toma o rum escolhido
function rumTap(x, y) {
    const t = rumAtual();
    if (!t) return false;
    const G = rumGeom(), vis = rumVisiveis();
    if (vis.length > 1 && Math.hypot(x - G.seta.x, y - G.seta.y) < G.seta.r + 10) {
        rumSel = (rumSel + 1) % vis.length; rumTrocaT = 0.2; sfx('toque');
        return true;
    }
    if (Math.hypot(x - G.botao.x, y - G.botao.y) < G.botao.r + 8) {
        if (rumPode(t)) rumBebe(t); else sfx('erro');
        return true;                                            // tocou no botão: não vira rabisco
    }
    return false;
}

function rumBebe(t) {
    rumEstoque[t]--; rumSalva(t);
    rumUsado[t] = true;
    rumGole = { tipo: t, t: 0 };
    sfx('gole');
    capReact('comemorando', 0.9);
    if (t === 'vida') {
        if (lives < RUM_VIDA_MAX) { lives = Math.min(RUM_VIDA_MAX, lives + 1); livesOuro++; vidasAntes = lives; }   // coração bônus é DOURADO (game.js)
        floaters.push({ x: W - 60, y: 70, t: 0, text: '+1 ♥', col: '#F2C14E' });
    } else if (t === 'tempo') {
        rumTempoT = RUM_TEMPO_DUR;
        sfx('camaraLenta');
        floaters.push({ x: W / 2, y: H * 0.3, t: 0, text: 'Câmera lenta!', col: '#8FC1FF' });
    } else if (t === 'ouro') {
        rumOuroT = RUM_OURO_DUR;
        floaters.push({ x: W / 2, y: H * 0.3, t: 0, text: 'Ouro em dobro!', col: '#F2C14E' });
    } else {
        rumVigorT = RUM_VIGOR_DUR;
        floaters.push({ x: W / 2, y: H * 0.3, t: 0, text: 'Raios em cadeia!', col: '#9BF07A' });
    }
    floaters.push({ x: W / 2 + 40, y: shipMetrics().deckY - 150, t: 0, text: 'hic!', col: '#F6EBC8' });
}

// ---------- Rum de Vigor: raio em cadeia ----------
// chamado pelo game.js quando a bola do canhão estoura um inimigo
function rumVigorEncadeia(t) {
    if (rumVigorT <= 0 || !t) return;
    let melhor = null, dist = Infinity;
    for (const e of enemies) {                                  // o inimigo mais perto de quem estourou
        if (e === t || e.doomed || e.kind === 'moedaOuro') continue;
        const d = Math.hypot(e.x - t.x, e.y - t.y);
        if (d < dist) { dist = d; melhor = e; }
    }
    if (!melhor) return;
    melhor.doomed = true;                                       // já está marcado: ninguém mais mira nele
    rumRaios.push({ de: { x: t.x, y: t.y }, alvo: melhor, t: 0, feito: false, seed: Math.random() * 100 });
    sfx('raio');
}
function rumRaiosTick(dt) {
    for (const r of rumRaios) {
        r.t += dt;
        if (!r.feito && r.t >= RUM_RAIO_T) { r.feito = true; popEnemy(r.alvo); }   // o raio chegou: estoura (e não pula de novo)
    }
    rumRaios = rumRaios.filter(r => r.t < RUM_RAIO_T + 0.3);
}
// linha de raio em zigue-zague
function rumRaioLinha(x1, y1, x2, y2, seed, larg, cor) {
    const n = 7, dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
    ctx.strokeStyle = cor; ctx.lineWidth = larg; ctx.lineJoin = 'miter'; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x1, y1);
    for (let i = 1; i < n; i++) {
        const u = i / n, o = Math.sin(seed + i * 12.9898 + Math.floor(clock * 30)) * 14;
        ctx.lineTo(x1 + dx * u + nx * o, y1 + dy * u + ny * o);
    }
    ctx.lineTo(x2, y2); ctx.stroke();
}
function rumDesenhaRaios() {
    if (!rumRaios.length) return;
    ctx.save();
    for (const r of rumRaios) {
        const chega = Math.min(1, r.t / RUM_RAIO_T);
        const x2 = r.de.x + (r.alvo.x - r.de.x) * chega, y2 = r.de.y + (r.alvo.y - r.de.y) * chega;
        const a = r.t < RUM_RAIO_T ? 1 : Math.max(0, 1 - (r.t - RUM_RAIO_T) / 0.3);
        ctx.globalAlpha = a;
        ctx.shadowColor = '#7CFF6A'; ctx.shadowBlur = 16;
        rumRaioLinha(r.de.x, r.de.y, x2, y2, r.seed, 7, 'rgba(120,255,110,0.55)');
        ctx.shadowBlur = 0;
        rumRaioLinha(r.de.x, r.de.y, x2, y2, r.seed, 2.5, '#F4FFB0');
    }
    ctx.restore();
}
