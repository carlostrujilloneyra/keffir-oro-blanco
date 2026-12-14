import React from 'react';
import {AbsoluteFill} from 'remotion';
import {pulso, rampa, useT} from '../../anim';
import {BloqueBeneficio} from '../../componentes/BloqueBeneficio';
import {CapasFoto, type FotoCapas} from '../../componentes/CapasFoto';
import {CaidaFrutos} from '../../componentes/efectos/CaidaFrutos';
import {Rebalse, type VasoReal} from '../../componentes/efectos/Rebalse';
import {Vaho} from '../../componentes/efectos/Vaho';
import {FraseClave, type Bloque} from '../../componentes/FraseClave';
import {Rotulo} from '../../componentes/Rotulo';
import {SelloCircular} from '../../componentes/SelloCircular';
import {TarjetasVidrio3D, type AjusteTarjeta, type TarjetaVidrio} from '../../componentes/TarjetasVidrio3D';
import {Dato, Sale} from '../../componentes/Texto';
import type {Icono} from '../../componentes/Vidrio';
import {Destello} from '../comunes';

// efectos que se pueden sumar a la foto: cada uno entra en su `en`
export type EfectoFoto =
  | {tipo: 'rebalse'; en: number; vaso: VasoReal; plano: 'fondo' | 'capa'} // el vaso real de la imagen rebalsa
  | {tipo: 'vaho'; en: number; x: number; y: number; ancho: number}
  | {tipo: 'parpadeo'; en: number} // la luz del refrigerador se enciende titilando, como al abrir la puerta
  | {tipo: 'caida'; en: number; zona: [number, number, number, number]; semilla: string}; // frutos secos y arándanos

export type TitularFotoProps = {
  foto: FotoCapas;
  color: string; // acento de las frases clave
  textos: Bloque[];
  datos?: {txt: string; en: number; y: number; sale?: number; tam?: number}[]; // línea en Poppins ("Entre 0 °C y 4 °C")
  beneficios?: {txt: string; prefijo?: string; resalta: string; en: number; y: number; Icono: Icono}[]; // bloques grandes con ícono animado
  rotulos?: {num: string; unidad: string; en: number; sale?: number; x: number; y: number; tam: number; punto: [number, number]}[]; // cifra con línea a su producto (coordenadas de la imagen)
  sellos?: {en: number; sale?: number; x: number; y: number; d: number; lineas: [string, number][]; Icono: Icono}[]; // sello circular con ícono (px del cuadro)
  tarjetas?: {lista: TarjetaVidrio[]; caja: {x: number; y: number; ancho: number; alto: number; separa: number; fila?: boolean; ajuste?: AjusteTarjeta}};
  efectos?: EfectoFoto[];
  golpes?: number[]; // destello del color de acento en los golpes (solo el gancho)
};

const Parpadeo: React.FC<{t: number; en: number}> = ({t, en}) => {
  // apagado → dos titileos → encendido, con un resplandor frío desde arriba
  const luz = t < en + 0.12 ? 0 : t < en + 0.18 ? 0.8 : t < en + 0.26 ? 0.25 : rampa(t, en + 0.26, en + 0.6);
  if (luz >= 1 && t > en + 1.4) return null;
  return (
    <>
      <AbsoluteFill style={{background: '#02050B', opacity: (1 - luz) * 0.85}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 40% at 50% 8%, rgba(200,230,255,.55), transparent 70%)', mixBlendMode: 'screen', opacity: pulso(t, en + 0.3, 0.15, 1.0)}} />
    </>
  );
};

/*
  Foto IA en capas (2.5D, con su cámara) con frases clave que entran cuando la voz las dice; opcionalmente datos, bloques de beneficio
  grandes, sellos circulares, rótulos con línea, tarjetas de vidrio y efectos (rebalse sobre el vaso real, vaho, parpadeo de luz, frutos cayendo).
*/
export const TitularFoto: React.FC<TitularFotoProps> = ({foto, color, textos, datos = [], beneficios = [], rotulos = [], sellos = [], tarjetas, efectos = [], golpes = []}) => {
  const t = useT();
  const rebalse = (plano: 'fondo' | 'capa') => efectos.map((e, i) => (e.tipo === 'rebalse' && e.plano === plano ? <Rebalse key={i} t={t} en={e.en} vaso={e.vaso} chorritos={3} semilla={`titular-${i}`} /> : null));
  return (
    <AbsoluteFill>
      <CapasFoto t={t} foto={foto} enFondo={rebalse('fondo')} enCapa={<>{rebalse('capa')}{rotulos.map((r, i) => <Rotulo key={i} t={t} color={color} {...r} />)}</>} />
      {efectos.map((e, i) =>
        e.tipo === 'vaho' ? <Vaho key={i} t={t} en={e.en} x={e.x} y={e.y} ancho={e.ancho} />
        : e.tipo === 'caida' ? <CaidaFrutos key={i} t={t} en={e.en} zona={e.zona} semilla={e.semilla} />
        : e.tipo === 'parpadeo' ? <Parpadeo key={i} t={t} en={e.en} />
        : null,
      )}
      {golpes.map((g) => <Destello key={g} t={t} en={g} color={color} fuerza={0.25} />)}
      {textos.map((b, i) => <FraseClave key={i} t={t} b={b} acento={color} />)}
      {datos.map((d, i) => (
        <Sale key={i} t={t} en={d.sale ?? 99}><Dato t={t} en={d.en} y={d.y} tam={d.tam ?? 52} peso={600}>{d.txt}</Dato></Sale>
      ))}
      {sellos.map((s) => <SelloCircular key={s.lineas[0][0]} t={t} {...s} />)}
      {beneficios.map((b) => <BloqueBeneficio key={b.txt} t={t} color={color} {...b} />)}
      {tarjetas && <TarjetasVidrio3D t={t} tarjetas={tarjetas.lista} {...tarjetas.caja} />}
    </AbsoluteFill>
  );
};
