import React from 'react';
import {AbsoluteFill} from 'remotion';
import {pulso, useT} from '../../anim';
import {SplashLeche} from '../../componentes/efectos/SplashLeche';
import {GotasParallax} from '../../componentes/efectos/Gotas';
import {Franjas, type Sabor} from '../../componentes/Franjas';
import {TextoCinetico} from '../../componentes/TextoCinetico';
import {Linea} from '../../componentes/Texto';
import {SEGURA} from '../../tema';
import {Destello} from '../comunes';
import {FotoEscena} from './comun';

// Una de las dos opciones del duelo: su imagen a pantalla completa y su palabra cinética (con splash al caer).
export type LadoDuelo = {
  src: string; fondo: string; dy: number;
  antes: string; // línea chica sobre la palabra ("¿Tapa")
  palabra: string; en: number; tam: number; modo: 'rebote' | 'snap'; color: string; brillo?: string;
  splash: {en: number; x: number};
};

export type GanchoDueloProps = {
  golpes: [number, number, number]; // lado 1, lado 2, franjas
  lados: [LadoDuelo, LadoDuelo];
  franjas: Sabor[];
  fondoFranjas: string;
  pregunta: {lineas: [string, string]; en: number; color: string};
};

const Y_PALABRA = 372;

const Lado: React.FC<{t: number; l: LadoDuelo; golpe: number; semilla: string}> = ({t, l, golpe, semilla}) => (
  <AbsoluteFill style={{scale: `${1 + pulso(t, golpe, 0.04, 0.35) * 0.05}`}}>
    <FotoEscena src={l.src} t={t} fondo={l.fondo} dy={l.dy} z={[1.06, 1.12]} foco={[540, 1300]} velo={[0, 0.25]} />
    <GotasParallax t={t} semilla={semilla} />
    {/* la palabra cae sobre la tapa: corona de leche detrás de ella, en su base */}
    <SplashLeche t={t} en={l.splash.en} x={l.splash.x} y={Y_PALABRA + l.tam * 1.06} ancho={440} semilla={semilla} />
    <Linea txt={l.antes} t={t} en={golpe + 0.02} y={250} tam={110} sombra />
    <TextoCinetico txt={l.palabra} t={t} en={l.en} x={SEGURA.x0} y={Y_PALABRA} tam={l.tam} modo={l.modo} color={l.color} brillo={l.brillo} />
  </AbsoluteFill>
);

/*
  Gancho de duelo (natural vaca vs cabra): golpe 1, la primera opción a pantalla completa y su palabra que cae y rebota;
  golpe 2, la segunda con su palabra en snap y brillo; golpe 3, las dos en franjas verticales con la pregunta.
  Flash breve en cada golpe (solo en el gancho).
*/
export const GanchoDuelo: React.FC<GanchoDueloProps> = ({golpes, lados, franjas, fondoFranjas, pregunta}) => {
  const t = useT();
  return (
    <AbsoluteFill>
      {t < golpes[1] && <Lado t={t} l={lados[0]} golpe={golpes[0]} semilla="duelo-1" />}
      {t >= golpes[1] && t < golpes[2] && <Lado t={t} l={lados[1]} golpe={golpes[1]} semilla="duelo-2" />}
      {t >= golpes[2] && (
        <AbsoluteFill style={{background: fondoFranjas}}>
          <Franjas t={t} en={golpes[2]} base={1700} alto={860} sabores={franjas} />
          <GotasParallax t={t} semilla="duelo-3" opacidad={0.6} />
          <Linea txt={pregunta.lineas[0]} t={t} en={pregunta.en} y={250} tam={130} sombra />
          <Linea txt={pregunta.lineas[1]} t={t} en={pregunta.en + 0.12} y={394} tam={170} color={pregunta.color} sombra />
        </AbsoluteFill>
      )}
      <Destello t={t} en={golpes[1]} fuerza={0.45} />
      <Destello t={t} en={golpes[2]} fuerza={0.45} />
    </AbsoluteFill>
  );
};
