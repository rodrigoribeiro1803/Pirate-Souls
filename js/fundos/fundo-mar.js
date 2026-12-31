// ======================================================
//  Fundo animado do mar (mar aberto num dia de sol)
//  Uso: drawSeaBackground(ctx, W, H, tempo)   (devolve false se as imagens ainda não carregaram)
//  Camadas: céu e mar parados + brilho do sol + gaivotas planando + galeão balançando
//           + nuvens passando + mar ondulando
// ======================================================
const SEA_W = 941, SEA_H = 1672;
const SEA_CALMO_CAP2 = 1100;       // Cap. 2: até aqui a água não ondula (base das ruínas)
const SEA_HORIZON = 918;           // onde começa o mar na imagem
const SEA_SOL = [155, 135, 95];    // x, y e raio do sol
// gaivotas e galeão ficam numa folha separada (fundo-mar-pecas.png), já apagados do céu,
// para poderem se mexer sem deixar "fantasma": [x, y, largura, altura na folha, x, y no cenário]
const SEA_GAIVOTAS = [
  [0, 0, 85, 40, 241, 356], [85, 0, 90, 40, 109, 466], [175, 0, 55, 30, 279, 592],
  [230, 0, 73, 36, 756, 244], [303, 0, 66, 34, 806, 394], [369, 0, 56, 30, 718, 570]
];
const SEA_GALEAO = [425, 0, 114, 102, 722, 822];
// nuvens: altura na imagem, largura, velocidade (px/s, na escala da imagem) e onde começa
// elas atravessam o céu inteiro devagar e voltam pelo outro lado
const SEA_NUVENS = [
  { img: 1, y: 190, w: 430, vel: 9,  ini: 0.15 },
  { img: 2, y: 420, w: 230, vel: 13, ini: 0.70 },
  { img: 3, y: 610, w: 380, vel: 7,  ini: 0.45 },
  { img: 4, y: 300, w: 200, vel: 15, ini: 0.95 }
];

function seaLoad(src) { const i = new Image(); i.src = src; return i; }
const seaBase = seaLoad('assets/images/fundos/fundo-mar-base.jpg');
const seaPecas = seaLoad('assets/images/fundos/fundo-mar-pecas.png');
SEA_NUVENS.forEach(c => c.im = seaLoad('assets/images/fundos/fundo-mar-nuvem' + c.img + '.png'));
const seaOk = img => img.complete && img.naturalWidth > 0;


