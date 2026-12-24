// ======================================================
//  ESPADAS (vendidas na Espadaria, na taverna)
//  A espada equipada muda SÓ a aparência: o traço que o jogador desenha (no navio e em terra), o impacto no alvo,
//  o corte de luz das lutas em terra e a espada na mão do Jasper. O gesto, o reconhecimento do símbolo e o dano são sempre os mesmos.
//  (carregue DEPOIS do conves.js e ANTES do taverna.js)
// ======================================================

// contorno = borda escura do desenho, aura = brilho em volta, cor = o traço, miolo = o fio claro no meio
// imagem na loja: assets/images/taverna/espada-<id>.png (deitada, cabo à esquerda)
const ESPADAS = {
    classico: { nome: 'Espada de Jasper', preco: 0, contorno: '#3C4149', aura: 'rgba(214,228,236,0.35)', cor: '#A9B3B9', miolo: '#F4F8FA',
                texto: 'Acompanha Jasper desde o começo da jornada. Deixa um traço de aço.' },
    fogo:     { nome: 'Espada de Fogo', preco: 1000, contorno: '#3A0A06', aura: 'rgba(255,80,16,0.4)', cor: '#F2510F', miolo: '#FFE27A',
                texto: 'Guarda a Essência do Fogo. O traço queima no ar.' },
    agua:     { nome: 'Espada de Água', preco: 1500, contorno: '#0A2A4C', aura: 'rgba(40,140,230,0.4)', cor: '#2A86DC', miolo: '#C8F4FF',
                texto: 'Guarda a Essência da Água. O traço corre como a correnteza.' },
    terra:    { nome: 'Espada de Terra', preco: 2000, contorno: '#24160A', aura: 'rgba(90,60,30,0.45)', cor: '#8A5F34', miolo: '#E9CF9C',
                texto: 'Guarda a Essência da Terra. O traço racha como pedra.' },
    ar:       { nome: 'Espada de Ar', preco: 2500, contorno: 'rgba(38,96,104,0.75)', aura: 'rgba(200,245,245,0.3)', cor: '#BFEDEA', miolo: '#FFFFFF',
                texto: 'Guarda a Essência do Ar. O traço sopra como o vento.' },
    veneno:   { nome: 'Espada de Veneno', preco: 3000, contorno: '#0E2A0C', aura: 'rgba(110,220,30,0.35)', cor: '#4FA31C', miolo: '#D6FF5C',
                texto: 'Guarda a Essência do Veneno. O traço escorre e borbulha.' },
    raio:     { nome: 'Espada de Raio', preco: 3500, contorno: '#14204A', aura: 'rgba(60,140,255,0.45)', cor: '#FFC21E', miolo: '#FFFBE0',
                texto: 'Guarda a Essência do Raio. O traço estala como trovão.' },
    trevas:   { nome: 'Espada da Escuridão', preco: 4500, contorno: '#050308', aura: 'rgba(40,10,70,0.55)', cor: '#2A0F45', miolo: '#9A4DFF',
                texto: 'Guarda a Essência da Escuridão. O traço é a própria noite.' },
    luz:      { nome: 'Espada de Luz', preco: 5000, contorno: '#7A4A08', aura: 'rgba(255,232,140,0.5)', cor: '#FFCB3A', miolo: '#FFFFFF',
                texto: 'Guarda a Essência da Luz. O traço brilha como o sol.' }
};

let espadaEquip = 'classico';
try { espadaEquip = localStorage.getItem('pirateEspada') || 'classico'; } catch (e) { }
if (!ESPADAS[espadaEquip]) espadaEquip = 'classico';
function espadaEquipa(id) { espadaEquip = id; espadaArte(id); try { localStorage.setItem('pirateEspada', id); } catch (e) { } }

// pontos espaçados por igual ao longo do traço (com a direção para o lado), para os enfeites
function espadaPontos(pts, passo) {
    let tot = 0;
    for (let i = 1; i < pts.length; i++) tot += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    passo = Math.max(passo, tot / 60);                 // no máximo uns 60 enfeites (celular)
    const out = []; let falta = passo / 2;
    for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1], b = pts[i], d = Math.hypot(b.x - a.x, b.y - a.y);
        if (!d) continue;
        const dx = (b.x - a.x) / d, dy = (b.y - a.y) / d;
        let s = falta;
        for (; s <= d; s += passo) out.push({ x: a.x + dx * s, y: a.y + dy * s, nx: -dy, ny: dx });
        falta = s - d;
    }
    return out;
}
const espadaAcaso = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };   // 0 a 1, sempre igual para o mesmo n
function espadaLinha(pts, cor, larg) {
    ctx.beginPath(); pts.forEach((p, i) => { if (i) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); });
    ctx.strokeStyle = cor; ctx.lineWidth = larg; ctx.stroke();
}
function espadaEstrela(x, y, r) {
    ctx.beginPath();
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, q = k % 2 ? r * 0.28 : r; ctx.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
    ctx.closePath(); ctx.fill();
}

