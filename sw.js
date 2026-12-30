// =====================================================================
// Pirate Souls — service worker (deixa o jogo instalável e jogável sem internet)
//
// >>> A CADA ATUALIZAÇÃO DO JOGO: troque o número da VERSAO abaixo antes do commit. <<<
//     (se não trocar, quem instalou o app continua com a versão antiga)
//
// Como funciona:
//  - Todo arquivo que o jogo pede (imagem, som, código) é guardado no celular na 1ª vez.
//    Da 2ª vez em diante sai do celular na hora, com ou sem internet.
//  - Ao abrir o jogo com internet, o navegador confere se este arquivo mudou no GitHub.
//    Se a VERSAO mudou, a versão nova baixa por trás (só o que mudou de verdade: o resto
//    o GitHub responde "igual" e não baixa de novo) e o jogo mostra "Nova versão disponível".
//    Tocou em Atualizar → recarrega com a versão nova. Não tocou → entra na próxima abertura.
// =====================================================================
const VERSAO = 'v1.1.188';

const CACHE = 'pirate-souls';            // tudo que o jogo já baixou
const PREPARO = 'pirate-souls-novo';
const CACHE_NOVO = PREPARO + '-' + VERSAO;  // versão nova sendo preparada (uma por versão: duas atualizações seguidas não se misturam)

// o mínimo para o jogo abrir sem internet (o resto vai sendo guardado conforme o jogo usa)
const ESSENCIAIS = [
    './', 'index.html', 'style.css', 'manifest.json',
    'assets/icones-app/icone-app.png', 'assets/icones-app/apple-touch-icon.png',
    'assets/fonts/im-fell-english.woff2', 'assets/fonts/new-rocker.woff2', 'assets/fonts/rye.woff2',
    'assets/images/interface/carregando-fundo.jpg', 'assets/images/interface/logo.png',
    'js/idioma.js', 'js/tela.js', 'js/carregando.js', 'js/simbolos-treino.js', 'js/simbolos.js', 'js/som.js',
    'js/fundos/fundo-mar.js', 'js/fundos/fundo-sereia.js', 'js/fundos/fundo-fantasma.js', 'js/fundos/fundo-caranguejo.js',
    'js/fundos/fundo-tubarao.js', 'js/fundos/fundo-kraken.js', 'js/fundos/fundo-baleia.js', 'js/fundos/fundo-tartaruga.js',
    'js/fundos/fundo-enguia.js', 'js/fundos/fundo-musico.js', 'js/fundos/fundo-bruxa.js',
    'js/menu/menu-mapa.js', 'js/rum.js', 'js/arsenal.js', 'js/conves.js', 'js/folha.js', 'js/espadas.js', 'js/menu/taverna.js', 'js/menu/capitulos.js', 'js/menu/ilhas.js',
    'js/menu/historia.js', 'js/chefes/chefes.js', 'js/chefes/vivos.js', 'js/chefes/kraken.js', 'js/chefes/baleia.js', 'js/chefes/tartaruga.js',
    'js/chefes/enguia.js', 'js/chefes/musico.js', 'js/chefes/bruxa.js', 'js/chefes/terra.js', 'js/chefes/cenario-vivo.js', 'js/chefes/medusa.js', 'js/chefes/minotauro.js', 'js/chefes/ciclope.js', 'js/chefes/hidra.js', 'js/chefes/cerbero.js', 'js/chefes/zeus.js', 'js/chefes/hades.js', 'js/chefes/ares.js', 'js/chefes/afrodite.js', 'js/chefes/poseidon.js', 'js/chefes/subchefes.js', 'js/modo-ouro.js',
    'js/menu/conquistas.js', 'js/menu/diario.js', 'js/transicao.js', 'js/game.js', 'js/app.js'
];

// baixa várias URLs (6 por vez) conferindo com o servidor.
// Código (js, css, html): endereço com ?v=VERSAO, senão o GitHub pode entregar por até 10 minutos o arquivo da versão anterior;
// se algum falhar 3 vezes a instalação é cancelada e tentada de novo depois (nunca fica metade nova, metade velha).
// Imagens e sons: o que falhar fica como estava.
async function baixaTodas(urls, destino) {
    const fila = [...new Set(urls)];
    const trabalha = async () => {
        while (fila.length) {
            const url = fila.shift(), codigo = /(\.js|\.css|\.html|\/)$/.test(url);
            for (let vez = 1; vez <= 3; vez++) {
                try {
                    const r = await fetch(codigo ? url + '?v=' + VERSAO : url, { cache: 'no-cache' });   // pergunta "mudou?" (se não mudou, não baixa de novo)
                    if (r.ok && r.status === 200) { await destino.put(url, r); break; }
                    if (r.status === 404) break;                     // arquivo que saiu do jogo
                    throw new Error('HTTP ' + r.status);
                } catch (e) { if (vez === 3 && codigo) throw e; }
            }
        }
    };
    await Promise.all(Array.from({ length: 6 }, trabalha));
}

