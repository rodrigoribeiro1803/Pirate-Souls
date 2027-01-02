'use strict';
// ======================================================
//  REAÇÕES, BARRIS E FIM DE CAPÍTULO (só visual: não muda vida, tempo, velocidade nem símbolos)
//  1. JASPER: ofega na última vida, se encolhe e encara quando o chefe entra em fúria, ergue a espada na vitória
//  2. BARRIS: balançam com peso, fazem sombra no convés, tremem quando estão quase chegando e se quebram no navio
//  3. FIM DE CAPÍTULO: raios de sol na luta da última ilha e, no mapa, o barquinho refaz a rota devolvendo a cor ao mar
//  (carregue DEPOIS do cena.js e ANTES do game.js)
// ======================================================

// ---------- 1. Jasper ----------
const ENCOLHE_T = 1.15;       // segundos do susto da fúria (mãos na cabeça, depois braços cruzados encarando)
const ESPADA_ERGUIDA = 158;   // comprimento da espada na vitória (px do quadro 418x277)
const PUNHO = { classico: [282, 62], explorador: [147, 61, 1], almirante: [276, 69], fantasma: [276, 69], esqueleto: [280, 70], corsario: [275, 69], rei: [276, 66], labirinto: [279, 73], gladiador: [272, 85], olimpo: [278, 68], submundo: [278, 64], mares: [278, 73] };   // centro do punho erguido em comemorando-1. 3º número = 1: punho do lado esquerdo, a espada espelha. ROUPA NOVA: pôr aqui
let encolheEspera = 0;        // a fúria começou no meio de um golpe: espera a pose do golpe acabar
let venceT = -1, venceEspada = false;   // segundos desde o golpe final (-1 = não venceu)

