'use strict';
// Páginas vivas do livro da história: o mar ondula, a névoa e as nuvens passam, o fogo queima, as velas balançam, a luz pulsa.
// A placa de vídeo entorta de leve a própria ilustração, só onde o mapa de movimento manda (assets/images/historia/vida/<página>.webp,
// feito por scripts/livro_vivo.py). Sem mapa, sem WebGL ou aberto direto do computador (file:), aparece a ilustração parada de sempre.
const PAG_VIVA = { fps: 30, gl: null, cv: null, ok: true, tex: {}, mapas: {}, ult: '', ultT: -1 };
const PAG_VIVA_COM = ('prologo-1 prologo-2 prologo-3 prologo-aviso prologo-6 prologo-naufragio prologo-tempestade prologo-silhueta ' +
    'sobrevivente-1 sobrevivente-2 sobrevivente-3 fim-1 fim-2 fim-passagem fim-3 fim-conves-2 fim-4 fim-5 fim-vela bruxa-1 bruxa-2 bruxa-fio bruxa-3 ' +
    'cap2-prologo-1 cap2-prologo-2 cap2-prologo-3 cap2-prologo-4 cap2-prologo-5 cap2-prologo-6 cap2-capita-1 cap2-capita-2 cap2-capita-3 cap2-capita-4 cap2-capita-5 ' +
    'cap2-camara-1 cap2-camara-2 cap2-camara-3 cap2-camara-4 cap2-camara-5 cap2-camara-6 cap2-camara-7 cap2-camara-8 ' +
    'cap2-fim-1 cap2-fim-2 cap2-fim-3 cap2-fim-4 cap2-fim-5 cap2-fim-6 cap2-fim-7 modo-historia modo-infinito modo-dificil').split(' ');
