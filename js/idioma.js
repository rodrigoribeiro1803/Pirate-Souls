// ======================================================
//  IDIOMAS do Pirate Souls
//  - o jogo abre no idioma do celular (se for um dos 6); senão, em inglês
//  - a escolha nos Ajustes fica salva
//  - os textos do jogo continuam escritos em português no código: na hora de desenhar,
//    tr() troca pelo idioma escolhido (as frases ficam na tabela abaixo)
//  (carregue ANTES de todos os outros scripts)
// ======================================================
const IDIOMAS = [
  { id: 'pt', nome: 'Português', bandeira: 'br' },
  { id: 'en', nome: 'English',   bandeira: 'us' },
  { id: 'es', nome: 'Español',   bandeira: 'es' },
  { id: 'it', nome: 'Italiano',  bandeira: 'it' },
  { id: 'fr', nome: 'Français',  bandeira: 'fr' },
  { id: 'ja', nome: '日本語',     bandeira: 'jp' }
];
let idioma = (() => {
  try { const s = localStorage.getItem('pirateIdioma'); if (s && IDIOMAS.some(i => i.id === s)) return s; } catch (e) { }
  const prefs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en']);
  for (const p of prefs) { const c = String(p).slice(0, 2).toLowerCase(); if (IDIOMAS.some(i => i.id === c)) return c; }
  return 'en';
})();
function mudaIdioma(id) {
  idioma = id; trCache.clear();
  try { localStorage.setItem('pirateIdioma', id); } catch (e) { }
  document.documentElement.lang = id;
}
document.documentElement.lang = idioma;

