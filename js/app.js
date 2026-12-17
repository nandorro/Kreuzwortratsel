// Navegación por #/ : menú, #/cruci, #/adviento
(function () {
  const app = document.getElementById("app");
  const TEMAS_RUTA = ["heiligabend", "silvester", "kerze1", "kerze2", "kerze3", "kerze4"];
  // Cuatro velas de Adviento animadas: cada una abre una tradición
  const VELAS = [["kerze1", "1. Advent", "Adventskranz", 78, "#c8303a"], ["kerze2", "2. Advent", "Nikolaus", 92, "#fffaf0"], ["kerze3", "3. Advent", "Christkind", 84, "#c8303a"], ["kerze4", "4. Advent", "Weihnachtsmarkt", 100, "#fffaf0"]];
  const vela = ([id, t1, t2, alto, col], i) => `<a class="vela-b" href="#/${id}" aria-label="${t1}: ${t2}" style="--d:${i * 0.37}s">
      <svg viewBox="0 0 90 170" aria-hidden="true"><defs>
        <linearGradient id="v${i}c" x1="0" x2="1"><stop offset="0" stop-color="${col === "#fffaf0" ? "#cdbf9f" : "#7a1018"}"/><stop offset=".45" stop-color="${col === "#fffaf0" ? "#fffdf3" : "#e04555"}"/><stop offset="1" stop-color="${col === "#fffaf0" ? "#b8a984" : "#5a0a10"}"/></linearGradient>
        <radialGradient id="v${i}h"><stop offset="0" stop-color="#ffd27a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
        <radialGradient id="v${i}l" cx=".5" cy=".8" r=".7"><stop offset="0" stop-color="#fffbe0"/><stop offset=".45" stop-color="#ffc44d"/><stop offset="1" stop-color="#ff6a1c" stop-opacity=".2"/></radialGradient></defs>
        <circle class="halo" cx="45" cy="${150 - alto - 22}" r="46" fill="url(#v${i}h)"/>
        <ellipse cx="45" cy="152" rx="26" ry="6" fill="#000" opacity=".4"/><rect x="26" y="${150 - alto}" width="38" height="${alto}" rx="5" fill="url(#v${i}c)"/>
        <ellipse cx="45" cy="${150 - alto}" rx="19" ry="5.5" fill="${col === "#fffaf0" ? "#fffdf6" : "#f0606e"}"/><ellipse cx="45" cy="${150 - alto}" rx="6" ry="2" fill="#3a1f0a"/>
        <path d="M32 ${150 - alto + 2} q-2 14 3 24" stroke="#fff" stroke-width="3" fill="none" opacity=".55" stroke-linecap="round"/>
        <path d="M58 ${150 - alto + 4} q2 10 -1 18 q-4 -4 -2 -18z" fill="${col === "#fffaf0" ? "#fffdf6" : "#ff8a96"}" opacity=".9"/>
        <path d="M45 ${150 - alto - 3} v-6" stroke="#222" stroke-width="2"/>
        <g class="llama-v"><path d="M45 ${150 - alto - 44} q-14 24 0 40 q14 -16 0 -40z" fill="url(#v${i}l)"/><path d="M45 ${150 - alto - 28} q-6 14 0 22 q6 -8 0 -22z" fill="#fffbe2"/></g></svg>
      <b>${t1}</b><small>${t2}</small></a>`;
  function menu() {
    app.innerHTML = `
      <header class="portada"><div class="estrella">✦</div><h1>Kreuzworträtsel</h1><p>Weihnachten · Alemán</p></header>
      <nav class="velas" aria-label="Adventskerzen">${VELAS.map(vela).join("")}</nav>
      <p class="velas-t">Tippe auf eine Kerze · Toca una vela</p>
      <a class="tarjeta" href="#/cruci"><span class="ico">🔤</span><span><b>1 · Kreuzworträtsel</b><br>
        <small>Sopa de letras: encuentra 22 palabras de Navidad y descubre la frase escondida.</small></span></a>
      <a class="tarjeta roja" href="#/adviento"><span class="ico">🎁</span><span><b>2 · Adventskalender</b><br>
        <small>Diciembre en un calendario: cada día se abre una puerta nueva con un cuento. El 24, la historia de Jesús.</small></span></a>
      <a class="tarjeta" href="#/karaoke"><span class="ico">🎤</span><span><b>3 · O Tannenbaum</b><br>
        <small>Karaoke: el árbol se ilumina, la letra se enciende al ritmo de la melodía y al lado tienes la traducción.</small></span></a>
      <a class="tarjeta roja" href="#/heiligabend"><span class="ico">🦆</span><span><b>4 · Heiligabend</b><br>
        <small>Nochebuena y Navidad en Alemania: la cena, la entrega de regalos y las tradiciones, con texto, traducción y gramática.</small></span></a>
      <a class="tarjeta" href="#/silvester"><span class="ico">🥂</span><span><b>5 · Silvester &amp; Neujahr</b><br>
        <small>Nochevieja y Año Nuevo: el plomo (Bleigießen), la cena, los amuletos y el vocabulario.</small></span></a>
      <p class="pie">Frohe Weihnachten! 🎄</p>`;
  }
  function ruta() {
    window.scrollTo(0, 0);
    if (location.hash === "" && localStorage.getItem("kw_seccion")) location.replace("#/" + localStorage.getItem("kw_seccion"));
    const h = location.hash.replace(/^#\/?/, "");
    if (h === "cruci" || h === "adviento" || h === "karaoke" || TEMAS_RUTA.includes(h)) localStorage.setItem("kw_seccion", h); else localStorage.removeItem("kw_seccion");
    if (h === "cruci") Cruci.montar(app);
    else if (h === "adviento") Adviento.montar(app);
    else if (h === "karaoke") Karaoke.montar(app);
    else if (TEMAS_RUTA.includes(h)) Tema.montar(app, h);
    else menu();
  }
  window.addEventListener("hashchange", ruta);
  Musica.armar();
  ruta();
  // nieve decorativa (ligera)
  const nieve = document.getElementById("nieve");
  for (let i = 0; i < 26; i++) {
    const s = document.createElement("i");
    s.style.cssText = `left:${Math.random() * 100}%;animation-duration:${8 + Math.random() * 10}s;animation-delay:${-Math.random() * 14}s;font-size:${8 + Math.random() * 12}px;opacity:${0.3 + Math.random() * 0.5}`;
    s.textContent = "❄"; nieve.append(s);
  }
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
