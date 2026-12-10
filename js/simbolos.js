// ======================================================
//  Símbolos do jogo: reconhecimento do desenho + arte
//  Carregue este arquivo ANTES do game.js
// ======================================================

const SYMBOL_NAMES = ['espiral', 'raio', 'onda', 'gancho'];   // coração tirado (difícil de desenhar); para voltar, inclua 'coracao' aqui

// Caminho de cada símbolo (tirado da própria arte), em coordenadas 0 a 1
const SYMBOL_PATHS = {
  moeda: [[0.821,0.117],[0.776,0.083],[0.727,0.054],[0.675,0.032],[0.621,0.015],[0.565,0.004],[0.509,0.000],[0.452,0.002],[0.396,0.011],[0.341,0.026],[0.289,0.047],[0.239,0.074],[0.192,0.106],[0.150,0.143],[0.111,0.185],[0.078,0.231],[0.051,0.281],[0.029,0.333],[0.013,0.388],[0.003,0.443],[0.000,0.500],[0.003,0.557],[0.013,0.612],[0.029,0.667],[0.051,0.719],[0.078,0.769],[0.111,0.815],[0.150,0.857],[0.192,0.894],[0.239,0.926],[0.289,0.953],[0.341,0.974],[0.396,0.989],[0.452,0.998],[0.509,1.000],[0.565,0.996],[0.621,0.985],[0.675,0.968],[0.727,0.946],[0.776,0.917],[0.821,0.883]],   // letra C (de "coin") - só da moeda do Modo Ouro (modo-ouro.js)
  coracao: [[0.004,0.326],[0.0,0.24],[0.022,0.158],[0.075,0.088],[0.149,0.046],[0.233,0.038],[0.317,0.054],[0.39,0.101],[0.457,0.16],[0.519,0.208],[0.519,0.237],[0.521,0.23],[0.534,0.19],[0.53,0.222],[0.573,0.159],[0.615,0.108],[0.665,0.059],[0.737,0.013],[0.82,0.0],[0.903,0.021],[0.967,0.083],[0.996,0.162],[1.0,0.248],[0.979,0.331],[0.944,0.408],[0.891,0.477],[0.835,0.546],[0.771,0.61],[0.706,0.675],[0.64,0.736],[0.573,0.795],[0.49,0.799],[0.417,0.756],[0.346,0.706],[0.275,0.656],[0.206,0.603],[0.139,0.545],[0.077,0.479],[0.029,0.407],[0.004,0.326]],
  espiral: [[0.593,0.389],[0.514,0.389],[0.448,0.439],[0.426,0.516],[0.44,0.596],[0.479,0.666],[0.548,0.708],[0.626,0.728],[0.709,0.725],[0.787,0.706],[0.859,0.67],[0.921,0.613],[0.965,0.545],[0.992,0.47],[1.0,0.388],[0.99,0.306],[0.964,0.23],[0.92,0.162],[0.86,0.104],[0.793,0.057],[0.72,0.025],[0.642,0.007],[0.558,0.0],[0.477,0.007],[0.398,0.025],[0.323,0.052],[0.254,0.093],[0.188,0.142],[0.126,0.2],[0.078,0.266],[0.04,0.337],[0.013,0.412],[0.0,0.492],[0.004,0.577],[0.018,0.657],[0.05,0.73],[0.095,0.798],[0.152,0.86],[0.218,0.909],[0.287,0.95]],
  raio: [[0.465,0.0],[0.425,0.024],[0.386,0.05],[0.347,0.077],[0.31,0.106],[0.271,0.133],[0.233,0.162],[0.195,0.192],[0.158,0.221],[0.12,0.25],[0.083,0.283],[0.047,0.315],[0.029,0.358],[0.016,0.402],[0.0,0.445],[0.024,0.477],[0.067,0.486],[0.115,0.481],[0.163,0.477],[0.213,0.477],[0.26,0.469],[0.308,0.465],[0.358,0.465],[0.406,0.461],[0.454,0.457],[0.501,0.465],[0.514,0.502],[0.502,0.547],[0.49,0.592],[0.473,0.635],[0.446,0.673],[0.416,0.711],[0.384,0.748],[0.352,0.784],[0.319,0.821],[0.287,0.857],[0.255,0.894],[0.222,0.93],[0.19,0.966],[0.156,1.0]],
  onda: [[0.0,0.312],[0.02,0.284],[0.04,0.257],[0.062,0.23],[0.082,0.202],[0.105,0.176],[0.13,0.15],[0.156,0.125],[0.181,0.1],[0.208,0.077],[0.234,0.054],[0.262,0.035],[0.293,0.023],[0.324,0.011],[0.358,0.005],[0.391,0.0],[0.424,0.007],[0.457,0.015],[0.487,0.029],[0.513,0.052],[0.539,0.077],[0.559,0.105],[0.578,0.133],[0.596,0.162],[0.613,0.19],[0.635,0.217],[0.658,0.244],[0.685,0.266],[0.715,0.281],[0.746,0.292],[0.78,0.296],[0.814,0.292],[0.847,0.285],[0.878,0.273],[0.906,0.254],[0.931,0.228],[0.953,0.201],[0.969,0.172],[0.986,0.143],[1.0,0.113]],
  gancho: [[0.774,0.0],[0.797,0.045],[0.807,0.097],[0.811,0.15],[0.816,0.203],[0.825,0.254],[0.835,0.306],[0.84,0.359],[0.844,0.412],[0.84,0.465],[0.835,0.519],[0.825,0.57],[0.814,0.62],[0.795,0.667],[0.776,0.715],[0.75,0.759],[0.722,0.803],[0.689,0.844],[0.65,0.883],[0.609,0.919],[0.565,0.945],[0.519,0.967],[0.47,0.981],[0.419,0.992],[0.367,1.0],[0.314,0.995],[0.263,0.986],[0.213,0.972],[0.166,0.953],[0.121,0.928],[0.082,0.889],[0.047,0.848],[0.024,0.803],[0.009,0.754],[0.0,0.702],[0.0,0.647],[0.009,0.596],[0.027,0.548],[0.06,0.506],[0.108,0.5]],
};

