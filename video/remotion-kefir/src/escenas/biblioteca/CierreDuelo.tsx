import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {cl, muelle, pulso, rampa, useT} from '../../anim';
import {Condensacion, GotasParallax} from '../../componentes/efectos/Gotas';
import {Rebalse, type VasoReal} from '../../componentes/efectos/Rebalse';
import {Franjas, type Sabor} from '../../componentes/Franjas';
import {IconoWhatsApp} from '../../componentes/Iconos';
import {NumeroTecleado} from '../../componentes/NumeroTecleado';
import {Cinta, Dato, Linea} from '../../componentes/Texto';
import {SEGURA, TINTA} from '../../tema';
import {Destello, TrazoLuz} from '../comunes';
import {useTramo} from './comun';

export type CierreDueloProps = {
  tinta: string; // fondo de la mitad superior
  franjas: Sabor[]; cambio: number; // las franjas con las botellas hasta `cambio`; luego la imagen de cierre
  imagen: {src: string; dy: number; condensacion: {x: number; y: number; largo: number}[]};
  rebalse: {vaso: VasoReal; en: number}; // el vaso real de la imagen (coordenadas ya bajadas `dy`) rebalsa en `en`
  pregunta: {lineas: [string, string]; en: number; resalta: string};
  comenta: {txt: string; en: number};
  whatsapp: {txt: string; en: number};
  numero: string[]; grupos: [number, number][];
  marca: number; // la voz dice la marca: brilla el logo
  color: string;
};

const LOGO = 300;

/*
  Cierre de duelo: arriba, sobre tinta, el logo, la pregunta ("¿Negra o dorada?") y "Comenta"; abajo, las dos franjas con
  sus botellas, que en `cambio` dan paso a la imagen de cierre bajada (la mitad superior queda libre) mientras se teclea
  el número; el vaso real de la imagen rebalsa. Destello del logo cuando la voz dice la marca.
*/
export const CierreDuelo: React.FC<CierreDueloProps> = ({tinta, franjas, cambio, imagen, rebalse, pregunta, comenta, whatsapp, numero, grupos, marca, color}) => {
  const t = useT();
  const {inicio} = useTramo();
  const logo = muelle(t, inicio + 0.05, true);
  const brilla = pulso(t, marca, 0.06, 0.7);
  const foto = rampa(t, cambio - 0.2, cambio + 0.3, 0, 1, (k) => k);
  const xTexto = SEGURA.x0 + LOGO + 16;
  return (
    <AbsoluteFill style={{background: tinta}}>
      {foto < 1 && <AbsoluteFill style={{opacity: 1 - foto}}><Franjas t={t} en={inicio} base={1700} alto={700} desde={900} sabores={franjas} /></AbsoluteFill>}
      {/* imagen de cierre sin acercamiento: el vaso real no cambia de tamaño mientras rebalsa (se mueven gotas y condensación) */}
      {foto > 0 && (
        <AbsoluteFill style={{opacity: foto}}>
          <Img src={staticFile(imagen.src)} style={{position: 'absolute', left: 0, top: imagen.dy, width: 1080, height: 1920, objectFit: 'cover',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 16%)', maskImage: 'linear-gradient(to bottom, transparent 0%, #000 16%)'}} />
          {imagen.condensacion.map((c, i) => <Condensacion key={i} t={t} en={cambio + 0.6 + i * 0.5} x={c.x} y={c.y + imagen.dy} largo={c.largo} semilla={`cierre-${i}`} />)}
          <Rebalse t={t} en={rebalse.en} vaso={rebalse.vaso} semilla="cierre" />
        </AbsoluteFill>
      )}
      <GotasParallax t={t} semilla="cierre" opacidad={0.5} />
      {/* logo con su destello cuando la voz dice la marca */}
      <div style={{position: 'absolute', left: SEGURA.x0 + LOGO / 2 - 300, top: 232 + LOGO * 0.465 - 300, width: 600, height: 600, borderRadius: '50%',
        background: `radial-gradient(closest-side, rgba(255,247,230,.85), ${color} 45%, transparent)`, opacity: brilla * 0.8}} />
      <Img src={staticFile('img/trialferi-logo.png')} style={{position: 'absolute', left: SEGURA.x0 - 8, top: 232, width: LOGO, height: (LOGO * 1138) / 1224, opacity: cl(logo * 3),
        scale: `${(0.6 + logo * 0.4) * (1 + brilla * 0.05)}`, rotate: `${(1 - logo) * -16}deg`, filter: 'drop-shadow(0 16px 30px rgba(0,0,0,.5))'}} />
      {pregunta.lineas.map((l, i) => (
        <Linea key={l} txt={l} t={t} en={pregunta.en + i * 0.1} x={xTexto} y={250 + i * 96} tam={88} resalta={pregunta.resalta} colorResalta={color} sombra />
      ))}
      <Cinta txt={comenta.txt} t={t} en={comenta.en} x={xTexto} y={460} tam={40} fondo={color} color={TINTA} />
      <TrazoLuz t={t} en={marca} y={596} ancho={806} color={color} />
      <Dato t={t} en={whatsapp.en} y={636} tam={40}>
        <span style={{display: 'flex', alignItems: 'center', gap: 16}}><IconoWhatsApp tam={48} />{whatsapp.txt}</span>
      </Dato>
      <NumeroTecleado t={t} grupos={numero} tramos={grupos} y={712} color={color} />
      <Destello t={t} en={marca} color={color} fuerza={0.2} />
    </AbsoluteFill>
  );
};
