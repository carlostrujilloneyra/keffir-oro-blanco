import React from 'react';
import {AbsoluteFill} from 'remotion';
import {cl, muelle, pulso, rampa, useT} from '../../anim';
import {GotasParallax, GotasTexto} from '../../componentes/efectos/Gotas';
import {SelectorMuestras, type Muestra} from '../../componentes/SelectorMuestras';
import {TarjetaDeEtiqueta, type TarjetaTexto} from '../../componentes/TarjetaEtiquetaTexto';
import {Sale} from '../../componentes/Texto';
import {FUENTE, SEGURA, TINTA} from '../../tema';
import {altoTitulo, FotoEscena, TituloDoble, type Titulo} from './comun';

export type SelectorTapaProps = {
  fondo: string; fondoColor: string; foco: [number, number];
  tinte?: {color: string; en: number}; // el color de la escena pasa a este tono (golpe y queda un velo suave)
  titulo: Titulo;
  selector: {muestras: Muestra[]; de: number; a: number; cambio?: number; en: number};
  tarjeta: {tarjeta: TarjetaTexto; color: string; cy: number; en: number; marca: [number, number]; sale?: number};
  sticker?: {lineas: [string, string]; en: number; fondo: string};
};

/*
  Una opción del selector de muestras (tapa negra = vaca, tapa dorada = cabra): imagen IA con push-in, titular con gotas
  que caen sobre él, tarjeta de la etiqueta con su marcador y el selector abajo. Con `tinte` todo el color de la escena
  cambia al tono nuevo cuando el selector salta; `sticker` reemplaza a la tarjeta al final.
*/
export const SelectorTapa: React.FC<SelectorTapaProps> = ({fondo, fondoColor, foco, tinte, titulo, selector, tarjeta, sticker}) => {
  const t = useT();
  const yTitulo = titulo.y ?? 250;
  const s = sticker ? muelle(t, sticker.en, true) : 0;
  const tarjetaFC = (
    <TarjetaDeEtiqueta tarjeta={tarjeta.tarjeta} color={tarjeta.color} cx={SEGURA.x0 + 424} cy={tarjeta.cy} entra={muelle(t, tarjeta.en, true)}
      p={rampa(t, tarjeta.marca[0], tarjeta.marca[1], 0, 1, (k) => k)} />
  );
  return (
    <AbsoluteFill>
      <FotoEscena src={fondo} t={t} fondo={fondoColor} foco={foco} z={[1.02, 1.12]} velo={[0.7, 0.3]} />
      {tinte && <AbsoluteFill style={{background: tinte.color, mixBlendMode: 'color', opacity: 0.22 + pulso(t, tinte.en, 0.1, 0.6) * 0.5}} />}
      <GotasParallax t={t} semilla={fondo} opacidad={0.55} />
      <TituloDoble t={t} d={titulo} />
      <GotasTexto t={t} en={(titulo.en2 ?? titulo.en) + 0.15} x={SEGURA.x0} y={yTitulo} ancho={640} alto={altoTitulo(titulo)} semilla={fondo} />
      {tarjeta.sale === undefined ? tarjetaFC : <Sale t={t} en={tarjeta.sale}>{tarjetaFC}</Sale>}
      {sticker && s > 0 && (
        <div style={{position: 'absolute', left: 540, top: tarjeta.cy, translate: '-50% -50%', rotate: `${-6 + (1 - s) * -20}deg`, scale: `${0.4 + s * 0.6}`, opacity: cl(s * 3),
          padding: '26px 50px 30px', borderRadius: 28, background: sticker.fondo, color: TINTA, fontFamily: FUENTE.anton, textAlign: 'center', lineHeight: 1,
          boxShadow: '0 26px 60px rgba(0,0,0,.45), inset 0 2px 0 rgba(255,255,255,.5)'}}>
          <div style={{fontSize: 74}}>{sticker.lineas[0].toUpperCase()}</div>
          <div style={{fontSize: 128, marginTop: 6}}>{sticker.lineas[1].toUpperCase()}</div>
        </div>
      )}
      <SelectorMuestras t={t} en={selector.en} muestras={selector.muestras} de={selector.de} a={selector.a} cambio={selector.cambio} cx={540} y={1222} />
    </AbsoluteFill>
  );
};
