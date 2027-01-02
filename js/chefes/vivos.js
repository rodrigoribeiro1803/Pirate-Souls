'use strict';
// Chefes vivos: a pose parada respira, o cabelo, a capa, as cobras e o rabo se mexem e, às vezes, o chefe pisca.
// Cada arte daqui tem ao lado <arte>-vivo.webp (24 quadros em ciclo) e, se pisca, <arte>-pisca.png (meio fechado e fechado).
// Feitos por scripts/vivos.py a partir da arte aprovada. Sem a folha (ainda baixando), aparece a arte parada de sempre.
const VIVO = { n: 24, col: 6, ciclo: 3.4, folga: 12, cada: 4.3, fecha: 0.2 };   // folga: borda a mais de cada quadro, em pixels da arte
const VIVOS = {                        // sobe: quanto a cabeça sobe com o ar; olhos: onde vai o remendo das pálpebras (x, y, largura, altura); fase: segundos fora do ritmo dos outros; ciclo e folga: no lugar dos de cima
  'baleia/baleia-parada': { sobe: 0, olhos: [170, 214, 58, 54] },
  'bruxa/bruxa-costurando': { sobe: 3.6, olhos: [206, 126, 62, 23] },
  'caranguejo/caranguejo-parado': { sobe: 5, olhos: [309, 46, 280, 113] },
  'enguia/enguia-acesa': { sobe: 0 },
  'enguia/enguia-apagada': { sobe: 0, olhos: [83, 172, 40, 25] },
  'fantasma/capitao-fantasma-parado': { sobe: 5 },
  'kraken/kraken-corpo': { sobe: 6, olhos: [148, 173, 169, 81] },
  'kraken/kraken-furioso': { sobe: 6, olhos: [148, 173, 169, 81] },
  'musico/musico-tocando': { sobe: 3 },
  'sereia/sereia-parada': { sobe: 3.6, olhos: [185, 96, 82, 31] },
  'tartaruga/tartaruga-parada': { sobe: 0, olhos: [90, 230, 66, 49] },
  'tubarao/tubarao-parado': { sobe: 0, olhos: [252, 250, 87, 96] },
  'afrodite/afrodite-olha': { sobe: 3.2, olhos: [145, 120, 99, 38] },
  'afrodite/afrodite-parada': { sobe: 3.2, olhos: [141, 127, 100, 34] },
  'ares/ares-parado': { sobe: 4, olhos: [133, 173, 88, 31] },
  'ares/morgana-parada': { fase: 1.9, sobe: 2.8, olhos: [121, 101, 74, 30] },
  'ciclope/ciclope-parado': { sobe: 4.5, olhos: [200, 61, 55, 32] },
  'hades/hades-parado': { sobe: 3.6, olhos: [162, 94, 72, 22] },
  'hidra/base': { sobe: 0 },
  'medusa/medusa-parada': { sobe: 3.2 },
  'minotauro/minotauro-parado': { sobe: 5 },
  'zeus/zeus-parado': { sobe: 4.2, olhos: [179, 64, 67, 23] },
  // poses que o chefe segura por mais tempo (sem piscar)
  'afrodite/afrodite-golpe': { sobe: 3, ciclo: 1.8, folga: 12 },
  'ares/ares-ergue': { sobe: 4, ciclo: 1.8, folga: 12 },
  'bruxa/bruxa-feitico': { sobe: 4, ciclo: 1.8, folga: 12 },
  'ciclope/ciclope-ergue': { sobe: 4, ciclo: 1.6, folga: 12 },
  'ciclope/ciclope-tonto': { sobe: 6, ciclo: 3, folga: 12 },
  'fantasma/capitao-fantasma-preparando': { sobe: 5, ciclo: 2.4, folga: 12 },
  'hades/hades-arma': { sobe: 3, ciclo: 2.2, folga: 12 },
  'hades/hades-livro': { sobe: 3, ciclo: 3, folga: 12 },
  'medusa/medusa-petrificando': { sobe: 3, ciclo: 2.6, folga: 12 },
  'minotauro/minotauro-raspa-frente': { sobe: 4, ciclo: 1.3, folga: 12 },
  'minotauro/minotauro-tonto': { sobe: 6, ciclo: 3, folga: 12 },
  'poseidon/poseidon-ergue': { sobe: 3.5, ciclo: 2.2, folga: 12 },
  'sereia/sereia-preparando': { sobe: 3.6, ciclo: 2.4, folga: 12 },
  'zeus/zeus-ergue': { sobe: 3.5, ciclo: 2, folga: 12 },
  'zeus/zeus-lanca': { sobe: 3, ciclo: 2, folga: 12 },
  // Guardiões (js/chefes/subchefes.js): cada um no seu ritmo (ciclo) e com borda maior (folga), para asa e rabo não cortarem
  '../subchefes/aranha': { sobe: 0, ciclo: 1.7, folga: 24 },
  '../subchefes/arraia': { sobe: 0, ciclo: 2, folga: 24 },
  '../subchefes/arraia-2': { sobe: 0, ciclo: 2, folga: 24 },
  '../subchefes/ave-bronze': { sobe: 0, ciclo: 1.6, folga: 24 },
  '../subchefes/ave-bronze-2': { sobe: 0, ciclo: 1.6, folga: 24 },
  '../subchefes/baiacu': { sobe: 0, ciclo: 2.2, folga: 24 },
  '../subchefes/cavalo-mares': { sobe: 0, ciclo: 1.1, folga: 24 },
  '../subchefes/concha': { sobe: 6, ciclo: 2.6, folga: 24 },
  '../subchefes/contramestre': { sobe: 4, ciclo: 2.6, folga: 24 },
  '../subchefes/ermitao': { sobe: 0, ciclo: 2, folga: 24 },
  '../subchefes/espantalho': { sobe: 0, ciclo: 2.8, folga: 24 },
  '../subchefes/guerreiro': { sobe: 3.5, ciclo: 2.6, folga: 24 },
  '../subchefes/guerreiro-2': { sobe: 3.5, ciclo: 2.6, folga: 24 },
  '../subchefes/livro': { sobe: 0, ciclo: 2.4, folga: 24 },
  '../subchefes/macaco': { sobe: 0, ciclo: 2.8, folga: 24 },
  '../subchefes/morcego': { sobe: 0, ciclo: 0.97, folga: 24 },
  '../subchefes/narval': { sobe: 0, ciclo: 1.6, folga: 24 },
  '../subchefes/nuvem': { sobe: 4, ciclo: 2.6, folga: 24 },
  '../subchefes/nuvem-2': { sobe: 4, ciclo: 2.6, folga: 24 },
  '../subchefes/remora': { sobe: 0, ciclo: 1.2, folga: 24 },
  '../subchefes/sapo': { sobe: 5, ciclo: 2.4, folga: 24 },
  '../subchefes/serpente-pedra': { sobe: 0, ciclo: 2.6, folga: 24 },
  '../subchefes/tambor': { sobe: 0, ciclo: 1.5, folga: 24 },
  '../subchefes/tentaculo': { sobe: 0, ciclo: 3, folga: 24 },
  '../subchefes/tentaculo-2': { sobe: 0, ciclo: 3, folga: 24 },
  '../subchefes/baiacu-2': { sobe: 0, ciclo: 1.1, folga: 24 },
  '../subchefes/cavalo-mares-2': { sobe: 0, ciclo: 1.1, folga: 24 },
  '../subchefes/concha-2': { sobe: 5, ciclo: 1.3, folga: 24 },
  '../subchefes/ermitao-2': { sobe: 0, ciclo: 1.2, folga: 24 },
  '../subchefes/livro-2': { sobe: 0, ciclo: 0.9, folga: 24 },
  '../subchefes/morcego-2': { sobe: 0, ciclo: 1.3, folga: 24 },
  '../subchefes/narval-2': { sobe: 0, ciclo: 0.7, folga: 24 },
  '../subchefes/sapo-2': { sobe: 0, ciclo: 1.2, folga: 24 },
  '../subchefes/serpente-pedra-2': { sobe: 6, ciclo: 2.4, folga: 24 },
  // vendedores da taverna (js/menu/taverna.js); acenando = o joinha de quando você chega ou compra
  '../taverna/castor-acenando': { sobe: 5, ciclo: 1.1, folga: 12 },
  '../taverna/espadarte-acenando': { sobe: 5, ciclo: 1.1, folga: 12 },
  '../taverna/garca-acenando': { sobe: 5, ciclo: 1.1, folga: 12 },
  '../taverna/morsa-acenando': { sobe: 5, ciclo: 1.1, folga: 12 },
  '../taverna/orangotango-acenando': { sobe: 5, ciclo: 1.1, folga: 12 },
  '../taverna/taverneiro-acenando': { sobe: 5, ciclo: 1.1, folga: 12 },
  '../taverna/castor-parado': { sobe: 4, olhos: [174, 66, 84, 22] },
  '../taverna/espadarte-parado': { sobe: 3.6, olhos: [200, 82, 28, 19] },
  '../taverna/garca-parada': { sobe: 3.4, olhos: [127, 46, 76, 29] },
  '../taverna/morsa-parada': { sobe: 4, olhos: [180, 73, 89, 33] },
  '../taverna/orangotango-parado': { sobe: 3.5, olhos: [159, 124, 64, 26] },
  '../taverna/taverneiro-parado': { sobe: 3.6, olhos: [262, 60, 97, 68] },
  // mascotes do convés (scripts/mascotes_vivos.py; o piscar já vem na folha)
  '../barco/gaivota-1': { sobe: 0, ciclo: 3.2, folga: 24 },
  '../barco/gaivota-2': { sobe: 0, ciclo: 0.42, folga: 24 },
  '../barco/rato-1': { sobe: 0, ciclo: 3.2, folga: 24 },
  '../barco/rato-2': { sobe: 0, ciclo: 0.5, folga: 24 },
  '../barco/gato-1': { sobe: 0, ciclo: 3.2, folga: 24 },
  '../barco/gato-2': { sobe: 0, ciclo: 0.5, folga: 24 },
  '../barco/cachorro-1': { sobe: 0, ciclo: 2, folga: 24 },
  '../barco/cachorro-2': { sobe: 0, ciclo: 0.44, folga: 24 },
  '../barco/papagaio-1': { sobe: 0, ciclo: 3.2, folga: 24 },
  '../barco/papagaio-2': { sobe: 0, ciclo: 0.42, folga: 24 },
  '../barco/tucano-1': { sobe: 0, ciclo: 3.2, folga: 24 },
  '../barco/tucano-2': { sobe: 0, ciclo: 0.42, folga: 24 },
  '../barco/macaco-1': { sobe: 0, ciclo: 3.2, folga: 24 },
  '../barco/macaco-2': { sobe: 0, ciclo: 0.46, folga: 24 },
  '../barco/arara-1': { sobe: 0, ciclo: 3.2, folga: 24 },
  '../barco/arara-2': { sobe: 0, ciclo: 0.42, folga: 24 },
  '../barco/coruja-1': { sobe: 0, ciclo: 3.2, folga: 24 },
  '../barco/coruja-2': { sobe: 0, ciclo: 0.42, folga: 24 },
  // Jasper, em cada roupa (rec: só essa faixa da largura foi guardada na folha: x, largura)
  '../capitao/capitao-parado-1': { fase: 1.1, sobe: 1.9, rec: [108, 194], olhos: [185, 65, 50, 23] },
  '../capitao/roupas/almirante/capitao-parado-1': { fase: 1.1, sobe: 1.9, rec: [108, 194], olhos: [186, 65, 50, 23] },
  '../capitao/roupas/corsario/capitao-parado-1': { fase: 1.1, sobe: 1.9, rec: [108, 194], olhos: [187, 67, 50, 23] },
  '../capitao/roupas/esqueleto/capitao-parado-1': { fase: 1.1, sobe: 1.9, rec: [108, 194], olhos: [186, 65, 50, 24] },
  '../capitao/roupas/explorador/capitao-parado-1': { fase: 1.1, sobe: 1.9, rec: [108, 194], olhos: [186, 65, 50, 23] },
  '../capitao/roupas/fantasma/capitao-parado-1': { fase: 1.1, sobe: 1.9, rec: [108, 194], olhos: [186, 65, 50, 23] },
  '../capitao/roupas/labirinto/capitao-parado-1': { fase: 1.1, sobe: 1.9, rec: [108, 194], olhos: [187, 69, 53, 24] },
  '../capitao/roupas/mares/capitao-parado-1': { fase: 0.9, sobe: 1.9, rec: [108, 194], olhos: [187, 65, 50, 24] },
  '../capitao/roupas/submundo/capitao-parado-1': { fase: 0.6, sobe: 1.9, rec: [108, 194], olhos: [188, 66, 49, 23] },
  '../capitao/roupas/olimpo/capitao-parado-1': { fase: 2.1, sobe: 1.9, rec: [108, 194], olhos: [189, 65, 49, 23] },
  '../capitao/roupas/gladiador/capitao-parado-1': { fase: 1.6, sobe: 1.9, rec: [108, 194], olhos: [187, 75, 49, 24] },
  '../capitao/roupas/rei/capitao-parado-1': { fase: 1.1, sobe: 1.9, rec: [108, 194], olhos: [186, 67, 51, 23] },
};
const vivoOk = im => !!im && !!im.vivo && im.vivo.complete && im.vivo.naturalWidth > 0;
// chame ao carregar a arte: baixa a folha junto (só na ilha daquele chefe)
function vivoLiga(im, nome) {
  if (!im || !VIVOS[nome] || im.vivo) return im;
  const cria = s => { const i = new Image(); i.src = 'assets/images/chefes/' + nome + s; if (i.decode) i.decode().catch(() => {}); return i; };
  im.vivo = cria('-vivo.webp'); im.vivoDados = VIVOS[nome];
  if (VIVOS[nome].olhos) im.pisca = cria('-pisca.png');
  return im;
}
// Movimento liso: as folhas têm poucos quadros por segundo (6 ou 7), e trocar de um para o outro dava a impressão de engasgo.
// Aqui os dois quadros vizinhos são misturados na proporção certa, 60 vezes por segundo, numa telinha do tamanho do quadro.
// pos = quadro com fração; larg = largura em que vai aparecer (px da tela); devolve a telinha pronta para desenhar
// Celular frio: a telinha tem só o tamanho que aparece, e a mistura só é refeita quando mudou de verdade (um quinto de quadro,
// umas 30 vezes por segundo nas folhas lentas); entre uma e outra vale a mesma telinha.
const LISO_PASSO = 0.2;
function vivoLiso(F, col, n, pos, fw, fh, larg) {
  const q = Math.floor(pos) % n, u = pos - Math.floor(pos), p = (q + 1) % n;
  if (ctx.mistura) return { _mi: [F, q % col * fw, Math.floor(q / col) * fh, p % col * fw, Math.floor(p / col) * fh, fw, fh, u] };   // em WebGL: a placa mistura os dois quadros
  let c = F.liso;
  if (!c) { c = F.liso = document.createElement('canvas'); c.g = c.getContext('2d'); c.k = 0; c.pos = -9; }
  const e = larg ? larg * telaDpr() / fw : 1, k = Math.max(c.k, e <= 0.5 ? 0.5 : e <= 0.75 ? 0.75 : 1);
  if (k !== c.k) { c.k = k; c.pos = -9; c.width = Math.round(fw * k); c.height = Math.round(fh * k); }
  const anda = pos - c.pos;
  if (anda >= 0 && anda < LISO_PASSO) return c;
  c.pos = pos;
  const g = c.g;
  g.globalCompositeOperation = 'copy'; g.globalAlpha = 1 - u; g.drawImage(F, q % col * fw, Math.floor(q / col) * fh, fw, fh, 0, 0, c.width, c.height);
  g.globalCompositeOperation = 'lighter'; g.globalAlpha = u; g.drawImage(F, p % col * fw, Math.floor(p / col) * fh, fw, fh, 0, 0, c.width, c.height);
  return c;
}
// no lugar de ctx.drawImage(im, x, y, w, h)
// (fase: segundos a mais, para dois iguais na tela não se mexerem juntos)
function vivoQuadro(im, x, y, w, h, fase) {   // (vivoPinta, com a troca de pose suave, está em vida.js)
  if (!vivoOk(im)) {                                                       // pose rápida, sem folha: só respira, sem tirar o pé do chão
    const ar = 0.004 * Math.sin(clock * 3.6 + (fase || 0));
    ctx.drawImage(im, x + w * ar / 2, y - h * ar * 2, w * (1 - ar), h * (1 + ar * 2)); return;
  }
  const V = VIVO, iw = im.naturalWidth, ih = im.naturalHeight, kx = w / iw, ky = h / ih, F = im.vivo, fw = F.naturalWidth / V.col, fh = F.naturalHeight / (V.n / V.col);
  const t = clock + (im.vivoDados.fase || 0) + (fase || 0), q = t / (im.vivoDados.ciclo || V.ciclo) * V.n % V.n, fo = im.vivoDados.folga || V.folga;
  const [rx, rw] = im.vivoDados.rec || [0, iw];
  ctx.drawImage(vivoLiso(F, V.col, V.n, q, fw, fh, (rw + 2 * fo) * kx), x + (rx - fo) * kx, y - fo * ky, (rw + 2 * fo) * kx, (ih + 2 * fo) * ky);
  const u = (t % V.cada) / V.fecha, o = im.vivoDados.olhos;                // pisca: meio fechado, fechado, meio fechado
  if (!o || u >= 1 || !im.pisca.complete || !im.pisca.naturalWidth) return;
  const p = im.pisca, ph = p.naturalHeight / 2, ar = 0.5 - 0.5 * Math.cos(q / V.n * Math.PI * 2);
  ctx.drawImage(p, 0, u > 0.25 && u < 0.75 ? ph : 0, p.naturalWidth, ph, x + o[0] * kx, y + (o[1] - im.vivoDados.sobe * ar) * ky, o[2] * kx, o[3] * ky);
}
// Capítulo 1: a arte parada já vem no carregamento do jogo; a folha só baixa quando o chefe vai aparecer (startBoss, em chefes.js)
const VIVO_CAP1 = {
  sereia: () => [[SEREIA_POSES.parada.img, 'sereia/sereia-parada'], [SEREIA_POSES.preparando.img, 'sereia/sereia-preparando']], fantasma: () => [[FANT_POSES.parado.img, 'fantasma/capitao-fantasma-parado'], [FANT_POSES.preparando.img, 'fantasma/capitao-fantasma-preparando']],
  tartaruga: () => [[TARTARUGA_POSES.parada.img, 'tartaruga/tartaruga-parada']], tubarao: () => [[TUB_POSES.parado, 'tubarao/tubarao-parado']],
  caranguejo: () => [[CARANG_POSES.parado, 'caranguejo/caranguejo-parado']], enguia: () => [[ENG.apagada, 'enguia/enguia-apagada'], [ENG.acesa, 'enguia/enguia-acesa']],
  musico: () => [[MUS.tocando, 'musico/musico-tocando']], baleia: () => [[BALEIA_POSES.parada.img, 'baleia/baleia-parada']],
  bruxa: () => [[BRU.costurando, 'bruxa/bruxa-costurando'], [BRU.feitico, 'bruxa/bruxa-feitico']], kraken: () => [[KR.corpo, 'kraken/kraken-corpo'], [KR.furioso, 'kraken/kraken-furioso']]
};
function vivoDoChefe(kind) { if (VIVO_CAP1[kind]) for (const [im, nome] of VIVO_CAP1[kind]()) vivoLiga(im, nome); }
