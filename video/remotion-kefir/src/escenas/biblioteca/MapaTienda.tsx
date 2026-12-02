import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {cl, muelle, rampa, SUAVE, useT} from '../../anim';
import {Dato, Sale} from '../../componentes/Texto';
import {AZUL_ETIQUETA, FUENTE, PAPEL, SEGURA, TINTA} from '../../tema';
import {useTramo} from './comun';

type XY = [number, number];

/*
  Plano ilustrado de una tienda (SVG propio, sin tiles), en px de un mundo cuadrado de `mundo` px. Va en el archivo de
  la tienda (src/datos/tiendas/<tienda>.ts) con sus calles reales. `ruta` termina en la tienda (donde cae el pin);
  `general` es el centro de la vista cenital del inicio. `edificios` = [x, y, ancho, fondo, alto] extruidos.
*/
export type PlanoTienda = {
  mundo: number;
  general: XY;
  ruta: XY[];
  distritos: {nombre: string; pts: string; label: XY; activo?: boolean}[];
  // retícula tenue de calles menores alrededor del destino (aparece al bajar)
  reticula: {h: {desde: number; paso: number; n: number; x: XY}; v: {desde: number; paso: number; n: number; y: XY}};
  avenidas: {de: XY; a: XY; ancho: number; opacidad?: number}[];
  // nombres de calles (aparecen al bajar); `giro` en grados
  calles: {txt: string; x: number; y: number; giro?: number; tam?: number; color?: string}[];
  edificios: [number, number, number, number, number][];
  arboles: XY[];
};

export type MapaTiendaProps = {
  plano: PlanoTienda;
  // baja: la cámara baja y el plano se inclina · ruta: empieza a dibujarse · pin: cae en la tienda · tarjeta: el pin se abre en la tarjeta
  cues: {baja: number; ruta: number; pin: number; tarjeta: number};
  // un cartel por giro de la ruta (ruta.length - 2): entra en `en`, la ruta dobla ahí y la cámara gira `giro` grados
  carteles: {txt: string; en: number; giro: number; abajoIzq?: boolean}[];
  // filas de la tarjeta (la primera en grande); sin `en`, escalonadas tras `cues.tarjeta`
  tarjeta: {txt: string; en?: number}[];
  // logo de la tienda a la izquierda de las filas (entra con la tarjeta); la tarjeta se ensancha a la zona segura
  logoTarjeta?: string;
  colores?: {bosque?: string; ruta?: string; miel?: string};
};

const ANCLA: XY = [540, 1060]; // punto de la pantalla donde queda fijo el punto azul (y el pin)

const largo = (a: XY, b: XY) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const mezcla = (a: XY, b: XY, k: number): XY => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];

const Edificio: React.FC<{b: [number, number, number, number, number]}> = ({b: [x, y, w, d, h]}) => {
  const lado = (estilo: React.CSSProperties, color: string) => <div style={{position: 'absolute', background: color, ...estilo}} />;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: d, transformStyle: 'preserve-3d'}}>
      {lado({left: 0, top: d, width: w, height: h, transformOrigin: 'top', transform: 'rotateX(90deg)'}, '#DDD5C6')}
      {lado({left: 0, top: 0, width: w, height: h, transformOrigin: 'top', transform: 'rotateX(90deg)'}, '#E6DFD2')}
      {lado({left: w, top: 0, width: h, height: d, transformOrigin: 'left', transform: 'rotateY(-90deg)'}, '#E9E2D5')}
      {lado({left: 0, top: 0, width: h, height: d, transformOrigin: 'left', transform: 'rotateY(-90deg)'}, '#E9E2D5')}
      {lado({left: 0, top: 0, width: w, height: d, transform: `translateZ(${h}px)`, boxShadow: 'inset 0 0 0 3px #EFE9DE'}, '#FBF8F2')}
    </div>
  );
};

// Flecha del cartel: el dibujo del giro tal como se ve en pantalla (derecha y abajo; abajo e izquierda)
const Flecha: React.FC<{abajoIzq?: boolean}> = ({abajoIzq}) => (
  <svg width={84} height={84} viewBox="0 0 84 84" style={{flex: 'none'}}>
    <g fill="none" stroke={PAPEL} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" transform={abajoIzq ? 'translate(84 0) scale(-1 1)' : undefined}>
      <path d="M10 22 H44 Q60 22 60 38 V70" />
      <path d="M44 56 L60 72 L76 56" />
    </g>
  </svg>
);

