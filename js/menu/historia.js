// ============================================================
// HISTÓRIA DO MODO HISTÓRIA — Capítulo 1: "As Ilhas Amaldiçoadas"
// (segue a Bíblia Narrativa de 16-12-2026; carrega depois do ilhas.js; textos e traduções ficam todos aqui)
//
// - Prólogo: livro de 6 páginas, aparece só na 1ª vez que entra no Modo História.
// - Pergaminho: ao tocar numa ilha aberta, mostra o lugar, o chefe, o texto de antes e qual fragmento
//   do disco de bronze está na ilha; o botão "Zarpar!" começa a ilha.
// - Vitória: o cartão de "Ilha conquistada!" mostra a frase de depois e o disco recebendo a peça nova;
//   no mapa, a ilha vencida ganha a pecinha de bronze brilhando.
// - Aviso da Bruxa: ao vencer a Bruxa pela 1ª vez, abre um livro de 3 páginas ao voltar ao mapa.
// - Final: ao vencer o Kraken pela 1ª vez, abre o livro do final (5 páginas) ao voltar ao mapa.
// - O livrinho no canto do mapa relê tudo o que já foi desbloqueado (prólogo, aviso, final).
// - SEM LAMPIÕES (regra da Bíblia). O Navegador aparece sem nunca revelar quem é.
//
// CHEFE NOVO: acrescentar a linha dele em HIST_ILHAS (e as traduções em HIST_TR).
//
// Artes do livro: assets/images/historia/<img> (720x960). Sem a arte, usa a imagem provisória "prov"
// (caminho dentro de assets/images/).
// ============================================================

const HIST_CAB_PROLOGO = 'As Ilhas Amaldiçoadas', HIST_CAB_BRUXA = 'O Aviso da Bruxa', HIST_CAB_FINAL = 'Fim do Capítulo 1';
// 2ª edição do livro (16-12-2026): Jasper ganha voz, lema "Grandes tesouros exigem grandes sacrifícios!", pistas do Navegador e
// sementes da Morgana (adaga com rosa na Praia do Tesouro, fio vermelho da Bruxa). Cada fragmento grava um chefe do Cap. 2.
const HIST_ABERTURA = [
    { cab: HIST_CAB_PROLOGO, img: 'prologo-1.jpg', zoom: 1.05, prov: 'historia/abertura-3.jpg',
      texto: "Jasper sempre soube que tinha nascido para o mar. Na cidade onde cresceu, era \"o garoto das cartas\": passava as noites na ponta do píer, com mapas velhos no colo e a bússola ao lado, decorando rotas que ninguém mais tinha coragem de navegar. \"Um dia essas cartas vão ter o meu nome\", dizia para a lua. A lua, como sempre, não respondia." },
    { cab: HIST_CAB_PROLOGO, img: 'prologo-2.jpg', zoom: 1.05, prov: 'modos/modo-dificil.jpg',
      texto: "Mas algo estava errado com o mar. Navios sumiam sem deixar rastro. Bússolas giravam como se estivessem com medo. Em noites sem vento, ondas enormes se erguiam do nada e desapareciam do mesmo jeito. Os velhos marinheiros diziam que o oceano estava inquieto. Os mais velhos não diziam nada." },
    { cab: HIST_CAB_PROLOGO, img: 'prologo-3.jpg', zoom: 1.05, prov: 'ilhas/ilhas-fundo.jpg',
      texto: "Foi assim que Jasper chegou a Porto Sereno, o último porto antes das Ilhas Amaldiçoadas, onde ninguém o conhecia. Na taverna só se falava das dez ilhas: uma sereia que afundava navios cantando, um capitão que navegava depois de morto e algo enorme se mexendo lá no fundo. \"Alguém precisa ir até lá\", disse Jasper. \"Alguém vai\", riu um velho. \"Alguém que não volta.\"" },
    { cab: HIST_CAB_PROLOGO, img: 'prologo-aviso.jpg', zoom: 1.1, prov: 'historia/prologo-3.jpg',
      texto: "Na manhã seguinte, Jasper pregou um aviso no cais: \"Procura-se tripulação para as Ilhas Amaldiçoadas.\" Ao anoitecer, o papel continuava lá, sozinho, batendo ao vento. \"Melhor assim\", disse Jasper ao navio. \"Sobra mais rum para nós dois.\" O navio, educadamente, não comentou." },
    { cab: HIST_CAB_PROLOGO, img: 'prologo-4.jpg', prov: 'ilhas/chegada-fantasma.jpg',
      texto: "Naquela noite, a névoa subiu do mar e trouxe um estranho. Casaco gasto, chapéu baixo, o rosto perdido na sombra. Sem dizer quem era, ele estendeu uma carta náutica antiga, com dez ilhas marcadas em tinta vermelha e, ao lado de cada uma, uma anotação curta, numa letra apressada e torta." },
    { cab: HIST_CAB_PROLOGO, img: 'prologo-5.jpg', prov: 'historia/abertura-3.jpg',
      texto: "\"Você vai precisar disto, Jasper. Comece pela Ilha dos Corais. E não responda quando ela cantar. Pode me chamar de Navegador.\" Quando Jasper ergueu os olhos da carta, só restavam a névoa e um rastro de pegadas molhadas. Só então ele percebeu: nunca tinha dito seu nome a ninguém naquele porto." },
    { cab: HIST_CAB_PROLOGO, img: 'prologo-6.jpg', zoom: 1.05, prov: 'historia/abertura-1.jpg',
      texto: "Ao amanhecer, Jasper içou as velas sozinho. Do cais, os pescadores balançavam a cabeça. Ele respondeu tirando o chapéu num gesto exagerado e gritou o seu velho lema: \"Grandes tesouros exigem grandes sacrifícios!\" Jasper nunca foi muito bom em ouvir conselhos sensatos. A aventura estava só começando." },
];
// livro que abre ao vencer a Bruxa pela 1ª vez
const HIST_BRUXA = [
    { cab: HIST_CAB_BRUXA, img: 'bruxa-1.jpg', zoom: 1.08, prov: 'ilhas/chegada-bruxa.jpg',
      texto: "Mesmo derrotada, a Bruxa Vodu ria no meio de seus bonecos, apontando o dedo comprido para Jasper. \"Você acha que fui eu quem amaldiçoou estes mares, pirata? Eu só escuto o que o oceano sussurra. E, ultimamente, ele não para de falar.\"" },
    { cab: HIST_CAB_BRUXA, img: 'bruxa-2.jpg', zoom: 1.06, prov: 'ilhas/chegada-bruxa.jpg',
      texto: "Ela jogou ossos e conchas no caldeirão. Da fumaça verde surgiu uma visão: templos de mármore no fundo do mar, colunas cobertas de algas e olhos antigos se abrindo na escuridão. Olhos que já dormiam antes de existir o primeiro navio." },
    { cab: HIST_CAB_BRUXA, img: 'bruxa-fio.jpg', fx: 0.78, prov: 'historia/bruxa-1.jpg',   // fx: o boneco fica à direita da arte
      texto: "Depois pegou o boneco de Jasper e correu o dedo pelas linhas costuradas nele. \"Engraçado. Seu fio tem um nó onde não devia ter nó nenhum.\" Sorriu. \"E tem um fio vermelho chegando. Teimoso como você.\" \"Eu não tenho fio nenhum\", disse Jasper. \"Todos dizem isso\", riu a Bruxa. \"Até alguém puxar.\"" },
    { cab: HIST_CAB_BRUXA, img: 'bruxa-3.jpg', prov: 'ilhas/chegada-bruxa.jpg',
      texto: "\"As criaturas destas ilhas não são a maldição, pirata. São como bichos antes da tempestade: sentem o que vem. Desça ao abismo. O Kraken guarda a última peça do disco... e algumas respostas que você não vai gostar de ouvir.\"" },
];
const HIST_FINAL = [
    { cab: HIST_CAB_FINAL, img: 'fim-1.jpg', zoom: 1.05, prov: 'ilhas/chegada-kraken.jpg',
      texto: "O Kraken afundou de volta para as profundezas, e um silêncio enorme tomou conta do oceano. As nuvens se abriram. Pela primeira vez em muito tempo, o mar das Ilhas Amaldiçoadas ficou calmo." },
    { cab: HIST_CAB_FINAL, img: 'fim-2.jpg', zoom: 1.07, prov: 'modos/modo-historia.jpg',
      texto: "Jasper encaixou a última peça. Quando as dez partes se juntaram, as gravuras acenderam uma a uma: a mulher de serpentes, o labirinto, o olho, a hidra, o cão, o raio, o elmo, a lança, a concha e, no centro, o tridente. \"Muito bem\", disse ele ao disco. \"Agora faça sentido.\"" },
    { cab: HIST_CAB_FINAL, img: 'fim-3.jpg', zoom: 1.06, prov: 'ilhas/ilhas-fundo.jpg',
      texto: "E o disco fez. Projetou no ar um mapa diferente de qualquer outro: ilhas com templos de mármore, uma montanha sagrada coroada de raios, um oceano inteiro de águas luminosas. No centro, uma inscrição: \"O Mapa dos Deuses\"." },
    { cab: HIST_CAB_FINAL, img: 'fim-conves.jpg', fx: 0.6, prov: 'historia/fim-2.jpg',
      texto: "Naquela noite, Jasper ficou muito tempo no convés vendo o mapa brilhar. Era a maior descoberta da sua vida, e não havia ninguém para mostrar. \"Você viu isso, velha?\", perguntou ao navio. O navio rangeu baixinho. Jasper decidiu que aquilo era um sim." },
    { cab: HIST_CAB_FINAL, img: 'fim-4.jpg', zoom: 1.04, prov: 'ilhas/chegada-fantasma.jpg',
      texto: "No alto de um rochedo, uma figura de chapéu observava o pequeno navio partir. O Navegador ficou ali até as velas virarem um ponto no horizonte. \"Grandes tesouros exigem grandes sacrifícios\", murmurou, quase sorrindo. Ninguém ouviu." },
    { cab: HIST_CAB_FINAL, img: 'fim-5.jpg', zoom: 1.1, prov: 'modos/modo-infinito.jpg',
      texto: "Além do horizonte, onde os mitos não são lendas, o Mapa dos Deuses chamava. Jasper ainda não sabia que outros navios tinham ouvido o mesmo chamado. Nem que, em algum lugar daquele mar, alguém procurava uma adaga com uma rosa entalhada no cabo." },
    { cab: HIST_CAB_FINAL, img: 'fim-vela.jpg', prov: 'historia/fim-5.jpg',   // a vela vermelha com a rosa (Morgana, sem aparecer)
      texto: "Muito longe dali, uma vela vermelha com uma rosa bordada rasgava a névoa, rumo ao mesmo horizonte. A capitã daquele navio também tinha um mapa. E não estava nem um pouco feliz com o sumiço de certa adaga. UMA NOVA LENDA AGUARDA ALÉM DO HORIZONTE." },
];

// ============================================================
// CAPÍTULO 2: O MAR DOS DEUSES (texto aprovado por ele em 16-12-2026; traduções e artes finais ainda por vir)
// img = arte final (assets/images/historia/), prov = arte provisória enquanto ela não chega
// ============================================================
const HIST_CAB_PROLOGO2 = 'O Mar dos Deuses', HIST_CAB_LABIRINTO = 'O Labirinto', HIST_CAB_ARENA = 'A Arena', HIST_CAB_FINAL2 = 'Fim do Capítulo 2';
const HIST_ABERTURA2 = [
    { cab: HIST_CAB_PROLOGO2, img: 'cap2-prologo-1.jpg', prov: 'historia/fim-conves.jpg', fx: 0.6,
      texto: "Semanas depois do Kraken, as Ilhas Amaldiçoadas voltaram a ter cor. Em Porto Sereno, os mesmos velhos que riram de Jasper agora pagavam rum para ouvir a história. Jasper contava tudo, menos uma parte: à noite, o disco de bronze girava sozinho em cima da mesa." },
    { cab: HIST_CAB_PROLOGO2, img: 'cap2-prologo-2.jpg', prov: 'historia/mapa-deuses.jpg',
      texto: "Girava e parava, sempre apontando para leste, para onde as cartas terminam. No miolo, o tridente brilhava. Jasper abriu o Mapa dos Deuses: dez ilhas desenhadas em volta de um mar que nenhum cartógrafo conhecia e, no centro, uma cidade afundada." },
    { cab: HIST_CAB_PROLOGO2, img: 'cap2-prologo-3.jpg', prov: 'historia/prologo-aviso.jpg',
      texto: "Desta vez ele nem pregou aviso no cais. \"Já sei a resposta\", disse ao navio. Zarpou antes do sol, com o disco no bolso e a adaga da rosa presa no cinto. Ainda não sabia de quem ela era. Desconfiava que ia descobrir." },
    { cab: HIST_CAB_PROLOGO2, img: 'cap2-prologo-4.jpg', prov: 'historia/fim-3.jpg',
      texto: "Três dias para leste, o mar mudou de cor. Ficou azul como vidro, e no fundo apareceram colunas de mármore, estátuas deitadas na areia e escadarias que desciam para lugar nenhum. O vento cheirava a oliveira e a tempestade." },
    { cab: HIST_CAB_PROLOGO2, img: 'cap2-prologo-5.jpg', prov: 'historia/prologo-4.jpg',
      texto: "Numa manhã de névoa, havia um bilhete preso no mastro, na mesma letra apressada e torta: \"Aqui os monstros têm nomes e os deuses têm memória. Não minta para nenhum dos dois. N.\" Jasper revirou o convés inteiro. Só achou pegadas molhadas, de novo." },
    { cab: HIST_CAB_PROLOGO2, img: 'cap2-prologo-6.jpg', prov: 'historia/fim-vela.jpg',
      texto: "Naquela tarde, uma vela vermelha surgiu no horizonte. Grande, rápida, com uma rosa pintada no pano. Seguiu o navio de Jasper por uma hora inteira, sempre na mesma distância, como quem mede um rival. Depois virou de bordo e sumiu." },
    { cab: HIST_CAB_PROLOGO2, img: 'cap2-prologo-7.jpg', prov: 'historia/fim-5.jpg',
      texto: "Jasper levou a mão à adaga sem perceber. \"Grandes tesouros exigem grandes sacrifícios\", murmurou, como sempre. Mas ficou olhando o ponto onde a vela tinha sumido, pensando que talvez houvesse mais alguém atrás do mesmo tesouro." }
];
// abre ao vencer o Minotauro pela 1ª vez: o primeiro encontro com a Morgana
const HIST_LABIRINTO = [
    { cab: HIST_CAB_LABIRINTO, img: 'cap2-labirinto-1.jpg', prov: 'ilhas/chegada-fantasma.jpg',
      texto: "No coração do labirinto, Jasper ouviu passos que não eram do Minotauro. Leves, rápidos, decididos. Antes que pudesse se virar, sentiu o frio de uma lâmina encostada no pescoço." },
    { cab: HIST_CAB_LABIRINTO, img: 'cap2-labirinto-2.jpg', prov: 'historia/fim-vela.jpg',
      texto: "Ela tinha a idade dele, chapéu vermelho e olhos de quem nunca perdeu uma aposta. Olhou para o cinto de Jasper e sorriu de canto. \"Você está com a minha adaga.\" \"Achei na areia\", disse Jasper. \"Achado não é roubado.\" \"Aqui é\", respondeu ela." },
    { cab: HIST_CAB_LABIRINTO, img: 'cap2-labirinto-3.jpg', prov: 'historia/fim-vela.jpg',
      texto: "Chamava-se Morgana, capitã da Rosa Rubra. Tinha navio, tripulação e pressa. Também procurava o Mapa dos Deuses, e não parecia disposta a dividir. \"Volte para casa, garoto das cartas. Este mar não é para amadores.\" Jasper ficou surpreso: a fama dele tinha chegado antes dele." },
    { cab: HIST_CAB_LABIRINTO, img: 'cap2-labirinto-4.jpg', prov: 'ilhas/chegada-fantasma.jpg',
      texto: "O rugido do Minotauro sacudiu as paredes. Morgana baixou a espada, sem pressa nenhuma. \"Ele é todo seu. Eu já tenho o que vim buscar.\" E sumiu por um corredor que não estava ali um segundo antes. Jasper ficou com a adaga, o monstro e uma certeza: tinha acabado de conhecer a rival mais irritante dos sete mares." }
];
// abre ao vencer Ares pela 1ª vez: lutaram juntos, e ela deixa a adaga com ele (decisão dele)
const HIST_ARENA = [
    { cab: HIST_CAB_ARENA, img: 'cap2-arena-1.jpg', prov: 'modos/modo-dificil.jpg',
      texto: "\"Só um sai daqui com o Mapa\", trovejou Ares, jogando duas espadas na areia. \"Lutem.\" Jasper olhou para Morgana. Morgana olhou para Jasper. Por um instante, o único som da arena foi o vento passando entre os escudos quebrados." },
    { cab: HIST_CAB_ARENA, img: 'cap2-arena-2.jpg', prov: 'modos/modo-dificil.jpg',
      texto: "Morgana chutou a espada para longe. \"Eu escolho os meus inimigos.\" Jasper sorriu e fez o mesmo. Juntos, se viraram para o deus da guerra. Ares, pela primeira vez em mil anos, pareceu feliz." },
    { cab: HIST_CAB_ARENA, img: 'cap2-arena-3.jpg', prov: 'historia/fim-conves.jpg', fx: 0.6,
      texto: "Depois da luta, sentaram na beira da arena, cansados demais para discutir. \"Você luta melhor do que fala\", disse ela. \"E você fala menos do que luta\", disse ele. Não era um elogio. Mas também não era o contrário." },
    { cab: HIST_CAB_ARENA, img: 'cap2-arena-4.jpg', prov: 'historia/fim-vela.jpg',
      texto: "Jasper tirou a adaga do cinto e a estendeu pelo cabo. Era a coisa certa a fazer. Morgana ficou um tempo olhando a rosa entalhada. Depois fechou a mão dele em volta do cabo. \"Fique com ela, Jasper. Você lutou ao meu lado quando podia ter lutado contra mim. Isso eu não esqueço.\"" }
];
const HIST_FINAL2 = [
    { cab: HIST_CAB_FINAL2, img: 'cap2-fim-1.jpg', prov: 'ilhas/chegada-kraken.jpg',
      texto: "\"Você acha que eu guardava o Mapa por orgulho?\", disse Poseidon, com a voz de mil marés. O tridente estava caído na areia, e o deus parecia, pela primeira vez, cansado. \"Eu o guardava por medo.\"" },
    { cab: HIST_CAB_FINAL2, img: 'cap2-fim-2.jpg', prov: 'historia/mapa-deuses.jpg',
      texto: "Ele tocou o disco de bronze com a ponta do dedo. O Mapa dos Deuses se acendeu inteiro, e marcas novas surgiram nas bordas, onde antes só havia mar: correntes, portões, montanhas acorrentadas. \"Antes de nós existiram os Titãs. Nós os prendemos. E alguém está procurando as prisões.\"" },
    { cab: HIST_CAB_FINAL2, img: 'cap2-fim-3.jpg', prov: 'historia/prologo-4.jpg',
      texto: "\"Quem?\", perguntou Jasper. Poseidon não respondeu. Olhou para as sombras da cidade afundada, onde, por um instante, Jasper teve a impressão de ver um chapéu baixo e um casaco gasto. Quando piscou, não havia ninguém." },
    { cab: HIST_CAB_FINAL2, img: 'cap2-fim-4.jpg', prov: 'historia/fim-vela.jpg',
      texto: "Na superfície, a Rosa Rubra esperava ao lado do navio de Jasper. Morgana olhava o Mapa por cima do ombro dele. Perto de uma das marcas novas, uma prisão no meio do gelo, havia um nome escrito à mão, quase apagado. Ela ficou pálida. \"Era o navio do meu pai.\"" },
    { cab: HIST_CAB_FINAL2, img: 'cap2-fim-5.jpg', prov: 'historia/fim-vela.jpg',
      texto: "Ela não pediu o Mapa. Só olhou por muito tempo, como quem decora um caminho. Depois ajeitou o chapéu e voltou a ser a capitã de sempre. \"Ainda vamos nos cruzar, Jasper. Cuide bem da minha adaga até lá.\"" },
    { cab: HIST_CAB_FINAL2, img: 'cap2-fim-6.jpg', prov: 'historia/fim-conves.jpg', fx: 0.6,
      texto: "A vela vermelha se afastou rumo ao norte. Jasper ficou no convés até ela virar um ponto. \"Grandes tesouros exigem grandes sacrifícios\", disse, como sempre. Mas no fim da frase a voz falhou, e ele não soube explicar por quê." },
    { cab: HIST_CAB_FINAL2, img: 'cap2-fim-7.jpg', prov: 'historia/fim-4.jpg',
      texto: "Lá longe, numa rocha que não estava em mapa nenhum, alguém de chapéu baixo viu os dois navios se separarem. \"Ainda não\", murmurou o Navegador, e sumiu na névoa. Em breve: Capítulo 3." }
];
// livros que abrem no mapa ao vencer certas ilhas pela 1ª vez
const HIST_LIVROS_MEIO = { bruxa: HIST_BRUXA, minotauro: HIST_LABIRINTO, ares: HIST_ARENA };

