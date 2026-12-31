// ============================================================
// HISTÓRIA DO MODO HISTÓRIA — Capítulo 1: "As Ilhas Amaldiçoadas"
// (segue a Bíblia Narrativa Oficial de 21-12-2026; carrega depois do ilhas.js; textos e traduções ficam todos aqui)
//
// - Prólogo: livro de 8 páginas, aparece só na 1ª vez que entra no Modo História.
// - Pergaminho: ao tocar numa ilha aberta, mostra o lugar, o chefe, o texto de antes e qual fragmento
//   do disco de bronze está na ilha; o botão "Zarpar!" começa a ilha.
// - Vitória: o cartão de "Ilha conquistada!" mostra a frase de depois e o disco recebendo a peça nova;
//   no mapa, a ilha vencida ganha a pecinha de bronze brilhando.
// - O Sobrevivente: ao vencer a Tartaruga pela 1ª vez, abre um livro de 3 páginas (Baltazar sobe a bordo).
// - Aviso da Bruxa: ao vencer a Bruxa pela 1ª vez, abre um livro de 4 páginas ao voltar ao mapa.
// - Final: ao vencer o Kraken pela 1ª vez, abre o livro do final (8 páginas) ao voltar ao mapa.
// - As Espadas da Essência: na 1ª visita à Espadaria abre um livro de 4 páginas (relido no livrinho do canto da loja).
// - O livrinho no canto do mapa relê tudo o que já foi desbloqueado (prólogo, aviso, final).
// - SEM LAMPIÕES (regra da Bíblia). O Viajante aparece sem nunca revelar quem é.
//
// CHEFE NOVO: acrescentar a linha dele em HIST_ILHAS (e as traduções em HIST_TR).
//
// Artes do livro: assets/images/historia/<img> (720x960). Sem a arte, usa a imagem provisória "prov"
// (caminho dentro de assets/images/).
// ============================================================

const HIST_CAB_PROLOGO = 'As Ilhas Amaldiçoadas', HIST_CAB_BRUXA = 'O Aviso da Bruxa', HIST_CAB_FINAL = 'Fim do Capítulo 1';
// 2ª edição do livro (16-12-2026): Jasper ganha voz, lema "Grandes tesouros exigem grandes sacrifícios!", pistas do Viajante e
// sementes da Morgana (adaga com rosa na Praia do Tesouro, fio vermelho da Bruxa). Cada fragmento grava um chefe do Cap. 2.
const HIST_ABERTURA = [
    { cab: HIST_CAB_PROLOGO, img: 'prologo-1.jpg', zoom: 1.05,
      texto: "Jasper cresceu com mapas velhos no colo e a bússola ao lado. Ainda jovem, já era um pirata experiente, conhecido por aceitar as rotas que os outros recusavam. No peito levava um medalhão antigo, com um símbolo que ninguém sabia ler." },
    { cab: HIST_CAB_PROLOGO, img: 'prologo-2.jpg', zoom: 1.05, prov: 'modos/modo-dificil.jpg',
      texto: "Mas algo estava errado com o mar. Navios sumiam sem deixar rastro. Bússolas giravam como se estivessem com medo. Os velhos marinheiros diziam que o oceano estava inquieto. Os mais velhos não diziam nada." },
    { cab: HIST_CAB_PROLOGO, img: 'prologo-3.jpg', zoom: 1.05, prov: 'ilhas/ilhas-fundo.jpg',
      texto: "Em Porto Sereno, só se falava das Ilhas Amaldiçoadas: uma sereia que afundava navios cantando, um capitão que navegava depois de morto e algo enorme se mexendo lá no fundo. \"Alguém precisa ir até lá\", disse Jasper. \"Alguém vai\", riu um velho. \"Alguém que não volta.\"" },
    { cab: HIST_CAB_PROLOGO, img: 'prologo-aviso.jpg', zoom: 1.1, prov: 'historia/prologo-3.jpg',
      texto: "Jasper pregou um aviso no cais: \"Procura-se tripulação.\" Ao anoitecer, o papel continuava lá, sozinho, batendo ao vento." },
    { cab: HIST_CAB_PROLOGO, img: 'prologo-6.jpg', zoom: 1.05,
      texto: "Ao amanhecer, içou as velas sozinho. Do cais, os pescadores balançavam a cabeça. Ele tirou o chapéu e gritou o seu velho lema: \"Grandes tesouros exigem grandes sacrifícios!\"" },
    { cab: HIST_CAB_PROLOGO, img: 'prologo-naufragio.jpg', prov: 'ilhas/chegada-fantasma.jpg',
      texto: "Dias depois, encontrou os restos de um antigo naufrágio. No porão, seco como se o mar o respeitasse, havia um mapa com dez ilhas marcadas em tinta vermelha. Ao lado de cada uma, uma anotação curta, numa letra apressada e torta. Parecia estar à espera dele." },
    { cab: HIST_CAB_PROLOGO, img: 'prologo-tempestade.jpg', prov: 'modos/modo-dificil.jpg',
      texto: "Quando o navio tomou o rumo das ilhas, o céu escureceu de uma vez. As ondas se ergueram sem vento e a bússola girou sem encontrar o norte. Não era uma tempestade comum." },
    { cab: HIST_CAB_PROLOGO, img: 'prologo-silhueta.jpg', zoom: 1.05, prov: 'historia/fim-4.jpg',
      texto: "Então a névoa se abriu. Sobre um rochedo, uma silhueta de chapéu observava o navio em silêncio. Jasper piscou, e não havia mais ninguém. À frente, a primeira ilha esperava." },
];
// livro que abre ao vencer a Tartaruga pela 1ª vez: Baltazar entra na história (decisão dele, 21-12-2026)
const HIST_CAB_SOBREVIVENTE = 'O Sobrevivente';
const HIST_SOBREVIVENTE = [
    { cab: HIST_CAB_SOBREVIVENTE, img: 'sobrevivente-1.jpg', fx: 0.57, prov: 'ilhas/chegada-tartaruga.jpg',
      texto: "Do outro lado do Rochedo Verde, Jasper encontrou um velho pirata sentado junto a uma fogueira. \"Mais um garoto com um mapa\", resmungou ele, sem se levantar. \"O último capitão que me disse que sabia o caminho também tinha um.\"" },
    { cab: HIST_CAB_SOBREVIVENTE, img: 'sobrevivente-2.jpg', fx: 0.44, prov: 'ilhas/chegada-fantasma.jpg',
      texto: "Chamava-se Baltazar. Anos antes, tinha vindo com uma expedição inteira. Certa noite, a tripulação desapareceu: nenhum grito, nenhum sinal de luta, as canecas ainda cheias sobre a mesa. Só ele ficou. \"Entre eles havia um amigo, Archibald\", disse. E não falou mais." },
    { cab: HIST_CAB_SOBREVIVENTE, img: 'sobrevivente-3.jpg', fx: 0.61, prov: 'historia/prologo-6.jpg',
      texto: "\"Venha comigo\", disse Jasper. Baltazar olhou para o navio, para o mapa e, por fim, para o rapaz. \"Você vai acabar nos matando.\" Pegou o casaco e subiu a bordo. \"Alguém precisa estar lá para dizer que avisou.\"" },
];
// livro que abre na 1ª visita à Espadaria: a origem das Espadas da Essência, contada como lenda (texto aprovado por ele, 22-12-2026)
const HIST_CAB_ESPADAS = 'As Espadas da Essência';
const HIST_ESPADAS = [
    { cab: HIST_CAB_ESPADAS, img: 'espadas-1.jpg',
      texto: "Muito antes do primeiro porto, houve um povo que estudava as forças do mundo. Aprendeu a ouvir o fogo, o mar, a pedra e o vento. E descobriu como prender cada força dentro de uma lâmina. Foram oito. A lenda as chama de Espadas da Essência." },
    { cab: HIST_CAB_ESPADAS, img: 'espadas-2.jpg',
      texto: "Os séculos passaram e aquele povo foi esquecido. As espadas se espalharam pelo mundo, de mão em mão, de naufrágio em naufrágio. Quem as encontrava via apenas uma lâmina velha. Nenhuma delas despertava." },
    { cab: HIST_CAB_ESPADAS, img: 'espadas-3.jpg',
      texto: "Um velho mestre espadarte passou a vida procurando por elas. Reuniu as oito na sua Espadaria e poliu cada uma, noite após noite, à espera de um sinal. \"Nenhuma acendeu na minha mão\", contou ele a Jasper." },
    { cab: HIST_CAB_ESPADAS, img: 'espadas-4.jpg',
      texto: "Então Jasper se aproximou, e as oito lâminas brilharam de uma vez. O mestre olhou para a espada que o rapaz trazia na cintura. \"Não é você que elas reconhecem. É ela. Essa espada é a chave.\" E baixou a voz. \"Quem lhe deu isso?\" Jasper não respondeu." },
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
      texto: "Jasper encaixou a última peça. As gravuras acenderam uma a uma: a mulher de serpentes, o labirinto, o olho, a hidra, o cão, o raio, o elmo, a lança, a concha e, no centro, o tridente." },
    { cab: HIST_CAB_FINAL, img: 'fim-passagem.jpg', zoom: 1.03, fx: 0.48, prov: 'historia/fim-3.jpg',
      texto: "Atrás do esconderijo do Kraken havia uma porta de pedra, mais antiga do que qualquer porto. No meio dela, um encaixe redondo. O disco serviu como se tivesse acabado de sair dali. A pedra se moveu, e uma luz dourada atravessou a água." },
    { cab: HIST_CAB_FINAL, img: 'fim-3.jpg', zoom: 1.06, prov: 'ilhas/ilhas-fundo.jpg',
      texto: "Do disco ergueu-se um mapa diferente de qualquer outro: templos de mármore, uma montanha coroada de raios, um oceano inteiro de águas luminosas. No centro, uma inscrição: \"O Mapa dos Deuses\"." },
    { cab: HIST_CAB_FINAL, img: 'fim-conves-2.jpg', fx: 0.54, prov: 'historia/fim-conves.jpg',
      texto: "Naquela noite, Jasper e Baltazar ficaram no convés, olhando a passagem brilhar. \"Archibald daria um braço para ver isto\", disse o velho. Foi a primeira vez que sorriu. Ao amanhecer, os dois içaram as velas." },
    { cab: HIST_CAB_FINAL, img: 'fim-4.jpg', zoom: 1.04, prov: 'ilhas/chegada-fantasma.jpg',
      texto: "No alto de um rochedo, uma figura de chapéu observava o pequeno navio partir. O Viajante ficou ali até as velas virarem um ponto no horizonte. \"Grandes tesouros exigem grandes sacrifícios\", murmurou, quase sorrindo. Ninguém ouviu." },
    { cab: HIST_CAB_FINAL, img: 'fim-5.jpg', zoom: 1.1, prov: 'modos/modo-infinito.jpg',
      texto: "Além da passagem, onde os mitos não são lendas, o Oceano dos Deuses esperava. Jasper ainda não sabia que alguém, em algum lugar daquele mar, procurava uma adaga com uma rosa entalhada no cabo." },
    { cab: HIST_CAB_FINAL, img: 'fim-vela.jpg', prov: 'historia/fim-5.jpg',   // a vela vermelha com a rosa (Morgana, sem aparecer)
      texto: "Muito longe dali, uma vela vermelha com uma rosa bordada rasgava a névoa, rumo ao mesmo horizonte. A capitã daquele navio também tinha um mapa. E não estava nem um pouco feliz com o sumiço de certa adaga. UMA NOVA LENDA AGUARDA ALÉM DO HORIZONTE." },
];

// ============================================================
// CAPÍTULO 2: O OCEANO DOS DEUSES (texto aprovado por ele em 21-12-2026, pela Bíblia 2.2). O capítulo segue fechado em capitulos.js.
// Traduções nos outros 5 idiomas: HIST2_TR, mais abaixo. Mudou um texto aqui, mude lá.
// Não revelar aqui: a IA, a identidade do Viajante, o nome do homem da projeção, o medalhão, quem deu o mapa a Morgana.
// img = arte final (assets/images/historia/), prov = arte provisória enquanto ela não chega
// ============================================================
const HIST_CAB_PROLOGO2 = 'O Oceano dos Deuses', HIST_CAB_CAPITA = 'A Capitã da Rosa', HIST_CAB_CAMARA = 'A Câmara', HIST_CAB_FINAL2 = 'Fim do Capítulo 2';
const HIST_ABERTURA2 = [
    { cab: HIST_CAB_PROLOGO2, img: 'cap2-prologo-1.jpg', prov: 'historia/fim-passagem.jpg',
      texto: "A luz dourada ficou para trás, e o navio saiu num mar claro como vidro. Lá embaixo, colunas de mármore e estátuas gigantes dormiam na areia. Nenhuma carta náutica do mundo mostrava aquele lugar." },
    { cab: HIST_CAB_PROLOGO2, img: 'cap2-prologo-2.jpg', prov: 'historia/fim-3.jpg',
      texto: "Baltazar passou a mão pela amurada, desconfiado. \"Uma vida inteira no mar, e nunca vi onda pedir licença.\" Era verdade. Ali, até o vento parecia obedecer a alguém." },
    { cab: HIST_CAB_PROLOGO2, img: 'cap2-prologo-3.jpg', prov: 'historia/mapa-deuses.jpg',
      texto: "Jasper abriu o Mapa dos Deuses. Dez marcas cercavam o oceano, as mesmas gravuras do disco, todas apagadas. \"Dez guardiões\", disse ele. \"Dez motivos para voltar\", disse Baltazar. Nenhum dos dois virou o leme." },
    { cab: HIST_CAB_PROLOGO2, img: 'cap2-prologo-4.jpg', prov: 'historia/prologo-aviso.jpg',
      texto: "Ao amanhecer, havia uma folha presa no mastro. Dez anotações curtas, na mesma letra apressada e torta do primeiro mapa. Nenhum bote por perto, nenhuma vela no horizonte. Baltazar passou a noite seguinte acordado, de costas para o mastro." },
    { cab: HIST_CAB_PROLOGO2, img: 'cap2-prologo-5.jpg', prov: 'historia/fim-conves-2.jpg',
      texto: "Foi nessa noite que ele mostrou a bússola. \"Era de Archibald. Foi a única coisa que ficou no convés.\" A agulha não se mexia desde então. \"Guardo para devolver\", disse o velho, e fechou a mão." },
    { cab: HIST_CAB_PROLOGO2, img: 'cap2-prologo-6.jpg', prov: 'historia/fim-vela.jpg',
      texto: "A primeira ilha surgiu com o sol. Na praia, um navio de vela vermelha estava parado de frente para o vento. O vento era forte. A vela não se mexia." }
];
// abre ao vencer a Medusa pela 1ª vez: Morgana entra na história
const HIST_CAPITA = [
    { cab: HIST_CAB_CAPITA, img: 'cap2-capita-1.jpg', prov: 'historia/fim-vela.jpg', fx: 0.42,
      texto: "\"Essa adaga é minha.\" A espada parou a um palmo do pescoço de Jasper. Quem a segurava usava um tricórnio vermelho com uma rosa e tinha o olhar firme de quem não repete um aviso." },
    { cab: HIST_CAB_CAPITA, img: 'cap2-capita-2.jpg', prov: 'historia/fim-vela.jpg',
      texto: "Chamava-se Morgana. Tinha perdido a adaga na Praia do Tesouro, fugindo do caranguejo. \"Eu não fugi. Recuei\", corrigiu ela. Jasper devolveu a adaga pelo cabo. \"Eu o venci.\" Morgana olhou para Baltazar. \"Ele é sempre assim?\" \"Piora\", disse o velho." },
    { cab: HIST_CAB_CAPITA, img: 'cap2-capita-3.jpg', prov: 'historia/fim-vela.jpg',
      texto: "A Medusa tinha transformado em pedra o navio dela, com tudo o que havia a bordo. Morgana encostou a mão no casco frio e ficou em silêncio. Sempre tinha navegado sozinha. Agora, nem isso." },
    { cab: HIST_CAB_CAPITA, img: 'cap2-capita-4.jpg', prov: 'historia/mapa-deuses.jpg',
      texto: "Só um mapa se salvou, dentro do casaco dela. Viera de um desconhecido. Levava às Ilhas Amaldiçoadas, como o de Jasper, mas nenhum símbolo era igual, e um deles marcava outra passagem, escondida. \"Segui a marca e saí aqui\", disse Morgana. \"Não me pergunte como.\" Baltazar olhou para os dois mapas e não gostou de nenhum." },
    { cab: HIST_CAB_CAPITA, img: 'cap2-capita-5.jpg', prov: 'historia/fim-conves-2.jpg', fx: 0.68,
      texto: "\"Há lugar no meu navio\", disse Jasper. \"Não recebo ordens\", avisou ela, e subiu. No instante em que pisou no convés ao lado dele, a agulha da bússola de Archibald estremeceu. Baltazar viu. Fechou a mão e não contou a ninguém." }
];
// abre ao vencer Afrodite pela 1ª vez: a sacerdotisa e a bússola de Archibald
const HIST_CAMARA = [
    { cab: HIST_CAB_CAMARA, img: 'cap2-camara-1.jpg', prov: 'historia/fim-passagem.jpg',
      texto: "Atrás da estátua de Afrodite havia uma escada que descia no escuro. Baltazar olhou para os degraus e se sentou na entrada. \"Vão vocês. Alguém precisa saber onde procurar os corpos.\"" },
    { cab: HIST_CAB_CAMARA, img: 'cap2-camara-2.jpg', prov: 'historia/fim-passagem.jpg',
      texto: "De repente, o mármore acabou. Dali para baixo a pedra era escura, lisa e morna, sem nenhuma marca de ferramenta. \"Isto não foi feito pelos deuses\", disse Morgana. \"Eles só construíram por cima.\"" },
    { cab: HIST_CAB_CAMARA, img: 'cap2-camara-3.jpg', prov: 'historia/fim-passagem.jpg',
      texto: "No fundo havia uma câmara redonda. No centro, descalça, uma mulher de manto marfim e cabelo branco trançado como uma coroa. Tinha os olhos fechados. Quando Jasper e Morgana entraram lado a lado, ela os abriu." },
    { cab: HIST_CAB_CAMARA, img: 'cap2-camara-4.jpg', prov: 'historia/fim-passagem.jpg',
      texto: "\"Dois rios que nunca deviam se encontrar\", disse ela. \"E, mesmo assim, aqui está o mar.\" Em volta deles, a poeira parou no ar. Uma gota ficou suspensa entre o teto e o chão. Durou um instante. A sacerdotisa não teve medo. Teve esperança." },
    { cab: HIST_CAB_CAMARA, img: 'cap2-camara-5.jpg', prov: 'historia/fim-conves-2.jpg', fx: 0.62,
      texto: "Baltazar desceu reclamando da escada e se calou no último degrau. Na parede havia um símbolo gravado. Ele tirou a bússola do bolso, com a mão trêmula. O mesmo símbolo estava na tampa. \"Archibald passou a vida procurando isto.\"" },
    { cab: HIST_CAB_CAMARA, img: 'cap2-camara-6.jpg', prov: 'historia/mapa-deuses.jpg',
      texto: "A sacerdotisa tocou a bússola e disse uma única palavra, numa língua que o mundo esqueceu. Nenhum deles a conhecia. Todos entenderam: \"Despertar.\" A agulha girou, e a câmara se encheu de luz." },
    { cab: HIST_CAB_CAMARA, img: 'cap2-camara-7.jpg', prov: 'historia/mapa-deuses.jpg',
      texto: "A luz formou pedaços de uma cidade impossível, que se desfaziam no ar. No meio deles, a sacerdotisa discutia com um homem diante de uma máquina. \"Você não sabe o que está abrindo.\" \"Sei o que vamos perder se eu não abrir.\" A mão dele desceu, e a imagem se partiu." },
    { cab: HIST_CAB_CAMARA, img: 'cap2-camara-8.jpg', prov: 'historia/fim-passagem.jpg',
      texto: "\"Quem é ele?\", perguntou Morgana. A sacerdotisa demorou a responder. \"Alguém que queria salvar todos.\" Olhou para a bússola até a luz se apagar. \"Meu nome é Ilara. Fui lançada para longe do meu tempo, e já esperei o bastante. Vou com vocês enquanto o caminho for o mesmo.\"" }
];
const HIST_FINAL2 = [
    { cab: HIST_CAB_FINAL2, img: 'cap2-fim-1.jpg', prov: 'historia/fim-passagem.jpg',
      texto: "A porta atrás do trono se abriu com um gemido longo. Do outro lado, as paredes estavam cobertas de sinais, do chão até onde a luz alcançava. Eram os mesmos sinais do labirinto e da câmara." },
    { cab: HIST_CAB_FINAL2, img: 'cap2-fim-2.jpg', prov: 'ilhas/chegada-kraken.jpg', fx: 0.6,
      texto: "\"Já estavam aqui quando chegamos\", disse Poseidon. \"Construímos por cima e juramos não perguntar.\" \"Por quê?\", quis saber Jasper. O senhor dos mares demorou. \"Porque tivemos medo da resposta.\"" },
    { cab: HIST_CAB_FINAL2, img: 'cap2-fim-3.jpg', prov: 'historia/fim-passagem.jpg',
      texto: "A sacerdotisa passou os dedos pela parede, como quem reencontra uma carta antiga. \"Meu povo não guardou tudo no mesmo lugar. Uma parte dorme debaixo da água.\" Parou no último sinal. \"A outra dorme debaixo do sol.\"" },
    { cab: HIST_CAB_FINAL2, img: 'cap2-fim-4.jpg', prov: 'historia/mapa-deuses.jpg',
      texto: "As dez marcas brilharam juntas, e o Mapa dos Deuses se redesenhou. As ondas viraram dunas. No centro surgiu um sol enterrado na areia. A agulha da bússola de Archibald virou para o mesmo lado e parou." },
    { cab: HIST_CAB_FINAL2, img: 'cap2-fim-5.jpg', prov: 'historia/fim-conves-2.jpg', fx: 0.76,
      texto: "\"Areia\", resmungou Baltazar. \"Uma vida inteira no mar para terminar na areia.\" Mas foi o primeiro a soltar as amarras. \"Se Archibald seguiu esse símbolo, é para lá que eu vou.\"" },
    { cab: HIST_CAB_FINAL2, img: 'cap2-fim-6.jpg', prov: 'historia/fim-conves.jpg',
      texto: "Naquela noite, Jasper e Morgana ficaram na proa. \"Você ainda pode voltar\", disse ela. \"Você também.\" Nenhum dos dois se mexeu. Ao redor deles, a chuva fina parou no ar por um instante. Eles não notaram. A sacerdotisa, sim." },
    { cab: HIST_CAB_FINAL2, img: 'cap2-fim-7.jpg', prov: 'historia/fim-4.jpg',
      texto: "De longe, uma figura de chapéu contou quatro pessoas no convés. Ficou ali, em silêncio, até as velas sumirem na névoa. Quando o vento mudou, o rochedo estava vazio. O REINO DO SOL ESQUECIDO AGUARDA SOB A AREIA." }
];
// livros que abrem no mapa ao vencer certas ilhas pela 1ª vez
const HIST_LIVROS_MEIO = { tartaruga: HIST_SOBREVIVENTE, bruxa: HIST_BRUXA, medusa: HIST_CAPITA, afrodite: HIST_CAMARA };

// lugar = nome da região; nota = anotação do Viajante na carta (em vermelho no pergaminho); antes = pergaminho;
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
        depois: "Diário de bordo. O tubarão fugiu para o fundo, olhando para alguma coisa ainda maior do que ele. Baltazar viu o mesmo que eu. \"Quando os dentes fogem, garoto, a gente devia fugir junto.\" Não fugimos. O quarto fragmento mostra uma serpente de muitas cabeças." },
    caranguejo: { lugar: "Praia do Tesouro",
        nota: "Ele guarda o que não entende. Olhe além do ouro.",
        antes: "Uma praia coberta de moedas e pedras preciosas, guardada por um caranguejo do tamanho de uma casa. Na areia, pegadas de bota ainda frescas. Alguém chegou aqui antes de Jasper.",
        depois: "Diário de bordo. No meio de tanto ouro, o maior tesouro do caranguejo era um pedaço de bronze com um cão de três cabeças. Achei também uma adaga cravada na areia, com uma rosa entalhada no cabo. Baltazar me mandou deixá-la onde estava. Fiquei com ela." },
    enguia: { lugar: "Águas Faiscantes",
        nota: "Ela não ataca por maldade. Está com medo. Você também estaria.",
        antes: "As águas brilham como se o céu tivesse caído no oceano. Uma enguia gigante transformou a região numa armadilha de descargas, e cada relâmpago que sobe da água parece um grito.",
        depois: "Diário de bordo. As faíscas se apagaram, e eu entendi: a enguia não estava caçando. Estava se escondendo de algo que vem das profundezas. Já são seis criaturas assustadas, e nenhuma quer me dizer de quê. O fragmento da toca dela mostra um raio. Que surpresa." },
    musico: { lugar: "Salão Afogado",
        nota: "Não acompanhe o ritmo dele. Nem com o pé.",
        antes: "Nas profundezas existe um salão onde a música nunca termina. O Músico Fantasma rege uma orquestra de fantasmas, e quem escuta tempo demais esquece o caminho de volta à superfície.",
        depois: "Diário de bordo. Antes da última nota, o Músico parou e me encarou. \"Curioso. Sua alma ecoa duas vezes, como se já tivesse passado por este salão.\" Nunca estive aqui. Baltazar não riu, e isso me preocupou mais do que a frase. O fragmento mostra um elmo e uma porta que desce para debaixo da terra." },
    baleia: { lugar: "Mar Gelado",
        nota: "Você odeia frio. Leve o casaco grosso. E não a machuque mais que o necessário.",
        antes: "No Mar Gelado vive a Baleia Branca, uma lenda mais antiga que qualquer navio. Ela não ataca por maldade, mas não deixa ninguém atravessar as suas águas.",
        depois: "Diário de bordo. A Baleia Branca mergulhou em paz e deixou um fragmento boiando entre o gelo: uma lança cruzada com um escudo. Ao longe, na névoa, a mesma silhueta de chapéu nos observava. Desta vez Baltazar também a viu. Quando viramos o navio, já tinha sumido." },
    bruxa: { lugar: "Pântano das Velas",
        nota: "Ela vai dizer coisas sobre você. Algumas são verdade.",
        antes: "No Pântano das Velas vive a Bruxa Vodu, que conhece forças antigas e escuta o que o oceano sussurra. Dizem que ela já costurou um boneco com a cara de Jasper, e que os alfinetes estão separados.",
        depois: "Diário de bordo. A Bruxa perdeu e riu como se tivesse ganhado. Entregou o fragmento escondido num boneco, uma concha aberta com uma pérola, e disse que queria me mostrar uma coisa. Eu devia recusar. Não vou recusar." },
    kraken: { lugar: "Abismo Sem Fundo",
        nota: "Ele foi o primeiro a acordar. Não deixe as conchas se fecharem.",
        antes: "Todas as pistas descem para o mesmo lugar. No Abismo Sem Fundo, onde só pérolas gigantes iluminam a escuridão, o Kraken guarda a última peça do disco. Daqui não existe volta fácil.",
        depois: "Diário de bordo. Vencemos o Kraken. Vou escrever de novo para acreditar: vencemos o Kraken. A última peça brilha na minha mão, com um tridente no centro. Atrás do esconderijo dele, há uma parede que não foi feita pelo mar." },
    // ---------- Capítulo 2 ----------
    medusa: { lugar: "Ilha das Estátuas",
        nota: "Não a olhe nos olhos. Olhe para o que reflete.",
        antes: "Guerreiros, reis e marinheiros enchem a praia, todos de pedra. Entre eles há um navio inteiro, petrificado da quilha ao mastro. Só a vela continua vermelha.",
        depois: "Diário de bordo. Vencemos a Medusa olhando só para o reflexo dela na lâmina da adaga. Foi então que reparei: a rosa do cabo é igual à rosa da vela do navio de pedra. Baltazar também reparou. Atrás das estátuas, alguém desembainhou uma espada." },
    minotauro: { lugar: "Labirinto de Pedra",
        nota: "Ele conhece todos os caminhos, menos o que você inventar.",
        antes: "Sob o templo corre um labirinto que ninguém terminou de desenhar. O Minotauro nasceu ali dentro e nunca viu o céu. Ele não guarda a saída. Guarda o centro.",
        depois: "Diário de bordo. Eu queria ir para a esquerda, Morgana para a direita, e discutimos em cada esquina. Foi o que nos salvou: nem o Minotauro conseguia adivinhar para onde iríamos. No centro havia só uma parede, muito mais velha que o resto, coberta de sinais que ninguém soube ler." },
    ciclope: { lugar: "Montanha da Forja",
        nota: "Ele só enxerga o que está na frente dele. Quase todo mundo é assim.",
        antes: "No alto da montanha, o Ciclope trabalha numa bigorna maior que um navio. Foi ele quem forjou os raios de Zeus. Ninguém sobe ali sem ser convidado, e ele nunca convidou ninguém.",
        depois: "Diário de bordo. No meio da luta, a bússola caiu do bolso de Baltazar. Vencido, o Ciclope a pegou com dois dedos, e achei que ia esmagá-la. Ele a examinou e devolveu com cuidado. \"Isto não saiu da minha forja. Nem da forja de nenhum deus.\" Baltazar passou o resto do dia calado." },
    hidra: { lugar: "Pântano Negro",
        nota: "Cortar uma cabeça é fácil. O erro é tentar sozinho.",
        antes: "A água do pântano é escura e não faz ondas. Para cada cabeça que a Hidra perde, duas nascem no lugar. As espadas enferrujadas no lodo são de quem descobriu isso tarde demais.",
        depois: "Diário de bordo. Eu distraía, Morgana cortava, e Baltazar queimava os pescoços reclamando do cheiro. Foi a primeira vez que lutamos como uma tripulação. Ninguém comentou. À noite havia três canecas na mesa, e Baltazar ficou muito tempo olhando para elas." },
    cerbero: { lugar: "Portões do Submundo",
        nota: "Ele não odeia ninguém. Só cumpre o que prometeu.",
        antes: "Diante dos portões de ferro, três cabeças nunca dormem ao mesmo tempo. Cérbero deixa os mortos entrarem e não deixa nenhum sair. Os vivos, ele estranha.",
        depois: "Diário de bordo. Na última investida, Morgana me puxou para longe dos dentes e rasgou a manga do meu casaco. À noite ela a costurou, torta, dizendo que um navio não pode ficar sem capitão. Foi a primeira vez que me chamou assim. Os portões continuam fechados. Só um deus pode abri-los." },
    zeus: { lugar: "Monte Olimpo",
        nota: "Ele fala alto para que ninguém perceba que está preocupado.",
        antes: "Acima das nuvens, Zeus julga os mortais antes de ouvi-los. Para ele, um pirata com o Mapa dos Deuses só pode ser um ladrão. A sentença já está pronta. Falta o raio.",
        depois: "Diário de bordo. Zeus perdeu e não ficou furioso. Ficou quieto, o que foi pior. \"Vocês pensam que somos o começo de tudo\", disse. \"Nós também pensávamos.\" Morgana perguntou o que havia antes. O senhor dos raios olhou para o céu vazio e não respondeu." },
    hades: { lugar: "Reino dos Mortos",
        nota: "Ele não mente. Pergunte só o que aguentar ouvir.",
        antes: "Com Zeus vencido, os portões do Submundo se abriram. Hades governa um reino onde nada muda. Cada morto está anotado no seu livro, e ele conhece todos pelo nome.",
        depois: "Diário de bordo. Baltazar pediu um nome só. Hades virou as páginas sem pressa. \"Archibald não está entre os mortos.\" Depois mostrou o livro. \"Mas há páginas arrancadas, e nem eu sei quem estava nelas.\" Baltazar chorou. Eu e Morgana olhamos para o outro lado, por respeito." },
    ares: { lugar: "Arena da Guerra",
        nota: "Ele vai pedir que vocês lutem entre si. A resposta é de vocês.",
        antes: "A areia da arena está coberta de espadas gastas. Ares não quer tesouro nem tributo. Quer ver uma boa luta, e acredita que a melhor de todas é entre dois amigos.",
        depois: "Diário de bordo. Ares prometeu caminho livre a quem de nós dois vencesse o outro. Morgana jogou a espada na areia antes de mim. Lutamos juntos contra ele. Na volta, ela me entregou a adaga da rosa. \"Fique com ela. Assim eu sei onde encontrar.\"" },
    afrodite: { lugar: "Jardins de Espuma",
        nota: "(Riscada com tanta força que o papel rasgou.)",
        antes: "Num jardim cercado de espuma, Afrodite recebe os visitantes com um sorriso e nenhuma resposta. Ela sabe mais do que diz. E olha para o céu antes de cada frase, como quem teme ser ouvida.",
        depois: "Diário de bordo. Vencida, Afrodite chegou bem perto de nós. \"Não posso dizer onde ela está\", sussurrou. \"Alguma coisa escuta.\" Depois falou alto, como se fosse para outra pessoa: \"Visitem o meu templo antes de partir. A estátua é ainda mais bonita vista de trás.\"" },
    poseidon: { lugar: "Cidade Submersa",
        nota: "Ele não guarda um tesouro. Guarda uma porta.",
        antes: "Todas as marcas do Mapa cercam o mesmo ponto. Na cidade submersa, entre colunas maiores que montanhas, Poseidon espera com o tridente na mão. Nenhum navio desceu até ali e voltou.",
        depois: "Diário de bordo. Vencemos Poseidon, e o oceano inteiro ficou em silêncio, como se prendesse a respiração. A décima marca se acendeu. \"Eu não protegia isto de vocês\", disse ele, baixando o tridente. \"Protegia vocês disto.\" Atrás do trono há uma sala que ele nunca deixou ninguém abrir." },
};
function histIlha(i) { return HIST_ILHAS[ILHAS[i].chefe] || { lugar: '', nota: '', antes: '', depois: '' }; }

// ---------- estado ----------
let histAberturaVista = (() => { try { return localStorage.getItem('pirateHistAbertura') === '1'; } catch (e) { return false; } })();
let histFinalPendente = false;   // venceu a última ilha agora: mostra o final ao chegar no mapa
let histMeioPendente = null;     // venceu a Tartaruga, a Bruxa, a Medusa ou Afrodite agora: o livro dela abre ao chegar no mapa (ilhas.js liga)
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
    if (!p.prov || !histFalhou(histImgs[p.img])) return null;       // provisório (outra imagem do jogo): só se a arte da página não existir. Antes as duas baixavam juntas e se atrasavam
    if (!histImgs[p.prov]) { const im = new Image(); im.src = 'assets/images/' + p.prov; histImgs[p.prov] = im; }
    return ilhasOk(histImgs[p.prov]) ? histImgs[p.prov] : null;
}
const histFalhou = im => im.complete && !im.naturalWidth;