// ---------- tabela de traduções (chave = texto em português) ----------
const TRADUCOES = {
 "en": {
  "Jogar": "Play",
  "Taverna": "Tavern",
  "Ajustes": "Settings",
  "Som: ligado": "Sound: on",
  "Som: desligado": "Sound: off",
  "Idioma": "Language",
  "Toque para zarpar!": "Tap to set sail!",
  "Pausado": "Paused",
  "Continuar": "Resume",
  "Menu": "Menu",
  "Fim de jogo": "Game over",
  "Pontos": "Score",
  "Novo recorde!": "New record!",
  "Jogar de novo": "Play again",
  "Algo se aproxima...": "Something approaches...",
  "o mar está agitado": "the sea is restless",
  "Sereia Traiçoeira": "Treacherous Mermaid",
  "Capitão Fantasma": "Ghost Captain",
  "Caranguejo Guardião": "Guardian Crab",
  "Tubarão Acorrentado": "Chained Shark",
  "Kraken": "Kraken",
  "Baleia Branca": "White Whale",
  "Tartaruga-Ilha": "Island Turtle",
  "Cuidado com a poção!": "Watch out for the potion!",
  "Cuidado com a maldição!": "Beware the curse!",
  "Pegue o tesouro antes que ele fuja!": "Grab the treasure before he runs!",
  "Cuidado com o bote!": "Watch out for the lunge!",
  "Não deixe as luzes se apagarem!": "Don't let the lights go out!",
  "Acerte quando ela estiver à tona!": "Hit her when she surfaces!",
  "Cada coco tem 2 símbolos!": "Each coconut has 2 symbols!",
  "Sereia derrotada!": "Mermaid defeated!",
  "Capitão derrotado!": "Captain defeated!",
  "Tesouro conquistado!": "Treasure won!",
  "Tubarão derrotado!": "Shark defeated!",
  "Kraken derrotado!": "Kraken defeated!",
  "Baleia derrotada!": "Whale defeated!",
  "Tartaruga derrotada!": "Turtle defeated!",
  "Ele fugiu!": "He got away!",
  "e levou o resto do tesouro": "and took the rest of the treasure",
  "Pra cima!": "Up you go!",
  "Fugiu!": "Got away!",
  "Ptui!": "Ptooey!",
  "Escondeu!": "Hiding!",
  "Maldição!": "Curse!",
  "Plin!": "Clink!",
  "Mergulhou!": "She dove!",
  "Visão turva!": "Blurry vision!",
  "Apagou!": "Out!",
  "Luz!": "Light!",
  "Tentáculo arrancado!": "Tentacle ripped off!",
  "Chuva de cocos!": "Coconut rain!",
  "Crack!": "Crack!",
  "Câmera lenta!": "Slow motion!",
  "Ouro em dobro!": "Double gold!",
  "Raios em cadeia!": "Chain lightning!",
  "Fim do Modo Ouro": "Gold Mode over",
  "Conquistas": "Achievements",
  "Façanhas no Mar": "Feats at Sea",
  "Livro dos Chefes": "Book of Bosses",
  "Conquista desbloqueada!": "Achievement unlocked!",
  "Derrotada!": "Defeated!",
  "Derrotado!": "Defeated!",
  "Esta página ainda está em branco... Derrote este chefe para que a sua história seja escrita.": "This page is still blank... Defeat this boss so its story can be written.",
  "Dizem que este capitão afundou com o próprio navio numa noite sem lua, amaldiçoado pelo tesouro que roubou. Mas o mar não quis a sua alma. Hoje ele navega pela névoa, comanda uma tripulação de mortos e embaralha os símbolos com a sua maldição. Se ouvir uma risada ao longe... reme depressa.": "They say this captain sank with his own ship on a moonless night, cursed by the treasure he stole. But the sea would not take his soul. Now he sails through the fog, commands a crew of the dead and scrambles the symbols with his curse. If you hear laughter in the distance... row fast.",
  "Nas noites calmas, um canto doce atravessa a névoa perto dos recifes. Quem escuta esquece o leme, esquece o próprio nome e segue a luz da sua lanterna até as pedras. Poucos voltaram para contar. Enquanto canta, ela lança poções e chama as conchas do fundo do mar. Se ouvir essa melodia... tape os ouvidos. O sorriso é doce, mas os dentes são de tubarão.": "On calm nights, a sweet song drifts through the fog near the reefs. Whoever hears it forgets the helm, forgets their own name and follows the light of her lantern onto the rocks. Few came back to tell the tale. While she sings, she throws potions and calls the shells from the bottom of the sea. If you hear that melody... cover your ears. Her smile is sweet, but her teeth are a shark's.",
  "Numa caverna escondida sob as ondas, um caranguejo ganancioso guarda o maior tesouro dos sete mares. Cada moeda perdida por um navio afundado acaba grudada na sua carapaça. Ele não luta: corre, se esconde e se tranca como um cofre. Encontrá-lo é raro... e quem for rápido sai com os bolsos cheios de ouro.": "In a cave hidden beneath the waves, a greedy crab guards the greatest treasure of the seven seas. Every coin lost by a sunken ship ends up stuck to his shell. He doesn't fight: he runs, hides and locks himself up like a safe. Finding him is rare... and whoever is quick leaves with pockets full of gold.",
  "Dizem que ele perdeu o olho na luta contra um navio inteiro, e que as correntes no seu corpo são da âncora que tentou prendê-lo. Não adiantou. Desde então, ele patrulha o cemitério de navios, onde os ossos de quem o enfrentou viraram peixes que nadam para ele. Quando a água fica vermelha... é hora de rezar.": "They say he lost his eye fighting an entire ship, and that the chains on his body come from the anchor that tried to hold him. It didn't work. Since then he patrols the ship graveyard, where the bones of those who faced him became fish that swim to him. When the water turns red... it's time to pray.",
  "No ponto mais fundo do mar, onde a luz do sol nunca chegou, dorme o Kraken. Os marinheiros contam que ele odeia qualquer luz: apaga lanternas, faróis e até as estrelas refletidas na água. Dizem que é preciso arrancar cada um dos seus cinco tentáculos para vencê-lo... e que, enquanto houver um aceso, ainda há esperança.": "At the deepest point of the sea, where sunlight has never reached, the Kraken sleeps. Sailors say he hates any light: he puts out lanterns, lighthouses and even the stars reflected on the water. They say you must rip off each of his five tentacles to beat him... and that, as long as one light still burns, there is still hope.",
  "Muitos piratas já enterraram tesouros numa ilhazinha com duas palmeiras... e nunca mais acharam o lugar. Não era culpa do mapa: a ilha era o casco de uma tartaruga tão velha que dormiu por cem anos boiando no mar. Quando ela acorda brava, sacode as palmeiras e joga cocos duros como balas de canhão. Dizem que o baú nas costas dela ainda está cheio.": "Many pirates have buried treasure on a little island with two palm trees... and never found the place again. It wasn't the map's fault: the island was the shell of a turtle so old that she slept for a hundred years floating on the sea. When she wakes up angry, she shakes the palm trees and throws coconuts as hard as cannonballs. They say the chest on her back is still full.",
  "Nos mares gelados do norte, os baleeiros contam histórias de uma baleia branca como a neve, com o corpo cheio de cicatrizes e arpões quebrados de quem tentou caçá-la. Nenhum navio conseguiu. Ela some no fundo do mar e volta onde ninguém espera, e o seu esguicho derruba marinheiros do convés. Quando o mar ficar calmo demais... segure firme no leme.": "In the frozen seas of the north, whalers tell stories of a whale as white as snow, her body covered in scars and broken harpoons from those who tried to hunt her. No ship ever succeeded. She vanishes into the depths and returns where no one expects, and her spout knocks sailors off the deck. When the sea grows too calm... hold the helm tight.",
  "Bem-vindo, capitão!": "Welcome, captain!",
  "Rum fresquinho, direto do barril!": "Fresh rum, straight from the barrel!",
  "Meu primo Kraken? Nem me fale dele...": "My cousin the Kraken? Don't even mention him...",
  "Oito braços e nenhum pra me ajudar a limpar!": "Eight arms and none to help me clean!",
  "Pague com ouro, capitão. Fiado só amanhã!": "Pay in gold, captain. Credit only tomorrow!",
  "Esse navio na garrafa? Montei com um tentáculo só!": "That ship in a bottle? I built it with one tentacle!",
  "Navios": "Ships",
  "Capitães": "Captains",
  "Runs": "Rums",
  "Navio Clássico": "Classic Ship",
  "Capitão Clássico": "Classic Captain",
  "Em breve": "Coming soon",
  "Adquirido": "Owned",
  "Comprar": "Buy",
  "Ouro insuficiente": "Not enough gold",
  "Sem ouro, sem negócio, capitão!": "No gold, no deal, captain!",
  "Ótima escolha, capitão!": "Great choice, captain!",
  "O velho navio de sempre. Range, balança, faz água nos dias de chuva... mas nunca afundou.": "The same old ship. It creaks, it rocks, it leaks on rainy days... but it never sank.",
  "Novos navios estão chegando ao porto. O polvo jura que vale a espera!": "New ships are arriving at the port. The octopus swears it's worth the wait!",
  "O capitão de sempre: chapéu torto, sorriso maroto e um pavio mais curto que o do canhão.": "The same old captain: crooked hat, cheeky grin and a fuse shorter than the cannon's.",
  "Outros capitães andam perguntando pelo seu navio. Logo eles aparecem por aqui!": "Other captains have been asking about your ship. They'll show up here soon!",
  "Um gole e o coração bate mais forte: +1 coração na hora.": "One sip and your heart beats stronger: +1 heart right away.",
  "Rum de Vida": "Rum of Life",
  "Rum de Tempo": "Rum of Time",
  "Rum de Ouro": "Rum of Gold",
  "Rum de Vigor": "Rum of Vigor",
  "hic!": "hic!"
 },
 "es": {
  "Jogar": "Jugar",
  "Taverna": "Taberna",
  "Ajustes": "Ajustes",
  "Som: ligado": "Sonido: activado",
  "Som: desligado": "Sonido: desactivado",
  "Idioma": "Idioma",
  "Toque para zarpar!": "¡Toca para zarpar!",
  "Pausado": "Pausa",
  "Continuar": "Continuar",
  "Menu": "Menú",
  "Fim de jogo": "Fin del juego",
  "Pontos": "Puntos",
  "Novo recorde!": "¡Nuevo récord!",
  "Jogar de novo": "Jugar otra vez",
  "Algo se aproxima...": "Algo se acerca...",
  "o mar está agitado": "el mar está agitado",
  "Sereia Traiçoeira": "Sirena Traicionera",
  "Capitão Fantasma": "Capitán Fantasma",
  "Caranguejo Guardião": "Cangrejo Guardián",
  "Tubarão Acorrentado": "Tiburón Encadenado",
  "Kraken": "Kraken",
  "Baleia Branca": "Ballena Blanca",
  "Tartaruga-Ilha": "Tortuga-Isla",
  "Cuidado com a poção!": "¡Cuidado con la poción!",
  "Cuidado com a maldição!": "¡Cuidado con la maldición!",
  "Pegue o tesouro antes que ele fuja!": "¡Toma el tesoro antes de que huya!",
  "Cuidado com o bote!": "¡Cuidado con la embestida!",
  "Não deixe as luzes se apagarem!": "¡No dejes que se apaguen las luces!",
  "Acerte quando ela estiver à tona!": "¡Golpéala cuando salga a la superficie!",
  "Cada coco tem 2 símbolos!": "¡Cada coco tiene 2 símbolos!",
  "Sereia derrotada!": "¡Sirena derrotada!",
  "Capitão derrotado!": "¡Capitán derrotado!",
  "Tesouro conquistado!": "¡Tesoro conquistado!",
  "Tubarão derrotado!": "¡Tiburón derrotado!",
  "Kraken derrotado!": "¡Kraken derrotado!",
  "Baleia derrotada!": "¡Ballena derrotada!",
  "Tartaruga derrotada!": "¡Tortuga derrotada!",
  "Ele fugiu!": "¡Se escapó!",
  "e levou o resto do tesouro": "y se llevó el resto del tesoro",
  "Pra cima!": "¡Arriba!",
  "Fugiu!": "¡Se escapó!",
  "Ptui!": "¡Ptui!",
  "Escondeu!": "¡Se escondió!",
  "Maldição!": "¡Maldición!",
  "Plin!": "¡Clin!",
  "Mergulhou!": "¡Se sumergió!",
  "Visão turva!": "¡Visión borrosa!",
  "Apagou!": "¡Se apagó!",
  "Luz!": "¡Luz!",
  "Tentáculo arrancado!": "¡Tentáculo arrancado!",
  "Chuva de cocos!": "¡Lluvia de cocos!",
  "Crack!": "¡Crac!",
  "Câmera lenta!": "¡Cámara lenta!",
  "Ouro em dobro!": "¡Oro doble!",
  "Raios em cadeia!": "¡Rayos en cadena!",
  "Fim do Modo Ouro": "Fin del Modo Oro",
  "Conquistas": "Logros",
  "Façanhas no Mar": "Hazañas en el Mar",
  "Livro dos Chefes": "Libro de los Jefes",
  "Conquista desbloqueada!": "¡Logro desbloqueado!",
  "Derrotada!": "¡Derrotada!",
  "Derrotado!": "¡Derrotado!",
  "Esta página ainda está em branco... Derrote este chefe para que a sua história seja escrita.": "Esta página aún está en blanco... Derrota a este jefe para que su historia sea escrita.",
  "Dizem que este capitão afundou com o próprio navio numa noite sem lua, amaldiçoado pelo tesouro que roubou. Mas o mar não quis a sua alma. Hoje ele navega pela névoa, comanda uma tripulação de mortos e embaralha os símbolos com a sua maldição. Se ouvir uma risada ao longe... reme depressa.": "Dicen que este capitán se hundió con su propio barco en una noche sin luna, maldito por el tesoro que robó. Pero el mar no quiso su alma. Hoy navega entre la niebla, comanda una tripulación de muertos y revuelve los símbolos con su maldición. Si oyes una risa a lo lejos... rema rápido.",
  "Nas noites calmas, um canto doce atravessa a névoa perto dos recifes. Quem escuta esquece o leme, esquece o próprio nome e segue a luz da sua lanterna até as pedras. Poucos voltaram para contar. Enquanto canta, ela lança poções e chama as conchas do fundo do mar. Se ouvir essa melodia... tape os ouvidos. O sorriso é doce, mas os dentes são de tubarão.": "En las noches tranquilas, un canto dulce atraviesa la niebla cerca de los arrecifes. Quien lo escucha olvida el timón, olvida su propio nombre y sigue la luz de su linterna hasta las rocas. Pocos volvieron para contarlo. Mientras canta, lanza pociones y llama a las conchas del fondo del mar. Si oyes esa melodía... tápate los oídos. Su sonrisa es dulce, pero sus dientes son de tiburón.",
  "Numa caverna escondida sob as ondas, um caranguejo ganancioso guarda o maior tesouro dos sete mares. Cada moeda perdida por um navio afundado acaba grudada na sua carapaça. Ele não luta: corre, se esconde e se tranca como um cofre. Encontrá-lo é raro... e quem for rápido sai com os bolsos cheios de ouro.": "En una cueva escondida bajo las olas, un cangrejo codicioso guarda el mayor tesoro de los siete mares. Cada moneda perdida por un barco hundido termina pegada a su caparazón. No pelea: corre, se esconde y se encierra como una caja fuerte. Encontrarlo es raro... y quien sea rápido se va con los bolsillos llenos de oro.",
  "Dizem que ele perdeu o olho na luta contra um navio inteiro, e que as correntes no seu corpo são da âncora que tentou prendê-lo. Não adiantou. Desde então, ele patrulha o cemitério de navios, onde os ossos de quem o enfrentou viraram peixes que nadam para ele. Quando a água fica vermelha... é hora de rezar.": "Dicen que perdió el ojo luchando contra un barco entero, y que las cadenas de su cuerpo son del ancla que intentó atraparlo. No sirvió de nada. Desde entonces patrulla el cementerio de barcos, donde los huesos de quienes lo enfrentaron se volvieron peces que nadan hacia él. Cuando el agua se pone roja... es hora de rezar.",
  "No ponto mais fundo do mar, onde a luz do sol nunca chegou, dorme o Kraken. Os marinheiros contam que ele odeia qualquer luz: apaga lanternas, faróis e até as estrelas refletidas na água. Dizem que é preciso arrancar cada um dos seus cinco tentáculos para vencê-lo... e que, enquanto houver um aceso, ainda há esperança.": "En el punto más profundo del mar, donde la luz del sol nunca llegó, duerme el Kraken. Los marineros cuentan que odia cualquier luz: apaga linternas, faros y hasta las estrellas reflejadas en el agua. Dicen que hay que arrancarle cada uno de sus cinco tentáculos para vencerlo... y que, mientras quede una luz encendida, aún hay esperanza.",
  "Muitos piratas já enterraram tesouros numa ilhazinha com duas palmeiras... e nunca mais acharam o lugar. Não era culpa do mapa: a ilha era o casco de uma tartaruga tão velha que dormiu por cem anos boiando no mar. Quando ela acorda brava, sacode as palmeiras e joga cocos duros como balas de canhão. Dizem que o baú nas costas dela ainda está cheio.": "Muchos piratas enterraron tesoros en una islita con dos palmeras... y nunca más encontraron el lugar. No era culpa del mapa: la isla era el caparazón de una tortuga tan vieja que durmió cien años flotando en el mar. Cuando despierta enojada, sacude las palmeras y lanza cocos duros como balas de cañón. Dicen que el cofre en su espalda todavía está lleno.",
  "Nos mares gelados do norte, os baleeiros contam histórias de uma baleia branca como a neve, com o corpo cheio de cicatrizes e arpões quebrados de quem tentou caçá-la. Nenhum navio conseguiu. Ela some no fundo do mar e volta onde ninguém espera, e o seu esguicho derruba marinheiros do convés. Quando o mar ficar calmo demais... segure firme no leme.": "En los mares helados del norte, los balleneros cuentan historias de una ballena blanca como la nieve, con el cuerpo lleno de cicatrices y arpones rotos de quienes intentaron cazarla. Ningún barco lo logró. Desaparece en el fondo del mar y vuelve donde nadie espera, y su chorro derriba marineros de la cubierta. Cuando el mar esté demasiado tranquilo... sujeta firme el timón.",
  "Bem-vindo, capitão!": "¡Bienvenido, capitán!",
  "Rum fresquinho, direto do barril!": "¡Ron fresquito, directo del barril!",
  "Meu primo Kraken? Nem me fale dele...": "¿Mi primo el Kraken? Ni me hables de él...",
  "Oito braços e nenhum pra me ajudar a limpar!": "¡Ocho brazos y ninguno para ayudarme a limpiar!",
  "Pague com ouro, capitão. Fiado só amanhã!": "Paga con oro, capitán. ¡Fiado solo mañana!",
  "Esse navio na garrafa? Montei com um tentáculo só!": "¿Ese barco en la botella? ¡Lo armé con un solo tentáculo!",
  "Navios": "Barcos",
  "Capitães": "Capitanes",
  "Runs": "Rones",
  "Navio Clássico": "Barco Clásico",
  "Capitão Clássico": "Capitán Clásico",
  "Em breve": "Próximamente",
  "Adquirido": "Adquirido",
  "Comprar": "Comprar",
  "Ouro insuficiente": "Oro insuficiente",
  "Sem ouro, sem negócio, capitão!": "¡Sin oro no hay trato, capitán!",
  "Ótima escolha, capitão!": "¡Excelente elección, capitán!",
  "O velho navio de sempre. Range, balança, faz água nos dias de chuva... mas nunca afundou.": "El viejo barco de siempre. Cruje, se balancea, hace agua los días de lluvia... pero nunca se hundió.",
  "Novos navios estão chegando ao porto. O polvo jura que vale a espera!": "Nuevos barcos están llegando al puerto. ¡El pulpo jura que vale la pena esperar!",
  "O capitão de sempre: chapéu torto, sorriso maroto e um pavio mais curto que o do canhão.": "El capitán de siempre: sombrero torcido, sonrisa pícara y una mecha más corta que la del cañón.",
  "Outros capitães andam perguntando pelo seu navio. Logo eles aparecem por aqui!": "Otros capitanes andan preguntando por tu barco. ¡Pronto aparecerán por aquí!",
  "Um gole e o coração bate mais forte: +1 coração na hora.": "Un trago y el corazón late más fuerte: +1 corazón al instante.",
  "Rum de Vida": "Ron de Vida",
  "Rum de Tempo": "Ron del Tiempo",
  "Rum de Ouro": "Ron de Oro",
  "Rum de Vigor": "Ron de Vigor",
  "hic!": "¡hic!"
 },
 "it": {
  "Jogar": "Gioca",
  "Taverna": "Taverna",
  "Ajustes": "Opzioni",
  "Som: ligado": "Audio: attivo",
  "Som: desligado": "Audio: disattivo",
  "Idioma": "Lingua",
  "Toque para zarpar!": "Tocca per salpare!",
  "Pausado": "In pausa",
  "Continuar": "Riprendi",
  "Menu": "Menu",
  "Fim de jogo": "Game over",
  "Pontos": "Punti",
  "Novo recorde!": "Nuovo record!",
  "Jogar de novo": "Gioca ancora",
  "Algo se aproxima...": "Qualcosa si avvicina...",
  "o mar está agitado": "il mare è agitato",
  "Sereia Traiçoeira": "Sirena Traditrice",
  "Capitão Fantasma": "Capitano Fantasma",
  "Caranguejo Guardião": "Granchio Guardiano",
  "Tubarão Acorrentado": "Squalo Incatenato",
  "Kraken": "Kraken",
  "Baleia Branca": "Balena Bianca",
  "Tartaruga-Ilha": "Tartaruga-Isola",
  "Cuidado com a poção!": "Attento alla pozione!",
  "Cuidado com a maldição!": "Attento alla maledizione!",
  "Pegue o tesouro antes que ele fuja!": "Prendi il tesoro prima che scappi!",
  "Cuidado com o bote!": "Attento all'assalto!",
  "Não deixe as luzes se apagarem!": "Non lasciare che le luci si spengano!",
  "Acerte quando ela estiver à tona!": "Colpiscila quando riemerge!",
  "Cada coco tem 2 símbolos!": "Ogni cocco ha 2 simboli!",
  "Sereia derrotada!": "Sirena sconfitta!",
  "Capitão derrotado!": "Capitano sconfitto!",
  "Tesouro conquistado!": "Tesoro conquistato!",
  "Tubarão derrotado!": "Squalo sconfitto!",
  "Kraken derrotado!": "Kraken sconfitto!",
  "Baleia derrotada!": "Balena sconfitta!",
  "Tartaruga derrotada!": "Tartaruga sconfitta!",
  "Ele fugiu!": "È scappato!",
  "e levou o resto do tesouro": "e si è preso il resto del tesoro",
  "Pra cima!": "Su!",
  "Fugiu!": "Scappata!",
  "Ptui!": "Ptui!",
  "Escondeu!": "Nascosto!",
  "Maldição!": "Maledizione!",
  "Plin!": "Clink!",
  "Mergulhou!": "Si è tuffata!",
  "Visão turva!": "Vista annebbiata!",
  "Apagou!": "Spento!",
  "Luz!": "Luce!",
  "Tentáculo arrancado!": "Tentacolo strappato!",
  "Chuva de cocos!": "Pioggia di cocchi!",
  "Crack!": "Crac!",
  "Câmera lenta!": "Rallentatore!",
  "Ouro em dobro!": "Oro doppio!",
  "Raios em cadeia!": "Fulmini a catena!",
  "Fim do Modo Ouro": "Fine Modalità Oro",
  "Conquistas": "Trofei",
  "Façanhas no Mar": "Imprese in Mare",
  "Livro dos Chefes": "Libro dei Boss",
  "Conquista desbloqueada!": "Trofeo sbloccato!",
  "Derrotada!": "Sconfitta!",
  "Derrotado!": "Sconfitto!",
  "Esta página ainda está em branco... Derrote este chefe para que a sua história seja escrita.": "Questa pagina è ancora bianca... Sconfiggi questo boss perché la sua storia venga scritta.",
  "Dizem que este capitão afundou com o próprio navio numa noite sem lua, amaldiçoado pelo tesouro que roubou. Mas o mar não quis a sua alma. Hoje ele navega pela névoa, comanda uma tripulação de mortos e embaralha os símbolos com a sua maldição. Se ouvir uma risada ao longe... reme depressa.": "Si dice che questo capitano sia affondato con la sua nave in una notte senza luna, maledetto dal tesoro che aveva rubato. Ma il mare non volle la sua anima. Oggi naviga nella nebbia, comanda una ciurma di morti e mescola i simboli con la sua maledizione. Se senti una risata in lontananza... rema in fretta.",
  "Nas noites calmas, um canto doce atravessa a névoa perto dos recifes. Quem escuta esquece o leme, esquece o próprio nome e segue a luz da sua lanterna até as pedras. Poucos voltaram para contar. Enquanto canta, ela lança poções e chama as conchas do fundo do mar. Se ouvir essa melodia... tape os ouvidos. O sorriso é doce, mas os dentes são de tubarão.": "Nelle notti calme, un canto dolce attraversa la nebbia vicino agli scogli. Chi lo ascolta dimentica il timone, dimentica il proprio nome e segue la luce della sua lanterna fino alle rocce. Pochi sono tornati a raccontarlo. Mentre canta, lancia pozioni e chiama le conchiglie dal fondo del mare. Se senti quella melodia... tappati le orecchie. Il sorriso è dolce, ma i denti sono di squalo.",
  "Numa caverna escondida sob as ondas, um caranguejo ganancioso guarda o maior tesouro dos sete mares. Cada moeda perdida por um navio afundado acaba grudada na sua carapaça. Ele não luta: corre, se esconde e se tranca como um cofre. Encontrá-lo é raro... e quem for rápido sai com os bolsos cheios de ouro.": "In una grotta nascosta sotto le onde, un granchio avido custodisce il più grande tesoro dei sette mari. Ogni moneta persa da una nave affondata finisce attaccata al suo guscio. Non combatte: corre, si nasconde e si chiude come una cassaforte. Trovarlo è raro... e chi è veloce se ne va con le tasche piene d'oro.",
  "Dizem que ele perdeu o olho na luta contra um navio inteiro, e que as correntes no seu corpo são da âncora que tentou prendê-lo. Não adiantou. Desde então, ele patrulha o cemitério de navios, onde os ossos de quem o enfrentou viraram peixes que nadam para ele. Quando a água fica vermelha... é hora de rezar.": "Si dice che abbia perso l'occhio lottando contro un'intera nave, e che le catene sul suo corpo vengano dall'ancora che cercò di fermarlo. Non servì. Da allora pattuglia il cimitero delle navi, dove le ossa di chi lo ha sfidato sono diventate pesci che nuotano verso di lui. Quando l'acqua diventa rossa... è ora di pregare.",
  "No ponto mais fundo do mar, onde a luz do sol nunca chegou, dorme o Kraken. Os marinheiros contam que ele odeia qualquer luz: apaga lanternas, faróis e até as estrelas refletidas na água. Dizem que é preciso arrancar cada um dos seus cinco tentáculos para vencê-lo... e que, enquanto houver um aceso, ainda há esperança.": "Nel punto più profondo del mare, dove la luce del sole non è mai arrivata, dorme il Kraken. I marinai raccontano che odia ogni luce: spegne lanterne, fari e persino le stelle riflesse sull'acqua. Dicono che bisogna strappargli tutti e cinque i tentacoli per sconfiggerlo... e che, finché resta una luce accesa, c'è ancora speranza.",
  "Muitos piratas já enterraram tesouros numa ilhazinha com duas palmeiras... e nunca mais acharam o lugar. Não era culpa do mapa: a ilha era o casco de uma tartaruga tão velha que dormiu por cem anos boiando no mar. Quando ela acorda brava, sacode as palmeiras e joga cocos duros como balas de canhão. Dizem que o baú nas costas dela ainda está cheio.": "Molti pirati hanno sepolto tesori su un'isoletta con due palme... e non hanno mai più ritrovato il posto. Non era colpa della mappa: l'isola era il guscio di una tartaruga così vecchia che ha dormito cento anni galleggiando sul mare. Quando si sveglia arrabbiata, scuote le palme e lancia cocchi duri come palle di cannone. Si dice che il forziere sulla sua schiena sia ancora pieno.",
  "Nos mares gelados do norte, os baleeiros contam histórias de uma baleia branca como a neve, com o corpo cheio de cicatrizes e arpões quebrados de quem tentou caçá-la. Nenhum navio conseguiu. Ela some no fundo do mar e volta onde ninguém espera, e o seu esguicho derruba marinheiros do convés. Quando o mar ficar calmo demais... segure firme no leme.": "Nei mari ghiacciati del nord, i balenieri raccontano storie di una balena bianca come la neve, con il corpo pieno di cicatrici e arpioni spezzati di chi ha provato a cacciarla. Nessuna nave ci è riuscita. Sparisce negli abissi e riappare dove nessuno se l'aspetta, e il suo getto fa cadere i marinai dal ponte. Quando il mare è troppo calmo... tieni forte il timone.",
  "Bem-vindo, capitão!": "Benvenuto, capitano!",
  "Rum fresquinho, direto do barril!": "Rum fresco, dritto dal barile!",
  "Meu primo Kraken? Nem me fale dele...": "Mio cugino il Kraken? Non parlarmene...",
  "Oito braços e nenhum pra me ajudar a limpar!": "Otto braccia e nessuno che mi aiuti a pulire!",
  "Pague com ouro, capitão. Fiado só amanhã!": "Paga in oro, capitano. A credito solo domani!",
  "Esse navio na garrafa? Montei com um tentáculo só!": "Quella nave in bottiglia? L'ho montata con un tentacolo solo!",
  "Navios": "Navi",
  "Capitães": "Capitani",
  "Runs": "Rum",
  "Navio Clássico": "Nave Classica",
  "Capitão Clássico": "Capitano Classico",
  "Em breve": "In arrivo",
  "Adquirido": "Acquistato",
  "Comprar": "Compra",
  "Ouro insuficiente": "Oro insufficiente",
  "Sem ouro, sem negócio, capitão!": "Niente oro, niente affari, capitano!",
  "Ótima escolha, capitão!": "Ottima scelta, capitano!",
  "O velho navio de sempre. Range, balança, faz água nos dias de chuva... mas nunca afundou.": "La solita vecchia nave. Scricchiola, dondola, imbarca acqua nei giorni di pioggia... ma non è mai affondata.",
  "Novos navios estão chegando ao porto. O polvo jura que vale a espera!": "Nuove navi stanno arrivando al porto. Il polpo giura che vale l'attesa!",
  "O capitão de sempre: chapéu torto, sorriso maroto e um pavio mais curto que o do canhão.": "Il solito capitano: cappello storto, sorriso furbo e una miccia più corta di quella del cannone.",
  "Outros capitães andam perguntando pelo seu navio. Logo eles aparecem por aqui!": "Altri capitani chiedono della tua nave. Presto arriveranno qui!",
  "Um gole e o coração bate mais forte: +1 coração na hora.": "Un sorso e il cuore batte più forte: +1 cuore subito.",
  "Rum de Vida": "Rum della Vita",
  "Rum de Tempo": "Rum del Tempo",
  "Rum de Ouro": "Rum d'Oro",
  "Rum de Vigor": "Rum del Vigore",
  "hic!": "hic!"
 },
 "fr": {
  "Jogar": "Jouer",
  "Taverna": "Taverne",
  "Ajustes": "Réglages",
  "Som: ligado": "Son : activé",
  "Som: desligado": "Son : désactivé",
  "Idioma": "Langue",
  "Toque para zarpar!": "Touchez pour lever l'ancre !",
  "Pausado": "Pause",
  "Continuar": "Reprendre",
  "Menu": "Menu",
  "Fim de jogo": "Partie terminée",
  "Pontos": "Points",
  "Novo recorde!": "Nouveau record !",
  "Jogar de novo": "Rejouer",
  "Algo se aproxima...": "Quelque chose approche...",
  "o mar está agitado": "la mer est agitée",
  "Sereia Traiçoeira": "Sirène Perfide",
  "Capitão Fantasma": "Capitaine Fantôme",
  "Caranguejo Guardião": "Crabe Gardien",
  "Tubarão Acorrentado": "Requin Enchaîné",
  "Kraken": "Kraken",
  "Baleia Branca": "Baleine Blanche",
  "Tartaruga-Ilha": "Tortue-Île",
  "Cuidado com a poção!": "Gare à la potion !",
  "Cuidado com a maldição!": "Gare à la malédiction !",
  "Pegue o tesouro antes que ele fuja!": "Prends le trésor avant qu'il file !",
  "Cuidado com o bote!": "Gare à l'attaque !",
  "Não deixe as luzes se apagarem!": "Ne laisse pas les lumières s'éteindre !",
  "Acerte quando ela estiver à tona!": "Frappe-la quand elle fait surface !",
  "Cada coco tem 2 símbolos!": "Chaque noix de coco a 2 symboles !",
  "Sereia derrotada!": "Sirène vaincue !",
  "Capitão derrotado!": "Capitaine vaincu !",
  "Tesouro conquistado!": "Trésor conquis !",
  "Tubarão derrotado!": "Requin vaincu !",
  "Kraken derrotado!": "Kraken vaincu !",
  "Baleia derrotada!": "Baleine vaincue !",
  "Tartaruga derrotada!": "Tortue vaincue !",
  "Ele fugiu!": "Il s'est enfui !",
  "e levou o resto do tesouro": "et a emporté le reste du trésor",
  "Pra cima!": "En l'air !",
  "Fugiu!": "Envolée !",
  "Ptui!": "Ptou !",
  "Escondeu!": "Caché !",
  "Maldição!": "Malédiction !",
  "Plin!": "Cling !",
  "Mergulhou!": "Elle a plongé !",
  "Visão turva!": "Vision trouble !",
  "Apagou!": "Éteint !",
  "Luz!": "Lumière !",
  "Tentáculo arrancado!": "Tentacule arraché !",
  "Chuva de cocos!": "Pluie de noix de coco !",
  "Crack!": "Crac !",
  "Câmera lenta!": "Ralenti !",
  "Ouro em dobro!": "Or double !",
  "Raios em cadeia!": "Éclairs en chaîne !",
  "Fim do Modo Ouro": "Fin du Mode Or",
  "Conquistas": "Succès",
  "Façanhas no Mar": "Exploits en Mer",
  "Livro dos Chefes": "Livre des Boss",
  "Conquista desbloqueada!": "Succès débloqué !",
  "Derrotada!": "Vaincue !",
  "Derrotado!": "Vaincu !",
  "Esta página ainda está em branco... Derrote este chefe para que a sua história seja escrita.": "Cette page est encore blanche... Bats ce boss pour que son histoire soit écrite.",
  "Dizem que este capitão afundou com o próprio navio numa noite sem lua, amaldiçoado pelo tesouro que roubou. Mas o mar não quis a sua alma. Hoje ele navega pela névoa, comanda uma tripulação de mortos e embaralha os símbolos com a sua maldição. Se ouvir uma risada ao longe... reme depressa.": "On dit que ce capitaine a sombré avec son navire par une nuit sans lune, maudit par le trésor qu'il avait volé. Mais la mer n'a pas voulu de son âme. Aujourd'hui, il navigue dans le brouillard, commande un équipage de morts et mélange les symboles avec sa malédiction. Si tu entends un rire au loin... rame vite.",
  "Nas noites calmas, um canto doce atravessa a névoa perto dos recifes. Quem escuta esquece o leme, esquece o próprio nome e segue a luz da sua lanterna até as pedras. Poucos voltaram para contar. Enquanto canta, ela lança poções e chama as conchas do fundo do mar. Se ouvir essa melodia... tape os ouvidos. O sorriso é doce, mas os dentes são de tubarão.": "Par les nuits calmes, un chant doux traverse le brouillard près des récifs. Qui l'entend oublie la barre, oublie son propre nom et suit la lumière de sa lanterne jusqu'aux rochers. Peu sont revenus pour le raconter. Pendant qu'elle chante, elle lance des potions et appelle les coquillages du fond de la mer. Si tu entends cette mélodie... bouche-toi les oreilles. Son sourire est doux, mais ses dents sont celles d'un requin.",
  "Numa caverna escondida sob as ondas, um caranguejo ganancioso guarda o maior tesouro dos sete mares. Cada moeda perdida por um navio afundado acaba grudada na sua carapaça. Ele não luta: corre, se esconde e se tranca como um cofre. Encontrá-lo é raro... e quem for rápido sai com os bolsos cheios de ouro.": "Dans une grotte cachée sous les vagues, un crabe avide garde le plus grand trésor des sept mers. Chaque pièce perdue par un navire coulé finit collée à sa carapace. Il ne se bat pas : il court, se cache et s'enferme comme un coffre-fort. Le trouver est rare... et qui est rapide repart les poches pleines d'or.",
  "Dizem que ele perdeu o olho na luta contra um navio inteiro, e que as correntes no seu corpo são da âncora que tentou prendê-lo. Não adiantou. Desde então, ele patrulha o cemitério de navios, onde os ossos de quem o enfrentou viraram peixes que nadam para ele. Quando a água fica vermelha... é hora de rezar.": "On dit qu'il a perdu son œil en combattant un navire entier, et que les chaînes sur son corps viennent de l'ancre qui a tenté de le retenir. En vain. Depuis, il patrouille le cimetière des navires, où les os de ceux qui l'ont affronté sont devenus des poissons qui nagent vers lui. Quand l'eau devient rouge... il est temps de prier.",
  "No ponto mais fundo do mar, onde a luz do sol nunca chegou, dorme o Kraken. Os marinheiros contam que ele odeia qualquer luz: apaga lanternas, faróis e até as estrelas refletidas na água. Dizem que é preciso arrancar cada um dos seus cinco tentáculos para vencê-lo... e que, enquanto houver um aceso, ainda há esperança.": "Au point le plus profond de la mer, là où la lumière du soleil n'est jamais arrivée, dort le Kraken. Les marins racontent qu'il déteste toute lumière : il éteint les lanternes, les phares et même les étoiles reflétées sur l'eau. On dit qu'il faut lui arracher chacun de ses cinq tentacules pour le vaincre... et que, tant qu'une lumière reste allumée, il y a encore de l'espoir.",
  "Muitos piratas já enterraram tesouros numa ilhazinha com duas palmeiras... e nunca mais acharam o lugar. Não era culpa do mapa: a ilha era o casco de uma tartaruga tão velha que dormiu por cem anos boiando no mar. Quando ela acorda brava, sacode as palmeiras e joga cocos duros como balas de canhão. Dizem que o baú nas costas dela ainda está cheio.": "Beaucoup de pirates ont enterré des trésors sur un îlot à deux palmiers... et n'ont jamais retrouvé l'endroit. Ce n'était pas la faute de la carte : l'île était la carapace d'une tortue si vieille qu'elle a dormi cent ans en flottant sur la mer. Quand elle se réveille en colère, elle secoue les palmiers et lance des noix de coco dures comme des boulets de canon. On dit que le coffre sur son dos est encore plein.",
  "Nos mares gelados do norte, os baleeiros contam histórias de uma baleia branca como a neve, com o corpo cheio de cicatrizes e arpões quebrados de quem tentou caçá-la. Nenhum navio conseguiu. Ela some no fundo do mar e volta onde ninguém espera, e o seu esguicho derruba marinheiros do convés. Quando o mar ficar calmo demais... segure firme no leme.": "Dans les mers glacées du nord, les baleiniers racontent l'histoire d'une baleine blanche comme la neige, le corps couvert de cicatrices et de harpons brisés laissés par ceux qui ont tenté de la chasser. Aucun navire n'a réussi. Elle disparaît dans les profondeurs et revient là où personne ne l'attend, et son jet fait tomber les marins du pont. Quand la mer devient trop calme... tiens bien la barre.",
  "Bem-vindo, capitão!": "Bienvenue, capitaine !",
  "Rum fresquinho, direto do barril!": "Du rhum tout frais, tiré du tonneau !",
  "Meu primo Kraken? Nem me fale dele...": "Mon cousin le Kraken ? Ne m'en parle pas...",
  "Oito braços e nenhum pra me ajudar a limpar!": "Huit bras et aucun pour m'aider à nettoyer !",
  "Pague com ouro, capitão. Fiado só amanhã!": "Paie en or, capitaine. Le crédit, c'est demain !",
  "Esse navio na garrafa? Montei com um tentáculo só!": "Ce bateau en bouteille ? Je l'ai monté avec un seul tentacule !",
  "Navios": "Navires",
  "Capitães": "Capitaines",
  "Runs": "Rhums",
  "Navio Clássico": "Navire Classique",
  "Capitão Clássico": "Capitaine Classique",
  "Em breve": "Bientôt",
  "Adquirido": "Acquis",
  "Comprar": "Acheter",
  "Ouro insuficiente": "Pas assez d'or",
  "Sem ouro, sem negócio, capitão!": "Pas d'or, pas d'affaire, capitaine !",
  "Ótima escolha, capitão!": "Excellent choix, capitaine !",
  "O velho navio de sempre. Range, balança, faz água nos dias de chuva... mas nunca afundou.": "Le bon vieux navire. Il grince, il tangue, il prend l'eau les jours de pluie... mais il n'a jamais coulé.",
  "Novos navios estão chegando ao porto. O polvo jura que vale a espera!": "De nouveaux navires arrivent au port. La pieuvre jure que ça vaut le coup d'attendre !",
  "O capitão de sempre: chapéu torto, sorriso maroto e um pavio mais curto que o do canhão.": "Le capitaine de toujours : chapeau de travers, sourire malicieux et une mèche plus courte que celle du canon.",
  "Outros capitães andam perguntando pelo seu navio. Logo eles aparecem por aqui!": "D'autres capitaines demandent après ton navire. Ils arriveront bientôt ici !",
  "Um gole e o coração bate mais forte: +1 coração na hora.": "Une gorgée et le cœur bat plus fort : +1 cœur tout de suite.",
  "Rum de Vida": "Rhum de Vie",
  "Rum de Tempo": "Rhum du Temps",
  "Rum de Ouro": "Rhum d'Or",
  "Rum de Vigor": "Rhum de Vigueur",
  "hic!": "hic !"
 },
 "ja": {
  "Jogar": "あそぶ",
  "Taverna": "酒場",
  "Ajustes": "設定",
  "Som: ligado": "サウンド：オン",
  "Som: desligado": "サウンド：オフ",
  "Idioma": "言語",
  "Toque para zarpar!": "タップして出航！",
  "Pausado": "一時停止",
  "Continuar": "つづける",
  "Menu": "メニュー",
  "Fim de jogo": "ゲームオーバー",
  "Pontos": "スコア",
  "Novo recorde!": "新記録！",
  "Jogar de novo": "もう一度",
  "Algo se aproxima...": "何かが近づいてくる…",
  "o mar está agitado": "海が荒れている",
  "Sereia Traiçoeira": "裏切りの人魚",
  "Capitão Fantasma": "幽霊船長",
  "Caranguejo Guardião": "守り神のカニ",
  "Tubarão Acorrentado": "鎖のサメ",
  "Kraken": "クラーケン",
  "Baleia Branca": "白鯨",
  "Tartaruga-Ilha": "島ガメ",
  "Cuidado com a poção!": "ポーションに注意！",
  "Cuidado com a maldição!": "呪いに注意！",
  "Pegue o tesouro antes que ele fuja!": "逃げる前に宝をうばえ！",
  "Cuidado com o bote!": "突進に注意！",
  "Não deixe as luzes se apagarem!": "明かりを消させるな！",
  "Acerte quando ela estiver à tona!": "浮かんだ時にねらえ！",
  "Cada coco tem 2 símbolos!": "ココナッツには記号が2つ！",
  "Sereia derrotada!": "人魚をたおした！",
  "Capitão derrotado!": "船長をたおした！",
  "Tesouro conquistado!": "宝をゲット！",
  "Tubarão derrotado!": "サメをたおした！",
  "Kraken derrotado!": "クラーケンをたおした！",
  "Baleia derrotada!": "白鯨をたおした！",
  "Tartaruga derrotada!": "島ガメをたおした！",
  "Ele fugiu!": "逃げられた！",
  "e levou o resto do tesouro": "残りの宝を持っていかれた",
  "Pra cima!": "押し戻された！",
  "Fugiu!": "逃げた！",
  "Ptui!": "ペッ！",
  "Escondeu!": "隠れた！",
  "Maldição!": "呪い！",
  "Plin!": "カキン！",
  "Mergulhou!": "潜った！",
  "Visão turva!": "視界がぼやける！",
  "Apagou!": "消えた！",
  "Luz!": "光！",
  "Tentáculo arrancado!": "触手をちぎった！",
  "Chuva de cocos!": "ココナッツの雨！",
  "Crack!": "パキッ！",
  "Câmera lenta!": "スローモーション！",
  "Ouro em dobro!": "金貨2倍！",
  "Raios em cadeia!": "連鎖いなずま！",
  "Fim do Modo Ouro": "ゴールドモード終了",
  "Conquistas": "実績",
  "Façanhas no Mar": "海での偉業",
  "Livro dos Chefes": "ボスの書",
  "Conquista desbloqueada!": "実績解除！",
  "Derrotada!": "撃破！",
  "Derrotado!": "撃破！",
  "Esta página ainda está em branco... Derrote este chefe para que a sua história seja escrita.": "このページはまだ白紙だ…ボスをたおして物語を書き記そう。",
  "Dizem que este capitão afundou com o próprio navio numa noite sem lua, amaldiçoado pelo tesouro que roubou. Mas o mar não quis a sua alma. Hoje ele navega pela névoa, comanda uma tripulação de mortos e embaralha os símbolos com a sua maldição. Se ouvir uma risada ao longe... reme depressa.": "月のない夜、盗んだ宝の呪いで船ごと沈んだ船長がいる。だが海は彼の魂を受け入れなかった。今も霧の中を航海し、死者の船員を率い、呪いで記号をかき乱す。遠くで笑い声が聞こえたら…急いで漕げ。",
  "Nas noites calmas, um canto doce atravessa a névoa perto dos recifes. Quem escuta esquece o leme, esquece o próprio nome e segue a luz da sua lanterna até as pedras. Poucos voltaram para contar. Enquanto canta, ela lança poções e chama as conchas do fundo do mar. Se ouvir essa melodia... tape os ouvidos. O sorriso é doce, mas os dentes são de tubarão.": "静かな夜、岩礁の近くの霧の中に甘い歌声が流れる。聞いた者は舵を忘れ、自分の名前さえ忘れ、彼女のランタンの光を追って岩にぶつかる。戻って語れた者はわずかだ。歌いながらポーションを投げ、海の底から貝を呼び寄せる。そのメロディーが聞こえたら…耳をふさげ。笑顔は甘いが、歯はサメのものだ。",
  "Numa caverna escondida sob as ondas, um caranguejo ganancioso guarda o maior tesouro dos sete mares. Cada moeda perdida por um navio afundado acaba grudada na sua carapaça. Ele não luta: corre, se esconde e se tranca como um cofre. Encontrá-lo é raro... e quem for rápido sai com os bolsos cheios de ouro.": "波の下に隠れた洞窟で、欲ばりなカニが七つの海で一番の宝を守っている。沈んだ船が落とした金貨は、みんなその甲羅にくっつく。カニは戦わない。走って、隠れて、金庫のように閉じこもる。出会えるのはまれだ…すばやい者だけが、ポケットいっぱいの金貨を手に入れる。",
  "Dizem que ele perdeu o olho na luta contra um navio inteiro, e que as correntes no seu corpo são da âncora que tentou prendê-lo. Não adiantou. Desde então, ele patrulha o cemitério de navios, onde os ossos de quem o enfrentou viraram peixes que nadam para ele. Quando a água fica vermelha... é hora de rezar.": "船まるごと一隻と戦って片目を失い、体の鎖は彼をつなごうとした錨のものだという。だが無駄だった。それ以来、彼は船の墓場を見回っている。彼に挑んだ者たちの骨は、彼のもとへ泳ぐ魚になった。水が赤く染まったら…祈る時だ。",
  "No ponto mais fundo do mar, onde a luz do sol nunca chegou, dorme o Kraken. Os marinheiros contam que ele odeia qualquer luz: apaga lanternas, faróis e até as estrelas refletidas na água. Dizem que é preciso arrancar cada um dos seus cinco tentáculos para vencê-lo... e que, enquanto houver um aceso, ainda há esperança.": "太陽の光が一度も届いたことのない海の一番深い場所で、クラーケンが眠っている。船乗りたちによると、彼はあらゆる光を憎む。ランタンも灯台も、水面に映る星さえも消してしまう。倒すには五本の触手をすべてちぎらなければならない…そして明かりが一つでも灯っている限り、まだ希望はある。",
  "Muitos piratas já enterraram tesouros numa ilhazinha com duas palmeiras... e nunca mais acharam o lugar. Não era culpa do mapa: a ilha era o casco de uma tartaruga tão velha que dormiu por cem anos boiando no mar. Quando ela acorda brava, sacode as palmeiras e joga cocos duros como balas de canhão. Dizem que o baú nas costas dela ainda está cheio.": "多くの海賊が、ヤシの木が二本ある小島に宝を埋めた…そして二度とその場所を見つけられなかった。地図のせいではない。島は、百年も海に浮かんで眠っていた年老いたカメの甲羅だったのだ。怒って目を覚ますと、ヤシの木を揺らし、砲弾のように硬いココナッツを投げてくる。背中の宝箱は、まだいっぱいだという。",
  "Nos mares gelados do norte, os baleeiros contam histórias de uma baleia branca como a neve, com o corpo cheio de cicatrizes e arpões quebrados de quem tentou caçá-la. Nenhum navio conseguiu. Ela some no fundo do mar e volta onde ninguém espera, e o seu esguicho derruba marinheiros do convés. Quando o mar ficar calmo demais... segure firme no leme.": "北の凍てつく海で、捕鯨船員たちは雪のように白いクジラの話をする。その体は傷跡と、狩ろうとした者たちの折れた銛だらけだ。どの船も仕留められなかった。深海に消え、誰も予想しない場所に現れ、その潮吹きは船乗りを甲板から吹き飛ばす。海が静かすぎる時は…舵をしっかり握れ。",
  "Bem-vindo, capitão!": "いらっしゃい、船長！",
  "Rum fresquinho, direto do barril!": "樽から出したての新鮮なラム酒だよ！",
  "Meu primo Kraken? Nem me fale dele...": "いとこのクラーケン？その話はやめてくれ…",
  "Oito braços e nenhum pra me ajudar a limpar!": "腕は8本あるのに掃除を手伝う腕はない！",
  "Pague com ouro, capitão. Fiado só amanhã!": "支払いは金貨で、船長。ツケは明日からだ！",
  "Esse navio na garrafa? Montei com um tentáculo só!": "そのボトルシップ？触手1本で作ったのさ！",
  "Navios": "船",
  "Capitães": "船長",
  "Runs": "ラム酒",
  "Navio Clássico": "いつもの船",
  "Capitão Clássico": "いつもの船長",
  "Em breve": "近日登場",
  "Adquirido": "入手済み",
  "Comprar": "買う",
  "Ouro insuficiente": "金貨が足りない",
  "Sem ouro, sem negócio, capitão!": "金貨がなけりゃ取引なしだ、船長！",
  "Ótima escolha, capitão!": "いい選択だ、船長！",
  "O velho navio de sempre. Range, balança, faz água nos dias de chuva... mas nunca afundou.": "いつもの古い船。きしむし、揺れるし、雨の日は水も入る…でも一度も沈んだことはない。",
  "Novos navios estão chegando ao porto. O polvo jura que vale a espera!": "新しい船が港にやって来る。待つ価値はあるとタコが保証するよ！",
  "O capitão de sempre: chapéu torto, sorriso maroto e um pavio mais curto que o do canhão.": "いつもの船長。曲がった帽子、いたずらな笑顔、そして大砲より短い導火線のような短気。",
  "Outros capitães andam perguntando pelo seu navio. Logo eles aparecem por aqui!": "ほかの船長たちが君の船のことを聞きに来ている。もうすぐここに現れるよ！",
  "Um gole e o coração bate mais forte: +1 coração na hora.": "ひと口で心臓が力強く打つ。すぐにハート+1。",
  "Rum de Vida": "命のラム酒",
  "Rum de Tempo": "時のラム酒",
  "Rum de Ouro": "黄金のラム酒",
  "Rum de Vigor": "活力のラム酒",
  "hic!": "ヒック！"
 }
};
// frases com número ou nome no meio: {1}, {2} = o que foi encontrado; {t1} = o 1º já traduzido
const TR_PADROES = [
 [
  "^Recorde: (\\d+)$",
  {
   "en": "Best: {1}",
   "es": "Récord: {1}",
   "it": "Record: {1}",
   "fr": "Record : {1}",
   "ja": "ベスト：{1}"
  }
 ],
 [
  "^\\+(\\d+) de ouro  •  \\+(\\d+) pontos$",
  {
   "en": "+{1} gold  •  +{2} points",
   "es": "+{1} de oro  •  +{2} puntos",
   "it": "+{1} d'oro  •  +{2} punti",
   "fr": "+{1} or  •  +{2} points",
   "ja": "金貨+{1}  •  +{2}点"
  }
 ],
 [
  "^(\\d+) pontos$",
  {
   "en": "{1} points",
   "es": "{1} puntos",
   "it": "{1} punti",
   "fr": "{1} points",
   "ja": "{1}点"
  }
 ],
 [
  "^(\\d+) / (\\d+) chefes$",
  {
   "en": "{1} / {2} bosses",
   "es": "{1} / {2} jefes",
   "it": "{1} / {2} boss",
   "fr": "{1} / {2} boss",
   "ja": "ボス {1} / {2}"
  }
 ],
 [
  "^(.+) derrotad[oa]$",
  {
   "en": "{t1} defeated",
   "es": "{t1}: derrotado",
   "it": "{t1}: sconfitto",
   "fr": "{t1} : vaincu",
   "ja": "{t1}をたおした"
  }
 ],
 [
  "^MODO OURO! x(\\d+)$",
  {
   "en": "GOLD MODE! x{1}",
   "es": "¡MODO ORO! x{1}",
   "it": "MODALITÀ ORO! x{1}",
   "fr": "MODE OR ! x{1}",
   "ja": "ゴールドモード！ x{1}"
  }
 ],
 [
  "^Você tem: (\\d+)$",
  {
   "en": "You have: {1}",
   "es": "Tienes: {1}",
   "it": "Ne hai: {1}",
   "fr": "Tu en as : {1}",
   "ja": "所持数：{1}"
  }
 ],
 [
  "^(.+) é seu!$",
  {
   "en": "{t1} is yours!",
   "es": "¡{t1} es tuyo!",
   "it": "{t1} è tuo!",
   "fr": "{t1} est à toi !",
   "ja": "{t1}を手に入れた！"
  }
 ],
 [
  "^\\+1 (Rum .+)$",
  {
   "en": "+1 {t1}",
   "es": "+1 {t1}",
   "it": "+1 {t1}",
   "fr": "+1 {t1}",
   "ja": "{t1} +1"
  }
 ],
 [
  "^Destilado com areia de ampulheta\\. O mar inteiro fica em câmera lenta por (\\d+) segundos\\.$",
  {
   "en": "Distilled with hourglass sand. The whole sea goes into slow motion for {1} seconds.",
   "es": "Destilado con arena de reloj de arena. Todo el mar va en cámara lenta durante {1} segundos.",
   "it": "Distillato con sabbia di clessidra. Tutto il mare va al rallentatore per {1} secondi.",
   "fr": "Distillé avec du sable de sablier. Toute la mer passe au ralenti pendant {1} secondes.",
   "ja": "砂時計の砂で蒸留したラム酒。{1}秒間、海全体がスローモーションになる。"
  }
 ],
 [
  "^Brilha no escuro e atrai moedas\\. Ouro em dobro por (\\d+) segundos \\(x4 junto com o Modo Ouro\\)\\.$",
  {
   "en": "Glows in the dark and attracts coins. Double gold for {1} seconds (x4 with Gold Mode).",
   "es": "Brilla en la oscuridad y atrae monedas. Oro doble durante {1} segundos (x4 con el Modo Oro).",
   "it": "Brilla al buio e attira le monete. Oro doppio per {1} secondi (x4 con la Modalità Oro).",
   "fr": "Brille dans le noir et attire les pièces. Or double pendant {1} secondes (x4 avec le Mode Or).",
   "ja": "暗闇で光り、金貨を引き寄せる。{1}秒間、金貨が2倍（ゴールドモード中は4倍）。"
  }
 ],
 [
  "^Engarrafado numa tempestade\\. Por (\\d+) s, cada inimigo estourado solta um raio que estoura o mais próximo\\.$",
  {
   "en": "Bottled in a storm. For {1} s, every enemy you pop shoots lightning that pops the nearest one.",
   "es": "Embotellado en una tormenta. Durante {1} s, cada enemigo que revientas suelta un rayo que revienta al más cercano.",
   "it": "Imbottigliato in una tempesta. Per {1} s, ogni nemico che fai scoppiare lancia un fulmine che fa scoppiare il più vicino.",
   "fr": "Mis en bouteille pendant une tempête. Pendant {1} s, chaque ennemi éclaté lance un éclair qui fait éclater le plus proche.",
   "ja": "嵐の中で瓶詰めしたラム酒。{1}秒間、敵をこわすたびにいなずまが飛び、一番近い敵もこわす。"
  }
 ]
].map(([re, t]) => [new RegExp(re), t]);