// lugar = nome da região; nota = anotação do Navegador na carta (em vermelho no pergaminho); antes = pergaminho;
// depois = cartão de vitória (diário de bordo do Jasper). Cada ilha guarda 1 dos 10 fragmentos do disco de bronze.
const HIST_ILHAS = {
    sereia: { lugar: "Ilha dos Corais",
        nota: "Ela canta melhor que você. Não responda.",
        antes: "Uma canção doce atravessa a névoa da Ilha dos Corais. Há séculos a sereia atrai navios para os recifes com a sua voz, e nenhum capitão que respondeu ao chamado voltou para contar como era o refrão.",
        depois: "Diário de bordo. Tapei os ouvidos com cera e venci a sereia. Passei a tarde sem ouvir a minha própria voz, o que foi um descanso para o navio. Entre os corais achei um pedaço de bronze com uma gravura estranha: uma mulher com serpentes no lugar dos cabelos." },
    fantasma: { lugar: "Gruta das Brumas",
        nota: "Ele não é mau. Só esqueceu que morreu. Lembre-o com respeito.",
        antes: "Dentro da gruta navega um navio que não deveria mais existir. O capitão continua ao leme, preso a uma noite de tempestade de cem anos atrás, e trata como amotinado qualquer um que suba a bordo.",
        depois: "Diário de bordo. O capitão finalmente descansou. Antes de sumir, tirou o chapéu para mim, e eu tirei o meu para ele. No diário dele, uma única frase em todas as páginas: \"O mar acordou.\" Entre as folhas, outro fragmento. Este mostra um labirinto. Eu não gosto de labirintos." },
    tartaruga: { lugar: "Rochedo Verde",
        nota: "Ela não se impressiona com força. Tente paciência. Eu sei, é difícil.",
        antes: "A Tartaruga Anciã guarda o Rochedo Verde desde antes de existirem navios. Pouquíssimos mortais conseguiram impressioná-la. A maioria nem conseguiu que ela abrisse os olhos.",
        depois: "Diário de bordo. A tartaruga aceitou a derrota sem pressa nenhuma. \"Faz mil anos que o mar não fica tão inquieto\", disse. Depois olhou para o meu convés vazio: \"Navegar sozinho é rápido, pequeno. Chegar sozinho é outra história.\" Respondi que eu chego muito bem, obrigado. O fragmento dela mostra um olho só, sobre uma bigorna." },
    tubarao: { lugar: "Recife dos Dentes",
        nota: "Ele é rápido. Seja mais. E não ponha a mão na água.",
        antes: "Barbatanas cortam a água em volta do Recife dos Dentes. O tubarão que domina estas águas não guarda segredo nem tesouro: ele só tem fome. Mas ultimamente anda nervoso, como se algo maior estivesse nadando por perto.",
        depois: "Diário de bordo. O tubarão fugiu para o fundo, e juro que não foi só de mim: ele olhava para baixo, para alguma coisa ainda maior. Primeiro o fantasma, depois a tartaruga, agora isto. Quatro fragmentos, e o novo mostra uma serpente de muitas cabeças. Começo a desconfiar deste disco." },
    caranguejo: { lugar: "Praia do Tesouro",
        nota: "Ele guarda o que não entende. Olhe além do ouro.",
        antes: "Uma praia coberta de moedas e pedras preciosas, guardada por um caranguejo do tamanho de uma casa. Na areia, pegadas de bota ainda frescas. Alguém chegou aqui antes de Jasper.",
        depois: "Diário de bordo. No meio de tanto ouro, o maior tesouro do caranguejo era um pedaço de bronze com um cão de três cabeças. Achei também uma adaga cravada na areia, com uma rosa entalhada no cabo. Quem tentou antes de mim saiu com pressa. Fiquei com a adaga. Se o dono quiser de volta, que venha buscar." },
    enguia: { lugar: "Águas Faiscantes",
        nota: "Ela não ataca por maldade. Está com medo. Você também estaria.",
        antes: "As águas brilham como se o céu tivesse caído no oceano. Uma enguia gigante transformou a região numa armadilha de descargas, e cada relâmpago que sobe da água parece um grito.",
        depois: "Diário de bordo. As faíscas se apagaram, e eu entendi: a enguia não estava caçando. Estava se escondendo de algo que vem das profundezas. Já são seis criaturas assustadas, e nenhuma quer me dizer de quê. O fragmento da toca dela mostra um raio. Que surpresa." },
    musico: { lugar: "Salão Afogado",
        nota: "Não acompanhe o ritmo dele. Nem com o pé.",
        antes: "Nas profundezas existe um salão onde a música nunca termina. O Músico das Almas rege uma orquestra de fantasmas, e quem escuta tempo demais esquece o caminho de volta à superfície.",
        depois: "Diário de bordo. Antes da última nota, o Músico parou e me encarou. \"Curioso. Sua alma ecoa duas vezes, como se já tivesse passado por este salão.\" Nunca estive aqui. Tenho certeza. Quase certeza. O fragmento dele mostra um elmo e uma porta que desce para debaixo da terra." },
    baleia: { lugar: "Mar Gelado",
        nota: "Você odeia frio. Leve o casaco grosso. E não a machuque mais que o necessário.",
        antes: "No Mar Gelado vive a Baleia Branca, uma lenda mais antiga que qualquer navio. Ela não ataca por maldade, mas não deixa ninguém atravessar as suas águas.",
        depois: "Diário de bordo. A Baleia Branca mergulhou em paz e deixou um fragmento boiando entre o gelo: uma lança cruzada com um escudo. Na névoa, um bote passou ao longe. O Navegador ergueu a mão: \"A Bruxa está esperando por você, Jasper.\" Gritei perguntando como ele sempre me acha. Ele já tinha sumido. Claro." },
    bruxa: { lugar: "Pântano das Velas",
        nota: "Ela vai dizer coisas sobre você. Algumas são verdade.",
        antes: "No Pântano das Velas vive a Bruxa Vodu, que conhece forças antigas e escuta o que o oceano sussurra. Dizem que ela já costurou um boneco com a cara de Jasper, e que os alfinetes estão separados.",
        depois: "Diário de bordo. A Bruxa perdeu e riu como se tivesse ganhado. Entregou o fragmento escondido num boneco, uma concha aberta com uma pérola, e disse que queria me mostrar uma coisa. Eu devia recusar. Não vou recusar." },
    kraken: { lugar: "Abismo Sem Fundo",
        nota: "Ele foi o primeiro a acordar. Não deixe as conchas se fecharem.",
        antes: "Todas as pistas descem para o mesmo lugar. No Abismo Sem Fundo, onde só pérolas gigantes iluminam a escuridão, o Kraken guarda a última peça do disco. Daqui não existe volta fácil.",
        depois: "Diário de bordo. Venci o Kraken. Vou escrever de novo para acreditar: venci o Kraken. A última peça brilha na minha mão, com um tridente no centro." },
    // ---------- Capítulo 2 ----------
    medusa: { lugar: "Ilha das Górgonas",
        nota: "Ela não olha para quem mantém os olhos no chão. E odeia isso.",
        antes: "A ilha está cheia de estátuas: guerreiros, reis, caçadores de tesouro, todos com a mesma cara de surpresa. A Medusa não é cruel. Só cansou de receber visitas que chegam com espadas.",
        depois: "Diário de bordo. Venci sem olhar para ela nem uma vez. Aprendi a lutar olhando para os meus pés, o que não ajuda a minha fama de pirata. Uma das estátuas segurava um mapa igual ao meu, rasgado ao meio. Quem chegou aqui antes de mim sabia para onde ia. E não chegou." },
    minotauro: { lugar: "Labirinto Perdido",
        nota: "As paredes mudam. Os passos dele, não. Escute.",
        antes: "Debaixo da ilha corre um labirinto que nenhum construtor terminou. Os corredores mudam de lugar à noite, e o Minotauro conhece cada um deles. Quem entra ouve os passos dele muito antes de ver os chifres.",
        depois: "Diário de bordo. Venci o Minotauro. Mas eu não estava sozinho no labirinto, e não falo do monstro. Ela tinha a minha idade, um chapéu vermelho e uma espada que chegou ao meu pescoço antes do meu bom-dia. Chama-se Morgana. Diz que a adaga é dela. Eu digo que achei." },
    ciclope: { lugar: "Ilha da Forja",
        nota: "Ele forja para os deuses e odeia visitas. Elogie o trabalho, nunca o tamanho.",
        antes: "No alto da montanha, o Ciclope martela há séculos na mesma bigorna. Dizem que forjou raios, tridentes e correntes para prender coisas que não deviam acordar. Hoje forja uma chave, e não quer saber para quê.",
        depois: "Diário de bordo. A Morgana chegou antes e tentou comprar a chave do Submundo com um saco de ouro. O Ciclope riu tanto que a montanha tremeu: só entrega a quem vencer. Venci. Ela disse que eu tive sorte. Eu disse que ela teve ouro. Ninguém saiu feliz, mas a chave está comigo." },
    hidra: { lugar: "Pântano das Cabeças",
        nota: "Cortar não basta. Fogo logo depois do corte. Sozinho, isso é difícil.",
        antes: "No meio do pântano venenoso vive a Hidra. Cada cabeça cortada volta em dobro, e o lodo está cheio de espadas de quem descobriu isso tarde demais.",
        depois: "Diário de bordo. Eu cortava, ela queimava, e a Hidra parou de crescer. Não combinamos nada; simplesmente aconteceu. Quando acabou, nenhum dos dois agradeceu. Ela limpou a espada no meu casaco e foi embora. Acho que foi um agradecimento." },
    cerbero: { lugar: "Portões do Submundo",
        nota: "Ele não é mau. É fiel. Mostre por que você precisa passar.",
        antes: "Diante dos portões de ferro, três cabeças dormem em turnos. Cérbero não persegue ninguém: só impede que os vivos entrem e que os mortos saiam. É o trabalho dele, e ele faz bem feito.",
        depois: "Diário de bordo. Venci o Cérbero e mostrei a chave do Ciclope. As três cabeças se acalmaram. A Morgana passou logo atrás, sem pedir licença. Do outro lado, sentamos numa pedra para recuperar o fôlego e, pela primeira vez, conversamos sem espadas. Ela procura o pai. Não disse mais nada. Eu também não perguntei." },
    zeus: { lugar: "Monte Olimpo",
        nota: "Ele já decidiu que você é culpado. Prove que é teimoso.",
        antes: "No topo do mundo, entre nuvens que nunca se desfazem, o senhor dos raios observa os mortais com desconfiança. Para Zeus, um pirata com um mapa dos deuses é um ladrão com boas desculpas.",
        depois: "Diário de bordo. Zeus nos chamou de \"dois mortais intrometidos\". A Morgana respondeu que intrometidos são os deuses, que bagunçam o mar e deixam os outros arrumarem. Eu fiquei calado. Pela primeira vez na vida, não achei nada para dizer. Depois venci o Zeus, o que me devolveu a voz." },
    hades: { lugar: "Reino dos Mortos",
        nota: "Ele não mente. Mas cobra. Cuidado com o preço.",
        antes: "No fundo do Submundo, Hades governa um reino silencioso. Ele guarda segredos que os outros deuses preferem esquecer, e entrega cada um deles por um preço.",
        depois: "Diário de bordo. Hades ouviu o meu lema e riu: \"Grandes sacrifícios? Você nem sabe ainda o que vai perder, garoto.\" Pediu um preço pela resposta sobre o Mapa. Antes que eu abrisse a boca, a Morgana pagou no meu lugar. Não quis dizer o quê. Também não quis dizer por quê." },
    ares: { lugar: "Ilha da Guerra",
        nota: "Ele quer ver vocês brigando. Não deem esse gosto a ele.",
        antes: "A Ilha da Guerra é uma arena sem fim, coberta de escudos quebrados. Ares não precisa de motivo para lutar. Só precisa de alguém que aceite.",
        depois: "Diário de bordo. Ares queria que a gente lutasse um contra o outro. Lutamos juntos contra ele. Depois, a Morgana me deu a adaga. Não sei bem o que isso significa, mas sei que não vou perdê-la." },
    afrodite: { lugar: "Oceano dos Deuses",
        nota: "Ela vai mostrar o que você quer. Não o que você precisa.",
        antes: "Além da última ilha, o mar brilha por dentro: jardins de coral, palácios de pérola e águas que mudam de cor com o humor da deusa. Afrodite não confia em mortais que se metem nos assuntos dos deuses, e conhece jeitos melhores de afundá-los do que tempestades.",
        depois: "Diário de bordo. Afrodite encheu o mar de ilusões e me mostrou \"o maior tesouro da minha vida\". Eu vi uma coisa. Não vou escrever o que foi. Quando acordei, a deusa ria, olhando para mim e depois para a Morgana. \"Mortais\", disse. \"Sempre os últimos a saber.\" Não entendi. Não quero entender." },
    poseidon: { lugar: "Reino das Profundezas",
        nota: "Ele não é seu inimigo. Ele tem medo. Escute antes de lutar.",
        antes: "No fundo do oceano, entre colunas maiores que montanhas, fica a cidade de Poseidon. O senhor dos mares guarda o Mapa dos Deuses há mil anos, e não pretende entregá-lo a um pirata qualquer.",
        depois: "Diário de bordo. Venci Poseidon. Ele não estava protegendo o Mapa de mim. Estava protegendo o mundo do que o Mapa mostra." },
};
function histIlha(i) { return HIST_ILHAS[ILHAS[i].chefe] || { lugar: '', nota: '', antes: '', depois: '' }; }
function histFraseVitoria() { return histIlha(ilhaAtual).depois; }

// ---------- estado ----------
let histAberturaVista = (() => { try { return localStorage.getItem('pirateHistAbertura') === '1'; } catch (e) { return false; } })();
let histFinalPendente = false;   // venceu a última ilha agora: mostra o final ao chegar no mapa
let histMeioPendente = null;     // venceu a Bruxa, o Minotauro ou Ares agora: o livro dela abre ao chegar no mapa (ilhas.js liga)
let histAbertura2Vista = (() => { try { return localStorage.getItem('pirateHistAbertura2') === '1'; } catch (e) { return false; } })();
let histAbrirIlha = -1;          // "Próxima ilha" na tela de vitória: abre o pergaminho dessa ilha ao chegar no mapa
let histPerg = null;             // pergaminho aberto no mapa: { i, t }
let histLivro = null;            // livro da abertura / do final: { pags, pag, vira, fim }
let histUltimo = 0, histArrasto = null, histAvisoT = -9;

const histImgs = {};
function histImg(p) {
    if (p.src) {   // caminho completo (páginas do diário usam a arte de chegada da ilha)
        if (!histImgs[p.src]) { const im = new Image(); im.src = p.src; histImgs[p.src] = im; }
        return ilhasOk(histImgs[p.src]) ? histImgs[p.src] : null;
    }
    if (!histImgs[p.img]) { const im = new Image(); im.src = 'assets/images/historia/' + p.img; histImgs[p.img] = im; }
    if (ilhasOk(histImgs[p.img])) return histImgs[p.img];
    if (!p.prov) return null;                                       // provisório: outra imagem do jogo
    if (!histImgs[p.prov]) { const im = new Image(); im.src = 'assets/images/' + p.prov; histImgs[p.prov] = im; }
    return ilhasOk(histImgs[p.prov]) ? histImgs[p.prov] : null;
}

