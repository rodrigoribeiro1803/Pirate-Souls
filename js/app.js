// =====================================================================
// App instalável (PWA): liga o service worker (sw.js) e mostra o aviso
// "Nova versão disponível" quando você sobe uma atualização (VERSAO nova no sw.js).
// =====================================================================
(function () {
    if (!('serviceWorker' in navigator)) return;
    if (location.protocol === 'file:') return;   // aberto direto do computador: sem app

    const TEXTOS = {
        pt: ['Nova versão disponível!', 'Atualizar', 'Atualizando...'],
        en: ['New version available!', 'Update', 'Updating...'],
        es: ['¡Nueva versión disponible!', 'Actualizar', 'Actualizando...'],
        it: ['Nuova versione disponibile!', 'Aggiorna', 'Aggiornamento...'],
        fr: ['Nouvelle version disponible !', 'Mettre à jour', 'Mise à jour...'],
        ja: ['新しいバージョンがあります！', '更新', '更新中...']
    };
    let recarregando = false;

    // o aviso nunca aparece no meio da partida: espera o menu ou o fim da partida.
    // arrastar para cima esconde; ele volta quando a próxima partida acabar.
    let regPendente = null, caixa = null, dispensado = false, estavaJogando = false;
    function emPartida() {
        return typeof state !== 'undefined' && state === 'play' && !(typeof over !== 'undefined' && over);
    }
    function mostraAviso(reg) {
        regPendente = reg;
        if (!caixa) criaCaixa();
        confere();
    }
    function confere() {
        if (!regPendente || !caixa) return;
        const jogando = emPartida();
        if (estavaJogando && !jogando) dispensado = false;   // a partida acabou: o aviso volta
        estavaJogando = jogando;
        const ver = !jogando && !dispensado;
        caixa.style.transition = 'transform .3s, opacity .3s';
        caixa.style.transform = ver ? 'translate(-50%,0)' : 'translate(-50%,-140%)';
        caixa.style.opacity = ver ? '1' : '0';
        caixa.style.pointerEvents = ver ? 'auto' : 'none';
    }
    setInterval(confere, 400);
    function criaCaixa() {
        const t = TEXTOS[typeof idioma !== 'undefined' && TEXTOS[idioma] ? idioma : 'pt'];
        caixa = document.createElement('div');
        caixa.id = 'aviso-versao';
        caixa.style.cssText = 'position:fixed;left:50%;top:12px;transform:translate(-50%,-140%);opacity:0;pointer-events:none;' +
            'z-index:10;display:flex;align-items:center;gap:12px;padding:14px 12px 10px 16px;border-radius:14px;' +
            'background:#F4E6BC;border:3px solid #4a2a10;box-shadow:0 4px 14px rgba(0,0,0,.45);touch-action:none;user-select:none;' +
            'font:bold 15px "New Rocker", Georgia, serif;color:#4a2a10;white-space:nowrap;max-width:92vw';
        const alca = document.createElement('div');   // tracinho: dá para arrastar para cima
        alca.style.cssText = 'position:absolute;left:50%;top:4px;width:34px;height:4px;margin-left:-17px;border-radius:2px;background:rgba(74,42,16,.4)';
        const txt = document.createElement('span');
        txt.textContent = t[0];
        const bt = document.createElement('button');
        bt.textContent = t[1];
        bt.style.cssText = 'font:bold 15px "New Rocker", Georgia, serif;color:#F4E6BC;background:#B8301E;border:2px solid #4a2a10;' +
            'border-radius:10px;padding:7px 14px;cursor:pointer';
        bt.onclick = () => {
            if (bt.disabled) return;
            bt.disabled = true; bt.style.opacity = '.65'; bt.style.cursor = 'default';
            bt.textContent = t[2];                        // mostra que o toque valeu
            aplica(regPendente);
        };
        // arrastar para cima dispensa
        let y0 = null, dy = 0;
        caixa.addEventListener('pointerdown', e => { e.stopPropagation(); if (e.target === bt) return; y0 = e.clientY; dy = 0; caixa.style.transition = 'none'; caixa.setPointerCapture(e.pointerId); });
        caixa.addEventListener('pointermove', e => {
            e.stopPropagation();
            if (y0 === null) return;
            dy = Math.min(0, e.clientY - y0);
            caixa.style.transform = 'translate(-50%,' + dy + 'px)';
        });
        const solta = e => {
            e.stopPropagation();
            if (y0 === null) return;
            y0 = null;
            if (dy < -25) dispensado = true;
            confere();
        };
        caixa.addEventListener('pointerup', solta);
        caixa.addEventListener('pointercancel', solta);
        caixa.append(alca, txt, bt);
        document.body.appendChild(caixa);
    }

    // troca para a versão nova. Se uma ainda mais nova estiver baixando, espera por ela (até 20 s) e vai direto para a última.
    function recarrega() { if (recarregando) return; recarregando = true; location.reload(); }
    // o jogo carrega centenas de artes em segundo plano, e o navegador trava se trocar de versão com arquivos a caminho:
    // antes da troca a página para de pedir arquivos (ela vai recarregar logo em seguida)
    function paraDeCarregar() {
        try {
            Object.defineProperty(HTMLImageElement.prototype, 'src', { configurable: true, get() { return ''; }, set() { } });
            window.fetch = () => new Promise(() => { });
            window.stop();
        } catch (e) { }
    }
    function aplica(reg) {
        const vai = () => { paraDeCarregar(); setTimeout(() => { if (reg.waiting) reg.waiting.postMessage('atualizar'); else recarrega(); }, 300); setTimeout(recarrega, 15000); };   // último recurso: recarrega de qualquer jeito
        const nova = reg.installing;
        if (!nova) { vai(); return; }
        let foi = false;
        const segue = () => { if (!foi) { foi = true; vai(); } };
        nova.addEventListener('statechange', () => { if (nova.state !== 'installing') setTimeout(segue, 50); });
        setTimeout(segue, 20000);
    }

    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').then(reg => {
            const temVersaoAntiga = !!navigator.serviceWorker.controller;
            reg.update().catch(() => { });   // confere já na abertura se saiu versão nova
            if (reg.waiting && temVersaoAntiga) mostraAviso(reg);
            reg.addEventListener('updatefound', () => {
                const nova = reg.installing;
                if (!nova) return;
                nova.addEventListener('statechange', () => {
                    if (nova.state === 'installed' && navigator.serviceWorker.controller) mostraAviso(reg);
                });
            });
            // voltou para o jogo depois de um tempo fora: confere se saiu versão nova
            document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => { }); });
        }).catch(() => { });

        // a troca não veio, mas os arquivos novos já entraram (ver sw.js)
        navigator.serviceWorker.addEventListener('message', e => { if (e.data === 'pronta') recarrega(); });
        // a versão nova assumiu: recarrega uma vez
        navigator.serviceWorker.addEventListener('controllerchange', () => {
            if (!document.getElementById('aviso-versao')) return;   // 1ª instalação não recarrega no meio do jogo
            recarrega();
        });
    });
})();
