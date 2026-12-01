import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, staticFile} from 'remotion';
import {cl, EIO, EO, muelle, pulso, rampa, SUAVE, useT} from '../anim';
import {Fondo, Gotas, Grano} from '../componentes/Fondo';
import {BarridoLuz, Flash, IconoProbioticosRacimo, sacudon, TarjetaEtiqueta, Vineta} from '../componentes/FrutosBosque';
import {IconoWhatsApp} from '../componentes/Iconos';
import {Parallax3D} from '../componentes/Parallax3D';
import {Sello} from '../componentes/Sello';
import {Cinta, Dato, Linea, Sale} from '../componentes/Texto';
import {BOTELLA, COLOR, DATOS_FICHA, DURACION, ETIQUETA, FICHA, FRUTAS, T, TARJETAS} from '../datos/frutos-bosque';
import {FUENTE, PALETAS, PAPEL, SEGURA, TINTA} from '../tema';
import {Destello, FotoIA, Halo, TrazoLuz} from './comunes';

// el rosa de los títulos y subtítulos del frutado en frutos del bosque (paleta "mora")
const ROSA = PALETAS.mora.subtitulo!;

// título Anton arriba a la izquierda, como el frutado: línea blanca + línea rosa, con sacudón al entrar
const Titulo: React.FC<{t: number; en: number; l1: string; l2?: string; tam1?: number; tam2?: number; resalta?: string; x?: number; y?: number; rosa1?: boolean}> = ({t, en, l1, l2, tam1 = 200, tam2 = tam1, resalta, x = 72, y = 240, rosa1}) => {
  const [sx, sy] = sacudon(t, [en]);
  const golpe = pulso(t, en, 0.06, 0.4);
  return (
    <div style={{position: 'absolute', inset: 0, translate: `${sx}px ${sy}px`, scale: `${1 + golpe * 0.03}`, transformOrigin: '72px 300px'}}>
      <Linea txt={l1} t={t} en={en} x={x} y={y} tam={tam1} sombra color={rosa1 ? ROSA : undefined} resalta={resalta} colorResalta={ROSA} />
      {l2 && <Linea txt={l2} t={t} en={en + 0.1} x={x} y={y + tam1 + 6} tam={tam2} sombra color={rosa1 ? undefined : ROSA} />}
    </div>
  );
};

/*
  Foto o clip real completo con el grade horneado: push-in lento, degradado vino arriba (título, hasta `arriba` % del alto) y
  abajo (subtítulo), viñeta vino y, si hace falta, bandas laterales vino (`lados`) para que la pared casi desaparezca.
*/
const FotoReal: React.FC<{src?: string; t: number; a: number; b: number; origen?: string; arriba?: number; vineta?: number; lados?: number; filtro?: string; children?: React.ReactNode}> = ({
  src, t, a, b, origen = '50% 45%', arriba = 45, vineta = 0.3, lados = 0, filtro, children,
}) => (
  <AbsoluteFill style={{background: COLOR.vino}}>
    <AbsoluteFill style={{scale: `${1 + rampa(t, a, b, 0, 0.06, SUAVE)}`, transformOrigin: origen}}>
      {src ? <Img src={staticFile(src)} style={{width: 1080, height: 1920, filter: filtro}} /> : children}
    </AbsoluteFill>
    <AbsoluteFill style={{background: `linear-gradient(to bottom, ${COLOR.vino} 0%, rgba(34,16,26,0) ${arriba}%)`}} />
    <AbsoluteFill style={{background: 'linear-gradient(to top, rgba(34,16,26,.6) 0%, rgba(34,16,26,0) 40%)'}} />
    {lados > 0 && <AbsoluteFill style={{background: `linear-gradient(to right, rgba(34,16,26,${lados}) 0%, rgba(34,16,26,0) 24%, rgba(34,16,26,0) 76%, rgba(34,16,26,${lados}) 100%)`}} />}
    <Vineta fuerza={vineta} />
  </AbsoluteFill>
);