const Cartel: React.FC<{t: number; en: number; txt: string; abajoIzq?: boolean; fondo: string}> = ({t, en, txt, abajoIzq, fondo}) => {
  const s = muelle(t, en);
  return (
    <div style={{position: 'absolute', left: SEGURA.x0, top: 236, width: SEGURA.x1 - SEGURA.x0, height: 148, borderRadius: 28, background: fondo, display: 'flex', alignItems: 'center', gap: 30, padding: '0 40px',
      boxShadow: '0 22px 50px rgba(20,40,30,.28)', opacity: cl(s * 3), translate: `0 ${(1 - s) * -40}px`, scale: `${0.94 + s * 0.06}`}}>
      <Flecha abajoIzq={abajoIzq} />
      <span style={{fontFamily: FUENTE.txt, fontWeight: 600, fontSize: 58, color: PAPEL, whiteSpace: 'nowrap'}}>{txt}</span>
    </div>
  );
};

const Pin: React.FC<{tam: number; fondo: string; centro: string}> = ({tam, fondo, centro}) => (
  <svg width={tam} height={tam * 1.3} viewBox="0 0 100 130">
    <path d="M50 128 C50 128 8 76 8 46 A42 42 0 0 1 92 46 C92 76 50 128 50 128 Z" fill={fondo} stroke={PAPEL} strokeWidth={6} />
    <circle cx={50} cy={46} r={16} fill={centro} />
  </svg>
);

