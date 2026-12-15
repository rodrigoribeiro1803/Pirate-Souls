# Pirate Souls

Jogo mobile em HTML5 (canvas): desenhe o símbolo certo para estourar os inimigos antes que cheguem ao navio.

Para jogar no PC: abra o `index.html` no navegador.

## Atalhos de teste (no fim do endereço)

- `index.html?boss=sereia` → chefe logo no começo (`sereia`, `fantasma`, `caranguejo`, `tubarao`, `kraken`, `baleia`, `tartaruga`, `enguia`, `musico`, `bruxa`)
- `index.html?ilhas&sub` → todas as ilhas abertas e o subchefe da ilha logo no começo
- `index.html?treino` → tela de Treino dos símbolos (grava os seus desenhos)
- `index.html?ilhas` → destrava todas as ilhas do modo história e os modos Infinito e Difícil (só para testar; não apaga o progresso salvo)

## Onde fica cada coisa

```
Pirate-Souls/
├── index.html          → página do jogo (carrega os scripts NA ORDEM certa)
├── treino.html         → tela de Treino dos símbolos
├── style.css           → deixa o canvas em tela cheia
│
├── js/
│   ├── idioma.js           → os 6 idiomas (tabela de traduções + bandeirinhas)
│   ├── game.js             → o coração do jogo: loop, barco, capitão, canhão, baú, inimigos, vidas, pontos, telas
│   ├── conves.js           → navios (NAVIOS: convés, mastro e bandeira de cada um), bandeira no mastro, rolo de corda e o mascote (gaivota ou o comprado na taverna)
│   ├── simbolos.js         → reconhecimento dos símbolos desenhados com o dedo
│   ├── simbolos-treino.js  → os seus desenhos gravados no Treino (modelos extras do reconhecimento)
│   ├── treino.js           → tela de Treino
│   ├── som.js              → músicas e efeitos (sons de código + arquivos .mp3)
│   ├── modo-ouro.js        → moeda de ouro (C) que dá ouro em dobro por um tempo
│   ├── rum.js              → os Runs (Vida, Tempo, Ouro, Vigor) usados durante a partida
│   ├── arsenal.js          → armas do Arsenal (uma equipada por vez; agem sozinhas na partida)
│   ├── transicao.js        → transições de tela: bolinha com zoom (ilhas do mapa), vigia de latão (jogar de novo), esmaecer (painéis)
│   ├── menu/
│   │   ├── menu-mapa.js    → menu em forma de mapa do tesouro
│   │   ├── taverna.js      → Taverna: 3 salas (Mascotes ⟵ Taverna do polvo ⟶ Arsenal da morsa) e livro de vendas
│   │   ├── ilhas.js        → escolha de modo (História / Infinito / Difícil) e o mapa das ilhas do modo história (lista ILHAS)
│   │   ├── historia.js     → história do Oceano das Almas: abertura, pergaminho de cada ilha, frase da vitória, final (textos + traduções)
│   │   └── conquistas.js   → medalhas (Façanhas no Mar) e o Livro dos Chefes
│   ├── chefes/
│   │   ├── chefes.js       → base dos chefes + Sereia, Capitão Fantasma, Caranguejo e Tubarão
│   │   ├── kraken.js       → Kraken (corpo + 5 tentáculos recortados, lampiões, escuridão)
│   │   ├── baleia.js       → Baleia Branca (mergulho, esguicho, bolhas)
│   │   ├── tartaruga.js    → Tartaruga-Ilha (cocos com 2 símbolos, chuva de cocos)
│   │   ├── enguia.js       → Enguia Elétrica (só leva dano acesa, faíscas em cadeia)
│   │   ├── musico.js       → Músico das Almas (notas no ritmo, repetir a melodia de símbolos)
│   │   ├── bruxa.js        → Bruxa Vodu (boneco vodu, alfinetes)
│   │   └── subchefes.js    → subchefes do modo história (1 por ilha, no meio dos barris; lista SUBCHEFES)
│   └── fundos/
│       └── fundo-*.js      → fundos animados (mar de dia + um para cada chefe)
│
└── assets/
    ├── audio/          → musica-menu / musica-jogo / musica-chefe + ambiente-mapa / ambiente-taverna / ambiente-arsenal / ambiente-mascotes / ambiente-mar (som ambiente em loop)
    │   └── sfx/        → efeitos (o nome do arquivo = nome do som no código)
    ├── fonts/          → fontes piratas (.woff2)
    ├── icones-app/     → ícone do app (aba do navegador / tela inicial do celular)
    └── images/
        ├── barco/      → convés, canhão (canhao-1..5), baú (bau-1..4), bala, explosão, mar da frente, bandeira, gaivota
        │   └── navios/<id>/ → os outros navios: barco-conves, mastro, bandeira-1..3 (e garrafa, opcional)
        ├── capitao/    → quadros do capitão (capitao-<pose>-<n>), retrato.png (livro); capitao/<id>/ → os outros capitães
        ├── inimigos/   → barril
        ├── simbolos/   → plaquinhas dos símbolos
        ├── interface/  → logo, pergaminho, corações, moedas, ícones
        ├── menu/       → mapa, ilhas, criaturas do mapa
        ├── ilhas/      → modo história: ilhas-fundo.jpg (papel da carta) e ilha-<chefe>.png (sem elas o jogo usa provisórias)
        ├── modos/      → modo-historia/infinito/dificil.jpg: ilustrações do livro de escolha de modo
        ├── historia/   → abertura-1..3.jpg e final-1..2.jpg: ilustrações do livro da história (sem elas usa as do livro de modos)
        ├── taverna/    → fundos das 3 salas, polvo, morsa, orangotango, prateleiras, rum, arpão, gaiola e camaleão
        ├── conquistas/ → medalhas, moldura, livro
        ├── fundos/     → imagens dos fundos (base, nuvens, peças que se mexem...)
        ├── subchefes/  → <id>.png (e <id>-2.png) de cada subchefe (sem elas usa imagens do jogo ou desenho no código)
        └── chefes/     → uma pasta por chefe (sereia, fantasma, caranguejo, tubarao, kraken, baleia, tartaruga, enguia, musico, bruxa)
```