// ───────────── E1 · Gancho: 4·3·2·1, el número detrás de cada fruta, y las 4 juntas ─────────────
export const Gancho: React.FC = () => {
  const t = useT();
  const golpes = [...T.cuenta, T.juntas];
  const [sx, sy] = sacudon(t, golpes);
  if (t >= T.juntas) {
    const s = muelle(t, T.juntas, true);
    return (
      <AbsoluteFill style={{background: COLOR.vino}}>
        <AbsoluteFill style={{translate: `${sx}px ${sy}px`, scale: `${1.1 - s * 0.1 + rampa(t, T.juntas + 0.4, T.e2 + 0.3, 0, 0.035, SUAVE)}`}}>
          <Img src={staticFile('img/frutos-bosque/gancho-juntas.webp')} style={{width: 1080, height: 1920, objectFit: 'cover'}} />
        </AbsoluteFill>
        <Gotas t={t} color={COLOR.rosa} semilla="juntas" n={8} />
        <Titulo t={t} en={T.juntas - 0.05} l1="4 frutos" l2="1 botella" tam1={190} resalta="4" />
        <Destello t={t} en={T.juntas} color={COLOR.rosa} fuerza={0.35} />
        <Flash t={t} en={[T.juntas]} />
      </AbsoluteFill>
    );
  }
  const i = Math.max(0, T.cuenta.filter((c) => t >= c).length - 1);
  const fruta = FRUTAS[i], en = T.cuenta[i];
  const u = rampa(t, en, en + 0.5, 0, 1, (x) => x);
  const s = muelle(t, en, true); // rebota por encima de 1: escala con overshoot
  const tam = 760 / Math.max(fruta.ancho, fruta.alto);
  return (
    <AbsoluteFill style={{background: `radial-gradient(1000px 1300px at 50% 50%, ${fruta.fondo}, ${COLOR.vino} 125%)`}}>
      <AbsoluteFill style={{translate: `${sx}px ${sy}px`, scale: `${1 + u * 0.06}`}}>
        <Halo x={540} y={980} d={1600} color={fruta.luz} fuerza={0.6} />
        {/* el número va detrás de la fruta */}
        <div style={{position: 'absolute', left: 0, right: 0, top: -40, height: 1500, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FUENTE.anton, fontSize: 1100, lineHeight: 1,
          color: COLOR.hueso, scale: `${0.7 + s * 0.3}`, textShadow: '0 30px 90px rgba(0,0,0,.35)'}}>
          {4 - i}
        </div>
        <Gotas t={t + i * 0.7} color={COLOR.rosa} semilla={`gancho-${i}`} n={10} zona={[0, 300, 1080, 1800]} />
        <Img src={staticFile(fruta.src)} style={{position: 'absolute', left: 540 - (fruta.ancho * tam) / 2, top: 1150 - (fruta.alto * tam) / 2, width: fruta.ancho * tam, height: fruta.alto * tam,
          scale: `${0.72 + s * 0.28}`, rotate: `${(1 - s) * -16 + u * 5}deg`, filter: 'drop-shadow(0 46px 60px rgba(0,0,0,.5))'}} />
      </AbsoluteFill>
      <Flash t={t} en={T.cuenta.slice(1)} />
    </AbsoluteFill>
  );
};

