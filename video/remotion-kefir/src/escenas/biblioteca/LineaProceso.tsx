import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {cl, EIO, muelle, pulso, rampa, useT} from '../../anim';
import {Burbujas} from '../../componentes/efectos/Burbujas';
import {Check} from '../../componentes/Iconos';
import {Linea} from '../../componentes/Texto';
import type {Icono} from '../../componentes/Vidrio';
import {FUENTE, PAPEL} from '../../tema';

// cada ícono entra con el nodo (`en`); su texto, en `enTxt` si la voz lo dice después
export type NodoProceso = {iconos: {Icono: Icono; txt: string; enTxt?: number}[]; y: number; en: number};
export type ChipProceso = {txt: string; y: number; en: number; Icono?: Icono};

export type LineaProcesoProps = {
  fondo: string; color: string; colorFinal: string; // fondo liso, color de la luz y del check final
  titulo: {txt: string; en: number};
  nodos: NodoProceso[]; // de arriba a abajo; cada uno entra y se enciende cuando la voz lo nombra (`en`)
  chips: ChipProceso[]; // sobre la línea, ídem
  final: {txt: string; Icono: Icono; y: number; en: number; check: number}; // el producto entra en `en`; el check grande y el texto, en `check`
};

const X = 540, CAJA = 220, ICONO = 170, ALTO_CHIP = 76;

const Caja: React.FC<{Icono: Icono; encendido: number; color: string}> = ({Icono, encendido, color}) => (
  <div style={{width: CAJA, height: CAJA, borderRadius: 40, display: 'grid', placeItems: 'center', background: 'rgba(10,22,38,.95)',
    border: `4px solid ${encendido > 0.5 ? color : 'rgba(255,255,255,.35)'}`, boxShadow: encendido > 0.5 ? `0 0 40px ${color}` : '0 12px 30px rgba(0,0,0,.4)'}}>
    <Icono tam={ICONO} color={encendido > 0.5 ? color : PAPEL} />
  </div>
);

