// Ilustraciones vectoriales detalladas (degradados, brillos, sombras y texturas procedurales). 1/2: cena, plomo, corona
window.ILUS = window.ILUS || {};
(function () {
  const rng = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const f = (n) => n.toFixed(1);

  // ---- Cena de Nochebuena: ganso asado con lombarda, albóndigas y velas
  ILUS.cena = () => {
    const R = rng(11); let brillos = "", poros = "", ramas = "";
    for (let i = 0; i < 70; i++) { const x = 150 + R() * 100, y = 138 + R() * 52; if (((x - 200) / 74) ** 2 + ((y - 166) / 36) ** 2 < 1) { brillos += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(1.5 + R() * 3.5)}" ry="${f(.8 + R() * 1.6)}" fill="#ffe2a0" opacity="${f(.18 + R() * .4)}"/>`; poros += `<circle cx="${f(x + 3)}" cy="${f(y + 2)}" r="${f(.6 + R() * .9)}" fill="#5a2608" opacity=".35"/>`; } }
    for (let i = 0; i < 26; i++) { const a = -2.6 + R() * 1.4, l = 18 + R() * 16; ramas += `<path d="M64 96 l${f(Math.cos(a) * l)} ${f(Math.sin(a) * l + 8)}" stroke="${i % 3 ? "#1f6b3a" : "#2f8c4c"}" stroke-width="2.2" stroke-linecap="round"/>`; }
    const vela = (x) => `<g><ellipse cx="${x}" cy="152" rx="9" ry="3" fill="#000" opacity=".35"/><rect x="${x - 6}" y="102" width="12" height="50" rx="2" fill="url(#c-cera)"/><ellipse cx="${x}" cy="102" rx="6" ry="2" fill="#fff7d8"/>
      <path d="M${x} 80 q-6 12 0 22 q6 -10 0 -22z" fill="url(#c-llama)"/><circle cx="${x}" cy="94" r="26" fill="url(#c-halo)"/></g>`;
    return `<svg viewBox="0 0 400 260" role="img" aria-label="Cena de Nochebuena: ganso asado, lombarda y albóndigas"><defs>
      <linearGradient id="c-fondo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1a0c"/><stop offset="1" stop-color="#150703"/></linearGradient>
      <linearGradient id="c-mantel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7efe0"/><stop offset="1" stop-color="#cdbf9f"/></linearGradient>
      <radialGradient id="c-ganso" cx=".38" cy=".3" r=".85"><stop offset="0" stop-color="#f0b45c"/><stop offset=".45" stop-color="#b5601d"/><stop offset="1" stop-color="#4a2008"/></radialGradient>
      <radialGradient id="c-pata" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#e59a45"/><stop offset=".6" stop-color="#9a4b14"/><stop offset="1" stop-color="#4a2008"/></radialGradient>
      <radialGradient id="c-col" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#b0409a"/><stop offset=".6" stop-color="#6a1860"/><stop offset="1" stop-color="#2d0a2b"/></radialGradient>
      <radialGradient id="c-kloss" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#fffaf0"/><stop offset=".7" stop-color="#e6d5ae"/><stop offset="1" stop-color="#a99466"/></radialGradient>
      <radialGradient id="c-plato" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d9d2c4"/></radialGradient>
      <linearGradient id="c-cera" x1="0" x2="1"><stop offset="0" stop-color="#e8dcc0"/><stop offset=".5" stop-color="#fffaf0"/><stop offset="1" stop-color="#cdbf9f"/></linearGradient>
      <radialGradient id="c-llama" cx=".5" cy=".75" r=".6"><stop offset="0" stop-color="#fffbe0"/><stop offset=".5" stop-color="#ffc44d"/><stop offset="1" stop-color="#ff7a1c" stop-opacity=".2"/></radialGradient>
      <radialGradient id="c-halo"><stop offset="0" stop-color="#ffd27a" stop-opacity=".7"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
      <radialGradient id="c-bokeh"><stop offset="0" stop-color="#ffd27a" stop-opacity=".8"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
      <radialGradient id="c-manz" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ff7a6a"/><stop offset=".6" stop-color="#c01a1a"/><stop offset="1" stop-color="#6a0808"/></radialGradient>
      <filter id="c-bl"><feGaussianBlur stdDeviation="1.1"/></filter><filter id="c-sombra" x="-20%" y="-20%" width="140%" height="160%"><feGaussianBlur stdDeviation="3"/></filter></defs>
      <rect width="400" height="260" fill="url(#c-fondo)"/>
      ${[[40, 30, 22], [120, 18, 16], [300, 26, 20], [360, 60, 24], [230, 12, 14], [20, 90, 18]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#c-bokeh)"/>`).join("")}
      <path d="M0 150 Q200 128 400 150 V260 H0z" fill="url(#c-mantel)"/>
      <path d="M0 168 Q200 150 400 168" stroke="#b3202a" stroke-width="5" opacity=".75" fill="none"/>
      ${vela(84)}${vela(318)}
      <g>${ramas}<circle cx="46" cy="104" r="9" fill="url(#c-manz)"/><rect x="43" y="93" width="6" height="4" fill="#d9b44a"/><ellipse cx="43" cy="101" rx="2.6" ry="1.6" fill="#fff" opacity=".8"/></g>
      <ellipse cx="200" cy="204" rx="128" ry="26" fill="#000" opacity=".32" filter="url(#c-sombra)"/>
      <ellipse cx="200" cy="196" rx="124" ry="30" fill="url(#c-plato)"/><ellipse cx="200" cy="196" rx="124" ry="30" fill="none" stroke="#d1a94a" stroke-width="2"/><ellipse cx="200" cy="192" rx="102" ry="22" fill="#fbf7ee"/>
      <g><ellipse cx="146" cy="182" rx="26" ry="15" fill="url(#c-pata)" transform="rotate(-24 146 182)"/><rect x="118" y="186" width="16" height="6" rx="3" fill="#f3ead5" transform="rotate(-24 118 186)"/><circle cx="116" cy="196" r="4.5" fill="#f3ead5"/>
         <ellipse cx="254" cy="182" rx="26" ry="15" fill="url(#c-pata)" transform="rotate(24 254 182)"/><rect x="266" y="186" width="16" height="6" rx="3" fill="#f3ead5" transform="rotate(24 266 186)"/><circle cx="284" cy="196" r="4.5" fill="#f3ead5"/></g>
      <ellipse cx="200" cy="168" rx="76" ry="38" fill="url(#c-ganso)"/>
      <path d="M130 160 q70 -52 140 0" fill="none" stroke="#ffe2a0" stroke-width="3" opacity=".35" filter="url(#c-bl)"/>
      ${brillos}${poros}
      <path d="M232 138 q34 -22 44 -2 q6 16 -12 24 q-18 4 -32 -22z" fill="url(#c-pata)"/><path d="M168 138 q-34 -22 -44 -2 q-6 16 12 24 q18 4 32 -22z" fill="url(#c-pata)"/>
      <ellipse cx="200" cy="198" rx="78" ry="9" fill="#2a1005" opacity=".45"/>
      <g fill="#c01a1a">${[[160, 202], [172, 206], [230, 206], [242, 202], [200, 208]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6"/>`).join("")}</g>
      <g stroke="#2f8c4c" stroke-width="2" stroke-linecap="round"><path d="M186 206 l16 -6 M188 202 l14 4 M192 208 l12 -2"/></g>
      <g><ellipse cx="60" cy="214" rx="34" ry="9" fill="#000" opacity=".3"/><ellipse cx="60" cy="206" rx="32" ry="10" fill="url(#c-plato)"/><path d="M32 205 Q60 168 88 205z" fill="url(#c-col)"/><ellipse cx="50" cy="192" rx="9" ry="3.5" fill="#e8a0d8" opacity=".45"/></g>
      <g><ellipse cx="340" cy="214" rx="36" ry="9" fill="#000" opacity=".3"/><ellipse cx="340" cy="207" rx="34" ry="10" fill="url(#c-plato)"/>
        ${[[324, 196, 13], [350, 197, 13], [337, 184, 13]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#c-kloss)"/><ellipse cx="${x - 4}" cy="${y - 5}" rx="4" ry="2.4" fill="#fff" opacity=".7"/>`).join("")}</g>
      <g><ellipse cx="290" cy="238" rx="30" ry="7" fill="#000" opacity=".25"/><path d="M268 226 q22 18 44 0 l-6 -12 h-32z" fill="url(#c-plato)"/><path d="M276 216 h28 l-2 8 h-24z" fill="#6b3a16"/></g>
      <g><ellipse cx="110" cy="240" rx="40" ry="10" fill="url(#c-plato)" stroke="#d1a94a" stroke-width="1.5"/><ellipse cx="110" cy="240" rx="26" ry="6" fill="#fbf7ee"/>
         <path d="M62 226 v26 M58 226 v10 M62 226 v10 M66 226 v10" stroke="#c8c8d0" stroke-width="2.2" stroke-linecap="round"/><path d="M158 226 v26" stroke="#c8c8d0" stroke-width="3" stroke-linecap="round"/></g>
    </svg>`;
  };

  // ---- Silvester: plomo fundido en una cuchara, agua, fuegos artificiales y cava
  ILUS.blei = () => {
    const R = rng(5); let cohetes = "";
    [[90, 56, "#ff6b6b", 38], [210, 40, "#ffd84d", 46], [320, 70, "#6ad1ff", 40], [150, 92, "#b98cff", 28]].forEach(([cx, cy, c, r]) => {
      let d = ""; for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283, a2 = a + .03; d += `M${f(cx + Math.cos(a) * r * .25)} ${f(cy + Math.sin(a) * r * .25)} L${f(cx + Math.cos(a2) * r)} ${f(cy + Math.sin(a2) * r + 4)}`; }
      cohetes += `<g><circle cx="${cx}" cy="${cy}" r="${r * 1.2}" fill="${c}" opacity=".16" filter="url(#b-gl)"/><path d="${d}" stroke="${c}" stroke-width="2" stroke-linecap="round" fill="none"/><path d="${d}" stroke="#fff" stroke-width=".6" stroke-linecap="round" fill="none" opacity=".8"/>${Array.from({ length: 14 }, (_, k) => `<circle cx="${f(cx + Math.cos(k * .45) * r * (.7 + R() * .5))}" cy="${f(cy + Math.sin(k * .45) * r * (.7 + R() * .5) + 5)}" r="1.4" fill="#fff"/>`).join("")}</g>`;
    });
    let estrellas = ""; for (let i = 0; i < 40; i++) estrellas += `<circle cx="${f(R() * 400)}" cy="${f(R() * 110)}" r="${f(.4 + R() * .8)}" fill="#fff" opacity="${f(.3 + R() * .6)}"/>`;
    const copa = (x) => `<g><ellipse cx="${x}" cy="248" rx="13" ry="3" fill="#000" opacity=".35"/><path d="M${x - 3} 244 h6 v-30 h-6z" fill="url(#b-vidrio)"/><path d="M${x - 11} 150 q0 56 11 62 q11 -6 11 -62z" fill="url(#b-vidrio)" stroke="#fff" stroke-opacity=".5"/><path d="M${x - 9} 168 q0 40 9 44 q9 -4 9 -44z" fill="url(#b-sekt)"/>
      ${Array.from({ length: 8 }, (_, k) => `<circle cx="${x + ((k * 7) % 11) - 5}" cy="${190 - k * 4}" r="1.1" fill="#fff" opacity=".8"/>`).join("")}<path d="M${x - 8} 156 q-1 26 4 44" stroke="#fff" stroke-width="2" opacity=".5" fill="none"/></g>`;
    return `<svg viewBox="0 0 400 260" role="img" aria-label="Silvester: Bleigießen con cuchara, vela y agua, fuegos artificiales y cava"><defs><filter id="b-gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>
      <linearGradient id="b-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050a24"/><stop offset=".6" stop-color="#14235a"/><stop offset="1" stop-color="#2a2460"/></linearGradient>
      <linearGradient id="b-mesa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3318"/><stop offset="1" stop-color="#25120a"/></linearGradient>
      <radialGradient id="b-agua" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#9fd8ff"/><stop offset=".6" stop-color="#3f8fd6"/><stop offset="1" stop-color="#17407a"/></radialGradient>
      <linearGradient id="b-bol" x1="0" x2="1"><stop offset="0" stop-color="#f4f4f8"/><stop offset=".5" stop-color="#cfd3de"/><stop offset="1" stop-color="#8e93a6"/></linearGradient>
      <radialGradient id="b-metal" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#fff6d0"/><stop offset=".4" stop-color="#ffb347"/><stop offset="1" stop-color="#d4541a"/></radialGradient>
      <radialGradient id="b-plata" cx=".3" cy=".3" r=".9"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#b9bfcc"/><stop offset="1" stop-color="#6b7184"/></radialGradient>
      <radialGradient id="b-halo"><stop offset="0" stop-color="#ffb347" stop-opacity=".75"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
      <linearGradient id="b-cera" x1="0" x2="1"><stop offset="0" stop-color="#d9cfae"/><stop offset=".5" stop-color="#fff9e6"/><stop offset="1" stop-color="#c4b78e"/></linearGradient>
      <linearGradient id="b-vidrio" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#cfe8ff" stop-opacity=".12"/></linearGradient>
      <linearGradient id="b-sekt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1b0"/><stop offset="1" stop-color="#e0a52a"/></linearGradient>
      <radialGradient id="b-cerdo" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#ffc4d0"/><stop offset=".6" stop-color="#f08aa0"/><stop offset="1" stop-color="#b94a68"/></radialGradient></defs>
      <rect width="400" height="260" fill="url(#b-cielo)"/>${estrellas}${cohetes}
      <path d="M0 120 h30 v-16 h12 v-22 h14 v22 h18 v-10 h14 v10 h20 v-26 l8 -12 l8 12 v26 h40 v-14 h16 v14 h30 v-20 h14 v20 h26 v-12 h20 v12 h28 v-18 h14 v18 h38 v140 h-400z" fill="#0a0f26"/>
      ${R() > 2 ? "" : Array.from({ length: 22 }, (_, k) => `<rect x="${(k * 37) % 380 + 8}" y="${112 + ((k * 13) % 18)}" width="3" height="3" fill="#ffd27a" opacity=".8"/>`).join("")}
      <rect y="150" width="400" height="110" fill="url(#b-mesa)"/><path d="M0 150 H400" stroke="#8a5a30" stroke-width="2" opacity=".6"/>
      <ellipse cx="200" cy="226" rx="86" ry="22" fill="#000" opacity=".4"/>
      <path d="M118 188 h164 q-6 44 -82 48 q-76 -4 -82 -48z" fill="url(#b-bol)"/><ellipse cx="200" cy="188" rx="82" ry="16" fill="#e5e7ef"/><ellipse cx="200" cy="189" rx="74" ry="12.5" fill="url(#b-agua)"/>
      <ellipse cx="200" cy="190" rx="62" ry="9" fill="none" stroke="#fff" stroke-opacity=".5"/><ellipse cx="200" cy="190" rx="40" ry="5.5" fill="none" stroke="#fff" stroke-opacity=".45"/><ellipse cx="200" cy="190" rx="20" ry="3" fill="none" stroke="#fff" stroke-opacity=".5"/>
      <g transform="translate(200 191)"><path d="M0 4 C-12 -4 -10 -12 -4 -11 C-1 -11 0 -8 0 -8 C0 -8 1 -11 4 -11 C10 -12 12 -4 0 4z" fill="url(#b-plata)" stroke="#fff" stroke-opacity=".6" stroke-width=".6"/><ellipse cx="-3.5" cy="-7" rx="2" ry="1.1" fill="#fff" opacity=".9"/></g>
      <path d="M141 192 q10 3 20 0" stroke="#fff" stroke-opacity=".4" fill="none"/>
      <g><circle cx="318" cy="150" r="42" fill="url(#b-halo)"/><ellipse cx="318" cy="228" rx="14" ry="3.5" fill="#000" opacity=".4"/><rect x="311" y="168" width="14" height="58" rx="2" fill="url(#b-cera)"/><ellipse cx="318" cy="168" rx="7" ry="2.4" fill="#fffdf0"/>
        <path d="M318 138 q-8 15 0 30 q8 -14 0 -30z" fill="#ffb347"/><path d="M318 146 q-4 10 0 20 q4 -10 0 -20z" fill="#fff3c0"/><path d="M314 168 q-1 9 2 13" stroke="#fff9e6" stroke-width="2" fill="none"/></g>
      <g transform="rotate(-18 268 158)"><path d="M232 152 h78" stroke="#8d6a2a" stroke-width="4" stroke-linecap="round"/><path d="M232 152 h78" stroke="#e6c26a" stroke-width="1.4" stroke-linecap="round" opacity=".8"/><ellipse cx="320" cy="150" rx="17" ry="9" fill="#5b4a2a"/><ellipse cx="320" cy="148.5" rx="15" ry="7" fill="url(#b-metal)"/><ellipse cx="316" cy="146" rx="6" ry="2.6" fill="#fffbe0" opacity=".85"/></g>
      <circle cx="298" cy="170" r="2.4" fill="#ffb347"/><path d="M298 173 v10" stroke="#ffb347" stroke-width="1.6" stroke-linecap="round" opacity=".8"/><circle cx="298" cy="188" r="1.6" fill="#ffb347" opacity=".7"/>
      ${copa(66)}${copa(104)}
      <g><ellipse cx="346" cy="246" rx="22" ry="5" fill="#000" opacity=".35"/><ellipse cx="346" cy="228" rx="19" ry="16" fill="url(#b-cerdo)"/><ellipse cx="364" cy="230" rx="7" ry="6" fill="#f08aa0"/><circle cx="362" cy="229" r="1.3" fill="#7a2840"/><circle cx="366" cy="229" r="1.3" fill="#7a2840"/><path d="M336 214 l-4 -10 l9 6z M350 212 l4 -10 l5 9z" fill="#e0708c"/><circle cx="355" cy="222" r="1.8" fill="#222"/><path d="M327 232 q-8 -2 -4 -10" stroke="#e0708c" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="334" y="238" width="5" height="8" rx="2" fill="#e0708c"/><rect x="351" y="238" width="5" height="8" rx="2" fill="#e0708c"/><ellipse cx="338" cy="220" rx="5" ry="2.4" fill="#fff" opacity=".6"/><circle cx="346" cy="226" r="3.2" fill="#ffd84d"/><text x="346" y="228" font-size="4" text-anchor="middle" fill="#b8860b" font-weight="700">1€</text></g>
    </svg>`;
  };

  // ---- Corona de Adviento con cuatro velas encendidas
  ILUS.kranz = () => {
    const R = rng(21); let aguja = [[], [], []]; const cx = 200, cy = 190, rx = 128, ry = 38;
    for (let i = 0; i < 520; i++) {
      const t = R() * 6.283, k = (R() - .5) * 2, x = cx + Math.cos(t) * (rx + k * 20), y = cy + Math.sin(t) * (ry + k * 11) + (R() - .5) * 8;
      const a = t + 1.57 + (R() - .5) * 2.2, l = 7 + R() * 9, sh = Math.sin(t) > 0 ? 1 : 0; // luz desde arriba/izquierda
      const col = Math.cos(t) < -.2 && Math.sin(t) < .3 ? 2 : (R() < .45 ? 1 : 0);
      aguja[col].push(`M${f(x)} ${f(y)}l${f(Math.cos(a) * l)} ${f(Math.sin(a) * l * .8)}`);
    }
    const vela = (x, y, alto, rojo) => `<g><ellipse cx="${x}" cy="${y + 4}" rx="11" ry="4" fill="#000" opacity=".35"/><rect x="${x - 8}" y="${y - alto}" width="16" height="${alto}" rx="2.5" fill="url(#k-${rojo ? "roja" : "blanca"})"/><ellipse cx="${x}" cy="${y - alto}" rx="8" ry="3" fill="${rojo ? "#e04555" : "#fffdf3"}"/><ellipse cx="${x}" cy="${y - alto}" rx="3" ry="1.2" fill="#3a1f0a"/>
      <path d="M${x - 5} ${y - alto + 1} q-1 10 2 14" stroke="${rojo ? "#ff8a96" : "#fff"}" stroke-width="2.4" fill="none" opacity=".7"/>
      <circle cx="${x}" cy="${y - alto - 18}" r="40" fill="url(#k-halo)"/><g class="llama"><path d="M${x} ${y - alto - 36} q-9 17 0 33 q9 -16 0 -33z" fill="url(#k-llama)"/><path d="M${x} ${y - alto - 24} q-4 11 0 20 q4 -10 0 -20z" fill="#fffbe2"/></g></g>`;
    return `<svg viewBox="0 0 400 260" role="img" aria-label="Corona de Adviento con cuatro velas"><defs>
      <radialGradient id="k-fondo" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#4a2c12"/><stop offset="1" stop-color="#0d0805"/></radialGradient>
      <linearGradient id="k-roja" x1="0" x2="1"><stop offset="0" stop-color="#8e1a22"/><stop offset=".45" stop-color="#e04555"/><stop offset="1" stop-color="#6a0f16"/></linearGradient>
      <linearGradient id="k-blanca" x1="0" x2="1"><stop offset="0" stop-color="#cdbf9f"/><stop offset=".5" stop-color="#fffdf3"/><stop offset="1" stop-color="#b8a984"/></linearGradient>
      <radialGradient id="k-halo"><stop offset="0" stop-color="#ffd27a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
      <radialGradient id="k-llama" cx=".5" cy=".78" r=".65"><stop offset="0" stop-color="#fff7c4"/><stop offset=".5" stop-color="#ffc44d"/><stop offset="1" stop-color="#ff6a1c" stop-opacity=".25"/></radialGradient>
      <radialGradient id="k-baya" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ff8a7a"/><stop offset=".6" stop-color="#c01a1a"/><stop offset="1" stop-color="#5a0808"/></radialGradient>
      <radialGradient id="k-pina" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#b98a52"/><stop offset="1" stop-color="#4a2c12"/></radialGradient>
      <filter id="k-bl"><feGaussianBlur stdDeviation="4"/></filter></defs>
      <rect width="400" height="260" fill="url(#k-fondo)"/><ellipse cx="200" cy="226" rx="170" ry="26" fill="#000" opacity=".4" filter="url(#k-bl)"/>
      <ellipse cx="200" cy="196" rx="128" ry="38" fill="none" stroke="#0e3d20" stroke-width="30" opacity=".95"/>
      <path d="${aguja[0].join("")}" stroke="#0d4a25" stroke-width="2" stroke-linecap="round" fill="none"/><path d="${aguja[1].join("")}" stroke="#1d7a3f" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="${aguja[2].join("")}" stroke="#6fcf84" stroke-width="1.4" stroke-linecap="round" fill="none" opacity=".85"/>
      ${vela(112, 176, 70, true)}${vela(164, 158, 84, false)}${vela(236, 158, 78, true)}${vela(288, 176, 64, false)}
      ${[[92, 212], [140, 232], [262, 232], [318, 206], [200, 150], [60, 188]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.4" fill="url(#k-baya)"/><ellipse cx="${x - 1.6}" cy="${y - 2}" rx="1.8" ry="1" fill="#fff" opacity=".85"/>`).join("")}
      ${[[170, 236], [308, 222]].map(([x, y]) => `<g transform="translate(${x} ${y}) rotate(20)"><ellipse rx="8" ry="11" fill="url(#k-pina)"/><path d="M-6 -4 q6 3 12 0 M-7 2 q7 3 14 0 M-5 7 q5 3 10 0" stroke="#2a1608" stroke-width="1.4" fill="none"/></g>`).join("")}
      <g transform="translate(200 238)"><path d="M0 0 q-30 -14 -42 4 q14 14 42 -4z M0 0 q30 -14 42 4 q-14 14 -42 -4z" fill="#b3202a"/><path d="M0 0 q-30 -14 -42 4 M0 0 q30 -14 42 4" stroke="#ff7a86" stroke-width="1.4" fill="none" opacity=".7"/><path d="M-4 2 l-8 18 l8 -4 l4 6z M4 2 l8 18 l-8 -4 l-4 6z" fill="#8e1a22"/><ellipse cx="0" cy="0" rx="6" ry="5" fill="#d93a48"/></g>
    </svg>`;
  };
})();
