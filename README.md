# Pirate Souls

Jogo mobile em HTML5 (canvas): desenhe o símbolo certo para estourar os inimigos antes que cheguem ao navio.

Para jogar no PC: abra o `index.html` no navegador.

## Atalhos de teste (no fim do endereço)

- `index.html?boss=sereia` → chefe logo no começo (`sereia`, `fantasma`, `caranguejo`, `tubarao`, `kraken`, `baleia`, `tartaruga`, `enguia`, `musico`, `bruxa`)
- `index.html?ilhas&sub` → todas as ilhas abertas e o subchefe da ilha logo no começo
- `index.html?treino` → tela de Treino dos símbolos (grava os seus desenhos)
- `?normal` no endereço → desenha do jeito antigo (canvas 2D) em vez de WebGL; `?medidor` → mostra quadros por segundo e troca de jeito ao tocar (estes dois funcionam também no jogo publicado)
- `index.html?ilhas` → destrava todas as ilhas, os modos Infinito e Difícil e os capítulos ainda em preparo (só para testar; não apaga o progresso salvo)
- `index.html?moedas` → 99999 moedas

**No jogo publicado** (site e app) esses atalhos não funcionam: só com o jogo aberto no próprio computador (`TESTE_AQUI`, no `js/menu/capitulos.js`).

## Onde fica cada coisa

