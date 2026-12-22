// ============================================================
// ARSENAL - armas que agem sozinhas durante a partida (vendidas pela morsa na taverna)
//   Você equipa UMA arma por vez (a última que comprou ou escolheu no livro do Arsenal).
//   Arpão: a cada ARPAO_CADA segundos atravessa o mar na altura do inimigo mais perto do navio
//          e estoura todos que estiverem naquela linha.
// Carregue depois do rum.js e antes do taverna.js / game.js.
// ============================================================

const ARMAS = {
    arpao:     { nome: 'Arpão',            preco: 1500, img: 'taverna/arsenal-arpao.png' },
    rede:      { nome: 'Rede de Pesca',    preco: 1200, img: 'taverna/arsenal-rede.png' },
    bacamarte: { nome: 'Bacamarte',        preco: 2200, img: 'taverna/arsenal-bacamarte.png' },
    polvora:   { nome: 'Barril de Pólvora', preco: 3000, img: 'taverna/arsenal-polvora.png' }
};
// Rede: a cada REDE_CADA s cai em cima do inimigo mais perto do navio e prende quem estiver em volta
const REDE_CADA = 18, REDE_RAIO = 120, REDE_PRESO = 3.5;
// Bacamarte: a cada BACA_CADA s um tiro em leque estoura os BACA_ALVOS inimigos mais perto do navio
const BACA_CADA = 12, BACA_ALVOS = 3, BACA_VOO = 0.18;
// Barril de pólvora: a cada POLV_CADA s é jogado no meio do maior grupo e explode
const POLV_CADA = 25, POLV_RAIO = 115, POLV_VOO = 0.7;
const ARPAO_CADA = 15;        // segundos entre um arpão e outro
const ARPAO_VOO = 0.55;       // quanto o arpão demora para atravessar a tela
const ARPAO_FAIXA = 46;       // estoura quem estiver até essa distância (px) da linha do arpão

let armaEquip = null;
try { armaEquip = localStorage.getItem('pirateArma') || null; } catch (e) { armaEquip = null; }
if (armaEquip && !ARMAS[armaEquip]) armaEquip = null;
function armaEquipa(id) { armaEquip = id; try { localStorage.setItem('pirateArma', id); } catch (e) { } }

const armaImgs = {};
for (const k in ARMAS) { armaImgs[k] = new Image(); armaImgs[k].src = 'assets/images/' + ARMAS[k].img; }

// ---------- estado da partida ----------
let armaT = 0, armaVoos = [];      // armaVoos: arpões voando { y, t, acertou: Set }
let armaFx = [];                   // efeitos das outras armas (rede caindo, tiros, barril voando, explosão)
function armaReset() { armaT = 0; armaVoos = []; armaFx = []; }
const armaCada = () => armaEquip === 'arpao' ? ARPAO_CADA : armaEquip === 'rede' ? REDE_CADA : armaEquip === 'bacamarte' ? BACA_CADA : POLV_CADA;
// de onde saem os tiros e o barril (boca do canhão; se não tiver, o meio do convés)
function armaOrigem() {
    if (emTerra()) return terraMao();   // sem canhão em terra (terra.js)
    const c = typeof cannonRect === 'function' ? cannonRect() : null;
    return c ? { x: c.x + c.w * 0.85, y: c.y + c.h * 0.3 } : { x: W * 0.3, y: H - 160 };
}
const armaMaisPerto = (n) => enemies.filter(e => armaAlvoOk(e) && e.y > 40).sort((a, b) => b.y - a.y).slice(0, n);

// alvo que vale para as armas (a moeda do Modo Ouro não conta)
const armaAlvoOk = e => !e.doomed && e.kind !== 'moedaOuro';

