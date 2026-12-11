// ============================================================
// ARSENAL - armas que agem sozinhas durante a partida (vendidas pela morsa na taverna)
//   Você equipa UMA arma por vez (a última que comprou ou escolheu no livro do Arsenal).
//   Arpão: a cada ARPAO_CADA segundos atravessa o mar na altura do inimigo mais perto do navio
//          e estoura todos que estiverem naquela linha.
// Carregue depois do rum.js e antes do taverna.js / game.js.
// ============================================================

const ARMAS = {
    arpao: { nome: 'Arpão', preco: 1500, img: 'taverna/arsenal-arpao.png' }
};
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
function armaReset() { armaT = 0; armaVoos = []; }

// alvo que vale para as armas (a moeda do Modo Ouro não conta)
const armaAlvoOk = e => !e.doomed && e.kind !== 'moedaOuro';

// chamado pelo update() do game.js (só com a partida rolando)
function armaTick(dt) {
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

// desenhado pelo game.js por cima dos inimigos
function armaDesenha() {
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