/*
  Mapa "cómo llegar": (1) vista cenital con los distritos y un brillo en la tienda; (2) en `baja` la cámara baja al
  distrito, el plano se inclina hasta ~40° y la ruta empieza a dibujarse; (3) el punto azul queda fijo en ANCLA y el
  mapa se mueve y gira poco debajo de él; un cartel por giro, cada tramo de la ruta termina en el cartel siguiente;
  (4) el pin cae con rebote, la cámara gira ~18° a su alrededor y el pin se expande en la tarjeta de la tienda.
*/
export const MapaTienda: React.FC<MapaTiendaProps> = ({plano, cues: c, carteles, tarjeta: filas, logoTarjeta, colores = {}}) => {
  const t = useT();
  const {inicio, fin} = useTramo();
  const {bosque = '#1E3A2F', ruta: azul = AZUL_ETIQUETA, miel = '#F2B53A'} = colores;
  const {mundo, ruta: RUTA, general} = plano;
  const tienda = RUTA[RUTA.length - 1];
  const tramos = RUTA.slice(1).map((p, i) => largo(RUTA[i], p));
  const total = tramos.reduce((s, x) => s + x, 0);
  // avance de la ruta: cada tramo entre dos marcas (ruta → cartel 1 → … → pin)
  const marcas = [c.ruta, ...carteles.map((k) => k.en), c.pin - 0.12];
  let d = 0;
  for (let i = 0; i < tramos.length; i++) d += tramos[i] * rampa(t, marcas[i], marcas[i + 1], 0, 1, SUAVE);
  const punto = ((): XY => {
    let r = d;
    for (let i = 0; i < tramos.length; i++) {
      if (r <= tramos[i] || i === tramos.length - 1) return mezcla(RUTA[i], RUTA[i + 1], cl(r / tramos[i]));
      r -= tramos[i];
    }
    return tienda;
  })();

  const baja = rampa(t, c.baja, c.ruta + 1.1, 0, 1, SUAVE);
  const centro = mezcla(general, punto, baja);
  const escala = 0.55 + baja * 1.0;
  const llegada = rampa(t, c.pin, fin + 0.3, 0, 1, SUAVE);
  const incl = baja * 40 - llegada * 6;
  const giro = carteles.reduce((g, k) => g + rampa(t, k.en - 0.3, k.en + 0.9, 0, k.giro, SUAVE), -5 * baja) + llegada * 18;
  const detalle = rampa(t, c.baja + 0.4, c.ruta + 0.6);
  const brillo = 1 - rampa(t, c.baja + 0.2, c.baja + 0.9);
  const pin = muelle(t, c.pin, true);
  const abre = muelle(t, c.tarjeta, true);
  const trazo = RUTA.map((p) => p.join(' ')).join(' L');
  const {h, v} = plano.reticula;
  // tarjeta: con 3 filas en y 600 (≈ 75 px sobre la cabeza del pin); cada fila más la sube 60 px para conservar ese espacio
  const altoFilas = 64 + (filas.length - 1) * 60;
  const tarjetaY = 600 - Math.max(0, filas.length - 3) * 60;
  const [tarjetaX0, tarjetaX1] = logoTarjeta ? [SEGURA.x0, SEGURA.x1] : [96, 888];
  const LOGO_T = 136, xFilas = logoTarjeta ? LOGO_T + 30 : 0;
  return (
    <AbsoluteFill style={{background: '#ECE7DC', overflow: 'hidden', perspective: 1500, perspectiveOrigin: `${ANCLA[0]}px ${ANCLA[1] - 300}px`}}>
      <div style={{position: 'absolute', left: ANCLA[0] - centro[0], top: ANCLA[1] - centro[1], width: mundo, height: mundo, transformOrigin: `${centro[0]}px ${centro[1]}px`,
        transform: `rotateX(${incl}deg) rotateZ(${giro}deg) scale(${escala})`, transformStyle: 'preserve-3d'}}>
        <svg width={mundo} height={mundo} viewBox={`0 0 ${mundo} ${mundo}`} style={{position: 'absolute', inset: 0}}>
          {plano.distritos.map((k) => (
            <polygon key={k.nombre} points={k.pts} fill={k.activo ? '#DCEBD6' : '#E8E2D5'} stroke="#FFFFFF" strokeWidth={14} />
          ))}
          {/* calles menores: retícula tenue solo alrededor del destino */}
          <g stroke="#FFFFFF" strokeWidth={9} opacity={detalle}>
            {Array.from({length: h.n}, (_, i) => h.desde + i * h.paso).map((y) => <line key={`h${y}`} x1={h.x[0]} x2={h.x[1]} y1={y} y2={y} />)}
            {Array.from({length: v.n}, (_, i) => v.desde + i * v.paso).map((x) => <line key={`v${x}`} x1={x} x2={x} y1={v.y[0]} y2={v.y[1]} />)}
          </g>
          <g stroke="#FFFFFF" strokeLinecap="round">
            {plano.avenidas.map((k, i) => <line key={i} x1={k.de[0]} x2={k.a[0]} y1={k.de[1]} y2={k.a[1]} strokeWidth={k.ancho} opacity={k.opacidad} />)}
          </g>
          <g fill="#7DAE6A" opacity={detalle}>
            {plano.arboles.map(([ax, ay]) => <circle key={`${ax}-${ay}`} cx={ax} cy={ay} r={13} />)}
          </g>
          {/* nombres: distritos en la vista general; calles al bajar */}
          <g fontFamily="Poppins, sans-serif" fontWeight={600} textAnchor="middle">
            <g opacity={1 - detalle} fontSize={90}>
              {plano.distritos.map((k) => <text key={k.nombre} x={k.label[0]} y={k.label[1]} fill={k.activo ? bosque : '#8A8172'}>{k.nombre}</text>)}
            </g>
            <g opacity={detalle} fontSize={30} fill="#7D7466">
              {plano.calles.map((k) => (
                <text key={k.txt} {...(k.giro ? {transform: `translate(${k.x} ${k.y}) rotate(${k.giro})`} : {x: k.x, y: k.y})} fontSize={k.tam} fill={k.color}>{k.txt}</text>
              ))}
            </g>
          </g>
          {/* brillo de la tienda en la vista general */}
          <circle cx={tienda[0]} cy={tienda[1]} r={230 + (0.5 - 0.5 * Math.cos((t - inicio) * 7)) * 90} fill="url(#brillo)" opacity={brillo} />
          <defs>
            <radialGradient id="brillo">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="35%" stopColor={miel} stopOpacity={0.75} />
              <stop offset="100%" stopColor={miel} stopOpacity={0} />
            </radialGradient>
          </defs>
          {/* ruta: borde blanco y azul, dibujada hasta el punto */}
          <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${d} ${total + 10}`} opacity={cl(d / 20)}>
            <path d={`M${trazo}`} stroke="#FFFFFF" strokeWidth={30} />
            <path d={`M${trazo}`} stroke={azul} strokeWidth={18} />
          </g>
        </svg>
        {plano.edificios.map((b) => <Edificio key={b.join()} b={b} />)}
      </div>
      {/* bruma de horizonte: el borde lejano del plano se pierde */}
      <AbsoluteFill style={{background: 'linear-gradient(to bottom, #F4F0E8 0%, rgba(244,240,232,.85) 14%, rgba(244,240,232,0) 34%)', opacity: baja}} />
      {/* punto azul fijo (la cámara lo sigue) */}
      <div style={{position: 'absolute', left: ANCLA[0] - 22, top: ANCLA[1] - 22, width: 44, height: 44, borderRadius: '50%', background: azul, border: `8px solid ${PAPEL}`,
        boxShadow: `0 0 0 ${10 + Math.sin(t * 6) * 6}px rgba(31,143,224,.22), 0 8px 18px rgba(0,0,0,.2)`, opacity: rampa(t, c.ruta - 0.2, c.ruta + 0.2) * (1 - cl(pin * 2))}} />
      {/* pin: cae con rebote y un pulso; luego crece hasta ser la tarjeta */}
      {pin > 0 && (
        <>
          <div style={{position: 'absolute', left: ANCLA[0] - 70, top: ANCLA[1] - 70, width: 140, height: 140, borderRadius: '50%', border: `6px solid ${bosque}`,
            opacity: (1 - rampa(t, c.pin + 0.1, c.pin + 0.8)) * cl(pin * 3), scale: `${0.3 + rampa(t, c.pin + 0.1, c.pin + 0.8) * 1.2}`}} />
          <div style={{position: 'absolute', left: ANCLA[0] - 45, top: ANCLA[1] - 117 - (1 - pin) * 260, opacity: cl(pin * 4), transformOrigin: '50% 100%', scale: `${1 + abre * 0.15}`}}>
            <Pin tam={90} fondo={bosque} centro={miel} />
          </div>
        </>
      )}
      {abre > 0 && (
        <div style={{position: 'absolute', left: tarjetaX0, top: tarjetaY, width: tarjetaX1 - tarjetaX0, borderRadius: 28, background: '#FFFFFF', padding: '34px 44px 38px', boxShadow: '0 30px 70px rgba(30,40,30,.25)',
          transformOrigin: `${ANCLA[0] - tarjetaX0}px ${ANCLA[1] - 140 - tarjetaY}px`, scale: `${0.08 + cl(abre) * 0.92}`, opacity: cl(abre * 3), borderTop: `10px solid ${bosque}`}}>
          {/* filas escalonadas (Dato es absoluto: este bloque reserva su alto) */}
          <div style={{position: 'relative', height: altoFilas}}>
            {logoTarjeta && (
              <Img src={staticFile(logoTarjeta)} style={{position: 'absolute', left: 0, top: (altoFilas - LOGO_T) / 2, width: LOGO_T, height: LOGO_T, borderRadius: '50%',
                boxShadow: '0 8px 20px rgba(30,40,30,.22)', scale: `${0.6 + cl(muelle(t, c.tarjeta + 0.08, true)) * 0.4}`}} />
            )}
            {filas.map((f, i) => (
              <Dato key={f.txt} t={t} en={f.en ?? c.tarjeta + 0.12 + i * 0.1} x={xFilas} y={i ? 6 + i * 60 : 0} tam={i ? 38 : 52} peso={i ? 500 : 700} color={i >= 2 ? bosque : TINTA}>
                <span style={{whiteSpace: 'nowrap'}}>{f.txt}</span>
              </Dato>
            ))}
          </div>
        </div>
      )}
      {/* cada cartel sale cuando entra el siguiente; el último queda */}
      {carteles.map((k, i) => {
        const sig = carteles[i + 1];
        if (t < k.en - (i ? 0.05 : 0)) return null;
        const cartel = <Cartel t={t} en={k.en} txt={k.txt} abajoIzq={k.abajoIzq} fondo={bosque} />;
        return sig ? <Sale key={k.txt} t={t} en={sig.en - 0.12}>{cartel}</Sale> : <React.Fragment key={k.txt}>{cartel}</React.Fragment>;
      })}
    </AbsoluteFill>
  );
};