// figura com contorno grosso, no estilo do desenho do jogo
function espadaPinta(cor, borda, larg) { if (borda) { ctx.strokeStyle = borda; ctx.lineWidth = larg || 2.4; ctx.stroke(); } ctx.fillStyle = cor; ctx.fill(); }
function espadaBola(x, y, r) { ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, 6.2832); }
function espadaChama(x, y, l, h, bal) {
    ctx.beginPath(); ctx.moveTo(x - l, y); ctx.quadraticCurveTo(x - l * 1.1, y - h * 0.45, x + bal, y - h); ctx.quadraticCurveTo(x + l * 0.5, y - h * 0.55, x + l, y); ctx.closePath();
}
function espadaGota(x, y, r) { ctx.beginPath(); ctx.moveTo(x, y - r * 2); ctx.quadraticCurveTo(x + r * 1.1, y - r * 0.4, x + r, y + r * 0.3); ctx.arc(x, y + r * 0.3, r, 0, Math.PI); ctx.quadraticCurveTo(x - r * 1.1, y - r * 0.4, x, y - r * 2); ctx.closePath(); }
function espadaPedra(x, y, r, n) {
    ctx.beginPath();
    for (let k = 0; k < 5; k++) { const a = k * 1.257 + n, q = r * (0.75 + 0.45 * espadaAcaso(n * 5 + k)); ctx.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
    ctx.closePath();
}
function espadaEspiral(x, y, r, giro) {
    ctx.beginPath();
    for (let k = 0; k <= 14; k++) { const a = giro + k * 0.62, q = r * k / 14; if (k) ctx.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); else ctx.moveTo(x, y); }
}
function espadaFolha(x, y, r, giro) {
    const c = Math.cos(giro) * r, s = Math.sin(giro) * r;
    ctx.beginPath(); ctx.moveTo(x - c, y - s); ctx.quadraticCurveTo(x - s * 0.8, y + c * 0.8, x + c, y + s); ctx.quadraticCurveTo(x + s * 0.8, y - c * 0.8, x - c, y - s); ctx.closePath();
}
function espadaCaco(x, y, r, giro) { ctx.beginPath(); for (let k = 0; k < 3; k++) { const a = giro + k * 2.1, q = k ? r * 0.7 : r * 1.5; ctx.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } ctx.closePath(); }
// raio quebrado de um ponto a outro (n muda o desenho)
function espadaRaio(x0, y0, x1, y1, n, tremor) {
    ctx.beginPath(); ctx.moveTo(x0, y0);
    for (let k = 1; k < 5; k++) { const u = k / 5, d = (espadaAcaso(n + k * 3.7) - 0.5) * tremor; ctx.lineTo(x0 + (x1 - x0) * u + (y1 - y0) * d, y0 + (y1 - y0) * u - (x1 - x0) * d); }
    ctx.lineTo(x1, y1);
}

