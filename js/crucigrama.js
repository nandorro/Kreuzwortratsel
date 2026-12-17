// Sopa de letras (Kreuzworträtsel): arrastrar con dedo o ratón, o tocar letra a letra.
const Cruci = (() => {
  const D = window.CRUCI;
  const DIRS = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];

  const filas = D.filas.map((f) => { const p = f.split("|"); return [...[...p[0]], ...p.slice(1)]; });
  const R = filas.length, C = filas[0].length;
  const limpia = (w) => w.replace(/ /g, "");

  // letras sueltas esperadas (sin contar las de las palabras): se calculan buscando las 22 palabras
  function colocar() {
    const usadas = new Set();
    D.palabras.forEach((pal) => {
      const w = [...limpia(pal)];
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) for (const [dr, dc] of DIRS) {
        const cs = [];
        let pos = 0, ok = true, rr = r, cc = c;
        while (pos < w.length) {
          if (rr < 0 || cc < 0 || rr >= R || cc >= C) { ok = false; break; }
          const t = filas[rr][cc];
          if (t !== w.slice(pos, pos + t.length).join("")) { ok = false; break; }
          cs.push([rr, cc]); pos += t.length; rr += dr; cc += dc;
        }
        if (ok) cs.forEach(([a, b]) => usadas.add(a * C + b));
      }
    });
    return usadas;
  }

  function celdasLinea(a, b) { // celdas en línea recta entre a y b (o null si no están alineadas)
    const dr = b[0] - a[0], dc = b[1] - a[1];
    if (dr !== 0 && dc !== 0 && Math.abs(dr) !== Math.abs(dc)) return null;
    const n = Math.max(Math.abs(dr), Math.abs(dc));
    const sr = Math.sign(dr), sc = Math.sign(dc);
    return Array.from({ length: n + 1 }, (_, i) => [a[0] + sr * i, a[1] + sc * i]);
  }
  const texto = (cs) => cs.map(([r, c]) => filas[r][c]).join("");

  function montar(el) {
    const hallada = D.palabras.map(() => false);
    const colorCelda = new Map();          // índice celda -> color de la palabra
    const conPalabra = new Set();          // celdas que pertenecen a alguna palabra encontrada
    let sel = [], modo = null, inicio = null, terminado = false;
    const slotsInfo = [];                  // por cada letra de la frase: {el, letra}
    let letrasSueltas = [];                // celdas sueltas en orden de lectura (con su nº de letras)

    el.innerHTML = `
      <div class="barra"><button class="atras" id="atras">← Menú</button><h2>Kreuzworträtsel</h2><span class="cont" id="cont">0 / 22</span></div>
      <p class="instr" id="instr">Encuentra <b>22 palabras</b> sobre Weihnachten. Arrastra el dedo (o el ratón) sobre las letras, o tócalas una a una.</p>
      <div class="juego">
        <div class="col-tablero">
          <div class="tablero" id="tablero" style="--n:${C}">${filas.map((f, r) => f.map((t, c) =>
            `<div class="cel${t.length > 1 ? " doble" : ""}" data-i="${r * C + c}">${t}</div>`).join("")).join("")}</div>
        </div>
        <div class="col-lado">
          <details class="lista" id="lista" open><summary>Wörter <span id="cont2">0/22</span></summary>
            <ol id="palabras">${D.palabras.map((p, i) => `<li data-i="${i}">${p}</li>`).join("")}</ol></details>
          <div class="solucion cerrada" id="solucion"><h3>Lösung</h3><p class="ayuda" id="ayuda">🔒 Encuentra las 22 palabras para abrir esta zona.</p><div id="frase"></div></div>
        </div>
      </div>
      <div class="fin" id="fin" hidden></div>`;

    const tablero = el.querySelector("#tablero");
    const cel = [...tablero.children];
    const colores = D.palabras.map((_, i) => `hsl(${Math.round(i * 360 / 22)} 62% 46%)`);

    // zona de abajo: una casilla por letra
    const fr = el.querySelector("#frase");
    D.frase.forEach((linea) => {
      const l = document.createElement("div"); l.className = "linea-frase";
      linea.forEach((pal) => {
        const g = document.createElement("span"); g.className = "pal";
        if (pal === "." || pal === "!") { g.className = "signo"; g.textContent = pal; }
        else [...pal].forEach((ch) => {
          const s = document.createElement("span"); s.className = "slot"; s.dataset.l = ch; g.append(s);
          slotsInfo.push({ el: s, letra: ch });
        });
        l.append(g);
      });
      fr.append(l);
    });

    function pintarSel() {
      cel.forEach((c) => c.classList.remove("sel"));
      sel.forEach(([r, c]) => cel[r * C + c].classList.add("sel"));
    }
    function limpiar() { sel = []; modo = null; inicio = null; pintarSel(); }

    function comprobar() {
      const t = texto(sel);
      const invCeldas = texto([...sel].reverse());
      const i = D.palabras.findIndex((p, k) => !hallada[k] && (limpia(p) === t || limpia(p) === invCeldas));
      if (i < 0) return false;
      hallada[i] = true;
      sel.forEach(([r, c]) => { const k = r * C + c; colorCelda.set(k, colores[i]); conPalabra.add(k); });
      cel.forEach((c, k) => { if (colorCelda.has(k)) { c.classList.add("hall"); c.style.setProperty("--w", colorCelda.get(k)); } });
      const li = el.querySelector(`#palabras li[data-i="${i}"]`); li.classList.add("ok"); li.style.setProperty("--w", colores[i]);
      const n = hallada.filter(Boolean).length;
      el.querySelector("#cont").textContent = `${n} / 22`; el.querySelector("#cont2").textContent = `${n}/22`;
      if (navigator.vibrate) navigator.vibrate(30);
      if (n === 22) todas();
      return true;
    }

    function todas() {
      terminado = true;
      el.querySelector("#lista").open = false;
      el.querySelector("#instr").innerHTML = "🎉 <b>Alle 22 Wörter gefunden!</b> Las letras sueltas se han iluminado: tócalas y cada una irá a su sitio en la frase de abajo.";
      letrasSueltas = [];
      cel.forEach((c, k) => { if (!conPalabra.has(k)) { c.classList.add("suelta"); letrasSueltas.push(k); } });
      const sol = el.querySelector("#solucion"); sol.classList.remove("cerrada");
      el.querySelector("#ayuda").textContent = "Toca cada letra dorada del tablero.";
      sol.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    // Una letra suelta va a su casilla; el orden es de arriba abajo y de izquierda a derecha.
    function colocarSuelta(k) {
      const c = cel[k]; if (!c.classList.contains("suelta") || c.classList.contains("usada")) return;
      const antes = letrasSueltas.slice(0, letrasSueltas.indexOf(k)).reduce((s, x) => s + filas[Math.floor(x / C)][x % C].length, 0);
      const t = filas[Math.floor(k / C)][k % C];
      c.classList.add("usada");
      const rc = c.getBoundingClientRect();
      [...t].forEach((ch, j) => {
        const s = slotsInfo[antes + j]; if (!s) return;
        const rs = s.el.getBoundingClientRect();
        const v = document.createElement("div"); v.className = "volando"; v.textContent = ch;
        Object.assign(v.style, { left: rc.left + "px", top: rc.top + "px", width: rc.width + "px", height: rc.height + "px" });
        document.body.append(v);
        const a = v.animate([{ transform: "translate(0,0) scale(1)" },
          { transform: `translate(${(rs.left - rc.left) / 2}px,${(rs.top - rc.top) / 2 - 30}px) scale(1.5)`, offset: 0.5 },
          { transform: `translate(${rs.left - rc.left + (rs.width - rc.width) / 2}px,${rs.top - rc.top + (rs.height - rc.height) / 2}px) scale(${rs.width / rc.width})` }],
          { duration: 650, easing: "ease-in-out" });
        let hecho = false;
        const llegar = () => { if (hecho) return; hecho = true; v.remove(); s.el.textContent = ch; s.el.classList.add("puesta"); chequearFin(); };
        a.onfinish = llegar; setTimeout(llegar, 900);
      });
    }
    function chequearFin() {
      if (slotsInfo.every((s) => s.el.classList.contains("puesta"))) {
        const f = el.querySelector("#fin"); f.hidden = false;
        f.innerHTML = `<p>🎄 <b>Fröhliche Weihnacht!</b> 🎄</p><button class="btn" id="otra">↻ Von vorn</button>`;
        el.querySelector("#solucion").classList.add("completa");
        f.querySelector("#otra").onclick = () => montar(el);
      }
    }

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
      if (terminado) { colocarSuelta(p[0] * C + p[1]); return; }
      const ult = sel[sel.length - 1];
      // continuar una cadena tocando letra a letra
      if (sel.length >= 1 && modo === "toque" && adyacente(ult, p)) {
        const prueba = [...sel, p];
        if (celdasLinea(prueba[0], p) && celdasLinea(prueba[0], p).length === prueba.length) {
          sel = prueba; pintarSel();
          if (comprobar()) limpiar();
          return;
        }
      }
      if (sel.length === 1 && modo === "toque" && sel[0][0] === p[0] && sel[0][1] === p[1]) { limpiar(); return; }
      sel = [p]; inicio = p; modo = "arrastre"; pintarSel();
      try { tablero.setPointerCapture(e.pointerId); } catch (_) {}
    });
    tablero.addEventListener("pointermove", (e) => {
      if (modo !== "arrastre" || terminado) return;
      const p = celdaDe(e); if (!p) return;
      const l = celdasLinea(inicio, p);
      if (l) { sel = l; pintarSel(); }
    });
    const soltar = () => {
      if (modo !== "arrastre") return;
      if (sel.length === 1) { modo = "toque"; return; }          // un solo toque: queda como inicio de cadena
      if (comprobar()) limpiar();
      else { tablero.classList.add("mal"); setTimeout(() => tablero.classList.remove("mal"), 300); limpiar(); }
    };
    tablero.addEventListener("pointerup", soltar);
    tablero.addEventListener("pointercancel", () => { if (modo === "arrastre") limpiar(); });
    el.querySelector("#atras").onclick = () => { location.hash = "#/"; };
  }
  return { montar, filas, colocar, DIRS };
})();