// ---------- hora do dia (Modo Infinito e Difícil) ----------
// Segue o relógio do aparelho, como as salas da taverna: dia das 6h às 17h, tardezinha das 17h às 19h, noite das 19h às 6h.
// No modo história cada ilha tem o céu dela. Teste: ?hora=12, ?hora=17 ou ?hora=22 no endereço.
// nuvem, navio, ave: cor que tinge as peças (null = como na arte); luz: cor que escurece o convés; sol: cor do clarão
const MAR_HORAS = {
  dia:   { nuvem: null, navio: null, luz: null, sol: '255,230,140', brilho: '255,250,210' },
  por:   { arq: 'fundo-mar-por.jpg', nuvem: '#FFB48C', navio: '#8A5A78', luz: [255, 212, 180], sol: '255,170,90', brilho: '255,205,140' },
  noite: { arq: 'fundo-mar-noite.jpg', nuvem: '#4A6190', navio: '#33496E', luz: [122, 142, 196], sol: '190,210,235', brilho: '205,228,255' },
  tempestade: { arq: 'fundo-mar-tempestade.jpg', nuvem: '#5B6B7C', navio: '#4C5B68', luz: [156, 170, 186], sol: null, brilho: '200,225,225' }   // (clima.js)
};
const MAR_TROCA = 5;               // segundos que um céu leva para virar o outro
const marHora = { agora: 'dia', antes: 'dia', t: -99, visto: -99, luz: 1, luzT: 0 };
const marTinta = new Map();
function marImagem(f) {
  const M = MAR_HORAS[f]; if (!M.arq) return seaBase;
  if (!M.im) M.im = seaLoad('assets/images/fundos/' + M.arq);
  return M.im;
}
const marFaseDaHora = () => faseDaHora();   // (carregando.js)
function marHorizonte() { const s = Math.max(W / SEA_W, H / SEA_H); return (H - SEA_H * s) / 2 + SEA_HORIZON * s; }   // altura do horizonte na tela
window.addEventListener('DOMContentLoaded', () => marImagem(marFaseDaHora()));   // já baixa o céu da hora na abertura
function marFase(t) {              // o céu de agora; troca sozinho se a hora virar no meio da partida
  if (typeof modoJogo !== 'undefined' && modoJogo === 'historia') return 'dia';
  const q = performance.now() / 1000;
  if (q - marHora.visto > 10 || marHora.visto < 0) marHora.quer = (marHora.visto = q, marFaseDaHora());
  if (marHora.quer !== marHora.agora && seaOk(marImagem(marHora.quer))) {
    marHora.antes = marHora.agora; marHora.agora = marHora.quer; marHora.t = t > 1.5 && marHora.viu ? t : -99;   // na primeira vez já entra pronto
  }
  marHora.viu = true;
  if (t < marHora.t) marHora.t = -99;
  return marHora.agora;
}
function marTinge(im, cor) {       // a peça com a cor da hora (feita uma vez)
  if (!cor) return im;
  const id = im.src + cor; let c = marTinta.get(id);
  if (!c) {
    c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight;
    const g = c.getContext('2d'); g.drawImage(im, 0, 0);
    g.globalCompositeOperation = 'multiply'; g.fillStyle = cor; g.fillRect(0, 0, c.width, c.height);
    g.globalCompositeOperation = 'destination-in'; g.drawImage(im, 0, 0);
    marTinta.set(id, c);
  }
  return c;
}
// estrelas da arte que cintilam [x, y] e uma estrela cadente de vez em quando
const MAR_ESTRELAS = [[530, 55], [443, 124], [721, 286], [831, 445], [510, 300], [569, 397], [288, 119], [724, 93], [840, 44], [292, 381], [839, 263], [686, 153]];
function marNoite(ctx, t) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  MAR_ESTRELAS.forEach(([x, y], i) => {
    const a = Math.pow(0.5 + 0.5 * Math.sin(t * (0.9 + (i % 5) * 0.23) + i * 2.1), 3); if (a < 0.03) return;
    const r = 7 + (i % 3) * 3, g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(225,238,255,' + (0.75 * a).toFixed(3) + ')'); g.addColorStop(1, 'rgba(160,195,255,0)');
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  });
  const n = Math.floor(t / 17), u = (t - n * 17 - 6) / 0.9;
  if (u > 0 && u < 1) {
    const x = 420 + (n * 197 % 420) - u * 260, y = 90 + (n * 83 % 220) + u * 120, a = Math.sin(u * Math.PI), g = ctx.createLinearGradient(x, y, x + 110, y - 51);
    g.addColorStop(0, 'rgba(235,244,255,' + (0.9 * a).toFixed(3) + ')'); g.addColorStop(1, 'rgba(170,200,255,0)');
    ctx.strokeStyle = g; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 110, y - 51); ctx.stroke();
  }
  ctx.restore();
}
// luz da hora no convés, no Jasper e na espuma (depois do navio e antes dos barris, que ficam sempre bem visíveis)
function marLuz(ctx, W, H, t) {
  const q = Math.min(0.1, Math.max(0, t - marHora.luzT)); marHora.luzT = t;
  const lutando = typeof boss !== 'undefined' && boss && boss.phase !== 'out';   // o cenário do chefe tem a luz dele
  marHora.luz = Math.max(0, Math.min(1, marHora.luz + (lutando ? -q : q) / 0.8));
  const u = Math.max(0, Math.min(1, (t - marHora.t) / MAR_TROCA)), b = [255, 255, 255], A = MAR_HORAS[marHora.antes].luz || b, B = MAR_HORAS[marFase(t)].luz || b;
  const k = marHora.luz, z = climaCeu(), T = MAR_HORAS.tempestade.luz, c = B.map((v, i) => { let q = A[i] + (v - A[i]) * u; q *= 1 + (T[i] / 255 - 1) * z * (marHora.agora === 'noite' ? 0.35 : 1); return Math.round(255 + (q - 255) * k); });
  if (typeof modoJogo !== 'undefined' && modoJogo === 'historia' || c.every(v => v > 252)) return;
  const y0 = H * 0.62, y1 = H * 0.76, g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, 'rgb(255,255,255)'); g.addColorStop(1, 'rgb(' + c + ')');
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = g; ctx.fillRect(-20, y0, W + 40, H - y0 + 20); ctx.restore();
}

