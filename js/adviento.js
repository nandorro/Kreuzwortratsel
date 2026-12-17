// Adventskalender: diciembre de 2026 (empieza en martes). Se toca un número y se lee lo que hay detrás.
const Adviento = (() => {
  const A = window.ADVIENTO;
  const abiertas = () => JSON.parse(localStorage.getItem("kw_abiertas") || "[]");
  function montar(el) {
    const hechas = new Set(abiertas());
    const primero = 1; // 1 de diciembre de 2026 = martes → una casilla vacía antes (lunes primero)
    const huecos = 1;
    let cel = "";
    for (let i = 0; i < huecos; i++) cel += `<span class="hueco"></span>`;
    for (let d = 1; d <= 31; d++) {
      const hay = !!A[d];
      cel += `<button class="dia ${d <= 24 ? "puerta" : "fuera"} ${hay ? "con" : ""} ${hechas.has(d) ? "abierta" : ""}" data-d="${d}" ${d > 24 ? "disabled" : ""}>
        <span class="num">${d}</span></button>`;
    }
    el.innerHTML = `
      <div class="barra"><button class="atras" id="atras">← Menú</button><h2>Adventskalender</h2><span class="cont">${hechas.size} / 24</span></div>
      <p class="instr">Dezember 2026 · Toca un número para leer lo que hay detrás de la puerta.</p>
      <div class="mes"><div class="semana">${["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].map((s) => `<b>${s}</b>`).join("")}</div>
        <div class="dias">${cel}</div></div>
      <div class="modal" id="modal" hidden><div class="papel" id="papel" role="dialog" aria-modal="true"></div></div>`;
    el.querySelector("#atras").onclick = () => { location.hash = "#/"; };
    const modal = el.querySelector("#modal"), papel = el.querySelector("#papel");
    const cerrar = () => { modal.hidden = true; };
    modal.addEventListener("pointerdown", (e) => { if (e.target === modal) cerrar(); });
    document.onkeydown = (e) => { if (e.key === "Escape") cerrar(); };
    el.querySelectorAll(".puerta").forEach((b) => b.onclick = () => {
      const d = +b.dataset.d, h = A[d];
      if (h) {
        hechas.add(d); localStorage.setItem("kw_abiertas", JSON.stringify([...hechas])); b.classList.add("abierta");
        papel.className = "papel " + h.color;
        papel.innerHTML = `<button class="cerrar" aria-label="Cerrar">✕</button><div class="n">${d}</div>
          ${h.premio ? `<div class="premio">🏆 ${h.premio}</div>` : ""}${h.titulo ? `<h3>${h.titulo}</h3>` : ""}${h.texto.map((p) => `<p>${p}</p>`).join("")}`;
      } else {
        papel.className = "papel verde";
        papel.innerHTML = `<button class="cerrar" aria-label="Cerrar">✕</button><div class="n">${d}</div><h3>Diese Tür bleibt noch zu 🎁</h3><p>Hinter diesem Türchen gibt es noch nichts zu lesen.</p>`;
      }
      papel.querySelector(".cerrar").onclick = cerrar;
      modal.hidden = false;
    });
  }
  return { montar };
})();
