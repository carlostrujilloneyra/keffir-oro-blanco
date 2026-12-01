import React from 'react';
import type {Caption} from '@remotion/captions';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {EIO, InicioCtx, rampa} from './anim';
import {Corte} from './componentes/Corte';
import {LimpioCtx} from './componentes/Fondo';
import {OLA_FRAMES, OLA_PRE} from './componentes/Ola';
import {Subtitulos} from './componentes/Subtitulos';
import captions from './datos/captions-frutos-bosque.json';
import {SIN_SUBTITULOS, SPLASHES, T, type Efecto} from './datos/frutos-bosque';
import type {Transicion} from './datos/tipos';
import {Beneficios, Cierre, ColorFruta, Curiosidad, FotoShot, Gancho, NoEsYogurt, ObjecionFicha, Servido, ServidoIACtx} from './escenas/frutos-bosque';
import {PALETAS} from './tema';

export type KefirFrutosBosqueProps = {
  duracion: number;
  voz: string;
  musica: string;
  musicaDesde: number;
  efectos: Efecto[]; // los usa scripts/mezcla.mjs
  niveles: {voz: number; musicaBajo: number; musicaAlto: number; altos: [number, number][]};
  subtitulos?: boolean; // false en el still de la ficha (portada y estado de WhatsApp)
  servidoIA?: boolean; // E7 con el vertido IA en vez del clip real (alternativa a decidir)
};

// cortes del frutado (Corte, 16 frames): whip, franja de color (ola) y zoom al cierre; los tres cortes con splash son secos
// debajo de la cortina (SplashCorte). Sin flashes blancos fuera del gancho. Todos en golpes
const ESCENAS: {id: string; inicio: number; Comp: React.FC; transicion?: Transicion; color?: string}[] = [
  {id: 'gancho', inicio: 0, Comp: Gancho},
  {id: 'curiosidad', inicio: T.e2, Comp: Curiosidad},
  {id: 'no-es-yogurt', inicio: T.e3, Comp: NoEsYogurt, transicion: 'whip'},
  {id: 'color-fruta', inicio: T.e4, Comp: ColorFruta, transicion: 'ola', color: PALETAS.fresa.luz},
  {id: 'beneficios', inicio: T.e5, Comp: Beneficios},
  {id: 'objecion-ficha', inicio: T.e6, Comp: ObjecionFicha, transicion: 'whip'},
  {id: 'servido', inicio: T.e7, Comp: Servido},
  {id: 'foto-shot', inicio: T.foto, Comp: FotoShot, transicion: 'whip'},
  {id: 'cierre', inicio: T.e8, Comp: Cierre, transicion: 'zoom', color: PALETAS.frutos.luz},
];

