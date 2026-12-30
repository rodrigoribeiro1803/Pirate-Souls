'use strict';
// ======================================================
//  CENA (só visual: não muda vida, tempo nem símbolos)
//  1. GUARDIÕES: golpe final curto e uma queda para cada um
//  2. ENTRADAS: cada chefe chega do seu jeito; um toque rápido na tela adianta
//  3. ÚLTIMA VIDA: a borda da tela e o coração pulsam
//  4. VITÓRIA: chuva de ouro atrás do cartão da ilha conquistada
//  (carregue DEPOIS do impacto.js e ANTES do game.js)
// ======================================================

const cenaAcaso = (a, b) => a + Math.random() * (b - a);
// joga n pedacinhos no ar: o = { v: [min, max] força, g: gravidade, tam: [min, max], sobe, larg, bolha, vida }
function cenaPo(x, y, n, cores, o) {
  for (let i = 0; i < n; i++) {
    const a = o.sobe ? -Math.PI / 2 + cenaAcaso(-0.7, 0.7) : Math.random() * 6.283, v = cenaAcaso(o.v[0], o.v[1]), t = cenaAcaso(o.tam[0], o.tam[1]);
    const d = { x: x + cenaAcaso(-0.5, 0.5) * (o.larg || 0), y: y + cenaAcaso(-0.5, 0.5) * (o.alto || 0), vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: o.g === undefined ? 300 : o.g, rot: Math.random() * 6, vr: o.lasca ? cenaAcaso(-9, 9) : 0, dw: t, dh: o.lasca ? t * 0.6 : 0, col: cores[Math.floor(Math.random() * cores.length)], round: !o.lasca, life: o.vida || 0.9, t: 0 };
    if (o.bolha) d.bub = t;
    debris.push(d);
  }
}

// ---------- 1. Guardiões ----------
const SUB_QUEDA_DURA = 1.3;            // segundos de cada queda (corre à parte: não atrasa a onda seguinte)
let subQuedas = [];                    // { F (foto), id, x, y, d, lado }
let subGolpe = null;                   // o corte: { t, x, y, giro, id, n, ultimo }

