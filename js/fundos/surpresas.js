'use strict';
// ============================================================
// SURPRESAS NO MAR (Infinito e Difícil): baleia salta perto do horizonte, golfinhos passam de dia e o navio fantasma cruza de noite.
// Só cenário: ficam atrás dos barris e não aparecem na luta contra chefe. Arte: assets/images/fundos/surpresas (reestruturacao/surpresas-mar/corta.py).
// Tudo em pixels da arte do mar (941 x 1672). Teste no computador: ?surpresa=baleia, golfinho ou fantasma
// ============================================================
const SURP_IMG = {};
for (const n of ['baleia', 'golfinho', 'fantasma', 'splash']) { SURP_IMG[n] = new Image(); SURP_IMG[n].src = 'assets/images/fundos/surpresas/' + n + '.webp'; }
const SURP_COR = { dia: null, por: '#FFC8A6', noite: '#8296C8', tempestade: '#93A9B5' };   // cor da hora
const SURP_DURA = { baleia: 6.2, golfinho: 6.5, fantasma: 26 };
const surp = { n: '', t: 0, prox: 22, x: 0, ult: -1, pontos: 0, antes: '' };
const surpTeste = (() => { const m = TESTE_AQUI && /[?&]surpresa=(\w+)/.exec(location.search); return m && SURP_DURA[m[1]] ? m[1] : null; })();
function surpTick(t) {
  const S = surp, dt = t - S.ult; S.ult = t;
  if (score < S.pontos || dt < 0) { S.n = ''; S.prox = 16 + Math.random() * 14; }   // partida nova
  S.pontos = score;
  if (!(dt > 0 && dt < 0.3)) return;
  if (S.n) { S.t += dt; if (S.t > SURP_DURA[S.n]) { S.n = ''; S.prox = 32 + Math.random() * 30; } return; }
  if (boss || bossPending || over || (S.prox -= dt) > 0) return;
  const fase = marHora.agora, L = ['baleia', fase === 'noite' ? 'fantasma' : 'golfinho'].filter(n => n !== S.antes);
  S.n = S.antes = surpTeste || L[Math.floor(Math.random() * L.length)]; S.t = 0; S.x = Math.random(); if (surpTeste) S.prox = 1;
}
// um salto: sai da água em x0, cai mais à esquerda. u = 0 a 1 no ar
function surpSalto(ctx, n, t, x0, agua, larg, alto, longe, dura, fase) {
  const im = SURP_IMG[n], sp = SURP_IMG.splash; if (!seaOk(im) || !seaOk(sp)) return;
  const A = ctx.globalAlpha, u = t / dura, h = larg * im.naturalHeight / im.naturalWidth;
  if (u > 0 && u < 1) {
    const x = x0 - longe * u, y = agua + h * 0.62 - (alto + h * 0.62) * 4 * u * (1 - u), giro = 0.62 - u * 1.85;   // o corpo acompanha a curva do salto
    ctx.save(); ctx.beginPath(); ctx.rect(x0 - longe - larg * 2, agua - alto - larg * 2, longe + larg * 4, alto + larg * 2); ctx.clip();
    ctx.translate(x, y); ctx.rotate(giro); ctx.drawImage(marTinge(im, SURP_COR[fase]), -larg / 2, -h / 2, larg, h); ctx.restore();
  }
  for (const [s, q, g] of [[t + 0.12, x0, 0.75], [t - dura * 0.86, x0 - longe, 1]]) {   // água na saída e, maior, na queda
    const v = s / 1.15; if (v <= 0 || v >= 1) continue;
    const sobe = Math.sin(Math.min(1, v * 1.25) * Math.PI * 0.62) / 0.93, w = larg * 0.95 * g * (0.7 + 0.35 * v), sh = w * sp.naturalHeight / sp.naturalWidth * Math.max(0.1, sobe);
    ctx.globalAlpha = A * Math.min(1, (1 - v) * 2.6, v * 9); ctx.drawImage(marTinge(sp, SURP_COR[fase]), q - w / 2, agua - sh * 0.84, w, sh); ctx.globalAlpha = A;
  }
}
// chamado no fim do marPinta (fundo-mar.js), já na escala da arte
function surpPinta(ctx, t, fase) {
  const S = surp; if (!S.n) return;
  const u = S.t;
  if (S.n === 'baleia') {
    const x = 520 + S.x * 170, y = SEA_HORIZON + 62;
    surpSalto(ctx, 'baleia', u - 0.6, x, y, 215, 120, 190, 2.5, fase);
  } else if (S.n === 'golfinho') {
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) surpSalto(ctx, 'golfinho', u - 0.3 - i * 0.42 - j * 2.1, 770 - i * 78 + (i === 1 ? 20 : 0) - j * 250 + S.x * 40, SEA_HORIZON + 165 + (i * 47) % 70, 118 + i * 10, 74, 190, 1.35, fase);
  } else {
    const im = SURP_IMG.fantasma; if (!seaOk(im)) return;
    const q = u / SURP_DURA.fantasma, w = 255, h = w * im.naturalHeight / im.naturalWidth, x = SEA_W * (1.08 - 0.86 * q), pe = SEA_HORIZON + 26, A = ctx.globalAlpha, a = A * Math.min(1, q * 7, (1 - q) * 7) * (0.92 + 0.06 * Math.sin(u * 1.3));
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(x, pe - h * 0.45, 10, x, pe - h * 0.45, w * 0.85); g.addColorStop(0, 'rgba(90,220,190,' + (0.3 * a / A).toFixed(3) + ')'); g.addColorStop(1, 'rgba(60,170,170,0)');
    ctx.fillStyle = g; ctx.fillRect(x - w, pe - h * 1.4, w * 2, h * 1.9); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, SEA_W, pe); ctx.clip();                 // o casco afunda na água
    ctx.globalAlpha = a; ctx.translate(x, pe + h * 0.1 + Math.sin(u * 1.1) * 4); ctx.rotate(Math.sin(u * 0.8) * 0.025);
    ctx.drawImage(marTinge(im, '#C4FFF0'), -w / 2, -h, w, h); ctx.restore();
    const nv = climaNevoaArte('150,225,210');                                            // névoa que anda com ele
    ctx.globalAlpha = 0.75 * a; ctx.drawImage(nv, x - w * 0.95, pe - 52, w * 1.9, 92); ctx.drawImage(nv, x - w * 0.6 + Math.sin(u * 0.5) * 30, pe - 32, w * 1.5, 66); ctx.globalAlpha = A;
  }
}
