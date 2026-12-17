// Efecto de victoria: confeti y fuegos artificiales en un lienzo a pantalla completa (sin bloquear los toques).
const Victoria = (() => {
  const COL = ["#ff4d4d", "#ffd84d", "#5ec8ff", "#7dff9a", "#ff8ad8", "#ffffff", "#ffb347"];
  function lanzar(ms = 6500) {
    const cv = document.createElement("canvas");
    cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:70;pointer-events:none";
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = cv.width = innerWidth * dpr, H = cv.height = innerHeight * dpr;
    document.body.appendChild(cv);
    const g = cv.getContext("2d"), r = (a, b) => a + Math.random() * (b - a);
    const confeti = [], chispas = [];
    for (let i = 0; i < 160; i++) confeti.push({ x: r(0, W), y: r(-H, 0), vx: r(-1, 1) * dpr, vy: r(2, 5) * dpr, w: r(6, 12) * dpr, h: r(4, 8) * dpr, a: r(0, 6.3), va: r(-.2, .2), c: COL[i % COL.length] });
    const cohete = () => {
      const x = r(.15, .85) * W, y = r(.15, .5) * H, c = COL[(Math.random() * COL.length) | 0], c2 = COL[(Math.random() * COL.length) | 0], n = 70;
      for (let i = 0; i < n; i++) { const a = i / n * 6.283, v = r(2, 6.5) * dpr; chispas.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 1, c: i % 3 ? c : c2 }); }
    };
    let cuadro = 0, ultimo = 0;
    const paso = () => {
      const t = cuadro++ * 17;
      g.clearRect(0, 0, W, H);
      if (t < ms - 1500 && t - ultimo > 650) { ultimo = t; cohete(); }
      chispas.forEach((p) => { p.x += p.vx; p.y += p.vy; p.vy += .07 * dpr; p.vx *= .985; p.vida -= .012;
        if (p.vida > 0) { g.globalAlpha = p.vida; g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, 2.6 * dpr, 0, 6.3); g.fill(); } });
      for (let i = chispas.length - 1; i >= 0; i--) if (chispas[i].vida <= 0) chispas.splice(i, 1);
      confeti.forEach((p) => { p.x += p.vx + Math.sin(p.a) * dpr; p.y += p.vy; p.a += p.va; if (p.y > H + 20 && t < ms - 2500) { p.y = -20; p.x = r(0, W); }
        g.globalAlpha = Math.max(0, Math.min(1, (ms - t) / 1200)); g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.fillStyle = p.c; g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); g.restore(); });
      if (t < ms) setTimeout(paso, 16); else cv.remove();
    };
    cohete(); paso();
    cv.addEventListener("click", () => cv.remove());
  }
  // Botón de activar/desactivar: queda "pulsado" (clase activo), con onda de luz y sonido
  function pulsar(btn, on) {
    btn.classList.toggle("activo", !!on); btn.setAttribute("aria-pressed", on ? "true" : "false");
    btn.classList.remove("pulsa"); void btn.offsetWidth; btn.classList.add("pulsa");
    if (typeof Musica !== "undefined") Musica.clic(!!on);
  }
  return { lanzar, pulsar };
})();