// chamado pelo update() do game.js (só com a partida rolando)
function armaTick(dt) {
    for (const e of enemies) if (e.preso > 0) e.preso = Math.max(0, e.preso - dt);   // presos na rede
    if (armaEquip && armaEquip !== 'arpao') {
        armaT += dt;
        if (armaT >= armaCada()) {
            const perto = armaMaisPerto(armaEquip === 'bacamarte' ? BACA_ALVOS : 999);
            if (!perto.length) armaT = armaCada();               // ninguém no mar: fica pronto esperando
            else { armaT = 0; armaDispara(armaEquip, perto); }
        }
    }
    for (const f of armaFx) {
        f.t += dt;
        if (f.tipo === 'tiro' && !f.feito && f.t >= BACA_VOO) { f.feito = true; if (enemies.includes(f.alvo)) { popEnemy(f.alvo); rumVigorEncadeia(f.alvo); } }
        if (f.tipo === 'barril' && !f.feito && f.t >= POLV_VOO) { f.feito = true; armaExplode(f.x, f.y); }
    }
    armaFx = armaFx.filter(f => f.t < f.dur);
    if (armaEquip === 'arpao') {
        armaT += dt;
        if (armaT >= ARPAO_CADA) {
            let alvo = null;                                       // o inimigo mais perto do navio (mais embaixo)
            for (const e of enemies) if (armaAlvoOk(e) && e.y > 40 && (!alvo || e.y > alvo.y)) alvo = e;
            if (alvo) { armaVoos.push({ y: alvo.y, t: 0, acertou: new Set() }); armaT = 0; sfx('arpao'); }
            else armaT = ARPAO_CADA;                              // ninguém no mar: fica pronto esperando
        }
    }
    for (const v of armaVoos) {
        v.t += dt;
        const ponta = armaArpaoPonta(v);
        for (const e of enemies.slice()) {
            if (!armaAlvoOk(e) || v.acertou.has(e) || e.x > ponta || Math.abs(e.y - v.y) > ARPAO_FAIXA) continue;
            v.acertou.add(e);
            popEnemy(e); rumVigorEncadeia(e);                     // estoura (e o Rum de Vigor encadeia, se ativo)
        }
    }
    armaVoos = armaVoos.filter(v => v.t < ARPAO_VOO);
}
function armaArpaoLarg() { return Math.min(W * 0.45, 220); }
function armaArpaoPonta(v) { return (W + armaArpaoLarg() * 2) * Math.min(1, v.t / ARPAO_VOO); }   // x da ponta (entra pela esquerda e some na direita)

function armaDispara(id, perto) {
    if (id === 'rede') {
        const c = perto[0];
        for (const e of enemies) if (armaAlvoOk(e) && Math.hypot(e.x - c.x, e.y - c.y) < REDE_RAIO) e.preso = REDE_PRESO;
        armaFx.push({ tipo: 'rede', x: c.x, y: c.y, t: 0, dur: REDE_PRESO });
        sfx('rede');
    } else if (id === 'bacamarte') {
        const o = armaOrigem();
        armaFx.push({ tipo: 'clarao', x: o.x, y: o.y, t: 0, dur: 0.25 });
        for (const e of perto) { e.doomed = true; armaFx.push({ tipo: 'tiro', alvo: e, ox: o.x, oy: o.y, x: e.x, y: e.y, t: 0, dur: BACA_VOO + 0.15 }); }
        shake = Math.max(shake, 0.12); sfx('bacamarte');
    } else if (id === 'polvora') {
        let best = perto[0], nBest = 0;                            // o inimigo com mais vizinhos perto
        for (const e of perto) { const n = perto.filter(o => Math.hypot(o.x - e.x, o.y - e.y) < POLV_RAIO).length; if (n > nBest) { nBest = n; best = e; } }
        const o = armaOrigem();
        armaFx.push({ tipo: 'barril', ox: o.x, oy: o.y, x: best.x, y: best.y + 30, t: 0, dur: POLV_VOO });
        sfx('pavioPolvora');
    }
}
function armaExplode(x, y) {
    for (const e of enemies.slice()) if (armaAlvoOk(e) && Math.hypot(e.x - x, e.y - y) < POLV_RAIO) { popEnemy(e); rumVigorEncadeia(e); }
    armaFx.push({ tipo: 'boom', x: x, y: y, t: 0, dur: 0.6 });
    shake = Math.max(shake, 0.3); sfx('polvora');
    for (let i = 0; i < 14; i++) {
        const a = Math.random() * Math.PI * 2, v = 120 + Math.random() * 240;
        debris.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120, rot: 0, vr: 0,
            dw: 5 + Math.random() * 8, dh: 0, col: Math.random() < 0.5 ? '#FFB347' : '#5a4632', round: true, life: 0.7, t: 0 });
    }
}

