// ======================================================
//  RUNS
//  Garrafas compradas na Taverna. Ficam no convés, perto do canhão.
//  Toque na garrafa e o capitão bebe na hora:
//    Rum de Vida  -> +1 coração
//    Rum do Tempo -> câmera lenta por alguns segundos
//    Rum de Ouro  -> ouro em dobro por alguns segundos (x4 junto com o Modo Ouro)
//  Só dá para tomar 1 de cada tipo por partida.
//  (carregue ANTES do game.js; usa ctx, W, H, clock, lives, sfx... do game.js)
// ======================================================

// ---------- Ajustes (mexa aqui para equilibrar) ----------
const RUNS = {
    vida:  { nome: 'Rum de Vida',  efeito: '+1 coração',          preco: 150, cor: '#B3261E', cor2: '#E25B4A', simbolo: 'coracao' },
    tempo: { nome: 'Rum do Tempo', efeito: '8 s em câmera lenta', preco: 200, cor: '#1F4E8C', cor2: '#4F8BD6', simbolo: 'ampulheta' },
    ouro:  { nome: 'Rum de Ouro',  efeito: '20 s de ouro x2',     preco: 250, cor: '#B9801A', cor2: '#F2C14E', simbolo: 'moeda' }
};
const RUM_ORDEM = ['vida', 'tempo', 'ouro'];
const RUM_TEMPO_DUR = 8;        // segundos de câmera lenta
const RUM_TEMPO_VEL = 0.5;      // velocidade do jogo na câmera lenta (0.5 = metade)
const RUM_OURO_DUR = 20;        // segundos de ouro em dobro
const RUM_OURO_MULT = 2;
const RUM_GARRAFA_H = 46;       // altura das garrafinhas no convés (px)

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
let rumUsado = {}, rumTempoT = 0, rumOuroT = 0, rumGole = null;   // rumGole: animação do gole
function rumReset() { rumUsado = {}; rumTempoT = 0; rumOuroT = 0; rumGole = null; }

// chamado pelo loop do game.js com o tempo real; devolve o tempo que o jogo deve andar
function rumTick(dt) {
    if (state !== 'play' || paused || over) return dt;
    rumTempoT = Math.max(0, rumTempoT - dt);
    rumOuroT = Math.max(0, rumOuroT - dt);
    if (rumGole) { rumGole.t += dt; if (rumGole.t > 1.1) rumGole = null; }
    return rumTempoT > 0 ? dt * RUM_TEMPO_VEL : dt;
}
function rumOuroMult() { return rumOuroT > 0 ? RUM_OURO_MULT : 1; }

// dá para tomar agora?
function rumPode(t) {
    if (rumEstoque[t] <= 0 || rumUsado[t]) return false;
    if (t === 'vida' && lives >= 3) return false;
    return true;
}

// onde fica cada garrafa no convés (na frente do canhão)
function rumPosConves(i) {
    const c = cannonRect();
    const base = shipMetrics().deckY + 10;
    const gap = RUM_GARRAFA_H * 0.62;
    const x0 = c ? c.x + c.w * 0.5 - gap : 40;
    return { x: x0 + i * gap, y: base };
}

