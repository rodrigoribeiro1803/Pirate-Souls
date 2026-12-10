# Pirate Souls

Jogo mobile em HTML5 (canvas): desenhe o símbolo certo para estourar os inimigos antes que cheguem ao navio.

Para jogar no PC: abra o `index.html` no navegador.
Para testar um chefe direto: `index.html?boss=sereia` (ou `fantasma`, `caranguejo`, `tubarao`, `kraken`).

## Onde fica cada coisa

```
Pirate-Souls/
├── index.html          → página do jogo (carrega os scripts NA ORDEM certa)
├── style.css           → deixa o canvas em tela cheia
│
├── js/
│   ├── game.js         → o coração do jogo: loop, barco, capitão, inimigos, vidas, pontos, telas
│   ├── simbolos.js     → reconhecimento dos símbolos desenhados com o dedo
│   ├── som.js          → músicas e efeitos (sons de código + arquivos .mp3)
│   ├── modo-ouro.js    → moeda de ouro (losango) que dá 20 s de ouro em dobro
│   ├── menu/
│   │   ├── menu-mapa.js    → menu em forma de mapa do tesouro (ilhas, recorde, ouro)
│   │   └── conquistas.js   → medalhas (Façanhas no Mar) e o Livro dos Chefes
│   ├── chefes/
│   │   ├── chefes.js       → Sereia, Capitão Fantasma, Caranguejo, Tubarão e o letreiro dos chefes
│   │   └── kraken.js       → o Kraken (tentáculos, lampiões, escuridão)
│   └── fundos/
│       └── fundo-*.js      → fundos animados (mar normal + um para cada chefe)
│
└── assets/
    ├── audio/          → musica-menu / musica-jogo / musica-chefe
    │   └── sfx/        → efeitos (o nome do arquivo = nome do som no código)
    ├── fonts/          → fontes piratas (.woff2)
    ├── icones-app/     → ícone do app (aba do navegador / tela inicial do celular)
    └── images/
        ├── barco/      → convés, baú, canhão, bala, explosão, fumaça, espuma
        ├── capitao/    → poses do capitão
        ├── inimigos/   → barril
        ├── simbolos/   → plaquinhas dos símbolos
        ├── interface/  → logo, pergaminho, corações, moedas, ícones (som, recorde)
        ├── menu/       → mapa, ilhas, rosa dos ventos
        ├── conquistas/ → medalhas, moldura, livro, troféu
        ├── fundos/     → imagens dos fundos (base, nuvens, algas...)
        └── chefes/
            ├── sereia/      → sereia, concha, poção
            ├── fantasma/    → capitão fantasma, capanga, maldições
            ├── caranguejo/  → caranguejo, moedinha correndo
            ├── tubarao/     → tubarão, esqueleto de peixe
            └── kraken/      → corpo, tentáculo, água-viva, lampiões
```

## Regrinhas para não bagunçar de novo

- **Arte nova** → vai na pasta do assunto (ex.: arte de um chefe novo → `assets/images/chefes/<chefe>/`).
- **Chefe novo** → código em `js/chefes/`, fundo em `js/fundos/` e adicionar o `<script>` no `index.html`.
- **Som novo** → `assets/audio/sfx/<nome>.mp3`; ele toca sozinho no lugar do som de código com o mesmo nome.
- **Não redimensione** as imagens dos chefes (caranguejo, tubarão, kraken, sereia, fantasma): o código usa o tamanho delas em pixels para alinhar as partes.
- `game.js` tem que ser sempre o último script do `index.html`.