// ---------- tradução ----------
const trCache = new Map();
function tr(s) {
  if (idioma === 'pt' || typeof s !== 'string' || !/[A-Za-zÀ-ÿ]/.test(s)) return s;
  const c = trCache.get(s);
  if (c !== undefined) return c;
  const D = TRADUCOES[idioma] || {};
  let r = D[s];
  if (r === undefined) {
    r = s;
    for (const [re, t] of TR_PADROES) {
      const m = s.match(re);
      if (!m || !t[idioma]) continue;
      r = t[idioma].replace(/\{t?(\d)\}/g, (x, n) => x[1] === 't' ? (D[m[n]] !== undefined ? D[m[n]] : m[n]) : m[n]);
      break;
    }
  }
  if (trCache.size < 600) trCache.set(s, r);
  return r;
}
// o japonês não tem espaço entre as palavras: as quebras de linha são por letra
function trPalavras(texto) {
  if (idioma !== 'ja') return texto.split(' ');
  const out = [];
  for (const ch of texto) {                                  // pontuação não começa linha: gruda na letra de antes
    if (out.length && '。、！？）」』…ー・：'.includes(ch)) out[out.length - 1] += ch; else out.push(ch);
  }
  return out;
}
function trJunta() { return idioma === 'ja' ? '' : ' '; }