// o que cada elemento solta em volta do traço (alfa = transparência). tras = por trás do traço, frente = por cima
const ESPADA_ENFEITE = {
    fogo: {
        tras(pts, alfa, P) {
            for (const [m, cor, borda] of [[1, '#D42A0C', '#3A0A06'], [0.62, '#FF9A1E', null]])          // chama vermelha com contorno e chama laranja por dentro
                P.forEach((p, i) => {
                    const h = (13 + 12 * Math.abs(Math.sin(clock * 7 + i * 2.1))) * m;
                    ctx.globalAlpha = alfa; espadaChama(p.x, p.y + 2, 6.5 * m, h, Math.sin(clock * 6 + i) * 4); espadaPinta(cor, borda);
                });
        },
        frente(pts, alfa, P) {
            P.forEach((p, i) => {
                if (i % 2) return;
                const u = (clock * 1.1 + espadaAcaso(i)) % 1;                                             // brasa subindo
                ctx.globalAlpha = alfa * (1 - u); espadaBola(p.x + Math.sin(u * 6 + i) * 9, p.y - 14 - u * 38, 2.6 * (1 - u * 0.5)); espadaPinta(i % 4 ? '#FFC23A' : '#FF6A1A');
            });
        }
    },
    agua: {
        tras(pts, alfa, P) {
            P.forEach((p, i) => {                                                                        // cristas de onda dos dois lados, correndo pelo traço
                const s = i % 2 ? 1 : -1, r = 6 + 3.5 * Math.sin(clock * 6 - i * 0.9);
                ctx.globalAlpha = alfa; espadaBola(p.x + p.nx * s * 5, p.y + p.ny * s * 5, r); espadaPinta('#2A86DC', '#0A2A4C');
            });
            P.forEach((p, i) => { const s = i % 2 ? 1 : -1, r = 6 + 3.5 * Math.sin(clock * 6 - i * 0.9); espadaBola(p.x + p.nx * s * 5, p.y + p.ny * s * 5, r); ctx.fillStyle = i % 3 ? '#2A86DC' : '#54B8F0'; ctx.fill(); });
        },
        frente(pts, alfa, P) {
            ctx.globalAlpha = alfa * 0.95;
            espadaLinha(P.map((p, i) => { const d = 4.5 * Math.sin(i * 0.9 - clock * 9); return { x: p.x + p.nx * d, y: p.y + p.ny * d }; }), '#7FE3F5', 2.4);   // corrente de água
            P.forEach((p, i) => {
                if (i % 3) return;
                const u = (clock * 0.95 + espadaAcaso(i)) % 1, s = i % 2 ? 1 : -1;                        // gota que salta e cai
                ctx.globalAlpha = alfa * Math.min(1, (1 - u) * 2); espadaGota(p.x + s * (8 + u * 14), p.y - 26 * u + 52 * u * u, 3.2); espadaPinta('#8EDFFF', '#0A2A4C', 2);
            });
        }
    },
    terra: {
        frente(pts, alfa, P) {
            P.forEach((p, i) => {
                const s = i % 2 ? 1 : -1, d = 3 + 5 * espadaAcaso(i + 3), x = p.x + p.nx * s * d, y = p.y + p.ny * s * d, r = 5 + 4 * espadaAcaso(i);
                ctx.globalAlpha = alfa; espadaPedra(x, y, r, i); espadaPinta(['#7A5230', '#B58A4E', '#8E7A5E', '#5F6B32'][i % 4], '#24160A');      // pedras (uma em cada quatro com musgo)
                if (i % 2) return;
                const u = (clock * 0.9 + espadaAcaso(i + 7)) % 1;                                         // pedrinha e poeira caindo
                ctx.globalAlpha = alfa * (1 - u); espadaPedra(p.x + p.nx * s * 10, p.y + 6 + u * u * 38, 2.6, i); espadaPinta('#6B4A2A');
                ctx.globalAlpha = alfa * 0.28 * (1 - u); espadaBola(p.x + s * u * 12, p.y + 4 + u * 10, 4 + u * 8); espadaPinta('#D8BC8A');
            });
        }
    },
    ar: {
        tras(pts, alfa, P) {
            for (const [d, f] of [[-9, 0], [9, 2], [-15, 4]]) {                                          // correntes de vento ao lado do traço
                const L = P.map((p, i) => { const o = d + 4 * Math.sin(i * 0.55 - clock * 7 + f); return { x: p.x + p.nx * o, y: p.y + p.ny * o }; });
                ctx.setLineDash([34, 20]); ctx.lineDashOffset = -clock * 150 + f * 13;
                ctx.globalAlpha = alfa * 0.55; espadaLinha(L, '#2F7A80', 4.2); ctx.globalAlpha = alfa * 0.95; espadaLinha(L, '#EAFBFA', 2.2);
            }
            ctx.setLineDash([]);
        },
        frente(pts, alfa, P) {
            P.forEach((p, i) => {
                const s = i % 2 ? 1 : -1;
                if (i % 5 === 2) {                                                                       // redemoinho
                    ctx.globalAlpha = alfa * 0.9; espadaEspiral(p.x + p.nx * s * 15, p.y + p.ny * s * 15, 8, -clock * 7 + i);
                    ctx.strokeStyle = '#2F7A80'; ctx.lineWidth = 3.8; ctx.stroke(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.9; ctx.stroke();
                } else if (i % 5 === 0) {                                                                // folha levada pelo vento
                    const u = (clock * 0.7 + espadaAcaso(i)) % 1;
                    ctx.globalAlpha = alfa * Math.sin(u * Math.PI); espadaFolha(p.x + (u - 0.3) * 46, p.y - 12 * Math.sin(u * 7) - 6, 5.5, u * 9 + i); espadaPinta('#7FC9A8', '#1F5A50', 1.8);
                }
            });
        }
    },
    veneno: {
        tras(pts, alfa, P) {
            const bolha = (cor, borda) => P.forEach((p, i) => {                                          // gosma: caroços que incham, com pingos escorrendo
                const r = 6 + 3 * Math.sin(clock * 3 + i * 1.9);
                ctx.globalAlpha = alfa; espadaBola(p.x, p.y, r + 1); espadaPinta(cor, borda);
                if (i % 3 === 0) { const h = 9 + 9 * (0.5 + 0.5 * Math.sin(clock * 2.2 + i)); ctx.beginPath(); ctx.moveTo(p.x - 3.6, p.y); ctx.lineTo(p.x - 2.4, p.y + h); ctx.arc(p.x, p.y + h, 3.2, Math.PI, 0, true); ctx.lineTo(p.x + 3.6, p.y); ctx.closePath(); espadaPinta(cor, borda); }
            });
            bolha('#4FA31C', '#0E2A0C'); bolha('#4FA31C', null);
        },
        frente(pts, alfa, P) {
            P.forEach((p, i) => {
                if (i % 2) return;
                const u = (clock * 0.6 + espadaAcaso(i)) % 1, s = i % 4 ? 1 : -1, x = p.x + s * 7 + Math.sin(u * 7 + i) * 4, y = p.y - 4 - u * 30;
                if (i % 4 === 0) { ctx.globalAlpha = alfa * 0.34 * Math.sin(u * Math.PI); espadaBola(x, y, 6 + u * 8); espadaPinta('#7FD02A'); return; }   // nuvem tóxica
                ctx.globalAlpha = alfa * (u < 0.9 ? 1 : 0); espadaBola(x, y, 2.5 + u * 3.5); espadaPinta('#B6F03A', '#0E2A0C', 2);                       // bolha
                espadaBola(x - 1.2, y - 1.4, 1.1); espadaPinta('#F6FFD6');
            });
        }
    },
    raio: {
        tras(pts, alfa, P) {
            const n = Math.floor(clock * 14);
            P.forEach((p, i) => {                                                                        // ramificações azuis
                if (espadaAcaso(i * 3.1 + n) > 0.3) return;
                const s = espadaAcaso(i + n) > 0.5 ? 1 : -1, c = 20 + 16 * espadaAcaso(i * 5 + n), t = (espadaAcaso(i + n * 2) - 0.5) * 20;
                ctx.globalAlpha = alfa; espadaRaio(p.x, p.y, p.x + p.nx * s * c - p.ny * t, p.y + p.ny * s * c + p.nx * t, i + n, 0.9);
                ctx.strokeStyle = '#14204A'; ctx.lineWidth = 5; ctx.stroke(); ctx.strokeStyle = '#4DA6FF'; ctx.lineWidth = 2.6; ctx.stroke();
            });
        },
        frente(pts, alfa, P) {
            const n = Math.floor(clock * 14);
            const L = P.map((p, i) => { const d = i % 2 ? 6 : -6, e = d + (espadaAcaso(i + n * 7.3) - 0.5) * 5; return { x: p.x + p.nx * e, y: p.y + p.ny * e }; });
            ctx.globalAlpha = alfa; ctx.lineJoin = 'miter'; espadaLinha(L, '#14204A', 5); espadaLinha(L, '#FFE66B', 2.6); ctx.lineJoin = 'round';     // relâmpago dourado em zigue-zague
            P.forEach((p, i) => { if (espadaAcaso(i + n * 1.7) > 0.86) { ctx.fillStyle = '#FFFFFF'; espadaEstrela(p.x + p.nx * 11, p.y + p.ny * 11, 6); } });
        }
    },
    trevas: {
        tras(pts, alfa, P) {
            P.forEach((p, i) => {                                                                        // sombra que sobe
                if (i % 2) return;
                const u = (clock * 0.55 + espadaAcaso(i)) % 1;
                ctx.globalAlpha = alfa * 0.5 * Math.sin(u * Math.PI); espadaBola(p.x + Math.sin(u * 5 + i) * 9, p.y - u * 34, 6 + u * 9); espadaPinta('#150822');
            });
            P.forEach((p, i) => {                                                                        // garras negras que crescem e encolhem
                const c = 12 + 9 * Math.abs(Math.sin(clock * 3 + i * 1.7)), s = i % 2 ? 1 : -1;
                ctx.globalAlpha = alfa; ctx.beginPath(); ctx.moveTo(p.x - p.ny * 6, p.y + p.nx * 6); ctx.lineTo(p.x + p.nx * s * c + p.ny * 7, p.y + p.ny * s * c - p.nx * 7); ctx.lineTo(p.x + p.ny * 5, p.y - p.nx * 5); ctx.closePath(); espadaPinta(i % 3 ? '#0A0610' : '#3B1466', '#050308', 1.5);
            });
        },
        frente(pts, alfa, P) {
            P.forEach((p, i) => {
                if (i % 3) return;
                const u = (clock * 0.7 + espadaAcaso(i + 5)) % 1, s = i % 2 ? 1 : -1;                     // fragmentos roxos
                ctx.globalAlpha = alfa * (1 - u); espadaCaco(p.x + p.nx * s * (8 + u * 18), p.y + p.ny * s * (8 + u * 18) - u * 8, 4, clock * 3 + i); espadaPinta('#8A3FE0', '#050308', 2);
            });
        }
    },
    luz: {
        tras(pts, alfa, P) {
            P.forEach((p, i) => {                                                                        // raios de luz para os dois lados
                const c = 13 + 6 * Math.sin(clock * 4 + i * 1.3);
                ctx.globalAlpha = alfa * 0.9; ctx.fillStyle = i % 2 ? '#FFE88A' : '#FFC02E';
                for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(p.x - p.ny * 4, p.y + p.nx * 4); ctx.lineTo(p.x + p.nx * s * (6 + c), p.y + p.ny * s * (6 + c)); ctx.lineTo(p.x + p.ny * 4, p.y - p.nx * 4); ctx.fill(); }
            });
        },
        frente(pts, alfa, P) {
            P.forEach((p, i) => {
                if (i % 2) return;
                const u = (clock * 0.7 + espadaAcaso(i)) % 1, s = i % 4 ? 1 : -1, r = 7 * Math.sin(u * Math.PI);   // estrelinhas que nascem e somem
                ctx.globalAlpha = alfa; espadaEstrelaBorda(p.x + p.nx * s * (4 + u * 16), p.y + p.ny * s * (4 + u * 16) - u * 6, r);
            });
        }
    }
};
function espadaEstrelaBorda(x, y, r) { if (r < 1) return; ctx.fillStyle = '#B87A12'; espadaEstrela(x, y, r + 2.2); ctx.fillStyle = '#FFFDEB'; espadaEstrela(x, y, r); }
const ESPADA_PASSO = { fogo: 13, agua: 12, terra: 13, ar: 13, veneno: 12, raio: 15, trevas: 13, luz: 20 };   // distância entre os enfeites (px)

