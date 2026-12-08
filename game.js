const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
let W = 0, H = 0;

function resize() {
    const dpr = window.devicePixelRatio || 1;
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener('resize', resize);
resize();

// ---------- Salvamento no aparelho ----------
function load(key) {
    try { return Number(localStorage.getItem(key)) || 0; } catch (e) { return 0; }
}
function save(key, v) {
    try { localStorage.setItem(key, v); } catch (e) { }
}

// ---------- Reconhecimento dos símbolos ----------
function countReversals(vals, minMove) {
    let reversals = 0, dir = 0, ref = vals[0];
    for (const v of vals) {
        if (dir === 0) {
            if (Math.abs(v - ref) >= minMove) { dir = v > ref ? 1 : -1; ref = v; }
        } else if (dir === 1) {
            if (v > ref) ref = v;
            else if (ref - v >= minMove) { dir = -1; reversals++; ref = v; }
        } else {
            if (v < ref) ref = v;
            else if (v - ref >= minMove) { dir = 1; reversals++; ref = v; }
        }
    }
    return reversals;
}

// Soma quanto o traço girou (uma volta completa é cerca de 6.28)
function totalTurn(pts) {
    const s = [pts[0]];
    let last = pts[0];
    for (const p of pts) {
        if (Math.hypot(p.x - last.x, p.y - last.y) >= 12) { s.push(p); last = p; }
    }
    let total = 0;
    for (let i = 2; i < s.length; i++) {
        const a1 = Math.atan2(s[i - 1].y - s[i - 2].y, s[i - 1].x - s[i - 2].x);
        const a2 = Math.atan2(s[i].y - s[i - 1].y, s[i].x - s[i - 1].x);
        let d = a2 - a1;
        while (d > Math.PI) d -= 2 * Math.PI;
        while (d < -Math.PI) d += 2 * Math.PI;
        total += d;
    }
    return total;
}

function recognize(pts) {
    if (pts.length < 8) return null;
    const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
    const minX = Math.min(...xs), maxX = Math.max(...xs);
    const minY = Math.min(...ys), maxY = Math.max(...ys);
    const w = maxX - minX, h = maxY - minY;
    const size = Math.max(w, h);
    if (size < 40) return null;

    let len = 0;
    for (let i = 1; i < pts.length; i++) {
        len += Math.hypot(xs[i] - xs[i - 1], ys[i] - ys[i - 1]);
    }
    const start = pts[0], end = pts[pts.length - 1];
    const gap = Math.hypot(end.x - start.x, end.y - start.y);
    const move = size * 0.2;

    const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    const radii = pts.map(p => Math.hypot(p.x - cx, p.y - cy));
    const avg = radii.reduce((a, b) => a + b, 0) / radii.length;
    const dev = Math.sqrt(radii.reduce((a, r) => a + (r - avg) ** 2, 0) / radii.length) / avg;
    const ratio = h === 0 ? 99 : w / h;

    if (Math.abs(totalTurn(pts)) > 4.7 && ratio > 0.5 && ratio < 2 && dev < 0.3) {
        return 'circulo';
    }

    if (countReversals(xs, move) >= 2) return 'zigzag';

    if (countReversals(ys, move) === 1 && countReversals(xs, move) === 0 &&
        w > size * 0.5 && start.y - minY > h * 0.5 && end.y - minY > h * 0.5) {
        return 'pico';
    }

    if (len < gap * 1.25 && h > w * 2.5) return 'traco';

    return null;
}

// ---------- Desenho de formas ----------
function drawGlyph(name, x, y, r) {
    ctx.beginPath();
    if (name === 'traco') {
        ctx.moveTo(x, y - r); ctx.lineTo(x, y + r);
    } else if (name === 'circulo') {
        ctx.arc(x, y, r * 0.8, 0, Math.PI * 2);
    } else if (name === 'pico') {
        ctx.moveTo(x - r, y + r * 0.7); ctx.lineTo(x, y - r * 0.8); ctx.lineTo(x + r, y + r * 0.7);
    } else if (name === 'zigzag') {
        ctx.moveTo(x - r * 0.8, y - r * 0.8); ctx.lineTo(x + r * 0.8, y - r * 0.8);
        ctx.lineTo(x - r * 0.8, y + r * 0.8); ctx.lineTo(x + r * 0.8, y + r * 0.8);
    }
    ctx.stroke();
}

function rrect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
}

const coinImg = new Image();
coinImg.src = 'assets/images/moeda.png';

