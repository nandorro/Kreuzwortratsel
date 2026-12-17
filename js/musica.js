// Música de fondo: varios villancicos sintetizados con Web Audio (sonido de caja de música), en lista continua.
// No hay ficheros de audio: funciona sin conexión.
const Musica = (() => {
  const N = { C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392, A4: 440, B4: 493.88,
    Bb4: 466.16, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 };
  // notas: [nota, duración]; "unidad" = segundos por unidad de duración
  const PISTAS = [
    // O Tannenbaum (melodía popular alemana, fa mayor, 3/4). Duración en semicorcheas; "R" = silencio.
    // Notas comprobadas con una partitura y un MIDI de ingeb.org / de.wikisource.org
    { nombre: "O Tannenbaum", unidad: 0.15, notas: (() => {
      const A = [["C4",2],
        ["F4",3],["F4",1],["F4",6],["G4",2], ["A4",3],["A4",1],["A4",6],["A4",2],
        ["G4",2],["A4",2],["Bb4",4],["E4",4], ["G4",4],["F4",4],["R",2],["C5",2]];
      const B = [["C5",2],["A4",2],["D5",6],["C5",2], ["C5",3],["Bb4",1],["Bb4",6],["Bb4",2],
        ["Bb4",2],["G4",2],["C5",6],["Bb4",2], ["Bb4",3],["A4",1],["A4",4],["R",2],["C4",2]];
      const fin = [["F4",3],["F4",1],["F4",6],["G4",2], ["A4",3],["A4",1],["A4",6],["A4",2],
        ["G4",2],["A4",2],["Bb4",4],["E4",4], ["G4",4],["F4",10]];
      return [...A, ...B, ...fin];
    })() },
    { nombre: "Stille Nacht", unidad: 0.36, notas: [
      ["G4",3],["A4",1],["G4",2],["E4",6],["G4",3],["A4",1],["G4",2],["E4",6],
      ["D5",4],["D5",2],["B4",6],["C5",4],["C5",2],["G4",6],
      ["A4",3],["A4",1],["C5",2],["B4",3],["A4",3],["G4",3],["A4",1],["G4",2],["E4",6],
      ["A4",3],["A4",1],["C5",2],["B4",3],["A4",3],["G4",3],["A4",1],["G4",2],["E4",6],
      ["D5",3],["F5",3],["D5",3],["B4",3],["C5",3],["E5",3],["C5",3],["G4",3],
      ["E4",3],["G4",3],["F4",3],["D4",3],["C4",12]] },
    { nombre: "Morgen kommt der Weihnachtsmann", unidad: 0.42, notas: [
      ["C4",1],["C4",1],["G4",1],["G4",1],["A4",1],["A4",1],["G4",2],
      ["F4",1],["F4",1],["E4",1],["E4",1],["D4",1],["D4",1],["C4",2],
      ["G4",1],["G4",1],["F4",1],["F4",1],["E4",1],["E4",1],["D4",2],
      ["G4",1],["G4",1],["F4",1],["F4",1],["E4",1],["E4",1],["D4",2],
      ["C4",1],["C4",1],["G4",1],["G4",1],["A4",1],["A4",1],["G4",2],
      ["F4",1],["F4",1],["E4",1],["E4",1],["D4",1],["D4",1],["C4",3]] },
    { nombre: "Jingle Bells", unidad: 0.3, notas: [
      ["E4",1],["E4",1],["E4",2],["E4",1],["E4",1],["E4",2],["E4",1],["G4",1],["C4",1.5],["D4",.5],["E4",4],
      ["F4",1],["F4",1],["F4",1.5],["F4",.5],["F4",1],["E4",1],["E4",1],["E4",.5],["E4",.5],["E4",1],["D4",1],["D4",1],["E4",1],["D4",2],["G4",2],
      ["E4",1],["E4",1],["E4",2],["E4",1],["E4",1],["E4",2],["E4",1],["G4",1],["C4",1.5],["D4",.5],["E4",4],
      ["F4",1],["F4",1],["F4",1.5],["F4",.5],["F4",1],["E4",1],["E4",1],["E4",.5],["E4",.5],["G4",1],["G4",1],["F4",1],["D4",1],["C4",4]] },
  ];
  let ctx = null, salida = null, temporizador = null, sonando = false, pista = Math.max(0, PISTAS.findIndex((x) => x.nombre === localStorage.getItem("kw_pista_n")));
  const quiere = () => localStorage.getItem("kw_musica") !== "off";
  const efectosOn = () => localStorage.getItem("kw_efectos") !== "off";

  function preparar() {
    if (ctx) return;
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    salida = ctx.createGain(); salida.gain.value = 0.22;
    const eco = ctx.createDelay(); eco.delayTime.value = 0.32;
    const retro = ctx.createGain(); retro.gain.value = 0.32;
    const mezcla = ctx.createGain(); mezcla.gain.value = 0.5;
    salida.connect(ctx.destination);
    salida.connect(eco); eco.connect(retro); retro.connect(eco); eco.connect(mezcla); mezcla.connect(ctx.destination);
  }
  function nota(f, t, dur) {
    [[1, 1], [2, 0.28], [3, 0.1]].forEach(([mult, amp]) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), fin = t + Math.min(dur * 1.6, 2.6);
      o.type = "sine"; o.frequency.value = f * mult;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(amp * 0.5, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, fin);
      o.connect(g); g.connect(salida);
      o.start(t); o.stop(fin + 0.05);
    });
  }
  function tocar() {
    if (!sonando) return;
    const p = PISTAS[pista];
    let t = ctx.currentTime + 0.1;
    p.notas.forEach(([n, d]) => { if (n !== "R") nota(N[n], t, d * p.unidad); t += d * p.unidad; });
    const total = (t - ctx.currentTime) + 2.5;
    temporizador = setTimeout(() => { pista = (pista + 1) % PISTAS.length; localStorage.setItem("kw_pista_n", PISTAS[pista].nombre); reflejar(); tocar(); }, total * 1000);
  }
  function reflejar() {
    const b = document.getElementById("btn-musica");
    if (b) { b.textContent = sonando ? "🔔" : "🔕"; b.setAttribute("aria-pressed", sonando); }
    const l = document.getElementById("lista-musica");
    if (l) {
      l.innerHTML = PISTAS.map((p, i) => `<button class="mpista${i === pista ? " act" : ""}" data-i="${i}">${i === pista && sonando ? "♪ " : ""}${p.nombre}</button>`).join("") +
        `<button class="mpista off" data-i="-1">${sonando ? "🔕 Musik aus · Música off" : "🔔 Musik an · Música on"}</button>`;
    }
  }
  function iniciar() { if (sonando) return; preparar(); ctx.resume(); sonando = true; tocar(); reflejar(); }
  function parar() { sonando = false; clearTimeout(temporizador); if (ctx) { ctx.close(); ctx = null; } reflejar(); }
  function elegir(i) {
    if (i < 0) { if (sonando) { localStorage.setItem("kw_musica", "off"); parar(); } else { localStorage.setItem("kw_musica", "on"); iniciar(); } return; }
    localStorage.setItem("kw_musica", "on"); localStorage.setItem("kw_pista_n", PISTAS[i].nombre);
    if (sonando) parar();
    pista = i; iniciar();
  }
  function armar() {
    const panel = document.getElementById("panel-musica");
    document.getElementById("btn-musica").onclick = () => { panel.hidden = !panel.hidden; reflejar(); };
    panel.addEventListener("click", (e) => { const b = e.target.closest("button[data-i]"); if (b) { elegir(+b.dataset.i); panel.hidden = true; } });
    document.addEventListener("pointerdown", (e) => { if (!panel.hidden && !e.target.closest("#panel-musica,#btn-musica")) panel.hidden = true; });
    reflejar();
    const sp = document.getElementById("btn-sonido");
    const reflejarSp = () => { sp.textContent = efectosOn() ? "🔊" : "🔇"; sp.setAttribute("aria-pressed", efectosOn()); sp.title = efectosOn() ? "Effekte an · Efectos on" : "Effekte aus · Efectos off"; };
    sp.onclick = () => { localStorage.setItem("kw_efectos", efectosOn() ? "off" : "on"); reflejarSp(); if (efectosOn()) clic(true); };
    reflejarSp();
    const primero = () => { if (quiere() && !sonando && !enKaraoke) iniciar(); };
    document.addEventListener("pointerdown", primero, { once: true });
    document.addEventListener("keydown", primero, { once: true });
  }
  // --- modo karaoke: solo suena O Tannenbaum, bajo el control de la pantalla del karaoke ---
  let enKaraoke = false;
  function karaoke(on) {
    enKaraoke = on;
    const b = document.getElementById("btn-musica"), pn = document.getElementById("panel-musica");
    if (on) { if (sonando) parar(); if (b) b.style.display = "none"; if (pn) pn.hidden = true; }
    else { karaokeParar(); if (b) b.style.display = ""; if (quiere()) iniciar(); }
  }
  // Programa una vez la melodía de "nombre" y devuelve el reloj y el instante de cada nota (sin contar silencios)
  function karaokeEmpezar(nombre) {
    karaokeParar(); preparar(); ctx.resume();
    const p = PISTAS.find((x) => x.nombre === nombre);
    let t = ctx.currentTime + 0.25; const inicios = [];
    p.notas.forEach(([n, d]) => { if (n !== "R") { nota(N[n], t, d * p.unidad); inicios.push(t); } t += d * p.unidad; });
    return { inicios, fin: t };
  }
  const karaokeAhora = () => (ctx ? ctx.currentTime : 0);
  function karaokeParar() { if (ctx && !sonando) { ctx.close(); ctx = null; } }
  // Campanillas de trineo al encontrar una palabra (suenan aunque la música esté parada, salvo que esté en "off")
  function campanilla() {
    if (!efectosOn()) return;
    try {
      preparar(); if (ctx.resume) ctx.resume();
      const g = ctx.createGain(); g.gain.value = 0.5; g.connect(ctx.destination);
      const t0 = ctx.currentTime + 0.02;
      [1318.5, 1568, 1760, 2093, 2637].forEach((f, k) => {
        const t = t0 + k * 0.09;
        [[1, 0.5], [2.76, 0.18], [5.4, 0.07]].forEach(([m, a]) => {
          const o = ctx.createOscillator(), v = ctx.createGain();
          o.type = "sine"; o.frequency.value = f * m;
          v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(a, t + 0.01); v.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
          o.connect(v); v.connect(g); o.start(t); o.stop(t + 1.2);
        });
      });
    } catch (_) { /* sin audio: solo el efecto visual */ }
  }

  // Victoria: fanfarria + estallidos de fuegos artificiales y aplausos de chispas
  function victoria() {
    if (!efectosOn()) return;
    try {
      preparar(); if (ctx.resume) ctx.resume();
      const g = ctx.createGain(); g.gain.value = 0.55; g.connect(ctx.destination);
      const t0 = ctx.currentTime + 0.05;
      const trompeta = (f, t, d) => {
        const filtro = ctx.createBiquadFilter(); filtro.type = "lowpass"; filtro.frequency.setValueAtTime(900, t); filtro.frequency.linearRampToValueAtTime(3200, t + 0.08);
        const v = ctx.createGain(); v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(0.32, t + 0.04); v.gain.setValueAtTime(0.32, t + d - 0.1); v.gain.exponentialRampToValueAtTime(0.0001, t + d);
        filtro.connect(v); v.connect(g);
        [0, 5].forEach((cent) => { const o = ctx.createOscillator(); o.type = "sawtooth"; o.frequency.value = f; o.detune.value = cent; o.connect(filtro); o.start(t); o.stop(t + d + 0.05); });
      };
      // ¡Ta-ta-ta-TAAA! (do mayor)
      [[523.25, 0, .16], [523.25, .18, .16], [659.25, .36, .16], [783.99, .54, .22], [659.25, .8, .14], [1046.5, .96, 1.1]].forEach(([f, dt, d]) => { trompeta(f, t0 + dt, d); if (dt >= .96) { trompeta(f / 2, t0 + dt, d); trompeta(f * 1.25 / 2, t0 + dt, d); } });
      // fuegos artificiales: silbido + estallido de ruido
      const ruido = ctx.createBuffer(1, ctx.sampleRate * 1.2, ctx.sampleRate), dat = ruido.getChannelData(0);
      for (let i = 0; i < dat.length; i++) dat[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / dat.length, 2);
      for (let k = 0; k < 8; k++) {
        const t = t0 + 0.4 + k * 0.65 + Math.random() * 0.2;
        const o = ctx.createOscillator(), vo = ctx.createGain(); o.type = "sine"; o.frequency.setValueAtTime(500, t); o.frequency.exponentialRampToValueAtTime(1800, t + 0.3);
        vo.gain.setValueAtTime(0.0001, t); vo.gain.exponentialRampToValueAtTime(0.06, t + 0.05); vo.gain.exponentialRampToValueAtTime(0.0001, t + 0.3); o.connect(vo); vo.connect(g); o.start(t); o.stop(t + 0.35);
        const n = ctx.createBufferSource(), f = ctx.createBiquadFilter(), vn = ctx.createGain(); n.buffer = ruido; f.type = "bandpass"; f.frequency.value = 600 + Math.random() * 1400; f.Q.value = 0.7;
        vn.gain.value = 0.9; n.connect(f); f.connect(vn); vn.connect(g); n.start(t + 0.3);
      }
    } catch (_) { /* sin audio: solo el efecto visual */ }
  }

  // Pulsar un botón: "pop" al activar (sube) y más grave al desactivar (baja)
  function clic(on) {
    if (!efectosOn()) return;
    try {
      preparar(); if (ctx.resume) ctx.resume();
      const t = ctx.currentTime + 0.01, o = ctx.createOscillator(), v = ctx.createGain();
      o.type = "triangle"; o.frequency.setValueAtTime(on ? 520 : 760, t); o.frequency.exponentialRampToValueAtTime(on ? 1040 : 380, t + 0.09);
      v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(0.35, t + 0.012); v.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      o.connect(v); v.connect(ctx.destination); o.start(t); o.stop(t + 0.2);
      if (on) { const o2 = ctx.createOscillator(), v2 = ctx.createGain(); o2.type = "sine"; o2.frequency.value = 2093;
        v2.gain.setValueAtTime(0.0001, t + 0.06); v2.gain.exponentialRampToValueAtTime(0.12, t + 0.07); v2.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
        o2.connect(v2); v2.connect(ctx.destination); o2.start(t + 0.06); o2.stop(t + 0.55); }
    } catch (_) { /* sin audio */ }
  }

  // Abrir una puerta del calendario: chirrido de madera + destello de campanitas (cerrada: golpe seco)
  function puerta(abierta) {
    if (!efectosOn()) return;
    try {
      preparar(); if (ctx.resume) ctx.resume();
      const t = ctx.currentTime + 0.02, g = ctx.createGain(); g.gain.value = 0.55; g.connect(ctx.destination);
      if (!abierta) {
        [0, 0.13].forEach((dt) => { const o = ctx.createOscillator(), v = ctx.createGain(); o.type = "sine"; o.frequency.setValueAtTime(150, t + dt); o.frequency.exponentialRampToValueAtTime(60, t + dt + 0.12);
          v.gain.setValueAtTime(0.0001, t + dt); v.gain.exponentialRampToValueAtTime(0.7, t + dt + 0.01); v.gain.exponentialRampToValueAtTime(0.0001, t + dt + 0.16); o.connect(v); v.connect(g); o.start(t + dt); o.stop(t + dt + 0.2); });
        return;
      }
      const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), v = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
      o.type = "sawtooth"; o.frequency.setValueAtTime(95, t); o.frequency.linearRampToValueAtTime(190, t + 0.5);
      lfo.frequency.value = 38; lg.gain.value = 14; lfo.connect(lg); lg.connect(o.frequency);
      f.type = "bandpass"; f.frequency.setValueAtTime(700, t); f.frequency.linearRampToValueAtTime(1400, t + 0.5); f.Q.value = 5;
      v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(0.22, t + 0.06); v.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
      o.connect(f); f.connect(v); v.connect(g); o.start(t); lfo.start(t); o.stop(t + 0.6); lfo.stop(t + 0.6);
      [1318.5, 1568, 2093, 2637].forEach((fr, k) => { const tt = t + 0.5 + k * 0.08;
        [[1, 0.4], [2.76, 0.12]].forEach(([m, a]) => { const oo = ctx.createOscillator(), vv = ctx.createGain(); oo.type = "sine"; oo.frequency.value = fr * m;
          vv.gain.setValueAtTime(0.0001, tt); vv.gain.exponentialRampToValueAtTime(a, tt + 0.01); vv.gain.exponentialRampToValueAtTime(0.0001, tt + 0.9); oo.connect(vv); vv.connect(g); oo.start(tt); oo.stop(tt + 1); }); });
    } catch (_) { /* sin audio */ }
  }

  return { puerta, clic, victoria, campanilla, armar, PISTAS, karaoke, karaokeEmpezar, karaokeAhora, karaokeParar };
})();