/*
  Línea de luz que viaja (como un "tu pedido está en camino"): baja por los pasos del proceso y cada nodo y cada chip
  entra y se enciende justo cuando la voz lo nombra; termina en el producto con un check grande y "LISTO".
*/
export const LineaProceso: React.FC<LineaProcesoProps> = ({fondo, color, colorFinal, titulo, nodos, chips, final}) => {
  const t = useT();
  const centroFinal = final.y + CAJA / 2;
  const marcas = [...nodos.map((n) => [n.en, n.y + CAJA / 2]), ...chips.map((c) => [c.en, c.y + ALTO_CHIP / 2]), [final.en, centroFinal]].sort((a, b) => a[0] - b[0]);
  const y0 = marcas[0][1];
  const punta = interpolate(t, marcas.map((m) => m[0]), marcas.map((m) => m[1]), {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EIO});
  const llego = (y: number) => cl((punta - y + 40) / 60);
  const pop = (en: number) => (t < en - 0.02 ? 0 : muelle(t, en, true));
  const listo = muelle(t, final.check, true);
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse 90% 60% at 50% 50%, #15263F 0%, ${fondo} 72%)`}}>
      <Burbujas t={t} desde={nodos[0].en} x0={80} x1={1000} y0={300} y1={1700} n={12} tam={18} color="rgba(255,255,255,.35)" semilla="proceso" />
      {/* riel apagado y tramo encendido con su punta brillante */}
      <div style={{position: 'absolute', left: X - 5, top: y0, width: 10, height: centroFinal - y0, borderRadius: 5, background: 'rgba(255,255,255,.16)'}} />
      <div style={{position: 'absolute', left: X - 6, top: y0, width: 12, height: Math.max(0, punta - y0), borderRadius: 6, background: `linear-gradient(${color}, #FFFFFF)`, boxShadow: `0 0 24px ${color}, 0 0 60px ${color}`}} />
      {punta < centroFinal - 2 && <div style={{position: 'absolute', left: X - 70, top: punta - 70, width: 140, height: 140, borderRadius: '50%', background: `radial-gradient(circle, #FFFFFF 0%, ${color} 30%, transparent 68%)`}} />}
      <Linea txt={titulo.txt} t={t} en={titulo.en} y={226} tam={96} sombra />
      {nodos.map((n, i) => {
        const encendido = llego(n.y + CAJA / 2), e = pop(n.en);
        return (
          <div key={i} style={{position: 'absolute', left: 0, width: 1080, top: n.y, display: 'flex', justifyContent: 'center', gap: 150, opacity: cl(e * 2), scale: `${0.6 + e * 0.4}`}}>
            {n.iconos.map(({Icono, txt, enTxt = n.en}) => (
              <div key={txt} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
                <Caja Icono={Icono} encendido={encendido} color={color} />
                <div style={{fontFamily: FUENTE.txt, fontWeight: 700, fontSize: 42, color: '#FFFFFF', whiteSpace: 'nowrap', padding: '2px 16px', borderRadius: 12, background: 'rgba(4,10,20,.6)',
                  opacity: rampa(t, enTxt, enTxt + 0.3), translate: `0 ${(1 - rampa(t, enTxt, enTxt + 0.4)) * 16}px`}}>{txt}</div>
              </div>
            ))}
          </div>
        );
      })}
      {chips.map((c) => {
        const on = llego(c.y + ALTO_CHIP / 2), e = pop(c.en);
        return (
          <div key={c.txt} style={{position: 'absolute', top: c.y, left: X, translate: '-50% 0', height: ALTO_CHIP, display: 'flex', alignItems: 'center', gap: 14, padding: '0 30px', borderRadius: ALTO_CHIP / 2,
            fontFamily: FUENTE.txt, fontWeight: 700, fontSize: 42, whiteSpace: 'nowrap', color: on > 0.5 ? '#141008' : '#FFFFFF', background: on > 0.5 ? color : 'rgba(18,32,52,.96)',
            border: `3px solid ${on > 0.5 ? color : 'rgba(255,255,255,.4)'}`, boxShadow: on > 0.5 ? `0 0 34px ${color}` : 'none', opacity: cl(e * 2), scale: `${0.6 + e * 0.4 + pulso(t, c.en + 0.2, 0.08, 0.4) * 0.06}`}}>
            {c.Icono && <c.Icono tam={48} color={on > 0.5 ? '#141008' : '#FFFFFF'} />}
            {c.txt}
          </div>
        );
      })}
      {/* final: el producto al centro, "LISTO" a la izquierda y el check grande a la derecha */}
      <div style={{position: 'absolute', left: X - CAJA / 2, top: final.y, opacity: cl(pop(final.en) * 2), scale: `${0.6 + pop(final.en) * 0.4}`}}>
        <Caja Icono={final.Icono} encendido={llego(centroFinal)} color={color} />
      </div>
      <div style={{position: 'absolute', right: 1080 - (X - CAJA / 2 - 36), top: centroFinal - 70, fontFamily: FUENTE.anton, fontSize: 140, lineHeight: 1, color: '#FFFFFF', letterSpacing: 2,
        opacity: cl(listo * 2), translate: `${(1 - listo) * -40}px 0`, textShadow: `0 0 30px ${colorFinal}`}}>{final.txt.toUpperCase()}</div>
      {t >= final.check - 0.05 && (
        <div style={{position: 'absolute', left: X + CAJA / 2 + 50, top: centroFinal - 95, width: 190, height: 190, borderRadius: '50%', background: colorFinal, display: 'grid', placeItems: 'center',
          scale: `${listo}`, boxShadow: `0 0 60px ${colorFinal}`}}>
          <Check t={t} en={final.check + 0.05} tam={130} color="#FFFFFF" />
        </div>
      )}
    </AbsoluteFill>
  );
};
