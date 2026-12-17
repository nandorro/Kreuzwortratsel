// Textos de las secciones nuevas: Heiligabend, Silvester/Neujahr y las 4 velas de Adviento.
// Cada tema: texto (alemán), es (traducción párrafo a párrafo), verbos, gram (notas de gramática) y vocab (Wortschatz).
window.TEMAS = {
  heiligabend: {
    titulo: "Heiligabend", sub: "Nochebuena y Navidad en Alemania", dibujo: "cena", color: "verde",
    texto: [
      "Heiligabend ist der 24. Dezember. In Deutschland ist das der wichtigste Tag der Weihnachtszeit. Die Familie feiert zu Hause, und die Kinder warten schon den ganzen Tag auf die Geschenke.",
      "Am Nachmittag schmückt man oft noch den Weihnachtsbaum mit Kugeln, Lichtern und Sternen. Viele Familien gehen später in die Kirche. Dort gibt es am Abend die Christmette, und man singt „Stille Nacht“.",
      "Das Essen ist am 24. Dezember oft einfach: Viele Familien essen Kartoffelsalat mit Würstchen. In manchen Regionen gibt es auch Karpfen oder Raclette.",
      "Dann kommt die Bescherung: Ein Glöckchen klingelt, die Tür zum Wohnzimmer geht auf, und die Geschenke liegen unter dem Baum. In vielen Regionen bringt das Christkind die Geschenke, in anderen der Weihnachtsmann.",
      "Das große Festessen kommt am 25. oder 26. Dezember, am ersten und zweiten Weihnachtsfeiertag. Dann steht oft eine Weihnachtsgans auf dem Tisch, mit Rotkohl und Klößen. Dazu gibt es Soße, und zum Nachtisch isst man Plätzchen oder Lebkuchen.",
      "Der 25. und der 26. Dezember sind Feiertage. Man besucht die Familie, isst zusammen und ruht sich aus. Frohe Weihnachten!"
    ],
    es: [
      "Heiligabend (Nochebuena) es el 24 de diciembre. En Alemania es el día más importante de la época navideña. La familia celebra en casa y los niños esperan los regalos todo el día.",
      "Por la tarde se suele adornar todavía el árbol de Navidad con bolas, luces y estrellas. Muchas familias van después a la iglesia. Allí, por la noche, hay la Misa del Gallo (Christmette) y se canta «Noche de paz».",
      "La comida del 24 de diciembre suele ser sencilla: muchas familias comen ensalada de patata con salchichas. En algunas regiones también hay carpa o raclette.",
      "Luego llega la entrega de regalos (Bescherung): suena una campanilla, se abre la puerta del salón y los regalos están bajo el árbol. En muchas regiones los trae el Niño Jesús (Christkind); en otras, Papá Noel.",
      "El gran banquete llega el 25 o el 26 de diciembre, el primer y el segundo día festivo de Navidad. Entonces suele haber un ganso de Navidad en la mesa, con lombarda y albóndigas de patata. Con ello se sirve salsa y de postre se comen galletas o Lebkuchen (pan de especias).",
      "El 25 y el 26 de diciembre son festivos. Se visita a la familia, se come juntos y se descansa. ¡Feliz Navidad!"
    ],
    verbos: [
      ["ist", "sein", "presente", "ser / estar"], ["feiert", "feiern", "presente", "celebrar"], ["warten … auf", "warten auf", "presente", "esperar (algo)"],
      ["schmückt", "schmücken", "presente", "adornar"], ["gehen", "gehen", "presente", "ir"], ["gibt (es gibt)", "geben", "presente", "dar → «hay»"],
      ["singt", "singen", "presente", "cantar"], ["essen / isst", "essen", "presente (e → i)", "comer"], ["kommt", "kommen", "presente", "venir / llegar"],
      ["klingelt", "klingeln", "presente", "sonar (campanilla)"], ["geht … auf", "aufgehen", "presente, separable", "abrirse"], ["liegen", "liegen", "presente", "estar tumbado / colocado"],
      ["bringt", "bringen", "presente", "traer"], ["steht", "stehen", "presente", "estar de pie / puesto"], ["besucht", "besuchen", "presente", "visitar"], ["ruht … aus", "sich ausruhen", "presente, separable y reflexivo", "descansar"]
    ],
    gram: [
      "<b>Posición 2 del verbo:</b> el verbo conjugado siempre va en segunda posición. Si empiezas con un complemento de tiempo, el sujeto pasa detrás: «<i>Am Nachmittag schmückt <b>man</b> …</i>», «<i>Dann kommt die Bescherung</i>».",
      "<b>man</b> = «se / uno» (sujeto impersonal) con el verbo en 3.ª persona del singular: «<i>man singt</i>», «<i>man besucht die Familie</i>».",
      "<b>Verbos separables:</b> el prefijo va al final de la frase: «<i>die Tür geht <b>auf</b></i>» (aufgehen), «<i>man ruht sich <b>aus</b></i>» (sich ausruhen).",
      "<b>es gibt + acusativo</b> = «hay»: «<i>es gibt Karpfen</i>», «<i>es gibt die Christmette</i>».",
      "<b>mit + dativo:</b> «<i>mit Würstchen</i>», «<i>mit Rotkohl und Klößen</i>» (dativo plural: -n, Klöße → Klößen). Con fechas: «<b>am</b> 24. Dezember» (an + dem).",
      "<b>Números ordinales</b> con punto: «der 24. Dezember» = <i>der vierundzwanzigste</i>. Palabras compuestas: Weihnachts·gans, Fest·essen, Wohn·zimmer (el último elemento da el género).",
      "<b>Conectores:</b> «<i>und</i>» y «<i>oder</i>» no cambian el orden: «<i>Die Familie feiert zu Hause, und die Kinder warten …</i>» (dos frases principales)."
    ],
    vocab: [
      ["Heiligabend", "Nochebuena (24 dic.)"], ["die Bescherung", "la entrega de regalos"], ["das Christkind", "el Niño Jesús (trae los regalos)"], ["der Weihnachtsmann", "Papá Noel"],
      ["die Christmette", "la Misa del Gallo"], ["die Weihnachtsgans", "el ganso de Navidad"], ["der Rotkohl", "la lombarda"], ["der Kloß (Pl. Klöße)", "la albóndiga de patata"],
      ["der Kartoffelsalat", "la ensalada de patata"], ["das Würstchen", "la salchicha"], ["der Karpfen", "la carpa"], ["das Plätzchen", "la galleta navideña"],
      ["der Lebkuchen", "pan de especias"], ["das Glöckchen", "la campanilla"], ["der Feiertag", "el día festivo"], ["schmücken", "adornar"], ["das Festessen", "el banquete"], ["die Soße", "la salsa"]
    ]
  },

  silvester: {
    titulo: "Silvester & Neujahr", sub: "Nochevieja y Año Nuevo", dibujo: "blei", color: "rojo",
    texto: [
      "Silvester ist der 31. Dezember, der letzte Tag des Jahres. Die Menschen feiern mit Familie und Freunden und warten auf Mitternacht.",
      "Das Essen ist oft gemütlich: Viele machen Raclette oder Fondue, denn dann sitzen alle zusammen am Tisch. Manche essen Karpfen und legen eine Fischschuppe in den Geldbeutel. Das soll im neuen Jahr Geld bringen. Auch Linsensuppe ist beliebt, denn Linsen sehen aus wie kleine Münzen. Dazu gibt es Berliner (oder Krapfen) und Sekt. Manchmal ist in einem Berliner Senf statt Marmelade – das ist ein Scherz!",
      "Ein alter Brauch ist das Bleigießen. Man schmilzt ein Stück Blei in einem Löffel über einer Kerze. Dann gießt man es schnell in kaltes Wasser. Das Blei wird fest und bekommt eine Form. Aus der Form liest man die Zukunft.",
      "Ein Herz bedeutet Liebe, ein Ring bedeutet Hochzeit, und ein Anker bedeutet Halt und Hilfe. Eine Kugel zeigt: Das Glück rollt. Auch der Schatten an der Wand ist wichtig. Jeder deutet die Figuren ein bisschen anders, und alle lachen viel dabei.",
      "Seit 2018 ist das Gießen mit Blei in der EU verboten, weil Blei giftig ist. Deshalb benutzen die meisten Leute heute Zinn oder Wachs. Der Spaß bleibt gleich.",
      "Um Mitternacht stößt man mit Sekt an und sagt: „Prosit Neujahr!“ Viele wünschen sich „einen guten Rutsch“. Das hat nichts mit „rutschen“ zu tun, sondern kommt wahrscheinlich vom jiddischen Wort „Rosch“ – das heißt „Anfang“. Draußen gibt es ein großes Feuerwerk, und die Kinder haben Wunderkerzen.",
      "Im Fernsehen läuft fast jedes Jahr der Sketch „Dinner for One“. Er ist auf Englisch, aber fast alle Deutschen kennen den Satz „The same procedure as every year!“. Am 1. Januar ist Neujahr, ein Feiertag. Viele machen gute Vorsätze, zum Beispiel: mehr Sport und weniger Schokolade."
    ],
    es: [
      "Silvester (Nochevieja) es el 31 de diciembre, el último día del año. La gente celebra con la familia y los amigos y espera la medianoche.",
      "La comida suele ser acogedora: muchos hacen raclette o fondue, porque así todos se sientan juntos a la mesa. Algunos comen carpa y guardan una escama de pez en el monedero; eso debe traer dinero en el año nuevo. También es popular la sopa de lentejas, porque las lentejas parecen monedas pequeñas. Se sirven además Berliner (o Krapfen: buñuelos rellenos) y cava (Sekt). A veces un Berliner lleva mostaza en vez de mermelada: ¡es una broma!",
      "Una costumbre antigua es el Bleigießen (fundir plomo). Se derrite un trozo de plomo en una cuchara sobre una vela. Luego se vierte rápido en agua fría. El plomo se endurece y toma una forma. De esa forma se lee el futuro.",
      "Un corazón significa amor, un anillo significa boda y un ancla significa apoyo y ayuda. Una bola indica: la suerte rueda. También es importante la sombra en la pared. Cada uno interpreta las figuras un poco distinto, y todos se ríen mucho.",
      "Desde 2018 está prohibido en la UE fundir plomo para esto, porque el plomo es tóxico. Por eso hoy casi todos usan estaño o cera. La diversión es la misma.",
      "A medianoche se brinda con cava y se dice: «¡Prosit Neujahr!» (¡Salud, Año Nuevo!). Muchos se desean «einen guten Rutsch» (un buen comienzo de año). Eso no tiene que ver con «resbalar» (rutschen), sino que probablemente viene de la palabra yidis «rosch», que significa «comienzo». Fuera hay una gran exhibición de fuegos artificiales y los niños tienen bengalas.",
      "En la televisión se emite casi cada año el sketch «Dinner for One». Está en inglés, pero casi todos los alemanes conocen la frase «The same procedure as every year!» (¡el mismo procedimiento que cada año!). El 1 de enero es Neujahr (Año Nuevo), un festivo. Muchos hacen buenos propósitos, por ejemplo: más deporte y menos chocolate."
    ],
    verbos: [
      ["ist", "sein", "presente", "ser / estar"], ["feiern", "feiern", "presente", "celebrar"], ["warten auf", "warten auf", "presente", "esperar (algo)"],
      ["machen", "machen", "presente", "hacer"], ["sitzen", "sitzen", "presente", "estar sentado"], ["legen", "legen", "presente", "poner (tumbado)"],
      ["soll … bringen", "sollen + bringen", "modal + infinitivo", "debe traer"], ["sehen aus", "aussehen", "presente, separable", "parecer / tener aspecto"], ["schmilzt", "schmelzen", "presente (e → i)", "derretir(se)"],
      ["gießt", "gießen", "presente", "verter, fundir"], ["wird … fest", "fest werden", "presente", "ponerse sólido"], ["bekommt", "bekommen", "presente", "recibir / adquirir"],
      ["liest", "lesen", "presente (e → ie)", "leer"], ["bedeutet", "bedeuten", "presente", "significar"], ["deutet", "deuten", "presente", "interpretar"],
      ["stößt … an", "anstoßen", "presente (o → ö), separable", "brindar"], ["wünschen sich", "sich wünschen", "presente, reflexivo", "desearse"], ["läuft", "laufen", "presente (au → äu)", "correr → «emitirse» (TV)"],
      ["kennen", "kennen", "presente", "conocer"], ["machen Vorsätze", "Vorsätze machen", "presente", "hacer propósitos"]
    ],
    gram: [
      "<b>Verbos con cambio vocálico</b> (3.ª sing.): <i>essen → isst</i>, <i>schmelzen → schmilzt</i>, <i>lesen → liest</i>, <i>stoßen → stößt</i>, <i>laufen → läuft</i>.",
      "<b>Frases con «denn»</b> (= porque): no cambia el orden, el verbo sigue en posición 2: «<i>…, denn dann sitzen alle zusammen</i>». Con <b>weil</b> el verbo va al final: «<i>weil Blei giftig <b>ist</b></i>».",
      "<b>Verbos modales:</b> «<i>Das <b>soll</b> Geld <b>bringen</b></i>» — el modal en posición 2 y el infinitivo al final.",
      "<b>Verbos separables:</b> «<i>Man <b>stößt</b> mit Sekt <b>an</b></i>», «<i>Linsen <b>sehen</b> aus wie …</i>». <b>sich wünschen</b> es reflexivo (dativo): «<i>Viele wünschen <b>sich</b> …</i>».",
      "<b>Comparación:</b> «<i>aussehen <b>wie</b> + nominativo</i>» (parecerse a); «<i>mehr Sport und weniger Schokolade</i>» (más / menos). <b>statt</b> = en vez de: «<i>Senf statt Marmelade</i>».",
      "<b>Dativo y preposiciones:</b> «<i>mit Familie und Freunden</i>», «<i>in einem Löffel</i>», «<i>über einer Kerze</i>», «<i>an der Wand</i>». Con movimiento hacia un lugar (acusativo): «<i>in kaltes Wasser</i>», «<i>in den Geldbeutel</i>».",
      "<b>Artículo indefinido:</b> «<i>ein Herz, ein Ring, ein Anker</i>» (nominativo). Acusativo masculino: «<i>einen guten Rutsch</i>». Fechas: «<i>Am 1. Januar</i>»."
    ],
    vocab: [
      ["Silvester", "Nochevieja"], ["Neujahr", "Año Nuevo"], ["die Mitternacht", "la medianoche"], ["das Feuerwerk", "los fuegos artificiales"], ["die Rakete", "el cohete"],
      ["der Böller", "el petardo"], ["die Wunderkerze", "la bengala"], ["der Sekt", "el cava / vino espumoso"], ["anstoßen", "brindar"], ["Prosit Neujahr!", "¡Feliz Año Nuevo! / ¡Salud!"],
      ["Guten Rutsch!", "¡Buen comienzo de año!"], ["das Bleigießen", "fundir plomo (adivinación)"], ["das Blei / das Zinn / das Wachs", "el plomo / el estaño / la cera"], ["der Löffel", "la cuchara"],
      ["die Kerze", "la vela"], ["schmelzen / gießen", "derretir / verter"], ["der Schatten", "la sombra"], ["deuten / die Deutung", "interpretar / la interpretación"],
      ["der Glücksbringer", "el amuleto de la suerte"], ["das Glücksschwein", "el cerdito de la suerte"], ["das Kleeblatt", "el trébol"], ["der Marienkäfer", "la mariquita"], ["der Schornsteinfeger", "el deshollinador"],
      ["der Karpfen", "la carpa"], ["die Fischschuppe", "la escama de pez"], ["die Linsensuppe", "la sopa de lentejas"], ["der Berliner / der Krapfen", "buñuelo relleno de mermelada"],
      ["das Raclette / das Fondue", "raclette / fondue"], ["der Vorsatz (gute Vorsätze)", "el propósito (buenos propósitos)"], ["Dinner for One", "sketch televisivo de Nochevieja"]
    ],
    // Tabla de figuras del Bleigießen: figura → significado (interpretaciones habituales; varían según la fuente)
    figuras: [["Herz", "Liebe"], ["Ring", "Hochzeit / Verlobung"], ["Anker", "Halt, Hilfe"], ["Kugel", "Das Glück rollt"], ["Baum", "Wachstum, Erfolg"], ["Schiff", "Reise"]]
  },

  kerze1: {
    titulo: "Der Adventskranz", sub: "La corona de Adviento y sus 4 velas", dibujo: "kranz", color: "verde", vela: 1,
    texto: [
      "Der Advent beginnt vier Sonntage vor Weihnachten. In dieser Zeit stellt man einen Adventskranz auf den Tisch. Er besteht aus Tannenzweigen und hat vier Kerzen.",
      "Am ersten Advent zündet man die erste Kerze an. Am zweiten Advent brennen zwei Kerzen, am dritten drei und am vierten Advent alle vier. So wird es jede Woche heller, und Weihnachten kommt näher.",
      "Den Adventskranz gibt es seit 1839. Der Pastor Johann Hinrich Wichern hat ihn in Hamburg erfunden. Er wollte den Kindern im „Rauhen Haus“ die Wartezeit auf Weihnachten zeigen. Zuerst hatte der Kranz viele Kerzen: vier große weiße für die Sonntage und kleine rote für die Werktage. Später blieben nur vier Kerzen übrig, und man hat Tannenzweige dazugetan.",
      "Viele Familien singen dazu Lieder, trinken Tee oder Kakao und essen Plätzchen. Die Kerzen sind oft rot, manchmal auch weiß oder golden. Man soll sie nie allein brennen lassen.",
      "Auch in der Kirche, im Büro und in der Schule steht oft ein Adventskranz. Das Licht erinnert an die Hoffnung und an die Ruhe vor dem Fest."
    ],
    es: [
      "El Adviento empieza cuatro domingos antes de Navidad. En esta época se pone una corona de Adviento sobre la mesa. Está hecha de ramas de abeto y tiene cuatro velas.",
      "El primer domingo de Adviento se enciende la primera vela. El segundo arden dos velas, el tercero tres y el cuarto las cuatro. Así cada semana hay más luz y Navidad se acerca.",
      "La corona de Adviento existe desde 1839. El pastor Johann Hinrich Wichern la inventó en Hamburgo. Quería mostrar a los niños del «Rauhes Haus» el tiempo de espera hasta Navidad. Al principio la corona tenía muchas velas: cuatro grandes blancas para los domingos y pequeñas rojas para los días laborables. Más tarde sólo quedaron cuatro velas y se añadieron ramas de abeto.",
      "Muchas familias cantan canciones, toman té o cacao y comen galletas. Las velas suelen ser rojas, a veces blancas o doradas. No se debe dejar nunca una vela encendida sin vigilar.",
      "También en la iglesia, en la oficina y en la escuela suele haber una corona de Adviento. La luz recuerda la esperanza y la calma antes de la fiesta."
    ],
    verbos: [
      ["beginnt", "beginnen", "presente", "empezar"], ["stellt … auf", "aufstellen", "presente, separable", "colocar"], ["besteht aus", "bestehen aus", "presente", "consistir en"], ["hat", "haben", "presente", "tener"],
      ["zündet … an", "anzünden", "presente, separable", "encender"], ["brennen", "brennen", "presente", "arder"], ["wird (heller)", "werden", "presente", "volverse / ponerse"], ["kommt (näher)", "kommen", "presente", "venir"],
      ["hat … erfunden", "erfinden", "Perfekt", "inventar"], ["wollte … zeigen", "wollen + zeigen", "Präteritum modal", "quería mostrar"], ["singen / trinken / essen", "singen / trinken / essen", "presente", "cantar / beber / comer"],
      ["soll … lassen", "sollen + lassen", "modal", "se debe dejar"], ["erinnert an", "erinnern an", "presente", "recordar (algo)"]
    ],
    gram: [
      "<b>Números ordinales:</b> «<i>am ersten / zweiten / dritten / vierten Advent</i>» — dativo con <i>am</i> (an + dem) y terminación -en.",
      "<b>Perfekt:</b> «<i>Wichern <b>hat</b> ihn … <b>erfunden</b></i>» = <i>haben</i> en posición 2 + Partizip II al final. Pasado de querer: «<i>er <b>wollte</b> … zeigen</i>» (Präteritum del modal).",
      "<b>Separables:</b> «<i>man stellt einen Kranz <b>auf</b></i>», «<i>man zündet die Kerze <b>an</b></i>».",
      "<b>Numerales y adjetivos:</b> «<i>vier große weiße Kerzen</i>» (acusativo plural, sin artículo: terminación -e); «<i>kleine rote</i>».",
      "<b>seit + dativo</b> (desde): «<i>Es gibt ihn <b>seit 1839</b></i>». <b>vor</b> + dativo: «<i>vier Sonntage <b>vor</b> Weihnachten</i>».",
      "<b>Comparativo:</b> «<i>es wird heller</i>», «<i>näher</i>» (hell → heller = más luminoso; nah → näher = más cerca).",
      "<b>man soll … nie …</b> = «no se debe nunca …»: <i>nie</i> es negación temporal y va detrás del modal."
    ],
    vocab: [
      ["der Advent", "el Adviento"], ["der Adventskranz", "la corona de Adviento"], ["die Kerze", "la vela"], ["der Tannenzweig", "la rama de abeto"], ["anzünden", "encender"],
      ["brennen", "arder"], ["der Sonntag", "el domingo"], ["die Wartezeit", "el tiempo de espera"], ["das Plätzchen", "la galleta"], ["die Hoffnung", "la esperanza"], ["die Ruhe", "la calma"]
    ]
  },

  kerze2: {
    titulo: "Nikolaus und Krampus", sub: "San Nicolás (6 de diciembre), los zapatos y el Krampus", dibujo: "nikolaus", color: "rojo", vela: 2,
    texto: [
      "Am 6. Dezember ist Nikolaustag. Der Heilige Nikolaus war vor vielen Jahren Bischof in Myra, in der heutigen Türkei. Er hat armen Menschen geholfen, und er war sehr großzügig.",
      "In der Nacht vom 5. auf den 6. Dezember putzen die Kinder ihre Stiefel oder Schuhe und stellen sie vor die Tür.",
      "Am Morgen sind die Stiefel gefüllt: mit Nüssen, Mandarinen, Äpfeln, Schokolade, Lebkuchen und kleinen Geschenken. Die Kinder freuen sich sehr.",
      "Manchmal kommt der Nikolaus auch selbst. Er trägt einen roten Mantel, eine hohe Mütze, einen langen weißen Bart und einen goldenen Stab. In seinem großen Buch steht, ob die Kinder brav waren. Wer brav war, bekommt Süßigkeiten.",
      "In Österreich, in Bayern und in anderen Alpenregionen gibt es auch den Krampus. Er ist der Begleiter vom Nikolaus. Er sieht wild aus: Er hat Hörner, ein Fell, eine Kette und eine Rute. Der Krampus erschreckt die Kinder, die nicht brav waren. Dann gibt es den Krampuslauf, und viele Krampusse laufen durch die Straßen.",
      "In Norddeutschland heißt der Begleiter oft Knecht Ruprecht. Er ist weniger gruselig. Heute ist der Nikolaustag ein Fest für Kinder und ein Zeichen: Teilen macht Freude."
    ],
    es: [
      "El 6 de diciembre es el Día de San Nicolás. San Nicolás fue hace muchos años obispo en Myra, en la actual Turquía. Ayudó a gente pobre y era muy generoso.",
      "En la noche del 5 al 6 de diciembre los niños limpian sus botas o zapatos y los ponen delante de la puerta.",
      "Por la mañana las botas están llenas: de nueces, mandarinas, manzanas, chocolate, Lebkuchen (pan de especias) y pequeños regalos. Los niños se alegran mucho.",
      "A veces San Nicolás viene también en persona. Lleva un abrigo rojo, un gorro alto, una larga barba blanca y un báculo dorado. En su gran libro está escrito si los niños se han portado bien. Quien se portó bien recibe dulces.",
      "En Austria, en Baviera y en otras regiones alpinas existe también el Krampus. Es el acompañante de San Nicolás. Tiene aspecto salvaje: tiene cuernos, piel peluda, una cadena y una vara. El Krampus asusta a los niños que no se portaron bien. Entonces hay el Krampuslauf (desfile del Krampus) y muchos Krampus corren por las calles.",
      "En el norte de Alemania el acompañante se llama a menudo Knecht Ruprecht. Es menos terrorífico. Hoy el Día de San Nicolás es una fiesta para niños y un símbolo: compartir da alegría."
    ],
    verbos: [
      ["war", "sein", "Präteritum", "era / fue"], ["hat … geholfen", "helfen", "Perfekt", "ayudó (+ dativo)"], ["putzen", "putzen", "presente", "limpiar"], ["stellen", "stellen", "presente", "poner (de pie)"],
      ["sind gefüllt", "füllen", "estado (Zustandspassiv)", "están llenos"], ["freuen sich", "sich freuen", "presente, reflexivo", "alegrarse"], ["kommt", "kommen", "presente", "venir"], ["trägt", "tragen", "presente (a → ä)", "llevar (puesto)"],
      ["steht", "stehen", "presente", "estar escrito / de pie"], ["bekommt", "bekommen", "presente", "recibir"], ["sieht … aus", "aussehen", "presente, separable", "tener aspecto"], ["erschreckt", "erschrecken", "presente", "asustar"],
      ["laufen", "laufen", "presente", "correr"], ["heißt", "heißen", "presente", "llamarse"], ["macht", "machen", "presente", "hacer / dar"]
    ],
    gram: [
      "<b>Präteritum de sein:</b> «<i>war</i>» (era/fue) para hablar de personas históricas; <b>Perfekt</b> para acciones pasadas: «<i>Er <b>hat</b> armen Menschen <b>geholfen</b></i>». <i>helfen</i> lleva <b>dativo</b>: «<i>armen Menschen</i>».",
      "<b>Fechas:</b> «<i>am 6. Dezember</i>», «<i>in der Nacht <b>vom</b> 5. <b>auf den</b> 6. Dezember</i>» (de la noche del 5 al 6).",
      "<b>Posición 2:</b> «<i>Am Morgen <b>sind</b> die Stiefel gefüllt</i>». Preposiciones con acusativo (movimiento): «<i>vor die Tür</i>» (hacia); con dativo (lugar): «<i>vor der Tür</i>» (estar delante).",
      "<b>mit + dativo:</b> «<i>mit Nüssen, Mandarinen, Äpfeln</i>» (plural con -n). <b>Compuestos:</b> Nikolaus·tag, Krampus·lauf, Alpen·regionen.",
      "<b>Subordinada con ob / wer:</b> «<i>…, <b>ob</b> die Kinder brav <b>waren</b></i>» (el verbo va al final); «<i><b>Wer</b> brav war, bekommt …</i>» (quien…).",
      "<b>Relativo:</b> «<i>die Kinder, <b>die</b> nicht brav waren</i>» — pronombre relativo + verbo al final. <b>Verbo separable:</b> «<i>er sieht wild <b>aus</b></i>».",
      "<b>Adjetivos con terminaciones:</b> «<i>einen roten Mantel, eine hohe Mütze, einen langen weißen Bart, einen goldenen Stab</i>» (acusativo)."
    ],
    vocab: [
      ["der Nikolaus", "San Nicolás"], ["der Nikolaustag", "el Día de San Nicolás (6 dic.)"], ["der Stiefel", "la bota"], ["der Schuh", "el zapato"], ["die Nuss (Pl. Nüsse)", "la nuez"],
      ["die Mandarine", "la mandarina"], ["die Schokolade", "el chocolate"], ["der Lebkuchen", "pan de especias"], ["der Krampus", "demonio acompañante del Nikolaus"], ["die Rute", "la vara"],
      ["der Knecht Ruprecht", "acompañante (norte de Alemania)"], ["brav", "bueno, obediente"], ["die Süßigkeiten", "los dulces"], ["gruselig", "escalofriante"], ["teilen", "compartir"]
    ]
  },

  kerze3: {
    titulo: "Das Christkind und die Geschenke", sub: "El Niño Jesús y la tradición de los regalos", dibujo: "krippe", color: "verde", vela: 3,
    texto: [
      "An Weihnachten feiern die Christen die Geburt von Jesus. Nach der Bibel wurde Jesus in Bethlehem geboren. Seine Eltern, Maria und Josef, haben keinen Platz in einem Haus gefunden. Das Kind hat in einer Krippe im Stall gelegen.",
      "Hirten und die Heiligen Drei Könige haben das Kind besucht. Die Könige haben Gold, Weihrauch und Myrrhe als Geschenke gebracht. Das ist ein Grund, warum wir uns heute auch etwas zu Weihnachten schenken.",
      "In Deutschland bringt in vielen Familien das Christkind die Geschenke. Man sieht es nie, aber ein Glöckchen klingelt. Dann gehen die Kinder ins Wohnzimmer. Dort stehen der Baum und die Geschenke. In Norddeutschland bringt oft der Weihnachtsmann die Geschenke.",
      "Die Tradition mit den Geschenken an Heiligabend ist alt. Man sagt, dass Martin Luther im 16. Jahrhundert das Christkind bekannt gemacht hat. Früher hat der Heilige Nikolaus die Geschenke gebracht.",
      "Zuerst singt die Familie ein Lied, zum Beispiel „Stille Nacht, heilige Nacht“. Dann packen alle die Geschenke aus. Es gibt Spielzeug, Bücher, Kleidung und Süßigkeiten. Wichtig ist: Man schenkt sich Zeit und Liebe."
    ],
    es: [
      "En Navidad los cristianos celebran el nacimiento de Jesús. Según la Biblia, Jesús nació en Belén. Sus padres, María y José, no encontraron sitio en una casa. El niño estuvo acostado en un pesebre, en un establo.",
      "Pastores y los Reyes Magos visitaron al niño. Los reyes trajeron oro, incienso y mirra como regalos. Ésa es una razón por la que hoy también nos hacemos regalos en Navidad.",
      "En Alemania, en muchas familias es el Christkind (Niño Jesús) quien trae los regalos. Nunca se le ve, pero suena una campanilla. Entonces los niños van al salón. Allí están el árbol y los regalos. En el norte de Alemania suele traer los regalos Papá Noel.",
      "La tradición de los regalos en Nochebuena es antigua. Se dice que Martín Lutero dio a conocer el Christkind en el siglo XVI. Antes los regalos los traía San Nicolás.",
      "Primero la familia canta una canción, por ejemplo «Noche de paz». Después todos desenvuelven los regalos. Hay juguetes, libros, ropa y dulces. Lo importante es: nos regalamos tiempo y amor."
    ],
    verbos: [
      ["feiern", "feiern", "presente", "celebrar"], ["wurde … geboren", "geboren werden", "Präteritum pasivo", "nació"], ["haben … gefunden", "finden", "Perfekt", "encontraron"], ["hat … gelegen", "liegen", "Perfekt", "estuvo acostado"],
      ["haben … besucht", "besuchen", "Perfekt", "visitaron"], ["haben … gebracht", "bringen", "Perfekt", "trajeron"], ["schenken", "schenken", "presente", "regalar"], ["bringt", "bringen", "presente", "traer"],
      ["sieht", "sehen", "presente (e → ie)", "ver"], ["klingelt", "klingeln", "presente", "sonar"], ["gehen", "gehen", "presente", "ir"], ["sagt", "sagen", "presente", "decir"],
      ["hat … bekannt gemacht", "bekannt machen", "Perfekt", "dio a conocer"], ["packen … aus", "auspacken", "presente, separable", "desenvolver"], ["singt", "singen", "presente", "cantar"]
    ],
    gram: [
      "<b>Perfekt</b> (pasado conversacional): <i>haben</i> + Partizip II al final: «<i>haben … gefunden / besucht / gebracht</i>». Participios regulares con ge-…-t (besuchen → <i>besucht</i>, sin ge- por el prefijo be-) e irregulares (finden → <i>gefunden</i>, bringen → <i>gebracht</i>).",
      "<b>Pasivo en pasado:</b> «<i>Jesus <b>wurde</b> in Bethlehem <b>geboren</b></i>» = werden (Präteritum) + Partizip II. Se usa en textos históricos o bíblicos.",
      "<b>dass-Satz:</b> «<i>Man sagt, <b>dass</b> Martin Luther … bekannt gemacht <b>hat</b></i>» — con <i>dass</i> el verbo conjugado va al final.",
      "<b>keinen + acusativo:</b> «<i>keinen Platz</i>» (negación de un nombre masculino). <b>Dativo:</b> «<i>in einem Haus</i>», «<i>in einer Krippe</i>», «<i>im Stall</i>» (in dem).",
      "<b>Preposiciones:</b> «<i>nach der Bibel</i>» (según), «<i>als Geschenke</i>» (como regalo). <b>sich + dativo:</b> «<i>wir schenken <b>uns</b> etwas</i>» (nos regalamos algo).",
      "<b>Relativo con warum:</b> «<i>ein Grund, <b>warum</b> wir …</i>»; orden con adverbio: «<i>Dann gehen die Kinder …</i>» (verbo en posición 2, sujeto después).",
      "<b>Separable en Perfekt:</b> auspacken → presente «<i>packen … <b>aus</b></i>», Perfekt «<i>haben … <b>ausgepackt</b></i>» (-ge- entre prefijo y raíz)."
    ],
    vocab: [
      ["die Geburt", "el nacimiento"], ["die Krippe", "el pesebre"], ["der Stall", "el establo"], ["der Hirte", "el pastor"], ["die Heiligen Drei Könige", "los Reyes Magos"],
      ["das Gold / der Weihrauch / die Myrrhe", "oro / incienso / mirra"], ["das Christkind", "el Niño Jesús"], ["das Geschenk", "el regalo"], ["das Glöckchen", "la campanilla"],
      ["das Spielzeug", "el juguete"], ["die Kleidung", "la ropa"], ["auspacken", "desenvolver, abrir"], ["die Tradition", "la tradición"]
    ]
  },

  kerze4: {
    titulo: "Weihnachtsmärkte und süße Adventszeit", sub: "Los mercados de Navidad, las mejores ciudades y los dulces", dibujo: "markt", color: "rojo", vela: 4,
    texto: [
      "Im Advent gibt es in fast jeder deutschen Stadt einen Weihnachtsmarkt. Kleine Holzhütten stehen auf dem Marktplatz. Überall hängen Lichter, und es riecht nach Zimt, Mandeln und Glühwein.",
      "Der älteste Weihnachtsmarkt ist wahrscheinlich der Dresdner Striezelmarkt. Es gibt ihn seit 1434. Sehr berühmt ist auch der Christkindlesmarkt in Nürnberg. Dort eröffnet das „Nürnberger Christkind“ den Markt mit einem Prolog. Schön sind auch die Märkte in Köln, Frankfurt, Stuttgart, Münster, Erfurt und Rothenburg ob der Tauber.",
      "Man kann dort viele Süßigkeiten kaufen: Lebkuchen aus Nürnberg, Dresdner Christstollen, Spekulatius, Zimtsterne, Pfeffernüsse und Printen aus Aachen. Es gibt auch gebrannte Mandeln, Lebkuchenherzen und Marzipan aus Lübeck.",
      "Zum Trinken gibt es Glühwein, Kinderpunsch und heiße Schokolade. Man isst auch Bratwurst, Kartoffelpuffer und Crêpes. Das schmeckt bei Kälte besonders gut.",
      "Viele Händler verkaufen Handwerk: Kerzen, Holzspielzeug, Krippen, Weihnachtsschmuck, Räuchermänner und Nussknacker aus dem Erzgebirge. Man trifft Freunde, trinkt etwas Warmes und hört Weihnachtslieder.",
      "Wenn man einen Becher Glühwein kauft, bezahlt man Pfand. Den Becher kann man zurückgeben oder als Souvenir behalten."
    ],
    es: [
      "En Adviento hay un mercado de Navidad en casi todas las ciudades alemanas. Pequeñas casetas de madera se levantan en la plaza. Por todas partes cuelgan luces y huele a canela, almendras y vino caliente (Glühwein).",
      "El mercado navideño más antiguo es probablemente el Striezelmarkt de Dresde. Existe desde 1434. También es muy famoso el Christkindlesmarkt de Núremberg. Allí el «Christkind de Núremberg» inaugura el mercado con un prólogo. También son bonitos los mercados de Colonia, Fráncfort, Stuttgart, Münster, Erfurt y Rothenburg ob der Tauber.",
      "Allí se pueden comprar muchos dulces: Lebkuchen de Núremberg, Christstollen de Dresde, Spekulatius, estrellas de canela, Pfeffernüsse y Printen de Aquisgrán. También hay almendras garrapiñadas, corazones de Lebkuchen y mazapán de Lübeck.",
      "Para beber hay Glühwein, ponche infantil y chocolate caliente. También se come Bratwurst (salchicha a la parrilla), tortitas de patata y crepes. Con el frío sabe especialmente bien.",
      "Muchos comerciantes venden artesanía: velas, juguetes de madera, belenes, adornos navideños, Räuchermänner (figuras que echan humo de incienso) y cascanueces de los Montes Metálicos (Erzgebirge). Se encuentra uno con amigos, se toma algo caliente y se escuchan villancicos.",
      "Si se compra una taza de Glühwein, se paga una fianza (Pfand). La taza se puede devolver o quedársela como recuerdo."
    ],
    verbos: [
      ["gibt (es gibt)", "geben", "presente", "dar → «hay»"], ["stehen", "stehen", "presente", "estar (de pie)"], ["hängen", "hängen", "presente", "estar colgado"], ["riecht nach", "riechen nach", "presente", "oler a"],
      ["eröffnet", "eröffnen", "presente", "inaugurar"], ["kann … kaufen", "können + kaufen", "modal", "se puede comprar"], ["isst", "essen", "presente (e → i)", "comer"], ["schmeckt", "schmecken", "presente", "saber (a)"],
      ["verkaufen", "verkaufen", "presente", "vender"], ["trifft", "treffen", "presente (e → i)", "encontrar(se con)"], ["trinkt", "trinken", "presente", "beber"], ["hört", "hören", "presente", "oír, escuchar"],
      ["bezahlt", "bezahlen", "presente", "pagar"], ["kann … zurückgeben", "zurückgeben", "modal + separable", "se puede devolver"], ["behalten", "behalten", "infinitivo", "quedarse con"]
    ],
    gram: [
      "<b>es gibt + acusativo</b> (hay): «<i>es gibt einen Weihnachtsmarkt</i>», «<i>es gibt ihn seit 1434</i>» (ihn = el mercado, masculino).",
      "<b>Verbos de posición</b> (con dativo): <i>stehen, hängen, liegen</i>: «<i>auf dem Marktplatz</i>», «<i>in fast jeder Stadt</i>» (jeder → dativo femenino).",
      "<b>Superlativo:</b> «<i>der <b>älteste</b> Weihnachtsmarkt</i>» (alt → älter → am ältesten); «<i>besonders gut</i>». <b>wahrscheinlich</b> = probablemente (adverbio, no cambia).",
      "<b>Ciudades:</b> «<i>aus Nürnberg</i>», «<i>aus Lübeck</i>» (origen); «<i>in Köln</i>» (lugar). Adjetivo derivado de ciudad: <i>Dresdner</i>, <i>Nürnberger</i> (siempre -er y con mayúscula).",
      "<b>Modal + infinitivo:</b> «<i>Man <b>kann</b> viele Süßigkeiten <b>kaufen</b></i>»; con separable: «<i>Den Becher kann man <b>zurückgeben</b></i>» (el infinitivo no se separa).",
      "<b>Complemento acusativo al principio:</b> «<i>Den Becher kann man …</i>» — se destaca el objeto, pero el verbo sigue en posición 2.",
      "<b>wenn</b> = cuando/si (repetido): «<i>Wenn man einen Becher kauft, bezahlt man Pfand</i>» — verbo al final en la subordinada e inversión en la principal."
    ],
    vocab: [
      ["der Weihnachtsmarkt", "el mercado de Navidad"], ["die Holzhütte", "la caseta de madera"], ["der Glühwein", "el vino caliente especiado"], ["der Kinderpunsch", "ponche sin alcohol"], ["der Lebkuchen", "pan de especias (Núremberg)"],
      ["der Christstollen", "pastel navideño (Dresde)"], ["der Spekulatius", "galleta especiada"], ["der Zimtstern", "estrella de canela"], ["die Pfeffernuss", "galleta de especias"], ["die Printe", "galleta de especias (Aquisgrán)"],
      ["gebrannte Mandeln", "almendras garrapiñadas"], ["das Marzipan", "el mazapán (Lübeck)"], ["der Nussknacker", "el cascanueces"], ["der Räuchermann", "figura de madera que echa humo"], ["das Pfand", "la fianza"], ["der Becher", "el vaso / la taza"]
    ]
  }
};
