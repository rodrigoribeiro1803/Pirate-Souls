// ============================================================
// CAPÍTULOS DA CAMPANHA (carrega antes do ilhas.js)
// Fonte única dos 7 capítulos e dos 70 chefes, na ordem da Bíblia Narrativa Oficial (21-12-2026).
// NÃO trocar nome, ordem ou função de chefe sem autorização do Rodrigo.
//
// pronto = false: o capítulo existe só como estrutura. Fica trancado para o jogador e o mapa mostra "em breve".
// Para LANÇAR um capítulo:
//   1. criar a lista de ilhas dele no ilhas.js (CAPITULOS[n].ilhas = ...), na mesma ordem dos chefes daqui;
//   2. ter a luta própria, a arte e os textos (6 idiomas) dos 10 chefes;
//   3. trocar para pronto: true.
// Capítulo com ilhas e pronto: false só abre com ?ilhas no endereço (teste, e só no computador: TESTE_AQUI).
//
// chefes[].id = nome salvo no aparelho do jogador (pirateIlhas): nunca renomear depois de lançado.
// Os textos daqui são referência de desenvolvimento e ainda não aparecem no jogo (só o "titulo" aparece).
// ============================================================
// Atalhos de teste (?ilhas, ?boss, ?sub, ?moedas): só funcionam com o jogo aberto no próprio computador.
// No site e no app publicados eles não fazem nada. Para testar também pelo site: trocar por  const TESTE_AQUI = true;
const TESTE_AQUI = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1|\[::1\]|)$/.test(location.hostname);
const CAPITULOS = [
    {
        num: 1, pronto: true, titulo: 'As Ilhas Amaldiçoadas',
        tema: 'Pirataria sobrenatural, criaturas marítimas e mistérios',
        ambiente: 'Madeira, mar, névoa, ilhas e sobrenatural',
        descricao: 'Jasper encontra um mapa misterioso em um antigo naufrágio e segue para as Ilhas Amaldiçoadas, onde conhece Baltazar, sobrevivente de uma expedição anterior.',
        conexao: 'Atrás do esconderijo do Kraken, uma passagem antiga conduz ao Oceano dos Deuses.',
        chefes: [
            { id: 'sereia',     nome: 'Sereia' },
            { id: 'fantasma',   nome: 'Capitão Fantasma' },
            { id: 'tartaruga',  nome: 'Tartaruga' },
            { id: 'tubarao',    nome: 'Tubarão' },
            { id: 'caranguejo', nome: 'Caranguejo' },
            { id: 'enguia',     nome: 'Enguia' },
            { id: 'musico',     nome: 'Músico Fantasma' },
            { id: 'baleia',     nome: 'Baleia' },
            { id: 'bruxa',      nome: 'Bruxa' },
            { id: 'kraken',     nome: 'Kraken' }
        ]
    },
    {
        num: 2, pronto: true, titulo: 'O Oceano dos Deuses',
        tema: 'Mitologia grega',
        ambiente: 'Mármore, templos, colunas e mitologia grega',
        descricao: 'Jasper e Baltazar chegam a uma região de templos, criaturas e divindades gregas. Morgana entra na história.',
        conexao: 'Registros antigos e símbolos apontam para uma região egípcia escondida.',
        chefes: [
            { id: 'medusa',    nome: 'Medusa' },
            { id: 'minotauro', nome: 'Minotauro' },
            { id: 'ciclope',   nome: 'Ciclope' },
            { id: 'hidra',     nome: 'Hidra' },
            { id: 'cerbero',   nome: 'Cérbero' },
            { id: 'zeus',      nome: 'Zeus' },
            { id: 'hades',     nome: 'Hades' },
            { id: 'ares',      nome: 'Ares' },
            { id: 'afrodite',  nome: 'Afrodite' },
            { id: 'poseidon',  nome: 'Poseidon' }
        ]
    },
    {
        num: 3, pronto: false, titulo: 'O Reino do Sol Esquecido',
        tema: 'Mitologia egípcia',
        ambiente: 'Areia, ouro, hieróglifos e arquitetura egípcia',
        descricao: 'Uma região escondida sob o deserto, com construções mais antigas do que os próprios faraós e vestígios da antiga civilização.',
        conexao: 'As informações descobertas apontam para uma região nórdica.',
        chefes: [
            { id: 'khepri',    nome: 'Khepri',             titulo: 'O Escaravelho Gigante' },
            { id: 'guardiao',  nome: 'Guardião Mumificado' },
            { id: 'sobek',     nome: 'Sobek',              titulo: 'O Senhor das Águas' },
            { id: 'sekhmet',   nome: 'Sekhmet',            titulo: 'A Fúria do Deserto' },
            { id: 'esfinge',   nome: 'Esfinge',            titulo: 'A Guardiã dos Enigmas' },
            { id: 'ammit',     nome: 'Ammit',              titulo: 'A Devoradora de Almas' },
            { id: 'set',       nome: 'Set',                titulo: 'O Senhor das Tempestades' },
            { id: 'anubis',    nome: 'Anúbis',             titulo: 'O Juiz dos Mortos' },
            { id: 'akhenaton', nome: 'Akhenaton',          titulo: 'O Faraó Esquecido' },
            { id: 'apofis',    nome: 'Apófis',             titulo: 'A Serpente do Caos' }
        ]
    },
    {
        num: 4, pronto: false, titulo: 'Os Reinos Nórdicos',
        tema: 'Mitologia nórdica',
        ambiente: 'Gelo, madeira, montanhas e arquitetura nórdica',
        descricao: 'Um arquipélago gelado de vilarejos vikings, fortalezas congeladas e templos antigos. Odin reconhece o símbolo do medalhão de Jasper.',
        conexao: 'Uma inscrição aponta para uma época, não para um lugar: a era futurista.',
        chefes: [
            { id: 'fenrir',      nome: 'Fenrir',      titulo: 'O Lobo do Apocalipse' },
            { id: 'jormungandr', nome: 'Jörmungandr', titulo: 'A Serpente de Midgard' },
            { id: 'ymir',        nome: 'Ymir',        titulo: 'O Pai dos Gigantes' },
            { id: 'hel',         nome: 'Hel',         titulo: 'A Senhora dos Mortos' },
            { id: 'nidhoggr',    nome: 'Níðhöggr',    titulo: 'O Devorador das Raízes' },
            { id: 'loki',        nome: 'Loki',        titulo: 'O Deus da Trapaça' },
            { id: 'thor',        nome: 'Thor',        titulo: 'O Deus do Trovão' },
            { id: 'valquiria',   nome: 'A Valquíria Suprema' },
            { id: 'odin',        nome: 'Odin',        titulo: 'O Pai de Todos' },
            { id: 'surtr',       nome: 'Surtr',       titulo: 'O Senhor do Fim' }
        ]
    },
    {
        num: 5, pronto: false, titulo: 'A Era do Tempo',
        tema: 'Futuro retrofuturista inspirado nos anos 1930',
        ambiente: 'Art Déco, engrenagens, máquinas e cidades futuristas',
        descricao: 'Uma cidade futurista que parece abandonada, em um futuro reescrito pela IA. Archibald retorna e a identidade do Viajante é revelada.',
        conexao: 'O grupo encontra o caminho para a região onde as realidades se encontram.',
        chefes: [
            { id: 'ferrugem',   nome: 'Ferrugem',            titulo: 'O Robô Sucateiro' },
            { id: 'aracno9',    nome: 'Aracno-9',            titulo: 'A Aranha Mecânica' },
            { id: 'corvus',     nome: 'Corvus',              titulo: 'O Corvo de Metal' },
            { id: 'kraken02',   nome: 'Kraken-02',           titulo: 'O Polvo Mecânico' },
            { id: 'expresso',   nome: 'Expresso',            titulo: 'A Locomotiva Desgovernada' },
            { id: 'cronos',     nome: 'Cronos',              titulo: 'O Guardião dos Segundos' },
            { id: 'marionete',  nome: 'Marionete',           titulo: 'A Dançarina de Engrenagens' },
            { id: 'titaferro',  nome: 'Titã de Ferro',       titulo: 'O Colosso Mecânico' },   // só o nome de um chefe mecânico: não há capítulo dos Titãs
            { id: 'reflexo',    nome: 'O Reflexo',           titulo: 'A Cópia Imperfeita' },
            { id: 'sentinela',  nome: 'Sentinela do Núcleo', titulo: 'O Último Guardião' }
        ]
    },
    {
        num: 6, pronto: false, titulo: 'O Oceano das Realidades Partidas',
        tema: 'Mistura de diferentes épocas e realidades',
        ambiente: 'Mistura de todos os ambientes e distorções temporais',
        descricao: 'As linhas temporais se encontram. A IA perde estabilidade e tenta separar Jasper e Morgana com realidades alternativas.',
        conexao: 'A derrota do Paradoxo abre um portal para o núcleo central da IA.',
        chefes: [
            { id: 'semera',      nome: 'O Capitão Sem Era',     titulo: 'O Pirata Perdido' },
            { id: 'quimera',     nome: 'Quimera do Tempo',      titulo: 'A Fera das Eras' },
            { id: 'falsodeus',   nome: 'O Falso Deus',          titulo: 'O Rei Rachado' },
            { id: 'milvidas',    nome: 'O Faraó de Mil Vidas' },
            { id: 'nidhoggr2',   nome: 'Níðhöggr Corrompido',   titulo: 'O Devorador de Mundos' },
            { id: 'cronofago',   nome: 'O Cronófago',           titulo: 'O Devorador de Segundos' },
            { id: 'jaspersomb',  nome: 'Jasper Sombrio',        titulo: 'O Pirata que Desistiu' },
            { id: 'morganavaz',  nome: 'A Morgana Vazia',       titulo: 'A Memória Apagada' },
            { id: 'arquiteto',   nome: 'O Arquiteto',           titulo: 'O Construtor de Realidades' },
            { id: 'paradoxo',    nome: 'O Paradoxo',            titulo: 'O Guardião do Último Portal' }
        ]
    },
    {
        num: 7, pronto: false, titulo: 'O Fim de Todas as Eras',
        tema: 'A realidade artificial construída pela IA',
        ambiente: 'Realidade artificial, fragmentos de mundos e estética cósmica mecânica',
        descricao: 'Uma realidade em colapso que mistura todos os mundos anteriores. A IA fala diretamente com Jasper e a batalha final decide o destino de todas as eras.',
        conexao: 'Fim da campanha principal: as linhas temporais são restauradas.',
        chefes: [
            { id: 'arauto',      nome: 'O Arauto',                 titulo: 'O Mensageiro do Fim' },
            { id: 'tecela',      nome: 'A Tecelã',                 titulo: 'A Senhora dos Destinos' },
            { id: 'observador',  nome: 'O Observador',             titulo: 'O Olho de Todas as Eras' },
            { id: 'memorias',    nome: 'O Guardião das Memórias',  titulo: 'O Último Registro' },
            { id: 'capnada',     nome: 'O Capitão do Nada',        titulo: 'O Navegante Apagado' },
            { id: 'devorador',   nome: 'O Devorador de Eras',      titulo: 'A Última Ampulheta' },
            { id: 'jasperzero',  nome: 'Jasper Zero',              titulo: 'O Pirata que Nunca Existiu' },
            { id: 'lembranca',   nome: 'A Última Lembrança',       titulo: 'A Sombra de Morgana' },
            { id: 'nucleo',      nome: 'O Núcleo Vivo',            titulo: 'O Coração da Máquina' },
            { id: 'ia',          nome: 'A IA',                     titulo: 'A Consciência do Fim' }
        ]
    }
];
