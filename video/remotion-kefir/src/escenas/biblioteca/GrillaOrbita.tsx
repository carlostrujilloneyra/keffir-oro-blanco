import React from 'react';
import {AbsoluteFill, Img, random, staticFile} from 'remotion';
import {cl, EIO, muelle, rampa, useT} from '../../anim';
import {Burbujas} from '../../componentes/efectos/Burbujas';
import {IconoMicrobiota} from '../../componentes/Iconos';
import {IconoProbioticosRacimo} from '../../componentes/PiezasProducto';
import {Linea, Sale} from '../../componentes/Texto';
import {Chip} from '../../componentes/Vidrio';
import {ALTO, ANCHO, SEGURA} from '../../tema';
import {Halo} from '../comunes';
import {useTramo} from './comun';

export type GrillaOrbitaProps = {
  fondo: string; color: string; // fondo liso y color de los puntos encendidos y los racimos
  botellas: {src: string; ancho: number; alto: number; x: number}[]; base: number; // recortes de pie sobre `base`
  encabezado: string; // fijo desde el inicio de la escena ("Los dos")
  frases: {txt: string; resalta?: string; en: number}[]; // bajo el encabezado, cada una reemplaza a la anterior
  sub: {txt: string; en: number};
  orbita: {en: number; cx: number; cy: number; r: number};
  racimos?: number;
};

const PASO = 60; // separación de la grilla
const ESTELA = 8; // muestras de la estela de cada racimo (cada 0.07 s)
const ACHATA = 0.34; // alto de la órbita respecto de su ancho (perspectiva)

/*
  Grilla de probióticos: sobre un fondo liso, racimos de probióticos (SVG propio) recorren una grilla de puntos y la
  encienden a su paso dejando una estela; en `orbita.en` se ordenan en una órbita elíptica alrededor de las botellas
  (la mitad de atrás de la órbita y sus racimos pasan detrás de ellas). Encabezado fijo, frases, chip y burbujas.
*/
export const GrillaOrbita: React.FC<GrillaOrbitaProps> = ({fondo, color, botellas, base, encabezado, frases, sub, orbita, racimos = 7}) => {
  const t = useT();
  const {inicio} = useTramo();
  const q = rampa(t, orbita.en, orbita.en + 0.9, 0, 1, EIO);
  // posición de cada racimo: deambula por la pantalla y luego se suma a la órbita
  const pos = (i: number, s: number) => {
    const a = 0.35 + random(`racimo-a${i}`) * 0.4, b = 0.28 + random(`racimo-b${i}`) * 0.35;
    const libre = {x: 540 + Math.sin(s * a + i * 2.1) * 440, y: 980 + Math.sin(s * b + i * 1.3) * 700};
    const ang = (i / racimos) * Math.PI * 2 + s * 1.1;
    const enOrbita = {x: orbita.cx + Math.cos(ang) * orbita.r, y: orbita.cy + Math.sin(ang) * orbita.r * ACHATA};
    return {x: libre.x + (enOrbita.x - libre.x) * q, y: libre.y + (enOrbita.y - libre.y) * q, frente: Math.sin(ang) * q};
  };
  const ahora = Array.from({length: racimos}, (_, i) => pos(i, t));
  const estela = Array.from({length: ESTELA}, (_, k) => Array.from({length: racimos}, (_, i) => pos(i, t - k * 0.07)));
  const puntos: React.ReactNode[] = [];
  for (let y = PASO / 2; y < ALTO; y += PASO)
    for (let x = PASO / 2; x < ANCHO; x += PASO) {
      let luz = 0;
      estela.forEach((fila, k) => fila.forEach((p) => (luz = Math.max(luz, Math.exp(-(((p.x - x) ** 2 + (p.y - y) ** 2) / 110 ** 2)) * (1 - k / ESTELA)))));
      puntos.push(<circle key={`${x}-${y}`} cx={x} cy={y} r={4 + luz * 7} fill={luz > 0.05 ? color : '#FFFFFF'} opacity={0.26 + luz * 0.74} />);
    }
  const racimo = (i: number) => {
    const p = ahora[i], tam = 104 * (1 + p.frente * 0.2);
    return (
      <div key={i} style={{position: 'absolute', left: p.x - tam / 2, top: p.y - tam / 2, rotate: `${t * 40 + i * 60}deg`, filter: `drop-shadow(0 0 20px ${color})`}}>
        <IconoProbioticosRacimo tam={tam} color={color} id={`racimo-${i}`} />
      </div>
    );
  };
  // órbita: la mitad de atrás se dibuja detrás de las botellas y la de adelante encima
  const arco = (adelante: boolean) => {
    const {cx, cy, r} = orbita, ry = r * ACHATA;
    return (
      <svg width={ANCHO} height={ALTO} style={{position: 'absolute', inset: 0, opacity: q, filter: `drop-shadow(0 0 12px ${color})`}}>
        <path d={`M${cx - r} ${cy} A${r} ${ry} 0 0 ${adelante ? 0 : 1} ${cx + r} ${cy}`} fill="none" stroke={color} strokeWidth={adelante ? 6 : 4} opacity={adelante ? 0.9 : 0.5} strokeLinecap="round" />
      </svg>
    );
  };
  const entra = muelle(t, inicio + 0.1); // las botellas suben al empezar la escena
  return (
    <AbsoluteFill style={{background: fondo}}>
      <svg width={ANCHO} height={ALTO} style={{position: 'absolute', inset: 0}}>{puntos}</svg>
      <Burbujas t={t} desde={orbita.en - 0.5} x0={200} x1={880} y0={620} y1={1460} n={14} semilla="grilla" />
      <Halo x={orbita.cx} y={orbita.cy} d={1000} color={color} fuerza={0.22 + q * 0.2} />
      {arco(false)}
      {ahora.map((p, i) => (p.frente < 0 ? racimo(i) : null))}
      {botellas.map((b, i) => (
        <Img key={b.src} src={staticFile(b.src)} style={{position: 'absolute', left: b.x - b.ancho / 2, top: base - b.alto + (1 - entra) * 700, width: b.ancho, height: b.alto, opacity: cl(entra * 2),
          filter: 'drop-shadow(0 30px 40px rgba(0,0,0,.5))', rotate: `${(i ? 1 : -1) * 2}deg`}} />
      ))}
      {arco(true)}
      {ahora.map((p, i) => (p.frente >= 0 ? racimo(i) : null))}
      <Linea txt={encabezado} t={t} en={inicio + 0.05} y={226} tam={110} sombra />
      {frases.map((f, i) => (
        <Sale key={f.txt} t={t} en={(frases[i + 1]?.en ?? 1e6) - 0.25}>
          <Linea txt={f.txt} t={t} en={f.en} y={350} tam={100} resalta={f.resalta} colorResalta={color} sombra />
        </Sale>
      ))}
      <div style={{position: 'absolute', left: SEGURA.x0, top: 478, opacity: rampa(t, sub.en, sub.en + 0.35), translate: `0 ${(1 - rampa(t, sub.en, sub.en + 0.45)) * 24}px`}}>
        <Chip txt={sub.txt} Icono={IconoMicrobiota} tamIcono={46} estilo={{fontSize: 40, height: 78}} />
      </div>
    </AbsoluteFill>
  );
};
