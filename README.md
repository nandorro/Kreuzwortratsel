# Kreuzworträtsel

Web estática (HTML, CSS y JavaScript) con dos apartados de Navidad en alemán:

1. **Kreuzworträtsel**: sopa de letras de 17 × 17 con 22 palabras de Weihnachten. Se juega con el dedo o el ratón
   (arrastrando, o tocando letra a letra). Al encontrar las 22, las letras sueltas se iluminan y, al tocarlas,
   ocupan su sitio (de arriba abajo y de izquierda a derecha) y revelan la frase escondida.
2. **Adventskalender**: diciembre de 2026 en forma de calendario; al tocar un número se lee el microrrelato de detrás.
3. **O Tannenbaum** (karaoke): un árbol que enciende sus luces, la letra (3 estrofas, Ernst Anschütz, dominio público) que se ilumina sílaba a sílaba al ritmo de la melodía y la traducción al español al lado. Aquí solo suena O Tannenbaum; en las otras dos secciones suenan los villancicos.

Música de fondo: 4 villancicos sintetizados con Web Audio (O Tannenbaum, Stille Nacht, Morgen kommt der Weihnachtsmann, Jingle Bells); botón 🔔 arriba a la derecha para elegir o silenciar.
Botones **❓ Anleitung · Instrucciones** (alemán A1 y español) y **💡 Hilfe · Pista** (traducir palabras, iluminar una letra; en el calendario, el cuento en español).
El calendario abre cada puerta en su día (para probar otro día: `?hoy=2026-12-24` en la dirección). El progreso se guarda al refrescar.

Web: https://nandorro.github.io/Kreuzwortratsel/

Prueba de datos: `node tests/test_datos.js`. Los textos del calendario están en `js/adviento_datos.js`
(transcritos de fotos a mano; "[…]" marca lo que no se lee bien). Las puertas 21–24 son cuentos nuevos escritos para esas puertas (el 24, la historia de Jesús en el siglo XXI).

## Progreso guardado
No hay botón de guardar: todo se guarda solo en el navegador de cada persona (localStorage), sin cuentas ni servidor.
Se recuerda la sección, las palabras encontradas, las letras colocadas, las pistas, las puertas leídas, la puerta abierta y la música elegida.

## Übersetzung · Traducción (calendario)
Cada historia del Adventskalender tiene un botón "🌐 Übersetzung · Traducción" que abre al lado la versión en español, una tabla de verbos (`js/adviento_gram.js`) y las notas de gramática principales. Se recuerda al recargar.

## Tradiciones (opciones 4 y 5 + velas)
Menú con 4 velas de Adviento animadas (kerze1–4: Adventskranz, Nikolaus/Krampus, Christkind, Weihnachtsmärkte) y las opciones 4 Heiligabend y 5 Silvester & Neujahr. Cada una: dibujo SVG detallado (js/ilus1.js, ilus2.js), texto en alemán y botones de traducción, gramática y vocabulario (js/temas_datos.js, js/tema.js). Al abrir una puerta del calendario suena un chirrido y campanitas.

## Karaoke: enchufe y árboles antiguos
Al pulsar Cantar el árbol se enchufa (cable por debajo hasta la toma) y se encienden las luces. Al terminar las 3 estrofas se desbloquea (kw_arbol_ok) el botón «Die alten Weihnachtsbäume» (js/temas2.js, js/ilus3.js) con la historia de las velas en los árboles, con traducción, gramática y vocabulario.

## Dulces típicos (4.ª vela)
En la página de la 4.ª vela (Weihnachtsmärkte) el botón «Typische Weihnachtssüßigkeiten» abre una galería con 10 dulces (`js/dulces.js`): foto real, nombre, explicación en alemán y español. Las fotos están en `img/dulces/` y proceden de Wikimedia Commons; autor, licencia y enlace aparecen bajo cada foto.

## Weihnachtskalender (a partir del 25.12.)
Desde el 25 de diciembre de 2026 la opción 2 pasa a llamarse «Weihnachtskalender» (menú y página) y cambia a colores oro y plata. Tiene 13 puertas (25.12.–6.1.) con candado salvo la del día; cada una abre un cuento famoso de Navidad/invierno en alemán B2 con botones Übersetzung y Wortschatz (`js/navidad_datos.js`, lógica en `montarNav` de `js/adviento.js`). Para probar otro día: `?hoy=2026-12-27`. Son recreaciones propias, no textos originales. La versión Python de Deutschavi incrusta esta web, así que lo recibe sin cambios.