function drawCoin(x, y, r) {
    if (coinImg.complete && coinImg.naturalWidth) {
        const h = r * 2.2;
        const w = h * (coinImg.naturalWidth / coinImg.naturalHeight);
        ctx.drawImage(coinImg, x - w / 2, y - h / 2, w, h);
        return;
    }
    ctx.fillStyle = '#E0B341';
    ctx.strokeStyle = '#3b2a1a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, r * 0.55, 0, Math.PI * 2);
    ctx.stroke();
}

// ---------- Estado do jogo ----------
const SYMBOLS = ['traco', 'circulo', 'pico', 'zigzag'];
const DECK_H = 110;
const COIN_TIME = 0.9;   // tempo da moeda até o baú
const SHIP_H = DECK_H + 20;   // altura da imagem do navio
const CAP_H = 150;       // altura do capitão
const CHEST_H = 100;     // altura do baú

let state = 'menu';
let enemies = [], pops = [], ghosts = [], floaters = [], debris = [];
let coins = [], shownGold = 0, coinBump = 0;
let gold = 0, lives = 3, spawnIn = 1, over = false;
let shake = 0, jump = 0, clock = 0;
let best = load('pirateBest');
let wallet = load('pirateGold');
let current = [];
let drawing = false;

function restart() {
    enemies = []; pops = []; ghosts = []; floaters = []; debris = [];
    gold = 0; lives = 3; spawnIn = 1; over = false;
    shake = 0; jump = 0;
    coins = []; shownGold = 0; coinBump = 0;
}
restart();

function button() {
    return { x: W / 2 - 110, y: H * 0.62, w: 220, h: 64 };
}

function hit(sym) {
    const targets = enemies.filter(e => e.sym === sym);
    if (targets.length === 0) return;
    enemies = enemies.filter(e => e.sym !== sym);
    for (const t of targets) {
        pops.push({ x: t.x, y: t.y, t: 0 });
        floaters.push({ x: t.x, y: t.y - 30, t: 0, text: '+1' });
        coins.push({ sx: t.x, sy: t.y, t: -Math.random() * 0.12 });

        // pedaços do barril voando
        if (barrelImg.complete && barrelImg.naturalWidth) {
            // o barril racha em tábuas, cada uma partida num ponto diferente
            const bh = 84;
            const bw = bh * (barrelImg.naturalWidth / barrelImg.naturalHeight);

            const addPiece = (poly, up) => {
                let cx = 0, cy = 0;
                for (const q of poly) { cx += q.x; cy += q.y; }
                cx /= poly.length; cy /= poly.length;
                debris.push({
                    x: t.x + cx, y: t.y + cy,
                    vx: (cx / (bw / 2)) * (60 + Math.random() * 120) + (Math.random() - 0.5) * 50,
                    vy: up ? -(120 + Math.random() * 160) : -(10 + Math.random() * 90),
                    rot: 0,
                    vr: (Math.random() - 0.5) * 8,
                    pts: poly.map(q => ({ x: q.x - cx, y: q.y - cy })),
                    cx: cx, cy: cy, bw: bw, bh: bh,
                    life: 1.0,
                    t: 0
                });
            };

            // tábuas verticais de larguras sorteadas
            const n = 4 + Math.floor(Math.random() * 2);
            const ws = []; let sum = 0;
            for (let i = 0; i < n; i++) { const w = 0.6 + Math.random() * 0.8; ws.push(w); sum += w; }
            let x0 = -bw / 2;
            for (let i = 0; i < n; i++) {
                const x1 = x0 + (ws[i] / sum) * bw;
                const cut = -bh / 2 + bh * (0.3 + Math.random() * 0.4);

                // linha de quebra em zigue-zague (farpada)
                const steps = 3, jag = [];
                for (let k = 0; k <= steps; k++) {
                    const edge = (k === 0 || k === steps);
                    jag.push({
                        x: x0 + (x1 - x0) * k / steps,
                        y: cut + (Math.random() - 0.5) * (edge ? 14 : bh * 0.22)
                    });
                }
                addPiece([{ x: x0, y: -bh / 2 }, { x: x1, y: -bh / 2 }, ...jag.slice().reverse()], true);
                addPiece([...jag, { x: x1, y: bh / 2 }, { x: x0, y: bh / 2 }], false);
                x0 = x1;
            }

            // farpas pequenas
            for (let i = 0; i < 7; i++) {
                const ang = Math.random() * Math.PI * 2;
                const vel = 100 + Math.random() * 200;
                debris.push({
                    x: t.x + (Math.random() - 0.5) * bw * 0.6,
                    y: t.y + (Math.random() - 0.5) * bh * 0.6,
                    vx: Math.cos(ang) * vel,
                    vy: Math.sin(ang) * vel - 150,
                    rot: Math.random() * 6.28,
                    vr: (Math.random() - 0.5) * 16,
                    dw: 10 + Math.random() * 8,
                    dh: 2 + Math.random() * 2,
                    life: 0.7,
                    t: 0
                });
            }
        } else {
            // sem imagem: pedacinhos de madeira simples
            for (let i = 0; i < 8; i++) {
                const ang = Math.random() * Math.PI * 2;
                const vel = 120 + Math.random() * 180;
                debris.push({
                    x: t.x, y: t.y,
                    vx: Math.cos(ang) * vel,
                    vy: Math.sin(ang) * vel - 120,
                    rot: Math.random() * 6.28,
                    vr: (Math.random() - 0.5) * 12,
                    dw: 8 + Math.random() * 10,
                    dh: 4 + Math.random() * 4,
                    t: 0
                });
            }
        }
    }
    gold += targets.length;
    wallet += targets.length;
    save('pirateGold', wallet);
    jump = 0.25;
}

