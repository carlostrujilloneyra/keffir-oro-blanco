import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {cl, EIO, muelle, pulso, rampa, useT, vaiven} from '../../anim';
import {Fondo, LimpioCtx, SinGranoCtx} from '../../componentes/Fondo';
import {Franjas, type Sabor} from '../../componentes/Franjas';
import {IconoWhatsApp} from '../../componentes/Iconos';
import {Cinta, Dato, Linea, Sale} from '../../componentes/Texto';
import {FUENTE, PAPEL, SEGURA, TINTA, type Tono} from '../../tema';
import {Destello, FotoHeroe, Halo, TrazoLuz} from '../comunes';
import {useTramo} from './comun';

/*
  Cierre de una biotienda: el logo de la tienda a la izquierda (máscara circular, con su fondo) sobre un resplandor, la
  llamada a su derecha y, en `escribe`, la dirección, el WhatsApp y el número grande, cada grupo encendido cuando la voz
  lo dice. Abajo, la foto héroe o las franjas de botellas. Termina con la línea de luz.
  - `logo.previo` (opcional): un logo que ya está al entrar (el de TRIALFERI) y se encoge en `logo.cambio`; el de la
    tienda crece desde `cambio + 0.22`.
  - `pregunta` (opcional): titular que ocupa el sitio del logo y la llamada hasta que entra el logo (sale en `cambio`).
  - `cinta` (opcional): sale en `escribe`, donde entran la dirección y el WhatsApp.
  - `limpio`: fondo parejo sin grano (el de las variantes EcoCultivo); sin indicar, el que dé el video.
  - `remate` (opcional): pulsos de brillo en el logo (uno por `en`: la voz vuelve a decir la tienda, el golpe final de la música).
    `dur` = duración del pulso (0.76 s por defecto), `fuerza` = intensidad (1 por defecto) y `numero` = el número también brilla.
*/
export type CierreTiendaProps = {
  tono: Tono;
  limpio?: boolean;
  pie: {foto: string} | {franjas?: Sabor[]};
  logo: {src: string; cambio: number; previo?: string};
  cta: {lineas: string[]; resalta: string; tam: number; en: number};
  pregunta?: {lineas: string[]; resalta?: string; en: number; tam?: number};
  cinta?: {txt: string; en: number};
  escribe: number;
  direccion: string;
  whatsapp: string;
  numero: {txt: string; grupos: number[]}; // "950 172 732" y el segundo en que la voz dice cada grupo
  luz: number;
  acento: string;
  remate?: {en: number; dur?: number; fuerza?: number; numero?: boolean}[];
};

const LOGO = 372;

// Pie del cierre: foto héroe (natural) o franjas con botellas (frutados, o las que se pasen)
const Pie: React.FC<{t: number; pie: CierreTiendaProps['pie']}> = ({t, pie}) => {
  const {inicio, fin} = useTramo();
  if ('foto' in pie) {
    const sd = rampa(t, inicio - 0.25, inicio + 0.9);
    const a = inicio - 0.3, b = fin;
    return (
      <>
        {/* halo del mismo azul oscuro de la foto: sus bordes se pierden en él y no se ve el recuadro sobre el fondo tinta */}
        <div style={{position: 'absolute', left: 540 - 1100, top: 500, width: 2200, height: 2000, borderRadius: '50%', background: 'radial-gradient(closest-side, #060F1E 0%, #060F1E 55%, transparent 74%)', opacity: cl(sd * 2)}} />
        <FotoHeroe src={pie.foto} k={0.7} left={-55} top={728 + (1 - sd) * 60} arriba={14} der={9} origen="615px 742px" escala={1 + vaiven(t, a, b, 0.5, 0.15) * 0.08} opacidad={cl(sd * 2)} incl={[-1.8 + rampa(t, a, b, 0, 3, (k) => k), 0.8]} />
      </>
    );
  }
  return <Franjas t={t} en={inicio - 0.1} base={1660} alto={600} desde={960} sabores={pie.franjas} />;
};

const ConFondo: React.FC<{limpio?: boolean; children: React.ReactNode}> = ({limpio, children}) =>
  limpio === undefined ? <>{children}</> : (
    <LimpioCtx.Provider value={limpio}>
      <SinGranoCtx.Provider value={limpio}>{children}</SinGranoCtx.Provider>
    </LimpioCtx.Provider>
  );