// instalação: prepara a versão nova inteira por trás (o jogo continua rodando a antiga)
self.addEventListener('install', ev => {
    ev.waitUntil((async () => {
        const velho = await caches.open(CACHE);
        const novo = await caches.open(CACHE_NOVO);
        const jaTinha = (await velho.keys()).map(r => r.url);
        try { await baixaTodas(ESSENCIAIS.map(u => new URL(u, self.registration.scope).href).concat(jaTinha), novo); }
        catch (e) { await caches.delete(CACHE_NOVO); throw e; }   // incompleta: joga fora, o navegador tenta de novo depois
        // 1ª instalação: não há versão antiga para esperar, já entra direto
        if (!jaTinha.length) self.skipWaiting();
    })());
});

// passa os arquivos da versão nova para o lugar principal
async function promove() {
    const novo = await caches.open(CACHE_NOVO), principal = await caches.open(CACHE);
    const fila = await novo.keys();
    await Promise.all(Array.from({ length: 12 }, async () => {
        while (fila.length) { const req = fila.shift(), r = await novo.match(req); if (r) await principal.put(req, r); }
    }));
}

// o jogo pediu para atualizar (botão "Atualizar").
// O navegador só troca de versão quando a antiga não está entregando nenhum arquivo, e o jogo carrega artes em segundo plano:
// às vezes a troca nunca vinha e o botão ficava preso. Se não trocar em 2,5 s, os arquivos novos entram assim mesmo e o jogo recarrega.
self.addEventListener('message', ev => {
    if (ev.data !== 'atualizar') return;
    self.skipWaiting();
    ev.waitUntil((async () => {
        await new Promise(r => setTimeout(r, 2500));
        if (!self.registration.waiting) return;
        await promove();
        if (ev.source) ev.source.postMessage('pronta');
    })());
});

// ativação: a versão nova vira a principal
self.addEventListener('activate', ev => {
    ev.waitUntil((async () => {
        await promove();
        await caches.delete(CACHE_NOVO);
        const outra = self.registration.installing || self.registration.waiting;   // uma versão ainda mais nova já está sendo preparada: não apaga a dela
        for (const k of await caches.keys()) if (k !== CACHE && !(outra && k.startsWith(PREPARO))) await caches.delete(k);
        await self.clients.claim();
    })());
});

// música (tag <audio>) pede pedaços do arquivo; o iPhone exige resposta em pedaço (206)
async function respondePedaco(req, completa) {
    const buf = await completa.arrayBuffer();
    const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || '');
    const ini = m && m[1] ? parseInt(m[1], 10) : 0;
    const fim = m && m[2] ? Math.min(parseInt(m[2], 10), buf.byteLength - 1) : buf.byteLength - 1;
    return new Response(buf.slice(ini, fim + 1), {
        status: 206, statusText: 'Partial Content',
        headers: {
            'Content-Type': completa.headers.get('Content-Type') || 'audio/mpeg',
            'Content-Range': 'bytes ' + ini + '-' + fim + '/' + buf.byteLength,
            'Content-Length': String(fim - ini + 1), 'Accept-Ranges': 'bytes'
        }
    });
}

self.addEventListener('fetch', ev => {
    const req = ev.request;
    if (req.method !== 'GET') return;
    const url = new URL(req.url);
    if (url.origin !== self.location.origin) return;          // só arquivos do próprio jogo
    if (url.pathname.endsWith('/sw.js')) return;

    ev.respondWith((async () => {
        const cache = await caches.open(CACHE);
        const navega = req.mode === 'navigate';
        const chave = navega ? new URL('index.html', self.registration.scope).href : url.origin + url.pathname;
        const pedaco = req.headers.has('range');

        let r = await cache.match(chave);
        if (r) return pedaco ? respondePedaco(req, r) : r;

        try {
            // ainda não guardado: baixa inteiro, guarda e entrega
            const net = await fetch(pedaco ? new Request(chave) : (navega ? chave : req));
            if (net.ok && net.status === 200) {
                await cache.put(chave, net.clone());
                return pedaco ? respondePedaco(req, net) : net;
            }
            return net;
        } catch (e) {
            if (navega) { const idx = await cache.match(new URL('./', self.registration.scope).href); if (idx) return idx; }
            return new Response('', { status: 504, statusText: 'offline' });
        }
    })());
});