// ───────────── E2 · Curiosidad: la botella heroica en parallax (fondo y botella en capas), zoom a la etiqueta y vuelta ─────────────
// la imagen (1536x2720) a 1192 px de ancho, bajada para dejar libre el tercio superior: su borde de abajo queda en y 2250
const FB_ANCHO = 1192, FB_ALTO = 2112, FB_BASE = 2250, FB_TOP = FB_BASE - FB_ALTO;
const DIST3D = 960 / Math.tan((15 * Math.PI) / 180); // distancia de la cámara de Parallax3D (fov 30)
const Z_FONDO = -250, K_FONDO = (DIST3D - Z_FONDO) / DIST3D;
// "Alto en probióticos" + "(100% kéfir natural, no es yogurt estilo kéfir)": centro de la zona en la imagen (0.485, 0.598)
const ETQ: [number, number] = [540 - FB_ANCHO / 2 + 0.485 * FB_ANCHO, FB_TOP + 0.598 * FB_ALTO];
const ZOOM_E2 = 1.8;
// la misma zona en el PDF (centro u 0.575, v 0.53), a la escala que la deja calzada con la botella en el zoom máximo
const K_PDF = (0.31 * FB_ANCHO * ZOOM_E2) / (0.734 * ETIQUETA.ancho);
const ZONA_PDF = [0.15, 0.455, 0.99, 0.62];
export const Curiosidad: React.FC = () => {
  const t = useT();
  // entra en 0.9 s y sale en 0.7 s con el mismo easing suave
  const entra = rampa(t, T.zoom, T.cerca, 0, 1, SUAVE), sale = rampa(t, T.alejar, T.alejar + 0.7, 0, 1, SUAVE);
  const p = entra * (1 - sale);
  const f = 1 + (ZOOM_E2 - 1) * p;
  const deriva = -30 + rampa(t, T.e2 - 0.3, T.e3 + 0.3, 0, 60, SUAVE); // movimiento lateral lento: separa las capas
  const camX = deriva + (ETQ[0] - 540 - deriva) * p, camY = (960 - ETQ[1]) * p;
  const borron = (t < T.cerca ? Math.sin(Math.PI * entra) : Math.sin(Math.PI * sale)) * 4; // desenfoque de movimiento leve (máx. 4 px)
  // fundido cruzado de 6 frames con el PDF de la misma zona, al llegar y al salir
  const pdf = rampa(t, T.cerca - 0.2, T.cerca, 0, 1, (k) => k) * (1 - rampa(t, T.alejar, T.alejar + 0.2, 0, 1, (k) => k));
  const pw = (ZONA_PDF[2] - ZONA_PDF[0]) * ETIQUETA.ancho * K_PDF, ph = (ZONA_PDF[3] - ZONA_PDF[1]) * ETIQUETA.alto * K_PDF;
  const px = 540 - (0.575 - ZONA_PDF[0]) * ETIQUETA.ancho * K_PDF, py = 960 - (0.53 - ZONA_PDF[1]) * ETIQUETA.alto * K_PDF;
  // brillo y subrayado rosa sobre "Alto en probióticos": aparecen con un fundido de 8 frames
  const subraya = rampa(t, T.subrayaE2[0], T.subrayaE2[1], 0, 1, EO), brillo = rampa(t, T.subrayaE2[0], T.subrayaE2[0] + 0.27, 0, 1, (k) => k);
  const pluma = 'linear-gradient(to right, transparent 0%, #000 7%, #000 93%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 10%, #000 90%, transparent 100%)';
  return (
    <AbsoluteFill style={{background: PALETAS.mora.base}}>
      <AbsoluteFill style={{filter: borron > 0.3 ? `blur(${borron}px)` : undefined}}>
        <Parallax3D t={t} motas={PALETAS.mora.acento} nMotas={18} camara={{x: camX, y: camY, acercar: DIST3D * (1 - 1 / f)}}
          planos={[
            {src: 'img/fb-botella-sola.png', ancho: FB_ANCHO * K_FONDO * 1.05, alto: FB_ALTO * K_FONDO * 1.05, x: 540, base: 960 + (FB_BASE - FB_ALTO / 2 - 960) * K_FONDO + (FB_ALTO * K_FONDO * 1.05) / 2, z: Z_FONDO, sombra: false, funde: 0.1},
            {src: 'img/frutos-bosque/fb-botella-sola-capa.png', ancho: FB_ANCHO, alto: FB_ALTO, x: 540, base: FB_BASE, z: 0, sombra: false},
          ]} />
      </AbsoluteFill>
      {/* en el zoom máximo, corte invisible al PDF de la misma zona (nítido): brillo y subrayado rosa sobre "Alto en probióticos" */}
      {pdf > 0 && (
        <AbsoluteFill style={{opacity: pdf}}>
          <AbsoluteFill style={{background: 'rgba(34,16,26,.35)'}} />
          <div style={{position: 'absolute', left: px, top: py, width: pw, height: ph, overflow: 'hidden', WebkitMaskImage: pluma, maskImage: pluma, WebkitMaskComposite: 'source-in', maskComposite: 'intersect'}}>
            <Img src={staticFile(ETIQUETA.src)} style={{position: 'absolute', left: -ZONA_PDF[0] * ETIQUETA.ancho * K_PDF, top: -ZONA_PDF[1] * ETIQUETA.alto * K_PDF, width: ETIQUETA.ancho * K_PDF, height: ETIQUETA.alto * K_PDF, maxWidth: 'none'}} />
            {/* "Alto en probióticos": la cinta de la etiqueta en u 0.35–0.92, v 0.476–0.517 */}
            <div style={{position: 'absolute', left: (0.35 - ZONA_PDF[0]) * ETIQUETA.ancho * K_PDF - 10, top: (0.476 - ZONA_PDF[1]) * ETIQUETA.alto * K_PDF - 10,
              width: 0.57 * ETIQUETA.ancho * K_PDF + 20, height: 0.041 * ETIQUETA.alto * K_PDF + 20, borderRadius: 18, boxShadow: `0 0 50px rgba(242,167,195,${0.8 * brillo})`}} />
            <div style={{position: 'absolute', left: (0.35 - ZONA_PDF[0]) * ETIQUETA.ancho * K_PDF, top: (0.522 - ZONA_PDF[1]) * ETIQUETA.alto * K_PDF,
              width: 0.52 * ETIQUETA.ancho * K_PDF * subraya, height: 8, borderRadius: 6, background: COLOR.rosa, boxShadow: `0 0 16px ${COLOR.rosa}`, opacity: brillo}} />
          </div>
        </AbsoluteFill>
      )}
      <Grano fuerza={0.2} />
      <Sale t={t} en={T.nadie - 0.2}>
        <Sello t={t} en={T.pedido} x={800} y={380} d={270} centro={['EL MÁS', 'PEDIDO']} />
      </Sale>
      <Titulo t={t} en={T.nadie} l1="Casi nadie" l2="la lee" tam1={150} tam2={104} rosa1 />
      <Cinta txt="Lee la etiqueta" t={t} en={T.lee} y={240 + 150 + 6 + 104 + 26} tam={34} fondo={PAPEL} color={TINTA} />
    </AbsoluteFill>
  );
};

// ───────────── E3 · "No es yogurt": la frase del PDF en una tarjeta sobre el hero oscurecido ─────────────
export const NoEsYogurt: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: PALETAS.mora.base}}>
      {/* la textura del vertido, corrida a la derecha para que el chorro no quede bajo el título, oscurecida al 35 % */}
      <FotoIA src="img/fb-textura-vertido.png" z={1.25 + rampa(t, T.e3 - 0.3, T.e4 + 0.3, 0, 0.07, SUAVE)} dx={110} dy={rampa(t, T.e3 - 0.3, T.e4 + 0.3, -40, 40, (k) => k)} />
      <AbsoluteFill style={{background: 'rgba(34,16,26,.35)'}} />
      <GotasCayendo t={t} />
      <Grano fuerza={0.2} />
      <Titulo t={t} en={T.e3 + 0.05} l1="No es" l2="yogurt" />
      <TarjetaEtiqueta tarjeta={TARJETAS.frase} p={rampa(t, T.subraya[0], T.subraya[1], 0, 1, (k) => k)} entra={muelle(t, T.tarjeta1, true)} cy={1090} />
    </AbsoluteFill>
  );
};

