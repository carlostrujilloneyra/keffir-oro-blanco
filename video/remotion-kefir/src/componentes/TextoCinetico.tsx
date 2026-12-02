import React from 'react';
import {cl, EO, rampa} from '../anim';
import {FUENTE} from '../tema';

/*
  Altura (0 = en su sitio, 1 = arriba) de una letra que cae con gravedad y rebota contra el piso: cae en `tf` s y cada
  rebote alcanza `e`² de la altura anterior. `golpe` (0–1) marca el instante de cada contacto, para aplastar la letra.
*/
const rebote = (dt: number, tf = 0.3, e = 0.38) => {
  if (dt < 0) return {h: 1, golpe: 0};
  if (dt < tf) return {h: 1 - (dt / tf) ** 2, golpe: 0};
  let resto = dt - tf;
  for (let k = 1; k <= 4; k++) {
    const dur = 2 * tf * e ** k;
    if (resto < dur) {
      const u = resto / dur;
      return {h: e ** (2 * k) * 4 * u * (1 - u), golpe: e ** (k - 1) * Math.max(0, 1 - resto / 0.09)};
    }
    resto -= dur;
  }
  return {h: 0, golpe: 0};
};

type Props = {
  txt: string; t: number; en: number; x: number; y: number; tam: number;
  modo: 'rebote' | 'snap';
  color?: string;
  brillo?: string; // color del barrido de brillo que cruza la palabra después de entrar (snap)
  centrado?: boolean; // `x` es el centro de la palabra
  escalon?: number; // segundos entre letra y letra
  sombra?: boolean;
};

/*
  Palabra con letras animadas una por una (Anton, mayúsculas):
  - rebote: cada letra cae desde arriba, se aplasta al tocar y rebota hasta asentarse.
  - snap: cada letra entra de golpe desde grande y desenfocada; luego un barrido de brillo `brillo` cruza la palabra.
*/
export const TextoCinetico: React.FC<Props> = ({txt, t, en, x, y, tam, modo, color = '#FFFFFF', brillo, centrado, escalon = modo === 'rebote' ? 0.045 : 0.03, sombra = true}) => {
  const letras = [...txt.toUpperCase()];
  const letra = (l: string, i: number, capa: 'base' | 'brillo') => {
    const dt = t - en - i * escalon;
    let estilo: React.CSSProperties;
    if (modo === 'rebote') {
      const {h, golpe} = rebote(dt);
      estilo = {translate: `0 ${-h * tam * 2.6}px`, scale: `${1 + golpe * 0.22} ${1 - golpe * 0.26}`, opacity: dt < 0 ? 0 : 1};
    } else {
      const p = rampa(dt, 0, 0.14, 0, 1, EO);
      estilo = {scale: `${1.9 - p * 0.9}`, opacity: cl(p * 2.5), filter: p < 1 ? `blur(${(1 - p) * 10}px)` : undefined, rotate: `${(1 - p) * -8}deg`};
    }
    return (
      <span key={i} style={{display: 'inline-block', transformOrigin: '50% 100%', whiteSpace: 'pre', color: capa === 'base' ? color : brillo, ...estilo}}>{l}</span>
    );
  };
  const fin = en + letras.length * escalon;
  const pb = brillo ? rampa(t, fin + 0.05, fin + 0.75, 0, 1, (k) => k) : 0;
  const caja: React.CSSProperties = {position: 'absolute', left: x, top: y, translate: centrado ? '-50% 0' : undefined, fontFamily: FUENTE.anton, fontSize: tam, lineHeight: 1, whiteSpace: 'nowrap'};
  const mascara = `linear-gradient(105deg, transparent ${pb * 160 - 40}%, #000 ${pb * 160 - 25}%, transparent ${pb * 160 - 10}%)`;
  return (
    <>
      <div style={{...caja, textShadow: sombra ? '0 10px 40px rgba(0,0,0,.45)' : undefined}}>{letras.map((l, i) => letra(l, i, 'base'))}</div>
      {pb > 0 && pb < 1 && <div style={{...caja, WebkitMaskImage: mascara, maskImage: mascara}}>{letras.map((l, i) => letra(l, i, 'brillo'))}</div>}
    </>
  );
};
