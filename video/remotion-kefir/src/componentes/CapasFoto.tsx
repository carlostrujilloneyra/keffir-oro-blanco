import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile} from 'remotion';
import {SUAVE} from '../anim';
import {ParcheLogo, type Parche} from './ParcheLogo';

/*
  Foto IA en dos planos (2.5D): el fondo limpio, sin el producto, y la capa recortada del producto (las dos las arma
  scripts/preparar-<video>.mjs). La cámara (`camara`: claves de tiempo con zoom `z` y desplazamiento `x`/`y` en px) mueve
  los dos planos, el fondo solo en la fracción `profundidad`: la botella se despega del fondo. `xc` (opcional) desplaza solo
  la capa: el producto sale de cuadro mientras el fondo sigue cubriendo. `giro` gira la capa sobre `pivote` (la base de la
  botella). `enFondo` y `enCapa` se dibujan en las coordenadas de la imagen (1080x1920) y siguen a su plano: efectos sobre
  el vaso, burbujas dentro de la botella, rótulos que apuntan al producto. Los `parches` (logo real) van en la capa.
  REGLA: la foto cubre 1080x1920 siempre (cover). En cada fotograma se calcula la escala mínima del fondo según su zoom,
  su desplazamiento, su `foco` y `dy`; si el zoom pedido no alcanza, se sube lo necesario (el borde superior no cuenta
  cuando `dy` > 0: lo funde `fundeArriba`). Sin `capa`, la imagen completa es un solo plano. `dy` baja la foto entera (los
  dos planos por igual) para dejar libre la franja de arriba al titular, sin que tape tapas ni cuellos; `fundeArriba` (px)
  funde su borde superior con `color`.
*/
export type Camara = {t: number[]; z: number[]; x?: number[]; y?: number[]; xc?: number[]};
export type FotoCapas = {
  fondo: string; capa?: string; color: string; camara: Camara;
  foco?: [number, number]; profundidad?: number; parches?: Parche[]; velo?: [number, number]; dy?: number; fundeArriba?: number;
};

const clave = (t: number, ts: number[], vs: number[] | undefined, def: number) =>
  vs ? interpolate(t, ts, vs, {easing: SUAVE, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : def;

// escala mínima de un plano (origen `foco`, desplazado `tx`,`ty` y bajado `dy`) para que siga cubriendo el cuadro
const escalaMinima = (tx: number, ty: number, [fx, fy]: [number, number], dy: number) => {
  let s = 1 + Math.max(0, tx / fx, -tx / (1080 - fx));
  s = Math.max(s, 1 - (ty + dy) / (1920 - fy));
  return dy > 0 ? s : Math.max(s, 1 + (ty + dy) / fy);
};

const IMG: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, objectFit: 'cover'};

export const CapasFoto: React.FC<{t: number; foto: FotoCapas; giro?: number; pivote?: [number, number]; enFondo?: React.ReactNode; enCapa?: React.ReactNode}> = ({
  t, foto, giro = 0, pivote = [540, 1700], enFondo, enCapa,
}) => {
  const {fondo, capa, color, camara, foco = [540, 960], profundidad = 0.7, parches = [], velo = [0.5, 0.3], dy = 0, fundeArriba} = foto;
  const x = clave(t, camara.t, camara.x, 0), y = clave(t, camara.t, camara.y, 0), xc = clave(t, camara.t, camara.xc, 0);
  const k = capa ? profundidad : 1;
  // el fondo se mueve menos; su margen extra cubre lo que la capa deja ver al desplazarse
  const margen = capa ? (2 * Math.max(Math.abs(x * (1 - k)) / 1080, Math.abs(y * (1 - k)) / 1920)) : 0;
  const zMin = 1 + (escalaMinima(x * k, y * k, foco, dy) / (1 + margen) - 1) / k;
  const z = Math.max(clave(t, camara.t, camara.z, 1), zMin);
  const plano = (k: number, margen = 0, dx = 0): React.CSSProperties => ({
    position: 'absolute', inset: 0, transformOrigin: `${foco[0]}px ${foco[1]}px`,
    transform: `translate(${x * k + dx}px, ${y * k}px) scale(${(1 + (z - 1) * k) * (1 + margen)})`,
  });
  const mascara = fundeArriba ? `linear-gradient(to bottom, transparent 0px, #000 ${fundeArriba}px)` : undefined;
  return (
    <AbsoluteFill style={{background: color, overflow: 'hidden'}}>
      <AbsoluteFill style={{translate: `0 ${dy}px`}}>
        <div style={plano(k, margen)}>
          <Img src={staticFile(fondo)} style={{...IMG, WebkitMaskImage: mascara, maskImage: mascara}} />
          {!capa && parches.map((p, i) => <ParcheLogo key={i} p={p} />)}
          {enFondo}
        </div>
        {capa && (
          <div style={plano(1, 0, xc)}>
            <div style={{position: 'absolute', inset: 0, transformOrigin: `${pivote[0]}px ${pivote[1]}px`, rotate: `${giro}deg`}}>
              <Img src={staticFile(capa)} style={IMG} />
              {parches.map((p, i) => <ParcheLogo key={i} p={p} />)}
              {enCapa}
            </div>
          </div>
        )}
      </AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(to bottom, rgba(0,0,0,${velo[0]}) 0%, rgba(0,0,0,0) 34%, rgba(0,0,0,0) 72%, rgba(0,0,0,${velo[1]}) 100%)`}} />
    </AbsoluteFill>
  );
};
