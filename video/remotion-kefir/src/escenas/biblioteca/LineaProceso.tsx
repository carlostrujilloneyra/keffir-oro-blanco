import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {cl, EIO, muelle, pulso, rampa, useT} from '../../anim';
import {Burbujas} from '../../componentes/efectos/Burbujas';
import {Check} from '../../componentes/Iconos';
import type {Icono} from '../../componentes/Vidrio';
import {FUENTE, PAPEL} from '../../tema';

export type NodoProceso = {iconos: {Icono: Icono; txt: string}[]; y: number; en: number};
export type ChipProceso = {txt: string; y: number; lado: 'izq' | 'der'; en: number; Icono?: Icono};

export type LineaProcesoProps = {
  fondo: string; color: string; colorFinal: string; // fondo liso, color de la luz y del check final
  nodos: NodoProceso[]; // de arriba a abajo; la luz llega a cada uno en su `en`
  chips: ChipProceso[]; // se encienden cuando la luz pasa por su altura (`en`)
  final: {txt: string; y: number; en: number};
};

const X = 540, CAJA = 190;

/*
  Línea de luz que viaja (como un "tu pedido está en camino"): baja por los pasos del proceso, enciende cada nodo y cada
  chip al pasar y termina en un check que se dibuja con "LISTO". La punta de la luz pasa por cada altura en su tiempo.
*/
export const LineaProceso: React.FC<LineaProcesoProps> = ({fondo, color, colorFinal, nodos, chips, final}) => {
  const t = useT();
  // punta de la luz: pasa por cada nodo y cada chip en su tiempo
  const marcas = [...nodos.map((n) => [n.en, n.y + CAJA / 2]), ...chips.map((c) => [c.en, c.y + 32]), [final.en, final.y]].sort((a, b) => a[0] - b[0]);
  const y0 = marcas[0][1];
  const punta = interpolate(t, marcas.map((m) => m[0]), marcas.map((m) => m[1]), {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EIO});
  const llego = (y: number) => cl((punta - y + 40) / 60);
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse 90% 60% at 50% 45%, #13233A 0%, ${fondo} 70%)`}}>
      <Burbujas t={t} desde={nodos[0].en} x0={80} x1={1000} y0={300} y1={1700} n={12} tam={18} color="rgba(255,255,255,.35)" semilla="proceso" />
      {/* riel apagado y tramo encendido con su punta brillante */}
      <div style={{position: 'absolute', left: X - 4, top: y0, width: 8, height: final.y - y0, borderRadius: 4, background: 'rgba(255,255,255,.12)'}} />
      <div style={{position: 'absolute', left: X - 5, top: y0, width: 10, height: Math.max(0, punta - y0), borderRadius: 5, background: `linear-gradient(${color}, #FFFFFF)`, boxShadow: `0 0 24px ${color}, 0 0 60px ${color}`}} />
      {punta < final.y - 2 && <div style={{position: 'absolute', left: X - 60, top: punta - 60, width: 120, height: 120, borderRadius: '50%', background: `radial-gradient(circle, #FFFFFF 0%, ${color} 30%, transparent 68%)`}} />}
      {nodos.map((n, i) => {
        const encendido = llego(n.y), entra = muelle(t, nodos[0].en + i * 0.12); // todos a la vista desde el inicio, apagados
        const ancho = n.iconos.length * 300;
        return (
          <div key={i} style={{position: 'absolute', left: X - ancho / 2, top: n.y, width: ancho, display: 'flex', justifyContent: 'space-around', opacity: cl(entra * 2) * (0.45 + encendido * 0.55), scale: `${0.85 + entra * 0.15 + pulso(t, n.en, 0.08, 0.4) * 0.06}`}}>
            {n.iconos.map(({Icono, txt}) => (
              <div key={txt} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12}}>
                <div style={{width: CAJA, height: CAJA, borderRadius: 30, display: 'grid', placeItems: 'center', background: 'rgba(10,22,38,.92)', border: `3px solid ${encendido > 0.5 ? color : 'rgba(255,255,255,.25)'}`,
                  boxShadow: encendido > 0.5 ? `0 0 34px ${color}` : 'none'}}>
                  <Icono tam={116} color={encendido > 0.5 ? color : PAPEL} />
                </div>
                <div style={{fontFamily: FUENTE.txt, fontWeight: 600, fontSize: 40, color: PAPEL, whiteSpace: 'nowrap', textShadow: '0 2px 10px rgba(0,0,0,.6)'}}>{txt}</div>
              </div>
            ))}
          </div>
        );
      })}
      {chips.map((c) => {
        const on = llego(c.y + 32);
        const lado: React.CSSProperties = c.lado === 'izq' ? {right: 1080 - X + 34} : {left: X + 34};
        return (
          <div key={c.txt} style={{position: 'absolute', top: c.y, ...lado, height: 64, display: 'flex', alignItems: 'center', gap: 12, padding: '0 24px', borderRadius: 32,
            fontFamily: FUENTE.txt, fontWeight: 700, fontSize: 32, whiteSpace: 'nowrap', color: on > 0.5 ? '#141008' : PAPEL, background: on > 0.5 ? color : 'rgba(255,255,255,.08)',
            border: `2px solid ${on > 0.5 ? color : 'rgba(255,255,255,.25)'}`, boxShadow: on > 0.5 ? `0 0 30px ${color}` : 'none', opacity: 0.45 + on * 0.55, scale: `${1 + pulso(t, c.en, 0.08, 0.4) * 0.08}`}}>
            {c.Icono && <c.Icono tam={40} color={on > 0.5 ? '#141008' : PAPEL} />}
            {c.txt}
          </div>
        );
      })}
      {/* check final */}
      {t >= final.en - 0.1 && (
        <div style={{position: 'absolute', left: X - 80, top: final.y - 80, width: 160, height: 160, borderRadius: 40, background: colorFinal, display: 'grid', placeItems: 'center',
          scale: `${muelle(t, final.en, true)}`, boxShadow: `0 0 50px ${colorFinal}`}}>
          <Check t={t} en={final.en + 0.05} tam={110} color="#FFFFFF" />
        </div>
      )}
      <div style={{position: 'absolute', left: 0, width: 1080, top: final.y + 100, textAlign: 'center', fontFamily: FUENTE.anton, fontSize: 96, color: PAPEL, letterSpacing: 2,
        opacity: rampa(t, final.en + 0.1, final.en + 0.35), scale: `${0.8 + rampa(t, final.en + 0.1, final.en + 0.4) * 0.2}`}}>{final.txt.toUpperCase()}</div>
    </AbsoluteFill>
  );
};