// ---------- ilustrações dos livros carregadas ANTES de aparecer ----------
// Livro aberto: as 4 páginas seguintes já vêm vindo. Além disso, o jogo adivinha qual livro vem a seguir (menu, mapa, luta) e baixa por trás,
// LIVRO_JUNTAS de cada vez. Se mesmo assim a imagem ainda não chegou, a tela anterior espera por ela até LIVRO_ESPERA segundos (transicao.js).
const LIVRO_JUNTAS = 3, LIVRO_FRENTE = 4, LIVRO_ESPERA = 1.6;
let livroFila = [], livroBaixando = 0;
function livroPede(im, pronto) {   // baixa e já decodifica (assim a página não engasga ao aparecer)
    const fim = () => pronto && pronto();
    if (im.decode) im.decode().then(fim, () => { if (im.complete) fim(); else { im.addEventListener('load', fim); im.addEventListener('error', fim); } }); else fim();
}
function livroBomba() {
    while (livroBaixando < LIVRO_JUNTAS && livroFila.length) {
        const p = livroFila.shift(), ch = p.src || p.img; if (histImgs[ch]) continue;
        const im = histImgs[ch] = new Image(); im.src = p.src || 'assets/images/historia/' + p.img;
        livroBaixando++; livroPede(im, () => { livroBaixando--; livroBomba(); });
        if (typeof pagVivaMapa === 'function') pagVivaMapa(p.img);   // e o mapa do movimento da página
    }
}
function livroAdianta(pags, urgente) {   // urgente = passa na frente da fila
    const novas = pags.filter(p => p && (p.src || p.img) && !histImgs[p.src || p.img]);
    livroFila = urgente ? novas.concat(livroFila.filter(p => !novas.includes(p))) : livroFila.concat(novas);
    livroBomba();
}
function histJanela(i) { const P = histLivro ? histLivro.pags : []; livroAdianta(P.slice(i, i + 1 + LIVRO_FRENTE).concat(P.slice(Math.max(0, i - 1), i)), true); }
function histPronta(i) { const p = histLivro && histLivro.pags[i], im = p && histImgs[p.src || p.img]; return !p || !(p.src || p.img) || !!im && im.complete; }
// chamado pela transição de tela: a página que vai abrir já chegou?
function histAbrindo() { return state === 'historia' && histLivro && !histPronta(histLivro.pag); }
// qual livro deve abrir a seguir?
function livroAdivinhaMenu() {
    if (!histAberturaVista) livroAdianta(HIST_ABERTURA);
    else if (histFinalPendente || histMeioPendente) livroAdivinhaMapa();
    if (!histEspadasVista) livroAdianta(HIST_ESPADAS);
}
function livroAdivinhaMapa() {
    if (histMeioPendente) livroAdianta(HIST_LIVROS_MEIO[histMeioPendente], true);
    if (histFinalPendente) livroAdianta(ilhaCap(ilhaAtual) === 1 ? HIST_FINAL2 : HIST_FINAL, true);
    if (prologoFalta()) livroAdianta(HIST_ABERTURA2);
    livroAdianta(histLivroCompleto().slice(0, 3));   // o livrinho do canto
}
function livroAdivinhaLuta(i) {   // o que abre se ele vencer esta ilha
    const c = ILHAS[i].chefe; if (ilhaVencida(i)) return;
    livroAdianta((HIST_LIVROS_MEIO[c] || []).concat(ilhaFechaCap(i) ? (ilhaCap(i) === 1 ? HIST_FINAL2 : HIST_FINAL.concat(HIST_ABERTURA2)) : [], [histPagDiario(i)]));
}
{ const espera = setInterval(() => { if (typeof CARGA === 'undefined' || CARGA.fim < 0) return; clearInterval(espera); livroAdivinhaMenu(); }, 400); }   // o menu apareceu: começa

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
// ---------- rabisco do Viajante no mapa (2ª edição): círculo de tinta vermelha nas ilhas ainda não vencidas ----------
// lembra o mapa achado no naufrágio (dez ilhas marcadas em vermelho); some quando a ilha é conquistada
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
    nevoaBola(ctx, '255,214,110', x, y, s * 0.9 * f, 0.55);
    const R = s * 0.95, a0 = -Math.PI / 2 - 0.36, a1 = -Math.PI / 2 + 0.36, cy = y + R * 0.62;
    const arte = k != null ? histDiscoArte() : null;
    if (arte) {                                                     // a fatia de verdade, recortada da arte do disco (uma vez por tamanho)
        const dpr = telaDpr(), id = k + '|' + Math.round(R * dpr), m = R * 0.08, lado = (R + m) * 2; let c = histPecaCv.get(id);
        if (!c) { if (histPecaCv.size > 24) histPecaCv.clear(); c = document.createElement('canvas'); c.width = Math.ceil(lado * dpr); c.height = Math.ceil((R + m) * dpr); histPecaCv.set(id, c); histPecaCorta(c.getContext('2d'), arte, R, s, k, dpr, m); }
        ctx.drawImage(c, x - R - m, cy - R - m, c.width / dpr, c.height / dpr); ctx.restore(); return;
    }
    histPecaRisca(x, cy, R, s, k, a0, a1); ctx.restore();
}
const histPecaCv = new Map();
function histPecaCorta(ctx, arte, R, s, k, dpr, m) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const am = -Math.PI / 2 + (k + 0.5) * Math.PI * 2 / 10, b0 = -Math.PI / 2 - Math.PI / 10, b1 = -Math.PI / 2 + Math.PI / 10;
        ctx.translate(R + m, R + m);
        ctx.beginPath(); ctx.arc(0, 0, R, b0, b1); ctx.arc(0, 0, R * 0.305, b1, b0, true); ctx.closePath();
        ctx.save(); ctx.clip(); ctx.rotate(-Math.PI / 2 - am); ctx.drawImage(arte, -R, -R, R * 2, R * 2); ctx.restore();
        ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = Math.max(1.5, s * 0.05); ctx.lineJoin = 'round'; ctx.stroke();
}
function histPecaRisca(x, cy, R, s, k, a0, a1) {   // enquanto a arte não chega
    ctx.beginPath(); ctx.arc(x, cy, R, a0, a1); ctx.arc(x, cy, R * 0.32, a1, a0, true); ctx.closePath();
    const gb = ctx.createLinearGradient(x, cy - R, x, cy - R * 0.3);
    gb.addColorStop(0, '#FFE39A'); gb.addColorStop(1, '#A8662A');
    ctx.fillStyle = gb; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = Math.max(2, s * 0.07); ctx.lineJoin = 'round';
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(80,40,10,0.75)'; ctx.lineWidth = Math.max(1, s * 0.04);
    if (k != null) histGravura(k, x, cy - R * 0.66, R * 0.15);
    else { ctx.beginPath(); ctx.moveTo(x - R * 0.12, cy - R * 0.68); ctx.lineTo(x + R * 0.12, cy - R * 0.68); ctx.stroke(); }
}
function histTemPeca(k) { return ilhaVencidaCap1(k); }   // o disco do Cap. 1 (no Cap. 2 ele já está inteiro)

// ---------- entrar no Modo História (chamado pelo botão "Zarpar!" do livro de modos) ----------
function histEntra(foco) {
    if (histAberturaVista && !histFinalPendente && prologoFalta()) { trocaTela('historia', 'iris', () => histLivroAbre(HIST_ABERTURA2, histFimAbertura2), { foco: foco }); return; }   // já venceu o Kraken: o Cap. 2 começa sozinho
    if (histAberturaVista) { trocaTela('ilhas', 'iris', ilhasAbre, { foco: foco }); return; }
    trocaTela('historia', 'iris', () => histLivroAbre(HIST_ABERTURA, histFimAbertura), { foco: foco });
}
function histFimAbertura2() {   // prólogo do Cap. 2 lido: no mapa, o barquinho deixa o Kraken e abre a Medusa
    histAbertura2Vista = true;
    try { localStorage.setItem('pirateHistAbertura2', '1'); } catch (e) { }
    trocaTela('ilhas', 'fade', () => { ilhasMonta(); const m = capInis[1]; if (!ilhaVencida(m)) { ilhasNova = m; ilhasNovaT = 0; } else ilhaAtual = ilhaDaVez(); ilhasAbre(); });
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
    const c = capVista();   // o livrinho relê o capítulo que está na tela do mapa
    let pags = (c === 1 ? HIST_ABERTURA2 : HIST_ABERTURA).slice();
    for (let k = capInis[c]; k <= capUltima(c); k++) {
        if (!ilhaVencida(k)) continue;
        pags.push(histPagDiario(k));
        if (HIST_LIVROS_MEIO[ILHAS[k].chefe]) pags = pags.concat(HIST_LIVROS_MEIO[ILHAS[k].chefe]);
        if (ILHAS[k].chefe === 'kraken') pags = pags.concat(HIST_FINAL);
        if (ILHAS[k].chefe === 'poseidon') pags = pags.concat(HIST_FINAL2);
    }
    return pags;
}
function histAbre2() { trocaTela('historia', 'fade', () => histLivroAbre(HIST_ABERTURA2, histFimAbertura2)); }
function histRelerAbertura() { trocaTela('historia', 'fade', () => histLivroAbre(histLivroCompleto(), () => trocaTela('ilhas', 'fade'), true)); }
function histLivroAbre(pags, fim, relendo) { histLivro = { pags: pags, pag: 0, vira: null, fim: fim, relendo: !!relendo }; histUltimo = 0; histJanela(0); livroAdianta(relendo ? [] : pags); }

// livro das Espadas da Essência: abre sozinho na 1ª visita à Espadaria; depois, no livrinho do canto da loja (taverna.js)
let histEspadasVista = (() => { try { return localStorage.getItem('pirateHistEspadas') === '1'; } catch (e) { return false; } })();
function histEspadasAbre() {
    const relendo = histEspadasVista;
    trocaTela('historia', 'fade', () => histLivroAbre(HIST_ESPADAS, () => {
        histEspadasVista = true;
        try { localStorage.setItem('pirateHistEspadas', '1'); } catch (e) { }
        trocaTela('shop', 'fade');   // volta para a mesma sala
    }, relendo));
}

// chamado pelo ilhasDesenha: coisas que esperam o mapa terminar de aparecer
function histNoMapa() {
    if (transOcupada()) return;
    if (histMeioPendente) {   // a festa da ilha nova recomeça ao voltar do livro
        const L = HIST_LIVROS_MEIO[histMeioPendente]; histMeioPendente = null;
        trocaTela('historia', 'fade', () => histLivroAbre(L, () => trocaTela('ilhas', 'fade', () => { ilhasNovaT = 0; })));
        return;
    }
    if (histFinalPendente && fecho) return;   // o mapa ganha cor primeiro (reage.js)
    if (histFinalPendente) { histFinalPendente = false; const F = ilhaCap(ilhaAtual) === 1 ? HIST_FINAL2 : HIST_FINAL;
        trocaTela('historia', 'fade', () => histLivroAbre(F, () => prologoFalta() ? histAbre2() : trocaTela('ilhas', 'fade'))); return; }   // acabou o Cap. 1: o prólogo do Cap. 2 vem logo depois
    if (prologoFalta()) { histAbre2(); return; }
    if (histAbrirIlha >= 0) { histAbreIlha(histAbrirIlha); histAbrirIlha = -1; }
}

