# Pirate Souls

Jogo mobile em HTML5 (canvas): desenhe o símbolo certo para estourar os inimigos antes que cheguem ao navio.

Para jogar no PC: abra o `index.html` no navegador.

## Atalhos de teste (no fim do endereço)

- `index.html?boss=sereia` → chefe logo no começo (`sereia`, `fantasma`, `caranguejo`, `tubarao`, `kraken`, `baleia`, `tartaruga`)
- `index.html?treino` → tela de Treino dos símbolos (grava os seus desenhos)
- `index.html?ouro=5000` → define o seu ouro (**tirar antes de publicar**: fica no começo do `game.js`)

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
│   ├── conves.js           → enfeites do convés: bandeira no mastro, rolo de corda, gaivota
│   ├── simbolos.js         → reconhecimento dos símbolos desenhados com o dedo
│   ├── simbolos-treino.js  → os seus desenhos gravados no Treino (modelos extras do reconhecimento)
│   ├── treino.js           → tela de Treino
│   ├── som.js              → músicas e efeitos (sons de código + arquivos .mp3)
│   ├── modo-ouro.js        → moeda de ouro (C) que dá ouro em dobro por um tempo
│   ├── rum.js              → os Runs (Vida, Tempo, Ouro, Vigor) usados durante a partida
│   ├── menu/
│   │   ├── menu-mapa.js    → menu em forma de mapa do tesouro
│   │   ├── taverna.js      → Taverna do polvo: prateleiras e livro de vendas
│   │   └── conquistas.js   → medalhas (Façanhas no Mar) e o Livro dos Chefes
│   ├── chefes/
│   │   ├── chefes.js       → base dos chefes + Sereia, Capitão Fantasma, Caranguejo e Tubarão
│   │   ├── kraken.js       → Kraken (tentáculos, lampiões, escuridão)
│   │   ├── baleia.js       → Baleia Branca (mergulho, esguicho, bolhas)
│   │   └── tartaruga.js    → Tartaruga-Ilha (cocos com 2 símbolos, chuva de cocos)
│   └── fundos/
│       └── fundo-*.js      → fundos animados (mar de dia + um para cada chefe)
│
└── assets/
    ├── audio/          → musica-menu / musica-jogo / musica-chefe
    │   └── sfx/        → efeitos (o nome do arquivo = nome do som no código)
    ├── fonts/          → fontes piratas (.woff2)
    ├── icones-app/     → ícone do app (aba do navegador / tela inicial do celular)
    └── images/
        ├── barco/      → convés, canhão (canhao-1..5), baú (bau-1..4), bala, explosão, mar da frente, bandeira, gaivota
        ├── capitao/    → quadros do capitão (capitao-<pose>-<n>) e o retrato da taverna (capitao-parado1)
        ├── inimigos/   → barril
        ├── simbolos/   → plaquinhas dos símbolos
        ├── interface/  → logo, pergaminho, corações, moedas, ícones
        ├── menu/       → mapa, ilhas, criaturas do mapa
        ├── taverna/    → fundo, polvo, prateleiras, garrafas de rum
        ├── conquistas/ → medalhas, moldura, livro
        ├── fundos/     → imagens dos fundos (base, nuvens, peças que se mexem...)
        └── chefes/     → uma pasta por chefe (sereia, fantasma, caranguejo, tubarao, kraken, baleia, tartaruga)
```

## Regrinhas para não bagunçar de novo

- **Arte nova** → vai na pasta do assunto (ex.: arte de um chefe novo → `assets/images/chefes/<chefe>/`).
- **Chefe novo** → código em `js/chefes/`, fundo em `js/fundos/` e adicionar o `<script>` no `index.html`.
- **Som novo** → `assets/audio/sfx/<nome>.mp3`; ele toca sozinho no lugar do som de código com o mesmo nome.
- **Não redimensione** as imagens dos chefes, do capitão, do canhão e do baú: o código usa o tamanho delas em pixels para alinhar as partes.
- `game.js` tem que ser sempre o último script do `index.html`, e o `idioma.js` o primeiro.
- **Texto novo** → escreva em português no código normalmente e acrescente a tradução na tabela do `js/idioma.js` (frase que não estiver na tabela aparece em português).