// ───────────── E4 · "El color es de la fruta": las 4 juntas con el título y, al nombrar cada fruta, corte a su imagen IA ─────────────
// en el orden en que la voz las nombra: fresa, frambuesa, arándano y zarzamora (FRUTAS va en el de la cuenta)
const IA_FRUTAS = [3, 2, 1, 0].map((i) => ({...FRUTAS[i], ia: `img/frutos-bosque/ia-${FRUTAS[i].id}.webp`}));
// la zarzamora se queda hasta el corte a E5: volver a las 4 juntas dejaría el título menos de 1.5 s en pantalla
const FIN_FRUTAS = T.e5 + 1;
// cada imagen entra con un fundido de 6 frames, escala 1.08 → 1.0 y un velo del color de la fruta que se desvanece
const Entra: React.FC<{t: number; en: number; velo: string; children: React.ReactNode}> = ({t, en, velo, children}) => {
  const f = rampa(t, en, en + 0.2, 0, 1, (k) => k), e = rampa(t, en, en + 0.6, 0, 1, EO), v = 1 - rampa(t, en, en + 0.45, 0, 1, (k) => k);
  return (
    <AbsoluteFill style={{opacity: f}}>
      <AbsoluteFill style={{scale: `${1.08 - e * 0.08}`}}>{children}</AbsoluteFill>
      <AbsoluteFill style={{background: velo, opacity: v * 0.55}} />
    </AbsoluteFill>
  );
};
const FotoFruta: React.FC<{t: number; f: (typeof IA_FRUTAS)[number]; en: number; hasta: number}> = ({t, f, en, hasta}) => (
  <AbsoluteFill style={{background: f.fondo, scale: `${1 + rampa(t, en, hasta, 0, 0.05, (k) => k)}`}}>
    <Img src={staticFile(f.ia)} style={{width: 1080, height: 1920, objectFit: 'cover'}} />
    <div style={{position: 'absolute', left: 540 - 800, top: 960 - 800, width: 1600, height: 1600, borderRadius: '50%', mixBlendMode: 'screen', opacity: 0.45,
      background: `radial-gradient(closest-side, ${f.luz}, rgba(0,0,0,0))`}} />
    <Gotas t={t} color={COLOR.rosa} semilla={`ia-${f.id}`} n={7} />
  </AbsoluteFill>
);
export const ColorFruta: React.FC = () => {
  const t = useT();
  const cortes = T.frutas.map((f) => f - 0.04); // la imagen empieza a entrar un pelo antes de la palabra
  const k = cortes.reduce((n, c, i) => (t >= c ? i : n), -1);
  const z = 1.02 + rampa(t, T.e4 - 0.3, T.e5 + 0.3, 0, 0.06, SUAVE);
  const juntas = (
    <AbsoluteFill style={{background: PALETAS.mora.base}}>
      {/* bajada 200 px y fundida arriba con el fondo: las frutas quedan bajo el título */}
      <FotoIA src="img/frutos-bosque/gancho-juntas.webp" z={z} foco={[540, 1920]} dy={200} fondo={PALETAS.mora.base} funde={[14, 0]} />
      <Grano fuerza={0.2} />
    </AbsoluteFill>
  );
  const capas: React.ReactNode[] = [];
  // abajo, la imagen anterior entera; encima, la que entra con su fundido
  if (k < 1 && t < FIN_FRUTAS + 0.2) capas.push(<React.Fragment key="base">{juntas}</React.Fragment>);
  if (k >= 1 && t < FIN_FRUTAS + 0.2) capas.push(<FotoFruta key={`a${k - 1}`} t={t} f={IA_FRUTAS[k - 1]} en={cortes[k - 1]} hasta={cortes[k]} />);
  if (k >= 0 && t < FIN_FRUTAS + 0.2) capas.push(<Entra key={`e${k}`} t={t} en={cortes[k]} velo={IA_FRUTAS[k].luz}><FotoFruta t={t} f={IA_FRUTAS[k]} en={cortes[k]} hasta={cortes[k + 1] ?? FIN_FRUTAS} /></Entra>);
  if (t >= FIN_FRUTAS) capas.push(<Entra key="fin" t={t} en={FIN_FRUTAS} velo={IA_FRUTAS[3].luz}>{juntas}</Entra>);
  return (
    <AbsoluteFill style={{background: PALETAS.mora.base}}>
      {capas}
      {t < cortes[0] ? <Titulo t={t} en={T.e4 + 0.1} l1="El color es" l2="de la fruta" tam1={150} /> : t >= FIN_FRUTAS ? <Titulo t={t} en={FIN_FRUTAS + 0.1} l1="El color es" l2="de la fruta" tam1={150} /> : null}
    </AbsoluteFill>
  );
};

