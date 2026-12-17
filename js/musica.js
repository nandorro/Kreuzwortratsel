// Música de fondo: "Stille Nacht" sintetizada con Web Audio (sonido de caja de música), en bucle.
// No hay ficheros de audio: funciona sin conexión y no pesa nada.
const Musica = (() => {
  // [nota, duración en corcheas]; compás de 6/8
  const N = { C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392, A4: 440, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46 };
  const melodia = [
    ["G4", 3], ["A4", 1], ["G4", 2], ["E4", 6], ["G4", 3], ["A4", 1], ["G4", 2], ["E4", 6],
    ["D5", 4], ["D5", 2], ["B4", 6], ["C5", 4], ["C5", 2], ["G4", 6],
    ["A4", 3], ["A4", 1], ["C5", 2], ["B4", 3], ["A4", 3], ["G4", 3], ["A4", 1], ["G4", 2], ["E4", 6],
    ["A4", 3], ["A4", 1], ["C5", 2], ["B4", 3], ["A4", 3], ["G4", 3], ["A4", 1], ["G4", 2], ["E4", 6],
    ["D5", 3], ["F5", 3], ["D5", 3], ["B4", 3], ["C5", 3], ["E5", 3], ["C5", 3], ["G4", 3],
    ["E4", 3], ["G4", 3], ["F4", 3], ["D4", 3], ["C4", 12],
  ];
  const CORCHEA = 0.36; // segundos
  let ctx = null, salida = null, temporizador = null, sonando = false;
  const quiere = () => localStorage.getItem("kw_musica") !== "off";

  function preparar() {
    if (ctx) return;
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    salida = ctx.createGain(); salida.gain.value = 0.22;
    // pequeño eco para que suene a sala
    const eco = ctx.createDelay(); eco.delayTime.value = 0.32;
    const retro = ctx.createGain(); retro.gain.value = 0.32;
    const mezcla = ctx.createGain(); mezcla.gain.value = 0.5;
    salida.connect(ctx.destination);
    salida.connect(eco); eco.connect(retro); retro.connect(eco); eco.connect(mezcla); mezcla.connect(ctx.destination);
  }

  function nota(f, t, dur) {
    [[1, 1], [2, 0.28], [3, 0.1]].forEach(([mult, amp]) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine"; o.frequency.value = f * mult;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(amp * 0.5, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + Math.min(dur * 1.6, 2.6));
      o.connect(g); g.connect(salida);
      o.start(t); o.stop(t + Math.min(dur * 1.6, 2.6) + 0.05);
    });
  }

  function bucle() {
    if (!sonando) return;
    let t = ctx.currentTime + 0.1;
    melodia.forEach(([n, d]) => { nota(N[n], t, d * CORCHEA); t += d * CORCHEA; });
    const total = (t - ctx.currentTime) + 3; // 3 s de silencio entre vueltas
    temporizador = setTimeout(bucle, total * 1000);
  }

  function reflejar() {
    const b = document.getElementById("btn-musica");
    if (b) { b.textContent = sonando ? "🔔" : "🔕"; b.setAttribute("aria-pressed", sonando); b.title = sonando ? "Música: sí (toca para silenciar)" : "Música: no (toca para activar)"; }
  }
  function iniciar() {
    if (sonando) return;
    preparar();
    ctx.resume();
    sonando = true; bucle(); reflejar();
  }
  function parar() {
    sonando = false; clearTimeout(temporizador);
    if (ctx) { ctx.close(); ctx = null; }
    reflejar();
  }
  function alternar() {
    if (sonando) { localStorage.setItem("kw_musica", "off"); parar(); }
    else { localStorage.setItem("kw_musica", "on"); iniciar(); }
  }
  // Los navegadores no dejan sonar hasta que el usuario toca algo: se arranca en el primer toque.
  function armar() {
    reflejar();
    const primero = () => { if (quiere() && !sonando) iniciar(); };
    document.addEventListener("pointerdown", primero, { once: true });
    document.addEventListener("keydown", primero, { once: true });
  }
  return { armar, alternar, melodia };
})();