function reageReset() { encolheEspera = 0; venceT = -1; }
function reageFuria() { encolheEspera = 1.5; sfx('furia'); }
// a espada aparece se ele já luta com uma (Cap. 2, do Minotauro em diante) ou se tem uma espada da loja equipada; senão, ergue o punho
function reageVence(b) { venceT = 0; const n = CHEFES_NOVOS[b.kind]; venceEspada = espadaEquip !== 'classico' || !!(n && n.terra && terraArma === 'espada'); capReact('vence', modoJogo === 'historia' ? 9 : 2.6); }
let batida = -1;               // última batida do coração que soou (no ritmo do tensaoBate, cena.js)
function reageTick(dt) {
  const n = Math.floor(clock * 1.15); if (n !== batida) { batida = n; if (tensaoLiga()) sfx('coracaoBate'); }
  if (venceT >= 0) venceT += dt;
  if (encolheEspera > 0) { encolheEspera -= dt; if (capT <= 0 && !medJasper && boss && boss.phase === 'fight') { encolheEspera = 0; capReact('encolhe', ENCOLHE_T); } }
}
function reageQuadro(u) {      // quadro das poses novas (capQuadroAtual do game.js); null = não é uma delas
  if (over) return ilhaResultado === 'vitoria' && venceT >= 0 ? 'comemorando1' : null;
  if (capT <= 0) return null;
  return capPose === 'encolhe' ? (u < 0.6 ? 'canhao3' : 'dano3') : capPose === 'vence' ? 'comemorando1' : null;
}
const reageVencendo = () => venceT >= 0 && (over ? ilhaResultado === 'vitoria' : capPose === 'vence' && capT > 0);
// mexe no corpo, com os pés presos no chão (o ctx já está nos pés dele)
function reageCorpo() {
  if (medJasper) return;
  if (reageVencendo()) {
    const p = Math.max(0, Math.sin(Math.min(1, venceT / 0.42) * Math.PI)), a = 0.012 * Math.sin(clock * 5);
    ctx.translate(0, -26 * p); ctx.scale(1 - 0.05 * p - a, 1 + 0.07 * p + a); return;
  }
  if (capPose === 'encolhe' && capT > 0 && !over) {
    const u = 1 - capT / capDur, e = u < 0.6 ? Math.min(1, u / 0.1) : Math.max(0, 1 - (u - 0.6) / 0.15);
    ctx.translate(Math.sin(clock * 55) * 1.6 * e, 0); ctx.scale(1 + 0.05 * e, 1 - 0.1 * e); return;
  }
  if (tensaoLiga() && capT <= 0) {   // última vida: respiração funda e rápida, o corpo pesa para a frente
    const s = Math.sin(clock * 7.2), r = s > 0 ? s : s * 0.6;
    ctx.transform(1, 0, -0.035 - 0.012 * r, 1, 0, 0); ctx.scale(1 - 0.012 * r, 0.985 + 0.024 * r);
  }
}
// a espada erguida, ATRÁS do punho (o ctx está nos pés; k = escala do quadro)
function reageEspada(k, w, h) {
  if (!venceEspada || !reageVencendo()) return;
  const im = tavCatImgs['taverna/espada-' + espadaEquip + '.png'], m = PUNHO[capitaoAtual()]; if (!im || !ok(im) || !m) return;
  const u = Math.min(1, venceT / 0.34), e = 1 - Math.pow(1 - u, 3), giro = (-8 - 76 * e + 9 * Math.sin(Math.min(1, venceT / 0.7) * Math.PI) * (u >= 1 ? 1 : 0)) * Math.PI / 180;
  const l = ESPADA_ERGUIDA * k, a = l * im.naturalHeight / im.naturalWidth;
  ctx.save(); ctx.translate(-w / 2 + m[0] * k, -h + m[1] * k); if (m[2]) ctx.scale(-1, 1); ctx.rotate(giro); ctx.globalAlpha *= Math.min(1, venceT / 0.08);
  ctx.drawImage(im, -l * 0.2, -a / 2, l, a);
  const b = (venceT - 0.42) % 1.7;   // um brilho corre pela lâmina
  if (b > 0 && b < 0.45) { ctx.globalCompositeOperation = 'lighter'; const v = b / 0.45, x = l * (0.1 + 0.7 * v), f = Math.sin(v * Math.PI); impEstrela(x, 0, (12 + 14 * v) * f, 0.3 - giro, 4, 'rgba(255,250,226,' + 0.95 * f + ')'); }
  ctx.restore();
}

