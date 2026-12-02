import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {cl, EIO, EO, muelle, rampa, SUAVE, useT} from '../../anim';
import {SplashLeche} from '../../componentes/efectos/SplashLeche';
import {GotasParallax} from '../../componentes/efectos/Gotas';
import {TarjetaDeEtiqueta, type TarjetaTexto} from '../../componentes/TarjetaEtiquetaTexto';
import {FUENTE} from '../../tema';
import {TituloDoble, useTramo, type Titulo} from './comun';

export type PalabraDetrasProps = {
  fondo: string; capa: string; fondoColor: string; // imagen y su primer plano recortado (mismo tamaño)
  palabra: {txt: string; en: number; color: string; y: number; tam: number};
  camara: {zoom: number; cerca: number; foco: [number, number]; escala: number}; // zoom de `zoom` a `cerca` hasta `escala`
  tarjetas: {tarjeta: TarjetaTexto; color: string; cx: number; cy: number; en: number; marca: [number, number]}[];
  titulo: Titulo;
  splashes: {en: number; x: number; y: number; ancho: number}[];
};

/*
  Palabra gigante detrás del producto: la palabra se abre entre el fondo y el primer plano recortado, así las botellas
  tapan parte de las letras. Push-in lento, zoom suave (máx. ×1.8) a la etiqueta y corte por coincidencia a las
  tarjetas con el texto de la etiqueta (nítido), con el titular arriba.
*/
export const PalabraDetras: React.FC<PalabraDetrasProps> = ({fondo, capa, fondoColor, palabra, camara, tarjetas, titulo, splashes}) => {
  const t = useT();
  const {inicio} = useTramo();
  const push = rampa(t, inicio, camara.zoom, 0, 0.05, SUAVE);
  const z = (1 + push) * (1 + rampa(t, camara.zoom, camara.cerca, 0, camara.escala / 1.05 - 1, EIO));
  const abre = rampa(t, palabra.en, palabra.en + 0.8, 0, 1, EO);
  const velo = rampa(t, camara.cerca - 0.1, camara.cerca + 0.2, 0, 0.6);
  const imagen: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, objectFit: 'cover'};
  return (
    <AbsoluteFill style={{background: fondoColor}}>
      <AbsoluteFill style={{transformOrigin: `${camara.foco[0]}px ${camara.foco[1]}px`, scale: `${z}`}}>
        <Img src={staticFile(fondo)} style={imagen} />
        <div style={{position: 'absolute', left: 0, width: 1080, top: palabra.y, textAlign: 'center', fontFamily: FUENTE.anton, fontSize: palabra.tam, lineHeight: 1, color: palabra.color,
          letterSpacing: `${(1 - abre) * 0.25}em`, opacity: cl(abre * 1.6), scale: `${1.12 - abre * 0.12}`, textShadow: '0 20px 60px rgba(0,0,0,.4)'}}>
          {palabra.txt}
        </div>
        <Img src={staticFile(capa)} style={imagen} />
        {splashes.map((s, i) => <SplashLeche key={i} t={t} en={s.en} x={s.x} y={s.y} ancho={s.ancho} semilla={`detras-${i}`} />)}
      </AbsoluteFill>
      <GotasParallax t={t} semilla="detras" opacidad={0.6} />
      <AbsoluteFill style={{background: '#000000', opacity: velo}} />
      {tarjetas.map((c, i) => (
        <TarjetaDeEtiqueta key={i} tarjeta={c.tarjeta} color={c.color} cx={c.cx} cy={c.cy} entra={muelle(t, c.en, true)} p={rampa(t, c.marca[0], c.marca[1], 0, 1, (k) => k)} />
      ))}
      <TituloDoble t={t} d={titulo} />
    </AbsoluteFill>
  );
};