// ---------- Controles (toque e mouse) ----------
canvas.addEventListener('pointerdown', e => {
    if (state !== 'play') {
        menuTap(e.clientX, e.clientY);
        return;
    }
    if (over) { state = 'menu'; return; }
    drawing = true;
    current = [{ x: e.clientX, y: e.clientY }];
    canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove', e => {
    if (drawing) current.push({ x: e.clientX, y: e.clientY });
});
function endStroke() {
    if (!drawing) return;
    drawing = false;
    const sym = recognize(current);
    if (sym) hit(sym);
    ghosts.push({ pts: current, a: 1 });
    current = [];
}
canvas.addEventListener('pointerup', endStroke);
canvas.addEventListener('pointercancel', endStroke);

// ---------- Atualização ----------
function update(dt) {
    clock += dt;
    if (state !== 'play') return;

    pops.forEach(p => p.t += dt);
    pops = pops.filter(p => p.t < 0.4);
    floaters.forEach(f => f.t += dt);
    floaters = floaters.filter(f => f.t < 0.8);
    ghosts.forEach(g => g.a -= dt * 3);
    ghosts = ghosts.filter(g => g.a > 0);
    debris.forEach(d => {
        d.t += dt;
        d.vy += 900 * dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.rot += d.vr * dt;
    });
    debris = debris.filter(d => d.t < (d.life || 0.9));
    shake = Math.max(0, shake - dt);
    jump = Math.max(0, jump - dt);

    // moedas voando até o contador
    coins.forEach(c => c.t += dt);
    coins = coins.filter(c => {
        if (c.t >= COIN_TIME) {
            if (shownGold < gold) shownGold++;
            coinBump = 0.12;
            return false;
        }
        return true;
    });
    coinBump = Math.max(0, coinBump - dt);

    if (over) return;

    spawnIn -= dt;
    if (spawnIn <= 0) {
        enemies.push({
            x: 40 + Math.random() * (W - 80),
            y: -40,
            sym: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
            seed: Math.random() * 6.28
        });
        spawnIn = Math.max(0.7, 1.8 - gold * 0.03);
    }

    const speed = H * 0.1 + gold * 2;
    const ground = H - DECK_H - 30;
    enemies.forEach(e => e.y += speed * dt);
    enemies = enemies.filter(e => {
        if (e.y > ground) { lives--; shake = 0.35; return false; }
        return true;
    });

    if (lives <= 0) {
        over = true;
        shownGold = gold;
        if (gold > best) {
            best = gold;
            save('pirateBest', best);
        }
    }
}

// ---------- Desenho ----------
function drawStroke(pts, color, alpha) {
    if (pts.length < 2) return;
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (const p of pts) ctx.lineTo(p.x, p.y);
    ctx.stroke();
    ctx.globalAlpha = 1;
}

function drawWaves(baseY, gap) {
    const cores = ['#8FC3C6', '#3E7C84', '#2c5d64'];
    for (let k = 0; k < 3; k++) {
        ctx.fillStyle = cores[k];
        ctx.beginPath();
        ctx.moveTo(0, H);
        for (let x = 0; x <= W; x += 10) {
            ctx.lineTo(x, baseY + k * gap + Math.sin(x / 40 + clock * (1.5 + k * 0.4) + k) * 8);
        }
        ctx.lineTo(W, H);
        ctx.closePath();
        ctx.fill();
    }
}

const bgImg = new Image();
bgImg.src = 'assets/images/fundo.jpg';

// Imagem do barril (troque o nome se o seu arquivo for diferente)
const barrelImg = new Image();
barrelImg.src = 'assets/images/barril.png';

// Imagens do navio, do capitão e do baú (ajuste os nomes se precisar)
const shipImg = new Image();
shipImg.src = 'assets/images/navio.png';
const capImg = new Image();
capImg.src = 'assets/images/capitao.png';
const chestImg = new Image();
chestImg.src = encodeURI('assets/images/bau do tesouro.png');

