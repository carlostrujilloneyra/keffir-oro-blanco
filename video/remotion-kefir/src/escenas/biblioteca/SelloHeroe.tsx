import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useT} from '../../anim';
import {GotasParallax} from '../../componentes/efectos/Gotas';
import {BarridoLuz} from '../../componentes/PiezasProducto';
import {Sello} from '../../componentes/Sello';
import {FotoEscena, TituloDoble, type Titulo} from './comun';

export type SelloHeroeProps = {
  fondo: string; fondoColor: string; foco: [number, number];
  sello: {lineas: string[]; en: number; x: number; y: number; d: number; fondo: string; color: string};
  barrido: {en: number; x: number; y: number; ancho: number; alto: number};
  titulo: Titulo;
};

// Botellas heroicas (imagen IA con push-in), sello giratorio, barrido de luz sobre las botellas y titular.
export const SelloHeroe: React.FC<SelloHeroeProps> = ({fondo, fondoColor, foco, sello, barrido, titulo}) => {
  const t = useT();
  return (
    <AbsoluteFill>
      <FotoEscena src={fondo} t={t} fondo={fondoColor} foco={foco} z={[1.02, 1.12]} velo={[0.6, 0.3]} />
      <BarridoLuz t={t} {...barrido} dur={1.1} />
      <GotasParallax t={t} semilla="sello" opacidad={0.6} />
      <Sello t={t} en={sello.en} x={sello.x} y={sello.y} d={sello.d} centro={sello.lineas} fondo={sello.fondo} color={sello.color} />
      <TituloDoble t={t} d={titulo} />
    </AbsoluteFill>
  );
};