// ───────────── E5 · Beneficios: foto real de la espalda y las 3 tarjetas de íconos, en fila sobre el cuerpo de la botella ─────────────
const STICKERS = [
  {txt: ['Rico en', 'probióticos', 'vivos'], icono: 'racimo', x0: 0.3},
  {txt: ['Mezcla de', 'superfrutos'], icono: 'img/frutos-bosque/icono-superfrutos.png', x0: 0.49},
  {txt: ['Bajo en', 'lactosa'], icono: 'img/frutos-bosque/icono-bajo-lactosa.png', x0: 0.66},
];
const ICONOS: [number, number] = [0.48 * 1080, 0.72 * 1920]; // centro de los 3 íconos en la foto
export const Beneficios: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <FotoReal t={t} a={T.e5 - 0.3} b={T.e6 + 0.3} origen="50% 66%" arriba={60} lados={0.5}>
        {/* en "probióticos vivos", zoom ×2.2 a los 3 íconos de la etiqueta real; luz y contraste un poco más altos */}
        <Img src={staticFile('img/frutos-bosque/foto-espalda.jpg')} style={{width: 1080, height: 1920, filter: 'brightness(1.08) contrast(1.12) saturate(1.06)',
          scale: `${1 + 1.2 * rampa(t, T.zoomIconos, T.zoomIconos + 0.4, 0, 1, EIO)}`, transformOrigin: `${ICONOS[0]}px ${ICONOS[1]}px`}} />
      </FotoReal>
      <Titulo t={t} en={T.e5 + 0.1} l1="Probióticos" l2="vivos" tam1={150} />
      {STICKERS.map((st, i) => {
        const en = T.stickers[i];
        if (t < en - 0.05) return null;
        const s = muelle(t, en, true), llega = rampa(t, en, en + 0.34, 0, 1, EO);
        const W = 264, x1 = 72 + i * (W + 28), y1 = 590; // fila alineada entre el título y la etiqueta (que empieza en y ≈ 845)
        const x0 = ICONOS[0] + (st.x0 * 1080 - ICONOS[0]) * 2.2 - W / 2, y0 = ICONOS[1] - 125; // el ícono de la etiqueta real (con el zoom ×2.2)
        return (
          <div key={i} style={{position: 'absolute', left: x0 + (x1 - x0) * llega, top: y0 + (y1 - y0) * llega, width: W, height: 250, borderRadius: 24, background: PAPEL,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, opacity: cl(s * 3), scale: `${0.4 + s * 0.6}`,
            boxShadow: '0 22px 44px rgba(0,0,0,.4)'}}>
            {st.icono === 'racimo' ? <IconoProbioticosRacimo tam={92} /> : <Img src={staticFile(st.icono)} style={{width: 92, height: 92, objectFit: 'contain'}} />}
            <div style={{fontFamily: FUENTE.txt, fontWeight: 700, fontSize: 34, lineHeight: 1.08, color: TINTA, textAlign: 'center'}}>
              {st.txt.map((l) => <div key={l}>{l}</div>)}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// hojas de stevia que caen por delante (primer plano, con un desenfoque leve)
const HOJAS = [[180, T.e6 + 0.15, 120, -1], [760, T.e6 + 0.5, 150, 1], [430, T.e6 + 0.95, 100, 1], [940, T.e6 + 1.35, 130, -1]];
const HojasStevia: React.FC<{t: number}> = ({t}) => (
  <>
    {HOJAS.map(([x, en, tam, lado], i) => {
      const u = (t - en) / 2.4;
      if (u < 0 || u > 1) return null;
      return (
        <svg key={i} width={tam} height={tam * 1.6} viewBox="-50 -80 100 160" style={{position: 'absolute', left: x + Math.sin(u * 6 + i) * 60 * lado, top: -200 + u * 2300,
          rotate: `${lado * (20 + u * 220)}deg`, filter: `blur(${1.2 + (i % 2)}px) drop-shadow(0 14px 18px rgba(0,0,0,.35))`, overflow: 'visible'}}>
          <defs>
            <linearGradient id={`hoja-${i}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8BD46E" /><stop offset="1" stopColor="#2F7D32" /></linearGradient>
          </defs>
          <path d="M0,-76 C40,-46 44,30 0,76 C-44,30 -40,-46 0,-76Z" fill={`url(#hoja-${i})`} />
          <path d="M0,-66 L0,66" stroke="#DFF5D2" strokeOpacity=".7" strokeWidth="3" fill="none" />
        </svg>
      );
    })}
  </>
);

// bordes de la imagen de la ficha fundidos con su copia desenfocada
const PLUMA_FICHA = 'linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 8%, #000 84%, transparent 100%)';
/*
  Dato de la ficha: palabra grande en Anton rosa + texto chico en Poppins 600 blanco, entra con sticker-pop; después una línea
  punteada fina (blanca al 70 %) se dibuja en 12 frames hasta su zona de la etiqueta y termina en un punto.
*/
const DatoInfografia: React.FC<{t: number; d: (typeof DATOS_FICHA)[number]; punto: [number, number]}> = ({t, d, punto}) => {
  if (t < d.en - 0.05) return null;
  const s = muelle(t, d.en, true), p = rampa(t, d.en + 0.15, d.en + 0.55, 0, 1, EO);
  const alto = 72 + 6 + d.chico.length * 42, arriba = d.y < 700;
  // los de la banda de arriba salen desde abajo del bloque; los de los lados, desde su borde interior
  const desde: [number, number] = arriba ? [d.der ? d.x - 120 : d.x + 120, d.y + alto + 10] : [d.der ? d.x - 250 : d.x + 250, d.y + alto / 2];
  const hasta = [desde[0] + (punto[0] - desde[0]) * p, desde[1] + (punto[1] - desde[1]) * p];
  return (
    <>
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none'}}>
        {p > 0 && <line x1={desde[0]} y1={desde[1]} x2={hasta[0]} y2={hasta[1]} stroke="#FFFFFF" strokeOpacity=".7" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />}
        {p >= 1 && <circle cx={punto[0]} cy={punto[1]} r={7} fill="#FFFFFF" fillOpacity=".9" />}
        {p >= 1 && <circle cx={punto[0]} cy={punto[1]} r={14} fill={COLOR.rosa} fillOpacity=".35" />}
      </svg>
      <div style={{position: 'absolute', left: d.der ? undefined : d.x, right: d.der ? 1080 - d.x : undefined, top: d.y, textAlign: d.der ? 'right' : 'left',
        opacity: cl(s * 3), scale: `${0.6 + s * 0.4}`, transformOrigin: d.der ? '100% 0' : '0 0', textShadow: '0 4px 24px rgba(0,0,0,.45)'}}>
        <div style={{fontFamily: FUENTE.anton, fontSize: 72, lineHeight: 1, color: ROSA, textTransform: 'uppercase'}}>{d.grande}</div>
        <div style={{marginTop: 6, fontFamily: FUENTE.txt, fontWeight: 600, fontSize: 34, lineHeight: '42px', color: '#FFFFFF', whiteSpace: 'nowrap'}}>
          {d.chico.map((l) => <div key={l}>{l}</div>)}
        </div>
      </div>
    </>
  );
};

// ───────────── E6 · "Dulce con stevia" y "sin conservantes añadidos" en tarjetas, y la ficha completa ─────────────
export const ObjecionFicha: React.FC = () => {
  const t = useT();
  const oscuro = 1 - rampa(t, T.ficha - 0.25, T.ficha + 0.1, 0, 1, EIO);
  const k = 1 + rampa(t, T.ficha - 0.3, T.e7, 0, 0.04, SUAVE);
  const sale1 = rampa(t, T.sello - 0.05, T.sello + 0.2, 0, 1, EIO), sale2 = rampa(t, T.ficha - 0.3, T.ficha, 0, 1, EIO);
  return (
    <AbsoluteFill style={{background: PALETAS.mora.base}}>
      {/* ficha completa: la botella de frente al centro sobre una copia suya desenfocada (sin bordes), con push-in lento */}
      <AbsoluteFill style={{scale: `${k}`, transformOrigin: `${FICHA.centro[0]}px ${FICHA.centro[1]}px`}}>
        <FotoIA src={FICHA.src} z={1.2} desenfoque={40} />
        <AbsoluteFill style={{background: 'rgba(34,16,26,.35)'}} />
        <Img src={staticFile(FICHA.src)} style={{position: 'absolute', left: FICHA.left, top: FICHA.top, width: FICHA.ancho, height: FICHA.alto, maxWidth: 'none',
          WebkitMaskImage: PLUMA_FICHA, maskImage: PLUMA_FICHA, WebkitMaskComposite: 'source-in', maskComposite: 'intersect'}} />
        <BarridoLuz t={t} en={T.brillo} x={BOTELLA.x + 20} y={BOTELLA.top + 60} ancho={BOTELLA.ancho - 40} alto={BOTELLA.alto - 80} />
      </AbsoluteFill>
      {/* antes, la imagen de stevia: un push-in para "con stevia" y otro distinto (hacia la etiqueta) para el sello */}
      {oscuro > 0 && (
        <AbsoluteFill style={{opacity: oscuro}}>
          <FotoIA src="img/fb-stevia.png" fondo={PALETAS.mora.base} funde={[6, 0]}
            z={t < T.sello ? 1.12 + rampa(t, T.e6 - 0.3, T.sello, 0, 0.05, SUAVE) : 1.2 + rampa(t, T.sello - 0.1, T.ficha, 0, 0.14, EO)}
            foco={t < T.sello ? [540, 960] : [735, 1190]} dx={t < T.sello ? 90 : 60} dy={t < T.sello ? 200 : 120} />
          <AbsoluteFill style={{background: 'rgba(34,16,26,.4)'}} />
        </AbsoluteFill>
      )}
      <Grano fuerza={0.2} />
      {/* tarjetas: stevia (subrayado en el bloque negro) y luego el sello */}
      {sale1 < 1 && (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - sale1, scale: `${1 - sale1 * 0.1}`}}>
          <TarjetaEtiqueta tarjeta={TARJETAS.stevia} p={rampa(t, T.stevia, T.stevia + 0.45, 0, 1, EO)} entra={muelle(t, T.e6 + 0.1, true)} cy={1000} />
        </div>
      )}
      {t >= T.sello && sale2 < 1 && (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - sale2, scale: `${1 - sale2 * 0.1}`}}>
          <TarjetaEtiqueta tarjeta={TARJETAS.sello} p={rampa(t, T.sello + 0.3, T.sello + 0.8, 0, 1, EO)} entra={muelle(t, T.sello + 0.05, true)} cy={1040} />
        </div>
      )}
      <Sale t={t} en={T.sello - 0.1}>
        <Titulo t={t} en={T.e6 + 0.05} l1="Con" l2="stevia" />
      </Sale>
      {t >= T.sello && (
        <Sale t={t} en={T.ficha - 0.25}>
          <Titulo t={t} en={T.sello + 0.08} l1="Sin conservantes" l2="añadidos" tam1={104} tam2={150} />
        </Sale>
      )}
      {oscuro > 0 && <HojasStevia t={t} />}
      {/* ficha completa: "4 FRUTOS EN 1" centrado arriba y los 4 datos alrededor de la botella, uno por medio golpe */}
      {t >= T.ficha - 0.05 && (
        <div style={{position: 'absolute', left: 72, right: 160, top: 236, display: 'flex', justifyContent: 'center', fontFamily: FUENTE.anton, fontSize: 116, lineHeight: 1, color: COLOR.hueso,
          textShadow: '0 6px 30px rgba(0,0,0,.35)', opacity: cl(muelle(t, T.ficha, true) * 3), scale: `${0.7 + muelle(t, T.ficha, true) * 0.3}`}}>
          <span><span style={{color: ROSA}}>4</span> FRUTOS EN 1</span>
        </div>
      )}
      {DATOS_FICHA.map((d) => (
        <DatoInfografia key={d.grande} t={t} d={d} punto={[FICHA.centro[0] + (FICHA.left + d.punto[0] * FICHA.ancho - FICHA.centro[0]) * k, FICHA.centro[1] + (FICHA.top + d.punto[1] * FICHA.alto - FICHA.centro[1]) * k]} />
      ))}
      <Destello t={t} en={T.ficha + 0.05} color={COLOR.rosa} fuerza={0.18} />
    </AbsoluteFill>
  );
};

// ───────────── E7 · Servido (clip real, 4 s) y foto real con el shot ─────────────
// alternativa a decidir en el checkpoint: el vertido IA (public/img/vertido-frutos.webp) en lugar del clip real
export const ServidoIACtx = React.createContext(false);
const VertidoIA: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill style={{background: PALETAS.mora.base}}>
    <Fondo tono="mora" t={t} luz={[50, 40]} />
    <Halo x={420} y={1250} d={1400} color={COLOR.rosa} fuerza={0.25} />
    <Img src={staticFile('img/vertido-frutos.webp')} style={{position: 'absolute', left: -40, top: 560, width: 1160, height: 1740, scale: `${1 + rampa(t, T.e7 - 0.3, T.foto + 0.3, 0, 0.07, SUAVE)}`, transformOrigin: '40% 60%'}} />
    <Gotas t={t} color={COLOR.rosa} semilla="vertido" n={6} />
  </AbsoluteFill>
);
export const Servido: React.FC = () => {
  const t = useT();
  if (React.useContext(ServidoIACtx))
    return (
      <AbsoluteFill>
        <VertidoIA t={t} />
        <Titulo t={t} en={T.textoMano} l1="Hecho a mano" tam1={140} resalta="mano" />
      </AbsoluteFill>
    );
  return (
    <AbsoluteFill>
      <FotoReal t={t} a={T.e7 - 0.3} b={T.foto + 0.3} origen="45% 55%" vineta={0.2}>
        {/* el proxy dura 4.35 s: lo mismo que la escena con su transición a la foto */}
        <OffthreadVideo src={staticFile('clips/frutos-bosque-servido.mp4')} muted style={{width: 1080, height: 1920}} />
      </FotoReal>
      <Titulo t={t} en={T.textoMano} l1="Hecho a mano" tam1={140} resalta="mano" />
      <Cinta txt="Por lotes" t={t} en={T.lotes} y={404} tam={40} fondo={PAPEL} color={TINTA} pulso={T.lotes + 0.1} colorPulso={COLOR.rosa} />
    </AbsoluteFill>
  );
};
export const FotoShot: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      {/* solo en "Separa el tuyo" (1 s): sin texto propio, que no alcanzaría a leerse; lo dice el subtítulo */}
      <FotoReal src="img/frutos-bosque/foto-shot.jpg" t={t} a={T.foto - 0.3} b={T.e8 + 0.3} origen="60% 50%" />
    </AbsoluteFill>
  );
};

