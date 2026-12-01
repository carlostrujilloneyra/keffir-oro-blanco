import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {EIO, InicioCtx, rampa} from './anim';
import {Corte} from './componentes/Corte';
import {LimpioCtx} from './componentes/Fondo';
import {OLA_FRAMES, OLA_PRE} from './componentes/Ola';
import {Subtitulos} from './componentes/Subtitulos';
import {PRODUCTOS} from './datos/productos';
import type {Efecto} from './datos/productos/tipos';
import type {Transicion} from './datos/tipos';
import {Cierre, Curiosidad, FotoShot, Gancho, ObjecionFicha, Primero, ProductoCtx, Segundo, Servido, ServidoIACtx, Tercero} from './escenas/producto';
import {PALETAS} from './tema';

/*
  Plantilla de video de producto (8 escenas, 1080x1920, 30 fps). La estructura y las animaciones son fijas; todo lo
  variable está en src/datos/productos/<producto>.ts (ver PATRON-VIDEOS-TRIALFERI.md, "Cómo crear un video nuevo").
  Primer producto: frutos-bosque (composición KefirFrutosBosque). `efectos` y `niveles` van en los props para scripts/mezcla.mjs.
*/
export type VideoProductoProps = {
  producto: string; // clave en src/datos/productos/index.ts
  duracion: number;
  voz: string;
  musica: string;
  musicaDesde: number;
  efectos: Efecto[]; // los usa scripts/mezcla.mjs
  niveles: {voz: number; musicaBajo: number; musicaAlto: number; altos: [number, number][]};
  subtitulos?: boolean; // false en el still de la ficha (portada y estado de WhatsApp)
  servidoIA?: boolean; // E7 con un vertido IA en vez del clip real (alternativa a decidir)
};

// props de la composición de un producto (Root.tsx): de aquí los toma también la mezcla
export const propsDe = (clave: string): VideoProductoProps => {
  const P = PRODUCTOS[clave];
  return {producto: clave, duracion: P.duracion, voz: P.voz, musica: P.musica, musicaDesde: 0, efectos: P.efectos, niveles: P.mezcla};
};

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

// cortes del frutado (Corte, 16 frames): whip, franja de color (ola) y zoom al cierre; los cortes con splash son secos
// debajo de la cortina (SplashCorte). Sin flashes blancos fuera del gancho. Todos en golpes
const escenas = (P: (typeof PRODUCTOS)[string]): {id: string; inicio: number; Comp: React.FC; transicion?: Transicion; color?: string}[] => [
  {id: 'gancho', inicio: 0, Comp: Gancho},
  {id: 'curiosidad', inicio: P.T.e2, Comp: Curiosidad},
  {id: 'primero', inicio: P.T.e3, Comp: Primero, transicion: 'whip'},
  {id: 'segundo', inicio: P.T.e4, Comp: Segundo, transicion: 'ola', color: P.color.ola},
  {id: 'tercero', inicio: P.T.e5, Comp: Tercero},
  {id: 'objecion-ficha', inicio: P.T.e6, Comp: ObjecionFicha, transicion: 'whip'},
  {id: 'servido', inicio: P.T.e7, Comp: Servido},
  {id: 'foto-shot', inicio: P.T.foto, Comp: FotoShot, transicion: 'whip'},
  {id: 'cierre', inicio: P.T.e8, Comp: Cierre, transicion: 'zoom', color: P.color.zoomCierre},
];

/*
  Cada escena entra OLA_PRE frames antes de su corte con su transición (Corte) y trabaja en segundos de la voz (useT),
  igual que VideoKefir. Fondo "limpio" como el frutado. El audio es solo para Studio: el render va --muted y la mezcla la
  hace scripts/mezcla.mjs con `efectos` y `niveles`.
*/
export const VideoProducto: React.FC<VideoProductoProps> = ({producto, voz, musica, musicaDesde, subtitulos = true, servidoIA = false}) => {
  const {fps, durationInFrames} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const P = PRODUCTOS[producto];
  const ESCENAS = React.useMemo(() => escenas(P), [P]);
  // subtítulos del frutado (misma pastilla, tamaño y altura), salvo en los tramos sin subtítulos (gancho y ficha completa)
  const CAPTIONS = React.useMemo(() => P.captions.filter((c) => !P.sinSubtitulos.some(([a, b]) => c.startMs / 1000 >= a && c.startMs / 1000 < b)), [P]);
  // cortes de escena: ninguna frase queda en pantalla sobre la escena siguiente
  const CORTES = React.useMemo(() => [P.T.e2, P.T.e3, P.T.e4, P.T.e5, P.T.e6, P.T.e7, P.T.foto, P.T.e8], [P]);
  // además de quitar esas palabras, se corta la cola de la frase anterior al entrar en un tramo sin subtítulos
  const conSubtitulos = subtitulos && !P.sinSubtitulos.some(([a, b]) => t >= a && t < b);
  return (
    <AbsoluteFill style={{background: PALETAS[P.color.tono].base}}>
      <ProductoCtx.Provider value={P}>
      <LimpioCtx.Provider value>
      <ServidoIACtx.Provider value={servidoIA}>
        {ESCENAS.map((e, i) => {
          const desde = Math.round(e.inicio * fps) - (i ? OLA_PRE : 0);
          const sig = ESCENAS[i + 1];
          const conSplash = P.splashes.includes(e.inicio), sigSplash = sig !== undefined && P.splashes.includes(sig.inicio);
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
      </ProductoCtx.Provider>
      {P.splashes.map((en, i) => <SplashCorte key={en} t={t} en={en} i={i} />)}
      {conSubtitulos && <Subtitulos captions={CAPTIONS} colorEn={() => PALETAS[P.color.tono].subtitulo!} cortes={CORTES} />}
      <Audio src={staticFile(voz)} />
      <Audio src={staticFile(musica)} trimBefore={Math.round(musicaDesde * fps)} volume={0.2} />
    </AbsoluteFill>
  );
};