const PAG_VIVA_VS = 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
const PAG_VIVA_FS = `precision highp float;varying vec2 v;uniform sampler2D im,mp;uniform vec2 s;uniform float t,rd;
vec3 faixa(float n){return texture2D(mp,vec2(v.x,(clamp(v.y,.004,.996)+n)/3.)).rgb;}
void main(){
  vec3 a=faixa(0.),b=faixa(1.);float sobe=faixa(2.).r;vec2 q=v*s;vec2 d=vec2(0.);
  d+=a.r*vec2(3.*sin(q.y*.085+t*1.7)+1.6*sin(q.y*.19-t*2.3+q.x*.02),1.5*sin(q.x*.03+t*1.4+q.y*.05));
  float fo=a.b*(.6+.4*sin(q.x*.05+t*3.));
  d+=fo*vec2(4.*sin(q.y*.06+t*8.)+2.*sin(q.y*.13+t*13.),4.*sin(q.x*.07+t*7.)+3.*sin(t*11.));
  d+=b.r*vec2(2.6*sin(t*1.5-q.y*.014+q.x*.01),3.*sin(t*1.5+q.x*.022));
  vec2 f=a.g*vec2(20.,2.*sin(q.x*.01))+sobe*vec2(7.*sin(q.y*.04+t*1.2),34.);
  if(rd>0.){vec2 z=(q-vec2(.51,.635)*s)*vec2(1.,1.85);float n=faixa(2.).g*.15*(1.+90./(length(z)+45.));f+=n*vec2(-z.y,z.x/1.85);}
  float p1=fract(t*.22),p2=fract(t*.22+.5),w=abs(2.*p1-1.);
  vec3 c=mix(texture2D(im,v+(d+f*(p1-.5))/s).rgb,texture2D(im,v+(d+f*(p2-.5))/s).rgb,w);
  float l=max(c.r,max(c.g,c.b));
  c*=1.+b.g*(.13*sin(t*1.9)+.05*sin(t*4.3+1.))*smoothstep(.25,.8,l)+a.b*(.10*sin(t*9.)+.06*sin(t*15.));
  c*=1.+b.b*.55*smoothstep(.45,.85,l)*sin(t*2.6+4.*sin(q.x*.045)+4.*cos(q.y*.05));
  gl_FragColor=vec4(c,1.);
}`;
function pagVivaLiga() {
    const P = PAG_VIVA;
    P.cv = document.createElement('canvas');
    const g = P.gl = P.cv.getContext('webgl', { alpha: false, antialias: false, depth: false, preserveDrawingBuffer: true, powerPreference: 'low-power' });
    if (!g) throw new Error('sem webgl');
    P.cv.addEventListener('webglcontextlost', () => { P.ok = false; });
    const pr = g.createProgram();
    for (const [tipo, cod] of [[g.VERTEX_SHADER, PAG_VIVA_VS], [g.FRAGMENT_SHADER, PAG_VIVA_FS]]) { const s = g.createShader(tipo); g.shaderSource(s, cod); g.compileShader(s); g.attachShader(pr, s); }
    g.linkProgram(pr);
    if (!g.getProgramParameter(pr, g.LINK_STATUS)) throw new Error('programa');
    g.useProgram(pr);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
    const l = g.getAttribLocation(pr, 'p'); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, 2, g.FLOAT, false, 0, 0);
    g.uniform1i(g.getUniformLocation(pr, 'im'), 0); g.uniform1i(g.getUniformLocation(pr, 'mp'), 1);
    P.us = g.getUniformLocation(pr, 's'); P.ut = g.getUniformLocation(pr, 't'); P.ur = g.getUniformLocation(pr, 'rd');
}
function pagVivaTextura(im) {
    const g = PAG_VIVA.gl, x = g.createTexture();
    g.bindTexture(g.TEXTURE_2D, x); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, im);
    for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v);
    return x;
}
function pagVivaMapa(arq) {   // o mapa de movimento da página (historia.js já pede junto com a ilustração)
    const P = PAG_VIVA, nome = (arq || '').replace('.jpg', '');
    if (!P.ok || location.protocol === 'file:' || !PAG_VIVA_COM.includes(nome)) return null;
    let m = P.mapas[nome];
    if (!m) { m = P.mapas[nome] = new Image(); m.src = nome.startsWith('modo-') ? 'assets/images/modos/' + nome + '-vida.webp' : 'assets/images/historia/vida/' + nome + '.webp'; }
    return m;
}
// no lugar da ilustração em ctx.drawImage: devolve a página viva (canvas do mesmo tamanho) ou a própria ilustração
function pagViva(im, arq, larg) {   // larg: pinta menor que a arte, do tamanho que aparece (cards de modo)
    const P = PAG_VIVA, nome = (arq || '').replace('.jpg', '');
    if (!P.ok || location.protocol === 'file:' || !PAG_VIVA_COM.includes(nome)) return im;
    const m = pagVivaMapa(arq);
    if (!ilhasOk(m)) return im;
    const iw = im.naturalWidth, ih = im.naturalHeight;
    try {
        if (!P.gl) pagVivaLiga();
        const g = P.gl;
        if (P.ult === nome && Math.abs(clock - P.ultT) < 1 / P.fps) return P.cv;   // 30 quadros por segundo bastam e esquentam menos
        let T = P.tex[nome];
        if (!T) {
            const L = Object.keys(P.tex);   // guarda só as 3 últimas páginas na placa de vídeo
            if (L.length > 2) { for (const x of P.tex[L[0]]) g.deleteTexture(x); delete P.tex[L[0]]; }
            g.pixelStorei(g.UNPACK_ALIGNMENT, 1);
            T = P.tex[nome] = [pagVivaTextura(im), pagVivaTextura(m)];
        }
        const pw = Math.min(iw, larg || iw), ph = Math.round(pw * ih / iw);
        if (P.cv.width !== pw || P.cv.height !== ph) { P.cv.width = pw; P.cv.height = ph; }
        g.viewport(0, 0, pw, ph);
        g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, T[1]); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, T[0]);
        g.uniform2f(P.us, iw, ih); g.uniform1f(P.ut, clock % 1000); g.uniform1f(P.ur, nome === 'modo-infinito' ? 1 : 0);   // redemoinho girando
        g.drawArrays(g.TRIANGLES, 0, 3);
        P.ult = nome; P.ultT = clock;
        return P.cv;
    } catch (e) { P.ok = false; return im; }   // aparelho sem suporte: ilustração parada
}