## Regrinhas para não bagunçar de novo

- **Arte nova** → vai na pasta do assunto (ex.: arte de um chefe novo → `assets/images/chefes/<chefe>/`).
- **Chefe novo** → código em `js/chefes/`, fundo em `js/fundos/` e adicionar o `<script>` no `index.html`. Depois, uma linha no fim do `ILHAS` do `js/menu/ilhas.js` (chefe, barris até ele aparecer, dificuldade): a ilha nova aparece no topo do mapa. A história dela (lugar, tripulante, texto de antes e de depois) vai no `HIST_ILHAS` do `js/menu/historia.js` e o subchefe dela no `SUBCHEFES` do `js/chefes/subchefes.js`. Chefe que não tem ilha nunca aparece no Mar Sem Fim, porque lá só entram os chefes já vencidos no modo história.
- **Modos de jogo** → "Jogar" abre a escolha de modo, um livro com uma página dupla por modo (`js/menu/ilhas.js`, lista `MODOS`). **História**: mapa das ilhas; elas destravam em ordem e vencer o chefe de uma ilha abre a próxima (salvo em `pirateIlhas`). **Infinito**: o jogo de sempre, só com os chefes já vencidos na história; recorde em `pirateBestPts`. **Difícil**: o infinito bem mais rápido (ajuste em `DIFICIL_*`), recorde em `pirateBestDificil`. Infinito e Difícil abrem depois da 1ª ilha.
- **Som novo** → `assets/audio/sfx/<nome>.mp3` (só .mp3); ele toca no lugar do som de código com o mesmo nome. Som que não existe no código precisa de uma entrada vazia `nome: () => { },` no objeto `S` do `som.js`.
- **Som ambiente** → `assets/audio/ambiente-<lugar>.mp3` (mapa, taverna, arsenal, mascotes, mar). Sala da taverna sem arquivo próprio usa o `ambiente-taverna`. Toca em loop por baixo da música; nas lutas contra chefes toca o `ambiente-mar`.
- **Navio novo** → entrada no `NAVIOS` do `js/conves.js` (nome, preço, texto) + pasta `assets/images/barco/navios/<id>/` com `barco-conves.png` (1600×319), `mastro.png`, `bandeira-1..3.png` (248×200, mastro à esquerda) e, se quiser, `garrafa.png` para o livro (sem ela o livro mostra uma miniatura). Sem as imagens ele aparece como "Em breve". O baú, o canhão e o mascote são iguais em todos os navios.
- **Capitão novo** → entrada no `CAPITAES` do `js/conves.js` (nome, preço, texto) + pasta `assets/images/capitao/<id>/` com os 11 quadros `capitao-parado-1`, `capitao-comemorando-1..3`, `capitao-dano-1..3`, `capitao-canhao-1..4` (418×277, mesmo enquadramento do clássico), `retrato.png` (livro). O boneco vodu da Bruxa é um só para todos (`chefes/bruxa/boneco.png`). Sem os quadros ele aparece como "Em breve". Equipado em `pirateCapitao`.
- **Mascote novo** → entrada no `MASCOTES` do `js/conves.js` (nome, preço, texto) + `assets/images/barco/<id>-1.png` (normal) e `<id>-2.png` (susto), olhando para a direita e com o mesmo enquadramento nas duas. `pe` = onde ficam os pés na largura (0 a 1) e `esc` = tamanho (1 = gaivota). Sem as duas imagens ele aparece como "Em breve". Som opcional: `assets/audio/sfx/<id>.mp3`.
- **Salas da taverna** → tudo no `TAV_SALAS` do `taverna.js`: `vendedor` (imagens, posição, falas, `som`), `alvos` (o que abre o livro, com placa) e `enfeites` (bichos que não estão à venda, como o camaleão). Posições em pixels do fundo (756×1344).
- **Trocar de tela** → use `trocaTela('menu', 'iris' | 'escotilha' | 'fade')` (transicao.js) em vez de `state = ...`, para ter a animação.
- **Imagem nova** → passe por um compressor de PNG (ex.: pngquant/TinyPNG) antes de colocar no jogo; todas as atuais já estão comprimidas.
- **Filtros** (`ctx.filter`) não rodam a cada quadro: use `desenhaFiltrada(...)` do `taverna.js`, que guarda a imagem já filtrada.
- **Não redimensione** as imagens dos chefes, do capitão, do canhão e do baú: o código usa o tamanho delas em pixels para alinhar as partes.
- `game.js` tem que ser sempre o último script do `index.html`, e o `idioma.js` o primeiro.
- **Texto novo** → escreva em português no código normalmente e acrescente a tradução na tabela do `js/idioma.js` (frase que não estiver na tabela aparece em português).
