import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {rampa, SUAVE} from '../../anim';
import {Linea} from '../../componentes/Texto';
import {SEGURA} from '../../tema';

/*
  Piezas compartidas por las escenas de la biblioteca (secuenciador VideoEscenas). Cada escena recibe sus props del
  archivo de datos del video y lee el tiempo con useT() (segundos de la voz); su tramo [inicio, fin] llega por TramoCtx.
*/
export const TramoCtx = React.createContext<{inicio: number; fin: number}>({inicio: 0, fin: 1});
export const useTramo = () => React.useContext(TramoCtx);

// Titular de una o dos líneas en Anton: la segunda, más grande y en el color del tono (`color2`); entra en `en2` si la
// voz la dice después ("TAPA NEGRA =" … "VACA").
export type Titulo = {l1: string; l2?: string; en: number; en2?: number; tam1?: number; tam2?: number; color2?: string; y?: number};
export const altoTitulo = ({l2, tam1 = 110, tam2 = 190}: Titulo) => tam1 + (l2 ? 14 + tam2 : 0);

export const TituloDoble: React.FC<{t: number; d: Titulo}> = ({t, d}) => {
  const {l1, l2, en, en2 = en + 0.12, tam1 = 110, tam2 = 190, color2, y = 250} = d;
  return (
    <>
      <Linea txt={l1} t={t} en={en} y={y} tam={tam1} sombra />
      {l2 && <Linea txt={l2} t={t} en={en2} y={y + tam1 + 14} tam={tam2} color={color2} sombra />}
    </>
  );
};

/*
  Imagen IA a cuadro completo con un acercamiento lento durante todo el tramo (`z` = [de, a] hacia `foco`) y velos
  oscuros arriba y abajo para que el texto se lea. `dy` baja la imagen: el borde que queda arriba se funde con `fondo`.
*/
export const FotoEscena: React.FC<{src: string; t: number; fondo: string; z?: [number, number]; foco?: [number, number]; dy?: number; velo?: [number, number]}> = ({
  src, t, fondo, z = [1, 1.08], foco = [540, 960], dy = 0, velo = [0.55, 0.35],
}) => {
  const {inicio, fin} = useTramo();
  const escala = rampa(t, inicio, fin, z[0], z[1], SUAVE);
  const mascara = dy > 0 ? 'linear-gradient(to bottom, transparent 0%, #000 14%)' : undefined;
  return (
    <AbsoluteFill style={{background: fondo, overflow: 'hidden'}}>
      <Img src={staticFile(src)} style={{position: 'absolute', left: 0, top: dy, width: 1080, height: 1920, objectFit: 'cover', transformOrigin: `${foco[0]}px ${foco[1] - dy}px`, scale: `${escala}`,
        WebkitMaskImage: mascara, maskImage: mascara}} />
      <AbsoluteFill style={{background: `linear-gradient(to bottom, rgba(0,0,0,${velo[0]}) 0%, rgba(0,0,0,0) 36%, rgba(0,0,0,0) 70%, rgba(0,0,0,${velo[1]}) 100%)`}} />
    </AbsoluteFill>
  );
};

// Fila de texto centrada en la zona segura (datos en Poppins bajo un elemento central)
export const centrado: React.CSSProperties = {position: 'absolute', left: SEGURA.x0, width: SEGURA.x1 - SEGURA.x0, textAlign: 'center'};