// gotas de kéfir que caen lentas y desenfocadas, en loop: el cierre nunca queda quieto
const GOTAS_LOOP = [[90, 0, 26], [960, 1.3, 20], [300, 2.6, 16], [840, 3.4, 30], [520, 4.4, 14], [40, 5.2, 22], [1010, 6.1, 18], [660, 0.8, 24], [200, 3.9, 12]];
const GotasCayendo: React.FC<{t: number}> = ({t}) => (
  <>
    {GOTAS_LOOP.map(([x, fase, tam], i) => {
      const ciclo = 5.5 + (i % 3), u = ((t + fase) % ciclo) / ciclo;
      return (
        <div key={i} style={{position: 'absolute', left: x + Math.sin(t * 0.7 + i) * 14, top: -60 + u * 2040, width: tam, height: tam * 1.25, borderRadius: '50% 50% 50% 50% / 58% 58% 42% 42%',
          background: `radial-gradient(circle at 35% 30%, #FFFFFF 0%, ${COLOR.rosa} 60%)`, opacity: 0.55, filter: `blur(${1 + (i % 3)}px)`}} />
      );
    })}
  </>
);

// ───────────── E8 · Cierre del frutado: logo a la izquierda, "¿Dudas o pedidos?", WhatsApp y el número gigante tecleándose ─────────────
const LOGO = 372; // el mismo ancho que el cierre del frutado (escenas/comunes.tsx)
const ACENTO = '#FF8FBF';
const NUMERO = ['941', '462', '492'];
export const Cierre: React.FC = () => {
  const t = useT();
  const logo = muelle(t, T.e8 - 0.12, true);
  const brilla = pulso(t, T.marca, 0.06, 0.7);
  const tam = 84, lineas = ['¿Dudas o', 'pedidos?'];
  const yCta = 410 - (lineas.length * tam + (lineas.length - 1) * 10) / 2;
  // cada grupo se teclea dígito a dígito mientras la voz lo dice y pulsa al completarse
  const grupos = NUMERO.map((g, i) => {
    const [a, b] = T.grupos[i];
    return t < a ? '' : g.slice(0, 1 + Math.floor(rampa(t, a, b - 0.15, 0, 2.999, (x) => x)));
  });
  const escribiendo = t >= T.grupos[0][0] && t < T.grupos[2][1] + 0.3;
  return (
    <AbsoluteFill>
      {/* la imagen de cierre a pantalla completa (cover): la mitad superior vacía lleva el logo, la llamada y el número */}
      <FotoIA src="img/fb-cierre.png" z={1.06 + rampa(t, T.e8 - 0.3, DURACION, 0, 0.07, SUAVE)} foco={[620, 200]} />
      <GotasCayendo t={t} />
      {/* el logo brilla con "TRIALFERI": destello + impacto, y se queda hasta el último fotograma */}
      <div style={{position: 'absolute', left: SEGURA.x0 - 12 + LOGO / 2 - 300, top: 232 + (LOGO * 1138) / 1224 / 2 - 300, width: 600, height: 600, borderRadius: '50%',
        background: `radial-gradient(closest-side, rgba(255,247,242,${0.85 * brilla}), rgba(255,143,191,${0.45 * brilla}) 45%, rgba(255,143,191,0))`}} />
      <Img src={staticFile('img/trialferi-logo.png')} style={{position: 'absolute', left: SEGURA.x0 - 12, top: 232, width: LOGO, height: (LOGO * 1138) / 1224, opacity: cl(logo * 3),
        scale: `${(0.6 + logo * 0.4) * (1 + brilla * 0.05)}`, rotate: `${(1 - logo) * -16}deg`, filter: 'drop-shadow(0 16px 30px rgba(0,0,0,.5))'}} />
      {lineas.map((l, i) => (
        <Linea key={l} txt={l} t={t} en={T.dudas + i * 0.1} x={SEGURA.x0 + LOGO + 10} y={yCta + i * (tam + 10)} tam={tam} resalta="pedidos" colorResalta={ACENTO} />
      ))}
      <TrazoLuz t={t} en={T.marca} y={596} ancho={806} color={ACENTO} />
      <Dato t={t} en={T.escribenos} y={636} tam={40}>
        <span style={{display: 'flex', alignItems: 'center', gap: 16}}><IconoWhatsApp tam={48} />Escríbenos por WhatsApp</span>
      </Dato>
      <div style={{position: 'absolute', left: SEGURA.x0, top: 700, display: 'flex', gap: 32, fontFamily: FUENTE.anton, fontSize: 156, lineHeight: 1}}>
        {grupos.map((g, i) => {
          const dicho = pulso(t, T.grupos[i][1] - 0.1, 0.12, 0.6);
          return g ? <span key={i} style={{color: ACENTO, scale: `${1 + dicho * 0.06}`, transformOrigin: '50% 70%'}}>{g}</span> : null;
        })}
        {escribiendo && Math.floor(t * 3.2) % 2 === 0 && <span style={{color: ACENTO, marginLeft: -24}}>|</span>}
      </div>
      <Destello t={t} en={T.marca} color={ACENTO} fuerza={0.22} />
    </AbsoluteFill>
  );
};
