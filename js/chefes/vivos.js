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
  // vendedores da taverna (js/menu/taverna.js)
  '../taverna/castor-parado': { sobe: 4, olhos: [174, 66, 84, 22] },
  '../taverna/espadarte-parado': { sobe: 3.6, olhos: [200, 82, 28, 19] },
  '../taverna/garca-parada': { sobe: 3.4, olhos: [127, 46, 76, 29] },
  '../taverna/morsa-parada': { sobe: 4, olhos: [180, 73, 89, 33] },
  '../taverna/orangotango-parado': { sobe: 3.5, olhos: [159, 124, 64, 26] },
  '../taverna/taverneiro-parado': { sobe: 3.6, olhos: [262, 60, 97, 68] },
  // Jasper, em cada roupa (rec: só essa faixa da largura foi guardada na folha: x, largura)
  '../capitao/capitao-parado-1': { fase: 1.1, sobe: 1.9, rec: [108, 194], olhos: [185, 65, 50, 23] },
  '../capitao/roupas/almirante/capitao-parado-1': { fase: 1.1, sobe: 1.9, rec: [108, 194], olhos: [186, 65, 50, 23] },
  '../capitao/roupas/corsario/capitao-parado-1': { fase: 1.1, sobe: 1.9, rec: [108, 194], olhos: [187, 67, 50, 23] },
  '../capitao/roupas/esqueleto/capitao-parado-1': { fase: 1.1, sobe: 1.9, rec: [108, 194], olhos: [186, 65, 50, 24] },
  '../capitao/roupas/explorador/capitao-parado-1': { fase: 1.1, sobe: 1.9, rec: [108, 194], olhos: [187, 66, 51, 23] },
  '../capitao/roupas/fantasma/capitao-parado-1': { fase: 1.1, sobe: 1.9, rec: [108, 194], olhos: [186, 65, 50, 23] },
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
// no lugar de ctx.drawImage(im, x, y, w, h)
// (fase: segundos a mais, para dois iguais na tela não se mexerem juntos)
function vivoPinta(im, x, y, w, h, fase) {
  if (!vivoOk(im)) { ctx.drawImage(im, x, y, w, h); return; }
  const V = VIVO, iw = im.naturalWidth, ih = im.naturalHeight, kx = w / iw, ky = h / ih, F = im.vivo, fw = F.naturalWidth / V.col, fh = F.naturalHeight / (V.n / V.col);
  const t = clock + (im.vivoDados.fase || 0) + (fase || 0), q = Math.floor(t / (im.vivoDados.ciclo || V.ciclo) * V.n) % V.n, fo = im.vivoDados.folga || V.folga;
  const [rx, rw] = im.vivoDados.rec || [0, iw];
  ctx.drawImage(F, q % V.col * fw, Math.floor(q / V.col) * fh, fw, fh, x + (rx - fo) * kx, y - fo * ky, (rw + 2 * fo) * kx, (ih + 2 * fo) * ky);
  const u = (t % V.cada) / V.fecha, o = im.vivoDados.olhos;                // pisca: meio fechado, fechado, meio fechado
  if (!o || u >= 1 || !im.pisca.complete || !im.pisca.naturalWidth) return;
  const p = im.pisca, ph = p.naturalHeight / 2, ar = 0.5 - 0.5 * Math.cos(q / V.n * Math.PI * 2);
  ctx.drawImage(p, 0, u > 0.25 && u < 0.75 ? ph : 0, p.naturalWidth, ph, x + o[0] * kx, y + (o[1] - im.vivoDados.sobe * ar) * ky, o[2] * kx, o[3] * ky);
}
// Capítulo 1: a arte parada já vem no carregamento do jogo; a folha só baixa quando o chefe vai aparecer (startBoss, em chefes.js)
const VIVO_CAP1 = {
  sereia: () => [[SEREIA_POSES.parada.img, 'sereia/sereia-parada']], fantasma: () => [[FANT_POSES.parado.img, 'fantasma/capitao-fantasma-parado']],
  tartaruga: () => [[TARTARUGA_POSES.parada.img, 'tartaruga/tartaruga-parada']], tubarao: () => [[TUB_POSES.parado, 'tubarao/tubarao-parado']],
  caranguejo: () => [[CARANG_POSES.parado, 'caranguejo/caranguejo-parado']], enguia: () => [[ENG.apagada, 'enguia/enguia-apagada'], [ENG.acesa, 'enguia/enguia-acesa']],
  musico: () => [[MUS.tocando, 'musico/musico-tocando']], baleia: () => [[BALEIA_POSES.parada.img, 'baleia/baleia-parada']],
  bruxa: () => [[BRU.costurando, 'bruxa/bruxa-costurando']], kraken: () => [[KR.corpo, 'kraken/kraken-corpo'], [KR.furioso, 'kraken/kraken-furioso']]
};
function vivoDoChefe(kind) { if (VIVO_CAP1[kind]) for (const [im, nome] of VIVO_CAP1[kind]()) vivoLiga(im, nome); }