// ---------- desenho de uma garrafa (arte ou código) ----------
// (x, y) = centro da base; h = altura
function rumDesenhaGarrafa(t, x, y, h, apagada) {
    const R = RUNS[t], im = rumImgs[t];
    ctx.save();
    if (apagada) ctx.globalAlpha *= 0.4;
    if (rumOk(im)) {
        const w = h * im.naturalWidth / im.naturalHeight;
        ctx.drawImage(im, x - w / 2, y - h, w, h);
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
    } else {
        ctx.fillStyle = '#F2C14E';
        ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#2a1a10'; ctx.beginPath(); ctx.arc(0, -r * 0.1, r * 0.35, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
}

// ---------- no convés ----------
function rumDesenhaConves() {
    for (let i = 0; i < RUM_ORDEM.length; i++) {
        const t = RUM_ORDEM[i], p = rumPosConves(i);
        const qtd = rumEstoque[t], pode = rumPode(t);
        const ativo = (t === 'tempo' && rumTempoT > 0) || (t === 'ouro' && rumOuroT > 0);
        if (qtd <= 0 && !rumUsado[t]) continue;              // não tem: não mostra
        let h = RUM_GARRAFA_H, rot = 0, dy = 0;
        if (rumGole && rumGole.tipo === t) {                  // pula, vira e volta
            const u = rumGole.t / 1.1;
            dy = -Math.sin(Math.min(1, u * 2) * Math.PI) * 18;
            rot = Math.sin(u * Math.PI) * -0.9;
        }
        ctx.save();
        ctx.translate(p.x, p.y + dy); ctx.rotate(rot);
        if (ativo) {                                          // brilho em volta enquanto está valendo
            const resto = t === 'tempo' ? rumTempoT / RUM_TEMPO_DUR : rumOuroT / RUM_OURO_DUR;
            const g = ctx.createRadialGradient(0, -h * 0.5, 0, 0, -h * 0.5, h * 0.8);
            g.addColorStop(0, 'rgba(255,230,140,0.55)'); g.addColorStop(1, 'rgba(255,230,140,0)');
            ctx.fillStyle = g; ctx.fillRect(-h, -h * 1.3, h * 2, h * 1.6);
            ctx.strokeStyle = '#FFE08A'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(0, -h * 0.5, h * 0.62, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * resto); ctx.stroke();
        }
        rumDesenhaGarrafa(t, 0, 0, h, !pode && !ativo);
        ctx.restore();
        if (qtd > 0 && !rumUsado[t]) {                        // quantas tem
            ctx.font = 'bold 13px ' + FONTE_NUM;
            uiTxt('x' + qtd, p.x + h * 0.22, p.y - 3, 13, '#F6EBC8', '#2a1a10', FONTE_NUM, 3.5);
        }
    }
}
// tinta azulada da câmera lenta
function rumDesenhaEfeitos() {
    if (rumTempoT > 0) {
        const a = Math.min(1, rumTempoT * 2, (RUM_TEMPO_DUR - rumTempoT) * 4) * 0.22;
        const g = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.7);
        g.addColorStop(0, 'rgba(60,110,200,0)'); g.addColorStop(1, 'rgba(60,110,200,' + a * 2 + ')');
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }
}

// toque no convés: tomou um rum?
function rumTap(x, y) {
    for (let i = 0; i < RUM_ORDEM.length; i++) {
        const t = RUM_ORDEM[i], p = rumPosConves(i);
        if (rumEstoque[t] <= 0 && !rumUsado[t]) continue;
        const h = RUM_GARRAFA_H;
        if (Math.abs(x - p.x) < h * 0.34 && y > p.y - h - 14 && y < p.y + 16) {
            if (rumPode(t)) rumBebe(t);
            else sfx('erro');
            return true;                                      // tocou na garrafa: não vira rabisco
        }
    }
    return false;
}

function rumBebe(t) {
    rumEstoque[t]--; rumSalva(t);
    rumUsado[t] = true;
    rumGole = { tipo: t, t: 0 };
    sfx('gole');
    setTimeout(() => sfx('hic'), 650);
    capReact('comemorando', 0.9);
    const p = rumPosConves(RUM_ORDEM.indexOf(t));
    if (t === 'vida') {
        lives = Math.min(3, lives + 1);
        floaters.push({ x: W - 60, y: 70, t: 0, text: '+1 ♥', col: '#E25B4A' });
    } else if (t === 'tempo') {
        rumTempoT = RUM_TEMPO_DUR;
        floaters.push({ x: W / 2, y: H * 0.3, t: 0, text: 'Câmera lenta!', col: '#8FC1FF' });
    } else {
        rumOuroT = RUM_OURO_DUR;
        floaters.push({ x: W / 2, y: H * 0.3, t: 0, text: 'Ouro em dobro!', col: '#F2C14E' });
    }
    floaters.push({ x: W / 2 + 40, y: shipMetrics().deckY - 150, t: 0, text: 'hic!', col: '#F6EBC8' });
}
