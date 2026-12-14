import React from 'react';
import {AbsoluteFill} from 'remotion';
import {rampa, useT} from '../../anim';
import {CapasFoto, type FotoCapas} from '../../componentes/CapasFoto';
import {ContadorMedida} from '../../componentes/ContadorMedida';
import {Burbujas} from '../../componentes/efectos/Burbujas';
import {FraseClave, type Bloque} from '../../componentes/FraseClave';
import {InsigniaPaso, NumeroGigante} from '../../componentes/NumeroPaso';

export type VaivenShotProps = {
  foto: FotoCapas; // la cámara hace el paneo de la botella al vaso en la misma imagen
  pivote: [number, number]; // base de la botella recortada
  vaiven: {desde: number; hasta: number; grados: number; periodo: number};
  burbujas: {en: number; x0: number; x1: number; y0: number; y1: number}; // dentro de la botella (coordenadas de la imagen)
  contador: {en: number; llega: number; a: number; unidad: string; x: number; y: number; barra?: {x: number; arriba: number; abajo: number}};
  numero: {n: string; en: number};
  textos: Bloque[];
  color: string; tinta: string;
};

/*
  Paso con botella que se agita: la capa de la botella se mece de un lado a otro sobre su base (fondo limpio detrás),
  suben burbujas dentro de ella y la cámara pasa, en la misma imagen, al vaso servido, donde se cuenta la medida.
*/
export const VaivenShot: React.FC<VaivenShotProps> = ({foto, pivote, vaiven, burbujas, contador, numero, textos, color, tinta}) => {
  const t = useT();
  const amplitud = rampa(t, vaiven.desde, vaiven.desde + 0.35) * (1 - rampa(t, vaiven.hasta - 0.4, vaiven.hasta));
  const giro = vaiven.grados * amplitud * Math.sin(((t - vaiven.desde) * 2 * Math.PI) / vaiven.periodo);
  return (
    <AbsoluteFill>
      <CapasFoto t={t} foto={foto} giro={giro} pivote={pivote} enFondo={<NumeroGigante t={t} n={numero.n} en={numero.en} color={color} />}
        enCapa={<Burbujas t={t} desde={burbujas.en} x0={burbujas.x0} x1={burbujas.x1} y0={burbujas.y0} y1={burbujas.y1} n={16} tam={24} semilla="vaiven" />} />
      <InsigniaPaso t={t} n={numero.n} en={numero.en} color={color} tinta={tinta} />
      {textos.map((b, i) => <FraseClave key={i} t={t} b={b} acento={color} />)}
      <ContadorMedida t={t} {...contador} color={color} />
    </AbsoluteFill>
  );
};
