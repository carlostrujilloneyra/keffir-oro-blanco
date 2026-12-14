import React from 'react';
import {AbsoluteFill} from 'remotion';
import {cl, muelle, pulso, useT} from '../../anim';
import {CapasFoto, type FotoCapas} from '../../componentes/CapasFoto';
import {FUENTE, PAPEL, SEGURA} from '../../tema';

export type ConteoPasosProps = {
  foto: FotoCapas;
  numero: {txt: string; en: number}; // la cifra gigante ("3"), cuando la voz la dice
  palabra: {txt: string; en: number}; // debajo ("PASOS")
  cuenta: number[]; // un círculo numerado por golpe de la música (1 · 2 · 3)
  color: string; tinta: string;
};

const CIRCULO = 112;

/*
  Promesa en cifra: un número gigante con su palabra en la columna libre de la izquierda, sobre la foto en capas con
  push-in a la botella, y la cuenta 1 · 2 · 3: un círculo por golpe que entra con rebote y late.
*/
export const ConteoPasos: React.FC<ConteoPasosProps> = ({foto, numero, palabra, cuenta, color, tinta}) => {
  const t = useT();
  const n = muelle(t, numero.en, true), w = muelle(t, palabra.en);
  return (
    <AbsoluteFill>
      <CapasFoto t={t} foto={foto} />
      <div style={{position: 'absolute', left: SEGURA.x0, top: 200, fontFamily: FUENTE.anton, fontSize: 520, lineHeight: 1, color, opacity: cl(n * 3),
        scale: `${1.5 - 0.5 * n}`, transformOrigin: '30% 60%', textShadow: '0 24px 70px rgba(0,0,0,.55)'}}>{numero.txt}</div>
      <div style={{position: 'absolute', left: SEGURA.x0, top: 740, fontFamily: FUENTE.anton, fontSize: 150, lineHeight: 1, color: PAPEL, textTransform: 'uppercase',
        opacity: w, translate: `0 ${(1 - w) * 50}px`, textShadow: '0 10px 40px rgba(0,0,0,.5)'}}>{palabra.txt}</div>
      {cuenta.map((g, i) => {
        if (t < g - 0.02) return null;
        const p = muelle(t, g, true), late = pulso(t, g, 0.06, 0.4);
        return (
          <div key={g} style={{position: 'absolute', left: SEGURA.x0 + i * (CIRCULO + 22), top: 940, width: CIRCULO, height: CIRCULO, borderRadius: '50%', background: color,
            display: 'grid', placeItems: 'center', fontFamily: FUENTE.anton, fontSize: 74, color: tinta, scale: `${p * (1 + late * 0.14)}`, boxShadow: `0 0 ${20 + late * 40}px ${color}`}}>
            {i + 1}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