// ---------- impacto: o elemento explode no alvo atingido (o dano é o mesmo) ----------
const IMPACTO_DURA = 0.6, IMPACTO_MAX = 8;             // segundos e quantos ao mesmo tempo (celular)
let espadaImpactos = [];
function espadaImpacto(x, y) {
    if (!ESPADA_ENFEITE[espadaEquip]) return;
    espadaImpactos.push({ x: x, y: y, t0: clock, id: espadaEquip, n: Math.floor(Math.random() * 90) });
    if (espadaImpactos.length > IMPACTO_MAX) espadaImpactos.shift();
}
function espadaDesenhaImpactos() {
    if (!espadaImpactos.length) return;
    espadaImpactos = espadaImpactos.filter(m => clock >= m.t0 && clock - m.t0 < IMPACTO_DURA);
    for (const m of espadaImpactos) {
        const u = (clock - m.t0) / IMPACTO_DURA, e = 1 - (1 - u) * (1 - u) * (1 - u), some = Math.min(1, (1 - u) * 2.2);
        ctx.save(); ctx.translate(m.x, m.y); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.globalAlpha = some;
        const A = espadaArte(m.id);
        if (A) espadaImpactoArte(A, u, m.n); else ESPADA_IMPACTO[m.id](u, e, some, m.n);
        ctx.restore();
    }
}
// q voltas em torno do centro: f(ângulo, i, acaso)
function espadaRoda(q, n, f) { for (let i = 0; i < q; i++) f(i * 6.2832 / q + n + espadaAcaso(n + i) * 0.4, i, espadaAcaso(n * 3 + i)); }
function espadaAnel(r, cor, borda, larg) { if (r <= 0) return; espadaBola(0, 0, r); ctx.strokeStyle = borda; ctx.lineWidth = larg + 4; ctx.stroke(); ctx.strokeStyle = cor; ctx.lineWidth = larg; ctx.stroke(); }
const ESPADA_IMPACTO = {
    fogo(u, e, a, n) {                                 // labaredas abrindo em roda
        for (const [m, cor, borda] of [[1, '#D42A0C', '#3A0A06'], [0.68, '#FF9A1E', null], [0.36, '#FFE27A', null]])
            espadaRoda(9, n, (g, i, k) => { ctx.save(); ctx.rotate(g); espadaChama(0, -8 * e, 13 * m * (1 - u * 0.5), (34 + 26 * k) * e * m + 6, 6 * Math.sin(clock * 12 + i)); espadaPinta(cor, borda, 3); ctx.restore(); });
        espadaBola(0, 0, 15 * (1 - u) + 4); espadaPinta('#FFF3B8');
        espadaRoda(7, n + 2, (g, i, k) => { const d = (40 + 45 * k) * e; espadaBola(Math.cos(g) * d, Math.sin(g) * d - 14 * u, 3.4 * (1 - u)); espadaPinta('#FFC23A'); });
    },
    agua(u, e, a, n) {                                 // coroa de respingos
        espadaAnel(12 + 44 * e, '#54B8F0', '#0A2A4C', 8 * (1 - u) + 1);
        espadaAnel(6 + 24 * e, '#C8F4FF', '#2A86DC', 5 * (1 - u) + 1);
        espadaRoda(11, n, (g, i, k) => { const d = (28 + 40 * k) * e; ctx.save(); ctx.translate(Math.cos(g) * d, Math.sin(g) * d + 30 * u * u); ctx.rotate(g + Math.PI / 2); espadaGota(0, 0, (7 - 3 * k) * (1 - u * 0.5)); espadaPinta(i % 2 ? '#2A86DC' : '#8EDFFF', '#0A2A4C'); ctx.restore(); });
    },
    terra(u, e, a, n) {                                // rachaduras e lascas de pedra
        espadaRoda(6, n, (g, i, k) => { const d = (40 + 26 * k) * Math.min(1, e * 1.4); espadaRaio(0, 0, Math.cos(g) * d, Math.sin(g) * d, n + i * 9, 0.4); ctx.strokeStyle = '#24160A'; ctx.lineWidth = 6 * (1 - u * 0.6); ctx.stroke(); ctx.strokeStyle = '#E9CF9C'; ctx.lineWidth = 1.6; ctx.stroke(); });
        ctx.globalAlpha = a * 0.4; espadaRoda(6, n + 1, (g, i, k) => { espadaBola(Math.cos(g) * 36 * e, Math.sin(g) * 30 * e, 10 + 14 * e); espadaPinta('#D8BC8A'); }); ctx.globalAlpha = a;
        espadaRoda(10, n + 3, (g, i, k) => { const d = (30 + 46 * k) * e; espadaPedra(Math.cos(g) * d, Math.sin(g) * d + 46 * u * u, 5 + 6 * k, i + u * 3); espadaPinta(['#7A5230', '#B58A4E', '#8E7A5E', '#5F6B32'][i % 4], '#24160A'); });
    },
    ar(u, e, a, n) {                                   // rajada em redemoinho que se abre
        ctx.rotate(-u * 3);
        for (let k = 0; k < 3; k++) for (const [cor, l] of [['#2F7A80', 7], ['#F2FFFE', 3.8]]) espadaRoda(3, k * 0.7, g => { ctx.beginPath(); ctx.arc(0, 0, (18 + k * 17) * e + 3, g, g + 1.5); ctx.strokeStyle = cor; ctx.lineWidth = l * (1 - u * 0.5); ctx.stroke(); });
        espadaRoda(5, n, (g, i, k) => { const d = (34 + 40 * k) * e; espadaFolha(Math.cos(g) * d, Math.sin(g) * d, 7, g * 3 + u * 6); espadaPinta('#7FC9A8', '#1F5A50', 2); });
    },
    veneno(u, e, a, n) {                               // nuvem tóxica com bolhas
        const nuvem = (cor, borda, m) => espadaRoda(7, n, (g, i, k) => { espadaBola(Math.cos(g) * 30 * e, Math.sin(g) * 24 * e - 10 * u, (13 + 11 * k) * m * Math.min(1, e * 1.3)); espadaPinta(cor, borda, 5); });
        ctx.globalAlpha = a * 0.9; nuvem('#4FA31C', '#0E2A0C', 1); nuvem('#4FA31C', null, 1); nuvem('#8FD62E', null, 0.6); ctx.globalAlpha = a;
        espadaRoda(7, n + 4, (g, i, k) => { const x = Math.cos(g) * (20 + 34 * k) * e, y = Math.sin(g) * 26 * e - 40 * u * k, r = 3 + 5 * k; espadaBola(x, y, r); espadaPinta('#C6F54A', '#0E2A0C', 2.2); espadaBola(x - r * 0.3, y - r * 0.35, r * 0.28); espadaPinta('#F9FFE4'); });
    },
    raio(u, e, a, n) {                                 // descarga elétrica
        const q = n + Math.floor(clock * 20);
        espadaRoda(8, n, (g, i, k) => { const d = (40 + 34 * k) * Math.min(1, e * 1.6); espadaRaio(0, 0, Math.cos(g) * d, Math.sin(g) * d, q + i * 11, 0.7); ctx.strokeStyle = '#14204A'; ctx.lineWidth = 8 * (1 - u * 0.5); ctx.stroke(); ctx.strokeStyle = i % 2 ? '#4DA6FF' : '#FFC21E'; ctx.lineWidth = 4.4 * (1 - u * 0.5); ctx.stroke(); });
        ctx.fillStyle = '#14204A'; espadaEstrela(0, 0, 34 * (1 - u) + 3); ctx.fillStyle = '#FFFBE0'; espadaEstrela(0, 0, 29 * (1 - u));
    },
    trevas(u, e, a, n) {                               // a escuridão se fecha sobre o alvo e estoura
        const f = u < 0.4 ? 1 - u / 0.4 * 0.45 : 0.55 + (u - 0.4) * 1.1;
        espadaRoda(10, n - u * 2, (g, i, k) => { ctx.save(); ctx.rotate(g); ctx.beginPath(); ctx.moveTo(-11, -16 * f); ctx.quadraticCurveTo(-3, -40 * f, 8, -(48 + 22 * k) * f); ctx.quadraticCurveTo(5, -30 * f, 11, -16 * f); ctx.closePath(); espadaPinta(i % 3 ? '#0A0610' : '#3B1466', '#050308', 3); ctx.restore(); });
        espadaBola(0, 0, 30 * f); espadaPinta('#0A0610'); espadaAnel(23 * f, '#9A4DFF', '#2A0F45', 3);
        espadaRoda(7, n + 2, (g, i, k) => { const d = (36 + 40 * k) * e; espadaCaco(Math.cos(g) * d, Math.sin(g) * d, 6 * (1 - u * 0.4), g + u * 6); espadaPinta('#8A3FE0', '#050308', 2.4); });
    },
    luz(u, e, a, n) {                                  // raios de luz e estrelas
        ctx.save(); ctx.rotate(u * 0.8);
        espadaRoda(12, 0, (g, i) => { ctx.save(); ctx.rotate(i * 0.5236); const d = (i % 2 ? 44 : 68) * Math.min(1, e * 1.3); ctx.beginPath(); ctx.moveTo(-6 * (1 - u), -10); ctx.lineTo(0, -d - 10); ctx.lineTo(6 * (1 - u), -10); ctx.closePath(); espadaPinta(i % 2 ? '#FFE88A' : '#FFC02E', '#7A4A08', 2.6); ctx.restore(); });
        ctx.restore(); espadaBola(0, 0, 22 * (1 - u) + 2); espadaPinta('#FFFFFF', '#FFCB3A', 6);
        espadaRoda(6, n, (g, i, k) => { const d = (40 + 40 * k) * e; espadaEstrelaBorda(Math.cos(g) * d, Math.sin(g) * d, 9 * (1 - u)); });
    }
};