// ---------- 2. barris ----------
const BARRIL_PERTO = 1.15;    // segundos antes de bater no navio em que ele começa a tremer
function barrilFalta(y) { return Math.max(0, (shipMetrics().deckY - 75 - y) / Math.max(20, dificVelocidade())); }
// giro e tremor do barril (ctx no centro dele). O símbolo nunca passa de uns 9 graus de inclinação
function barrilBalanca(x, y, seed) {
  const f = barrilFalta(y), p = over ? 0 : 1 - Math.min(1, f / BARRIL_PERTO), nasce = Math.min(1, Math.max(0, (y + 40) / 90));
  const a = clock * 2.5 + seed * 3, giro = Math.sin(a) * 0.115 + Math.sin(a * 2.3 + 1) * 0.03;
  if (p > 0) {                 // aviso de perigo: brilho quente atrás, que pulsa cada vez mais depressa
    const s = barrilAviso(), R = 74 + 6 * p; ctx.save(); ctx.globalAlpha = p * (0.62 + 0.3 * Math.sin(clock * (10 + 12 * p))); ctx.drawImage(s, -R, -R, R * 2, R * 2); ctx.restore();
  }
  ctx.translate(Math.sin(a - 0.7) * 3.5 + Math.sin(clock * 58 + seed) * 2.4 * p, Math.cos(clock * 49 + seed) * 1.5 * p);
  ctx.rotate(giro * (1 - 0.5 * p));
  const e = 0.035 * Math.sin(a * 2); ctx.scale(1 - e * 0.6, 1 + e * 0.6 + 0.05 * (1 - nasce));
}
let barrilAvisoCv = null;
function barrilAviso() {
  if (barrilAvisoCv) return barrilAvisoCv;
  const s = barrilAvisoCv = document.createElement('canvas'), q = s.getContext('2d'); s.width = s.height = 128;
  const g = q.createRadialGradient(64, 64, 22, 64, 64, 64); g.addColorStop(0, 'rgba(255,120,40,0.95)'); g.addColorStop(0.55, 'rgba(255,70,30,0.42)'); g.addColorStop(1, 'rgba(255,60,20,0)');
  q.fillStyle = g; q.fillRect(0, 0, 128, 128); return s;
}
// sombra no convés, embaixo de quem está chegando (dentro do balanço do navio, debaixo do Jasper)
function barrilSombras(deckY) {
  if (over) return;
  for (const e of enemies) {
    if (e.kind || e.fugindo) continue;
    const p = 1 - Math.min(1, barrilFalta(e.y) / 2.6); if (p > 0) terraSombra(e.x, deckY + 8, 20 + 22 * p, 0.95 * p);
  }
}
// passou: bate no navio e se quebra (o mesmo barril explodindo), com lascas e água para os lados
function barrilBate(e) {
  if (e.kind) return;
  pops.push({ x: e.x, y: e.y + 26, t: 0, rot: (Math.random() - 0.5) * 0.8 });
  cenaPo(e.x, e.y + 40, 9, ['#8A5A2E', '#5E3A1C', '#B98548'], { v: [140, 330], tam: [6, 13], sobe: true, larg: 40, g: 700, lasca: true });
  for (let i = 0; i < 12; i++) {
    const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.9, v = 130 + Math.random() * 210;
    debris.push({ x: e.x + (Math.random() - 0.5) * 50, y: e.y + 52, vx: Math.cos(a) * v, vy: Math.sin(a) * v, rot: 0, vr: 0, dw: 4 + Math.random() * 6, dh: 0, col: Math.random() < 0.5 ? '#CFF2FF' : '#8FD3E8', round: true, life: 0.75, t: 0 });
  }
}

// ---------- 3. fim de capítulo ----------
const FECHO_VAI = 0.7, FECHO_ROTA = 6.2, FECHO_FIM = 2.1;   // espera, viagem pela rota inteira e a festa na última ilha (s)
const FECHO_COR = [['255,226,140', '255,178,70'], ['214,244,255', '255,222,130']];   // luz de cada capítulo: Kraken (aurora dourada) e Poseidon (luz do mar)
const fechoIlha = () => modoJogo === 'historia' && ilhaFechaCap(ilhaAtual);   // lutando na última ilha do capítulo
const fechoRaiosCv = {};
function fechoRaios() {        // leque de raios, feito uma vez por capítulo
  const c = Math.min(ilhaCap(ilhaAtual), 1); if (fechoRaiosCv[c]) return fechoRaiosCv[c];
  const s = fechoRaiosCv[c] = document.createElement('canvas'), q = s.getContext('2d'), n = 14; s.width = s.height = 512; q.translate(256, 256);
  for (let i = 0; i < n; i++) {
    const a = i * Math.PI * 2 / n + 0.12 * Math.sin(i * 5), l = 0.085 + 0.05 * Math.sin(i * 3.1), g = q.createRadialGradient(0, 0, 10, 0, 0, 256);
    g.addColorStop(0, 'rgba(' + FECHO_COR[c][i % 2] + ',0.75)'); g.addColorStop(0.6, 'rgba(' + FECHO_COR[c][i % 2] + ',0.26)'); g.addColorStop(1, 'rgba(' + FECHO_COR[c][i % 2] + ',0)');
    q.fillStyle = g; q.beginPath(); q.moveTo(0, 0); q.lineTo(Math.cos(a - l) * 260, Math.sin(a - l) * 260); q.lineTo(Math.cos(a + l) * 260, Math.sin(a + l) * 260); q.fill();
  }
  return s;
}
function fechoPintaRaios(x, y, R, a, giro) {
  if (a <= 0) return;
  const s = fechoRaios(); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(x, y);
  for (const d of [1, -0.6]) { ctx.save(); ctx.rotate(giro * d + d); ctx.globalAlpha = a * (d > 0 ? 1 : 0.6); ctx.drawImage(s, -R, -R, R * 2, R * 2); ctx.restore(); }
  ctx.restore();
}
function fechoLuta() {         // o sol rompe as nuvens enquanto o último chefe do capítulo cai (atrás dele)
  if (!boss || !fechoIlha() || (boss.phase !== 'dying' && boss.phase !== 'out') || boss.fugiu) return;
  const a = boss.phase === 'dying' ? impEase((boss.dyingT - 0.25) / 1.1) : 1;
  fechoPintaRaios(W * 0.5, H * 0.04, Math.hypot(W, H) * 0.85, 0.6 * a, clock * 0.09);
}
function fechoVitoria(t) { if (fechoIlha()) fechoPintaRaios(W / 2, fimBaseY(), Math.max(W, 420) * 0.95, 0.75 * impEase(t / 0.8), clock * 0.16); }   // atrás do cartão

