import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {InicioCtx} from './anim';
import {Corte} from './componentes/Corte';
import {TransicionFranja, TransicionLeche, VENTANA_OLA_CORTA} from './componentes/efectos/TransicionLeche';
import {OLA_FRAMES, OLA_PRE} from './componentes/Ola';
import {Subtitulos} from './componentes/Subtitulos';
import {VIDEOS_ESCENAS} from './datos/productos';
import type {Efecto, VideoEscenasDatos} from './datos/productos/tipos';
import type {Transicion} from './datos/tipos';
import {ESCENAS, type EscenaDatos} from './escenas/biblioteca';
import {TramoCtx} from './escenas/biblioteca/comun';

/*
  Secuenciador de escenas (1080x1920, 30 fps): un video = un archivo de datos (src/datos/productos/<video>.ts) que elige
  escenas de la biblioteca (src/escenas/biblioteca/) y les pasa sus props. Igual que VideoProducto, cada escena trabaja en
  segundos de la voz (useT) y el audio se mezcla aparte con scripts/mezcla.mjs (`efectos` y `niveles` van en los props).
*/
export type VideoEscenasProps = {
  video: string; // clave en VIDEOS_ESCENAS (src/datos/productos/index.ts)
  duracion: number;
  voz: string;
  musica: string;
  musicaDesde: number;
  efectos: Efecto[];
  niveles: VideoEscenasDatos['mezcla'];
  subtitulos?: boolean; // false en el still de portada
};

export const propsEscenas = (clave: string): VideoEscenasProps => {
  const V = VIDEOS_ESCENAS[clave];
  return {video: clave, duracion: V.duracion, voz: V.voz, musica: V.musica, musicaDesde: 0, efectos: V.efectos, niveles: V.mezcla};
};

// las transiciones propias se dibujan encima de los dos tramos; las de Corte animan a la escena misma
const deCorte = (tr: EscenaDatos['transicion']): Transicion | undefined => (tr === 'leche' || tr === 'franja' ? undefined : tr);

const Escena: React.FC<{e: EscenaDatos}> = ({e}) => {
  const Comp = ESCENAS[e.tipo] as React.FC<typeof e.props>;
  return <Comp {...e.props} />;
};

export const VideoEscenas: React.FC<VideoEscenasProps> = ({video, voz, musica, musicaDesde, subtitulos = true}) => {
  const {fps, durationInFrames} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const V = VIDEOS_ESCENAS[video];
  const CAPTIONS = React.useMemo(() => V.captions.filter((c) => !V.sinSubtitulos.some(([a, b]) => c.startMs / 1000 >= a && c.startMs / 1000 < b)), [V]);
  const CORTES = React.useMemo(() => V.escenas.slice(1).map((e) => e.inicio), [V]);
  const conSubtitulos = subtitulos && !V.sinSubtitulos.some(([a, b]) => t >= a && t < b);
  const colorSubtitulo = (s: number) => V.subtitulos.tramos.find(([a, b]) => s >= a && s < b)?.[2] ?? V.subtitulos.color;
  return (
    <AbsoluteFill style={{background: V.fondo}}>
      {V.escenas.map((e, i) => {
        const sig = V.escenas[i + 1];
        const desde = Math.round(e.inicio * fps) - (i ? OLA_PRE : 0);
        const hasta = sig ? Math.round(sig.inicio * fps) + OLA_FRAMES - OLA_PRE + 1 : durationInFrames;
        const entra = i ? deCorte(e.transicion) : undefined;
        return (
          <Sequence key={e.id} name={e.id} from={desde} durationInFrames={hasta - desde}>
            <InicioCtx.Provider value={desde / fps}>
              <TramoCtx.Provider value={{inicio: e.inicio, fin: sig?.inicio ?? V.duracion}}>
                <Corte id={e.id} entra={entra} sale={sig && deCorte(sig.transicion)} dur={hasta - desde} color={e.color}>
                  {/* sin transición de Corte (corte seco o transición propia encima) la escena aparece justo en el corte */}
                  <AbsoluteFill style={{opacity: !entra && t < e.inicio ? 0 : 1}}>
                    <Escena e={e} />
                  </AbsoluteFill>
                </Corte>
              </TramoCtx.Provider>
            </InicioCtx.Provider>
          </Sequence>
        );
      })}
      {V.escenas.map((e) =>
        e.transicion === 'leche' ? <TransicionLeche key={e.id} t={t} en={e.inicio} semilla={e.id} ventana={e.ola === 'corta' ? VENTANA_OLA_CORTA : undefined} />
        : e.transicion === 'franja' && e.franja ? <TransicionFranja key={e.id} t={t} en={e.inicio} color={e.color ?? '#121212'} x={e.franja} />
        : null,
      )}
      {conSubtitulos && <Subtitulos captions={CAPTIONS} colorEn={colorSubtitulo} cortes={CORTES} />}
      <Audio src={staticFile(voz)} />
      <Audio src={staticFile(musica)} trimBefore={Math.round(musicaDesde * fps)} volume={0.2} />
    </AbsoluteFill>
  );
};