// a foto da última pose (o desenho dele usa o ctx: trocamos por um instante)
function subTira(s) {
  const k = Math.min(2, telaDpr()), S = Math.ceil((s.jeito === 'golpe' ? H * 1.4 : s.d.alt * 2.6) * (s.esc || 1)), cv = document.createElement('canvas'), q = cv.getContext('2d'), era = ctx;
  cv.width = cv.height = Math.ceil(S * k); q.scale(k, k); q.translate(S / 2, S / 2);
  ctx = q; try { subDesenhaCorpo(s); } finally { ctx = era; }
  const F = quedaRecorta(s, cv, k, S, S); F.x += s.x - S / 2; F.y += s.y - (s.ar || 0) - S / 2;
  return F;
}
// chamado quando a última vida dele acaba (subAcerto, subchefes.js)
function subCai(s) {
  const ultimo = subs.every(o => o === s || o.fase === 'morre' || o.fase === 'foge');
  subGolpe = { t: 0, x: s.x, y: s.y - (s.ar || 0) - (s.jeito === 'golpe' ? H * 0.12 : 0), giro: -0.62 + Math.random() * 0.3, id: espadaEquip, n: Math.floor(Math.random() * 90), ultimo: ultimo };
  const F = subTira(s);
  if (F.vazia) return false;
  subQuedas.push({ F: F, id: s.d.id, x: s.x, y: s.y, d: 0, lado: s.x > W / 2 ? 1 : -1 });
  return true;
}
function subGolpeRitmo(dt) {           // um tranco; no último da onda, um instante de câmera lenta
  if (!subGolpe) return 1;
  const g = subGolpe; g.t += dt;
  if (g.t > 1) { subGolpe = null; return 1; }
  return g.t < 0.07 ? 0.05 : g.ultimo && g.t < 0.5 ? 0.35 + 0.65 * Math.pow((g.t - 0.07) / 0.43, 2) : 1;
}
// despenca girando e some; pinga = respingo lá embaixo
function cenaCai(Q, d, o) {
  const F = Q.F, x = F.x + F.w / 2, y = F.y + F.h / 2, sob = o.pulo || 0, dy = -sob * d + 900 * d * d;
  const mar = shipMetrics().deckY, a = (1 - impSobe(d, 0.75, 1.1)) * (1 - impSobe(y + dy, mar - 210, mar - 110)); if (a <= 0) return;   // some no mar, antes do convés
  ctx.save(); ctx.translate(x + Q.lado * (o.vai || 30) * d, y + dy); ctx.rotate(Q.lado * o.giro * d); ctx.scale(1 - 0.15 * d, 1 - 0.15 * d); ctx.translate(-x, -y); quedaInteira(F, a, o.cor || '#1a1420', (o.tinge || 0.25) * Math.min(1, d * 1.4)); ctx.restore();
  if (o.rastro && Math.random() < 0.6) cenaPo(x + Q.lado * (o.vai || 30) * d, y + dy, 1, o.rastro, { v: [10, 60], g: 60, tam: [3, 8], larg: F.w * 0.6, alto: F.h * 0.5, bolha: o.bolha });
}
// quebra em pedaços: a foto vira uma grade de cacos
function cenaRacha(Q, d, o) {
  const F = Q.F, n = o.n || 5, m = Math.max(3, Math.round(n * F.h / F.w)), T = 0.16;
  if (d < T) { ctx.save(); ctx.translate(Math.sin(d * 130) * 5, 0); quedaInteira(F, 1, o.cor, 0.7 * d / T); ctx.restore(); return; }
  const t = d - T, a = 1 - impSobe(t, 0.55, 1.05); if (a <= 0) return;
  if (!Q.cacos) { Q.cacos = []; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const ax = (i + 0.5) / n - 0.5, ay = (j + 0.5) / m - 0.5; Q.cacos.push({ i: i, j: j, vx: ax * cenaAcaso(220, 460), vy: ay * 260 - cenaAcaso(60, 260), vr: cenaAcaso(-7, 7) }); } }
  const sw = F.cv.width / n, sh = F.cv.height / m, w = F.w / n, h = F.h / m; ctx.globalAlpha = a;
  for (const c of Q.cacos) {
    ctx.save(); ctx.translate(F.x + (c.i + 0.5) * w + c.vx * t, F.y + (c.j + 0.5) * h + c.vy * t + 520 * t * t); ctx.rotate(c.vr * t);
    ctx.beginPath(); ctx.moveTo(-w * 0.56, -h * 0.3); ctx.lineTo(w * 0.1, -h * 0.58); ctx.lineTo(w * 0.58, h * 0.1); ctx.lineTo(-w * 0.1, h * 0.58); ctx.closePath(); ctx.clip();
    ctx.drawImage(F.cv, c.i * sw, c.j * sh, sw, sh, -w / 2, -h / 2, w, h); ctx.restore();
  }
}
const cenaSome = (Q, d, o) => quedaSome(Q.F, d, Object.assign({ ini: 0.08, fim: 1.05, borda: 0.45, sobe: true, voa: 36, tinge: 0.3, n: 2 }, o));
const SUB_QUEDAS = {
  // Capítulo 1
  baiacu(Q, d) {                                                                // esvazia e sai rodopiando
    const F = Q.F, x = F.x + F.w / 2, y = F.y + F.h / 2, z = 1 - 0.82 * impEase(d / 1.05), a = 1 - impSobe(d, 0.9, 1.15); if (a <= 0) return;
    const px = x + Math.sin(d * 11) * 70 * Math.min(1, d * 2), py = y - 190 * d + Math.cos(d * 9) * 24;
    ctx.save(); ctx.translate(px, py); ctx.rotate(d * 9 * Q.lado); ctx.scale(z, z * (0.75 + 0.25 * Math.cos(d * 26))); ctx.translate(-x, -y); quedaInteira(F, a, '#fff', 0); ctx.restore();
    if (Math.random() < 0.8) cenaPo(px, py, 1, ['#fff'], { v: [20, 70], g: -40, tam: [3, 8], bolha: true });
  },
  contramestre: (Q, d) => cenaSome(Q, d, { cor: '#B9FFC0', cores: ['rgba(170,255,180,0.7)', 'rgba(220,255,225,0.6)'], peso: { dw: 9 } }),
  macaco: (Q, d) => cenaCai(Q, d, { pulo: 240, giro: 2.6, rastro: ['#5E9A3C', '#8CC152', '#7A5230'] }),
  remora: (Q, d) => cenaCai(Q, d, { pulo: 200, giro: 5, tinge: 0.5, cor: '#0c2a3c', rastro: ['#BFECEC'], bolha: true }),
  ermitao(Q, d) { if (quedaUmaVez(Q.F, 'ouro')) cenaPo(Q.x, Q.y, 20, ['#FFE27A', '#F2C14E', '#C98A1E'], { v: [120, 340], g: 620, tam: [6, 11] }); cenaCai(Q, d, { pulo: 180, giro: 2.2 }); },
  arraia(Q, d) {                                                                // curto-circuito e apaga
    if (d < 0.55 && Math.random() < 0.7) zeuFaisca(Q.x + cenaAcaso(-0.5, 0.5) * Q.F.w, Q.y + cenaAcaso(-0.4, 0.4) * Q.F.h, 2, 180);
    if (d < 0.35) quedaInteira(Q.F, 1, '#EAF6FF', Math.sin(d * 70) > 0 ? 0.85 : 0.1); else cenaCai(Q, d - 0.35, { giro: 0.9, vai: 60, cor: '#0a1830', tinge: 0.75 });
  },
  tambor(Q, d) {                                                                // a pele estoura e as notas escapam
    if (quedaUmaVez(Q.F, 'nota')) for (let i = 0; i < 7; i++) quedaP.push({ x: Q.x + cenaAcaso(-30, 30), y: Q.y, vx: cenaAcaso(-80, 80), vy: cenaAcaso(-150, -60), s: Math.random() * 6, tam: cenaAcaso(18, 32), t: 0, dur: 1.2 });
    cenaSome(Q, d, { cor: '#CDA8FF', onda: 4, cores: ['#B98CFF', '#E9DBFF'] });
  },
  narval: (Q, d) => cenaCai(Q, d, { giro: 0.5, vai: 14, cor: '#0c2a3c', tinge: 0.6, rastro: ['#fff'], bolha: true }),
  espantalho: (Q, d) => cenaSome(Q, d, { cor: '#F2D27A', sobe: false, borda: 0.35, voa: 14, n: 4, cores: ['#E8C15A', '#C9962E', '#F6E2A0'], peso: { round: false, dw: 13, dh: 2.5, vr: 8, vy: -40, g: 240 } }),
  tentaculo(Q, d) {                                                             // recua para o fundo, se contorcendo
    const p = impSobe(d, 0.1, 1.15), F = Q.F;
    quedaFatias(F, 3, u => ({ dx: Math.sin(u * 8 + d * 13) * 22 * p * (1 - u * 0.6), dy: p * p * F.h * 1.05, a: 1 - impSobe(d, 1, 1.25), cor: '#07060f', t: 0.6 * p }));
    if (Math.random() < 0.6) cenaPo(Q.x, Math.min(H - 20, F.y + F.h * 0.9), 1, ['rgba(12,8,24,0.6)'], { v: [20, 90], g: -20, tam: [12, 26], larg: F.w });
  },
  // Capítulo 2
  'serpente-pedra': (Q, d) => cenaRacha(Q, d, { cor: '#D8D2C4', n: 6 }),
  aranha: (Q, d) => cenaCai(Q, d, { giro: 3.4, vai: 20, rastro: ['#F3EBD6'] }),
  'ave-bronze': (Q, d) => cenaRacha(Q, d, { cor: '#FFD08A', n: 6 }),
  sapo: (Q, d) => cenaCai(Q, d, { pulo: 320, giro: 3, vai: 60, rastro: ['rgba(110,150,60,0.9)', 'rgba(160,190,90,0.8)'] }),
  morcego: (Q, d) => cenaSome(Q, d, { cor: '#1a1030', tinge: 0.7, onda: 6, n: 3, cores: ['rgba(30,20,50,0.7)', 'rgba(70,50,110,0.6)'], peso: { dw: 12 } }),
  nuvem(Q, d) {                                                                 // chove tudo de uma vez
    const F = Q.F, z = 1 - impSobe(d, 0.15, 1.1); quedaFatias(F, 3, u => ({ sx: 1 + (1 - z) * 0.35, dy: -(1 - z) * 10, a: z, cor: '#EAF6FF', t: d < 0.14 ? 0.9 : 0 }));
    if (d < 0.85) cenaPo(Q.x, F.y + F.h * 0.7, 2, ['#9FD4F2', '#D6F0FF'], { v: [0, 20], g: 900, tam: [3, 5], larg: F.w * 0.8, vida: 0.6 });
  },
  livro: (Q, d) => cenaSome(Q, d, { cor: '#FFF1D0', n: 3, cores: ['#F3E6C4', '#E2CD9C', '#FFF8E4'], peso: { round: false, dw: 13, dh: 16, vr: 6, vy: -110, g: 90 } }),   // as páginas voam
  guerreiro: (Q, d) => cenaSome(Q, d, { cor: '#9FE0DC', onda: 6, cores: ['rgba(150,220,215,0.6)', 'rgba(210,245,240,0.5)'], peso: { dw: 11 } }),
  concha(Q, d) { if (d > 0.16 && quedaUmaVez(Q.F, 'perola')) cenaPo(Q.x, Q.y, 14, ['#FFFFFF', '#F4ECE0', '#FFE3EA'], { v: [90, 280], g: 480, tam: [6, 13] }); cenaRacha(Q, d, { cor: '#FFF1E2', n: 5 }); },
  'cavalo-mares': (Q, d) => cenaSome(Q, d, { cor: '#8FE0E4', tinge: 0.6, sobe: false, onda: 9, voa: -60, n: 4, cores: ['#BFECEC', '#5FB9BE', '#EAFBFB'], peso: { vy: 30, g: 560 } })   // volta a ser onda
};
function cenaTick(dt) {                // todo quadro da partida (game.js)
  if (subQuedas.length) { for (const q of subQuedas) q.d += dt; subQuedas = subQuedas.filter(q => q.d < SUB_QUEDA_DURA); }
  entradaTick(dt);
}
function subQuedasDesenha() {
  for (const Q of subQuedas) { ctx.save(); (SUB_QUEDAS[Q.id] || SUB_QUEDAS.remora)(Q, Q.d); ctx.restore(); }
  if (!boss && quedaP.length) quedaNotas();
}

