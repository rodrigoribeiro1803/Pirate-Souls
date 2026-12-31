'use strict';
// ============================================================
// NÚMEROS DO CAPITÃO (aba da Sala de Troféus) e GUARDAR PROGRESSO (botão nos Ajustes)
// Os números ficam em 'pirateNumeros'. O código de progresso leva tudo o que o jogo guarda, menos som, idioma e vibração do aparelho.
// ============================================================
const NUM = { barris: 0, lendas: 0, partidas: 0, tempo: 0, ouro: 0, defesas: 0, ...(() => { try { return JSON.parse(localStorage.getItem('pirateNumeros')) || {}; } catch (e) { return {}; } })() };
NUM.defesas = Math.max(+NUM.defesas || 0, conqConta('pirateDefesas'));   // (até a v1.1.223 só as perfeitas eram contadas)
// lendas DIFERENTES já vencidas, em qualquer capítulo: vem das ilhas conquistadas e do Livro dos Chefes, então bate sempre com o mapa
function numLendas() { const L = new Set(ilhasVencidas()); for (const c of CONQ_CHEFES) if (conqTem('chefe-' + c.id)) L.add(c.id); return ILHAS.filter(il => L.has(il.chefe)).length; }
let numMudou = false, numUlt = 0, numTrava = false;   // numTrava: progresso sendo trocado, ninguém grava por cima
function numSoma(k, n) { NUM[k] = (+NUM[k] || 0) + n; numMudou = true; }
function numSalva() { if (!numMudou || numTrava) return; numMudou = false; try { localStorage.setItem('pirateNumeros', JSON.stringify({ ...NUM, tempo: Math.round(NUM.tempo) })); } catch (e) { } }
function numTempo(dt) { numSoma('tempo', dt); if (clock - numUlt > 5 || clock < numUlt) { numUlt = clock; numSalva(); } }   // (update, game.js) só com a partida andando
addEventListener('pagehide', numSalva); document.addEventListener('visibilitychange', () => { if (document.hidden) numSalva(); });
function numTempoTxt(s) { const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return h ? h + ' h ' + m + ' min' : m ? m + ' min' : Math.floor(s) + ' s'; }
const numMil = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, idioma === 'en' || idioma === 'ja' ? ',' : idioma === 'fr' ? ' ' : '.');
function numLinhas() {
    return [['Barris destruídos', numMil(NUM.barris)], ['Lendas vencidas', numLendas() + ' / ' + ILHAS.length], ['Guardiões vencidos', numMil(Math.max(conqGuardTotal(), conqGuard2Total()))], ['Golpes defendidos', numMil(NUM.defesas)],
        ['Partidas jogadas', numMil(NUM.partidas)], ['Tempo no mar', numTempoTxt(NUM.tempo)], ['Ouro conquistado', numMil(NUM.ouro)],
        ['Recorde no Infinito', numMil(+best || 0)], ['Recorde no Difícil', numMil(typeof bestDificil !== 'undefined' ? +bestDificil || 0 : 0)], ['Conquistas', conqQuantas() + ' / ' + conqTotal()]];
}
function numDesenha(L) {   // dentro do pergaminho da Sala de Troféus: nome, pontinhos e o número, como num diário de bordo
    const R = numLinhas(), n = R.length, lh = Math.min(L.h / n, 50), y0 = L.y + (L.h - lh * n) / 2, fs = Math.min(20, lh * 0.5, L.w * 0.062), x0 = L.x + 8, x1 = L.x + L.w - 8;
    ctx.save();
    R.forEach(([nome, v], i) => {
        const y = y0 + lh * (i + 0.5); ctx.font = (fs * 1.12) + 'px ' + FONTE_NUM; const vw = ctx.measureText(v).width;
        let f = fs; ctx.font = f + 'px ' + FONTE_TXT; let nw = ctx.measureText(nome).width; const lim = x1 - x0 - vw - 22; if (nw > lim) { f *= lim / nw; nw = lim; }
        ctx.fillStyle = 'rgba(106,66,32,0.5)'; for (let x = x1 - vw - 9; x > x0 + nw + 7; x -= 7) { ctx.beginPath(); ctx.arc(x, y + f * 0.3, 1.1, 0, 7); ctx.fill(); }
        salaTxtEsq(nome, x0, y, f, '#4a2208', '#F4E6BC', FONTE_TXT, 3); salaTxtEsq(v, x1 - vw, y, fs * 1.12, '#8a1c14', '#F4E6BC', FONTE_NUM, 3);
    });
    ctx.restore();
}

