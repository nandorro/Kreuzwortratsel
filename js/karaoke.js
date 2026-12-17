// Karaoke de "O Tannenbaum": la letra se ilumina sílaba a sílaba al ritmo de la melodía; el árbol enciende sus luces.
const Karaoke = (() => {
  const E = window.TANNENBAUM.estrofas;
  const GUARDA = "kw_kara";
  const estado = () => { try { return JSON.parse(localStorage.getItem(GUARDA)) || {}; } catch (_) { return {}; } };

  function arbol() {
    let sem = 7; const R = () => { sem = (sem * 16807) % 2147483647; return sem / 2147483647; };
    const CX = 120, tiers = [[34, 112, 40], [74, 164, 60], [114, 214, 80], [154, 264, 100], [194, 312, 118]];
    const f = (n) => n.toFixed(1);
    let capas = "";
    tiers.forEach(([yt, yb, w], t) => {
      const osc = [], med = [], luz = [], nieve = [];
      const N = 26 + t * 6;
      for (let k = 0; k < N; k++) {
        const fy = Math.pow(R(), 0.8), lado = k % 2 ? 1 : -1;
        const y0 = yt + 8 + fy * (yb - yt - 22);
        const largo = (0.15 + 0.85 * ((y0 - yt) / (yb - yt))) * w * (0.8 + R() * 0.25);
        const caida = 10 + R() * 14 + largo * 0.18;
        const x1 = CX + lado * largo, y1 = y0 + caida;
        const cx = CX + lado * largo * 0.5, cy = y0 + caida * 0.1 - 4;
        const rama = `M${CX} ${f(y0)}Q${f(cx)} ${f(cy)} ${f(x1)} ${f(y1)}`;
        osc.push(rama);
        const nag = 9 + Math.round(largo / 5);
        for (let a = 0; a < nag; a++) {
          const u = (a + 1) / (nag + 1), bx = (1 - u) * (1 - u) * CX + 2 * u * (1 - u) * cx + u * u * x1, by = (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * cy + u * u * y1;
          for (const s of [-1, 1]) {
            const ang = (lado > 0 ? 0.5 : Math.PI - 0.5) + s * (0.7 + R() * 0.5) + 0.3 * (s > 0 ? 1 : -1) * lado * -1;
            const l = 5 + R() * 6 * (1 - u * 0.3);
            const d = `M${f(bx)} ${f(by)}l${f(Math.cos(ang) * l)} ${f(Math.sin(ang) * l + 2)}`;
            // luz desde la izquierda: ramas del lado izquierdo y parte superior más claras
            (R() < (lado < 0 ? 0.55 : 0.25) ? med : osc).push(d);
            if (R() < (lado < 0 ? 0.2 : 0.08)) luz.push(d);
          }
        }
        if (R() < 0.55) nieve.push(`<ellipse cx="${f(x1 - lado * 3)}" cy="${f(y1 + 1)}" rx="${f(2.5 + R() * 3)}" ry="1.6" fill="#fff" opacity="${f(0.55 + R() * 0.35)}"/>`);
      }
      capas += `<polygon points="${CX},${yt} ${CX + w * 0.92},${yb - 4} ${CX - w * 0.92},${yb - 4}" fill="url(#vd)"/>
        <path d="${osc.join("")}" stroke="#0b3a1f" stroke-width="1.5" stroke-linecap="round" fill="none"/>
        <path d="${med.join("")}" stroke="#1d7a3f" stroke-width="1.3" stroke-linecap="round" fill="none"/>
        <path d="${luz.join("")}" stroke="#6fcf84" stroke-width="1" stroke-linecap="round" fill="none" opacity=".8"/>
        <rect x="${CX - w}" y="${yb - 3}" width="${w * 2}" height="14" fill="url(#som)"/>${nieve.join("")}`;
    });
    // espumillón dorado y luces (bolas con brillo)
    const guirn = tiers.slice(1).map(([yt, yb, w], t) => {
      const y = yt + 34 + t * 2, a = w * 0.55 + t * 4;
      return `<path d="M${CX - a} ${y + 6}Q${CX} ${y + 44} ${CX + a} ${y + 6}" stroke="url(#oro)" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-dasharray="1.2 2.4" filter="url(#sombra)"/>`;
    }).join("");
    const cols = [["#ff6b6b", "#b3121b"], ["#ffe27a", "#c28a00"], ["#8fdcff", "#1768b3"], ["#ffffff", "#9aa3ad"], ["#ff9be0", "#b1287f"]];
    const luces = [];
    const pos = [[[-14, 62], [16, 78]], [[-30, 108], [4, 126], [34, 112]], [[-46, 150], [-12, 172], [22, 160], [52, 176]], [[-60, 200], [-26, 222], [10, 210], [40, 232], [70, 214]], [[-74, 250], [-40, 270], [-4, 258], [30, 282], [64, 266], [88, 292]]];
    let i = 0;
    pos.forEach((fila) => fila.forEach(([dx, y]) => {
      const [c1, c2] = cols[i % cols.length]; i++;
      luces.push(`<g class="luz"><circle cx="${CX + dx}" cy="${y}" r="6" fill="${c1}"/><circle cx="${CX + dx}" cy="${y}" r="6" fill="url(#bola)" style="mix-blend-mode:multiply"/><circle cx="${CX + dx}" cy="${y}" r="6" fill="${c2}" opacity=".35"/><ellipse cx="${CX + dx - 2}" cy="${y - 2.4}" rx="2" ry="1.3" fill="#fff" opacity=".9"/><rect x="${CX + dx - 1.5}" y="${y - 8}" width="3" height="2.6" fill="#d9b44a"/></g>`);
    }));
    return `<svg viewBox="0 0 290 372" class="arbol" role="img" aria-label="Weihnachtsbaum · Árbol de Navidad">
      <defs>
        <radialGradient id="fondo" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="#2a4a3a" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
        <linearGradient id="vd" x1="0" x2="1"><stop offset="0" stop-color="#1c7a40"/><stop offset=".45" stop-color="#0f5a2d"/><stop offset="1" stop-color="#06301a"/></linearGradient>
        <linearGradient id="som" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#021a0c" stop-opacity=".7"/><stop offset="1" stop-color="#021a0c" stop-opacity="0"/></linearGradient>
        <linearGradient id="oro" x1="0" x2="1"><stop offset="0" stop-color="#fff0a0"/><stop offset=".5" stop-color="#e6b422"/><stop offset="1" stop-color="#fff0a0"/></linearGradient>
        <linearGradient id="tr" x1="0" x2="1"><stop offset="0" stop-color="#8a5a33"/><stop offset=".5" stop-color="#5a3519"/><stop offset="1" stop-color="#2e1b0b"/></linearGradient>
        <radialGradient id="bola" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#777"/></radialGradient>
        <radialGradient id="est" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fffbd0"/><stop offset=".6" stop-color="#ffd84d"/><stop offset="1" stop-color="#c78a00"/></radialGradient>
        <linearGradient id="suelo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a0c"/><stop offset="1" stop-color="#0c0703"/></linearGradient><filter id="sombra" x="-10%" y="-10%" width="120%" height="140%"><feDropShadow dx="0" dy="1.4" stdDeviation="1" flood-color="#000" flood-opacity=".5"/></filter>
      </defs>
      <ellipse cx="120" cy="190" rx="118" ry="160" fill="url(#fondo)"/>
      <rect y="340" width="290" height="32" fill="url(#suelo)" opacity=".85"/>
      <ellipse cx="120" cy="338" rx="84" ry="7" fill="#000" opacity=".4"/>
      <path d="M110 300h20l4 34h-28z" fill="url(#tr)"/>
      ${capas}
      ${guirn}
      <g>
        <rect x="26" y="318" width="34" height="22" fill="#b3121b"/><rect x="26" y="318" width="34" height="5" fill="#e04555"/><rect x="41" y="318" width="4" height="22" fill="#ffd84d"/>
        <rect x="178" y="322" width="30" height="18" fill="#1768b3"/><rect x="178" y="322" width="30" height="4" fill="#4da3e6"/><rect x="190" y="322" width="4" height="18" fill="#fff"/>
        <rect x="150" y="330" width="22" height="10" fill="#7d2a8a"/><rect x="159" y="330" width="3" height="10" fill="#ffd84d"/>
      </g>
      <g id="enchufe">
        <path id="cable-d" d="" stroke="#111" stroke-width="4.2" fill="none" stroke-linecap="round"/><path id="cable-l" d="" stroke="#6a6a72" stroke-width="1" fill="none" stroke-linecap="round" opacity=".7"/>
        <rect x="268" y="318" width="14" height="40" rx="3" fill="#e8e4d8" stroke="#9c9688"/><rect x="268" y="318" width="4" height="40" rx="2" fill="#fff" opacity=".7"/>
        <rect x="266" y="333" width="3" height="3.4" fill="#222"/><rect x="266" y="343" width="3" height="3.4" fill="#222"/>
        <g id="plug"><rect x="-26" y="-10" width="26" height="20" rx="5" fill="#2a2a30"/><rect x="-26" y="-10" width="26" height="5" rx="2.5" fill="#55555e" opacity=".8"/><rect x="0" y="-6" width="8" height="3" fill="#c9ccd4"/><rect x="0" y="3" width="8" height="3" fill="#c9ccd4"/></g>
        <circle id="destello" cx="266" cy="340" r="4" fill="#fff6b0" opacity="0"/>
      </g>
      ${luces.join("")}
      <g filter="url(#sombra)"><polygon id="estrella" points="120,6 126,24 146,24 130,35 136,54 120,43 104,54 110,35 94,24 114,24" fill="url(#est)" stroke="#fff3b0" stroke-width="1.2"/></g>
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
        <button class="btn pq viejo" id="b-viejo" disabled title="Singe alle 3 Strophen · Canta las 3 estrofas para desbloquear">🔒 Die alten Weihnachtsbäume · Los antiguos árboles</button>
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
      else { detener(); estrofa = 0; pintar(); desbloquear(); }
    }
    // --- el cable del árbol y el enchufe ---
    const svg = el.querySelector(".arbol"), cableD = el.querySelector("#cable-d"), cableL = el.querySelector("#cable-l"), plug = el.querySelector("#plug");
    let enchufado = false, esperando = false, anim = 0;
    const P0 = [204, 362, -9], P1 = [268, 340, 0];
    function poner(t) {
      const e = t * t * (3 - 2 * t), px = P0[0] + (P1[0] - P0[0]) * e, py = P0[1] + (P1[1] - P0[1]) * e, rot = P0[2] * (1 - e), r = rot * Math.PI / 180;
      const ex = px - 26 * Math.cos(r), ey = py - 26 * Math.sin(r), d = `M124 334 C140 372 ${(ex - 46).toFixed(1)} ${(ey + 20).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
      cableD.setAttribute("d", d); cableL.setAttribute("d", d); plug.setAttribute("transform", `translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${rot.toFixed(1)})`);
    }
    function mover(de, a, ms, fin) {
      clearInterval(anim); const t0 = Date.now();
      anim = setInterval(() => { const k = Math.min(1, (Date.now() - t0) / ms); poner(de + (a - de) * k); if (k >= 1) { clearInterval(anim); fin && fin(); } }, 16);
    }
    poner(0);
    function destello() { const d = el.querySelector("#destello"); d.animate([{ opacity: 1, r: 4 }, { opacity: 0, r: 22 }], { duration: 450 }); }
    function arrancar() {
      prog = Musica.karaokeEmpezar("O Tannenbaum"); corriendo = true;
      raf = setInterval(marca, 40);
    }
    function empezar() {
      clearInterval(raf);
      el.querySelector("#b-sing").textContent = "■ Stopp · Parar";
      if (enchufado) { arrancar(); return; }
      esperando = true;   // primero se ve cómo se enchufa el árbol
      mover(0, 1, 850, () => { enchufado = true; svg.classList.add("encendido"); destello(); Musica.clic(true); if (esperando) { esperando = false; arrancar(); } });
    }
    function desbloquear() {
      if (localStorage.getItem("kw_arbol_ok")) return;
      localStorage.setItem("kw_arbol_ok", "1"); abrirViejo(true);
    }
    function abrirViejo(nuevo) {
      const b = el.querySelector("#b-viejo"); b.disabled = false; b.classList.add("abierto"); b.textContent = "🕯️ Die alten Weihnachtsbäume · Los antiguos árboles"; b.title = "";
      b.onclick = () => { location.hash = "#/baumalt"; };
      if (nuevo) { Victoria.lanzar(4200); Musica.victoria(); Victoria.pulsar(b, true); }
    }
    if (localStorage.getItem("kw_arbol_ok")) abrirViejo(false);
    function detener(mantener) {
      esperando = false; corriendo = false; clearInterval(raf); Musica.karaokeParar();
      if (!mantener && enchufado) { enchufado = false; svg.classList.remove("encendido"); mover(1, 0, 500); }
      else if (!mantener) { mover(0, 0, 1); }
      el.querySelector("#b-sing").textContent = "▶ Singen · Cantar";
      sil.forEach((s) => s.classList.remove("cantada", "ahora")); luces.forEach((l) => l.classList.remove("on")); estrella.classList.remove("on");
      letra.querySelectorAll(".kl").forEach((k) => k.classList.remove("fila-act"));
    }
    el.querySelector("#b-sing").onclick = () => ((corriendo || esperando) ? detener() : empezar());
    tabs.onclick = (e) => { const b = e.target.closest("button"); if (!b) return; const era = corriendo; if (era) detener(true); estrofa = +b.dataset.e; pintar(); if (era) empezar(); };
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