```
Pirate-Souls/
├── index.html          → página do jogo (carrega os scripts NA ORDEM certa)
├── treino.html         → tela de Treino dos símbolos
├── style.css           → deixa o canvas em tela cheia
├── sw.js               → app instalável e sem internet (subir a VERSAO a cada mudança no jogo)
├── manifest.json       → nome e ícone do app instalado
│
├── js/
│   ├── idioma.js           → os 6 idiomas (tabela de traduções + bandeirinhas)
│   ├── carregando.js       → tela de carregamento e ordem em que as artes baixam
│   ├── app.js              → instalação no celular e aviso de versão nova
│   ├── folha.js            → página virando nos livros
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
│   │   ├── taverna.js      → Taverna: 5 lojas (Mascotes ⟵ Alfaiataria ⟵ Taverna ⟶ Arsenal ⟶ Estaleiro) e livro de vendas
│   │   ├── capitulos.js    → os 7 capítulos e os 70 chefes da Bíblia Narrativa (o que está pronto e o que está em preparo)
│   │   ├── ilhas.js        → escolha de modo (História / Infinito / Difícil) e o mapa das ilhas de cada capítulo (ILHAS_CAP1, ILHAS_CAP2)
│   │   ├── historia.js     → história: livros de abertura, meio e final, pergaminho de cada ilha, página de vitória (textos + traduções)
│   │   ├── conquistas.js   → Sala de Troféus (Desafios e um grupo por capítulo) e o Bestiário dos Mares
│   │   └── diario.js       → Diário de Bordo, Mapa dos Deuses e o Viajante no mapa
│   ├── chefes/
│   │   ├── chefes.js       → base dos chefes + Sereia, Capitão Fantasma, Caranguejo e Tubarão
│   │   ├── kraken.js       → Kraken (corpo + 5 tentáculos recortados, conchas, escuridão)
│   │   ├── baleia.js       → Baleia Branca (mergulho, esguicho, bolhas)
│   │   ├── tartaruga.js    → Tartaruga Anciã (cocos com 2 símbolos, chuva de cocos)
│   │   ├── enguia.js       → Enguia Elétrica (só leva dano acesa, faíscas em cadeia)
│   │   ├── musico.js       → Músico Fantasma (notas no ritmo, repetir a melodia de símbolos)
│   │   ├── bruxa.js        → Bruxa Vodu (boneco vodu, alfinetes)
│   │   ├── terra.js        → lutas em terra (Capítulo 2): desembarque, golpe com a lâmina, lição do contra-ataque
│   │   ├── medusa.js, minotauro.js, ciclope.js, hidra.js, cerbero.js, zeus.js, hades.js, ares.js, afrodite.js, poseidon.js → chefes do Capítulo 2
│   │   ├── cenario-vivo.js → fogo, lava, água, nuvens e panos que se mexem nos cenários do Capítulo 2
│   │   ├── vivos.js        → chefes, Guardiões e vendedores que respiram e piscam
│   │   └── subchefes.js    → subchefes do modo história (1 por ilha, no meio dos barris; lista SUBCHEFES)
│   └── fundos/
│       └── fundo-*.js      → fundos animados (mar de dia + um para cada chefe)
│
└── assets/
    ├── audio/          → musica-menu / musica-jogo / musica-chefe + ambiente-mapa / ambiente-<sala da taverna> / ambiente-mar (som ambiente em loop)
    │   └── sfx/        → efeitos (o nome do arquivo = nome do som no código)
    ├── fonts/          → fontes piratas (.woff2)
    ├── icones-app/     → ícone do app (aba do navegador / tela inicial do celular)
    └── images/
        ├── barco/      → convés, canhão (canhao-1..5), baú (bau-video.webp), bala, explosão, mar da frente, bandeira, gaivota
        │   └── navios/<id>/ → os outros navios: barco-conves, mastro, bandeira-1 (e garrafa, opcional)
        ├── capitao/    → quadros do capitão (capitao-<pose>-<n>), retrato.png (livro); capitao/roupas/<id>/ → as roupas do Jasper
        ├── inimigos/   → barril
        ├── simbolos/   → plaquinhas dos símbolos
        ├── interface/  → logo, pergaminho, corações, moedas, ícones
        ├── menu/       → mapa, ilhas, criaturas do mapa
        ├── ilhas/      → modo história: ilhas-fundo.jpg (papel da carta) e ilha-<chefe>.png (sem elas o jogo usa provisórias)
        ├── modos/      → modo-historia/infinito/dificil.jpg: ilustrações dos cards de escolha de modo
        ├── historia/   → livros (prologo-*, bruxa-*, fim-*), diario-<chefe>.jpg, disco de bronze e Mapa dos Deuses
        ├── taverna/    → fundos das 5 lojas, vendedores, ícones e itens
        ├── conquistas/ → medalhas, moldura, livros, selos e peças da Sala de Troféus
        ├── fundos/     → imagens dos fundos (base, nuvens, peças que se mexem...)
        ├── subchefes/  → <id>.png (e <id>-2.png) de cada subchefe (sem elas usa imagens do jogo ou desenho no código)
        └── chefes/     → uma pasta por chefe (sereia, fantasma, caranguejo, tubarao, kraken, baleia, tartaruga, enguia, musico, bruxa)
```

## Regrinhas para não bagunçar de novo

