// ======================================================
//  TREINO DE SÍMBOLOS (treino.html)
//  Escolha um símbolo em cima, desenhe várias vezes no meio.
//  A cada desenho mostra o que o jogo entendeu. Os desenhos ficam
//  salvos neste aparelho e já ajudam o reconhecimento aqui.
//  "Copiar desenhos" copia tudo para mandar e colocar no jogo de vez.
// ======================================================
const cv = document.getElementById('game'), ctx = cv.getContext('2d');
let W = 0, H = 0;
function tamanho() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr;
    cv.style.width = W + 'px'; cv.style.height = H + 'px'; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
tamanho(); addEventListener('resize', tamanho);
let goldCoinOnScreen = () => true;          // no treino o C da moeda sempre conta

const NOMES = { espiral: 'Espiral', raio: 'Raio', onda: 'Onda', gancho: 'Gancho', moeda: 'C (moeda)' };
const LISTA = SYMBOL_NAMES.concat(['moeda']);
let escolhido = LISTA[0], traco = [], desenhando = false, ultimo = null, aviso = null;
let dados = {};
try { dados = JSON.parse(localStorage.getItem('pirateTreino') || '{}') || {}; } catch (e) { dados = {}; }
function salva() { try { localStorage.setItem('pirateTreino', JSON.stringify(dados)); } catch (e) { } recCarregaGravados(); }

// desenho -> pontos de 0 a 1 (32 pontos, 3 casas) para guardar pequeno
function compacta(pts) {
    const r = recResample(pts, 32); if (!r) return null;
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const p of r) { x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y); }
    const s = Math.max(x1 - x0, y1 - y0) || 1;
    return r.map(p => [+((p.x - x0) / s).toFixed(3), +((p.y - y0) / s).toFixed(3)]);
}

