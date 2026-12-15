// =====================================================================
// App instalável (PWA): liga o service worker (sw.js) e mostra o aviso
// "Nova versão disponível" quando você sobe uma atualização (VERSAO nova no sw.js).
// =====================================================================
(function () {
    if (!('serviceWorker' in navigator)) return;
    if (location.protocol === 'file:') return;   // aberto direto do computador: sem app

    const TEXTOS = {
        pt: ['Nova versão disponível!', 'Atualizar'],
        en: ['New version available!', 'Update'],
        es: ['¡Nueva versión disponible!', 'Actualizar'],
        it: ['Nuova versione disponibile!', 'Aggiorna'],
        fr: ['Nouvelle version disponible !', 'Mettre à jour'],
        ja: ['新しいバージョンがあります！', '更新']
    };
    let recarregando = false;

    function mostraAviso(reg) {
        if (document.getElementById('aviso-versao')) return;
        const t = TEXTOS[typeof idioma !== 'undefined' && TEXTOS[idioma] ? idioma : 'pt'];
        const caixa = document.createElement('div');
        caixa.id = 'aviso-versao';
        caixa.style.cssText = 'position:fixed;left:50%;top:12px;transform:translateX(-50%);' +
            'z-index:10;display:flex;align-items:center;gap:12px;padding:10px 12px 10px 16px;border-radius:14px;' +
            'background:#F4E6BC;border:3px solid #4a2a10;box-shadow:0 4px 14px rgba(0,0,0,.45);' +
            'font:bold 15px "New Rocker", Georgia, serif;color:#4a2a10;white-space:nowrap;max-width:92vw';
        const txt = document.createElement('span');
        txt.textContent = t[0];
        const bt = document.createElement('button');
        bt.textContent = t[1];
        bt.style.cssText = 'font:bold 15px "New Rocker", Georgia, serif;color:#F4E6BC;background:#B8301E;border:2px solid #4a2a10;' +
            'border-radius:10px;padding:7px 14px;cursor:pointer';
        bt.onclick = () => {
            bt.disabled = true;
            if (reg.waiting) reg.waiting.postMessage('atualizar');
            else location.reload();
        };
        caixa.append(txt, bt);
        document.body.appendChild(caixa);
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

        // a versão nova assumiu: recarrega uma vez
        navigator.serviceWorker.addEventListener('controllerchange', () => {
            if (recarregando || !document.getElementById('aviso-versao')) return;   // 1ª instalação não recarrega no meio do jogo
            recarregando = true;
            location.reload();
        });
    });
})();
