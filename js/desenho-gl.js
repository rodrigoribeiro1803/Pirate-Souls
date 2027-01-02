'use strict';
// ============================================================
// DESENHO EM WEBGL: é o jeito padrão de desenhar desde a v1.1.227 (31-12-2026).
// O jogo continua dando as mesmas ordens de sempre (ctx.drawImage, ctx.fill, ctx.arc...). Aqui elas são juntadas em pacotes e
// entregues de uma vez à placa de vídeo no fim do quadro, em vez de uma por uma.
// Volta sozinho para o canvas 2D se o aparelho não tiver WebGL 2, se a placa falhar, ou aberto direto do computador (file:).
//   ?normal = força o canvas 2D        ?webgl = força o WebGL (até em computador sem placa)        ?medidor = mostra quadros por segundo, tempo do código e bateria (vale nos dois modos)
// ============================================================
const GLD = { forca: /[?&]webgl\b/.test(location.search), ligado: false };
GLD.quer = location.protocol !== 'file:' && !/[?&]normal\b/.test(location.search) && !!window.WebGL2RenderingContext;
try { if (sessionStorage.getItem('pirateSemGL')) GLD.quer = false; } catch (e) { }
// a placa falhou de vez: recarrega no jeito antigo (vale até fechar o jogo; na próxima abertura tenta de novo)
GLD.desiste = () => { try { sessionStorage.setItem('pirateSemGL', '1'); if (sessionStorage.getItem('pirateSemGL')) location.reload(); } catch (e) { } };

if (GLD.quer) (() => {
    const P2 = CanvasRenderingContext2D.prototype;
    // --- versões: toda telinha 2D guarda um número que sobe quando alguém desenha nela (só então a placa recebe a cópia nova) ---
    for (const m of ['drawImage', 'fill', 'stroke', 'fillRect', 'clearRect', 'strokeRect', 'fillText', 'strokeText', 'putImageData']) {
        const era = P2[m];
        P2[m] = m === 'drawImage' ? function (im) {
            if (GLD.ligado && im === GLD.cv) GLD.antesDaFoto();
            this.canvas._v = (this.canvas._v || 0) + 1; return era.apply(this, arguments);
        } : function () { this.canvas._v = (this.canvas._v || 0) + 1; return era.apply(this, arguments); };
    }
    const D1 = WebGLRenderingContext.prototype, d1 = D1.drawArrays;       // as peças que já usam WebGL (livros e loja)
    D1.drawArrays = function (a, b, c) { this.canvas._v = (this.canvas._v || 0) + 1; return d1.call(this, a, b, c); };
    // --- degradês: guarda a receita junto do objeto ---
    for (const [m, tipo] of [['createLinearGradient', 0], ['createRadialGradient', 1]]) {
        const era = P2[m];
        P2[m] = function (...a) { const g = era.apply(this, a); g._t = tipo; g._p = a; g._s = []; g._k = ''; return g; };
    }
    const poe = CanvasGradient.prototype.addColorStop;
    CanvasGradient.prototype.addColorStop = function (p, c) { poe.call(this, p, c); if (this._s) { this._s.push([+p, c]); this._k += p + c + ';'; } };
    // --- Path2D: guarda os passos ---
    const PN = window.Path2D;
    window.Path2D = class extends PN {
        constructor(o) { super(o); this._c = o && o._c ? o._c.slice() : []; }
    };
    for (const m of ['moveTo', 'lineTo', 'closePath', 'arc', 'arcTo', 'ellipse', 'rect', 'roundRect', 'quadraticCurveTo', 'bezierCurveTo'])
        if (PN.prototype[m]) window.Path2D.prototype[m] = function (...a) { this._c.push([m, a]); return PN.prototype[m].apply(this, a); };
})();