/*
  Splash de kéfir rosado que cruza la pantalla en un corte (19 frames, con entrada y salida suaves): una cortina vino con un frente de kéfir rosado
  (corona de salpicadura y gotas) entra por un lado, tapa el cambio de escena a la mitad y sale por el otro.
*/
const SPLASH_DUR = 19 / 30;
const GOTAS_SPLASH = [[-40, 300, 34], [-120, 620, 22], [-70, 980, 40], [-150, 1260, 26], [-60, 1560, 32], [-110, 1800, 20], [-30, 140, 18]];
const SplashCorte: React.FC<{t: number; en: number; i: number}> = ({t, en, i}) => {
  const p = rampa(t, en - SPLASH_DUR / 2, en + SPLASH_DUR / 2, 0, 1, EIO);
  if (p <= 0 || p >= 1) return null;
  const dir = i % 2 ? -1 : 1;
  const ANCHO_CORTINA = 1500; // más ancha que el cuadro: a la mitad lo tapa entero
  const x = -ANCHO_CORTINA - 260 + p * (1080 + ANCHO_CORTINA + 520);
  // frente ondulado de la salpicadura (lado que avanza)
  const frente = Array.from({length: 25}, (_, j) => {
    const y = (j / 24) * 1920, a = 70 + Math.sin(j * 1.7 + i) * 50 + Math.sin(j * 0.6) * 40;
    return `${j ? 'L' : 'M'}${a.toFixed(1)} ${y.toFixed(1)}`;
  }).join(' ');
  return (
    <div style={{position: 'absolute', top: 0, left: 0, width: 1080, height: 1920, overflow: 'hidden', pointerEvents: 'none', scale: `${dir} 1`}}>
      <svg width={ANCHO_CORTINA + 260} height={1920} viewBox={`${-ANCHO_CORTINA} 0 ${ANCHO_CORTINA + 260} 1920`} style={{position: 'absolute', left: x, top: 0, overflow: 'visible'}}>
        <defs>
          <linearGradient id={`kefir-${i}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#E58AAE" /><stop offset=".6" stopColor="#F2A7C3" /><stop offset="1" stopColor="#FFE3EE" />
          </linearGradient>
        </defs>
        <rect x={-ANCHO_CORTINA} y={0} width={ANCHO_CORTINA - 300} height={1920} fill="#22101A" />
        {/* banda de kéfir rosado de ~300 px con el frente ondulado, y gotas que saltan por delante */}
        <path d={`M-310 0 ${frente.replace(/^M/, 'L')} L-310 1920 Z`} fill={`url(#kefir-${i})`} />
        <path d={`M-310 0 L-200 0 ${frente.replace(/^M/, 'L').replace(/L(-?[\d.]+) /g, (_, a) => `L${(Number(a) - 170).toFixed(1)} `)} L-200 1920 L-310 1920 Z`} fill="#E58AAE" opacity=".55" />
        {GOTAS_SPLASH.map(([gx, gy, r], j) => (
          <ellipse key={j} cx={190 - gx + p * 90} cy={gy} rx={r * 1.3} ry={r * 1.1} fill={`url(#kefir-${i})`} />
        ))}
      </svg>
    </div>
  );
};

// subtítulos del frutado (misma pastilla, tamaño y altura), salvo en el gancho y la ficha completa
const CAPTIONS = (captions as Caption[]).filter((c) => !SIN_SUBTITULOS.some(([a, b]) => c.startMs / 1000 >= a && c.startMs / 1000 < b));
// cortes de escena: ninguna frase queda en pantalla sobre la escena siguiente
const CORTES = [T.e2, T.e3, T.e4, T.e5, T.e6, T.e7, T.foto, T.e8];

/*
  Kéfir Frutos del bosque · "Lee la etiqueta conmigo". Mismo esquema que VideoKefir: cada escena entra OLA_PRE frames
  antes de su corte con su transición (Corte) y trabaja en segundos de la voz (useT). Fondo "limpio" como el frutado.
  El audio es solo para Studio: el render va --muted y la mezcla la hace scripts/mezcla.mjs con `efectos` y `niveles`.
*/
export const KefirFrutosBosque: React.FC<KefirFrutosBosqueProps> = ({voz, musica, musicaDesde, subtitulos = true, servidoIA = false}) => {
  const {fps, durationInFrames} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  // además de quitar esas palabras, se corta la cola de la frase anterior al entrar en un tramo sin subtítulos
  const conSubtitulos = subtitulos && !SIN_SUBTITULOS.some(([a, b]) => t >= a && t < b);
  return (
    <AbsoluteFill style={{background: PALETAS.mora.base}}>
      <LimpioCtx.Provider value>
      <ServidoIACtx.Provider value={servidoIA}>
        {ESCENAS.map((e, i) => {
          const desde = Math.round(e.inicio * fps) - (i ? OLA_PRE : 0);
          const sig = ESCENAS[i + 1];
          const conSplash = SPLASHES.includes(e.inicio), sigSplash = sig !== undefined && SPLASHES.includes(sig.inicio);
          const hasta = sig ? Math.round(sig.inicio * fps) + OLA_FRAMES - OLA_PRE + 1 : durationInFrames;
          return (
            <Sequence key={e.id} name={e.id} from={desde} durationInFrames={hasta - desde}>
              <InicioCtx.Provider value={desde / fps}>
                <Corte id={e.id} entra={i && !conSplash ? e.transicion : undefined} sale={sigSplash ? undefined : sig?.transicion} dur={hasta - desde} color={e.color}>
                  {/* en los cortes con splash la escena aparece justo en el corte, tapada por la cortina */}
                  <AbsoluteFill style={{opacity: conSplash && t < e.inicio ? 0 : 1}}>
                    <e.Comp />
                  </AbsoluteFill>
                </Corte>
              </InicioCtx.Provider>
            </Sequence>
          );
        })}
      </ServidoIACtx.Provider>
      </LimpioCtx.Provider>
      {SPLASHES.map((en, i) => <SplashCorte key={en} t={t} en={en} i={i} />)}
      {conSubtitulos && <Subtitulos captions={CAPTIONS} colorEn={() => PALETAS.mora.subtitulo!} cortes={CORTES} />}
      <Audio src={staticFile(voz)} />
      <Audio src={staticFile(musica)} trimBefore={Math.round(musicaDesde * fps)} volume={0.2} />
    </AbsoluteFill>
  );
};
