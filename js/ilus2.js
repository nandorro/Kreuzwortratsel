// Ilustraciones vectoriales detalladas 2/2: bota de Nikolaus, belén y mercado de Navidad
window.ILUS = window.ILUS || {};
(function () {
  const rng = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const f = (n) => n.toFixed(1);

  // ---- Nikolaus: bota llena de nueces, mandarinas, chocolate y dulces; la Rute del Krampus
  ILUS.nikolaus = () => {
    const R = rng(3); let nieve = "";
    for (let i = 0; i < 60; i++) nieve += `<circle cx="${f(R() * 400)}" cy="${f(R() * 150)}" r="${f(.8 + R() * 1.8)}" fill="#fff" opacity="${f(.3 + R() * .6)}"/>`;
    const mand = (x, y, r) => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="url(#n-mand)"/><ellipse cx="${x - r * .35}" cy="${y - r * .4}" rx="${r * .35}" ry="${r * .2}" fill="#fff" opacity=".6"/><path d="M${x} ${y - r} q4 -5 9 -3 q-3 5 -9 3z" fill="#2f8c4c"/></g>`;
    const nuss = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><ellipse rx="9" ry="7" fill="url(#n-nuss)"/><path d="M0 -7 v14" stroke="#3a2008" stroke-width="1.2" opacity=".7"/><ellipse cx="-3" cy="-3" rx="3" ry="1.6" fill="#f0c890" opacity=".6"/></g>`;
    let rute = ""; for (let i = 0; i < 9; i++) rute += `<path d="M0 0 q${f(-10 + R() * 20)} ${f(-30 - R() * 20)} ${f(-26 + i * 6.5)} ${f(-90 - R() * 12)}" stroke="${i % 2 ? "#8a6a3a" : "#5a4020"}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
    return `<svg viewBox="0 -36 400 296" role="img" aria-label="Bota de Nikolaus llena de nueces, mandarinas, chocolate y dulces"><defs>
      <linearGradient id="n-fondo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1a3c"/><stop offset="1" stop-color="#2a4a80"/></linearGradient>
      <linearGradient id="n-cuero" x1="0" x2="1"><stop offset="0" stop-color="#7a4620"/><stop offset=".35" stop-color="#4a2410"/><stop offset="1" stop-color="#1f0e06"/></linearGradient>
      <linearGradient id="n-suelo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a5230"/><stop offset="1" stop-color="#3a2410"/></linearGradient>
      <radialGradient id="n-mand" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#ffc060"/><stop offset=".6" stop-color="#f07a10"/><stop offset="1" stop-color="#a83a00"/></radialGradient>
      <radialGradient id="n-nuss" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#c4915a"/><stop offset="1" stop-color="#5a3414"/></radialGradient>
      <linearGradient id="n-foil" x1="0" x2="1"><stop offset="0" stop-color="#8e1a22"/><stop offset=".4" stop-color="#ff5566"/><stop offset=".6" stop-color="#d12a3a"/><stop offset="1" stop-color="#6a0f16"/></linearGradient>
      <linearGradient id="n-pel" x1="0" x2="1"><stop offset="0" stop-color="#e8dcc0"/><stop offset="1" stop-color="#fff"/></linearGradient>
      <radialGradient id="n-lkh" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#c47a3a"/><stop offset="1" stop-color="#5a2e10"/></radialGradient>
      <filter id="n-bl"><feGaussianBlur stdDeviation="3"/></filter></defs>
      <rect y="-36" width="400" height="296" fill="url(#n-fondo)"/>${nieve}
      <rect x="0" y="196" width="400" height="64" fill="url(#n-suelo)"/><path d="M0 196 H400" stroke="#c9a06a" stroke-width="2" opacity=".5"/><path d="M0 214 H400 M0 232 H400" stroke="#2a1608" stroke-width="1.5" opacity=".6"/>
      <ellipse cx="190" cy="216" rx="96" ry="14" fill="#000" opacity=".45" filter="url(#n-bl)"/>
      <path d="M126 70 H214 L222 150 Q224 168 244 176 Q276 186 276 208 Q276 222 256 222 H126 Q118 222 120 208z" fill="url(#n-cuero)"/>
      <path d="M126 70 H214" stroke="#a0662f" stroke-width="3"/><path d="M134 76 L140 190 Q142 206 130 214" stroke="#a0662f" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>
      <path d="M118 208 H276" stroke="#e8c8a0" stroke-width="2" opacity=".35"/><path d="M122 222 H264 Q276 222 276 210 H120 Q116 220 122 222z" fill="#150a04"/>
      <rect x="116" y="48" width="108" height="30" rx="6" fill="#f4f1e8"/><path d="M118 60 q12 10 24 0 q12 10 24 0 q12 10 24 0 q12 10 24 0 q12 10 20 0" fill="#fff" opacity=".6"/><rect x="116" y="48" width="108" height="30" rx="6" fill="none" stroke="#d8d0bc"/>
      <path d="M130 56 l4 -6 l4 6 l4 -6 l4 6" stroke="#d8d0bc" stroke-width="1.4" fill="none"/>
      <ellipse cx="170" cy="70" rx="46" ry="9" fill="#1a0c05" opacity=".0"/>
      ${mand(152, 40, 15)}${mand(190, 36, 14)}${nuss(133, 38, -20)}${nuss(212, 40, 25)}${nuss(171, 24, 8)}
      <g transform="translate(168 8)"><path d="M-20 62 L-12 0 L12 0 L20 62z" fill="url(#n-foil)"/><path d="M-14 20 h28 l1 8 h-30z" fill="#fff" opacity=".9"/><circle cx="0" cy="-8" r="9" fill="#f5cfa5"/><path d="M-9 -8 q9 6 18 0 v8 q-9 8 -18 0z" fill="url(#n-pel)"/><path d="M-11 -12 L0 -34 L11 -12z" fill="#d12a3a"/><path d="M-11 -12 h22" stroke="#ffd84d" stroke-width="2.4"/><circle cx="-3" cy="-9" r="1" fill="#222"/><circle cx="3" cy="-9" r="1" fill="#222"/><path d="M-12 30 q8 -4 12 2 q6 -8 12 -2" stroke="#ffe27a" stroke-width="1.3" fill="none" opacity=".7"/></g>
      <g transform="translate(236 62) rotate(14)"><path d="M0 0 c-18 -28 -44 -6 -22 14 l22 22 l22 -22 c22 -20 -4 -42 -22 -14z" fill="url(#n-lkh)" transform="scale(.9)"/><path d="M-14 18 q14 12 28 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-10 10 q10 5 20 0" stroke="#ffd0d0" stroke-width="1.6" fill="none"/></g>
      <g transform="translate(112 130) rotate(-12)"><path d="M0 0 v46 q0 10 -10 10 q-10 0 -10 -8" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M0 4 v40 M-1 54 q-8 0 -9 -6" stroke="#d12a3a" stroke-width="3" fill="none" stroke-dasharray="6 7" stroke-linecap="butt"/></g>
      <g transform="translate(292 214)"><g transform="scale(1 1)">${rute}</g><path d="M-6 -4 q6 6 12 0" stroke="#d12a3a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-6 -4 l-6 8 M6 -4 l6 8" stroke="#d12a3a" stroke-width="2.5" stroke-linecap="round"/></g>
      <g transform="translate(250 204)">${mand(0, 0, 11)}${mand(22, 4, 10)}${nuss(-18, 6, 40)}</g>
      <g transform="translate(60 210)">${nuss(0, 0, 10)}${nuss(16, 6, -30)}${nuss(-10, 8, 60)}</g>
    </svg>`;
  };

  // ---- Belén: establo, pesebre iluminado, estrella y los regalos de los Reyes
  ILUS.krippe = () => {
    const R = rng(8); let estrellas = "", paja = "", techo = "";
    for (let i = 0; i < 70; i++) estrellas += `<circle cx="${f(R() * 400)}" cy="${f(R() * 120)}" r="${f(.4 + R() * 1.1)}" fill="#fff" opacity="${f(.3 + R() * .7)}"/>`;
    for (let i = 0; i < 160; i++) { const x = 150 + R() * 100, y = 192 + R() * 26; paja += `<path d="M${f(x)} ${f(y)} l${f(-8 + R() * 16)} ${f(-3 - R() * 6)}" stroke="${R() < .5 ? "#e8c46a" : "#b8923c"}" stroke-width="1.3" stroke-linecap="round"/>`; }
    for (let i = 0; i < 120; i++) { const x = 92 + R() * 216, y = 48 + R() * 52; const lim = 108 - Math.abs(x - 200) * .46; if (y > lim - 52 && y < lim + 4) techo += `<path d="M${f(x)} ${f(y)} l${f(-3 + R() * 6)} ${f(8 + R() * 6)}" stroke="${R() < .5 ? "#8a6a30" : "#5a4018"}" stroke-width="1.6" stroke-linecap="round"/>`; }
    return `<svg viewBox="0 0 400 260" role="img" aria-label="Belén: el Niño Jesús en el pesebre bajo la estrella, con los regalos de los Reyes Magos"><defs>
      <linearGradient id="k-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050a20"/><stop offset=".7" stop-color="#14285a"/><stop offset="1" stop-color="#31406e"/></linearGradient>
      <radialGradient id="k-luz" cx=".5" cy=".6" r=".6"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".95"/><stop offset=".5" stop-color="#ffb347" stop-opacity=".45"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
      <linearGradient id="k-madera" x1="0" x2="1"><stop offset="0" stop-color="#7a5230"/><stop offset=".5" stop-color="#4a2e14"/><stop offset="1" stop-color="#2a180a"/></linearGradient>
      <linearGradient id="k-suelo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a4a30"/><stop offset="1" stop-color="#1f180e"/></linearGradient>
      <radialGradient id="k-est" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#fff3a0"/><stop offset="1" stop-color="#ffd84d" stop-opacity="0"/></radialGradient>
      <radialGradient id="k-oro" cx=".3" cy=".3" r=".9"><stop offset="0" stop-color="#fff0a0"/><stop offset=".5" stop-color="#e0a82a"/><stop offset="1" stop-color="#8a5a08"/></radialGradient>
      <linearGradient id="k-azul" x1="0" x2="1"><stop offset="0" stop-color="#4a66b8"/><stop offset="1" stop-color="#1a2a66"/></linearGradient>
      <linearGradient id="k-pano" x1="0" x2="1"><stop offset="0" stop-color="#f4ead0"/><stop offset="1" stop-color="#cdbd96"/></linearGradient></defs>
      <rect width="400" height="260" fill="url(#k-cielo)"/>${estrellas}
      <g><path d="M200 0 L214 118 H186z" fill="#fff6c0" opacity=".13"/><circle cx="200" cy="34" r="30" fill="url(#k-est)"/><path d="M200 8 L204 30 L226 34 L204 38 L200 60 L196 38 L174 34 L196 30z" fill="#fff"/><path d="M180 14 L198 32 M220 14 L202 32" stroke="#fff6c0" stroke-width="1" opacity=".6"/></g>
      <path d="M0 196 Q100 176 200 190 Q300 176 400 196 V260 H0z" fill="url(#k-suelo)"/>
      <path d="M0 170 Q70 150 120 172 L120 190 H0z M280 172 Q330 150 400 170 V190 H280z" fill="#0b1226"/>
      <circle cx="200" cy="176" r="96" fill="url(#k-luz)"/>
      <rect x="96" y="96" width="9" height="100" fill="url(#k-madera)"/><rect x="295" y="96" width="9" height="100" fill="url(#k-madera)"/>
      <path d="M84 110 L200 48 L316 110 L316 122 L200 62 L84 122z" fill="#5a4018"/>${techo}
      <path d="M84 110 L200 48 L316 110" stroke="#c9a85a" stroke-width="2" fill="none" opacity=".5"/>
      <rect x="105" y="100" width="190" height="100" fill="#1a0f06" opacity=".55"/>
      <g><rect x="152" y="186" width="96" height="20" rx="4" fill="url(#k-madera)"/><path d="M152 190 h96 M152 196 h96" stroke="#2a180a" stroke-width="1" opacity=".6"/><path d="M158 206 l-10 22 M242 206 l10 22" stroke="url(#k-madera)" stroke-width="6" stroke-linecap="round"/>${paja}</g>
      <g><ellipse cx="200" cy="190" rx="26" ry="9" fill="url(#k-pano)"/><circle cx="196" cy="183" r="8" fill="#f5cfa5"/><ellipse cx="193" cy="180" rx="3.4" ry="2" fill="#fff" opacity=".5"/><path d="M190 184 q3 2 6 0" stroke="#7a4a30" stroke-width=".8" fill="none"/><circle cx="196" cy="183" r="12" fill="none" stroke="#fff3b0" stroke-opacity=".5" stroke-width="3"/></g>
      <g><path d="M120 196 q-10 -40 4 -64 q12 -10 22 2 q8 30 4 62z" fill="url(#k-azul)"/><circle cx="133" cy="126" r="11" fill="#f0c8a0"/><path d="M121 122 q12 -16 24 0 q-2 12 -12 12 q-10 0 -12 -12z" fill="#e8dcc0"/><path d="M124 134 q9 10 18 0" fill="#e8dcc0"/><ellipse cx="128" cy="124" rx="3" ry="1.6" fill="#fff" opacity=".35"/></g>
      <g><path d="M280 198 q8 -40 -4 -66 q-10 -10 -22 0 q-8 30 -2 66z" fill="#7a5a3a"/><circle cx="266" cy="126" r="11" fill="#e8b890"/><path d="M256 124 q10 -14 20 0 q0 6 -4 8 q-6 6 -12 0 q-4 -2 -4 -8z" fill="#4a2e14"/><path d="M259 120 q7 -8 14 0" stroke="#e8dcc0" stroke-width="2" fill="none"/><rect x="288" y="120" width="3" height="76" rx="1.5" fill="#5a3a1a"/></g>
      <g><ellipse cx="98" cy="214" rx="40" ry="6" fill="#000" opacity=".4"/><rect x="62" y="206" width="26" height="14" rx="3" fill="url(#k-oro)"/><rect x="62" y="206" width="26" height="4" fill="#fff6b0" opacity=".6"/><path d="M62 212 h26" stroke="#8a5a08"/><path d="M104 220 q-12 -2 -10 -14 q0 -8 6 -10 h10 q4 2 4 10 q2 12 -10 14z" fill="#c8c8d4"/><path d="M98 196 h12 v-6 h-12z" fill="#8a8a98"/><circle cx="102" cy="206" r="3" fill="#fff" opacity=".7"/>
         <path d="M312 220 q-3 -22 8 -22 q11 0 8 22z" fill="#9aa6d8"/><rect x="316" y="190" width="8" height="10" fill="#7a86b8"/><ellipse cx="318" cy="205" rx="2" ry="6" fill="#fff" opacity=".5"/>
         <g transform="translate(350 216)"><ellipse cx="0" cy="6" rx="22" ry="4" fill="#000" opacity=".35"/><path d="M-12 6 h24 l-3 -14 h-18z" fill="#b8860b"/><path d="M-9 -8 q9 -14 18 0" fill="#e0a82a"/></g></g>
    </svg>`;
  };

  // ---- Mercado de Navidad: casetas de madera con luces, Lebkuchenherzen, Stollen y Glühwein
  ILUS.markt = () => {
    const R = rng(17); let nieve = "", bokeh = "", bombillas = "";
    for (let i = 0; i < 70; i++) nieve += `<circle cx="${f(R() * 400)}" cy="${f(R() * 260)}" r="${f(.7 + R() * 1.7)}" fill="#fff" opacity="${f(.25 + R() * .6)}"/>`;
    for (let i = 0; i < 12; i++) bokeh += `<circle cx="${f(20 + R() * 360)}" cy="${f(40 + R() * 90)}" r="${f(10 + R() * 16)}" fill="url(#m-bk)"/>`;
    for (let i = 0; i < 17; i++) { const x = 22 + i * 22, y = 86 + Math.sin(i / 16 * 6.283 * 1.5) * 5 + (i % 2 ? 2 : 0); bombillas += `<circle cx="${x}" cy="${f(y + 6)}" r="3.4" fill="#ffe08a"/><circle cx="${x}" cy="${f(y + 6)}" r="9" fill="url(#m-bk)"/>`; }
    const herz = (x, y, c) => `<g transform="translate(${x} ${y})"><path d="M0 24 c-18 -16 -20 -30 -9 -34 c6 -2 9 3 9 6 c0 -3 3 -8 9 -6 c11 4 9 18 -9 34z" fill="url(#m-lkh)"/><path d="M-9 -8 q9 -4 18 0" stroke="#fff" stroke-width="1.4" fill="none" opacity=".8"/><path d="M-6 6 h12 M-4 11 h8" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><circle cx="-8" cy="-2" r="1.6" fill="${c}"/><circle cx="8" cy="-2" r="1.6" fill="${c}"/><path d="M-4 -12 q4 -10 8 0" stroke="${c}" stroke-width="1.4" fill="none"/></g>`;
    const taza = (x, y) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="18" rx="12" ry="3" fill="#000" opacity=".35"/><path d="M-10 0 h20 l-2 18 h-16z" fill="url(#m-taza)"/><path d="M10 4 q10 0 8 8 q-2 5 -9 4" stroke="#c9302c" stroke-width="3" fill="none"/><ellipse cx="0" cy="1" rx="10" ry="2.4" fill="#7a1230"/><ellipse cx="-3" cy="0.4" rx="4" ry="1" fill="#ff8a96" opacity=".6"/><path d="M-4 -4 q-4 -8 0 -14 M4 -4 q4 -8 0 -14" stroke="#fff" stroke-width="2" fill="none" opacity=".35" stroke-linecap="round"/></g>`;
    return `<svg viewBox="0 0 400 260" role="img" aria-label="Mercado de Navidad: casetas con Lebkuchenherzen, Stollen y Glühwein bajo la nieve"><defs>
      <linearGradient id="m-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1230"/><stop offset="1" stop-color="#2a3a70"/></linearGradient>
      <radialGradient id="m-bk"><stop offset="0" stop-color="#ffd27a" stop-opacity=".85"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
      <linearGradient id="m-madera" x1="0" x2="1"><stop offset="0" stop-color="#8a5a30"/><stop offset=".5" stop-color="#5a3518"/><stop offset="1" stop-color="#2e1a0a"/></linearGradient>
      <linearGradient id="m-techo" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e8e8ee"/><stop offset="1" stop-color="#b8bccc"/></linearGradient>
      <radialGradient id="m-in" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#ffe9a8"/><stop offset=".6" stop-color="#ffb347"/><stop offset="1" stop-color="#a8501a"/></radialGradient>
      <radialGradient id="m-lkh" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#c47a3a"/><stop offset="1" stop-color="#5a2e10"/></radialGradient>
      <linearGradient id="m-taza" x1="0" x2="1"><stop offset="0" stop-color="#e8e0d0"/><stop offset="1" stop-color="#a89878"/></linearGradient>
      <linearGradient id="m-stollen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf6"/><stop offset=".5" stop-color="#e8d4a8"/><stop offset="1" stop-color="#b8924e"/></linearGradient>
      <linearGradient id="m-suelo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8dcea"/><stop offset="1" stop-color="#8a93b4"/></linearGradient></defs>
      <rect width="400" height="260" fill="url(#m-cielo)"/>${bokeh}
      <path d="M0 120 L40 90 L40 70 L48 70 L48 60 L56 40 L64 60 L64 70 L72 70 L72 90 L110 120z M300 120 L330 96 L330 62 L338 44 L346 62 L346 96 L380 120z" fill="#0a1026"/>
      <path d="M0 200 Q200 184 400 200 V260 H0z" fill="url(#m-suelo)"/>
      <rect x="28" y="108" width="344" height="100" fill="#2a160a"/><rect x="28" y="118" width="344" height="84" fill="url(#m-in)"/>
      <rect x="28" y="108" width="14" height="100" fill="url(#m-madera)"/><rect x="358" y="108" width="14" height="100" fill="url(#m-madera)"/><rect x="196" y="108" width="8" height="100" fill="url(#m-madera)"/>
      <path d="M14 112 L200 70 L386 112 L386 126 L200 86 L14 126z" fill="#b3202a"/><path d="M14 112 L200 70 L386 112" stroke="#fff" stroke-width="3" fill="none" opacity=".35"/>
      ${Array.from({ length: 12 }, (_, k) => `<path d="M${14 + k * 31} ${126 - k * 2.2 + (k > 5 ? (k - 5) * 4.4 : 0)} l14 -3 v10 l-14 3z" fill="#fff" opacity=".9"/>`).join("")}
      <path d="M8 108 Q200 56 392 108 Q392 98 380 96 Q200 46 20 96 Q8 98 8 108z" fill="url(#m-techo)"/><path d="M14 104 Q60 92 90 100 M300 98 Q340 92 384 104" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/>
      ${bombillas}
      <rect x="20" y="188" width="360" height="22" fill="url(#m-madera)"/><rect x="20" y="188" width="360" height="4" fill="#c28a52" opacity=".7"/>
      ${herz(70, 118, "#e04555")}${herz(112, 124, "#3fa05a")}${herz(154, 116, "#e04555")}${herz(250, 118, "#3fa05a")}${herz(292, 124, "#e04555")}${herz(334, 116, "#3fa05a")}
      <g><ellipse cx="86" cy="182" rx="40" ry="6" fill="#000" opacity=".3"/><path d="M48 184 q4 -28 38 -28 q34 0 38 28z" fill="url(#m-stollen)"/><path d="M60 176 q26 -14 52 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>${Array.from({ length: 22 }, () => `<circle cx="${f(54 + R() * 64)}" cy="${f(160 + R() * 20)}" r="1.4" fill="#fff" opacity=".85"/>`).join("")}</g>
      <g><ellipse cx="170" cy="184" rx="24" ry="4" fill="#000" opacity=".3"/>${Array.from({ length: 5 }, (_, k) => `<ellipse cx="${150 + k * 10}" cy="${178 - (k % 2) * 3}" rx="8" ry="5" fill="#a8641c" transform="rotate(${-20 + k * 10} ${150 + k * 10} 178)"/><ellipse cx="${148 + k * 10}" cy="${176 - (k % 2) * 3}" rx="3" ry="1.4" fill="#e0a860" opacity=".7"/>`).join("")}</g>
      ${taza(246, 168)}${taza(272, 168)}${taza(298, 168)}
      <g><circle cx="338" cy="176" r="10" fill="#c48a3a"/><circle cx="356" cy="178" r="9" fill="#c48a3a"/><circle cx="347" cy="166" r="9.5" fill="#d99a48"/><ellipse cx="344" cy="162" rx="3" ry="1.5" fill="#fff" opacity=".6"/></g>
      <path d="M200 140 a14 14 0 0 1 14 0 v12 h-14z" fill="none"/>${nieve}
    </svg>`;
  };
})();
