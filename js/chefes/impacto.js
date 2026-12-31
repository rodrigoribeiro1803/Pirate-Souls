'use strict';
// ======================================================
//  IMPACTO DAS LUTAS (só visual: não muda vida, tempo nem símbolos)
//  1. GOLPE FINAL: o último golpe congela a cena, dá um clarão e um corte de luz, e o chefe cai em câmera lenta
//  2. QUEDAS: cada chefe sai de cena do seu jeito (mexendo na própria arte: tiramos uma foto da última pose)
//  3. FÚRIA: com metade da vida, uma aura acende atrás do chefe e o cenário reage
//  4. PARRY NO ÚLTIMO INSTANTE: faísca maior, um tranco e vibração própria
//  (carregue DEPOIS de todos os chefes e ANTES do game.js)
// ======================================================

// ---------- Ajustes ----------
const FINAL_PARA = 0.16;      // segundos com a cena congelada no golpe final
const FINAL_LENTO = 0.95;     // segundos de câmera lenta depois disso
const FINAL_VEL = 0.3;        // velocidade no começo da câmera lenta (volta a 1 aos poucos)
const FINAL_ZOOM = 0.07;      // quanto a câmera chega perto do chefe
const FURIA_EM = 0.5;         // fração da vida em que a fúria começa
const PARRY_ULTIMO = 0.78;    // desenhou com o anel quase fechado (fração do tempo): parry no último instante
const PARRY_PARA = 0.07;      // o tranco (s)

// ---------- Estado ----------
let finalT = -1, finalOnde = null;   // tempo REAL desde o golpe final (-1 = nenhum) e onde foi
let parryT = -1, parryOnde = null;   // idem, parry no último instante
let camOnde = null;                   // para onde a câmera chega perto
let finalZ = 1;                       // aproximação da câmera neste quadro
let quedaFoto = null;                // foto da última pose do chefe { b, x, y, w, h, cv, cores }
let quedaTirando = false;            // desenhando para a foto: sem sombra no chão nem bigorna
let quedaP = [];                     // notas que sobem do Músico
let furiaP = [], furiaRaio = 0;      // partículas do cenário em fúria; clarão do céu do Zeus

const impEase = u => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
const impSobe = (d, a, b) => Math.max(0, Math.min(1, (d - a) / (b - a)));

