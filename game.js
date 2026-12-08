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

// ---------- Reconhecimento dos símbolos ----------
// Conta quantas vezes uma sequência de valores muda de direção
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

// Soma quanto o traço girou (em radianos). Uma volta completa é cerca de 6.28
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

    // círculo: fecha o desenho e a distância ao centro é quase constante
    const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    const radii = pts.map(p => Math.hypot(p.x - cx, p.y - cy));
    const avg = radii.reduce((a, b) => a + b, 0) / radii.length;
    const dev = Math.sqrt(radii.reduce((a, r) => a + (r - avg) ** 2, 0) / radii.length) / avg;
    const ratio = h === 0 ? 99 : w / h;
    if (Math.abs(totalTurn(pts)) > 4.7 && ratio > 0.5 && ratio < 2 && dev < 0.3) {
        return 'circulo';
    }

    // zigue-zague: muda de direção na horizontal pelo menos 2 vezes
    if (countReversals(xs, move) >= 2) return 'zigzag';

    // pico (^): sobe e desce, com o ponto mais alto no meio
    if (countReversals(ys, move) === 1 && countReversals(xs, move) === 0 &&
        w > size * 0.5 && start.y - minY > h * 0.5 && end.y - minY > h * 0.5) {
        return 'pico';
    }

    // traço vertical (|)
    if (len < gap * 1.25 && h > w * 2.5) return 'traco';

    return null;
}

// ---------- Desenho dos símbolos ----------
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

// ---------- Estado do jogo ----------
const SYMBOLS = ['traco', 'circulo', 'pico', 'zigzag'];
let enemies, pops, ghosts, score, lives, spawnIn, over;
let current = [];
let drawing = false;

function restart() {
    enemies = []; pops = []; ghosts = [];
    score = 0; lives = 3; spawnIn = 1; over = false;
}
restart();

let state = 'menu';
let best = 0;
try { best = Number(localStorage.getItem('pirateBest')) || 0; } catch (e) { }
let clock = 0;

function button() {
    return { x: W / 2 - 110, y: H * 0.62, w: 220, h: 64 };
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

function hit(sym) {
    const targets = enemies.filter(e => e.sym === sym);
    if (targets.length === 0) return;
    enemies = enemies.filter(e => e.sym !== sym);
    for (const t of targets) pops.push({ x: t.x, y: t.y, t: 0 });
    score += targets.length;
}

// ---------- Controles (toque e mouse) ----------
canvas.addEventListener('pointerdown', e => {
    if (state === 'menu') {
        const b = button();
        if (e.clientX >= b.x && e.clientX <= b.x + b.w &&
            e.clientY >= b.y && e.clientY <= b.y + b.h) {
            restart();
            state = 'play';
        }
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
    if (state === 'menu') return;
    pops.forEach(p => p.t += dt);
    pops = pops.filter(p => p.t < 0.4);
    ghosts.forEach(g => g.a -= dt * 3);
    ghosts = ghosts.filter(g => g.a > 0);
    if (over) return;

    spawnIn -= dt;
    if (spawnIn <= 0) {
        enemies.push({
            x: 40 + Math.random() * (W - 80),
            y: -30,
            sym: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]
        });
        spawnIn = Math.max(0.7, 1.8 - score * 0.03);
    }

    const speed = H * 0.1 + score * 2;
    const ground = H - 60;
    enemies.forEach(e => e.y += speed * dt);
    enemies = enemies.filter(e => {
        if (e.y > ground) { lives--; return false; }
        return true;
    });
    if (lives <= 0) {
        over = true;
        if (score > best) {
            best = score;
            try { localStorage.setItem('pirateBest', best); } catch (e) { }
        }
    }
}

// ---------- Desenho da tela ----------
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

function drawMenu() {
    ctx.fillStyle = '#EAD9B0';
    ctx.fillRect(0, 0, W, H);

    const baseY = H * 0.82;
    const cores = ['#8FC3C6', '#3E7C84', '#2c5d64'];
    for (let k = 0; k < 3; k++) {
        ctx.fillStyle = cores[k];
        ctx.beginPath();
        ctx.moveTo(0, H);
        for (let x = 0; x <= W; x += 10) {
            ctx.lineTo(x, baseY + k * 28 + Math.sin(x / 40 + clock * (1.5 + k * 0.4) + k) * 8);
        }
        ctx.lineTo(W, H);
        ctx.closePath();
        ctx.fill();
    }

    ctx.textAlign = 'center';
    const ty = H * 0.26 + Math.sin(clock * 2) * 6;
    ctx.font = 'bold ' + Math.min(W * 0.12, 60) + 'px Georgia, serif';
    ctx.lineWidth = 8;
    ctx.strokeStyle = '#3b2a1a';
    ctx.strokeText('Pirate Souls', W / 2, ty);
    ctx.fillStyle = '#E0B341';
    ctx.fillText('Pirate Souls', W / 2, ty);

    ctx.fillStyle = '#3b2a1a';
    ctx.font = '18px sans-serif';
    ctx.fillText('Desenhe o símbolo, afunde o inimigo', W / 2, ty + 38);

    SYMBOLS.forEach((s, i) => {
        const x = W / 2 + (i - 1.5) * 70;
        const y = H * 0.44 + Math.sin(clock * 2 + i) * 5;
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#3b2a1a';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(x, y, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#C0392B';
        ctx.lineWidth = 4;
        drawGlyph(s, x, y, 12);
    });

    const b = button();
    const pulse = 1 + Math.sin(clock * 4) * 0.03;
    ctx.save();
    ctx.translate(b.x + b.w / 2, b.y + b.h / 2);
    ctx.scale(pulse, pulse);
    ctx.fillStyle = '#C0392B';
    ctx.strokeStyle = '#3b2a1a';
    ctx.lineWidth = 5;
    rrect(-b.w / 2, -b.h / 2, b.w, b.h, 14);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 30px sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText('Jogar', 0, 2);
    ctx.restore();
    ctx.textBaseline = 'alphabetic';

    if (best > 0) {
        ctx.fillStyle = '#3b2a1a';
        ctx.font = '18px sans-serif';
        ctx.fillText('Recorde: ' + best, W / 2, b.y + b.h + 36);
    }
}

function render() {
    ctx.clearRect(0, 0, W, H);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (state === 'menu') { drawMenu(); return; }

    ctx.fillStyle = '#EAD9B0';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#3E7C84';
    ctx.fillRect(0, H - 60, W, 60);

    for (const e of enemies) {
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#3b2a1a';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(e.x, e.y, 30, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#C0392B';
        ctx.lineWidth = 5;
        drawGlyph(e.sym, e.x, e.y, 16);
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

    ghosts.forEach(g => drawStroke(g.pts, '#E0B341', Math.max(g.a, 0)));
    drawStroke(current, '#E0B341', 1);

    ctx.fillStyle = '#3b2a1a';
    ctx.font = '20px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Pontos: ' + score, 16, 32);
    ctx.textAlign = 'right';
    ctx.fillText('Vidas: ' + '♥'.repeat(Math.max(lives, 0)), W - 16, 32);

    if (over) {
        ctx.fillStyle = 'rgba(0,0,0,0.6)';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.font = '32px sans-serif';
        ctx.fillText('Fim de jogo', W / 2, H / 2 - 10);
        ctx.font = '18px sans-serif';
        ctx.fillText('Pontos: ' + score + ' - toque para jogar de novo', W / 2, H / 2 + 24);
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