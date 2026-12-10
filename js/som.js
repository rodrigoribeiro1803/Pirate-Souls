// ============================================================
// SONS DO JOGO (carrega antes do chefes.js e do game.js)
// Todos os efeitos são "fabricados" na hora pelo navegador (sem arquivos de áudio),
// no estilo dos desenhos animados dos anos 1930: boings, apito de êmbolo, xilofone,
// trombone triste, tuba, prato de orquestra...
//
// Música: coloque os arquivos em  assets/audio/
//     musica-menu.mp3   (mapa / menu)
//     musica-jogo.mp3   (partida normal)
//     musica-chefe.mp3  (luta contra chefe)
// (também aceita .m4a, .ogg ou .wav). Se o arquivo não existir, fica só o efeito sonoro.
//
// Uso:  Som.tocar('estouro')   Som.musica('jogo')   Som.destravar()
// ============================================================
const Som = (() => {
    const VOL_EFEITOS = 0.9;
    const VOL_MUSICA = 0.5;
    const PASTA = 'assets/audio/';
    const EXT = ['mp3', 'm4a', 'ogg', 'wav'];

    let ac = null, saida = null, bus = null, busMusica = null;
    let destravado = false;
    const ultimo = {};                 // controle para não repetir o mesmo som rápido demais

    // ---------- infraestrutura ----------
    function criar() {
        if (ac) return ac;
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ac = new AC();
        saida = ac.createDynamicsCompressor();       // evita estalos quando vários sons tocam juntos
        saida.threshold.value = -14; saida.ratio.value = 6;
        saida.connect(ac.destination);
        bus = ac.createGain(); bus.gain.value = VOL_EFEITOS; bus.connect(saida);
        busMusica = ac.createGain(); busMusica.gain.value = VOL_MUSICA; busMusica.connect(saida);
        return ac;
    }
    const ligado = () => (typeof soundOn === 'undefined') || soundOn;

    const ruidos = new WeakMap();
    function bufferRuido(c) {
        let b = ruidos.get(c);
        if (!b) {
            b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
            const d = b.getChannelData(0);
            for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
            ruidos.set(c, b);
        }
        return b;
    }

    // um tom (oscilador) com glissando, vibrato e filtro
    //  f: lista de frequências ao longo da duração (ex.: [200, 800, 300])
    function tom(c, out, t, o) {
        const dur = o.dur || 0.2, vol = o.vol == null ? 0.3 : o.vol, a = o.a == null ? 0.006 : o.a;
        const osc = c.createOscillator(); osc.type = o.type || 'sine';
        const f = o.f || [440];
        osc.frequency.setValueAtTime(f[0], t);
        for (let i = 1; i < f.length; i++) osc.frequency.exponentialRampToValueAtTime(Math.max(20, f[i]), t + dur * i / (f.length - 1));
        if (o.vib) {                                        // vibrato (trombone, apito de êmbolo)
            const l = c.createOscillator(), lg = c.createGain();
            l.frequency.value = o.vib[0]; lg.gain.value = o.vib[1];
            l.connect(lg); lg.connect(osc.frequency); l.start(t); l.stop(t + dur + 0.05);
        }
        const g = c.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol, t + a);
        if (o.sustenta) g.gain.setValueAtTime(vol, t + dur * o.sustenta);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        let no = osc;
        if (o.lp) { const fl = c.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = o.lp; fl.Q.value = o.q || 0.7; no.connect(fl); no = fl; }
        if (o.bp) { const fl = c.createBiquadFilter(); fl.type = 'bandpass'; fl.frequency.value = o.bp; fl.Q.value = o.q || 1.2; no.connect(fl); no = fl; }
        no.connect(g); g.connect(out);
        osc.start(t); osc.stop(t + dur + 0.05);
    }
    // ruído filtrado (estalo, sopro, prato, chuva)
    function ruido(c, out, t, o) {
        const dur = o.dur || 0.2, vol = o.vol == null ? 0.3 : o.vol;
        const s = c.createBufferSource(); s.buffer = bufferRuido(c); s.loop = true;
        const fl = c.createBiquadFilter(); fl.type = o.tipo || 'bandpass';
        const f = o.f || [1000];
        fl.frequency.setValueAtTime(f[0], t);
        for (let i = 1; i < f.length; i++) fl.frequency.exponentialRampToValueAtTime(Math.max(20, f[i]), t + dur * i / (f.length - 1));
        fl.Q.value = o.q || 1;
        const g = c.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol, t + (o.a || 0.004));
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        s.connect(fl); fl.connect(g); g.connect(out);
        s.start(t, Math.random()); s.stop(t + dur + 0.05);
    }

    // notas (para o xilofone, a harpa, a fanfarra...)
    const nota = n => 440 * Math.pow(2, (n - 69) / 12);     // número MIDI -> Hz
    const PENTA = [72, 74, 76, 79, 81, 84];                 // escala alegre (dó maior pentatônica)

    function xilofone(c, out, t, n, vol, dur) {              // "plinc" de madeira
        const f = nota(n);
        tom(c, out, t, { type: 'sine', f: [f], dur: dur || 0.28, vol: vol || 0.3, a: 0.002 });
        tom(c, out, t, { type: 'sine', f: [f * 3.9], dur: 0.08, vol: (vol || 0.3) * 0.35, a: 0.002 });
    }
    function trombone(c, out, t, f0, f1, dur, vol) {          // "wah" de trombone com surdina
        tom(c, out, t, { type: 'sawtooth', f: [f0, f1], dur: dur, vol: vol || 0.28, a: 0.04, lp: 700, q: 3, vib: [5.5, 6], sustenta: 0.7 });
    }
    function trompete(c, out, t, n, dur, vol) {               // metais de fanfarra
        const f = nota(n);
        tom(c, out, t, { type: 'sawtooth', f: [f * 0.97, f], dur: dur, vol: vol || 0.22, a: 0.02, bp: f * 2, q: 0.8, sustenta: 0.8 });
        tom(c, out, t, { type: 'square', f: [f], dur: dur, vol: (vol || 0.22) * 0.3, a: 0.02, lp: 2200 });
    }
    function prato(c, out, t, dur, vol) {                     // prato de orquestra
        ruido(c, out, t, { tipo: 'highpass', f: [6000], dur: dur || 1.1, vol: vol || 0.3, q: 0.5 });
        ruido(c, out, t, { tipo: 'bandpass', f: [9000, 5000], dur: (dur || 1.1) * 0.7, vol: (vol || 0.3) * 0.6, q: 2 });
    }

    // ---------- os sons ----------
    // cada um: (contexto, saída, tempo de início)
    const S = {
        // interface
        toque: (c, o, t) => {                    // toque de madeira
            tom(c, o, t, { type: 'triangle', f: [900, 520], dur: 0.07, vol: 0.32 });
            ruido(c, o, t, { f: [1800], dur: 0.04, vol: 0.12, q: 2 });
        },
        pausa: (c, o, t) => { tom(c, o, t, { type: 'triangle', f: [700, 330], dur: 0.16, vol: 0.3 }); S.toque(c, o, t); },
        volta: (c, o, t) => { tom(c, o, t, { type: 'triangle', f: [330, 740], dur: 0.16, vol: 0.3 }); },
        jogar: (c, o, t) => {                    // apito de êmbolo para cima + "tá-dá!"
            S.apito(c, o, t);
            xilofone(c, o, t + 0.34, 79, 0.3, 0.3); xilofone(c, o, t + 0.46, 84, 0.34, 0.5);
        },
        apito: (c, o, t) => tom(c, o, t, { type: 'sine', f: [420, 1900], dur: 0.36, vol: 0.2, vib: [11, 40], lp: 3000 }),
        apitoBaixo: (c, o, t) => tom(c, o, t, { type: 'sine', f: [1700, 380], dur: 0.45, vol: 0.2, vib: [11, 40], lp: 3000 }),
        boing: (c, o, t) => {
            tom(c, o, t, { type: 'triangle', f: [150, 520, 130], dur: 0.38, vol: 0.34, vib: [26, 22], lp: 1800 });
            tom(c, o, t, { type: 'sine', f: [300, 1040, 260], dur: 0.38, vol: 0.12, vib: [26, 30] });
        },
        // tiro
        pavio: (c, o, t) => {                    // chiado do pavio queimando (estala e chia)
            for (let i = 0; i < 7; i++) ruido(c, o, t + i * 0.02, { tipo: 'highpass', f: [3500 + Math.random() * 3000], dur: 0.04, vol: 0.1 + Math.random() * 0.08, q: 0.8 });
        },
        canhao: (c, o, t) => {                   // "BUM!" de desenho animado
            tom(c, o, t, { type: 'sine', f: [170, 38], dur: 0.45, vol: 0.55, a: 0.004 });
            tom(c, o, t, { type: 'triangle', f: [420, 90], dur: 0.25, vol: 0.25, a: 0.003 });
            ruido(c, o, t, { tipo: 'lowpass', f: [2600, 120], dur: 0.4, vol: 0.4, q: 0.7 });
            tom(c, o, t + 0.02, { type: 'sine', f: [900, 250], dur: 0.12, vol: 0.12 });
        },
        balaVoo: (c, o, t) => tom(c, o, t, { type: 'sine', f: [500, 1500], dur: 0.3, vol: 0.12, vib: [14, 30], lp: 2500 }),
        estouro: (c, o, t) => {                  // barril: estalo de madeira + "plinc" de xilofone
            ruido(c, o, t, { f: [1400], dur: 0.09, vol: 0.55, q: 0.8 });
            ruido(c, o, t, { tipo: 'lowpass', f: [900, 200], dur: 0.18, vol: 0.35 });
            tom(c, o, t, { type: 'triangle', f: [260, 120], dur: 0.14, vol: 0.4 });
            const n = PENTA[Math.floor(Math.random() * PENTA.length)];
            xilofone(c, o, t + 0.03, n, 0.3, 0.3);
            if (Math.random() < 0.5) xilofone(c, o, t + 0.1, n + 4, 0.18, 0.25);
        },
        concha: (c, o, t) => {                   // concha: caquinhos de vidro
            ruido(c, o, t, { tipo: 'highpass', f: [4000], dur: 0.12, vol: 0.3 });
            for (let i = 0; i < 4; i++) tom(c, o, t + i * 0.04, { type: 'sine', f: [nota(90 + Math.floor(Math.random() * 8))], dur: 0.2, vol: 0.14 });
            tom(c, o, t, { type: 'triangle', f: [500, 220], dur: 0.1, vol: 0.25 });
        },
        // moedas e baú
        moeda: (c, o, t) => {
            tom(c, o, t, { type: 'square', f: [1318], dur: 0.07, vol: 0.12, a: 0.002, lp: 5000 });
            tom(c, o, t + 0.07, { type: 'square', f: [1760], dur: 0.22, vol: 0.12, a: 0.002, lp: 5000 });
            tom(c, o, t + 0.07, { type: 'sine', f: [3520], dur: 0.15, vol: 0.05 });
        },
        // taverna e runs
        compra: (c, o, t) => {                   // caixa registradora: "plim-plim" + moedas
            xilofone(c, o, t, 84, 0.3, 0.3); xilofone(c, o, t + 0.09, 91, 0.3, 0.5);
            S.moeda(c, o, t + 0.16);
        },
        gole: (c, o, t) => {                     // "glub glub"
            for (let i = 0; i < 3; i++) tom(c, o, t + i * 0.14, { type: 'sine', f: [260, 120], dur: 0.12, vol: 0.32, lp: 900 });
        },
        raio: (c, o, t) => {                     // estalo elétrico
            ruido(c, o, t, { f: [4000, 1200], dur: 0.18, vol: 0.28, q: 1.5 });
            tom(c, o, t, { type: 'sawtooth', f: [1400, 300], dur: 0.14, vol: 0.12, lp: 3500 });
        },
        hic: (c, o, t) => tom(c, o, t, { type: 'triangle', f: [500, 1100, 700], dur: 0.16, vol: 0.25, lp: 2500 }),
        // dano e fim
        vida: (c, o, t) => {                     // perdeu uma vida: "bonk" + "uóóó" de trombone
            tom(c, o, t, { type: 'triangle', f: [220, 70], dur: 0.16, vol: 0.5 });
            ruido(c, o, t, { tipo: 'lowpass', f: [600], dur: 0.1, vol: 0.3 });
            trombone(c, o, t + 0.12, 233, 175, 0.45, 0.28);
        },
        fimDeJogo: (c, o, t) => {                // trombone triste: "wah wah wah waaaaah"
            trombone(c, o, t, 311, 293, 0.4, 0.3);
            trombone(c, o, t + 0.5, 277, 262, 0.4, 0.3);
            trombone(c, o, t + 1.0, 247, 233, 0.4, 0.3);
            tom(c, o, t + 1.5, { type: 'sawtooth', f: [220, 185, 110], dur: 1.2, vol: 0.3, a: 0.05, lp: 700, q: 3, vib: [6, 9], sustenta: 0.5 });
        },
        fantasmaEntra: () => { },                // risada do Capitão Fantasma (só toca se existir o arquivo)
        maldicao: () => { },                     // golpe + onda da Maldição (só toca se existir o arquivo)
        capangaEstouro: () => { },               // capanga estourando (só toca se existir o arquivo)
        vitoriaVoz: () => { },                   // só toca se existir assets/audio/sfx/vitoriaVoz.mp3
        fimDeJogoVoz: () => { },                 // só toca se existir assets/audio/sfx/fimDeJogoVoz.mp3
        erro: (c, o, t) => tom(c, o, t, { type: 'triangle', f: [260, 170], dur: 0.1, vol: 0.12 }),
        // chefes
        chefeAviso: (c, o, t) => {               // tuba assustadora + apito descendo devagar
            for (let i = 0; i < 3; i++) {
                tom(c, o, t + i * 0.55, { type: 'sawtooth', f: [98, 92], dur: 0.45, vol: 0.34, a: 0.03, lp: 420, q: 1.5 });
                tom(c, o, t + i * 0.55, { type: 'sine', f: [49], dur: 0.45, vol: 0.4, a: 0.02 });
            }
            tom(c, o, t + 0.2, { type: 'sine', f: [1100, 260], dur: 1.6, vol: 0.12, vib: [7, 18], lp: 2000 });
        },
        sereiaEntra: (c, o, t) => {              // harpa subindo + brilho
            const esc = [60, 64, 67, 71, 72, 76, 79, 83, 84, 88];
            esc.forEach((n, i) => tom(c, o, t + i * 0.07, { type: 'sine', f: [nota(n)], dur: 0.7, vol: 0.2, a: 0.004 }));
            tom(c, o, t + 0.75, { type: 'sine', f: [nota(96)], dur: 0.6, vol: 0.1 });
        },
        pocaoLanca: (c, o, t) => {               // "fiuuu" girando
            ruido(c, o, t, { f: [300, 2200, 700], dur: 0.5, vol: 0.5, q: 2.5 });
            tom(c, o, t, { type: 'sine', f: [400, 900], dur: 0.45, vol: 0.08, vib: [14, 30] });
        },
        pocaoSplash: (c, o, t) => {              // "splash" + bolhas
            ruido(c, o, t, { tipo: 'lowpass', f: [3000, 300], dur: 0.45, vol: 0.5 });
            for (let i = 0; i < 6; i++) {
                const f0 = 300 + Math.random() * 400;
                tom(c, o, t + 0.05 + i * 0.07 + Math.random() * 0.03, { type: 'sine', f: [f0, f0 * 2.2], dur: 0.09, vol: 0.18 });
            }
        },
        chefeDano: (c, o, t) => {                // "bonk" cômico
            tom(c, o, t, { type: 'triangle', f: [330, 110], dur: 0.14, vol: 0.45 });
            ruido(c, o, t, { f: [1200], dur: 0.05, vol: 0.2, q: 1.5 });
            tom(c, o, t + 0.05, { type: 'triangle', f: [420, 700, 380], dur: 0.2, vol: 0.12, vib: [20, 20] });
        },
        // Kraken
        krakenEntra: (c, o, t) => {              // trompa grave das profundezas + bolhas subindo
            tom(c, o, t, { type: 'sawtooth', f: [49, 46], dur: 1.6, vol: 0.3, a: 0.2, lp: 300, q: 3, vib: [4, 3] });
            tom(c, o, t, { type: 'sine', f: [36], dur: 1.6, vol: 0.4, a: 0.2 });
            for (let i = 0; i < 8; i++) { const f0 = 250 + Math.random() * 300; tom(c, o, t + 0.6 + i * 0.09, { type: 'sine', f: [f0, f0 * 2.4], dur: 0.08, vol: 0.14 }); }
        },
        apaga: (c, o, t) => {                    // lampião apagando: "fsss"
            ruido(c, o, t, { tipo: 'highpass', f: [5000, 2500], dur: 0.5, vol: 0.3, q: 0.6 });
            tom(c, o, t, { type: 'sine', f: [600, 200], dur: 0.3, vol: 0.08 });
        },
        acende: (c, o, t) => {                   // lampião acendendo: "fwoosh" + brilho
            ruido(c, o, t, { tipo: 'bandpass', f: [300, 1800], dur: 0.4, vol: 0.4, q: 0.8 });
            [76, 83, 88].forEach((n, i) => tom(c, o, t + 0.12 + i * 0.06, { type: 'sine', f: [nota(n)], dur: 0.4, vol: 0.09 }));
        },
        arrancado: (c, o, t) => {                // tentáculo arrancado: "SPLORCH" + rugido
            ruido(c, o, t, { tipo: 'lowpass', f: [1500, 150], dur: 0.35, vol: 0.55 });
            tom(c, o, t, { type: 'sawtooth', f: [120, 50], dur: 0.7, vol: 0.28, lp: 500, vib: [9, 10] });
        },
        // Baleia Branca
        baleiaEntra: (c, o, t) => {              // canto da baleia: gemido longo subindo e descendo
            tom(c, o, t, { type: 'sine', f: [180, 320, 240, 140], dur: 2.0, vol: 0.28, a: 0.25, vib: [5, 8] });
            tom(c, o, t + 0.15, { type: 'triangle', f: [90, 160, 120, 70], dur: 1.9, vol: 0.18, a: 0.3, lp: 700 });
            ruido(c, o, t + 1.4, { tipo: 'lowpass', f: [2200, 300], dur: 0.6, vol: 0.35 });
        },
        esguicho: (c, o, t) => {                 // "PFSHHH" do jato d'água
            ruido(c, o, t, { tipo: 'bandpass', f: [500, 3500, 1800], dur: 0.9, vol: 0.6, q: 0.7 });
            tom(c, o, t, { type: 'sine', f: [70, 45], dur: 0.4, vol: 0.3 });
        },
        mergulho: (c, o, t) => {                 // cauda batendo e afundando
            ruido(c, o, t, { tipo: 'lowpass', f: [2600, 250], dur: 0.6, vol: 0.55 });
            for (let i = 0; i < 6; i++) { const f0 = 200 + Math.random() * 250; tom(c, o, t + 0.25 + i * 0.08, { type: 'sine', f: [f0, f0 * 2], dur: 0.08, vol: 0.12 }); }
        },
        emerge: (c, o, t) => {                   // volta à tona: "SPLASH" grande
            tom(c, o, t, { type: 'sine', f: [60, 110], dur: 0.35, vol: 0.35 });
            ruido(c, o, t + 0.05, { tipo: 'lowpass', f: [4000, 400], dur: 0.7, vol: 0.6 });
        },
        bolha: (c, o, t) => {                    // bolha estourando: "plop"
            const f0 = 500 + Math.random() * 200;
            tom(c, o, t, { type: 'sine', f: [f0, f0 * 2.6], dur: 0.09, vol: 0.35 });
            ruido(c, o, t, { tipo: 'highpass', f: [3000], dur: 0.05, vol: 0.15 });
        },
        // Tartaruga-Ilha
        tartarugaEntra: (c, o, t) => {           // tambores de ilha + ondas
            [0, 0.22, 0.44, 0.58, 0.72].forEach((d, i) => tom(c, o, t + d, { type: 'sine', f: [i % 2 ? 140 : 95, 55], dur: 0.25, vol: 0.45 }));
            ruido(c, o, t + 0.9, { tipo: 'lowpass', f: [1800, 300], dur: 0.8, vol: 0.35 });
            [67, 71, 74].forEach((n, i) => tom(c, o, t + 1.0 + i * 0.12, { type: 'triangle', f: [nota(n)], dur: 0.35, vol: 0.12 }));
        },
        sacode: (c, o, t) => {                   // casco tremendo + folhas das palmeiras
            tom(c, o, t, { type: 'sawtooth', f: [48, 40], dur: 1.0, vol: 0.3, lp: 260, vib: [14, 6] });
            ruido(c, o, t, { tipo: 'highpass', f: [2500, 4000], dur: 1.0, vol: 0.25, q: 0.5 });
        },
        cocoRacha: (c, o, t) => {                // "CRACK" de casca
            ruido(c, o, t, { tipo: 'bandpass', f: [2200, 900], dur: 0.12, vol: 0.6, q: 1.5 });
            tom(c, o, t, { type: 'triangle', f: [420, 180], dur: 0.12, vol: 0.3 });
        },
        cocoEstoura: (c, o, t) => {              // "TOC" oco + respingo
            tom(c, o, t, { type: 'sine', f: [300, 120], dur: 0.16, vol: 0.5 });
            ruido(c, o, t + 0.04, { tipo: 'lowpass', f: [2500, 500], dur: 0.25, vol: 0.3 });
        },
        // Tubarão Acorrentado
        tubaraoEntra: (c, o, t) => {             // rosnado grave subindo + "splash"
            tom(c, o, t, { type: 'sawtooth', f: [55, 80, 50], dur: 1.2, vol: 0.32, a: 0.05, lp: 380, q: 2, vib: [5, 6] });
            tom(c, o, t, { type: 'sine', f: [41, 36], dur: 1.2, vol: 0.4, a: 0.05 });
            ruido(c, o, t + 0.9, { tipo: 'lowpass', f: [2600, 300], dur: 0.5, vol: 0.45 });
        },
        bote: (c, o, t) => {                     // "VUUUSH" da água sendo cortada
            ruido(c, o, t, { f: [400, 2600, 500], dur: 0.7, vol: 0.55, q: 1.2 });
            tom(c, o, t, { type: 'sawtooth', f: [70, 45], dur: 0.6, vol: 0.2, lp: 300 });
        },
        mordida: (c, o, t) => {                  // "NHAC!"
            ruido(c, o, t, { tipo: 'lowpass', f: [1800, 200], dur: 0.12, vol: 0.5 });
            tom(c, o, t, { type: 'square', f: [180, 70], dur: 0.1, vol: 0.22, lp: 1200 });
        },
        ossos: (c, o, t) => {                    // esqueleto quebrando: "tlec-tlec" de ossinhos
            for (let i = 0; i < 4; i++) tom(c, o, t + i * 0.035, { type: 'triangle', f: [1200 + Math.random() * 800, 600], dur: 0.04, vol: 0.2 });
            ruido(c, o, t, { f: [2200], dur: 0.06, vol: 0.25, q: 2 });
        },
        // Caranguejo Guardião
        caranguejoEntra: (c, o, t) => {          // "tlec-tlec-tlec" de patinhas + cascata de moedas
            for (let i = 0; i < 6; i++) tom(c, o, t + i * 0.08, { type: 'triangle', f: [1400, 900], dur: 0.03, vol: 0.18 });
            [84, 88, 91, 96, 100].forEach((n, i) => tom(c, o, t + 0.5 + i * 0.06, { type: 'square', f: [nota(n)], dur: 0.12, vol: 0.07, lp: 5000 }));
            S.boing(c, o, t + 0.35);
        },
        casco: (c, o, t) => {                    // se trancou na carapaça: "clanc" metálico
            tom(c, o, t, { type: 'square', f: [620, 300], dur: 0.12, vol: 0.18, lp: 2500 });
            tom(c, o, t, { type: 'sine', f: [1900], dur: 0.35, vol: 0.08 });
            ruido(c, o, t, { tipo: 'highpass', f: [3000], dur: 0.06, vol: 0.2 });
        },
        // conquistas e livro dos chefes
        conquistas: (c, o, t) => {               // abriu a tela de conquistas: "plin-plin-plin" subindo + brilho de prato
            [72, 76, 79, 84].forEach((n, i) => xilofone(c, o, t + i * 0.07, n, 0.26, 0.4));
            tom(c, o, t + 0.28, { type: 'sine', f: [nota(96)], dur: 0.5, vol: 0.08 });
            prato(c, o, t + 0.26, 0.6, 0.09);
        },
        livroAbre: (c, o, t) => {                // livro velho abrindo: "tum" da capa de couro + folhas + nota misteriosa
            tom(c, o, t, { type: 'sine', f: [140, 70], dur: 0.18, vol: 0.45, a: 0.003 });
            ruido(c, o, t, { tipo: 'lowpass', f: [700, 200], dur: 0.12, vol: 0.3 });
            for (let i = 0; i < 4; i++) ruido(c, o, t + 0.1 + i * 0.06, { tipo: 'bandpass', f: [1200 + i * 500, 3500], dur: 0.12, vol: 0.13, q: 0.8 });
            tom(c, o, t + 0.25, { type: 'sine', f: [nota(69)], dur: 0.9, vol: 0.09, a: 0.05 });
            tom(c, o, t + 0.25, { type: 'sine', f: [nota(76)], dur: 0.9, vol: 0.06, a: 0.08 });
        },
        folha: (c, o, t) => {                    // virar a página: "fssh" de papel
            ruido(c, o, t, { tipo: 'bandpass', f: [900, 4200, 1800], dur: 0.28, vol: 0.22, q: 0.7 });
            ruido(c, o, t + 0.2, { tipo: 'lowpass', f: [800], dur: 0.06, vol: 0.12 });
        },
        vitoria: (c, o, t) => {                  // fanfarra: tá-tá-tá-TÁÁÁ + prato + xilofone
            [[72, 0], [76, 0.16], [79, 0.32]].forEach(([n, d]) => trompete(c, o, t + d, n, 0.14, 0.2));
            trompete(c, o, t + 0.5, 84, 0.9, 0.26); trompete(c, o, t + 0.5, 79, 0.9, 0.18); trompete(c, o, t + 0.5, 76, 0.9, 0.14);
            prato(c, o, t + 0.5, 1.3, 0.3);
            [84, 88, 91, 96].forEach((n, i) => xilofone(c, o, t + 0.55 + i * 0.09, n, 0.2, 0.4));
        }
    };

    // ---------- efeitos gravados (opcional) ----------
    // Se existir  assets/audio/sfx/<nome>.mp3  (ou .ogg/.wav/.m4a), ele toca no lugar do som de código.
    const amostras = {};        // nome -> AudioBuffer | 'nao'
    function carregarAmostra(nome, c) {
        if (amostras[nome] !== undefined) return;
        amostras[nome] = 'nao';
        (async () => {
            for (const ext of EXT) {
                try {
                    const r = await fetch(PASTA + 'sfx/' + nome + '.' + ext);
                    if (!r.ok) continue;
                    amostras[nome] = await c.decodeAudioData(await r.arrayBuffer());
                    return;
                } catch (e) { }
            }
        })();
    }
    function tocarAmostra(nome, c, t, vol) {
        const b = amostras[nome];
        if (!b || b === 'nao') return false;
        const s = c.createBufferSource(); s.buffer = b;
        const g = c.createGain(); g.gain.value = vol == null ? 1 : vol;
        s.connect(g); g.connect(bus); s.start(t);
        return true;
    }

    // ---------- vibração ----------
    // Android: navigator.vibrate. iPhone: o Safari não tem vibração "oficial", mas um interruptor
    // invisível (<input switch>) dá um toque háptico quando é tocado por um gesto do usuário (iOS 17.4+).
    let vibraOn = true, ioLabel = null;
    const VIBRA = { toque: 12, estouro: 20, concha: 26, bolha: 22, cocoRacha: 18, cocoEstoura: 26, chefeDano: 28, vida: 70, pocaoSplash: 40, vitoriaVoz: 60, fimDeJogoVoz: 90, fimDeJogo: 90, vitoria: 60 };
    function vibrar(ms) {
        if (!vibraOn) return;
        try { if (navigator.vibrate) { navigator.vibrate(ms); return; } } catch (e) { }
        try {
            if (!ioLabel) {
                ioLabel = document.createElement('label');
                ioLabel.style.cssText = 'position:fixed;left:-200px;top:-200px;opacity:0;pointer-events:none';
                const i = document.createElement('input'); i.type = 'checkbox'; i.setAttribute('switch', '');
                ioLabel.appendChild(i); document.body.appendChild(ioLabel);
            }
            ioLabel.click();
        } catch (e) { }
    }
    function ligarVibracao(v) { vibraOn = !!v; }

    // ---------- tocar ----------
    function tocar(nome, opc) {
        if (VIBRA[nome]) vibrar(VIBRA[nome]);
        if (!ligado() || !S[nome]) return;
        const c = criar(); if (!c) return;
        if (c.state === 'suspended') c.resume();
        const agora = c.currentTime;
        const minimo = (opc && opc.espera) || 0.035;      // não deixa o mesmo som disparar de novo em menos de ~35 ms
        if (ultimo[nome] != null && agora - ultimo[nome] < minimo) return;
        ultimo[nome] = agora;
        carregarAmostra(nome, c);
        if (tocarAmostra(nome, c, agora)) return;
        try { S[nome](c, bus, agora + 0.005); } catch (e) { }
    }
    // moedas: cada uma seguida soa um pouco mais aguda (sobe a escala)
    let moedaSeq = 0, moedaT = 0;
    function moeda() {
        if (!ligado()) return;
        const c = criar(); if (!c) return;
        if (c.state === 'suspended') c.resume();
        const agora = c.currentTime;
        if (agora - moedaT > 0.6) moedaSeq = 0;
        moedaT = agora;
        const k = Math.pow(2, Math.min(moedaSeq, 8) / 12 * 2);
        moedaSeq++;
        carregarAmostra('moeda', c);
        if (amostras.moeda && amostras.moeda !== 'nao') { const sr = c.createBufferSource(); sr.buffer = amostras.moeda; sr.playbackRate.value = k; sr.connect(bus); sr.start(agora); return; }
        tom(c, bus, agora, { type: 'square', f: [1318 * k], dur: 0.07, vol: 0.1, a: 0.002, lp: 5000 });
        tom(c, bus, agora + 0.07, { type: 'square', f: [1760 * k], dur: 0.2, vol: 0.1, a: 0.002, lp: 5000 });
    }

    // iPhone: o áudio só liga depois do primeiro toque na tela
    // iPhone: o áudio só liga depois de um toque "de verdade" (soltar o dedo), e o botão lateral de
    // silenciar também cala o Web Audio. Os dois truques abaixo resolvem isso.
    // iPhone: cada faixa de música só pode tocar depois de ter sido "ligada" por um toque seu.
    // Então, no primeiro toque, ligamos as três (mudas) e pausamos as que não são a atual.
    let faixasLiberadas = false;
    function liberarFaixas() {
        if (faixasLiberadas || !ac) return;
        faixasLiberadas = true;
        ['menu', 'jogo', 'chefe'].forEach(n => {
            const f = faixa(n);
            if (f.falhou) return;
            ligaNo(f);
            if (f.g) f.g.gain.value = 0;
            f.el.play().then(() => { if (tocando !== n) f.el.pause(); }).catch(() => { faixasLiberadas = false; });
            if (LOOPS[n] && f.no) { const e2 = segundo(f); e2.play().then(() => { if (!(f.prep && tocando === n)) e2.pause(); }).catch(() => { }); }   // libera o 2º tocador também (iPhone)
        });
    }
    let mudoEl = null;
    function destravar() {
        const c = criar(); if (!c) return;
        // 1) iOS 17+: trata o jogo como "reprodução de mídia" (ignora o botão de silenciar)
        try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { }
        // 2) iOS antigo: um <audio> mudo em loop também troca a categoria de áudio
        if (!mudoEl) {
            try {
                // 1 segundo de quase-silêncio (arquivo WAV de verdade, gerado aqui)
                const n = 8000, buf = new ArrayBuffer(44 + n * 2), dv = new DataView(buf);
                const w = (o, t) => { for (let i = 0; i < t.length; i++) dv.setUint8(o + i, t.charCodeAt(i)); };
                w(0, 'RIFF'); dv.setUint32(4, 36 + n * 2, true); w(8, 'WAVEfmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true);
                dv.setUint16(22, 1, true); dv.setUint32(24, 8000, true); dv.setUint32(28, 16000, true); dv.setUint16(32, 2, true);
                dv.setUint16(34, 16, true); w(36, 'data'); dv.setUint32(40, n * 2, true);
                for (let i = 0; i < n; i++) dv.setInt16(44 + i * 2, (i % 2 ? 1 : -1), true);   // ruído de 1/32768 (inaudível)
                mudoEl = new Audio(URL.createObjectURL(new Blob([buf], { type: 'audio/wav' })));
                mudoEl.loop = true; mudoEl.setAttribute('playsinline', ''); mudoEl.setAttribute('webkit-playsinline', '');
            } catch (e) { mudoEl = null; }
        }
        if (mudoEl && mudoEl.paused) mudoEl.play().catch(() => { });
        precarregar();
        if (c.state !== 'running') c.resume().catch(() => { });
        // toca um instante de silêncio (truque do iOS)
        try { const b = c.createBuffer(1, 1, 22050), src = c.createBufferSource(); src.buffer = b; src.connect(c.destination); src.start(0); } catch (e) { }
        liberarFaixas();
        if (c.state === 'running' && !destravado) { destravado = true; tocarMusicaPendente(); }
        else if (!destravado) c.resume().then(() => { if (c.state === 'running' && !destravado) { destravado = true; tocarMusicaPendente(); } }).catch(() => { });
    }
    // tenta destravar em qualquer toque/clique até funcionar (o iPhone aceita ao soltar o dedo)
    ['touchend', 'pointerup', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, () => { if (!destravado || (ac && ac.state !== 'running')) { destravado = false; destravar(); } }, { passive: true }));
    // ao voltar para o app, o iOS pode ter suspendido o áudio
    document.addEventListener('visibilitychange', () => { if (!document.hidden && ac && ac.state !== 'running') ac.resume().catch(() => { }); });

    // ---------- música (arquivos que você traz) ----------
    const faixas = {};         // nome -> { el, no, falhou, ext }
    let querendo = null;       // faixa pedida
    let tocando = null;
    let volAlvo = 1;           // 0..1 (abaixa durante o pause)
    let fadeId = null;

    function faixa(nome) {
        let f = faixas[nome];
        if (f) return f;
        f = faixas[nome] = { el: null, no: null, falhou: false, i: 0, vol: 0 };
        const el = new Audio();
        el.loop = true; el.preload = 'auto'; el.crossOrigin = 'anonymous';
        const tenta = () => { if (f.i >= EXT.length) { f.falhou = true; return; } el.src = PASTA + 'musica-' + nome + '.' + EXT[f.i]; };
        el.addEventListener('error', () => { f.i++; tenta(); });
        if (LOOPS[nome]) el.loop = false;        // estas fazem a emenda sozinhas (LOOPS)
        el.addEventListener('ended', () => { if (LOOPS[nome] && tocando === nome) { el.currentTime = LOOPS[nome].ini; el.play().catch(() => { }); } });
        f.el = el; tenta();
        return f;
    }
    function ligaNo(f) {
        if (f.no || !ac) return;
        try {
            f.no = ac.createMediaElementSource(f.el); f.g = ac.createGain(); f.g.gain.value = 0;
            f.ga = ac.createGain(); f.no.connect(f.ga); f.ga.connect(f.g); f.g.connect(busMusica);
            f.ativo = f.el;
        }
        catch (e) { f.no = null; }
    }

    // ---------- emenda perfeita da música (sem parecer que recomeça) ----------
    // Em vez de voltar para o 0:00, a música pula de 'fim' para 'ini': dois trechos iguais da música,
    // então a emenda não se percebe. Usa 2 tocadores: o segundo já começa tocando mudo um pouco antes,
    // e na hora certa um vira o volume para o outro (como um DJ trocando de disco).
    const LOOPS = {
        menu: { ini: 6.32, fim: 83.82 }       // musica-menu.mp3: o trecho em 83.82 s é igual ao de 6.32 s
    };
    const LOOP_PREPARA = 1.2;                 // segundos antes do fim para ligar o 2º tocador (mudo)
    const LOOP_TROCA = 0.08;                  // duração da troca de volume (s)
    function segundo(f) {                     // 2º tocador da mesma faixa
        if (f.el2) return f.el2;
        const el2 = new Audio(); el2.preload = 'auto'; el2.crossOrigin = 'anonymous';
        el2.src = f.el.currentSrc || f.el.src;
        try { f.no2 = ac.createMediaElementSource(el2); f.gb = ac.createGain(); f.gb.gain.value = 0; f.no2.connect(f.gb); f.gb.connect(f.g); }
        catch (e) { f.no2 = null; }
        f.el2 = el2;
        return el2;
    }
    function pausaFaixa(f) { f.el.pause(); if (f.el2) f.el2.pause(); f.prep = false; }
    function ganhoDe(f, el) { return el === f.el ? f.ga : f.gb; }
    setInterval(() => {
        const f = tocando && faixas[tocando], L = tocando && LOOPS[tocando];
        if (!f || !L || !f.no || !f.ativo || f.ativo.paused) return;
        const a = f.ativo, t = a.currentTime;
        if (t > L.fim + 0.5) { a.currentTime = L.ini; return; }            // (se perdeu a hora, volta direto)
        const outro = a === f.el ? segundo(f) : f.el;
        if (!f.no2 && outro !== f.el) return;                              // sem 2º tocador: deixa o loop normal
        const esperado = L.ini - (L.fim - t);                              // onde o outro deveria estar agora
        if (!f.prep && t >= L.fim - LOOP_PREPARA && t < L.fim) {
            ganhoDe(f, outro).gain.value = 0;
            try { outro.currentTime = Math.max(0, esperado); } catch (e) { }
            outro.play().catch(() => { });
            f.prep = true; f.ajustou = false;
            return;
        }
        if (f.prep && !f.ajustou && t >= L.fim - 0.4) {                    // corrige o atraso do play()
            if (Math.abs(outro.currentTime - esperado) > 0.025) { try { outro.currentTime = esperado; } catch (e) { } }
            f.ajustou = true;
        }
        if (f.prep && t >= L.fim - LOOP_TROCA / 2) {                       // troca de tocador
            const agora = ac.currentTime, gA = ganhoDe(f, a), gO = ganhoDe(f, outro);
            gA.gain.cancelScheduledValues(agora); gA.gain.setValueAtTime(gA.gain.value, agora); gA.gain.linearRampToValueAtTime(0, agora + LOOP_TROCA);
            gO.gain.cancelScheduledValues(agora); gO.gain.setValueAtTime(gO.gain.value, agora); gO.gain.linearRampToValueAtTime(1, agora + LOOP_TROCA);
            f.ativo = outro; f.prep = false;
            setTimeout(() => { if (f.ativo !== a) a.pause(); }, LOOP_TROCA * 1000 + 120);
        }
    }, 15);
    function tocarMusicaPendente() { musica(querendo, true); }
    function musica(nome, forca) {
        if (!forca && nome === querendo) return;
        querendo = nome;
        if (!destravado) return;
        const c = criar(); if (!c) return;
        const alvo = ligado() ? nome : null;
        if (alvo === tocando && !forca) return;
        const antiga = tocando && faixas[tocando];
        tocando = alvo;
        let nova = null;
        if (alvo) {
            nova = faixa(alvo);
            if (!nova.falhou) {
                ligaNo(nova);
                if (nova.el.paused && (!nova.el2 || nova.el2.paused)) {
                    pausaFaixa(nova); nova.ativo = nova.el;
                    if (nova.ga) { nova.ga.gain.cancelScheduledValues(0); nova.ga.gain.value = 1; }
                    if (nova.gb) { nova.gb.gain.cancelScheduledValues(0); nova.gb.gain.value = 0; }
                    try { nova.el.currentTime = 0; } catch (e) { } nova.el.play().catch(() => { });
                }
            }
        }
        // troca suave (fade) entre as faixas
        if (fadeId) clearInterval(fadeId);
        const ini = performance.now();
        fadeId = setInterval(() => {
            const u = Math.min(1, (performance.now() - ini) / 900);
            if (antiga && antiga.g) antiga.g.gain.value = (1 - u) * volAlvo;
            if (nova && nova.g) nova.g.gain.value = u * volAlvo;
            else if (nova && nova.el && !nova.no) nova.el.volume = u * volAlvo;      // (reserva)
            if (u >= 1) {
                clearInterval(fadeId); fadeId = null;
                if (antiga && antiga !== nova) pausaFaixa(antiga);
            }
        }, 40);
    }
    function volumeMusica(v) {          // 0..1 (ex.: 0.3 durante o pause)
        volAlvo = v;
        const f = tocando && faixas[tocando];
        if (f && f.g && !fadeId) f.g.gain.value = v;
    }
    function ligarDesligar() {          // chamado quando o botão de som muda
        musica(querendo, true);
    }

    // ---------- para testar sem ouvir: renderiza um som e mede ----------
    function medir(nome, seg) {
        const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
        const oc = new OC(1, 44100 * (seg || 2), 44100);
        const mix = oc.createGain(); mix.connect(oc.destination);
        S[nome](oc, mix, 0.01);
        return oc.startRendering().then(buf => {
            const d = buf.getChannelData(0); let pico = 0, soma = 0, ult = 0;
            for (let i = 0; i < d.length; i++) { const a = Math.abs(d[i]); if (a > pico) pico = a; soma += d[i] * d[i]; if (a > 0.01) ult = i; }
            return { nome, pico: +pico.toFixed(3), rms: +Math.sqrt(soma / d.length).toFixed(4), fim: +(ult / 44100).toFixed(2) };
        });
    }

    // carrega de uma vez todos os efeitos gravados (assim o primeiro toque já usa o arquivo)
    function precarregar() { const c = criar(); if (c) Object.keys(S).forEach(n => carregarAmostra(n, c)); }
    // duração (s) de um efeito: do arquivo gravado, ou uma estimativa do som de código
    function duracao(nome) { const b = amostras[nome]; return (b && b !== 'nao') ? b.duration : (nome === 'fimDeJogo' ? 2.4 : 0.5); }

    function temAmostra(nome) { const b = amostras[nome]; return !!b && b !== 'nao'; }

    function estadoMusica() { return { querendo, tocando, tocandoAgora: Object.keys(faixas).filter(k => faixas[k].el && !faixas[k].el.paused), falhou: Object.keys(faixas).filter(k => faixas[k].falhou) }; }

    return { _faixa: n => faixas[n], estadoMusica, vibrar, ligarVibracao, temAmostra, precarregar, duracao, tocar, moeda, musica, volumeMusica, destravar, ligarDesligar, medir, nomes: () => Object.keys(S) };
})();
