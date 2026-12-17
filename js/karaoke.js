// Karaoke de "O Tannenbaum": la letra se ilumina sílaba a sílaba al ritmo de la melodía; el árbol enciende sus luces.
const Karaoke = (() => {
  const E = window.TANNENBAUM.estrofas;
  const GUARDA = "kw_kara";
  const estado = () => { try { return JSON.parse(localStorage.getItem(GUARDA)) || {}; } catch (_) { return {}; } };

  function arbol() {
    const luces = []; const cols = ["#ff4d4d", "#ffd84d", "#5ec8ff", "#ffffff", "#ff8ad8"];
    const filas = [[100, 2, 30], [140, 3, 52], [180, 4, 72], [220, 5, 92], [262, 6, 112]];
    filas.forEach(([y, n, ancho], f) => {
      for (let i = 0; i < n; i++) {
        const x = 100 + (n === 1 ? 0 : (i / (n - 1) - 0.5) * ancho * 1.5) + ((f + i) % 2 ? 4 : -4);
        luces.push(`<circle class="luz" cx="${x.toFixed(1)}" cy="${y + (i % 2) * 8}" r="5" fill="${cols[(f + i) % cols.length]}"/>`);
      }
    });
    return `<svg viewBox="0 0 200 310" class="arbol" role="img" aria-label="Weihnachtsbaum · Árbol de Navidad">
      <defs><linearGradient id="vd" x1="0" x2="1"><stop offset="0" stop-color="#0c4a2a"/><stop offset=".5" stop-color="#1f8a4c"/><stop offset="1" stop-color="#0c4a2a"/></linearGradient></defs>
      <rect x="88" y="268" width="24" height="34" rx="3" fill="#6b4423"/>
      <polygon points="100,38 150,116 50,116" fill="url(#vd)"/>
      <polygon points="100,70 162,160 38,160" fill="url(#vd)"/>
      <polygon points="100,108 174,206 26,206" fill="url(#vd)"/>
      <polygon points="100,150 186,262 14,262" fill="url(#vd)"/>
      <path d="M62 130 Q100 150 138 130 M48 176 Q100 200 152 176 M36 222 Q100 250 164 222" stroke="#f2c14e" stroke-width="2.5" fill="none" opacity=".85"/>
      ${luces.join("")}
      <polygon id="estrella" points="100,6 106,26 127,26 110,38 117,58 100,46 83,58 90,38 73,26 94,26" fill="#ffd84d" stroke="#fff3b0" stroke-width="2"/>
    </svg>`;
  }

  function montar(el) {
    const g = estado();
    let estrofa = Math.min(2, Math.max(0, (g.e || 1) - 1)), verES = g.es !== false;
    let corriendo = false, raf = 0, prog = null, esperaSig = 0;

    el.innerHTML = `
      <div class="barra"><button class="atras" id="atras">← Menü</button><h2>O Tannenbaum</h2>
        <button class="ico-btn" id="b-ayuda" title="Anleitung / Instrucciones">❓</button></div>
      <div class="acciones">
        <button class="btn pq" id="b-sing">▶ Singen · Cantar</button>
        <span class="tabs" id="tabs">${E.map((_, i) => `<button data-e="${i}">${i + 1}</button>`).join("")}</span>
        <button class="btn pq claro" id="b-es">🌐 Español</button>
        <button class="btn pq claro" id="b-anleitung">❓ Anleitung · Instrucciones</button>
      </div>
      <div class="kara">
        <div class="kara-arbol">${arbol()}</div>
        <div class="kara-letra" id="letra"></div>
      </div>`;
    const letra = el.querySelector("#letra"), tabs = el.querySelector("#tabs");
    let sil = [], luces = [], estrella;

    function pintar() {
      const e = E[estrofa];
      letra.className = "kara-letra" + (verES ? "" : " sin-es");
      sil = [];
      letra.innerHTML = e.de.map((linea, i) => {
        const html = linea.split(" ").map((pal) => {
          const partes = pal.split("|");
          return partes.map((sy, k) => `<span class="sy" data-i="${sil.push(0) - 1}">${sy}</span>`).join("") + " ";
        }).join("");
        return `<div class="kl"><div class="de">${html}</div><div class="es">${e.es[i]}</div></div>`;
      }).join("");
      sil = [...letra.querySelectorAll(".sy")];
      tabs.querySelectorAll("button").forEach((b) => b.classList.toggle("act", +b.dataset.e === estrofa));
      el.querySelector("#b-es").textContent = verES ? "🌐 Español sí" : "🌐 Español no";
      localStorage.setItem(GUARDA, JSON.stringify({ e: estrofa + 1, es: verES }));
    }
    luces = [...el.querySelectorAll(".luz")]; estrella = el.querySelector("#estrella");

    function marca() {
      if (!corriendo || !prog) return;
      const ahora = Musica.karaokeAhora();
      let n = 0; while (n < prog.inicios.length && prog.inicios[n] <= ahora) n++;
      sil.forEach((s, i) => { s.classList.toggle("cantada", i < n - 1); s.classList.toggle("ahora", i === n - 1); });
      luces.forEach((l, i) => l.classList.toggle("on", n > 0 && (i === (n - 1) % luces.length || i === (n * 3) % luces.length)));
      estrella.classList.toggle("on", n > 0 && (n % 4 === 1));
      const actual = sil[n - 1];
      if (actual) { const fila = actual.closest(".kl"); letra.querySelectorAll(".kl").forEach((k) => k.classList.toggle("fila-act", k === fila)); }
      if (ahora > prog.fin + 0.2) siguiente();
    }
    function siguiente() {
      if (estrofa < E.length - 1) { estrofa++; pintar(); empezar(); }
      else { detener(); estrofa = 0; pintar(); }
    }
    function empezar() {
      clearInterval(raf);
      prog = Musica.karaokeEmpezar("O Tannenbaum"); corriendo = true;
      el.querySelector("#b-sing").textContent = "■ Stopp · Parar";
      raf = setInterval(marca, 40);
    }
    function detener() {
      corriendo = false; clearInterval(raf); Musica.karaokeParar();
      el.querySelector("#b-sing").textContent = "▶ Singen · Cantar";
      sil.forEach((s) => s.classList.remove("cantada", "ahora")); luces.forEach((l) => l.classList.remove("on")); estrella.classList.remove("on");
      letra.querySelectorAll(".kl").forEach((k) => k.classList.remove("fila-act"));
    }
    el.querySelector("#b-sing").onclick = () => (corriendo ? detener() : empezar());
    tabs.onclick = (e) => { const b = e.target.closest("button"); if (!b) return; const era = corriendo; if (era) detener(); estrofa = +b.dataset.e; pintar(); if (era) empezar(); };
    el.querySelector("#b-es").onclick = () => { verES = !verES; pintar(); };
    el.querySelector("#b-ayuda").onclick = el.querySelector("#b-anleitung").onclick = () => Ayuda.abrir("karaoke");
    el.querySelector("#atras").onclick = () => { location.hash = "#/"; };
    pintar();
    Musica.karaoke(true);
    // al salir de esta pantalla se para el karaoke y vuelve la música de fondo
    const salir = () => { if (location.hash.replace(/^#\/?/, "") !== "karaoke") { detener(); Musica.karaoke(false); window.removeEventListener("hashchange", salir); } };
    window.addEventListener("hashchange", salir);
  }
  return { montar };
})();