function drawSeaBackground(ctx, W, H, t) {
  if (!seaOk(seaBase)) return false;
  const z = climaCeu();                      // céu de tempestade por cima do céu da hora (clima.js)
  if (z < 1) marCeu(ctx, W, H, t);
  if (z > 0) { ctx.save(); ctx.globalAlpha = z; marPinta(ctx, W, H, t, 'tempestade'); ctx.restore(); }
  return true;
}
function marCeu(ctx, W, H, t) {
  const f = marFase(t), u = (t - marHora.t) / MAR_TROCA;
  if (u >= 0 && u < 1 && !(typeof modoJogo !== 'undefined' && modoJogo === 'historia')) {   // um céu virando o outro
    marPinta(ctx, W, H, t, marHora.antes);
    ctx.save(); ctx.globalAlpha = u * u * (3 - 2 * u); marPinta(ctx, W, H, t, f); ctx.restore();
    return true;
  }
  return marPinta(ctx, W, H, t, f);
}
function marPinta(ctx, W, H, t, fase) {
  const M = MAR_HORAS[fase];
  ctx.save();
  // a imagem preenche a tela toda
  const s = Math.max(W / SEA_W, H / SEA_H);
  ctx.translate((W - SEA_W * s) / 2, (H - SEA_H * s) / 2);
  ctx.scale(s, s);

  // 1) céu, sol e mar parados
  // modo história: arte de chegada da ilha (historia.js) no lugar do fundo; sem ela, a ilha do mapa no horizonte
  const arte = typeof chegadaBase === 'function' ? chegadaBase() : null, base = arte || marImagem(fase);
  // chegadas do Cap. 2: as ruínas saem do mar perto do horizonte, então ali a água fica parada (senão as colunas quebram)
  const calmo = arte && typeof ilhaCap === 'function' && ilhaCap(ilhaAtual) === 1 ? SEA_CALMO_CAP2 : 0;
  // só a parte de cima: da linha da água para baixo as faixas ondulando (passo 8) cobrem tudo, desenhar duas vezes só esquenta o celular
  const parado = (calmo || SEA_HORIZON) + 12, fk = base.naturalHeight / SEA_H;
  ctx.drawImage(base, 0, 0, base.naturalWidth, parado * fk, 0, 0, SEA_W, parado);
  if (!arte && typeof chegadaIlha === 'function') chegadaIlha(ctx, t);
  if (!arte) {   // sol, gaivotas e nuvens são do mar de sempre (a arte de chegada já tem o céu dela)

  // 2) brilho do sol pulsando (com os raios girando devagar)
  if (M.sol) {
  const [sx, sy, sr] = SEA_SOL;
  const pulse = 0.5 + 0.5 * Math.sin(t * 0.9);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const gr = ctx.createRadialGradient(sx, sy, sr * 0.8, sx, sy, sr * 3.2);
  gr.addColorStop(0, 'rgba(' + M.sol + ',' + (0.16 + 0.10 * pulse) + ')');
  gr.addColorStop(1, 'rgba(' + M.sol + ',0)');
  ctx.fillStyle = gr;
  ctx.fillRect(sx - sr * 3.2, sy - sr * 3.2, sr * 6.4, sr * 6.4);
  ctx.translate(sx, sy); ctx.rotate(t * 0.05);
  if (fase !== 'noite') for (let i = 0; i < 10; i++) {   // a lua não tem raios
    ctx.rotate(Math.PI * 2 / 10);
    const g2 = ctx.createLinearGradient(sr, 0, sr * 4.5, 0);
    g2.addColorStop(0, 'rgba(255,240,170,' + (0.08 + 0.05 * Math.sin(t * 1.3 + i)) + ')'); g2.addColorStop(1, 'rgba(255,240,170,0)');
    ctx.fillStyle = g2;
    ctx.beginPath(); ctx.moveTo(sr, -10); ctx.lineTo(sr * 4.5, -34); ctx.lineTo(sr * 4.5, 34); ctx.lineTo(sr, 10); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  }

  if (fase === 'noite') marNoite(ctx, t);

  // 3) gaivotas planando (de noite elas dormem)
  if (seaOk(seaPecas) && fase !== 'noite' && M.sol) SEA_GAIVOTAS.forEach(([fx, fy, fw, fh, x, y], i) => {
    const dy = Math.sin(t * 1.1 + i * 1.7) * 6, dx = Math.sin(t * 0.6 + i) * 8;
    const asa = 1 + Math.sin(t * 3 + i * 2) * 0.08;              // bate as asas de leve
    ctx.drawImage(seaPecas, fx, fy, fw, fh, x + dx + fw * (1 - asa) / 2, y + dy, fw * asa, fh / asa);
  });

  // 4) nuvens passando (da esquerda para a direita; somem por um lado e voltam pelo outro)
  if (M.sol) for (const c of SEA_NUVENS) {   // (na tempestade as nuvens já estão pintadas)
    if (!seaOk(c.im)) continue;
    const w = c.w, h = w * c.im.naturalHeight / c.im.naturalWidth;
    const volta = SEA_W + w;
    const x = ((c.ini * volta + t * c.vel) % volta) - w;
    ctx.drawImage(marTinge(c.im, M.nuvem), x, c.y + Math.sin(t * 0.5 + c.ini * 9) * 4, w, h);
  }

  }

  // 5) mar ondulando: faixas horizontais balançando (mais forte perto de nós)
  const onda = typeof climaOnda === 'function' ? climaOnda() : 1;   // tempestade: mar mais alto (clima.js)
  const sliceH = 8;   // (8 na arte = 4 px na tela: não se vê degrau, e são 40% menos desenhos por quadro que com 5)
  for (let y = calmo || SEA_HORIZON; y < SEA_H; y += sliceH) {
    const f = calmo ? Math.min(1, (y - calmo) / 160) : 1;          // a ondulação cresce aos poucos abaixo da parte parada
    const hh = Math.min(sliceH + 2, SEA_H - y);                   // cada faixa passa 2 px por baixo da próxima, para não abrir fresta entre elas
    const k = (y - SEA_HORIZON) / (SEA_H - SEA_HORIZON);          // 0 no horizonte, 1 embaixo
    const amp = (1 + 12 * k) * f * onda, sobra = 20 * f * Math.max(1, onda);
    const dx = Math.sin(t * 0.9 + y * 0.018) * amp + Math.sin(t * 0.5 + y * 0.007) * amp * 0.5;
    const dy = Math.sin(t * 1.1 + y * 0.011) * 2.2 * k * f * onda;
    ctx.drawImage(base, 0, y, SEA_W, hh, dx - sobra, y + dy, SEA_W + sobra * 2, y + hh >= SEA_H ? hh + 4 : hh);
  }
  // brilho do sol piscando na água
  if (!arte) {
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 14; i++) {
    const px = (i * 137 + t * 12 * (i % 2 ? 1 : -1)) % SEA_W, py = SEA_HORIZON + 20 + (i * 53) % 260;
    const a = Math.max(0, Math.sin(t * 2.2 + i * 1.9)) * 0.35;
    if (a < 0.02) continue;
    ctx.fillStyle = 'rgba(' + M.brilho + ',' + a + ')';
    ctx.beginPath(); ctx.ellipse((px + SEA_W) % SEA_W, py, 10 + (i % 3) * 6, 2.2, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();

  if (!arte && modoJogo !== 'historia' && typeof surpPinta === 'function') surpPinta(ctx, t, fase);   // baleia, golfinhos e navio fantasma (surpresas.js)

  // 6) galeão no horizonte balançando (por cima do mar, senão as ondas o cortam)
  }
  if (!arte && seaOk(seaPecas)) {
    const [fx, fy, fw, fh, x, y] = SEA_GALEAO, cx = x + fw / 2, pe = y + fh - 6;
    ctx.save(); ctx.translate(cx, pe); ctx.rotate(Math.sin(t * 0.8) * 0.03); ctx.translate(0, Math.sin(t * 1.1) * 1.2);
    ctx.drawImage(marTinge(seaPecas, M.navio), fx, fy, fw, fh, x - cx, y - pe, fw, fh);
    if (fase !== 'dia') {          // lampiões acesos no galeão
      ctx.globalCompositeOperation = 'lighter';
      for (const [lx, ly, r] of [[-26, -24, 13], [14, -20, 10]]) {
        const g = ctx.createRadialGradient(lx, ly, 0, lx, ly, r), a = 0.8 + 0.12 * Math.sin(t * 5 + lx);
        g.addColorStop(0, 'rgba(255,205,110,' + a.toFixed(3) + ')'); g.addColorStop(0.25, 'rgba(255,170,70,' + (a * 0.5).toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,140,40,0)');
        ctx.fillStyle = g; ctx.fillRect(lx - r, ly - r, r * 2, r * 2);
      }
    }
    ctx.restore();
  }

  ctx.restore();
  return true;
}
