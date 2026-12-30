'use strict';
// Cenários vivos das lutas em terra (Capítulo 2): o fogo queima, a lava e as cachoeiras correm, as nuvens andam, os panos
// balançam e a baleia nada. Cada pedaço é uma folha de 16 quadros em ciclo (fundos/vivo-<chefe>-<n>.webp), feita por
// scripts/cenario_vivo.py a partir da própria arte do fundo, e é colada por cima dela. Sem a folha, aparece o fundo parado de sempre.
const CENA_N = 16, CENA_COL = 4;
const CENAS = {                        // x, y, w, h: onde o pedaço fica na arte (fração); seg: segundos de cada volta
  medusa: [
    { x: 0.16153, y: 0.44677, w: 0.10308, h: 0.08732, seg: 1.05 },
    { x: 0.74283, y: 0.44677, w: 0.10414, h: 0.08732, seg: 1.05 },
    { x: 0.36026, y: 0.50478, w: 0.29968, h: 0.06998, seg: 3.2 }
  ],
  minotauro: [
    { x: 0.16153, y: 0.44498, w: 0.10308, h: 0.08732, seg: 1.05 },
    { x: 0.74283, y: 0.44498, w: 0.10414, h: 0.08732, seg: 1.05 }
  ],
  ciclope: [
    { x: 0.09033, y: 0.35526, w: 0.10946, h: 0.24462, seg: 1.3 },
    { x: 0.0, y: 0.58493, w: 0.22954, h: 0.12022, seg: 2.6 },
    { x: 0.34963, y: 0.41507, w: 0.30074, h: 0.12978, seg: 1.2 },
    { x: 0.38045, y: 0.09988, w: 0.27949, h: 0.23026, seg: 4.8 }
  ],
  hidra: [
    { x: 0.16153, y: 0.44677, w: 0.10308, h: 0.08732, seg: 1.05 },
    { x: 0.74283, y: 0.44677, w: 0.10414, h: 0.08732, seg: 1.05 },
    { x: 0.26993, y: 0.5, w: 0.46015, h: 0.08493, seg: 3.4 }
  ],
  cerbero: [
    { x: 0.16153, y: 0.44677, w: 0.10308, h: 0.08732, seg: 1.05 },
    { x: 0.74283, y: 0.44677, w: 0.10414, h: 0.08732, seg: 1.05 }
  ],
  zeus: [
    { x: 0.0, y: 0.0, w: 1.0, h: 0.33493, seg: 11 }
  ],
  ares: [
    { x: 0.21679, y: 0.51316, w: 0.09033, h: 0.06699, seg: 1.05 },
    { x: 0.69288, y: 0.51316, w: 0.09033, h: 0.06699, seg: 1.05 },
    { x: 0.23486, y: 0.41806, w: 0.11052, h: 0.12679, seg: 2.6 },
    { x: 0.65462, y: 0.41806, w: 0.11052, h: 0.12679, seg: 2.6 },
    { x: 0.0, y: 0.0, w: 1.0, h: 0.19976, seg: 11 }
  ],
  afrodite: [
    { x: 0.0797, y: 0.33014, w: 0.16047, h: 0.25957, seg: 1.5 },
    { x: 0.75983, y: 0.33014, w: 0.16047, h: 0.25957, seg: 1.5 },
    { x: 0.0, y: 0.0, w: 1.0, h: 0.2201, seg: 12 }
  ],
  poseidon: [
    { x: 0.11477, y: 0.16986, w: 0.26036, h: 0.18541, seg: 5.2 },
    { x: 0.29012, y: 0.0, w: 0.14028, h: 0.5299, seg: 3.4 },
    { x: 0.56961, y: 0.0, w: 0.16047, h: 0.5299, seg: 3.4 },
    { x: 0.12965, y: 0.35526, w: 0.20085, h: 0.07955, seg: 3.2 },
    { x: 0.12965, y: 0.15012, w: 0.16047, h: 0.04964, seg: 2.8 }
  ],
  hades: []
};
const CENA_AR = {                      // o que passa no ar: [tipo, quantidade, cor]
  medusa: ['nevoa', 3, '190,215,240'], minotauro: ['poeira', 12, '205,235,245'], ciclope: ['brasa', 14, '255,170,70'],
  hidra: ['nevoa', 4, '205,225,230'], cerbero: ['nevoa', 3, '150,235,245'], zeus: ['nevoa', 3, '215,228,245'],
  hades: ['poeira', 14, '225,235,245'], ares: ['areia', 12, '235,215,170'], afrodite: ['petala', 9, '255,190,205'], poseidon: ['bolha', 11, '235,250,255']
};
const cenaDe = new Map();              // imagem do fundo -> { nome, folhas }
function cenaLiga(im, nome, cria) {
  cenaDe.set(im, { nome: nome, folhas: CENAS[nome].map((r, i) => cria('fundos/vivo-' + nome + '-' + (i + 1) + '.webp')) });
}
function cenaQuadro(im, r, i, F) {
  const w = im.naturalWidth / CENA_COL, h = im.naturalHeight / (CENA_N / CENA_COL);
const dx = r.w * F.w / w, dy = r.h * F.h / h;                     // 1 pixel a menos em cada lado: não pega nada do quadro vizinho
  ctx.drawImage(im, i % CENA_COL * w + 1, Math.floor(i / CENA_COL) * h + 1, w - 2, h - 2, F.x + r.x * F.w + dx, F.y + r.y * F.h + dy, (w - 2) * dx, (h - 2) * dy);
}
function cenaPinta(fundo, F, t) {
  const c = cenaDe.get(fundo);
  if (!c) return;
  const a = ctx.globalAlpha;
  CENAS[c.nome].forEach((r, n) => {
    const im = c.folhas[n];
    if (!im.complete || !im.naturalWidth) return;
    const q = t / r.seg * CENA_N, i = Math.floor(q), u = q - i;
    cenaQuadro(im, r, i % CENA_N, F);
    if (r.seg > 1.6 && u > 0.05) { ctx.globalAlpha = a * u; cenaQuadro(im, r, (i + 1) % CENA_N, F); ctx.globalAlpha = a; }   // os lentos passam de um quadro para o outro sem pulo
  });
  cenaAr(c.nome, F, t, a);
  ctx.globalAlpha = a;
}

