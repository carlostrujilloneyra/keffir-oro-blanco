import type {CSSProperties} from 'react';

// Color del kéfir de los efectos por código (GUION natural vaca vs cabra §4b) y la física compartida de las gotas.
export const KEFIR = '#FBF6EA';
export const KEFIR_SOMBRA = '#D9CFBB';
export const GRAVEDAD = 3600; // px/s²

// Partícula lanzada desde (x, y) con velocidad (vx, vy) px/s: posición, ángulo y rapidez a los `dt` s.
export const vuelo = (dt: number, x: number, y: number, vx: number, vy: number, g = GRAVEDAD) => {
  const vyt = vy + g * dt;
  return {x: x + vx * dt, y: y + vy * dt + (g * dt * dt) / 2, ang: (Math.atan2(vyt, vx) * 180) / Math.PI, vel: Math.hypot(vx, vyt)};
};

// Segundo en que una partícula lanzada hacia arriba (vy < 0) vuelve a la altura `caida` px por debajo de su salida.
export const aterriza = (vy: number, caida = 0, g = GRAVEDAD) => (-vy + Math.sqrt(vy * vy + 2 * g * caida)) / g;

// Gota con brillo: círculo con degradado radial (quien la usa la estira en la dirección del movimiento).
export const estiloGota = (color: string, sombra: string): CSSProperties => ({
  borderRadius: '50%',
  background: `radial-gradient(circle at 34% 30%, #FFFFFF 0%, ${color} 38%, ${sombra} 100%)`,
});