// rede quadriculada (usada no efeito e no ícone do livro)
function armaRedeDesenha(x, y, r, a) {
    ctx.save(); ctx.translate(x, y); ctx.globalAlpha = a;
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.clip();
    ctx.strokeStyle = '#E8D3A2'; ctx.lineWidth = Math.max(1.5, r * 0.035);
    const passo = r / 4;
    for (let k = -4; k <= 4; k++) {
        ctx.beginPath(); ctx.moveTo(-r, k * passo - r); ctx.lineTo(r, k * passo + r); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-r, k * passo + r); ctx.lineTo(r, k * passo - r); ctx.stroke();
    }
    ctx.restore();
    ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = '#8a6a3a'; ctx.lineWidth = Math.max(2, r * 0.06);
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
}
function armaBarrilDesenha(x, y, s, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0);
    const im = armaImgs.polvora;
    if (im && im.complete && im.naturalWidth) {                   // arte do barril (com o pavio aceso)
        const h = 56 * s, w = h * im.naturalWidth / im.naturalHeight;
        ctx.drawImage(im, -w / 2, -h * 0.55, w, h); ctx.restore(); return;
    }
    const w = 26 * s, h = 32 * s;
    ctx.fillStyle = '#7a4a22'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 2.5 * s;
    ctx.beginPath(); ctx.ellipse(0, 0, w / 2, h / 2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#3a3a3a'; ctx.lineWidth = 3 * s;
    for (const k of [-0.28, 0.28]) { ctx.beginPath(); ctx.moveTo(-w * 0.48, h * k); ctx.lineTo(w * 0.48, h * k); ctx.stroke(); }
    ctx.fillStyle = '#F6EBC8'; ctx.font = 'bold ' + (12 * s) + 'px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('X', 0, 1 * s);
    ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 2 * s;               // pavio
    ctx.beginPath(); ctx.moveTo(0, -h / 2); ctx.quadraticCurveTo(6 * s, -h / 2 - 8 * s, 2 * s, -h / 2 - 13 * s); ctx.stroke();
    ctx.fillStyle = '#FFD24A'; ctx.beginPath(); ctx.arc(2 * s, -h / 2 - 14 * s, (2.5 + Math.random() * 1.5) * s, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
}
// ícone da arma no livro (se a imagem dela ainda não existe)
function armaIcone(id, x, y, r) {
    const im = armaImgs[id];
    if (im && im.complete && im.naturalWidth) return false;     // tem imagem: o livro desenha ela
    if (id === 'rede') armaRedeDesenha(x, y, r * 0.8, 1);
    else if (id === 'polvora') armaBarrilDesenha(x, y, r / 22, -0.15);
    else if (id === 'bacamarte') {
        ctx.save(); ctx.translate(x, y); ctx.rotate(-0.35);
        ctx.fillStyle = '#6a4020'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(-r, r * 0.12); ctx.lineTo(-r * 0.2, -r * 0.05); ctx.lineTo(-r * 0.2, r * 0.18); ctx.lineTo(-r * 0.85, r * 0.42); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#B08A3A';
        ctx.beginPath(); ctx.moveTo(-r * 0.25, -r * 0.05); ctx.lineTo(r * 0.75, -r * 0.12); ctx.lineTo(r, -r * 0.24); ctx.lineTo(r, r * 0.2); ctx.lineTo(r * 0.75, r * 0.1); ctx.lineTo(-r * 0.25, r * 0.12); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
    }
    return true;
}

// desenhado pelo game.js por cima dos inimigos
function armaDesenha() {
    for (const e of enemies) if (e.preso > 0) armaRedeDesenha(e.x, e.y, 34, Math.min(1, e.preso * 2) * 0.9);   // rede em cima de quem está preso
    for (const f of armaFx) {
        const u = f.t / f.dur;
        if (f.tipo === 'rede' && f.t < 0.35) armaRedeDesenha(f.x, f.y, REDE_RAIO * (0.4 + 0.6 * f.t / 0.35), 0.8 * (1 - f.t / 0.35) + 0.2);   // rede abrindo
        else if (f.tipo === 'clarao') {
            ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1 - u;
            const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, 40); g.addColorStop(0, 'rgba(255,230,150,0.9)'); g.addColorStop(1, 'rgba(255,150,50,0)');
            ctx.fillStyle = g; ctx.fillRect(f.x - 40, f.y - 40, 80, 80); ctx.restore();
        } else if (f.tipo === 'tiro') {
            const k = Math.min(1, f.t / BACA_VOO), px = f.ox + (f.x - f.ox) * k, py = f.oy + (f.y - f.oy) * k;
            ctx.save(); ctx.globalAlpha = 1 - Math.max(0, (f.t - BACA_VOO) / 0.15);
            ctx.strokeStyle = 'rgba(255,220,140,0.8)'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(f.ox + (px - f.ox) * 0.6, f.oy + (py - f.oy) * 0.6); ctx.lineTo(px, py); ctx.stroke();
            ctx.fillStyle = '#2a2a2a'; ctx.beginPath(); ctx.arc(px, py, 4, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
        } else if (f.tipo === 'barril') {
            const k = Math.min(1, f.t / POLV_VOO), px = f.ox + (f.x - f.ox) * k, py = f.oy + (f.y - f.oy) * k - Math.sin(k * Math.PI) * 140;
            armaBarrilDesenha(px, py, 1, k * 6);
        } else if (f.tipo === 'boom') {
            ctx.save(); ctx.globalCompositeOperation = 'lighter';
            const r = POLV_RAIO * (0.3 + 0.9 * Math.min(1, u * 2));
            const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, r);
            g.addColorStop(0, 'rgba(255,240,170,' + (0.9 * (1 - u)) + ')'); g.addColorStop(0.5, 'rgba(255,140,40,' + (0.6 * (1 - u)) + ')'); g.addColorStop(1, 'rgba(255,80,20,0)');
            ctx.fillStyle = g; ctx.fillRect(f.x - r, f.y - r, r * 2, r * 2);
            ctx.restore();
            ctx.save(); ctx.globalAlpha = 1 - u; ctx.strokeStyle = '#FFF1C8'; ctx.lineWidth = 4 * (1 - u) + 1;
            ctx.beginPath(); ctx.arc(f.x, f.y, POLV_RAIO * (0.5 + u * 0.7), 0, Math.PI * 2); ctx.stroke(); ctx.restore();
        }
    }
    const im = armaImgs.arpao;
    if (!armaVoos.length || !(im && im.complete && im.naturalWidth)) return;
    const L = armaArpaoLarg(), h = L * im.naturalHeight / im.naturalWidth;
    for (const v of armaVoos) {
        const ponta = armaArpaoPonta(v);
        ctx.save();
        ctx.globalAlpha = 0.35; ctx.strokeStyle = '#F6EBC8'; ctx.lineWidth = 3;   // rastro de vento
        ctx.beginPath(); ctx.moveTo(Math.max(0, ponta - L * 2.2), v.y); ctx.lineTo(ponta - L, v.y); ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.drawImage(im, ponta - L, v.y - h * 0.28, L, h);       // a haste fica na linha do arpão
        ctx.restore();
    }
}
