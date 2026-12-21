'use strict';

// Añade velocidades y aceleraciones a filas ordenadas por tiempo.
function addKinematics(rows) {
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i];
    r.vx = r.vy = r.v = r.ax = r.ay = r.a = NaN;
    if (i === 0 || i === rows.length - 1) continue;
    const p = rows[i - 1], q = rows[i + 1];
    const h1 = r.t - p.t, h2 = q.t - r.t;
    const dx1 = (r.x - p.x) / h1, dx2 = (q.x - r.x) / h2;
    const dy1 = (r.y - p.y) / h1, dy2 = (q.y - r.y) / h2;
    // Derivada de la parábola por los tres puntos, válida también con pasos desiguales.
    r.vx = (h2 * dx1 + h1 * dx2) / (h1 + h2);
    r.vy = (h2 * dy1 + h1 * dy2) / (h1 + h2);
    r.v = Math.hypot(r.vx, r.vy);
    r.ax = 2 * (dx2 - dx1) / (h1 + h2);
    r.ay = 2 * (dy2 - dy1) / (h1 + h2);
    r.a = Math.hypot(r.ax, r.ay);
  }
  return rows;
}

// Permite probar los cálculos con Node sin dependencias ni DOM.
if (typeof module !== 'undefined' && module.exports) module.exports = { addKinematics };