// ---------- 2. entradas ----------
// t = o instante em que ele se impõe; fx(b, x, y, h) roda uma vez nesse instante; ar(b, u, x, y, h) roda antes dele (u de 0 a 1)
const ENTRADA_ZOOM = 0.06;
const bolhas = (x, y, n, l) => cenaPo(x, y, n, ['#fff'], { v: [30, 150], g: -90, tam: [3, 10], larg: l, alto: 40, bolha: true, vida: 1.2 });
const ENTRADAS = {
  sereia: { t: 1.7, ar: (b, u, x, y, h) => bolhas(x, y + h * 0.4, 1, 160), fx: (b, x, y) => bolhas(x, y, 26, 120) },
  fantasma: { t: 1.7, ar: (b, u, x, y, h) => cenaPo(x, y + h * 0.4, 1, ['rgba(140,230,170,0.4)'], { v: [10, 50], g: -30, tam: [18, 40], larg: 260, vida: 1.1 }), fx: (b, x, y) => cenaPo(x, y, 24, ['rgba(170,255,180,0.6)', 'rgba(220,255,225,0.5)'], { v: [80, 240], g: -20, tam: [8, 22] }) },
  tartaruga: { t: 1.8, fx: (b, x, y, h) => cenaPo(x, y + h * 0.4, 30, ['#BFECEC', '#EAFBFB', '#5FB9BE'], { v: [160, 380], g: 620, tam: [4, 11], larg: 220, sobe: true }) },
  tubarao: { t: 1.6, ar: (b, u, x, y) => bolhas(x, y, 1, 220), fx: (b, x, y) => { bolhas(x, y, 22, 180); cenaPo(x, y, 14, ['rgba(190,20,24,0.5)', 'rgba(120,8,14,0.5)'], { v: [30, 130], g: 0, tam: [14, 34] }); } },
  caranguejo: { t: 2, fx: (b, x, y, h) => cenaPo(x, y - h * 0.2, 28, ['#FFE27A', '#F2C14E', '#C98A1E'], { v: [200, 420], g: 700, tam: [6, 12], sobe: true, larg: 90 }) },
  enguia: { t: 1.7, ar: (b, u, x, y, h) => { if (Math.random() < 0.4) zeuFaisca(x + cenaAcaso(-100, 100), y + cenaAcaso(-60, 60), 1, 160); }, fx: (b, x, y) => { zeuFaisca(x, y, 34, 420); b.entraRaios = 0.45; } },
  musico: { t: 1.6, ar: (b, u, x, y, h) => { if (Math.random() < 0.12) entradaNota(x, y + h * 0.3); }, fx: (b, x, y) => { for (let i = 0; i < 9; i++) entradaNota(x, y); } },
  baleia: { t: 1.7, fx: (b, x, y) => cenaPo(x, y, 34, ['#FFFFFF', '#D8F4FF', '#A8D8EA'], { v: [160, 440], g: 560, tam: [4, 12], larg: 180, sobe: true }) },
  bruxa: { t: 1.8, ar: (b, u, x, y, h) => { const a = u * 16; cenaPo(x + Math.cos(a) * 110 * (1 - u * 0.6), y + h * 0.3 * Math.sin(a), 1, ['rgba(130,240,120,0.55)', 'rgba(60,120,70,0.55)'], { v: [5, 30], g: -40, tam: [10, 24] }); }, fx: (b, x, y) => cenaPo(x, y, 26, ['rgba(156,255,138,0.7)', 'rgba(70,130,80,0.6)'], { v: [70, 220], g: -30, tam: [8, 20] }) },
  kraken: { t: 1.8, ar: (b, u, x, y, h) => cenaPo(x, y + h * 0.4, 1, ['rgba(12,8,24,0.55)', 'rgba(52,36,84,0.5)'], { v: [20, 90], g: -30, tam: [16, 40], larg: W, vida: 1.1 }), fx: (b, x, y, h) => { cenaPo(x, y + h * 0.3, 34, ['rgba(12,8,24,0.6)', 'rgba(70,30,90,0.55)', 'rgba(150,30,40,0.4)'], { v: [120, 380], g: 240, tam: [10, 30], larg: W * 0.7 }); bolhas(x, y, 14, W * 0.8); } },
  medusa: { t: 1.9, fx: (b, x, y, h) => cenaPo(x, y + h * 0.45, 26, ['#B9B2A2', '#8E887A', '#B6F08A'], { v: [60, 220], g: 380, tam: [4, 11], larg: 150, lasca: true }) },
  minotauro: { t: 1.9, fx: (b, x, y, h) => { for (let i = -2; i <= 2; i++) minoPoeira(x + i * 34, y + h * 0.48, 5); cenaPo(x, y + h * 0.45, 14, ['#6a5a4a', '#9a8468'], { v: [120, 300], g: 700, tam: [5, 11], larg: 120, sobe: true, lasca: true }); } },
  ciclope: { t: 1.9, fx: (b, x, y, h) => cenaPo(x, y + h * 0.3, 40, ['#FFD27A', '#FF8A2A', '#FF5A1A'], { v: [160, 460], g: 520, tam: [2, 6], larg: 90, sobe: true }) },
  hidra: { t: 1.9, ar: (b, u, x, y, h) => bolhas(x, y + h * 0.48, Math.random() < 0.5 ? 1 : 0, 200), fx: (b, x, y, h) => cenaPo(x, y + h * 0.45, 32, ['rgba(74,92,48,0.95)', 'rgba(120,140,80,0.9)', '#B8E86A'], { v: [160, 400], g: 700, tam: [5, 13], larg: 200, sobe: true }) },
  cerbero: { t: 1.9, fx: (b, x, y, h) => { for (const i of [-1, 0, 1]) cenaPo(x + i * h * 0.3, y - h * 0.1, 13, ['#8FF0F0', '#3FB4C8', '#E4FFFF'], { v: [70, 260], g: -120, tam: [3, 9] }); } },
  zeus: { t: 1.7, ar: (b, u) => { if (u > 0.3 && Math.random() < 0.05) furiaRaio = 0.2; }, fx: (b, x, y, h) => { b.entraRaio = 0.45; sfx('zeusLanca'); zeuFaisca(x, y + h * 0.48, 36, 440); } },
  hades: { t: 1.9, ar: (b, u, x, y, h) => cenaPo(x, y + h * 0.45, Math.random() < 0.6 ? 1 : 0, ['rgba(20,16,34,0.5)', 'rgba(70,50,130,0.4)'], { v: [10, 50], g: -40, tam: [16, 36], larg: 220, vida: 1.1 }), fx: (b, x, y) => hadSolta(b, x, y, 9, false) },
  ares: { t: 1.7, fx: (b, x, y, h) => cenaPo(x, y + h * 0.4, 38, ['#FFD27A', '#FF8A2A', '#E8431A'], { v: [140, 420], g: 260, tam: [2, 7], larg: 160 }) },
  afrodite: { t: 1.8, fx: (b, x, y) => cenaPo(x, y, 30, ['#FFD9E6', '#FFC2D4', '#FFF6DC'], { v: [80, 280], g: 60, tam: [4, 10], vida: 1.3 }) },
  poseidon: { t: 1.9, fx: (b, x, y, h) => { cenaPo(x, y + h * 0.45, 40, ['#BFECEC', '#5FB9BE', '#FFFFFF'], { v: [200, 480], g: 700, tam: [4, 12], larg: 220, sobe: true }); } }
};
function entradaNota(x, y) { quedaP.push({ x: x + cenaAcaso(-90, 90), y: y + cenaAcaso(-40, 40), vx: cenaAcaso(-70, 70), vy: cenaAcaso(-140, -60), s: Math.random() * 6, tam: cenaAcaso(18, 36), t: 0, dur: 1.3 }); }
function entradaCorpo(b) {             // centro e altura do chefe
  const g = bossGeom(), h = g.h || Math.max(80, (g.bottom - g.y) * 2);
  return { x: g.x, y: g.pe ? g.pe - h * 0.5 : g.base ? g.base - h * 0.5 : g.y, h: h };
}
function entradaTick(dt) {
  const b = boss; if (!b || !ENTRADAS[b.kind] || b.entrou) return;
  const E = ENTRADAS[b.kind], c = entradaCorpo(b);
  if (b.t < E.t) { if (E.ar && b.t > 0.5 && !b.pula) E.ar(b, (b.t - 0.5) / (E.t - 0.5), c.x, c.y, c.h); return; }
  b.entrou = true; b.entraT = 0; E.fx(b, c.x, c.y, c.h); shake = Math.max(shake, 0.3); impacto(0.35, [40, 30, 90]);
}
// a câmera chega perto (finalCamera, impacto.js)
function entradaZoom() {
  const b = boss; if (!b || b.t > 2.9 || (b.phase !== 'entry' && b.phase !== 'fight')) return null;
  const z = 1 + ENTRADA_ZOOM * impEase((b.t - 0.7) / 0.9) * (1 - impEase((b.t - 2.1) / 0.7));
  if (z <= 1.0005) return null;
  const c = entradaCorpo(b); return { z: z, x: c.x, y: c.y };
}
let entradaSombra = null;              // o escuro em volta (uma folhinha, esticada na hora)
function entradaDesenha() {            // depois do chefe, antes dos letreiros e dos barris
  const b = boss; if (!b || b.t > 3.2 || !FURIA[b.kind] || (b.phase !== 'entry' && b.phase !== 'fight')) return;
  if (quedaP.length) quedaNotas();
  const c = entradaCorpo(b), k = impEase(b.t / 0.5) * (1 - impEase((b.t - 1.9) / 0.8));
  if (k > 0.01) {
    if (!entradaSombra) { const s = entradaSombra = document.createElement('canvas'), q = s.getContext('2d'); s.width = s.height = 128; const g = q.createRadialGradient(64, 64, 12, 64, 64, 64); g.addColorStop(0, 'rgba(6,5,14,0)'); g.addColorStop(1, 'rgba(6,5,14,1)'); q.fillStyle = g; q.fillRect(0, 0, 128, 128); }
    const r = Math.hypot(W, H); ctx.save(); ctx.globalAlpha = 0.62 * k; ctx.drawImage(entradaSombra, c.x - r, c.y - r, r * 2, r * 2); ctx.restore();
  }
  if (b.entraT === undefined) return;
  const u = (b.t - ENTRADAS[b.kind].t) / 0.8; if (u < 0 || u >= 1) return;
  const e = 1 - Math.pow(1 - u, 3), cor = FURIA[b.kind].aura, R = c.h * (0.4 + 1.1 * e);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = 0.5 * (1 - u); ctx.drawImage(furiaTela(b.kind).aura, c.x - R, c.y - R, R * 2, R * 2);
  ctx.globalAlpha = 1; ctx.strokeStyle = 'rgba(' + cor + ',' + 0.75 * (1 - u) + ')'; ctx.lineWidth = 10 * (1 - u) + 1; ctx.beginPath(); ctx.arc(c.x, c.y, R, 0, 6.2832); ctx.stroke();
  ctx.restore();
  if (b.kind === 'zeus') { const q = u * 0.8 / 0.45, pe = c.y + c.h * 0.5; if (q < 1) { zeuLuz(c.x, c.y, c.h, 0.6 * (1 - q), true); zeuDesenhaRaio(c.x, pe * 0.45, Math.PI / 2, pe * 1.1, 1 - q * q); } }
  if (b.kind === 'enguia' && u < 0.55) { ctx.save(); ctx.lineCap = 'round'; ctx.translate(c.x, c.y); const n = Math.floor(clock * 18); for (let i = 0; i < 6; i++) { const g = i * 1.047 + n; espadaRaio(Math.cos(g) * 30, Math.sin(g) * 30, Math.cos(g) * R * 1.1, Math.sin(g) * R * 1.1, n + i * 7, 0.6); ctx.strokeStyle = '#14204A'; ctx.lineWidth = 7; ctx.stroke(); ctx.strokeStyle = '#CFF6FF'; ctx.lineWidth = 3; ctx.stroke(); } ctx.restore(); }
}
// toque rápido (sem riscar) durante a entrada: ela corre até a luta (endStroke, game.js)
const ENTRADA_PRESSA = 5;
function entradaPula(pts) {
  const b = boss; if (!b || b.phase !== 'entry' || b.t < 0.35 || !pts.length) return;
  const a = pts[0]; if (pts.some(p => Math.hypot(p.x - a.x, p.y - a.y) > 12)) return;
  b.pula = true;
}