class DesenhoGL {
    constructor(cv) {
        this.canvas = cv;
        const g = this.g = cv.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: true, premultipliedAlpha: true, powerPreference: 'low-power', failIfMajorPerformanceCaveat: !GLD.forca });
        if (!g) throw new Error('sem webgl2'); GLD.pegou = true;
        this.aux = document.createElement('canvas').getContext('2d');           // mede textos e entende cores
        this.rasc = document.createElement('canvas'); this.rg = this.rasc.getContext('2d');   // rascunho de textos e sombras
        this.V = new ArrayBuffer(20 * 60000); this.vf = new Float32Array(this.V); this.vu = new Uint32Array(this.V); this.nv = 0;
        this.I = new Uint32Array(120000); this.ni = 0;
        this.cmds = []; this.cores = new Map(); this.fontes = new WeakMap(); this.lista = new Set(); this.textos = new Map();
        this.bytes = 0; this.quadro = 0; this.lote = 1; this.vivo = false; this.marcado = false; this.conta = { ordens: 0, pacotes: 0, envios: 0 };
        this.pilha = []; this.zera();
        this.sub = []; this.at = null; this.forma = null; this.px = this.py = 0;
        this.liga();
        cv.addEventListener('webglcontextlost', e => {
            e.preventDefault(); this.morto = true; clearTimeout(this.espera);
            const confere = () => { if (!this.morto) return; if (document.hidden) this.espera = setTimeout(confere, 3000); else GLD.desiste(); };   // não voltou em 5 s com o jogo aberto
            this.espera = setTimeout(confere, 5000);
        });
        cv.addEventListener('webglcontextrestored', () => { this.morto = false; clearTimeout(this.espera); try { this.liga(); } catch (e) { GLD.desiste(); } });
    }
    zera() {
        this.a = 1; this.b = 0; this.c = 0; this.d = 1; this.e = 0; this.f = 0;
        this.al = 1; this.fs = '#000000'; this.ss = '#000000'; this.lw = 1; this.cap = 'butt'; this.join = 'miter'; this.ml = 10; this.gco = 0;
        this.ft = '10px sans-serif'; this.ta = 'left'; this.tb = 'alphabetic'; this.dash = null; this.dofs = 0;
        this.sb = 0; this.sc = 'rgba(0,0,0,0)'; this.sx = 0; this.sy = 0; this.clp = null; this.filter = 'none'; this.suave = true;
    }
    // ---------- placa de vídeo ----------
    liga() {
        const g = this.g;
        const faz = (vs, fs, us) => {
            const p = g.createProgram();
            for (const [t, c] of [[g.VERTEX_SHADER, vs], [g.FRAGMENT_SHADER, fs]]) {
                const s = g.createShader(t); g.shaderSource(s, '#version 300 es\n' + c); g.compileShader(s);
                if (!g.getShaderParameter(s, g.COMPILE_STATUS) && !g.isContextLost()) throw new Error(g.getShaderInfoLog(s)); g.attachShader(p, s);
            }
            g.bindAttribLocation(p, 0, 'p'); g.bindAttribLocation(p, 1, 't'); g.bindAttribLocation(p, 2, 'k'); g.linkProgram(p); g.useProgram(p);
            const o = { p: p }; for (const n of us) o[n] = g.getUniformLocation(p, n); g.uniform1i(o.im, 0); if (o.mp) g.uniform1i(o.mp, 1); return o;
        };
        const VS = `in vec2 p;in vec2 t;in vec4 k;uniform vec2 tela;out highp vec2 v;out mediump vec4 q;out highp vec2 z;
void main(){v=t;q=k;z=p;gl_Position=vec4(p.x/tela.x*2.-1.,1.-p.y/tela.y*2.,0.,1.);}`;
        const TOPO = `precision mediump float;in highp vec2 v;in vec4 q;in highp vec2 z;uniform sampler2D im;out vec4 o;`;
        const REC = `uniform highp vec4 ra;uniform highp vec4 rb;uniform highp float raio;
float rec(){highp vec2 c=vec2(ra.x*z.x+ra.z*z.y+rb.x,ra.y*z.x+ra.w*z.y+rb.y);
highp vec2 h=abs(c)-vec2(rb.z,rb.w)+raio;highp float d=length(max(h,0.))+min(max(h.x,h.y),0.)-raio;return clamp(.5-d/max(fwidth(d),1e-6),0.,1.);}`;
        const RAD = `uniform highp vec4 gr;uniform highp vec4 gf;
vec4 cor(){highp vec2 d=v;highp float t;
if(gf.w<.5)t=(length(d)-gr.x)/(gr.y-gr.x);
else{highp vec2 e=gf.xy;highp float D=gr.y-gr.x,a=dot(e,e)-D*D,b=dot(d,e)+gr.x*D,c=dot(d,d)-gr.x*gr.x,s=b*b-a*c;if(s<0.)return vec4(0.);s=sqrt(s);
t=abs(a)<1e-6?c/(2.*b):max((b+s)/a,(b-s)/a);if(gr.x+t*D<0.)return vec4(0.);}
return texture(im,vec2((clamp(t,0.,1.)*255.+.5)/256.,gf.z));}`;
        // dois quadros vizinhos da mesma folha misturados na proporção certa (vivoLiso)
        const MIS = `uniform highp vec4 gr;vec4 cor(){return mix(texture(im,v),texture(im,v+gr.xy),gr.z);}`;
        // a arte entortada pelo mapa de movimento (a mesma conta de vida-lisa.js)
        const ENT = `uniform sampler2D mp;uniform highp vec4 gr;uniform highp vec4 gf;
vec3 m(float n){return (texture(mp,vec2(v.x,(clamp(v.y,.006,.994)+n)/4.)).rgb*255.-128.)*(12./127.);}
vec4 cor(){vec3 A=m(0.),B=m(1.),C=m(2.);float l=m(3.).r,a=gr.w,f=gr.z;highp vec2 s=gr.xy;vec4 w=gf;
highp vec2 d=vec2(A.r*w.x+A.g*w.y+B.g*w.z+B.b*w.w,A.b*w.x+B.r*w.y+C.r*w.z+C.g*w.w)*a;highp vec2 u=(v*(s+2.*f)-f-d)/s;
highp vec2 k=clamp(u*s+.5,0.,1.)*clamp((1.-u)*s+.5,0.,1.);vec4 c=texture(im,u)*k.x*k.y;return vec4(min(c.rgb*(1.+(C.b*w.x+l*w.y)/24.*a),c.a),c.a);}`;
        const U = ['im', 'tela', 'ra', 'rb', 'raio', 'gr', 'gf', 'mp'];
        this.pr = [faz(VS, TOPO + 'void main(){o=texture(im,v)*q;}', U), faz(VS, TOPO + REC + 'void main(){o=texture(im,v)*q*rec();}', U),
            faz(VS, TOPO + RAD + 'void main(){o=cor()*q;}', U), faz(VS, TOPO + RAD + REC + 'void main(){o=cor()*q*rec();}', U),
            faz(VS, TOPO + MIS + 'void main(){o=cor()*q;}', U), faz(VS, TOPO + MIS + REC + 'void main(){o=cor()*q*rec();}', U),
            faz(VS, TOPO + ENT + 'void main(){o=cor()*q;}', U), faz(VS, TOPO + ENT + REC + 'void main(){o=cor()*q*rec();}', U),
            faz(VS, TOPO + 'uniform highp vec4 gr;uniform highp vec4 gf;void main(){highp float d=length(z-gr.xy)/gr.z;o=vec4(mix(texture(im,v).rgb,gf.rgb,gr.w*clamp(1.-d,0.,1.)),1.);}', U)];
        this.vao = g.createVertexArray(); g.bindVertexArray(this.vao);
        this.vb = g.createBuffer(); this.ib = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, this.vb); g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, this.ib);
        g.enableVertexAttribArray(0); g.enableVertexAttribArray(1); g.enableVertexAttribArray(2);
        g.vertexAttribPointer(0, 2, g.FLOAT, false, 20, 0); g.vertexAttribPointer(1, 2, g.FLOAT, false, 20, 8); g.vertexAttribPointer(2, 4, g.UNSIGNED_BYTE, true, 20, 16);
        g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL, g.NONE);
        g.disable(g.DEPTH_TEST); g.disable(g.CULL_FACE); g.disable(g.DITHER);
        this.maxT = g.getParameter(g.MAX_TEXTURE_SIZE);
        // álbum: muitas telinhas pequenas numa textura só, para irem no mesmo pacote. O 1º quadradinho é branco (cores lisas)
        for (const F of this.lista) F.t = null; this.lista.clear(); this.fontes = new WeakMap(); this.textos.clear(); this.bytes = 0;
        this.album = []; this.albumNovo();
        this.rampa = g.createTexture(); this.rampas = new Map(); this.rampaN = 0; g.bindTexture(g.TEXTURE_2D, this.rampa);
        g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, 256, 256, 0, g.RGBA, g.UNSIGNED_BYTE, null); this.filtro(g.LINEAR);
        this.cmds.length = 0; this.nv = this.ni = 0; this.pend = null;
    }
    filtro(min) {
        const g = this.g; g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, min); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
    }
    albumNovo() {
        const g = this.g, A = { t: g.createTexture(), x: 6, y: 0, h: 6 }; g.bindTexture(g.TEXTURE_2D, A.t);
        g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, 2048, 2048, 0, g.RGBA, g.UNSIGNED_BYTE, null); this.filtro(g.LINEAR);
        if (!this.branco) { const b = this.branco = document.createElement('canvas'); b.width = b.height = 4; const q = b.getContext('2d'); q.fillStyle = '#fff'; q.fillRect(0, 0, 4, 4); }
        g.texSubImage2D(g.TEXTURE_2D, 0, 0, 0, g.RGBA, g.UNSIGNED_BYTE, this.branco); this.album.push(A); this.bA = A; return A;
    }
    albumLugar(w, h) {   // prateleiras; cada peça tem 1 pixel vazio em volta
        let A = this.album[this.album.length - 1]; w += 2; h += 2;
        if (A.x + w > 2048) { A.x = 0; A.y += A.h; A.h = 0; }
        if (A.y + h > 2048) {
            if (this.album.length >= 3) { this.solta(); for (const B of this.album) this.g.deleteTexture(B.t); this.album = []; for (const F of this.lista) if (F.alb) { this.lista.delete(F); F.t = null; } this.textos.clear(); this.zerouAlbum = (this.zerouAlbum || 0) + 1; }
            A = this.albumNovo(); if (A.x + w > 2048) { A.x = 0; A.y += A.h; A.h = 0; }
        }
        const l = { A: A, x: A.x + 1, y: A.y + 1 }; A.x += w; A.h = Math.max(A.h, h); return l;
    }
    // textura de uma imagem ou telinha: {t, u0, v0, ku, kv} (coordenada = origem + pixel * k)
    fonte(im, mip) {
        let F = this.fontes.get(im); const g = this.g, tela = im instanceof HTMLCanvasElement, w = tela ? im.width : im.naturalWidth || im.width, h = tela ? im.height : im.naturalHeight || im.height;
        if (!w || !h) return null;
        const v = tela ? im._v || 0 : im.currentSrc || im.src || 0;
        if (F && F.t && F.v === v && F.w === w && F.h === h) { F.q = this.quadro; if (mip && !F.mip && !F.alb && !F.muda) { g.bindTexture(g.TEXTURE_2D, F.t); g.generateMipmap(g.TEXTURE_2D); this.filtro(g.LINEAR_MIPMAP_LINEAR); F.mip = true; } return F; }
        if (!F) { F = { t: null, vezes: 0 }; this.fontes.set(im, F); }
        const novo = !F.t || F.w !== w || F.h !== h; if (F.t && F.v !== v) F.vezes++;
        if (F.v !== v) F.oc = undefined;
        F.w = w; F.h = h; F.v = v; this.conta.envios++;
        if (tela && F.vezes < 2 && h <= 256 && w <= 1024 && w * h <= 200000) {            // pequena e parada: vai para o álbum
            if (F.t && !F.alb) { this.lixo(F.t); this.bytes -= F.by; }
            const l = this.albumLugar(w, h); g.bindTexture(g.TEXTURE_2D, l.A.t); g.texSubImage2D(g.TEXTURE_2D, 0, l.x, l.y, g.RGBA, g.UNSIGNED_BYTE, im);
            F.t = l.A.t; F.alb = true; F.by = 0; F.ku = F.kv = 1 / 2048; F.u0 = l.x / 2048; F.v0 = l.y / 2048;
        } else {
            F.muda = tela && F.vezes >= 2;
            // ainda vai ser usada neste quadro com o desenho antigo: usa outra textura
            const usada = F.t && !F.alb && F.q === this.quadro && this.cmds.some(c => c.t === F.t);
            if (novo || F.alb || usada) {
                if (F.t && !F.alb) { this.lixo(F.t); this.bytes -= F.by; }
                F.t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, F.t); this.filtro(g.LINEAR); F.by = w * h * 4; this.bytes += F.by;
            } else g.bindTexture(g.TEXTURE_2D, F.t);
            g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im);
            F.mip = false; if (mip && !F.muda) { g.generateMipmap(g.TEXTURE_2D); this.filtro(g.LINEAR_MIPMAP_LINEAR); F.mip = true; } else this.filtro(g.LINEAR);
            F.alb = false; F.ku = 1 / w; F.kv = 1 / h; F.u0 = F.v0 = 0;
        }
        F.q = this.quadro; this.lista.add(F); return F;
    }
    lixo(t) { (this.velhas || (this.velhas = [])).push(t); }
    // ---------- pacotes ----------
    nota() { if (!this.marcado) { this.marcado = true; queueMicrotask(() => { this.solta(); this.marcado = false; this.vivo = false; this.fim(); }); } this.vivo = true; }
    cmd(tipo, prog, t, mist, clp, ex) {   // devolve o pacote aberto (junta com o anterior se for igual)
        if (clp && clp.livre && clp.lote !== this.lote) this.recorta(clp);
        const u = this.pend; this.conta.ordens++;
        if (u && u.tipo === tipo && tipo === 0 && u.prog === prog && u.t === t && u.mist === mist && u.clp === clp && u.ex === ex) return u;
        const c = { tipo: tipo, prog: prog, t: t, mist: mist, clp: clp, ex: ex, i0: this.ni, n: 0 }; this.cmds.push(c); this.pend = c; this.nota(); return c;
    }
    cabe(v, i) {
        if (this.nv + v > this.vf.length / 5) { const n = new ArrayBuffer(Math.max(this.V.byteLength * 2, (this.nv + v) * 20)); new Uint32Array(n).set(this.vu); this.V = n; this.vf = new Float32Array(n); this.vu = new Uint32Array(n); }
        if (this.ni + i > this.I.length) { const n = new Uint32Array(Math.max(this.I.length * 2, this.ni + i)); n.set(this.I); this.I = n; }
    }
    v(x, y, u, w, k) { const o = this.nv * 5, f = this.vf; f[o] = x; f[o + 1] = y; f[o + 2] = u; f[o + 3] = w; this.vu[o + 4] = k; return this.nv++; }
    solta() {
        const g = this.g, C = this.cmds; this.pend = null; if (!C.length && !this.limpa) return; this.lote++; if (this.morto || g.isContextLost()) { C.length = 0; this.limpa = null; this.nv = this.ni = 0; return; }
        const L = this.canvas.width, A = this.canvas.height;
        g.bindVertexArray(this.vao); g.bindBuffer(g.ARRAY_BUFFER, this.vb); g.bufferData(g.ARRAY_BUFFER, this.vf.subarray(0, this.nv * 5), g.STREAM_DRAW);
        g.bufferData(g.ELEMENT_ARRAY_BUFFER, this.I.subarray(0, this.ni), g.STREAM_DRAW);
        g.viewport(0, 0, L, A); g.activeTexture(g.TEXTURE0); g.stencilMask(0xff);
        let pr = null, tx = null, mi = -1, cl, st = this.stAgora = null, sts = false; g.disable(g.SCISSOR_TEST); g.disable(g.STENCIL_TEST); g.enable(g.BLEND); cl = null;
        if (this.limpa) { const k = this.limpa; this.limpa = null; g.clearColor(k[0], k[1], k[2], 1); g.clear(g.COLOR_BUFFER_BIT); }
        const usa = i => { const p = this.pr[i]; if (p !== pr) { pr = p; g.useProgram(p.p); if (p.L !== L || p.A !== A) { g.uniform2f(p.tela, L, A); p.L = L; p.A = A; } } return p; };
        const pinta = (i0, n) => { g.drawElements(g.TRIANGLES, n, g.UNSIGNED_INT, i0 * 4); this.conta.pacotes++; };
        for (const c of C) {
            if (c.clp !== cl) {
                const r = c.clp; if (r) { g.enable(g.SCISSOR_TEST); g.scissor(r.x0, A - r.y1, Math.max(0, r.x1 - r.x0), Math.max(0, r.y1 - r.y0)); } else g.disable(g.SCISSOR_TEST);
                cl = r;
                if (r && r.st && r.st !== st) {      // recorte de forma livre: marca no estêncil
                    st = r.st; usa(0); g.enable(g.STENCIL_TEST); g.stencilMask(0xff); g.clearStencil(0); g.clear(g.STENCIL_BUFFER_BIT); g.colorMask(false, false, false, false);
                    st.forEach((p, i) => {
                        g.stencilMask(0x7f); g.stencilFunc(g.EQUAL, i ? 0x80 : 0, 0x80);
                        if (p.par) g.stencilOp(g.KEEP, g.KEEP, g.INVERT); else { g.stencilOpSeparate(g.FRONT, g.KEEP, g.KEEP, g.INCR_WRAP); g.stencilOpSeparate(g.BACK, g.KEEP, g.KEEP, g.DECR_WRAP); }
                        pinta(p.i0, p.n); g.stencilMask(0xff); g.stencilFunc(g.NOTEQUAL, 0x80, 0x7f); g.stencilOp(g.ZERO, g.ZERO, g.REPLACE); pinta(p.q0, 6);
                    });
                    g.colorMask(true, true, true, true);
                }
                sts = !!(r && r.st);
                if (sts) { g.enable(g.STENCIL_TEST); g.stencilFunc(g.EQUAL, 0x80, 0x80); g.stencilOp(g.KEEP, g.KEEP, g.KEEP); } else if (c.tipo === 0) g.disable(g.STENCIL_TEST);
            }
            const p = usa(c.prog + (cl && cl.rr ? 1 : 0));
            if (cl && cl.rr && p.cl !== cl) { const r = cl.rr; g.uniform4f(p.ra, r[0], r[1], r[2], r[3]); g.uniform4f(p.rb, r[4], r[5], r[6], r[7]); g.uniform1f(p.raio, r[8]); p.cl = cl; }
            if (c.ex) { const e = c.ex; if (c.prog === 2) { g.uniform4f(p.gr, e[0], e[1], 0, 0); g.uniform4f(p.gf, e[2], e[3], e[4], e[5]); } else { g.uniform4f(p.gr, e[0], e[1], e[2], e[3]); if (c.prog >= 6) g.uniform4f(p.gf, e[4], e[5], e[6], e[7]); if (c.prog === 6) { g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, e[8]); g.activeTexture(g.TEXTURE0); } } }
            if (c.t !== tx) { tx = c.t; g.bindTexture(g.TEXTURE_2D, tx); }
            if (c.mist !== mi) {
                if (c.mist === 4) g.disable(g.BLEND); else { if (mi === 4) g.enable(g.BLEND); if (c.mist === 0) g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); else if (c.mist === 1) g.blendFunc(g.ONE, g.ONE); else if (c.mist === 2) g.blendFunc(g.ONE, g.ONE_MINUS_SRC_COLOR); else g.blendFunc(g.DST_COLOR, g.ONE_MINUS_SRC_ALPHA); }
                mi = c.mist;
            }
            if (c.tipo === 0) { pinta(c.i0, c.n); continue; }
            // forma com reentrâncias: conta as voltas no estêncil, pinta a beirada macia e depois o miolo
            const ref = sts ? 0x80 : 0, masc = sts ? 0xff : 0x7f; g.enable(g.STENCIL_TEST); g.colorMask(false, false, false, false); g.stencilMask(0x7f); g.stencilFunc(sts ? g.EQUAL : g.ALWAYS, 0x80, 0x80);
            if (c.par) g.stencilOp(g.KEEP, g.KEEP, g.INVERT); else { g.stencilOpSeparate(g.FRONT, g.KEEP, g.KEEP, g.INCR_WRAP); g.stencilOpSeparate(g.BACK, g.KEEP, g.KEEP, g.DECR_WRAP); }
            pinta(c.i0, c.n); g.colorMask(true, true, true, true); g.stencilFunc(g.EQUAL, ref, masc); g.stencilOp(g.KEEP, g.KEEP, g.KEEP); if (c.b) pinta(c.b0, c.b);
            g.stencilFunc(g.LESS, ref, masc); g.stencilOp(g.KEEP, g.KEEP, g.ZERO); pinta(c.q0, 6);
            if (sts) { g.stencilFunc(g.EQUAL, 0x80, 0x80); g.stencilOp(g.KEEP, g.KEEP, g.KEEP); } else g.disable(g.STENCIL_TEST);
        }
        g.bindVertexArray(null); C.length = 0; this.nv = this.ni = 0; for (const p of this.pr) p.cl = null;
        if (this.velhas) { for (const t of this.velhas) g.deleteTexture(t); this.velhas = null; }
    }
    fim() {   // fim do quadro: conta e arruma a memória
        this.quadro++; this.ult = this.conta; this.conta = { ordens: 0, pacotes: 0, envios: 0 };
        if (this.fila && this.fila.length && this.quadro % 4 === 0 && !this.morto) this.mapeia();
        if (this.quadro % 60 === 0 && this.bytes > 130e6) {
            const L = [...this.lista].filter(F => !F.alb && F.t && this.quadro - F.q > 240).sort((a, b) => a.q - b.q);
            for (const F of L) { if (this.bytes < 90e6) break; this.g.deleteTexture(F.t); F.t = null; this.bytes -= F.by; this.lista.delete(F); }
        }
        if (this.textos.size > 700) this.textos.clear();
    }
    // ---------- cor ----------
    cor(s) {   // [r, g, b, a] de 0 a 1
        let c = this.cores.get(s); if (c) return c;
        const x = this.aux; x.fillStyle = '#010203'; x.fillStyle = s; const n = x.fillStyle;
        if (n[0] === '#') c = [parseInt(n.slice(1, 3), 16) / 255, parseInt(n.slice(3, 5), 16) / 255, parseInt(n.slice(5, 7), 16) / 255, 1];
        else { const m = n.match(/[\d.e-]+/g).map(Number); c = [m[0] / 255, m[1] / 255, m[2] / 255, m[3] === undefined ? 1 : m[3]]; }
        if (this.cores.size > 3000) this.cores.clear(); this.cores.set(s, c); return c;
    }
    pac(c, a) { a *= c[3]; return (Math.round(c[0] * a * 255) | Math.round(c[1] * a * 255) << 8 | Math.round(c[2] * a * 255) << 16 | Math.round(a * 255) << 24) >>> 0; }
    bra(a) { const k = Math.round(a * 255); return (k | k << 8 | k << 16 | k << 24) >>> 0; }
    // tinta = como cada ponto vira cor: {t, prog, ex, k (cheia), f(x, y) preenche uv}
    tinta(s) {
        if (typeof s === 'string') { const c = this.cor(s); if (!(c[3] * this.al > 0)) return null; return { t: this.bA.t, prog: 0, ex: null, k: this.pac(c, this.al), m: null }; }
        if (!s || !s._s || !(this.al > 0) || !s._s.length) return null;
        const v = this.linha(s), p = s._p, D = this.a * this.d - this.b * this.c; if (!D) return null;
        const ia = this.d / D, ib = -this.b / D, ic = -this.c / D, id = this.a / D, ie = (this.c * this.f - this.d * this.e) / D, iF = (this.b * this.e - this.a * this.f) / D;
        if (s._t === 0) {
            const dx = p[2] - p[0], dy = p[3] - p[1], l = dx * dx + dy * dy; if (!l) return null; const q = 255 / 256 / l;
            return { t: this.rampa, prog: 0, ex: null, k: this.bra(this.al), m: [(ia * dx + ib * dy) * q, 0, (ic * dx + id * dy) * q, 0, ((ie - p[0]) * dx + (iF - p[1]) * dy) * q + 0.5 / 256, v] };
        }
        const ex = s._e || (s._e = [p[2], p[5], p[3] - p[0], p[4] - p[1], 0, (p[3] !== p[0] || p[4] !== p[1]) ? 1 : 0]); ex[4] = v;
        return { t: this.rampa, prog: 2, ex: ex, k: this.bra(this.al), m: [ia, ib, ic, id, ie - p[0], iF - p[1]] };
    }
    linha(s) {   // a faixa de cores do degradê, 256 passos
        let L = this.rampas.get(s._k); if (L !== undefined) return (L + 0.5) / 256;
        if (this.rampaN >= 256) { this.solta(); this.rampas.clear(); this.rampaN = 0; }
        L = this.rampaN++; this.rampas.set(s._k, L);
        const S = s._s.map(([p, c]) => [p, this.cor(c)]).sort((a, b) => a[0] - b[0]), d = new Uint8Array(1024);
        for (let i = 0; i < 256; i++) {
            const t = i / 255; let j = 0; while (j < S.length && S[j][0] <= t) j++;
            const A = S[Math.max(0, j - 1)], B = S[Math.min(S.length - 1, j)], u = B[0] > A[0] ? Math.max(0, Math.min(1, (t - A[0]) / (B[0] - A[0]))) : 0, a = A[1][3] + (B[1][3] - A[1][3]) * u;
            for (let k = 0; k < 3; k++) d[i * 4 + k] = Math.round((A[1][k] + (B[1][k] - A[1][k]) * u) * a * 255); d[i * 4 + 3] = Math.round(a * 255);
        }
        const g = this.g; g.bindTexture(g.TEXTURE_2D, this.rampa); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
        g.texSubImage2D(g.TEXTURE_2D, 0, 0, L, 256, 1, g.RGBA, g.UNSIGNED_BYTE, d); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); return (L + 0.5) / 256;
    }
    vt(T, x, y, k) { const m = T.m; return m ? this.v(x, y, m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5], k) : this.v(x, y, 2 / 2048, 2 / 2048, k); }
    tri(a, b, c) { const I = this.I; I[this.ni++] = a; I[this.ni++] = b; I[this.ni++] = c; }
    // ---------- estado ----------
    save() {
        this.pilha.push([this.a, this.b, this.c, this.d, this.e, this.f, this.al, this.fs, this.ss, this.lw, this.cap, this.join, this.ml, this.gco, this.ft, this.ta, this.tb, this.dash, this.dofs, this.sb, this.sc, this.sx, this.sy, this.clp, this.filter, this.suave]);
    }
    restore() {
        const p = this.pilha.pop(); if (!p) return;
        [this.a, this.b, this.c, this.d, this.e, this.f, this.al, this.fs, this.ss, this.lw, this.cap, this.join, this.ml, this.gco, this.ft, this.ta, this.tb, this.dash, this.dofs, this.sb, this.sc, this.sx, this.sy, this.clp, this.filter, this.suave] = p;
    }
    reset() { this.pilha.length = 0; this.zera(); }
    get globalAlpha() { return this.al; } set globalAlpha(v) { v = +v; if (v >= 0 && v <= 1) this.al = v; }
    get fillStyle() { return this.fs; } set fillStyle(v) { if (typeof v === 'string') { if (this.valida(v)) this.fs = v; } else if (v) this.fs = v; }
    get strokeStyle() { return this.ss; } set strokeStyle(v) { if (typeof v === 'string') { if (this.valida(v)) this.ss = v; } else if (v) this.ss = v; }
    valida(s) { if (this.cores.has(s)) return true; const x = this.aux; x.fillStyle = '#010203'; x.fillStyle = s; if (x.fillStyle !== '#010203') return true; x.fillStyle = '#040506'; x.fillStyle = s; return x.fillStyle === '#010203'; }
    get lineWidth() { return this.lw; } set lineWidth(v) { v = +v; if (v > 0 && v < 1e9) this.lw = v; }
    get lineCap() { return this.cap; } set lineCap(v) { this.cap = v; }
    get lineJoin() { return this.join; } set lineJoin(v) { this.join = v; }
    get miterLimit() { return this.ml; } set miterLimit(v) { if (v > 0) this.ml = +v; }
    get globalCompositeOperation() { return ['source-over', 'lighter', 'screen', 'multiply'][this.gco]; }
    set globalCompositeOperation(v) { const i = ['source-over', 'lighter', 'screen', 'multiply'].indexOf(v); if (i >= 0) this.gco = i; else if (!this.avisou) { this.avisou = true; console.warn('mistura fora do WebGL:', v); } }
    get font() { return this.ft; } set font(v) { this.ft = v; }
    get textAlign() { return this.ta; } set textAlign(v) { this.ta = v; }
    get textBaseline() { return this.tb; } set textBaseline(v) { this.tb = v; }
    get shadowBlur() { return this.sb; } set shadowBlur(v) { if (v >= 0) this.sb = +v; }
    get shadowColor() { return this.sc; } set shadowColor(v) { this.sc = v; }
    get shadowOffsetX() { return this.sx; } set shadowOffsetX(v) { this.sx = +v; }
    get shadowOffsetY() { return this.sy; } set shadowOffsetY(v) { this.sy = +v; }
    get imageSmoothingEnabled() { return this.suave; } set imageSmoothingEnabled(v) { this.suave = !!v; }
    get imageSmoothingQuality() { return 'low'; } set imageSmoothingQuality(v) { }
    get lineDashOffset() { return this.dofs; } set lineDashOffset(v) { v = +v; if (isFinite(v)) this.dofs = v; }
    setLineDash(d) { this.dash = d && d.length && d.some(x => x > 0) ? (d.length % 2 ? d.concat(d) : d.slice()) : null; } getLineDash() { return this.dash ? this.dash.slice() : []; }
    get temSombra() { return (this.sb > 0 || this.sx || this.sy) && this.cor(this.sc)[3] > 0; }
    getTransform() { return { a: this.a, b: this.b, c: this.c, d: this.d, e: this.e, f: this.f }; }
    setTransform(a, b, c, d, e, f) {
        if (typeof a === 'object' || a === undefined) { const m = a || { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 }; a = m.a; b = m.b; c = m.c; d = m.d; e = m.e; f = m.f; }
        if (!isFinite(a + b + c + d + e + f)) return; this.a = a; this.b = b; this.c = c; this.d = d; this.e = e; this.f = f;
    }
    resetTransform() { this.setTransform(1, 0, 0, 1, 0, 0); }
    transform(a, b, c, d, e, f) {
        if (!isFinite(a + b + c + d + e + f)) return; const A = this.a, B = this.b, C = this.c, D = this.d;
        this.e += A * e + C * f; this.f += B * e + D * f; this.a = A * a + C * b; this.b = B * a + D * b; this.c = A * c + C * d; this.d = B * c + D * d;
    }
    translate(x, y) { if (!isFinite(x + y)) return; this.e += this.a * x + this.c * y; this.f += this.b * x + this.d * y; }
    scale(x, y) { if (!isFinite(x + y)) return; this.a *= x; this.b *= x; this.c *= y; this.d *= y; }
    rotate(r) { if (!isFinite(r)) return; const s = Math.sin(r), c = Math.cos(r), A = this.a, B = this.b; this.a = A * c + this.c * s; this.b = B * c + this.d * s; this.c = this.c * c - A * s; this.d = this.d * c - B * s; }
    createLinearGradient(a, b, c, d) { return this.aux.createLinearGradient(a, b, c, d); }
    createRadialGradient(a, b, c, d, e, f) { return this.aux.createRadialGradient(a, b, c, d, e, f); }
    // ---------- caminho (já em pixels da tela) ----------
    beginPath() { this.sub = []; this.at = null; this.forma = null; this.ops = ''; }
    pt(x, y) {
        const X = this.a * x + this.c * y + this.e, Y = this.b * x + this.d * y + this.f; this.px = x; this.py = y;
        const p = this.at.p, n = p.length; if (n && Math.abs(p[n - 2] - X) < 1e-3 && Math.abs(p[n - 1] - Y) < 1e-3) return; p.push(X, Y);
    }
    novoSub(x, y) { this.at = { p: [], fecha: false, x: x, y: y }; this.sub.push(this.at); this.pt(x, y); }
    moveTo(x, y) { if (!isFinite(x + y)) return; this.nf('M', [x, y]); this.novoSub(x, y); }
    lineTo(x, y) { if (!isFinite(x + y)) return; this.nf('L'); if (!this.at) this.novoSub(x, y); else this.pt(x, y); }
    closePath() { this.nf('Z'); const s = this.at; if (!s) return; s.fecha = true; if (s.p.length > 2) { this.at = { p: [], fecha: false, x: s.x, y: s.y, vazio: true }; this.sub.push(this.at); this.pt(s.x, s.y); } }
    nf(o, a) { this.ops = (this.ops || '') + o; if (this.ops.length < 8) (this.ops.length === 1 ? this.oa = [] : this.oa).push(a); }
    esc() { return Math.sqrt(Math.abs(this.a * this.d - this.b * this.c)) || Math.hypot(this.a, this.b); }
    arc(x, y, r, a0, a1, anti) { this.ellipse(x, y, r, r, 0, a0, a1, anti); }
    ellipse(x, y, rx, ry, rot, a0, a1, anti) {
        if (!isFinite(x + y + rx + ry + rot + a0 + a1)) return; if (rx < 0 || ry < 0) throw new DOMException('raio negativo', 'IndexSizeError');
        const PI2 = Math.PI * 2; let d = a1 - a0;
        if (!anti) { if (d < 0) d = PI2 - (-d % PI2); if (d > PI2) d = PI2; } else { if (d > 0) d = -(PI2 - d % PI2); if (d < -PI2) d = -PI2; }
        this.nf(Math.abs(d) > 6.283 ? 'O' : 'A', [x, y, rx, ry, rot]);
        const R = Math.max(rx * Math.hypot(this.a, this.b), ry * Math.hypot(this.c, this.d)), n = Math.max(1, Math.min(160, Math.ceil(Math.abs(d) / (2 * Math.acos(R / (R + 0.12)) || 1)))), cr = Math.cos(rot), sr = Math.sin(rot);
        for (let i = 0; i <= n; i++) {
            const t = a0 + d * i / n, X = Math.cos(t) * rx, Y = Math.sin(t) * ry, qx = x + X * cr - Y * sr, qy = y + X * sr + Y * cr;
            if (!this.at) this.novoSub(qx, qy); else this.pt(qx, qy);
        }
    }
    arcTo(x1, y1, x2, y2, r) {
        if (!isFinite(x1 + y1 + x2 + y2 + r)) return; if (!this.at) this.novoSub(x1, y1); this.nf('T', [x1, y1, x2, y2, r]); const o = this.ops, oa = this.oa;
        const x0 = this.px, y0 = this.py, ax = x0 - x1, ay = y0 - y1, bx = x2 - x1, by = y2 - y1, la = Math.hypot(ax, ay), lb = Math.hypot(bx, by), cz = ax * by - ay * bx;
        if (!la || !lb || !r || Math.abs(cz) < 1e-9 * la * lb) { this.pt(x1, y1); return; }
        const cs = (ax * bx + ay * by) / la / lb, t = r / Math.tan(Math.acos(Math.max(-1, Math.min(1, cs))) / 2), tx = x1 + ax / la * t, ty = y1 + ay / la * t, sx = x1 + bx / lb * t, sy = y1 + by / lb * t;
        const s = cz > 0 ? 1 : -1, cx = tx - ay / la * r * s, cy = ty + ax / la * r * s; const q0 = Math.atan2(ty - cy, tx - cx), q1 = Math.atan2(sy - cy, sx - cx);
        this.pt(tx, ty); this.arc(cx, cy, r, q0, q1, cz > 0); this.pt(sx, sy); this.ops = o; this.oa = oa;
    }
    rect(x, y, w, h) { if (!isFinite(x + y + w + h)) return; this.nf('R', [x, y, w, h]); this.novoSub(x, y); this.pt(x + w, y); this.pt(x + w, y + h); this.pt(x, y + h); this.at.fecha = true; this.at = { p: [], fecha: false, x: x, y: y, vazio: true }; this.sub.push(this.at); this.pt(x, y); }
    roundRect(x, y, w, h, r) {
        if (!isFinite(x + y + w + h)) return; if (typeof r === 'object' && r) r = r[0]; r = Math.max(0, Math.min(+r || 0, Math.abs(w) / 2, Math.abs(h) / 2)); if (!r) return this.rect(x, y, w, h);
        const o = this.ops || '', H = Math.PI / 2; if (!o) this.nf('Q', [x, y, w, h, r]); else this.nf('q'); const op = this.ops, oa = this.oa; this.novoSub(x + r, y);
        this.arc(x + w - r, y + r, r, -H, 0); this.arc(x + w - r, y + h - r, r, 0, H); this.arc(x + r, y + h - r, r, H, H * 2); this.arc(x + r, y + r, r, H * 2, H * 3); this.ops = op; this.oa = oa;
        this.at.fecha = true; this.at = { p: [], fecha: false, x: x, y: y, vazio: true }; this.sub.push(this.at); this.pt(x, y);
    }
    quadraticCurveTo(x1, y1, x, y) {
        if (!isFinite(x1 + y1 + x + y)) return; this.nf('L'); if (!this.at) this.novoSub(x1, y1); const x0 = this.px, y0 = this.py, e = this.esc(), n = Math.max(1, Math.min(48, Math.ceil(Math.sqrt(Math.hypot(x0 - 2 * x1 + x, y0 - 2 * y1 + y) * e * 1.1))));
        for (let i = 1; i <= n; i++) { const t = i / n, u = 1 - t; this.pt(u * u * x0 + 2 * u * t * x1 + t * t * x, u * u * y0 + 2 * u * t * y1 + t * t * y); }
    }
    bezierCurveTo(x1, y1, x2, y2, x, y) {
        if (!isFinite(x1 + y1 + x2 + y2 + x + y)) return; this.nf('L'); if (!this.at) this.novoSub(x1, y1); const x0 = this.px, y0 = this.py, e = this.esc();
        const n = Math.max(1, Math.min(64, Math.ceil(Math.sqrt(Math.max(Math.hypot(x0 - 2 * x1 + x2, y0 - 2 * y1 + y2), Math.hypot(x1 - 2 * x2 + x, y1 - 2 * y2 + y)) * e * 3.2))));
        for (let i = 1; i <= n; i++) { const t = i / n, u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t; this.pt(a * x0 + b * x1 + c * x2 + d * x, a * y0 + b * y1 + c * y2 + d * y); }
    }
    comCaminho(P, faz) {
        const g = [this.sub, this.at, this.ops, this.oa, this.px, this.py]; this.beginPath();
        for (const [m, a] of P._c) this[m](...a); try { faz(); } finally { [this.sub, this.at, this.ops, this.oa, this.px, this.py] = g; }
    }
    // ---------- encher ----------
    // cada contorno: sem ponto repetido no fim; devolve {p, n, area, conv, x0, y0, x1, y1}
    contornos() {
        const R = [];
        for (const s of this.sub) {
            const p = s.p; let n = p.length / 2; if (n > 2 && Math.abs(p[0] - p[n * 2 - 2]) < 0.01 && Math.abs(p[1] - p[n * 2 - 1]) < 0.01) n--; if (n < 3) continue;
            let A = 0, x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, sinal = 0, conv = true, gira = 0;
            for (let i = 0; i < n; i++) {
                const j = (i + 1) % n, k = (i + 2) % n, ax = p[i * 2], ay = p[i * 2 + 1], bx = p[j * 2], by = p[j * 2 + 1]; A += ax * by - bx * ay;
                if (ax < x0) x0 = ax; if (ax > x1) x1 = ax; if (ay < y0) y0 = ay; if (ay > y1) y1 = ay;
                const ux = bx - ax, uy = by - ay, wx = p[k * 2] - bx, wy = p[k * 2 + 1] - by, z = ux * wy - uy * wx; if (Math.abs(z) > 1e-4 * (1 + Math.hypot(ux, uy) * Math.hypot(wx, wy))) { if (sinal && (z > 0) !== (sinal > 0)) conv = false; sinal = z; }
                gira += Math.abs(Math.atan2(z, ux * wx + uy * wy));
            }
            if (gira > 6.4) conv = false;
            if (x1 < -2 || y1 < -2 || x0 > this.canvas.width + 2 || y0 > this.canvas.height + 2) continue;
            R.push({ p: p, n: n, area: A / 2, conv: conv, x0: x0, y0: y0, x1: x1, y1: y1 });
        }
        return R;
    }
    beira(C, T, d0, d1, miolo) {   // anel macio em volta do contorno, de d0 (cheio) a d1 (transparente) para fora; miolo = também enche o de dentro
        const p = C.p, n = C.n, s = C.area > 0 ? 1 : -1; this.cabe(n * 2, n * 9); const b = this.nv;
        for (let i = 0; i < n; i++) {
            const h = (i + n - 1) % n, j = (i + 1) % n; let ax = p[i * 2] - p[h * 2], ay = p[i * 2 + 1] - p[h * 2 + 1], bx = p[j * 2] - p[i * 2], by = p[j * 2 + 1] - p[i * 2 + 1]; const la = Math.hypot(ax, ay) || 1, lb = Math.hypot(bx, by) || 1;
            let nx = (ay / la + by / lb) * s / 2, ny = -(ax / la + bx / lb) * s / 2; const q = nx * nx + ny * ny; if (q > 1e-4) { const m = Math.min(1 / q, 4); nx *= m; ny *= m; }
            const x = p[i * 2], y = p[i * 2 + 1]; this.vt(T, x + nx * d0, y + ny * d0, T.k); this.vt(T, x + nx * d1, y + ny * d1, 0);
        }
        for (let i = 0; i < n; i++) { const j = (i + 1) % n, a = b + i * 2, c = b + j * 2; this.tri(a, a + 1, c + 1); this.tri(a, c + 1, c); }
        if (miolo) for (let i = 1; i < n - 1; i++) this.tri(b, b + i * 2, b + i * 2 + 2);
    }
    fill(a, b) {
        if (a && a._c) return this.comCaminho(a, () => this.fill(b)); if (this.temSombra) return this.rascunha(q => { this.refaz(q); q.fillStyle = this.fs; q.fill(a || 'nonzero'); }, true);
        const T = this.tinta(this.fs); if (!T) return; const R = this.contornos(); if (!R.length) return;
        let solto = R.every(c => c.conv); if (solto && R.length > 1) solto = R.length < 80 && R.every((c, i) => { for (let j = i + 1; j < R.length; j++) { const d = R[j]; if (c.x0 < d.x1 + 1 && d.x0 < c.x1 + 1 && c.y0 < d.y1 + 1 && d.y0 < c.y1 + 1) return false; } return true; });
        if (solto && R.length === 1 && !T.m && T.k >>> 24 === 255 && !this.gco && !this.clp && R[0].n === 4 && this.reta(R[0]) && this.cobre(R[0].x0, R[0].y0, R[0].x1, R[0].y1)) {   // cor lisa na tela toda: limpar é quase de graça
            this.esquece(); this.limpa = this.cor(this.fs); this.nota(); return;
        }
        if (solto) {
            const c = this.cmd(0, T.prog, T.t, this.gco, this.clp, T.ex);
            for (const C of R) {
                if (C.n === 4 && this.reta(C)) this.quad(T, C); else { const w = Math.min(0.5, Math.min(C.x1 - C.x0, C.y1 - C.y0) / 2.2); this.beira(C, T, -w, 0.5, true); }
            }
            c.n = this.ni - c.i0; return;
        }
        const c = this.cmd(1, T.prog, T.t, this.gco, this.clp, T.ex); c.par = a === 'evenodd'; this.leque(R, T); c.n = this.ni - c.i0;
        c.b0 = this.ni; for (const C of R) this.beira(C, T, 0, 0.75, false); c.b = this.ni - c.b0; c.q0 = this.ni; this.caixa(R, T); this.pend = null;
    }
    cobre(x0, y0, x1, y1) { return x0 <= 0 && y0 <= 0 && x1 >= this.canvas.width && y1 >= this.canvas.height; }
    esquece() { this.cmds.length = 0; this.pend = null; this.limpa = null; }   // o que vem agora tapa a tela inteira: nada do que está embaixo precisa ser pintado
    leque(R, T) { for (const C of R) { this.cabe(C.n, C.n * 3); const b = this.nv; for (let i = 0; i < C.n; i++) this.vt(T, C.p[i * 2], C.p[i * 2 + 1], T.k); for (let i = 1; i < C.n - 1; i++) this.tri(b, b + i, b + i + 1); } }
    caixa(R, T) { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const C of R) { x0 = Math.min(x0, C.x0); y0 = Math.min(y0, C.y0); x1 = Math.max(x1, C.x1); y1 = Math.max(y1, C.y1); } this.quatro(T, x0 - 1, y0 - 1, x1 + 1, y1 + 1); }
    quatro(T, x0, y0, x1, y1) { this.cabe(4, 6); const b = this.vt(T, x0, y0, T.k); this.vt(T, x1, y0, T.k); this.vt(T, x1, y1, T.k); this.vt(T, x0, y1, T.k); this.tri(b, b + 1, b + 2); this.tri(b, b + 2, b + 3); }
    reta(C) { const p = C.p; return (p[0] === p[2] && p[3] === p[5] && p[4] === p[6] && p[7] === p[1]) || (p[1] === p[3] && p[2] === p[4] && p[5] === p[7] && p[6] === p[0]); }
    quad(T, C) {   // retângulo reto: beirada macia só se cair no meio de um pixel (e dentro da tela)
        const in1 = (v, m) => v <= 0 || v >= m || Math.abs(v - Math.round(v)) < 0.02, L = this.canvas.width, A = this.canvas.height;
        if (in1(C.x0, L) && in1(C.x1, L) && in1(C.y0, A) && in1(C.y1, A)) this.quatro(T, C.x0, C.y0, C.x1, C.y1);
        else { const w = Math.min(0.5, Math.min(C.x1 - C.x0, C.y1 - C.y0) / 2); if (w < 0.5) { const k = T.k, f = Math.max(0.02, w * 2); T = Object.assign({}, T, { k: ((k & 255) * f | 0) | ((k >> 8 & 255) * f | 0) << 8 | ((k >> 16 & 255) * f | 0) << 16 | ((k >>> 24) * f | 0) << 24 }); T.k >>>= 0; } this.beira(C, T, -w, 0.5, true); }
    }
    ret(x, y, w, h, faz) { const g = [this.sub, this.at, this.ops, this.oa, this.px, this.py]; this.beginPath(); this.rect(x, y, w, h); this.sub.pop(); faz(); [this.sub, this.at, this.ops, this.oa, this.px, this.py] = g; }
    fillRect(x, y, w, h) { this.ret(x, y, w, h, () => this.fill()); }
    strokeRect(x, y, w, h) { this.ret(x, y, w, h, () => this.stroke()); }
    clearRect(x, y, w, h) { const f = this.fs, g = this.gco, a = this.al, s = this.sb, o = this.sy; this.fs = '#000000'; this.gco = 0; this.al = 1; this.sb = 0; this.sy = 0; this.fillRect(x, y, w, h); this.fs = f; this.gco = g; this.al = a; this.sb = s; this.sy = o; }
    // ---------- traço ----------
    stroke(P) {
        if (P && P._c) return this.comCaminho(P, () => this.stroke()); if (this.temSombra) return this.rascunha(q => { this.refaz(q); this.poeTraco(q, this.esc()); q.stroke(); }, true);
        const T = this.tinta(this.ss); if (!T) return; const la = Math.hypot(this.a, this.b), lc = Math.hypot(this.c, this.d), torto = Math.abs(la - lc) > 0.02 * Math.max(la, lc) || Math.abs(this.a * this.c + this.b * this.d) > 0.02 * la * lc, D = this.a * this.d - this.b * this.c; if (!D) return;
        const e = this.esc(), hw = this.lw * (torto ? 1 : e) / 2, af = torto ? 1 / e : 1; let k1 = T.k, d0 = hw - af / 2, d1 = hw + af / 2;
        if (hw < af / 2) { const f = Math.max(0, hw * 2 / af), k = T.k; k1 = ((k & 255) * f + 0.5 | 0 | ((k >> 8 & 255) * f + 0.5 | 0) << 8 | ((k >> 16 & 255) * f + 0.5 | 0) << 16 | ((k >>> 24) * f + 0.5 | 0) << 24) >>> 0; d0 = 0; d1 = af; }
        const S = { T: T, k: k1, d0: d0, d1: d1, hw: hw, af: af, M: torto ? [this.a, this.b, this.c, this.d, this.e, this.f] : null }, c = this.cmd(0, T.prog, T.t, this.gco, this.clp, T.ex), m = hw * e + 3, L = this.canvas.width, A = this.canvas.height;
        for (const s of this.sub) {
            if (s.vazio && s.p.length < 4) continue; let p = s.p, x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (let i = 0; i < p.length; i += 2) { x0 = Math.min(x0, p[i]); x1 = Math.max(x1, p[i]); y0 = Math.min(y0, p[i + 1]); y1 = Math.max(y1, p[i + 1]); }
            const mm = torto ? m * 3 : m; if (x1 < -mm || y1 < -mm || x0 > L + mm || y0 > A + mm) continue;
            if (torto) { const q = new Array(p.length); for (let i = 0; i < p.length; i += 2) { const x = p[i] - this.e, y = p[i + 1] - this.f; q[i] = (this.d * x - this.c * y) / D; q[i + 1] = (this.a * y - this.b * x) / D; } p = q; }
            if (this.dash) for (const t of this.tracos(p, s.fecha, torto ? 1 : e)) this.linhaP(t, false, S); else this.linhaP(p, s.fecha, S);
        }
        c.n = this.ni - c.i0;
    }
    tracos(p, fecha, e) {
        const D = this.dash.map(x => x * e), tot = D.reduce((a, b) => a + b, 0), R = []; if (!(tot > 0.01)) return [p]; let o = ((this.dofs * e) % tot + tot) % tot, i = 0; while (o >= D[i]) { o -= D[i]; i = (i + 1) % D.length; }
        let resta = D[i] - o, on = i % 2 === 0, at = on ? [p[0], p[1]] : null; const q = fecha ? p.concat(p[0], p[1]) : p;
        for (let j = 2; j < q.length; j += 2) {
            let x = q[j - 2], y = q[j - 1]; const dx = q[j] - x, dy = q[j + 1] - y, l = Math.hypot(dx, dy); let f = 0;
            while (l - f > resta) { f += resta; const X = x + dx * f / l, Y = y + dy * f / l; if (on) { at.push(X, Y); R.push(at); at = null; } else at = [X, Y]; on = !on; i = (i + 1) % D.length; resta = D[i]; if (R.length > 2000) return R; }
            resta -= l - f; if (on) at.push(q[j], q[j + 1]);
        }
        if (on && at && at.length >= 4) R.push(at); return R;
    }
    vs(S, x, y, k) { const M = S.M; return M ? this.vt(S.T, M[0] * x + M[2] * y + M[4], M[1] * x + M[3] * y + M[5], k) : this.vt(S.T, x, y, k); }
    fatia(S, x, y, nx, ny, zero) {   // 4 pontos atravessando o traço
        const k = zero ? 0 : S.k, b = this.vs(S, x + nx * S.d1, y + ny * S.d1, 0); this.vs(S, x + nx * S.d0, y + ny * S.d0, k); this.vs(S, x - nx * S.d0, y - ny * S.d0, k); this.vs(S, x - nx * S.d1, y - ny * S.d1, 0); return b;
    }
    liga4(a, b) { for (let i = 0; i < 3; i++) { this.tri(a + i, a + i + 1, b + i + 1); this.tri(a + i, b + i + 1, b + i); } }
    roda(S, x, y, a0, a1) {   // setor macio (ponta e canto redondos)
        const n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / Math.max(0.12, Math.min(0.8, 2 * Math.acos(Math.max(0, 1 - 0.15 * S.af / (S.d1 + 0.01))))))); this.cabe(n * 2 + 3, n * 9); const c = this.vs(S, x, y, S.k);
        for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n, u = Math.cos(a), w = Math.sin(a); this.vs(S, x + u * S.d0, y + w * S.d0, S.k); this.vs(S, x + u * S.d1, y + w * S.d1, 0); if (i) { const b = c + 1 + i * 2; this.tri(c, b - 2, b); this.tri(b - 2, b - 1, b + 1); this.tri(b - 2, b + 1, b); } }
    }
    linhaP(p0, fecha, S) {
        const p = [p0[0], p0[1]]; for (let i = 2; i < p0.length; i += 2) if (Math.abs(p0[i] - p[p.length - 2]) + Math.abs(p0[i + 1] - p[p.length - 1]) > 1e-4 * S.af + 1e-6) p.push(p0[i], p0[i + 1]);
        let n = p.length / 2; if (fecha && n > 2 && Math.hypot(p[0] - p[n * 2 - 2], p[1] - p[n * 2 - 1]) < 0.01 * S.af) { p.length -= 2; n--; }
        if (n < 2) { if (this.cap === 'round' && p0.length >= 2) this.roda(S, p[0], p[1], 0, Math.PI * 2); return; } if (n < 3) fecha = false;
        const m = fecha ? n : n - 1, dx = [], dy = [], L = []; for (let i = 0; i < m; i++) { const j = (i + 1) % n, x = p[j * 2] - p[i * 2], y = p[j * 2 + 1] - p[i * 2 + 1], l = Math.hypot(x, y) || 1e-6; dx.push(x / l); dy.push(y / l); L.push(l); }
        this.cabe(n * 16 + 40, n * 54 + 120); let ant = -1, pri = -1; const af = S.af;
        if (!fecha) {   // começo
            const x = p[0], y = p[1], ux = dx[0], uy = dy[0], q = this.cap === 'square' ? S.hw : 0;
            if (this.cap === 'round') { const a = Math.atan2(uy, ux); this.roda(S, x, y, a + Math.PI / 2, a + Math.PI * 1.5); this.cabe(n * 16 + 40, n * 54 + 120); ant = this.fatia(S, x, y, -uy, ux); }
            else { const a = this.fatia(S, x - ux * (q + af / 2), y - uy * (q + af / 2), -uy, ux, true); ant = this.fatia(S, x - ux * (q - af / 2), y - uy * (q - af / 2), -uy, ux); this.liga4(a, ant); }
        }
        for (let i = fecha ? 0 : 1; i < (fecha ? n : n - 1); i++) {
            const h = (i + m - 1) % m, j = i % m, x = p[i * 2], y = p[i * 2 + 1], c = dx[h] * dx[j] + dy[h] * dy[j], z = dx[h] * dy[j] - dy[h] * dx[j]; let nx = -(dy[h] + dy[j]) / 2, ny = (dx[h] + dx[j]) / 2; const q = nx * nx + ny * ny, ml = q > 1e-6 ? 1 / Math.sqrt(q) : 1e6, cabeM = S.d1 * ml < Math.min(L[h], L[j]) + S.hw * 0.6;
            if ((c > 0.94 || (this.join === 'miter' && ml <= this.ml && ml < 6)) && (cabeM || c > 0.94)) { nx /= q; ny /= q; const b = this.fatia(S, x, y, nx, ny); if (ant >= 0) this.liga4(ant, b); else pri = b; ant = b; continue; }
            const a = this.fatia(S, x, y, -dy[h], dx[h]); if (ant >= 0) this.liga4(ant, a); else pri = a;
            const s = z > 0 ? -1 : 1, a0 = Math.atan2(dx[h] * s, -dy[h] * s); let d = Math.atan2(dx[j] * s, -dy[j] * s) - a0; d = Math.atan2(Math.sin(d), Math.cos(d));
            if (this.join === 'round') { this.roda(S, x, y, a0, a0 + d); }
            else {   // chanfro (ou ponta)
                const A = [-dy[h] * s, dx[h] * s], B = [-dy[j] * s, dx[j] * s], k = this.vs(S, x, y, S.k), g = this.vs(S, x + A[0] * S.d0, y + A[1] * S.d0, S.k), g1 = this.vs(S, x + A[0] * S.d1, y + A[1] * S.d1, 0), w = this.vs(S, x + B[0] * S.d0, y + B[1] * S.d0, S.k), w1 = this.vs(S, x + B[0] * S.d1, y + B[1] * S.d1, 0);
                this.tri(k, g, w);
                if (this.join === 'miter' && ml <= this.ml) { const tx = nx / q * s, ty = ny / q * s, t = this.vs(S, x + tx * S.d0, y + ty * S.d0, S.k), t1 = this.vs(S, x + tx * S.d1, y + ty * S.d1, 0); this.tri(g, t, w); this.tri(g, g1, t1); this.tri(g, t1, t); this.tri(t, t1, w1); this.tri(t, w1, w); } else { this.tri(g, g1, w1); this.tri(g, w1, w); }
            }
            this.cabe((n - i) * 16 + 40, (n - i) * 54 + 120); ant = this.fatia(S, x, y, -dy[j], dx[j]);
        }
        if (fecha) { if (pri >= 0 && ant >= 0) this.liga4(ant, pri); return; }
        const x = p[n * 2 - 2], y = p[n * 2 - 1], ux = dx[m - 1], uy = dy[m - 1], q = this.cap === 'square' ? S.hw : 0;
        if (this.cap === 'round') { const b = this.fatia(S, x, y, -uy, ux); this.liga4(ant, b); const a = Math.atan2(uy, ux); this.roda(S, x, y, a - Math.PI / 2, a + Math.PI / 2); }
        else { const b = this.fatia(S, x + ux * (q - af / 2), y + uy * (q - af / 2), -uy, ux); this.liga4(ant, b); this.liga4(b, this.fatia(S, x + ux * (q + af / 2), y + uy * (q + af / 2), -uy, ux, true)); }
    }
    // ---------- imagem ----------
    drawImage(im, a, b, c, d, e, f, g, h) {
        if (im._mi) return this.mistura(im._mi, a, b, c, d);
        const W0 = im.naturalWidth || im.width, H0 = im.naturalHeight || im.height; let sx = 0, sy = 0, sw = W0, sh = H0, x = a, y = b, w = c, k = d; if (e !== undefined) { sx = a; sy = b; sw = c; sh = d; x = e; y = f; w = g; k = h; } else if (c === undefined) { w = W0; k = H0; }
        if (!(this.al > 0) || !isFinite(sx + sy + sw + sh + x + y + w + k) || !sw || !sh || !w || !k || (im.complete === false)) return;
        if (sx < 0) { const r = w / sw; x -= sx * r; w += sx * r; sw += sx; sx = 0; } if (sy < 0) { const r = k / sh; y -= sy * r; k += sy * r; sh += sy; sy = 0; }   // só o pedaço que existe
        if (sx + sw > W0) { const n = W0 - sx; w *= n / sw; sw = n; } if (sy + sh > H0) { const n = H0 - sy; k *= n / sh; sh = n; } if (sw <= 0 || sh <= 0) return;
        if (this.temSombra) { const A = arguments; return this.rascunha(q => { q.setTransform(this.a, this.b, this.c, this.d, this.e - this.r0x, this.f - this.r0y); q.drawImage.apply(q, A); }, false, [x, y, w, k]); }
        const X0 = this.a * x + this.c * y + this.e, Y0 = this.b * x + this.d * y + this.f, ax = this.a * w, ay = this.b * w, bx = this.c * k, by = this.d * k, L = this.canvas.width, A = this.canvas.height;
        const mx = X0 + Math.min(0, ax) + Math.min(0, bx), Mx = X0 + Math.max(0, ax) + Math.max(0, bx), my = Y0 + Math.min(0, ay) + Math.min(0, by), My = Y0 + Math.max(0, ay) + Math.max(0, by); if (Mx <= 0 || My <= 0 || mx >= L || my >= A) return;   // fora da tela
        const red = Math.max(Math.hypot(ax, ay) / Math.abs(sw), Math.hypot(bx, by) / Math.abs(sh)), F = this.fonte(im, red < 0.6 && !(im instanceof HTMLCanvasElement)); if (!F || !F.t) return;
        const op = this.al === 1 && !this.gco && this.opaca(im, F) && (Mx - mx) * (My - my) > L * A * 0.1 && !(this.clp && (this.clp.rr)), cheia = op && !this.clp && !this.b && !this.c && this.cobre(mx, my, Mx, My);
        if (cheia) this.esquece(); else if (!op && !this.clp?.rr && (Mx - mx) * (My - my) > L * A * 0.012) { const m = this.malha(im, F, sx, sy, sw, sh); if (m) return this.pintaMalha(0, F.t, null, m, X0, Y0, ax, ay, bx, by, F.u0 + sx * F.ku, F.v0 + sy * F.kv, sw * F.ku, sh * F.kv); }
        const C = this.cmd(0, 0, F.t, op ? 4 : this.gco, this.clp, null); if (cheia) this.fundo = C;
        this.cabe(4, 6); const q = this.bra(this.al), u0 = F.u0 + sx * F.ku, v0 = F.v0 + sy * F.kv, u1 = u0 + sw * F.ku, v1 = v0 + sh * F.kv, i = this.v(X0, Y0, u0, v0, q); this.v(X0 + ax, Y0 + ay, u1, v0, q); this.v(X0 + ax + bx, Y0 + ay + by, u1, v1, q); this.v(X0 + bx, Y0 + by, u0, v1, q);
        this.tri(i, i + 1, i + 2); this.tri(i, i + 2, i + 3); C.n = this.ni - C.i0;
    }
    opaca(im, F) {   // telinha só é opaca se quem criou marcou _opaca (perguntar ao navegador dava errado no Safari: fundo preto na v1.1.229)
        if (F.op === undefined) { F.op = false; if (im instanceof HTMLCanvasElement) F.op = im._opaca === true; else F.op = /\.jpe?g/i.test(im.currentSrc || im.src || ''); }
        return F.op;
    }
    // MALHA: a arte quase nunca enche o próprio retângulo. Um mapa de 128x128 diz onde há desenho, e só esses quadradinhos são pintados
    malha(im, F, sx, sy, sw, sh) {
        if (F.muda) return null; if (F.oc === undefined) { F.oc = null; if (!this.opaca(im, F) && F.w * F.h < 1.1e6) (this.fila || (this.fila = [])).push([im, F, F.v]); } if (!F.oc) return null;
        const id = sx + ',' + sy + ',' + sw + ',' + sh; let m = F.ms.get(id); if (m !== undefined) return m;
        const N = 10, O = F.oc, u = []; let n = 0; const kx = 128 / F.w, ky = 128 / F.h, e = 1e-3;
        for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
            const a0 = Math.floor((sx + sw * i / N) * kx + e), a1 = Math.min(127, Math.ceil((sx + sw * (i + 1) / N) * kx - e) - 1), b0 = Math.floor((sy + sh * j / N) * ky + e), b1 = Math.min(127, Math.ceil((sy + sh * (j + 1) / N) * ky - e) - 1); let t = false;
            for (let b = b0; b <= b1 && !t; b++) for (let a = a0; a <= a1; a++) if (O[b * 128 + a]) { t = true; break; }
            u.push(t); if (t) n++;
        }
        m = n && n <= N * N * 0.88 ? u : null; if (F.ms.size > 200) F.ms.clear(); F.ms.set(id, m); return m;
    }
    malhaFolha(im) {   // folhas de movimento são grandes demais para olhar durante o jogo: já vêm medidas (malhas.js)
        if (im._malha === undefined) { const k = /assets\/images\/([^?]+)/.exec(im.src), h = k && typeof MALHAS !== 'undefined' && MALHAS[k[1]]; im._malha = h ? [...h].map(c => parseInt(c, 16).toString(2).padStart(4, '0')).join('').split('').map(c => c === '1') : null; }
        return im._malha;
    }
    mapeia() {   // uma arte por vez, no fim de um quadro (1 a 3 ms)
        const [im, F, v] = this.fila.shift(); if (F.v !== v || F.muda) return;
        try {
            const T = 256, c = this.olho || (this.olho = document.createElement('canvas')); if (!c.g) { c.width = c.height = 256; c.g = c.getContext('2d', { willReadFrequently: true }); c.g.imageSmoothingQuality = 'high'; }
            c.g.clearRect(0, 0, 256, 256); c.g.drawImage(im, 0, 0, T, T); const d = c.g.getImageData(0, 0, T, T).data, O = new Uint8Array(16384); let n = 0;
            const p = (a, b) => { if (a >= 0 && b >= 0 && a < T && b < T) O[(b >> 1) * 128 + (a >> 1)] = 1; };   // com 1 ponto de folga em volta
            for (let y = 0, i = 3; y < T; y++) for (let x = 0; x < T; x++, i += 4) if (d[i]) { p(x - 1, y - 1); p(x + 1, y - 1); p(x - 1, y + 1); p(x + 1, y + 1); }
            for (const o of O) n += o; F.oc = n < 15000 ? O : null; F.ms = new Map();
        } catch (e) { }
    }
    pintaMalha(prog, t, ex, m, X, Y, ax, ay, bx, by, u, v, ku, kv) {
        const N = 10, C = this.cmd(0, prog, t, this.gco, this.clp, ex), q = this.bra(this.al), V = new Int32Array(121).fill(-1); this.cabe(121, N * N * 6);
        const pt = (i, j) => { const k = j * 11 + i; if (V[k] < 0) { const a = i / N, b = j / N; V[k] = this.v(X + ax * a + bx * b, Y + ay * a + by * b, u + ku * a, v + kv * b, q); } return V[k]; };
        for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) if (m[j * N + i]) { const a = pt(i, j), b = pt(i + 1, j), c = pt(i + 1, j + 1), d = pt(i, j + 1); this.tri(a, b, c); this.tri(a, c, d); } C.n = this.ni - C.i0;
    }
    // luz redonda sobre o fundo que acabou de ser pintado: entra na mesma pintura do fundo, em vez de cobrir a tela de novo
    luzNoFundo(cor, x, y, r, a) {
        const c = this.fundo; if (!c || c !== this.pend || c.n !== 6 || this.gco || this.clp) return false; const k = cor.split(',').map(v => v / 255);
        c.prog = 8; c.ex = [this.a * x + this.e, this.d * y + this.f, r * this.a, a * this.al, k[0], k[1], k[2], 0]; this.pend = null; return true;
    }
    // retângulo com um programa especial: uv de (u0,v0) a (u1,v1)
    quadro4(prog, t, ex, x, y, w, k, u0, v0, u1, v1) {
        const X = this.a * x + this.c * y + this.e, Y = this.b * x + this.d * y + this.f, ax = this.a * w, ay = this.b * w, bx = this.c * k, by = this.d * k, L = this.canvas.width, A = this.canvas.height;
        if (X + Math.max(0, ax) + Math.max(0, bx) <= 0 || Y + Math.max(0, ay) + Math.max(0, by) <= 0 || X + Math.min(0, ax) + Math.min(0, bx) >= L || Y + Math.min(0, ay) + Math.min(0, by) >= A) return;
        const C = this.cmd(0, prog, t, this.gco, this.clp, ex), q = this.bra(this.al); this.cabe(4, 6); const i = this.v(X, Y, u0, v0, q); this.v(X + ax, Y + ay, u1, v0, q); this.v(X + ax + bx, Y + ay + by, u1, v1, q); this.v(X + bx, Y + by, u0, v1, q);
        this.tri(i, i + 1, i + 2); this.tri(i, i + 2, i + 3); C.n = this.ni - C.i0;
    }
    mistura(m, x, y, w, k) {
        if (!(this.al > 0)) return; const F = this.fonte(m[0], false); if (!F) return;
        if (w * k * Math.abs(this.a * this.d - this.b * this.c) > this.canvas.width * this.canvas.height * 0.012) {
            const A = this.malhaFolha(m[0]);
            if (A) return this.pintaMalha(4, F.t, [(m[3] - m[1]) * F.ku, (m[4] - m[2]) * F.kv, m[7], 0], A, this.a * x + this.c * y + this.e, this.b * x + this.d * y + this.f, this.a * w, this.b * w, this.c * k, this.d * k, m[1] * F.ku, m[2] * F.kv, m[5] * F.ku, m[6] * F.kv);
        }
        this.quadro4(4, F.t, [(m[3] - m[1]) * F.ku, (m[4] - m[2]) * F.kv, m[7], 0], x, y, w, k, m[1] * F.ku, m[2] * F.kv, (m[1] + m[5]) * F.ku, (m[2] + m[6]) * F.kv); }
    entorta(im, mapa, t, forca, folga, x, y, w, k) {
        if (!(this.al > 0)) return; const M = this.fonte(mapa, false), F = this.fonte(im, false);
        if (F && M) this.quadro4(6, F.t, [F.w, F.h, folga, forca, Math.cos(t), Math.sin(t), Math.cos(2 * t), Math.sin(2 * t), M.t], x, y, w, k, 0, 0, 1, 1);
    }
    // ---------- recorte ----------
    clip(a, b) {
        if (a && a._c) return this.comCaminho(a, () => this.clip(b)); const o = this.clp || { x0: 0, y0: 0, x1: this.canvas.width, y1: this.canvas.height, rr: null, st: null, livre: null, lote: 0 }, R = this.contornos(), ops = this.ops, q = this.oa;
        let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const C of R) { x0 = Math.min(x0, C.x0); y0 = Math.min(y0, C.y0); x1 = Math.max(x1, C.x1); y1 = Math.max(y1, C.y1); }
        const N = { x0: o.x0, y0: o.y0, x1: o.x1, y1: o.y1, rr: o.rr, st: o.st, livre: o.livre, lote: o.lote }; this.clp = N; if (!R.length) { N.x1 = N.x0; N.y1 = N.y0; return; }
        if (R.length === 1 && R[0].n === 4 && this.reta(R[0])) { N.x0 = Math.max(o.x0, Math.round(x0)); N.y0 = Math.max(o.y0, Math.round(y0)); N.x1 = Math.max(N.x0, Math.min(o.x1, Math.round(x1))); N.y1 = Math.max(N.y0, Math.min(o.y1, Math.round(y1))); return; }
        N.x0 = Math.max(o.x0, Math.floor(x0)); N.y0 = Math.max(o.y0, Math.floor(y0)); N.x1 = Math.max(N.x0, Math.min(o.x1, Math.ceil(x1))); N.y1 = Math.max(N.y0, Math.min(o.y1, Math.ceil(y1)));
        let f = null;   // círculo ou retângulo de canto redondo: conta exata, com beirada macia
        if (ops === 'O' || ops === 'OZ' || ops === 'MO') { const s = q[ops[0] === 'M' ? 1 : 0]; if (!s[4]) f = [s[0], s[1], s[2], s[3], 1]; }
        else if (ops === 'Q' || ops === 'R') { const s = q[0]; f = [s[0] + s[2] / 2, s[1] + s[3] / 2, Math.abs(s[2]) / 2, Math.abs(s[3]) / 2, 0, s[4] || 0]; }
        else if (ops === 'MTTTTZ' || ops === 'MTTTT') { const A = q[1], B = q[3], x = B[0], w = A[0] - x, y = A[1], h = B[1] - y, r = A[4]; if (r <= Math.min(w, h) / 2 + 0.01) f = [x + w / 2, y + h / 2, w / 2, h / 2, 0, r]; }
        const D = this.a * this.d - this.b * this.c;
        if (f && !o.rr && D) {
            const kx = f[4] ? 1 / f[2] : 1, ky = f[4] ? 1 / f[3] : 1, ia = this.d / D, ib = -this.b / D, ic = -this.c / D, id = this.a / D, ie = (this.c * this.f - this.d * this.e) / D, iF = (this.b * this.e - this.a * this.f) / D;
            N.rr = [ia * kx, ib * ky, ic * kx, id * ky, (ie - f[0]) * kx, (iF - f[1]) * ky, f[4] ? 1 : f[2], f[4] ? 1 : f[3], f[4] ? 1 : f[5]]; return;
        }
        N.livre = (o.livre || []).concat([{ R: R, par: a === 'evenodd' }]); this.recorta(N);
    }
    recorta(N) {   // as formas do recorte entram no pacote deste envio
        const T = { t: null, k: 0, m: null }; N.lote = this.lote; N.st = N.livre.map(l => { const s = { par: l.par, i0: this.ni }; this.leque(l.R, T); s.n = this.ni - s.i0; s.q0 = this.ni; this.quatro(T, 0, 0, this.canvas.width, this.canvas.height); return s; }); this.pend = null;
    }
    // ---------- texto (e tudo que tem sombra): pintado numa telinha e guardado ----------
    measureText(t) { const x = this.aux; if (x._f !== this.ft) { x.font = this.ft; x._f = this.ft; x._n = document.fonts.size; } else if (x._n !== document.fonts.size) { x.font = '1px serif'; x.font = this.ft; x._n = document.fonts.size; } x.textAlign = this.ta; x.textBaseline = this.tb; return x.measureText(t); }
    fillText(t, x, y, w) { this.texto(t, x, y, w, false); }
    strokeText(t, x, y, w) { this.texto(t, x, y, w, true); }
    poeTraco(q, e) { q.lineWidth = this.lw * e; q.lineCap = this.cap; q.lineJoin = this.join; q.miterLimit = this.ml; q.strokeStyle = this.ss; if (this.dash) { q.setLineDash(this.dash.map(v => v * e)); q.lineDashOffset = this.dofs * e; } }
    texto(t, x, y, larg, traco) {
        t = String(t); if (!t || !(this.al > 0) || !isFinite(x + y)) return; const tinta = traco ? this.ss : this.fs, plano = typeof tinta === 'string', d = this.canvas.width / (typeof W === 'number' && W ? W : this.canvas.width); let s = this.esc(); if (!(s > 0.02)) return;
        const reto = !this.b && !this.c && this.a > 0 && this.d > 0 && Math.abs(this.a - this.d) < 1e-4; s = Math.min(s, 12); const exato = reto && Math.abs(s - d) < 1e-3;
        if (!exato) s = Math.pow(1.05, Math.ceil(Math.log(s) / Math.log(1.05)));
        const X = this.a * x + this.c * y + this.e, Y = this.b * x + this.d * y + this.f, fx = exato ? Math.round((X - Math.floor(X)) * 4) / 4 : 0, fy = exato ? Math.floor((Y - Math.floor(Y)) * 8) / 8 : 0, sm = this.temSombra;
        const id = plano && !sm ? [t, this.ft, s, fx, fy, tinta, this.ta, this.tb, larg || '', traco ? this.lw + this.join : '', typeof idioma === 'undefined' ? '' : idioma, document.fonts.size].join('|') : null; let c = id && this.textos.get(id);
        if (!c) {
            const M = this.measureText(t), b = (traco ? this.lw / 2 + 1 : 0) + 2 / s + (sm ? (this.sb + Math.abs(this.sy)) / s * 1.5 : 0), l = Math.ceil((Math.max(0, M.actualBoundingBoxLeft) + b) * s) + 1, r = Math.ceil((Math.max(0, M.actualBoundingBoxRight) + b) * s) + 2, up = Math.ceil((Math.max(0, M.actualBoundingBoxAscent) + b) * s) + 1, dn = Math.ceil((Math.max(0, M.actualBoundingBoxDescent) + b) * s) + 2;
            const cv = id ? document.createElement('canvas') : (this.tv || (this.tv = [document.createElement('canvas')]))[0]; cv.width = Math.min(this.maxT, l + r); cv.height = Math.min(this.maxT, up + dn); const q = cv.getContext('2d');
            q.setTransform(s, 0, 0, s, l + fx, up + fy); q.font = this.ft; q.textAlign = this.ta; q.textBaseline = this.tb; if (sm) { q.shadowBlur = this.sb; q.shadowColor = this.sc; q.shadowOffsetX = this.sx; q.shadowOffsetY = this.sy; }
            q.translate(-x, -y); if (traco) { this.poeTraco(q, 1); larg ? q.strokeText(t, x, y, larg) : q.strokeText(t, x, y); } else { q.fillStyle = tinta; larg ? q.fillText(t, x, y, larg) : q.fillText(t, x, y); }
            c = { cv: cv, l: l, u: up }; if (id) this.textos.set(id, c);
        }
        const g = [this.a, this.b, this.c, this.d, this.e, this.f, this.sb, this.sy, this.sx]; this.sb = this.sy = this.sx = 0;
        if (exato) { this.setTransform(1, 0, 0, 1, 0, 0); this.drawImage(c.cv, Math.floor(X) - c.l, Math.floor(Y) - c.u); } else this.drawImage(c.cv, x - c.l / s, y - c.u / s, c.cv.width / s, c.cv.height / s);
        [this.a, this.b, this.c, this.d, this.e, this.f, this.sb, this.sy, this.sx] = g;
    }
    refaz(q) { q.beginPath(); for (const s of this.sub) { if (s.vazio && s.p.length < 4) continue; s.p.forEach((v, i) => { if (i % 2) return; q[i ? 'lineTo' : 'moveTo'](v - this.r0x, s.p[i + 1] - this.r0y); }); if (s.fecha) q.closePath(); } }
    rascunha(faz, caminho, r) {   // desenha com sombra numa telinha e carimba na tela
        let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; const P = (x, y) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); };
        if (caminho) for (const s of this.sub) for (let i = 0; i < s.p.length; i += 2) P(s.p[i], s.p[i + 1]); else for (const [x, y] of [[r[0], r[1]], [r[0] + r[2], r[1]], [r[0], r[1] + r[3]], [r[0] + r[2], r[1] + r[3]]]) P(this.a * x + this.c * y + this.e, this.b * x + this.d * y + this.f);
        const m = this.sb * 1.5 + this.lw * this.esc() + 3; x0 = Math.max(0, Math.floor(x0 - m - Math.abs(this.sx))); y0 = Math.max(0, Math.floor(y0 - m - Math.abs(this.sy))); x1 = Math.min(this.canvas.width, Math.ceil(x1 + m + Math.abs(this.sx))); y1 = Math.min(this.canvas.height, Math.ceil(y1 + m + Math.abs(this.sy))); if (x1 <= x0 || y1 <= y0) return;
        const c = this.rasc, q = this.rg; c.width = x1 - x0; c.height = y1 - y0; this.r0x = x0; this.r0y = y0; q.shadowBlur = this.sb; q.shadowColor = this.sc; q.shadowOffsetX = this.sx; q.shadowOffsetY = this.sy;
        faz(q); const g = [this.a, this.b, this.c, this.d, this.e, this.f, this.sb, this.sy, this.sx]; this.sb = this.sy = this.sx = 0; this.setTransform(1, 0, 0, 1, 0, 0); this.drawImage(c, x0, y0); [this.a, this.b, this.c, this.d, this.e, this.f, this.sb, this.sy, this.sx] = g;
    }
}
// liga no lugar do ctx de sempre; se a placa não aceitar, o jogo segue no modo normal
function desenhoCtx(cv) {
    if (GLD.quer) try {
        const x = new DesenhoGL(cv); GLD.cv = cv; GLD.x = x; GLD.ligado = true;
        // alguém vai fotografar a tela (transição, pausa): entrega o que falta; se o quadro já foi embora, desenha de novo
        GLD.antesDaFoto = () => { if (!x.vivo && typeof render === 'function' && W) { GLD.fotos = (GLD.fotos || 0) + 1; render(); } x.solta(); };
        return x;
    } catch (e) { console.warn('WebGL não ligou:', e); if (GLD.pegou) GLD.desiste(); }   // (uma tela que já virou WebGL não volta a ser 2D: recarrega)
    return cv.getContext('2d', { alpha: false });
}

