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
const REDE_CADA = 18, REDE_RAIO = 120, REDE_PRESO = 3.5, REDE_VOO = 0.42;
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
        if (f.tipo === 'rolo') {
            if (enemies.includes(f.alvo)) { f.x = f.alvo.x; f.y = f.alvo.y; }   // ele continua descendo
            if (!f.feito && f.t >= REDE_VOO) { f.feito = true; armaRedeFecha(f.x, f.y); }
        }
        if (f.tipo === 'barril' && f.t < POLV_VOO && Math.random() < 0.7) { const p = armaBarrilPonto(f); armaFx.push({ tipo: 'fumo', x: p.x, y: p.y - 26, t: 0, dur: 0.5, s: 8 + Math.random() * 7 }); }
        if (f.tipo === 'tiro' && !f.feito && f.t >= BACA_VOO) { f.feito = true; armaFx.push({ tipo: 'bate', x: f.x, y: f.y, t: 0, dur: 0.22, s: 62 }); if (enemies.includes(f.alvo)) { popEnemy(f.alvo); rumVigorEncadeia(f.alvo); } }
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
            v.acertou.add(e); armaFx.push({ tipo: 'bate', x: e.x, y: v.y, t: 0, dur: 0.24, s: 70 }); shake = Math.max(shake, 0.14);
            popEnemy(e); rumVigorEncadeia(e);                     // estoura (e o Rum de Vigor encadeia, se ativo)
        }
    }
    armaVoos = armaVoos.filter(v => v.t < ARPAO_VOO);
}
function armaArpaoLarg() { return Math.min(W * 0.45, 220); }
function armaArpaoPonta(v) { return (W + armaArpaoLarg() * 2) * Math.min(1, v.t / ARPAO_VOO); }   // x da ponta (entra pela esquerda e some na direita)

function armaDispara(id, perto) {
    if (id === 'rede') {
        const o = armaOrigem();                                    // o rolo voa até lá e abre em cima deles
        armaFx.push({ tipo: 'rolo', alvo: perto[0], ox: o.x, oy: o.y, x: perto[0].x, y: perto[0].y, t: 0, dur: REDE_VOO });
        sfx('rede');
    } else if (id === 'bacamarte') {
        const o = armaOrigem();
        const m = perto.reduce((q, e) => [q[0] + e.x / perto.length, q[1] + e.y / perto.length], [0, 0]);
        armaFx.push({ tipo: 'arma', x: o.x, y: o.y, giro: Math.atan2(m[1] - o.y, m[0] - o.x), t: 0, dur: 0.75 });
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
function armaRedeFecha(x, y) {        // a rede abriu: prende quem está embaixo
    for (const e of enemies) if (armaAlvoOk(e) && Math.hypot(e.x - x, e.y - y) < REDE_RAIO) e.preso = REDE_PRESO;
    armaFx.push({ tipo: 'rede', x: x, y: y, t: 0, dur: 0.75 });
    for (let i = 0; i < 12; i++) { const a = i * 0.524, v = 120 + Math.random() * 90; debris.push({ x: x + Math.cos(a) * 60, y: y + Math.sin(a) * 60, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, g: 420, rot: 0, vr: 0, dw: 4 + Math.random() * 4, dh: 0, col: i % 2 ? '#D8F2F2' : '#8CC6CC', round: true, life: 0.55, t: 0 }); }
}
function armaBarrilPonto(f) { const k = Math.min(1, f.t / POLV_VOO); return { x: f.ox + (f.x - f.ox) * k, y: f.oy + (f.y - f.oy) * k - Math.sin(k * Math.PI) * 140, k: k }; }
function armaExplode(x, y) {
    for (const e of enemies.slice()) if (armaAlvoOk(e) && Math.hypot(e.x - x, e.y - y) < POLV_RAIO) { popEnemy(e); rumVigorEncadeia(e); }
    armaFx.push({ tipo: 'boom', x: x, y: y, t: 0, dur: 0.85 });
    shake = Math.max(shake, 0.3); sfx('polvora');
    for (let i = 0; i < 14; i++) {
        const a = Math.random() * Math.PI * 2, v = 120 + Math.random() * 240;
        debris.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120, rot: 0, vr: 0,
            dw: 5 + Math.random() * 8, dh: 0, col: Math.random() < 0.5 ? '#FFB347' : '#5a4632', round: true, life: 0.7, t: 0 });
    }
}

