// Comprueba que las 22 palabras están una vez cada una y que las letras sueltas dan la frase oculta.
// Uso: node tests/test_datos.js
global.window = {};
require("../js/datos.js");
const D = window.CRUCI;
const filas = D.filas.map((f) => { const p = f.split("|"); return [...[...p[0]], ...p.slice(1)]; });
const R = filas.length, C = 17;
let fallos = 0;
filas.forEach((f, i) => { if (f.length !== C) { console.log("fila", i, "tiene", f.length); fallos++; } });
const DIRS = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
const usadas = new Set();
D.palabras.forEach((p) => {
  const w = [...p.replace(/ /g, "")]; let n = 0;
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) for (const [dr, dc] of DIRS) {
    let pos = 0, rr = r, cc = c, cs = [], ok = true;
    while (pos < w.length) {
      if (rr < 0 || cc < 0 || rr >= R || cc >= C) { ok = false; break; }
      const t = filas[rr][cc];
      if (t !== w.slice(pos, pos + t.length).join("")) { ok = false; break; }
      cs.push(rr * C + cc); pos += t.length; rr += dr; cc += dc;
    }
    if (ok) { n++; cs.forEach((k) => usadas.add(k)); }
  }
  if (n !== 1) { console.log(p, "aparece", n, "veces"); fallos++; }
});
const sueltas = filas.flat().filter((_, k) => !usadas.has(k)).join("");
const frase = D.frase.flat().filter((x) => x !== "." && x !== "!").join("");
console.log("sueltas:", sueltas); console.log("frase:  ", frase);
if (sueltas !== frase) { console.log("NO coinciden"); fallos++; }
console.log(fallos ? "FALLOS: " + fallos : "OK: 22 palabras y frase correcta");
process.exit(fallos ? 1 : 0);
