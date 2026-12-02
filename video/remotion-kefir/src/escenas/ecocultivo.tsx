import React from 'react';
import {AbsoluteFill} from 'remotion';
import {pulso, rampa, SUAVE, useT} from '../anim';
import {Grano} from '../componentes/Fondo';
import {Foto3D} from '../componentes/Parallax3D';
import {Cinta, Linea} from '../componentes/Texto';
import {ECOCULTIVO} from '../datos/tiendas/ecocultivo';
import type {Escena, Familia} from '../datos/tipos';
import {AZUL_ETIQUETA, PALETAS} from '../tema';
import {CierreTienda as CierreTiendaBase} from './biblioteca/CierreTienda';
import {TramoCtx} from './biblioteca/comun';
import {MapaTienda} from './biblioteca/MapaTienda';
import {Halo} from './comunes';

/*
  Escenas propias de las variantes EcoCultivo (VideoKefir): cabra, mapa y cierre de tienda. El mapa y el cierre son las
  escenas MapaTienda y CierreTienda de la biblioteca (src/escenas/biblioteca/), con los datos de src/datos/tiendas/ecocultivo.ts;
  aquí solo se traducen `e.cues` y `e.textos` a sus props.
*/
type FC = React.FC<{e: Escena; variante: Familia}>;

/*
  Cabra: natural-cabra-hero.png (1 L a la izquierda, 475 ml a la derecha). La foto baja (`dy`) para dejarle al titular
  de dos líneas el sitio sobre las tapas. Push-in lento a la de 1 L y paneo a la de 475 ml: el foco va a la altura
  de las tapas, así el zoom crece hacia abajo y las tapas no suben al texto. Halo azul detrás de la botella enfocada.
*/
export const Cabra: FC = ({e}) => {
  const t = useT(), p = PALETAS[e.tono], c = e.cues;
  const a = e.inicio - 0.3, b = e.fin! + 0.3;
  const zoom = 1.1 + rampa(t, a, a + 2.4, 0, 0.07, SUAVE);
  const pan = rampa(t, c.l1 + 1.2, b, 0, 1, SUAVE);
  const foco: [number, number] = [360 + pan * 425, 570 + pan * 320];
  return (
    <AbsoluteFill style={{background: '#0E1E38'}}>
      <Foto3D src={e.imagenes!.heroe} t={t} zoom={zoom} foco={foco} incl={[1.4 + pan * 0.8, -0.8]} escala={0.86} dy={90} funde={0.12} />
      {/* halo azul de la etiqueta: sigue a la botella enfocada */}
      <div style={{position: 'absolute', inset: 0, mixBlendMode: 'screen'}}>
        <Halo x={360 + pan * 400} y={1060} d={1100} color={AZUL_ETIQUETA} fuerza={0.32 + pulso(t, c.l1, 0.3, 1.2) * 0.1} />
      </div>
      <Grano fuerza={0.18} />
      <Linea txt={e.textos.l1} t={t} en={c.l1} y={240} tam={104} sombra />
      <Linea txt={e.textos.l2} t={t} en={c.l2} y={352} tam={104} sombra color={p.acento} />
      <Cinta txt={e.textos.c1} t={t} en={c.c1} x={470} y={466} tam={38} fondo={p.cinta} color={p.cintaTexto} />
    </AbsoluteFill>
  );
};

// Tramo de la escena para las de la biblioteca (en VideoKefir el fin lo pone ritmo.ts)
const Tramo: React.FC<{e: Escena; children: React.ReactNode}> = ({e, children}) => (
  <TramoCtx.Provider value={{inicio: e.inicio, fin: e.fin!}}>{children}</TramoCtx.Provider>
);

// cues: baja, ruta, giro1, giro2, pin, tarjeta · textos: nombre, mercado, direccion, giro1, giro2
export const Mapa: FC = ({e}) => {
  const c = e.cues, x = e.textos;
  return (
    <Tramo e={e}>
      <MapaTienda plano={ECOCULTIVO.plano} cues={{baja: c.baja, ruta: c.ruta, pin: c.pin, tarjeta: c.tarjeta}}
        carteles={[{txt: x.giro1, en: c.giro1, giro: 7}, {txt: x.giro2, en: c.giro2, giro: -5, abajoIzq: true}]}
        tarjeta={[{txt: x.nombre}, {txt: x.mercado}, {txt: x.direccion}]} />
    </Tramo>
  );
};

/*
  Cierre de tienda con la estructura del cierre aprobado: el logo de TRIALFERI se encoge (cue `morph`) y de él crece el de
  EcoCultivo. Fase A: logos + CTA (+ cinta); fase B en "Escríbenos" (cue `escribe`): dirección, WhatsApp y número.
*/
export const CierreTienda: FC = ({e, variante}) => {
  const c = e.cues, x = e.textos;
  return (
    <Tramo e={e}>
      <CierreTiendaBase tono={e.tono} pie={variante === 'natural' ? {foto: e.imagenes!.heroe} : {}}
        logo={{src: ECOCULTIVO.logo, cambio: c.morph, previo: 'img/trialferi-logo.png'}}
        cta={{lineas: x.cta.split('|'), resalta: x.resalta, tam: Number(x.tam), en: c.cta}}
        cinta={x.cinta ? {txt: x.cinta, en: c.cinta} : undefined}
        escribe={c.escribe} direccion={x.direccion} whatsapp={x.whatsapp} numero={{txt: x.numero, grupos: [c.g1, c.g2, c.g3]}} luz={c.luz} acento={x.acento} />
    </Tramo>
  );
};
