'use strict';
// ============================================================
// MOVIMENTO LISO DA LOJA: Jasper de cada roupa, naviozinhos na garrafa e runs. A placa de vídeo entorta a própria arte a cada quadro
// da tela, sem trocar de desenho (as folhas de 16 quadros davam saltinhos). Quem manda é o mapa assets/images/vida/<nome>-mapa.webp
// (MAPA=1 scripts/vida_lojas.py). Sem WebGL, ou aberto direto do computador (file:), vidaPinta (vida.js) usa a folha de quadros.
// ============================================================
const LISA = { gl: null, cv: null, ok: location.protocol !== 'file:', itens: {}, entra: 0.9 };   // entra: segundos até o movimento chegar ao tamanho normal
const LISA_FS = `precision highp float;varying vec2 v;uniform sampler2D im,mp;uniform vec2 s;uniform vec4 o;uniform float f,a;
vec3 m(float n){return (texture2D(mp,vec2(v.x,(clamp(v.y,.006,.994)+n)/4.)).rgb*255.-128.)*(12./127.);}
void main(){
  vec3 A=m(0.),B=m(1.),C=m(2.);float l=m(3.).r;
  vec2 d=vec2(A.r*o.x+A.g*o.y+B.g*o.z+B.b*o.w,A.b*o.x+B.r*o.y+C.r*o.z+C.g*o.w)*a;
  vec2 q=(v*(s+2.*f)-f-d)/s;
  vec2 k=clamp(q*s+.5,0.,1.)*clamp((1.-q)*s+.5,0.,1.);
  vec4 c=texture2D(im,q)*k.x*k.y;
  gl_FragColor=vec4(min(c.rgb*(1.+(C.b*o.x+l*o.y)/24.*a),c.a),c.a);
}`;
function lisaLiga() {
    const L = LISA; L.cv = document.createElement('canvas'); L.cv.width = L.cv.height = 64;
    const g = L.gl = L.cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: 'low-power' });
    if (!g) throw new Error('sem webgl');
    L.cv.addEventListener('webglcontextlost', () => { L.ok = false; });
    const pr = g.createProgram();
    for (const [tipo, cod] of [[g.VERTEX_SHADER, PAG_VIVA_VS], [g.FRAGMENT_SHADER, LISA_FS]]) { const s = g.createShader(tipo); g.shaderSource(s, cod); g.compileShader(s); g.attachShader(pr, s); }
    g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) throw new Error('programa');
    g.useProgram(pr);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
    const l = g.getAttribLocation(pr, 'p'); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, 2, g.FLOAT, false, 0, 0);
    for (const n of ['im', 'mp', 's', 'o', 'f', 'a']) L['u_' + n] = g.getUniformLocation(pr, n);
    g.uniform1i(L.u_im, 0); g.uniform1i(L.u_mp, 1); g.uniform1f(L.u_f, VIDA_FO);
}
function lisaTextura(im, alfa) {
    const g = LISA.gl, x = g.createTexture(), F = alfa ? g.RGBA : g.RGB;
    g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, alfa); g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL, g.NONE); g.pixelStorei(g.UNPACK_ALIGNMENT, 1);
    g.bindTexture(g.TEXTURE_2D, x); g.texImage2D(g.TEXTURE_2D, 0, F, F, g.UNSIGNED_BYTE, im);
    for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v);
    return x;
}
function lisaItem(nome) {   // pede o mapa (uns 60 KB)
    let I = LISA.itens[nome];
    if (!I) { I = LISA.itens[nome] = { mapa: new Image(), tex: null, a: 0, ult: -9 }; I.mapa.src = 'assets/images/vida/' + nome + '-mapa.webp'; }
    return I;
}
// ao abrir o livro e a cada página: liga a placa de vídeo e deixa prontos os vizinhos, para a página nova não engasgar
function lisaPrepara(nomes) { if (LISA.ok) for (const n of nomes) lisaItem(n); }
// desenha a arte mexendo no lugar de ctx.drawImage(im, x, y, w, h); devolve false se não dá (aí entra a folha de quadros).
// Toda página começa com a arte parada e o movimento cresce aos poucos; enquanto a folha do livro vira, ele espera (segura)
function lisaPinta(nome, im, x, y, w, h, ciclo, segura) {
    const L = LISA; if (!L.ok) return false;
    const I = lisaItem(nome);
    if (I.mapa.complete && !I.mapa.naturalWidth) return false;       // sem mapa
    if (clock - I.ult > 0.25 || clock < I.ult) I.a = 0;
    const dt = Math.min(0.05, Math.max(0, clock - I.ult)); I.ult = clock;
    if (!I.mapa.complete) { ctx.drawImage(im, x, y, w, h); return true; }
    if (ctx.entorta) {   // em WebGL (desenho-gl.js): a mesma conta, direto na tela
        if (!segura) I.a = Math.min(1, I.a + dt / L.entra);
        const kx = w / im.naturalWidth * VIDA_FO, ky = h / im.naturalHeight * VIDA_FO;
        ctx.entorta(im, I.mapa, clock / ciclo % 1 * Math.PI * 2, I.a * I.a * (3 - 2 * I.a), VIDA_FO, x - kx, y - ky, w + 2 * kx, h + 2 * ky); return true;
    }
    try {
        if (!L.gl) lisaLiga();
        const g = L.gl;
        if (!I.tex) I.tex = [lisaTextura(im, true), lisaTextura(I.mapa, false)];
        if (!segura) I.a = Math.min(1, I.a + dt / L.entra);
        const iw = im.naturalWidth, ih = im.naturalHeight, kx = w / iw * VIDA_FO, ky = h / ih * VIDA_FO, d = telaDpr() * (ctx.getTransform().a / telaDpr() || 1);
        const pw = Math.min(1400, Math.ceil((w + 2 * kx) * d)), ph = Math.min(1400, Math.ceil((h + 2 * ky) * d));
        if (L.cv.width < pw || L.cv.height < ph) { L.cv.width = Math.max(L.cv.width, pw); L.cv.height = Math.max(L.cv.height, ph); }   // só cresce
        g.viewport(0, L.cv.height - ph, pw, ph);
        g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT);
        g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, I.tex[1]); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, I.tex[0]);
        const t = clock / ciclo % 1 * Math.PI * 2, a = I.a * I.a * (3 - 2 * I.a);
        g.uniform2f(L.u_s, iw, ih); g.uniform4f(L.u_o, Math.cos(t), Math.sin(t), Math.cos(2 * t), Math.sin(2 * t)); g.uniform1f(L.u_a, a);
        g.enable(g.SCISSOR_TEST); g.scissor(0, L.cv.height - ph, pw, ph);
        g.drawArrays(g.TRIANGLES, 0, 3); g.disable(g.SCISSOR_TEST);
        ctx.drawImage(L.cv, 0, 0, pw, ph, x - kx, y - ky, w + 2 * kx, h + 2 * ky);
        return true;
    } catch (e) { L.ok = false; return false; }
}
// ao entrar na taverna: liga a placa de vídeo antes de qualquer página precisar dela
function lisaAquece() { if (LISA.ok && !LISA.gl) setTimeout(() => { try { if (!LISA.gl) lisaLiga(); } catch (e) { LISA.ok = false; } }, 60); }