// todo texto desenhado no canvas passa pela tradução (assim não precisa mexer em cada tela)
(() => {
  const P = CanvasRenderingContext2D.prototype;
  const fill = P.fillText, stroke = P.strokeText, mede = P.measureText;
  P.fillText = function (t, ...a) { return fill.call(this, tr(t), ...a); };
  P.strokeText = function (t, ...a) { return stroke.call(this, tr(t), ...a); };
  P.measureText = function (t) { return mede.call(this, tr(t)); };
})();

// ---------- bandeirinhas (desenhadas no código) ----------
function desenhaBandeira(ctx, cod, x, y, w, h) {
  ctx.save();
  ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, h * 0.12) : ctx.rect(x, y, w, h); ctx.clip();
  const faixasV = (cores) => cores.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(x + w * i / cores.length, y, w / cores.length + 0.5, h); });
  if (cod === 'br') {
    ctx.fillStyle = '#1F9A48'; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#F7D21E'; ctx.beginPath(); ctx.moveTo(x + w * 0.5, y + h * 0.1); ctx.lineTo(x + w * 0.92, y + h * 0.5); ctx.lineTo(x + w * 0.5, y + h * 0.9); ctx.lineTo(x + w * 0.08, y + h * 0.5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#21409A'; ctx.beginPath(); ctx.arc(x + w * 0.5, y + h * 0.5, h * 0.24, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = Math.max(1, h * 0.05); ctx.beginPath(); ctx.arc(x + w * 0.5, y + h * 0.82, h * 0.42, -Math.PI * 0.68, -Math.PI * 0.32); ctx.stroke();
  } else if (cod === 'us') {
    for (let i = 0; i < 7; i++) { ctx.fillStyle = i % 2 ? '#FFFFFF' : '#B22234'; ctx.fillRect(x, y + h * i / 7, w, h / 7 + 0.5); }
    ctx.fillStyle = '#3C3B6E'; ctx.fillRect(x, y, w * 0.42, h * 4 / 7);
    ctx.fillStyle = '#FFFFFF';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { ctx.beginPath(); ctx.arc(x + w * 0.42 * (c + 0.5) / 4, y + h * 4 / 7 * (r + 0.5) / 3, Math.max(0.8, h * 0.035), 0, Math.PI * 2); ctx.fill(); }
  } else if (cod === 'es') {
    ctx.fillStyle = '#C60B1E'; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#FFC400'; ctx.fillRect(x, y + h * 0.25, w, h * 0.5);
  } else if (cod === 'it') faixasV(['#009246', '#FFFFFF', '#CE2B37']);
  else if (cod === 'fr') faixasV(['#0055A4', '#FFFFFF', '#EF4135']);
  else if (cod === 'jp') {
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#BC002D'; ctx.beginPath(); ctx.arc(x + w * 0.5, y + h * 0.5, h * 0.3, 0, Math.PI * 2); ctx.fill();
  }
  // brilho e sombra de pano
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, 'rgba(255,255,255,0.25)'); g.addColorStop(0.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,0.18)');
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  ctx.restore();
  ctx.save();
  ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, h * 0.12) : ctx.rect(x, y, w, h); ctx.stroke();
  ctx.restore();
}