// ---------- medidor (?medidor): serve para comparar os dois jeitos de desenhar. Tocar nele troca de jeito ----------
if (/[?&]medidor\b/.test(location.search)) window.addEventListener('load', () => {
    const d = document.createElement('div'), t0 = Date.now(); let n = 0, ms = 0, pior = 0, b0 = null, bat = null, t = performance.now();
    d.style.cssText = 'position:fixed;left:50%;bottom:6px;transform:translateX(-50%);z-index:99;background:rgba(0,0,0,.75);color:#ffe9a8;font:12px/1.35 monospace;padding:5px 10px;border-radius:8px;text-align:center;white-space:pre';
    document.body.appendChild(d);
    d.addEventListener('click', () => { const q = location.search.replace(/[?&](webgl|normal)\b/g, '').replace(/^&/, '?'); try { sessionStorage.removeItem('pirateSemGL'); } catch (e) { } location.search = (q ? q + '&' : '?') + (GLD.ligado ? 'normal' : 'webgl'); });
    if (navigator.getBattery) navigator.getBattery().then(b => { bat = b; b0 = b.level; }).catch(() => { });
    const era = render; render = function () { n++; return era.apply(this, arguments); };
    const pede = window.requestAnimationFrame.bind(window);
    window.requestAnimationFrame = f => pede(x => { const a = performance.now(); f(x); if (GLD.x) GLD.x.solta(); const g = performance.now() - a; ms += g; pior = Math.max(pior, g); });
    setInterval(() => {
        const q = performance.now(), s = (q - t) / 1000; t = q;
        d.textContent = (GLD.ligado ? 'WEBGL' : 'NORMAL') + '  ' + Math.round(n / s) + ' quadros/s  ' + (n ? (ms / n).toFixed(1) : 0) + ' ms (pior ' + pior.toFixed(0) + ')\n' +
            Math.floor((Date.now() - t0) / 60000) + ' min' + (bat ? '  bateria ' + Math.round(b0 * 100) + '% > ' + Math.round(bat.level * 100) + '%' + (bat.charging ? ' (carregando)' : '') : '') + '\ntoque aqui para trocar';
        n = ms = pior = 0;
    }, 1000);
});