// ---------- 1. golpe final e tranco do parry ----------
function finalGolpe() { const g = bossGeom(); finalT = 0; finalOnde = { x: g.x, y: g.y, giro: -0.62 + Math.random() * 0.24, id: espadaEquip, n: Math.floor(Math.random() * 90) }; quedaFoto = null; quedaP = []; }
// multiplica o tempo da partida (loop do game.js); dt = tempo real
function finalRitmo(dt) {
  if (state !== 'play' || over) { finalT = parryT = -1; subGolpe = null; return 1; }
  if (paused) return 1;
  let r = subGolpeRitmo(dt);          // golpe final num Guardião (cena.js)
  if (parryT >= 0) { parryT += dt; if (parryT < PARRY_PARA) r = 0.05; if (parryT > 0.6) parryT = -1; }
  if (finalT >= 0) {
    finalT += dt;
    if (!boss) finalT = -1;
    else if (finalT < FINAL_PARA) r = 0.02;
    else if (finalT < FINAL_PARA + FINAL_LENTO) r = FINAL_VEL + (1 - FINAL_VEL) * Math.pow((finalT - FINAL_PARA) / FINAL_LENTO, 2);
    else if (finalT > 2.5) finalT = -1;
  }
  return r;
}
// a câmera chega perto do chefe (dentro do save do tremor, no render)
function finalCamera() {
  finalZ = 1; let z, u = finalT;
  if (u >= 0) { z = 1 + FINAL_ZOOM * (u < 0.12 ? impEase(u / 0.12) : 1 - impEase((u - 0.75) / 0.8)); camOnde = finalOnde; }
  else { const e = entradaZoom(); if (!e) return; z = e.z; camOnde = e; }   // a chegada do chefe (cena.js)
  if (z <= 1.0005) return;
  finalZ = z;
  const x = Math.max(0, Math.min(W, camOnde.x)), y = Math.max(0, Math.min(H, camOnde.y));
  ctx.translate(x, y); ctx.scale(z, z); ctx.translate(-x, -y);
}
function impEstrela(x, y, r, giro, pontas, cor) {
  ctx.fillStyle = cor; ctx.beginPath();
  for (let i = 0; i < pontas * 2; i++) { const a = giro + i * Math.PI / pontas, q = i % 2 ? r * 0.16 : r * (i % 4 ? 0.62 : 1); ctx.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
  ctx.closePath(); ctx.fill();
}
// o corte atravessa a tela e afina, na cor da espada equipada; m = tamanho (1 = chefe)
const GOLPE_COR = { classico: '150,182,206', fogo: '255,90,20', agua: '60,170,255', terra: '205,150,80', ar: '150,240,232', veneno: '140,230,50', raio: '110,170,255', trevas: '140,70,240', luz: '255,220,110' };
function golpeCorte(u, o, comp, m) {
  const c = Math.min(1, u / 0.09), fim = 1 - impEase((u - 0.2) / 0.5), cor = GOLPE_COR[o.id] || GOLPE_COR.classico; if (fim <= 0) return;
  ctx.globalCompositeOperation = 'lighter'; ctx.translate(o.x, o.y); ctx.rotate(o.giro);
  const l = comp * c;
  for (const [t, e] of [['rgba(' + cor + ',' + 0.45 * fim + ')', 26], ['rgba(' + (o.id === 'classico' ? '206,224,236' : cor) + ',' + 0.75 * fim + ')', 11], ['rgba(255,255,255,' + fim + ')', 4.5]]) {
    const h = e * m * (0.25 + 0.75 * fim); ctx.fillStyle = t;
    ctx.beginPath(); ctx.moveTo(-l, 0); ctx.quadraticCurveTo(0, -h, l, 0); ctx.quadraticCurveTo(0, h, -l, 0); ctx.fill();
  }
  ctx.rotate(-o.giro); impEstrela(0, 0, 96 * m * fim * (0.5 + 0.5 * c), 0.4, 4, (o.id === 'classico' ? 'rgba(236,246,255,' : 'rgba(255,248,220,') + 0.85 * fim + ')');
}
// o elemento corre pelo corte, explode no alvo e fica um instante no ar (a arte da própria espada)
function golpeElemento(u, o, comp, m) {
  if (o.id === 'classico') {                                                   // a Espada de Jasper: a própria lâmina de aço atravessa, com lascas de metal
    if (u > 0.9) return;
    const c = Math.min(1, u / 0.12), pts = []; ctx.save(); ctx.translate(o.x, o.y); ctx.lineCap = 'round'; ctx.save(); ctx.rotate(o.giro);
    for (let i = 0; i <= 12; i++) { const q = i / 12 * c; pts.push({ x: -comp + 2 * comp * q, y: -Math.sin(q * Math.PI) * 3 * m }); }
    espadaLamina(pts, 1 - impEase((u - 0.3) / 0.4), 14 * m); ctx.restore();
    for (let i = 0; i < 16; i++) {
      const a = espadaAcaso(o.n + i), g = espadaAcaso(o.n + i + 40) * 6.283, v = (u - 0.08) / (0.45 + 0.35 * a); if (v <= 0 || v >= 1) continue;
      const d = (60 + 130 * a) * m * (1 - Math.pow(1 - v, 2)), x = Math.cos(g) * d, y = Math.sin(g) * d + 70 * m * v * v, l = (16 * a + 8) * m * (1 - v);
      ctx.strokeStyle = '#3C4149'; ctx.lineWidth = 5 * m; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(g) * l, y + Math.sin(g) * l); ctx.stroke(); ctx.strokeStyle = i % 3 ? '#F4F8FA' : '#B9C3C9'; ctx.lineWidth = 2.4 * m; ctx.stroke();
    }
    ctx.restore(); return;
  }
  if (u > 1.7 || !ESPADA_IMPACTO[o.id]) return;
  const A = espadaArte(o.id); ctx.save(); ctx.translate(o.x, o.y); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (A && u < 0.8) {
    const c = Math.min(1, u / 0.12), l = comp, pts = []; ctx.save(); ctx.rotate(o.giro);
    for (let i = 0; i <= 12; i++) { const q = i / 12 * c; pts.push({ x: -l + 2 * l * q, y: -Math.sin(q * Math.PI) * 22 * m }); }
    espadaFaixa(A, pts, 1 - impEase((u - 0.3) / 0.5), 84 * m); ctx.restore();
  }
  if (u > 0.05 && u < 1) { const v = (u - 0.05) / 0.95; ctx.save(); ctx.scale(2 * m, 2 * m); ctx.globalAlpha = Math.min(1, (1 - v) * 2.2); if (A) espadaImpactoArte(A, v, o.n); else ESPADA_IMPACTO[o.id](v, 1 - Math.pow(1 - v, 3), ctx.globalAlpha, o.n); ctx.restore(); }
  if (A && u > 0.15) for (let i = 0; i < 14; i++) {                            // os pedaços soltos do elemento
    const a = espadaAcaso(o.n + i), b = espadaAcaso(o.n + i + 40), v = (u - 0.15 - a * 0.5) / 0.95; if (v <= 0 || v >= 1) continue;
    ctx.globalAlpha = Math.min(1, (1 - v) * 1.8); espadaPeca(A, i % 4, (b - 0.5) * 240 * m + Math.sin(v * 5 + i) * 12, ((espadaAcaso(i + 9) - 0.5) * 170 + (A.cai ? 170 : -140) * v * v) * m, (24 + 14 * a) * m * (1 - v * 0.4), v * 4 * (i % 2 ? 1 : -1));
  }
  ctx.restore();
}
function impactoDesenha() {            // por cima da luta, debaixo dos botões
  if (finalT >= 0 && finalT < 0.75) {
    const u = finalT, o = finalOnde, L = Math.hypot(W, H);
    ctx.save();
    const esc = u < 0.1 ? 1 : 1 - impEase((u - 0.1) / 0.6);                      // tudo escurece em volta do chefe
    if (esc > 0.01) {
      const g = ctx.createRadialGradient(o.x, o.y, 90, o.x, o.y, L * 0.62);
      g.addColorStop(0, 'rgba(8,6,16,0)'); g.addColorStop(1, 'rgba(8,6,16,' + 0.6 * esc + ')'); ctx.fillStyle = g; ctx.fillRect(-60, -60, W + 120, H + 120);
    }
    golpeCorte(u, o, L * 0.62, 1);
    ctx.restore();
    if (u < 0.13) { ctx.fillStyle = 'rgba(255,250,232,' + 0.85 * Math.pow(1 - u / 0.13, 1.6) + ')'; ctx.fillRect(-60, -60, W + 120, H + 120); }
  }
  if (finalT >= 0) golpeElemento(finalT, finalOnde, Math.hypot(W, H) * 0.5, 1);
  if (subGolpe) { ctx.save(); golpeCorte(subGolpe.t * 1.25, subGolpe, 210, 0.6); ctx.restore(); golpeElemento(subGolpe.t * 1.3, subGolpe, 170, 0.6); }
  if (parryT >= 0 && parryT < 0.5) {
    const u = parryT / 0.5, k = 1 - u, p = parryOnde;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = 'rgba(255,226,130,' + 0.9 * k + ')'; ctx.lineWidth = 9 * k + 1; ctx.beginPath(); ctx.arc(p.x, p.y, 34 + 92 * impEase(u), 0, 6.29); ctx.stroke();
    impEstrela(p.x, p.y, 104 * k + 14, p.giro + u * 0.5, 8, 'rgba(255,214,110,' + 0.8 * k + ')');
    impEstrela(p.x, p.y, 62 * k + 8, p.giro - u * 0.4, 4, 'rgba(255,255,255,' + k + ')');
    ctx.restore();
  }
  if (finalZ > 1) { const x = Math.max(0, Math.min(W, camOnde.x)), y = Math.max(0, Math.min(H, camOnde.y)); ctx.translate(x, y); ctx.scale(1 / finalZ, 1 / finalZ); ctx.translate(-x, -y); finalZ = 1; }   // vidas, ouro e pontos não saem do lugar
}

