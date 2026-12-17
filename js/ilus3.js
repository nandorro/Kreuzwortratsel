// Ilustración: árbol de Navidad antiguo con velas de cera, manzanas y un cubo de agua preparado
window.ILUS = window.ILUS || {};
ILUS.kerzenbaum = () => {
  let sem = 13; const R = () => ((sem = (sem * 16807) % 2147483647) / 2147483647), f = (n) => n.toFixed(1);
  const CX = 200, tiers = [[30, 104, 38], [66, 150, 56], [104, 196, 74], [142, 240, 92]];
  let capas = "", puntas = [];
  tiers.forEach(([yt, yb, w], t) => {
    const osc = [], med = [], luz = [];
    for (let k = 0; k < 30 + t * 8; k++) {
      const lado = k % 2 ? 1 : -1, y0 = yt + 8 + Math.pow(R(), .8) * (yb - yt - 20);
      const largo = (.15 + .85 * ((y0 - yt) / (yb - yt))) * w * (.8 + R() * .25), caida = 8 + R() * 12 + largo * .16;
      const x1 = CX + lado * largo, y1 = y0 + caida, cx = CX + lado * largo * .5, cy = y0 + caida * .1 - 3;
      osc.push(`M${CX} ${f(y0)}Q${f(cx)} ${f(cy)} ${f(x1)} ${f(y1)}`);
      if (k % 4 === t % 4 && largo > w * .5) puntas.push([x1 - lado * 2, y1 - 2]);
      const nag = 8 + Math.round(largo / 5);
      for (let a = 0; a < nag; a++) {
        const u = (a + 1) / (nag + 1), bx = (1 - u) * (1 - u) * CX + 2 * u * (1 - u) * cx + u * u * x1, by = (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * cy + u * u * y1;
        for (const s of [-1, 1]) { const ang = (lado > 0 ? .5 : Math.PI - .5) + s * (.7 + R() * .5), l = 4 + R() * 6, d = `M${f(bx)} ${f(by)}l${f(Math.cos(ang) * l)} ${f(Math.sin(ang) * l + 2)}`; (R() < (lado < 0 ? .5 : .25) ? med : osc).push(d); if (R() < .12) luz.push(d); }
      }
    }
    capas += `<polygon points="${CX},${yt} ${CX + w * .92},${yb - 4} ${CX - w * .92},${yb - 4}" fill="url(#o-vd)"/><path d="${osc.join("")}" stroke="#0a3a1d" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="${med.join("")}" stroke="#1d7a3f" stroke-width="1.3" stroke-linecap="round" fill="none"/><path d="${luz.join("")}" stroke="#7fd392" stroke-width="1" stroke-linecap="round" fill="none" opacity=".7"/>`;
  });
  const velas = puntas.slice(0, 16).map(([x, y], i) => `<g><circle cx="${f(x)}" cy="${f(y - 12)}" r="20" fill="url(#o-halo)"/><path d="M${f(x - 5)} ${f(y + 1)} h10" stroke="#8a8a92" stroke-width="2" stroke-linecap="round"/><rect x="${f(x - 2.4)}" y="${f(y - 15)}" width="4.8" height="15" rx="1" fill="url(#o-cera)"/>
    <path d="M${f(x)} ${f(y - 28)} q-4 8 0 13 q4 -5 0 -13z" fill="url(#o-llama)" class="llama" style="animation-delay:${(i * .23).toFixed(2)}s"/></g>`).join("");
  const adornos = Array.from({ length: 9 }, (_, i) => { const [x, y] = puntas[(i * 3 + 2) % puntas.length] || [CX, 150]; return `<circle cx="${f(x + (i % 2 ? 6 : -6))}" cy="${f(y + 8)}" r="5.4" fill="url(#o-manz)"/><ellipse cx="${f(x + (i % 2 ? 4.4 : -7.6))}" cy="${f(y + 5.6)}" rx="1.8" ry="1" fill="#fff" opacity=".85"/>`; }).join("");
  return `<svg viewBox="0 0 400 260" role="img" aria-label="Árbol de Navidad antiguo con velas de cera, manzanas y un cubo de agua"><defs>
    <radialGradient id="o-fondo" cx=".5" cy=".5" r=".8"><stop offset="0" stop-color="#4a2a14"/><stop offset="1" stop-color="#0b0604"/></radialGradient>
    <linearGradient id="o-vd" x1="0" x2="1"><stop offset="0" stop-color="#1c7a40"/><stop offset=".5" stop-color="#0f5a2d"/><stop offset="1" stop-color="#06301a"/></linearGradient>
    <linearGradient id="o-cera" x1="0" x2="1"><stop offset="0" stop-color="#d9cdaa"/><stop offset=".5" stop-color="#fffaf0"/><stop offset="1" stop-color="#bfae85"/></linearGradient>
    <radialGradient id="o-llama" cx=".5" cy=".8" r=".7"><stop offset="0" stop-color="#fffbe0"/><stop offset=".5" stop-color="#ffc44d"/><stop offset="1" stop-color="#ff6a1c" stop-opacity=".3"/></radialGradient>
    <radialGradient id="o-halo"><stop offset="0" stop-color="#ffd27a" stop-opacity=".6"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
    <radialGradient id="o-manz" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ff7a6a"/><stop offset=".6" stop-color="#c01a1a"/><stop offset="1" stop-color="#5a0808"/></radialGradient>
    <linearGradient id="o-eimer" x1="0" x2="1"><stop offset="0" stop-color="#5a606c"/><stop offset=".4" stop-color="#dfe3ea"/><stop offset="1" stop-color="#6a707c"/></linearGradient>
    <linearGradient id="o-suelo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3a1c"/><stop offset="1" stop-color="#1c0f06"/></linearGradient>
    <linearGradient id="o-agua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd8ff"/><stop offset="1" stop-color="#3f8fd6"/></linearGradient></defs>
    <rect width="400" height="260" fill="url(#o-fondo)"/>
    <rect y="232" width="400" height="28" fill="url(#o-suelo)"/><path d="M0 232 H400" stroke="#a0763a" stroke-opacity=".5" stroke-width="2"/>
    <ellipse cx="200" cy="244" rx="92" ry="9" fill="#000" opacity=".45"/>
    <rect x="194" y="238" width="12" height="12" fill="#3a2410"/>${capas}${adornos}${velas}
    <g transform="translate(200 20)"><path d="M0 -14 L3.4 -4 L14 -4 L5.6 2.6 L8.6 13 L0 7 L-8.6 13 L-5.6 2.6 L-14 -4 L-3.4 -4z" fill="#ffd84d" stroke="#fff3b0"/></g>
    <g><ellipse cx="62" cy="244" rx="30" ry="6" fill="#000" opacity=".45"/><path d="M38 196 h48 l-5 46 h-38z" fill="url(#o-eimer)"/><ellipse cx="62" cy="196" rx="24" ry="5" fill="#8d94a2"/><ellipse cx="62" cy="197" rx="21" ry="3.6" fill="url(#o-agua)"/><path d="M40 186 q22 -22 44 0" stroke="#c8ccd6" stroke-width="2.4" fill="none"/><path d="M44 204 l3 34" stroke="#fff" stroke-width="3" opacity=".5"/><path d="M42 214 h40 M44 228 h36" stroke="#4a505c" stroke-width="1.5" opacity=".6"/></g>
    <g><ellipse cx="338" cy="248" rx="30" ry="6" fill="#000" opacity=".4"/><rect x="316" y="216" width="42" height="30" fill="#b3202a"/><rect x="316" y="216" width="42" height="7" fill="#e04555"/><rect x="334" y="216" width="6" height="30" fill="#ffd84d"/><path d="M337 216 q-12 -12 -16 -4 q4 8 16 4z M337 216 q12 -12 16 -4 q-4 8 -16 4z" fill="#ffd84d"/></g>
  </svg>`;
};
