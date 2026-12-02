import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {cl, EO, rampa, useT} from '../../anim';
import {Condensacion} from '../../componentes/efectos/Gotas';
import {Check} from '../../componentes/Iconos';
import type {Muestra} from '../../componentes/SelectorMuestras';
import {Linea} from '../../componentes/Texto';
import {FUENTE, PAPEL} from '../../tema';
import {useTramo} from './comun';

// valor de una celda: texto, '✓' (check que se dibuja) o '–'
export type FilaTabla = {etiqueta: string; valores: [string, string]; resalta?: 0 | 1};
// `color`: texto y ✓ de la columna; `tapa`: la muestra de la cabecera; `x`: centro de la columna
export type ColumnaTabla = {txt: string; color: string; tapa: Muestra; x: number};

export type TablaComparativaProps = {
  fondo: string; fondoColor: string; dy: number; // la imagen se corre `dy` px (las botellas quedan entre el título y la tabla)
  titulo: {txt: string; resalta?: string; color: string; en: number};
  columnas: [ColumnaTabla, ColumnaTabla];
  filas: FilaTabla[];
  en: number; paso: number; // entrada de la primera fila y separación entre filas
  y: number; // borde superior de la tabla
  condensacion: {x: number; y: number; largo: number; en: number}[];
};

// a todo el ancho seguro y con letra para leerse en un celular (es la portada)
const ALTO_CAB = 104, ALTO_FILA = 96, X0 = 60, X1 = 1020;

/*
  Tabla comparativa de dos productos: título arriba, las botellas detrás y la tabla con la muestra de cada tapa en la
  cabecera y filas que entran una a una (los ✓ se dibujan). Es el still de portada. Gotas de condensación en las botellas.
*/
export const TablaComparativa: React.FC<TablaComparativaProps> = ({fondo, fondoColor, dy, titulo, columnas, filas, en, paso, y, condensacion}) => {
  const t = useT();
  const {inicio, fin} = useTramo();
  const alto = ALTO_CAB + filas.length * ALTO_FILA;
  const celda = (v: string, col: ColumnaTabla, fila: number, resalta: boolean) => {
    const aparece = en + fila * paso + 0.12;
    if (v === '✓') return <Check t={t} en={aparece} tam={70} color={col.color} />;
    return (
      <span style={{fontFamily: resalta ? FUENTE.anton : FUENTE.txt, fontWeight: resalta ? 400 : 600, fontSize: resalta ? 54 : 40, color: resalta ? col.color : PAPEL, letterSpacing: resalta ? 1 : 0,
        textTransform: resalta ? 'uppercase' : 'none', opacity: v === '–' ? 0.5 : 1}}>{v}</span>
    );
  };
  return (
    <AbsoluteFill style={{background: fondoColor}}>
      <AbsoluteFill style={{scale: `${1 + rampa(t, inicio, fin, 0, 0.03, (k) => k)}`, transformOrigin: '50% 30%'}}>
        <Img src={staticFile(fondo)} style={{position: 'absolute', left: 0, top: dy, width: 1080, height: 1920, objectFit: 'cover'}} />
        {condensacion.map((c, i) => <Condensacion key={i} t={t} en={c.en} x={c.x} y={c.y + dy} largo={c.largo} semilla={`tabla-${i}`} />)}
      </AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(to bottom, transparent ${y - 260}px, ${fondoColor} ${y - 20}px)`}} />
      <Linea txt={titulo.txt} t={t} en={titulo.en} y={226} tam={112} resalta={titulo.resalta} colorResalta={titulo.color} sombra />
      <div style={{position: 'absolute', left: X0, top: y, width: X1 - X0, height: alto, borderRadius: 30, background: 'rgba(8,14,26,.88)', border: '1.5px solid rgba(255,255,255,.18)',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,.25), 0 30px 60px rgba(0,0,0,.4)', opacity: rampa(t, en - 0.3, en), translate: `0 ${(1 - rampa(t, en - 0.3, en + 0.2, 0, 1, EO)) * 40}px`}}>
        {columnas.map((c) => (
          <div key={c.txt} style={{position: 'absolute', left: c.x - X0 - 170, top: 0, width: 340, height: ALTO_CAB, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16,
            fontFamily: FUENTE.anton, fontSize: 64, color: c.color, letterSpacing: 2}}>
            <div style={{width: 50, height: 50, borderRadius: '50%', background: `radial-gradient(circle at 34% 28%, ${c.tapa.brillo} 0%, ${c.tapa.color} 50%, #000 125%)`, border: '2px solid rgba(255,255,255,.5)'}} />
            {c.txt.toUpperCase()}
          </div>
        ))}
        {filas.map((f, i) => {
          const p = rampa(t, en + i * paso, en + i * paso + 0.35, 0, 1, EO);
          return (
            <div key={f.etiqueta} style={{position: 'absolute', left: 0, top: ALTO_CAB + i * ALTO_FILA, width: X1 - X0, height: ALTO_FILA, borderTop: '1.5px solid rgba(255,255,255,.12)',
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
      </div>
    </AbsoluteFill>
  );
};
