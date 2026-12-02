import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {cl, EO, muelle, rampa, useT} from '../../anim';
import {GotasParallax} from '../../componentes/efectos/Gotas';
import {Check} from '../../componentes/Iconos';
import type {Muestra} from '../../componentes/SelectorMuestras';
import {Linea} from '../../componentes/Texto';
import {FUENTE, PAPEL, SEGURA} from '../../tema';

// valor de una celda: texto, '✓' (check que se dibuja) o '–'
export type FilaTabla = {etiqueta: string; valores: [string, string]; resalta?: 0 | 1};
// `color`: texto y ✓ de la columna; `tapa`: la muestra; `botella`: recorte real (PNG sin fondo); `x`: centro de la columna
export type ColumnaTabla = {txt: string; color: string; tapa: Muestra; botella: {src: string; ancho: number}; x: number};

export type TablaComparativaProps = {
  fondo: string;
  titulo: {txt: string; resalta?: string; color: string; en: number};
  columnas: [ColumnaTabla, ColumnaTabla];
  filas: FilaTabla[];
  en: number; paso: number; // entrada de la primera fila y separación entre filas
};

// a todo el ancho seguro y con letra para leerse en un celular (es la portada)
const X0 = 60, X1 = 1020, ALTO_TITULO = 112, BOTELLA = 340, ALTO_NOMBRE = 84, ALTO_FILA = 104;

/*
  Tabla comparativa de dos productos: título arriba y, en la cabecera de cada columna, la botella real completa sobre su
  muestra de tapa y su nombre; las filas entran una a una (los ✓ se dibujan). Todo el bloque va centrado en la zona
  segura. Es el still de portada.
*/
export const TablaComparativa: React.FC<TablaComparativaProps> = ({fondo, titulo, columnas, filas, en, paso}) => {
  const t = useT();
  const altoCab = BOTELLA + 24 + ALTO_NOMBRE;
  const bloque = ALTO_TITULO + 40 + altoCab + filas.length * ALTO_FILA;
  const y0 = SEGURA.y0 + (SEGURA.y1 - SEGURA.y0 - bloque) / 2;
  const yTabla = y0 + ALTO_TITULO + 40;
  const celda = (v: string, col: ColumnaTabla, fila: number, resalta: boolean) => {
    const aparece = en + fila * paso + 0.12;
    if (v === '✓') return <Check t={t} en={aparece} tam={72} color={col.color} />;
    return (
      <span style={{fontFamily: resalta ? FUENTE.anton : FUENTE.txt, fontWeight: resalta ? 400 : 600, fontSize: resalta ? 56 : 42, color: resalta ? col.color : PAPEL, letterSpacing: resalta ? 1 : 0,
        textTransform: resalta ? 'uppercase' : 'none', opacity: v === '–' ? 0.5 : 1}}>{v}</span>
    );
  };
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse 90% 60% at 50% 45%, #15263F 0%, ${fondo} 72%)`}}>
      <GotasParallax t={t} semilla="tabla" opacidad={0.45} />
      <Linea txt={titulo.txt} t={t} en={titulo.en} y={y0} tam={ALTO_TITULO} resalta={titulo.resalta} colorResalta={titulo.color} sombra />
      <div style={{position: 'absolute', left: X0, top: yTabla + BOTELLA * 0.55, width: X1 - X0, height: altoCab - BOTELLA * 0.55 + filas.length * ALTO_FILA, borderRadius: 30,
        background: 'rgba(8,14,26,.88)', border: '1.5px solid rgba(255,255,255,.18)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.25), 0 30px 60px rgba(0,0,0,.4)',
        opacity: rampa(t, en - 0.3, en), translate: `0 ${(1 - rampa(t, en - 0.3, en + 0.2, 0, 1, EO)) * 40}px`}} />
      {/* cabecera: botella real, muestra de su tapa y nombre */}
      {columnas.map((c, j) => {
        const s = muelle(t, en - 0.35 + j * 0.1, true);
        return (
          <div key={c.txt} style={{position: 'absolute', left: c.x - 170, top: yTabla, width: 340, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24,
            opacity: cl(s * 2), translate: `0 ${(1 - s) * 60}px`}}>
            <Img src={staticFile(c.botella.src)} style={{width: c.botella.ancho, height: BOTELLA, filter: 'drop-shadow(0 24px 30px rgba(0,0,0,.55))'}} />
            <div style={{height: ALTO_NOMBRE, display: 'flex', alignItems: 'center', gap: 16, fontFamily: FUENTE.anton, fontSize: 64, color: c.color, letterSpacing: 2}}>
              <div style={{width: 50, height: 50, borderRadius: '50%', background: `radial-gradient(circle at 34% 28%, ${c.tapa.brillo} 0%, ${c.tapa.color} 50%, #000 125%)`, border: '2px solid rgba(255,255,255,.5)'}} />
              {c.txt.toUpperCase()}
            </div>
          </div>
        );
      })}
      {filas.map((f, i) => {
        const p = rampa(t, en + i * paso, en + i * paso + 0.35, 0, 1, EO);
        return (
          <div key={f.etiqueta} style={{position: 'absolute', left: X0, top: yTabla + altoCab + i * ALTO_FILA, width: X1 - X0, height: ALTO_FILA, borderTop: '1.5px solid rgba(255,255,255,.12)',
            opacity: cl(p * 1.5), translate: `${(1 - p) * -40}px 0`}}>
            <div style={{position: 'absolute', left: 28, top: 0, width: 280, height: ALTO_FILA, display: 'flex', alignItems: 'center', fontFamily: FUENTE.txt, fontWeight: 600, fontSize: 38, lineHeight: 1.08, color: 'rgba(248,242,230,.9)'}}>
              {f.etiqueta}
            </div>
            {columnas.map((c, j) => (
              <div key={j} style={{position: 'absolute', left: c.x - X0 - 165, top: 0, width: 330, height: ALTO_FILA, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                {celda(f.valores[j], c, i, f.resalta === j)}
              </div>
            ))}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
