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
  cielo: Cielo; arco: {x: number; y: number; r: number}; reloj: {x: number; y: number; d: number}; noche: [number, number];
  botella: BotellaServido; vaso: [number, number]; boca: [number, number];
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
export const ServidoDiaNoche: React.FC<ServidoDiaNocheProps> = ({cielo, arco, reloj, noche, botella, vaso, boca, cues, ml, titulo, momentos, color}) => {
  const t = useT();
  const m = marcaVaso(vaso);
  // mismo llenado que dibuja Servido: el número llega a `ml` cuando el kéfir toca la línea
  const cuenta = Math.round(rampa(t, cues.sirve + 0.3, cues.lleno, 0, ml, (k) => 1 - (1 - k) ** 1.2));
  return (
    <AbsoluteFill>
      <DiaNoche t={t} de={noche[0]} hasta={noche[1]} cielo={cielo} arco={arco} reloj={reloj} />
      <Halo x={vaso[0] + 30} y={vaso[1] - 180} d={900} color="#9CCBF0" fuerza={0.3} />
      {/* mesa: horizonte detrás del vaso y un plano que se apaga hacia abajo */}
      <div style={{position: 'absolute', left: -80, right: -80, top: vaso[1] - 78, height: 700, background: 'linear-gradient(to bottom, rgba(140,185,225,.2) 0%, rgba(140,185,225,.07) 22%, rgba(8,16,24,.35) 100%)'}} />
      <Servido t={t} vaso={vaso} boca={boca} cues={cues} botella={botella} />
      <Linea txt={`${cuenta} ml`} t={t} en={cues.sirve + 0.25} x={m.x} y={m.y - 72} tam={150} color={color} sombra />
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
