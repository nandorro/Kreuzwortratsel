// Navegación por #/ : menú, #/cruci, #/adviento
(function () {
  const app = document.getElementById("app");
  function menu() {
    app.innerHTML = `
      <header class="portada"><div class="estrella">✦</div><h1>Kreuzworträtsel</h1><p>Weihnachten · Alemán</p></header>
      <a class="tarjeta" href="#/cruci"><span class="ico">🔤</span><span><b>1 · Kreuzworträtsel</b><br>
        <small>Sopa de letras: encuentra 22 palabras de Navidad y descubre la frase escondida.</small></span></a>
      <a class="tarjeta roja" href="#/adviento"><span class="ico">🎁</span><span><b>2 · Adventskalender</b><br>
        <small>Diciembre en un calendario: cada día se abre una puerta nueva con un cuento. El 24, la historia de Jesús.</small></span></a>
      <a class="tarjeta" href="#/karaoke"><span class="ico">🎤</span><span><b>3 · O Tannenbaum</b><br>
        <small>Karaoke: el árbol se ilumina, la letra se enciende al ritmo de la melodía y al lado tienes la traducción.</small></span></a>
      <p class="pie">Frohe Weihnachten! 🎄</p>`;
  }
  function ruta() {
    window.scrollTo(0, 0);
    if (location.hash === "" && localStorage.getItem("kw_seccion")) location.replace("#/" + localStorage.getItem("kw_seccion"));
    const h = location.hash.replace(/^#\/?/, "");
    if (h === "cruci" || h === "adviento" || h === "karaoke") localStorage.setItem("kw_seccion", h); else localStorage.removeItem("kw_seccion");
    if (h === "cruci") Cruci.montar(app);
    else if (h === "adviento") Adviento.montar(app);
    else if (h === "karaoke") Karaoke.montar(app);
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