- **Arte nova** → vai na pasta do assunto (ex.: arte de um chefe novo → `assets/images/chefes/<chefe>/`).
- **Chefe novo** → código em `js/chefes/`, fundo em `js/fundos/` e adicionar o `<script>` no `index.html`. Depois, uma linha na lista de ilhas do capítulo dele no `js/menu/ilhas.js` (chefe, barris até ele aparecer, dificuldade), na ordem do `js/menu/capitulos.js`. A história dela (lugar, nota, texto de antes e de depois) vai no `HIST_ILHAS` do `js/menu/historia.js` e o subchefe dela no `SUBCHEFES` do `js/chefes/subchefes.js`. Chefe que não tem ilha nunca aparece no Infinito, porque lá só entram os chefes já vencidos no modo história.
- **Capítulo novo** → os 7 capítulos já estão no `js/menu/capitulos.js`. Enquanto `pronto` for `false`, o capítulo fica trancado para o jogador e só abre com `?ilhas`. Só mudar para `true` quando os 10 chefes tiverem luta, arte e textos próprios nos 6 idiomas. Nomes e ordem dos chefes seguem a Bíblia Narrativa e não mudam sem autorização.
- **Modos de jogo** → "Jogar" abre a escolha de modo, um card por modo (`js/menu/ilhas.js`, lista `MODOS`). **História**: mapa das ilhas; elas destravam em ordem e vencer o chefe de uma ilha abre a próxima (salvo em `pirateIlhas`). **Infinito**: o jogo de sempre, só com os chefes já vencidos na história; recorde em `pirateBestPts`. **Difícil**: o infinito bem mais rápido (ajuste em `DIFICIL_*`), recorde em `pirateBestDificil`. Infinito e Difícil abrem depois da 1ª ilha.
- **Som novo** → `assets/audio/sfx/<nome>.mp3` (só .mp3); ele toca no lugar do som de código com o mesmo nome. Som que não existe no código precisa de uma entrada vazia `nome: () => { },` no objeto `S` do `som.js`.
- **Som ambiente** → `assets/audio/ambiente-<lugar>.mp3` (mapa, taverna, arsenal, mascotes, mar). Sala da taverna sem arquivo próprio usa o `ambiente-taverna`. Toca em loop por baixo da música; nas lutas contra chefes toca o `ambiente-mar`.
- **Navio novo** → entrada no `NAVIOS` do `js/conves.js` (nome, preço, texto) + pasta `assets/images/barco/navios/<id>/` com `barco-conves.png` (1600×319), `mastro.png`, `bandeira-1.png` (248×200, mastro à esquerda) e, se quiser, `garrafa.png` para o livro (sem ela o livro mostra uma miniatura). Sem as imagens ele aparece como "Em breve". O baú, o canhão e o mascote são iguais em todos os navios.
- **Roupa nova do Jasper** → entrada no `CAPITAES` do `js/conves.js` (nome, preço, texto) + pasta `assets/images/capitao/roupas/<id>/` com os 11 quadros `capitao-parado-1`, `capitao-comemorando-1..3`, `capitao-dano-1..3`, `capitao-canhao-1..4` (418×277, mesmo enquadramento do clássico), `retrato.png` (livro). O boneco vodu da Bruxa é um só para todas (`chefes/bruxa/boneco.png`). Sem os quadros ele aparece como "Em breve". Equipado em `pirateCapitao`.
- **Mascote novo** → entrada no `MASCOTES` do `js/conves.js` (nome, preço, texto) + `assets/images/barco/<id>-1.png` (normal) e `<id>-2.png` (susto), olhando para a direita e com o mesmo enquadramento nas duas. `pe` = onde ficam os pés na largura (0 a 1) e `esc` = tamanho (1 = gaivota). Sem as duas imagens ele aparece como "Em breve". Som opcional: `assets/audio/sfx/<id>.mp3`.
- **Salas da taverna** → tudo no `TAV_SALAS` do `taverna.js`: `vendedor` (imagens, posição, falas, `som`), `alvos` (o que abre o livro, com placa) e `enfeites` (bichos que não estão à venda, como o camaleão). Posições em pixels do fundo (756×1344).
- **Trocar de tela** → use `trocaTela('menu', 'iris' | 'escotilha' | 'fade')` (transicao.js) em vez de `state = ...`, para ter a animação.
- **Imagem nova** → passe por um compressor de PNG (ex.: pngquant/TinyPNG) antes de colocar no jogo; todas as atuais já estão comprimidas.
- **Filtros** (`ctx.filter`) não rodam a cada quadro: use `desenhaFiltrada(...)` do `taverna.js`, que guarda a imagem já filtrada.
- **Não redimensione** as imagens dos chefes, do capitão, do canhão e do baú: o código usa o tamanho delas em pixels para alinhar as partes.
- `game.js` tem que ser sempre o último script do `index.html`, e o `idioma.js` o primeiro.
- **Texto novo** → escreva em português no código normalmente e acrescente a tradução na tabela do `js/idioma.js` (frase que não estiver na tabela aparece em português).