// ---------- Artes dos símbolos (a plaquinha de pergaminho) ----------
const symbolImgs = {};
for (const n of SYMBOL_NAMES) {
  symbolImgs[n] = new Image();
  symbolImgs[n].src = 'assets/images/simbolos/simbolo-' + n + '.png';
}

// Desenha a plaquinha do símbolo centrada em (x, y), com 'size' de largura
function drawSymbolTile(name, x, y, size) {
  const im = symbolImgs[name];
  if (im && im.complete && im.naturalWidth) {
    const h = size * (im.naturalHeight / im.naturalWidth);
    ctx.drawImage(im, x - size / 2, y - h / 2, size, h);
  } else {
    // plano B enquanto a imagem não carrega
    ctx.fillStyle = '#F2DDB0';
    ctx.strokeStyle = '#3b2a1a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.rect(x - size / 2, y - size / 2, size, size);
    ctx.fill();
    ctx.stroke();
  }
}

// ---------- Reconhecimento ----------
// Método "$P": compara a nuvem de pontos do seu traço com a de cada
// símbolo. Não importa onde você começa, a direção, nem o tamanho.
const REC_N = 32;            // pontos por traço
const REC_MAX_DIST = 1.8;    // quanto maior, mais tolerante com desenho torto (1.2 a 2.2)
const REC_MIN_RATIO = 1.12;  // o mais parecido precisa ser 12% melhor que o 2º (menor = mais fácil, mas confunde mais)
const REC_TILTS = [-30, -15, 15, 30];   // também aceita o símbolo meio inclinado (graus)

function recResample(pts, n) {
  const P = pts.map(p => ({ x: p.x, y: p.y }));
  let total = 0;
  for (let i = 1; i < P.length; i++) total += Math.hypot(P[i].x - P[i - 1].x, P[i].y - P[i - 1].y);
  if (total === 0) return null;
  const step = total / (n - 1);
  const out = [{ x: P[0].x, y: P[0].y }];
  let acc = 0;
  for (let i = 1; i < P.length; i++) {
    let a = P[i - 1];
    const b = P[i];
    let d = Math.hypot(b.x - a.x, b.y - a.y);
    while (d > 0 && acc + d >= step) {
      const t = (step - acc) / d;
      const q = { x: a.x + t * (b.x - a.x), y: a.y + t * (b.y - a.y) };
      out.push(q);
      a = q;
      d = Math.hypot(b.x - a.x, b.y - a.y);
      acc = 0;
    }
    acc += d;
  }
  while (out.length < n) out.push({ x: P[P.length - 1].x, y: P[P.length - 1].y });
  return out.slice(0, n);
}

// tamanho único (maior lado = 1) e centro na origem
function recNormalize(pts) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const p of pts) {
    minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x);
    minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y);
  }
  const s = Math.max(maxX - minX, maxY - minY) || 1;
  let cx = 0, cy = 0;
  const q = pts.map(p => ({ x: (p.x - minX) / s, y: (p.y - minY) / s }));
  for (const p of q) { cx += p.x; cy += p.y; }
  cx /= q.length; cy /= q.length;
  return q.map(p => ({ x: p.x - cx, y: p.y - cy }));
}

function recCloudDistance(a, b, start) {
  const n = a.length;
  const matched = new Array(n).fill(false);
  let sum = 0, i = start;
  do {
    let idx = -1, min = Infinity;
    for (let j = 0; j < n; j++) {
      if (!matched[j]) {
        const d = Math.hypot(a[i].x - b[j].x, a[i].y - b[j].y);
        if (d < min) { min = d; idx = j; }
      }
    }
    matched[idx] = true;
    const weight = 1 - ((i - start + n) % n) / n;
    sum += weight * min;
    i = (i + 1) % n;
  } while (i !== start);
  return sum;
}

