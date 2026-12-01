import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, staticFile} from 'remotion';
import {cl, EIO, EO, muelle, pulso, rampa, SUAVE, useT} from '../anim';
import {Fondo, Gotas, Grano} from '../componentes/Fondo';
import {IconoWhatsApp} from '../componentes/Iconos';
import {Parallax3D} from '../componentes/Parallax3D';
import {BarridoLuz, Flash, IconoProbioticosRacimo, sacudon, TarjetaEtiqueta, Vineta} from '../componentes/PiezasProducto';
import {Sello} from '../componentes/Sello';
import {Cinta, Dato, Linea, Sale} from '../componentes/Texto';
import type {ProductoVideo, Tarjeta, Titulo as DatosTitulo} from '../datos/productos/tipos';
import {FUENTE, PALETAS, PAPEL, SEGURA, TINTA} from '../tema';
import {Destello, FotoIA, Halo, TrazoLuz} from './comunes';

/*
  Escenas de la plantilla VideoProducto (estructura fija de 8 escenas). Todo lo variable sale del producto en pantalla
  (ProductoCtx, datos en src/datos/productos/<producto>.ts); aquí solo quedan la composición y las animaciones.
*/
export const ProductoCtx = React.createContext<ProductoVideo | null>(null);
const useProducto = () => React.useContext(ProductoCtx)!;
// alternativa a decidir en un checkpoint: un vertido IA en lugar del clip real (E7)
export const ServidoIACtx = React.createContext(false);

// título Anton arriba a la izquierda, como el frutado: línea blanca + línea rosa, con sacudón al entrar
const Titulo: React.FC<{t: number; en: number; l1: string; l2?: string; tam1?: number; tam2?: number; resalta?: string; x?: number; y?: number; rosa1?: boolean}> = ({t, en, l1, l2, tam1 = 200, tam2 = tam1, resalta, x = 72, y = 240, rosa1}) => {
  const ROSA = useProducto().color.titulo;
  const [sx, sy] = sacudon(t, [en]);
  const golpe = pulso(t, en, 0.06, 0.4);
  return (
    <div style={{position: 'absolute', inset: 0, translate: `${sx}px ${sy}px`, scale: `${1 + golpe * 0.03}`, transformOrigin: '72px 300px'}}>
      <Linea txt={l1} t={t} en={en} x={x} y={y} tam={tam1} sombra color={rosa1 ? ROSA : undefined} resalta={resalta} colorResalta={ROSA} />
      {l2 && <Linea txt={l2} t={t} en={en + 0.1} x={x} y={y + tam1 + 6} tam={tam2} sombra color={rosa1 ? undefined : ROSA} />}
    </div>
  );
};
// título con los datos de un producto (l1, l2, tamaños, palabra resaltada)
const TituloDe: React.FC<{t: number; en: number; d: DatosTitulo; x?: number; y?: number}> = ({t, en, d, x, y}) => <Titulo t={t} en={en} x={x} y={y} {...d} />;

// tarjeta del PDF del producto en pantalla
const Tarjetita: React.FC<{tarjeta: Tarjeta; p: number; cy?: number; entra?: number}> = (props) => {
  const P = useProducto();
  return <TarjetaEtiqueta etiqueta={P.etiqueta} rosa={P.color.rosa} {...props} />;
};

