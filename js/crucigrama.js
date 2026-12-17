// Sopa de letras (Kreuzworträtsel): arrastrar con dedo o ratón, o tocar letra a letra. Guarda el progreso.
const Cruci = (() => {
  const D = window.CRUCI;
  const DIRS = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
  const GUARDA = "kw_cruci";

  const filas = D.filas.map((f) => { const p = f.split("|"); return [...[...p[0]], ...p.slice(1)]; });
  const R = filas.length, C = filas[0].length;
  const limpia = (w) => w.replace(/ /g, "");
  const tok = (k) => filas[Math.floor(k / C)][k % C];

  // Dónde está cada palabra (para las pistas)
  const ubic = D.palabras.map((pal) => {
    const w = [...limpia(pal)];
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) for (const [dr, dc] of DIRS) {
      const cs = []; let pos = 0, ok = true, rr = r, cc = c;
      while (pos < w.length) {
        if (rr < 0 || cc < 0 || rr >= R || cc >= C) { ok = false; break; }
        const t = filas[rr][cc];
        if (t !== w.slice(pos, pos + t.length).join("")) { ok = false; break; }
        cs.push(rr * C + cc); pos += t.length; rr += dr; cc += dc;
      }
      if (ok) return cs;
    }
    return [];
  });

  function celdasLinea(a, b) {
    const dr = b[0] - a[0], dc = b[1] - a[1];
    if (dr !== 0 && dc !== 0 && Math.abs(dr) !== Math.abs(dc)) return null;
    const n = Math.max(Math.abs(dr), Math.abs(dc)), sr = Math.sign(dr), sc = Math.sign(dc);
    return Array.from({ length: n + 1 }, (_, i) => [a[0] + sr * i, a[1] + sc * i]);
  }
  const texto = (cs) => cs.map(([r, c]) => filas[r][c]).join("");
  const cargar = () => { try { return JSON.parse(localStorage.getItem(GUARDA)) || { h: {}, p: [] }; } catch (_) { return { h: {}, p: [] }; } };

  function montar(el, reiniciar) {
    if (reiniciar) localStorage.removeItem(GUARDA);
    const guardado = cargar();
    const hallada = D.palabras.map(() => false);
    const colorCelda = new Map(), conPalabra = new Set();
    let sel = [], modo = null, inicio = null, terminado = false, elegida = null, verTodas = false;
    const pistaN = {}, verUna = new Set();
    const slotsInfo = []; let letrasSueltas = []; const puestas = new Set(guardado.p || []);
    const colores = D.palabras.map((_, i) => `hsl(${Math.round(i * 360 / 22)} 62% 46%)`);

    el.innerHTML = `
      <div class="barra"><button class="atras" id="atras">← Menü</button><h2>Kreuzworträtsel</h2>
        <button class="ico-btn" id="b-ayuda" title="Anleitung / Instrucciones">❓</button><span class="cont" id="cont">0 / 22</span></div>
      <p class="instr" id="instr">Finde <b>22 Wörter</b> · Encuentra 22 palabras. Wische mit dem Finger oder tippe die Buchstaben an.</p>
      <div class="acciones"><button class="btn pq" id="b-hilfe">💡 Hilfe · Pista</button><button class="btn pq claro" id="b-anleitung">❓ Anleitung · Instrucciones</button><button class="btn pq reset" id="b-reset">↺ Reset</button><div class="th vacio" id="th" aria-live="polite">🎄 <span>Hier erscheint die Übersetzung · Aquí aparece la traducción</span></div></div>
      <div class="panel-hilfe" id="panel-hilfe" hidden>
        <p>Hilfe · Pista</p>
        <button class="btn pq" id="h-trad">🌐 Wörter auf Spanisch · Traducir palabras</button>
        <button class="btn pq" id="h-letra">🔆 Ein Buchstabe leuchtet · Iluminar una letra</button>
        <small>Tippe zuerst auf ein Wort in der Liste. Toca antes una palabra de la lista para elegirla.</small></div>
      <div class="juego">
        <div class="col-tablero"><div class="tablero" id="tablero" style="--n:${C}">${filas.map((f, r) => f.map((t, c) =>
          `<div class="cel${t.length > 1 ? " doble" : ""}" data-i="${r * C + c}">${t}</div>`).join("")).join("")}</div></div>
        <div class="col-lado">
          <details class="lista" id="lista" open><summary>Wörter <span id="cont2">0/22</span></summary>
            <ol id="palabras">${D.palabras.map((p, i) => `<li data-i="${i}"><span class="w">${p}</span><span class="es"> · ${D.es[i]}</span></li>`).join("")}</ol></details>
          <div class="solucion cerrada" id="solucion"><h3>Lösung</h3><p class="ayuda" id="ayuda">🔒 Finde alle 22 Wörter. · Encuentra las 22 palabras para abrir esta zona.</p><div id="frase"></div><p class="trad" id="frase-es" hidden></p></div>
        </div>
      </div>
      <div class="fin" id="fin" hidden></div>`;

    const tablero = el.querySelector("#tablero"), cel = [...tablero.children];
    const lista = el.querySelector("#palabras");
    const fr = el.querySelector("#frase");
    D.frase.forEach((linea) => {
      const l = document.createElement("div"); l.className = "linea-frase";
      linea.forEach((pal) => {
        const g = document.createElement("span"); g.className = "pal";
        if (pal === "." || pal === "!") { g.className = "signo"; g.textContent = pal; }
        else [...pal].forEach((ch) => { const s = document.createElement("span"); s.className = "slot"; g.append(s); slotsInfo.push({ el: s, letra: ch }); });
        l.append(g);
      });
      fr.append(l);
    });

    const guardar = () => {
      const h = {}; hallada.forEach((v, i) => { if (v) h[i] = ubic[i].length ? hCeldas[i] : []; });
      localStorage.setItem(GUARDA, JSON.stringify({ h, p: [...puestas], pi: pistaN, vt: verTodas, vu: [...verUna], el: elegida, ul: ultima }));
    };
    const hCeldas = {};
    let ultima = (guardado.ul != null) ? guardado.ul : null;
    // Palabra recién encontrada: su traducción queda junto a «Instrucciones» hasta que se encuentre otra
    const verUltima = (nueva) => {
      const th = el.querySelector("#th"); if (ultima == null) return; th.classList.remove("vacio");
      th.innerHTML = `<b>🎄 ${D.palabras[ultima]}</b><span> = ${D.es[ultima]}</span>`;
      if (nueva) { th.classList.remove("nueva"); void th.offsetWidth; th.classList.add("nueva"); }
    };
    function efecto(celdas) {
      let cx = 0, cy = 0;
      celdas.forEach((k) => { const b = cel[k].getBoundingClientRect(); cx += b.left + b.width / 2; cy += b.top + b.height / 2; });
      cx /= celdas.length; cy /= celdas.length;
      celdas.forEach((k) => { cel[k].classList.remove("brilla"); void cel[k].offsetWidth; cel[k].classList.add("brilla"); });
      const emo = ["❄️", "✨", "⭐", "🎄", "🔔", "🎁", "❄️", "✨"];
      for (let n = 0; n < 22; n++) {
        const p = document.createElement("span"); p.className = "chispa"; p.textContent = emo[n % emo.length];
        const a = Math.random() * Math.PI * 2, d = 50 + Math.random() * 110;
        p.style.cssText = `left:${cx}px;top:${cy}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d - 40}px;--r:${(Math.random() * 360 - 180) | 0}deg;font-size:${14 + (Math.random() * 14 | 0)}px`;
        document.body.appendChild(p); setTimeout(() => p.remove(), 1500);
      }
    }
    const pintarSel = () => { cel.forEach((c) => c.classList.remove("sel")); sel.forEach(([r, c]) => cel[r * C + c].classList.add("sel")); };
    const limpiar = () => { sel = []; modo = null; inicio = null; pintarSel(); };

    function marcar(i, celdas, silencio) {
      hallada[i] = true; hCeldas[i] = celdas;
      celdas.forEach((k) => { colorCelda.set(k, colores[i]); conPalabra.add(k); const c = cel[k]; c.classList.add("hall"); c.classList.remove("pista"); c.style.setProperty("--w", colores[i]); });
      const li = lista.querySelector(`li[data-i="${i}"]`); li.classList.add("ok"); li.style.setProperty("--w", colores[i]);
      if (elegida === i) elegida = null;
      const n = hallada.filter(Boolean).length;
      el.querySelector("#cont").textContent = `${n} / 22`; el.querySelector("#cont2").textContent = `${n}/22`;
      if (!silencio) { ultima = i; guardar(); verUltima(true); if (navigator.vibrate) navigator.vibrate(30); efecto(celdas); Musica.campanilla(); }
      if (n === 22) todas(silencio);
    }
    function comprobar() {
      const t = texto(sel), inv = texto([...sel].reverse());
      const i = D.palabras.findIndex((p, k) => !hallada[k] && (limpia(p) === t || limpia(p) === inv));
      if (i < 0) return false;
      marcar(i, sel.map(([r, c]) => r * C + c), false);
      return true;
    }
    function todas(silencio) {
      terminado = true;
      el.querySelector("#lista").open = false;
      el.querySelector("#instr").innerHTML = "🎉 <b>Alle 22 Wörter gefunden!</b> Toca las letras doradas: cada una va a su sitio en la frase de abajo.";
      letrasSueltas = [];
      cel.forEach((c, k) => { if (!conPalabra.has(k)) { c.classList.add("suelta"); letrasSueltas.push(k); } });
      const sol = el.querySelector("#solucion"); sol.classList.remove("cerrada");
      el.querySelector("#ayuda").textContent = "Tippe auf die gelben Buchstaben. · Toca cada letra dorada del tablero.";
      if (!silencio) sol.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    function colocar(k, rapido) {
      const c = cel[k]; if (!c.classList.contains("suelta") || c.classList.contains("usada")) return;
      const antes = letrasSueltas.slice(0, letrasSueltas.indexOf(k)).reduce((s, x) => s + tok(x).length, 0);
      const t = tok(k);
      c.classList.add("usada"); puestas.add(k); guardar();
      const rc = c.getBoundingClientRect();
      [...t].forEach((ch, j) => {
        const s = slotsInfo[antes + j]; if (!s) return;
        const llegar = (() => { let hecho = false; return () => { if (hecho) return; hecho = true; s.el.textContent = ch; s.el.classList.add("puesta"); fin(!rapido); }; })();
        if (rapido) { llegar(); return; }
        const rs = s.el.getBoundingClientRect();
        const v = document.createElement("div"); v.className = "volando"; v.textContent = ch;
        Object.assign(v.style, { left: rc.left + "px", top: rc.top + "px", width: rc.width + "px", height: rc.height + "px" });
        document.body.append(v);
        const a = v.animate([{ transform: "translate(0,0) scale(1)" },
          { transform: `translate(${(rs.left - rc.left) / 2}px,${(rs.top - rc.top) / 2 - 30}px) scale(1.5)`, offset: 0.5 },
          { transform: `translate(${rs.left - rc.left + (rs.width - rc.width) / 2}px,${rs.top - rc.top + (rs.height - rc.height) / 2}px) scale(${rs.width / rc.width})` }],
          { duration: 650, easing: "ease-in-out" });
        const fin2 = () => { v.remove(); llegar(); };
        a.onfinish = fin2; setTimeout(fin2, 900);
      });
    }
    function fin(celebrar) {
      if (slotsInfo.every((s) => s.el.classList.contains("puesta"))) {
        const f = el.querySelector("#fin"); f.hidden = false;
        f.innerHTML = `<p>🎄 <b>Fröhliche Weihnacht!</b> 🎄</p><button class="btn" id="otra">↻ Von vorn · Empezar de nuevo</button>`;
        const t = el.querySelector("#frase-es"); t.hidden = false; t.textContent = "🌐 " + D.frase_es;
        el.querySelector("#solucion").classList.add("completa");
        if (celebrar && !f.dataset.celebrado) { f.dataset.celebrado = "1"; Victoria.lanzar(); Musica.victoria(); setTimeout(() => t.scrollIntoView({ block: "center", behavior: "smooth" }), 300); }
        f.querySelector("#otra").onclick = () => { if (confirm("Von vorn? · ¿Empezar de nuevo?")) montar(el, true); };
      }
    }

    // --- ayudas ---
    const mostrarTrad = () => lista.querySelectorAll("li").forEach((li) => li.classList.toggle("trad", verTodas || verUna.has(+li.dataset.i)));
    lista.addEventListener("click", (e) => {
      const li = e.target.closest("li"); if (!li) return; const i = +li.dataset.i;
      if (hallada[i]) return;
      elegida = elegida === i ? null : i;
      lista.querySelectorAll("li").forEach((x) => x.classList.toggle("elegida", +x.dataset.i === elegida));
      if (elegida !== null) verUna.add(i); mostrarTrad(); guardar();
    });
    const alt = (id) => { const p = el.querySelector("#panel-hilfe"); if (id === "panel") p.hidden = !p.hidden; };
    el.querySelector("#b-hilfe").onclick = () => alt("panel");
    el.querySelector("#b-anleitung").onclick = () => Ayuda.abrir("cruci");
    el.querySelector("#b-reset").onclick = () => { if (confirm("Alles von vorn? · ¿Borrar el progreso y empezar de nuevo?")) montar(el, true); };
    el.querySelector("#b-ayuda").onclick = () => Ayuda.abrir("cruci");
    el.querySelector("#h-trad").onclick = (ev) => { verTodas = !verTodas; Victoria.pulsar(ev.currentTarget, verTodas); el.querySelector("#lista").open = true; mostrarTrad(); guardar(); };
    el.querySelector("#h-letra").onclick = () => {
      if (terminado) return;
      let i = elegida !== null && !hallada[elegida] ? elegida : hallada.findIndex((h) => !h);
      if (i < 0) return;
      const n = pistaN[i] || 0, cs = ubic[i];
      if (n < cs.length) { cel[cs[n]].classList.add("pista"); pistaN[i] = n + 1; }
      verUna.add(i); elegida = i; mostrarTrad(); guardar();
      lista.querySelectorAll("li").forEach((x) => x.classList.toggle("elegida", +x.dataset.i === i));
      cel[cs[Math.min(n, cs.length - 1)]].scrollIntoView({ block: "nearest", behavior: "smooth" });
    };

    // --- puntero ---
    const celdaDe = (e) => {
      const rc = tablero.getBoundingClientRect();
      const c = Math.floor((e.clientX - rc.left) / rc.width * C), r = Math.floor((e.clientY - rc.top) / rc.height * R);
      return (r < 0 || c < 0 || r >= R || c >= C) ? null : [r, c];
    };
    const adyacente = (a, b) => Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])) === 1;
    tablero.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      const p = celdaDe(e); if (!p) return;
      if (terminado) { colocar(p[0] * C + p[1], false); return; }
      const ult = sel[sel.length - 1];
      if (sel.length >= 1 && modo === "toque" && adyacente(ult, p)) {
        const prueba = [...sel, p], l = celdasLinea(prueba[0], p);
        if (l && l.length === prueba.length) { sel = prueba; pintarSel(); if (comprobar()) limpiar(); return; }
      }
      if (sel.length === 1 && modo === "toque" && sel[0][0] === p[0] && sel[0][1] === p[1]) { limpiar(); return; }
      sel = [p]; inicio = p; modo = "arrastre"; pintarSel();
      try { tablero.setPointerCapture(e.pointerId); } catch (_) {}
    });
    tablero.addEventListener("pointermove", (e) => {
      if (modo !== "arrastre" || terminado) return;
      const p = celdaDe(e); if (!p) return;
      const l = celdasLinea(inicio, p); if (l) { sel = l; pintarSel(); }
    });
    tablero.addEventListener("pointerup", () => {
      if (modo !== "arrastre") return;
      if (sel.length === 1) { modo = "toque"; return; }
      if (comprobar()) limpiar();
      else { tablero.classList.add("mal"); setTimeout(() => tablero.classList.remove("mal"), 300); limpiar(); }
    });
    tablero.addEventListener("pointercancel", () => { if (modo === "arrastre") limpiar(); });
    el.querySelector("#atras").onclick = () => { location.hash = "#/"; };

    // --- restaurar el progreso guardado ---
    verUltima(false);
    if (guardado.vt) el.querySelector("#h-trad").classList.add("activo");
    Object.entries(guardado.h || {}).forEach(([i, cs]) => { if (cs && cs.length) marcar(+i, cs, true); });
    if (terminado) [...puestas].forEach((k) => colocar(k, true));
    else Object.entries(guardado.pi || {}).forEach(([i, n]) => { if (!hallada[i]) { pistaN[i] = n; ubic[i].slice(0, n).forEach((k) => cel[k].classList.add("pista")); } });
    verTodas = !!guardado.vt; (guardado.vu || []).forEach((i) => verUna.add(i));
    if (guardado.el != null && !hallada[guardado.el]) { elegida = guardado.el; lista.querySelector(`li[data-i="${elegida}"]`).classList.add("elegida"); }
    if (verTodas) el.querySelector("#lista").open = !terminado;
    mostrarTrad();
  }
  return { montar, filas, ubic };
})();