// ---------- 4. parry no último instante ----------
// chefeAnel (terra.js) guarda em cada símbolo quanto do anel já fechou; o traço certo (hit do game.js) congela esse valor em uDefesa
function parryNoFim(t) { return t.uDefesa >= PARRY_ULTIMO && parryDefesa(t); }   // foi uma defesa, e no último instante?
function parryDefesa(t) {              // antes de o golpe chegar: este símbolo defendeu um golpe, ainda em tempo?
  const b = boss;
  if (!b || b.phase !== 'fight' || !(t.uDefesa >= 0) || (b.kind !== 'hades' && clock - t.visto > 0.12) || t === b.peito) return false;
  if (b.kind === 'afrodite') { const f = b.figs.find(q => q.alvo === t); if (!f || !f.real) return false; }   // cortou a cópia: não é defesa
  if (b.kind === 'hades' && b.nome.filter(a => !a.feito).length !== 1) return false;                           // só o símbolo que completa o nome
  return true;
}
let parryCala = false;                 // parry perfeito: o som dele entra no lugar do som comum da defesa (sfx do game.js)
function parryBrilha(t) {
  if (typeof conqDefesa === 'function') conqDefesa();   // selo No Último Instante (conquistas.js)
  sfx('parryPerfeito');
  parryT = 0; parryOnde = { x: t.x, y: t.y, giro: Math.random() * 1.5 };
  minoFaisca(t.x, t.y, 24); impacto(0.3, [25, 30, 25, 30, 90]);
}

