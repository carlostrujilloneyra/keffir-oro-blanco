import React from 'react';
import {cl, muelle, rampa} from '../anim';
import {FUENTE, PAPEL} from '../tema';
import type {Icono} from './Vidrio';

// `anima`: cómo se mueve el ícono de la tarjeta encendida (cae algo sobre él, se mece o rebota)
export type TarjetaVidrio = {txt: string; Icono: Icono; en: number; color: string; anima: 'cae' | 'mece' | 'rebota'};

// `ajuste` (opt-in): cada ficha toma el ancho de su contenido (ícono a la izquierda y texto, que se parte en dos líneas si pasa de `maxTexto`)
export type AjusteTarjeta = {padX: number; padY: number; gap: number; maxTexto: number};

const IconoAnimado: React.FC<{tarjeta: TarjetaVidrio; t: number; tam: number; color: string; fijo?: boolean}> = ({tarjeta, t, tam, color, fijo}) => {
  const {Icono, anima} = tarjeta;
  const mueve: React.CSSProperties =
    anima === 'mece' ? {rotate: `${Math.sin(t * 4.2) * 12}deg`, transformOrigin: '50% 100%'}
    : anima === 'rebota' ? {translate: `0 ${-Math.abs(Math.sin(t * 5.5)) * 14}px`}
    : {};
  return (
    <div style={{position: 'relative', width: tam, height: tam, flexShrink: fijo ? 0 : undefined}}>
      {/* granola: trocitos que caen sobre el ícono, en bucle */}
      {anima === 'cae' && [0, 1, 2].map((k) => {
        const u = (t * 1.3 + k / 3) % 1;
        return <div key={k} style={{position: 'absolute', left: tam * (0.28 + k * 0.2), top: -tam * 0.35 + u * tam * 0.75, width: tam * 0.12, height: tam * 0.1, borderRadius: 3, background: color, opacity: cl((1 - u) * 3), rotate: `${u * 200 + k * 40}deg`}} />;
      })}
      <div style={mueve}><Icono tam={tam} color={color} /></div>
    </div>
  );
};

/*
  Tarjetas de vidrio en 3D (en fila o en columna): cada una entra y se enciende cuando la voz la nombra
  (`tarjetas[i].en`): pop con giro 3D leve, borde y brillo de su color e ícono animado. La activa (la última nombrada)
  queda un poco más grande; las otras, atenuadas. Todas flotan con un vaivén leve.
*/
export const TarjetasVidrio3D: React.FC<{t: number; tarjetas: TarjetaVidrio[]; x: number; y: number; ancho: number; alto: number; separa: number; fila?: boolean; ajuste?: AjusteTarjeta}> = ({
  t, tarjetas, x, y, ancho, alto, separa, fila, ajuste,
}) => (
  <div style={{position: 'absolute', left: x, top: y, perspective: 1400}}>
    {tarjetas.map((c, i) => {
      if (t < c.en - 0.02) return null;
      const p = muelle(t, c.en, true);
      const sig = tarjetas[i + 1]?.en;
      const activa = rampa(t, c.en, c.en + 0.25) - (sig === undefined ? 0 : rampa(t, sig, sig + 0.25));
      const flota = Math.sin(t * 1.6 + i * 1.3);
      const lugar = i * separa;
      return (
        <div key={c.txt} style={{position: 'absolute', left: fila ? lugar : 0, top: fila ? 0 : lugar, width: ajuste ? 'fit-content' : ancho, height: alto, boxSizing: 'border-box',
          display: 'flex', flexDirection: fila ? 'column' : 'row', alignItems: 'center', justifyContent: ajuste ? 'flex-start' : 'center', gap: ajuste ? ajuste.gap : fila ? 10 : 26,
          padding: ajuste ? `${ajuste.padY}px ${ajuste.padX}px` : fila ? 0 : '0 34px', transformOrigin: ajuste ? '0 50%' : undefined,
          borderRadius: 26, background: `linear-gradient(135deg, rgba(255,255,255,.26), rgba(255,255,255,.08)), radial-gradient(circle at 50% 0%, ${c.color}55, transparent 70%)`,
          border: `2px solid ${activa > 0.5 ? c.color : 'rgba(255,255,255,.4)'}`, opacity: cl(p * 2) * (0.5 + activa * 0.5),
          backdropFilter: 'blur(16px) saturate(160%)', WebkitBackdropFilter: 'blur(16px) saturate(160%)',
          boxShadow: `inset 0 1px 0 rgba(255,255,255,.6), 0 24px 50px rgba(0,0,0,.35), 0 0 ${36 * activa}px ${c.color}`,
          transform: `rotateY(${(1 - p) * -40 + flota * 3}deg) rotateX(${(1 - p) * 25 + flota * 2}deg) scale(${(0.5 + p * 0.5) * (0.94 + activa * 0.12)})`,
          fontFamily: FUENTE.anton, fontSize: fila ? 58 : 70, color: PAPEL, letterSpacing: 1, textShadow: '0 2px 14px rgba(0,0,0,.4)'}}>
          <IconoAnimado tarjeta={c} t={t} tam={fila ? 72 : 78} color={activa > 0.5 ? c.color : PAPEL} fijo={!!ajuste} />
          <span style={ajuste ? {maxWidth: ajuste.maxTexto, lineHeight: 1.05, textWrap: 'balance'} : undefined}>{c.txt.toUpperCase()}</span>
        </div>
      );
    })}
  </div>
);
