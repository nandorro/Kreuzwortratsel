// Instrucciones en alemán (nivel A1) y español, con selector de idioma.
const Ayuda = (() => {
  const T = {
    cruci: {
      de: ["So spielst du:",
        "1. Du suchst 22 Wörter. Die Wörter stehen in der Liste.",
        "2. Ein Wort geht nach rechts, nach links, nach oben, nach unten oder schräg.",
        "3. Wische mit dem Finger oder mit der Maus über die Buchstaben. Oder tippe die Buchstaben nacheinander an.",
        "4. Das Wort ist richtig? Dann bekommt es eine Farbe.",
        "5. Du hast alle 22 Wörter? Dann leuchten die anderen Buchstaben gelb.",
        "6. Tippe auf einen gelben Buchstaben. Er geht nach unten an seinen Platz. Am Ende liest du einen Satz.",
        "Brauchst du Hilfe? Tippe auf „💡 Hilfe“. Dann siehst du die Wörter auf Spanisch, oder ein Buchstabe leuchtet."],
      es: ["Cómo se juega:",
        "1. Buscas 22 palabras. Las palabras están en la lista.",
        "2. Una palabra va hacia la derecha, la izquierda, arriba, abajo o en diagonal.",
        "3. Desliza el dedo o el ratón sobre las letras. O toca las letras una detrás de otra.",
        "4. ¿La palabra es correcta? Entonces se colorea.",
        "5. ¿Has encontrado las 22 palabras? Entonces las demás letras se iluminan en amarillo.",
        "6. Toca una letra amarilla. Baja a su sitio. Al final lees una frase.",
        "¿Necesitas ayuda? Toca «💡 Pista»: verás las palabras en español, o se ilumina una letra."],
    },
    adviento: {
      de: ["So geht es:",
        "1. Das ist der Kalender für Dezember.",
        "2. Tippe auf eine Zahl. Dann liest du eine Geschichte.",
        "3. Eine Tür ist noch zu? Dann ist der Tag noch nicht da. Du musst warten.",
        "4. Jeden Tag gibt es eine neue Geschichte. Am 24. Dezember liest du die Weihnachtsgeschichte von Jesus.",
        "5. Gelesene Türen bleiben offen. Das Programm merkt sich das.",
        "Brauchst du Hilfe? Tippe auf „🌐 Übersetzung“. Dann siehst du die Geschichte auf Spanisch, die Verben und die Grammatik."],
      es: ["Cómo funciona:",
        "1. Este es el calendario de diciembre.",
        "2. Toca un número. Entonces lees un cuento.",
        "3. ¿Una puerta sigue cerrada? Entonces ese día todavía no ha llegado. Tienes que esperar.",
        "4. Cada día hay un cuento nuevo. El 24 de diciembre lees la historia de Navidad de Jesús.",
        "5. Las puertas leídas quedan abiertas. La aplicación lo recuerda.",
        "¿Necesitas ayuda? Toca «🌐 Traducción». Verás el cuento en español, los verbos y la gramática principal."],
    },
  };
  T.navidad = {
    de: ["So geht es:",
      "1. Das ist der Weihnachtskalender vom 25. Dezember bis zum 6. Januar.",
      "2. Nur die Tür von heute ist offen. Alle anderen haben ein Schloss 🔒.",
      "3. Tippe auf die Zahl von heute. Dann liest du eine berühmte Weihnachtsgeschichte.",
      "4. Tippe auf „🌐 Übersetzung“ für die spanische Fassung und auf „🔤 Wortschatz“ für die Wörter (Niveau B2).",
      "5. Gelesene Türen bleiben offen. Das Programm merkt sich das."],
    es: ["Cómo funciona:",
      "1. Este es el calendario de Navidad, del 25 de diciembre al 6 de enero.",
      "2. Solo está abierta la puerta de hoy. Todas las demás tienen candado 🔒.",
      "3. Toca el número de hoy. Leerás un cuento famoso de Navidad.",
      "4. Toca «🌐 Traducción» para ver la versión en español y «🔤 Vocabulario» para las palabras (nivel B2).",
      "5. Las puertas leídas quedan abiertas. La aplicación lo recuerda."],
  };
  T.karaoke = {
    de: ["So geht es:",
      "1. Tippe auf „Singen“.",
      "2. Die Melodie von O Tannenbaum spielt.",
      "3. Die Wörter leuchten gelb. Singe mit!",
      "4. Neben jeder Zeile siehst du die Übersetzung auf Spanisch.",
      "5. Es gibt drei Strophen. Tippe auf 1, 2 oder 3.",
      "Du willst nur den Text auf Deutsch sehen? Tippe auf „Español an/aus“."],
    es: ["Cómo funciona:",
      "1. Toca «Cantar».",
      "2. Suena la melodía de O Tannenbaum.",
      "3. Las palabras se iluminan en amarillo. ¡Canta!",
      "4. Al lado de cada línea ves la traducción al español.",
      "5. Hay tres estrofas. Toca 1, 2 o 3.",
      "¿Quieres ver solo el texto en alemán? Toca «Español sí/no»."],
  };
  function abrir(clave) {
    let m = document.getElementById("modal-ayuda");
    if (!m) { m = document.createElement("div"); m.id = "modal-ayuda"; m.className = "modal"; document.body.append(m); }
    const pinta = (l) => {
      m.innerHTML = `<div class="papel verde" role="dialog" aria-modal="true"><button class="cerrar" aria-label="Cerrar">✕</button>
        <div class="idiomas"><button data-l="de" class="${l === "de" ? "act" : ""}">Deutsch</button><button data-l="es" class="${l === "es" ? "act" : ""}">Español</button></div>
        <h3>${l === "de" ? "Anleitung" : "Instrucciones"}</h3>${T[clave][l].map((p, i) => i === 0 ? `<p><b>${p}</b></p>` : `<p>${p}</p>`).join("")}</div>`;
      m.querySelector(".cerrar").onclick = () => { m.hidden = true; };
      m.querySelectorAll(".idiomas button").forEach((b) => b.onclick = () => { localStorage.setItem("kw_idioma", b.dataset.l); pinta(b.dataset.l); });
    };
    pinta(localStorage.getItem("kw_idioma") || "de");
    m.hidden = false;
    m.onpointerdown = (e) => { if (e.target === m) m.hidden = true; };
  }
  return { abrir };
})();
