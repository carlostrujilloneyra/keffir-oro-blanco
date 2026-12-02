import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useT} from '../../anim';
import {Burbujas} from '../../componentes/efectos/Burbujas';
import {MedidorAnillo} from '../../componentes/MedidorAnillo';
import {Dato} from '../../componentes/Texto';
import {centrado, FotoEscena, TituloDoble, type Titulo} from './comun';

export type MedidorEscenaProps = {
  fondo: string; fondoColor: string; foco: [number, number];
  medidor: {cx: number; cy: number; r: number; de: number; a: number; en: number; baja: [number, number]; color: string; centro: string[]};
  titulo: Titulo;
  sub: {txt: string; en: number; y: number};
  burbujas: {x0: number; x1: number; y0: number; y1: number};
};

/*
  Medidor que baja (sin cifras) sobre una imagen IA oscurecida, mientras suben burbujas de fermentación: "bajo en
  lactosa porque la fermentación hace el trabajo".
*/
export const MedidorEscena: React.FC<MedidorEscenaProps> = ({fondo, fondoColor, foco, medidor, titulo, sub, burbujas}) => {
  const t = useT();
  return (
    <AbsoluteFill>
      <FotoEscena src={fondo} t={t} fondo={fondoColor} foco={foco} z={[1.04, 1.16]} velo={[0.75, 0.55]} />
      <AbsoluteFill style={{background: 'rgba(4,10,22,.35)'}} />
      <Burbujas t={t} desde={medidor.en} {...burbujas} n={26} tam={30} semilla="medidor" />
      <MedidorAnillo t={t} {...medidor} />
      <TituloDoble t={t} d={titulo} />
      <Dato t={t} en={sub.en} y={sub.y} tam={46} peso={600}>
        <div style={{...centrado, position: 'relative', left: 0}}>{sub.txt}</div>
      </Dato>
    </AbsoluteFill>
  );
};