// ---------- disco de bronze (10 fragmentos, 1 por ilha) ----------
// x, y = centro; r = raio; tem(k) diz se a peça k já foi achada; brilha = peça em destaque (-1 = nenhuma)
let histDiscoImg = null;
function histDiscoArte() {
    if (!histDiscoImg) { histDiscoImg = new Image(); histDiscoImg.src = 'assets/images/historia/disco-bronze.png'; }
    return ilhasOk(histDiscoImg) ? histDiscoImg : null;
}
function histDisco(x, y, r, tem, brilha) {
    const N = 10, rc = r * 0.3;
    const arte = histDiscoArte();
    if (arte) { histDiscoComArte(arte, x, y, r, tem, brilha); return; }
    ctx.save();
    ctx.lineJoin = 'round';
    if (brilha >= 0) {                                              // brilho dourado em volta
        const f = 0.85 + 0.15 * Math.sin(clock * 4);
        const g = ctx.createRadialGradient(x, y, r * 0.5, x, y, r * 1.6 * f);
        g.addColorStop(0, 'rgba(255,214,110,0.5)'); g.addColorStop(1, 'rgba(255,214,110,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 1.6 * f, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = 'rgba(40,24,12,0.55)'; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();   // encaixe vazio
    for (let k = 0; k < N; k++) {
        const a0 = -Math.PI / 2 + k * Math.PI * 2 / N + 0.035, a1 = a0 + Math.PI * 2 / N - 0.07;
        ctx.beginPath(); ctx.arc(x, y, r * 0.95, a0, a1); ctx.arc(x, y, rc + r * 0.04, a1, a0, true); ctx.closePath();
        if (tem(k)) {
            const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.1, x, y, r);
            g.addColorStop(0, k === brilha ? '#FFE9A0' : '#F1C46A'); g.addColorStop(1, '#9A5A1E');
            ctx.fillStyle = g; ctx.fill();
            ctx.strokeStyle = '#4a2a10'; ctx.lineWidth = Math.max(1, r * 0.04); ctx.stroke();
            const am = (a0 + a1) / 2, rm = (r * 0.95 + rc) / 2;     // gravura do fragmento (símbolo de um chefe do Cap. 2)
            histGravura(k, x + Math.cos(am) * rm, y + Math.sin(am) * rm, r * 0.15);
        } else {
            ctx.setLineDash([Math.max(2, r * 0.08), Math.max(2, r * 0.07)]);
            ctx.strokeStyle = 'rgba(246,235,200,0.45)'; ctx.lineWidth = Math.max(1, r * 0.03); ctx.stroke();
            ctx.setLineDash([]);
        }
    }
    // miolo com um tridente gravado (pista dos deuses do mar)
    const gm = ctx.createRadialGradient(x - rc * 0.3, y - rc * 0.3, 1, x, y, rc);
    gm.addColorStop(0, '#E8B860'); gm.addColorStop(1, '#7A4416');
    ctx.fillStyle = gm; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = Math.max(1.5, r * 0.05);
    ctx.beginPath(); ctx.arc(x, y, rc, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#4a2408'; ctx.lineWidth = Math.max(1, rc * 0.12); ctx.lineCap = 'round';
    const t = rc * 0.62;
    ctx.beginPath();
    ctx.moveTo(x, y + t); ctx.lineTo(x, y - t);
    ctx.moveTo(x - t * 0.55, y - t * 0.7); ctx.quadraticCurveTo(x - t * 0.55, y - t * 0.05, x, y - t * 0.05); ctx.quadraticCurveTo(x + t * 0.55, y - t * 0.05, x + t * 0.55, y - t * 0.7);
    ctx.stroke();
    ctx.lineWidth = Math.max(2, r * 0.07); ctx.strokeStyle = '#2a1a10';
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
}
// disco com a arte: cada fatia da imagem só aparece quando a peça foi achada; o miolo com o tridente está sempre lá
function histDiscoComArte(im, x, y, r, tem, brilha) {
    const N = 10, rc = r * 0.305, PI2 = Math.PI * 2;
    ctx.save();
    ctx.lineJoin = 'round';
    if (brilha >= 0) {                                              // brilho dourado em volta
        const f = 0.85 + 0.15 * Math.sin(clock * 4);
        const g = ctx.createRadialGradient(x, y, r * 0.5, x, y, r * 1.6 * f);
        g.addColorStop(0, 'rgba(255,214,110,0.5)'); g.addColorStop(1, 'rgba(255,214,110,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 1.6 * f, 0, PI2); ctx.fill();
    }
    ctx.fillStyle = 'rgba(40,24,12,0.55)'; ctx.beginPath(); ctx.arc(x, y, r * 0.97, 0, PI2); ctx.fill();   // encaixe vazio
    const fatia = (k, folga) => {
        const a0 = -Math.PI / 2 + k * PI2 / N + folga, a1 = a0 + PI2 / N - folga * 2;
        ctx.beginPath(); ctx.arc(x, y, r * (folga ? 0.93 : 1.01), a0, a1); ctx.arc(x, y, rc - (folga ? -r * 0.03 : 1), a1, a0, true); ctx.closePath();
    };
    for (let k = 0; k < N; k++) {
        if (tem(k)) {
            ctx.save(); fatia(k, 0); ctx.clip();
            ctx.drawImage(im, x - r, y - r, r * 2, r * 2);
            if (k === brilha) {                                     // a peça nova pulsa clarinha
                ctx.globalCompositeOperation = 'lighter';
                ctx.fillStyle = 'rgba(255,214,110,' + (0.18 + 0.12 * Math.sin(clock * 4)).toFixed(3) + ')';
                ctx.fillRect(x - r, y - r, r * 2, r * 2);
            }
            ctx.restore();
        } else {
            fatia(k, 0.035);
            ctx.setLineDash([Math.max(2, r * 0.08), Math.max(2, r * 0.07)]);
            ctx.strokeStyle = 'rgba(246,235,200,0.45)'; ctx.lineWidth = Math.max(1, r * 0.03); ctx.stroke();
            ctx.setLineDash([]);
        }
    }
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, rc, 0, PI2); ctx.clip();   // miolo da arte (tridente)
    ctx.drawImage(im, x - r, y - r, r * 2, r * 2); ctx.restore();
    ctx.restore();
}
// ---------- gravura de cada fragmento (2ª edição): o símbolo de um chefe do Capítulo 2 ----------
// sereia→Medusa, fantasma→labirinto (Minotauro), tartaruga→olho na bigorna (Ciclope), tubarão→hidra, caranguejo→Cérbero,
// enguia→raio (Zeus), músico→elmo (Hades), baleia→lança e escudo (Ares), bruxa→concha com pérola (Afrodite), kraken→ondas (Poseidon)
const HIST_GRAVURA = { sereia: 'medusa', fantasma: 'labirinto', tartaruga: 'olho', tubarao: 'hidra', caranguejo: 'cao',
                       enguia: 'raio', musico: 'elmo', baleia: 'lanca', bruxa: 'concha', kraken: 'ondas' };
function histGravura(k, x, y, s, cor) {   // k = índice da ilha; s = meia altura do desenho
    const id = ILHAS[k] && HIST_GRAVURA[ILHAS[k].chefe];
    if (!id || s < 2) return;
    ctx.save();
    ctx.translate(x, y); ctx.scale(s, s);
    ctx.strokeStyle = cor || 'rgba(70,34,8,0.85)'; ctx.fillStyle = ctx.strokeStyle;
    ctx.lineWidth = Math.max(0.12, 1.1 / s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const L = (pts) => { ctx.beginPath(); pts.forEach((q, n) => n ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.stroke(); };
    const C = (cx, cy, r, f) => { ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); f ? ctx.fill() : ctx.stroke(); };
    if (id === 'medusa') {
        C(0, 0.3, 0.38);
        for (let n = -2; n <= 2; n++) { const a = -Math.PI / 2 + n * 0.5; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 0.38, 0.3 + Math.sin(a) * 0.38);
            ctx.quadraticCurveTo(Math.cos(a) * 0.7 + 0.15, 0.3 + Math.sin(a) * 0.7, Math.cos(a) * 0.95, 0.3 + Math.sin(a) * 0.95); ctx.stroke(); }
    } else if (id === 'labirinto') {
        L([[-0.8, -0.8], [0.8, -0.8], [0.8, 0.8], [-0.5, 0.8], [-0.5, -0.45], [0.45, -0.45], [0.45, 0.45], [-0.15, 0.45], [-0.15, -0.1], [0.1, -0.1]]);
    } else if (id === 'olho') {
        ctx.beginPath(); ctx.moveTo(-0.85, -0.25); ctx.quadraticCurveTo(0, -0.95, 0.85, -0.25); ctx.quadraticCurveTo(0, 0.4, -0.85, -0.25); ctx.stroke();
        C(0, -0.28, 0.2, true);
        L([[-0.6, 0.5], [0.6, 0.5], [0.4, 0.9], [-0.4, 0.9], [-0.6, 0.5]]);
    } else if (id === 'hidra') {
        L([[-0.6, 0.9], [0.6, 0.9]]);
        [[-0.6, -0.55], [0, -0.85], [0.6, -0.55]].forEach(h => { ctx.beginPath(); ctx.moveTo(0, 0.9); ctx.quadraticCurveTo(h[0] * 0.2, 0, h[0], h[1] + 0.2); ctx.stroke(); C(h[0], h[1], 0.16, true); });
    } else if (id === 'cao') {
        ctx.beginPath(); ctx.ellipse(0, 0.45, 0.75, 0.38, 0, Math.PI, 0); ctx.stroke(); L([[-0.75, 0.45], [0.75, 0.45]]);
        [-0.5, 0, 0.5].forEach((hx, n) => C(hx, n === 1 ? -0.45 : -0.25, 0.22));
    } else if (id === 'raio') {
        L([[0.25, -0.95], [-0.35, 0.05], [0.1, 0.05], [-0.25, 0.95], [0.45, -0.2], [0, -0.2], [0.35, -0.95]]);
    } else if (id === 'elmo') {
        ctx.beginPath(); ctx.moveTo(-0.6, 0.85); ctx.lineTo(-0.6, -0.1); ctx.quadraticCurveTo(-0.6, -0.75, 0, -0.75); ctx.quadraticCurveTo(0.6, -0.75, 0.6, -0.1); ctx.lineTo(0.6, 0.85); ctx.stroke();
        L([[-0.6, 0.05], [-0.12, 0.05], [-0.12, 0.85]]); L([[0.6, 0.05], [0.12, 0.05], [0.12, 0.85]]);
        ctx.beginPath(); ctx.moveTo(-0.45, -0.7); ctx.quadraticCurveTo(0, -1.15, 0.6, -0.85); ctx.stroke();
    } else if (id === 'lanca') {
        C(0.05, 0.1, 0.55); C(0.05, 0.1, 0.15, true);
        L([[-0.85, 0.85], [0.85, -0.85]]); L([[0.85, -0.85], [0.5, -0.78]]); L([[0.85, -0.85], [0.78, -0.5]]);
    } else if (id === 'concha') {
        ctx.beginPath(); ctx.moveTo(-0.85, 0.35); ctx.quadraticCurveTo(-0.85, -0.85, 0, -0.85); ctx.quadraticCurveTo(0.85, -0.85, 0.85, 0.35); ctx.closePath(); ctx.stroke();
        for (let n = -2; n <= 2; n++) L([[0, 0.35], [n * 0.33, -0.7 + Math.abs(n) * 0.12]]);
        C(0, 0.68, 0.2, true);
    } else if (id === 'ondas') {
        for (let n = 0; n < 3; n++) { const yy = -0.6 + n * 0.6; ctx.beginPath(); ctx.moveTo(-0.9, yy);
            ctx.quadraticCurveTo(-0.45, yy - 0.4, 0, yy); ctx.quadraticCurveTo(0.45, yy + 0.4, 0.9, yy); ctx.stroke(); }
    }
    ctx.restore();
}
// ---------- rabisco do Navegador no mapa (2ª edição): círculo de tinta vermelha nas ilhas ainda não vencidas ----------
// lembra a carta que ele entregou no cais (dez ilhas marcadas em vermelho); some quando a ilha é conquistada
function histRabisco(x, y, w, h, k, i) {
    ctx.save();
    ctx.strokeStyle = 'rgba(160,34,22,0.55)'; ctx.lineWidth = Math.max(1.5, 3 * k); ctx.lineCap = 'round';
    const rx = w * 0.5, ry = h * 0.42, cy = y + h * 0.06, a0 = -2.2 + i * 0.7, n = 64;
    ctx.beginPath();
    for (let j = 0; j <= n; j++) {   // volta e pouco, tremida, como feita à mão com pressa
        const a = a0 + j / n * Math.PI * 2.15, tre = 1 + 0.05 * Math.sin(a * 3 + i) + 0.03 * Math.sin(a * 7 + i * 2);
        const px = x + Math.cos(a) * rx * tre, py = cy + Math.sin(a) * ry * tre * (1 + j / n * 0.06);
        j ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
    }
    ctx.stroke();
    // três risquinhos de anotação ao lado, como uma letra apressada e torta
    ctx.lineWidth = Math.max(1, 2 * k);
    const nx = x + rx * 0.98, ny = cy + ry * 0.55;
    for (let l = 0; l < 3; l++) {
        const ly = ny + l * 9 * k, lw = (26 - l * 6) * k;
        ctx.beginPath(); ctx.moveTo(nx, ly);
        for (let q = 1; q <= 6; q++) ctx.lineTo(nx + lw * q / 6, ly + Math.sin(q * 2.1 + i + l) * 2.2 * k);
        ctx.stroke();
    }
    ctx.restore();
}
// ---------- a adaga com a rosa no cabo (Praia do Tesouro): desenhada no código ----------
let histAdagaImg = null;
function histAdaga(x, y, L, a) {   // x, y = centro; L = comprimento; a = 0..1 (entrando)
    if (!histAdagaImg) { histAdagaImg = new Image(); histAdagaImg.src = 'assets/images/historia/adaga-rosa.png'; }
    ctx.save();
    ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(-0.55); ctx.scale(0.7 + 0.3 * a, 0.7 + 0.3 * a);
    if (ilhasOk(histAdagaImg)) {                                    // arte da adaga (a ponta para cima, a rosa embaixo)
        const h = L * 1.15, w = h * histAdagaImg.width / histAdagaImg.height;
        ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = L * 0.06; ctx.shadowOffsetY = L * 0.03;
        ctx.drawImage(histAdagaImg, -w / 2, -h / 2, w, h);
        ctx.restore(); return;
    }
    ctx.lineJoin = 'round'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = Math.max(1.5, L * 0.035);
    const lb = L * 0.58, lh = L * 0.3, wb = L * 0.07;
    // lâmina
    const gl = ctx.createLinearGradient(-wb, 0, wb, 0); gl.addColorStop(0, '#E8EEF2'); gl.addColorStop(1, '#8E9AA4');
    ctx.fillStyle = gl; ctx.beginPath(); ctx.moveTo(-wb, -L * 0.02); ctx.lineTo(0, -L * 0.02 - lb); ctx.lineTo(wb, -L * 0.02); ctx.closePath(); ctx.fill(); ctx.stroke();
    // guarda
    ctx.fillStyle = '#C8962E'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-L * 0.17, -L * 0.04, L * 0.34, L * 0.06, L * 0.03) : ctx.rect(-L * 0.17, -L * 0.04, L * 0.34, L * 0.06); ctx.fill(); ctx.stroke();
    // cabo
    ctx.fillStyle = '#5a1a14'; ctx.beginPath(); ctx.rect(-wb * 0.8, L * 0.02, wb * 1.6, lh); ctx.fill(); ctx.stroke();
    // rosa entalhada no pomo
    const ry = L * 0.02 + lh + L * 0.06, rr = L * 0.075;
    ctx.fillStyle = '#B8241A'; ctx.beginPath(); ctx.arc(0, ry, rr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(60,8,4,0.85)'; ctx.lineWidth = Math.max(1, L * 0.02);
    ctx.beginPath(); for (let j = 0; j <= 18; j++) { const t = j / 18, an = t * Math.PI * 3.2, rad = rr * 0.75 * t; j ? ctx.lineTo(Math.cos(an) * rad, ry + Math.sin(an) * rad) : ctx.moveTo(0, ry); } ctx.stroke();
    ctx.restore();
}
// uma pecinha do disco sozinha (no mapa, ao lado da ilha vencida)
function histPeca(x, y, s, k) {   // k = índice da ilha (para a gravura); sem k, só o risquinho
    ctx.save();
    const f = 0.85 + 0.15 * Math.sin(clock * 3 + x);
    const g = ctx.createRadialGradient(x, y, 0, x, y, s * 0.9 * f);
    g.addColorStop(0, 'rgba(255,214,110,0.55)'); g.addColorStop(1, 'rgba(255,214,110,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, s * 0.9 * f, 0, Math.PI * 2); ctx.fill();
    const R = s * 0.95, a0 = -Math.PI / 2 - 0.36, a1 = -Math.PI / 2 + 0.36, cy = y + R * 0.62;
    const arte = k != null ? histDiscoArte() : null;
    if (arte) {                                                     // a fatia de verdade, recortada da arte do disco
        const am = -Math.PI / 2 + (k + 0.5) * Math.PI * 2 / 10, b0 = -Math.PI / 2 - Math.PI / 10, b1 = -Math.PI / 2 + Math.PI / 10;
        ctx.translate(x, cy);
        ctx.beginPath(); ctx.arc(0, 0, R, b0, b1); ctx.arc(0, 0, R * 0.305, b1, b0, true); ctx.closePath();
        ctx.save(); ctx.clip(); ctx.rotate(-Math.PI / 2 - am); ctx.drawImage(arte, -R, -R, R * 2, R * 2); ctx.restore();
        ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = Math.max(1.5, s * 0.05); ctx.lineJoin = 'round'; ctx.stroke();
        ctx.restore(); return;
    }
    ctx.beginPath(); ctx.arc(x, cy, R, a0, a1); ctx.arc(x, cy, R * 0.32, a1, a0, true); ctx.closePath();
    const gb = ctx.createLinearGradient(x, cy - R, x, cy - R * 0.3);
    gb.addColorStop(0, '#FFE39A'); gb.addColorStop(1, '#A8662A');
    ctx.fillStyle = gb; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = Math.max(2, s * 0.07); ctx.lineJoin = 'round';
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(80,40,10,0.75)'; ctx.lineWidth = Math.max(1, s * 0.04);
    if (k != null) histGravura(k, x, cy - R * 0.66, R * 0.15);
    else { ctx.beginPath(); ctx.moveTo(x - R * 0.12, cy - R * 0.68); ctx.lineTo(x + R * 0.12, cy - R * 0.68); ctx.stroke(); }
    ctx.restore();
}
function histTemPeca(k) { return capAtual === 1 || ilhaVencidaCap1(k); }   // o disco do Cap. 1 (no Cap. 2 ele já está inteiro)

// ---------- entrar no Modo História (chamado pelo botão "Zarpar!" do livro de modos) ----------
function histEntra(foco) {
    if (capAtual === 1 && !histAbertura2Vista) { trocaTela('historia', 'iris', () => histLivroAbre(HIST_ABERTURA2, histFimAbertura2), { foco: foco }); return; }
    if (histAberturaVista) { trocaTela('ilhas', 'iris', ilhasAbre, { foco: foco }); return; }
    trocaTela('historia', 'iris', () => histLivroAbre(HIST_ABERTURA, histFimAbertura), { foco: foco });
}
function histFimAbertura2() {   // prólogo do Cap. 2 lido: vai para o mapa do Mar dos Deuses
    histAbertura2Vista = true;
    try { localStorage.setItem('pirateHistAbertura2', '1'); } catch (e) { }
    trocaTela('ilhas', 'fade', () => { capTroca(1); ilhasAbre(); });
}
function histFimAbertura() {
    histAberturaVista = true;
    try { localStorage.setItem('pirateHistAbertura', '1'); } catch (e) { }
    trocaTela('ilhas', 'fade', ilhasAbre);
}
const HIST_CAB_DIARIO = 'Diário de bordo';
function histPagDiario(k) {   // a página do diário de bordo de uma ilha vencida (arte de chegada da ilha)
    const c = ILHAS[k].chefe;
    return { cab: HIST_ILHAS[c] ? HIST_ILHAS[c].lugar : HIST_CAB_DIARIO, img: 'diario-' + c + '.jpg', prov: 'ilhas/chegada-' + c + '.jpg', texto: HIST_ILHAS[c] ? HIST_ILHAS[c].depois : '' };
}
function histLivroCompleto() {   // tudo o que já foi desbloqueado, na ordem da história (com o diário de cada ilha vencida)
    let pags = (capAtual === 1 ? HIST_ABERTURA2 : HIST_ABERTURA).slice();   // o livrinho relê o capítulo aberto no mapa
    for (let k = 0; k < ILHAS.length; k++) {
        if (!ilhaVencida(k)) continue;
        pags.push(histPagDiario(k));
        if (HIST_LIVROS_MEIO[ILHAS[k].chefe]) pags = pags.concat(HIST_LIVROS_MEIO[ILHAS[k].chefe]);
        if (ILHAS[k].chefe === 'kraken') pags = pags.concat(HIST_FINAL);
        if (ILHAS[k].chefe === 'poseidon') pags = pags.concat(HIST_FINAL2);
    }
    return pags;
}
function histRelerAbertura() { trocaTela('historia', 'fade', () => histLivroAbre(histLivroCompleto(), () => trocaTela('ilhas', 'fade'))); }
function histLivroAbre(pags, fim) { histLivro = { pags: pags, pag: 0, vira: null, fim: fim }; histUltimo = 0; }

// chamado pelo ilhasDesenha: coisas que esperam o mapa terminar de aparecer
function histNoMapa() {
    if (transOcupada()) return;
    if (histMeioPendente) {   // a festa da ilha nova recomeça ao voltar do livro
        const L = HIST_LIVROS_MEIO[histMeioPendente]; histMeioPendente = null;
        trocaTela('historia', 'fade', () => histLivroAbre(L, () => trocaTela('ilhas', 'fade', () => { ilhasNovaT = 0; })));
        return;
    }
    if (histFinalPendente) { histFinalPendente = false; const F = capAtual === 1 ? HIST_FINAL2 : HIST_FINAL; trocaTela('historia', 'fade', () => histLivroAbre(F, () => trocaTela('ilhas', 'fade'))); return; }
    if (histAbrirIlha >= 0) { histAbreIlha(histAbrirIlha); histAbrirIlha = -1; }
}

// ============================================================
// PERGAMINHO DA ILHA (por cima do mapa das ilhas)
// ============================================================
function histAbreIlha(i) { histPerg = { i: i, t: 0 }; sfx('folha'); }
function histPergGeom() {
    const w = Math.min(W * 0.9, 400), h = Math.min(H * 0.82, 620);
    const x = (W - w) / 2, y = (H - h) / 2 + 10;
    return { x: x, y: y, w: w, h: h, close: { x: x + w - 12, y: y - 4, r: 20 },
             bt: { x: x + w * 0.18, y: y + h * 0.86, w: w * 0.64, h: Math.min(52, h * 0.085) } };
}
function histPergTap(x, y) {
    const P = histPergGeom(), i = histPerg.i;
    if (Math.hypot(x - P.close.x, y - P.close.y) < P.close.r + 12) { histPerg = null; sfx('toque'); return; }
    const B = P.bt;
    if (x > B.x && x < B.x + B.w && y > B.y - 6 && y < B.y + B.h + 6) {
        histPerg = null; ilhasNova = -1;
        const foco = () => ({ x: B.x + B.w / 2, y: B.y + B.h / 2, r: B.w * 0.5 });
        trocaTela('play', 'iris', () => ilhaComeca('historia', i), { foco: foco });
        sfx('toque'); sfx('zarpar'); return;
    }
    if (x < P.x || x > P.x + P.w || y < P.y - 30 || y > P.y + P.h + 30) { histPerg = null; sfx('toque'); }   // tocou fora: fecha
}
function histPergDesenha(dt) {
    if (!histPerg) return;
    histPerg.t += dt;
    const P = histPergGeom(), i = histPerg.i, H_ = histIlha(i), vencida = ilhaVencida(i);
    const u = Math.min(1, histPerg.t / 0.25), e = 0.85 + 0.15 * easeBack(u);
    ctx.save();
    ctx.fillStyle = 'rgba(10,6,2,' + (0.6 * u) + ')'; ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = u;
    ctx.translate(W / 2, H / 2); ctx.scale(e, e); ctx.translate(-W / 2, -H / 2);
    // papel
    ctx.fillStyle = 'rgba(20,10,4,0.45)'; rrect(P.x + 3, P.y + 8, P.w, P.h, 18); ctx.fill();
    const g = ctx.createRadialGradient(P.x + P.w / 2, P.y + P.h * 0.45, P.w * 0.2, P.x + P.w / 2, P.y + P.h * 0.45, P.h * 0.7);
    g.addColorStop(0, '#F6E8C2'); g.addColorStop(1, '#D4B47A');
    ctx.fillStyle = g; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 4;
    rrect(P.x, P.y, P.w, P.h, 18); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#8a5a2a'; ctx.lineWidth = 1.8; rrect(P.x + 7, P.y + 7, P.w - 14, P.h - 14, 13); ctx.stroke();
    // ilha + retrato do chefe
    const im = ilhaImg(i), ih = P.h * 0.22, cxp = P.x + P.w / 2;
    if (ilhasOk(im)) { const s = ih / im.naturalHeight, w = Math.min(im.naturalWidth * s, P.w * 0.6), h = w * im.naturalHeight / im.naturalWidth; ctx.drawImage(im, cxp - w / 2 + P.w * 0.08, P.y + 18 + (ih - h) / 2, w, h); }
    const c = CONQ_CHEFES.find(x => x.id === ILHAS[i].chefe), ms = Math.min(P.w * 0.3, ih * 1.05);
    if (c && typeof conqDesenhaChefe === 'function') conqDesenhaChefe(P.x + P.w * 0.2, P.y + 18 + ih * 0.5, ms, c, true);
    if (vencida) histPeca(P.x + P.w * 0.84, P.y + 18 + ih * 0.55, ih * 0.36, i);
    // número, lugar e chefe
    let y = P.y + 18 + ih + 26;
    let ts = Math.min(P.w * 0.085, 30);
    ctx.font = ts + 'px ' + FONTE_TXT;
    const tw = ctx.measureText(H_.lugar).width;
    if (tw > P.w * 0.84) ts *= P.w * 0.84 / tw;
    uiTxt(H_.lugar, cxp, y, ts, '#6a1a0e', '#F4E6BC', FONTE_TXT, 3);
    y += ts * 0.95;
    uiTxt(c ? c.nome : '', cxp, y, Math.min(18, P.w * 0.05), '#5a3a1a', '#F4E6BC', FONTE_TXT, 2);
    y += 16;
    ctx.strokeStyle = 'rgba(90,55,20,0.6)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(P.x + P.w * 0.22, y); ctx.lineTo(P.x + P.w * 0.78, y); ctx.stroke();
    // texto de antes (diminui a letra até caber)
    const qr = Math.min(26, P.w * 0.07);   // raio do disquinho de bronze
    const areaW = P.w * 0.82, top = y + 12, quemY = P.bt.y - Math.min(40, P.h * 0.07) - qr * 0.6, areaH = quemY - 22 - qr * 0.9 - top;
    // primeiro a anotação do Navegador na carta (itálico, tinta vermelha), depois o texto do lugar
    let fs = Math.min(P.w * 0.056, 21), linhas, notaL = [], lh, gap, altura;
    for (let k = 0; k < 14; k++) {
        lh = fs * 1.32; gap = H_.nota ? lh * 0.45 : 0;
        if (H_.nota) { ctx.font = 'italic ' + fs + 'px ' + FONTE_LIVRO; notaL = livroLinhas(H_.nota, areaW); }
        ctx.font = fs + 'px ' + FONTE_LIVRO;
        linhas = livroLinhas(H_.antes, areaW);
        altura = (notaL.length + linhas.length) * lh + gap;
        if (altura <= areaH) break;
        fs *= 0.93;
    }
    ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    const tx = P.x + (P.w - areaW) / 2;
    let ty = top + Math.max(0, (areaH - altura) * 0.4);   // texto no meio do espaço
    if (notaL.length) {
        ctx.font = 'italic ' + fs + 'px ' + FONTE_LIVRO; ctx.fillStyle = '#9a1e12';
        notaL.forEach((l, n) => ctx.fillText(l, tx, ty + n * lh));
        ty += notaL.length * lh + gap;
    }
    ctx.font = fs + 'px ' + FONTE_LIVRO; ctx.fillStyle = '#3a2410';
    linhas.forEach((l, n) => ctx.fillText(l, tx, ty + n * lh));
    // fragmento do disco que está nesta ilha (dourado e brilhando se já foi achado)
    const qs = Math.min(19, P.w * 0.05);
    ctx.font = qs + 'px ' + FONTE_TXT;
    const rot = capAtual === 1 ? 'Símbolo do Mapa' : 'Fragmento do disco', num = (i + 1) + '/' + ILHAS.length;
    const w1 = ctx.measureText(typeof tr === 'function' ? tr(rot) : rot).width;
    ctx.font = qs + 'px ' + FONTE_NUM; const w2 = ctx.measureText(num).width;
    const ic = qr * 2.3, lx = cxp - (ic + w1 + qs * 0.4 + w2) / 2;
    histDisco(lx + qr, quemY, qr, histTemPeca, vencida ? i : -1);
    if (!vencida) {   // contorno pulsando na peça que falta
        const a0 = -Math.PI / 2 + i * Math.PI * 2 / 10, a1 = a0 + Math.PI * 2 / 10;
        ctx.save(); ctx.strokeStyle = 'rgba(255,225,140,' + (0.55 + 0.45 * Math.sin(clock * 5)) + ')'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(lx + qr, quemY, qr * 0.95, a0, a1); ctx.arc(lx + qr, quemY, qr * 0.34, a1, a0, true); ctx.closePath(); ctx.stroke(); ctx.restore();
    }
    uiTxt(rot, lx + ic + w1 / 2, quemY + 1, qs, vencida ? '#1E6A4A' : '#5a3a1a', '#F4E6BC', FONTE_TXT, 3);
    uiTxt(num, lx + ic + w1 + qs * 0.4 + w2 / 2, quemY + 1, qs, '#6a1a0e', '#F4E6BC', FONTE_NUM, 3);
    // botão Zarpar
    histBotaoMadeira(P.bt, 'Zarpar!', true);
    ctx.restore();
    uiBotaoFechar(P.close.x, P.close.y, P.close.r);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
function histBotaoMadeira(Bt, txt, aberto, treme) {
    const bx = Bt.x + (treme || 0);
    ctx.save();
    ctx.fillStyle = 'rgba(20,10,4,0.35)'; rrect(bx + 2, Bt.y + 4, Bt.w, Bt.h, 12); ctx.fill();
    const gb = ctx.createLinearGradient(0, Bt.y, 0, Bt.y + Bt.h);
    gb.addColorStop(0, '#B07A44'); gb.addColorStop(1, '#5E381C');
    ctx.fillStyle = gb; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3;
    rrect(bx, Bt.y, Bt.w, Bt.h, 12); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#E0B341'; ctx.lineWidth = 2; rrect(bx + 4, Bt.y + 4, Bt.w - 8, Bt.h - 8, 9); ctx.stroke();
    ctx.restore();
    let ts = Math.min(24, Bt.h * 0.5);
    ctx.font = ts + 'px ' + FONTE_TXT;
    const tw = ctx.measureText(txt).width;
    if (tw > Bt.w * 0.86) ts *= Bt.w * 0.86 / tw;
    uiTxt(txt, bx + Bt.w / 2, Bt.y + Bt.h / 2 + 1, ts, '#FFE9A8', '#2a1a10', FONTE_TXT, 5);
}

// botão do livrinho no canto do mapa das ilhas (reler a história desbloqueada)
function histBotaoLivro() { return { x: W - 38, y: 42, r: 24 }; }
function histDesenhaBotaoLivro() {
    const b = histBotaoLivro();
    uiRedondo(b.x, b.y, b.r, false);
    ctx.save(); ctx.translate(b.x, b.y);
    ctx.lineJoin = 'round'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 2.5; ctx.fillStyle = '#F6EBC8';
    for (const s of [-1, 1]) {
        ctx.beginPath(); ctx.moveTo(0, -7); ctx.quadraticCurveTo(s * 6, -11, s * 13, -9); ctx.lineTo(s * 13, 9); ctx.quadraticCurveTo(s * 6, 7, 0, 11); ctx.closePath();
        ctx.fill(); ctx.stroke();
    }
    ctx.restore();
}

// ============================================================
// LIVRO DA ABERTURA / DO FINAL (estado 'historia'), no visual do Livro dos Chefes
// ============================================================
function histBotao(G) { const R = G.dir; return { x: R.x + R.w * 0.1, y: R.y + R.h * 0.8, w: R.w * 0.8, h: Math.min(50, R.h * 0.11) }; }
function histVirar(dir) {
    const L = histLivro;
    if (!L || L.vira) return;
    const para = L.pag + dir;
    if (para < 0) return;
    if (para >= L.pags.length) { histLivroFim(); return; }
    L.vira = { de: L.pag, para: para, t: 0 };
    sfx('folha');
}
// geometria do livro com as setas afastadas das bolinhas de página (pedido dele 16-12: estavam coladas)
function histPasso() { return histLivro && histLivro.pags.length > 9 ? 12 : 16; }   // distância entre as bolinhas
function histMuitas() { return histLivro && histLivro.pags.length > 16; }   // livro completo relido pelo livrinho: só cabe um contador
function histGeom() {
    const G = livroGeom(), n = histLivro ? histLivro.pags.length : 1;
    const meio = histMuitas() ? 40 : (n - 1) / 2 * histPasso() + 6;   // metade da fila de bolinhas (ou do contador)
    const d = Math.min(W / 2 - 34, Math.max(70, meio + G.prev.r + 22));
    G.prev = Object.assign({}, G.prev, { x: W / 2 - d }); G.next = Object.assign({}, G.next, { x: W / 2 + d });
    return G;
}
function histLivroFim() { const L = histLivro; if (!L) return; const f = L.fim; histLivro = null; sfx('toque'); if (f) f(); }
function histTap(x, y) {
    const L = histLivro; if (!L) return;
    const G = histGeom();
    if (Math.hypot(x - G.close.x, y - G.close.y) < G.close.r + 12) { histLivroFim(); return; }   // pular
    if (Math.hypot(x - G.prev.x, y - G.prev.y) < G.prev.r + 12) { histVirar(-1); return; }
    if (Math.hypot(x - G.next.x, y - G.next.y) < G.next.r + 12) { histVirar(1); return; }
}
window.addEventListener('pointerdown', e => { if (typeof state !== 'undefined' && state === 'historia') histArrasto = { x: e.clientX, y: e.clientY }; });
window.addEventListener('pointerup', e => {
    if (typeof state === 'undefined' || state !== 'historia' || !histArrasto) return;
    const dx = e.clientX - histArrasto.x, dy = e.clientY - histArrasto.y;
    histArrasto = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) && !(dx < 0 && histLivro && histLivro.pag === histLivro.pags.length - 1)) histVirar(dx < 0 ? 1 : -1);
});

function histDesenha() {
    mapMenuDraw();
    const agora = performance.now() / 1000;
    const dt = Math.min(0.05, histUltimo ? agora - histUltimo : 0); histUltimo = agora;
    ctx.fillStyle = 'rgba(0,0,0,0.72)'; ctx.fillRect(0, 0, W, H);
    const L = histLivro; if (!L) return;
    const G = histGeom(), B = G.B;
    const pCab = L.pags[L.vira ? L.vira.para : L.pag];
    const cabTxt = pCab && pCab.cab ? pCab.cab : HIST_CAB_PROLOGO;
    let cabTam = Math.min(W * 0.09, 36);
    ctx.font = cabTam + 'px ' + FONTE_TXT;
    const cabW = ctx.measureText(typeof tr === 'function' ? tr(cabTxt) : cabTxt).width + 8;
    if (cabW > W * 0.92) cabTam *= W * 0.92 / cabW;
    uiTxt(cabTxt, W / 2, Math.max(36, B.y - 34), cabTam, '#FFE9A8', '#2a1a10', FONTE_TXT, 7);
    // capa de couro
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; rrect(B.x + 4, B.y + 8, B.w, B.h, 14); ctx.fill();
    const g = ctx.createLinearGradient(0, B.y, 0, B.y + B.h);
    g.addColorStop(0, '#7a3a1a'); g.addColorStop(1, '#4a1f0e');
    ctx.fillStyle = g; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 4;
    rrect(B.x, B.y, B.w, B.h, 14); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#E0B341'; ctx.lineWidth = 2; rrect(B.x + 4, B.y + 4, B.w - 8, B.h - 8, 11); ctx.stroke();
    ctx.restore();
    if (L.vira) {
        L.vira.t += dt;
        const u = Math.min(1, L.vira.t / HIST_VIRA_T), e = u * u * (3 - 2 * u);
        const { de, para } = L.vira, frente = para > de;
        const A = frente ? de : para, Z = frente ? para : de;   // A = a página dupla da esquerda do livro, Z = a seguinte
        // a folha que vira tem a página da direita de A de um lado e a da esquerda de Z do outro (folha.js)
        if (!L.vira.fotos) L.vira.fotos = [folhaFoto(0, G.dir, () => histPagDir(A, G)), folhaFoto(1, G.esq, () => histPagEsq(Z, G))];
        histPagEsq(A, G); histPagDir(Z, G);
        folhaVira(G.dir, frente ? e : 1 - e, L.vira.fotos[0], L.vira.fotos[1]);
        if (u >= 1) { L.pag = para; L.vira = null; }
    } else { histPagEsq(L.pag, G); histPagDir(L.pag, G); }
    if (!L.vira) { ctx.fillStyle = 'rgba(20,10,4,0.6)'; ctx.fillRect(G.gx - 1.5, G.S.y, 3, G.S.h); }   // lombada (some enquanto a folha passa)
    const alvo = L.vira ? L.vira.para : L.pag;
    for (const [b, dir, ativo] of [[G.prev, -1, alvo > 0], [G.next, 1, true]]) {
        ctx.save(); if (!ativo) ctx.globalAlpha = 0.35;
        uiRedondo(b.x, b.y, b.r);
        ctx.fillStyle = '#F6EBC8'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(b.x + dir * 9, b.y); ctx.lineTo(b.x - dir * 6, b.y - 9); ctx.lineTo(b.x - dir * 6, b.y + 9); ctx.closePath();
        ctx.stroke(); ctx.fill();
        ctx.restore();
    }
    if (histMuitas()) uiTxt((alvo + 1) + ' / ' + L.pags.length, W / 2, G.prev.y + 1, 22, '#F6EBC8', '#2a1a10', FONTE_NUM, 4);   // livro grande: contador no lugar das bolinhas
    else for (let n = 0; n < L.pags.length; n++) {
        ctx.fillStyle = n === alvo ? '#E0B341' : 'rgba(246,235,200,0.35)'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(W / 2 + (n - (L.pags.length - 1) / 2) * histPasso(), G.prev.y, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    uiBotaoFechar(G.close.x, G.close.y, G.close.r);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
// papel das páginas e sombra da lombada (próprios do livro da história; antes vinham do livro de modos, que virou cartões)
const HIST_VIRA_T = 0.75;   // segundos para virar uma página
function histPapel(R, G) {
    const g = ctx.createRadialGradient(R.x + R.w / 2, R.y + R.h / 2, R.w * 0.2, R.x + R.w / 2, R.y + R.h / 2, R.h * 0.75);
    g.addColorStop(0, '#F6E8C2'); g.addColorStop(1, '#D9BC84');
    ctx.fillStyle = g; ctx.fillRect(R.x, R.y, R.w, R.h);
}
function histSombra(R, G) {
    const esq = R.x < G.gx - 1;
    const sg = ctx.createLinearGradient(G.gx, 0, esq ? G.gx - R.w * 0.22 : G.gx + R.w * 0.22, 0);
    sg.addColorStop(0, 'rgba(20,10,4,0.5)'); sg.addColorStop(1, 'rgba(20,10,4,0)');
    ctx.fillStyle = sg; ctx.fillRect(R.x, R.y, R.w, R.h);
    ctx.strokeStyle = 'rgba(60,35,15,0.5)'; ctx.lineWidth = 3;
    rrect(R.x + 1.5, R.y + 1.5, R.w - 3, R.h - 3, 4); ctx.stroke();
}
function histVirando(fn, R, i, G, k) {
    ctx.save();
    ctx.translate(G.gx, 0); ctx.scale(Math.max(0.001, k), 1); ctx.translate(-G.gx, 0);
    fn(i, G);
    ctx.fillStyle = 'rgba(20,10,4,' + (0.45 * (1 - k)) + ')'; ctx.fillRect(R.x, R.y, R.w, R.h);
    ctx.restore();
}
function histPagEsq(i, G) {
    const p = histLivro.pags[i], R = G.esq, im = histImg(p);
    ctx.save();
    ctx.beginPath(); ctx.rect(R.x, R.y, R.w, R.h); ctx.clip();
    histPapel(R, G);
    if (ilhasOk(im)) {   // zoom da página: corta a margem clara pintada em algumas artes
        const sc = Math.max(R.w / im.naturalWidth, R.h / im.naturalHeight) * (p.zoom || 1), iw = im.naturalWidth * sc, ih = im.naturalHeight * sc;
        ctx.drawImage(im, R.x + (R.w - iw) * (p.fx != null ? p.fx : 0.5), R.y + (R.h - ih) / 2, iw, ih);   // fx: puxa o corte para o lado (0 = esquerda, 1 = direita)
        ctx.fillStyle = 'rgba(232,206,150,0.15)'; ctx.fillRect(R.x, R.y, R.w, R.h);
    }
    histSombra(R, G);
    ctx.restore();
}
function histPagDir(i, G) {
    const L = histLivro, p = L.pags[i], R = G.dir;
    ctx.save();
    histPapel(R, G);
    const cx = R.x + R.w / 2, pw = R.w * 0.86;
    // (sem título e sem botão desde 15-12, pedido dele: o texto ocupa a página e vira-se pelas setas)
    const areaW = pw * 0.92, top = R.y + R.h * 0.08, areaH = R.h * 0.84;
    let fs = Math.min(R.w * 0.095, 17), linhas, lh;
    for (let k = 0; k < 14; k++) {
        ctx.font = 'italic ' + fs + 'px ' + FONTE_LIVRO;
        linhas = livroLinhas(p.texto, areaW); lh = fs * 1.3;
        if (linhas.length * lh <= areaH) break;
        fs *= 0.93;
    }
    ctx.font = 'italic ' + fs + 'px ' + FONTE_LIVRO;
    ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillStyle = '#3a2410';
    linhas.forEach((l, n) => ctx.fillText(l, R.x + (R.w - areaW) / 2, top + n * lh));
    // enfeite no fim do texto: traço - losango - traço
    const oy = Math.min(R.y + R.h - 18, top + linhas.length * lh + fs * 0.9), ow = Math.min(areaW * 0.32, 60);
    ctx.strokeStyle = 'rgba(106,26,14,0.65)'; ctx.fillStyle = 'rgba(106,26,14,0.75)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(cx - ow, oy); ctx.lineTo(cx - 7, oy); ctx.moveTo(cx + 7, oy); ctx.lineTo(cx + ow, oy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, oy - 4.5); ctx.lineTo(cx + 4.5, oy); ctx.lineTo(cx, oy + 4.5); ctx.lineTo(cx - 4.5, oy); ctx.closePath(); ctx.fill();
    histSombra(R, G);
    ctx.restore();
}

// ============================================================
// TRADUÇÕES dos textos da história (juntadas na tabela do idioma.js)
// ============================================================
// ---------- Chegada na ilha (2026-12-15) ----------
// Antes do chefe, a partida na ilha usa o mar de sempre, mas com a ilha do mapa no horizonte (por cima da ilha
// genérica do fundo) e um clima próprio. Quando o chefe chega, o fundo dele cobre tudo (chefes.js).
// Arte final opcional: assets/images/ilhas/chegada-<chefe>.jpg (tela inteira, 941x1672); se existir, substitui ilha + tinta.
const CHEGADA = {
    sereia:     { tinta: 'rgba(255,150,190,0.10)', clima: 'bolhas' },
    fantasma:   { tinta: 'rgba(30,60,55,0.30)',    clima: 'nevoa' },
    tartaruga:  { tinta: 'rgba(120,200,90,0.08)',  clima: 'folhas' },
    tubarao:    { tinta: 'rgba(30,55,85,0.18)',    clima: 'garoa' },
    caranguejo: { tinta: 'rgba(255,200,90,0.12)',  clima: 'brilhos' },
    enguia:     { tinta: 'rgba(15,35,85,0.32)',    clima: 'faiscas' },
    musico:     { tinta: 'rgba(80,35,115,0.28)',   clima: 'notas' },
    baleia:     { tinta: 'rgba(200,230,255,0.25)', clima: 'neve' },
    bruxa:      { tinta: 'rgba(45,75,25,0.32)',    clima: 'vagalumes' },
    kraken:     { tinta: 'rgba(15,8,35,0.40)',     clima: 'chuva' }
};
const CHEGADA_LARG = 560;      // largura da ilha no horizonte (pixels da imagem do mar, que tem 941)
const CHEGADA_AFUNDA = 0.2;    // quanto da ilha fica abaixo da linha do horizonte
const CHEGADA_FILTRO = 'saturate(0.85) brightness(0.95) contrast(0.92)';   // um pouco apagada, de longe
const chegadaArte = {};
function chegadaAtiva() { return state === 'play' && typeof modoJogo !== 'undefined' && modoJogo === 'historia' && ILHAS[ilhaAtual]; }
function chegadaArteDe(id) {
    if (!(id in chegadaArte)) { const im = new Image(); im.src = 'assets/images/ilhas/chegada-' + id + '.jpg'; chegadaArte[id] = im; }
    const im = chegadaArte[id]; return im.complete && im.naturalWidth ? im : null;
}
function chegadaBase() { return chegadaAtiva() ? chegadaArteDe(ILHAS[ilhaAtual].chefe) : null; }   // arte de chegada (o fundo-mar.js usa no lugar do mar)
function chegadaIlha(ctx, t) {   // chamado pelo fundo-mar.js (sem arte de chegada), já na escala da imagem do mar
    if (!chegadaAtiva()) return;
    const id = ILHAS[ilhaAtual].chefe;
    const im = ilhasImgs[id]; if (!ilhasOk(im)) return;
    const w = CHEGADA_LARG, h = w * im.naturalHeight / im.naturalWidth;
    const x = (SEA_W - w) / 2, y = SEA_HORIZON + h * CHEGADA_AFUNDA - h + Math.sin(t * 0.7) * 2;
    desenhaFiltrada(im, CHEGADA_FILTRO, x, y, w, h);
}
function chegadaClima() {
    if (!chegadaAtiva()) return;
    const id = ILHAS[ilhaAtual].chefe, C = CHEGADA[id]; if (!C) return;
    if (!chegadaArteDe(id)) { ctx.fillStyle = C.tinta; ctx.fillRect(0, 0, W, H); }
    const t = clock, r1 = n => (Math.sin(n * 127.1) * 43758.5453) % 1, r = n => Math.abs(r1(n));
    const mar = H * 0.6;   // altura aproximada do horizonte na tela
    ctx.save();
    switch (C.clima) {
        case 'neve': ctx.fillStyle = 'rgba(255,255,255,0.85)';
            for (let i = 0; i < 70; i++) { const v = 25 + r(i) * 30, x = (r(i + 1) * W + Math.sin(t * 0.8 + i) * 18) % W, y = (r(i + 2) * H + t * v) % H;
                ctx.beginPath(); ctx.arc(x, y, 1.2 + r(i + 3) * 2.2, 0, 6.28); ctx.fill(); } break;
        case 'chuva': case 'garoa': { const forte = C.clima === 'chuva';
            ctx.strokeStyle = forte ? 'rgba(200,215,240,0.45)' : 'rgba(220,230,245,0.3)'; ctx.lineWidth = forte ? 1.6 : 1.1;
            ctx.beginPath();
            for (let i = 0; i < (forte ? 90 : 40); i++) { const v = (forte ? 700 : 420) + r(i) * 200, x = (r(i + 1) * (W + 100) - t * v * 0.25) % (W + 100), y = (r(i + 2) * H + t * v) % H;
                const xx = x < 0 ? x + W + 100 : x; ctx.moveTo(xx, y); ctx.lineTo(xx - 5, y + (forte ? 18 : 11)); }
            ctx.stroke();
            if (forte) { const f = (t % 7.3); if (f < 0.12 || (f > 0.2 && f < 0.27)) { ctx.fillStyle = 'rgba(220,225,255,0.18)'; ctx.fillRect(0, 0, W, H); } }   // relâmpago
            break; }
        case 'bolhas': ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 1.5;
            for (let i = 0; i < 22; i++) { const v = 20 + r(i) * 25, x = r(i + 1) * W + Math.sin(t * 1.5 + i) * 8, y = H - ((r(i + 2) * H + t * v) % (H - mar * 0.9));
                ctx.beginPath(); ctx.arc(x, y, 2 + r(i + 3) * 4, 0, 6.28); ctx.stroke(); } break;
        case 'nevoa':
            for (let i = 0; i < 6; i++) { const x = ((r(i) * W + t * (10 + i * 3)) % (W + 300)) - 150, y = mar - 40 + r(i + 1) * 160, rr = 120 + r(i + 2) * 90;
                const g = ctx.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, 'rgba(200,235,215,0.22)'); g.addColorStop(1, 'rgba(200,235,215,0)');
                ctx.fillStyle = g; ctx.fillRect(x - rr, y - rr, rr * 2, rr * 2); } break;
        case 'folhas':
            for (let i = 0; i < 14; i++) { const v = 30 + r(i) * 25, x = (r(i + 1) * W + Math.sin(t + i) * 30) % W, y = (r(i + 2) * H + t * v) % H;
                ctx.save(); ctx.translate(x, y); ctx.rotate(t * (1 + r(i + 3)) + i); ctx.fillStyle = i % 3 ? 'rgba(90,160,60,0.75)' : 'rgba(150,190,70,0.75)';
                ctx.beginPath(); ctx.ellipse(0, 0, 6, 2.6, 0, 0, 6.28); ctx.fill(); ctx.restore(); } break;
        case 'brilhos':
            for (let i = 0; i < 18; i++) { const a = Math.max(0, Math.sin(t * (1.5 + r(i) * 2) + i * 3)); if (a < 0.2) continue;
                const x = r(i + 1) * W, y = mar + r(i + 2) * (H - mar) * 0.5, s = 2 + a * 4;
                ctx.fillStyle = 'rgba(255,230,140,' + a * 0.9 + ')'; ctx.beginPath();
                ctx.moveTo(x, y - s * 2); ctx.lineTo(x + s * 0.5, y); ctx.lineTo(x, y + s * 2); ctx.lineTo(x - s * 0.5, y); ctx.closePath(); ctx.fill();
                ctx.beginPath(); ctx.moveTo(x - s * 2, y); ctx.lineTo(x, y + s * 0.5); ctx.lineTo(x + s * 2, y); ctx.lineTo(x, y - s * 0.5); ctx.closePath(); ctx.fill(); } break;
        case 'faiscas': ctx.strokeStyle = 'rgba(150,220,255,0.85)'; ctx.lineWidth = 2; ctx.shadowColor = '#7FD8FF'; ctx.shadowBlur = 8;
            for (let i = 0; i < 6; i++) { const ciclo = 1.3 + r(i) * 1.5, k = Math.floor(t / ciclo), f = (t % ciclo) / ciclo; if (f > 0.12) continue;
                const x = r(i * 7 + k) * W, y = mar - 60 + r(i * 3 + k + 1) * 220; ctx.beginPath(); ctx.moveTo(x, y);
                for (let j = 1; j < 5; j++) ctx.lineTo(x + (r(i + j + k) - 0.5) * 30, y + j * 9); ctx.stroke(); } break;
        case 'notas': ctx.fillStyle = 'rgba(205,170,255,0.55)'; ctx.font = '22px serif'; ctx.textAlign = 'center';
            for (let i = 0; i < 12; i++) { const v = 18 + r(i) * 16, x = r(i + 1) * W + Math.sin(t + i) * 14, y = H - ((r(i + 2) * H + t * v) % H);
                ctx.fillText(i % 2 ? '♪' : '♫', x, y); } break;
        case 'vagalumes':
            for (let i = 0; i < 16; i++) { const x = r(i) * W + Math.sin(t * 0.7 + i * 2) * 30, y = mar - 120 + r(i + 1) * 260 + Math.cos(t * 0.9 + i) * 20, a = 0.35 + 0.65 * Math.max(0, Math.sin(t * 2 + i * 1.7));
                const g = ctx.createRadialGradient(x, y, 0, x, y, 9); g.addColorStop(0, 'rgba(200,255,120,' + a + ')'); g.addColorStop(1, 'rgba(200,255,120,0)');
                ctx.fillStyle = g; ctx.fillRect(x - 9, y - 9, 18, 18); } break;
    }
    ctx.restore();
}

// ---------- Tutorial da 1ª ilha (2026-12-15) ----------
// Só na 1ª vez ('pirateTutorial'): o 1º barril para no alto, uma mãozinha desenha o símbolo dele no meio da tela
// e nada mais nasce até o jogador estourar esse barril.
const TUT_Y = 0.3;          // altura (fração da tela) onde o 1º barril para e espera
const TUT_TRACO = 1.6;      // segundos que a mãozinha leva para desenhar o símbolo
const TUT_PAUSA = 0.8;      // pausa antes de repetir
let tut = null, tutBravoT = -9;
function tutFeito() { try { return localStorage.getItem('pirateTutorial') === '1'; } catch (e) { return true; } }
function tutTick(dt) {
    if (modoJogo !== 'historia' || ilhaAtual !== 0 || tutFeito()) { tut = null; return false; }
    if (tut && !enemies.includes(tut.alvo)) {
        if (score > 0) {   // estourou o barril: pronto!
            try { localStorage.setItem('pirateTutorial', '1'); } catch (e) { }
            tut = null; tutBravoT = clock; sfx('toque');
            return false;
        }
        tut = null;        // a partida recomeçou
    }
    if (!tut) {
        const e = enemies.find(e => !e.kind);
        if (!e) return false;   // deixa nascer o 1º barril
        tut = { alvo: e, t: 0, mostra: false };
    }
    if (!tut.mostra && tut.alvo.y >= H * TUT_Y) { tut.mostra = true; tut.t = 0; tut.y = tut.alvo.y; sfx('tutorialDica'); }
    if (tut.mostra) { tut.t += dt; tut.alvo.y = tut.y; }   // segura o barril parado (o 'parada' é zerado pelo musico.js)
    return true;   // segura os outros barris
}
function tutDesenha() {
    if (paused) return;
    if (clock - tutBravoT < 1.4) {   // "Muito bem!" depois do 1º estouro
        ctx.save(); ctx.globalAlpha = Math.min(1, (1.4 - (clock - tutBravoT)) * 3);
        uiTxt('Muito bem!', W / 2, H * 0.42 - (clock - tutBravoT) * 20, Math.min(W * 0.1, 40), '#FFE9A8', '#2a1a10', FONTE_TXT, 7);
        ctx.restore();
    }
    if (!tut || !tut.mostra || over) return;
    const P = SYMBOL_PATHS[tut.alvo.sym]; if (!P) return;
    ctx.save();
    ctx.globalAlpha = Math.min(1, tut.t * 3) * (drawing ? 0.35 : 1);
    const ty = tut.alvo.y - 70, tam = Math.min(W * 0.058, 24);
    uiTxt('Desenhe o símbolo do barril', W / 2, ty, tam, '#FFE9A8', '#2a1a10', FONTE_TXT, 6);
    // o símbolo em tamanho grande, no meio da tela
    let x0 = 1, x1 = 0, y0 = 1, y1 = 0;
    for (const [x, y] of P) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const box = Math.min(W * 0.5, 190), esc = box / Math.max(x1 - x0, y1 - y0), cx = W / 2, cy = H * 0.56;
    const pt = k => ({ x: cx + (P[k][0] - (x0 + x1) / 2) * esc, y: cy + (P[k][1] - (y0 + y1) / 2) * esc });
    const ciclo = tut.t % (TUT_TRACO + TUT_PAUSA), u = Math.min(1, ciclo / TUT_TRACO);
    const fim = u * (P.length - 1), kf = Math.floor(fim);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    // caminho inteiro, apagado e tracejado
    ctx.setLineDash([2, 14]); ctx.strokeStyle = 'rgba(246,235,200,0.55)'; ctx.lineWidth = 6;
    ctx.beginPath(); for (let k = 0; k < P.length; k++) { const q = pt(k); k ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); } ctx.stroke();
    ctx.setLineDash([]);
    // parte já desenhada pela mãozinha
    const ponta = (() => { const a = pt(kf), b = pt(Math.min(P.length - 1, kf + 1)), f = fim - kf; return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f }; })();
    for (const [cor, lw] of [['rgba(42,26,16,0.8)', 13], ['#FFF4D6', 8]]) {
        ctx.strokeStyle = cor; ctx.lineWidth = lw;
        ctx.beginPath(); for (let k = 0; k <= kf; k++) { const q = pt(k); k ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); } ctx.lineTo(ponta.x, ponta.y); ctx.stroke();
    }
    // mãozinha (o dedo fica na ponta do traço)
    if (ciclo < TUT_TRACO + 0.4) {
        ctx.font = '46px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
        ctx.fillText('👆', ponta.x + 6, ponta.y - 4);
    }
    uiTxt('em qualquer lugar da tela', W / 2, cy + box / 2 + 34, tam * 0.8, '#F6EBC8', '#2a1a10', FONTE_TXT, 5);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.restore();
}

const HIST_TR = {
 en: {
  "Muito longe dali, uma vela vermelha com uma rosa bordada rasgava a névoa, rumo ao mesmo horizonte. A capitã daquele navio também tinha um mapa. E não estava nem um pouco feliz com o sumiço de certa adaga. UMA NOVA LENDA AGUARDA ALÉM DO HORIZONTE.": "Far away, a red sail with an embroidered rose cut through the mist, heading for the same horizon. That ship's captain also had a map. And she was not at all happy about the disappearance of a certain dagger. A NEW LEGEND AWAITS BEYOND THE HORIZON.",
  "Jasper sempre soube que tinha nascido para o mar. Na cidade onde cresceu, era \"o garoto das cartas\": passava as noites na ponta do píer, com mapas velhos no colo e a bússola ao lado, decorando rotas que ninguém mais tinha coragem de navegar. \"Um dia essas cartas vão ter o meu nome\", dizia para a lua. A lua, como sempre, não respondia.": "Jasper always knew he was born for the sea. In the town where he grew up, he was \"the chart boy\": he spent his nights at the end of the pier, old maps on his lap and a compass at his side, memorizing routes nobody else dared to sail. \"One day these charts will bear my name,\" he told the moon. The moon, as always, didn't answer.",
  "Mas algo estava errado com o mar. Navios sumiam sem deixar rastro. Bússolas giravam como se estivessem com medo. Em noites sem vento, ondas enormes se erguiam do nada e desapareciam do mesmo jeito. Os velhos marinheiros diziam que o oceano estava inquieto. Os mais velhos não diziam nada.": "But something was wrong with the sea. Ships vanished without a trace. Compasses spun as if they were afraid. On windless nights, huge waves rose out of nowhere and disappeared just the same. The old sailors said the ocean was restless. The oldest ones said nothing at all.",
  "Foi assim que Jasper chegou a Porto Sereno, o último porto antes das Ilhas Amaldiçoadas, onde ninguém o conhecia. Na taverna só se falava das dez ilhas: uma sereia que afundava navios cantando, um capitão que navegava depois de morto e algo enorme se mexendo lá no fundo. \"Alguém precisa ir até lá\", disse Jasper. \"Alguém vai\", riu um velho. \"Alguém que não volta.\"": "That's how Jasper came to Serene Harbor, the last port before the Cursed Isles, where nobody knew him. At the tavern, all the talk was of the ten islands: a mermaid who sank ships with her singing, a captain who sailed on after death, and something huge stirring down in the deep. \"Someone has to go out there,\" said Jasper. \"Someone will,\" laughed an old man. \"Someone who won't come back.\"",
  "Na manhã seguinte, Jasper pregou um aviso no cais: \"Procura-se tripulação para as Ilhas Amaldiçoadas.\" Ao anoitecer, o papel continuava lá, sozinho, batendo ao vento. \"Melhor assim\", disse Jasper ao navio. \"Sobra mais rum para nós dois.\" O navio, educadamente, não comentou.": "The next morning, Jasper nailed a notice to the dock: \"Crew wanted for the Cursed Isles.\" By nightfall the paper was still there, alone, flapping in the wind. \"Better this way,\" Jasper told the ship. \"More rum for the two of us.\" The ship, politely, made no comment.",
  "Naquela noite, a névoa subiu do mar e trouxe um estranho. Casaco gasto, chapéu baixo, o rosto perdido na sombra. Sem dizer quem era, ele estendeu uma carta náutica antiga, com dez ilhas marcadas em tinta vermelha e, ao lado de cada uma, uma anotação curta, numa letra apressada e torta.": "That night, the fog rose from the sea and brought a stranger. Worn coat, low hat, his face lost in shadow. Without saying who he was, he held out an old sea chart with ten islands marked in red ink and, beside each one, a short note in a hurried, crooked hand.",
  "\"Você vai precisar disto, Jasper. Comece pela Ilha dos Corais. E não responda quando ela cantar. Pode me chamar de Navegador.\" Quando Jasper ergueu os olhos da carta, só restavam a névoa e um rastro de pegadas molhadas. Só então ele percebeu: nunca tinha dito seu nome a ninguém naquele porto.": "\"You'll need this, Jasper. Start with Coral Island. And don't answer when she sings. You can call me the Navigator.\" When Jasper looked up from the chart, only the fog and a trail of wet footprints remained. Only then did he realize: he had never told anyone at that port his name.",
  "Ao amanhecer, Jasper içou as velas sozinho. Do cais, os pescadores balançavam a cabeça. Ele respondeu tirando o chapéu num gesto exagerado e gritou o seu velho lema: \"Grandes tesouros exigem grandes sacrifícios!\" Jasper nunca foi muito bom em ouvir conselhos sensatos. A aventura estava só começando.": "At dawn, Jasper hoisted the sails alone. From the dock, the fishermen shook their heads. He answered with an exaggerated sweep of his hat and shouted his old motto: \"Great treasures demand great sacrifices!\" Jasper was never very good at listening to sensible advice. The adventure was only beginning.",
  "Mesmo derrotada, a Bruxa Vodu ria no meio de seus bonecos, apontando o dedo comprido para Jasper. \"Você acha que fui eu quem amaldiçoou estes mares, pirata? Eu só escuto o que o oceano sussurra. E, ultimamente, ele não para de falar.\"": "Even in defeat, the Voodoo Witch laughed among her dolls, pointing a long finger at Jasper. \"You think I'm the one who cursed these seas, pirate? I only listen to what the ocean whispers. And lately, it won't stop talking.\"",
  "Ela jogou ossos e conchas no caldeirão. Da fumaça verde surgiu uma visão: templos de mármore no fundo do mar, colunas cobertas de algas e olhos antigos se abrindo na escuridão. Olhos que já dormiam antes de existir o primeiro navio.": "She tossed bones and shells into the cauldron. From the green smoke rose a vision: marble temples at the bottom of the sea, columns covered in seaweed, and ancient eyes opening in the dark. Eyes that were already asleep before the first ship ever sailed.",
  "Depois pegou o boneco de Jasper e correu o dedo pelas linhas costuradas nele. \"Engraçado. Seu fio tem um nó onde não devia ter nó nenhum.\" Sorriu. \"E tem um fio vermelho chegando. Teimoso como você.\" \"Eu não tenho fio nenhum\", disse Jasper. \"Todos dizem isso\", riu a Bruxa. \"Até alguém puxar.\"": "Then she picked up Jasper's doll and ran her finger along its stitches. \"Funny. Your thread has a knot where there shouldn't be any knot at all.\" She smiled. \"And there's a red thread coming. Stubborn, like you.\" \"I don't have any thread,\" said Jasper. \"Everyone says that,\" laughed the Witch. \"Until someone pulls.\"",
  "\"As criaturas destas ilhas não são a maldição, pirata. São como bichos antes da tempestade: sentem o que vem. Desça ao abismo. O Kraken guarda a última peça do disco... e algumas respostas que você não vai gostar de ouvir.\"": "\"The creatures of these islands aren't the curse, pirate. They're like animals before a storm: they feel what's coming. Go down into the abyss. The Kraken guards the last piece of the disc... and a few answers you won't like to hear.\"",
  "O Kraken afundou de volta para as profundezas, e um silêncio enorme tomou conta do oceano. As nuvens se abriram. Pela primeira vez em muito tempo, o mar das Ilhas Amaldiçoadas ficou calmo.": "The Kraken sank back into the depths, and a vast silence fell over the ocean. The clouds parted. For the first time in a long while, the sea of the Cursed Isles was calm.",
  "Jasper encaixou a última peça. Quando as dez partes se juntaram, as gravuras acenderam uma a uma: a mulher de serpentes, o labirinto, o olho, a hidra, o cão, o raio, o elmo, a lança, a concha e, no centro, o tridente. \"Muito bem\", disse ele ao disco. \"Agora faça sentido.\"": "Jasper fitted the last piece. When the ten parts came together, the engravings lit up one by one: the serpent-haired woman, the labyrinth, the eye, the hydra, the hound, the lightning bolt, the helmet, the spear, the shell and, in the center, the trident. \"All right,\" he told the disc. \"Now make sense.\"",
  "E o disco fez. Projetou no ar um mapa diferente de qualquer outro: ilhas com templos de mármore, uma montanha sagrada coroada de raios, um oceano inteiro de águas luminosas. No centro, uma inscrição: \"O Mapa dos Deuses\".": "And the disc did. It projected into the air a map unlike any other: islands with marble temples, a sacred mountain crowned with lightning, a whole ocean of glowing waters. In the center, an inscription: \"The Map of the Gods\".",
  "Naquela noite, Jasper ficou muito tempo no convés vendo o mapa brilhar. Era a maior descoberta da sua vida, e não havia ninguém para mostrar. \"Você viu isso, velha?\", perguntou ao navio. O navio rangeu baixinho. Jasper decidiu que aquilo era um sim.": "That night, Jasper stayed on deck for a long time, watching the map glow. It was the greatest discovery of his life, and there was no one to show it to. \"Did you see that, old girl?\" he asked the ship. The ship creaked softly. Jasper decided that was a yes.",
  "No alto de um rochedo, uma figura de chapéu observava o pequeno navio partir. O Navegador ficou ali até as velas virarem um ponto no horizonte. \"Grandes tesouros exigem grandes sacrifícios\", murmurou, quase sorrindo. Ninguém ouviu.": "High on a cliff, a figure in a hat watched the little ship depart. The Navigator stayed there until the sails became a dot on the horizon. \"Great treasures demand great sacrifices,\" he murmured, almost smiling. No one heard.",
  "Além do horizonte, onde os mitos não são lendas, o Mapa dos Deuses chamava. Jasper ainda não sabia que outros navios tinham ouvido o mesmo chamado. Nem que, em algum lugar daquele mar, alguém procurava uma adaga com uma rosa entalhada no cabo.": "Beyond the horizon, where myths are not legends, the Map of the Gods was calling. Jasper didn't know yet that other ships had heard the same call. Nor that, somewhere on that sea, someone was looking for a dagger with a rose carved on its hilt.",
  "Ela canta melhor que você. Não responda.": "She sings better than you. Don't answer.",
  "Uma canção doce atravessa a névoa da Ilha dos Corais. Há séculos a sereia atrai navios para os recifes com a sua voz, e nenhum capitão que respondeu ao chamado voltou para contar como era o refrão.": "A sweet song drifts through the mist of Coral Island. For centuries the mermaid has lured ships onto the reefs with her voice, and no captain who answered her call ever came back to tell how the chorus went.",
  "Diário de bordo. Tapei os ouvidos com cera e venci a sereia. Passei a tarde sem ouvir a minha própria voz, o que foi um descanso para o navio. Entre os corais achei um pedaço de bronze com uma gravura estranha: uma mulher com serpentes no lugar dos cabelos.": "Ship's log. I plugged my ears with wax and beat the mermaid. I spent the afternoon unable to hear my own voice, which was a nice rest for the ship. Among the corals I found a piece of bronze with a strange engraving: a woman with snakes instead of hair.",
  "Ele não é mau. Só esqueceu que morreu. Lembre-o com respeito.": "He isn't evil. He just forgot he died. Remind him, respectfully.",
  "Dentro da gruta navega um navio que não deveria mais existir. O capitão continua ao leme, preso a uma noite de tempestade de cem anos atrás, e trata como amotinado qualquer um que suba a bordo.": "Inside the grotto sails a ship that should no longer exist. Its captain is still at the helm, trapped in a stormy night from a hundred years ago, and treats anyone who climbs aboard as a mutineer.",
  "Diário de bordo. O capitão finalmente descansou. Antes de sumir, tirou o chapéu para mim, e eu tirei o meu para ele. No diário dele, uma única frase em todas as páginas: \"O mar acordou.\" Entre as folhas, outro fragmento. Este mostra um labirinto. Eu não gosto de labirintos.": "Ship's log. The captain is finally at rest. Before he faded, he tipped his hat to me, and I tipped mine to him. In his logbook, a single sentence on every page: \"The sea has woken.\" Between the pages, another fragment. This one shows a labyrinth. I don't like labyrinths.",
  "Ela não se impressiona com força. Tente paciência. Eu sei, é difícil.": "Strength won't impress her. Try patience. I know, it's hard.",
  "A Tartaruga Anciã guarda o Rochedo Verde desde antes de existirem navios. Pouquíssimos mortais conseguiram impressioná-la. A maioria nem conseguiu que ela abrisse os olhos.": "The Ancient Turtle has guarded the Green Crag since before ships existed. Very few mortals have ever impressed her. Most couldn't even get her to open her eyes.",
  "Diário de bordo. A tartaruga aceitou a derrota sem pressa nenhuma. \"Faz mil anos que o mar não fica tão inquieto\", disse. Depois olhou para o meu convés vazio: \"Navegar sozinho é rápido, pequeno. Chegar sozinho é outra história.\" Respondi que eu chego muito bem, obrigado. O fragmento dela mostra um olho só, sobre uma bigorna.": "Ship's log. The turtle accepted defeat in no hurry at all. \"The sea hasn't been this restless in a thousand years,\" she said. Then she looked at my empty deck: \"Sailing alone is fast, little one. Arriving alone is another story.\" I told her I arrive just fine, thank you. Her fragment shows a single eye above an anvil.",
  "Ele é rápido. Seja mais. E não ponha a mão na água.": "He's fast. Be faster. And keep your hands out of the water.",
  "Barbatanas cortam a água em volta do Recife dos Dentes. O tubarão que domina estas águas não guarda segredo nem tesouro: ele só tem fome. Mas ultimamente anda nervoso, como se algo maior estivesse nadando por perto.": "Fins slice the water around the Reef of Teeth. The shark that rules these waters guards no secret and no treasure: he is simply hungry. But lately he's been nervous, as if something bigger were swimming nearby.",
  "Diário de bordo. O tubarão fugiu para o fundo, e juro que não foi só de mim: ele olhava para baixo, para alguma coisa ainda maior. Primeiro o fantasma, depois a tartaruga, agora isto. Quatro fragmentos, e o novo mostra uma serpente de muitas cabeças. Começo a desconfiar deste disco.": "Ship's log. The shark fled into the deep, and I swear it wasn't just from me: he kept looking down, at something even bigger. First the ghost, then the turtle, now this. Four fragments, and the new one shows a serpent with many heads. I'm starting to have doubts about this disc.",
  "Ele guarda o que não entende. Olhe além do ouro.": "He guards what he doesn't understand. Look past the gold.",
  "Uma praia coberta de moedas e pedras preciosas, guardada por um caranguejo do tamanho de uma casa. Na areia, pegadas de bota ainda frescas. Alguém chegou aqui antes de Jasper.": "A beach covered in coins and gemstones, guarded by a crab the size of a house. In the sand, boot prints still fresh. Someone got here before Jasper.",
  "Diário de bordo. No meio de tanto ouro, o maior tesouro do caranguejo era um pedaço de bronze com um cão de três cabeças. Achei também uma adaga cravada na areia, com uma rosa entalhada no cabo. Quem tentou antes de mim saiu com pressa. Fiquei com a adaga. Se o dono quiser de volta, que venha buscar.": "Ship's log. Amid all that gold, the crab's greatest treasure was a piece of bronze showing a three-headed dog. I also found a dagger stuck in the sand, with a rose carved on its hilt. Whoever tried before me left in a hurry. I kept the dagger. If its owner wants it back, they can come and get it.",
  "Ela não ataca por maldade. Está com medo. Você também estaria.": "She doesn't attack out of malice. She's scared. You would be too.",
  "As águas brilham como se o céu tivesse caído no oceano. Uma enguia gigante transformou a região numa armadilha de descargas, e cada relâmpago que sobe da água parece um grito.": "The waters glow as if the sky had fallen into the ocean. A giant eel has turned the area into a trap of electric shocks, and every flash that rises from the water seems like a scream.",
  "Diário de bordo. As faíscas se apagaram, e eu entendi: a enguia não estava caçando. Estava se escondendo de algo que vem das profundezas. Já são seis criaturas assustadas, e nenhuma quer me dizer de quê. O fragmento da toca dela mostra um raio. Que surpresa.": "Ship's log. The sparks died out, and I understood: the eel wasn't hunting. She was hiding from something coming up from the depths. That's six frightened creatures now, and none of them will tell me of what. The fragment in her den shows a lightning bolt. What a surprise.",
  "Não acompanhe o ritmo dele. Nem com o pé.": "Don't follow his rhythm. Not even with your foot.",
  "Nas profundezas existe um salão onde a música nunca termina. O Músico das Almas rege uma orquestra de fantasmas, e quem escuta tempo demais esquece o caminho de volta à superfície.": "In the depths lies a hall where the music never ends. The Soul Musician conducts an orchestra of ghosts, and whoever listens too long forgets the way back to the surface.",
  "Diário de bordo. Antes da última nota, o Músico parou e me encarou. \"Curioso. Sua alma ecoa duas vezes, como se já tivesse passado por este salão.\" Nunca estive aqui. Tenho certeza. Quase certeza. O fragmento dele mostra um elmo e uma porta que desce para debaixo da terra.": "Ship's log. Before the last note, the Musician stopped and stared at me. \"Curious. Your soul echoes twice, as if it had passed through this hall before.\" I've never been here. I'm sure of it. Almost sure. His fragment shows a helmet and a door leading down beneath the earth.",
  "Você odeia frio. Leve o casaco grosso. E não a machuque mais que o necessário.": "You hate the cold. Bring the thick coat. And don't hurt her more than you must.",
  "No Mar Gelado vive a Baleia Branca, uma lenda mais antiga que qualquer navio. Ela não ataca por maldade, mas não deixa ninguém atravessar as suas águas.": "In the Frozen Sea lives the White Whale, a legend older than any ship. She doesn't attack out of malice, but she lets no one cross her waters.",
  "Diário de bordo. A Baleia Branca mergulhou em paz e deixou um fragmento boiando entre o gelo: uma lança cruzada com um escudo. Na névoa, um bote passou ao longe. O Navegador ergueu a mão: \"A Bruxa está esperando por você, Jasper.\" Gritei perguntando como ele sempre me acha. Ele já tinha sumido. Claro.": "Ship's log. The White Whale dove in peace and left a fragment floating among the ice: a spear crossed with a shield. In the mist, a rowboat passed in the distance. The Navigator raised his hand: \"The Witch is waiting for you, Jasper.\" I shouted, asking how he always finds me. He was already gone. Of course.",
  "Ela vai dizer coisas sobre você. Algumas são verdade.": "She'll say things about you. Some of them are true.",
  "No Pântano das Velas vive a Bruxa Vodu, que conhece forças antigas e escuta o que o oceano sussurra. Dizem que ela já costurou um boneco com a cara de Jasper, e que os alfinetes estão separados.": "In Candle Swamp lives the Voodoo Witch, who knows ancient forces and listens to what the ocean whispers. They say she has already stitched a doll with Jasper's face, and the pins are ready.",
  "Diário de bordo. A Bruxa perdeu e riu como se tivesse ganhado. Entregou o fragmento escondido num boneco, uma concha aberta com uma pérola, e disse que queria me mostrar uma coisa. Eu devia recusar. Não vou recusar.": "Ship's log. The Witch lost and laughed as if she had won. She handed over the fragment hidden in a doll, an open shell with a pearl, and said she wanted to show me something. I should say no. I'm not going to say no.",
  "Ele foi o primeiro a acordar. Não deixe as conchas se fecharem.": "He was the first to wake. Don't let the shells close.",
  "Todas as pistas descem para o mesmo lugar. No Abismo Sem Fundo, onde só pérolas gigantes iluminam a escuridão, o Kraken guarda a última peça do disco. Daqui não existe volta fácil.": "Every clue leads down to the same place. In the Bottomless Abyss, where only giant pearls light the darkness, the Kraken guards the last piece of the disc. There is no easy way back from here.",
  "Diário de bordo. Venci o Kraken. Vou escrever de novo para acreditar: venci o Kraken. A última peça brilha na minha mão, com um tridente no centro.": "Ship's log. I beat the Kraken. I'll write it again so I believe it: I beat the Kraken. The last piece glows in my hand, with a trident at its center.",
  "Novos capítulos em breve...": "New chapters coming soon...",
  "Capítulo 1": "Chapter 1",
  "Desenhe o símbolo do barril": "Draw the barrel's symbol",
  "em qualquer lugar da tela": "anywhere on the screen",
  "Muito bem!": "Well done!",
  "Fim do Capítulo 1": "End of Chapter 1",
  "Ilha dos Corais": "Coral Island",
  "Gruta das Brumas": "Misty Grotto",
  "Rochedo Verde": "Green Crag",
  "Recife dos Dentes": "Reef of Teeth",
  "Praia do Tesouro": "Treasure Beach",
  "Águas Faiscantes": "Sparkling Waters",
  "Salão Afogado": "Drowned Hall",
  "Mar Gelado": "Frozen Sea",
  "Pântano das Velas": "Candle Swamp",
  "As Ilhas Amaldiçoadas": "The Cursed Isles",
  "O Aviso da Bruxa": "The Witch's Warning",
  "Fragmento do disco": "Disc fragment",
  "Abismo Sem Fundo": "Bottomless Abyss",
  "Fechou!": "Shut!"
 },
 es: {
  "Muito longe dali, uma vela vermelha com uma rosa bordada rasgava a névoa, rumo ao mesmo horizonte. A capitã daquele navio também tinha um mapa. E não estava nem um pouco feliz com o sumiço de certa adaga. UMA NOVA LENDA AGUARDA ALÉM DO HORIZONTE.": "Muy lejos de allí, una vela roja con una rosa bordada rasgaba la niebla, rumbo al mismo horizonte. La capitana de aquel barco también tenía un mapa. Y no estaba nada contenta con la desaparición de cierta daga. UNA NUEVA LEYENDA AGUARDA MÁS ALLÁ DEL HORIZONTE.",
  "Jasper sempre soube que tinha nascido para o mar. Na cidade onde cresceu, era \"o garoto das cartas\": passava as noites na ponta do píer, com mapas velhos no colo e a bússola ao lado, decorando rotas que ninguém mais tinha coragem de navegar. \"Um dia essas cartas vão ter o meu nome\", dizia para a lua. A lua, como sempre, não respondia.": "Jasper siempre supo que había nacido para el mar. En el pueblo donde creció lo llamaban \"el chico de las cartas\": pasaba las noches en la punta del muelle, con mapas viejos en el regazo y la brújula al lado, memorizando rutas que nadie más se atrevía a navegar. \"Algún día estas cartas llevarán mi nombre\", le decía a la luna. La luna, como siempre, no respondía.",
  "Mas algo estava errado com o mar. Navios sumiam sem deixar rastro. Bússolas giravam como se estivessem com medo. Em noites sem vento, ondas enormes se erguiam do nada e desapareciam do mesmo jeito. Os velhos marinheiros diziam que o oceano estava inquieto. Os mais velhos não diziam nada.": "Pero algo andaba mal con el mar. Los barcos desaparecían sin dejar rastro. Las brújulas giraban como si tuvieran miedo. En noches sin viento, olas enormes se alzaban de la nada y desaparecían igual. Los viejos marineros decían que el océano estaba inquieto. Los más viejos no decían nada.",
  "Foi assim que Jasper chegou a Porto Sereno, o último porto antes das Ilhas Amaldiçoadas, onde ninguém o conhecia. Na taverna só se falava das dez ilhas: uma sereia que afundava navios cantando, um capitão que navegava depois de morto e algo enorme se mexendo lá no fundo. \"Alguém precisa ir até lá\", disse Jasper. \"Alguém vai\", riu um velho. \"Alguém que não volta.\"": "Así fue como Jasper llegó a Puerto Sereno, el último puerto antes de las Islas Malditas, donde nadie lo conocía. En la taberna solo se hablaba de las diez islas: una sirena que hundía barcos cantando, un capitán que navegaba después de muerto y algo enorme moviéndose allá en el fondo. \"Alguien tiene que ir allí\", dijo Jasper. \"Alguien irá\", rió un viejo. \"Alguien que no vuelve.\"",
  "Na manhã seguinte, Jasper pregou um aviso no cais: \"Procura-se tripulação para as Ilhas Amaldiçoadas.\" Ao anoitecer, o papel continuava lá, sozinho, batendo ao vento. \"Melhor assim\", disse Jasper ao navio. \"Sobra mais rum para nós dois.\" O navio, educadamente, não comentou.": "A la mañana siguiente, Jasper clavó un aviso en el muelle: \"Se busca tripulación para las Islas Malditas.\" Al anochecer, el papel seguía allí, solo, agitándose al viento. \"Mejor así\", le dijo Jasper al barco. \"Más ron para nosotros dos.\" El barco, educadamente, no hizo comentarios.",
  "Naquela noite, a névoa subiu do mar e trouxe um estranho. Casaco gasto, chapéu baixo, o rosto perdido na sombra. Sem dizer quem era, ele estendeu uma carta náutica antiga, com dez ilhas marcadas em tinta vermelha e, ao lado de cada uma, uma anotação curta, numa letra apressada e torta.": "Esa noche, la niebla subió del mar y trajo a un extraño. Abrigo gastado, sombrero bajo, el rostro perdido en la sombra. Sin decir quién era, le tendió una vieja carta náutica, con diez islas marcadas en tinta roja y, junto a cada una, una nota breve con letra apresurada y torcida.",
  "\"Você vai precisar disto, Jasper. Comece pela Ilha dos Corais. E não responda quando ela cantar. Pode me chamar de Navegador.\" Quando Jasper ergueu os olhos da carta, só restavam a névoa e um rastro de pegadas molhadas. Só então ele percebeu: nunca tinha dito seu nome a ninguém naquele porto.": "\"Vas a necesitar esto, Jasper. Empieza por la Isla de los Corales. Y no respondas cuando ella cante. Puedes llamarme Navegante.\" Cuando Jasper levantó la vista de la carta, solo quedaban la niebla y un rastro de huellas mojadas. Solo entonces se dio cuenta: nunca le había dicho su nombre a nadie en ese puerto.",
  "Ao amanhecer, Jasper içou as velas sozinho. Do cais, os pescadores balançavam a cabeça. Ele respondeu tirando o chapéu num gesto exagerado e gritou o seu velho lema: \"Grandes tesouros exigem grandes sacrifícios!\" Jasper nunca foi muito bom em ouvir conselhos sensatos. A aventura estava só começando.": "Al amanecer, Jasper izó las velas solo. Desde el muelle, los pescadores negaban con la cabeza. Él respondió quitándose el sombrero con un gesto exagerado y gritó su viejo lema: \"¡Los grandes tesoros exigen grandes sacrificios!\" Jasper nunca fue muy bueno escuchando consejos sensatos. La aventura apenas comenzaba.",
  "Mesmo derrotada, a Bruxa Vodu ria no meio de seus bonecos, apontando o dedo comprido para Jasper. \"Você acha que fui eu quem amaldiçoou estes mares, pirata? Eu só escuto o que o oceano sussurra. E, ultimamente, ele não para de falar.\"": "Aun derrotada, la Bruja Vudú reía entre sus muñecos, señalando a Jasper con su dedo largo. \"¿Crees que fui yo quien maldijo estos mares, pirata? Yo solo escucho lo que el océano susurra. Y últimamente no para de hablar.\"",
  "Ela jogou ossos e conchas no caldeirão. Da fumaça verde surgiu uma visão: templos de mármore no fundo do mar, colunas cobertas de algas e olhos antigos se abrindo na escuridão. Olhos que já dormiam antes de existir o primeiro navio.": "Echó huesos y conchas en el caldero. Del humo verde surgió una visión: templos de mármol en el fondo del mar, columnas cubiertas de algas y ojos antiguos abriéndose en la oscuridad. Ojos que ya dormían antes de que existiera el primer barco.",
  "Depois pegou o boneco de Jasper e correu o dedo pelas linhas costuradas nele. \"Engraçado. Seu fio tem um nó onde não devia ter nó nenhum.\" Sorriu. \"E tem um fio vermelho chegando. Teimoso como você.\" \"Eu não tenho fio nenhum\", disse Jasper. \"Todos dizem isso\", riu a Bruxa. \"Até alguém puxar.\"": "Luego tomó el muñeco de Jasper y pasó el dedo por sus costuras. \"Qué curioso. Tu hilo tiene un nudo donde no debería haber ningún nudo.\" Sonrió. \"Y viene un hilo rojo. Terco como tú.\" \"Yo no tengo ningún hilo\", dijo Jasper. \"Todos dicen eso\", rió la Bruja. \"Hasta que alguien tira.\"",
  "\"As criaturas destas ilhas não são a maldição, pirata. São como bichos antes da tempestade: sentem o que vem. Desça ao abismo. O Kraken guarda a última peça do disco... e algumas respostas que você não vai gostar de ouvir.\"": "\"Las criaturas de estas islas no son la maldición, pirata. Son como animales antes de la tormenta: sienten lo que viene. Baja al abismo. El Kraken guarda la última pieza del disco... y algunas respuestas que no te gustará oír.\"",
  "O Kraken afundou de volta para as profundezas, e um silêncio enorme tomou conta do oceano. As nuvens se abriram. Pela primeira vez em muito tempo, o mar das Ilhas Amaldiçoadas ficou calmo.": "El Kraken se hundió de nuevo en las profundidades, y un silencio enorme se apoderó del océano. Las nubes se abrieron. Por primera vez en mucho tiempo, el mar de las Islas Malditas quedó en calma.",
  "Jasper encaixou a última peça. Quando as dez partes se juntaram, as gravuras acenderam uma a uma: a mulher de serpentes, o labirinto, o olho, a hidra, o cão, o raio, o elmo, a lança, a concha e, no centro, o tridente. \"Muito bem\", disse ele ao disco. \"Agora faça sentido.\"": "Jasper encajó la última pieza. Cuando las diez partes se unieron, los grabados se encendieron uno a uno: la mujer de serpientes, el laberinto, el ojo, la hidra, el perro, el rayo, el yelmo, la lanza, la concha y, en el centro, el tridente. \"Muy bien\", le dijo al disco. \"Ahora explícate.\"",
  "E o disco fez. Projetou no ar um mapa diferente de qualquer outro: ilhas com templos de mármore, uma montanha sagrada coroada de raios, um oceano inteiro de águas luminosas. No centro, uma inscrição: \"O Mapa dos Deuses\".": "Y el disco obedeció. Proyectó en el aire un mapa distinto a cualquier otro: islas con templos de mármol, una montaña sagrada coronada de rayos, un océano entero de aguas luminosas. En el centro, una inscripción: \"El Mapa de los Dioses\".",
  "Naquela noite, Jasper ficou muito tempo no convés vendo o mapa brilhar. Era a maior descoberta da sua vida, e não havia ninguém para mostrar. \"Você viu isso, velha?\", perguntou ao navio. O navio rangeu baixinho. Jasper decidiu que aquilo era um sim.": "Esa noche, Jasper se quedó mucho tiempo en cubierta viendo brillar el mapa. Era el mayor descubrimiento de su vida, y no había nadie a quien mostrárselo. \"¿Viste eso, vieja?\", le preguntó al barco. El barco crujió bajito. Jasper decidió que eso era un sí.",
  "No alto de um rochedo, uma figura de chapéu observava o pequeno navio partir. O Navegador ficou ali até as velas virarem um ponto no horizonte. \"Grandes tesouros exigem grandes sacrifícios\", murmurou, quase sorrindo. Ninguém ouviu.": "En lo alto de un peñasco, una figura con sombrero observaba partir al pequeño barco. El Navegante se quedó allí hasta que las velas fueron un punto en el horizonte. \"Los grandes tesoros exigen grandes sacrificios\", murmuró, casi sonriendo. Nadie lo oyó.",
  "Além do horizonte, onde os mitos não são lendas, o Mapa dos Deuses chamava. Jasper ainda não sabia que outros navios tinham ouvido o mesmo chamado. Nem que, em algum lugar daquele mar, alguém procurava uma adaga com uma rosa entalhada no cabo.": "Más allá del horizonte, donde los mitos no son leyendas, el Mapa de los Dioses llamaba. Jasper aún no sabía que otros barcos habían oído la misma llamada. Ni que, en algún lugar de aquel mar, alguien buscaba una daga con una rosa tallada en la empuñadura.",
  "Ela canta melhor que você. Não responda.": "Canta mejor que tú. No respondas.",
  "Uma canção doce atravessa a névoa da Ilha dos Corais. Há séculos a sereia atrai navios para os recifes com a sua voz, e nenhum capitão que respondeu ao chamado voltou para contar como era o refrão.": "Una canción dulce atraviesa la niebla de la Isla de los Corales. Desde hace siglos, la sirena atrae barcos hacia los arrecifes con su voz, y ningún capitán que respondió a su llamada volvió para contar cómo era el estribillo.",
  "Diário de bordo. Tapei os ouvidos com cera e venci a sereia. Passei a tarde sem ouvir a minha própria voz, o que foi um descanso para o navio. Entre os corais achei um pedaço de bronze com uma gravura estranha: uma mulher com serpentes no lugar dos cabelos.": "Diario de a bordo. Me tapé los oídos con cera y vencí a la sirena. Pasé la tarde sin oír mi propia voz, lo que fue un descanso para el barco. Entre los corales encontré un trozo de bronce con un grabado extraño: una mujer con serpientes en lugar de cabello.",
  "Ele não é mau. Só esqueceu que morreu. Lembre-o com respeito.": "No es malo. Solo olvidó que murió. Recuérdaselo con respeto.",
  "Dentro da gruta navega um navio que não deveria mais existir. O capitão continua ao leme, preso a uma noite de tempestade de cem anos atrás, e trata como amotinado qualquer um que suba a bordo.": "Dentro de la gruta navega un barco que ya no debería existir. El capitán sigue al timón, atrapado en una noche de tormenta de hace cien años, y trata como amotinado a cualquiera que suba a bordo.",
  "Diário de bordo. O capitão finalmente descansou. Antes de sumir, tirou o chapéu para mim, e eu tirei o meu para ele. No diário dele, uma única frase em todas as páginas: \"O mar acordou.\" Entre as folhas, outro fragmento. Este mostra um labirinto. Eu não gosto de labirintos.": "Diario de a bordo. El capitán por fin descansó. Antes de desaparecer, se quitó el sombrero ante mí, y yo me quité el mío ante él. En su diario, una sola frase en todas las páginas: \"El mar despertó.\" Entre las hojas, otro fragmento. Este muestra un laberinto. No me gustan los laberintos.",
  "Ela não se impressiona com força. Tente paciência. Eu sei, é difícil.": "La fuerza no la impresiona. Prueba con paciencia. Lo sé, es difícil.",
  "A Tartaruga Anciã guarda o Rochedo Verde desde antes de existirem navios. Pouquíssimos mortais conseguiram impressioná-la. A maioria nem conseguiu que ela abrisse os olhos.": "La Tortuga Anciana guarda el Peñasco Verde desde antes de que existieran los barcos. Poquísimos mortales lograron impresionarla. La mayoría ni siquiera consiguió que abriera los ojos.",
  "Diário de bordo. A tartaruga aceitou a derrota sem pressa nenhuma. \"Faz mil anos que o mar não fica tão inquieto\", disse. Depois olhou para o meu convés vazio: \"Navegar sozinho é rápido, pequeno. Chegar sozinho é outra história.\" Respondi que eu chego muito bem, obrigado. O fragmento dela mostra um olho só, sobre uma bigorna.": "Diario de a bordo. La tortuga aceptó la derrota sin ninguna prisa. \"Hace mil años que el mar no estaba tan inquieto\", dijo. Luego miró mi cubierta vacía: \"Navegar solo es rápido, pequeño. Llegar solo es otra historia.\" Le respondí que llego muy bien, gracias. Su fragmento muestra un solo ojo sobre un yunque.",
  "Ele é rápido. Seja mais. E não ponha a mão na água.": "Es rápido. Sé más rápido. Y no metas la mano en el agua.",
  "Barbatanas cortam a água em volta do Recife dos Dentes. O tubarão que domina estas águas não guarda segredo nem tesouro: ele só tem fome. Mas ultimamente anda nervoso, como se algo maior estivesse nadando por perto.": "Unas aletas cortan el agua alrededor del Arrecife de los Dientes. El tiburón que domina estas aguas no guarda secretos ni tesoros: solo tiene hambre. Pero últimamente anda nervioso, como si algo más grande nadara cerca.",
  "Diário de bordo. O tubarão fugiu para o fundo, e juro que não foi só de mim: ele olhava para baixo, para alguma coisa ainda maior. Primeiro o fantasma, depois a tartaruga, agora isto. Quatro fragmentos, e o novo mostra uma serpente de muitas cabeças. Começo a desconfiar deste disco.": "Diario de a bordo. El tiburón huyó al fondo, y juro que no fue solo de mí: miraba hacia abajo, hacia algo todavía más grande. Primero el fantasma, luego la tortuga, ahora esto. Cuatro fragmentos, y el nuevo muestra una serpiente de muchas cabezas. Empiezo a desconfiar de este disco.",
  "Ele guarda o que não entende. Olhe além do ouro.": "Guarda lo que no entiende. Mira más allá del oro.",
  "Uma praia coberta de moedas e pedras preciosas, guardada por um caranguejo do tamanho de uma casa. Na areia, pegadas de bota ainda frescas. Alguém chegou aqui antes de Jasper.": "Una playa cubierta de monedas y piedras preciosas, custodiada por un cangrejo del tamaño de una casa. En la arena, huellas de botas todavía frescas. Alguien llegó aquí antes que Jasper.",
  "Diário de bordo. No meio de tanto ouro, o maior tesouro do caranguejo era um pedaço de bronze com um cão de três cabeças. Achei também uma adaga cravada na areia, com uma rosa entalhada no cabo. Quem tentou antes de mim saiu com pressa. Fiquei com a adaga. Se o dono quiser de volta, que venha buscar.": "Diario de a bordo. Entre tanto oro, el mayor tesoro del cangrejo era un trozo de bronce con un perro de tres cabezas. También encontré una daga clavada en la arena, con una rosa tallada en la empuñadura. Quien lo intentó antes que yo se fue con prisa. Me quedé con la daga. Si su dueño la quiere de vuelta, que venga a buscarla.",
  "Ela não ataca por maldade. Está com medo. Você também estaria.": "No ataca por maldad. Tiene miedo. Tú también lo tendrías.",
  "As águas brilham como se o céu tivesse caído no oceano. Uma enguia gigante transformou a região numa armadilha de descargas, e cada relâmpago que sobe da água parece um grito.": "Las aguas brillan como si el cielo hubiera caído al océano. Una anguila gigante convirtió la región en una trampa de descargas, y cada relámpago que sube del agua parece un grito.",
  "Diário de bordo. As faíscas se apagaram, e eu entendi: a enguia não estava caçando. Estava se escondendo de algo que vem das profundezas. Já são seis criaturas assustadas, e nenhuma quer me dizer de quê. O fragmento da toca dela mostra um raio. Que surpresa.": "Diario de a bordo. Las chispas se apagaron y lo entendí: la anguila no estaba cazando. Se escondía de algo que viene de las profundidades. Ya son seis criaturas asustadas, y ninguna quiere decirme de qué. El fragmento de su cueva muestra un rayo. Qué sorpresa.",
  "Não acompanhe o ritmo dele. Nem com o pé.": "No sigas su ritmo. Ni siquiera con el pie.",
  "Nas profundezas existe um salão onde a música nunca termina. O Músico das Almas rege uma orquestra de fantasmas, e quem escuta tempo demais esquece o caminho de volta à superfície.": "En las profundidades existe un salón donde la música nunca termina. El Músico de las Almas dirige una orquesta de fantasmas, y quien escucha demasiado tiempo olvida el camino de vuelta a la superficie.",
  "Diário de bordo. Antes da última nota, o Músico parou e me encarou. \"Curioso. Sua alma ecoa duas vezes, como se já tivesse passado por este salão.\" Nunca estive aqui. Tenho certeza. Quase certeza. O fragmento dele mostra um elmo e uma porta que desce para debaixo da terra.": "Diario de a bordo. Antes de la última nota, el Músico se detuvo y me miró fijamente. \"Curioso. Tu alma resuena dos veces, como si ya hubiera pasado por este salón.\" Nunca he estado aquí. Estoy seguro. Casi seguro. Su fragmento muestra un yelmo y una puerta que baja bajo la tierra.",
  "Você odeia frio. Leve o casaco grosso. E não a machuque mais que o necessário.": "Odias el frío. Lleva el abrigo grueso. Y no la lastimes más de lo necesario.",
  "No Mar Gelado vive a Baleia Branca, uma lenda mais antiga que qualquer navio. Ela não ataca por maldade, mas não deixa ninguém atravessar as suas águas.": "En el Mar Helado vive la Ballena Blanca, una leyenda más antigua que cualquier barco. No ataca por maldad, pero no deja que nadie cruce sus aguas.",
  "Diário de bordo. A Baleia Branca mergulhou em paz e deixou um fragmento boiando entre o gelo: uma lança cruzada com um escudo. Na névoa, um bote passou ao longe. O Navegador ergueu a mão: \"A Bruxa está esperando por você, Jasper.\" Gritei perguntando como ele sempre me acha. Ele já tinha sumido. Claro.": "Diario de a bordo. La Ballena Blanca se sumergió en paz y dejó un fragmento flotando entre el hielo: una lanza cruzada con un escudo. En la niebla, un bote pasó a lo lejos. El Navegante levantó la mano: \"La Bruja te está esperando, Jasper.\" Le grité preguntando cómo me encuentra siempre. Ya había desaparecido. Claro.",
  "Ela vai dizer coisas sobre você. Algumas são verdade.": "Dirá cosas sobre ti. Algunas son verdad.",
  "No Pântano das Velas vive a Bruxa Vodu, que conhece forças antigas e escuta o que o oceano sussurra. Dizem que ela já costurou um boneco com a cara de Jasper, e que os alfinetes estão separados.": "En el Pantano de las Velas vive la Bruja Vudú, que conoce fuerzas antiguas y escucha lo que el océano susurra. Dicen que ya cosió un muñeco con la cara de Jasper, y que los alfileres están listos.",
  "Diário de bordo. A Bruxa perdeu e riu como se tivesse ganhado. Entregou o fragmento escondido num boneco, uma concha aberta com uma pérola, e disse que queria me mostrar uma coisa. Eu devia recusar. Não vou recusar.": "Diario de a bordo. La Bruja perdió y se rió como si hubiera ganado. Me entregó el fragmento escondido en un muñeco, una concha abierta con una perla, y dijo que quería mostrarme algo. Debería negarme. No voy a negarme.",
  "Ele foi o primeiro a acordar. Não deixe as conchas se fecharem.": "Fue el primero en despertar. No dejes que las conchas se cierren.",
  "Todas as pistas descem para o mesmo lugar. No Abismo Sem Fundo, onde só pérolas gigantes iluminam a escuridão, o Kraken guarda a última peça do disco. Daqui não existe volta fácil.": "Todas las pistas bajan al mismo lugar. En el Abismo Sin Fondo, donde solo perlas gigantes iluminan la oscuridad, el Kraken guarda la última pieza del disco. De aquí no hay vuelta fácil.",
  "Diário de bordo. Venci o Kraken. Vou escrever de novo para acreditar: venci o Kraken. A última peça brilha na minha mão, com um tridente no centro.": "Diario de a bordo. Vencí al Kraken. Lo escribo otra vez para creérmelo: vencí al Kraken. La última pieza brilla en mi mano, con un tridente en el centro.",
  "Novos capítulos em breve...": "Nuevos capítulos muy pronto...",
  "Capítulo 1": "Capítulo 1",
  "Desenhe o símbolo do barril": "Dibuja el símbolo del barril",
  "em qualquer lugar da tela": "en cualquier parte de la pantalla",
  "Muito bem!": "¡Muy bien!",
  "Fim do Capítulo 1": "Fin del Capítulo 1",
  "Ilha dos Corais": "Isla de los Corales",
  "Gruta das Brumas": "Gruta de las Brumas",
  "Rochedo Verde": "Peñasco Verde",
  "Recife dos Dentes": "Arrecife de los Dientes",
  "Praia do Tesouro": "Playa del Tesoro",
  "Águas Faiscantes": "Aguas Chispeantes",
  "Salão Afogado": "Salón Ahogado",
  "Mar Gelado": "Mar Helado",
  "Pântano das Velas": "Pantano de las Velas",
  "As Ilhas Amaldiçoadas": "Las Islas Malditas",
  "O Aviso da Bruxa": "La Advertencia de la Bruja",
  "Fragmento do disco": "Fragmento del disco",
  "Abismo Sem Fundo": "Abismo Sin Fondo",
  "Fechou!": "¡Se cerró!"
 },
 it: {
  "Muito longe dali, uma vela vermelha com uma rosa bordada rasgava a névoa, rumo ao mesmo horizonte. A capitã daquele navio também tinha um mapa. E não estava nem um pouco feliz com o sumiço de certa adaga. UMA NOVA LENDA AGUARDA ALÉM DO HORIZONTE.": "Molto lontano, una vela rossa con una rosa ricamata squarciava la nebbia, diretta verso lo stesso orizzonte. Anche la capitana di quella nave aveva una mappa. E non era per niente contenta della scomparsa di un certo pugnale. UNA NUOVA LEGGENDA ATTENDE OLTRE L'ORIZZONTE.",
  "Jasper sempre soube que tinha nascido para o mar. Na cidade onde cresceu, era \"o garoto das cartas\": passava as noites na ponta do píer, com mapas velhos no colo e a bússola ao lado, decorando rotas que ninguém mais tinha coragem de navegar. \"Um dia essas cartas vão ter o meu nome\", dizia para a lua. A lua, como sempre, não respondia.": "Jasper aveva sempre saputo di essere nato per il mare. Nel paese dove era cresciuto lo chiamavano \"il ragazzo delle carte\": passava le notti in fondo al molo, con vecchie mappe in grembo e la bussola accanto, imparando a memoria rotte che nessun altro osava navigare. \"Un giorno queste carte porteranno il mio nome\", diceva alla luna. La luna, come sempre, non rispondeva.",
  "Mas algo estava errado com o mar. Navios sumiam sem deixar rastro. Bússolas giravam como se estivessem com medo. Em noites sem vento, ondas enormes se erguiam do nada e desapareciam do mesmo jeito. Os velhos marinheiros diziam que o oceano estava inquieto. Os mais velhos não diziam nada.": "Ma qualcosa non andava nel mare. Le navi sparivano senza lasciare traccia. Le bussole giravano come se avessero paura. Nelle notti senza vento, onde enormi si alzavano dal nulla e sparivano allo stesso modo. I vecchi marinai dicevano che l'oceano era inquieto. I più vecchi non dicevano niente.",
  "Foi assim que Jasper chegou a Porto Sereno, o último porto antes das Ilhas Amaldiçoadas, onde ninguém o conhecia. Na taverna só se falava das dez ilhas: uma sereia que afundava navios cantando, um capitão que navegava depois de morto e algo enorme se mexendo lá no fundo. \"Alguém precisa ir até lá\", disse Jasper. \"Alguém vai\", riu um velho. \"Alguém que não volta.\"": "Fu così che Jasper arrivò a Porto Sereno, l'ultimo porto prima delle Isole Maledette, dove nessuno lo conosceva. Alla taverna si parlava solo delle dieci isole: una sirena che affondava le navi cantando, un capitano che navigava anche da morto e qualcosa di enorme che si muoveva laggiù, sul fondo. \"Qualcuno deve andarci\", disse Jasper. \"Qualcuno ci andrà\", rise un vecchio. \"Qualcuno che non torna.\"",
  "Na manhã seguinte, Jasper pregou um aviso no cais: \"Procura-se tripulação para as Ilhas Amaldiçoadas.\" Ao anoitecer, o papel continuava lá, sozinho, batendo ao vento. \"Melhor assim\", disse Jasper ao navio. \"Sobra mais rum para nós dois.\" O navio, educadamente, não comentou.": "La mattina dopo, Jasper inchiodò un avviso sul molo: \"Cercasi equipaggio per le Isole Maledette.\" Al tramonto il foglio era ancora lì, da solo, a sbattere nel vento. \"Meglio così\", disse Jasper alla nave. \"Più rum per noi due.\" La nave, educatamente, non commentò.",
  "Naquela noite, a névoa subiu do mar e trouxe um estranho. Casaco gasto, chapéu baixo, o rosto perdido na sombra. Sem dizer quem era, ele estendeu uma carta náutica antiga, com dez ilhas marcadas em tinta vermelha e, ao lado de cada uma, uma anotação curta, numa letra apressada e torta.": "Quella notte, la nebbia salì dal mare e portò uno sconosciuto. Cappotto logoro, cappello basso, il volto perso nell'ombra. Senza dire chi fosse, porse una vecchia carta nautica, con dieci isole segnate in inchiostro rosso e, accanto a ognuna, un breve appunto in una grafia frettolosa e storta.",
  "\"Você vai precisar disto, Jasper. Comece pela Ilha dos Corais. E não responda quando ela cantar. Pode me chamar de Navegador.\" Quando Jasper ergueu os olhos da carta, só restavam a névoa e um rastro de pegadas molhadas. Só então ele percebeu: nunca tinha dito seu nome a ninguém naquele porto.": "\"Ti servirà, Jasper. Comincia dall'Isola dei Coralli. E non rispondere quando lei canta. Puoi chiamarmi Navigatore.\" Quando Jasper alzò gli occhi dalla carta, restavano solo la nebbia e una scia di impronte bagnate. Solo allora se ne accorse: non aveva mai detto il suo nome a nessuno in quel porto.",
  "Ao amanhecer, Jasper içou as velas sozinho. Do cais, os pescadores balançavam a cabeça. Ele respondeu tirando o chapéu num gesto exagerado e gritou o seu velho lema: \"Grandes tesouros exigem grandes sacrifícios!\" Jasper nunca foi muito bom em ouvir conselhos sensatos. A aventura estava só começando.": "All'alba, Jasper issò le vele da solo. Dal molo, i pescatori scuotevano la testa. Lui rispose togliendosi il cappello con un gesto esagerato e gridò il suo vecchio motto: \"I grandi tesori esigono grandi sacrifici!\" Jasper non era mai stato bravo ad ascoltare i consigli sensati. L'avventura era appena cominciata.",
  "Mesmo derrotada, a Bruxa Vodu ria no meio de seus bonecos, apontando o dedo comprido para Jasper. \"Você acha que fui eu quem amaldiçoou estes mares, pirata? Eu só escuto o que o oceano sussurra. E, ultimamente, ele não para de falar.\"": "Anche sconfitta, la Strega Vudù rideva in mezzo alle sue bambole, puntando il dito lungo contro Jasper. \"Credi che sia stata io a maledire questi mari, pirata? Io ascolto soltanto ciò che l'oceano sussurra. E ultimamente non smette di parlare.\"",
  "Ela jogou ossos e conchas no caldeirão. Da fumaça verde surgiu uma visão: templos de mármore no fundo do mar, colunas cobertas de algas e olhos antigos se abrindo na escuridão. Olhos que já dormiam antes de existir o primeiro navio.": "Gettò ossa e conchiglie nel calderone. Dal fumo verde emerse una visione: templi di marmo sul fondo del mare, colonne coperte di alghe e occhi antichi che si aprivano nel buio. Occhi che dormivano già prima che esistesse la prima nave.",
  "Depois pegou o boneco de Jasper e correu o dedo pelas linhas costuradas nele. \"Engraçado. Seu fio tem um nó onde não devia ter nó nenhum.\" Sorriu. \"E tem um fio vermelho chegando. Teimoso como você.\" \"Eu não tenho fio nenhum\", disse Jasper. \"Todos dizem isso\", riu a Bruxa. \"Até alguém puxar.\"": "Poi prese la bambola di Jasper e fece scorrere il dito lungo le cuciture. \"Curioso. Il tuo filo ha un nodo dove non dovrebbe esserci nessun nodo.\" Sorrise. \"E sta arrivando un filo rosso. Testardo come te.\" \"Io non ho nessun filo\", disse Jasper. \"Lo dicono tutti\", rise la Strega. \"Finché qualcuno non tira.\"",
  "\"As criaturas destas ilhas não são a maldição, pirata. São como bichos antes da tempestade: sentem o que vem. Desça ao abismo. O Kraken guarda a última peça do disco... e algumas respostas que você não vai gostar de ouvir.\"": "\"Le creature di queste isole non sono la maledizione, pirata. Sono come animali prima della tempesta: sentono ciò che arriva. Scendi nell'abisso. Il Kraken custodisce l'ultimo pezzo del disco... e qualche risposta che non ti piacerà sentire.\"",
  "O Kraken afundou de volta para as profundezas, e um silêncio enorme tomou conta do oceano. As nuvens se abriram. Pela primeira vez em muito tempo, o mar das Ilhas Amaldiçoadas ficou calmo.": "Il Kraken sprofondò di nuovo negli abissi, e un silenzio enorme avvolse l'oceano. Le nuvole si aprirono. Per la prima volta da tanto tempo, il mare delle Isole Maledette era calmo.",
  "Jasper encaixou a última peça. Quando as dez partes se juntaram, as gravuras acenderam uma a uma: a mulher de serpentes, o labirinto, o olho, a hidra, o cão, o raio, o elmo, a lança, a concha e, no centro, o tridente. \"Muito bem\", disse ele ao disco. \"Agora faça sentido.\"": "Jasper incastrò l'ultimo pezzo. Quando le dieci parti si unirono, le incisioni si accesero una dopo l'altra: la donna dai capelli di serpenti, il labirinto, l'occhio, l'idra, il cane, il fulmine, l'elmo, la lancia, la conchiglia e, al centro, il tridente. \"Molto bene\", disse al disco. \"Ora spiegati.\"",
  "E o disco fez. Projetou no ar um mapa diferente de qualquer outro: ilhas com templos de mármore, uma montanha sagrada coroada de raios, um oceano inteiro de águas luminosas. No centro, uma inscrição: \"O Mapa dos Deuses\".": "E il disco obbedì. Proiettò nell'aria una mappa diversa da qualsiasi altra: isole con templi di marmo, una montagna sacra coronata di fulmini, un intero oceano di acque luminose. Al centro, un'iscrizione: \"La Mappa degli Dèi\".",
  "Naquela noite, Jasper ficou muito tempo no convés vendo o mapa brilhar. Era a maior descoberta da sua vida, e não havia ninguém para mostrar. \"Você viu isso, velha?\", perguntou ao navio. O navio rangeu baixinho. Jasper decidiu que aquilo era um sim.": "Quella notte, Jasper rimase a lungo sul ponte a guardare la mappa brillare. Era la scoperta più grande della sua vita, e non c'era nessuno a cui mostrarla. \"Hai visto, vecchia mia?\", chiese alla nave. La nave scricchiolò piano. Jasper decise che era un sì.",
  "No alto de um rochedo, uma figura de chapéu observava o pequeno navio partir. O Navegador ficou ali até as velas virarem um ponto no horizonte. \"Grandes tesouros exigem grandes sacrifícios\", murmurou, quase sorrindo. Ninguém ouviu.": "In cima a una scogliera, una figura col cappello guardava partire la piccola nave. Il Navigatore rimase lì finché le vele non divennero un puntino all'orizzonte. \"I grandi tesori esigono grandi sacrifici\", mormorò, quasi sorridendo. Nessuno lo sentì.",
  "Além do horizonte, onde os mitos não são lendas, o Mapa dos Deuses chamava. Jasper ainda não sabia que outros navios tinham ouvido o mesmo chamado. Nem que, em algum lugar daquele mar, alguém procurava uma adaga com uma rosa entalhada no cabo.": "Oltre l'orizzonte, dove i miti non sono leggende, la Mappa degli Dèi chiamava. Jasper non sapeva ancora che altre navi avevano sentito lo stesso richiamo. Né che, da qualche parte in quel mare, qualcuno cercava un pugnale con una rosa intagliata sull'elsa.",
  "Ela canta melhor que você. Não responda.": "Canta meglio di te. Non rispondere.",
  "Uma canção doce atravessa a névoa da Ilha dos Corais. Há séculos a sereia atrai navios para os recifes com a sua voz, e nenhum capitão que respondeu ao chamado voltou para contar como era o refrão.": "Una canzone dolce attraversa la nebbia dell'Isola dei Coralli. Da secoli la sirena attira le navi sugli scogli con la sua voce, e nessun capitano che ha risposto al richiamo è tornato a raccontare come faceva il ritornello.",
  "Diário de bordo. Tapei os ouvidos com cera e venci a sereia. Passei a tarde sem ouvir a minha própria voz, o que foi um descanso para o navio. Entre os corais achei um pedaço de bronze com uma gravura estranha: uma mulher com serpentes no lugar dos cabelos.": "Diario di bordo. Mi sono tappato le orecchie con la cera e ho battuto la sirena. Ho passato il pomeriggio senza sentire la mia voce, il che è stato un riposo per la nave. Tra i coralli ho trovato un pezzo di bronzo con un'incisione strana: una donna con serpenti al posto dei capelli.",
  "Ele não é mau. Só esqueceu que morreu. Lembre-o com respeito.": "Non è malvagio. Ha solo dimenticato di essere morto. Ricordaglielo con rispetto.",
  "Dentro da gruta navega um navio que não deveria mais existir. O capitão continua ao leme, preso a uma noite de tempestade de cem anos atrás, e trata como amotinado qualquer um que suba a bordo.": "Dentro la grotta naviga una nave che non dovrebbe più esistere. Il capitano è ancora al timone, prigioniero di una notte di tempesta di cent'anni fa, e tratta da ammutinato chiunque salga a bordo.",
  "Diário de bordo. O capitão finalmente descansou. Antes de sumir, tirou o chapéu para mim, e eu tirei o meu para ele. No diário dele, uma única frase em todas as páginas: \"O mar acordou.\" Entre as folhas, outro fragmento. Este mostra um labirinto. Eu não gosto de labirintos.": "Diario di bordo. Il capitano ha finalmente trovato pace. Prima di svanire si è tolto il cappello davanti a me, e io ho fatto lo stesso. Nel suo diario, una sola frase su ogni pagina: \"Il mare si è svegliato.\" Tra i fogli, un altro frammento. Questo mostra un labirinto. Non mi piacciono i labirinti.",
  "Ela não se impressiona com força. Tente paciência. Eu sei, é difícil.": "La forza non la impressiona. Prova con la pazienza. Lo so, è difficile.",
  "A Tartaruga Anciã guarda o Rochedo Verde desde antes de existirem navios. Pouquíssimos mortais conseguiram impressioná-la. A maioria nem conseguiu que ela abrisse os olhos.": "La Tartaruga Anziana custodisce la Rupe Verde da prima che esistessero le navi. Pochissimi mortali sono riusciti a impressionarla. La maggior parte non è riuscita nemmeno a farle aprire gli occhi.",
  "Diário de bordo. A tartaruga aceitou a derrota sem pressa nenhuma. \"Faz mil anos que o mar não fica tão inquieto\", disse. Depois olhou para o meu convés vazio: \"Navegar sozinho é rápido, pequeno. Chegar sozinho é outra história.\" Respondi que eu chego muito bem, obrigado. O fragmento dela mostra um olho só, sobre uma bigorna.": "Diario di bordo. La tartaruga ha accettato la sconfitta senza alcuna fretta. \"Sono mille anni che il mare non è così inquieto\", ha detto. Poi ha guardato il mio ponte vuoto: \"Navigare da soli è veloce, piccolo. Arrivare da soli è un'altra storia.\" Le ho risposto che arrivo benissimo, grazie. Il suo frammento mostra un occhio solo sopra un'incudine.",
  "Ele é rápido. Seja mais. E não ponha a mão na água.": "È veloce. Sii più veloce. E non mettere le mani in acqua.",
  "Barbatanas cortam a água em volta do Recife dos Dentes. O tubarão que domina estas águas não guarda segredo nem tesouro: ele só tem fome. Mas ultimamente anda nervoso, como se algo maior estivesse nadando por perto.": "Pinne tagliano l'acqua attorno alla Scogliera dei Denti. Lo squalo che domina queste acque non custodisce segreti né tesori: ha solo fame. Ma ultimamente è nervoso, come se qualcosa di più grande nuotasse lì vicino.",
  "Diário de bordo. O tubarão fugiu para o fundo, e juro que não foi só de mim: ele olhava para baixo, para alguma coisa ainda maior. Primeiro o fantasma, depois a tartaruga, agora isto. Quatro fragmentos, e o novo mostra uma serpente de muitas cabeças. Começo a desconfiar deste disco.": "Diario di bordo. Lo squalo è fuggito sul fondo, e giuro che non scappava solo da me: guardava in basso, verso qualcosa di ancora più grande. Prima il fantasma, poi la tartaruga, ora questo. Quattro frammenti, e il nuovo mostra un serpente con molte teste. Comincio a diffidare di questo disco.",
  "Ele guarda o que não entende. Olhe além do ouro.": "Custodisce ciò che non capisce. Guarda oltre l'oro.",
  "Uma praia coberta de moedas e pedras preciosas, guardada por um caranguejo do tamanho de uma casa. Na areia, pegadas de bota ainda frescas. Alguém chegou aqui antes de Jasper.": "Una spiaggia coperta di monete e pietre preziose, sorvegliata da un granchio grande come una casa. Nella sabbia, impronte di stivali ancora fresche. Qualcuno è arrivato qui prima di Jasper.",
  "Diário de bordo. No meio de tanto ouro, o maior tesouro do caranguejo era um pedaço de bronze com um cão de três cabeças. Achei também uma adaga cravada na areia, com uma rosa entalhada no cabo. Quem tentou antes de mim saiu com pressa. Fiquei com a adaga. Se o dono quiser de volta, que venha buscar.": "Diario di bordo. In mezzo a tutto quell'oro, il tesoro più grande del granchio era un pezzo di bronzo con un cane a tre teste. Ho trovato anche un pugnale piantato nella sabbia, con una rosa intagliata sull'elsa. Chi ci ha provato prima di me se n'è andato di corsa. Il pugnale l'ho tenuto io. Se il padrone lo rivuole, venga a prenderselo.",
  "Ela não ataca por maldade. Está com medo. Você também estaria.": "Non attacca per cattiveria. Ha paura. Ne avresti anche tu.",
  "As águas brilham como se o céu tivesse caído no oceano. Uma enguia gigante transformou a região numa armadilha de descargas, e cada relâmpago que sobe da água parece um grito.": "Le acque brillano come se il cielo fosse caduto nell'oceano. Un'anguilla gigante ha trasformato la zona in una trappola di scariche, e ogni lampo che sale dall'acqua sembra un grido.",
  "Diário de bordo. As faíscas se apagaram, e eu entendi: a enguia não estava caçando. Estava se escondendo de algo que vem das profundezas. Já são seis criaturas assustadas, e nenhuma quer me dizer de quê. O fragmento da toca dela mostra um raio. Que surpresa.": "Diario di bordo. Le scintille si sono spente e ho capito: l'anguilla non stava cacciando. Si nascondeva da qualcosa che arriva dagli abissi. Sono già sei creature spaventate, e nessuna vuole dirmi di cosa. Il frammento della sua tana mostra un fulmine. Che sorpresa.",
  "Não acompanhe o ritmo dele. Nem com o pé.": "Non seguire il suo ritmo. Nemmeno col piede.",
  "Nas profundezas existe um salão onde a música nunca termina. O Músico das Almas rege uma orquestra de fantasmas, e quem escuta tempo demais esquece o caminho de volta à superfície.": "Negli abissi c'è una sala dove la musica non finisce mai. Il Musicista delle Anime dirige un'orchestra di fantasmi, e chi ascolta troppo a lungo dimentica la strada per tornare in superficie.",
  "Diário de bordo. Antes da última nota, o Músico parou e me encarou. \"Curioso. Sua alma ecoa duas vezes, como se já tivesse passado por este salão.\" Nunca estive aqui. Tenho certeza. Quase certeza. O fragmento dele mostra um elmo e uma porta que desce para debaixo da terra.": "Diario di bordo. Prima dell'ultima nota, il Musicista si è fermato e mi ha fissato. \"Curioso. La tua anima riecheggia due volte, come se fosse già passata per questa sala.\" Non ci sono mai stato. Ne sono sicuro. Quasi sicuro. Il suo frammento mostra un elmo e una porta che scende sotto terra.",
  "Você odeia frio. Leve o casaco grosso. E não a machuque mais que o necessário.": "Odi il freddo. Porta il cappotto pesante. E non farle più male del necessario.",
  "No Mar Gelado vive a Baleia Branca, uma lenda mais antiga que qualquer navio. Ela não ataca por maldade, mas não deixa ninguém atravessar as suas águas.": "Nel Mare Gelato vive la Balena Bianca, una leggenda più antica di qualsiasi nave. Non attacca per cattiveria, ma non lascia attraversare a nessuno le sue acque.",
  "Diário de bordo. A Baleia Branca mergulhou em paz e deixou um fragmento boiando entre o gelo: uma lança cruzada com um escudo. Na névoa, um bote passou ao longe. O Navegador ergueu a mão: \"A Bruxa está esperando por você, Jasper.\" Gritei perguntando como ele sempre me acha. Ele já tinha sumido. Claro.": "Diario di bordo. La Balena Bianca si è immersa in pace e ha lasciato un frammento che galleggiava tra il ghiaccio: una lancia incrociata con uno scudo. Nella nebbia, una scialuppa è passata in lontananza. Il Navigatore ha alzato la mano: \"La Strega ti aspetta, Jasper.\" Gli ho gridato come fa a trovarmi sempre. Era già sparito. Ovvio.",
  "Ela vai dizer coisas sobre você. Algumas são verdade.": "Dirà cose su di te. Alcune sono vere.",
  "No Pântano das Velas vive a Bruxa Vodu, que conhece forças antigas e escuta o que o oceano sussurra. Dizem que ela já costurou um boneco com a cara de Jasper, e que os alfinetes estão separados.": "Nella Palude delle Candele vive la Strega Vudù, che conosce forze antiche e ascolta ciò che l'oceano sussurra. Dicono che abbia già cucito una bambola con la faccia di Jasper, e che gli spilli siano pronti.",
  "Diário de bordo. A Bruxa perdeu e riu como se tivesse ganhado. Entregou o fragmento escondido num boneco, uma concha aberta com uma pérola, e disse que queria me mostrar uma coisa. Eu devia recusar. Não vou recusar.": "Diario di bordo. La Strega ha perso e ha riso come se avesse vinto. Mi ha dato il frammento nascosto in una bambola, una conchiglia aperta con una perla, e ha detto che voleva mostrarmi una cosa. Dovrei rifiutare. Non rifiuterò.",
  "Ele foi o primeiro a acordar. Não deixe as conchas se fecharem.": "È stato il primo a svegliarsi. Non lasciare che le conchiglie si chiudano.",
  "Todas as pistas descem para o mesmo lugar. No Abismo Sem Fundo, onde só pérolas gigantes iluminam a escuridão, o Kraken guarda a última peça do disco. Daqui não existe volta fácil.": "Tutti gli indizi scendono nello stesso posto. Nell'Abisso Senza Fondo, dove solo perle giganti illuminano il buio, il Kraken custodisce l'ultimo pezzo del disco. Da qui non c'è un ritorno facile.",
  "Diário de bordo. Venci o Kraken. Vou escrever de novo para acreditar: venci o Kraken. A última peça brilha na minha mão, com um tridente no centro.": "Diario di bordo. Ho battuto il Kraken. Lo riscrivo per crederci: ho battuto il Kraken. L'ultimo pezzo brilla nella mia mano, con un tridente al centro.",
  "Novos capítulos em breve...": "Nuovi capitoli in arrivo...",
  "Capítulo 1": "Capitolo 1",
  "Desenhe o símbolo do barril": "Disegna il simbolo del barile",
  "em qualquer lugar da tela": "in qualsiasi punto dello schermo",
  "Muito bem!": "Ben fatto!",
  "Fim do Capítulo 1": "Fine del Capitolo 1",
  "Ilha dos Corais": "Isola dei Coralli",
  "Gruta das Brumas": "Grotta delle Nebbie",
  "Rochedo Verde": "Rupe Verde",
  "Recife dos Dentes": "Scogliera dei Denti",
  "Praia do Tesouro": "Spiaggia del Tesoro",
  "Águas Faiscantes": "Acque Scintillanti",
  "Salão Afogado": "Salone Sommerso",
  "Mar Gelado": "Mare Gelato",
  "Pântano das Velas": "Palude delle Candele",
  "As Ilhas Amaldiçoadas": "Le Isole Maledette",
  "O Aviso da Bruxa": "L'Avvertimento della Strega",
  "Fragmento do disco": "Frammento del disco",
  "Abismo Sem Fundo": "Abisso Senza Fondo",
  "Fechou!": "Chiusa!"
 },
 fr: {
  "Muito longe dali, uma vela vermelha com uma rosa bordada rasgava a névoa, rumo ao mesmo horizonte. A capitã daquele navio também tinha um mapa. E não estava nem um pouco feliz com o sumiço de certa adaga. UMA NOVA LENDA AGUARDA ALÉM DO HORIZONTE.": "Bien loin de là, une voile rouge brodée d'une rose déchirait la brume, cap sur le même horizon. La capitaine de ce navire avait elle aussi une carte. Et elle n'était pas du tout contente de la disparition d'une certaine dague. UNE NOUVELLE LÉGENDE ATTEND AU-DELÀ DE L'HORIZON.",
  "Jasper sempre soube que tinha nascido para o mar. Na cidade onde cresceu, era \"o garoto das cartas\": passava as noites na ponta do píer, com mapas velhos no colo e a bússola ao lado, decorando rotas que ninguém mais tinha coragem de navegar. \"Um dia essas cartas vão ter o meu nome\", dizia para a lua. A lua, como sempre, não respondia.": "Jasper avait toujours su qu'il était né pour la mer. Dans la ville où il avait grandi, on l'appelait « le garçon des cartes » : il passait ses nuits au bout de la jetée, de vieilles cartes sur les genoux et la boussole à côté, à apprendre par cœur des routes que plus personne n'osait naviguer. « Un jour, ces cartes porteront mon nom », disait-il à la lune. La lune, comme toujours, ne répondait pas.",
  "Mas algo estava errado com o mar. Navios sumiam sem deixar rastro. Bússolas giravam como se estivessem com medo. Em noites sem vento, ondas enormes se erguiam do nada e desapareciam do mesmo jeito. Os velhos marinheiros diziam que o oceano estava inquieto. Os mais velhos não diziam nada.": "Mais quelque chose n'allait pas avec la mer. Des navires disparaissaient sans laisser de trace. Les boussoles tournaient comme si elles avaient peur. Les nuits sans vent, des vagues énormes surgissaient de nulle part et disparaissaient de la même façon. Les vieux marins disaient que l'océan était agité. Les plus vieux ne disaient rien.",
  "Foi assim que Jasper chegou a Porto Sereno, o último porto antes das Ilhas Amaldiçoadas, onde ninguém o conhecia. Na taverna só se falava das dez ilhas: uma sereia que afundava navios cantando, um capitão que navegava depois de morto e algo enorme se mexendo lá no fundo. \"Alguém precisa ir até lá\", disse Jasper. \"Alguém vai\", riu um velho. \"Alguém que não volta.\"": "C'est ainsi que Jasper arriva à Port-Serein, le dernier port avant les Îles Maudites, où personne ne le connaissait. À la taverne, on ne parlait que des dix îles : une sirène qui coulait les navires en chantant, un capitaine qui naviguait après sa mort et quelque chose d'énorme qui remuait tout au fond. « Quelqu'un doit aller là-bas », dit Jasper. « Quelqu'un ira », ricana un vieux. « Quelqu'un qui ne revient pas. »",
  "Na manhã seguinte, Jasper pregou um aviso no cais: \"Procura-se tripulação para as Ilhas Amaldiçoadas.\" Ao anoitecer, o papel continuava lá, sozinho, batendo ao vento. \"Melhor assim\", disse Jasper ao navio. \"Sobra mais rum para nós dois.\" O navio, educadamente, não comentou.": "Le lendemain matin, Jasper cloua une affiche sur le quai : « Cherche équipage pour les Îles Maudites. » À la tombée de la nuit, le papier était toujours là, tout seul, battant au vent. « Tant mieux », dit Jasper au navire. « Plus de rhum pour nous deux. » Le navire, poliment, s'abstint de tout commentaire.",
  "Naquela noite, a névoa subiu do mar e trouxe um estranho. Casaco gasto, chapéu baixo, o rosto perdido na sombra. Sem dizer quem era, ele estendeu uma carta náutica antiga, com dez ilhas marcadas em tinta vermelha e, ao lado de cada uma, uma anotação curta, numa letra apressada e torta.": "Cette nuit-là, la brume monta de la mer et amena un inconnu. Manteau usé, chapeau bas, le visage perdu dans l'ombre. Sans dire qui il était, il tendit une vieille carte marine, avec dix îles marquées à l'encre rouge et, à côté de chacune, une courte note d'une écriture pressée et penchée.",
  "\"Você vai precisar disto, Jasper. Comece pela Ilha dos Corais. E não responda quando ela cantar. Pode me chamar de Navegador.\" Quando Jasper ergueu os olhos da carta, só restavam a névoa e um rastro de pegadas molhadas. Só então ele percebeu: nunca tinha dito seu nome a ninguém naquele porto.": "« Tu vas en avoir besoin, Jasper. Commence par l'Île des Coraux. Et ne réponds pas quand elle chante. Tu peux m'appeler le Navigateur. » Quand Jasper leva les yeux de la carte, il ne restait que la brume et une traînée d'empreintes mouillées. C'est seulement alors qu'il comprit : il n'avait jamais dit son nom à personne dans ce port.",
  "Ao amanhecer, Jasper içou as velas sozinho. Do cais, os pescadores balançavam a cabeça. Ele respondeu tirando o chapéu num gesto exagerado e gritou o seu velho lema: \"Grandes tesouros exigem grandes sacrifícios!\" Jasper nunca foi muito bom em ouvir conselhos sensatos. A aventura estava só começando.": "À l'aube, Jasper hissa les voiles tout seul. Depuis le quai, les pêcheurs secouaient la tête. Il répondit en ôtant son chapeau d'un geste exagéré et cria sa vieille devise : « Les grands trésors exigent de grands sacrifices ! » Jasper n'a jamais été très doué pour écouter les conseils raisonnables. L'aventure ne faisait que commencer.",
  "Mesmo derrotada, a Bruxa Vodu ria no meio de seus bonecos, apontando o dedo comprido para Jasper. \"Você acha que fui eu quem amaldiçoou estes mares, pirata? Eu só escuto o que o oceano sussurra. E, ultimamente, ele não para de falar.\"": "Même vaincue, la Sorcière Vaudou riait au milieu de ses poupées, pointant son long doigt vers Jasper. « Tu crois que c'est moi qui ai maudit ces mers, pirate ? Je ne fais qu'écouter ce que l'océan murmure. Et ces temps-ci, il n'arrête pas de parler. »",
  "Ela jogou ossos e conchas no caldeirão. Da fumaça verde surgiu uma visão: templos de mármore no fundo do mar, colunas cobertas de algas e olhos antigos se abrindo na escuridão. Olhos que já dormiam antes de existir o primeiro navio.": "Elle jeta des os et des coquillages dans le chaudron. De la fumée verte surgit une vision : des temples de marbre au fond de la mer, des colonnes couvertes d'algues et des yeux anciens s'ouvrant dans les ténèbres. Des yeux qui dormaient déjà avant que n'existe le premier navire.",
  "Depois pegou o boneco de Jasper e correu o dedo pelas linhas costuradas nele. \"Engraçado. Seu fio tem um nó onde não devia ter nó nenhum.\" Sorriu. \"E tem um fio vermelho chegando. Teimoso como você.\" \"Eu não tenho fio nenhum\", disse Jasper. \"Todos dizem isso\", riu a Bruxa. \"Até alguém puxar.\"": "Puis elle prit la poupée de Jasper et fit glisser son doigt le long des coutures. « Curieux. Ton fil a un nœud là où il ne devrait y en avoir aucun. » Elle sourit. « Et il y a un fil rouge qui arrive. Têtu, comme toi. » « Je n'ai aucun fil », dit Jasper. « Ils disent tous ça », rit la Sorcière. « Jusqu'à ce que quelqu'un tire. »",
  "\"As criaturas destas ilhas não são a maldição, pirata. São como bichos antes da tempestade: sentem o que vem. Desça ao abismo. O Kraken guarda a última peça do disco... e algumas respostas que você não vai gostar de ouvir.\"": "« Les créatures de ces îles ne sont pas la malédiction, pirate. Elles sont comme les bêtes avant l'orage : elles sentent ce qui vient. Descends dans l'abîme. Le Kraken garde la dernière pièce du disque... et quelques réponses que tu n'aimeras pas entendre. »",
  "O Kraken afundou de volta para as profundezas, e um silêncio enorme tomou conta do oceano. As nuvens se abriram. Pela primeira vez em muito tempo, o mar das Ilhas Amaldiçoadas ficou calmo.": "Le Kraken retourna sombrer dans les profondeurs, et un immense silence s'empara de l'océan. Les nuages s'ouvrirent. Pour la première fois depuis longtemps, la mer des Îles Maudites était calme.",
  "Jasper encaixou a última peça. Quando as dez partes se juntaram, as gravuras acenderam uma a uma: a mulher de serpentes, o labirinto, o olho, a hidra, o cão, o raio, o elmo, a lança, a concha e, no centro, o tridente. \"Muito bem\", disse ele ao disco. \"Agora faça sentido.\"": "Jasper emboîta la dernière pièce. Quand les dix parties s'assemblèrent, les gravures s'allumèrent une à une : la femme aux serpents, le labyrinthe, l'œil, l'hydre, le chien, l'éclair, le casque, la lance, le coquillage et, au centre, le trident. « Très bien », dit-il au disque. « Maintenant, explique-toi. »",
  "E o disco fez. Projetou no ar um mapa diferente de qualquer outro: ilhas com templos de mármore, uma montanha sagrada coroada de raios, um oceano inteiro de águas luminosas. No centro, uma inscrição: \"O Mapa dos Deuses\".": "Et le disque obéit. Il projeta dans les airs une carte différente de toutes les autres : des îles aux temples de marbre, une montagne sacrée couronnée d'éclairs, tout un océan d'eaux lumineuses. Au centre, une inscription : « La Carte des Dieux ».",
  "Naquela noite, Jasper ficou muito tempo no convés vendo o mapa brilhar. Era a maior descoberta da sua vida, e não havia ninguém para mostrar. \"Você viu isso, velha?\", perguntou ao navio. O navio rangeu baixinho. Jasper decidiu que aquilo era um sim.": "Cette nuit-là, Jasper resta longtemps sur le pont à regarder la carte briller. C'était la plus grande découverte de sa vie, et il n'avait personne à qui la montrer. « Tu as vu ça, ma vieille ? » demanda-t-il au navire. Le navire grinça doucement. Jasper décida que c'était un oui.",
  "No alto de um rochedo, uma figura de chapéu observava o pequeno navio partir. O Navegador ficou ali até as velas virarem um ponto no horizonte. \"Grandes tesouros exigem grandes sacrifícios\", murmurou, quase sorrindo. Ninguém ouviu.": "Au sommet d'une falaise, une silhouette coiffée d'un chapeau regardait partir le petit navire. Le Navigateur resta là jusqu'à ce que les voiles ne soient plus qu'un point à l'horizon. « Les grands trésors exigent de grands sacrifices », murmura-t-il, presque souriant. Personne ne l'entendit.",
  "Além do horizonte, onde os mitos não são lendas, o Mapa dos Deuses chamava. Jasper ainda não sabia que outros navios tinham ouvido o mesmo chamado. Nem que, em algum lugar daquele mar, alguém procurava uma adaga com uma rosa entalhada no cabo.": "Au-delà de l'horizon, là où les mythes ne sont pas des légendes, la Carte des Dieux appelait. Jasper ne savait pas encore que d'autres navires avaient entendu le même appel. Ni que, quelque part sur cette mer, quelqu'un cherchait une dague avec une rose gravée sur la poignée.",
  "Ela canta melhor que você. Não responda.": "Elle chante mieux que toi. Ne réponds pas.",
  "Uma canção doce atravessa a névoa da Ilha dos Corais. Há séculos a sereia atrai navios para os recifes com a sua voz, e nenhum capitão que respondeu ao chamado voltou para contar como era o refrão.": "Une douce chanson traverse la brume de l'Île des Coraux. Depuis des siècles, la sirène attire les navires sur les récifs avec sa voix, et aucun capitaine qui a répondu à son appel n'est revenu raconter le refrain.",
  "Diário de bordo. Tapei os ouvidos com cera e venci a sereia. Passei a tarde sem ouvir a minha própria voz, o que foi um descanso para o navio. Entre os corais achei um pedaço de bronze com uma gravura estranha: uma mulher com serpentes no lugar dos cabelos.": "Journal de bord. Je me suis bouché les oreilles avec de la cire et j'ai vaincu la sirène. J'ai passé l'après-midi sans entendre ma propre voix, ce qui a reposé le navire. Parmi les coraux, j'ai trouvé un morceau de bronze avec une gravure étrange : une femme avec des serpents à la place des cheveux.",
  "Ele não é mau. Só esqueceu que morreu. Lembre-o com respeito.": "Il n'est pas méchant. Il a juste oublié qu'il était mort. Rappelle-le-lui avec respect.",
  "Dentro da gruta navega um navio que não deveria mais existir. O capitão continua ao leme, preso a uma noite de tempestade de cem anos atrás, e trata como amotinado qualquer um que suba a bordo.": "Dans la grotte navigue un navire qui ne devrait plus exister. Son capitaine est toujours à la barre, prisonnier d'une nuit de tempête d'il y a cent ans, et traite en mutin quiconque monte à bord.",
  "Diário de bordo. O capitão finalmente descansou. Antes de sumir, tirou o chapéu para mim, e eu tirei o meu para ele. No diário dele, uma única frase em todas as páginas: \"O mar acordou.\" Entre as folhas, outro fragmento. Este mostra um labirinto. Eu não gosto de labirintos.": "Journal de bord. Le capitaine repose enfin. Avant de disparaître, il m'a salué du chapeau, et je l'ai salué du mien. Dans son journal, une seule phrase à chaque page : « La mer s'est réveillée. » Entre les feuilles, un autre fragment. Celui-ci montre un labyrinthe. Je n'aime pas les labyrinthes.",
  "Ela não se impressiona com força. Tente paciência. Eu sei, é difícil.": "La force ne l'impressionne pas. Essaie la patience. Je sais, c'est dur.",
  "A Tartaruga Anciã guarda o Rochedo Verde desde antes de existirem navios. Pouquíssimos mortais conseguiram impressioná-la. A maioria nem conseguiu que ela abrisse os olhos.": "La Tortue Ancienne garde le Rocher Vert depuis avant l'existence des navires. Très peu de mortels ont réussi à l'impressionner. La plupart n'ont même pas réussi à lui faire ouvrir les yeux.",
  "Diário de bordo. A tartaruga aceitou a derrota sem pressa nenhuma. \"Faz mil anos que o mar não fica tão inquieto\", disse. Depois olhou para o meu convés vazio: \"Navegar sozinho é rápido, pequeno. Chegar sozinho é outra história.\" Respondi que eu chego muito bem, obrigado. O fragmento dela mostra um olho só, sobre uma bigorna.": "Journal de bord. La tortue a accepté la défaite sans la moindre hâte. « La mer n'a pas été aussi agitée depuis mille ans », a-t-elle dit. Puis elle a regardé mon pont vide : « Naviguer seul, c'est rapide, petit. Arriver seul, c'est une autre histoire. » Je lui ai répondu que j'arrive très bien, merci. Son fragment montre un œil unique au-dessus d'une enclume.",
  "Ele é rápido. Seja mais. E não ponha a mão na água.": "Il est rapide. Sois-le davantage. Et ne mets pas la main dans l'eau.",
  "Barbatanas cortam a água em volta do Recife dos Dentes. O tubarão que domina estas águas não guarda segredo nem tesouro: ele só tem fome. Mas ultimamente anda nervoso, como se algo maior estivesse nadando por perto.": "Des ailerons fendent l'eau autour du Récif des Dents. Le requin qui règne sur ces eaux ne garde ni secret ni trésor : il a juste faim. Mais ces derniers temps, il est nerveux, comme si quelque chose de plus grand nageait tout près.",
  "Diário de bordo. O tubarão fugiu para o fundo, e juro que não foi só de mim: ele olhava para baixo, para alguma coisa ainda maior. Primeiro o fantasma, depois a tartaruga, agora isto. Quatro fragmentos, e o novo mostra uma serpente de muitas cabeças. Começo a desconfiar deste disco.": "Journal de bord. Le requin a fui vers le fond, et je jure que ce n'était pas seulement à cause de moi : il regardait en bas, vers quelque chose d'encore plus grand. D'abord le fantôme, puis la tortue, maintenant ça. Quatre fragments, et le nouveau montre un serpent à plusieurs têtes. Je commence à me méfier de ce disque.",
  "Ele guarda o que não entende. Olhe além do ouro.": "Il garde ce qu'il ne comprend pas. Regarde au-delà de l'or.",
  "Uma praia coberta de moedas e pedras preciosas, guardada por um caranguejo do tamanho de uma casa. Na areia, pegadas de bota ainda frescas. Alguém chegou aqui antes de Jasper.": "Une plage couverte de pièces et de pierres précieuses, gardée par un crabe grand comme une maison. Dans le sable, des traces de bottes encore fraîches. Quelqu'un est arrivé ici avant Jasper.",
  "Diário de bordo. No meio de tanto ouro, o maior tesouro do caranguejo era um pedaço de bronze com um cão de três cabeças. Achei também uma adaga cravada na areia, com uma rosa entalhada no cabo. Quem tentou antes de mim saiu com pressa. Fiquei com a adaga. Se o dono quiser de volta, que venha buscar.": "Journal de bord. Au milieu de tout cet or, le plus grand trésor du crabe était un morceau de bronze montrant un chien à trois têtes. J'ai aussi trouvé une dague plantée dans le sable, avec une rose gravée sur la poignée. Celui qui a essayé avant moi est parti en vitesse. J'ai gardé la dague. Si son propriétaire la veut, qu'il vienne la chercher.",
  "Ela não ataca por maldade. Está com medo. Você também estaria.": "Elle n'attaque pas par méchanceté. Elle a peur. Toi aussi, tu aurais peur.",
  "As águas brilham como se o céu tivesse caído no oceano. Uma enguia gigante transformou a região numa armadilha de descargas, e cada relâmpago que sobe da água parece um grito.": "Les eaux brillent comme si le ciel était tombé dans l'océan. Une anguille géante a transformé la région en piège à décharges, et chaque éclair qui jaillit de l'eau ressemble à un cri.",
  "Diário de bordo. As faíscas se apagaram, e eu entendi: a enguia não estava caçando. Estava se escondendo de algo que vem das profundezas. Já são seis criaturas assustadas, e nenhuma quer me dizer de quê. O fragmento da toca dela mostra um raio. Que surpresa.": "Journal de bord. Les étincelles se sont éteintes, et j'ai compris : l'anguille ne chassait pas. Elle se cachait de quelque chose qui monte des profondeurs. Ça fait six créatures effrayées, et aucune ne veut me dire de quoi. Le fragment de son repaire montre un éclair. Quelle surprise.",
  "Não acompanhe o ritmo dele. Nem com o pé.": "Ne suis pas son rythme. Même pas du pied.",
  "Nas profundezas existe um salão onde a música nunca termina. O Músico das Almas rege uma orquestra de fantasmas, e quem escuta tempo demais esquece o caminho de volta à superfície.": "Dans les profondeurs se trouve une salle où la musique ne s'arrête jamais. Le Musicien des Âmes dirige un orchestre de fantômes, et quiconque écoute trop longtemps oublie le chemin de la surface.",
  "Diário de bordo. Antes da última nota, o Músico parou e me encarou. \"Curioso. Sua alma ecoa duas vezes, como se já tivesse passado por este salão.\" Nunca estive aqui. Tenho certeza. Quase certeza. O fragmento dele mostra um elmo e uma porta que desce para debaixo da terra.": "Journal de bord. Avant la dernière note, le Musicien s'est arrêté et m'a fixé. « Curieux. Ton âme résonne deux fois, comme si elle était déjà passée par cette salle. » Je ne suis jamais venu ici. J'en suis sûr. Presque sûr. Son fragment montre un casque et une porte qui descend sous la terre.",
  "Você odeia frio. Leve o casaco grosso. E não a machuque mais que o necessário.": "Tu détestes le froid. Prends le gros manteau. Et ne la blesse pas plus que nécessaire.",
  "No Mar Gelado vive a Baleia Branca, uma lenda mais antiga que qualquer navio. Ela não ataca por maldade, mas não deixa ninguém atravessar as suas águas.": "Dans la Mer Gelée vit la Baleine Blanche, une légende plus ancienne que n'importe quel navire. Elle n'attaque pas par méchanceté, mais ne laisse personne traverser ses eaux.",
  "Diário de bordo. A Baleia Branca mergulhou em paz e deixou um fragmento boiando entre o gelo: uma lança cruzada com um escudo. Na névoa, um bote passou ao longe. O Navegador ergueu a mão: \"A Bruxa está esperando por você, Jasper.\" Gritei perguntando como ele sempre me acha. Ele já tinha sumido. Claro.": "Journal de bord. La Baleine Blanche a plongé en paix et laissé un fragment flottant parmi la glace : une lance croisée avec un bouclier. Dans la brume, une chaloupe est passée au loin. Le Navigateur a levé la main : « La Sorcière t'attend, Jasper. » Je lui ai crié comment il fait pour toujours me trouver. Il avait déjà disparu. Évidemment.",
  "Ela vai dizer coisas sobre você. Algumas são verdade.": "Elle dira des choses sur toi. Certaines sont vraies.",
  "No Pântano das Velas vive a Bruxa Vodu, que conhece forças antigas e escuta o que o oceano sussurra. Dizem que ela já costurou um boneco com a cara de Jasper, e que os alfinetes estão separados.": "Dans le Marais des Bougies vit la Sorcière Vaudou, qui connaît des forces anciennes et écoute ce que l'océan murmure. On dit qu'elle a déjà cousu une poupée à l'image de Jasper, et que les épingles sont prêtes.",
  "Diário de bordo. A Bruxa perdeu e riu como se tivesse ganhado. Entregou o fragmento escondido num boneco, uma concha aberta com uma pérola, e disse que queria me mostrar uma coisa. Eu devia recusar. Não vou recusar.": "Journal de bord. La Sorcière a perdu et a ri comme si elle avait gagné. Elle m'a remis le fragment caché dans une poupée, un coquillage ouvert avec une perle, et m'a dit qu'elle voulait me montrer quelque chose. Je devrais refuser. Je ne vais pas refuser.",
  "Ele foi o primeiro a acordar. Não deixe as conchas se fecharem.": "Il a été le premier à se réveiller. Ne laisse pas les coquillages se refermer.",
  "Todas as pistas descem para o mesmo lugar. No Abismo Sem Fundo, onde só pérolas gigantes iluminam a escuridão, o Kraken guarda a última peça do disco. Daqui não existe volta fácil.": "Tous les indices descendent au même endroit. Dans l'Abîme Sans Fond, où seules des perles géantes éclairent les ténèbres, le Kraken garde la dernière pièce du disque. D'ici, il n'y a pas de retour facile.",
  "Diário de bordo. Venci o Kraken. Vou escrever de novo para acreditar: venci o Kraken. A última peça brilha na minha mão, com um tridente no centro.": "Journal de bord. J'ai vaincu le Kraken. Je l'écris encore pour y croire : j'ai vaincu le Kraken. La dernière pièce brille dans ma main, avec un trident en son centre.",
  "Novos capítulos em breve...": "Nouveaux chapitres bientôt...",
  "Capítulo 1": "Chapitre 1",
  "Desenhe o símbolo do barril": "Dessine le symbole du tonneau",
  "em qualquer lugar da tela": "n'importe où sur l'écran",
  "Muito bem!": "Bravo !",
  "Fim do Capítulo 1": "Fin du Chapitre 1",
  "Ilha dos Corais": "Île des Coraux",
  "Gruta das Brumas": "Grotte des Brumes",
  "Rochedo Verde": "Rocher Vert",
  "Recife dos Dentes": "Récif des Dents",
  "Praia do Tesouro": "Plage du Trésor",
  "Águas Faiscantes": "Eaux Étincelantes",
  "Salão Afogado": "Salle Engloutie",
  "Mar Gelado": "Mer Gelée",
  "Pântano das Velas": "Marais des Bougies",
  "As Ilhas Amaldiçoadas": "Les Îles Maudites",
  "O Aviso da Bruxa": "L'Avertissement de la Sorcière",
  "Fragmento do disco": "Fragment du disque",
  "Abismo Sem Fundo": "Abîme Sans Fond",
  "Fechou!": "Fermée !"
 },
 ja: {
  "Muito longe dali, uma vela vermelha com uma rosa bordada rasgava a névoa, rumo ao mesmo horizonte. A capitã daquele navio também tinha um mapa. E não estava nem um pouco feliz com o sumiço de certa adaga. UMA NOVA LENDA AGUARDA ALÉM DO HORIZONTE.": "はるか遠く、バラの刺しゅうが入った赤い帆が、霧を切りさいて同じ水平線をめざしていた。その船の女船長もまた、地図を持っていた。そして、ある短剣が消えたことに、まったくもってごきげんななめだった。新たな伝説が、水平線の彼方で待っている。",
  "Jasper sempre soube que tinha nascido para o mar. Na cidade onde cresceu, era \"o garoto das cartas\": passava as noites na ponta do píer, com mapas velhos no colo e a bússola ao lado, decorando rotas que ninguém mais tinha coragem de navegar. \"Um dia essas cartas vão ter o meu nome\", dizia para a lua. A lua, como sempre, não respondia.": "ジャスパーは、自分が海のために生まれてきたと、ずっと知っていた。育った町では「海図の少年」と呼ばれ、夜になると桟橋の先で古い地図をひざに広げ、羅針盤をそばに置いて、もうだれも挑もうとしない航路を覚えていった。「いつかこの海図に、おれの名前がのるんだ」と月に話しかける。月はいつものように、何も答えなかった。",
  "Mas algo estava errado com o mar. Navios sumiam sem deixar rastro. Bússolas giravam como se estivessem com medo. Em noites sem vento, ondas enormes se erguiam do nada e desapareciam do mesmo jeito. Os velhos marinheiros diziam que o oceano estava inquieto. Os mais velhos não diziam nada.": "けれど、海のようすがおかしかった。船があとかたもなく消え、羅針盤はおびえたようにくるくる回った。風のない夜には、巨大な波がどこからともなく立ちあがり、同じように消えていった。年寄りの船乗りたちは「海が落ち着かないのさ」と言った。いちばんの年寄りたちは、何も言わなかった。",
  "Foi assim que Jasper chegou a Porto Sereno, o último porto antes das Ilhas Amaldiçoadas, onde ninguém o conhecia. Na taverna só se falava das dez ilhas: uma sereia que afundava navios cantando, um capitão que navegava depois de morto e algo enorme se mexendo lá no fundo. \"Alguém precisa ir até lá\", disse Jasper. \"Alguém vai\", riu um velho. \"Alguém que não volta.\"": "こうしてジャスパーは、呪われた島々の手前にある最後の港、セレーノ港にたどり着いた。ここでは、だれも彼を知らない。酒場の話題は十の島のことばかり。歌で船をしずめる人魚、死んでもなお航海する船長、そして海の底でうごめく巨大な何か。「だれかが行かなきゃ」とジャスパーが言うと、老人が笑った。「行くさ。帰ってこないだれかがな」",
  "Na manhã seguinte, Jasper pregou um aviso no cais: \"Procura-se tripulação para as Ilhas Amaldiçoadas.\" Ao anoitecer, o papel continuava lá, sozinho, batendo ao vento. \"Melhor assim\", disse Jasper ao navio. \"Sobra mais rum para nós dois.\" O navio, educadamente, não comentou.": "翌朝、ジャスパーは桟橋に貼り紙を打ちつけた。「呪われた島々へ行く船員、求む」。日が暮れても、紙はひとりぼっちで風にはためいたままだった。「このほうがいいさ」とジャスパーは船に言った。「ラム酒がふたり占めだ」。船は礼儀正しく、何も言わなかった。",
  "Naquela noite, a névoa subiu do mar e trouxe um estranho. Casaco gasto, chapéu baixo, o rosto perdido na sombra. Sem dizer quem era, ele estendeu uma carta náutica antiga, com dez ilhas marcadas em tinta vermelha e, ao lado de cada uma, uma anotação curta, numa letra apressada e torta.": "その夜、海から霧がのぼり、ひとりの見知らぬ男を運んできた。すり切れたコート、深くかぶった帽子、影に沈んだ顔。名乗りもせずに、男は古い海図をさし出した。十の島が赤いインクでしるされ、それぞれの横には、急いで書いたようなゆがんだ字で、短い書きこみがあった。",
  "\"Você vai precisar disto, Jasper. Comece pela Ilha dos Corais. E não responda quando ela cantar. Pode me chamar de Navegador.\" Quando Jasper ergueu os olhos da carta, só restavam a névoa e um rastro de pegadas molhadas. Só então ele percebeu: nunca tinha dito seu nome a ninguém naquele porto.": "「これが必要になる、ジャスパー。サンゴの島から始めろ。それと、彼女が歌っても返事をするな。わたしのことは〈航海者〉と呼べばいい」。ジャスパーが海図から顔を上げると、残っていたのは霧と、ぬれた足あとだけだった。そのとき初めて気づいた。この港で、だれにも名前を言っていなかったことに。",
  "Ao amanhecer, Jasper içou as velas sozinho. Do cais, os pescadores balançavam a cabeça. Ele respondeu tirando o chapéu num gesto exagerado e gritou o seu velho lema: \"Grandes tesouros exigem grandes sacrifícios!\" Jasper nunca foi muito bom em ouvir conselhos sensatos. A aventura estava só começando.": "夜明け、ジャスパーはひとりで帆をあげた。桟橋の漁師たちは首をふっている。ジャスパーは大げさに帽子をとってみせ、いつもの合言葉をさけんだ。「大きな宝には、大きな犠牲がつきものだ！」ジャスパーは昔から、まっとうな忠告を聞くのが苦手だった。冒険は、まだ始まったばかりだ。",
  "Mesmo derrotada, a Bruxa Vodu ria no meio de seus bonecos, apontando o dedo comprido para Jasper. \"Você acha que fui eu quem amaldiçoou estes mares, pirata? Eu só escuto o que o oceano sussurra. E, ultimamente, ele não para de falar.\"": "負けてもなお、ブードゥーの魔女は人形たちに囲まれて笑い、長い指でジャスパーをさした。「この海をのろったのがあたしだと思ってるのかい、海賊さん？あたしは海のささやきを聞いているだけさ。それに近ごろ、海はしゃべりっぱなしでね」",
  "Ela jogou ossos e conchas no caldeirão. Da fumaça verde surgiu uma visão: templos de mármore no fundo do mar, colunas cobertas de algas e olhos antigos se abrindo na escuridão. Olhos que já dormiam antes de existir o primeiro navio.": "魔女は骨と貝がらを大釜に投げこんだ。緑の煙の中にまぼろしが浮かぶ。海の底の大理石の神殿、海藻におおわれた柱、そして暗やみの中で開いていく古い目。最初の船が生まれるより前から、ずっと眠っていた目だ。",
  "Depois pegou o boneco de Jasper e correu o dedo pelas linhas costuradas nele. \"Engraçado. Seu fio tem um nó onde não devia ter nó nenhum.\" Sorriu. \"E tem um fio vermelho chegando. Teimoso como você.\" \"Eu não tenho fio nenhum\", disse Jasper. \"Todos dizem isso\", riu a Bruxa. \"Até alguém puxar.\"": "それから魔女はジャスパーの人形を手にとり、ぬい目を指でなぞった。「おかしいねえ。あんたの糸には、あるはずのない結び目がある」。魔女はにやりと笑う。「それに、赤い糸が近づいてるよ。あんたと同じくらい頑固なやつがね」。「糸なんかないよ」とジャスパー。「みんなそう言うのさ」と魔女は笑った。「だれかに引っぱられるまではね」",
  "\"As criaturas destas ilhas não são a maldição, pirata. São como bichos antes da tempestade: sentem o que vem. Desça ao abismo. O Kraken guarda a última peça do disco... e algumas respostas que você não vai gostar de ouvir.\"": "「この島々の生きものは、のろいじゃないよ、海賊さん。嵐の前のけものと同じさ。来るものを感じてるんだ。深淵へおりな。クラーケンが円盤の最後のかけらを守ってる…それと、あんたが聞きたくない答えもいくつかね」",
  "O Kraken afundou de volta para as profundezas, e um silêncio enorme tomou conta do oceano. As nuvens se abriram. Pela primeira vez em muito tempo, o mar das Ilhas Amaldiçoadas ficou calmo.": "クラーケンは深みへとしずんでいき、大きな静けさが海をつつんだ。雲が割れる。ひさしぶりに、呪われた島々の海はおだやかになった。",
  "Jasper encaixou a última peça. Quando as dez partes se juntaram, as gravuras acenderam uma a uma: a mulher de serpentes, o labirinto, o olho, a hidra, o cão, o raio, o elmo, a lança, a concha e, no centro, o tridente. \"Muito bem\", disse ele ao disco. \"Agora faça sentido.\"": "ジャスパーは最後のかけらをはめこんだ。十のかけらがひとつになると、彫りこまれた絵がひとつずつ光りだした。蛇の髪の女、迷宮、ひとつ目、多頭の大蛇、犬、いなずま、かぶと、槍、貝がら、そして中央には三叉の矛。「よし」とジャスパーは円盤に言った。「さあ、わけを話してくれ」",
  "E o disco fez. Projetou no ar um mapa diferente de qualquer outro: ilhas com templos de mármore, uma montanha sagrada coroada de raios, um oceano inteiro de águas luminosas. No centro, uma inscrição: \"O Mapa dos Deuses\".": "すると円盤は答えた。空中に、ほかのどれともちがう地図を映しだしたのだ。大理石の神殿がたつ島々、いなずまの冠をいただく聖なる山、光る水をたたえた大海原。その中央には、こう刻まれていた。「神々の地図」",
  "Naquela noite, Jasper ficou muito tempo no convés vendo o mapa brilhar. Era a maior descoberta da sua vida, e não havia ninguém para mostrar. \"Você viu isso, velha?\", perguntou ao navio. O navio rangeu baixinho. Jasper decidiu que aquilo era um sim.": "その夜、ジャスパーは長いあいだ甲板にすわり、光る地図をながめていた。人生でいちばんの大発見なのに、見せる相手はだれもいない。「見たか、相棒？」と船にたずねる。船は小さくきしんだ。ジャスパーは、それを「うん」ということにした。",
  "No alto de um rochedo, uma figura de chapéu observava o pequeno navio partir. O Navegador ficou ali até as velas virarem um ponto no horizonte. \"Grandes tesouros exigem grandes sacrifícios\", murmurou, quase sorrindo. Ninguém ouviu.": "高い岩山の上で、帽子をかぶった人影が、小さな船の旅立ちを見守っていた。〈航海者〉は、帆が水平線の点になるまで、そこを動かなかった。「大きな宝には、大きな犠牲がつきものだ」。ほほえむように、そうつぶやく。聞いた者はいなかった。",
  "Além do horizonte, onde os mitos não são lendas, o Mapa dos Deuses chamava. Jasper ainda não sabia que outros navios tinham ouvido o mesmo chamado. Nem que, em algum lugar daquele mar, alguém procurava uma adaga com uma rosa entalhada no cabo.": "水平線のかなた、神話が伝説ではない場所で、神々の地図が呼んでいた。ジャスパーはまだ知らない。ほかの船も同じ呼び声を聞いていたことを。そして、あの海のどこかで、だれかが、柄にバラの彫られた短剣をさがしていることを。",
  "Ela canta melhor que você. Não responda.": "彼女はおまえより歌がうまい。返事はするな。",
  "Uma canção doce atravessa a névoa da Ilha dos Corais. Há séculos a sereia atrai navios para os recifes com a sua voz, e nenhum capitão que respondeu ao chamado voltou para contar como era o refrão.": "甘い歌声が、サンゴの島の霧をこえて聞こえてくる。何百年ものあいだ、人魚はその声で船を岩礁へさそいこんできた。呼びかけに答えた船長で、その歌のつづきを話しに帰ってきた者はいない。",
  "Diário de bordo. Tapei os ouvidos com cera e venci a sereia. Passei a tarde sem ouvir a minha própria voz, o que foi um descanso para o navio. Entre os corais achei um pedaço de bronze com uma gravura estranha: uma mulher com serpentes no lugar dos cabelos.": "航海日誌。耳をろうでふさいで、人魚に勝った。午後はずっと自分の声も聞こえなかったが、船にはいい休みになっただろう。サンゴのあいだで、ふしぎな絵の彫られた青銅のかけらを見つけた。髪のかわりに蛇がはえた女の絵だ。",
  "Ele não é mau. Só esqueceu que morreu. Lembre-o com respeito.": "やつは悪人じゃない。死んだことを忘れているだけだ。敬意をこめて思い出させてやれ。",
  "Dentro da gruta navega um navio que não deveria mais existir. O capitão continua ao leme, preso a uma noite de tempestade de cem anos atrás, e trata como amotinado qualquer um que suba a bordo.": "ほら穴の中を、もうこの世にないはずの船が進んでいる。船長はいまも舵をにぎったまま、百年前の嵐の夜にとらわれていて、乗りこんでくる者をみな反乱者とみなす。",
  "Diário de bordo. O capitão finalmente descansou. Antes de sumir, tirou o chapéu para mim, e eu tirei o meu para ele. No diário dele, uma única frase em todas as páginas: \"O mar acordou.\" Entre as folhas, outro fragmento. Este mostra um labirinto. Eu não gosto de labirintos.": "航海日誌。船長はやっと眠りについた。消える前に帽子をとってあいさつしてくれたので、おれも帽子をとって返した。船長の日誌には、どのページにも同じ一文。「海が目をさました」。ページのあいだに、またかけらがあった。今度は迷宮の絵。迷宮はきらいだ。",
  "Ela não se impressiona com força. Tente paciência. Eu sei, é difícil.": "力では感心しない。しんぼうしろ。わかってる、むずかしいよな。",
  "A Tartaruga Anciã guarda o Rochedo Verde desde antes de existirem navios. Pouquíssimos mortais conseguiram impressioná-la. A maioria nem conseguiu que ela abrisse os olhos.": "長老ガメは、船というものが生まれる前から、みどりの岩山を守ってきた。このカメを感心させた人間はほとんどいない。たいていは、目を開けさせることさえできなかった。",
  "Diário de bordo. A tartaruga aceitou a derrota sem pressa nenhuma. \"Faz mil anos que o mar não fica tão inquieto\", disse. Depois olhou para o meu convés vazio: \"Navegar sozinho é rápido, pequeno. Chegar sozinho é outra história.\" Respondi que eu chego muito bem, obrigado. O fragmento dela mostra um olho só, sobre uma bigorna.": "航海日誌。カメはまったくあわてずに負けをみとめた。「千年このかた、海がこんなにさわがしかったことはないよ」。それから、だれもいないおれの甲板を見て言った。「ひとりの船旅は速いものさ、ぼうや。でも、ひとりで着くのは話が別だよ」。おれはちゃんと着けますよ、どうも、と答えた。カメのかけらには、金床の上のひとつ目が彫られていた。",
  "Ele é rápido. Seja mais. E não ponha a mão na água.": "やつは速い。もっと速くなれ。それと、水に手を入れるな。",
  "Barbatanas cortam a água em volta do Recife dos Dentes. O tubarão que domina estas águas não guarda segredo nem tesouro: ele só tem fome. Mas ultimamente anda nervoso, como se algo maior estivesse nadando por perto.": "キバの岩礁のまわりで、背びれが水を切りさいている。この海を支配するサメは、秘密も宝も守ってはいない。ただ腹をすかせているだけだ。だが近ごろは、もっと大きな何かが近くを泳いでいるかのように、いらだっている。",
  "Diário de bordo. O tubarão fugiu para o fundo, e juro que não foi só de mim: ele olhava para baixo, para alguma coisa ainda maior. Primeiro o fantasma, depois a tartaruga, agora isto. Quatro fragmentos, e o novo mostra uma serpente de muitas cabeças. Começo a desconfiar deste disco.": "航海日誌。サメは深みへにげていったが、にげた相手はおれだけじゃないと思う。やつはずっと下を、もっと大きな何かを見ていた。まず幽霊、次にカメ、そして今度はこれだ。かけらは四つ。新しいのには、頭がたくさんある大蛇が彫られている。この円盤、どうもあやしい。",
  "Ele guarda o que não entende. Olhe além do ouro.": "やつは、わけもわからず守っている。黄金の向こうを見ろ。",
  "Uma praia coberta de moedas e pedras preciosas, guardada por um caranguejo do tamanho de uma casa. Na areia, pegadas de bota ainda frescas. Alguém chegou aqui antes de Jasper.": "金貨と宝石におおわれた浜辺を、家ほどもある大ガニが守っている。砂の上には、まだ新しいブーツの足あと。ジャスパーより先に、だれかがここへ来たのだ。",
  "Diário de bordo. No meio de tanto ouro, o maior tesouro do caranguejo era um pedaço de bronze com um cão de três cabeças. Achei também uma adaga cravada na areia, com uma rosa entalhada no cabo. Quem tentou antes de mim saiu com pressa. Fiquei com a adaga. Se o dono quiser de volta, que venha buscar.": "航海日誌。山ほどの黄金の中で、カニのいちばんの宝は、三つの頭をもつ犬が彫られた青銅のかけらだった。砂につきささった短剣も見つけた。柄にはバラが彫られている。先に挑んだやつは、あわてて逃げたらしい。短剣はおれがもらっておく。返してほしければ、とりに来ればいい。",
  "Ela não ataca por maldade. Está com medo. Você também estaria.": "悪意で襲うんじゃない。おびえているんだ。おまえだってそうなる。",
  "As águas brilham como se o céu tivesse caído no oceano. Uma enguia gigante transformou a região numa armadilha de descargas, e cada relâmpago que sobe da água parece um grito.": "まるで空が海に落ちてきたように、水がかがやいている。巨大なウナギがこのあたりを電撃のわなに変えてしまった。水からのぼるいなずまのひとつひとつが、悲鳴のようだ。",
  "Diário de bordo. As faíscas se apagaram, e eu entendi: a enguia não estava caçando. Estava se escondendo de algo que vem das profundezas. Já são seis criaturas assustadas, e nenhuma quer me dizer de quê. O fragmento da toca dela mostra um raio. Que surpresa.": "航海日誌。火花が消えて、ようやくわかった。ウナギは狩りをしていたんじゃない。深みからやってくる何かから隠れていたんだ。おびえた生きものはこれで六匹め。なのに、何におびえているのかはだれも教えてくれない。ウナギの巣にあったかけらには、いなずまが彫られていた。なんとまあ、意外だこと。",
  "Não acompanhe o ritmo dele. Nem com o pé.": "やつのリズムに乗るな。足でもだ。",
  "Nas profundezas existe um salão onde a música nunca termina. O Músico das Almas rege uma orquestra de fantasmas, e quem escuta tempo demais esquece o caminho de volta à superfície.": "深みには、音楽が決して終わらない広間がある。魂の音楽家が幽霊のオーケストラを指揮していて、長く聴きすぎた者は、海面へもどる道を忘れてしまう。",
  "Diário de bordo. Antes da última nota, o Músico parou e me encarou. \"Curioso. Sua alma ecoa duas vezes, como se já tivesse passado por este salão.\" Nunca estive aqui. Tenho certeza. Quase certeza. O fragmento dele mostra um elmo e uma porta que desce para debaixo da terra.": "航海日誌。最後の一音の前に、音楽家は手をとめておれを見つめた。「ふしぎだ。おまえの魂は二度ひびく。まるで、前にもこの広間を通ったことがあるように」。ここに来たことなんてない。たしかだ。たぶん、たしかだ。音楽家のかけらには、かぶとと、地の底へおりていく門が彫られていた。",
  "Você odeia frio. Leve o casaco grosso. E não a machuque mais que o necessário.": "おまえは寒いのがきらいだろう。厚いコートを持っていけ。それと、必要以上に彼女を傷つけるな。",
  "No Mar Gelado vive a Baleia Branca, uma lenda mais antiga que qualquer navio. Ela não ataca por maldade, mas não deixa ninguém atravessar as suas águas.": "氷の海には、どんな船よりも古い伝説、白鯨がすんでいる。悪意で襲うことはないが、だれにもその海を通らせない。",
  "Diário de bordo. A Baleia Branca mergulhou em paz e deixou um fragmento boiando entre o gelo: uma lança cruzada com um escudo. Na névoa, um bote passou ao longe. O Navegador ergueu a mão: \"A Bruxa está esperando por você, Jasper.\" Gritei perguntando como ele sempre me acha. Ele já tinha sumido. Claro.": "航海日誌。白鯨はしずかにもぐっていき、氷のあいだにかけらをひとつ残していった。盾と交差する槍の絵だ。霧の向こうを、小舟が通りすぎた。〈航海者〉が手をあげる。「魔女が待っているぞ、ジャスパー」。どうしていつもおれを見つけられるんだ、とさけんだが、もう姿はなかった。そりゃそうか。",
  "Ela vai dizer coisas sobre você. Algumas são verdade.": "彼女はおまえのことをいろいろ言うだろう。いくつかは本当だ。",
  "No Pântano das Velas vive a Bruxa Vodu, que conhece forças antigas e escuta o que o oceano sussurra. Dizem que ela já costurou um boneco com a cara de Jasper, e que os alfinetes estão separados.": "ろうそくの沼には、古い力を知り、海のささやきを聞くブードゥーの魔女がすんでいる。うわさでは、もうジャスパーの顔をした人形をぬいあげていて、待ち針も用意してあるという。",
  "Diário de bordo. A Bruxa perdeu e riu como se tivesse ganhado. Entregou o fragmento escondido num boneco, uma concha aberta com uma pérola, e disse que queria me mostrar uma coisa. Eu devia recusar. Não vou recusar.": "航海日誌。魔女は負けたのに、勝ったみたいに笑った。人形の中にかくしていたかけら、真珠の入った開いた貝の絵を渡してきて、見せたいものがあると言う。ことわるべきだ。でも、ことわる気はない。",
  "Ele foi o primeiro a acordar. Não deixe as conchas se fecharem.": "やつが最初に目をさました。貝を閉じさせるな。",
  "Todas as pistas descem para o mesmo lugar. No Abismo Sem Fundo, onde só pérolas gigantes iluminam a escuridão, o Kraken guarda a última peça do disco. Daqui não existe volta fácil.": "すべての手がかりは、同じ場所へとおりていく。巨大な真珠だけが暗やみを照らす底なしの深淵で、クラーケンが円盤の最後のかけらを守っている。ここからは、かんたんには帰れない。",
  "Diário de bordo. Venci o Kraken. Vou escrever de novo para acreditar: venci o Kraken. A última peça brilha na minha mão, com um tridente no centro.": "航海日誌。クラーケンに勝った。信じられないから、もう一度書く。クラーケンに勝った。最後のかけらが手の中で光っている。中央には三叉の矛。",
  "Novos capítulos em breve...": "新しい章、もうすぐ…",
  "Capítulo 1": "第1章",
  "Desenhe o símbolo do barril": "樽の記号を描こう",
  "em qualquer lugar da tela": "画面のどこでもOK",
  "Muito bem!": "よくできました！",
  "Fim do Capítulo 1": "第1章 おわり",
  "Ilha dos Corais": "サンゴの島",
  "Gruta das Brumas": "霧の洞くつ",
  "Rochedo Verde": "みどりの岩山",
  "Recife dos Dentes": "キバの岩礁",
  "Praia do Tesouro": "宝の浜",
  "Águas Faiscantes": "火花の海",
  "Salão Afogado": "沈んだ大広間",
  "Mar Gelado": "氷の海",
  "Pântano das Velas": "ろうそくの沼",
  "As Ilhas Amaldiçoadas": "呪われた島々",
  "O Aviso da Bruxa": "魔女のお告げ",
  "Fragmento do disco": "円盤のかけら",
  "Abismo Sem Fundo": "底なしの深淵",
  "Fechou!": "とじた！"
 },
};
for (const l in HIST_TR) if (typeof TRADUCOES !== 'undefined' && TRADUCOES[l]) Object.assign(TRADUCOES[l], HIST_TR[l]);

// ---------- cartão do fim de partida na vitória do modo história (chamado pelo game.js) ----------
// x = centro; y0 = topo do cartão; o ouro é desenhado pelo game.js embaixo
function fimCardHistExtra() { return H >= 720 ? 88 : 0; }   // altura a mais do cartão com o disco (tela baixa: sem disco, para os botões caberem)
const FIM_ESTRELAS_H = 46;   // altura da fila de estrelas no topo do cartão de vitória (game.js soma na altura do cartão)
function fimCardHistoria(cx, y0, cw, ch) {
    const H_ = histIlha(ilhaAtual);
    // estrelas ganhas nesta partida, uma de cada vez com um pulinho
    estrelasFila(cx, y0 + 30, 17, ilhaEstrelasGanhas, k => {
        const t = clock - overEm - ESTRELA_ESPERA - k * ESTRELA_PASSO;
        return t <= 0 ? 0 : t < 0.3 ? 0.4 + 0.6 * easeBack(t / 0.3) : 1;
    });
    if (ilhaEstrelasMelhorou && clock - overEm > ESTRELA_ESPERA + ilhaEstrelasGanhas * ESTRELA_PASSO)
        uiTxt('Novo recorde!', cx + cw * 0.36, y0 + 14, 12, '#B8301E', '#F4E6BC', FONTE_TXT, 3);
    y0 += FIM_ESTRELAS_H; ch -= FIM_ESTRELAS_H;
    uiTxt('Pontos', cx - 34, y0 + 30, 20, '#6a4220', '#F4E6BC', FONTE_TXT, 3);
    uiTxt(String(score), cx + 40, y0 + 30, 28, '#4a2a10', '#F4E6BC', FONTE_NUM, 4);
    ctx.strokeStyle = 'rgba(90,55,20,0.6)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(cx - cw * 0.3, y0 + 50); ctx.lineTo(cx + cw * 0.3, y0 + 50); ctx.stroke();
    const comDisco = fimCardHistExtra() > 0, rr = 38;
    if (comDisco) {   // o disco de bronze recebendo a peça desta ilha (ela entra com um pulinho)
        const t = clock - overEm - ESTRELA_ESPERA - ilhaEstrelasGanhas * ESTRELA_PASSO - 0.2;
        histDisco(cx, y0 + 60 + rr + 4, rr, capAtual === 1 ? () => true : k => k !== ilhaAtual ? ilhaVencida(k) : t > 0, t > 0 ? ilhaAtual : -1);   // Cap. 2: o disco já está inteiro e o símbolo da ilha acende
        if (ILHAS[ilhaAtual] && ILHAS[ilhaAtual].chefe === 'caranguejo' && t > 0.4)   // a adaga da rosa (da Morgana, Cap. 2) aparece junto
            histAdaga(cx + rr + Math.min(46, cw * 0.17), y0 + 60 + rr + 4, rr * 1.7, Math.min(1, (t - 0.4) / 0.3));
    }
    const extra = comDisco ? rr * 2 + 12 : 0;
    const areaW = cw * 0.84, top = y0 + 60 + extra, areaH = ch - 60 - 56 - extra;
    let fs = 17, linhas, lh;
    for (let k = 0; k < 14; k++) {
        ctx.font = 'italic ' + fs + 'px ' + FONTE_LIVRO;
        linhas = livroLinhas(H_.depois, areaW); lh = fs * 1.25;
        if (linhas.length * lh <= areaH) break;
        fs *= 0.93;
    }
    ctx.font = 'italic ' + fs + 'px ' + FONTE_LIVRO;
    ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillStyle = '#3a2410';
    const y1 = top + (areaH - linhas.length * lh) / 2;
    linhas.forEach((l, n) => ctx.fillText(l, cx, y1 + n * lh));
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}