export const CierreTienda: React.FC<CierreTiendaProps> = ({tono, limpio, pie, logo, cta, pregunta, cinta, escribe, direccion, whatsapp, numero, luz, acento, remate}) => {
  const t = useT();
  const {inicio} = useTramo();
  const previo = muelle(t, inicio - 0.12, true);
  const encoge = rampa(t, logo.cambio, logo.cambio + 0.42, 0, 1, EIO);
  const eco = muelle(t, logo.cambio + 0.22, true);
  const llega = rampa(t, escribe, escribe + 0.34);
  const golpe = pulso(t, escribe, 0.07, 0.45);
  const tam = cta.tam;
  const yCta = 410 - (cta.lineas.length * tam + (cta.lineas.length - 1) * 10) / 2;
  const centroLogo = [SEGURA.x0 - 12 + LOGO / 2, 232 + LOGO / 2];
  const cueGrupo = numero.grupos;
  // cada pulso sube en 0.06 s y baja el resto de su duración (los dos suman 0.76 s por defecto: 0.06 + 0.7)
  const pulsos = (remate ?? []).map((r) => ({p: pulso(t, r.en, 0.06, (r.dur ?? 0.76) - 0.06) * (r.fuerza ?? 1), numero: !!r.numero}));
  const brilla = Math.max(0, ...pulsos.map((x) => x.p));
  const brillaNumero = Math.max(0, ...pulsos.filter((x) => x.numero).map((x) => x.p));
  return (
    <AbsoluteFill>
      <ConFondo limpio={limpio}>
        <Fondo tono={tono} t={t} luz={[46, 30]} />
      </ConFondo>
      <Pie t={t} pie={pie} />
      {/* resplandor radial que acompaña el cambio de logo */}
      <Halo x={centroLogo[0]} y={centroLogo[1]} d={720} color={acento} fuerza={0.18 + cl(eco) * 0.2 + pulso(t, logo.cambio + 0.2, 0.15, 0.8) * 0.3} />
      {logo.previo && encoge < 1 && (
        <Img src={staticFile(logo.previo)} style={{position: 'absolute', left: SEGURA.x0 - 12, top: 232, width: LOGO, height: (LOGO * 1138) / 1224, opacity: cl(previo * 3) * (1 - encoge),
          scale: `${(0.6 + previo * 0.4) * (1 - encoge * 0.85)}`, rotate: `${(1 - previo) * -16}deg`, filter: 'drop-shadow(0 16px 30px rgba(0,0,0,.5))'}} />
      )}
      {pregunta && (
        <Sale t={t} en={logo.cambio}>
          {pregunta.lineas.map((l, i) => (
            <Linea key={l} txt={l} t={t} en={pregunta.en + i * 0.1} y={250 + i * ((pregunta.tam ?? 130) + 12)} tam={pregunta.tam ?? 130} resalta={pregunta.resalta} colorResalta={acento} sombra />
          ))}
        </Sale>
      )}
      {/* remate: destello cálido detrás del logo cuando la voz vuelve a decir la tienda */}
      {brilla > 0 && (
        <div style={{position: 'absolute', left: centroLogo[0] - 300, top: centroLogo[1] - 300, width: 600, height: 600, borderRadius: '50%',
          background: `radial-gradient(closest-side, rgba(255,247,230,.85), ${acento} 45%, transparent)`, opacity: brilla * 0.8}} />
      )}
      {eco > 0 && (
        <Img src={staticFile(logo.src)} style={{position: 'absolute', left: centroLogo[0] - LOGO * 0.47, top: centroLogo[1] - LOGO * 0.47, width: LOGO * 0.94, height: LOGO * 0.94,
          borderRadius: '50%', opacity: cl(eco * 3), scale: `${(0.15 + eco * 0.85) * (remate === undefined ? 1 : 1 + brilla * 0.05)}`, boxShadow: '0 16px 40px rgba(0,0,0,.45)'}} />
      )}
      {cta.lineas.map((l, i) => (
        <Linea key={l} txt={l} t={t} en={cta.en + i * 0.1} x={SEGURA.x0 + LOGO + 10} y={yCta + i * (tam + 10)} tam={tam} resalta={cta.resalta} colorResalta={acento} />
      ))}
      {cinta && (
        <Sale t={t} en={escribe - 0.24}>
          <Cinta txt={cinta.txt} t={t} en={cinta.en} y={640} tam={44} fondo={PAPEL} color={TINTA} />
        </Sale>
      )}
      <Dato t={t} en={escribe - 0.12} y={618} tam={40}>{direccion}</Dato>
      <Dato t={t} en={escribe - 0.02} y={680} tam={40}>
        <span style={{display: 'flex', alignItems: 'center', gap: 16}}><IconoWhatsApp tam={48} />{whatsapp}</span>
      </Dato>
      <div style={{position: 'absolute', left: SEGURA.x0, top: 744, display: 'flex', gap: 32, fontFamily: FUENTE.anton, fontSize: 156, lineHeight: 1, opacity: cl(llega * 2.5), scale: `${1.28 - llega * 0.28 + golpe * 0.03 + brillaNumero * 0.025}`, transformOrigin: '0 60%'}}>
        {numero.txt.split(' ').map((g, i) => (
          // cada grupo se enciende cuando la voz lo dice (antes queda atenuado)
          <span key={i} style={{color: acento, scale: `${1 + pulso(t, cueGrupo[i], 0.12, 0.6) * 0.06}`, transformOrigin: '50% 70%', opacity: 0.5 + rampa(t, cueGrupo[i] - 0.05, cueGrupo[i] + 0.15) * 0.5,
            textShadow: `0 0 ${10 + pulso(t, cueGrupo[i], 0.12, 0.9) * 40 + brillaNumero * 44}px ${acento}`}}>{g}</span>
        ))}
      </div>
      <Destello t={t} en={escribe} color={acento} fuerza={0.22} />
      <TrazoLuz t={t} en={luz} y={596} ancho={806} color={acento} />
    </AbsoluteFill>
  );
};