// ---------- 2. quedas ----------
// tira a foto da última pose, no lugar onde ele está (o desenho de cada chefe usa o ctx: trocamos por um instante)
function quedaTira(b) {
  const k = Math.min(2, telaDpr()), cv = document.createElement('canvas'), q = cv.getContext('2d', { willReadFrequently: false });
  cv.width = Math.ceil(W * k); cv.height = Math.ceil(H * k); q.scale(k, k);
  const era = ctx, d = b.dyingT, deb = debris.slice(), h = b.hurt;
  ctx = q; quedaTirando = true; b.dyingT = 0.0001; b.hurt = 0;
  try { chefeDesenhaCorpo(); } finally { ctx = era; quedaTirando = false; b.dyingT = d; b.hurt = h; debris = deb; }
  return quedaRecorta(b, cv, k, W, H);
}
// recorta na borda do desenho (numa cópia pequena, para ler rápido); larg e alt = tamanho da folha sem o k
function quedaRecorta(b, cv, k, larg, alt) {
  const m = 6, p = document.createElement('canvas'), pq = p.getContext('2d', { willReadFrequently: true }); p.width = Math.ceil(larg / m); p.height = Math.ceil(alt / m);
  pq.drawImage(cv, 0, 0, larg / m, alt / m);
  const D = pq.getImageData(0, 0, p.width, p.height).data; let x0 = p.width, x1 = -1, y0 = p.height, y1 = -1;
  for (let y = 0; y < p.height; y++) for (let x = 0; x < p.width; x++) if (D[(y * p.width + x) * 4 + 3] > 20) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (x1 < 0) return { b: b, vazia: true };
  const X = Math.max(0, x0 - 1) * m, Y = Math.max(0, y0 - 1) * m, w = Math.min(larg, (x1 + 2) * m) - X, a = Math.min(alt, (y1 + 2) * m) - Y;
  const c = document.createElement('canvas'); c.width = Math.ceil(w * k); c.height = Math.ceil(a * k); c.getContext('2d').drawImage(cv, -X * k, -Y * k);
  cv.width = cv.height = 1;
  return { b: b, x: X, y: Y, w: w, h: a, k: k, cv: c, cores: {}, foi: {} };
}
function quedaCor(F, cor) {            // a mesma silhueta numa cor só
  if (F.cores[cor]) return F.cores[cor];
  const c = document.createElement('canvas'), q = c.getContext('2d'); c.width = F.cv.width; c.height = F.cv.height;
  q.drawImage(F.cv, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = cor; q.fillRect(0, 0, c.width, c.height);
  return F.cores[cor] = c;
}
// desenha a foto em fatias; f(u) (u = 0 no topo, 1 embaixo) diz { dx, dy, sx, a, cor, t } de cada uma (t = quanto da cor)
function quedaFatias(F, passo, f) {
  const n = Math.ceil(F.h / passo), sh = passo * F.k;
  for (let i = 0; i < n; i++) {
    const r = f((i + 0.5) / n, i); if (!r || r.a <= 0.01) continue;
    const h = Math.min(sh, F.cv.height - i * sh); if (h <= 0) continue;
    const w = F.w * (r.sx || 1), x = F.x + F.w / 2 + (r.dx || 0) - w / 2, y = F.y + i * passo + (r.dy || 0), a = Math.min(1, r.a);
    ctx.globalAlpha = a; ctx.drawImage(F.cv, 0, i * sh, F.cv.width, h, x, y, w, h / F.k + 0.6);
    if (r.t > 0.01) { ctx.globalAlpha = a * Math.min(1, r.t); ctx.drawImage(quedaCor(F, r.cor), 0, i * sh, F.cv.width, h, x, y, w, h / F.k + 0.6); }
  }
  ctx.globalAlpha = 1;
}
function quedaInteira(F, a, cor, t) { ctx.globalAlpha = a; ctx.drawImage(F.cv, F.x, F.y, F.w, F.h); if (t > 0.01) { ctx.globalAlpha = a * t; ctx.drawImage(quedaCor(F, cor), F.x, F.y, F.w, F.h); } ctx.globalAlpha = 1; }
function quedaPo(x, y, cor, o) { debris.push(Object.assign({ x: x, y: y, vx: (Math.random() - 0.5) * 60, vy: -50 - Math.random() * 70, g: -30, rot: 0, vr: 0, dw: 3 + Math.random() * 5, dh: 0, col: cor, round: true, life: 0.9, t: 0 }, o)); }
function quedaUmaVez(F, nome) { if (F.foi[nome]) return false; return F.foi[nome] = true; }
// some numa linha que corre pelo corpo (sobe = dos pés para a cabeça), com a borda acesa e o corpo virando pó
function quedaSome(F, d, o) {
  const p = impSobe(d, o.ini, o.fim) * (1 + o.borda), n = o.n || 2;
  quedaFatias(F, 3, u => {
    const v = o.sobe ? 1 - u : u, q = (p - v) / o.borda, z = q <= 0 ? 0 : Math.min(1, q);   // 0 = inteiro, 1 = já foi
    const onda = o.onda ? Math.sin(u * 16 + d * 6) * o.onda * Math.min(1, d / 1.2) : 0;
    return { dx: onda + (z ? Math.sin(u * 60 + d * 9) * 16 * z : 0), dy: -z * z * (o.voa || 24), sx: 1 + z * 0.12, a: 1 - z, cor: o.cor, t: Math.max(z * 1.3, (o.tinge || 0) * impSobe(d, 0.1, o.ini + 0.3)) };
  });
  if (p > 0 && p < 1.05) for (let i = 0; i < n; i++) if (Math.random() < 0.8) {
    const v = Math.min(1, p) - Math.random() * o.borda, u = o.sobe ? 1 - v : v, x = F.x + F.w * (0.18 + Math.random() * 0.64), y = F.y + F.h * Math.max(0, Math.min(1, u));
    o.po ? o.po(x, y) : quedaPo(x, y, o.cores[Math.floor(Math.random() * o.cores.length)], o.peso);
  }
}
// tomba para o lado (giro) ou para trás (achata, em perspectiva), bate no chão e levanta poeira
function quedaTomba(F, d, b, o) {
  const p = impSobe(d, o.ini, o.fim), c = p * p * p, bate = d >= o.fim, volta = bate ? Math.exp(-(d - o.fim) * 7) * Math.abs(Math.sin((d - o.fim) * 13)) : 0, sola = b.pe;
  const antes = Math.sin(Math.min(d, o.ini) * o.tonto) * 0.05 * impSobe(d, 0, 0.25) * (1 - p), a = 1 - impSobe(d, o.fim + 0.5, o.fim + 1.1);
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; terraSombra(b.x + (o.giro ? Math.sign(o.giro) * F.h * 0.3 * c : 0), sola - 4, F.w * (0.36 + 0.2 * c), 0.75); ctx.restore();
  ctx.save(); ctx.translate(b.x, sola);
  if (o.giro) ctx.rotate(antes + o.giro * (c - volta * 0.05));
  else { ctx.rotate(antes); ctx.scale(1 + 0.1 * c, 1 - (0.7 - volta * 0.12) * c); }
  ctx.translate(-b.x, -sola); quedaInteira(F, a, '#1a1420', 0.18 * c); ctx.restore();
  if (bate && quedaUmaVez(F, 'chao')) {
    impacto(0.5, [90, 40, 60]); shake = 0.4;
    for (let i = 0; i < 6; i++) minoPoeira(b.x + (o.giro ? Math.sign(o.giro) * F.h * i / 7 : (i - 2.5) * F.w * 0.18), sola - 6, 5);
  }
}

const QUEDAS = {
  // Capítulo 1
  sereia: (F, d) => quedaSome(F, d, { ini: 0.6, fim: 2.2, borda: 0.4, sobe: true, onda: 7, voa: 40, cor: '#BFF3F0', tinge: 0.25, po: (x, y) => debris.push({ x: x, y: y, vx: 0, vy: -60 - Math.random() * 50, g: -40, rot: 0, vr: 0, bub: 3 + Math.random() * 8, life: 1, t: 0 }) }),   // vira espuma e bolhas
  fantasma: (F, d) => quedaSome(F, d, { ini: 0.5, fim: 2.3, borda: 0.55, sobe: true, onda: 5, voa: 70, cor: '#B9FFC0', tinge: 0.35, cores: ['rgba(170,255,180,0.7)', 'rgba(220,255,225,0.6)'], peso: { dw: 8 + Math.random() * 10 } }),   // descansa: névoa que sobe
  tubarao: (F, d) => {                                                          // foge para o fundo, olhando para trás
    const p = impEase(impSobe(d, 0.45, 2.3)), z = 1 - 0.78 * p, x = F.x + F.w / 2, y = F.y + F.h / 2;
    ctx.save(); ctx.translate(x + Math.sin(d * 5) * 34 * p, y - F.h * 0.12 * p); ctx.rotate(Math.sin(d * 5 + 1.2) * 0.14 * p); ctx.scale(z, z); ctx.translate(-x, -y);
    quedaInteira(F, 1 - impSobe(d, 1.8, 2.4), '#0c2a3c', 0.85 * p); ctx.restore();
    if (p > 0 && p < 0.95 && Math.random() < 0.5) debris.push({ x: x + (Math.random() - 0.5) * F.w * z * 0.6, y: y, vx: 0, vy: -50, g: -40, rot: 0, vr: 0, bub: 2 + Math.random() * 6 * z, life: 0.9, t: 0 });
  },
  musico: (F, d) => {                                                           // a última nota: ele se desfaz em música
    quedaSome(F, d, { ini: 0.5, fim: 2.3, borda: 0.45, sobe: true, onda: 4, voa: 60, cor: '#CDA8FF', tinge: 0.3, n: 1, cores: ['#B98CFF', '#E9DBFF'] });
    if (d > 0.4 && d < 2.1 && Math.random() < 0.22 && quedaP.length < 26) quedaP.push({ x: F.x + F.w * (0.2 + Math.random() * 0.6), y: F.y + F.h * (0.9 - 0.7 * impSobe(d, 0.4, 2.1)), vx: (Math.random() - 0.5) * 50, vy: -70 - Math.random() * 60, s: Math.random() * 6, tam: 20 + Math.random() * 20, t: 0, dur: 1.3 });
  },
  bruxa: (F, d) => {                                                            // ri e some torcida na própria fumaça
    const p = impSobe(d, 0.5, 1.9), c = p * p, cx = F.x + F.w / 2;
    quedaFatias(F, 3, u => { const a = c * 9 * (1.1 - u * 0.4) + u * 3 * c, s = (1 - 0.9 * c) * (1 - 0.35 * c * Math.abs(Math.sin(a))); return { dx: Math.sin(a) * 26 * Math.sin(Math.min(1, p) * Math.PI), dy: (0.55 - u) * F.h * 0.75 * c, sx: Math.max(0.05, s), a: 1 - impSobe(d, 1.6, 1.95), cor: '#9CFF8A', t: c * 0.9 }; });
    if (d > 0.3 && d < 1.9 && Math.random() < 0.7) { const a = Math.random() * 6.28, r = F.w * (0.55 - 0.35 * p); quedaPo(cx + Math.cos(a) * r, F.y + F.h * (0.55 + 0.3 * Math.sin(a)), Math.random() < 0.5 ? 'rgba(130,240,120,0.6)' : 'rgba(60,120,70,0.6)', { vx: -Math.sin(a) * 90, vy: Math.cos(a) * 50 - 30, dw: 8 + Math.random() * 12 }); }
    if (d > 1.85 && quedaUmaVez(F, 'puf')) for (let i = 0; i < 22; i++) { const a = Math.random() * 6.28, v = 40 + Math.random() * 130; quedaPo(cx, F.y + F.h * 0.55, i % 2 ? 'rgba(156,255,138,0.75)' : 'rgba(70,130,80,0.7)', { vx: Math.cos(a) * v, vy: Math.sin(a) * v, dw: 8 + Math.random() * 14, life: 0.7 }); }
  },
  kraken: (F, d) => {                                                           // o abismo puxa ele de volta, numa nuvem de tinta
    const p = impSobe(d, 0.4, 2.4), c = p * p;
    quedaFatias(F, 3, u => ({ dx: Math.sin(u * 9 + d * 8) * (4 + 14 * p) * u, dy: c * F.h * 0.8 + u * c * F.h * 0.25, sx: 1 - 0.3 * c * (1 - u * 0.4), a: 1 - impSobe(d, 1.5, 2.4), cor: '#07060f', t: 0.95 * impEase(p * 1.2) }));
    if (d < 2.1) for (let i = 0; i < 2; i++) quedaPo(F.x + F.w * Math.random(), F.y + F.h * (0.45 + 0.6 * Math.random() * (1 + c)), Math.random() < 0.7 ? 'rgba(12,8,24,0.6)' : 'rgba(52,36,84,0.55)', { vx: (Math.random() - 0.5) * 90, vy: (Math.random() - 0.6) * 50, g: 0, dw: 16 + Math.random() * 24, life: 1 });
  },
  baleia: null, tartaruga: null, caranguejo: null, enguia: null,                // já têm a sua (mergulho, casco no mar, moedas, curto-circuito)
  // Capítulo 2
  medusa: null, cerbero: null,                                                  // vira pedra; as três cabeças dormem uma a uma
  minotauro: (F, d, b) => quedaTomba(F, d, b, { ini: 0.75, fim: 1.3, giro: (b.x > W / 2 + 20 ? -1 : 1) * 1.36, tonto: 9 }),
  ciclope: (F, d, b) => {
    const A = 1 - impSobe(d, 1.9, 2.5); if (b.pe > cicCasa().pe + 24) { cicDesenhaBigorna(b, A); quedaTomba(F, d, b, { ini: 0.9, fim: 1.5, giro: -1.36, tonto: 7 }); } else { quedaTomba(F, d, b, { ini: 0.9, fim: 1.5, giro: -1.36, tonto: 7 }); cicDesenhaBigorna(b, A); }
    if (d > 1.4 && d < 1.9 && Math.random() < 0.7) quedaPo(b.x + (Math.random() - 0.5) * F.w, b.pe - 10, Math.random() < 0.5 ? '#FFB24A' : '#FF6A2A', { vy: -90 - Math.random() * 90, dw: 2 + Math.random() * 3 });
  },
  hidra: (F, d, b) => {                                                         // o pântano engole o corpo
    const p = impSobe(d, 0.6, 2.3), c = p * p * (1.6 - 0.6 * p), chao = b.pe + 4;
    ctx.save(); ctx.globalAlpha = 1 - p; terraSombra(b.x, b.pe - 8, F.w * 0.42, 0.75); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(-80, -80, W + 160, chao + 80); ctx.clip();
    quedaFatias(F, 3, u => ({ dx: Math.sin(d * 3.2 + u * 3) * 9 * (1 - u) * Math.min(1, d * 2), dy: c * (F.h + 14), a: 1, cor: '#22301c', t: 0.55 * p })); ctx.restore();
    if (p > 0.02 && p < 0.97) for (let i = 0; i < 2; i++) quedaPo(b.x + (Math.random() - 0.5) * F.w * 0.8, chao - 4, Math.random() < 0.6 ? 'rgba(74,92,48,0.9)' : 'rgba(120,140,80,0.8)', { vx: (Math.random() - 0.5) * 80, vy: -50 - Math.random() * 90, g: 320, dw: 5 + Math.random() * 9, life: 0.6 });
  },
  zeus: (F, d, b) => {                                                          // o raio vem buscá-lo
    const cx = b.x, h = F.h, T = 1.25;
    if (d < T) {
      const q = d / T, pisca = Math.sin(d * 34) > 0.55 - q ? 1 : 0.35;
      ctx.save(); terraSombra(cx, b.pe - 5, h * 0.3, 0.75); ctx.restore(); zeuLuz(cx, b.pe - h * 0.5, h * (0.4 + 0.5 * q), 0.5 * q * pisca, true);
      quedaInteira(F, 1, '#EAF6FF', 0.75 * q * pisca); if (Math.random() < 0.3 + 0.5 * q) zeuFaisca(cx + (Math.random() - 0.5) * h * 0.5, b.pe - Math.random() * h * 0.9, 1, 120);
    } else if (d < T + 0.4) {
      if (quedaUmaVez(F, 'raio')) { shake = 0.4; impacto(0.45, [40, 30, 110]); sfx('zeusLanca'); zeuFaisca(cx, b.pe - 12, 34, 420); }
      const q = (d - T) / 0.4, w = Math.max(0.02, 1 - q * 2.4);
      zeuLuz(cx, b.pe - h * 0.45, h * 1.1, 0.8 * (1 - q), true); zeuDesenhaRaio(cx, b.pe * 0.45, Math.PI / 2, b.pe * 1.1, 1 - q * q);
      if (q < 0.42) { ctx.save(); ctx.translate(cx, b.pe); ctx.scale(w, 1 + q * 0.7); ctx.translate(-cx, -b.pe); quedaInteira(F, 1, '#FFFFFF', 0.95); ctx.restore(); }
    } else if (d < T + 1 && Math.random() < 0.4) zeuFaisca(cx + (Math.random() - 0.5) * 60, b.pe - 8, 1, 60);
  },
  hades: (F, d, b) => {                                                         // as páginas voam e a sombra o leva para baixo
    const p = impSobe(d, 0.5, 2.3), chao = b.pe - 2;
    ctx.save(); ctx.globalAlpha = 1 - impSobe(d, 2, 2.5); terraSombra(b.x, b.pe - 5, F.w * (0.36 + 0.4 * impEase(p * 1.6)), 1); terraSombra(b.x, b.pe - 5, F.w * (0.3 + 0.34 * impEase(p * 1.6)), 0.9); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(-80, -80, W + 160, chao + 80); ctx.clip();
    quedaFatias(F, 3, u => { const s = impSobe(p * 1.7 - (1 - u) * 0.7, 0, 1); return { dx: Math.sin(u * 14 + d * 5) * 5 * s, dy: Math.pow(p, 2.2) * (F.h + 10), a: 1, cor: '#0b0912', t: s * 0.96 }; }); ctx.restore();
    if (d < 1.9 && Math.random() < 0.25) hadSolta(b, b.x + (Math.random() - 0.5) * 60, b.pe - F.h * 0.5 * (1 - p), 1, false);
    if (p > 0 && p < 1 && Math.random() < 0.6) quedaPo(b.x + (Math.random() - 0.5) * F.w, chao - 6, 'rgba(20,16,34,0.55)', { vy: -30 - Math.random() * 50, dw: 10 + Math.random() * 16 });
  },
  ares: (F, d, b) => {                                                          // o corpo se apaga em brasas
    ctx.save(); ctx.globalAlpha = 1 - impSobe(d, 1.2, 2.2); terraSombra(b.x, b.pe - 5, F.w * 0.36, 0.75); ctx.restore();
    quedaSome(F, d, { ini: 0.6, fim: 2.3, borda: 0.22, voa: 34, cor: '#FF8A2A', tinge: 0.2, n: 4, cores: ['#FFD27A', '#FF8A2A', '#E8431A', '#6a3a2a'], peso: { dw: 2 + Math.random() * 4, vy: -90 - Math.random() * 90 } });
  },
  afrodite: (F, d, b) => {                                                      // luz e espuma, de onde ela nasceu
    ctx.save(); ctx.globalAlpha = 1 - impSobe(d, 1.4, 2.3); terraSombra(b.eu.x, b.eu.pe - 5, F.w * 0.32, 0.75); ctx.restore();
    zeuLuz(F.x + F.w / 2, F.y + F.h * 0.5, F.h * 0.75, 0.45 * Math.sin(Math.min(1, d / 2.3) * Math.PI));
    quedaSome(F, d, { ini: 0.6, fim: 2.3, borda: 0.4, sobe: true, voa: 46, onda: 3, cor: '#FFF1E2', tinge: 0.35, n: 2, cores: ['#FFD9E6', '#FFF6DC', '#FFC2D4'], peso: { dw: 3 + Math.random() * 5 } });
    if (d > 0.6 && d < 2 && Math.random() < 0.22) afrEspuma(b.eu.x + (Math.random() - 0.5) * F.w * 0.5, b.eu.pe - F.h * impSobe(d, 0.6, 2.3), 1, 60);
  },
  poseidon: (F, d, b) => {                                                      // baixa o tridente e volta a ser mar
    const c = posCasa();
    ctx.save(); ctx.globalAlpha = 1 - impSobe(d, 1, 2); terraSombra(c.x, c.pe - 5, F.w * 0.34, 0.8); ctx.restore();
    quedaFatias(F, 3, u => {
      const s = impSobe(d, 0.55 + u * 0.75, 1.35 + u * 0.75), q = s * s, base = F.y + F.h * u;
      return { dx: Math.sin(u * 20 - d * 9) * (3 + 12 * s) * Math.min(1, d), dy: (c.pe - base) * q, sx: 1 + 0.55 * q, a: 1 - Math.pow(s, 3), cor: '#5FB9BE', t: 0.8 * impSobe(d, 0.2 + (1 - u) * 0.3, 0.9 + (1 - u) * 0.3) };
    });
    if (d > 0.7 && d < 2.1 && Math.random() < 0.55) posEspuma(c.x, c.pe - 6, 1, 80, F.w * 0.9);
    if (d > 0.5 && d < 2 && Math.random() < 0.7) quedaPo(c.x + (Math.random() - 0.5) * F.w * 0.7, F.y + F.h * Math.random(), Math.random() < 0.5 ? '#BFECEC' : '#5FB9BE', { vy: 20, g: 500, dw: 3 + Math.random() * 5, life: 0.6 });
    if (d > 1.9 && quedaUmaVez(F, 'splash')) { posEspuma(c.x, c.pe - 10, 12, 150, F.w); shake = 0.2; }
  }
};
function quedaNotas() {
  for (const p of quedaP) { const im = MUS.nota, u = p.t / p.dur; if (!mOk(im)) break; ctx.save(); ctx.globalAlpha = Math.min(1, u * 6) * Math.min(1, (1 - u) * 2); ctx.translate(p.x + Math.sin(p.t * 5 + p.s) * 10, p.y); ctx.rotate(Math.sin(p.t * 4 + p.s) * 0.25); const h = p.tam * im.naturalHeight / im.naturalWidth; ctx.drawImage(im, -p.tam / 2, -h / 2, p.tam, h); ctx.restore(); }
}
// chamado no lugar do desenho do chefe (drawSereia, chefes.js); true = a queda desenhou
function quedaDesenha() {
  const b = boss;
  if (quedaTirando || !b || (b.phase !== 'dying' && b.phase !== 'out') || b.fugiu || !QUEDAS[b.kind]) return false;
  if (!quedaFoto || quedaFoto.b !== b) quedaFoto = quedaTira(b);
  if (quedaFoto.vazia) return false;
  const d = b.phase === 'out' ? 2.6 + b.outT : b.dyingT;
  if (d < 2.6) { ctx.save(); QUEDAS[b.kind](quedaFoto, d, b); ctx.restore(); }
  quedaNotas();
  return true;
}

// ---------- 3. fúria ----------
// aura = cor atrás do chefe; topo/base = cor que toma o cenário; po = o que passa no ar; n = quantos
const FURIA = {
  sereia:    { aura: '190,110,255', topo: '40,10,80',   base: '70,20,110',  po: 'bolha', n: 12 },
  fantasma:  { aura: '120,255,150', topo: '6,30,22',    base: '20,90,60',   po: 'nevoa', n: 7, cor: '140,230,170' },
  tartaruga: { aura: '255,190,90',  topo: '24,34,56',   base: '20,50,70',   po: 'chuva', n: 26 },
  tubarao:   { aura: '255,60,50',   topo: '70,6,10',    base: '90,10,14',   po: 'bolha', n: 10 },
  caranguejo:{ aura: '255,205,80',  topo: '60,30,4',    base: '120,64,8',   po: 'brasa', n: 12, cores: ['#FFE27A', '#FFC23A'] },
  enguia:    { aura: '130,230,255', topo: '6,12,44',    base: '10,40,80',   po: 'chuva', n: 24, raio: 3.4 },
  musico:    { aura: '200,140,255', topo: '30,8,60',    base: '60,20,100',  po: 'brasa', n: 12, cores: ['#C9A0F0', '#F0DFFF'] },
  baleia:    { aura: '190,235,255', topo: '20,44,66',   base: '40,80,104',  po: 'neve',  n: 34 },
  bruxa:     { aura: '140,255,110', topo: '8,26,10',    base: '34,90,30',   po: 'nevoa', n: 7, cor: '120,220,100' },
  kraken:    { aura: '255,70,60',   topo: '6,2,18',     base: '40,8,40',    po: 'bolha', n: 12 },
  medusa:    { aura: '150,255,110', topo: '14,30,20',   base: '36,70,30',   po: 'brasa', n: 12, cores: ['#B6F08A', '#6FBF5A'] },
  minotauro: { aura: '255,120,40',  topo: '46,14,4',    base: '90,34,8',    po: 'brasa', n: 14, cores: ['#FFB24A', '#FF6A2A'] },
  ciclope:   { aura: '255,130,40',  topo: '60,14,2',    base: '130,40,6',   po: 'brasa', n: 20, cores: ['#FFD27A', '#FF8A2A', '#FF5A1A'] },
  hidra:     { aura: '150,240,90',  topo: '14,26,10',   base: '50,84,26',   po: 'nevoa', n: 7, cor: '150,200,90' },
  cerbero:   { aura: '110,235,240', topo: '2,18,30',    base: '10,70,90',   po: 'brasa', n: 14, cores: ['#8FF0F0', '#3FB4C8'] },
  zeus:      { aura: '170,215,255', topo: '10,14,40',   base: '30,44,84',   po: 'chuva', n: 30, raio: 3 },
  hades:     { aura: '150,110,255', topo: '6,2,16',     base: '34,16,64',   po: 'nevoa', n: 7, cor: '110,90,170' },
  ares:      { aura: '255,70,30',   topo: '70,10,4',    base: '140,34,8',   po: 'brasa', n: 24, cores: ['#FFD27A', '#FF7A2A', '#E8431A'] },
  afrodite:  { aura: '255,150,190', topo: '90,20,60',   base: '130,50,90',  po: 'brasa', n: 12, cores: ['#FFD9E6', '#FF9FC0'] },
  poseidon:  { aura: '90,230,235',  topo: '4,30,46',    base: '10,84,104',  po: 'chuva', n: 34, mar: true }
};
const FURIA_TELA = {};                 // cores do cenário e aura prontas (uma folhinha por chefe, esticada na hora)
function furiaTela(k) {
  if (FURIA_TELA[k]) return FURIA_TELA[k];
  const F = FURIA[k], c = document.createElement('canvas'), q = c.getContext('2d'); c.width = 4; c.height = 256;
  const g = q.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, 'rgba(' + F.topo + ',0.72)'); g.addColorStop(0.3, 'rgba(' + F.topo + ',0.34)'); g.addColorStop(0.52, 'rgba(' + F.topo + ',0)'); g.addColorStop(0.7, 'rgba(' + F.base + ',0)'); g.addColorStop(1, 'rgba(' + F.base + ',0.5)');
  q.fillStyle = g; q.fillRect(0, 0, 4, 256);
  const a = document.createElement('canvas'), p = a.getContext('2d'); a.width = a.height = 128;
  const r = p.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(' + F.aura + ',0.85)'); r.addColorStop(0.45, 'rgba(' + F.aura + ',0.34)'); r.addColorStop(0.875, 'rgba(' + F.aura + ',0)');
  p.fillStyle = r; p.fillRect(0, 0, 128, 128);
  return FURIA_TELA[k] = { fundo: c, aura: a };
}
function furiaMetade(b) { return (b.kind === 'kraken' ? (b.vidas - 1 + b.hp / b.max) / KRAKEN_VIDAS : b.hp / b.max) <= FURIA_EM; }
function furiaNova(F, ini) {
  const sobe = F.po === 'brasa' || F.po === 'bolha', s = Math.random();
  const v = { brasa: [(Math.random() - 0.5) * 30, -50 - s * 70], bolha: [0, -40 - s * 50], chuva: [-150, 720 + s * 260], neve: [-120 - s * 90, 90 + s * 80], nevoa: [(Math.random() < 0.5 ? -1 : 1) * (14 + s * 22), -4] }[F.po];
  return { x: Math.random() * (W + 160) - (F.po === 'nevoa' ? 80 : 0), y: ini || F.po === 'nevoa' ? H * (0.12 + Math.random() * 0.75) : sobe ? H * (0.6 + Math.random() * 0.45) : -20 - Math.random() * 80, vx: v[0], vy: v[1], s: s, t: ini ? Math.random() * 3 : 0, dur: F.po === 'nevoa' ? 5 + s * 3 : 4 };
}
function impactoTick(dt) {             // bossUpdate (chefes.js), todo quadro da partida
  quedaP.forEach(p => { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; }); quedaP = quedaP.filter(p => p.t < p.dur);
  const b = boss;
  if (!b) { if (furiaP.length) furiaP = []; quedaFoto = null; return; }
  if (b.furia === undefined) { b.furia = 0; furiaP = []; furiaRaio = 0; }
  const F = FURIA[b.kind], liga = b.phase === 'fight' && b.max > 0 && furiaMetade(b);
  if (liga && !b.furiou) { b.furiou = true; reageFuria(); b.furiaPulso = 0.9; b.furiaRaioIn = 0.6; impacto(0.25, 60); }
  b.furia += ((liga ? 1 : b.phase === 'fight' ? 0 : -0.05) - b.furia) * Math.min(1, dt * (b.phase === 'fight' ? 1.6 : 1.2)); b.furia = Math.max(0, b.furia);
  b.furiaPulso = Math.max(0, (b.furiaPulso || 0) - dt); furiaRaio = Math.max(0, furiaRaio - dt);
  if (!F || b.furia < 0.02) return;
  while (furiaP.length < F.n) furiaP.push(furiaNova(F, true));
  furiaP = furiaP.map(p => { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; return p.t > p.dur || p.y > H + 30 || p.y < -90 || p.x < -110 || p.x > W + 190 ? furiaNova(F) : p; });
  if (F.raio && b.phase === 'fight') { b.furiaRaioIn -= dt; if (b.furiaRaioIn <= 0) { b.furiaRaioIn = F.raio + Math.random() * 3; furiaRaio = 0.32; } }
}
// logo depois do fundo do chefe: fica atrás dele, dos barris e dos símbolos
function furiaFundo() {
  const b = boss; if (!b || !(b.furia > 0.02) || !FURIA[b.kind]) return;
  const F = FURIA[b.kind], T = furiaTela(b.kind), k = b.furia * (b.phase === 'out' ? Math.max(0, 1 - b.outT) : 1);
  ctx.save(); ctx.globalAlpha = k; const FH = H + 80; ctx.drawImage(T.fundo, 0, 0, 4, 133, -40, -40, W + 80, FH * 133 / 256); ctx.drawImage(T.fundo, 0, 179, 4, 77, -40, -40 + FH * 179 / 256, W + 80, FH * 77 / 256);   // só em cima e embaixo: o meio da tela fica limpo (e pesa menos)
 
  if (F.mar && minoOk(POS.onda && POS.onda[0]) && b.passo !== 'onda' && b.passo !== 'estoca' && b.passo !== 'quebra') {   // o mar sobe atrás do trono
    const O = posOnda(), sob = b.passo === 'ergue' ? 1 - Math.min(1, b.passoT * 2) : b.passo === 'abre' ? 0 : 1;
    if (sob > 0) { ctx.globalAlpha = 1; posDesenhaOnda(POS.onda[POS_VIVA[Math.floor(clock * 6) % 10]], O.x + Math.sin(clock * 0.8) * 12, posCasa().pe + 2, O.w * 1.08, O.h * (0.32 + 0.025 * Math.sin(clock * 1.5)) * k, 0.92 * k * sob, 0); }
  }
  if (furiaRaio > 0) { const f = furiaRaio / 0.32; ctx.globalAlpha = 0.26 * k * f; ctx.fillStyle = '#DCEBFF'; ctx.fillRect(-40, -40, W + 80, H + 80); }
  if (F.po === 'chuva') {
    ctx.globalAlpha = 0.34 * k; ctx.strokeStyle = '#CFE6F2'; ctx.lineWidth = 1.5; ctx.beginPath();
    for (const p of furiaP) { ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * -0.022, p.y - p.vy * 0.022); } ctx.stroke();
  } else if (F.po === 'nevoa') for (const p of furiaP) {
    const a = Math.min(1, p.t) * Math.min(1, p.dur - p.t), r = 90 + p.s * 70; ctx.globalAlpha = Math.max(0, 0.3 * a * k); ctx.drawImage(T.aura, p.x - r, p.y - r * 0.4, r * 2, r * 0.8);
  } else for (const p of furiaP) {
    const a = Math.min(1, p.t * 3) * Math.min(1, (p.dur - p.t) * 1.5); if (a <= 0) continue;
    const x = p.x + Math.sin(p.t * 3 + p.s * 9) * 8; ctx.globalAlpha = a * k * (F.po === 'brasa' ? 0.85 : 0.6);
    if (F.po === 'bolha') { ctx.beginPath(); ctx.arc(x, p.y, 2.5 + p.s * 5, 0, 6.29); ctx.strokeStyle = '#D8F4FF'; ctx.lineWidth = 1.3; ctx.stroke(); } else ponto(ctx, F.cores ? F.cores[Math.floor(p.s * F.cores.length)] : '#F2FAFF', x, p.y, 1.2 + p.s * 2.2, 1);
  }
  // a aura (some quando ele não está à vista ou quando ela entregaria a Afrodite verdadeira)
  const some = b.phase !== 'fight' || b.pose === 'submersa' || b.pose === 'mergulhando' || b.pose === 'bote' || (b.figs && b.figs.length > 1);
  if (!some) {
    const g = bossGeom(), h = g.h || (g.bottom - g.y) * 2, r = h * (0.78 + 0.05 * Math.sin(clock * 5) + 0.5 * impEase(b.furiaPulso / 0.9)), y = g.pe ? g.pe - h * 0.5 : g.base ? g.base - h * 0.5 : g.y;
    ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = k * (0.6 + 0.12 * Math.sin(clock * 7)); ctx.drawImage(T.aura, 8, 8, 112, 112, g.x - r * 0.875, y - r * 0.875, r * 1.75, r * 1.75);
  }
  ctx.restore();
}