// rede de corda (efeito e ícone do livro): feita uma vez, com as malhas abauladas e as boias de cortiça da própria arte da loja
let armaRedeCv = null, armaRedeBoia = false;
function armaRedeFaz() {
    const im = armaImgs.rede, boia = !!(im && im.complete && im.naturalWidth);
    if (armaRedeCv && (armaRedeBoia || !boia)) return armaRedeCv;
    const c = armaRedeCv = document.createElement('canvas'), q = c.getContext('2d'), R = 208; armaRedeBoia = boia;
    c.width = c.height = 512; q.translate(256, 256); q.lineCap = 'round'; q.lineJoin = 'round';
    const no = (a, b) => { const x = (a + b) * 0.7071, y = (b - a) * 0.7071, d = Math.hypot(x, y), k = 1 + 0.22 * (1 - Math.min(1, d) ** 2) * d; return [x * k * R, y * k * R, d]; };
    const N = 4, fios = new Path2D(), nos = [];
    for (let i = -N; i <= N; i++) for (const deitado of [0, 1]) {
        let dentro = false;
        for (let j = -40; j <= 40; j++) {
            const u = i / N * 0.94, v = j / 40, p = deitado ? no(v, u) : no(u, v);
            if (p[2] > 0.99) { dentro = false; continue; }
            if (dentro) fios.lineTo(p[0], p[1]); else { fios.moveTo(p[0], p[1]); dentro = true; }
        }
        if (deitado) for (let j = -N; j <= N; j++) { const p = no(j / N * 0.94, i / N * 0.94); if (p[2] < 0.93) nos.push(p); }
    }
    const beira = new Path2D(); for (let i = 0; i <= 120; i++) { const a = i / 120 * 6.2832, r = R * (1 + 0.022 * Math.sin(a * 10)); if (i) beira.lineTo(Math.cos(a) * r, Math.sin(a) * r); else beira.moveTo(r, 0); }
    const corda = (p, l) => { q.setLineDash([]); q.strokeStyle = '#24170C'; q.lineWidth = l + 5; q.stroke(p); q.strokeStyle = '#A97F47'; q.lineWidth = l; q.stroke(p); q.strokeStyle = '#E3C388'; q.lineWidth = l * 0.5; q.setLineDash([l * 0.9, l * 1.1]); q.stroke(p); q.setLineDash([]); };
    corda(fios, 5.5);
    for (const p of nos) { q.fillStyle = '#24170C'; q.beginPath(); q.arc(p[0], p[1], 8, 0, 7); q.fill(); q.fillStyle = '#D0AA6A'; q.beginPath(); q.arc(p[0], p[1], 5.2, 0, 7); q.fill(); }
    corda(beira, 11);
    for (let i = 0; i < 10; i++) {
        const a = i * 0.6283 + 0.2; q.save(); q.translate(Math.cos(a) * R, Math.sin(a) * R); q.rotate(a + Math.PI / 2);
        if (boia) { rrectDe(q, -23, -20, 46, 40, 11); q.clip(); q.drawImage(im, 1, 166, 47, 42, -23, -20, 46, 40); }
        else { q.fillStyle = '#C9824A'; q.strokeStyle = '#24170C'; q.lineWidth = 4; rrectDe(q, -20, -16, 40, 32, 9); q.fill(); q.stroke(); }
        q.restore();
    }
    return c;
}
function rrectDe(q, x, y, w, h, r) { q.beginPath(); q.moveTo(x + r, y); q.arcTo(x + w, y, x + w, y + h, r); q.arcTo(x + w, y + h, x, y + h, r); q.arcTo(x, y + h, x, y, r); q.arcTo(x, y, x + w, y, r); q.closePath(); }
function armaRedeDesenha(x, y, r, a, giro) {
    if (r < 1 || a <= 0) return;
    const L = r * 512 / 208; ctx.save(); ctx.translate(x, y); if (giro) ctx.rotate(giro); ctx.globalAlpha *= Math.min(1, a); ctx.drawImage(armaRedeFaz(), -L / 2, -L / 2, L, L); ctx.restore();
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

// desenhado pelo game.js por cima dos inimigos. O clarão, a fumaça e as bolas são os recortes do canhão (navio-vivo.js)
function armaClarao(x, y, w, giro, a) { ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(giro); pecaPinta(PECA.clarao, 0, 0, w, 0.53, 0.62); ctx.restore(); }
function armaDesenha() {
    for (const e of enemies) if (e.preso > 0) {                    // presa: a rede se debate com ele e, no fim, escorrega
        const novo = Math.min(1, (REDE_PRESO - e.preso) / 0.25), sai = 1 - Math.min(1, e.preso / 0.4);
        ctx.save(); ctx.beginPath(); ctx.rect(e.x - 90, e.y - 90, 180, 220); ctx.roundRect ? ctx.roundRect(e.x - 25, e.y - 23, 50, 50, 10) : ctx.rect(e.x - 25, e.y - 23, 50, 50); ctx.clip('evenodd');   // o símbolo fica sempre limpo
        armaRedeDesenha(e.x + Math.sin(clock * 21 + e.x) * 1.6, e.y + sai * 34, 50 * (1.5 - 0.5 * easeBack(novo)), 1 - sai, Math.sin(clock * 9 + e.x) * 0.07); ctx.restore();
    }
    for (const f of armaFx) {
        const u = Math.min(1, f.t / f.dur);
        if (f.tipo === 'rolo' && f.t < REDE_VOO) {
            const k = f.t / REDE_VOO, im = armaImgs.rede, x = f.ox + (f.x - f.ox) * k, y = f.oy + (f.y - f.oy) * k - Math.sin(k * Math.PI) * 90, w = 74 + 16 * k;
            if (im && im.complete && im.naturalWidth) { ctx.save(); ctx.translate(x, y); ctx.rotate(k * 7); ctx.drawImage(im, -w / 2, -w * 0.42, w, w * im.naturalHeight / im.naturalWidth); ctx.restore(); }
        } else if (f.tipo === 'rede') armaRedeDesenha(f.x, f.y + u * u * 18, REDE_RAIO * (0.22 + 0.78 * easeBack(Math.min(1, f.t / 0.32))), 1 - Math.max(0, (u - 0.42) / 0.58), (1 - Math.min(1, f.t / 0.4)) * 1.3);
        else if (f.tipo === 'arma') {                              // o bacamarte aparece, dá o coice e some
            const im = armaImgs.bacamarte, coice = Math.exp(-f.t * 9) * 26, vira = Math.cos(f.giro) < 0 ? -1 : 1, some = 1 - Math.max(0, (u - 0.7) / 0.3), W0 = 128;
            ctx.save(); ctx.globalAlpha *= some; ctx.translate(f.x, f.y); ctx.rotate(f.giro); ctx.translate(-coice, 0); ctx.scale(1, vira); ctx.rotate(-Math.exp(-f.t * 7) * 0.22);
            if (im && im.complete && im.naturalWidth) ctx.drawImage(im, -W0 * 0.55, -W0 * 0.12, W0, W0 * im.naturalHeight / im.naturalWidth);
            ctx.restore();
            const bx = f.x + Math.cos(f.giro) * 62, by = f.y + Math.sin(f.giro) * 62;
            for (let i = 0; i < 5; i++) { const d = (18 + i * 15) * (1 - Math.pow(1 - u, 2.4)), g = f.giro + (i - 2) * 0.26; ctx.save(); ctx.globalAlpha *= Math.max(0, 0.8 * (1 - u) ** 0.8); pecaPinta(PECA.bola, bx + Math.cos(g) * d, by + Math.sin(g) * d - u * 26, 18 + u * (24 + i % 3 * 9), 0.5, 0.5); ctx.restore(); }
            if (f.t < 0.16) armaClarao(bx, by, 66 + 46 * Math.sin(f.t / 0.16 * Math.PI), f.giro + Math.PI / 2, 1 - Math.max(0, f.t - 0.1) / 0.06);
        } else if (f.tipo === 'tiro' && f.t < BACA_VOO) {          // chumbo em brasa, com o rastro
            const k = f.t / BACA_VOO, giro = Math.atan2(f.y - f.oy, f.x - f.ox), px = f.ox + (f.x - f.ox) * k, py = f.oy + (f.y - f.oy) * k, L = Math.min(90, Math.hypot(px - f.ox, py - f.oy));
            ctx.save(); ctx.translate(px, py); ctx.rotate(giro);
            ctx.fillStyle = 'rgba(255,176,70,0.55)'; ctx.beginPath(); ctx.moveTo(0, -7); ctx.lineTo(-L, 0); ctx.lineTo(0, 7); ctx.fill(); ctx.fillStyle = '#FFEFB0'; ctx.beginPath(); ctx.moveTo(0, -3.5); ctx.lineTo(-L * 0.6, 0); ctx.lineTo(0, 3.5); ctx.fill();
            ctx.fillStyle = '#2b2622'; ctx.strokeStyle = '#120c08'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(0, 0, 7.5, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FF9A3A'; ctx.beginPath(); ctx.arc(2, -1, 3.2, 0, 7); ctx.fill();
            ctx.restore();
        } else if (f.tipo === 'bate') armaClarao(f.x, f.y, f.s * (0.55 + 0.6 * Math.sin(u * 2.4)), f.x % 6.28, 1 - Math.max(0, u - 0.6) / 0.4);
        else if (f.tipo === 'fumo') { ctx.save(); ctx.globalAlpha *= 0.75 * (1 - u); pecaPinta(PECA.bola, f.x, f.y - u * 12, f.s * (1 + u), 0.5, 0.5); ctx.restore(); }
        else if (f.tipo === 'barril' && f.t < POLV_VOO) { const p = armaBarrilPonto(f); mapaLuz(p.x + Math.sin(p.k * 6) * 26, p.y - Math.cos(p.k * 6) * 26, 26 + 6 * Math.sin(clock * 40), '255,170,60', 0.8); armaBarrilDesenha(p.x, p.y, 1.15, p.k * 6); }
        else if (f.tipo === 'boom') {
            const s = 1 - Math.pow(1 - u, 3), R = POLV_RAIO;
            for (let i = 0; i < 9; i++) { const a = i * 0.698 + 0.4, d = R * 0.8 * s * (0.75 + 0.35 * espadaAcaso(i + 7)), w = (46 + 30 * espadaAcaso(i + 2)) * (0.5 + 0.8 * s); ctx.save(); ctx.globalAlpha *= Math.max(0, 1 - u) ** 0.7 * 0.95; pecaPinta(PECA.bola, f.x + Math.cos(a) * d, f.y + Math.sin(a) * d - u * 34, w, 0.5, 0.5); ctx.restore(); }
            mapaLuz(f.x, f.y, R * (0.8 + 0.7 * s), '255,150,50', 0.8 * Math.pow(1 - u, 1.7));
            if (f.t < 0.34) { const k = f.t / 0.34; armaClarao(f.x, f.y, R * (0.9 + 1.25 * Math.pow(k, 0.45)), 0.2, 1 - Math.max(0, k - 0.6) / 0.4); }
            ctx.save(); ctx.strokeStyle = 'rgba(255,226,160,' + (0.85 * Math.pow(1 - u, 2)).toFixed(3) + ')'; ctx.lineWidth = 8 * (1 - u) + 0.5; ctx.beginPath(); ctx.arc(f.x, f.y, R * (0.35 + 0.95 * s), 0, 7); ctx.stroke(); ctx.restore();
        }
    }
    const im = armaImgs.arpao;
    if (!armaVoos.length || !(im && im.complete && im.naturalWidth)) return;
    const L = armaArpaoLarg() * 1.12, h = L * im.naturalHeight / im.naturalWidth;
    for (const v of armaVoos) {
        const ponta = armaArpaoPonta(v), rabo = ponta - L * 0.96, some = Math.min(1, (ARPAO_VOO - v.t) / 0.1);
        ctx.save(); ctx.globalAlpha *= some; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        for (const [cor, lw] of [['#24170C', 7], ['#B98D52', 4], ['#E9CB92', 1.6]]) {   // a corda vem atrás, chicoteando
            ctx.strokeStyle = cor; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(rabo, v.y);
            for (let i = 1; i <= 16; i++) { const d = i / 16, x = rabo - d * (rabo + 40); ctx.lineTo(x, v.y + Math.sin(d * 13 + v.t * 34) * 17 * Math.min(1, d * 2.4) + d * 14); }
            ctx.stroke();
        }
        ctx.fillStyle = 'rgba(255,248,224,0.75)';                                       // riscos de vento, finos nas pontas
        for (let i = 0; i < 5; i++) { const y = v.y + (i - 2) * 13 + (i % 2) * 4, x = ponta - L * (0.25 + 0.2 * i % 0.7), w = 90 + 50 * espadaAcaso(i + 2); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - w * 0.5, y - 1.8); ctx.lineTo(x - w, y); ctx.lineTo(x - w * 0.5, y + 1.8); ctx.fill(); }
        ctx.translate(ponta, v.y); ctx.rotate(Math.sin(v.t * 60) * 0.012);
        ctx.drawImage(im, -L, -h * 0.17, L, h);                                         // a haste fica na linha do arpão
        ctx.restore();
    }
}
