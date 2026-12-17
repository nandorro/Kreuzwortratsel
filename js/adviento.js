// Adventskalender: diciembre de 2026. Cada puerta se abre cuando llega su día. Se guarda lo que ya has leído.
const Adviento = (() => {
  const A = window.ADVIENTO, ES = window.ADVIENTO_ES;
  const abiertas = () => { try { return JSON.parse(localStorage.getItem("kw_abiertas")) || []; } catch (_) { return []; } };
  // "hoy" real; con ?hoy=2026-12-24 en la dirección se puede probar otro día
  function hoy() {
    const q = new URLSearchParams(location.search).get("hoy");
    return q ? new Date(q + "T12:00:00") : new Date();
  }
  const llegado = (d) => hoy() >= new Date(2026, 11, d);

  function montar(el) {
    const hechas = new Set(abiertas());
    let cel = `<span class="hueco"></span>`; // el 1 de diciembre de 2026 es martes
    for (let d = 1; d <= 31; d++) {
      const puerta = d <= 24, cerrada = puerta && !llegado(d);
      cel += `<button class="dia ${puerta ? "puerta" : "fuera"} ${cerrada ? "cerrada" : ""} ${hechas.has(d) ? "abierta" : ""}" data-d="${d}" ${puerta ? "" : "disabled"}>
        <span class="num">${d}</span>${cerrada ? '<span class="cand">🔒</span>' : ""}</button>`;
    }
    el.innerHTML = `
      <div class="barra"><button class="atras" id="atras">← Menü</button><h2>Adventskalender</h2>
        <button class="ico-btn" id="b-ayuda" title="Anleitung / Instrucciones">❓</button><span class="cont" id="cont">${hechas.size} / 24</span></div>
      <p class="instr">Dezember 2026 · Tippe auf eine Zahl. Cada día se abre una puerta nueva.</p>
      <div class="acciones"><button class="btn pq claro" id="b-anleitung">❓ Anleitung · Instrucciones</button></div>
      <div class="mes"><div class="semana">${["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].map((s) => `<b>${s}</b>`).join("")}</div>
        <div class="dias">${cel}</div></div>
      <div class="modal" id="modal" hidden><div class="papel" id="papel" role="dialog" aria-modal="true"></div></div>`;
    el.querySelector("#atras").onclick = () => { location.hash = "#/"; };
    el.querySelector("#b-ayuda").onclick = el.querySelector("#b-anleitung").onclick = () => Ayuda.abrir("adviento");
    const modal = el.querySelector("#modal"), papel = el.querySelector("#papel");
    const cerrar = () => { modal.hidden = true; localStorage.removeItem("kw_puerta"); localStorage.removeItem("kw_trad"); };
    modal.addEventListener("pointerdown", (e) => { if (e.target === modal) cerrar(); });
    document.onkeydown = (e) => { if (e.key === "Escape") cerrar(); };

    function abrir(d) {
      const h = A[d];
      if (!llegado(d)) {
        papel.className = "papel rojo";
        papel.innerHTML = `<button class="cerrar" aria-label="Cerrar">✕</button><div class="n">${d}</div><h3>Noch nicht! 🔒</h3>
          <p>Diese Tür ist am <b>${d}. Dezember</b> offen. Komm dann wieder!</p><p class="es-t">Esta puerta se abre el ${d} de diciembre. ¡Vuelve ese día!</p>`;
        papel.querySelector(".cerrar").onclick = cerrar; modal.hidden = false; return;
      }
      hechas.add(d); localStorage.setItem("kw_abiertas", JSON.stringify([...hechas])); localStorage.setItem("kw_puerta", d);
      el.querySelector(`.dia[data-d="${d}"]`).classList.add("abierta"); el.querySelector("#cont").textContent = `${hechas.size} / 24`;
      papel.className = "papel " + h.color;
      papel.innerHTML = `<button class="cerrar" aria-label="Cerrar">✕</button><div class="n">${d}</div>
        ${h.premio ? `<div class="premio">🏆 ${h.premio}</div>` : ""}${h.nuevo ? `<div class="premio nuevo">✨ Neue Geschichte für diese Tür · Cuento nuevo para esta puerta</div>` : ""}
        ${h.titulo ? `<h3>${h.titulo}</h3>` : ""}${h.texto.map((p) => `<p>${p}</p>`).join("")}
        <button class="btn pq pista-btn" id="b-pista">💡 Hilfe · Pista</button>
        <div class="es-t" id="es-t" hidden>${(ES[d] || []).map((p) => `<p>${p}</p>`).join("")}</div>`;
      papel.querySelector(".cerrar").onclick = cerrar;
      const t = papel.querySelector("#es-t"); t.hidden = localStorage.getItem("kw_trad") !== String(d);
      papel.querySelector("#b-pista").onclick = () => { t.hidden = !t.hidden; if (t.hidden) localStorage.removeItem("kw_trad"); else localStorage.setItem("kw_trad", d); };
      papel.scrollTop = 0; modal.hidden = false;
    }
    el.querySelectorAll(".puerta").forEach((b) => b.onclick = () => abrir(+b.dataset.d));
    const ultima = +localStorage.getItem("kw_puerta"); // tras refrescar, se vuelve a la puerta que estaba abierta
    if (ultima && llegado(ultima)) abrir(ultima);
  }
  return { montar };
})();