const ok = img => img.complete && img.naturalWidth > 0;

function drawBackground() {
    if (bgImg.complete && bgImg.naturalWidth) {
        // fundo parado, preenchendo a tela toda
        const s = Math.max(W / bgImg.naturalWidth, H / bgImg.naturalHeight);
        const iw = bgImg.naturalWidth * s, ih = bgImg.naturalHeight * s;
        ctx.drawImage(bgImg, (W - iw) / 2, (H - ih) / 2, iw, ih);
        return;
    }
    ctx.fillStyle = '#EAD9B0';
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = '#F6EBC8';
    ctx.strokeStyle = '#3b2a1a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(W * 0.8, H * 0.12, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    for (let i = 0; i < 3; i++) {
        const cx = ((clock * (8 + i * 4) + i * 170) % (W + 240)) - 120;
        const cy = H * (0.2 + i * 0.1);
        ctx.beginPath();
        ctx.ellipse(cx, cy, 60, 16, 0, 0, Math.PI * 2);
        ctx.ellipse(cx + 28, cy - 10, 36, 14, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    drawWaves(H * 0.5, 60);
}

// Barril desenhado por código (usado só se a imagem não carregar)
function drawBarrelShape(w, h) {
    ctx.fillStyle = '#9a6a3a';
    ctx.strokeStyle = '#3b2a1a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-w * 0.42, -h / 2);
    ctx.quadraticCurveTo(-w * 0.62, 0, -w * 0.42, h / 2);
    ctx.lineTo(w * 0.42, h / 2);
    ctx.quadraticCurveTo(w * 0.62, 0, w * 0.42, -h / 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    for (const yy of [-h * 0.28, h * 0.28]) {
        const hw = w * (0.42 + 0.1 * (1 - (2 * yy / h) ** 2));
        ctx.lineCap = 'butt';
        ctx.strokeStyle = '#3b2a1a';
        ctx.lineWidth = 10;
        ctx.beginPath(); ctx.moveTo(-hw, yy); ctx.lineTo(hw, yy); ctx.stroke();
        ctx.strokeStyle = '#6a6a78';
        ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(-hw, yy); ctx.lineTo(hw, yy); ctx.stroke();
        ctx.lineCap = 'round';
    }
}

function drawBarrel(x, y, sym, seed) {
    const w = 62, h = 72;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.sin(clock * 3 + seed) * 0.08);

    if (barrelImg.complete && barrelImg.naturalWidth) {
        // mantém a proporção da imagem, com a altura do barril
        const bh = 84;
        const bw = bh * (barrelImg.naturalWidth / barrelImg.naturalHeight);
        ctx.drawImage(barrelImg, -bw / 2, -bh / 2, bw, bh);
    } else {
        drawBarrelShape(w, h);
    }

    // plaquinha com o símbolo por cima do barril
    ctx.fillStyle = '#F2DDB0';
    ctx.strokeStyle = '#3b2a1a';
    ctx.lineWidth = 3;
    rrect(-18, -16, 36, 32, 6);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#C0392B';
    ctx.lineWidth = 4;
    drawGlyph(sym, 0, 0, 11);
    ctx.restore();
}

// Capitão desenhado por código (plano B)
function drawCaptainShape(top, jy) {
    ctx.save();
    ctx.translate(W / 2, top + 8 - jy);
    ctx.strokeStyle = '#120a06';
    ctx.lineWidth = 4;
    ctx.fillStyle = '#2E5A88';
    ctx.beginPath(); ctx.ellipse(0, -18, 18, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#F2C9A0';
    ctx.beginPath(); ctx.arc(0, -54, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#2B2B3A';
    ctx.beginPath();
    ctx.moveTo(-24, -56); ctx.lineTo(-12, -74); ctx.lineTo(0, -78);
    ctx.lineTo(12, -74); ctx.lineTo(24, -56); ctx.lineTo(0, -62);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#120a06';
    ctx.beginPath(); ctx.arc(7, -52, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.arc(-26, -30 - jy * 0.5, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(26, -30 - jy * 0.5, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

}

// Convés desenhado por código (plano B)
function drawDeckShape(top) {
    ctx.fillStyle = '#6b3e1e';
    ctx.strokeStyle = '#120a06';
    ctx.lineWidth = 4;
    ctx.fillRect(-20, top + 14, W + 40, DECK_H + 20);
    ctx.beginPath(); ctx.moveTo(-20, top + 14); ctx.lineTo(W + 20, top + 14); ctx.stroke();

    ctx.strokeStyle = '#4a2a12';
    ctx.lineWidth = 3;
    for (const yy of [top + 44, top + 74]) {
        ctx.beginPath(); ctx.moveTo(-20, yy); ctx.lineTo(W + 20, yy); ctx.stroke();
    }
    ctx.fillStyle = '#EAD9B0';
    ctx.strokeStyle = '#120a06';
    for (let x = 45; x < W; x += 90) {
        ctx.beginPath(); ctx.arc(x, top + 60, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    ctx.fillStyle = '#8a5a2e';
    ctx.lineWidth = 4;
    ctx.fillRect(-20, top, W + 40, 14);
    ctx.strokeRect(-20, top, W + 40, 14);
    for (let x = 20; x < W; x += 60) {
        ctx.fillRect(x, top - 14, 8, 14);
        ctx.strokeRect(x, top - 14, 8, 14);
    }
}

// medidas do navio: altura da imagem e linha do chão do convés (onde os pés pisam)
function shipMetrics() {
    if (ok(shipImg)) {
        const natural = (W + 16) * (shipImg.naturalHeight / shipImg.naturalWidth);
        const h = Math.min(Math.max(natural, SHIP_H * 0.9), SHIP_H * 1.3);
        return { h: h, deckY: H - h + h * 0.42 };
    }
    return { h: SHIP_H, deckY: H - DECK_H + 24 };
}

function chestPos() {
    const w = ok(chestImg)
        ? CHEST_H * (chestImg.naturalWidth / chestImg.naturalHeight)
        : 56;
    return { x: W - w / 2 - 10, base: shipMetrics().deckY + 6 };
}

// ponto onde as moedas caem (boca do baú)
function chestTarget() {
    const cp = chestPos();
    return { x: cp.x, y: cp.base - CHEST_H * 0.7 };
}

function drawChest() {
    const cp = chestPos();
    const k = 1 + coinBump * 1.2;
    ctx.save();
    ctx.translate(cp.x, cp.base);
    ctx.scale(k, k);
    if (ok(chestImg)) {
        const w = CHEST_H * (chestImg.naturalWidth / chestImg.naturalHeight);
        ctx.drawImage(chestImg, -w / 2, -CHEST_H, w, CHEST_H);
    } else {
        ctx.fillStyle = '#9a6a3a';
        ctx.strokeStyle = '#3b2a1a';
        ctx.lineWidth = 4;
        rrect(-28, -40, 56, 40, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#6a6a78';
        ctx.fillRect(-28, -26, 56, 6);
        ctx.fillStyle = '#E0B341';
        ctx.fillRect(-4, -28, 8, 10);
    }
    ctx.restore();
}

function drawShip() {
    const top = H - DECK_H;
    const sx = shake > 0 ? Math.sin(clock * 70) * (shake / 0.35) * 7 : 0;
    ctx.save();
    ctx.translate(sx, 0);

    const jy = jump > 0 ? Math.sin((jump / 0.25) * Math.PI) * 14 : 0;
    const m = shipMetrics();

    // 1) navio (fundo)
    if (ok(shipImg)) {
        ctx.drawImage(shipImg, -8, H - m.h, W + 16, m.h);
    } else {
        drawDeckShape(top);
    }

    // 2) baú (na frente da borda, em cima do convés)
    drawChest();

    // 3) capitão (na frente de tudo, com os pés no convés)
    if (ok(capImg)) {
        const w = CAP_H * (capImg.naturalWidth / capImg.naturalHeight);
        ctx.drawImage(capImg, W / 2 - w / 2, m.deckY - CAP_H - jy, w, CAP_H);
    } else {
        drawCaptainShape(top, jy);
    }

    ctx.restore();
}

// ---------- Menu ----------
const logoImg = new Image();
logoImg.src = 'assets/images/logo.png';
const buttonImg = new Image();
buttonImg.src = 'assets/images/botao.png';
const scrollImg = new Image();
scrollImg.src = 'assets/images/pergaminho.png';
const icons = {};
for (const n of ['loja', 'config', 'som', 'mudo', 'fechar']) {
    icons[n] = new Image();
    icons[n].src = 'assets/images/icone-' + n + '.png';
}

let soundOn = !load('pirateMute');

function drawIcon(name, cx, cy, size) {
    const im = icons[name];
    if (!ok(im)) return;
    ctx.drawImage(im, cx - size / 2, cy - size / 2, size, size);
}

function inRect(x, y, r) {
    return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

function outlined(text, x, y) {
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#3b2a1a';
    ctx.strokeText(text, x, y);
    ctx.fillStyle = '#F6EBC8';
    ctx.fillText(text, x, y);
}

// posição da logo e dos 3 botões (diminui tudo se a tela for baixa)
function menuLayout() {
    const arBtn = ok(buttonImg) ? buttonImg.naturalHeight / buttonImg.naturalWidth : 0.3;
    let result;
    for (const k of [1, 0.88, 0.76, 0.64]) {
        const lw = Math.min(W * 0.9, 480) * k;
        const lh = ok(logoImg) ? lw * logoImg.naturalHeight / logoImg.naturalWidth : 80 * k;
        const ly = Math.max(H * 0.04, 16);
        const bw = Math.min(W * 0.7, 300) * k;
        const pw = Math.min(bw * 1.12, W * 0.9), ph = pw * arBtn;
        const sw = bw, sh = sw * arBtn;
        const gap = 10 * k + 4;
        let y = ly + lh + H * 0.03;
        const play = { x: (W - pw) / 2, y: y, w: pw, h: ph };
        y += ph + gap;
        const shop = { x: (W - sw) / 2, y: y, w: sw, h: sh };
        y += sh + gap;
        const settings = { x: (W - sw) / 2, y: y, w: sw, h: sh };
        const logo = { x: (W - lw) / 2, y: ly, w: lw, h: lh };
        result = { logo, play, shop, settings };
        if (settings.y + settings.h <= H - 90) break;
    }
    return result;
}

function panelRect() {
    const ar = ok(scrollImg) ? scrollImg.naturalHeight / scrollImg.naturalWidth : 1.5;
    let w = Math.min(W * 0.9, 440);
    let h = w * ar;
    if (h > H * 0.86) { h = H * 0.86; w = h / ar; }
    return { x: (W - w) / 2, y: (H - h) / 2, w: w, h: h };
}

function drawMenuButton(r, label, icon, big) {
    ctx.save();
    ctx.translate(r.x + r.w / 2, r.y + r.h / 2);
    if (big) {
        const pulse = 1 + Math.sin(clock * 4) * 0.03;
        ctx.scale(pulse, pulse);
    }
    if (ok(buttonImg)) {
        ctx.drawImage(buttonImg, -r.w / 2, -r.h / 2, r.w, r.h);
    } else {
        ctx.fillStyle = big ? '#C0392B' : '#9a6a3a';
        ctx.strokeStyle = '#3b2a1a';
        ctx.lineWidth = 5;
        rrect(-r.w / 2, -r.h / 2, r.w, r.h, 14);
        ctx.fill();
        ctx.stroke();
    }

    let fs = r.h * (big ? 0.34 : 0.3);
    const maxW = r.w * (icon ? 0.46 : 0.66);
    ctx.font = 'bold ' + fs + 'px Georgia, serif';
    const tw = ctx.measureText(label).width;
    if (tw > maxW) {
        fs *= maxW / tw;
        ctx.font = 'bold ' + fs + 'px Georgia, serif';
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (icon) {
        drawIcon(icon, -r.w * 0.29, 0, r.h * 0.55);
        outlined(label, r.w * 0.08, 2);
    } else {
        outlined(label, 0, 2);
    }
    ctx.restore();
}

function drawMenuStats() {
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.font = 'bold 18px sans-serif';
    if (best > 0) outlined('Recorde: ' + best + ' de ouro', W / 2, H - 64);
    const txt = String(wallet);
    const tw = ctx.measureText(txt).width;
    const startX = W / 2 - (28 + tw) / 2;
    drawCoin(startX + 11, H - 34, 11);
    ctx.textAlign = 'left';
    outlined(txt, startX + 30, H - 33);
}

function drawPanel(title) {
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(0, 0, W, H);
    const P = panelRect();
    if (ok(scrollImg)) {
        ctx.drawImage(scrollImg, P.x, P.y, P.w, P.h);
    } else {
        ctx.fillStyle = '#EAD9B0';
        ctx.strokeStyle = '#3b2a1a';
        ctx.lineWidth = 6;
        rrect(P.x, P.y, P.w, P.h, 18);
        ctx.fill();
        ctx.stroke();
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#3b2a1a';
    let fs = Math.min(P.w * 0.09, 34);
    ctx.font = 'bold ' + fs + 'px Georgia, serif';
    const tw = ctx.measureText(title).width;
    if (tw > P.w * 0.6) {
        fs *= (P.w * 0.6) / tw;
        ctx.font = 'bold ' + fs + 'px Georgia, serif';
    }
    ctx.fillText(title, P.x + P.w / 2, P.y + P.h * 0.15);
    drawIcon('fechar', P.x + P.w - 34, P.y + 34, 46);
    return P;
}

// Fundo fixo do menu. Tenta alguns nomes comuns de arquivo, na ordem.
const menuBgNames = [
    'fundo-menu.jpg', 'fundo menu.jpg', 'fundo_menu.jpg', 'fundomenu.jpg',
    'fundo-menu.png', 'fundo menu.png', 'fundo_menu.png', 'fundomenu.png',
    'fundo-menu.jpeg', 'fundo-menu.webp'
];
let menuBgTry = 0;
const menuBgImg = new Image();
menuBgImg.onerror = () => {
    menuBgTry++;
    if (menuBgTry < menuBgNames.length) {
        menuBgImg.src = encodeURI('assets/images/' + menuBgNames[menuBgTry]);
    }
};
menuBgImg.src = encodeURI('assets/images/' + menuBgNames[0]);

function drawMenuBackground() {
    if (ok(menuBgImg)) {
        // imagem parada, preenchendo a tela toda
        const sc = Math.max(W / menuBgImg.naturalWidth, H / menuBgImg.naturalHeight);
        const iw = menuBgImg.naturalWidth * sc, ih = menuBgImg.naturalHeight * sc;
        ctx.drawImage(menuBgImg, (W - iw) / 2, (H - ih) / 2, iw, ih);
    } else {
        drawBackground();
        ctx.fillStyle = 'rgba(0,0,0,0.25)';
        ctx.fillRect(0, 0, W, H);
    }
}

function drawMenu() {
    drawMenuBackground();

    const L = menuLayout();

    // logo (balançando de leve)
    const bob = Math.sin(clock * 2) * 5;
    if (ok(logoImg)) {
        ctx.drawImage(logoImg, L.logo.x, L.logo.y + bob, L.logo.w, L.logo.h);
    } else {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold ' + Math.min(W * 0.12, 60) + 'px Georgia, serif';
        ctx.lineWidth = 8;
        ctx.strokeStyle = '#3b2a1a';
        ctx.strokeText('Pirate Souls', W / 2, L.logo.y + L.logo.h / 2 + bob);
        ctx.fillStyle = '#E0B341';
        ctx.fillText('Pirate Souls', W / 2, L.logo.y + L.logo.h / 2 + bob);
    }

    drawMenuButton(L.play, 'Jogar', null, true);
    drawMenuButton(L.shop, 'Loja', 'loja', false);
    drawMenuButton(L.settings, 'Configurações', 'config', false);
    drawMenuStats();

    if (state === 'shop') {
        const P = drawPanel('Loja');
        const cx = P.x + P.w / 2;
        ctx.fillStyle = '#3b2a1a';
        ctx.font = 'bold ' + P.w * 0.075 + 'px Georgia, serif';
        ctx.fillText('Em breve!', cx, P.y + P.h * 0.38);
        ctx.font = P.w * 0.05 + 'px sans-serif';
        ctx.fillText('Novidades para o capitão', cx, P.y + P.h * 0.46);
        ctx.fillText('e para os barris.', cx, P.y + P.h * 0.51);
        const txt = String(wallet);
        ctx.font = 'bold ' + P.w * 0.06 + 'px sans-serif';
        const tw = ctx.measureText(txt).width;
        const sx = cx - (30 + tw) / 2;
        drawCoin(sx + 12, P.y + P.h * 0.64, 12);
        ctx.textAlign = 'left';
        ctx.fillText(txt, sx + 32, P.y + P.h * 0.64 + 1);
    } else if (state === 'settings') {
        const P = drawPanel('Configurações');
        const cx = P.x + P.w / 2;
        drawIcon(soundOn ? 'som' : 'mudo', cx, P.y + P.h * 0.42, 90);
        ctx.fillStyle = '#3b2a1a';
        ctx.textAlign = 'center';
        ctx.font = 'bold ' + P.w * 0.06 + 'px Georgia, serif';
        ctx.fillText(soundOn ? 'Som: ligado' : 'Som: desligado', cx, P.y + P.h * 0.55);
        ctx.font = P.w * 0.04 + 'px sans-serif';
        ctx.fillText('Toque no ícone para alternar', cx, P.y + P.h * 0.61);
    }

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
}

// toques no menu e nas telas de loja / configurações
function menuTap(x, y) {
    if (state === 'menu') {
        const L = menuLayout();
        if (inRect(x, y, L.play)) { restart(); state = 'play'; }
        else if (inRect(x, y, L.shop)) state = 'shop';
        else if (inRect(x, y, L.settings)) state = 'settings';
        return;
    }
    const P = panelRect();
    const closeX = P.x + P.w - 34, closeY = P.y + 34;
    if (Math.hypot(x - closeX, y - closeY) < 30 || !inRect(x, y, P)) {
        state = 'menu';
        return;
    }
    if (state === 'settings') {
        const ix = P.x + P.w / 2, iy = P.y + P.h * 0.42;
        if (Math.hypot(x - ix, y - iy) < 50) {
            soundOn = !soundOn;
            save('pirateMute', soundOn ? 0 : 1);
        }
    }
}

function render() {
    ctx.clearRect(0, 0, W, H);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (state !== 'play') { drawMenu(); return; }

    drawBackground();
    drawShip();

    for (const e of enemies) drawBarrel(e.x, e.y, e.sym, e.seed);

    for (const d of debris) {
        ctx.save();
        const life = d.life || 0.9;
        ctx.globalAlpha = Math.max(0, Math.min(1, (life - d.t) / (life * 0.4)));
        ctx.translate(d.x, d.y);
        ctx.rotate(d.rot);
        if (d.pts) {
            ctx.beginPath();
            ctx.moveTo(d.pts[0].x, d.pts[0].y);
            for (let i = 1; i < d.pts.length; i++) ctx.lineTo(d.pts[i].x, d.pts[i].y);
            ctx.closePath();
            ctx.clip();
            ctx.drawImage(barrelImg, -d.bw / 2 - d.cx, -d.bh / 2 - d.cy, d.bw, d.bh);
        } else {
            ctx.fillStyle = '#9a6a3a';
            ctx.strokeStyle = '#3b2a1a';
            ctx.lineWidth = 2;
            ctx.fillRect(-d.dw / 2, -d.dh / 2, d.dw, d.dh);
            ctx.strokeRect(-d.dw / 2, -d.dh / 2, d.dw, d.dh);
        }
        ctx.restore();
    }

    for (const p of pops) {
        ctx.globalAlpha = 1 - p.t / 0.4;
        ctx.strokeStyle = '#E0B341';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 30 + p.t * 120, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
    }

    ctx.textAlign = 'center';
    ctx.font = 'bold 24px sans-serif';
    for (const f of floaters) {
        ctx.globalAlpha = 1 - f.t / 0.8;
        const fy = f.y - f.t * 60;
        ctx.lineWidth = 5;
        ctx.strokeStyle = '#3b2a1a';
        ctx.strokeText(f.text, f.x, fy);
        ctx.fillStyle = '#E0B341';
        ctx.fillText(f.text, f.x, fy);
        ctx.globalAlpha = 1;
    }

    // moedas caindo no baú
    for (const c of coins) {
        if (c.t < 0) continue;
        const tgt = chestTarget();
        const u = c.t / COIN_TIME;
        const e = u * u * (3 - 2 * u);
        const cx = c.sx + (tgt.x - c.sx) * e;
        const cy = c.sy + (tgt.y - c.sy) * e - Math.sin(u * Math.PI) * 40;
        const sc = u > 0.75 ? 1 - ((u - 0.75) / 0.25) * 0.5 : 1;
        ctx.save();
        ctx.globalAlpha = u > 0.85 ? Math.max(0, (1 - u) / 0.15) : 1;
        ctx.translate(cx, cy);
        ctx.scale(sc * (0.25 + 0.75 * Math.abs(Math.cos(c.t * 12))), sc);
        drawCoin(0, 0, 13);
        ctx.restore();
    }

    ghosts.forEach(g => drawStroke(g.pts, '#E0B341', Math.max(g.a, 0)));
    drawStroke(current, '#E0B341', 1);

    drawCoin(30, 30, 12 + coinBump * 30);
    ctx.font = 'bold 22px sans-serif';
    ctx.textAlign = 'left';
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#3b2a1a';
    ctx.strokeText(String(shownGold), 50, 38);
    ctx.fillStyle = '#F6EBC8';
    ctx.fillText(String(shownGold), 50, 38);
    ctx.textAlign = 'right';
    ctx.font = '22px sans-serif';
    ctx.fillStyle = '#C0392B';
    ctx.fillText('♥'.repeat(Math.max(lives, 0)), W - 16, 38);

    if (over) {
        ctx.fillStyle = 'rgba(0,0,0,0.6)';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.font = '32px sans-serif';
        ctx.fillText('Fim de jogo', W / 2, H / 2 - 30);
        ctx.font = '20px sans-serif';
        ctx.fillText('Ouro da partida: ' + gold, W / 2, H / 2 + 6);
        ctx.fillText('Recorde: ' + best, W / 2, H / 2 + 34);
        ctx.font = '16px sans-serif';
        ctx.fillText('Toque para voltar ao menu', W / 2, H / 2 + 68);
    }
}

// ---------- Loop principal ----------
let last = performance.now();
function loop(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    update(dt);
    render();
    requestAnimationFrame(loop);
}
requestAnimationFrame(loop);