let fecho = null;              // no mapa: { b (1ª ilha do capítulo), n (passos até a última), t, v (em que ilha o barquinho está, com fração), chegou: [t de cada ilha] }
function fechoComeca() { const c = ilhaCap(ilhaAtual), b = capInis[c]; fecho = { b: b, n: capUltima(c) - b, t: 0, v: 0, chegou: [], som: false }; ilhasScroll = ilhasScrollDe(b); }
function fechoPula() { if (fecho && fecho.t < FECHO_VAI + FECHO_ROTA) { for (let i = 0; i < fecho.n; i++) if (fecho.chegou[i] === undefined) fecho.chegou[i] = FECHO_VAI + FECHO_ROTA; fecho.t = FECHO_VAI + FECHO_ROTA; } }
function fechoPonto(v) {       // barquinho na rota (px do mapa): passa por fora de cada ilha
  const i = Math.min(fecho.n - 1, Math.floor(v)), u = v - i, e = u, a = ilhasBarcoPonto(fecho.b + i), b = ilhasBarcoPonto(fecho.b + i + 1), mx = (a.x + b.x) / 2 + (a.x < b.x ? -90 : 90), my = (a.y + b.y) / 2;
  return { x: (1 - e) * (1 - e) * a.x + 2 * (1 - e) * e * mx + e * e * b.x, y: (1 - e) * (1 - e) * a.y + 2 * (1 - e) * e * my + e * e * b.y, dir: 2 * (1 - e) * (mx - a.x) + 2 * e * (b.x - mx) >= 0 ? 1 : -1, ultimo: v >= fecho.n };
}
function fechoTick(dt) {
  if (!fecho || transOcupada()) return;
  if (!fecho.som && dt > 0) { fecho.som = true; sfx('maldicaoSome'); }
  fecho.t += dt;
  const n = fecho.n, u = Math.max(0, Math.min(1, (fecho.t - FECHO_VAI) / FECHO_ROTA)), s = u * u * (3 - 2 * u); fecho.v = n * (0.35 * u + 0.65 * s);
  for (let i = 0; i <= n; i++) if (fecho.chegou[i] === undefined && fecho.t >= FECHO_VAI && fecho.v >= i - 0.12 && (i < n || u >= 1)) { fecho.chegou[i] = fecho.t; if (i === n) { sfx('almaLibertada'); vibra(60); } }
  const a = Math.floor(fecho.v), L = i => ilhasScrollDe(fecho.b + Math.min(n, i)); ilhasScroll = L(a) + (L(a + 1) - L(a)) * (fecho.v - a); ilhasVel = 0; ilhasToque = null;
  if (fecho.t > FECHO_VAI + FECHO_ROTA + FECHO_FIM) fecho = null;   // agora o livro do final abre (histNoMapa)
}
function fechoDesde(i) { if (!fecho || i < fecho.b || i > fecho.b + fecho.n) return 99; const q = fecho.chegou[i - fecho.b]; return q === undefined ? -1 : fecho.t - q; }   // segundos desde que a cor chegou na ilha
function fechoEscala(i) { const u = fechoDesde(i) / 0.6; return !fecho || u < 0 || u > 1 ? 1 : 1 + 0.13 * Math.sin(u * Math.PI); }
// até onde a cor já voltou (y na tela): sobe com o barquinho e, na última ilha, toma o mapa todo
function fechoFrente() {
  const p = fechoPonto(fecho.v), e = impEase((fecho.t - FECHO_VAI - FECHO_ROTA) / 0.9), k = Math.min(1, fecho.t / FECHO_VAI);
  const y = p.y + 260 * (1 - k) - 40 - 1500 * e, c = ilhaCap(fecho.b) + 1;
  return ilhasTx(0, c < capInis.length ? Math.max(y, capDivisa(c)) : y).y;   // não passa para o capítulo seguinte, que continua na névoa
}
function fechoApaga(m) {       // tira a maldição da camada do mapa (ilhasMaldicao, em 'destination-out')
  const y = fechoFrente(), f = 150 * ilhasK(), g = m.createLinearGradient(0, y - f, 0, y + f);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)'); m.fillStyle = g; m.fillRect(0, y - f, W, H - y + f + 4);
}
function fechoBrilho() {       // por cima do mar, debaixo das ilhas: a onda de luz e os anéis
  if (!fecho) return;
  const k = ilhasK(), y = fechoFrente(), f = 120 * k, a = Math.min(1, fecho.t / FECHO_VAI);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  if (y > -f && y < H + f) {
    const g = ctx.createLinearGradient(0, y - f, 0, y + f); g.addColorStop(0, 'rgba(255,214,120,0)'); g.addColorStop(0.5, 'rgba(255,214,120,' + 0.36 * a + ')'); g.addColorStop(1, 'rgba(255,190,80,0)');
    ctx.fillStyle = g; ctx.fillRect(0, y - f, W, f * 2);
    for (let i = 0; i < 22; i++) { const v = (clock * (0.35 + 0.3 * espadaAcaso(i + 5)) + espadaAcaso(i)) % 1; impEstrela(W * espadaAcaso(i + 60) + Math.sin(clock + i) * 10, y + (espadaAcaso(i + 20) - 0.5) * f + v * 90 * k, (7 + 9 * espadaAcaso(i + 9)) * Math.sin(v * Math.PI), i, 4, 'rgba(255,240,190,' + 0.9 * a + ')'); }
  }
  for (let i = fecho.b; i <= fecho.b + fecho.n; i++) {
    const u = fechoDesde(i), n = i === fecho.b + fecho.n, d = n ? 1.8 : 1; if (u < 0 || u > d) continue;
    const r = ilhaTela(i), v = u / d, e = 1 - Math.pow(1 - v, 3);
    if (n) fechoPintaRaios(r.x, r.y, r.w * (0.7 + 1.1 * e), 0.95 * Math.min(1, v * 6) * (1 - v * 0.5), clock * 0.3);
    ctx.strokeStyle = 'rgba(255,232,160,' + (1 - v) + ')'; ctx.lineWidth = (n ? 12 : 7) * k * (1 - v) + 1; ctx.beginPath(); ctx.arc(r.x, r.y, r.w * (0.3 + (n ? 1.9 : 0.6) * e), 0, Math.PI * 2); ctx.stroke();
  }
  ctx.restore();
}