function recDistance(a, b) {
  const n = a.length;
  const step = Math.floor(Math.pow(n, 0.5));
  let min = Infinity;
  for (let i = 0; i < n; i += step) {
    min = Math.min(min, recCloudDistance(a, b, i), recCloudDistance(b, a, i));
  }
  return min;
}

// modelos: o desenho normal e o espelhado (quem desenha ao contrário também acerta)
const SYMBOL_EXTRAS = ['moeda'];   // reconhecidos, mas não aparecem nos barris
const REC_TEMPLATES = [];
for (const name of SYMBOL_NAMES.concat(SYMBOL_EXTRAS)) {
  const base = SYMBOL_PATHS[name].map(p => ({ x: p[0], y: p[1] }));
  const variants = [base];
  if (name !== 'coracao' && name !== 'moeda') variants.push(base.map(p => ({ x: 1 - p.x, y: p.y })));
  for (const v of variants) {
    const r = recResample(v, REC_N);
    const norm = recNormalize(r);
    REC_TEMPLATES.push({ name: name, pts: norm });
    // versões inclinadas: desenho torto ainda conta
    for (const deg of REC_TILTS) {
      const c = Math.cos(deg * Math.PI / 180), sn = Math.sin(deg * Math.PI / 180);
      const tilted = norm.map(p => ({ x: p.x * c - p.y * sn, y: p.x * sn + p.y * c }));
      REC_TEMPLATES.push({ name: name, pts: recNormalize(tilted) });
    }
  }
}

// ---------- desenhos gravados no Treino (treino.html) ----------
// REC_GRAVADOS: desenhos do jogador que já foram colocados no código (valem para todo mundo).
// Além deles, os desenhos gravados neste aparelho (localStorage 'pirateTreino') também entram.
const REC_GRAVADOS = (typeof SIMBOLOS_TREINO !== 'undefined') ? SIMBOLOS_TREINO : {};   // (js/simbolos-treino.js)
function recAdicionaModelo(name, pts01) {
  const r = recResample(pts01.map(p => ({ x: p[0], y: p[1] })), REC_N);
  if (r) REC_TEMPLATES.push({ name: name, pts: recNormalize(r), gravado: true });
}
function recCarregaGravados() {
  for (let i = REC_TEMPLATES.length - 1; i >= 0; i--) if (REC_TEMPLATES[i].gravado) REC_TEMPLATES.splice(i, 1);
  for (const n in REC_GRAVADOS) for (const d of REC_GRAVADOS[n]) recAdicionaModelo(n, d);
  let local = {};
  try { local = JSON.parse(localStorage.getItem('pirateTreino') || '{}') || {}; } catch (e) { }
  for (const n in local) if (SYMBOL_PATHS[n]) for (const d of local[n]) recAdicionaModelo(n, d);
}
recCarregaGravados();

// lista de (símbolo, distância) do mais parecido ao menos parecido
function recRank(pts) {
  if (pts.length < 8) return null;
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const p of pts) {
    minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x);
    minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y);
  }
  if (Math.max(maxX - minX, maxY - minY) < 40) return null;

  const r = recResample(pts, REC_N);
  if (!r) return null;
  const c = recNormalize(r);

  const best = {};
  for (const t of REC_TEMPLATES) {
    if (t.name === 'moeda' && !(typeof goldCoinOnScreen === 'function' && goldCoinOnScreen())) continue;
    const d = recDistance(c, t.pts);
    if (best[t.name] === undefined || d < best[t.name]) best[t.name] = d;
  }
  return Object.entries(best).sort((a, b) => a[1] - b[1]);
}

// devolve o nome do símbolo desenhado, ou null se não parecer nenhum
function recognizeSymbol(pts) {
  const ranking = recRank(pts);
  if (!ranking) return null;

  // linha reta (ou quase) não é nenhum símbolo
  const a0 = pts[0], a1 = pts[pts.length - 1];
  const chord = Math.hypot(a1.x - a0.x, a1.y - a0.y);
  if (chord > 20) {
    let maxDev = 0;
    for (const p of pts) {
      const dev = Math.abs((a1.x - a0.x) * (a0.y - p.y) - (a0.x - p.x) * (a1.y - a0.y)) / chord;
      if (dev > maxDev) maxDev = dev;
    }
    if (maxDev / chord < 0.1) return null;
  }

  const [name, d1] = ranking[0];
  const d2 = ranking[1][1];
  if (d1 > REC_MAX_DIST) return null;
  if (d2 / d1 < REC_MIN_RATIO) return null;
  return name;
}