// tufo de névoa: desenhado uma vez só por cor
const cenaTufos = {};
function cenaTufo(cor) {
  if (cenaTufos[cor]) return cenaTufos[cor];
  const c = document.createElement('canvas'); c.width = 256; c.height = 72;
  const g = c.getContext('2d');
  for (let i = 0; i < 9; i++) {
    const x = 40 + i * 22, y = 38 + Math.sin(i * 2.3) * 7, r = 24 + 9 * Math.sin(i * 1.7 + 1), l = g.createRadialGradient(x, y, 0, x, y, r);
    l.addColorStop(0, 'rgba(' + cor + ',0.30)'); l.addColorStop(1, 'rgba(' + cor + ',0)');
    g.fillStyle = l; g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  return (cenaTufos[cor] = c);
}
function cenaAr(nome, F, t, a) {
  const [tipo, n, cor] = CENA_AR[nome], k = F.w / 390;
  if (nome === 'cerbero') {            // a fresta do portão respira luz
    const p = 0.5 + 0.5 * Math.sin(t * 1.7), x = F.x + 0.5 * F.w, y = F.y + 0.41 * F.h, r = F.w * 0.09;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a * (0.10 + 0.30 * p);
    ctx.translate(x, y); ctx.scale(1, 2.9);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, 'rgba(110,235,250,0.8)'); g.addColorStop(1, 'rgba(60,190,220,0)');
    ctx.fillStyle = g; ctx.fillRect(-r, -r, r * 2, r * 2); ctx.restore();
  }
  if (tipo === 'nevoa') {
    const im = cenaTufo(cor);
    for (let i = 0; i < n; i++) {
      const w = F.w * (0.62 + 0.13 * (i % 3)), v = (0.016 + 0.007 * (i % 2)) * (i % 2 ? -1 : 1), u = ((t * v + i * 0.37) % 1 + 1) % 1;
      ctx.globalAlpha = a * Math.sin(u * Math.PI) * 0.75;
      ctx.drawImage(im, F.x - w + u * (F.w + w), F.y + (0.545 + 0.045 * i) * F.h, w, w * 0.26);
    }
    return;
  }
  ctx.fillStyle = 'rgb(' + cor + ')';
  for (let i = 0; i < n; i++) {
    const s = i * 0.618 % 1, z = i * 0.377 % 1;                    // espalhados sempre do mesmo jeito
    if (tipo === 'poeira') {                                       // grãos de pó boiando no facho de luz
      const u = (t * (0.02 + 0.015 * z) + s) % 1;
      ctx.globalAlpha = a * Math.sin(u * Math.PI) * (0.35 + 0.3 * Math.sin(t * 1.3 + i * 2));
      ctx.beginPath(); ctx.arc(F.x + F.w * (0.36 + 0.28 * z + 0.03 * Math.sin(t * 0.5 + i)), F.y + F.h * (0.22 + 0.36 * u), (0.8 + z) * k, 0, 6.29); ctx.fill();
    } else if (tipo === 'brasa') {                                 // brasas saindo da fornalha e da lava
      const u = (t * (0.13 + 0.09 * z) + s) % 1, lava = i % 3 === 0;
      ctx.globalAlpha = a * (1 - u) * 0.85;
      ctx.beginPath(); ctx.arc(F.x + F.w * ((lava ? 0.15 : 0.42 + 0.16 * z) + 0.035 * Math.sin(u * 8 + i)), F.y + F.h * ((lava ? 0.57 : 0.50) - u * (lava ? 0.22 : 0.33)), (1.6 - u) * k, 0, 6.29); ctx.fill();
    } else if (tipo === 'areia') {                                 // vento levando areia rente ao chão
      const u = (t * (0.16 + 0.12 * z) + s) % 1;
      ctx.globalAlpha = a * Math.sin(u * Math.PI) * 0.5;
      ctx.fillRect(F.x + F.w * (u * 1.1 - 0.05), F.y + F.h * (0.585 + 0.13 * s + 0.006 * Math.sin(t * 2 + i)), (7 + 10 * z) * k, 1.1 * k);
    } else if (tipo === 'petala') {                                // pétalas caindo devagar
      const u = (t * (0.045 + 0.03 * z) + s) % 1, g = t * (0.9 + z) + i;
      ctx.save(); ctx.globalAlpha = a * Math.min(1, u * 6, (1 - u) * 6) * 0.9;
      ctx.translate(F.x + F.w * (0.06 + 0.88 * s + 0.05 * Math.sin(g)), F.y + F.h * 0.66 * u); ctx.rotate(g); ctx.scale(1, 0.45 + 0.35 * Math.sin(g * 1.4));
      ctx.beginPath(); ctx.moveTo(0, -4.4 * k); ctx.quadraticCurveTo(4.2 * k, -1.5 * k, 0, 4.4 * k); ctx.quadraticCurveTo(-4.2 * k, -1.5 * k, 0, -4.4 * k); ctx.fill(); ctx.restore();
    } else {                                                       // bolhas subindo dentro das paredes de água
      const u = (t * (0.06 + 0.05 * z) + s) % 1, lado = i % 2;
      ctx.globalAlpha = a * Math.sin(u * Math.PI) * 0.6; ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = 0.9 * k;
      ctx.beginPath(); ctx.arc(F.x + F.w * ((lado ? 0.70 : 0.16) + 0.14 * z + 0.008 * Math.sin(t * 2 + i)), F.y + F.h * (0.52 - 0.45 * u), (1.2 + 2 * s) * k, 0, 6.29); ctx.stroke();
    }
  }
}
