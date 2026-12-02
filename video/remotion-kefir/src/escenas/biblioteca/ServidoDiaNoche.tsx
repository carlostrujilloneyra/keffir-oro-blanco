import React from 'react';
import {AbsoluteFill} from 'remotion';
import {rampa, useT} from '../../anim';
import {DiaNoche, type Cielo} from '../../componentes/DiaNoche';
import {GotasParallax} from '../../componentes/efectos/Gotas';
import {marcaVaso, Servido, type BotellaServido} from '../../componentes/Servido';
import {Linea, Sale} from '../../componentes/Texto';
import type {Icono} from '../../componentes/Vidrio';
import {SEGURA} from '../../tema';
import {Halo} from '../comunes';

export type ServidoDiaNocheProps = {
  cielo: Cielo; astro: {x: number; y: number}; reloj: {x: number; y: number; d: number}; noche: [number, number];
  botella: BotellaServido; vaso: [number, number]; boca: [number, number];
  escala: number; // agranda vaso, botella y chorro desde la base del vaso
  cues: {inclina: number; sirve: number; lleno: number; fin: number};
  ml: number; // lo que marca el contador al llegar a la línea del vaso
  titulo: {txt: string; en: number; sale: number};
  momentos: {txt: string; en: number; Icono: Icono}[];
  color: string;
};

/*
  Servido animado (Servido: la botella se destapa y llena el shot hasta la línea, contador 0 → ml) sobre un fondo que
  pasa de día a noche en `noche`, con el reloj adelantando. El titular deja el sitio a los momentos del día.
*/
export const ServidoDiaNoche: React.FC<ServidoDiaNocheProps> = ({cielo, astro, reloj, noche, botella, vaso, boca, escala, cues, ml, titulo, momentos, color}) => {
  const t = useT();
  // la marca de la línea del vaso, ya escalada: el número va a su lado, más abajo que la botella cuando vuelve inclinada
  const marca = marcaVaso(vaso), m = {x: vaso[0] + (marca.x - vaso[0]) * escala, y: vaso[1] + (marca.y - vaso[1]) * escala};
  // mismo llenado que dibuja Servido: el número llega a `ml` cuando el kéfir toca la línea
  const cuenta = Math.round(rampa(t, cues.sirve + 0.3, cues.lleno, 0, ml, (k) => 1 - (1 - k) ** 1.2));
  return (
    <AbsoluteFill>
      <DiaNoche t={t} de={noche[0]} hasta={noche[1]} cielo={cielo} astro={astro} reloj={reloj} />
      <Halo x={vaso[0] + 60} y={vaso[1] - 220} d={1000} color="#CFE8FF" fuerza={0.3} />
      {/* mesa: horizonte detrás del vaso y un plano que se apaga hacia abajo */}
      <div style={{position: 'absolute', left: -80, right: -80, top: vaso[1] - 60, height: 700, background: 'linear-gradient(to bottom, rgba(10,24,44,.28) 0%, rgba(10,24,44,.4) 30%, rgba(6,12,24,.6) 100%)'}} />
      <AbsoluteFill style={{transformOrigin: `${vaso[0]}px ${vaso[1]}px`, scale: `${escala}`}}>
        <Servido t={t} vaso={vaso} boca={boca} cues={cues} botella={botella} />
      </AbsoluteFill>
      <Linea txt={`${cuenta} ml`} t={t} en={cues.sirve + 0.25} x={m.x + 10} y={m.y + 110} tam={130} color={color} sombra />
      <GotasParallax t={t} semilla="servido" opacidad={0.5} />
      <Sale t={t} en={titulo.sale}>
        <Linea txt={titulo.txt} t={t} en={titulo.en} y={240} tam={136} sombra />
      </Sale>
      {momentos.map(({txt, en, Icono}, i) => {
        const y = 250 + i * 118, p = rampa(t, en, en + 0.4);
        return (
          <React.Fragment key={txt}>
            <div style={{position: 'absolute', left: SEGURA.x0, top: y + 12, opacity: p, scale: `${0.9 + p * 0.1}`}}>
              <Icono tam={70} color={color} />
            </div>
            <Linea txt={txt} t={t} en={en} x={SEGURA.x0 + 96} y={y} tam={92} escalon={0.05} sombra />
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};
