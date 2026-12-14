import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useT} from '../../anim';
import {GotasParallax} from '../../componentes/efectos/Gotas';
import {TarjetasVidrio3D, type AjusteTarjeta, type TarjetaVidrio} from '../../componentes/TarjetasVidrio3D';
import {FotoEscena, TituloDoble, type Titulo} from './comun';

export type FotoTarjetasProps = {
  fondo: string; fondoColor: string; foco: [number, number]; dy?: number; // dy baja la imagen para liberar arriba
  titulo?: Titulo;
  tarjetas: TarjetaVidrio[];
  caja: {x: number; y: number; ancho: number; alto: number; separa: number; fila?: boolean; ajuste?: AjusteTarjeta};
};

// Imagen IA con push-in, titular y tarjetas de vidrio en 3D que se encienden cuando la voz nombra cada una.
export const FotoTarjetas: React.FC<FotoTarjetasProps> = ({fondo, fondoColor, foco, dy, titulo, tarjetas, caja}) => {
  const t = useT();
  return (
    <AbsoluteFill>
      <FotoEscena src={fondo} t={t} fondo={fondoColor} foco={foco} dy={dy} z={[1.02, 1.08]} velo={[0.55, 0.3]} />
      <GotasParallax t={t} semilla="tarjetas" opacidad={0.6} />
      {titulo && <TituloDoble t={t} d={titulo} />}
      <TarjetasVidrio3D t={t} tarjetas={tarjetas} {...caja} />
    </AbsoluteFill>
  );
};