// ---------- 3. última vida ----------
function tensaoLiga() { return state === 'play' && !over && lives > 0 && lives <= 1; }
function tensaoBate() { const t = (clock * 1.15) % 1, g = (c, l) => Math.exp(-Math.pow((t - c) / l, 2)); return g(0.12, 0.07) + 0.6 * g(0.34, 0.08); }   // tum-tum
let tensaoBorda = null, tensaoK = 0;
function tensaoDesenha() {
  tensaoK += ((tensaoLiga() ? 1 : 0) - tensaoK) * 0.06; if (tensaoK < 0.02) return;
  if (!tensaoBorda) { const s = tensaoBorda = document.createElement('canvas'), q = s.getContext('2d'); s.width = s.height = 128; const g = q.createRadialGradient(64, 64, 40, 64, 64, 90); g.addColorStop(0, 'rgba(170,14,8,0)'); g.addColorStop(1, 'rgba(170,14,8,1)'); q.fillStyle = g; q.fillRect(0, 0, 128, 128); }
  ctx.save(); ctx.globalAlpha = tensaoK * (0.26 + 0.3 * tensaoBate()); ctx.drawImage(tensaoBorda, 0, 0, W, H); ctx.restore();
}

// ---------- 4. vitória ----------
function vitoriaChuva(t) {             // t = segundos desde a vitória; atrás do cartão
  const n = 34;
  ctx.save();
  for (let i = 0; i < n; i++) {
    const a = espadaAcaso(i + 1), b = espadaAcaso(i + 71), v = 110 + 130 * a, y = -30 + v * (t - b * 2.4); if (y < -20) continue;
    const yy = y % (H + 60), x = W * espadaAcaso(i + 31) + Math.sin(t * 1.6 + i) * 16, r = 4 + 5 * b, g = Math.cos(t * (3 + 4 * a) + i);
    ctx.globalAlpha = 0.85 * Math.min(1, (H - yy) / 120 + 0.1);
    if (ctx.globalAlpha <= 0) continue;
    ctx.save(); ctx.translate(x, yy); ctx.scale(Math.max(0.2, Math.abs(g)), 1); drawCoin(0, 0, r + 2); ctx.restore();
  }
  ctx.restore();
}