// ---------- código de progresso: PS1.<dados comprimidos>.<conferência> ----------
const PROG_FORA = /^pirate(Vol|Mute|Idioma|Vibra)/;
const progChaves = () => Object.keys(localStorage).filter(k => k.startsWith('pirate') && !PROG_FORA.test(k)).sort();
function progConfere(b) { let h = 2166136261; for (const c of b) h = Math.imul(h ^ c, 16777619) >>> 0; return h.toString(36).padStart(7, '0'); }
function progAperta(b) {   // LZW de 9 a 15 bits (não depende do navegador: um código feito em qualquer aparelho abre em qualquer outro)
    const D = new Map(); for (let i = 0; i < 256; i++) D.set(String.fromCharCode(i), i);
    const o = []; let ac = 0, nb = 0, prox = 256, w = '';
    const poe = c => { const t = Math.min(15, Math.max(9, Math.ceil(Math.log2(prox + 1)))); ac = ac * 2 ** t + c; nb += t; while (nb >= 8) { nb -= 8; const d = 2 ** nb; o.push(Math.floor(ac / d)); ac %= d; } };
    for (const x of b) { const c = String.fromCharCode(x), wc = w + c; if (D.has(wc)) w = wc; else { poe(D.get(w)); if (prox < 32767) D.set(wc, prox++); w = c; } }
    if (w) poe(D.get(w)); if (nb) o.push(ac * 2 ** (8 - nb)); return new Uint8Array(o);
}
function progAbre(b) {
    const D = []; for (let i = 0; i < 256; i++) D.push(String.fromCharCode(i));
    let ac = 0, nb = 0, ant = '', s = '', i = 0, prim = true;
    for (;;) {
        const t = Math.min(15, Math.max(9, Math.ceil(Math.log2((prim ? 256 : Math.min(32767, D.length + 1)) + 1))));
        while (nb < t && i < b.length) { ac = ac * 256 + b[i++]; nb += 8; }
        if (nb < t) break;
        nb -= t; const d = 2 ** nb, c = Math.floor(ac / d); ac %= d;
        const e = c < D.length ? D[c] : c === D.length && ant ? ant + ant[0] : null; if (e === null) throw 0;
        if (!prim && D.length < 32767) D.push(ant + e[0]); prim = false; s += e; ant = e;
    }
    return Uint8Array.from(s, c => c.charCodeAt(0));
}
function progCodigo() {
    numSalva(); const o = {}; for (const k of progChaves()) o[k.slice(6)] = localStorage.getItem(k);
    const b = progAperta(new TextEncoder().encode(JSON.stringify(o)));
    return 'PS1.' + btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') + '.' + progConfere(b);
}
function progLe(txt) {   // devolve os dados, ou null se o código veio cortado ou errado
    try {
        const m = /PS1\.([\w-]+)\.(\w+)/.exec(txt.replace(/\s+/g, '')); if (!m) return null;
        const b = Uint8Array.from(atob(m[1].replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
        if (m[2].slice(0, 7) !== progConfere(b)) return null;
        const o = JSON.parse(new TextDecoder().decode(progAbre(b))); if (!o || typeof o !== 'object' || !Object.keys(o).length) return null;
        for (const k in o) if (typeof o[k] !== 'string' || !/^\w+$/.test(k) || PROG_FORA.test('pirate' + k)) return null;
        return o;
    } catch (e) { return null; }
}
function progTroca(o) {   // troca tudo de uma vez; o progresso de antes fica guardado para desfazer
    const antes = progCodigo(); numTrava = true;
    try {
        localStorage.setItem('progressoAntes', antes);
        for (const k of progChaves()) localStorage.removeItem(k);
        for (const k in o) localStorage.setItem('pirate' + k, o[k]);
    } catch (e) { const v = progLe(antes); for (const k in v) try { localStorage.setItem('pirate' + k, v[k]); } catch (e2) { } }
    location.reload();
}
function progResumo(o) {
    const n = (k, f) => { try { return f(JSON.parse(o[k])); } catch (e) { return 0; } }, q = v => Array.isArray(v) ? v.length : Object.keys(v || {}).length;
    return tr('Ouro') + ': ' + numMil(+o.Gold || 0) + '   ' + tr('Ilhas') + ': ' + n('Ilhas', q) + '   ' + tr('Conquistas') + ': ' + n('Conquistas', q);
}
// janela (em HTML: só assim o celular deixa colar e copiar texto)
let progCx = null;
function progFecha() { if (progCx) { progCx.remove(); progCx = null; } }
function progAbreJanela() {
    progFecha();
    const el = (t, cls, txt) => { const e = document.createElement(t); if (cls) e.className = cls; if (txt) e.textContent = tr(txt); return e; };
    const fundo = progCx = el('div', 'prog-fundo'), cx = el('div', 'prog-caixa'), botao = (txt, f, cor) => { const b = el('button', cor || '', txt); b.onclick = e => { sfx('toque'); f(b, e); }; return b; };
    const x = botao('', progFecha, 'prog-x'); x.textContent = '×'; x.setAttribute('aria-label', tr('Fechar'));
    const cod = el('textarea', 'prog-cod'); cod.readOnly = true; cod.value = progCodigo(); cod.onfocus = () => cod.select();
    const linha = el('div', 'prog-linha'), aviso = el('p', 'prog-aviso');
    linha.append(botao('Copiar código', async b => { try { await navigator.clipboard.writeText(cod.value); } catch (e) { cod.focus(); cod.select(); document.execCommand('copy'); } b.textContent = tr('Copiado!'); setTimeout(() => b.textContent = tr('Copiar código'), 1800); }));
    if (navigator.share) linha.append(botao('Enviar', () => navigator.share({ title: 'Pirate Souls', text: cod.value }).catch(() => { })));
    const cola = el('textarea', 'prog-cod'); cola.placeholder = tr('Cole aqui o código'); cola.spellcheck = false; cola.setAttribute('autocapitalize', 'off'); cola.setAttribute('autocomplete', 'off');
    const l2 = el('div', 'prog-linha'), traz = botao('Trazer', () => {
        const o = progLe(cola.value); l2.replaceChildren();
        if (!o) { aviso.textContent = tr('Este código não está completo. Copie de novo e tente outra vez.'); l2.append(traz); return; }
        aviso.textContent = tr('O progresso deste aparelho será trocado por este:') + ' ' + progResumo(o);
        l2.append(botao('Trocar agora', () => progTroca(o), 'forte'), botao('Cancelar', () => { aviso.textContent = ''; l2.replaceChildren(traz); }));
    });
    cola.oninput = () => { aviso.textContent = ''; l2.replaceChildren(traz); }; l2.append(traz);
    cx.append(x, el('h2', '', 'Guardar progresso'), el('p', '', 'Este código guarda tudo: ouro, ilhas, conquistas, roupas, navios e espadas. Guarde num lugar seguro.'), cod, linha, el('h2', '', 'Trazer progresso'), cola, l2, aviso);
    const antes = (() => { try { return progLe(localStorage.getItem('progressoAntes') || ''); } catch (e) { return null; } })();
    if (antes) { const d = botao('Desfazer a última troca', () => { aviso.textContent = tr('O progresso deste aparelho será trocado por este:') + ' ' + progResumo(antes); l2.replaceChildren(botao('Trocar agora', () => progTroca(antes), 'forte'), botao('Cancelar', () => { aviso.textContent = ''; l2.replaceChildren(traz); })); }, 'prog-fino'); cx.append(d); }
    fundo.append(cx); fundo.addEventListener('pointerdown', e => { e.stopPropagation(); if (e.target === fundo) progFecha(); });
    document.body.append(fundo);
}
addEventListener('keydown', e => { if (e.key === 'Escape') progFecha(); });

const NUM_TR = {
    en: ['Numbers', "The Captain's Numbers", 'Barrels destroyed', 'Legends defeated', 'Guardians defeated', 'Blows parried', 'Games played', 'Time at sea', 'Gold earned', 'Endless best', 'Hard best', 'Achievements', 'Progress', 'Save progress', 'This code holds everything: gold, islands, achievements, outfits, ships and swords. Keep it somewhere safe.', 'Copy code', 'Copied!', 'Send', 'Bring progress', 'Paste the code here', 'Bring', 'This code is not complete. Copy it again and retry.', 'The progress on this device will be replaced by this one:', 'Replace now', 'Cancel', 'Undo the last swap', 'Gold', 'Islands', 'Share', 'My score', 'Victory!', 'Close'],
    es: ['Números', 'Los Números del Capitán', 'Barriles destruidos', 'Leyendas vencidas', 'Guardianes vencidos', 'Golpes bloqueados', 'Partidas jugadas', 'Tiempo en el mar', 'Oro ganado', 'Récord en Infinito', 'Récord en Difícil', 'Logros', 'Progreso', 'Guardar progreso', 'Este código guarda todo: oro, islas, logros, trajes, barcos y espadas. Guárdalo en un lugar seguro.', 'Copiar código', '¡Copiado!', 'Enviar', 'Traer progreso', 'Pega aquí el código', 'Traer', 'Este código no está completo. Cópialo de nuevo e inténtalo otra vez.', 'El progreso de este dispositivo se cambiará por este:', 'Cambiar ahora', 'Cancelar', 'Deshacer el último cambio', 'Oro', 'Islas', 'Compartir', 'Mis puntos', '¡Victoria!', 'Cerrar'],
    it: ['Numeri', 'I Numeri del Capitano', 'Barili distrutti', 'Leggende sconfitte', 'Guardiani sconfitti', 'Colpi parati', 'Partite giocate', 'Tempo in mare', 'Oro guadagnato', 'Record Infinito', 'Record Difficile', 'Obiettivi', 'Progressi', 'Salva i progressi', 'Questo codice contiene tutto: oro, isole, obiettivi, abiti, navi e spade. Conservalo in un posto sicuro.', 'Copia codice', 'Copiato!', 'Invia', 'Porta i progressi', 'Incolla qui il codice', 'Porta', 'Questo codice non è completo. Copialo di nuovo e riprova.', 'I progressi di questo dispositivo saranno sostituiti con questi:', 'Sostituisci ora', 'Annulla', "Annulla l'ultimo scambio", 'Oro', 'Isole', 'Condividi', 'I miei punti', 'Vittoria!', 'Chiudi'],
    fr: ['Chiffres', 'Les Chiffres du Capitaine', 'Barils détruits', 'Légendes vaincues', 'Gardiens vaincus', 'Coups parés', 'Parties jouées', 'Temps en mer', 'Or gagné', 'Record Infini', 'Record Difficile', 'Succès', 'Progression', 'Sauvegarder', 'Ce code garde tout : or, îles, succès, tenues, navires et épées. Garde-le en lieu sûr.', 'Copier le code', 'Copié !', 'Envoyer', 'Récupérer', 'Colle le code ici', 'Récupérer', "Ce code n'est pas complet. Copie-le à nouveau et réessaie.", 'La progression de cet appareil sera remplacée par celle-ci :', 'Remplacer', 'Annuler', 'Annuler le dernier échange', 'Or', 'Îles', 'Partager', 'Mon score', 'Victoire !', 'Fermer'],
    ja: ['記録', '船長の記録', 'こわしたたる', 'たおした伝説', 'たおしたガーディアン', '防いだ攻撃', 'プレイ回数', '海ですごした時間', '手に入れたゴールド', 'エンドレスの最高記録', 'ハードの最高記録', '実績', 'データ', 'データを保存', 'このコードには、ゴールド、島、実績、服、船、剣のすべてが入っています。大切に保管してください。', 'コードをコピー', 'コピーしました！', '送る', 'データをもどす', 'ここにコードをはりつけ', 'もどす', 'コードが足りません。もう一度コピーしてください。', 'この端末のデータは次のデータに置きかわります：', '置きかえる', 'キャンセル', '前のデータにもどす', 'ゴールド', '島', 'シェア', 'スコア', '勝利！', '閉じる']
};
const NUM_PT = ['Números', 'Números do Capitão', 'Barris destruídos', 'Lendas vencidas', 'Guardiões vencidos', 'Golpes defendidos', 'Partidas jogadas', 'Tempo no mar', 'Ouro conquistado', 'Recorde no Infinito', 'Recorde no Difícil', 'Conquistas', 'Progresso', 'Guardar progresso', 'Este código guarda tudo: ouro, ilhas, conquistas, roupas, navios e espadas. Guarde num lugar seguro.', 'Copiar código', 'Copiado!', 'Enviar', 'Trazer progresso', 'Cole aqui o código', 'Trazer', 'Este código não está completo. Copie de novo e tente outra vez.', 'O progresso deste aparelho será trocado por este:', 'Trocar agora', 'Cancelar', 'Desfazer a última troca', 'Ouro', 'Ilhas', 'Compartilhar', 'Meus pontos', 'Vitória!', 'Fechar'];
for (const l in NUM_TR) NUM_PT.forEach((p, i) => { if (TRADUCOES[l][p] === undefined) TRADUCOES[l][p] = NUM_TR[l][i]; });