// ---------- layout ----------
function botoesSimbolos() {
    const n = LISTA.length, gap = 8, w = Math.min(70, (W - 16 - gap * (n - 1)) / n);
    const x0 = (W - (w * n + gap * (n - 1))) / 2;
    return LISTA.map((nm, i) => ({ nm: nm, x: x0 + i * (w + gap), y: 14, w: w, h: w + 18 }));
}
function botoesBaixo() {
    const y = H - 64, w = (W - 40) / 3;
    return [
        { id: 'apagar', txt: 'Apagar último', x: 10, y: y, w: w, h: 50 },
        { id: 'copiar', txt: 'Copiar desenhos', x: 20 + w, y: y, w: w, h: 50 },
        { id: 'jogo', txt: 'Voltar ao jogo', x: 30 + w * 2, y: y, w: w, h: 50 }
    ];
}
const dentro = (x, y, b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;

function rr(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function txt(t, x, y, tam, cor, al) { ctx.font = 'bold ' + tam + 'px Georgia, serif'; ctx.textAlign = al || 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = cor; ctx.fillText(t, x, y); }

function desenhaModelo(nm, x, y, s) {             // desenha o caminho do símbolo dentro de um quadrado
    const P = SYMBOL_PATHS[nm]; ctx.save(); ctx.strokeStyle = '#3a2410'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); P.forEach((p, i) => { const px = x + p[0] * s, py = y + p[1] * s; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }); ctx.stroke(); ctx.restore();
}

function render() {
    ctx.fillStyle = '#20140c'; ctx.fillRect(0, 0, W, H);
    // símbolos
    for (const b of botoesSimbolos()) {
        const sel = b.nm === escolhido;
        ctx.fillStyle = sel ? '#F2C14E' : '#E8D9A8'; rr(b.x, b.y, b.w, b.h, 10); ctx.fill();
        ctx.strokeStyle = sel ? '#8a1c14' : '#2a1a10'; ctx.lineWidth = sel ? 4 : 2; rr(b.x, b.y, b.w, b.h, 10); ctx.stroke();
        desenhaModelo(b.nm, b.x + b.w * 0.18, b.y + 6, b.w * 0.64);
        txt(String((dados[b.nm] || []).length), b.x + b.w / 2, b.y + b.h - 9, 13, '#3a2410');
    }
    // área de desenho
    const top = 14 + botoesSimbolos()[0].h + 40, bot = H - 76;
    txt('Desenhe: ' + NOMES[escolhido] + '   (' + (dados[escolhido] || []).length + ' gravados)', W / 2, top - 22, 17, '#F6EBC8');
    ctx.strokeStyle = 'rgba(246,235,200,0.25)'; ctx.lineWidth = 2; ctx.setLineDash([8, 8]); rr(10, top, W - 20, bot - top, 14); ctx.stroke(); ctx.setLineDash([]);
    // último resultado
    if (ultimo) {
        ctx.save(); ctx.strokeStyle = ultimo.certo ? 'rgba(120,230,120,0.8)' : 'rgba(240,110,90,0.8)'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.beginPath(); ultimo.pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.stroke(); ctx.restore();
        txt(ultimo.msg, W / 2, top + 26, 18, ultimo.certo ? '#9BE07A' : '#F08070');
        if (ultimo.rank) txt(ultimo.rank, W / 2, top + 50, 13, 'rgba(246,235,200,0.7)');
    } else txt('Desenhe com o dedo do jeito que você joga', W / 2, (top + bot) / 2, 16, 'rgba(246,235,200,0.6)');
    if (desenhando && traco.length > 1) {
        ctx.strokeStyle = '#FFF3B8'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.beginPath(); traco.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.stroke();
    }
    // botões de baixo
    for (const b of botoesBaixo()) {
        ctx.fillStyle = '#7a4a20'; rr(b.x, b.y, b.w, b.h, 12); ctx.fill(); ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3; rr(b.x, b.y, b.w, b.h, 12); ctx.stroke();
        txt(b.txt, b.x + b.w / 2, b.y + b.h / 2, Math.min(15, b.w / 8), '#FBEFC8');
    }
    if (aviso && performance.now() - aviso.t < 2500) { ctx.fillStyle = 'rgba(0,0,0,0.75)'; rr(W / 2 - 150, H / 2 - 30, 300, 60, 12); ctx.fill(); txt(aviso.msg, W / 2, H / 2, 16, '#F2C14E'); }
    requestAnimationFrame(render);
}
render();

// ---------- toques ----------
cv.addEventListener('pointerdown', e => {
    const x = e.clientX, y = e.clientY;
    for (const b of botoesSimbolos()) if (dentro(x, y, b)) { escolhido = b.nm; ultimo = null; return; }
    for (const b of botoesBaixo()) if (dentro(x, y, b)) { botao(b.id); return; }
    desenhando = true; traco = [{ x: x, y: y }];
});
cv.addEventListener('pointermove', e => { if (desenhando) traco.push({ x: e.clientX, y: e.clientY }); });
cv.addEventListener('pointerup', () => {
    if (!desenhando) return; desenhando = false;
    if (traco.length < 8) return;
    const antes = recRank(traco), nome = recognizeSymbol(traco);     // o que o jogo entendia ANTES de gravar este
    const c = compacta(traco);
    if (!c) return;
    (dados[escolhido] = dados[escolhido] || []).push(c); salva();
    const certo = nome === escolhido;
    ultimo = {
        pts: traco.slice(), certo: certo,
        msg: certo ? 'Entendeu certo: ' + NOMES[nome] : (nome ? 'Entendeu errado: ' + NOMES[nome] : 'Não entendeu nada'),
        rank: antes ? antes.slice(0, 3).map(([n, d]) => NOMES[n] + ' ' + d.toFixed(2)).join('   ') : ''
    };
});

function botao(id) {
    if (id === 'apagar') {
        const l = dados[escolhido]; if (l && l.length) { l.pop(); salva(); ultimo = null; aviso = { msg: 'Apaguei o último', t: performance.now() }; }
    } else if (id === 'copiar') {
        const texto = 'TREINO-PIRATE-SOULS ' + JSON.stringify(dados);
        const ok = () => aviso = { msg: 'Copiado! Cole na conversa', t: performance.now() };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(texto).then(ok).catch(() => mostra(texto));
        else mostra(texto);
    } else if (id === 'jogo') location.href = 'index.html';
}
// se não der para copiar sozinho, mostra o texto para copiar na mão
function mostra(texto) {
    const t = document.createElement('textarea'); t.value = texto;
    Object.assign(t.style, { position: 'fixed', left: '5%', top: '20%', width: '90%', height: '50%', zIndex: 9, fontSize: '12px' });
    document.body.appendChild(t); t.focus(); t.select();
    aviso = { msg: 'Selecione e copie o texto', t: performance.now() };
    t.addEventListener('blur', () => t.remove());
}
