// Navegación por #/ : menú, #/cruci, #/adviento
(function () {
  const app = document.getElementById("app");
  const TEMAS_RUTA = ["baumalt", "heiligabend", "silvester", "kerze1", "kerze2", "kerze3", "kerze4"];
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
  const OPC = [
    ["cruci", "", "🔤", "1 · Buchstabensuppe", "Finde 22 Wörter und lies den Satz.", "Encuentra 22 palabras y descubre la frase."],
    Adviento.esNavidad()
      ? ["adviento", "plata", "🎁", "2 · Weihnachtskalender", "Vom 25. Dezember bis 6. Januar: jeden Tag eine berühmte Geschichte.", "Del 25 de diciembre al 6 de enero: cada día un cuento famoso."]
      : ["adviento", "roja", "🎁", "2 · Adventskalender", "Jeden Tag eine neue Tür und eine Geschichte.", "Cada día una puerta nueva y un cuento."],
    ["karaoke", "", "🎤", "3 · O Tannenbaum", "Singe mit: der Text leuchtet im Takt.", "Canta: la letra se ilumina al ritmo."],
    ["heiligabend", "roja", "🦆", "4 · Heiligabend", "So feiert man Weihnachten in Deutschland.", "Así se celebra la Navidad en Alemania."],
    ["silvester", "", "🥂", "5 · Silvester &amp; Neujahr", "Bleigießen, Essen und Glücksbringer.", "Plomo, comida y amuletos."],
  ];
  function menu() {
    app.className = "contenedor en-menu";
    app.innerHTML = `
      <div class="menu-vp">
        <div class="fila fila-top">${vela(VELAS[0], 0)}
          <header class="portada"><div class="estrella">✦</div><h1>Weihnachts&shy;kreuz&shy;worträtsel</h1><p>Weihnachten · Alemán</p></header>${vela(VELAS[1], 1)}</div>
        <div class="opciones">${OPC.map(([id, cl, ico, t, de, es]) => `<a class="tarjeta ${cl}" href="#/${id}"><span class="ico">${ico}</span><span><b>${t}</b>
          <span class="de">${de}</span><small class="es">${es}</small></span></a>`).join("")}</div>
        <div class="fila fila-bot">${vela(VELAS[2], 2)}<p class="pie">Frohe Weihnachten! 🎄<br><small>Tippe auf eine Kerze · Toca una vela</small></p>${vela(VELAS[3], 3)}</div>
      </div>`;
  }
  function ruta() {
    window.scrollTo(0, 0); app.className = "contenedor";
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
