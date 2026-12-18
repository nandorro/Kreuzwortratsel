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

  // A partir del 25 de diciembre de 2026 el calendario pasa a ser el Weihnachtskalender (25.12.–6.1.)
  const esNavidad = () => hoy() >= new Date(2026, 11, 25);
  const mismoDia = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

  function montarNav(el) {
    const N = window.NAVIDAD, K = (x) => "kw_nav_" + x;
    const lee = () => { try { return JSON.parse(localStorage.getItem(K("abiertas"))) || []; } catch (_) { return []; } };
    const hechas = new Set(lee()), ahora = hoy();
    const fecha = (n) => new Date(2026, 11, N[n].d + (N[n].m === 1 ? 31 : 0), 12);
    const vigente = (n) => mismoDia(fecha(n), ahora);
    let cel = `<span class="hueco"></span>`.repeat(4); // el 25.12.2026 es viernes
    N.forEach((h, n) => {
      const cerrada = !vigente(n);
      cel += `<button class="dia puerta ${cerrada ? "cerrada" : "vigente"} ${hechas.has(n) ? "abierta" : ""}" data-n="${n}">
        <span class="num">${h.d}</span>${h.m === 1 ? '<span class="mes-j">Jan</span>' : ""}${cerrada ? '<span class="cand">🔒</span>' : ""}</button>`;
    });
    el.classList.add("nav-cal");
    el.innerHTML = `
      <div class="barra"><button class="atras" id="atras">← Menü</button><h2>Weihnachtskalender</h2>
        <button class="ico-btn" id="b-ayuda" title="Anleitung / Instrucciones">❓</button><span class="cont" id="cont">${hechas.size} / ${N.length}</span></div>
      <p class="instr">25. Dezember – 6. Januar · Nur die Tür von heute ist offen. Solo está abierta la puerta de hoy.</p>
      <div class="fin-cal" id="fin-cal" hidden>🎉 <b>Alle Türen geöffnet! Frohe Weihnachten!</b> · ¡Todas las puertas abiertas!</div>
      <div class="acciones"><button class="btn pq claro" id="b-anleitung">❓ Anleitung · Instrucciones</button><button class="btn pq reset" id="b-reset">↺ Reset</button></div>
      <div class="mes"><div class="semana">${["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].map((x) => `<b>${x}</b>`).join("")}</div>
        <div class="dias">${cel}</div></div>
      <div class="modal" id="modal" hidden><div class="papel" id="papel" role="dialog" aria-modal="true"></div></div>`;
    el.querySelector("#atras").onclick = () => { location.hash = "#/"; };
    el.querySelector("#b-ayuda").onclick = el.querySelector("#b-anleitung").onclick = () => Ayuda.abrir("navidad");
    el.querySelector("#b-reset").onclick = () => {
      if (!confirm("Alle Türen wieder schließen? · ¿Cerrar todas las puertas y empezar de nuevo?")) return;
      ["abiertas", "puerta", "tr", "vo", "fin"].forEach((k) => localStorage.removeItem(K(k))); montar(el);
    };
    const modal = el.querySelector("#modal"), papel = el.querySelector("#papel");
    const cerrar = () => { modal.hidden = true; localStorage.removeItem(K("puerta")); };
    modal.addEventListener("pointerdown", (e) => { if (e.target === modal) cerrar(); });
    document.onkeydown = (e) => { if (e.key === "Escape") cerrar(); };
    const fin = () => { if (hechas.size === N.length) el.querySelector("#fin-cal").hidden = false; };

    function abrir(n) {
      const h = N[n], f = `${h.d}. ${h.m === 1 ? "Januar" : "Dezember"}`;
      if (!vigente(n)) {
        const pasado = fecha(n) < ahora;
        papel.className = "papel plata";
        papel.innerHTML = `<button class="cerrar" aria-label="Cerrar">✕</button><h3>${pasado ? "Schon vorbei! 🔒" : "Noch nicht! 🔒"}</h3>
          <p>${pasado ? `Diese Tür war nur am <b>${f}</b> offen.` : `Diese Tür ist am <b>${f}</b> offen. Komm dann wieder!`}</p>
          <p class="es-t">${pasado ? "Esta puerta solo se abría ese día." : "Esta puerta se abre ese día. ¡Vuelve entonces!"}</p>`;
        papel.querySelector(".cerrar").onclick = cerrar; modal.hidden = false; return;
      }
      hechas.add(n); localStorage.setItem(K("abiertas"), JSON.stringify([...hechas])); localStorage.setItem(K("puerta"), n);
      el.querySelector(`.dia[data-n="${n}"]`).classList.add("abierta"); el.querySelector("#cont").textContent = `${hechas.size} / ${N.length}`;
      papel.className = "papel " + (h.color === "verde" ? "oro" : "plata");
      papel.innerHTML = `<button class="cerrar" aria-label="Cerrar">✕</button><div class="cols">
        <div class="col-de">
          <div class="dnum"><span>${h.d}</span> ${f}</div>
          <h3>${h.titulo}</h3><p class="autor">${h.autor}</p>${h.texto.map((x) => `<p>${x}</p>`).join("")}
          <div class="acciones"><button class="btn pq" id="b-tr">🌐 Übersetzung · Traducción</button>
            <button class="btn pq" id="b-vo">🔤 Wortschatz · Vocabulario</button></div></div>
        <aside class="es-t" id="es-t" hidden>
          <div id="s-tr" hidden><h4>🇪🇸 Traducción</h4>${h.es.map((x) => `<p>${x}</p>`).join("")}</div>
          <div id="s-vo" hidden><h4>🔤 Wortschatz · B2</h4><div class="tabla-v"><table><thead><tr><th>Deutsch</th><th>Español</th></tr></thead><tbody>${
            h.vocab.map((r) => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join("")}</tbody></table></div></div>
        </aside></div>`;
      papel.querySelector(".cerrar").onclick = cerrar;
      const t = papel.querySelector("#es-t");
      const refresco = () => { const v = !papel.querySelector("#s-tr").hidden || !papel.querySelector("#s-vo").hidden; t.hidden = !v; papel.classList.toggle("con-es", v); };
      ["tr", "vo"].forEach((k) => {
        const b = papel.querySelector("#b-" + k), s = papel.querySelector("#s-" + k);
        const poner = (si) => { s.hidden = !si; b.classList.toggle("activo", si); localStorage.setItem(K(k), si ? "1" : "0"); refresco(); };
        poner(localStorage.getItem(K(k)) === "1");
        b.onclick = () => { const si = s.hidden; poner(si); Victoria.pulsar(b, si); };
      });
      papel.scrollTop = 0; modal.hidden = false;
      if (hechas.size === N.length) {
        fin();
        if (!localStorage.getItem(K("fin"))) { localStorage.setItem(K("fin"), "1"); Victoria.lanzar(); Musica.victoria(); }
      }
    }
    fin();
    el.querySelectorAll(".puerta").forEach((b) => b.onclick = () => { Musica.puerta(vigente(+b.dataset.n)); abrir(+b.dataset.n); });
    const ult = localStorage.getItem(K("puerta"));
    if (ult !== null && vigente(+ult)) abrir(+ult);
  }

  function montar(el) {
    el.classList.remove("nav-cal");
    if (esNavidad()) return montarNav(el);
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
      <div class="fin-cal" id="fin-cal" hidden>🎉 <b>Alle 24 Türen geöffnet! Frohe Weihnachten!</b> · ¡Las 24 puertas abiertas! ¡Feliz Navidad!</div>
      <div class="acciones"><button class="btn pq claro" id="b-anleitung">❓ Anleitung · Instrucciones</button><button class="btn pq reset" id="b-reset">↺ Reset</button></div>
      <div class="mes"><div class="semana">${["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].map((s) => `<b>${s}</b>`).join("")}</div>
        <div class="dias">${cel}</div></div>
      <div class="modal" id="modal" hidden><div class="papel" id="papel" role="dialog" aria-modal="true"></div></div>`;
    el.querySelector("#atras").onclick = () => { location.hash = "#/"; };
    el.querySelector("#b-ayuda").onclick = el.querySelector("#b-anleitung").onclick = () => Ayuda.abrir("adviento");
    el.querySelector("#b-reset").onclick = () => {
      if (!confirm("Alle Türen wieder schließen? · ¿Cerrar todas las puertas y empezar de nuevo?")) return;
      ["kw_abiertas", "kw_puerta", "kw_trad", "kw_cal_fin"].forEach((k) => localStorage.removeItem(k)); montar(el);
    };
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
      const G = (window.ADVIENTO_GRAM || {})[d] || { verbos: [], gram: [] };
      papel.className = "papel " + (h.color === "verde" ? "verde" : "rojo");
      papel.innerHTML = `<button class="cerrar" aria-label="Cerrar">✕</button><div class="cols">
        <div class="col-de">
          ${h.premio ? `<div class="premio">🏆 ${h.premio}</div>` : ""}${h.nuevo ? `<div class="premio nuevo">✨ Neue Geschichte für diese Tür · Cuento nuevo para esta puerta</div>` : ""}
          <div class="dnum"><span>${d}</span> ${d}. Dezember</div>
          ${h.titulo ? `<h3>${h.titulo}</h3>` : ""}${h.texto.map((p) => `<p>${p}</p>`).join("")}
          <button class="btn pq pista-btn" id="b-pista">🌐 Übersetzung · Traducción</button></div>
        <aside class="es-t" id="es-t" hidden>
          <h4>🇪🇸 Traducción</h4>${(ES[d] || []).map((p) => `<p>${p}</p>`).join("")}
          <h4>🔤 Verbos de esta historia</h4>
          <div class="tabla-v"><table><thead><tr><th>En el texto</th><th>Infinitivo</th><th>Forma</th><th>Significado</th></tr></thead><tbody>
            ${G.verbos.map((v) => `<tr><td><b>${v[0]}</b></td><td>${v[1]}</td><td>${v[2]}</td><td>${v[3]}</td></tr>`).join("")}</tbody></table></div>
          <h4>📘 Gramática principal</h4><ul>${G.gram.map((x) => `<li>${x}</li>`).join("")}</ul>
        </aside></div>`;
      papel.querySelector(".cerrar").onclick = cerrar;
      const t = papel.querySelector("#es-t");
      const abrirES = (si) => { t.hidden = !si; papel.classList.toggle("con-es", si); if (si) localStorage.setItem("kw_trad", d); else localStorage.removeItem("kw_trad"); };
      abrirES(localStorage.getItem("kw_trad") === String(d));
      const bp = papel.querySelector("#b-pista"); bp.classList.toggle("activo", !t.hidden);
      bp.onclick = () => { const si = t.hidden; abrirES(si); Victoria.pulsar(bp, si); };
      papel.scrollTop = 0; modal.hidden = false;
      if (hechas.size === 24) {
        el.querySelector("#fin-cal").hidden = false;
        if (!localStorage.getItem("kw_cal_fin")) { localStorage.setItem("kw_cal_fin", "1"); Victoria.lanzar(); Musica.victoria(); }
      }
    }
    if (hechas.size === 24) el.querySelector("#fin-cal").hidden = false;
    el.querySelectorAll(".puerta").forEach((b) => b.onclick = () => { Musica.puerta(llegado(+b.dataset.d)); abrir(+b.dataset.d); });
    const ultima = +localStorage.getItem("kw_puerta"); // tras refrescar, se vuelve a la puerta que estaba abierta
    if (ultima && llegado(ultima)) abrir(ultima);
  }
  return { montar, esNavidad };
})();