// ============================================================
// PERGAMINHO DA ILHA (por cima do mapa das ilhas)
// ============================================================
function histAbreIlha(i) { chegadaArteDe(ILHAS[i].chefe); livroAdivinhaLuta(i); histPerg = { i: i, t: 0 }; sfx('folha'); }
function histPergGeom() {
    const deit = W > H && H < 560;   // celular deitado: papel largo, senão a letra fica minúscula
    const w = Math.min(W * 0.9, deit ? 620 : 400), h = Math.min(H * (deit ? 0.9 : 0.82), 620);
    const x = (W - w) / 2, y = (H - h) / 2 + (deit ? 6 : 10);
    return { x: x, y: y, w: w, h: h, close: { x: x + w - 12, y: y - 4, r: 20 },
             deit: deit, bt: deit ? { x: x + w * 0.54, y: y + h - 58, w: w * 0.4, h: 42 } : { x: x + w * 0.18, y: y + h * 0.86, w: w * 0.64, h: Math.min(52, h * 0.085) } };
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
    ctx.fillStyle = 'rgba(10,6,2,' + (0.6 * u) + ')'; ctx.fillRect(0, 0, W, H); botoesZera();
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
    const im = ilhaImg(i), ih = P.h * (P.deit ? 0.2 : 0.22), cxp = P.x + P.w / 2;
    if (ilhasOk(im)) { const s = ih / im.naturalHeight, w = Math.min(im.naturalWidth * s, P.w * 0.6), h = w * im.naturalHeight / im.naturalWidth; ctx.drawImage(im, cxp - w / 2 + P.w * 0.08, P.y + 18 + (ih - h) / 2, w, h); }
    const c = CONQ_CHEFES.find(x => x.id === ILHAS[i].chefe), ms = Math.min(P.w * 0.3, ih * 1.05);
    if (c && typeof conqDesenhaChefe === 'function') conqDesenhaChefe(P.x + P.w * 0.2, P.y + 18 + ih * 0.5, ms, c, true);
    if (vencida) histPeca(P.x + P.w * 0.84, P.y + 18 + ih * 0.55, ih * 0.36, ilhaNoCap(i));
    // número, lugar e chefe
    let y = P.y + 18 + ih + (P.deit ? 18 : 26);
    let ts = Math.min(P.w * 0.085, P.deit ? 26 : 30);
    ctx.font = ts + 'px ' + FONTE_TXT;
    const tw = ctx.measureText(H_.lugar).width;
    if (tw > P.w * 0.84) ts *= P.w * 0.84 / tw;
    uiTxt(H_.lugar, cxp, y, ts, '#6a1a0e', '#F4E6BC', FONTE_TXT, 3);
    y += ts * 0.95;
    uiTxt(c ? c.nome : ILHAS[i].nome || '', cxp, y, Math.min(18, P.w * 0.05), '#5a3a1a', '#F4E6BC', FONTE_TXT, 2);
    y += 16;
    ctx.strokeStyle = 'rgba(90,55,20,0.6)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(P.x + P.w * 0.22, y); ctx.lineTo(P.x + P.w * 0.78, y); ctx.stroke();
    // texto de antes (diminui a letra até caber)
    const qr = P.deit ? 19 : Math.min(26, P.w * 0.07);   // raio do disquinho de bronze
    const areaW = P.w * (P.deit ? 0.88 : 0.82), top = y + 12, quemY = P.deit ? P.bt.y + P.bt.h / 2 : P.bt.y - Math.min(40, P.h * 0.07) - qr * 0.6, areaH = quemY - 22 - qr * 0.9 - top;
    // primeiro a anotação do Viajante na carta (itálico, tinta vermelha), depois o texto do lugar
    let fs = Math.min(P.w * 0.056, P.deit ? 19 : 21), linhas, notaL = [], lh, gap, altura;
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
    const qs = Math.min(P.deit ? 16 : 19, P.w * 0.05);
    ctx.font = qs + 'px ' + FONTE_TXT;
    const cap2 = ilhaCap(i) === 1, iC = ilhaNoCap(i), rot = cap2 ? 'Símbolo do Mapa' : 'Fragmento do disco', num = (iC + 1) + '/' + CAPITULOS[ilhaCap(i)].ilhas.length;
    const w1 = ctx.measureText(typeof tr === 'function' ? tr(rot) : rot).width;
    ctx.font = qs + 'px ' + FONTE_NUM; const w2 = ctx.measureText(num).width;
    const ic = qr * 2.3, lx = P.deit ? P.x + P.w * 0.06 : cxp - (ic + w1 + qs * 0.4 + w2) / 2;
    histDisco(lx + qr, quemY, qr, cap2 ? () => true : histTemPeca, vencida ? iC : -1);
    if (!vencida) {   // contorno pulsando na peça que falta
        const a0 = -Math.PI / 2 + iC * Math.PI * 2 / 10, a1 = a0 + Math.PI * 2 / 10;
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
    if (placaPinta(bx, Bt.y, Bt.w, Bt.h)) botaoMarca(bx, Bt.y, Bt.w, Bt.h, 9);   // arte (placas.js)
    else {
    ctx.fillStyle = 'rgba(20,10,4,0.35)'; rrect(bx + 2, Bt.y + 4, Bt.w, Bt.h, 12); ctx.fill();
    const gb = ctx.createLinearGradient(0, Bt.y, 0, Bt.y + Bt.h);
    gb.addColorStop(0, '#B07A44'); gb.addColorStop(1, '#5E381C');
    ctx.fillStyle = gb; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3;
    rrect(bx, Bt.y, Bt.w, Bt.h, 12); ctx.fill(); ctx.stroke(); botaoMarca(bx, Bt.y, Bt.w, Bt.h, 12);
    ctx.strokeStyle = '#E0B341'; ctx.lineWidth = 2; rrect(bx + 4, Bt.y + 4, Bt.w - 8, Bt.h - 8, 9); ctx.stroke();
    }
    ctx.restore();
    let ts = Math.min(24, Bt.h * 0.5);
    ctx.font = ts + 'px ' + FONTE_TXT;
    const tw = ctx.measureText(txt).width;
    if (tw > Bt.w * 0.86) ts *= Bt.w * 0.86 / tw;
    uiTxt(txt, bx + Bt.w / 2, Bt.y + Bt.h / 2 + 1, ts, '#FFE9A8', '#2a1a10', FONTE_TXT, 5);
}

// botão do livrinho no canto do mapa das ilhas (reler a história desbloqueada)
function histBotaoLivro() { return { x: W - 38, y: 42, r: 24 }; }
function histDesenhaBotaoLivro(b) {
    b = b || histBotaoLivro();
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
function histVirar(dir) {
    const L = histLivro;
    if (!L || L.vira) return;
    const para = L.pag + dir;
    if (para < 0) return;
    if (para >= L.pags.length) { histLivroFim(); return; }
    L.vira = { de: L.pag, para: para, t: 0, esp: 0 };
    histJanela(para);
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
// botão "Pular": fecha o livro que abriu sozinho (as páginas continuam no livrinho do mapa). Na última página e na releitura não aparece
function histBotaoPular(G) {
    const L = histLivro;
    if (!L || L.relendo || (L.vira ? L.vira.para : L.pag) >= L.pags.length - 1) return null;
    const w = 128, h = 42, y = G.prev.y + G.prev.r + 18;
    if (y + h <= H - 10) return { x: W / 2 - w / 2, y: y, w: w, h: h };
    return { x: Math.min(W - w - 12, G.next.x + G.next.r + 24), y: G.next.y - h / 2, w: w, h: h };   // tela deitada: ao lado da seta
}
function histLivroFim() { const L = histLivro; if (!L) return; const f = L.fim; histLivro = null; sfx('toque'); if (f) f(); }
function histTap(x, y) {
    const L = histLivro; if (!L) return;
    const G = histGeom();
    if (Math.hypot(x - G.close.x, y - G.close.y) < G.close.r + 12) { histLivroFim(); return; }   // pular
    const P = histBotaoPular(G);
    if (P && x > P.x - 6 && x < P.x + P.w + 6 && y > P.y - 4 && y < P.y + P.h + 8) { histLivroFim(); return; }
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
    ctx.fillStyle = 'rgba(0,0,0,0.72)'; ctx.fillRect(0, 0, W, H); botoesZera();
    const L = histLivro; if (!L) return;
    const G = histGeom(), B = G.B;
    const pCab = L.pags[L.vira ? L.vira.para : L.pag];
    const cabTxt = pCab && pCab.cab ? pCab.cab : HIST_CAB_PROLOGO;
    let cabTam = Math.min(W * 0.09, 36);
    ctx.font = cabTam + 'px ' + FONTE_TXT;
    const cabW = ctx.measureText(typeof tr === 'function' ? tr(cabTxt) : cabTxt).width + 8;
    const cabMax = Math.min(W * 0.92, 2 * (G.close.x - G.close.r - 6 - W / 2));   // não encosta no X
    if (cabW > cabMax) cabTam *= cabMax / cabW;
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
        if (L.vira.t === 0 && !histPronta(L.vira.para) && L.vira.esp < LIVRO_ESPERA) L.vira.esp += dt;   // a folha só vira quando a próxima ilustração chegou
        else L.vira.t += dt;
        const u = Math.min(1, L.vira.t / HIST_VIRA_T), e = u * u * (3 - 2 * u);
        const { de, para } = L.vira, frente = para > de;
        const A = frente ? de : para, Z = frente ? para : de;   // A = a página dupla da esquerda do livro, Z = a seguinte
        // a folha que vira tem a página da direita de A de um lado e a da esquerda de Z do outro (folha.js)
        if (!L.vira.t) { histPagEsq(de, G); histPagDir(de, G); }
        else {
        if (!L.vira.fotos) L.vira.fotos = [folhaFoto(0, G.dir, () => histPagDir(A, G)), folhaFoto(1, G.esq, () => histPagEsq(Z, G))];
        histPagEsq(A, G); histPagDir(Z, G);
        folhaVira(G.dir, frente ? e : 1 - e, L.vira.fotos[0], L.vira.fotos[1]);
        if (u >= 1) { L.pag = para; L.vira = null; }
        }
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
    const P = histBotaoPular(G);
    if (P) histBotaoMadeira(P, 'Pular', true);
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
function histPagEsq(i, G) {
    const p = histLivro.pags[i], R = G.esq, im = histImg(p);
    ctx.save();
    ctx.beginPath(); ctx.rect(R.x, R.y, R.w, R.h); ctx.clip();
    histPapel(R, G);
    if (ilhasOk(im)) {   // zoom da página: corta a margem clara pintada em algumas artes
        const sc = Math.max(R.w / im.naturalWidth, R.h / im.naturalHeight) * (p.zoom || 1), iw = im.naturalWidth * sc, ih = im.naturalHeight * sc;
        ctx.drawImage(im === histImgs[p.img] ? pagViva(im, p.img) : im, R.x + (R.w - iw) * (p.fx != null ? p.fx : 0.5), R.y + (R.h - ih) / 2, iw, ih);   // fx: puxa o corte para o lado (0 = esquerda, 1 = direita)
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
    kraken:     { tinta: 'rgba(15,8,35,0.40)',     clima: 'chuva' },
    medusa:     { tinta: 'rgba(255,190,120,0.10)', clima: 'nevoa' },
    minotauro:  { tinta: 'rgba(120,140,170,0.14)', clima: 'nevoa' },
    ciclope:    { tinta: 'rgba(120,50,20,0.16)',   clima: 'brasas' },
    hidra:      { tinta: 'rgba(40,60,70,0.30)',    clima: 'nevoa' },
    cerbero:    { tinta: 'rgba(50,60,90,0.28)',    clima: 'nevoa' },
    zeus:       { tinta: 'rgba(40,55,85,0.25)',    clima: 'garoa' },
    hades:      { tinta: 'rgba(40,48,60,0.26)',    clima: 'nevoa' },
    ares:       { tinta: 'rgba(90,30,25,0.18)',    clima: 'brasas' },
    afrodite:   { tinta: 'rgba(255,150,130,0.14)', clima: 'nevoa' },
    poseidon:   { tinta: 'rgba(60,150,170,0.10)', clima: 'nevoa' }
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
        case 'neve': chegadaNeve(0.8, 46, 0); break;
        case 'chuva': case 'garoa': { const forte = C.clima === 'chuva';
            if (forte) { const R = chegadaRaioTick(); if (R) climaRaio(R, 0.75); }
            climaChuva(forte ? 0.9 : 0.42, 0); break; }
        case 'bolhas': ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 1.5;
            for (let i = 0; i < 22; i++) { const v = 20 + r(i) * 25, x = r(i + 1) * W + Math.sin(t * 1.5 + i) * 8, y = H - ((r(i + 2) * H + t * v) % (H - mar * 0.9));
                ctx.beginPath(); ctx.arc(x, y, 2 + r(i + 3) * 4, 0, 6.28); ctx.stroke(); } break;
        case 'nevoa':
            climaNevoa(mar - H * 0.14, H * 0.2, 7, 0.62, chegadaNevoaCor(id)); climaNevoa(mar - H * 0.03, H * 0.2, -11, 0.5, chegadaNevoaCor(id)); break;
        case 'brasas':   // fagulhas da forja subindo
            for (let i = 0; i < 26; i++) { const v = 22 + r(i) * 34, f = (r(i + 2) + t * v / (H * 0.9)) % 1, x = r(i + 1) * W + Math.sin(t * 1.1 + i * 2) * 22, y = H * (0.95 - f * 0.9);
                const a = Math.sin(f * 3.14) * (0.55 + 0.45 * Math.sin(t * 6 + i * 1.9));
                ctx.fillStyle = i % 3 ? 'rgba(255,140,50,' + a + ')' : 'rgba(255,215,120,' + a + ')';
                ctx.beginPath(); ctx.arc(x, y, 1.1 + r(i + 3) * 1.7, 0, 6.28); ctx.fill(); } break;
        case 'folhas':
            for (let i = 0; i < 14; i++) { const v = 30 + r(i) * 25, x = (r(i + 1) * W + Math.sin(t + i) * 30) % W, y = (r(i + 2) * H + t * v) % H;
                ctx.save(); ctx.translate(x, y); ctx.rotate(t * (1 + r(i + 3)) + i); chegadaFolha(i, t); ctx.restore(); } break;
        case 'brilhos':
            for (let i = 0; i < 18; i++) { const a = Math.max(0, Math.sin(t * (1.5 + r(i) * 2) + i * 3)); if (a < 0.2) continue;
                const x = r(i + 1) * W, y = mar + r(i + 2) * (H - mar) * 0.5, s = 2 + a * 4;
                ctx.fillStyle = 'rgba(255,230,140,' + a * 0.9 + ')'; ctx.beginPath();
                ctx.moveTo(x, y - s * 2); ctx.lineTo(x + s * 0.5, y); ctx.lineTo(x, y + s * 2); ctx.lineTo(x - s * 0.5, y); ctx.closePath(); ctx.fill();
                ctx.beginPath(); ctx.moveTo(x - s * 2, y); ctx.lineTo(x, y + s * 0.5); ctx.lineTo(x + s * 2, y); ctx.lineTo(x, y - s * 0.5); ctx.closePath(); ctx.fill(); } break;
        case 'faiscas': ctx.lineJoin = 'round';
            for (let i = 0; i < 6; i++) { const ciclo = 1.3 + r(i) * 1.5, k = Math.floor(t / ciclo), f = (t % ciclo) / ciclo; if (f > 0.12) continue;
                const x = r(i * 7 + k) * W, y = mar - 60 + r(i * 3 + k + 1) * 220; ctx.beginPath(); ctx.moveTo(x, y);
                for (let j = 1; j < 5; j++) ctx.lineTo(x + (r(i + j + k) - 0.5) * 30, y + j * 9);
                nevoaBola(ctx, '127,216,255', x, y + 18, 34, 0.35); ctx.strokeStyle = 'rgba(127,216,255,0.3)'; ctx.lineWidth = 6; ctx.stroke(); ctx.strokeStyle = 'rgba(215,242,255,0.95)'; ctx.lineWidth = 1.8; ctx.stroke(); } break;
        case 'notas': ctx.fillStyle = 'rgba(205,170,255,0.55)'; ctx.font = '22px serif'; ctx.textAlign = 'center';
            for (let i = 0; i < 12; i++) { const v = 18 + r(i) * 16, x = r(i + 1) * W + Math.sin(t + i) * 14, y = H - ((r(i + 2) * H + t * v) % H);
                ctx.fillText(i % 2 ? '♪' : '♫', x, y); } break;
        case 'vagalumes':
            for (let i = 0; i < 16; i++) { const x = r(i) * W + Math.sin(t * 0.7 + i * 2) * 30, y = mar - 120 + r(i + 1) * 260 + Math.cos(t * 0.9 + i) * 20, a = 0.35 + 0.65 * Math.max(0, Math.sin(t * 2 + i * 1.7));
                nevoaBola(ctx, '200,255,120', x, y, 9, a); } break;
    }
    ctx.restore();
}

// a parte do clima da ilha que passa na frente do navio (sempre atrás dos barris); some quando o chefe chega
function chegadaFrente() {
    if (!chegadaAtiva() || boss) return;
    const id = ILHAS[ilhaAtual].chefe, C = CHEGADA[id]; if (!C) return;
    ctx.save();
    if (C.clima === 'chuva') { climaChuva(0.85, 1); climaPingos(0.9); }
    else if (C.clima === 'garoa') { climaChuva(0.3, 1); climaPingos(0.4); }
    else if (C.clima === 'neve') chegadaNeve(0.95, 16, 1);
    else if (C.clima === 'nevoa') climaNevoa(H * 0.8, H * 0.2, 16, 0.34, chegadaNevoaCor(id));
    ctx.restore();
}
const chegadaNevoaCor = id => ({ fantasma: '178,226,204', medusa: '246,226,198', hidra: '170,200,190', cerbero: '176,186,214' })[id] || '218,226,234';
// neve em duas distâncias: longe miúda e lenta, perto grande e macia, com o vento mudando de força
function chegadaNeve(a, n, perto) {
    const vento = Math.sin(clock * 0.31) * 14 + Math.sin(clock * 0.13) * 10;
    ctx.fillStyle = 'rgba(255,255,255,' + a + ')'; ctx.beginPath();
    for (let i = 0; i < n; i++) {
        const q = (i * 0.618 + clock * (perto ? 0.085 : 0.045) * (0.8 + (i % 5) * 0.12)), volta = Math.floor(q), v = q - volta, y = v * (H + 40) - 20;
        const x = ((((i * 0.377 + volta * 0.271) % 1) * (W + 60) + v * vento * (perto ? 5 : 2.5) + Math.sin(clock * (0.7 + (i % 3) * 0.2) + i) * (perto ? 16 : 8)) % (W + 60) + W + 60) % (W + 60) - 30, R = perto ? 3 + (i % 4) * 0.8 : 1.1 + (i % 4) * 0.45;
        if (perto) nevoaBola(ctx, '255,255,255', x, y, R * 1.9, a, 0.45); else { ctx.moveTo(x + R, y); ctx.arc(x, y, R, 0, 6.28); }
    }
    ctx.fill();
}
// folha de palmeira girando no vento: contorno escuro e nervura, no traço do jogo
function chegadaFolha(i, t) {
    const v = 0.35 + 0.65 * Math.abs(Math.cos(t * 1.7 + i));            // vira de lado enquanto cai
    ctx.scale(1, v); ctx.fillStyle = i % 3 ? '#5FA043' : '#9DBB4A'; ctx.strokeStyle = 'rgba(30,45,15,0.8)'; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(-8, 0); ctx.quadraticCurveTo(-1, -6, 8, 0); ctx.quadraticCurveTo(-1, 6, -8, 0); ctx.fill(); ctx.stroke();
    ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(5, 0); ctx.stroke();
}
const chegadaRaio = { r: null, prox: 0 };
function chegadaRaioTick() {
    const C = chegadaRaio; if (C.r && (clock - C.r.t > 1.3 || clock < C.r.t)) C.r = null;
    if (C.prox < clock - 1 || C.prox > clock + 14) C.prox = clock + 3 + Math.random() * 4;
    if (clock >= C.prox && !boss && !bossPending) {
        C.r = { t: clock, x: 0.12 + Math.random() * 0.76, y: 0.06 + Math.random() * 0.2 }; C.prox = clock + 6 + Math.random() * 6;
        if (temSom('trovao')) setTimeout(() => sfx('trovao'), 500 + Math.random() * 700);
    }
    return C.r;
}

// ---------- Tutorial da 1ª ilha (2026-12-15) ----------
// Só na 1ª vez ('pirateTutorial'): o 1º barril para no alto, uma mãozinha desenha o símbolo dele no meio da tela
// e nada mais nasce até o jogador estourar esse barril.
const TUT_Y = 0.3;          // altura (fração da tela) onde o 1º barril para e espera (mínimo 148 px: no celular deitado o texto fica embaixo da barra da ilha)
const TUT_TRACO = 1.6;      // segundos que a mãozinha leva para desenhar o símbolo
const TUT_PAUSA = 0.8;      // pausa antes de repetir
let tut = null, tutBravoT = -9;
const TUT_DEDO_X = 0.324;   // onde fica a ponta do dedo na largura da arte
const tutMaoImg = new Image();
function tutFeito() { try { return localStorage.getItem('pirateTutorial') === '1'; } catch (e) { return true; } }
if (!tutFeito()) tutMaoImg.src = 'assets/images/interface/mao-tutorial.png';   // só quem ainda vai ver o tutorial baixa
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
    if (!tut.mostra && tut.alvo.y >= Math.max(H * TUT_Y, 148)) { tut.mostra = true; tut.t = 0; tut.y = tut.alvo.y; sfx('tutorialDica'); }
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
    if (!SYMBOL_PATHS[tut.alvo.sym]) return;
    ctx.save();
    ctx.globalAlpha = Math.min(1, tut.t * 3) * (drawing ? 0.35 : 1);
    const ty = tut.alvo.y - 70, tam = Math.min(W * 0.058, 24);
    uiTxt('Desenhe o símbolo do barril', W / 2, ty, tam, '#FFE9A8', '#2a1a10', FONTE_TXT, 6);
    const box = Math.min(W * 0.5, 190), cy = H * 0.56;
    tutMaoDesenha(tut.alvo.sym, W / 2, cy, box, tut.t);   // o símbolo em tamanho grande, no meio da tela
    uiTxt('em qualquer lugar da tela', W / 2, cy + box / 2 + 34, tam * 0.8, '#F6EBC8', '#2a1a10', FONTE_TXT, 5);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.restore();
}
// a mãozinha desenhando um símbolo dentro de um quadrado (também usada na lição do contra-ataque, terra.js)
function tutMaoDesenha(sym, cx, cy, box, t) {
    const P = SYMBOL_PATHS[sym]; if (!P) return;
    let x0 = 1, x1 = 0, y0 = 1, y1 = 0;
    for (const [x, y] of P) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const esc = box / Math.max(x1 - x0, y1 - y0);
    const pt = k => ({ x: cx + (P[k][0] - (x0 + x1) / 2) * esc, y: cy + (P[k][1] - (y0 + y1) / 2) * esc });
    const ciclo = t % (TUT_TRACO + TUT_PAUSA), u = Math.min(1, ciclo / TUT_TRACO);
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
        if (tutMaoImg.complete && tutMaoImg.naturalWidth) {   // mão do Jasper, inclinada como quem desenha
            const h = Math.min(125, H * 0.17), w = h * tutMaoImg.naturalWidth / tutMaoImg.naturalHeight;
            ctx.save(); ctx.translate(ponta.x, ponta.y); ctx.rotate(-0.35);
            ctx.drawImage(tutMaoImg, -w * TUT_DEDO_X, -h * 0.02, w, h); ctx.restore();
        }
    }
}

const HIST_TR = {
 en: {
  "As Espadas da Essência": "The Swords of Essence",
  "Muito antes do primeiro porto, houve um povo que estudava as forças do mundo. Aprendeu a ouvir o fogo, o mar, a pedra e o vento. E descobriu como prender cada força dentro de uma lâmina. Foram oito. A lenda as chama de Espadas da Essência.": "Long before the first harbor, there was a people who studied the forces of the world. They learned to listen to fire, sea, stone and wind. And they discovered how to bind each force inside a blade. There were eight. Legend calls them the Swords of Essence.",
  "Os séculos passaram e aquele povo foi esquecido. As espadas se espalharam pelo mundo, de mão em mão, de naufrágio em naufrágio. Quem as encontrava via apenas uma lâmina velha. Nenhuma delas despertava.": "Centuries passed, and that people was forgotten. The swords scattered across the world, from hand to hand, from shipwreck to shipwreck. Those who found them saw only an old blade. None of them ever awoke.",
  "Um velho mestre espadarte passou a vida procurando por elas. Reuniu as oito na sua Espadaria e poliu cada uma, noite após noite, à espera de um sinal. \"Nenhuma acendeu na minha mão\", contou ele a Jasper.": "An old swordfish master spent his life searching for them. He gathered all eight in his Swordsmith shop and polished each one, night after night, waiting for a sign. \"Not one ever lit up in my hand,\" he told Jasper.",
  "Então Jasper se aproximou, e as oito lâminas brilharam de uma vez. O mestre olhou para a espada que o rapaz trazia na cintura. \"Não é você que elas reconhecem. É ela. Essa espada é a chave.\" E baixou a voz. \"Quem lhe deu isso?\" Jasper não respondeu.": "Then Jasper stepped closer, and all eight blades shone at once. The master looked at the sword the young man wore at his belt. \"It isn't you they recognize. It's that. That sword is the key.\" And he lowered his voice. \"Who gave you this?\" Jasper did not answer.",
  "Pular": "Skip",
  "Dias depois, encontrou os restos de um antigo naufrágio. No porão, seco como se o mar o respeitasse, havia um mapa com dez ilhas marcadas em tinta vermelha. Ao lado de cada uma, uma anotação curta, numa letra apressada e torta. Parecia estar à espera dele.": "Days later, he came upon the remains of an ancient shipwreck. In the hold, dry as if the sea respected it, lay a map with ten islands marked in red ink. Beside each one, a short note in a hurried, crooked hand. It seemed to be waiting for him.",
  "Quando o navio tomou o rumo das ilhas, o céu escureceu de uma vez. As ondas se ergueram sem vento e a bússola girou sem encontrar o norte. Não era uma tempestade comum.": "When the ship set course for the islands, the sky went dark all at once. The waves rose without wind, and the compass spun without finding north. This was no ordinary storm.",
  "Então a névoa se abriu. Sobre um rochedo, uma silhueta de chapéu observava o navio em silêncio. Jasper piscou, e não havia mais ninguém. À frente, a primeira ilha esperava.": "Then the mist parted. On a rock, a silhouette in a hat watched the ship in silence. Jasper blinked, and there was no one there. Ahead, the first island was waiting.",
  "Do outro lado do Rochedo Verde, Jasper encontrou um velho pirata sentado junto a uma fogueira. \"Mais um garoto com um mapa\", resmungou ele, sem se levantar. \"O último capitão que me disse que sabia o caminho também tinha um.\"": "On the far side of Green Crag, Jasper found an old pirate sitting by a campfire. \"Another boy with a map,\" he grumbled, without getting up. \"The last captain who told me he knew the way had one too.\"",
  "Chamava-se Baltazar. Anos antes, tinha vindo com uma expedição inteira. Certa noite, a tripulação desapareceu: nenhum grito, nenhum sinal de luta, as canecas ainda cheias sobre a mesa. Só ele ficou. \"Entre eles havia um amigo, Archibald\", disse. E não falou mais.": "His name was Baltazar. Years before, he had come with a whole expedition. One night, the crew vanished: not a scream, not a sign of struggle, the mugs still full on the table. Only he remained. \"One of them was a friend, Archibald,\" he said. And he spoke no more.",
  "\"Venha comigo\", disse Jasper. Baltazar olhou para o navio, para o mapa e, por fim, para o rapaz. \"Você vai acabar nos matando.\" Pegou o casaco e subiu a bordo. \"Alguém precisa estar lá para dizer que avisou.\"": "\"Come with me,\" said Jasper. Baltazar looked at the ship, at the map and, finally, at the young man. \"You'll be the death of us.\" He picked up his coat and climbed aboard. \"Someone has to be there to say he warned you.\"",
  "O Sobrevivente": "The Survivor",
  "Atrás do esconderijo do Kraken havia uma porta de pedra, mais antiga do que qualquer porto. No meio dela, um encaixe redondo. O disco serviu como se tivesse acabado de sair dali. A pedra se moveu, e uma luz dourada atravessou a água.": "Behind the Kraken's lair stood a stone door, older than any harbor. In the middle of it, a round socket. The disc fit as if it had only just left it. The stone moved, and a golden light passed through the water.",
  "Muito longe dali, uma vela vermelha com uma rosa bordada rasgava a névoa, rumo ao mesmo horizonte. A capitã daquele navio também tinha um mapa. E não estava nem um pouco feliz com o sumiço de certa adaga. UMA NOVA LENDA AGUARDA ALÉM DO HORIZONTE.": "Far away, a red sail with an embroidered rose cut through the mist, heading for the same horizon. That ship's captain also had a map. And she was not at all happy about the disappearance of a certain dagger. A NEW LEGEND AWAITS BEYOND THE HORIZON.",
  "Jasper cresceu com mapas velhos no colo e a bússola ao lado. Ainda jovem, já era um pirata experiente, conhecido por aceitar as rotas que os outros recusavam. No peito levava um medalhão antigo, com um símbolo que ninguém sabia ler.": "Jasper grew up with old maps on his lap and a compass at his side. Still young, he was already a seasoned pirate, known for taking the routes others refused. On his chest he wore an ancient medallion, bearing a symbol no one could read.",
  "Mas algo estava errado com o mar. Navios sumiam sem deixar rastro. Bússolas giravam como se estivessem com medo. Os velhos marinheiros diziam que o oceano estava inquieto. Os mais velhos não diziam nada.": "But something was wrong with the sea. Ships vanished without a trace. Compasses spun as if they were afraid. The old sailors said the ocean was restless. The oldest ones said nothing at all.",
  "Em Porto Sereno, só se falava das Ilhas Amaldiçoadas: uma sereia que afundava navios cantando, um capitão que navegava depois de morto e algo enorme se mexendo lá no fundo. \"Alguém precisa ir até lá\", disse Jasper. \"Alguém vai\", riu um velho. \"Alguém que não volta.\"": "In Serene Harbor, all the talk was of the Cursed Isles: a mermaid who sank ships with her singing, a captain who sailed on after death, and something huge stirring down in the deep. \"Someone has to go out there,\" said Jasper. \"Someone will,\" laughed an old man. \"Someone who won't come back.\"",
  "Jasper pregou um aviso no cais: \"Procura-se tripulação.\" Ao anoitecer, o papel continuava lá, sozinho, batendo ao vento.": "Jasper nailed a notice to the dock: \"Crew wanted.\" By nightfall the paper was still there, alone, flapping in the wind.",
  "Ao amanhecer, içou as velas sozinho. Do cais, os pescadores balançavam a cabeça. Ele tirou o chapéu e gritou o seu velho lema: \"Grandes tesouros exigem grandes sacrifícios!\"": "At dawn, he hoisted the sails alone. From the dock, the fishermen shook their heads. He took off his hat and shouted his old motto: \"Great treasures demand great sacrifices!\"",
  "Mesmo derrotada, a Bruxa Vodu ria no meio de seus bonecos, apontando o dedo comprido para Jasper. \"Você acha que fui eu quem amaldiçoou estes mares, pirata? Eu só escuto o que o oceano sussurra. E, ultimamente, ele não para de falar.\"": "Even in defeat, the Voodoo Witch laughed among her dolls, pointing a long finger at Jasper. \"You think I'm the one who cursed these seas, pirate? I only listen to what the ocean whispers. And lately, it won't stop talking.\"",
  "Ela jogou ossos e conchas no caldeirão. Da fumaça verde surgiu uma visão: templos de mármore no fundo do mar, colunas cobertas de algas e olhos antigos se abrindo na escuridão. Olhos que já dormiam antes de existir o primeiro navio.": "She tossed bones and shells into the cauldron. From the green smoke rose a vision: marble temples at the bottom of the sea, columns covered in seaweed, and ancient eyes opening in the dark. Eyes that were already asleep before the first ship ever sailed.",
  "Depois pegou o boneco de Jasper e correu o dedo pelas linhas costuradas nele. \"Engraçado. Seu fio tem um nó onde não devia ter nó nenhum.\" Sorriu. \"E tem um fio vermelho chegando. Teimoso como você.\" \"Eu não tenho fio nenhum\", disse Jasper. \"Todos dizem isso\", riu a Bruxa. \"Até alguém puxar.\"": "Then she picked up Jasper's doll and ran her finger along its stitches. \"Funny. Your thread has a knot where there shouldn't be any knot at all.\" She smiled. \"And there's a red thread coming. Stubborn, like you.\" \"I don't have any thread,\" said Jasper. \"Everyone says that,\" laughed the Witch. \"Until someone pulls.\"",
  "\"As criaturas destas ilhas não são a maldição, pirata. São como bichos antes da tempestade: sentem o que vem. Desça ao abismo. O Kraken guarda a última peça do disco... e algumas respostas que você não vai gostar de ouvir.\"": "\"The creatures of these islands aren't the curse, pirate. They're like animals before a storm: they feel what's coming. Go down into the abyss. The Kraken guards the last piece of the disc... and a few answers you won't like to hear.\"",
  "O Kraken afundou de volta para as profundezas, e um silêncio enorme tomou conta do oceano. As nuvens se abriram. Pela primeira vez em muito tempo, o mar das Ilhas Amaldiçoadas ficou calmo.": "The Kraken sank back into the depths, and a vast silence fell over the ocean. The clouds parted. For the first time in a long while, the sea of the Cursed Isles was calm.",
  "Jasper encaixou a última peça. As gravuras acenderam uma a uma: a mulher de serpentes, o labirinto, o olho, a hidra, o cão, o raio, o elmo, a lança, a concha e, no centro, o tridente.": "Jasper fitted the last piece. The engravings lit up one by one: the serpent-haired woman, the labyrinth, the eye, the hydra, the hound, the lightning bolt, the helmet, the spear, the shell and, in the center, the trident.",
  "Do disco ergueu-se um mapa diferente de qualquer outro: templos de mármore, uma montanha coroada de raios, um oceano inteiro de águas luminosas. No centro, uma inscrição: \"O Mapa dos Deuses\".": "From the disc rose a map unlike any other: marble temples, a mountain crowned with lightning, a whole ocean of glowing waters. In the center, an inscription: \"The Map of the Gods\".",
  "Naquela noite, Jasper e Baltazar ficaram no convés, olhando a passagem brilhar. \"Archibald daria um braço para ver isto\", disse o velho. Foi a primeira vez que sorriu. Ao amanhecer, os dois içaram as velas.": "That night, Jasper and Baltazar stayed on deck, watching the passage glow. \"Archibald would give an arm to see this,\" said the old man. It was the first time he smiled. At dawn, the two of them hoisted the sails.",
  "No alto de um rochedo, uma figura de chapéu observava o pequeno navio partir. O Viajante ficou ali até as velas virarem um ponto no horizonte. \"Grandes tesouros exigem grandes sacrifícios\", murmurou, quase sorrindo. Ninguém ouviu.": "High on a cliff, a figure in a hat watched the little ship depart. The Traveler stayed there until the sails became a dot on the horizon. \"Great treasures demand great sacrifices,\" he murmured, almost smiling. No one heard.",
  "Além da passagem, onde os mitos não são lendas, o Oceano dos Deuses esperava. Jasper ainda não sabia que alguém, em algum lugar daquele mar, procurava uma adaga com uma rosa entalhada no cabo.": "Beyond the passage, where myths are not legends, the Ocean of the Gods was waiting. Jasper didn't know yet that someone, somewhere on that sea, was looking for a dagger with a rose carved on its hilt.",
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
  "Diário de bordo. O tubarão fugiu para o fundo, olhando para alguma coisa ainda maior do que ele. Baltazar viu o mesmo que eu. \"Quando os dentes fogem, garoto, a gente devia fugir junto.\" Não fugimos. O quarto fragmento mostra uma serpente de muitas cabeças.": "Ship's log. The shark fled into the deep, looking at something even bigger than itself. Baltazar saw the same thing I did. \"When the teeth run away, boy, we ought to run with them.\" We didn't run. The fourth fragment shows a serpent with many heads.",
  "Ele guarda o que não entende. Olhe além do ouro.": "He guards what he doesn't understand. Look past the gold.",
  "Uma praia coberta de moedas e pedras preciosas, guardada por um caranguejo do tamanho de uma casa. Na areia, pegadas de bota ainda frescas. Alguém chegou aqui antes de Jasper.": "A beach covered in coins and gemstones, guarded by a crab the size of a house. In the sand, boot prints still fresh. Someone got here before Jasper.",
  "Diário de bordo. No meio de tanto ouro, o maior tesouro do caranguejo era um pedaço de bronze com um cão de três cabeças. Achei também uma adaga cravada na areia, com uma rosa entalhada no cabo. Baltazar me mandou deixá-la onde estava. Fiquei com ela.": "Ship's log. Amid all that gold, the crab's greatest treasure was a piece of bronze showing a three-headed dog. I also found a dagger stuck in the sand, with a rose carved on its hilt. Baltazar told me to leave it where it was. I kept it.",
  "Ela não ataca por maldade. Está com medo. Você também estaria.": "She doesn't attack out of malice. She's scared. You would be too.",
  "As águas brilham como se o céu tivesse caído no oceano. Uma enguia gigante transformou a região numa armadilha de descargas, e cada relâmpago que sobe da água parece um grito.": "The waters glow as if the sky had fallen into the ocean. A giant eel has turned the area into a trap of electric shocks, and every flash that rises from the water seems like a scream.",
  "Diário de bordo. As faíscas se apagaram, e eu entendi: a enguia não estava caçando. Estava se escondendo de algo que vem das profundezas. Já são seis criaturas assustadas, e nenhuma quer me dizer de quê. O fragmento da toca dela mostra um raio. Que surpresa.": "Ship's log. The sparks died out, and I understood: the eel wasn't hunting. She was hiding from something coming up from the depths. That's six frightened creatures now, and none of them will tell me of what. The fragment in her den shows a lightning bolt. What a surprise.",
  "Não acompanhe o ritmo dele. Nem com o pé.": "Don't follow his rhythm. Not even with your foot.",
  "Nas profundezas existe um salão onde a música nunca termina. O Músico Fantasma rege uma orquestra de fantasmas, e quem escuta tempo demais esquece o caminho de volta à superfície.": "In the depths lies a hall where the music never ends. The Ghost Musician conducts an orchestra of ghosts, and whoever listens too long forgets the way back to the surface.",
  "Diário de bordo. Antes da última nota, o Músico parou e me encarou. \"Curioso. Sua alma ecoa duas vezes, como se já tivesse passado por este salão.\" Nunca estive aqui. Baltazar não riu, e isso me preocupou mais do que a frase. O fragmento mostra um elmo e uma porta que desce para debaixo da terra.": "Ship's log. Before the last note, the Musician stopped and stared at me. \"Curious. Your soul echoes twice, as if it had passed through this hall before.\" I've never been here. Baltazar didn't laugh, and that worried me more than the words. The fragment shows a helmet and a door leading down beneath the earth.",
  "Você odeia frio. Leve o casaco grosso. E não a machuque mais que o necessário.": "You hate the cold. Bring the thick coat. And don't hurt her more than you must.",
  "No Mar Gelado vive a Baleia Branca, uma lenda mais antiga que qualquer navio. Ela não ataca por maldade, mas não deixa ninguém atravessar as suas águas.": "In the Frozen Sea lives the White Whale, a legend older than any ship. She doesn't attack out of malice, but she lets no one cross her waters.",
  "Diário de bordo. A Baleia Branca mergulhou em paz e deixou um fragmento boiando entre o gelo: uma lança cruzada com um escudo. Ao longe, na névoa, a mesma silhueta de chapéu nos observava. Desta vez Baltazar também a viu. Quando viramos o navio, já tinha sumido.": "Ship's log. The White Whale dove in peace and left a fragment floating among the ice: a spear crossed with a shield. Far off in the mist, the same silhouette in a hat was watching us. This time Baltazar saw it too. By the time we turned the ship, it was gone.",
  "Ela vai dizer coisas sobre você. Algumas são verdade.": "She'll say things about you. Some of them are true.",
  "No Pântano das Velas vive a Bruxa Vodu, que conhece forças antigas e escuta o que o oceano sussurra. Dizem que ela já costurou um boneco com a cara de Jasper, e que os alfinetes estão separados.": "In Candle Swamp lives the Voodoo Witch, who knows ancient forces and listens to what the ocean whispers. They say she has already stitched a doll with Jasper's face, and the pins are ready.",
  "Diário de bordo. A Bruxa perdeu e riu como se tivesse ganhado. Entregou o fragmento escondido num boneco, uma concha aberta com uma pérola, e disse que queria me mostrar uma coisa. Eu devia recusar. Não vou recusar.": "Ship's log. The Witch lost and laughed as if she had won. She handed over the fragment hidden in a doll, an open shell with a pearl, and said she wanted to show me something. I should say no. I'm not going to say no.",
  "Ele foi o primeiro a acordar. Não deixe as conchas se fecharem.": "He was the first to wake. Don't let the shells close.",
  "Todas as pistas descem para o mesmo lugar. No Abismo Sem Fundo, onde só pérolas gigantes iluminam a escuridão, o Kraken guarda a última peça do disco. Daqui não existe volta fácil.": "Every clue leads down to the same place. In the Bottomless Abyss, where only giant pearls light the darkness, the Kraken guards the last piece of the disc. There is no easy way back from here.",
  "Diário de bordo. Vencemos o Kraken. Vou escrever de novo para acreditar: vencemos o Kraken. A última peça brilha na minha mão, com um tridente no centro. Atrás do esconderijo dele, há uma parede que não foi feita pelo mar.": "Ship's log. We beat the Kraken. I'll write it again so I believe it: we beat the Kraken. The last piece glows in my hand, with a trident at its center. Behind its lair, there is a wall the sea did not make.",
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
  "As Espadas da Essência": "Las Espadas de la Esencia",
  "Muito antes do primeiro porto, houve um povo que estudava as forças do mundo. Aprendeu a ouvir o fogo, o mar, a pedra e o vento. E descobriu como prender cada força dentro de uma lâmina. Foram oito. A lenda as chama de Espadas da Essência.": "Mucho antes del primer puerto, hubo un pueblo que estudiaba las fuerzas del mundo. Aprendió a escuchar el fuego, el mar, la piedra y el viento. Y descubrió cómo encerrar cada fuerza dentro de una hoja. Fueron ocho. La leyenda las llama Espadas de la Esencia.",
  "Os séculos passaram e aquele povo foi esquecido. As espadas se espalharam pelo mundo, de mão em mão, de naufrágio em naufrágio. Quem as encontrava via apenas uma lâmina velha. Nenhuma delas despertava.": "Pasaron los siglos y aquel pueblo fue olvidado. Las espadas se dispersaron por el mundo, de mano en mano, de naufragio en naufragio. Quien las encontraba veía solo una hoja vieja. Ninguna de ellas despertaba.",
  "Um velho mestre espadarte passou a vida procurando por elas. Reuniu as oito na sua Espadaria e poliu cada uma, noite após noite, à espera de um sinal. \"Nenhuma acendeu na minha mão\", contou ele a Jasper.": "Un viejo maestro pez espada pasó la vida buscándolas. Reunió las ocho en su Espadería y pulió cada una, noche tras noche, a la espera de una señal. \"Ninguna se encendió en mi mano\", le contó a Jasper.",
  "Então Jasper se aproximou, e as oito lâminas brilharam de uma vez. O mestre olhou para a espada que o rapaz trazia na cintura. \"Não é você que elas reconhecem. É ela. Essa espada é a chave.\" E baixou a voz. \"Quem lhe deu isso?\" Jasper não respondeu.": "Entonces Jasper se acercó, y las ocho hojas brillaron a la vez. El maestro miró la espada que el muchacho llevaba al cinto. \"No es a ti a quien reconocen. Es a ella. Esa espada es la llave.\" Y bajó la voz. \"¿Quién te dio esto?\" Jasper no respondió.",
  "Pular": "Saltar",
  "Dias depois, encontrou os restos de um antigo naufrágio. No porão, seco como se o mar o respeitasse, havia um mapa com dez ilhas marcadas em tinta vermelha. Ao lado de cada uma, uma anotação curta, numa letra apressada e torta. Parecia estar à espera dele.": "Días después, encontró los restos de un antiguo naufragio. En la bodega, seco como si el mar lo respetara, había un mapa con diez islas marcadas en tinta roja. Junto a cada una, una nota breve, con letra apresurada y torcida. Parecía estar esperándolo.",
  "Quando o navio tomou o rumo das ilhas, o céu escureceu de uma vez. As ondas se ergueram sem vento e a bússola girou sem encontrar o norte. Não era uma tempestade comum.": "Cuando el barco puso rumbo a las islas, el cielo se oscureció de golpe. Las olas se alzaron sin viento y la brújula giró sin encontrar el norte. No era una tormenta común.",
  "Então a névoa se abriu. Sobre um rochedo, uma silhueta de chapéu observava o navio em silêncio. Jasper piscou, e não havia mais ninguém. À frente, a primeira ilha esperava.": "Entonces la niebla se abrió. Sobre un peñasco, una silueta con sombrero observaba el barco en silencio. Jasper parpadeó, y ya no había nadie. Al frente, la primera isla esperaba.",
  "Do outro lado do Rochedo Verde, Jasper encontrou um velho pirata sentado junto a uma fogueira. \"Mais um garoto com um mapa\", resmungou ele, sem se levantar. \"O último capitão que me disse que sabia o caminho também tinha um.\"": "Al otro lado del Peñasco Verde, Jasper encontró a un viejo pirata sentado junto a una hoguera. \"Otro muchacho con un mapa\", refunfuñó, sin levantarse. \"El último capitán que me dijo que sabía el camino también tenía uno.\"",
  "Chamava-se Baltazar. Anos antes, tinha vindo com uma expedição inteira. Certa noite, a tripulação desapareceu: nenhum grito, nenhum sinal de luta, as canecas ainda cheias sobre a mesa. Só ele ficou. \"Entre eles havia um amigo, Archibald\", disse. E não falou mais.": "Se llamaba Baltazar. Años antes había llegado con toda una expedición. Cierta noche, la tripulación desapareció: ni un grito, ni una señal de lucha, las jarras aún llenas sobre la mesa. Solo quedó él. \"Entre ellos había un amigo, Archibald\", dijo. Y no habló más.",
  "\"Venha comigo\", disse Jasper. Baltazar olhou para o navio, para o mapa e, por fim, para o rapaz. \"Você vai acabar nos matando.\" Pegou o casaco e subiu a bordo. \"Alguém precisa estar lá para dizer que avisou.\"": "\"Ven conmigo\", dijo Jasper. Baltazar miró el barco, el mapa y, por fin, al muchacho. \"Vas a acabar matándonos.\" Tomó su abrigo y subió a bordo. \"Alguien tiene que estar allí para decir que lo advirtió.\"",
  "O Sobrevivente": "El Superviviente",
  "Atrás do esconderijo do Kraken havia uma porta de pedra, mais antiga do que qualquer porto. No meio dela, um encaixe redondo. O disco serviu como se tivesse acabado de sair dali. A pedra se moveu, e uma luz dourada atravessou a água.": "Detrás de la guarida del Kraken había una puerta de piedra, más antigua que cualquier puerto. En medio, un encaje redondo. El disco entró como si acabara de salir de allí. La piedra se movió, y una luz dorada atravesó el agua.",
  "Muito longe dali, uma vela vermelha com uma rosa bordada rasgava a névoa, rumo ao mesmo horizonte. A capitã daquele navio também tinha um mapa. E não estava nem um pouco feliz com o sumiço de certa adaga. UMA NOVA LENDA AGUARDA ALÉM DO HORIZONTE.": "Muy lejos de allí, una vela roja con una rosa bordada rasgaba la niebla, rumbo al mismo horizonte. La capitana de aquel barco también tenía un mapa. Y no estaba nada contenta con la desaparición de cierta daga. UNA NUEVA LEYENDA AGUARDA MÁS ALLÁ DEL HORIZONTE.",
  "Jasper cresceu com mapas velhos no colo e a bússola ao lado. Ainda jovem, já era um pirata experiente, conhecido por aceitar as rotas que os outros recusavam. No peito levava um medalhão antigo, com um símbolo que ninguém sabia ler.": "Jasper creció con mapas viejos en el regazo y la brújula al lado. Aún joven, ya era un pirata experimentado, conocido por aceptar las rutas que los demás rechazaban. En el pecho llevaba un medallón antiguo, con un símbolo que nadie sabía leer.",
  "Mas algo estava errado com o mar. Navios sumiam sem deixar rastro. Bússolas giravam como se estivessem com medo. Os velhos marinheiros diziam que o oceano estava inquieto. Os mais velhos não diziam nada.": "Pero algo andaba mal con el mar. Los barcos desaparecían sin dejar rastro. Las brújulas giraban como si tuvieran miedo. Los viejos marineros decían que el océano estaba inquieto. Los más viejos no decían nada.",
  "Em Porto Sereno, só se falava das Ilhas Amaldiçoadas: uma sereia que afundava navios cantando, um capitão que navegava depois de morto e algo enorme se mexendo lá no fundo. \"Alguém precisa ir até lá\", disse Jasper. \"Alguém vai\", riu um velho. \"Alguém que não volta.\"": "En Puerto Sereno solo se hablaba de las Islas Malditas: una sirena que hundía barcos cantando, un capitán que navegaba después de muerto y algo enorme moviéndose allá en el fondo. \"Alguien tiene que ir allí\", dijo Jasper. \"Alguien irá\", rió un viejo. \"Alguien que no vuelve.\"",
  "Jasper pregou um aviso no cais: \"Procura-se tripulação.\" Ao anoitecer, o papel continuava lá, sozinho, batendo ao vento.": "Jasper clavó un aviso en el muelle: \"Se busca tripulación.\" Al anochecer, el papel seguía allí, solo, agitándose al viento.",
  "Ao amanhecer, içou as velas sozinho. Do cais, os pescadores balançavam a cabeça. Ele tirou o chapéu e gritou o seu velho lema: \"Grandes tesouros exigem grandes sacrifícios!\"": "Al amanecer, izó las velas solo. Desde el muelle, los pescadores negaban con la cabeza. Él se quitó el sombrero y gritó su viejo lema: \"¡Los grandes tesoros exigen grandes sacrificios!\"",
  "Mesmo derrotada, a Bruxa Vodu ria no meio de seus bonecos, apontando o dedo comprido para Jasper. \"Você acha que fui eu quem amaldiçoou estes mares, pirata? Eu só escuto o que o oceano sussurra. E, ultimamente, ele não para de falar.\"": "Aun derrotada, la Bruja Vudú reía entre sus muñecos, señalando a Jasper con su dedo largo. \"¿Crees que fui yo quien maldijo estos mares, pirata? Yo solo escucho lo que el océano susurra. Y últimamente no para de hablar.\"",
  "Ela jogou ossos e conchas no caldeirão. Da fumaça verde surgiu uma visão: templos de mármore no fundo do mar, colunas cobertas de algas e olhos antigos se abrindo na escuridão. Olhos que já dormiam antes de existir o primeiro navio.": "Echó huesos y conchas en el caldero. Del humo verde surgió una visión: templos de mármol en el fondo del mar, columnas cubiertas de algas y ojos antiguos abriéndose en la oscuridad. Ojos que ya dormían antes de que existiera el primer barco.",
  "Depois pegou o boneco de Jasper e correu o dedo pelas linhas costuradas nele. \"Engraçado. Seu fio tem um nó onde não devia ter nó nenhum.\" Sorriu. \"E tem um fio vermelho chegando. Teimoso como você.\" \"Eu não tenho fio nenhum\", disse Jasper. \"Todos dizem isso\", riu a Bruxa. \"Até alguém puxar.\"": "Luego tomó el muñeco de Jasper y pasó el dedo por sus costuras. \"Qué curioso. Tu hilo tiene un nudo donde no debería haber ningún nudo.\" Sonrió. \"Y viene un hilo rojo. Terco como tú.\" \"Yo no tengo ningún hilo\", dijo Jasper. \"Todos dicen eso\", rió la Bruja. \"Hasta que alguien tira.\"",
  "\"As criaturas destas ilhas não são a maldição, pirata. São como bichos antes da tempestade: sentem o que vem. Desça ao abismo. O Kraken guarda a última peça do disco... e algumas respostas que você não vai gostar de ouvir.\"": "\"Las criaturas de estas islas no son la maldición, pirata. Son como animales antes de la tormenta: sienten lo que viene. Baja al abismo. El Kraken guarda la última pieza del disco... y algunas respuestas que no te gustará oír.\"",
  "O Kraken afundou de volta para as profundezas, e um silêncio enorme tomou conta do oceano. As nuvens se abriram. Pela primeira vez em muito tempo, o mar das Ilhas Amaldiçoadas ficou calmo.": "El Kraken se hundió de nuevo en las profundidades, y un silencio enorme se apoderó del océano. Las nubes se abrieron. Por primera vez en mucho tiempo, el mar de las Islas Malditas quedó en calma.",
  "Jasper encaixou a última peça. As gravuras acenderam uma a uma: a mulher de serpentes, o labirinto, o olho, a hidra, o cão, o raio, o elmo, a lança, a concha e, no centro, o tridente.": "Jasper encajó la última pieza. Los grabados se encendieron uno a uno: la mujer de serpientes, el laberinto, el ojo, la hidra, el perro, el rayo, el yelmo, la lanza, la concha y, en el centro, el tridente.",
  "Do disco ergueu-se um mapa diferente de qualquer outro: templos de mármore, uma montanha coroada de raios, um oceano inteiro de águas luminosas. No centro, uma inscrição: \"O Mapa dos Deuses\".": "Del disco se alzó un mapa distinto a cualquier otro: templos de mármol, una montaña coronada de rayos, un océano entero de aguas luminosas. En el centro, una inscripción: \"El Mapa de los Dioses\".",
  "Naquela noite, Jasper e Baltazar ficaram no convés, olhando a passagem brilhar. \"Archibald daria um braço para ver isto\", disse o velho. Foi a primeira vez que sorriu. Ao amanhecer, os dois içaram as velas.": "Aquella noche, Jasper y Baltazar se quedaron en cubierta, mirando brillar el pasaje. \"Archibald daría un brazo por ver esto\", dijo el viejo. Fue la primera vez que sonrió. Al amanecer, los dos izaron las velas.",
  "No alto de um rochedo, uma figura de chapéu observava o pequeno navio partir. O Viajante ficou ali até as velas virarem um ponto no horizonte. \"Grandes tesouros exigem grandes sacrifícios\", murmurou, quase sorrindo. Ninguém ouviu.": "En lo alto de un peñasco, una figura con sombrero observaba partir al pequeño barco. El Viajero se quedó allí hasta que las velas fueron un punto en el horizonte. \"Los grandes tesoros exigen grandes sacrificios\", murmuró, casi sonriendo. Nadie lo oyó.",
  "Além da passagem, onde os mitos não são lendas, o Oceano dos Deuses esperava. Jasper ainda não sabia que alguém, em algum lugar daquele mar, procurava uma adaga com uma rosa entalhada no cabo.": "Más allá del pasaje, donde los mitos no son leyendas, el Océano de los Dioses esperaba. Jasper aún no sabía que alguien, en algún lugar de aquel mar, buscaba una daga con una rosa tallada en la empuñadura.",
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
  "Diário de bordo. O tubarão fugiu para o fundo, olhando para alguma coisa ainda maior do que ele. Baltazar viu o mesmo que eu. \"Quando os dentes fogem, garoto, a gente devia fugir junto.\" Não fugimos. O quarto fragmento mostra uma serpente de muitas cabeças.": "Diario de a bordo. El tiburón huyó al fondo, mirando algo todavía más grande que él. Baltazar vio lo mismo que yo. \"Cuando los dientes huyen, muchacho, deberíamos huir con ellos.\" No huimos. El cuarto fragmento muestra una serpiente de muchas cabezas.",
  "Ele guarda o que não entende. Olhe além do ouro.": "Guarda lo que no entiende. Mira más allá del oro.",
  "Uma praia coberta de moedas e pedras preciosas, guardada por um caranguejo do tamanho de uma casa. Na areia, pegadas de bota ainda frescas. Alguém chegou aqui antes de Jasper.": "Una playa cubierta de monedas y piedras preciosas, custodiada por un cangrejo del tamaño de una casa. En la arena, huellas de botas todavía frescas. Alguien llegó aquí antes que Jasper.",
  "Diário de bordo. No meio de tanto ouro, o maior tesouro do caranguejo era um pedaço de bronze com um cão de três cabeças. Achei também uma adaga cravada na areia, com uma rosa entalhada no cabo. Baltazar me mandou deixá-la onde estava. Fiquei com ela.": "Diario de a bordo. Entre tanto oro, el mayor tesoro del cangrejo era un trozo de bronce con un perro de tres cabezas. También encontré una daga clavada en la arena, con una rosa tallada en la empuñadura. Baltazar me dijo que la dejara donde estaba. Me la quedé.",
  "Ela não ataca por maldade. Está com medo. Você também estaria.": "No ataca por maldad. Tiene miedo. Tú también lo tendrías.",
  "As águas brilham como se o céu tivesse caído no oceano. Uma enguia gigante transformou a região numa armadilha de descargas, e cada relâmpago que sobe da água parece um grito.": "Las aguas brillan como si el cielo hubiera caído al océano. Una anguila gigante convirtió la región en una trampa de descargas, y cada relámpago que sube del agua parece un grito.",
  "Diário de bordo. As faíscas se apagaram, e eu entendi: a enguia não estava caçando. Estava se escondendo de algo que vem das profundezas. Já são seis criaturas assustadas, e nenhuma quer me dizer de quê. O fragmento da toca dela mostra um raio. Que surpresa.": "Diario de a bordo. Las chispas se apagaron y lo entendí: la anguila no estaba cazando. Se escondía de algo que viene de las profundidades. Ya son seis criaturas asustadas, y ninguna quiere decirme de qué. El fragmento de su cueva muestra un rayo. Qué sorpresa.",
  "Não acompanhe o ritmo dele. Nem com o pé.": "No sigas su ritmo. Ni siquiera con el pie.",
  "Nas profundezas existe um salão onde a música nunca termina. O Músico Fantasma rege uma orquestra de fantasmas, e quem escuta tempo demais esquece o caminho de volta à superfície.": "En las profundidades existe un salón donde la música nunca termina. El Músico Fantasma dirige una orquesta de fantasmas, y quien escucha demasiado tiempo olvida el camino de vuelta a la superficie.",
  "Diário de bordo. Antes da última nota, o Músico parou e me encarou. \"Curioso. Sua alma ecoa duas vezes, como se já tivesse passado por este salão.\" Nunca estive aqui. Baltazar não riu, e isso me preocupou mais do que a frase. O fragmento mostra um elmo e uma porta que desce para debaixo da terra.": "Diario de a bordo. Antes de la última nota, el Músico se detuvo y me miró fijamente. \"Curioso. Tu alma resuena dos veces, como si ya hubiera pasado por este salón.\" Nunca he estado aquí. Baltazar no se rió, y eso me preocupó más que la frase. El fragmento muestra un yelmo y una puerta que baja bajo la tierra.",
  "Você odeia frio. Leve o casaco grosso. E não a machuque mais que o necessário.": "Odias el frío. Lleva el abrigo grueso. Y no la lastimes más de lo necesario.",
  "No Mar Gelado vive a Baleia Branca, uma lenda mais antiga que qualquer navio. Ela não ataca por maldade, mas não deixa ninguém atravessar as suas águas.": "En el Mar Helado vive la Ballena Blanca, una leyenda más antigua que cualquier barco. No ataca por maldad, pero no deja que nadie cruce sus aguas.",
  "Diário de bordo. A Baleia Branca mergulhou em paz e deixou um fragmento boiando entre o gelo: uma lança cruzada com um escudo. Ao longe, na névoa, a mesma silhueta de chapéu nos observava. Desta vez Baltazar também a viu. Quando viramos o navio, já tinha sumido.": "Diario de a bordo. La Ballena Blanca se sumergió en paz y dejó un fragmento flotando entre el hielo: una lanza cruzada con un escudo. A lo lejos, en la niebla, la misma silueta con sombrero nos observaba. Esta vez Baltazar también la vio. Cuando giramos el barco, ya había desaparecido.",
  "Ela vai dizer coisas sobre você. Algumas são verdade.": "Dirá cosas sobre ti. Algunas son verdad.",
  "No Pântano das Velas vive a Bruxa Vodu, que conhece forças antigas e escuta o que o oceano sussurra. Dizem que ela já costurou um boneco com a cara de Jasper, e que os alfinetes estão separados.": "En el Pantano de las Velas vive la Bruja Vudú, que conoce fuerzas antiguas y escucha lo que el océano susurra. Dicen que ya cosió un muñeco con la cara de Jasper, y que los alfileres están listos.",
  "Diário de bordo. A Bruxa perdeu e riu como se tivesse ganhado. Entregou o fragmento escondido num boneco, uma concha aberta com uma pérola, e disse que queria me mostrar uma coisa. Eu devia recusar. Não vou recusar.": "Diario de a bordo. La Bruja perdió y se rió como si hubiera ganado. Me entregó el fragmento escondido en un muñeco, una concha abierta con una perla, y dijo que quería mostrarme algo. Debería negarme. No voy a negarme.",
  "Ele foi o primeiro a acordar. Não deixe as conchas se fecharem.": "Fue el primero en despertar. No dejes que las conchas se cierren.",
  "Todas as pistas descem para o mesmo lugar. No Abismo Sem Fundo, onde só pérolas gigantes iluminam a escuridão, o Kraken guarda a última peça do disco. Daqui não existe volta fácil.": "Todas las pistas bajan al mismo lugar. En el Abismo Sin Fondo, donde solo perlas gigantes iluminan la oscuridad, el Kraken guarda la última pieza del disco. De aquí no hay vuelta fácil.",
  "Diário de bordo. Vencemos o Kraken. Vou escrever de novo para acreditar: vencemos o Kraken. A última peça brilha na minha mão, com um tridente no centro. Atrás do esconderijo dele, há uma parede que não foi feita pelo mar.": "Diario de a bordo. Vencimos al Kraken. Lo escribo otra vez para creérmelo: vencimos al Kraken. La última pieza brilla en mi mano, con un tridente en el centro. Detrás de su guarida hay una pared que no hizo el mar.",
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
  "As Espadas da Essência": "Le Spade dell'Essenza",
  "Muito antes do primeiro porto, houve um povo que estudava as forças do mundo. Aprendeu a ouvir o fogo, o mar, a pedra e o vento. E descobriu como prender cada força dentro de uma lâmina. Foram oito. A lenda as chama de Espadas da Essência.": "Molto prima del primo porto, ci fu un popolo che studiava le forze del mondo. Imparò ad ascoltare il fuoco, il mare, la pietra e il vento. E scoprì come racchiudere ogni forza dentro una lama. Furono otto. La leggenda le chiama Spade dell'Essenza.",
  "Os séculos passaram e aquele povo foi esquecido. As espadas se espalharam pelo mundo, de mão em mão, de naufrágio em naufrágio. Quem as encontrava via apenas uma lâmina velha. Nenhuma delas despertava.": "I secoli passarono e quel popolo fu dimenticato. Le spade si sparsero per il mondo, di mano in mano, di naufragio in naufragio. Chi le trovava vedeva soltanto una vecchia lama. Nessuna di loro si risvegliava.",
  "Um velho mestre espadarte passou a vida procurando por elas. Reuniu as oito na sua Espadaria e poliu cada uma, noite após noite, à espera de um sinal. \"Nenhuma acendeu na minha mão\", contou ele a Jasper.": "Un vecchio maestro pesce spada passò la vita a cercarle. Le riunì tutte e otto nella sua Spaderia e lucidò ognuna, notte dopo notte, in attesa di un segno. \"Nessuna si è accesa nella mia mano\", raccontò a Jasper.",
  "Então Jasper se aproximou, e as oito lâminas brilharam de uma vez. O mestre olhou para a espada que o rapaz trazia na cintura. \"Não é você que elas reconhecem. É ela. Essa espada é a chave.\" E baixou a voz. \"Quem lhe deu isso?\" Jasper não respondeu.": "Allora Jasper si avvicinò, e le otto lame brillarono tutte insieme. Il maestro guardò la spada che il ragazzo portava alla cintura. \"Non è te che riconoscono. È lei. Quella spada è la chiave.\" E abbassò la voce. \"Chi te l'ha data?\" Jasper non rispose.",
  "Pular": "Salta",
  "Dias depois, encontrou os restos de um antigo naufrágio. No porão, seco como se o mar o respeitasse, havia um mapa com dez ilhas marcadas em tinta vermelha. Ao lado de cada uma, uma anotação curta, numa letra apressada e torta. Parecia estar à espera dele.": "Giorni dopo trovò i resti di un antico naufragio. Nella stiva, asciutta come se il mare la rispettasse, c'era una mappa con dieci isole segnate in inchiostro rosso. Accanto a ciascuna, una breve nota, in una grafia frettolosa e storta. Sembrava che lo stesse aspettando.",
  "Quando o navio tomou o rumo das ilhas, o céu escureceu de uma vez. As ondas se ergueram sem vento e a bússola girou sem encontrar o norte. Não era uma tempestade comum.": "Quando la nave fece rotta verso le isole, il cielo si oscurò di colpo. Le onde si alzarono senza vento e la bussola girò senza trovare il nord. Non era una tempesta qualunque.",
  "Então a névoa se abriu. Sobre um rochedo, uma silhueta de chapéu observava o navio em silêncio. Jasper piscou, e não havia mais ninguém. À frente, a primeira ilha esperava.": "Poi la nebbia si aprì. Su uno scoglio, una sagoma col cappello osservava la nave in silenzio. Jasper batté le palpebre, e non c'era più nessuno. Davanti a lui, la prima isola aspettava.",
  "Do outro lado do Rochedo Verde, Jasper encontrou um velho pirata sentado junto a uma fogueira. \"Mais um garoto com um mapa\", resmungou ele, sem se levantar. \"O último capitão que me disse que sabia o caminho também tinha um.\"": "Dall'altra parte della Rupe Verde, Jasper trovò un vecchio pirata seduto accanto a un falò. \"Un altro ragazzo con una mappa\", borbottò senza alzarsi. \"Anche l'ultimo capitano che mi disse di conoscere la strada ne aveva una.\"",
  "Chamava-se Baltazar. Anos antes, tinha vindo com uma expedição inteira. Certa noite, a tripulação desapareceu: nenhum grito, nenhum sinal de luta, as canecas ainda cheias sobre a mesa. Só ele ficou. \"Entre eles havia um amigo, Archibald\", disse. E não falou mais.": "Si chiamava Baltazar. Anni prima era arrivato con un'intera spedizione. Una notte l'equipaggio scomparve: nessun grido, nessun segno di lotta, i boccali ancora pieni sul tavolo. Rimase solo lui. \"Tra loro c'era un amico, Archibald\", disse. E non parlò più.",
  "\"Venha comigo\", disse Jasper. Baltazar olhou para o navio, para o mapa e, por fim, para o rapaz. \"Você vai acabar nos matando.\" Pegou o casaco e subiu a bordo. \"Alguém precisa estar lá para dizer que avisou.\"": "\"Vieni con me\", disse Jasper. Baltazar guardò la nave, la mappa e, infine, il ragazzo. \"Finirai per farci ammazzare.\" Prese il cappotto e salì a bordo. \"Qualcuno deve pur esserci, per dire che ti aveva avvertito.\"",
  "O Sobrevivente": "Il Sopravvissuto",
  "Atrás do esconderijo do Kraken havia uma porta de pedra, mais antiga do que qualquer porto. No meio dela, um encaixe redondo. O disco serviu como se tivesse acabado de sair dali. A pedra se moveu, e uma luz dourada atravessou a água.": "Dietro la tana del Kraken c'era una porta di pietra, più antica di qualsiasi porto. Al centro, un incastro rotondo. Il disco vi entrò come se ne fosse appena uscito. La pietra si mosse, e una luce dorata attraversò l'acqua.",
  "Muito longe dali, uma vela vermelha com uma rosa bordada rasgava a névoa, rumo ao mesmo horizonte. A capitã daquele navio também tinha um mapa. E não estava nem um pouco feliz com o sumiço de certa adaga. UMA NOVA LENDA AGUARDA ALÉM DO HORIZONTE.": "Molto lontano, una vela rossa con una rosa ricamata squarciava la nebbia, diretta verso lo stesso orizzonte. Anche la capitana di quella nave aveva una mappa. E non era per niente contenta della scomparsa di un certo pugnale. UNA NUOVA LEGGENDA ATTENDE OLTRE L'ORIZZONTE.",
  "Jasper cresceu com mapas velhos no colo e a bússola ao lado. Ainda jovem, já era um pirata experiente, conhecido por aceitar as rotas que os outros recusavam. No peito levava um medalhão antigo, com um símbolo que ninguém sabia ler.": "Jasper era cresciuto con vecchie mappe in grembo e la bussola accanto. Ancora giovane, era già un pirata esperto, noto per accettare le rotte che gli altri rifiutavano. Sul petto portava un antico medaglione, con un simbolo che nessuno sapeva leggere.",
  "Mas algo estava errado com o mar. Navios sumiam sem deixar rastro. Bússolas giravam como se estivessem com medo. Os velhos marinheiros diziam que o oceano estava inquieto. Os mais velhos não diziam nada.": "Ma qualcosa non andava nel mare. Le navi sparivano senza lasciare traccia. Le bussole giravano come se avessero paura. I vecchi marinai dicevano che l'oceano era inquieto. I più vecchi non dicevano niente.",
  "Em Porto Sereno, só se falava das Ilhas Amaldiçoadas: uma sereia que afundava navios cantando, um capitão que navegava depois de morto e algo enorme se mexendo lá no fundo. \"Alguém precisa ir até lá\", disse Jasper. \"Alguém vai\", riu um velho. \"Alguém que não volta.\"": "A Porto Sereno si parlava solo delle Isole Maledette: una sirena che affondava le navi cantando, un capitano che navigava anche da morto e qualcosa di enorme che si muoveva laggiù, sul fondo. \"Qualcuno deve andarci\", disse Jasper. \"Qualcuno ci andrà\", rise un vecchio. \"Qualcuno che non torna.\"",
  "Jasper pregou um aviso no cais: \"Procura-se tripulação.\" Ao anoitecer, o papel continuava lá, sozinho, batendo ao vento.": "Jasper affisse un avviso sul molo: \"Cercasi equipaggio.\" Al calar della notte il foglio era ancora lì, solo, a sbattere nel vento.",
  "Ao amanhecer, içou as velas sozinho. Do cais, os pescadores balançavam a cabeça. Ele tirou o chapéu e gritou o seu velho lema: \"Grandes tesouros exigem grandes sacrifícios!\"": "All'alba issò le vele da solo. Dal molo, i pescatori scuotevano la testa. Lui si tolse il cappello e gridò il suo vecchio motto: \"I grandi tesori esigono grandi sacrifici!\"",
  "Mesmo derrotada, a Bruxa Vodu ria no meio de seus bonecos, apontando o dedo comprido para Jasper. \"Você acha que fui eu quem amaldiçoou estes mares, pirata? Eu só escuto o que o oceano sussurra. E, ultimamente, ele não para de falar.\"": "Anche sconfitta, la Strega Vudù rideva in mezzo alle sue bambole, puntando il dito lungo contro Jasper. \"Credi che sia stata io a maledire questi mari, pirata? Io ascolto soltanto ciò che l'oceano sussurra. E ultimamente non smette di parlare.\"",
  "Ela jogou ossos e conchas no caldeirão. Da fumaça verde surgiu uma visão: templos de mármore no fundo do mar, colunas cobertas de algas e olhos antigos se abrindo na escuridão. Olhos que já dormiam antes de existir o primeiro navio.": "Gettò ossa e conchiglie nel calderone. Dal fumo verde emerse una visione: templi di marmo sul fondo del mare, colonne coperte di alghe e occhi antichi che si aprivano nel buio. Occhi che dormivano già prima che esistesse la prima nave.",
  "Depois pegou o boneco de Jasper e correu o dedo pelas linhas costuradas nele. \"Engraçado. Seu fio tem um nó onde não devia ter nó nenhum.\" Sorriu. \"E tem um fio vermelho chegando. Teimoso como você.\" \"Eu não tenho fio nenhum\", disse Jasper. \"Todos dizem isso\", riu a Bruxa. \"Até alguém puxar.\"": "Poi prese la bambola di Jasper e fece scorrere il dito lungo le cuciture. \"Curioso. Il tuo filo ha un nodo dove non dovrebbe esserci nessun nodo.\" Sorrise. \"E sta arrivando un filo rosso. Testardo come te.\" \"Io non ho nessun filo\", disse Jasper. \"Lo dicono tutti\", rise la Strega. \"Finché qualcuno non tira.\"",
  "\"As criaturas destas ilhas não são a maldição, pirata. São como bichos antes da tempestade: sentem o que vem. Desça ao abismo. O Kraken guarda a última peça do disco... e algumas respostas que você não vai gostar de ouvir.\"": "\"Le creature di queste isole non sono la maledizione, pirata. Sono come animali prima della tempesta: sentono ciò che arriva. Scendi nell'abisso. Il Kraken custodisce l'ultimo pezzo del disco... e qualche risposta che non ti piacerà sentire.\"",
  "O Kraken afundou de volta para as profundezas, e um silêncio enorme tomou conta do oceano. As nuvens se abriram. Pela primeira vez em muito tempo, o mar das Ilhas Amaldiçoadas ficou calmo.": "Il Kraken sprofondò di nuovo negli abissi, e un silenzio enorme avvolse l'oceano. Le nuvole si aprirono. Per la prima volta da tanto tempo, il mare delle Isole Maledette era calmo.",
  "Jasper encaixou a última peça. As gravuras acenderam uma a uma: a mulher de serpentes, o labirinto, o olho, a hidra, o cão, o raio, o elmo, a lança, a concha e, no centro, o tridente.": "Jasper incastrò l'ultimo pezzo. Le incisioni si accesero una dopo l'altra: la donna dai capelli di serpenti, il labirinto, l'occhio, l'idra, il cane, il fulmine, l'elmo, la lancia, la conchiglia e, al centro, il tridente.",
  "Do disco ergueu-se um mapa diferente de qualquer outro: templos de mármore, uma montanha coroada de raios, um oceano inteiro de águas luminosas. No centro, uma inscrição: \"O Mapa dos Deuses\".": "Dal disco si levò una mappa diversa da qualsiasi altra: templi di marmo, una montagna coronata di fulmini, un intero oceano di acque luminose. Al centro, un'iscrizione: \"La Mappa degli Dèi\".",
  "Naquela noite, Jasper e Baltazar ficaram no convés, olhando a passagem brilhar. \"Archibald daria um braço para ver isto\", disse o velho. Foi a primeira vez que sorriu. Ao amanhecer, os dois içaram as velas.": "Quella notte Jasper e Baltazar rimasero sul ponte, a guardare il passaggio che brillava. \"Archibald darebbe un braccio per vedere questo\", disse il vecchio. Fu la prima volta che sorrise. All'alba, i due issarono le vele.",
  "No alto de um rochedo, uma figura de chapéu observava o pequeno navio partir. O Viajante ficou ali até as velas virarem um ponto no horizonte. \"Grandes tesouros exigem grandes sacrifícios\", murmurou, quase sorrindo. Ninguém ouviu.": "In cima a una scogliera, una figura col cappello guardava partire la piccola nave. Il Viaggiatore rimase lì finché le vele non divennero un puntino all'orizzonte. \"I grandi tesori esigono grandi sacrifici\", mormorò, quasi sorridendo. Nessuno lo sentì.",
  "Além da passagem, onde os mitos não são lendas, o Oceano dos Deuses esperava. Jasper ainda não sabia que alguém, em algum lugar daquele mar, procurava uma adaga com uma rosa entalhada no cabo.": "Oltre il passaggio, dove i miti non sono leggende, l'Oceano degli Dei aspettava. Jasper non sapeva ancora che qualcuno, da qualche parte in quel mare, cercava un pugnale con una rosa intagliata sull'elsa.",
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
  "Diário de bordo. O tubarão fugiu para o fundo, olhando para alguma coisa ainda maior do que ele. Baltazar viu o mesmo que eu. \"Quando os dentes fogem, garoto, a gente devia fugir junto.\" Não fugimos. O quarto fragmento mostra uma serpente de muitas cabeças.": "Diario di bordo. Lo squalo è fuggito sul fondo, guardando qualcosa di ancora più grande di lui. Baltazar ha visto quello che ho visto io. \"Quando i denti scappano, ragazzo, dovremmo scappare anche noi.\" Non siamo scappati. Il quarto frammento mostra un serpente con molte teste.",
  "Ele guarda o que não entende. Olhe além do ouro.": "Custodisce ciò che non capisce. Guarda oltre l'oro.",
  "Uma praia coberta de moedas e pedras preciosas, guardada por um caranguejo do tamanho de uma casa. Na areia, pegadas de bota ainda frescas. Alguém chegou aqui antes de Jasper.": "Una spiaggia coperta di monete e pietre preziose, sorvegliata da un granchio grande come una casa. Nella sabbia, impronte di stivali ancora fresche. Qualcuno è arrivato qui prima di Jasper.",
  "Diário de bordo. No meio de tanto ouro, o maior tesouro do caranguejo era um pedaço de bronze com um cão de três cabeças. Achei também uma adaga cravada na areia, com uma rosa entalhada no cabo. Baltazar me mandou deixá-la onde estava. Fiquei com ela.": "Diario di bordo. In mezzo a tutto quell'oro, il tesoro più grande del granchio era un pezzo di bronzo con un cane a tre teste. Ho trovato anche un pugnale piantato nella sabbia, con una rosa intagliata sull'elsa. Baltazar mi ha detto di lasciarlo dov'era. L'ho tenuto.",
  "Ela não ataca por maldade. Está com medo. Você também estaria.": "Non attacca per cattiveria. Ha paura. Ne avresti anche tu.",
  "As águas brilham como se o céu tivesse caído no oceano. Uma enguia gigante transformou a região numa armadilha de descargas, e cada relâmpago que sobe da água parece um grito.": "Le acque brillano come se il cielo fosse caduto nell'oceano. Un'anguilla gigante ha trasformato la zona in una trappola di scariche, e ogni lampo che sale dall'acqua sembra un grido.",
  "Diário de bordo. As faíscas se apagaram, e eu entendi: a enguia não estava caçando. Estava se escondendo de algo que vem das profundezas. Já são seis criaturas assustadas, e nenhuma quer me dizer de quê. O fragmento da toca dela mostra um raio. Que surpresa.": "Diario di bordo. Le scintille si sono spente e ho capito: l'anguilla non stava cacciando. Si nascondeva da qualcosa che arriva dagli abissi. Sono già sei creature spaventate, e nessuna vuole dirmi di cosa. Il frammento della sua tana mostra un fulmine. Che sorpresa.",
  "Não acompanhe o ritmo dele. Nem com o pé.": "Non seguire il suo ritmo. Nemmeno col piede.",
  "Nas profundezas existe um salão onde a música nunca termina. O Músico Fantasma rege uma orquestra de fantasmas, e quem escuta tempo demais esquece o caminho de volta à superfície.": "Negli abissi c'è una sala dove la musica non finisce mai. Il Musicista Fantasma dirige un'orchestra di fantasmi, e chi ascolta troppo a lungo dimentica la strada per tornare in superficie.",
  "Diário de bordo. Antes da última nota, o Músico parou e me encarou. \"Curioso. Sua alma ecoa duas vezes, como se já tivesse passado por este salão.\" Nunca estive aqui. Baltazar não riu, e isso me preocupou mais do que a frase. O fragmento mostra um elmo e uma porta que desce para debaixo da terra.": "Diario di bordo. Prima dell'ultima nota, il Musicista si è fermato e mi ha fissato. \"Curioso. La tua anima riecheggia due volte, come se fosse già passata per questa sala.\" Non ci sono mai stato. Baltazar non ha riso, e questo mi ha preoccupato più della frase. Il frammento mostra un elmo e una porta che scende sotto terra.",
  "Você odeia frio. Leve o casaco grosso. E não a machuque mais que o necessário.": "Odi il freddo. Porta il cappotto pesante. E non farle più male del necessario.",
  "No Mar Gelado vive a Baleia Branca, uma lenda mais antiga que qualquer navio. Ela não ataca por maldade, mas não deixa ninguém atravessar as suas águas.": "Nel Mare Gelato vive la Balena Bianca, una leggenda più antica di qualsiasi nave. Non attacca per cattiveria, ma non lascia attraversare a nessuno le sue acque.",
  "Diário de bordo. A Baleia Branca mergulhou em paz e deixou um fragmento boiando entre o gelo: uma lança cruzada com um escudo. Ao longe, na névoa, a mesma silhueta de chapéu nos observava. Desta vez Baltazar também a viu. Quando viramos o navio, já tinha sumido.": "Diario di bordo. La Balena Bianca si è immersa in pace e ha lasciato un frammento che galleggiava tra il ghiaccio: una lancia incrociata con uno scudo. In lontananza, nella nebbia, la stessa sagoma col cappello ci osservava. Stavolta l'ha vista anche Baltazar. Quando abbiamo virato, era già sparita.",
  "Ela vai dizer coisas sobre você. Algumas são verdade.": "Dirà cose su di te. Alcune sono vere.",
  "No Pântano das Velas vive a Bruxa Vodu, que conhece forças antigas e escuta o que o oceano sussurra. Dizem que ela já costurou um boneco com a cara de Jasper, e que os alfinetes estão separados.": "Nella Palude delle Candele vive la Strega Vudù, che conosce forze antiche e ascolta ciò che l'oceano sussurra. Dicono che abbia già cucito una bambola con la faccia di Jasper, e che gli spilli siano pronti.",
  "Diário de bordo. A Bruxa perdeu e riu como se tivesse ganhado. Entregou o fragmento escondido num boneco, uma concha aberta com uma pérola, e disse que queria me mostrar uma coisa. Eu devia recusar. Não vou recusar.": "Diario di bordo. La Strega ha perso e ha riso come se avesse vinto. Mi ha dato il frammento nascosto in una bambola, una conchiglia aperta con una perla, e ha detto che voleva mostrarmi una cosa. Dovrei rifiutare. Non rifiuterò.",
  "Ele foi o primeiro a acordar. Não deixe as conchas se fecharem.": "È stato il primo a svegliarsi. Non lasciare che le conchiglie si chiudano.",
  "Todas as pistas descem para o mesmo lugar. No Abismo Sem Fundo, onde só pérolas gigantes iluminam a escuridão, o Kraken guarda a última peça do disco. Daqui não existe volta fácil.": "Tutti gli indizi scendono nello stesso posto. Nell'Abisso Senza Fondo, dove solo perle giganti illuminano il buio, il Kraken custodisce l'ultimo pezzo del disco. Da qui non c'è un ritorno facile.",
  "Diário de bordo. Vencemos o Kraken. Vou escrever de novo para acreditar: vencemos o Kraken. A última peça brilha na minha mão, com um tridente no centro. Atrás do esconderijo dele, há uma parede que não foi feita pelo mar.": "Diario di bordo. Abbiamo battuto il Kraken. Lo riscrivo per crederci: abbiamo battuto il Kraken. L'ultimo pezzo brilla nella mia mano, con un tridente al centro. Dietro la sua tana c'è una parete che non è opera del mare.",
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
  "As Espadas da Essência": "Les Épées de l'Essence",
  "Muito antes do primeiro porto, houve um povo que estudava as forças do mundo. Aprendeu a ouvir o fogo, o mar, a pedra e o vento. E descobriu como prender cada força dentro de uma lâmina. Foram oito. A lenda as chama de Espadas da Essência.": "Bien avant le premier port, il y eut un peuple qui étudiait les forces du monde. Il apprit à écouter le feu, la mer, la pierre et le vent. Et il découvrit comment enfermer chaque force dans une lame. Elles furent huit. La légende les appelle les Épées de l'Essence.",
  "Os séculos passaram e aquele povo foi esquecido. As espadas se espalharam pelo mundo, de mão em mão, de naufrágio em naufrágio. Quem as encontrava via apenas uma lâmina velha. Nenhuma delas despertava.": "Les siècles passèrent et ce peuple fut oublié. Les épées se dispersèrent à travers le monde, de main en main, de naufrage en naufrage. Ceux qui les trouvaient ne voyaient qu'une vieille lame. Aucune d'elles ne s'éveillait.",
  "Um velho mestre espadarte passou a vida procurando por elas. Reuniu as oito na sua Espadaria e poliu cada uma, noite após noite, à espera de um sinal. \"Nenhuma acendeu na minha mão\", contou ele a Jasper.": "Un vieux maître espadon passa sa vie à les chercher. Il réunit les huit dans son Armurerie et polit chacune d'elles, nuit après nuit, dans l'attente d'un signe. « Aucune ne s'est allumée dans ma main », raconta-t-il à Jasper.",
  "Então Jasper se aproximou, e as oito lâminas brilharam de uma vez. O mestre olhou para a espada que o rapaz trazia na cintura. \"Não é você que elas reconhecem. É ela. Essa espada é a chave.\" E baixou a voz. \"Quem lhe deu isso?\" Jasper não respondeu.": "Alors Jasper s'approcha, et les huit lames brillèrent d'un seul coup. Le maître regarda l'épée que le garçon portait à la ceinture. « Ce n'est pas toi qu'elles reconnaissent. C'est elle. Cette épée est la clé. » Et il baissa la voix. « Qui t'a donné ça ? » Jasper ne répondit pas.",
  "Pular": "Passer",
  "Dias depois, encontrou os restos de um antigo naufrágio. No porão, seco como se o mar o respeitasse, havia um mapa com dez ilhas marcadas em tinta vermelha. Ao lado de cada uma, uma anotação curta, numa letra apressada e torta. Parecia estar à espera dele.": "Quelques jours plus tard, il trouva les restes d'un ancien naufrage. Dans la cale, sèche comme si la mer la respectait, reposait une carte où dix îles étaient marquées à l'encre rouge. À côté de chacune, une courte note, d'une écriture pressée et tordue. Elle semblait l'attendre.",
  "Quando o navio tomou o rumo das ilhas, o céu escureceu de uma vez. As ondas se ergueram sem vento e a bússola girou sem encontrar o norte. Não era uma tempestade comum.": "Quand le navire mit le cap sur les îles, le ciel s'assombrit d'un seul coup. Les vagues se dressèrent sans vent et la boussole tourna sans trouver le nord. Ce n'était pas une tempête ordinaire.",
  "Então a névoa se abriu. Sobre um rochedo, uma silhueta de chapéu observava o navio em silêncio. Jasper piscou, e não havia mais ninguém. À frente, a primeira ilha esperava.": "Alors la brume s'ouvrit. Sur un rocher, une silhouette coiffée d'un chapeau observait le navire en silence. Jasper cligna des yeux, et il n'y avait plus personne. Devant lui, la première île attendait.",
  "Do outro lado do Rochedo Verde, Jasper encontrou um velho pirata sentado junto a uma fogueira. \"Mais um garoto com um mapa\", resmungou ele, sem se levantar. \"O último capitão que me disse que sabia o caminho também tinha um.\"": "De l'autre côté du Rocher Vert, Jasper trouva un vieux pirate assis près d'un feu de camp. « Encore un gamin avec une carte », grommela-t-il sans se lever. « Le dernier capitaine qui m'a dit connaître le chemin en avait une aussi. »",
  "Chamava-se Baltazar. Anos antes, tinha vindo com uma expedição inteira. Certa noite, a tripulação desapareceu: nenhum grito, nenhum sinal de luta, as canecas ainda cheias sobre a mesa. Só ele ficou. \"Entre eles havia um amigo, Archibald\", disse. E não falou mais.": "Il s'appelait Baltazar. Des années plus tôt, il était venu avec toute une expédition. Une nuit, l'équipage disparut : pas un cri, pas une trace de lutte, les chopes encore pleines sur la table. Lui seul resta. « Parmi eux, il y avait un ami, Archibald », dit-il. Et il n'ajouta rien.",
  "\"Venha comigo\", disse Jasper. Baltazar olhou para o navio, para o mapa e, por fim, para o rapaz. \"Você vai acabar nos matando.\" Pegou o casaco e subiu a bordo. \"Alguém precisa estar lá para dizer que avisou.\"": "« Viens avec moi », dit Jasper. Baltazar regarda le navire, la carte et, enfin, le jeune homme. « Tu finiras par nous faire tuer. » Il prit son manteau et monta à bord. « Il faut bien que quelqu'un soit là pour dire qu'il t'avait prévenu. »",
  "O Sobrevivente": "Le Survivant",
  "Atrás do esconderijo do Kraken havia uma porta de pedra, mais antiga do que qualquer porto. No meio dela, um encaixe redondo. O disco serviu como se tivesse acabado de sair dali. A pedra se moveu, e uma luz dourada atravessou a água.": "Derrière le repaire du Kraken se dressait une porte de pierre, plus ancienne que n'importe quel port. En son milieu, une encoche ronde. Le disque s'y logea comme s'il venait à peine d'en sortir. La pierre bougea, et une lumière dorée traversa l'eau.",
  "Muito longe dali, uma vela vermelha com uma rosa bordada rasgava a névoa, rumo ao mesmo horizonte. A capitã daquele navio também tinha um mapa. E não estava nem um pouco feliz com o sumiço de certa adaga. UMA NOVA LENDA AGUARDA ALÉM DO HORIZONTE.": "Bien loin de là, une voile rouge brodée d'une rose déchirait la brume, cap sur le même horizon. La capitaine de ce navire avait elle aussi une carte. Et elle n'était pas du tout contente de la disparition d'une certaine dague. UNE NOUVELLE LÉGENDE ATTEND AU-DELÀ DE L'HORIZON.",
  "Jasper cresceu com mapas velhos no colo e a bússola ao lado. Ainda jovem, já era um pirata experiente, conhecido por aceitar as rotas que os outros recusavam. No peito levava um medalhão antigo, com um símbolo que ninguém sabia ler.": "Jasper avait grandi avec de vieilles cartes sur les genoux et une boussole à ses côtés. Encore jeune, il était déjà un pirate aguerri, connu pour accepter les routes que les autres refusaient. Sur sa poitrine, il portait un médaillon ancien, orné d'un symbole que personne ne savait lire.",
  "Mas algo estava errado com o mar. Navios sumiam sem deixar rastro. Bússolas giravam como se estivessem com medo. Os velhos marinheiros diziam que o oceano estava inquieto. Os mais velhos não diziam nada.": "Mais quelque chose n'allait pas avec la mer. Des navires disparaissaient sans laisser de trace. Les boussoles tournaient comme si elles avaient peur. Les vieux marins disaient que l'océan était agité. Les plus vieux ne disaient rien.",
  "Em Porto Sereno, só se falava das Ilhas Amaldiçoadas: uma sereia que afundava navios cantando, um capitão que navegava depois de morto e algo enorme se mexendo lá no fundo. \"Alguém precisa ir até lá\", disse Jasper. \"Alguém vai\", riu um velho. \"Alguém que não volta.\"": "À Port-Serein, on ne parlait que des Îles Maudites : une sirène qui coulait les navires en chantant, un capitaine qui naviguait après sa mort et quelque chose d'énorme qui remuait tout au fond. « Quelqu'un doit aller là-bas », dit Jasper. « Quelqu'un ira », ricana un vieux. « Quelqu'un qui ne revient pas. »",
  "Jasper pregou um aviso no cais: \"Procura-se tripulação.\" Ao anoitecer, o papel continuava lá, sozinho, batendo ao vento.": "Jasper cloua un avis sur le quai : « Cherche équipage. » À la tombée de la nuit, le papier était toujours là, seul, claquant au vent.",
  "Ao amanhecer, içou as velas sozinho. Do cais, os pescadores balançavam a cabeça. Ele tirou o chapéu e gritou o seu velho lema: \"Grandes tesouros exigem grandes sacrifícios!\"": "À l'aube, il hissa les voiles tout seul. Depuis le quai, les pêcheurs secouaient la tête. Il ôta son chapeau et cria sa vieille devise : « Les grands trésors exigent de grands sacrifices ! »",
  "Mesmo derrotada, a Bruxa Vodu ria no meio de seus bonecos, apontando o dedo comprido para Jasper. \"Você acha que fui eu quem amaldiçoou estes mares, pirata? Eu só escuto o que o oceano sussurra. E, ultimamente, ele não para de falar.\"": "Même vaincue, la Sorcière Vaudou riait au milieu de ses poupées, pointant son long doigt vers Jasper. « Tu crois que c'est moi qui ai maudit ces mers, pirate ? Je ne fais qu'écouter ce que l'océan murmure. Et ces temps-ci, il n'arrête pas de parler. »",
  "Ela jogou ossos e conchas no caldeirão. Da fumaça verde surgiu uma visão: templos de mármore no fundo do mar, colunas cobertas de algas e olhos antigos se abrindo na escuridão. Olhos que já dormiam antes de existir o primeiro navio.": "Elle jeta des os et des coquillages dans le chaudron. De la fumée verte surgit une vision : des temples de marbre au fond de la mer, des colonnes couvertes d'algues et des yeux anciens s'ouvrant dans les ténèbres. Des yeux qui dormaient déjà avant que n'existe le premier navire.",
  "Depois pegou o boneco de Jasper e correu o dedo pelas linhas costuradas nele. \"Engraçado. Seu fio tem um nó onde não devia ter nó nenhum.\" Sorriu. \"E tem um fio vermelho chegando. Teimoso como você.\" \"Eu não tenho fio nenhum\", disse Jasper. \"Todos dizem isso\", riu a Bruxa. \"Até alguém puxar.\"": "Puis elle prit la poupée de Jasper et fit glisser son doigt le long des coutures. « Curieux. Ton fil a un nœud là où il ne devrait y en avoir aucun. » Elle sourit. « Et il y a un fil rouge qui arrive. Têtu, comme toi. » « Je n'ai aucun fil », dit Jasper. « Ils disent tous ça », rit la Sorcière. « Jusqu'à ce que quelqu'un tire. »",
  "\"As criaturas destas ilhas não são a maldição, pirata. São como bichos antes da tempestade: sentem o que vem. Desça ao abismo. O Kraken guarda a última peça do disco... e algumas respostas que você não vai gostar de ouvir.\"": "« Les créatures de ces îles ne sont pas la malédiction, pirate. Elles sont comme les bêtes avant l'orage : elles sentent ce qui vient. Descends dans l'abîme. Le Kraken garde la dernière pièce du disque... et quelques réponses que tu n'aimeras pas entendre. »",
  "O Kraken afundou de volta para as profundezas, e um silêncio enorme tomou conta do oceano. As nuvens se abriram. Pela primeira vez em muito tempo, o mar das Ilhas Amaldiçoadas ficou calmo.": "Le Kraken retourna sombrer dans les profondeurs, et un immense silence s'empara de l'océan. Les nuages s'ouvrirent. Pour la première fois depuis longtemps, la mer des Îles Maudites était calme.",
  "Jasper encaixou a última peça. As gravuras acenderam uma a uma: a mulher de serpentes, o labirinto, o olho, a hidra, o cão, o raio, o elmo, a lança, a concha e, no centro, o tridente.": "Jasper emboîta la dernière pièce. Les gravures s'allumèrent une à une : la femme aux serpents, le labyrinthe, l'œil, l'hydre, le chien, l'éclair, le casque, la lance, le coquillage et, au centre, le trident.",
  "Do disco ergueu-se um mapa diferente de qualquer outro: templos de mármore, uma montanha coroada de raios, um oceano inteiro de águas luminosas. No centro, uma inscrição: \"O Mapa dos Deuses\".": "Du disque s'éleva une carte différente de toutes les autres : des temples de marbre, une montagne couronnée d'éclairs, tout un océan d'eaux lumineuses. Au centre, une inscription : « La Carte des Dieux ».",
  "Naquela noite, Jasper e Baltazar ficaram no convés, olhando a passagem brilhar. \"Archibald daria um braço para ver isto\", disse o velho. Foi a primeira vez que sorriu. Ao amanhecer, os dois içaram as velas.": "Cette nuit-là, Jasper et Baltazar restèrent sur le pont, à regarder briller le passage. « Archibald donnerait un bras pour voir ça », dit le vieux. Ce fut la première fois qu'il sourit. À l'aube, tous deux hissèrent les voiles.",
  "No alto de um rochedo, uma figura de chapéu observava o pequeno navio partir. O Viajante ficou ali até as velas virarem um ponto no horizonte. \"Grandes tesouros exigem grandes sacrifícios\", murmurou, quase sorrindo. Ninguém ouviu.": "Au sommet d'une falaise, une silhouette coiffée d'un chapeau regardait partir le petit navire. Le Voyageur resta là jusqu'à ce que les voiles ne soient plus qu'un point à l'horizon. « Les grands trésors exigent de grands sacrifices », murmura-t-il, presque souriant. Personne ne l'entendit.",
  "Além da passagem, onde os mitos não são lendas, o Oceano dos Deuses esperava. Jasper ainda não sabia que alguém, em algum lugar daquele mar, procurava uma adaga com uma rosa entalhada no cabo.": "Au-delà du passage, là où les mythes ne sont pas des légendes, l'Océan des Dieux attendait. Jasper ne savait pas encore que quelqu'un, quelque part sur cette mer, cherchait une dague avec une rose gravée sur la poignée.",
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
  "Diário de bordo. O tubarão fugiu para o fundo, olhando para alguma coisa ainda maior do que ele. Baltazar viu o mesmo que eu. \"Quando os dentes fogem, garoto, a gente devia fugir junto.\" Não fugimos. O quarto fragmento mostra uma serpente de muitas cabeças.": "Journal de bord. Le requin a fui vers le fond, en regardant quelque chose d'encore plus grand que lui. Baltazar a vu la même chose que moi. « Quand les dents s'enfuient, gamin, on devrait s'enfuir avec elles. » Nous n'avons pas fui. Le quatrième fragment montre un serpent à plusieurs têtes.",
  "Ele guarda o que não entende. Olhe além do ouro.": "Il garde ce qu'il ne comprend pas. Regarde au-delà de l'or.",
  "Uma praia coberta de moedas e pedras preciosas, guardada por um caranguejo do tamanho de uma casa. Na areia, pegadas de bota ainda frescas. Alguém chegou aqui antes de Jasper.": "Une plage couverte de pièces et de pierres précieuses, gardée par un crabe grand comme une maison. Dans le sable, des traces de bottes encore fraîches. Quelqu'un est arrivé ici avant Jasper.",
  "Diário de bordo. No meio de tanto ouro, o maior tesouro do caranguejo era um pedaço de bronze com um cão de três cabeças. Achei também uma adaga cravada na areia, com uma rosa entalhada no cabo. Baltazar me mandou deixá-la onde estava. Fiquei com ela.": "Journal de bord. Au milieu de tout cet or, le plus grand trésor du crabe était un morceau de bronze montrant un chien à trois têtes. J'ai aussi trouvé une dague plantée dans le sable, avec une rose gravée sur la poignée. Baltazar m'a dit de la laisser où elle était. Je l'ai gardée.",
  "Ela não ataca por maldade. Está com medo. Você também estaria.": "Elle n'attaque pas par méchanceté. Elle a peur. Toi aussi, tu aurais peur.",
  "As águas brilham como se o céu tivesse caído no oceano. Uma enguia gigante transformou a região numa armadilha de descargas, e cada relâmpago que sobe da água parece um grito.": "Les eaux brillent comme si le ciel était tombé dans l'océan. Une anguille géante a transformé la région en piège à décharges, et chaque éclair qui jaillit de l'eau ressemble à un cri.",
  "Diário de bordo. As faíscas se apagaram, e eu entendi: a enguia não estava caçando. Estava se escondendo de algo que vem das profundezas. Já são seis criaturas assustadas, e nenhuma quer me dizer de quê. O fragmento da toca dela mostra um raio. Que surpresa.": "Journal de bord. Les étincelles se sont éteintes, et j'ai compris : l'anguille ne chassait pas. Elle se cachait de quelque chose qui monte des profondeurs. Ça fait six créatures effrayées, et aucune ne veut me dire de quoi. Le fragment de son repaire montre un éclair. Quelle surprise.",
  "Não acompanhe o ritmo dele. Nem com o pé.": "Ne suis pas son rythme. Même pas du pied.",
  "Nas profundezas existe um salão onde a música nunca termina. O Músico Fantasma rege uma orquestra de fantasmas, e quem escuta tempo demais esquece o caminho de volta à superfície.": "Dans les profondeurs se trouve une salle où la musique ne s'arrête jamais. Le Musicien Fantôme dirige un orchestre de fantômes, et quiconque écoute trop longtemps oublie le chemin de la surface.",
  "Diário de bordo. Antes da última nota, o Músico parou e me encarou. \"Curioso. Sua alma ecoa duas vezes, como se já tivesse passado por este salão.\" Nunca estive aqui. Baltazar não riu, e isso me preocupou mais do que a frase. O fragmento mostra um elmo e uma porta que desce para debaixo da terra.": "Journal de bord. Avant la dernière note, le Musicien s'est arrêté et m'a fixé. « Curieux. Ton âme résonne deux fois, comme si elle était déjà passée par cette salle. » Je ne suis jamais venu ici. Baltazar n'a pas ri, et cela m'a inquiété plus que la phrase. Le fragment montre un casque et une porte qui descend sous la terre.",
  "Você odeia frio. Leve o casaco grosso. E não a machuque mais que o necessário.": "Tu détestes le froid. Prends le gros manteau. Et ne la blesse pas plus que nécessaire.",
  "No Mar Gelado vive a Baleia Branca, uma lenda mais antiga que qualquer navio. Ela não ataca por maldade, mas não deixa ninguém atravessar as suas águas.": "Dans la Mer Gelée vit la Baleine Blanche, une légende plus ancienne que n'importe quel navire. Elle n'attaque pas par méchanceté, mais ne laisse personne traverser ses eaux.",
  "Diário de bordo. A Baleia Branca mergulhou em paz e deixou um fragmento boiando entre o gelo: uma lança cruzada com um escudo. Ao longe, na névoa, a mesma silhueta de chapéu nos observava. Desta vez Baltazar também a viu. Quando viramos o navio, já tinha sumido.": "Journal de bord. La Baleine Blanche a plongé en paix et laissé un fragment flottant parmi la glace : une lance croisée avec un bouclier. Au loin, dans la brume, la même silhouette au chapeau nous observait. Cette fois, Baltazar l'a vue aussi. Quand nous avons viré de bord, elle avait déjà disparu.",
  "Ela vai dizer coisas sobre você. Algumas são verdade.": "Elle dira des choses sur toi. Certaines sont vraies.",
  "No Pântano das Velas vive a Bruxa Vodu, que conhece forças antigas e escuta o que o oceano sussurra. Dizem que ela já costurou um boneco com a cara de Jasper, e que os alfinetes estão separados.": "Dans le Marais des Bougies vit la Sorcière Vaudou, qui connaît des forces anciennes et écoute ce que l'océan murmure. On dit qu'elle a déjà cousu une poupée à l'image de Jasper, et que les épingles sont prêtes.",
  "Diário de bordo. A Bruxa perdeu e riu como se tivesse ganhado. Entregou o fragmento escondido num boneco, uma concha aberta com uma pérola, e disse que queria me mostrar uma coisa. Eu devia recusar. Não vou recusar.": "Journal de bord. La Sorcière a perdu et a ri comme si elle avait gagné. Elle m'a remis le fragment caché dans une poupée, un coquillage ouvert avec une perle, et m'a dit qu'elle voulait me montrer quelque chose. Je devrais refuser. Je ne vais pas refuser.",
  "Ele foi o primeiro a acordar. Não deixe as conchas se fecharem.": "Il a été le premier à se réveiller. Ne laisse pas les coquillages se refermer.",
  "Todas as pistas descem para o mesmo lugar. No Abismo Sem Fundo, onde só pérolas gigantes iluminam a escuridão, o Kraken guarda a última peça do disco. Daqui não existe volta fácil.": "Tous les indices descendent au même endroit. Dans l'Abîme Sans Fond, où seules des perles géantes éclairent les ténèbres, le Kraken garde la dernière pièce du disque. D'ici, il n'y a pas de retour facile.",
  "Diário de bordo. Vencemos o Kraken. Vou escrever de novo para acreditar: vencemos o Kraken. A última peça brilha na minha mão, com um tridente no centro. Atrás do esconderijo dele, há uma parede que não foi feita pelo mar.": "Journal de bord. Nous avons vaincu le Kraken. Je l'écris encore pour y croire : nous avons vaincu le Kraken. La dernière pièce brille dans ma main, avec un trident en son centre. Derrière son repaire, il y a un mur que la mer n'a pas fait.",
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
  "As Espadas da Essência": "エッセンスの剣",
  "Muito antes do primeiro porto, houve um povo que estudava as forças do mundo. Aprendeu a ouvir o fogo, o mar, a pedra e o vento. E descobriu como prender cada força dentro de uma lâmina. Foram oito. A lenda as chama de Espadas da Essência.": "最初の港ができるよりはるか昔、世界の力を研究する民がいた。彼らは火と海、石と風の声を聞くことを学んだ。そして、それぞれの力を一本の剣に封じる方法を見つけた。剣は八本。伝説はそれを「エッセンスの剣」と呼ぶ。",
  "Os séculos passaram e aquele povo foi esquecido. As espadas se espalharam pelo mundo, de mão em mão, de naufrágio em naufrágio. Quem as encontrava via apenas uma lâmina velha. Nenhuma delas despertava.": "何世紀もの時が流れ、その民は忘れ去られた。剣は人の手から手へ、難破船から難破船へと、世界中に散らばった。見つけた者の目には、ただの古い剣にしか見えなかった。目覚める剣は一本もなかった。",
  "Um velho mestre espadarte passou a vida procurando por elas. Reuniu as oito na sua Espadaria e poliu cada uma, noite após noite, à espera de um sinal. \"Nenhuma acendeu na minha mão\", contou ele a Jasper.": "カジキの老師匠は、生涯をかけて剣を探しつづけた。八本すべてを自分の刀剣店に集め、兆しを待ちながら、夜ごと一本ずつ磨いた。「わしの手の中で光った剣は、一本もなかった」と、彼はジャスパーに語った。",
  "Então Jasper se aproximou, e as oito lâminas brilharam de uma vez. O mestre olhou para a espada que o rapaz trazia na cintura. \"Não é você que elas reconhecem. É ela. Essa espada é a chave.\" E baixou a voz. \"Quem lhe deu isso?\" Jasper não respondeu.": "そのときジャスパーが近づくと、八本の剣がいっせいに輝いた。師匠は、若者が腰に差した剣を見た。「剣が認めたのは、おまえではない。その剣だ。それこそが鍵なのだ」そして声をひそめた。「だれにもらった？」ジャスパーは答えなかった。",
  "Pular": "スキップ",
  "Dias depois, encontrou os restos de um antigo naufrágio. No porão, seco como se o mar o respeitasse, havia um mapa com dez ilhas marcadas em tinta vermelha. Ao lado de cada uma, uma anotação curta, numa letra apressada e torta. Parecia estar à espera dele.": "数日後、彼は古い難破船の残骸を見つけた。海が遠慮したかのように乾いた船倉に、一枚の地図があった。赤いインクで十の島がしるされ、そのひとつひとつに、急いだようなゆがんだ字で短い書きこみがある。まるで、彼を待っていたかのようだった。",
  "Quando o navio tomou o rumo das ilhas, o céu escureceu de uma vez. As ondas se ergueram sem vento e a bússola girou sem encontrar o norte. Não era uma tempestade comum.": "船が島々へ針路をとると、空がいっぺんに暗くなった。風もないのに波が立ちあがり、羅針盤は北を見失って回りつづけた。ただの嵐ではなかった。",
  "Então a névoa se abriu. Sobre um rochedo, uma silhueta de chapéu observava o navio em silêncio. Jasper piscou, e não havia mais ninguém. À frente, a primeira ilha esperava.": "そのとき、霧が割れた。岩の上から、帽子をかぶった人影が、だまって船を見つめている。ジャスパーがまばたきをすると、もうだれもいなかった。行く手には、最初の島が待っていた。",
  "Do outro lado do Rochedo Verde, Jasper encontrou um velho pirata sentado junto a uma fogueira. \"Mais um garoto com um mapa\", resmungou ele, sem se levantar. \"O último capitão que me disse que sabia o caminho também tinha um.\"": "みどりの岩山の向こう側で、ジャスパーは、たき火のそばにすわる老海賊に出会った。「また地図を持った小僧か」と、老人は腰もあげずにぼやいた。「道は知っていると言った前の船長も、地図を持っていたよ」",
  "Chamava-se Baltazar. Anos antes, tinha vindo com uma expedição inteira. Certa noite, a tripulação desapareceu: nenhum grito, nenhum sinal de luta, as canecas ainda cheias sobre a mesa. Só ele ficou. \"Entre eles havia um amigo, Archibald\", disse. E não falou mais.": "老人の名はバルタザール。何年も前、大きな探検隊とともにここへ来たという。ある夜、乗組員が消えた。悲鳴も、争ったあともなく、テーブルの上のジョッキはまだいっぱいのままだった。残ったのは彼ひとり。「仲間のなかに友がいた。アーチボルドだ」。それきり、老人は口をとざした。",
  "\"Venha comigo\", disse Jasper. Baltazar olhou para o navio, para o mapa e, por fim, para o rapaz. \"Você vai acabar nos matando.\" Pegou o casaco e subiu a bordo. \"Alguém precisa estar lá para dizer que avisou.\"": "「いっしょに来ないか」とジャスパーは言った。バルタザールは船を見て、地図を見て、最後に若者を見た。「おまえのせいで、ふたりとも死ぬことになるぞ」。そう言って上着をつかみ、船に乗りこんだ。「忠告したと言ってやる者が、ひとりは必要だからな」",
  "O Sobrevivente": "生き残り",
  "Atrás do esconderijo do Kraken havia uma porta de pedra, mais antiga do que qualquer porto. No meio dela, um encaixe redondo. O disco serviu como se tivesse acabado de sair dali. A pedra se moveu, e uma luz dourada atravessou a água.": "クラーケンのすみかの奥には、どの港よりも古い石の扉があった。その真ん中に、丸いくぼみ。円盤は、たった今そこから外れたかのように、ぴたりとはまった。石が動き、金色の光が水をつらぬいた。",
  "Muito longe dali, uma vela vermelha com uma rosa bordada rasgava a névoa, rumo ao mesmo horizonte. A capitã daquele navio também tinha um mapa. E não estava nem um pouco feliz com o sumiço de certa adaga. UMA NOVA LENDA AGUARDA ALÉM DO HORIZONTE.": "はるか遠く、バラの刺しゅうが入った赤い帆が、霧を切りさいて同じ水平線をめざしていた。その船の女船長もまた、地図を持っていた。そして、ある短剣が消えたことに、まったくもってごきげんななめだった。新たな伝説が、水平線の彼方で待っている。",
  "Jasper cresceu com mapas velhos no colo e a bússola ao lado. Ainda jovem, já era um pirata experiente, conhecido por aceitar as rotas que os outros recusavam. No peito levava um medalhão antigo, com um símbolo que ninguém sabia ler.": "ジャスパーは、古い地図をひざに、羅針盤をかたわらに置いて育った。まだ若いが、すでに経験を積んだ海賊で、だれもが断る航路を引き受けることで知られていた。胸には古いメダルをさげていた。そこに刻まれた印を読める者は、ひとりもいなかった。",
  "Mas algo estava errado com o mar. Navios sumiam sem deixar rastro. Bússolas giravam como se estivessem com medo. Os velhos marinheiros diziam que o oceano estava inquieto. Os mais velhos não diziam nada.": "けれど、海のようすがおかしかった。船があとかたもなく消え、羅針盤はおびえたようにくるくる回った。年寄りの船乗りたちは「海が落ち着かないのさ」と言った。いちばんの年寄りたちは、何も言わなかった。",
  "Em Porto Sereno, só se falava das Ilhas Amaldiçoadas: uma sereia que afundava navios cantando, um capitão que navegava depois de morto e algo enorme se mexendo lá no fundo. \"Alguém precisa ir até lá\", disse Jasper. \"Alguém vai\", riu um velho. \"Alguém que não volta.\"": "セレーノ港の話題は、呪われた島々のことばかりだった。歌で船をしずめる人魚、死んでもなお航海する船長、そして海の底でうごめく巨大な何か。「だれかが行かなきゃ」とジャスパーが言うと、老人が笑った。「行くさ。帰ってこないだれかがな」",
  "Jasper pregou um aviso no cais: \"Procura-se tripulação.\" Ao anoitecer, o papel continuava lá, sozinho, batendo ao vento.": "ジャスパーは桟橋に張り紙をした。「乗組員、求む」。日が暮れても、紙はそこに一枚きり、風にはためいていた。",
  "Ao amanhecer, içou as velas sozinho. Do cais, os pescadores balançavam a cabeça. Ele tirou o chapéu e gritou o seu velho lema: \"Grandes tesouros exigem grandes sacrifícios!\"": "夜明け、彼はひとりで帆をあげた。桟橋の漁師たちは首をふっている。ジャスパーは帽子をとり、いつもの合言葉をさけんだ。「大きな宝には、大きな犠牲がつきものだ！」",
  "Mesmo derrotada, a Bruxa Vodu ria no meio de seus bonecos, apontando o dedo comprido para Jasper. \"Você acha que fui eu quem amaldiçoou estes mares, pirata? Eu só escuto o que o oceano sussurra. E, ultimamente, ele não para de falar.\"": "負けてもなお、ブードゥーの魔女は人形たちに囲まれて笑い、長い指でジャスパーをさした。「この海をのろったのがあたしだと思ってるのかい、海賊さん？あたしは海のささやきを聞いているだけさ。それに近ごろ、海はしゃべりっぱなしでね」",
  "Ela jogou ossos e conchas no caldeirão. Da fumaça verde surgiu uma visão: templos de mármore no fundo do mar, colunas cobertas de algas e olhos antigos se abrindo na escuridão. Olhos que já dormiam antes de existir o primeiro navio.": "魔女は骨と貝がらを大釜に投げこんだ。緑の煙の中にまぼろしが浮かぶ。海の底の大理石の神殿、海藻におおわれた柱、そして暗やみの中で開いていく古い目。最初の船が生まれるより前から、ずっと眠っていた目だ。",
  "Depois pegou o boneco de Jasper e correu o dedo pelas linhas costuradas nele. \"Engraçado. Seu fio tem um nó onde não devia ter nó nenhum.\" Sorriu. \"E tem um fio vermelho chegando. Teimoso como você.\" \"Eu não tenho fio nenhum\", disse Jasper. \"Todos dizem isso\", riu a Bruxa. \"Até alguém puxar.\"": "それから魔女はジャスパーの人形を手にとり、ぬい目を指でなぞった。「おかしいねえ。あんたの糸には、あるはずのない結び目がある」。魔女はにやりと笑う。「それに、赤い糸が近づいてるよ。あんたと同じくらい頑固なやつがね」。「糸なんかないよ」とジャスパー。「みんなそう言うのさ」と魔女は笑った。「だれかに引っぱられるまではね」",
  "\"As criaturas destas ilhas não são a maldição, pirata. São como bichos antes da tempestade: sentem o que vem. Desça ao abismo. O Kraken guarda a última peça do disco... e algumas respostas que você não vai gostar de ouvir.\"": "「この島々の生きものは、のろいじゃないよ、海賊さん。嵐の前のけものと同じさ。来るものを感じてるんだ。深淵へおりな。クラーケンが円盤の最後のかけらを守ってる…それと、あんたが聞きたくない答えもいくつかね」",
  "O Kraken afundou de volta para as profundezas, e um silêncio enorme tomou conta do oceano. As nuvens se abriram. Pela primeira vez em muito tempo, o mar das Ilhas Amaldiçoadas ficou calmo.": "クラーケンは深みへとしずんでいき、大きな静けさが海をつつんだ。雲が割れる。ひさしぶりに、呪われた島々の海はおだやかになった。",
  "Jasper encaixou a última peça. As gravuras acenderam uma a uma: a mulher de serpentes, o labirinto, o olho, a hidra, o cão, o raio, o elmo, a lança, a concha e, no centro, o tridente.": "ジャスパーは最後のかけらをはめこんだ。彫りこまれた絵がひとつずつ光りだした。蛇の髪の女、迷宮、ひとつ目、多頭の大蛇、犬、いなずま、かぶと、槍、貝がら、そして中央には三叉の矛。",
  "Do disco ergueu-se um mapa diferente de qualquer outro: templos de mármore, uma montanha coroada de raios, um oceano inteiro de águas luminosas. No centro, uma inscrição: \"O Mapa dos Deuses\".": "円盤から、ほかのどれともちがう地図が浮かびあがった。大理石の神殿、いなずまの冠をいただく山、光る水をたたえた大海原。その中央には、こう刻まれていた。「神々の地図」",
  "Naquela noite, Jasper e Baltazar ficaram no convés, olhando a passagem brilhar. \"Archibald daria um braço para ver isto\", disse o velho. Foi a primeira vez que sorriu. Ao amanhecer, os dois içaram as velas.": "その夜、ジャスパーとバルタザールは甲板に残り、光る通路をながめていた。「アーチボルドなら、これを見るために腕一本さしだすだろうよ」と老人は言った。彼が笑ったのは、それが初めてだった。夜明けとともに、ふたりは帆をあげた。",
  "No alto de um rochedo, uma figura de chapéu observava o pequeno navio partir. O Viajante ficou ali até as velas virarem um ponto no horizonte. \"Grandes tesouros exigem grandes sacrifícios\", murmurou, quase sorrindo. Ninguém ouviu.": "高い岩山の上で、帽子をかぶった人影が、小さな船の旅立ちを見守っていた。〈旅人〉は、帆が水平線の点になるまで、そこを動かなかった。「大きな宝には、大きな犠牲がつきものだ」。ほほえむように、そうつぶやく。聞いた者はいなかった。",
  "Além da passagem, onde os mitos não são lendas, o Oceano dos Deuses esperava. Jasper ainda não sabia que alguém, em algum lugar daquele mar, procurava uma adaga com uma rosa entalhada no cabo.": "通路の向こう、神話が伝説ではない場所で、神々の海が待っていた。ジャスパーはまだ知らない。その海のどこかで、柄にバラの彫られた短剣をさがしている者がいることを。",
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
  "Diário de bordo. O tubarão fugiu para o fundo, olhando para alguma coisa ainda maior do que ele. Baltazar viu o mesmo que eu. \"Quando os dentes fogem, garoto, a gente devia fugir junto.\" Não fugimos. O quarto fragmento mostra uma serpente de muitas cabeças.": "航海日誌。サメは、自分よりさらに大きな何かを見つめながら、海の底へ逃げていった。バルタザールも同じものを見ていた。「牙が逃げだすときはな、小僧、こっちも逃げるもんだ」。おれたちは逃げなかった。四つめのかけらには、頭のたくさんある大蛇が彫られている。",
  "Ele guarda o que não entende. Olhe além do ouro.": "やつは、わけもわからず守っている。黄金の向こうを見ろ。",
  "Uma praia coberta de moedas e pedras preciosas, guardada por um caranguejo do tamanho de uma casa. Na areia, pegadas de bota ainda frescas. Alguém chegou aqui antes de Jasper.": "金貨と宝石におおわれた浜辺を、家ほどもある大ガニが守っている。砂の上には、まだ新しいブーツの足あと。ジャスパーより先に、だれかがここへ来たのだ。",
  "Diário de bordo. No meio de tanto ouro, o maior tesouro do caranguejo era um pedaço de bronze com um cão de três cabeças. Achei também uma adaga cravada na areia, com uma rosa entalhada no cabo. Baltazar me mandou deixá-la onde estava. Fiquei com ela.": "航海日誌。山のような金貨のなかで、カニのいちばんの宝は、三つ頭の犬が彫られた青銅のかけらだった。砂に突き刺さった短剣も見つけた。柄にはバラが彫られている。バルタザールは、そのままにしておけと言った。おれは、もらっておくことにした。",
  "Ela não ataca por maldade. Está com medo. Você também estaria.": "悪意で襲うんじゃない。おびえているんだ。おまえだってそうなる。",
  "As águas brilham como se o céu tivesse caído no oceano. Uma enguia gigante transformou a região numa armadilha de descargas, e cada relâmpago que sobe da água parece um grito.": "まるで空が海に落ちてきたように、水がかがやいている。巨大なウナギがこのあたりを電撃のわなに変えてしまった。水からのぼるいなずまのひとつひとつが、悲鳴のようだ。",
  "Diário de bordo. As faíscas se apagaram, e eu entendi: a enguia não estava caçando. Estava se escondendo de algo que vem das profundezas. Já são seis criaturas assustadas, e nenhuma quer me dizer de quê. O fragmento da toca dela mostra um raio. Que surpresa.": "航海日誌。火花が消えて、ようやくわかった。ウナギは狩りをしていたんじゃない。深みからやってくる何かから隠れていたんだ。おびえた生きものはこれで六匹め。なのに、何におびえているのかはだれも教えてくれない。ウナギの巣にあったかけらには、いなずまが彫られていた。なんとまあ、意外だこと。",
  "Não acompanhe o ritmo dele. Nem com o pé.": "やつのリズムに乗るな。足でもだ。",
  "Nas profundezas existe um salão onde a música nunca termina. O Músico Fantasma rege uma orquestra de fantasmas, e quem escuta tempo demais esquece o caminho de volta à superfície.": "深みには、音楽が決して終わらない広間がある。幽霊音楽家が幽霊のオーケストラを指揮していて、長く聴きすぎた者は、海面へもどる道を忘れてしまう。",
  "Diário de bordo. Antes da última nota, o Músico parou e me encarou. \"Curioso. Sua alma ecoa duas vezes, como se já tivesse passado por este salão.\" Nunca estive aqui. Baltazar não riu, e isso me preocupou mais do que a frase. O fragmento mostra um elmo e uma porta que desce para debaixo da terra.": "航海日誌。最後の音の前に、音楽家は手を止めておれを見つめた。「奇妙だ。おまえの魂は二度ひびく。まるで、前にもこの広間を通ったかのように」。ここへ来たことは一度もない。バルタザールは笑わなかった。その言葉より、そっちのほうが気になった。かけらには、かぶとと、地の底へおりていく扉が彫られている。",
  "Você odeia frio. Leve o casaco grosso. E não a machuque mais que o necessário.": "おまえは寒いのがきらいだろう。厚いコートを持っていけ。それと、必要以上に彼女を傷つけるな。",
  "No Mar Gelado vive a Baleia Branca, uma lenda mais antiga que qualquer navio. Ela não ataca por maldade, mas não deixa ninguém atravessar as suas águas.": "氷の海には、どんな船よりも古い伝説、白鯨がすんでいる。悪意で襲うことはないが、だれにもその海を通らせない。",
  "Diário de bordo. A Baleia Branca mergulhou em paz e deixou um fragmento boiando entre o gelo: uma lança cruzada com um escudo. Ao longe, na névoa, a mesma silhueta de chapéu nos observava. Desta vez Baltazar também a viu. Quando viramos o navio, já tinha sumido.": "航海日誌。白鯨はしずかにもぐっていき、氷のあいだにかけらをひとつ残していった。盾と交差する槍の絵だ。遠い霧のなかで、あの帽子の人影がまたこちらを見ていた。今度はバルタザールも見た。船の向きを変えたときには、もう消えていた。",
  "Ela vai dizer coisas sobre você. Algumas são verdade.": "彼女はおまえのことをいろいろ言うだろう。いくつかは本当だ。",
  "No Pântano das Velas vive a Bruxa Vodu, que conhece forças antigas e escuta o que o oceano sussurra. Dizem que ela já costurou um boneco com a cara de Jasper, e que os alfinetes estão separados.": "ろうそくの沼には、古い力を知り、海のささやきを聞くブードゥーの魔女がすんでいる。うわさでは、もうジャスパーの顔をした人形をぬいあげていて、待ち針も用意してあるという。",
  "Diário de bordo. A Bruxa perdeu e riu como se tivesse ganhado. Entregou o fragmento escondido num boneco, uma concha aberta com uma pérola, e disse que queria me mostrar uma coisa. Eu devia recusar. Não vou recusar.": "航海日誌。魔女は負けたのに、勝ったみたいに笑った。人形の中にかくしていたかけら、真珠の入った開いた貝の絵を渡してきて、見せたいものがあると言う。ことわるべきだ。でも、ことわる気はない。",
  "Ele foi o primeiro a acordar. Não deixe as conchas se fecharem.": "やつが最初に目をさました。貝を閉じさせるな。",
  "Todas as pistas descem para o mesmo lugar. No Abismo Sem Fundo, onde só pérolas gigantes iluminam a escuridão, o Kraken guarda a última peça do disco. Daqui não existe volta fácil.": "すべての手がかりは、同じ場所へとおりていく。巨大な真珠だけが暗やみを照らす底なしの深淵で、クラーケンが円盤の最後のかけらを守っている。ここからは、かんたんには帰れない。",
  "Diário de bordo. Vencemos o Kraken. Vou escrever de novo para acreditar: vencemos o Kraken. A última peça brilha na minha mão, com um tridente no centro. Atrás do esconderijo dele, há uma parede que não foi feita pelo mar.": "航海日誌。おれたちはクラーケンに勝った。信じられるように、もう一度書く。おれたちはクラーケンに勝った。最後のかけらが手のなかで光っている。中央には三叉の矛。やつのすみかの奥には、海がつくったものではない壁がある。",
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

// Capítulo 2 (livro e pergaminhos das ilhas), traduzido em 30-12-2026. Mudou o texto em português lá em cima? Mude a chave aqui também.
const HIST2_TR = {
 en: {
  "A Capitã da Rosa": "The Captain of the Rose",
  "A Câmara": "The Chamber",
  "Fim do Capítulo 2": "End of Chapter 2",
  "Símbolo do Mapa": "Map symbol",
  "Lenda vencida!": "Legend defeated!",
  "Medusa": "Medusa",
  "Minotauro": "Minotaur",
  "Ciclope": "Cyclops",
  "Hidra": "Hydra",
  "A luz dourada ficou para trás, e o navio saiu num mar claro como vidro. Lá embaixo, colunas de mármore e estátuas gigantes dormiam na areia. Nenhuma carta náutica do mundo mostrava aquele lugar.": "The golden light fell behind, and the ship came out onto a sea as clear as glass. Far below, marble columns and giant statues slept in the sand. No chart in the world showed that place.",
  "Baltazar passou a mão pela amurada, desconfiado. \"Uma vida inteira no mar, e nunca vi onda pedir licença.\" Era verdade. Ali, até o vento parecia obedecer a alguém.": "Baltazar ran his hand along the rail, suspicious. \"A whole life at sea, and I've never seen a wave ask permission.\" It was true. Out here, even the wind seemed to obey someone.",
  "Jasper abriu o Mapa dos Deuses. Dez marcas cercavam o oceano, as mesmas gravuras do disco, todas apagadas. \"Dez guardiões\", disse ele. \"Dez motivos para voltar\", disse Baltazar. Nenhum dos dois virou o leme.": "Jasper opened the Map of the Gods. Ten marks ringed the ocean, the same engravings as on the disc, all of them dark. \"Ten guardians,\" he said. \"Ten reasons to turn back,\" said Baltazar. Neither of them touched the helm.",
  "Ao amanhecer, havia uma folha presa no mastro. Dez anotações curtas, na mesma letra apressada e torta do primeiro mapa. Nenhum bote por perto, nenhuma vela no horizonte. Baltazar passou a noite seguinte acordado, de costas para o mastro.": "At dawn, there was a sheet of paper pinned to the mast. Ten short notes, in the same hurried, crooked hand as the first map. No boat nearby, no sail on the horizon. Baltazar spent the next night awake, with his back to the mast.",
  "Foi nessa noite que ele mostrou a bússola. \"Era de Archibald. Foi a única coisa que ficou no convés.\" A agulha não se mexia desde então. \"Guardo para devolver\", disse o velho, e fechou a mão.": "That was the night he showed the compass. \"It was Archibald's. It was the only thing left on the deck.\" The needle hadn't moved since. \"I'm keeping it to give it back,\" said the old man, and he closed his hand.",
  "A primeira ilha surgiu com o sol. Na praia, um navio de vela vermelha estava parado de frente para o vento. O vento era forte. A vela não se mexia.": "The first island rose with the sun. On the beach, a ship with a red sail stood still, facing the wind. The wind was strong. The sail did not move.",
  "\"Essa adaga é minha.\" A espada parou a um palmo do pescoço de Jasper. Quem a segurava usava um tricórnio vermelho com uma rosa e tinha o olhar firme de quem não repete um aviso.": "\"That dagger is mine.\" The sword stopped a hand's breadth from Jasper's neck. The one holding it wore a red tricorn with a rose, and had the steady gaze of someone who does not repeat a warning.",
  "Chamava-se Morgana. Tinha perdido a adaga na Praia do Tesouro, fugindo do caranguejo. \"Eu não fugi. Recuei\", corrigiu ela. Jasper devolveu a adaga pelo cabo. \"Eu o venci.\" Morgana olhou para Baltazar. \"Ele é sempre assim?\" \"Piora\", disse o velho.": "Her name was Morgana. She had lost the dagger on Treasure Beach, running from the crab. \"I didn't run. I fell back,\" she corrected. Jasper handed her the dagger, hilt first. \"I beat it.\" Morgana looked at Baltazar. \"Is he always like this?\" \"He gets worse,\" said the old man.",
  "A Medusa tinha transformado em pedra o navio dela, com tudo o que havia a bordo. Morgana encostou a mão no casco frio e ficou em silêncio. Sempre tinha navegado sozinha. Agora, nem isso.": "Medusa had turned her ship to stone, with everything on board. Morgana laid her hand on the cold hull and said nothing. She had always sailed alone. Now, not even that.",
  "Só um mapa se salvou, dentro do casaco dela. Viera de um desconhecido. Levava às Ilhas Amaldiçoadas, como o de Jasper, mas nenhum símbolo era igual, e um deles marcava outra passagem, escondida. \"Segui a marca e saí aqui\", disse Morgana. \"Não me pergunte como.\" Baltazar olhou para os dois mapas e não gostou de nenhum.": "Only one map had survived, inside her coat. It had come from a stranger. It led to the Cursed Isles, like Jasper's, but not one symbol was the same, and one of them marked another passage, a hidden one. \"I followed the mark and came out here,\" said Morgana. \"Don't ask me how.\" Baltazar looked at the two maps and liked neither.",
  "\"Há lugar no meu navio\", disse Jasper. \"Não recebo ordens\", avisou ela, e subiu. No instante em que pisou no convés ao lado dele, a agulha da bússola de Archibald estremeceu. Baltazar viu. Fechou a mão e não contou a ninguém.": "\"There's room on my ship,\" said Jasper. \"I don't take orders,\" she warned, and climbed aboard. The instant she stepped onto the deck beside him, the needle of Archibald's compass trembled. Baltazar saw it. He closed his hand and told no one.",
  "Atrás da estátua de Afrodite havia uma escada que descia no escuro. Baltazar olhou para os degraus e se sentou na entrada. \"Vão vocês. Alguém precisa saber onde procurar os corpos.\"": "Behind the statue of Aphrodite, a stairway went down into the dark. Baltazar looked at the steps and sat down at the entrance. \"You two go. Someone has to know where to look for the bodies.\"",
  "De repente, o mármore acabou. Dali para baixo a pedra era escura, lisa e morna, sem nenhuma marca de ferramenta. \"Isto não foi feito pelos deuses\", disse Morgana. \"Eles só construíram por cima.\"": "Suddenly, the marble ended. From there down the stone was dark, smooth and warm, without a single tool mark. \"This wasn't made by the gods,\" said Morgana. \"They only built on top of it.\"",
  "No fundo havia uma câmara redonda. No centro, descalça, uma mulher de manto marfim e cabelo branco trançado como uma coroa. Tinha os olhos fechados. Quando Jasper e Morgana entraram lado a lado, ela os abriu.": "At the bottom lay a round chamber. In its center, barefoot, stood a woman in an ivory mantle, her white hair braided like a crown. Her eyes were closed. When Jasper and Morgana walked in side by side, she opened them.",
  "\"Dois rios que nunca deviam se encontrar\", disse ela. \"E, mesmo assim, aqui está o mar.\" Em volta deles, a poeira parou no ar. Uma gota ficou suspensa entre o teto e o chão. Durou um instante. A sacerdotisa não teve medo. Teve esperança.": "\"Two rivers that were never meant to meet,\" she said. \"And yet, here is the sea.\" Around them, the dust stopped in the air. A drop hung between the ceiling and the floor. It lasted an instant. The priestess was not afraid. She was hopeful.",
  "Baltazar desceu reclamando da escada e se calou no último degrau. Na parede havia um símbolo gravado. Ele tirou a bússola do bolso, com a mão trêmula. O mesmo símbolo estava na tampa. \"Archibald passou a vida procurando isto.\"": "Baltazar came down grumbling about the stairs and fell silent on the last step. There was a symbol carved in the wall. He took the compass from his pocket with a trembling hand. The same symbol was on the lid. \"Archibald spent his life looking for this.\"",
  "A sacerdotisa tocou a bússola e disse uma única palavra, numa língua que o mundo esqueceu. Nenhum deles a conhecia. Todos entenderam: \"Despertar.\" A agulha girou, e a câmara se encheu de luz.": "The priestess touched the compass and spoke a single word, in a language the world had forgotten. None of them knew it. All of them understood: \"Awaken.\" The needle spun, and the chamber filled with light.",
  "A luz formou pedaços de uma cidade impossível, que se desfaziam no ar. No meio deles, a sacerdotisa discutia com um homem diante de uma máquina. \"Você não sabe o que está abrindo.\" \"Sei o que vamos perder se eu não abrir.\" A mão dele desceu, e a imagem se partiu.": "The light shaped pieces of an impossible city, crumbling in the air. Among them, the priestess was arguing with a man in front of a machine. \"You don't know what you're opening.\" \"I know what we'll lose if I don't.\" His hand came down, and the image shattered.",
  "\"Quem é ele?\", perguntou Morgana. A sacerdotisa demorou a responder. \"Alguém que queria salvar todos.\" Olhou para a bússola até a luz se apagar. \"Meu nome é Ilara. Fui lançada para longe do meu tempo, e já esperei o bastante. Vou com vocês enquanto o caminho for o mesmo.\"": "\"Who is he?\" asked Morgana. The priestess took a while to answer. \"Someone who wanted to save everyone.\" She watched the compass until its light went out. \"My name is Ilara. I was cast far from my own time, and I have waited long enough. I'll go with you for as long as the path is the same.\"",
  "A porta atrás do trono se abriu com um gemido longo. Do outro lado, as paredes estavam cobertas de sinais, do chão até onde a luz alcançava. Eram os mesmos sinais do labirinto e da câmara.": "The door behind the throne opened with a long groan. On the other side, the walls were covered in signs, from the floor to as high as the light could reach. They were the same signs as in the labyrinth and the chamber.",
  "\"Já estavam aqui quando chegamos\", disse Poseidon. \"Construímos por cima e juramos não perguntar.\" \"Por quê?\", quis saber Jasper. O senhor dos mares demorou. \"Porque tivemos medo da resposta.\"": "\"They were already here when we came,\" said Poseidon. \"We built on top of them and swore not to ask.\" \"Why?\" Jasper wanted to know. The lord of the seas took his time. \"Because we were afraid of the answer.\"",
  "A sacerdotisa passou os dedos pela parede, como quem reencontra uma carta antiga. \"Meu povo não guardou tudo no mesmo lugar. Uma parte dorme debaixo da água.\" Parou no último sinal. \"A outra dorme debaixo do sol.\"": "The priestess ran her fingers along the wall, like someone finding an old letter again. \"My people did not keep everything in the same place. One part sleeps beneath the water.\" She stopped at the last sign. \"The other sleeps beneath the sun.\"",
  "As dez marcas brilharam juntas, e o Mapa dos Deuses se redesenhou. As ondas viraram dunas. No centro surgiu um sol enterrado na areia. A agulha da bússola de Archibald virou para o mesmo lado e parou.": "The ten marks shone together, and the Map of the Gods redrew itself. The waves became dunes. In the center appeared a sun buried in the sand. The needle of Archibald's compass turned the same way and stopped.",
  "\"Areia\", resmungou Baltazar. \"Uma vida inteira no mar para terminar na areia.\" Mas foi o primeiro a soltar as amarras. \"Se Archibald seguiu esse símbolo, é para lá que eu vou.\"": "\"Sand,\" grumbled Baltazar. \"A whole life at sea, only to end up in the sand.\" But he was the first to cast off the lines. \"If Archibald followed that symbol, that's where I'm going.\"",
  "Naquela noite, Jasper e Morgana ficaram na proa. \"Você ainda pode voltar\", disse ela. \"Você também.\" Nenhum dos dois se mexeu. Ao redor deles, a chuva fina parou no ar por um instante. Eles não notaram. A sacerdotisa, sim.": "That night, Jasper and Morgana stayed at the bow. \"You can still turn back,\" she said. \"So can you.\" Neither of them moved. Around them, the fine rain stopped in the air for an instant. They didn't notice. The priestess did.",
  "De longe, uma figura de chapéu contou quatro pessoas no convés. Ficou ali, em silêncio, até as velas sumirem na névoa. Quando o vento mudou, o rochedo estava vazio. O REINO DO SOL ESQUECIDO AGUARDA SOB A AREIA.": "From afar, a figure in a hat counted four people on the deck. It stayed there, in silence, until the sails vanished into the mist. When the wind changed, the rock was empty. THE KINGDOM OF THE FORGOTTEN SUN AWAITS BENEATH THE SAND.",
  "Ilha das Estátuas": "Isle of Statues",
  "Não a olhe nos olhos. Olhe para o que reflete.": "Don't look her in the eye. Look at what reflects.",
  "Guerreiros, reis e marinheiros enchem a praia, todos de pedra. Entre eles há um navio inteiro, petrificado da quilha ao mastro. Só a vela continua vermelha.": "Warriors, kings and sailors crowd the beach, all of them stone. Among them stands an entire ship, petrified from keel to mast. Only the sail is still red.",
  "Diário de bordo. Vencemos a Medusa olhando só para o reflexo dela na lâmina da adaga. Foi então que reparei: a rosa do cabo é igual à rosa da vela do navio de pedra. Baltazar também reparou. Atrás das estátuas, alguém desembainhou uma espada.": "Ship's log. We beat Medusa by looking only at her reflection in the dagger's blade. That was when I noticed: the rose on the hilt matches the rose on the stone ship's sail. Baltazar noticed too. Behind the statues, someone drew a sword.",
  "Labirinto de Pedra": "Stone Labyrinth",
  "Ele conhece todos os caminhos, menos o que você inventar.": "He knows every path, except the one you make up.",
  "Sob o templo corre um labirinto que ninguém terminou de desenhar. O Minotauro nasceu ali dentro e nunca viu o céu. Ele não guarda a saída. Guarda o centro.": "Beneath the temple runs a labyrinth no one ever finished drawing. The Minotaur was born in there and has never seen the sky. He doesn't guard the exit. He guards the center.",
  "Diário de bordo. Eu queria ir para a esquerda, Morgana para a direita, e discutimos em cada esquina. Foi o que nos salvou: nem o Minotauro conseguia adivinhar para onde iríamos. No centro havia só uma parede, muito mais velha que o resto, coberta de sinais que ninguém soube ler.": "Ship's log. I wanted to go left, Morgana wanted to go right, and we argued at every corner. That's what saved us: not even the Minotaur could guess where we'd go. At the center there was only a wall, far older than the rest, covered in signs none of us could read.",
  "Montanha da Forja": "Forge Mountain",
  "Ele só enxerga o que está na frente dele. Quase todo mundo é assim.": "He only sees what's right in front of him. Almost everyone is like that.",
  "No alto da montanha, o Ciclope trabalha numa bigorna maior que um navio. Foi ele quem forjou os raios de Zeus. Ninguém sobe ali sem ser convidado, e ele nunca convidou ninguém.": "High on the mountain, the Cyclops works at an anvil bigger than a ship. It was he who forged the lightning of Zeus. No one goes up there uninvited, and he has never invited anyone.",
  "Diário de bordo. No meio da luta, a bússola caiu do bolso de Baltazar. Vencido, o Ciclope a pegou com dois dedos, e achei que ia esmagá-la. Ele a examinou e devolveu com cuidado. \"Isto não saiu da minha forja. Nem da forja de nenhum deus.\" Baltazar passou o resto do dia calado.": "Ship's log. In the middle of the fight, the compass fell out of Baltazar's pocket. Beaten, the Cyclops picked it up with two fingers, and I thought he would crush it. He studied it and gave it back with care. \"This didn't come from my forge. Nor from the forge of any god.\" Baltazar was silent for the rest of the day.",
  "Pântano Negro": "Black Swamp",
  "Cortar uma cabeça é fácil. O erro é tentar sozinho.": "Cutting off a head is easy. The mistake is trying it alone.",
  "A água do pântano é escura e não faz ondas. Para cada cabeça que a Hidra perde, duas nascem no lugar. As espadas enferrujadas no lodo são de quem descobriu isso tarde demais.": "The swamp water is dark and makes no waves. For every head the Hydra loses, two grow in its place. The rusted swords in the mud belong to those who found that out too late.",
  "Diário de bordo. Eu distraía, Morgana cortava, e Baltazar queimava os pescoços reclamando do cheiro. Foi a primeira vez que lutamos como uma tripulação. Ninguém comentou. À noite havia três canecas na mesa, e Baltazar ficou muito tempo olhando para elas.": "Ship's log. I drew its attention, Morgana cut, and Baltazar burned the necks while complaining about the smell. It was the first time we fought as a crew. No one mentioned it. That night there were three mugs on the table, and Baltazar looked at them for a long time.",
  "Portões do Submundo": "Gates of the Underworld",
  "Ele não odeia ninguém. Só cumpre o que prometeu.": "He doesn't hate anyone. He's only keeping his promise.",
  "Diante dos portões de ferro, três cabeças nunca dormem ao mesmo tempo. Cérbero deixa os mortos entrarem e não deixa nenhum sair. Os vivos, ele estranha.": "Before the iron gates, three heads never sleep at the same time. Cerberus lets the dead come in and lets none of them out. The living, he does not trust.",
  "Diário de bordo. Na última investida, Morgana me puxou para longe dos dentes e rasgou a manga do meu casaco. À noite ela a costurou, torta, dizendo que um navio não pode ficar sem capitão. Foi a primeira vez que me chamou assim. Os portões continuam fechados. Só um deus pode abri-los.": "Ship's log. In the last charge, Morgana pulled me away from the teeth and tore the sleeve of my coat. That night she sewed it back, crooked, saying a ship can't be left without a captain. It was the first time she called me that. The gates are still shut. Only a god can open them.",
  "Monte Olimpo": "Mount Olympus",
  "Ele fala alto para que ninguém perceba que está preocupado.": "He speaks loudly so no one will notice he's worried.",
  "Acima das nuvens, Zeus julga os mortais antes de ouvi-los. Para ele, um pirata com o Mapa dos Deuses só pode ser um ladrão. A sentença já está pronta. Falta o raio.": "Above the clouds, Zeus judges mortals before he hears them. To him, a pirate with the Map of the Gods can only be a thief. The sentence is already decided. All that's missing is the lightning.",
  "Diário de bordo. Zeus perdeu e não ficou furioso. Ficou quieto, o que foi pior. \"Vocês pensam que somos o começo de tudo\", disse. \"Nós também pensávamos.\" Morgana perguntou o que havia antes. O senhor dos raios olhou para o céu vazio e não respondeu.": "Ship's log. Zeus lost and didn't rage. He went quiet, which was worse. \"You think we are the beginning of everything,\" he said. \"So did we.\" Morgana asked what came before. The lord of lightning looked at the empty sky and did not answer.",
  "Reino dos Mortos": "Realm of the Dead",
  "Ele não mente. Pergunte só o que aguentar ouvir.": "He doesn't lie. Ask only what you can bear to hear.",
  "Com Zeus vencido, os portões do Submundo se abriram. Hades governa um reino onde nada muda. Cada morto está anotado no seu livro, e ele conhece todos pelo nome.": "With Zeus defeated, the gates of the Underworld opened. Hades rules a realm where nothing changes. Every one of the dead is written in his book, and he knows them all by name.",
  "Diário de bordo. Baltazar pediu um nome só. Hades virou as páginas sem pressa. \"Archibald não está entre os mortos.\" Depois mostrou o livro. \"Mas há páginas arrancadas, e nem eu sei quem estava nelas.\" Baltazar chorou. Eu e Morgana olhamos para o outro lado, por respeito.": "Ship's log. Baltazar asked for a single name. Hades turned the pages without haste. \"Archibald is not among the dead.\" Then he showed us the book. \"But there are pages torn out, and not even I know who was on them.\" Baltazar wept. Morgana and I looked away, out of respect.",
  "Arena da Guerra": "Arena of War",
  "Ele vai pedir que vocês lutem entre si. A resposta é de vocês.": "He will ask you to fight each other. The answer is yours.",
  "A areia da arena está coberta de espadas gastas. Ares não quer tesouro nem tributo. Quer ver uma boa luta, e acredita que a melhor de todas é entre dois amigos.": "The sand of the arena is covered in worn-out swords. Ares wants neither treasure nor tribute. He wants to see a good fight, and he believes the best of all is between two friends.",
  "Diário de bordo. Ares prometeu caminho livre a quem de nós dois vencesse o outro. Morgana jogou a espada na areia antes de mim. Lutamos juntos contra ele. Na volta, ela me entregou a adaga da rosa. \"Fique com ela. Assim eu sei onde encontrar.\"": "Ship's log. Ares promised free passage to whichever of us beat the other. Morgana threw her sword on the sand before I did. We fought him together. On the way back, she handed me the rose dagger. \"Keep it. That way I'll know where to find it.\"",
  "Jardins de Espuma": "Gardens of Foam",
  "(Riscada com tanta força que o papel rasgou.)": "(Crossed out so hard that the paper tore.)",
  "Num jardim cercado de espuma, Afrodite recebe os visitantes com um sorriso e nenhuma resposta. Ela sabe mais do que diz. E olha para o céu antes de cada frase, como quem teme ser ouvida.": "In a garden ringed with foam, Aphrodite greets her visitors with a smile and no answers. She knows more than she says. And she looks at the sky before every sentence, as if afraid of being heard.",
  "Diário de bordo. Vencida, Afrodite chegou bem perto de nós. \"Não posso dizer onde ela está\", sussurrou. \"Alguma coisa escuta.\" Depois falou alto, como se fosse para outra pessoa: \"Visitem o meu templo antes de partir. A estátua é ainda mais bonita vista de trás.\"": "Ship's log. Defeated, Aphrodite came very close to us. \"I can't tell you where she is,\" she whispered. \"Something is listening.\" Then she spoke aloud, as if to someone else: \"Visit my temple before you leave. The statue is even lovelier from behind.\"",
  "Cidade Submersa": "Sunken City",
  "Ele não guarda um tesouro. Guarda uma porta.": "He isn't guarding a treasure. He's guarding a door.",
  "Todas as marcas do Mapa cercam o mesmo ponto. Na cidade submersa, entre colunas maiores que montanhas, Poseidon espera com o tridente na mão. Nenhum navio desceu até ali e voltou.": "Every mark on the Map circles the same point. In the sunken city, among columns taller than mountains, Poseidon waits with the trident in his hand. No ship has ever gone down there and come back.",
  "Diário de bordo. Vencemos Poseidon, e o oceano inteiro ficou em silêncio, como se prendesse a respiração. A décima marca se acendeu. \"Eu não protegia isto de vocês\", disse ele, baixando o tridente. \"Protegia vocês disto.\" Atrás do trono há uma sala que ele nunca deixou ninguém abrir.": "Ship's log. We beat Poseidon, and the whole ocean fell silent, as if holding its breath. The tenth mark lit up. \"I wasn't protecting this from you,\" he said, lowering the trident. \"I was protecting you from this.\" Behind the throne there is a room he never let anyone open."
 },
 es: {
  "A Capitã da Rosa": "La Capitana de la Rosa",
  "A Câmara": "La Cámara",
  "Fim do Capítulo 2": "Fin del Capítulo 2",
  "Símbolo do Mapa": "Símbolo del Mapa",
  "Lenda vencida!": "¡Leyenda vencida!",
  "Medusa": "Medusa",
  "Minotauro": "Minotauro",
  "Ciclope": "Cíclope",
  "Hidra": "Hidra",
  "A luz dourada ficou para trás, e o navio saiu num mar claro como vidro. Lá embaixo, colunas de mármore e estátuas gigantes dormiam na areia. Nenhuma carta náutica do mundo mostrava aquele lugar.": "La luz dorada quedó atrás, y el barco salió a un mar claro como el vidrio. Allá abajo, columnas de mármol y estatuas gigantes dormían en la arena. Ninguna carta náutica del mundo mostraba aquel lugar.",
  "Baltazar passou a mão pela amurada, desconfiado. \"Uma vida inteira no mar, e nunca vi onda pedir licença.\" Era verdade. Ali, até o vento parecia obedecer a alguém.": "Baltazar pasó la mano por la borda, desconfiado. \"Toda una vida en el mar, y nunca vi una ola pedir permiso.\" Era verdad. Allí, hasta el viento parecía obedecer a alguien.",
  "Jasper abriu o Mapa dos Deuses. Dez marcas cercavam o oceano, as mesmas gravuras do disco, todas apagadas. \"Dez guardiões\", disse ele. \"Dez motivos para voltar\", disse Baltazar. Nenhum dos dois virou o leme.": "Jasper abrió el Mapa de los Dioses. Diez marcas rodeaban el océano, los mismos grabados del disco, todas apagadas. \"Diez guardianes\", dijo. \"Diez motivos para volver\", dijo Baltazar. Ninguno de los dos giró el timón.",
  "Ao amanhecer, havia uma folha presa no mastro. Dez anotações curtas, na mesma letra apressada e torta do primeiro mapa. Nenhum bote por perto, nenhuma vela no horizonte. Baltazar passou a noite seguinte acordado, de costas para o mastro.": "Al amanecer, había una hoja clavada en el mástil. Diez notas cortas, con la misma letra apresurada y torcida del primer mapa. Ningún bote cerca, ninguna vela en el horizonte. Baltazar pasó la noche siguiente despierto, de espaldas al mástil.",
  "Foi nessa noite que ele mostrou a bússola. \"Era de Archibald. Foi a única coisa que ficou no convés.\" A agulha não se mexia desde então. \"Guardo para devolver\", disse o velho, e fechou a mão.": "Fue esa noche cuando mostró la brújula. \"Era de Archibald. Fue lo único que quedó en cubierta.\" La aguja no se movía desde entonces. \"La guardo para devolverla\", dijo el viejo, y cerró la mano.",
  "A primeira ilha surgiu com o sol. Na praia, um navio de vela vermelha estava parado de frente para o vento. O vento era forte. A vela não se mexia.": "La primera isla surgió con el sol. En la playa, un barco de vela roja estaba detenido de cara al viento. El viento era fuerte. La vela no se movía.",
  "\"Essa adaga é minha.\" A espada parou a um palmo do pescoço de Jasper. Quem a segurava usava um tricórnio vermelho com uma rosa e tinha o olhar firme de quem não repete um aviso.": "\"Esa daga es mía.\" La espada se detuvo a un palmo del cuello de Jasper. Quien la sostenía llevaba un tricornio rojo con una rosa y tenía la mirada firme de quien no repite una advertencia.",
  "Chamava-se Morgana. Tinha perdido a adaga na Praia do Tesouro, fugindo do caranguejo. \"Eu não fugi. Recuei\", corrigiu ela. Jasper devolveu a adaga pelo cabo. \"Eu o venci.\" Morgana olhou para Baltazar. \"Ele é sempre assim?\" \"Piora\", disse o velho.": "Se llamaba Morgana. Había perdido la daga en la Playa del Tesoro, huyendo del cangrejo. \"Yo no huí. Me replegué\", corrigió ella. Jasper le devolvió la daga por la empuñadura. \"Yo lo vencí.\" Morgana miró a Baltazar. \"¿Siempre es así?\" \"Empeora\", dijo el viejo.",
  "A Medusa tinha transformado em pedra o navio dela, com tudo o que havia a bordo. Morgana encostou a mão no casco frio e ficou em silêncio. Sempre tinha navegado sozinha. Agora, nem isso.": "Medusa había convertido en piedra su barco, con todo lo que había a bordo. Morgana apoyó la mano en el casco frío y guardó silencio. Siempre había navegado sola. Ahora, ni eso.",
  "Só um mapa se salvou, dentro do casaco dela. Viera de um desconhecido. Levava às Ilhas Amaldiçoadas, como o de Jasper, mas nenhum símbolo era igual, e um deles marcava outra passagem, escondida. \"Segui a marca e saí aqui\", disse Morgana. \"Não me pergunte como.\" Baltazar olhou para os dois mapas e não gostou de nenhum.": "Solo se salvó un mapa, dentro de su abrigo. Se lo había dado un desconocido. Llevaba a las Islas Malditas, como el de Jasper, pero ningún símbolo era igual, y uno de ellos marcaba otro pasaje, escondido. \"Seguí la marca y salí aquí\", dijo Morgana. \"No me preguntes cómo.\" Baltazar miró los dos mapas y no le gustó ninguno.",
  "\"Há lugar no meu navio\", disse Jasper. \"Não recebo ordens\", avisou ela, e subiu. No instante em que pisou no convés ao lado dele, a agulha da bússola de Archibald estremeceu. Baltazar viu. Fechou a mão e não contou a ninguém.": "\"Hay lugar en mi barco\", dijo Jasper. \"No recibo órdenes\", advirtió ella, y subió. En el instante en que pisó la cubierta a su lado, la aguja de la brújula de Archibald se estremeció. Baltazar lo vio. Cerró la mano y no se lo contó a nadie.",
  "Atrás da estátua de Afrodite havia uma escada que descia no escuro. Baltazar olhou para os degraus e se sentou na entrada. \"Vão vocês. Alguém precisa saber onde procurar os corpos.\"": "Detrás de la estatua de Afrodita había una escalera que bajaba a la oscuridad. Baltazar miró los escalones y se sentó en la entrada. \"Vayan ustedes. Alguien tiene que saber dónde buscar los cuerpos.\"",
  "De repente, o mármore acabou. Dali para baixo a pedra era escura, lisa e morna, sem nenhuma marca de ferramenta. \"Isto não foi feito pelos deuses\", disse Morgana. \"Eles só construíram por cima.\"": "De repente, el mármol se acabó. De allí hacia abajo la piedra era oscura, lisa y tibia, sin ninguna marca de herramienta. \"Esto no lo hicieron los dioses\", dijo Morgana. \"Ellos solo construyeron encima.\"",
  "No fundo havia uma câmara redonda. No centro, descalça, uma mulher de manto marfim e cabelo branco trançado como uma coroa. Tinha os olhos fechados. Quando Jasper e Morgana entraram lado a lado, ela os abriu.": "En el fondo había una cámara redonda. En el centro, descalza, una mujer de manto marfil y cabello blanco trenzado como una corona. Tenía los ojos cerrados. Cuando Jasper y Morgana entraron uno al lado del otro, los abrió.",
  "\"Dois rios que nunca deviam se encontrar\", disse ela. \"E, mesmo assim, aqui está o mar.\" Em volta deles, a poeira parou no ar. Uma gota ficou suspensa entre o teto e o chão. Durou um instante. A sacerdotisa não teve medo. Teve esperança.": "\"Dos ríos que nunca debían encontrarse\", dijo ella. \"Y, aun así, aquí está el mar.\" A su alrededor, el polvo se detuvo en el aire. Una gota quedó suspendida entre el techo y el suelo. Duró un instante. La sacerdotisa no tuvo miedo. Tuvo esperanza.",
  "Baltazar desceu reclamando da escada e se calou no último degrau. Na parede havia um símbolo gravado. Ele tirou a bússola do bolso, com a mão trêmula. O mesmo símbolo estava na tampa. \"Archibald passou a vida procurando isto.\"": "Baltazar bajó quejándose de la escalera y se calló en el último escalón. En la pared había un símbolo grabado. Sacó la brújula del bolsillo, con la mano temblorosa. El mismo símbolo estaba en la tapa. \"Archibald se pasó la vida buscando esto.\"",
  "A sacerdotisa tocou a bússola e disse uma única palavra, numa língua que o mundo esqueceu. Nenhum deles a conhecia. Todos entenderam: \"Despertar.\" A agulha girou, e a câmara se encheu de luz.": "La sacerdotisa tocó la brújula y dijo una sola palabra, en una lengua que el mundo olvidó. Ninguno de ellos la conocía. Todos entendieron: \"Despertar.\" La aguja giró, y la cámara se llenó de luz.",
  "A luz formou pedaços de uma cidade impossível, que se desfaziam no ar. No meio deles, a sacerdotisa discutia com um homem diante de uma máquina. \"Você não sabe o que está abrindo.\" \"Sei o que vamos perder se eu não abrir.\" A mão dele desceu, e a imagem se partiu.": "La luz formó pedazos de una ciudad imposible, que se deshacían en el aire. En medio de ellos, la sacerdotisa discutía con un hombre frente a una máquina. \"No sabes lo que estás abriendo.\" \"Sé lo que vamos a perder si no lo abro.\" La mano de él bajó, y la imagen se quebró.",
  "\"Quem é ele?\", perguntou Morgana. A sacerdotisa demorou a responder. \"Alguém que queria salvar todos.\" Olhou para a bússola até a luz se apagar. \"Meu nome é Ilara. Fui lançada para longe do meu tempo, e já esperei o bastante. Vou com vocês enquanto o caminho for o mesmo.\"": "\"¿Quién es él?\", preguntó Morgana. La sacerdotisa tardó en responder. \"Alguien que quería salvar a todos.\" Miró la brújula hasta que la luz se apagó. \"Me llamo Ilara. Fui lanzada lejos de mi tiempo, y ya he esperado bastante. Iré con ustedes mientras el camino sea el mismo.\"",
  "A porta atrás do trono se abriu com um gemido longo. Do outro lado, as paredes estavam cobertas de sinais, do chão até onde a luz alcançava. Eram os mesmos sinais do labirinto e da câmara.": "La puerta detrás del trono se abrió con un gemido largo. Al otro lado, las paredes estaban cubiertas de signos, desde el suelo hasta donde alcanzaba la luz. Eran los mismos signos del laberinto y de la cámara.",
  "\"Já estavam aqui quando chegamos\", disse Poseidon. \"Construímos por cima e juramos não perguntar.\" \"Por quê?\", quis saber Jasper. O senhor dos mares demorou. \"Porque tivemos medo da resposta.\"": "\"Ya estaban aquí cuando llegamos\", dijo Poseidón. \"Construimos encima y juramos no preguntar.\" \"¿Por qué?\", quiso saber Jasper. El señor de los mares tardó. \"Porque tuvimos miedo de la respuesta.\"",
  "A sacerdotisa passou os dedos pela parede, como quem reencontra uma carta antiga. \"Meu povo não guardou tudo no mesmo lugar. Uma parte dorme debaixo da água.\" Parou no último sinal. \"A outra dorme debaixo do sol.\"": "La sacerdotisa pasó los dedos por la pared, como quien reencuentra una carta antigua. \"Mi pueblo no guardó todo en el mismo lugar. Una parte duerme bajo el agua.\" Se detuvo en el último signo. \"La otra duerme bajo el sol.\"",
  "As dez marcas brilharam juntas, e o Mapa dos Deuses se redesenhou. As ondas viraram dunas. No centro surgiu um sol enterrado na areia. A agulha da bússola de Archibald virou para o mesmo lado e parou.": "Las diez marcas brillaron juntas, y el Mapa de los Dioses se dibujó de nuevo. Las olas se volvieron dunas. En el centro surgió un sol enterrado en la arena. La aguja de la brújula de Archibald giró hacia el mismo lado y se detuvo.",
  "\"Areia\", resmungou Baltazar. \"Uma vida inteira no mar para terminar na areia.\" Mas foi o primeiro a soltar as amarras. \"Se Archibald seguiu esse símbolo, é para lá que eu vou.\"": "\"Arena\", refunfuñó Baltazar. \"Toda una vida en el mar para terminar en la arena.\" Pero fue el primero en soltar las amarras. \"Si Archibald siguió ese símbolo, hacia allá voy yo.\"",
  "Naquela noite, Jasper e Morgana ficaram na proa. \"Você ainda pode voltar\", disse ela. \"Você também.\" Nenhum dos dois se mexeu. Ao redor deles, a chuva fina parou no ar por um instante. Eles não notaram. A sacerdotisa, sim.": "Aquella noche, Jasper y Morgana se quedaron en la proa. \"Todavía puedes volver\", dijo ella. \"Tú también.\" Ninguno de los dos se movió. A su alrededor, la llovizna se detuvo en el aire por un instante. Ellos no lo notaron. La sacerdotisa, sí.",
  "De longe, uma figura de chapéu contou quatro pessoas no convés. Ficou ali, em silêncio, até as velas sumirem na névoa. Quando o vento mudou, o rochedo estava vazio. O REINO DO SOL ESQUECIDO AGUARDA SOB A AREIA.": "Desde lejos, una figura con sombrero contó cuatro personas en cubierta. Se quedó allí, en silencio, hasta que las velas desaparecieron en la niebla. Cuando el viento cambió, el peñasco estaba vacío. EL REINO DEL SOL OLVIDADO AGUARDA BAJO LA ARENA.",
  "Ilha das Estátuas": "Isla de las Estatuas",
  "Não a olhe nos olhos. Olhe para o que reflete.": "No la mires a los ojos. Mira lo que refleja.",
  "Guerreiros, reis e marinheiros enchem a praia, todos de pedra. Entre eles há um navio inteiro, petrificado da quilha ao mastro. Só a vela continua vermelha.": "Guerreros, reyes y marineros llenan la playa, todos de piedra. Entre ellos hay un barco entero, petrificado de la quilla al mástil. Solo la vela sigue siendo roja.",
  "Diário de bordo. Vencemos a Medusa olhando só para o reflexo dela na lâmina da adaga. Foi então que reparei: a rosa do cabo é igual à rosa da vela do navio de pedra. Baltazar também reparou. Atrás das estátuas, alguém desembainhou uma espada.": "Diario de a bordo. Vencimos a Medusa mirando solo su reflejo en la hoja de la daga. Fue entonces cuando lo noté: la rosa de la empuñadura es igual a la rosa de la vela del barco de piedra. Baltazar también lo notó. Detrás de las estatuas, alguien desenvainó una espada.",
  "Labirinto de Pedra": "Laberinto de Piedra",
  "Ele conhece todos os caminhos, menos o que você inventar.": "Conoce todos los caminos, menos el que tú inventes.",
  "Sob o templo corre um labirinto que ninguém terminou de desenhar. O Minotauro nasceu ali dentro e nunca viu o céu. Ele não guarda a saída. Guarda o centro.": "Bajo el templo corre un laberinto que nadie terminó de dibujar. El Minotauro nació allí dentro y nunca vio el cielo. No guarda la salida. Guarda el centro.",
  "Diário de bordo. Eu queria ir para a esquerda, Morgana para a direita, e discutimos em cada esquina. Foi o que nos salvou: nem o Minotauro conseguia adivinhar para onde iríamos. No centro havia só uma parede, muito mais velha que o resto, coberta de sinais que ninguém soube ler.": "Diario de a bordo. Yo quería ir a la izquierda, Morgana a la derecha, y discutimos en cada esquina. Eso nos salvó: ni el Minotauro lograba adivinar hacia dónde iríamos. En el centro solo había una pared, mucho más vieja que el resto, cubierta de signos que nadie supo leer.",
  "Montanha da Forja": "Montaña de la Forja",
  "Ele só enxerga o que está na frente dele. Quase todo mundo é assim.": "Solo ve lo que tiene delante. Casi todo el mundo es así.",
  "No alto da montanha, o Ciclope trabalha numa bigorna maior que um navio. Foi ele quem forjou os raios de Zeus. Ninguém sobe ali sem ser convidado, e ele nunca convidou ninguém.": "En lo alto de la montaña, el Cíclope trabaja en un yunque más grande que un barco. Fue él quien forjó los rayos de Zeus. Nadie sube allí sin ser invitado, y él nunca invitó a nadie.",
  "Diário de bordo. No meio da luta, a bússola caiu do bolso de Baltazar. Vencido, o Ciclope a pegou com dois dedos, e achei que ia esmagá-la. Ele a examinou e devolveu com cuidado. \"Isto não saiu da minha forja. Nem da forja de nenhum deus.\" Baltazar passou o resto do dia calado.": "Diario de a bordo. En plena lucha, la brújula se cayó del bolsillo de Baltazar. Vencido, el Cíclope la tomó con dos dedos, y creí que iba a aplastarla. La examinó y la devolvió con cuidado. \"Esto no salió de mi forja. Ni de la forja de ningún dios.\" Baltazar pasó el resto del día callado.",
  "Pântano Negro": "Pantano Negro",
  "Cortar uma cabeça é fácil. O erro é tentar sozinho.": "Cortar una cabeza es fácil. El error es intentarlo solo.",
  "A água do pântano é escura e não faz ondas. Para cada cabeça que a Hidra perde, duas nascem no lugar. As espadas enferrujadas no lodo são de quem descobriu isso tarde demais.": "El agua del pantano es oscura y no hace olas. Por cada cabeza que pierde la Hidra, nacen dos en su lugar. Las espadas oxidadas en el lodo son de quienes lo descubrieron demasiado tarde.",
  "Diário de bordo. Eu distraía, Morgana cortava, e Baltazar queimava os pescoços reclamando do cheiro. Foi a primeira vez que lutamos como uma tripulação. Ninguém comentou. À noite havia três canecas na mesa, e Baltazar ficou muito tempo olhando para elas.": "Diario de a bordo. Yo la distraía, Morgana cortaba, y Baltazar quemaba los cuellos quejándose del olor. Fue la primera vez que luchamos como una tripulación. Nadie lo comentó. Por la noche había tres jarras en la mesa, y Baltazar se quedó mucho tiempo mirándolas.",
  "Portões do Submundo": "Puertas del Inframundo",
  "Ele não odeia ninguém. Só cumpre o que prometeu.": "No odia a nadie. Solo cumple lo que prometió.",
  "Diante dos portões de ferro, três cabeças nunca dormem ao mesmo tempo. Cérbero deixa os mortos entrarem e não deixa nenhum sair. Os vivos, ele estranha.": "Ante las puertas de hierro, tres cabezas nunca duermen al mismo tiempo. Cerbero deja entrar a los muertos y no deja salir a ninguno. De los vivos, desconfía.",
  "Diário de bordo. Na última investida, Morgana me puxou para longe dos dentes e rasgou a manga do meu casaco. À noite ela a costurou, torta, dizendo que um navio não pode ficar sem capitão. Foi a primeira vez que me chamou assim. Os portões continuam fechados. Só um deus pode abri-los.": "Diario de a bordo. En la última embestida, Morgana me apartó de los dientes y me rasgó la manga del abrigo. Por la noche la cosió, torcida, diciendo que un barco no puede quedarse sin capitán. Fue la primera vez que me llamó así. Las puertas siguen cerradas. Solo un dios puede abrirlas.",
  "Monte Olimpo": "Monte Olimpo",
  "Ele fala alto para que ninguém perceba que está preocupado.": "Habla fuerte para que nadie note que está preocupado.",
  "Acima das nuvens, Zeus julga os mortais antes de ouvi-los. Para ele, um pirata com o Mapa dos Deuses só pode ser um ladrão. A sentença já está pronta. Falta o raio.": "Por encima de las nubes, Zeus juzga a los mortales antes de escucharlos. Para él, un pirata con el Mapa de los Dioses solo puede ser un ladrón. La sentencia ya está lista. Falta el rayo.",
  "Diário de bordo. Zeus perdeu e não ficou furioso. Ficou quieto, o que foi pior. \"Vocês pensam que somos o começo de tudo\", disse. \"Nós também pensávamos.\" Morgana perguntou o que havia antes. O senhor dos raios olhou para o céu vazio e não respondeu.": "Diario de a bordo. Zeus perdió y no se enfureció. Se quedó callado, lo que fue peor. \"Creen que somos el comienzo de todo\", dijo. \"Nosotros también lo creíamos.\" Morgana preguntó qué había antes. El señor de los rayos miró el cielo vacío y no respondió.",
  "Reino dos Mortos": "Reino de los Muertos",
  "Ele não mente. Pergunte só o que aguentar ouvir.": "Él no miente. Pregunta solo lo que soportes oír.",
  "Com Zeus vencido, os portões do Submundo se abriram. Hades governa um reino onde nada muda. Cada morto está anotado no seu livro, e ele conhece todos pelo nome.": "Con Zeus vencido, las puertas del Inframundo se abrieron. Hades gobierna un reino donde nada cambia. Cada muerto está anotado en su libro, y él los conoce a todos por su nombre.",
  "Diário de bordo. Baltazar pediu um nome só. Hades virou as páginas sem pressa. \"Archibald não está entre os mortos.\" Depois mostrou o livro. \"Mas há páginas arrancadas, e nem eu sei quem estava nelas.\" Baltazar chorou. Eu e Morgana olhamos para o outro lado, por respeito.": "Diario de a bordo. Baltazar pidió un solo nombre. Hades pasó las páginas sin prisa. \"Archibald no está entre los muertos.\" Después mostró el libro. \"Pero hay páginas arrancadas, y ni yo sé quién estaba en ellas.\" Baltazar lloró. Morgana y yo miramos hacia otro lado, por respeto.",
  "Arena da Guerra": "Arena de la Guerra",
  "Ele vai pedir que vocês lutem entre si. A resposta é de vocês.": "Les pedirá que luchen entre ustedes. La respuesta es suya.",
  "A areia da arena está coberta de espadas gastas. Ares não quer tesouro nem tributo. Quer ver uma boa luta, e acredita que a melhor de todas é entre dois amigos.": "La arena está cubierta de espadas gastadas. Ares no quiere tesoros ni tributos. Quiere ver una buena lucha, y cree que la mejor de todas es entre dos amigos.",
  "Diário de bordo. Ares prometeu caminho livre a quem de nós dois vencesse o outro. Morgana jogou a espada na areia antes de mim. Lutamos juntos contra ele. Na volta, ela me entregou a adaga da rosa. \"Fique com ela. Assim eu sei onde encontrar.\"": "Diario de a bordo. Ares prometió paso libre a quien de los dos venciera al otro. Morgana arrojó la espada a la arena antes que yo. Luchamos juntos contra él. De regreso, me entregó la daga de la rosa. \"Quédate con ella. Así sé dónde encontrarla.\"",
  "Jardins de Espuma": "Jardines de Espuma",
  "(Riscada com tanta força que o papel rasgou.)": "(Tachada con tanta fuerza que el papel se rasgó.)",
  "Num jardim cercado de espuma, Afrodite recebe os visitantes com um sorriso e nenhuma resposta. Ela sabe mais do que diz. E olha para o céu antes de cada frase, como quem teme ser ouvida.": "En un jardín rodeado de espuma, Afrodita recibe a los visitantes con una sonrisa y ninguna respuesta. Sabe más de lo que dice. Y mira al cielo antes de cada frase, como quien teme ser oída.",
  "Diário de bordo. Vencida, Afrodite chegou bem perto de nós. \"Não posso dizer onde ela está\", sussurrou. \"Alguma coisa escuta.\" Depois falou alto, como se fosse para outra pessoa: \"Visitem o meu templo antes de partir. A estátua é ainda mais bonita vista de trás.\"": "Diario de a bordo. Vencida, Afrodita se acercó mucho a nosotros. \"No puedo decir dónde está ella\", susurró. \"Algo escucha.\" Después habló en voz alta, como si fuera para otra persona: \"Visiten mi templo antes de partir. La estatua es aún más bella vista desde atrás.\"",
  "Cidade Submersa": "Ciudad Sumergida",
  "Ele não guarda um tesouro. Guarda uma porta.": "No guarda un tesoro. Guarda una puerta.",
  "Todas as marcas do Mapa cercam o mesmo ponto. Na cidade submersa, entre colunas maiores que montanhas, Poseidon espera com o tridente na mão. Nenhum navio desceu até ali e voltou.": "Todas las marcas del Mapa rodean el mismo punto. En la ciudad sumergida, entre columnas más grandes que montañas, Poseidón espera con el tridente en la mano. Ningún barco bajó hasta allí y volvió.",
  "Diário de bordo. Vencemos Poseidon, e o oceano inteiro ficou em silêncio, como se prendesse a respiração. A décima marca se acendeu. \"Eu não protegia isto de vocês\", disse ele, baixando o tridente. \"Protegia vocês disto.\" Atrás do trono há uma sala que ele nunca deixou ninguém abrir.": "Diario de a bordo. Vencimos a Poseidón, y el océano entero quedó en silencio, como si contuviera la respiración. La décima marca se encendió. \"Yo no protegía esto de ustedes\", dijo él, bajando el tridente. \"Los protegía a ustedes de esto.\" Detrás del trono hay una sala que nunca dejó abrir a nadie."
 },
 it: {
  "A Capitã da Rosa": "La Capitana della Rosa",
  "A Câmara": "La Camera",
  "Fim do Capítulo 2": "Fine del Capitolo 2",
  "Símbolo do Mapa": "Simbolo della Mappa",
  "Lenda vencida!": "Leggenda sconfitta!",
  "Medusa": "Medusa",
  "Minotauro": "Minotauro",
  "Ciclope": "Ciclope",
  "Hidra": "Idra",
  "A luz dourada ficou para trás, e o navio saiu num mar claro como vidro. Lá embaixo, colunas de mármore e estátuas gigantes dormiam na areia. Nenhuma carta náutica do mundo mostrava aquele lugar.": "La luce dorata rimase alle spalle, e la nave uscì in un mare limpido come il vetro. Laggiù, colonne di marmo e statue gigantesche dormivano nella sabbia. Nessuna carta nautica al mondo mostrava quel luogo.",
  "Baltazar passou a mão pela amurada, desconfiado. \"Uma vida inteira no mar, e nunca vi onda pedir licença.\" Era verdade. Ali, até o vento parecia obedecer a alguém.": "Baltazar passò la mano sul parapetto, diffidente. \"Una vita intera in mare, e non ho mai visto un'onda chiedere permesso.\" Era vero. Lì, perfino il vento sembrava obbedire a qualcuno.",
  "Jasper abriu o Mapa dos Deuses. Dez marcas cercavam o oceano, as mesmas gravuras do disco, todas apagadas. \"Dez guardiões\", disse ele. \"Dez motivos para voltar\", disse Baltazar. Nenhum dos dois virou o leme.": "Jasper aprì la Mappa degli Dei. Dieci segni circondavano l'oceano, le stesse incisioni del disco, tutti spenti. \"Dieci guardiani\", disse. \"Dieci motivi per tornare indietro\", disse Baltazar. Nessuno dei due girò il timone.",
  "Ao amanhecer, havia uma folha presa no mastro. Dez anotações curtas, na mesma letra apressada e torta do primeiro mapa. Nenhum bote por perto, nenhuma vela no horizonte. Baltazar passou a noite seguinte acordado, de costas para o mastro.": "All'alba c'era un foglio fissato all'albero. Dieci brevi note, nella stessa grafia frettolosa e storta della prima mappa. Nessuna barca vicina, nessuna vela all'orizzonte. Baltazar passò la notte seguente sveglio, con le spalle all'albero.",
  "Foi nessa noite que ele mostrou a bússola. \"Era de Archibald. Foi a única coisa que ficou no convés.\" A agulha não se mexia desde então. \"Guardo para devolver\", disse o velho, e fechou a mão.": "Fu quella notte che mostrò la bussola. \"Era di Archibald. È l'unica cosa rimasta sul ponte.\" L'ago non si muoveva da allora. \"La tengo per restituirla\", disse il vecchio, e chiuse la mano.",
  "A primeira ilha surgiu com o sol. Na praia, um navio de vela vermelha estava parado de frente para o vento. O vento era forte. A vela não se mexia.": "La prima isola apparve con il sole. Sulla spiaggia, una nave dalla vela rossa stava ferma con la prua al vento. Il vento era forte. La vela non si muoveva.",
  "\"Essa adaga é minha.\" A espada parou a um palmo do pescoço de Jasper. Quem a segurava usava um tricórnio vermelho com uma rosa e tinha o olhar firme de quem não repete um aviso.": "\"Quel pugnale è mio.\" La spada si fermò a un palmo dal collo di Jasper. Chi la impugnava portava un tricorno rosso con una rosa e aveva lo sguardo fermo di chi non ripete un avvertimento.",
  "Chamava-se Morgana. Tinha perdido a adaga na Praia do Tesouro, fugindo do caranguejo. \"Eu não fugi. Recuei\", corrigiu ela. Jasper devolveu a adaga pelo cabo. \"Eu o venci.\" Morgana olhou para Baltazar. \"Ele é sempre assim?\" \"Piora\", disse o velho.": "Si chiamava Morgana. Aveva perso il pugnale sulla Spiaggia del Tesoro, fuggendo dal granchio. \"Non sono fuggita. Mi sono ritirata\", corresse lei. Jasper le restituì il pugnale porgendole l'elsa. \"Io l'ho sconfitto.\" Morgana guardò Baltazar. \"Fa sempre così?\" \"Peggiora\", disse il vecchio.",
  "A Medusa tinha transformado em pedra o navio dela, com tudo o que havia a bordo. Morgana encostou a mão no casco frio e ficou em silêncio. Sempre tinha navegado sozinha. Agora, nem isso.": "Medusa aveva trasformato in pietra la sua nave, con tutto ciò che c'era a bordo. Morgana posò la mano sullo scafo freddo e rimase in silenzio. Aveva sempre navigato da sola. Adesso, neanche quello.",
  "Só um mapa se salvou, dentro do casaco dela. Viera de um desconhecido. Levava às Ilhas Amaldiçoadas, como o de Jasper, mas nenhum símbolo era igual, e um deles marcava outra passagem, escondida. \"Segui a marca e saí aqui\", disse Morgana. \"Não me pergunte como.\" Baltazar olhou para os dois mapas e não gostou de nenhum.": "Si salvò solo una mappa, dentro il suo cappotto. Veniva da uno sconosciuto. Portava alle Isole Maledette, come quella di Jasper, ma nessun simbolo era uguale, e uno di essi indicava un altro passaggio, nascosto. \"Ho seguito il segno e sono uscita qui\", disse Morgana. \"Non chiedermi come.\" Baltazar guardò le due mappe e non gliene piacque nessuna.",
  "\"Há lugar no meu navio\", disse Jasper. \"Não recebo ordens\", avisou ela, e subiu. No instante em que pisou no convés ao lado dele, a agulha da bússola de Archibald estremeceu. Baltazar viu. Fechou a mão e não contou a ninguém.": "\"C'è posto sulla mia nave\", disse Jasper. \"Non prendo ordini\", avvertì lei, e salì. Nell'istante in cui mise piede sul ponte accanto a lui, l'ago della bussola di Archibald tremò. Baltazar lo vide. Chiuse la mano e non lo disse a nessuno.",
  "Atrás da estátua de Afrodite havia uma escada que descia no escuro. Baltazar olhou para os degraus e se sentou na entrada. \"Vão vocês. Alguém precisa saber onde procurar os corpos.\"": "Dietro la statua di Afrodite c'era una scala che scendeva nel buio. Baltazar guardò i gradini e si sedette all'ingresso. \"Andate voi. Qualcuno deve pur sapere dove cercare i corpi.\"",
  "De repente, o mármore acabou. Dali para baixo a pedra era escura, lisa e morna, sem nenhuma marca de ferramenta. \"Isto não foi feito pelos deuses\", disse Morgana. \"Eles só construíram por cima.\"": "All'improvviso il marmo finì. Da lì in giù la pietra era scura, liscia e tiepida, senza alcun segno di attrezzi. \"Questo non l'hanno fatto gli dei\", disse Morgana. \"Loro ci hanno solo costruito sopra.\"",
  "No fundo havia uma câmara redonda. No centro, descalça, uma mulher de manto marfim e cabelo branco trançado como uma coroa. Tinha os olhos fechados. Quando Jasper e Morgana entraram lado a lado, ela os abriu.": "In fondo c'era una camera rotonda. Al centro, scalza, una donna dal manto avorio e dai capelli bianchi intrecciati come una corona. Aveva gli occhi chiusi. Quando Jasper e Morgana entrarono fianco a fianco, li aprì.",
  "\"Dois rios que nunca deviam se encontrar\", disse ela. \"E, mesmo assim, aqui está o mar.\" Em volta deles, a poeira parou no ar. Uma gota ficou suspensa entre o teto e o chão. Durou um instante. A sacerdotisa não teve medo. Teve esperança.": "\"Due fiumi che non avrebbero mai dovuto incontrarsi\", disse. \"Eppure, ecco il mare.\" Intorno a loro la polvere si fermò nell'aria. Una goccia rimase sospesa tra il soffitto e il pavimento. Durò un istante. La sacerdotessa non ebbe paura. Ebbe speranza.",
  "Baltazar desceu reclamando da escada e se calou no último degrau. Na parede havia um símbolo gravado. Ele tirou a bússola do bolso, com a mão trêmula. O mesmo símbolo estava na tampa. \"Archibald passou a vida procurando isto.\"": "Baltazar scese lamentandosi della scala e tacque sull'ultimo gradino. Sulla parete c'era un simbolo inciso. Tirò fuori la bussola dalla tasca, con la mano tremante. Lo stesso simbolo era sul coperchio. \"Archibald ha passato la vita a cercare questo.\"",
  "A sacerdotisa tocou a bússola e disse uma única palavra, numa língua que o mundo esqueceu. Nenhum deles a conhecia. Todos entenderam: \"Despertar.\" A agulha girou, e a câmara se encheu de luz.": "La sacerdotessa toccò la bussola e disse una sola parola, in una lingua che il mondo ha dimenticato. Nessuno di loro la conosceva. Tutti capirono: \"Risveglio.\" L'ago girò, e la camera si riempì di luce.",
  "A luz formou pedaços de uma cidade impossível, que se desfaziam no ar. No meio deles, a sacerdotisa discutia com um homem diante de uma máquina. \"Você não sabe o que está abrindo.\" \"Sei o que vamos perder se eu não abrir.\" A mão dele desceu, e a imagem se partiu.": "La luce formò frammenti di una città impossibile, che si dissolvevano nell'aria. In mezzo a essi, la sacerdotessa discuteva con un uomo davanti a una macchina. \"Non sai cosa stai aprendo.\" \"So cosa perderemo se non la apro.\" La mano di lui scese, e l'immagine si spezzò.",
  "\"Quem é ele?\", perguntou Morgana. A sacerdotisa demorou a responder. \"Alguém que queria salvar todos.\" Olhou para a bússola até a luz se apagar. \"Meu nome é Ilara. Fui lançada para longe do meu tempo, e já esperei o bastante. Vou com vocês enquanto o caminho for o mesmo.\"": "\"Chi è lui?\", chiese Morgana. La sacerdotessa tardò a rispondere. \"Qualcuno che voleva salvare tutti.\" Guardò la bussola finché la luce non si spense. \"Mi chiamo Ilara. Sono stata scagliata lontano dal mio tempo, e ho già aspettato abbastanza. Verrò con voi finché la strada sarà la stessa.\"",
  "A porta atrás do trono se abriu com um gemido longo. Do outro lado, as paredes estavam cobertas de sinais, do chão até onde a luz alcançava. Eram os mesmos sinais do labirinto e da câmara.": "La porta dietro il trono si aprì con un lungo gemito. Dall'altra parte, le pareti erano coperte di segni, dal pavimento fin dove arrivava la luce. Erano gli stessi segni del labirinto e della camera.",
  "\"Já estavam aqui quando chegamos\", disse Poseidon. \"Construímos por cima e juramos não perguntar.\" \"Por quê?\", quis saber Jasper. O senhor dos mares demorou. \"Porque tivemos medo da resposta.\"": "\"Erano già qui quando siamo arrivati\", disse Poseidone. \"Ci abbiamo costruito sopra e abbiamo giurato di non chiedere.\" \"Perché?\", volle sapere Jasper. Il signore dei mari esitò. \"Perché avevamo paura della risposta.\"",
  "A sacerdotisa passou os dedos pela parede, como quem reencontra uma carta antiga. \"Meu povo não guardou tudo no mesmo lugar. Uma parte dorme debaixo da água.\" Parou no último sinal. \"A outra dorme debaixo do sol.\"": "La sacerdotessa passò le dita sulla parete, come chi ritrova una vecchia lettera. \"Il mio popolo non ha custodito tutto nello stesso luogo. Una parte dorme sotto l'acqua.\" Si fermò sull'ultimo segno. \"L'altra dorme sotto il sole.\"",
  "As dez marcas brilharam juntas, e o Mapa dos Deuses se redesenhou. As ondas viraram dunas. No centro surgiu um sol enterrado na areia. A agulha da bússola de Archibald virou para o mesmo lado e parou.": "I dieci segni brillarono insieme, e la Mappa degli Dei si ridisegnò. Le onde diventarono dune. Al centro apparve un sole sepolto nella sabbia. L'ago della bussola di Archibald si girò dalla stessa parte e si fermò.",
  "\"Areia\", resmungou Baltazar. \"Uma vida inteira no mar para terminar na areia.\" Mas foi o primeiro a soltar as amarras. \"Se Archibald seguiu esse símbolo, é para lá que eu vou.\"": "\"Sabbia\", borbottò Baltazar. \"Una vita intera in mare per finire nella sabbia.\" Ma fu il primo a mollare gli ormeggi. \"Se Archibald ha seguito quel simbolo, è là che vado anch'io.\"",
  "Naquela noite, Jasper e Morgana ficaram na proa. \"Você ainda pode voltar\", disse ela. \"Você também.\" Nenhum dos dois se mexeu. Ao redor deles, a chuva fina parou no ar por um instante. Eles não notaram. A sacerdotisa, sim.": "Quella notte Jasper e Morgana rimasero a prua. \"Puoi ancora tornare indietro\", disse lei. \"Anche tu.\" Nessuno dei due si mosse. Intorno a loro, la pioggia sottile si fermò nell'aria per un istante. Loro non se ne accorsero. La sacerdotessa sì.",
  "De longe, uma figura de chapéu contou quatro pessoas no convés. Ficou ali, em silêncio, até as velas sumirem na névoa. Quando o vento mudou, o rochedo estava vazio. O REINO DO SOL ESQUECIDO AGUARDA SOB A AREIA.": "Da lontano, una figura col cappello contò quattro persone sul ponte. Rimase lì, in silenzio, finché le vele non svanirono nella nebbia. Quando il vento cambiò, lo scoglio era vuoto. IL REGNO DEL SOLE DIMENTICATO ATTENDE SOTTO LA SABBIA.",
  "Ilha das Estátuas": "Isola delle Statue",
  "Não a olhe nos olhos. Olhe para o que reflete.": "Non guardarla negli occhi. Guarda ciò che riflette.",
  "Guerreiros, reis e marinheiros enchem a praia, todos de pedra. Entre eles há um navio inteiro, petrificado da quilha ao mastro. Só a vela continua vermelha.": "Guerrieri, re e marinai riempiono la spiaggia, tutti di pietra. Tra loro c'è una nave intera, pietrificata dalla chiglia all'albero. Solo la vela è ancora rossa.",
  "Diário de bordo. Vencemos a Medusa olhando só para o reflexo dela na lâmina da adaga. Foi então que reparei: a rosa do cabo é igual à rosa da vela do navio de pedra. Baltazar também reparou. Atrás das estátuas, alguém desembainhou uma espada.": "Diario di bordo. Abbiamo sconfitto Medusa guardando solo il suo riflesso nella lama del pugnale. È stato allora che l'ho notato: la rosa dell'elsa è uguale alla rosa sulla vela della nave di pietra. L'ha notato anche Baltazar. Dietro le statue, qualcuno ha sguainato una spada.",
  "Labirinto de Pedra": "Labirinto di Pietra",
  "Ele conhece todos os caminhos, menos o que você inventar.": "Conosce tutte le strade, tranne quella che inventerai tu.",
  "Sob o templo corre um labirinto que ninguém terminou de desenhar. O Minotauro nasceu ali dentro e nunca viu o céu. Ele não guarda a saída. Guarda o centro.": "Sotto il tempio corre un labirinto che nessuno ha mai finito di disegnare. Il Minotauro è nato lì dentro e non ha mai visto il cielo. Non custodisce l'uscita. Custodisce il centro.",
  "Diário de bordo. Eu queria ir para a esquerda, Morgana para a direita, e discutimos em cada esquina. Foi o que nos salvou: nem o Minotauro conseguia adivinhar para onde iríamos. No centro havia só uma parede, muito mais velha que o resto, coberta de sinais que ninguém soube ler.": "Diario di bordo. Io volevo andare a sinistra, Morgana a destra, e abbiamo litigato a ogni angolo. È stato questo a salvarci: neanche il Minotauro riusciva a indovinare dove saremmo andati. Al centro c'era solo una parete, molto più antica del resto, coperta di segni che nessuno ha saputo leggere.",
  "Montanha da Forja": "Montagna della Fucina",
  "Ele só enxerga o que está na frente dele. Quase todo mundo é assim.": "Vede solo quello che ha davanti. Quasi tutti sono così.",
  "No alto da montanha, o Ciclope trabalha numa bigorna maior que um navio. Foi ele quem forjou os raios de Zeus. Ninguém sobe ali sem ser convidado, e ele nunca convidou ninguém.": "In cima alla montagna, il Ciclope lavora a un'incudine più grande di una nave. È stato lui a forgiare i fulmini di Zeus. Nessuno sale lassù senza invito, e lui non ha mai invitato nessuno.",
  "Diário de bordo. No meio da luta, a bússola caiu do bolso de Baltazar. Vencido, o Ciclope a pegou com dois dedos, e achei que ia esmagá-la. Ele a examinou e devolveu com cuidado. \"Isto não saiu da minha forja. Nem da forja de nenhum deus.\" Baltazar passou o resto do dia calado.": "Diario di bordo. Nel mezzo della lotta, la bussola è caduta dalla tasca di Baltazar. Sconfitto, il Ciclope l'ha presa con due dita, e ho pensato che l'avrebbe schiacciata. L'ha esaminata e l'ha restituita con cura. \"Questa non è uscita dalla mia fucina. Né da quella di alcun dio.\" Baltazar è rimasto in silenzio per il resto del giorno.",
  "Pântano Negro": "Palude Nera",
  "Cortar uma cabeça é fácil. O erro é tentar sozinho.": "Tagliare una testa è facile. L'errore è provarci da soli.",
  "A água do pântano é escura e não faz ondas. Para cada cabeça que a Hidra perde, duas nascem no lugar. As espadas enferrujadas no lodo são de quem descobriu isso tarde demais.": "L'acqua della palude è scura e non fa onde. Per ogni testa che l'Idra perde, ne nascono due al suo posto. Le spade arrugginite nel fango sono di chi l'ha scoperto troppo tardi.",
  "Diário de bordo. Eu distraía, Morgana cortava, e Baltazar queimava os pescoços reclamando do cheiro. Foi a primeira vez que lutamos como uma tripulação. Ninguém comentou. À noite havia três canecas na mesa, e Baltazar ficou muito tempo olhando para elas.": "Diario di bordo. Io la distraevo, Morgana tagliava, e Baltazar bruciava i colli lamentandosi della puzza. È stata la prima volta che abbiamo lottato come un equipaggio. Nessuno ha detto nulla. La sera c'erano tre boccali sul tavolo, e Baltazar è rimasto a lungo a guardarli.",
  "Portões do Submundo": "Cancelli degli Inferi",
  "Ele não odeia ninguém. Só cumpre o que prometeu.": "Non odia nessuno. Mantiene solo la sua promessa.",
  "Diante dos portões de ferro, três cabeças nunca dormem ao mesmo tempo. Cérbero deixa os mortos entrarem e não deixa nenhum sair. Os vivos, ele estranha.": "Davanti ai cancelli di ferro, tre teste non dormono mai nello stesso momento. Cerbero lascia entrare i morti e non ne lascia uscire nessuno. Dei vivi, non si fida.",
  "Diário de bordo. Na última investida, Morgana me puxou para longe dos dentes e rasgou a manga do meu casaco. À noite ela a costurou, torta, dizendo que um navio não pode ficar sem capitão. Foi a primeira vez que me chamou assim. Os portões continuam fechados. Só um deus pode abri-los.": "Diario di bordo. Nell'ultimo assalto, Morgana mi ha tirato via dai denti e mi ha strappato la manica del cappotto. La sera l'ha ricucita, storta, dicendo che una nave non può restare senza capitano. È stata la prima volta che mi ha chiamato così. I cancelli sono ancora chiusi. Solo un dio può aprirli.",
  "Monte Olimpo": "Monte Olimpo",
  "Ele fala alto para que ninguém perceba que está preocupado.": "Parla forte perché nessuno si accorga che è preoccupato.",
  "Acima das nuvens, Zeus julga os mortais antes de ouvi-los. Para ele, um pirata com o Mapa dos Deuses só pode ser um ladrão. A sentença já está pronta. Falta o raio.": "Sopra le nuvole, Zeus giudica i mortali prima di ascoltarli. Per lui, un pirata con la Mappa degli Dei può essere solo un ladro. La sentenza è già pronta. Manca il fulmine.",
  "Diário de bordo. Zeus perdeu e não ficou furioso. Ficou quieto, o que foi pior. \"Vocês pensam que somos o começo de tudo\", disse. \"Nós também pensávamos.\" Morgana perguntou o que havia antes. O senhor dos raios olhou para o céu vazio e não respondeu.": "Diario di bordo. Zeus ha perso e non si è infuriato. È rimasto in silenzio, il che è stato peggio. \"Pensate che noi siamo l'inizio di tutto\", ha detto. \"Lo pensavamo anche noi.\" Morgana ha chiesto cosa ci fosse prima. Il signore dei fulmini ha guardato il cielo vuoto e non ha risposto.",
  "Reino dos Mortos": "Regno dei Morti",
  "Ele não mente. Pergunte só o que aguentar ouvir.": "Lui non mente. Chiedi solo ciò che riesci a sopportare.",
  "Com Zeus vencido, os portões do Submundo se abriram. Hades governa um reino onde nada muda. Cada morto está anotado no seu livro, e ele conhece todos pelo nome.": "Sconfitto Zeus, i cancelli degli Inferi si sono aperti. Ade governa un regno dove nulla cambia. Ogni morto è annotato nel suo libro, e lui li conosce tutti per nome.",
  "Diário de bordo. Baltazar pediu um nome só. Hades virou as páginas sem pressa. \"Archibald não está entre os mortos.\" Depois mostrou o livro. \"Mas há páginas arrancadas, e nem eu sei quem estava nelas.\" Baltazar chorou. Eu e Morgana olhamos para o outro lado, por respeito.": "Diario di bordo. Baltazar ha chiesto un solo nome. Ade ha voltato le pagine senza fretta. \"Archibald non è tra i morti.\" Poi ha mostrato il libro. \"Ma ci sono pagine strappate, e neanch'io so chi ci fosse.\" Baltazar ha pianto. Io e Morgana abbiamo guardato altrove, per rispetto.",
  "Arena da Guerra": "Arena della Guerra",
  "Ele vai pedir que vocês lutem entre si. A resposta é de vocês.": "Vi chiederà di lottare tra voi. La risposta è vostra.",
  "A areia da arena está coberta de espadas gastas. Ares não quer tesouro nem tributo. Quer ver uma boa luta, e acredita que a melhor de todas é entre dois amigos.": "La sabbia dell'arena è coperta di spade consumate. Ares non vuole tesori né tributi. Vuole vedere una bella lotta, e crede che la migliore di tutte sia quella tra due amici.",
  "Diário de bordo. Ares prometeu caminho livre a quem de nós dois vencesse o outro. Morgana jogou a espada na areia antes de mim. Lutamos juntos contra ele. Na volta, ela me entregou a adaga da rosa. \"Fique com ela. Assim eu sei onde encontrar.\"": "Diario di bordo. Ares ha promesso via libera a chi di noi due avesse sconfitto l'altro. Morgana ha gettato la spada sulla sabbia prima di me. Abbiamo lottato insieme contro di lui. Al ritorno mi ha consegnato il pugnale della rosa. \"Tienilo tu. Così so dove trovarlo.\"",
  "Jardins de Espuma": "Giardini di Schiuma",
  "(Riscada com tanta força que o papel rasgou.)": "(Cancellata con tanta forza che la carta si è strappata.)",
  "Num jardim cercado de espuma, Afrodite recebe os visitantes com um sorriso e nenhuma resposta. Ela sabe mais do que diz. E olha para o céu antes de cada frase, como quem teme ser ouvida.": "In un giardino circondato di schiuma, Afrodite accoglie i visitatori con un sorriso e nessuna risposta. Sa più di quanto dica. E guarda il cielo prima di ogni frase, come chi teme di essere ascoltata.",
  "Diário de bordo. Vencida, Afrodite chegou bem perto de nós. \"Não posso dizer onde ela está\", sussurrou. \"Alguma coisa escuta.\" Depois falou alto, como se fosse para outra pessoa: \"Visitem o meu templo antes de partir. A estátua é ainda mais bonita vista de trás.\"": "Diario di bordo. Sconfitta, Afrodite si è avvicinata molto a noi. \"Non posso dire dove si trova lei\", ha sussurrato. \"Qualcosa ascolta.\" Poi ha parlato ad alta voce, come se si rivolgesse a qualcun altro: \"Visitate il mio tempio prima di partire. La statua è ancora più bella vista da dietro.\"",
  "Cidade Submersa": "Città Sommersa",
  "Ele não guarda um tesouro. Guarda uma porta.": "Non custodisce un tesoro. Custodisce una porta.",
  "Todas as marcas do Mapa cercam o mesmo ponto. Na cidade submersa, entre colunas maiores que montanhas, Poseidon espera com o tridente na mão. Nenhum navio desceu até ali e voltou.": "Tutti i segni della Mappa circondano lo stesso punto. Nella città sommersa, tra colonne più grandi delle montagne, Poseidone aspetta con il tridente in mano. Nessuna nave è mai scesa laggiù ed è tornata.",
  "Diário de bordo. Vencemos Poseidon, e o oceano inteiro ficou em silêncio, como se prendesse a respiração. A décima marca se acendeu. \"Eu não protegia isto de vocês\", disse ele, baixando o tridente. \"Protegia vocês disto.\" Atrás do trono há uma sala que ele nunca deixou ninguém abrir.": "Diario di bordo. Abbiamo sconfitto Poseidone, e l'intero oceano è rimasto in silenzio, come se trattenesse il respiro. Il decimo segno si è acceso. \"Non proteggevo questo da voi\", ha detto, abbassando il tridente. \"Proteggevo voi da questo.\" Dietro il trono c'è una sala che non ha mai lasciato aprire a nessuno."
 },
 fr: {
  "A Capitã da Rosa": "La Capitaine à la Rose",
  "A Câmara": "La Chambre",
  "Fim do Capítulo 2": "Fin du Chapitre 2",
  "Símbolo do Mapa": "Symbole de la Carte",
  "Lenda vencida!": "Légende vaincue !",
  "Medusa": "Méduse",
  "Minotauro": "Minotaure",
  "Ciclope": "Cyclope",
  "Hidra": "Hydre",
  "A luz dourada ficou para trás, e o navio saiu num mar claro como vidro. Lá embaixo, colunas de mármore e estátuas gigantes dormiam na areia. Nenhuma carta náutica do mundo mostrava aquele lugar.": "La lumière dorée resta derrière eux, et le navire déboucha sur une mer claire comme du verre. Tout en bas, des colonnes de marbre et des statues géantes dormaient dans le sable. Aucune carte marine au monde ne montrait ce lieu.",
  "Baltazar passou a mão pela amurada, desconfiado. \"Uma vida inteira no mar, e nunca vi onda pedir licença.\" Era verdade. Ali, até o vento parecia obedecer a alguém.": "Baltazar passa la main sur le bastingage, méfiant. « Une vie entière en mer, et je n'ai jamais vu une vague demander la permission. » C'était vrai. Ici, même le vent semblait obéir à quelqu'un.",
  "Jasper abriu o Mapa dos Deuses. Dez marcas cercavam o oceano, as mesmas gravuras do disco, todas apagadas. \"Dez guardiões\", disse ele. \"Dez motivos para voltar\", disse Baltazar. Nenhum dos dois virou o leme.": "Jasper ouvrit la Carte des Dieux. Dix marques entouraient l'océan, les mêmes gravures que sur le disque, toutes éteintes. « Dix gardiens », dit-il. « Dix raisons de faire demi-tour », dit Baltazar. Aucun des deux ne tourna la barre.",
  "Ao amanhecer, havia uma folha presa no mastro. Dez anotações curtas, na mesma letra apressada e torta do primeiro mapa. Nenhum bote por perto, nenhuma vela no horizonte. Baltazar passou a noite seguinte acordado, de costas para o mastro.": "À l'aube, une feuille était fixée au mât. Dix notes brèves, de la même écriture pressée et tordue que la première carte. Pas une barque alentour, pas une voile à l'horizon. Baltazar passa la nuit suivante éveillé, le dos au mât.",
  "Foi nessa noite que ele mostrou a bússola. \"Era de Archibald. Foi a única coisa que ficou no convés.\" A agulha não se mexia desde então. \"Guardo para devolver\", disse o velho, e fechou a mão.": "C'est cette nuit-là qu'il montra la boussole. « Elle était à Archibald. C'est la seule chose qui soit restée sur le pont. » L'aiguille n'avait plus bougé depuis. « Je la garde pour la lui rendre », dit le vieux, et il referma la main.",
  "A primeira ilha surgiu com o sol. Na praia, um navio de vela vermelha estava parado de frente para o vento. O vento era forte. A vela não se mexia.": "La première île apparut avec le soleil. Sur la plage, un navire à la voile rouge se tenait immobile, face au vent. Le vent était fort. La voile ne bougeait pas.",
  "\"Essa adaga é minha.\" A espada parou a um palmo do pescoço de Jasper. Quem a segurava usava um tricórnio vermelho com uma rosa e tinha o olhar firme de quem não repete um aviso.": "« Cette dague est à moi. » L'épée s'arrêta à une paume du cou de Jasper. Celle qui la tenait portait un tricorne rouge orné d'une rose et avait le regard ferme de qui ne répète pas un avertissement.",
  "Chamava-se Morgana. Tinha perdido a adaga na Praia do Tesouro, fugindo do caranguejo. \"Eu não fugi. Recuei\", corrigiu ela. Jasper devolveu a adaga pelo cabo. \"Eu o venci.\" Morgana olhou para Baltazar. \"Ele é sempre assim?\" \"Piora\", disse o velho.": "Elle s'appelait Morgana. Elle avait perdu la dague sur la Plage du Trésor, en fuyant le crabe. « Je n'ai pas fui. Je me suis repliée », corrigea-t-elle. Jasper lui rendit la dague, la poignée en avant. « Moi, je l'ai vaincu. » Morgana regarda Baltazar. « Il est toujours comme ça ? » « Ça empire », dit le vieux.",
  "A Medusa tinha transformado em pedra o navio dela, com tudo o que havia a bordo. Morgana encostou a mão no casco frio e ficou em silêncio. Sempre tinha navegado sozinha. Agora, nem isso.": "Méduse avait changé son navire en pierre, avec tout ce qu'il y avait à bord. Morgana posa la main sur la coque froide et garda le silence. Elle avait toujours navigué seule. Maintenant, même plus cela.",
  "Só um mapa se salvou, dentro do casaco dela. Viera de um desconhecido. Levava às Ilhas Amaldiçoadas, como o de Jasper, mas nenhum símbolo era igual, e um deles marcava outra passagem, escondida. \"Segui a marca e saí aqui\", disse Morgana. \"Não me pergunte como.\" Baltazar olhou para os dois mapas e não gostou de nenhum.": "Une seule carte fut sauvée, dans son manteau. Elle venait d'un inconnu. Elle menait aux Îles Maudites, comme celle de Jasper, mais aucun symbole n'était pareil, et l'un d'eux marquait un autre passage, caché. « J'ai suivi la marque et je suis sortie ici », dit Morgana. « Ne me demande pas comment. » Baltazar regarda les deux cartes et n'en aima aucune.",
  "\"Há lugar no meu navio\", disse Jasper. \"Não recebo ordens\", avisou ela, e subiu. No instante em que pisou no convés ao lado dele, a agulha da bússola de Archibald estremeceu. Baltazar viu. Fechou a mão e não contou a ninguém.": "« Il y a de la place sur mon navire », dit Jasper. « Je ne reçois pas d'ordres », prévint-elle, et elle monta. À l'instant où elle posa le pied sur le pont à côté de lui, l'aiguille de la boussole d'Archibald frémit. Baltazar le vit. Il referma la main et n'en parla à personne.",
  "Atrás da estátua de Afrodite havia uma escada que descia no escuro. Baltazar olhou para os degraus e se sentou na entrada. \"Vão vocês. Alguém precisa saber onde procurar os corpos.\"": "Derrière la statue d'Aphrodite, un escalier descendait dans le noir. Baltazar regarda les marches et s'assit à l'entrée. « Allez-y, vous deux. Il faut bien que quelqu'un sache où chercher les corps. »",
  "De repente, o mármore acabou. Dali para baixo a pedra era escura, lisa e morna, sem nenhuma marca de ferramenta. \"Isto não foi feito pelos deuses\", disse Morgana. \"Eles só construíram por cima.\"": "Soudain, le marbre s'arrêta. À partir de là, la pierre était sombre, lisse et tiède, sans la moindre trace d'outil. « Ce ne sont pas les dieux qui ont fait ça », dit Morgana. « Ils ont seulement construit par-dessus. »",
  "No fundo havia uma câmara redonda. No centro, descalça, uma mulher de manto marfim e cabelo branco trançado como uma coroa. Tinha os olhos fechados. Quando Jasper e Morgana entraram lado a lado, ela os abriu.": "Au fond se trouvait une chambre ronde. Au centre, pieds nus, une femme au manteau ivoire, les cheveux blancs tressés comme une couronne. Elle avait les yeux fermés. Quand Jasper et Morgana entrèrent côte à côte, elle les ouvrit.",
  "\"Dois rios que nunca deviam se encontrar\", disse ela. \"E, mesmo assim, aqui está o mar.\" Em volta deles, a poeira parou no ar. Uma gota ficou suspensa entre o teto e o chão. Durou um instante. A sacerdotisa não teve medo. Teve esperança.": "« Deux fleuves qui n'auraient jamais dû se rencontrer », dit-elle. « Et pourtant, voici la mer. » Autour d'eux, la poussière s'arrêta dans l'air. Une goutte resta suspendue entre le plafond et le sol. Cela dura un instant. La prêtresse n'eut pas peur. Elle eut de l'espoir.",
  "Baltazar desceu reclamando da escada e se calou no último degrau. Na parede havia um símbolo gravado. Ele tirou a bússola do bolso, com a mão trêmula. O mesmo símbolo estava na tampa. \"Archibald passou a vida procurando isto.\"": "Baltazar descendit en pestant contre l'escalier et se tut à la dernière marche. Un symbole était gravé dans le mur. Il sortit la boussole de sa poche, la main tremblante. Le même symbole figurait sur le couvercle. « Archibald a passé sa vie à chercher ça. »",
  "A sacerdotisa tocou a bússola e disse uma única palavra, numa língua que o mundo esqueceu. Nenhum deles a conhecia. Todos entenderam: \"Despertar.\" A agulha girou, e a câmara se encheu de luz.": "La prêtresse toucha la boussole et prononça un seul mot, dans une langue que le monde a oubliée. Aucun d'eux ne la connaissait. Tous comprirent : « Éveil. » L'aiguille tourna, et la chambre s'emplit de lumière.",
  "A luz formou pedaços de uma cidade impossível, que se desfaziam no ar. No meio deles, a sacerdotisa discutia com um homem diante de uma máquina. \"Você não sabe o que está abrindo.\" \"Sei o que vamos perder se eu não abrir.\" A mão dele desceu, e a imagem se partiu.": "La lumière forma des morceaux d'une cité impossible, qui se défaisaient dans l'air. Parmi eux, la prêtresse se disputait avec un homme devant une machine. « Tu ne sais pas ce que tu ouvres. » « Je sais ce que nous perdrons si je ne l'ouvre pas. » Sa main s'abaissa, et l'image se brisa.",
  "\"Quem é ele?\", perguntou Morgana. A sacerdotisa demorou a responder. \"Alguém que queria salvar todos.\" Olhou para a bússola até a luz se apagar. \"Meu nome é Ilara. Fui lançada para longe do meu tempo, e já esperei o bastante. Vou com vocês enquanto o caminho for o mesmo.\"": "« Qui est-ce ? », demanda Morgana. La prêtresse tarda à répondre. « Quelqu'un qui voulait sauver tout le monde. » Elle regarda la boussole jusqu'à ce que sa lumière s'éteigne. « Je m'appelle Ilara. J'ai été projetée loin de mon temps, et j'ai assez attendu. J'irai avec vous tant que le chemin sera le même. »",
  "A porta atrás do trono se abriu com um gemido longo. Do outro lado, as paredes estavam cobertas de sinais, do chão até onde a luz alcançava. Eram os mesmos sinais do labirinto e da câmara.": "La porte derrière le trône s'ouvrit dans un long gémissement. De l'autre côté, les murs étaient couverts de signes, du sol jusqu'où portait la lumière. C'étaient les mêmes signes que dans le labyrinthe et dans la chambre.",
  "\"Já estavam aqui quando chegamos\", disse Poseidon. \"Construímos por cima e juramos não perguntar.\" \"Por quê?\", quis saber Jasper. O senhor dos mares demorou. \"Porque tivemos medo da resposta.\"": "« Ils étaient déjà là à notre arrivée », dit Poséidon. « Nous avons construit par-dessus et juré de ne pas poser de questions. » « Pourquoi ? », voulut savoir Jasper. Le seigneur des mers prit son temps. « Parce que nous avons eu peur de la réponse. »",
  "A sacerdotisa passou os dedos pela parede, como quem reencontra uma carta antiga. \"Meu povo não guardou tudo no mesmo lugar. Uma parte dorme debaixo da água.\" Parou no último sinal. \"A outra dorme debaixo do sol.\"": "La prêtresse passa les doigts sur le mur, comme on retrouve une vieille lettre. « Mon peuple n'a pas tout gardé au même endroit. Une partie dort sous l'eau. » Elle s'arrêta au dernier signe. « L'autre dort sous le soleil. »",
  "As dez marcas brilharam juntas, e o Mapa dos Deuses se redesenhou. As ondas viraram dunas. No centro surgiu um sol enterrado na areia. A agulha da bússola de Archibald virou para o mesmo lado e parou.": "Les dix marques brillèrent ensemble, et la Carte des Dieux se redessina. Les vagues devinrent des dunes. Au centre surgit un soleil enfoui dans le sable. L'aiguille de la boussole d'Archibald se tourna du même côté et s'arrêta.",
  "\"Areia\", resmungou Baltazar. \"Uma vida inteira no mar para terminar na areia.\" Mas foi o primeiro a soltar as amarras. \"Se Archibald seguiu esse símbolo, é para lá que eu vou.\"": "« Du sable », grommela Baltazar. « Une vie entière en mer pour finir dans le sable. » Mais il fut le premier à larguer les amarres. « Si Archibald a suivi ce symbole, c'est là-bas que je vais. »",
  "Naquela noite, Jasper e Morgana ficaram na proa. \"Você ainda pode voltar\", disse ela. \"Você também.\" Nenhum dos dois se mexeu. Ao redor deles, a chuva fina parou no ar por um instante. Eles não notaram. A sacerdotisa, sim.": "Cette nuit-là, Jasper et Morgana restèrent à la proue. « Tu peux encore faire demi-tour », dit-elle. « Toi aussi. » Aucun des deux ne bougea. Autour d'eux, la pluie fine s'arrêta dans l'air un instant. Ils ne le remarquèrent pas. La prêtresse, si.",
  "De longe, uma figura de chapéu contou quatro pessoas no convés. Ficou ali, em silêncio, até as velas sumirem na névoa. Quando o vento mudou, o rochedo estava vazio. O REINO DO SOL ESQUECIDO AGUARDA SOB A AREIA.": "De loin, une silhouette coiffée d'un chapeau compta quatre personnes sur le pont. Elle resta là, en silence, jusqu'à ce que les voiles disparaissent dans la brume. Quand le vent tourna, le rocher était vide. LE ROYAUME DU SOLEIL OUBLIÉ ATTEND SOUS LE SABLE.",
  "Ilha das Estátuas": "Île aux Statues",
  "Não a olhe nos olhos. Olhe para o que reflete.": "Ne la regarde pas dans les yeux. Regarde ce qui reflète.",
  "Guerreiros, reis e marinheiros enchem a praia, todos de pedra. Entre eles há um navio inteiro, petrificado da quilha ao mastro. Só a vela continua vermelha.": "Guerriers, rois et marins emplissent la plage, tous de pierre. Parmi eux se dresse un navire entier, pétrifié de la quille au mât. Seule la voile est restée rouge.",
  "Diário de bordo. Vencemos a Medusa olhando só para o reflexo dela na lâmina da adaga. Foi então que reparei: a rosa do cabo é igual à rosa da vela do navio de pedra. Baltazar também reparou. Atrás das estátuas, alguém desembainhou uma espada.": "Journal de bord. Nous avons vaincu Méduse en ne regardant que son reflet dans la lame de la dague. C'est alors que je l'ai remarqué : la rose de la poignée est la même que celle de la voile du navire de pierre. Baltazar l'a remarqué aussi. Derrière les statues, quelqu'un a dégainé une épée.",
  "Labirinto de Pedra": "Labyrinthe de Pierre",
  "Ele conhece todos os caminhos, menos o que você inventar.": "Il connaît tous les chemins, sauf celui que tu inventeras.",
  "Sob o templo corre um labirinto que ninguém terminou de desenhar. O Minotauro nasceu ali dentro e nunca viu o céu. Ele não guarda a saída. Guarda o centro.": "Sous le temple s'étend un labyrinthe que personne n'a fini de dessiner. Le Minotaure y est né et n'a jamais vu le ciel. Il ne garde pas la sortie. Il garde le centre.",
  "Diário de bordo. Eu queria ir para a esquerda, Morgana para a direita, e discutimos em cada esquina. Foi o que nos salvou: nem o Minotauro conseguia adivinhar para onde iríamos. No centro havia só uma parede, muito mais velha que o resto, coberta de sinais que ninguém soube ler.": "Journal de bord. Je voulais aller à gauche, Morgana à droite, et nous nous sommes disputés à chaque tournant. C'est ce qui nous a sauvés : même le Minotaure n'arrivait pas à deviner où nous irions. Au centre, il n'y avait qu'un mur, bien plus vieux que le reste, couvert de signes que personne n'a su lire.",
  "Montanha da Forja": "Montagne de la Forge",
  "Ele só enxerga o que está na frente dele. Quase todo mundo é assim.": "Il ne voit que ce qu'il a devant lui. Presque tout le monde est ainsi.",
  "No alto da montanha, o Ciclope trabalha numa bigorna maior que um navio. Foi ele quem forjou os raios de Zeus. Ninguém sobe ali sem ser convidado, e ele nunca convidou ninguém.": "Au sommet de la montagne, le Cyclope travaille sur une enclume plus grande qu'un navire. C'est lui qui a forgé la foudre de Zeus. Personne n'y monte sans être invité, et il n'a jamais invité personne.",
  "Diário de bordo. No meio da luta, a bússola caiu do bolso de Baltazar. Vencido, o Ciclope a pegou com dois dedos, e achei que ia esmagá-la. Ele a examinou e devolveu com cuidado. \"Isto não saiu da minha forja. Nem da forja de nenhum deus.\" Baltazar passou o resto do dia calado.": "Journal de bord. En plein combat, la boussole est tombée de la poche de Baltazar. Vaincu, le Cyclope l'a prise entre deux doigts, et j'ai cru qu'il allait l'écraser. Il l'a examinée et l'a rendue avec soin. « Ceci n'est pas sorti de ma forge. Ni de la forge d'aucun dieu. » Baltazar est resté muet le reste de la journée.",
  "Pântano Negro": "Marais Noir",
  "Cortar uma cabeça é fácil. O erro é tentar sozinho.": "Couper une tête est facile. L'erreur, c'est d'essayer seul.",
  "A água do pântano é escura e não faz ondas. Para cada cabeça que a Hidra perde, duas nascem no lugar. As espadas enferrujadas no lodo são de quem descobriu isso tarde demais.": "L'eau du marais est sombre et ne fait pas de vagues. Pour chaque tête que perd l'Hydre, deux repoussent à sa place. Les épées rouillées dans la vase sont à ceux qui l'ont découvert trop tard.",
  "Diário de bordo. Eu distraía, Morgana cortava, e Baltazar queimava os pescoços reclamando do cheiro. Foi a primeira vez que lutamos como uma tripulação. Ninguém comentou. À noite havia três canecas na mesa, e Baltazar ficou muito tempo olhando para elas.": "Journal de bord. J'attirais son attention, Morgana tranchait, et Baltazar brûlait les cous en se plaignant de l'odeur. C'était la première fois que nous combattions comme un équipage. Personne n'a rien dit. Le soir, il y avait trois chopes sur la table, et Baltazar les a longtemps regardées.",
  "Portões do Submundo": "Portes des Enfers",
  "Ele não odeia ninguém. Só cumpre o que prometeu.": "Il ne hait personne. Il tient seulement sa promesse.",
  "Diante dos portões de ferro, três cabeças nunca dormem ao mesmo tempo. Cérbero deixa os mortos entrarem e não deixa nenhum sair. Os vivos, ele estranha.": "Devant les portes de fer, trois têtes ne dorment jamais en même temps. Cerbère laisse entrer les morts et n'en laisse sortir aucun. Des vivants, il se méfie.",
  "Diário de bordo. Na última investida, Morgana me puxou para longe dos dentes e rasgou a manga do meu casaco. À noite ela a costurou, torta, dizendo que um navio não pode ficar sem capitão. Foi a primeira vez que me chamou assim. Os portões continuam fechados. Só um deus pode abri-los.": "Journal de bord. Lors du dernier assaut, Morgana m'a tiré loin des crocs et a déchiré la manche de mon manteau. Le soir, elle l'a recousue, de travers, en disant qu'un navire ne peut pas rester sans capitaine. C'était la première fois qu'elle m'appelait ainsi. Les portes restent fermées. Seul un dieu peut les ouvrir.",
  "Monte Olimpo": "Mont Olympe",
  "Ele fala alto para que ninguém perceba que está preocupado.": "Il parle fort pour que personne ne remarque qu'il est inquiet.",
  "Acima das nuvens, Zeus julga os mortais antes de ouvi-los. Para ele, um pirata com o Mapa dos Deuses só pode ser um ladrão. A sentença já está pronta. Falta o raio.": "Au-dessus des nuages, Zeus juge les mortels avant de les entendre. Pour lui, un pirate avec la Carte des Dieux ne peut être qu'un voleur. La sentence est déjà prête. Il ne manque que la foudre.",
  "Diário de bordo. Zeus perdeu e não ficou furioso. Ficou quieto, o que foi pior. \"Vocês pensam que somos o começo de tudo\", disse. \"Nós também pensávamos.\" Morgana perguntou o que havia antes. O senhor dos raios olhou para o céu vazio e não respondeu.": "Journal de bord. Zeus a perdu et ne s'est pas mis en colère. Il s'est tu, ce qui était pire. « Vous croyez que nous sommes le commencement de tout », a-t-il dit. « Nous le croyions aussi. » Morgana a demandé ce qu'il y avait avant. Le seigneur de la foudre a regardé le ciel vide et n'a pas répondu.",
  "Reino dos Mortos": "Royaume des Morts",
  "Ele não mente. Pergunte só o que aguentar ouvir.": "Il ne ment pas. Ne demande que ce que tu peux entendre.",
  "Com Zeus vencido, os portões do Submundo se abriram. Hades governa um reino onde nada muda. Cada morto está anotado no seu livro, e ele conhece todos pelo nome.": "Zeus vaincu, les portes des Enfers se sont ouvertes. Hadès gouverne un royaume où rien ne change. Chaque mort est inscrit dans son livre, et il les connaît tous par leur nom.",
  "Diário de bordo. Baltazar pediu um nome só. Hades virou as páginas sem pressa. \"Archibald não está entre os mortos.\" Depois mostrou o livro. \"Mas há páginas arrancadas, e nem eu sei quem estava nelas.\" Baltazar chorou. Eu e Morgana olhamos para o outro lado, por respeito.": "Journal de bord. Baltazar a demandé un seul nom. Hadès a tourné les pages sans hâte. « Archibald n'est pas parmi les morts. » Puis il a montré le livre. « Mais des pages ont été arrachées, et même moi, j'ignore qui s'y trouvait. » Baltazar a pleuré. Morgana et moi avons détourné le regard, par respect.",
  "Arena da Guerra": "Arène de la Guerre",
  "Ele vai pedir que vocês lutem entre si. A resposta é de vocês.": "Il vous demandera de vous battre l'un contre l'autre. La réponse vous appartient.",
  "A areia da arena está coberta de espadas gastas. Ares não quer tesouro nem tributo. Quer ver uma boa luta, e acredita que a melhor de todas é entre dois amigos.": "Le sable de l'arène est couvert d'épées usées. Arès ne veut ni trésor ni tribut. Il veut voir un beau combat, et il croit que le meilleur de tous oppose deux amis.",
  "Diário de bordo. Ares prometeu caminho livre a quem de nós dois vencesse o outro. Morgana jogou a espada na areia antes de mim. Lutamos juntos contra ele. Na volta, ela me entregou a adaga da rosa. \"Fique com ela. Assim eu sei onde encontrar.\"": "Journal de bord. Arès a promis le passage à celui de nous deux qui vaincrait l'autre. Morgana a jeté son épée sur le sable avant moi. Nous l'avons combattu ensemble. Au retour, elle m'a remis la dague à la rose. « Garde-la. Comme ça, je saurai où la trouver. »",
  "Jardins de Espuma": "Jardins d'Écume",
  "(Riscada com tanta força que o papel rasgou.)": "(Rayée si fort que le papier s'est déchiré.)",
  "Num jardim cercado de espuma, Afrodite recebe os visitantes com um sorriso e nenhuma resposta. Ela sabe mais do que diz. E olha para o céu antes de cada frase, como quem teme ser ouvida.": "Dans un jardin entouré d'écume, Aphrodite accueille les visiteurs avec un sourire et aucune réponse. Elle en sait plus qu'elle n'en dit. Et elle regarde le ciel avant chaque phrase, comme si elle craignait d'être entendue.",
  "Diário de bordo. Vencida, Afrodite chegou bem perto de nós. \"Não posso dizer onde ela está\", sussurrou. \"Alguma coisa escuta.\" Depois falou alto, como se fosse para outra pessoa: \"Visitem o meu templo antes de partir. A estátua é ainda mais bonita vista de trás.\"": "Journal de bord. Vaincue, Aphrodite s'est approchée tout près de nous. « Je ne peux pas dire où elle est », a-t-elle murmuré. « Quelque chose écoute. » Puis elle a parlé tout haut, comme pour quelqu'un d'autre : « Visitez mon temple avant de partir. La statue est encore plus belle vue de derrière. »",
  "Cidade Submersa": "Cité Engloutie",
  "Ele não guarda um tesouro. Guarda uma porta.": "Il ne garde pas un trésor. Il garde une porte.",
  "Todas as marcas do Mapa cercam o mesmo ponto. Na cidade submersa, entre colunas maiores que montanhas, Poseidon espera com o tridente na mão. Nenhum navio desceu até ali e voltou.": "Toutes les marques de la Carte entourent le même point. Dans la cité engloutie, entre des colonnes plus hautes que des montagnes, Poséidon attend, le trident à la main. Aucun navire n'est descendu jusque-là et n'en est revenu.",
  "Diário de bordo. Vencemos Poseidon, e o oceano inteiro ficou em silêncio, como se prendesse a respiração. A décima marca se acendeu. \"Eu não protegia isto de vocês\", disse ele, baixando o tridente. \"Protegia vocês disto.\" Atrás do trono há uma sala que ele nunca deixou ninguém abrir.": "Journal de bord. Nous avons vaincu Poséidon, et l'océan tout entier s'est tu, comme s'il retenait son souffle. La dixième marque s'est allumée. « Je ne protégeais pas ceci de vous », a-t-il dit en abaissant le trident. « Je vous protégeais de ceci. » Derrière le trône, il y a une salle qu'il n'a jamais laissé personne ouvrir."
 },
 ja: {
  "A Capitã da Rosa": "バラの女船長",
  "A Câmara": "地下の間",
  "Fim do Capítulo 2": "第2章 おわり",
  "Símbolo do Mapa": "地図の印",
  "Lenda vencida!": "伝説を倒した！",
  "Medusa": "メデューサ",
  "Minotauro": "ミノタウロス",
  "Ciclope": "キュクロプス",
  "Hidra": "ヒドラ",
  "A luz dourada ficou para trás, e o navio saiu num mar claro como vidro. Lá embaixo, colunas de mármore e estátuas gigantes dormiam na areia. Nenhuma carta náutica do mundo mostrava aquele lugar.": "金色の光が後ろに遠ざかり、船はガラスのようにすんだ海へ出た。はるか下では、大理石の柱と巨大な石像が砂の上で眠っていた。世界のどの海図にも、その場所はのっていなかった。",
  "Baltazar passou a mão pela amurada, desconfiado. \"Uma vida inteira no mar, e nunca vi onda pedir licença.\" Era verdade. Ali, até o vento parecia obedecer a alguém.": "バルタザールは、うたがわしげに船べりをなでた。「海で一生をすごしてきたが、許しを求める波なんぞ見たことがない」。そのとおりだった。ここでは、風さえもだれかに従っているようだった。",
  "Jasper abriu o Mapa dos Deuses. Dez marcas cercavam o oceano, as mesmas gravuras do disco, todas apagadas. \"Dez guardiões\", disse ele. \"Dez motivos para voltar\", disse Baltazar. Nenhum dos dois virou o leme.": "ジャスパーは神々の地図を広げた。十の印が海をかこんでいる。円盤と同じ彫り絵で、どれも光を失っていた。「番人が十だ」とジャスパー。「引き返す理由が十だ」とバルタザール。ふたりとも、舵を切ろうとはしなかった。",
  "Ao amanhecer, havia uma folha presa no mastro. Dez anotações curtas, na mesma letra apressada e torta do primeiro mapa. Nenhum bote por perto, nenhuma vela no horizonte. Baltazar passou a noite seguinte acordado, de costas para o mastro.": "夜が明けると、帆柱に一枚の紙がとめられていた。十の短い書きつけ。最初の地図と同じ、いそいで書いたような、ゆがんだ文字だった。近くに小舟はなく、水平線に帆もない。バルタザールは次の夜、帆柱に背を向けたまま、一睡もしなかった。",
  "Foi nessa noite que ele mostrou a bússola. \"Era de Archibald. Foi a única coisa que ficou no convés.\" A agulha não se mexia desde então. \"Guardo para devolver\", disse o velho, e fechou a mão.": "老人が羅針盤を見せたのは、その夜のことだった。「アーチボルドのものだ。甲板に残っていたのは、これだけだった」。針はあれから一度も動いていない。「いつか返すために持っている」。老人はそう言って、手をとじた。",
  "A primeira ilha surgiu com o sol. Na praia, um navio de vela vermelha estava parado de frente para o vento. O vento era forte. A vela não se mexia.": "最初の島は、朝日とともにあらわれた。浜辺に、赤い帆の船が風に向かって止まっていた。風は強かった。帆は、ぴくりとも動かなかった。",
  "\"Essa adaga é minha.\" A espada parou a um palmo do pescoço de Jasper. Quem a segurava usava um tricórnio vermelho com uma rosa e tinha o olhar firme de quem não repete um aviso.": "「その短剣は、わたしのものだ」。剣は、ジャスパーの首のすぐ手前で止まった。剣を持つ女は、バラのついた赤い三角帽をかぶり、二度は警告しない者の、ゆるがぬ目をしていた。",
  "Chamava-se Morgana. Tinha perdido a adaga na Praia do Tesouro, fugindo do caranguejo. \"Eu não fugi. Recuei\", corrigiu ela. Jasper devolveu a adaga pelo cabo. \"Eu o venci.\" Morgana olhou para Baltazar. \"Ele é sempre assim?\" \"Piora\", disse o velho.": "彼女の名はモルガナ。宝の浜でカニから逃げるとき、短剣を落としたという。「逃げてない。退いただけ」と彼女は言い直した。ジャスパーは柄を向けて短剣を返した。「おれはあいつに勝った」。モルガナはバルタザールを見た。「この人、いつもこうなの？」。「もっとひどくなる」と老人は言った。",
  "A Medusa tinha transformado em pedra o navio dela, com tudo o que havia a bordo. Morgana encostou a mão no casco frio e ficou em silêncio. Sempre tinha navegado sozinha. Agora, nem isso.": "メデューサは、彼女の船を、積んでいたものすべてとともに石に変えていた。モルガナは冷たい船体に手をあて、だまっていた。ずっと、ひとりで海を渡ってきた。いまは、それすらできない。",
  "Só um mapa se salvou, dentro do casaco dela. Viera de um desconhecido. Levava às Ilhas Amaldiçoadas, como o de Jasper, mas nenhum símbolo era igual, e um deles marcava outra passagem, escondida. \"Segui a marca e saí aqui\", disse Morgana. \"Não me pergunte como.\" Baltazar olhou para os dois mapas e não gostou de nenhum.": "残ったのは、上着の中の地図一枚だけ。見知らぬ者から渡されたものだった。ジャスパーの地図と同じく呪われた島々へ通じていたが、同じ印はひとつもなく、そのひとつは、かくされた別の通路をしめしていた。「印をたどったら、ここへ出た」とモルガナ。「どうやってかは、きかないで」。バルタザールは二枚の地図を見くらべ、どちらも気に入らなかった。",
  "\"Há lugar no meu navio\", disse Jasper. \"Não recebo ordens\", avisou ela, e subiu. No instante em que pisou no convés ao lado dele, a agulha da bússola de Archibald estremeceu. Baltazar viu. Fechou a mão e não contou a ninguém.": "「おれの船に乗れよ。場所はある」とジャスパーは言った。「命令は受けないから」。彼女はそうことわって、船に乗った。ジャスパーのとなりで甲板をふんだその瞬間、アーチボルドの羅針盤の針がふるえた。バルタザールは見ていた。手をとじ、だれにも話さなかった。",
  "Atrás da estátua de Afrodite havia uma escada que descia no escuro. Baltazar olhou para os degraus e se sentou na entrada. \"Vão vocês. Alguém precisa saber onde procurar os corpos.\"": "アフロディーテの像の後ろに、闇へとおりる階段があった。バルタザールは段をながめ、入口に腰をおろした。「おまえたちで行け。死体をどこでさがせばいいか、知っている者が必要だからな」",
  "De repente, o mármore acabou. Dali para baixo a pedra era escura, lisa e morna, sem nenhuma marca de ferramenta. \"Isto não foi feito pelos deuses\", disse Morgana. \"Eles só construíram por cima.\"": "とつぜん、大理石がとぎれた。そこから下の石は黒く、なめらかで、ほのかに温かく、道具のあとがひとつもなかった。「これは神々がつくったものじゃない」とモルガナは言った。「神々は、その上に建てただけ」",
  "No fundo havia uma câmara redonda. No centro, descalça, uma mulher de manto marfim e cabelo branco trançado como uma coroa. Tinha os olhos fechados. Quando Jasper e Morgana entraram lado a lado, ela os abriu.": "いちばん底に、丸い部屋があった。その真ん中に、はだしの女が立っていた。象牙色の衣をまとい、白い髪を冠のように編んでいる。目はとじられていた。ジャスパーとモルガナが並んで入ると、女は目をひらいた。",
  "\"Dois rios que nunca deviam se encontrar\", disse ela. \"E, mesmo assim, aqui está o mar.\" Em volta deles, a poeira parou no ar. Uma gota ficou suspensa entre o teto e o chão. Durou um instante. A sacerdotisa não teve medo. Teve esperança.": "「決して出会うはずのなかった、ふたつの川」と女は言った。「それでも、ここに海がある」。ふたりのまわりで、ちりが宙に止まった。ひとつぶのしずくが、天井と床のあいだに浮かんだまま動かない。ほんの一瞬だった。巫女はおそれなかった。そこに、希望を見た。",
  "Baltazar desceu reclamando da escada e se calou no último degrau. Na parede havia um símbolo gravado. Ele tirou a bússola do bolso, com a mão trêmula. O mesmo símbolo estava na tampa. \"Archibald passou a vida procurando isto.\"": "バルタザールは階段に文句を言いながらおりてきて、最後の段でだまりこんだ。壁に、ひとつの印が刻まれていた。老人はふるえる手で、ポケットから羅針盤を出した。同じ印が、ふたにあった。「アーチボルドは、これをさがして一生をついやしたんだ」",
  "A sacerdotisa tocou a bússola e disse uma única palavra, numa língua que o mundo esqueceu. Nenhum deles a conhecia. Todos entenderam: \"Despertar.\" A agulha girou, e a câmara se encheu de luz.": "巫女は羅針盤にふれ、世界が忘れた言葉で、ただひとことを口にした。だれも知らない言葉だった。それなのに、だれもがわかった。「目覚めよ」。針が回り、部屋は光で満たされた。",
  "A luz formou pedaços de uma cidade impossível, que se desfaziam no ar. No meio deles, a sacerdotisa discutia com um homem diante de uma máquina. \"Você não sabe o que está abrindo.\" \"Sei o que vamos perder se eu não abrir.\" A mão dele desceu, e a imagem se partiu.": "光は、ありえない都のかけらを形づくり、かけらは宙でくずれていった。その中で、巫女がひとりの男と言い争っていた。ふたりの前には機械がある。「自分が何を開こうとしているか、あなたはわかっていない」。「開かなければ何を失うかは、わかっている」。男の手がおり、光景はくだけ散った。",
  "\"Quem é ele?\", perguntou Morgana. A sacerdotisa demorou a responder. \"Alguém que queria salvar todos.\" Olhou para a bússola até a luz se apagar. \"Meu nome é Ilara. Fui lançada para longe do meu tempo, e já esperei o bastante. Vou com vocês enquanto o caminho for o mesmo.\"": "「あの人はだれ？」とモルガナがたずねた。巫女はしばらく答えなかった。「すべての人を救おうとした人です」。光が消えるまで、羅針盤を見つめていた。「わたしの名はイラーラ。自分の時代から遠くへ投げ出され、もう十分に待ちました。道が同じであるかぎり、あなたたちと行きましょう」",
  "A porta atrás do trono se abriu com um gemido longo. Do outro lado, as paredes estavam cobertas de sinais, do chão até onde a luz alcançava. Eram os mesmos sinais do labirinto e da câmara.": "玉座の後ろの扉が、長いうめきをあげて開いた。その向こうの壁は、床から光の届くところまで、しるしでおおわれていた。迷宮と、あの地下の間にあったのと同じしるしだった。",
  "\"Já estavam aqui quando chegamos\", disse Poseidon. \"Construímos por cima e juramos não perguntar.\" \"Por quê?\", quis saber Jasper. O senhor dos mares demorou. \"Porque tivemos medo da resposta.\"": "「われらが来たとき、すでにここにあった」とポセイドンは言った。「その上に建て、問わぬと誓った」。「なぜ？」とジャスパーがたずねた。海の王は、しばらくだまっていた。「答えが、おそろしかったからだ」",
  "A sacerdotisa passou os dedos pela parede, como quem reencontra uma carta antiga. \"Meu povo não guardou tudo no mesmo lugar. Uma parte dorme debaixo da água.\" Parou no último sinal. \"A outra dorme debaixo do sol.\"": "巫女は、古い手紙と再会したかのように、壁を指でなぞった。「わたしの民は、すべてを同じ場所には残しませんでした。ひとつは、水の下で眠っています」。最後のしるしで、指が止まった。「もうひとつは、太陽の下で眠っています」",
  "As dez marcas brilharam juntas, e o Mapa dos Deuses se redesenhou. As ondas viraram dunas. No centro surgiu um sol enterrado na areia. A agulha da bússola de Archibald virou para o mesmo lado e parou.": "十の印がいっせいに輝き、神々の地図は自らを描きかえた。波は砂丘に変わり、真ん中に、砂にうもれた太陽があらわれた。アーチボルドの羅針盤の針が同じほうを向き、止まった。",
  "\"Areia\", resmungou Baltazar. \"Uma vida inteira no mar para terminar na areia.\" Mas foi o primeiro a soltar as amarras. \"Se Archibald seguiu esse símbolo, é para lá que eu vou.\"": "「砂か」とバルタザールはぼやいた。「一生を海ですごして、行きつく先が砂とはな」。それでも、最初にもやい綱をといたのは彼だった。「アーチボルドがあの印を追ったのなら、わしの行き先もそこだ」",
  "Naquela noite, Jasper e Morgana ficaram na proa. \"Você ainda pode voltar\", disse ela. \"Você também.\" Nenhum dos dois se mexeu. Ao redor deles, a chuva fina parou no ar por um instante. Eles não notaram. A sacerdotisa, sim.": "その夜、ジャスパーとモルガナは船首に残っていた。「まだ引き返せるよ」と彼女は言った。「きみもな」。ふたりとも動かなかった。まわりで、こまかな雨が一瞬、宙に止まった。ふたりは気づかなかった。巫女だけが気づいていた。",
  "De longe, uma figura de chapéu contou quatro pessoas no convés. Ficou ali, em silêncio, até as velas sumirem na névoa. Quando o vento mudou, o rochedo estava vazio. O REINO DO SOL ESQUECIDO AGUARDA SOB A AREIA.": "遠くから、帽子をかぶった人影が、甲板の四人を数えていた。帆が霧に消えるまで、だまってそこに立っていた。風が変わったとき、岩の上にはだれもいなかった。忘れられた太陽の王国が、砂の下で待っている。",
  "Ilha das Estátuas": "石像の島",
  "Não a olhe nos olhos. Olhe para o que reflete.": "彼女の目を見るな。映るものを見ろ。",
  "Guerreiros, reis e marinheiros enchem a praia, todos de pedra. Entre eles há um navio inteiro, petrificado da quilha ao mastro. Só a vela continua vermelha.": "戦士、王、船乗りたちが浜辺をうめつくしている。みな石だ。その中に、竜骨から帆柱まで石になった船が一そう、まるごと立っている。帆だけが、いまも赤い。",
  "Diário de bordo. Vencemos a Medusa olhando só para o reflexo dela na lâmina da adaga. Foi então que reparei: a rosa do cabo é igual à rosa da vela do navio de pedra. Baltazar também reparou. Atrás das estátuas, alguém desembainhou uma espada.": "航海日誌。短剣の刃に映った姿だけを見て、メデューサに勝った。そのとき気づいた。柄のバラは、石の船の帆にあるバラと同じだ。バルタザールも気づいていた。石像のかげで、だれかが剣を抜いた。",
  "Labirinto de Pedra": "石の迷宮",
  "Ele conhece todos os caminhos, menos o que você inventar.": "やつはすべての道を知っている。おまえが生み出す道をのぞいて。",
  "Sob o templo corre um labirinto que ninguém terminou de desenhar. O Minotauro nasceu ali dentro e nunca viu o céu. Ele não guarda a saída. Guarda o centro.": "神殿の下には、だれも描き終えたことのない迷宮が広がっている。ミノタウロスはその中で生まれ、空を見たことがない。守っているのは出口ではない。中心だ。",
  "Diário de bordo. Eu queria ir para a esquerda, Morgana para a direita, e discutimos em cada esquina. Foi o que nos salvou: nem o Minotauro conseguia adivinhar para onde iríamos. No centro havia só uma parede, muito mais velha que o resto, coberta de sinais que ninguém soube ler.": "航海日誌。おれは左へ、モルガナは右へ行きたがり、角ごとに言い争った。それで助かった。おれたちがどっちへ行くか、ミノタウロスにさえ読めなかったのだ。中心にあったのは壁だけだった。ほかよりはるかに古く、だれにも読めないしるしでおおわれていた。",
  "Montanha da Forja": "鍛冶の山",
  "Ele só enxerga o que está na frente dele. Quase todo mundo é assim.": "やつは目の前のものしか見えない。ほとんどの者が、そうだ。",
  "No alto da montanha, o Ciclope trabalha numa bigorna maior que um navio. Foi ele quem forjou os raios de Zeus. Ninguém sobe ali sem ser convidado, e ele nunca convidou ninguém.": "山の頂で、キュクロプスは船より大きな金床に向かっている。ゼウスの雷をきたえたのは彼だ。招かれずにのぼる者はなく、彼がだれかを招いたことは一度もない。",
  "Diário de bordo. No meio da luta, a bússola caiu do bolso de Baltazar. Vencido, o Ciclope a pegou com dois dedos, e achei que ia esmagá-la. Ele a examinou e devolveu com cuidado. \"Isto não saiu da minha forja. Nem da forja de nenhum deus.\" Baltazar passou o resto do dia calado.": "航海日誌。戦いのさなか、バルタザールのポケットから羅針盤が落ちた。敗れたキュクロプスがそれを二本の指でつまみあげ、にぎりつぶすかと思った。彼はじっくり調べ、そっと返した。「これは、おれの炉で生まれたものではない。どの神の炉でもない」。バルタザールはその日、もう口をきかなかった。",
  "Pântano Negro": "黒い沼",
  "Cortar uma cabeça é fácil. O erro é tentar sozinho.": "首を斬るのはたやすい。ひとりで挑むのが過ちだ。",
  "A água do pântano é escura e não faz ondas. Para cada cabeça que a Hidra perde, duas nascem no lugar. As espadas enferrujadas no lodo são de quem descobriu isso tarde demais.": "沼の水は暗く、波ひとつ立たない。ヒドラが首をひとつ失うたび、そこから二本生えてくる。泥の中のさびた剣は、それに気づくのがおそすぎた者たちのものだ。",
  "Diário de bordo. Eu distraía, Morgana cortava, e Baltazar queimava os pescoços reclamando do cheiro. Foi a primeira vez que lutamos como uma tripulação. Ninguém comentou. À noite havia três canecas na mesa, e Baltazar ficou muito tempo olhando para elas.": "航海日誌。おれが気を引き、モルガナが斬り、バルタザールはにおいに文句を言いながら首を焼いた。仲間として戦ったのは、これが初めてだった。だれも、それを口にしなかった。その夜、テーブルにはジョッキが三つあり、バルタザールは長いことそれをながめていた。",
  "Portões do Submundo": "冥界の門",
  "Ele não odeia ninguém. Só cumpre o que prometeu.": "あれはだれも憎んでいない。約束を守っているだけだ。",
  "Diante dos portões de ferro, três cabeças nunca dormem ao mesmo tempo. Cérbero deixa os mortos entrarem e não deixa nenhum sair. Os vivos, ele estranha.": "鉄の門の前で、三つの頭が同時に眠ることは決してない。ケルベロスは死者を通し、ひとりも外へは出さない。生きた者には、気を許さない。",
  "Diário de bordo. Na última investida, Morgana me puxou para longe dos dentes e rasgou a manga do meu casaco. À noite ela a costurou, torta, dizendo que um navio não pode ficar sem capitão. Foi a primeira vez que me chamou assim. Os portões continuam fechados. Só um deus pode abri-los.": "航海日誌。最後の突進で、モルガナがおれを牙から引きはなし、上着のそでがやぶれた。夜、彼女はそれをぬってくれた。ゆがんだぬい目で、「船に船長がいないと困るから」と言った。そう呼ばれたのは初めてだった。門はとじたままだ。開けられるのは神だけだ。",
  "Monte Olimpo": "オリンポス山",
  "Ele fala alto para que ninguém perceba que está preocupado.": "やつが大声で話すのは、不安をさとられないためだ。",
  "Acima das nuvens, Zeus julga os mortais antes de ouvi-los. Para ele, um pirata com o Mapa dos Deuses só pode ser um ladrão. A sentença já está pronta. Falta o raio.": "雲の上で、ゼウスは言い分を聞く前に人間を裁く。神々の地図を持つ海賊など、盗人に決まっている。判決はもう出ている。あとは雷だけだ。",
  "Diário de bordo. Zeus perdeu e não ficou furioso. Ficou quieto, o que foi pior. \"Vocês pensam que somos o começo de tudo\", disse. \"Nós também pensávamos.\" Morgana perguntou o que havia antes. O senhor dos raios olhou para o céu vazio e não respondeu.": "航海日誌。ゼウスは負けても怒らなかった。静かになった。そのほうがこわかった。「おまえたちは、われらがすべての始まりだと思っている」と彼は言った。「われらも、そう思っていた」。その前には何があったのかと、モルガナがたずねた。雷の王は、からっぽの空を見あげ、答えなかった。",
  "Reino dos Mortos": "死者の国",
  "Ele não mente. Pergunte só o que aguentar ouvir.": "彼はうそをつかない。聞く覚悟のあることだけをたずねろ。",
  "Com Zeus vencido, os portões do Submundo se abriram. Hades governa um reino onde nada muda. Cada morto está anotado no seu livro, e ele conhece todos pelo nome.": "ゼウスが敗れ、冥界の門が開いた。ハデスが治めるのは、何ひとつ変わらない国。死者はひとり残らず彼の書にしるされ、彼はその名をすべて知っている。",
  "Diário de bordo. Baltazar pediu um nome só. Hades virou as páginas sem pressa. \"Archibald não está entre os mortos.\" Depois mostrou o livro. \"Mas há páginas arrancadas, e nem eu sei quem estava nelas.\" Baltazar chorou. Eu e Morgana olhamos para o outro lado, por respeito.": "航海日誌。バルタザールは、ただひとつの名をたずねた。ハデスはゆっくりとページをめくった。「アーチボルドは、死者の中にはいない」。それから書を見せた。「だが、破り取られたページがある。そこにだれがいたのか、わたしにもわからぬ」。バルタザールは泣いた。おれとモルガナは、だまって目をそらした。",
  "Arena da Guerra": "戦の闘技場",
  "Ele vai pedir que vocês lutem entre si. A resposta é de vocês.": "やつは、ふたりで戦えと言うだろう。答えは、おまえたちのものだ。",
  "A areia da arena está coberta de espadas gastas. Ares não quer tesouro nem tributo. Quer ver uma boa luta, e acredita que a melhor de todas é entre dois amigos.": "闘技場の砂は、使い古された剣でおおわれている。アレスが望むのは、宝でも貢ぎ物でもない。よい戦いが見たいのだ。そして、友どうしの戦いこそ最高だと信じている。",
  "Diário de bordo. Ares prometeu caminho livre a quem de nós dois vencesse o outro. Morgana jogou a espada na areia antes de mim. Lutamos juntos contra ele. Na volta, ela me entregou a adaga da rosa. \"Fique com ela. Assim eu sei onde encontrar.\"": "航海日誌。アレスは、おれたちのうち、相手を倒したほうを通すと約束した。モルガナは、おれより先に剣を砂に投げた。ふたりでアレスと戦った。帰り道、彼女はバラの短剣をおれに渡した。「持っていて。そうすれば、どこにあるかわかるから」",
  "Jardins de Espuma": "泡の庭園",
  "(Riscada com tanta força que o papel rasgou.)": "（紙がやぶれるほど強く、線で消されている。）",
  "Num jardim cercado de espuma, Afrodite recebe os visitantes com um sorriso e nenhuma resposta. Ela sabe mais do que diz. E olha para o céu antes de cada frase, como quem teme ser ouvida.": "泡にかこまれた庭で、アフロディーテは客をほほえみで迎え、何も答えない。口にするより多くを知っている。そして、聞かれるのをおそれるように、話す前にはかならず空を見る。",
  "Diário de bordo. Vencida, Afrodite chegou bem perto de nós. \"Não posso dizer onde ela está\", sussurrou. \"Alguma coisa escuta.\" Depois falou alto, como se fosse para outra pessoa: \"Visitem o meu templo antes de partir. A estátua é ainda mais bonita vista de trás.\"": "航海日誌。敗れたアフロディーテは、おれたちのすぐそばまで来た。「彼女がどこにいるかは言えないの」とささやく。「何かが聞いているから」。それから、別のだれかに聞かせるように、声をはりあげた。「帰る前に、わたしの神殿へお寄りなさい。あの像は、後ろから見るともっと美しいのよ」",
  "Cidade Submersa": "沈んだ都",
  "Ele não guarda um tesouro. Guarda uma porta.": "守っているのは宝ではない。扉だ。",
  "Todas as marcas do Mapa cercam o mesmo ponto. Na cidade submersa, entre colunas maiores que montanhas, Poseidon espera com o tridente na mão. Nenhum navio desceu até ali e voltou.": "地図の印はすべて、同じ一点をかこんでいる。沈んだ都の、山より大きな柱のあいだで、ポセイドンが三叉の矛を手に待っている。そこまでおりて、戻った船は一そうもない。",
  "Diário de bordo. Vencemos Poseidon, e o oceano inteiro ficou em silêncio, como se prendesse a respiração. A décima marca se acendeu. \"Eu não protegia isto de vocês\", disse ele, baixando o tridente. \"Protegia vocês disto.\" Atrás do trono há uma sala que ele nunca deixou ninguém abrir.": "航海日誌。ポセイドンに勝つと、海のすべてが息を止めたように静まりかえった。十番目の印がともった。「これをおまえたちから守っていたのではない」と、彼は矛をおろして言った。「おまえたちを、これから守っていたのだ」。玉座の後ろに、彼がだれにも開けさせなかった部屋がある。"
 },
};
for (const l in HIST2_TR) if (typeof TRADUCOES !== 'undefined' && TRADUCOES[l]) Object.assign(TRADUCOES[l], HIST2_TR[l]);


// ---------- cartão do fim de partida na vitória do modo história (chamado pelo game.js) ----------
// x = centro; y0 = topo do cartão; o ouro é desenhado pelo game.js embaixo
function fimCardHistExtra() { return H >= 720 ? 88 : 0; }   // altura a mais do cartão com o disco (tela baixa: sem disco, para os botões caberem)
const FIM_ESTRELAS_H = 46;   // altura da fila de estrelas no topo do cartão de vitória (game.js soma na altura do cartão)
function fimCardHistoria(cx, y0, cw, ch) {
    const H_ = histIlha(ilhaAtual);
    // estrelas ganhas nesta partida, uma de cada vez com um pulinho
    estrelasFila(cx, y0 + 35, 17, ilhaEstrelasGanhas, k => {
        const t = clock - overEm - ESTRELA_ESPERA - k * ESTRELA_PASSO;
        return t <= 0 ? 0 : t < 0.3 ? 0.4 + 0.6 * easeBack(t / 0.3) : 1;
    });
    if (ilhaEstrelasMelhorou && clock - overEm > ESTRELA_ESPERA + ilhaEstrelasGanhas * ESTRELA_PASSO)
        uiTxt('Novo recorde!', cx + cw * 0.3, y0 + 12, 12, '#B8301E', '#F4E6BC', FONTE_TXT, 3);
    y0 += FIM_ESTRELAS_H; ch -= FIM_ESTRELAS_H;
    uiTxt('Pontos', cx - 34, y0 + 30, 20, '#6a4220', '#F4E6BC', FONTE_TXT, 3);
    uiTxt(String(fimConta(score)), cx + 40, y0 + 30, 28, '#4a2a10', '#F4E6BC', FONTE_NUM, 4);
    ctx.strokeStyle = 'rgba(90,55,20,0.6)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(cx - cw * 0.3, y0 + 50); ctx.lineTo(cx + cw * 0.3, y0 + 50); ctx.stroke();
    const comDisco = fimCardHistExtra() > 0, rr = 38;
    if (comDisco) {   // o disco de bronze recebendo a peça desta ilha (ela entra com um pulinho)
        const t = clock - overEm - ESTRELA_ESPERA - ilhaEstrelasGanhas * ESTRELA_PASSO - 0.2;
        if (ilhaCap(ilhaAtual) === 1) pedraPeca(cx, y0 + 60 + rr + 4, rr * 1.9, ilhaNoCap(ilhaAtual), t);   // Cap. 2: o quadro da pedra do sol se descobre (diario.js)
        else histDisco(cx, y0 + 60 + rr + 4, rr, k => k !== ilhaAtual ? ilhaVencida(k) : t > 0, t > 0 ? ilhaNoCap(ilhaAtual) : -1);   // Cap. 2: o disco já está inteiro e o símbolo da ilha acende
        if (ILHAS[ilhaAtual] && ILHAS[ilhaAtual].chefe === 'caranguejo' && t > 0.4)   // a adaga da rosa (da Morgana, Cap. 2) aparece junto
            histAdaga(cx + rr + Math.min(46, cw * 0.17), y0 + 60 + rr + 4, rr * 1.7, Math.min(1, (t - 0.4) / 0.3));
    }
    const extra = comDisco ? rr * 2 + 12 : 0;
    const areaW = cw * 0.8, top = y0 + 60 + extra, areaH = ch - 60 - 56 - extra;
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
