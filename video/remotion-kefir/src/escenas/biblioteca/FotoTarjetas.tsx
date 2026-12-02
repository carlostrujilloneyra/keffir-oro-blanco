import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useT} from '../../anim';
import {GotasParallax} from '../../componentes/efectos/Gotas';
import {TarjetasVidrio3D, type TarjetaVidrio} from '../../componentes/TarjetasVidrio3D';
import {FotoEscena} from './comun';

export type FotoTarjetasProps = {
  fondo: string; fondoColor: string; foco: [number, number];
  tarjetas: TarjetaVidrio[]; en: number; x: number; y: number; ancho?: number;
};

// Imagen IA con push-in y tarjetas de vidrio en 3D que se despliegan cuando la voz nombra cada una.
export const FotoTarjetas: React.FC<FotoTarjetasProps> = ({fondo, fondoColor, foco, tarjetas, en, x, y, ancho}) => {
  const t = useT();
  return (
    <AbsoluteFill>
      <FotoEscena src={fondo} t={t} fondo={fondoColor} foco={foco} z={[1.03, 1.13]} velo={[0.5, 0.3]} />
      <GotasParallax t={t} semilla="tarjetas" opacidad={0.6} />
      <TarjetasVidrio3D t={t} en={en} tarjetas={tarjetas} x={x} y={y} ancho={ancho} />
    </AbsoluteFill>
  );
};