// ---------- efeito com ARTE: assets/images/efeitos/<id>-traco.png e <id>-pecas.png ----------
// (medidas impressas por efeito_corta.py; enquanto a imagem não chega, ou se a espada não está aqui, vale o desenho por código)
// larg = largura do traço inteiro; a..b = o pedaço do meio que se repete em traços longos (cópia pronta logo depois do traço); ea, eb = grossura nas duas pontas dele; cai = os pedaços soltos caem (água, pedra) em vez de subir (fogo); gira = quanto o clarão e a explosão rodopiam (vento; negativo = para a esquerda; giraFim = o último quadro também); cabeca = a ponta é um bicho: vira para não ficar de cabeça para baixo quando o traço vai para a esquerda; treme = tranco elétrico em vez de ondular
const ESPADA_ARTE = {
    fogo: { larg: 652, a: 231, b: 465, ea: 38, eb: 78 },
    agua: { larg: 639, a: 213, b: 359, ea: 38, eb: 62, cai: true },
    terra: { larg: 648, a: 218, b: 366, ea: 38, eb: 61, cai: true },
    ar: { larg: 666, a: 234, b: 465, ea: 41, eb: 84, gira: -5 },
    veneno: { larg: 681, a: 225, b: 459, ea: 40, eb: 94, cai: true, cabeca: true },
    raio: { larg: 601, a: 204, b: 414, ea: 36, eb: 81, treme: true },
    trevas: { larg: 578, a: 191, b: 313, ea: 40, eb: 65, cabeca: true, gira: -1.2 },
    luz: { larg: 597, a: 199, b: 330, ea: 36, eb: 60, cai: true, cabeca: true, gira: -2.6, giraFim: true }
};
const ARTE_ALT = 14;                                  // altura da faixa na tela (px), com as chamas
function espadaArte(id) {                              // só baixa a arte da espada que está em uso (ou aberta na loja)
    const A = ESPADA_ARTE[id];
    if (!A) return null;
    if (!A.traco) for (const n of ['traco', 'pecas']) { A[n] = new Image(); A[n].src = 'assets/images/efeitos/' + id + '-' + n + '.png'; }
    return A.traco.complete && A.traco.naturalWidth && A.pecas.complete && A.pecas.naturalWidth ? A : null;
}
espadaArte(espadaEquip);
// a arte acompanha o traço: fatias finas da faixa, cada uma virada para onde o dedo foi. a cabeça fica na ponta do dedo
function espadaFaixa(A, pts, alfa, alt) {
    const H = 160, ac = [0];
    for (let i = 1; i < pts.length; i++) ac.push(ac[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
    const tot = ac[ac.length - 1];
    if (tot < 2) return;
    let z = alt / H, nat = A.larg * z;                 // escala e comprimento natural da faixa
    if (tot < nat) { z *= Math.max(0.55, tot / nat); nat = A.larg * z; }
    const vao = (A.b - A.a) * z, q = tot > nat ? Math.round((tot - nat) / vao) : 0, est = tot / (nat + q * vao);   // q repetições do meio; est = esticadinha para fechar a conta
    const la = A.a * z * est, lv = vao * est;
    let j = 1;
    const em = s => { s = Math.max(0, Math.min(tot, s)); while (j > 1 && ac[j - 1] > s) j--; while (j < pts.length - 1 && ac[j] < s) j++; const d = ac[j] - ac[j - 1], u = d ? (s - ac[j - 1]) / d : 0, a = pts[j - 1], b = pts[j]; return [a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u]; };
    const passo = Math.max(3.4, tot / 130), n = Math.ceil(tot / passo), p = tot / n, jan = Math.min(alt * 0.22, tot * 0.12);
    let antes = null, vira = 1;
    if (A.cabeca) {                                    // rola até ficar em pé (0,16 s); a posição fica guardada no próprio traço
        const f = em(tot), g = em(tot - Math.min(tot, alt * 0.8)), d = Math.hypot(f[0] - g[0], f[1] - g[1]) || 1, c = (f[0] - g[0]) / d;
        if (pts.vira === undefined) { pts.vira = pts.lado = c < 0 ? -1 : 1; pts.viraT = clock; }
        if (Math.abs(c) > 0.3) pts.lado = c < 0 ? -1 : 1;
        const m = Math.max(0, clock - pts.viraT) * 12.5; pts.viraT = clock;
        pts.vira = pts.lado > pts.vira ? Math.min(pts.lado, pts.vira + m) : Math.max(pts.lado, pts.vira - m);
        vira = Math.abs(pts.vira) < 0.25 ? 0.25 * (pts.vira < 0 ? -1 : 1) : pts.vira;
    }
    ctx.globalAlpha = alfa;
    for (let i = 0; i < n; i++) {
        const s = (i + 0.5) * p, c = em(s), t0 = em(s - jan), t1 = em(s + jan);
        const g = Math.atan2(t1[1] - t0[1], t1[0] - t0[0]);
        let sx, gros = 1;                              // de onde sai a fatia e quanto engrossa
        if (s < la) sx = s / (z * est);
        else if (s < la + q * lv) {
            const v = s - la, d = (v % lv) / lv, m = v / (q * lv);
            sx = A.larg + 4 + d * (A.b - A.a); gros = (A.ea + (A.eb - A.ea) * m * 0.6) / (A.ea + (A.eb - A.ea) * d);
        } else { sx = (s - q * lv) / (z * est); const d = (sx - A.a) / (A.b - A.a); if (q && d < 1) gros = (A.ea + (A.eb - A.ea) * (0.6 + 0.4 * d)) / (A.ea + (A.eb - A.ea) * d); }
        let dg = antes === null ? 0 : g - antes; dg = Math.abs(Math.atan2(Math.sin(dg), Math.cos(dg))); antes = g;
        const lw = p + 1.2 + dg * alt * 0.3, sw = Math.max(1, lw / (z * est)), onda = (A.treme ? (espadaAcaso(Math.floor(clock * 16) * 3.1 + Math.floor(s / 26)) - 0.5) * 3.2 : Math.sin(clock * 13 - s * 0.09) * 1.6) * Math.min(1, s / 40);
        const h = H * z * gros * (1 + 0.07 * Math.sin(clock * 17 - s * 0.13)), ini = sx > A.larg ? A.larg + 4 : 0, x0 = Math.max(ini, Math.min((ini ? A.traco.naturalWidth : A.larg) - sw, sx - sw / 2));
        ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(g); if (vira !== 1) ctx.scale(1, vira);
        ctx.drawImage(A.traco, x0, 0, sw, H, -lw / 2, -h / 2 + onda, lw, h);
        ctx.restore();
    }
}
// um dos 4 pedaços soltos da folha (0 e 1 = faíscas, 2 = labareda, 3 = lasca)
function espadaPeca(A, k, x, y, tam, giro) { ctx.save(); ctx.translate(x, y); ctx.rotate(giro); ctx.drawImage(A.pecas, 900, 75 * k, 75, 75, -tam / 2, -tam / 2, tam, tam); ctx.restore(); }
function espadaTracoArte(A, pts, alfa, alt) {
    espadaFaixa(A, pts, alfa, alt);
    espadaPontos(pts, 34).forEach((p, i) => {          // faíscas e lascas que se soltam do traço
        const u = (clock * 0.9 + espadaAcaso(i)) % 1, s = i % 2 ? 1 : -1, lasca = i % 4 === 3, cai = lasca || A.cai;
        ctx.globalAlpha = alfa * Math.min(1, (1 - u) * 1.8);
        espadaPeca(A, lasca ? 3 : i % 3 === 0 ? 2 : i % 2, p.x + s * (6 + u * 12), p.y + (cai ? -10 * u + 44 * u * u : -12 - u * 34), (lasca ? 5 : 6) * (1 - u * 0.5), lasca ? u * 5 * s : 0);
    });
}
// impacto com arte: clarão, explosão e fumaça, com lascas voando
function espadaImpactoArte(A, u, n) {
    const quadro = (k, tam, a, y) => { if (a <= 0) return; ctx.globalAlpha = Math.min(1, a); ctx.save(); if (A.gira && (k < 2 || A.giraFim)) ctx.rotate(u * A.gira); if (A.treme && k < 2) { const v = Math.floor(clock * 18); ctx.rotate((espadaAcaso(v + n) - 0.5) * 0.35); if (v % 2) ctx.scale(-1, 1); } ctx.drawImage(A.pecas, 300 * k, 0, 300, 300, -tam / 2, -tam / 2 + (y || 0), tam, tam); ctx.restore(); };
    if (u > 0.42) quadro(2, 150 + 26 * u, u < 0.6 ? (u - 0.42) / 0.12 : (1 - u) / 0.4, -26 * (u - 0.42));
    if (u >= 0.12 && u < 0.62) { const v = (u - 0.12) / 0.5; quadro(1, 175 * (0.62 + 0.38 * (1 - (1 - v) * (1 - v) * (1 - v))), (1 - v) / 0.35); }
    if (u < 0.16) quadro(0, 130 * (0.6 + 2.5 * u), 1);
    const e = 1 - (1 - u) * (1 - u);
    ctx.globalAlpha = Math.min(1, (1 - u) * 2);
    if (u > 0.1) espadaRoda(8, n, (g, i, k) => { const d = (44 + 46 * k) * e; espadaPeca(A, i % 2 ? 3 : i % 4 ? 2 : 1, Math.cos(g) * d, Math.sin(g) * d + (i % 2 || A.cai ? 60 * u * u : -10 * u), (i % 2 ? 20 : 16) * (1 - u * 0.4), i % 2 ? u * 7 + i : 0); });
}

// o traço da Espada de Jasper: uma lâmina de aço que nasce fina, engrossa e termina em ponta, com o fio claro de um lado
// e um brilho correndo por ela
const LAMINA_LARG = 5;                                 // largura da lâmina no ponto mais grosso (px)
function espadaLamina(pts, alfa, larg) {
    let tot = 0; for (let i = 1; i < pts.length; i++) tot += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    if (tot < 2) return;
    const E = ESPADAS.classico, P = espadaPontos(pts, Math.max(2.5, tot / 110)), n = P.length;
    if (n < 2) return;
    larg *= Math.min(1, 0.35 + tot / 130);
    const g = u => Math.max(0.08, Math.min(1, u / 0.45) ** 0.8 * Math.min(1, (1 - u) / 0.16) ** 0.75), brilho = (clock * 0.9) % 1.5;
    const camada = (cor, k, soma, lado, de, ate) => {  // k = fração da largura; lado = desloca para o fio
        ctx.strokeStyle = cor;
        for (let i = 1; i < n; i++) {
            const u = i / (n - 1); if (u < de || u > ate) continue;
            const w = larg * g(u), a = P[i - 1], b = P[i], d = w * lado;
            ctx.lineWidth = w * k + soma; ctx.beginPath(); ctx.moveTo(a.x + a.nx * d, a.y + a.ny * d); ctx.lineTo(b.x + b.nx * d, b.y + b.ny * d); ctx.stroke();
        }
    };
    ctx.globalAlpha = alfa;
    camada(E.contorno, 1, 2.4, 0, 0, 1); camada('#87929A', 1, 0, 0, 0, 1); camada('#B9C3C9', 0.55, 0, 0.2, 0, 1); camada(E.miolo, 0.2, 0, 0.36, 0.06, 0.97);
    camada('#FFFFFF', 0.8, 0, 0.04, brilho - 0.05, brilho + 0.03); camada('#FFFFFF', 0.6, 0, 0.04, brilho + 0.06, brilho + 0.085);
}
// o traço que o jogador desenha
function espadaTraco(pts, alfa, id) {
    const E = ESPADAS[id || espadaEquip], enf = ESPADA_ENFEITE[id || espadaEquip];
    if (pts.length < 2 || alfa <= 0) return true;
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (!enf) { espadaLamina(pts, alfa, LAMINA_LARG); ctx.restore(); return true; }   // a Espada de Jasper
    const A = espadaArte(id || espadaEquip);
    if (A) espadaTracoArte(A, pts, alfa, ARTE_ALT); else espadaRisca(E, enf, pts, alfa, ESPADA_PASSO[id || espadaEquip]);
    ctx.restore();
    return true;
}
// aura, enfeites de trás, traço com contorno, enfeites da frente (terra.js também usa, no corte)
function espadaRisca(E, enf, pts, alfa, passo) {
    const P = espadaPontos(pts, passo);
    ctx.globalAlpha = alfa; espadaLinha(pts, E.aura, 24);
    if (enf.tras) enf.tras(pts, alfa, P);
    ctx.globalAlpha = alfa; espadaLinha(pts, E.contorno, 12); espadaLinha(pts, E.cor, 7.5);
    if (enf.frente) enf.frente(pts, alfa, P);
    ctx.globalAlpha = alfa; espadaLinha(pts, E.miolo, 2.8);
}
// amostra do traço na página da loja
function espadaAmostra(id, cx, cy, larg) {
    const pts = [];
    for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push({ x: cx + (u - 0.5) * larg, y: cy + Math.sin(u * Math.PI * 2) * larg * 0.07 }); }
    if (!espadaTraco(pts, 1, id)) drawStroke(pts, '#E0B341', 1);
}
