// Páginas de tradiciones: dibujo + texto alemán con botones de traducción, gramática y vocabulario.
const Tema = (() => {
  const GUARDA = (id) => "kw_tema_" + id;
  function montar(el, id) {
    const T = window.TEMAS[id]; if (!T) { location.hash = "#/"; return; }
    const g = (localStorage.getItem(GUARDA(id)) || "").split(",");
    const verbos = `<div class="tabla-v"><table><thead><tr><th>En el texto</th><th>Infinitivo</th><th>Forma</th><th>Significado</th></tr></thead><tbody>${
      T.verbos.map((v) => `<tr><td><b>${v[0]}</b></td><td>${v[1]}</td><td>${v[2]}</td><td>${v[3]}</td></tr>`).join("")}</tbody></table></div>`;
    const figuras = T.figuras ? `<h4>🔮 Bleigießen · Deutung der Figuren</h4><div class="tabla-v"><table><thead><tr><th>Figur</th><th>Bedeutung</th></tr></thead><tbody>${
      T.figuras.map((r) => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join("")}</tbody></table></div><p class="nota">Las interpretaciones varían un poco según la fuente y la región; es un juego.</p>` : "";
    el.innerHTML = `
      <div class="barra"><button class="atras" id="atras">${T.volver ? "← Karaoke" : "← Menü"}</button><h2>${T.titulo}</h2></div>
      <p class="instr">${T.sub}${T.vela ? ` · <span class="velas-mini" aria-label="${T.vela}. Advent">${[1, 2, 3, 4].map((n) => `<i class="pt${n <= T.vela ? " on" : ""}"></i>`).join("")}</span> ${T.vela}. Advent` : ""}</p>
      <figure class="ilus">${window.ILUS[T.dibujo]()}</figure>
      <div class="tema ${T.color === "verde" ? "verde" : "rojo"}">
        <div class="t-de">${T.texto.map((p) => `<p>${p}</p>`).join("")}
          <div class="acciones t-botones">
            <button class="btn pq" id="t-tr">🌐 Übersetzung · Traducción</button>
            <button class="btn pq" id="t-gr">📖 Grammatik · Gramática</button>
            <button class="btn pq" id="t-vo">🔤 Wortschatz · Vocabulario</button>${id === "kerze4" ? `<button class="btn pq dulc" id="t-du">🍬 Typische Weihnachtssüßigkeiten · Dulces típicos</button>` : ""}</div></div>
        <div class="t-lado">
          <aside class="es-t panel-t" id="p-tr" hidden><h4>🌐 Traducción</h4>${T.es.map((p) => `<p>${p}</p>`).join("")}</aside>
          <aside class="es-t panel-t" id="p-gr" hidden><h4>📖 Verbos de este texto</h4>${verbos}<h4>Gramática principal</h4><ul>${T.gram.map((x) => `<li>${x}</li>`).join("")}</ul></aside>
          <aside class="es-t panel-t" id="p-vo" hidden><h4>🔤 Wortschatz</h4><div class="tabla-v"><table><thead><tr><th>Deutsch</th><th>Español</th></tr></thead><tbody>${
            T.vocab.map((r) => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join("")}</tbody></table></div>${figuras}</aside>
        </div>
      </div>${id === "kerze4" && window.DULCES ? `<section class="dulces" id="p-du" hidden><h3>🍬 Typische Weihnachtssüßigkeiten</h3><p class="nota">Fotos: Wikimedia Commons (Autor y licencia bajo cada foto).</p><div class="d-rejilla">${
        window.DULCES.map((d) => `<figure class="d-card"><img src="img/dulces/${d.k}.jpg" alt="${d.de}" loading="lazy"><figcaption><h4>${d.de}</h4><div class="d-es">${d.es}</div><p>${d.txt}</p><p class="d-tr">${d.tr}</p><small>📷 <a href="${d.pag}" target="_blank" rel="noopener">${d.autor}</a> · ${d.lic}</small></figcaption></figure>`).join("")}</div></section>` : ""}`;
    const bd = el.querySelector("#t-du");
    if (bd) bd.onclick = () => {
      const p = el.querySelector("#p-du"), si = p.hidden; p.hidden = !si; bd.classList.toggle("activo", si); Victoria.pulsar(bd, si);
      if (si) p.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    el.querySelector("#atras").onclick = () => { location.hash = "#/" + (T.volver || ""); };
    ["tr", "gr", "vo"].forEach((k, i) => {
      const b = el.querySelector("#t-" + k), p = el.querySelector("#p-" + k);
      const poner = (si) => { p.hidden = !si; b.classList.toggle("activo", si); };
      poner(g[i] === "1");
      b.onclick = () => {
        const si = p.hidden; poner(si); Victoria.pulsar(b, si);
        const e = ["tr", "gr", "vo"].map((x) => (el.querySelector("#p-" + x).hidden ? "0" : "1"));
        localStorage.setItem(GUARDA(id), e.join(","));
        if (si && window.innerWidth < 900) p.scrollIntoView({ behavior: "smooth", block: "start" });
      };
    });
  }
  return { montar };
})();
