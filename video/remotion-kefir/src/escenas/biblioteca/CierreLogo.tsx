import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {cl, muelle, pulso, useT} from '../../anim';
import {CapasFoto, type FotoCapas} from '../../componentes/CapasFoto';
import {GotasParallax} from '../../componentes/efectos/Gotas';
import {IconoWhatsApp} from '../../componentes/Iconos';
import {NumeroTecleado} from '../../componentes/NumeroTecleado';
import {Dato, Linea} from '../../componentes/Texto';
import {SEGURA} from '../../tema';
import {Destello, TrazoLuz} from '../comunes';

export type CierreLogoProps = {
  foto: FotoCapas; // su `dy` baja el producto y deja libre la franja de arriba para logo, titular, WhatsApp y número
  pregunta: {lineas: string[]; en: number; resalta: string};
  whatsapp: {txt: string; en: number};
  numero: string[]; grupos: [number, number][]; // los grupos van en UNA línea, tecleándose mientras la voz los dicta
  marca: number; // la voz dice la marca: brilla el logo y se dibuja la línea de luz
  color: string;
};

const LOGO = 280, TAM_TITULO = 124, TAM_NUMERO = 160;
const X_LOGO = SEGURA.x0 - 8, X_TEXTO = X_LOGO + LOGO + 16;
// y de cada pieza (px del cuadro): el orden y la forma de los cierres anteriores (CierreDuelo), compacto para dejar la botella entera
const Y = {logo: 64, titulo: 64, paso: 110, trazo: 338, whatsapp: 352, numero: 440};

/*
  Cierre con la misma forma que los de los videos anteriores: logo grande a la izquierda, el titular a su derecha (palabra
  clave en el color del video), línea de luz, fila de WhatsApp y el número en una sola línea de casi todo el ancho, con
  gotas flotando. Debajo, la foto del producto, bajada lo justo para que su tapa quede libre del número.
*/
export const CierreLogo: React.FC<CierreLogoProps> = ({foto, pregunta, whatsapp, numero, grupos, marca, color}) => {
  const t = useT();
  const logo = muelle(t, pregunta.en - 0.2, true), brilla = pulso(t, marca, 0.06, 0.7);
  return (
    <AbsoluteFill>
      <CapasFoto t={t} foto={foto} />
      <GotasParallax t={t} semilla="cierre-como" opacidad={0.5} />
      <div style={{position: 'absolute', left: X_LOGO + LOGO / 2 - 300, top: Y.logo + LOGO * 0.465 - 300, width: 600, height: 600, borderRadius: '50%',
        background: `radial-gradient(closest-side, rgba(255,247,230,.85), ${color} 45%, transparent)`, opacity: brilla * 0.8}} />
      <Img src={staticFile('img/trialferi-logo.png')} style={{position: 'absolute', left: X_LOGO, top: Y.logo, width: LOGO, height: (LOGO * 1138) / 1224, opacity: cl(logo * 3),
        scale: `${(0.6 + logo * 0.4) * (1 + brilla * 0.05)}`, rotate: `${(1 - logo) * -16}deg`, filter: 'drop-shadow(0 16px 30px rgba(0,0,0,.5))'}} />
      {pregunta.lineas.map((l, i) => (
        <Linea key={l} txt={l} t={t} en={pregunta.en + i * 0.1} x={X_TEXTO} y={Y.titulo + i * Y.paso} tam={TAM_TITULO} resalta={pregunta.resalta} colorResalta={color} sombra />
      ))}
      <TrazoLuz t={t} en={marca} y={Y.trazo} ancho={806} color={color} />
      <Dato t={t} en={whatsapp.en} y={Y.whatsapp} tam={46} peso={600}>
        <span style={{display: 'flex', alignItems: 'center', gap: 14}}><IconoWhatsApp tam={50} />{whatsapp.txt}</span>
      </Dato>
      <NumeroTecleado t={t} grupos={numero} tramos={grupos} y={Y.numero} tam={TAM_NUMERO} color={color} />
      <Destello t={t} en={marca} color={color} fuerza={0.18} />
    </AbsoluteFill>
  );
};