/*
  Foto o clip real completo con el grade horneado: push-in lento, degradado vino arriba (título, hasta `arriba` % del alto) y
  abajo (subtítulo), viñeta vino y, si hace falta, bandas laterales vino (`lados`) para que la pared casi desaparezca.
*/
const FotoReal: React.FC<{src?: string; t: number; a: number; b: number; origen?: string; arriba?: number; vineta?: number; lados?: number; filtro?: string; children?: React.ReactNode}> = ({
  src, t, a, b, origen = '50% 45%', arriba = 45, vineta = 0.3, lados = 0, filtro, children,
}) => {
  const {color: COLOR} = useProducto();
  return (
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
};

// ───────────── E1 · Gancho: cuenta regresiva, el número detrás de cada imagen, y la de todas juntas ─────────────
export const Gancho: React.FC = () => {
  const t = useT();
  const {T, color: COLOR, gancho} = useProducto();
  const golpes = [...T.cuenta, T.juntas];
  const [sx, sy] = sacudon(t, golpes);
  if (t >= T.juntas) {
    const s = muelle(t, T.juntas, true);
    return (
      <AbsoluteFill style={{background: COLOR.vino}}>
        <AbsoluteFill style={{translate: `${sx}px ${sy}px`, scale: `${1.1 - s * 0.1 + rampa(t, T.juntas + 0.4, T.e2 + 0.3, 0, 0.035, SUAVE)}`}}>
          <Img src={staticFile(gancho.juntas)} style={{width: 1080, height: 1920, objectFit: 'cover'}} />
        </AbsoluteFill>
        <Gotas t={t} color={COLOR.rosa} semilla="juntas" n={8} />
        <TituloDe t={t} en={T.juntas - 0.05} d={gancho.titulo} />
        <Destello t={t} en={T.juntas} color={COLOR.rosa} fuerza={0.35} />
        <Flash t={t} en={[T.juntas]} />
      </AbsoluteFill>
    );
  }
  const i = Math.max(0, T.cuenta.filter((c) => t >= c).length - 1);
  const fruta = gancho.cuenta[i], en = T.cuenta[i];
  const u = rampa(t, en, en + 0.5, 0, 1, (x) => x);
  const s = muelle(t, en, true); // rebota por encima de 1: escala con overshoot
  const tam = 760 / Math.max(fruta.ancho, fruta.alto);
  return (
    <AbsoluteFill style={{background: `radial-gradient(1000px 1300px at 50% 50%, ${fruta.fondo}, ${COLOR.vino} 125%)`}}>
      <AbsoluteFill style={{translate: `${sx}px ${sy}px`, scale: `${1 + u * 0.06}`}}>
        <Halo x={540} y={980} d={1600} color={fruta.luz} fuerza={0.6} />
        {/* el número va detrás de la imagen */}
        <div style={{position: 'absolute', left: 0, right: 0, top: -40, height: 1500, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FUENTE.anton, fontSize: 1100, lineHeight: 1,
          color: COLOR.hueso, scale: `${0.7 + s * 0.3}`, textShadow: '0 30px 90px rgba(0,0,0,.35)'}}>
          {gancho.cuenta.length - i}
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
const ZOOM_E2 = 1.8;
export const Curiosidad: React.FC = () => {
  const t = useT();
  const {T, color: COLOR, etiqueta: ETIQUETA, curiosidad: C} = useProducto();
  // centro de la zona de la etiqueta en el cuadro y la escala del PDF que la deja calzada con la botella en el zoom máximo
  const ETQ: [number, number] = [540 - FB_ANCHO / 2 + C.zona[0] * FB_ANCHO, FB_TOP + C.zona[1] * FB_ALTO];
  const K_PDF = (C.anchoZona * FB_ANCHO * ZOOM_E2) / (C.anchoPdf * ETIQUETA.ancho);
  const ZONA_PDF = C.zonaPdf, R = C.resalte;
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
  const px = 540 - (C.centroPdf[0] - ZONA_PDF[0]) * ETIQUETA.ancho * K_PDF, py = 960 - (C.centroPdf[1] - ZONA_PDF[1]) * ETIQUETA.alto * K_PDF;
  // brillo y subrayado rosa sobre la zona resaltada: aparecen con un fundido de 8 frames
  const subraya = rampa(t, T.subrayaE2[0], T.subrayaE2[1], 0, 1, EO), brillo = rampa(t, T.subrayaE2[0], T.subrayaE2[0] + 0.27, 0, 1, (k) => k);
  const pluma = 'linear-gradient(to right, transparent 0%, #000 7%, #000 93%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 10%, #000 90%, transparent 100%)';
  const tam1 = C.titulo.tam1 ?? 200, tam2 = C.titulo.tam2 ?? tam1;
  return (
    <AbsoluteFill style={{background: PALETAS[COLOR.tono].base}}>
      <AbsoluteFill style={{filter: borron > 0.3 ? `blur(${borron}px)` : undefined}}>
        <Parallax3D t={t} motas={PALETAS[COLOR.tono].acento} nMotas={18} camara={{x: camX, y: camY, acercar: DIST3D * (1 - 1 / f)}}
          planos={[
            {src: C.fondo, ancho: FB_ANCHO * K_FONDO * 1.05, alto: FB_ALTO * K_FONDO * 1.05, x: 540, base: 960 + (FB_BASE - FB_ALTO / 2 - 960) * K_FONDO + (FB_ALTO * K_FONDO * 1.05) / 2, z: Z_FONDO, sombra: false, funde: 0.1},
            {src: C.capa, ancho: FB_ANCHO, alto: FB_ALTO, x: 540, base: FB_BASE, z: 0, sombra: false},
          ]} />
      </AbsoluteFill>
      {/* en el zoom máximo, corte invisible al PDF de la misma zona (nítido): brillo y subrayado rosa sobre la zona resaltada */}
      {pdf > 0 && (
        <AbsoluteFill style={{opacity: pdf}}>
          <AbsoluteFill style={{background: 'rgba(34,16,26,.35)'}} />
          <div style={{position: 'absolute', left: px, top: py, width: pw, height: ph, overflow: 'hidden', WebkitMaskImage: pluma, maskImage: pluma, WebkitMaskComposite: 'source-in', maskComposite: 'intersect'}}>
            <Img src={staticFile(ETIQUETA.src)} style={{position: 'absolute', left: -ZONA_PDF[0] * ETIQUETA.ancho * K_PDF, top: -ZONA_PDF[1] * ETIQUETA.alto * K_PDF, width: ETIQUETA.ancho * K_PDF, height: ETIQUETA.alto * K_PDF, maxWidth: 'none'}} />
            <div style={{position: 'absolute', left: (R.u0 - ZONA_PDF[0]) * ETIQUETA.ancho * K_PDF - 10, top: (R.v0 - ZONA_PDF[1]) * ETIQUETA.alto * K_PDF - 10,
              width: R.ancho * ETIQUETA.ancho * K_PDF + 20, height: R.alto * ETIQUETA.alto * K_PDF + 20, borderRadius: 18, boxShadow: `0 0 50px rgba(242,167,195,${0.8 * brillo})`}} />
            <div style={{position: 'absolute', left: (R.u0 - ZONA_PDF[0]) * ETIQUETA.ancho * K_PDF, top: (R.vSubrayado - ZONA_PDF[1]) * ETIQUETA.alto * K_PDF,
              width: R.subrayado * ETIQUETA.ancho * K_PDF * subraya, height: 8, borderRadius: 6, background: COLOR.rosa, boxShadow: `0 0 16px ${COLOR.rosa}`, opacity: brillo}} />
          </div>
        </AbsoluteFill>
      )}
      <Grano fuerza={0.2} />
      <Sale t={t} en={T.nadie - 0.2}>
        <Sello t={t} en={T.pedido} x={800} y={380} d={270} centro={C.sello} />
      </Sale>
      <TituloDe t={t} en={T.nadie} d={C.titulo} />
      <Cinta txt={C.cinta} t={t} en={T.lee} y={240 + tam1 + 6 + tam2 + 26} tam={34} fondo={PAPEL} color={TINTA} />
    </AbsoluteFill>
  );
};

// ───────────── E3 · Primero: la frase del PDF en una tarjeta sobre una imagen oscurecida ─────────────
export const Primero: React.FC = () => {
  const t = useT();
  const {T, color: COLOR, primero} = useProducto();
  return (
    <AbsoluteFill style={{background: PALETAS[COLOR.tono].base}}>
      {/* la imagen corrida a la derecha (para que lo que cae no quede bajo el título), oscurecida al 35 % */}
      <FotoIA src={primero.fondo} z={1.25 + rampa(t, T.e3 - 0.3, T.e4 + 0.3, 0, 0.07, SUAVE)} dx={110} dy={rampa(t, T.e3 - 0.3, T.e4 + 0.3, -40, 40, (k) => k)} />
      <AbsoluteFill style={{background: 'rgba(34,16,26,.35)'}} />
      <GotasCayendo t={t} />
      <Grano fuerza={0.2} />
      <TituloDe t={t} en={T.e3 + 0.05} d={primero.titulo} />
      <Tarjetita tarjeta={primero.tarjeta} p={rampa(t, T.subraya[0], T.subraya[1], 0, 1, (k) => k)} entra={muelle(t, T.tarjeta1, true)} cy={1090} />
    </AbsoluteFill>
  );
};

// ───────────── E4 · Segundo: imagen base con el título y, en cada palabra (T.frutas), corte a su imagen ─────────────
// cada imagen entra con un fundido de 6 frames, escala 1.08 → 1.0 y un velo de su color que se desvanece
const Entra: React.FC<{t: number; en: number; velo: string; children: React.ReactNode}> = ({t, en, velo, children}) => {
  const f = rampa(t, en, en + 0.2, 0, 1, (k) => k), e = rampa(t, en, en + 0.6, 0, 1, EO), v = 1 - rampa(t, en, en + 0.45, 0, 1, (k) => k);
  return (
    <AbsoluteFill style={{opacity: f}}>
      <AbsoluteFill style={{scale: `${1.08 - e * 0.08}`}}>{children}</AbsoluteFill>
      <AbsoluteFill style={{background: velo, opacity: v * 0.55}} />
    </AbsoluteFill>
  );
};
type Corte = ProductoVideo['segundo']['cortes'][number];
const FotoCorte: React.FC<{t: number; f: Corte; en: number; hasta: number}> = ({t, f, en, hasta}) => {
  const {color: COLOR} = useProducto();
  return (
    <AbsoluteFill style={{background: f.fondo, scale: `${1 + rampa(t, en, hasta, 0, 0.05, (k) => k)}`}}>
      <Img src={staticFile(f.src)} style={{width: 1080, height: 1920, objectFit: 'cover'}} />
      <div style={{position: 'absolute', left: 540 - 800, top: 960 - 800, width: 1600, height: 1600, borderRadius: '50%', mixBlendMode: 'screen', opacity: 0.45,
        background: `radial-gradient(closest-side, ${f.luz}, rgba(0,0,0,0))`}} />
      <Gotas t={t} color={COLOR.rosa} semilla={`ia-${f.id}`} n={7} />
    </AbsoluteFill>
  );
};
export const Segundo: React.FC = () => {
  const t = useT();
  const {T, color: COLOR, segundo} = useProducto();
  const IA = segundo.cortes;
  // la última imagen se queda hasta el corte a E5: volver a la base dejaría el título menos de 1.5 s en pantalla
  const FIN = T.e5 + 1;
  const cortes = T.frutas.map((f) => f - 0.04); // la imagen empieza a entrar un pelo antes de la palabra
  const k = cortes.reduce((n, c, i) => (t >= c ? i : n), -1);
  const z = 1.02 + rampa(t, T.e4 - 0.3, T.e5 + 0.3, 0, 0.06, SUAVE);
  const base = PALETAS[COLOR.tono].base;
  const juntas = (
    <AbsoluteFill style={{background: base}}>
      {/* bajada 200 px y fundida arriba con el fondo: lo que muestra queda bajo el título */}
      <FotoIA src={segundo.base} z={z} foco={[540, 1920]} dy={200} fondo={base} funde={[14, 0]} />
      <Grano fuerza={0.2} />
    </AbsoluteFill>
  );
  const capas: React.ReactNode[] = [];
  // abajo, la imagen anterior entera; encima, la que entra con su fundido
  if (k < 1 && t < FIN + 0.2) capas.push(<React.Fragment key="base">{juntas}</React.Fragment>);
  if (k >= 1 && t < FIN + 0.2) capas.push(<FotoCorte key={`a${k - 1}`} t={t} f={IA[k - 1]} en={cortes[k - 1]} hasta={cortes[k]} />);
  if (k >= 0 && t < FIN + 0.2) capas.push(<Entra key={`e${k}`} t={t} en={cortes[k]} velo={IA[k].luz}><FotoCorte t={t} f={IA[k]} en={cortes[k]} hasta={cortes[k + 1] ?? FIN} /></Entra>);
  if (t >= FIN) capas.push(<Entra key="fin" t={t} en={FIN} velo={IA[IA.length - 1].luz}>{juntas}</Entra>);
  return (
    <AbsoluteFill style={{background: base}}>
      {capas}
      {t < cortes[0] ? <TituloDe t={t} en={T.e4 + 0.1} d={segundo.titulo} /> : t >= FIN ? <TituloDe t={t} en={FIN + 0.1} d={segundo.titulo} /> : null}
    </AbsoluteFill>
  );
};

// ───────────── E5 · Tercero: foto real, zoom ×2.2 a los íconos de la etiqueta y las tarjetas de íconos en fila ─────────────
export const Tercero: React.FC = () => {
  const t = useT();
  const {T, tercero} = useProducto();
  const ICONOS = tercero.iconos;
  return (
    <AbsoluteFill>
      <FotoReal t={t} a={T.e5 - 0.3} b={T.e6 + 0.3} origen="50% 66%" arriba={60} lados={0.5}>
        {/* zoom ×2.2 a los íconos de la etiqueta real; luz y contraste un poco más altos */}
        <Img src={staticFile(tercero.foto)} style={{width: 1080, height: 1920, filter: 'brightness(1.08) contrast(1.12) saturate(1.06)',
          scale: `${1 + 1.2 * rampa(t, T.zoomIconos, T.zoomIconos + 0.4, 0, 1, EIO)}`, transformOrigin: `${ICONOS[0]}px ${ICONOS[1]}px`}} />
      </FotoReal>
      <TituloDe t={t} en={T.e5 + 0.1} d={tercero.titulo} />
      {tercero.tarjetas.map((st, i) => {
        const en = T.stickers[i];
        if (t < en - 0.05) return null;
        const s = muelle(t, en, true), llega = rampa(t, en, en + 0.34, 0, 1, EO);
        const W = 264, x1 = 72 + i * (W + 28), y1 = 590; // fila alineada entre el título y la etiqueta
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

// hojas que caen por delante en la objeción (primer plano, con un desenfoque leve)
const HojasStevia: React.FC<{t: number}> = ({t}) => {
  const {T} = useProducto();
  const HOJAS = [[180, T.e6 + 0.15, 120, -1], [760, T.e6 + 0.5, 150, 1], [430, T.e6 + 0.95, 100, 1], [940, T.e6 + 1.35, 130, -1]];
  return (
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
};

/*
  Dato de la ficha: palabra grande en Anton rosa + texto chico en Poppins 600 blanco, entra con sticker-pop; después una línea
  punteada fina (blanca al 70 %) se dibuja en 12 frames hasta su zona de la etiqueta y termina en un punto.
*/
const DatoInfografia: React.FC<{t: number; d: ProductoVideo['ficha']['datos'][number]; punto: [number, number]}> = ({t, d, punto}) => {
  const {color: COLOR} = useProducto();
  if (t < d.en - 0.05) return null;
  const s = muelle(t, d.en, true), p = rampa(t, d.en + 0.15, d.en + 0.55, 0, 1, EO);
  // la línea sale del borde interior del bloque (hacia la botella), a media altura
  const alto = 64 + 6 + d.chico.length * 42;
  const desde: [number, number] = [d.der ? d.x - d.ancho - 8 : d.x + d.ancho + 8, d.y + alto / 2];
  const hasta = [desde[0] + (punto[0] - desde[0]) * p, desde[1] + (punto[1] - desde[1]) * p];
  return (
    <>
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none'}}>
        {p > 0 && <line x1={desde[0]} y1={desde[1]} x2={hasta[0]} y2={hasta[1]} stroke="#FFFFFF" strokeOpacity=".7" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />}
        {p >= 1 && <circle cx={punto[0]} cy={punto[1]} r={7} fill="#FFFFFF" fillOpacity=".9" />}
        {p >= 1 && <circle cx={punto[0]} cy={punto[1]} r={14} fill={COLOR.rosa} fillOpacity=".35" />}
      </svg>
      <div style={{position: 'absolute', left: d.der ? undefined : d.x, right: d.der ? 1080 - d.x : undefined, top: d.y, width: d.ancho, textAlign: d.der ? 'right' : 'left',
        opacity: cl(s * 3), scale: `${0.6 + s * 0.4}`, transformOrigin: d.der ? '100% 0' : '0 0', textShadow: '0 4px 24px rgba(0,0,0,.45)'}}>
        <div style={{fontFamily: FUENTE.anton, fontSize: 64, lineHeight: 1, color: COLOR.titulo, textTransform: 'uppercase'}}>{d.grande}</div>
        <div style={{marginTop: 6, fontFamily: FUENTE.txt, fontWeight: 600, fontSize: 34, lineHeight: '42px', color: '#FFFFFF', whiteSpace: 'nowrap'}}>
          {d.chico.map((l) => <div key={l}>{l}</div>)}
        </div>
      </div>
    </>
  );
};

// ───────────── E6 · Objeción en dos tarjetas del PDF y la ficha completa ─────────────
export const ObjecionFicha: React.FC = () => {
  const t = useT();
  const {T, color: COLOR, objecion, ficha: FICHA} = useProducto();
  const BOTELLA = FICHA.botella;
  const oscuro = 1 - rampa(t, T.ficha - 0.25, T.ficha + 0.1, 0, 1, EIO);
  const k = 1 + rampa(t, T.ficha - 0.3, T.e7, 0, FICHA.push, SUAVE);
  const sale1 = rampa(t, T.sello - 0.05, T.sello + 0.2, 0, 1, EIO), sale2 = rampa(t, T.ficha - 0.3, T.ficha, 0, 1, EIO);
  const base = PALETAS[COLOR.tono].base;
  return (
    <AbsoluteFill style={{background: base}}>
      {/* ficha completa: la botella de frente a pantalla completa (cover), con push-in lento desde 1.0 */}
      <AbsoluteFill style={{scale: `${k}`, transformOrigin: `${FICHA.centro[0]}px ${FICHA.centro[1]}px`}}>
        <Img src={staticFile(FICHA.src)} style={{width: 1080, height: 1920, objectFit: 'cover'}} />
        <BarridoLuz t={t} en={T.brillo} x={BOTELLA.x + 20} y={BOTELLA.top + 60} ancho={BOTELLA.ancho - 40} alto={BOTELLA.alto - 80} />
      </AbsoluteFill>
      {/* antes, la imagen de la objeción: un push-in para el paso 1 y otro distinto (hacia la etiqueta) para el paso 2 */}
      {oscuro > 0 && (
        <AbsoluteFill style={{opacity: oscuro}}>
          <FotoIA src={objecion.fondo} fondo={base} funde={[6, 0]}
            z={t < T.sello ? 1.12 + rampa(t, T.e6 - 0.3, T.sello, 0, 0.05, SUAVE) : 1.2 + rampa(t, T.sello - 0.1, T.ficha, 0, 0.14, EO)}
            foco={t < T.sello ? [540, 960] : [735, 1190]} dx={t < T.sello ? 90 : 60} dy={t < T.sello ? 200 : 120} />
          <AbsoluteFill style={{background: 'rgba(34,16,26,.4)'}} />
        </AbsoluteFill>
      )}
      <Grano fuerza={0.2} />
      {/* tarjetas: paso 1 y luego paso 2 */}
      {sale1 < 1 && (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - sale1, scale: `${1 - sale1 * 0.1}`}}>
          <Tarjetita tarjeta={objecion.paso1.tarjeta} p={rampa(t, T.stevia, T.stevia + 0.45, 0, 1, EO)} entra={muelle(t, T.e6 + 0.1, true)} cy={1000} />
        </div>
      )}
      {t >= T.sello && sale2 < 1 && (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - sale2, scale: `${1 - sale2 * 0.1}`}}>
          <Tarjetita tarjeta={objecion.paso2.tarjeta} p={rampa(t, T.sello + 0.3, T.sello + 0.8, 0, 1, EO)} entra={muelle(t, T.sello + 0.05, true)} cy={1040} />
        </div>
      )}
      <Sale t={t} en={T.sello - 0.1}>
        <TituloDe t={t} en={T.e6 + 0.05} d={objecion.paso1.titulo} />
      </Sale>
      {t >= T.sello && (
        <Sale t={t} en={T.ficha - 0.25}>
          <TituloDe t={t} en={T.sello + 0.08} d={objecion.paso2.titulo} />
        </Sale>
      )}
      {oscuro > 0 && <HojasStevia t={t} />}
      {/* ficha completa: el título centrado arriba y los datos alrededor de la botella, uno por medio golpe */}
      {t >= T.ficha - 0.05 && (
        <div style={{position: 'absolute', left: 72, right: 160, top: 236, display: 'flex', justifyContent: 'center', fontFamily: FUENTE.anton, fontSize: 116, lineHeight: 1, color: COLOR.hueso,
          textShadow: '0 6px 30px rgba(0,0,0,.35)', opacity: cl(muelle(t, T.ficha, true) * 3), scale: `${0.7 + muelle(t, T.ficha, true) * 0.3}`}}>
          <span><span style={{color: COLOR.titulo}}>{FICHA.titulo.numero}</span> {FICHA.titulo.resto}</span>
        </div>
      )}
      {FICHA.datos.map((d) => (
        <DatoInfografia key={d.grande} t={t} d={d} punto={[FICHA.centro[0] + (FICHA.left + d.punto[0] * FICHA.ancho - FICHA.centro[0]) * k, FICHA.centro[1] + (FICHA.top + d.punto[1] * FICHA.alto - FICHA.centro[1]) * k]} />
      ))}
      <Destello t={t} en={T.ficha + 0.05} color={COLOR.rosa} fuerza={0.18} />
    </AbsoluteFill>
  );
};

// ───────────── E7 · Prueba real: clip y foto ─────────────
const VertidoIA: React.FC<{t: number}> = ({t}) => {
  const {T, color: COLOR} = useProducto();
  return (
    <AbsoluteFill style={{background: PALETAS[COLOR.tono].base}}>
      <Fondo tono={COLOR.tono} t={t} luz={[50, 40]} />
      <Halo x={420} y={1250} d={1400} color={COLOR.rosa} fuerza={0.25} />
      <Img src={staticFile('img/vertido-frutos.webp')} style={{position: 'absolute', left: -40, top: 560, width: 1160, height: 1740, scale: `${1 + rampa(t, T.e7 - 0.3, T.foto + 0.3, 0, 0.07, SUAVE)}`, transformOrigin: '40% 60%'}} />
      <Gotas t={t} color={COLOR.rosa} semilla="vertido" n={6} />
    </AbsoluteFill>
  );
};
export const Servido: React.FC = () => {
  const t = useT();
  const {T, color: COLOR, servido} = useProducto();
  const ia = React.useContext(ServidoIACtx);
  if (ia)
    return (
      <AbsoluteFill>
        <VertidoIA t={t} />
        <TituloDe t={t} en={T.textoMano} d={servido.titulo} />
      </AbsoluteFill>
    );
  return (
    <AbsoluteFill>
      <FotoReal t={t} a={T.e7 - 0.3} b={T.foto + 0.3} origen="45% 55%" vineta={0.2}>
        {/* el proxy cubre la escena y su transición a la foto */}
        <OffthreadVideo src={staticFile(servido.clip)} muted style={{width: 1080, height: 1920}} />
      </FotoReal>
      <TituloDe t={t} en={T.textoMano} d={servido.titulo} />
      <Cinta txt={servido.cinta} t={t} en={T.lotes} y={404} tam={40} fondo={PAPEL} color={TINTA} pulso={T.lotes + 0.1} colorPulso={COLOR.rosa} />
    </AbsoluteFill>
  );
};
export const FotoShot: React.FC = () => {
  const t = useT();
  const {T, servido} = useProducto();
  return (
    <AbsoluteFill>
      {/* sin texto propio: dura muy poco para leerse; lo dice el subtítulo */}
      <FotoReal src={servido.foto} t={t} a={T.foto - 0.3} b={T.e8 + 0.3} origen="60% 50%" />
    </AbsoluteFill>
  );
};

// gotas de kéfir que caen lentas y desenfocadas, en loop
const GOTAS_LOOP = [[90, 0, 26], [960, 1.3, 20], [300, 2.6, 16], [840, 3.4, 30], [520, 4.4, 14], [40, 5.2, 22], [1010, 6.1, 18], [660, 0.8, 24], [200, 3.9, 12]];
const GotasCayendo: React.FC<{t: number}> = ({t}) => {
  const {color: COLOR} = useProducto();
  return (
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
};

// ───────────── E8 · Cierre del frutado: logo a la izquierda, la llamada, WhatsApp y el número gigante tecleándose ─────────────
const LOGO = 372; // el mismo ancho que el cierre del frutado (escenas/comunes.tsx)
export const Cierre: React.FC = () => {
  const t = useT();
  const {T, color: COLOR, cierre, duracion} = useProducto();
  const ACENTO = COLOR.acentoCierre;
  const logo = muelle(t, T.e8 - 0.12, true);
  const brilla = pulso(t, T.marca, 0.06, 0.7);
  const tam = 84, lineas = cierre.lineas;
  const yCta = 410 - (lineas.length * tam + (lineas.length - 1) * 10) / 2;
  // cada grupo se teclea dígito a dígito mientras la voz lo dice y pulsa al completarse
  const grupos = cierre.numero.map((g, i) => {
    const [a, b] = T.grupos[i];
    return t < a ? '' : g.slice(0, 1 + Math.floor(rampa(t, a, b - 0.15, 0, g.length - 0.001, (x) => x)));
  });
  const ultimo = T.grupos[T.grupos.length - 1];
  const escribiendo = t >= T.grupos[0][0] && t < ultimo[1] + 0.3;
  return (
    <AbsoluteFill>
      {/* la imagen de cierre a pantalla completa (cover): la mitad superior vacía lleva el logo, la llamada y el número */}
      <FotoIA src={cierre.fondo} z={1.06 + rampa(t, T.e8 - 0.3, duracion, 0, 0.07, SUAVE)} foco={[620, 200]} />
      <GotasCayendo t={t} />
      {/* el logo brilla con el nombre de la marca: destello + impacto, y se queda hasta el último fotograma */}
      <div style={{position: 'absolute', left: SEGURA.x0 - 12 + LOGO / 2 - 300, top: 232 + (LOGO * 1138) / 1224 / 2 - 300, width: 600, height: 600, borderRadius: '50%',
        background: `radial-gradient(closest-side, rgba(255,247,242,${0.85 * brilla}), rgba(255,143,191,${0.45 * brilla}) 45%, rgba(255,143,191,0))`}} />
      <Img src={staticFile('img/trialferi-logo.png')} style={{position: 'absolute', left: SEGURA.x0 - 12, top: 232, width: LOGO, height: (LOGO * 1138) / 1224, opacity: cl(logo * 3),
        scale: `${(0.6 + logo * 0.4) * (1 + brilla * 0.05)}`, rotate: `${(1 - logo) * -16}deg`, filter: 'drop-shadow(0 16px 30px rgba(0,0,0,.5))'}} />
      {lineas.map((l, i) => (
        <Linea key={l} txt={l} t={t} en={T.dudas + i * 0.1} x={SEGURA.x0 + LOGO + 10} y={yCta + i * (tam + 10)} tam={tam} resalta={cierre.resalta} colorResalta={ACENTO} />
      ))}
      <TrazoLuz t={t} en={T.marca} y={596} ancho={806} color={ACENTO} />
      <Dato t={t} en={T.escribenos} y={636} tam={40}>
        <span style={{display: 'flex', alignItems: 'center', gap: 16}}><IconoWhatsApp tam={48} />{cierre.whatsapp}</span>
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
