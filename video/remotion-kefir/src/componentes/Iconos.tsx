import React from 'react';
import {rampa} from '../anim';

// Íconos de línea fina dibujados a mano para este video (trazo 1.9, caja de 48).
type P = {tam?: number; color?: string};
const Svg: React.FC<P & {children: React.ReactNode}> = ({tam = 48, color = 'currentColor', children}) => (
  <svg width={tam} height={tam} viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" style={{flexShrink: 0}}>
    {children}
  </svg>
);

export const IconoProbioticos: React.FC<P> = (p) => (
  <Svg {...p}>
    <rect x="7" y="19" width="19" height="9" rx="4.5" transform="rotate(-32 16.5 23.5)" />
    <rect x="23" y="27" width="18" height="8.5" rx="4.25" transform="rotate(18 32 31)" />
    <rect x="26" y="8" width="14" height="7.5" rx="3.75" transform="rotate(-12 33 12)" />
    <circle cx="11" cy="37" r="2" />
    <circle cx="20.5" cy="39.5" r="1.3" />
  </Svg>
);

export const IconoLactosa: React.FC<P> = (p) => (
  <Svg {...p}>
    <path d="M24 5C24 5 10 20.5 10 29.5a14 14 0 0 0 28 0C38 20.5 24 5 24 5Z" />
    <path d="M24 21v13M18.5 29l5.5 5.5 5.5-5.5" />
  </Svg>
);

export const IconoMicrobiota: React.FC<P> = (p) => (
  <Svg {...p}>
    <circle cx="24" cy="24" r="6" />
    {[0, 60, 120, 180, 240, 300].map((a) => (
      <circle key={a} cx={24 + Math.cos((a * Math.PI) / 180) * 14.5} cy={24 + Math.sin((a * Math.PI) / 180) * 14.5} r={a % 120 ? 3.2 : 4.6} />
    ))}
  </Svg>
);

export const IconoEquilibrio: React.FC<P> = (p) => (
  <Svg {...p}>
    <path d="M24 9v30M15 39h18M8 15h32" />
    <path d="M8 15l-4.5 11a5.2 5.2 0 0 0 9 0L8 15ZM40 15l-4.5 11a5.2 5.2 0 0 0 9 0L40 15Z" />
  </Svg>
);

export const IconoSol: React.FC<P> = (p) => (
  <Svg {...p}>
    <circle cx="24" cy="24" r="8" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
      const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180);
      return <path key={a} d={`M${24 + c * 13.5} ${24 + s * 13.5}L${24 + c * 18.5} ${24 + s * 18.5}`} />;
    })}
  </Svg>
);

export const IconoLuna: React.FC<P> = (p) => (
  <Svg {...p}>
    <path d="M38 28.5A16 16 0 1 1 19.5 10a12.5 12.5 0 0 0 18.5 18.5Z" />
  </Svg>
);

export const IconoSubir: React.FC<P> = (p) => (
  <Svg {...p}>
    <path d="M7 38h8V28h9V18h9V8h8" />
  </Svg>
);

// Check que se dibuja en el cue (pathLength normaliza el trazo a 1).
export const Check: React.FC<P & {t: number; en: number}> = ({t, en, ...p}) => (
  <Svg {...p}>
    <path d="M8 25.5l10.5 10.5L41 12" strokeWidth="4.4" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - rampa(t, en, en + 0.42)} />
  </Svg>
);

export const IconoWhatsApp: React.FC<{tam?: number}> = ({tam = 48}) => (
  <svg width={tam} height={tam} viewBox="0 0 48 48" style={{flexShrink: 0}}>
    <path d="M24 3a21 21 0 0 0-18 31.8L3.4 44.6l10-2.6A21 21 0 1 0 24 3Z" fill="#25D366" />
    <path d="M17.6 13.4c-.5-1-.9-1-1.4-1h-1.2c-.4 0-1.1.2-1.7.8-.6.6-2.2 2.2-2.2 5.300s2.300 6.100 2.600 6.500c.3.400 4.400 7 10.900 9.500 5.400 2.100 6.500 1.700 7.700 1.600 1.200-.1 3.800-1.500 4.300-3 .5-1.500.5-2.800.4-3-.2-.300-.600-.400-1.200-.800l-4.400-2.100c-.600-.200-1-.300-1.500.300-.4.600-1.700 2.100-2.100 2.500-.4.400-.8.500-1.400.200-.600-.300-2.700-1-5.100-3.200-1.900-1.700-3.200-3.800-3.500-4.400-.4-.6 0-1 .3-1.300l1-1.100c.3-.4.4-.6.6-1 .2-.5.1-.8 0-1.100l-2-4.700Z" fill="#fff" />
  </svg>
);

export const IconoTikTok: React.FC<{tam?: number; color?: string}> = ({tam = 48, color = '#fff'}) => (
  <svg width={tam} height={tam} viewBox="0 0 48 48" style={{flexShrink: 0}}>
    <path d="M31.2 5h-6.400v25.800a5.400 5.400 0 1 1-5.400-5.400c.5 0 1 .1 1.500.2v-6.500a11.800 11.800 0 1 0 10.300 11.700V17.600a15 15 0 0 0 8.800 2.800V14a8.900 8.900 0 0 1-8.800-9Z" fill={color} />
  </svg>
);

// Íconos de los chips de la imagen fija de EcoCultivo (mismo trazo y caja que los de arriba).
export const IconoArtesanal: React.FC<P> = (p) => (
  <Svg {...p}>
    <rect x="27" y="3" width="6" height="21" rx="3" transform="rotate(35 30 13.5)" />
    <path d="M6 24h36" />
    <path d="M8.5 24c0 8.5 6.8 14 15.5 14s15.5-5.5 15.5-14" />
    <path d="M17 38l-1.5 5h17L31 38" />
  </Svg>
);

export const IconoSinAzucar: React.FC<P> = (p) => (
  <Svg {...p}>
    <path d="M24 8l14 7v17l-14 7-14-7V15Z" />
    <path d="M10 15l14 7 14-7M24 22v17" />
    <path d="M7 41L41 7" />
  </Svg>
);

export const IconoFresa: React.FC<P> = (p) => (
  <Svg {...p}>
    <path d="M24 43c-8.5-3.5-15-11.5-15-20 0-5 3.8-8 8.5-8 2.6 0 4.6.8 6.5 2 1.9-1.2 3.9-2 6.5-2 4.7 0 8.5 3 8.5 8 0 8.5-6.5 16.5-15 20Z" />
    <path d="M16.5 12l7.5 4 7.5-4M24 16V6" />
    <path d="M19 24h.01M29 24h.01M24 29h.01M19.5 33.5h.01M28.5 33.5h.01M24 37.5h.01" strokeWidth="2.8" />
  </Svg>
);

export const IconoSinConservantes: React.FC<P> = (p) => (
  <Svg {...p}>
    <rect x="15" y="5" width="18" height="7" rx="1.8" />
    <path d="M13 16a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v22a5 5 0 0 1-5 5H18a5 5 0 0 1-5-5Z" />
    <path d="M18 28.5l4.5 4.5 8-8.5" />
  </Svg>
);

export const IconoVacaCabra: React.FC<P> = (p) => (
  <Svg {...p}>
    {/* vaca: cabeza ancha, cuernos hacia los lados */}
    <path d="M8.5 19c0-2 2-3.5 5-3.5s5 1.5 5 3.5v9.5c0 4-2.2 7-5 7s-5-3-5-7Z" />
    <path d="M8.5 18C5.5 18 3.5 15.5 4 12.5M18.5 18c3 0 5-2.5 4.5-5.5M11 31h5" />
    {/* cabra: cabeza angosta, cuernos hacia atrás y barba */}
    <path d="M31.5 21c0-1.8 1.5-3 3.5-3s3.5 1.2 3.5 3v8.5c0 3-1.6 5-3.5 5s-3.5-2-3.5-5Z" />
    <path d="M32.5 19c-1-4.5 1.5-9 6-10M37.5 19c.5-3.5 3-6 6-6.5M35 34.5l-1.5 5.5 1.5-1.2 1.5 1.2Z" />
  </Svg>
);

// Frasco de fermento con burbujas: "Alto en probióticos" en chips pequeños, donde IconoProbioticos no se lee
export const IconoFrasco: React.FC<P> = (p) => (
  <Svg {...p}>
    <rect x="15" y="6.5" width="18" height="5" rx="1.5" />
    <path d="M17 11.5v3.5c-2 1.5-3 3.6-3 6.2V37a4 4 0 0 0 4 4h12a4 4 0 0 0 4-4V21.2c0-2.6-1-4.7-3-6.2v-3.5" />
    <path d="M14 23.5c3.3 1.6 6.7 1.6 10 0s6.7-1.6 10 0" />
    <circle cx="21" cy="33" r="2.6" />
    <circle cx="28" cy="29" r="1.8" />
    <circle cx="27.5" cy="36" r="1.2" />
  </Svg>
);

// WhatsApp de línea (globo con teléfono), para el pie de la imagen fija de EcoCultivo
export const IconoWhatsAppLinea: React.FC<P> = (p) => (
  <Svg {...p}>
    <path d="M24 6a18 18 0 0 0-15.4 27.3L6 42l9-2.5A18 18 0 1 0 24 6Z" />
    <path d="M17.6 15.6c-1 .9-1.7 2.4-1.1 4.3 1.1 3.7 4.7 8.1 8.7 10.1 1.9.9 3.6.6 4.7-.4l1.3-1.4-3.7-2.6-2 1.2c-2.1-1-3.9-2.8-4.9-4.9l1.2-2-2.6-3.7Z" />
  </Svg>
);

export const IconoStevia: React.FC<P> = (p) => (
  <Svg {...p}>
    <path d="M24 44V22" />
    <path d="M24 31c-9 0-14.5-6-14.5-14.5C18 16.5 24 22 24 31Z" />
    <path d="M24 24c0-9.5 5.5-16 15.5-16 0 10-6 16-15.5 16Z" />
    <path d="M24 31l-8.5-9M24 24l9.5-10" />
  </Svg>
);

export const IconoUbicacion: React.FC<P> = (p) => (
  <Svg {...p}>
    <path d="M24 44S10 29.5 10 19a14 14 0 0 1 28 0c0 10.5-14 25-14 25Z" />
    <circle cx="24" cy="19" r="5" />
  </Svg>
);

// Natural vaca vs cabra: línea del proceso (establo, cabra, olla, botella) y tarjetas del desayuno (bowl, espiga).
export const IconoEstablo: React.FC<P> = (p) => (
  <Svg {...p}>
    <path d="M5 21L24 7l19 14" />
    <path d="M9 18v23h30V18" />
    <path d="M18 41V28h12v13M18 28l12 13M30 28L18 41" />
    <path d="M20 17h8" />
  </Svg>
);

// cabra de frente, rellena, como el ícono de la etiqueta: cuernos curvos hacia afuera, orejas caídas y barba
export const IconoCabra: React.FC<P> = ({tam = 48, color = 'currentColor'}) => (
  <svg width={tam} height={tam} viewBox="0 0 48 48" style={{flexShrink: 0}}>
    <path d="M20.5 15.5C17 8.5 10 7 4.5 11.5M27.5 15.5C31 8.5 38 7 43.5 11.5" fill="none" stroke={color} strokeWidth="3.6" strokeLinecap="round" />
    <ellipse cx="12" cy="20.5" rx="6.5" ry="2.8" transform="rotate(22 12 20.5)" fill={color} />
    <ellipse cx="36" cy="20.5" rx="6.5" ry="2.8" transform="rotate(-22 36 20.5)" fill={color} />
    <path d="M16.5 17c0-2.5 3.5-3.6 7.5-3.6s7.5 1.1 7.5 3.6l-1.4 13.5c-.7 5.2-3 9-6.1 9s-5.4-3.8-6.1-9Z" fill={color} />
    <path d="M21.6 39.3L24 46l2.4-6.7Z" fill={color} />
    <ellipse cx="20.6" cy="24" rx="1.5" ry="1.1" fill="#0A1626" />
    <ellipse cx="27.4" cy="24" rx="1.5" ry="1.1" fill="#0A1626" />
    <path d="M22 35.2c1.2.9 2.8.9 4 0" fill="none" stroke="#0A1626" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

export const IconoOlla: React.FC<P> = (p) => (
  <Svg {...p}>
    <path d="M8 19h32v16a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6Z" />
    <path d="M5 19h38M3 24h5M40 24h5" />
    <path d="M18 19v-3a6 3 0 0 1 12 0v3" />
    <path d="M18 9c0-2 2-2 2-4M24 9c0-2 2-2 2-4M30 9c0-2 2-2 2-4" />
  </Svg>
);

export const IconoBotella: React.FC<P> = (p) => (
  <Svg {...p}>
    <rect x="19" y="3" width="10" height="5" rx="1.5" />
    <path d="M20 8v4c-4 2-6 5-6 9v19a4 4 0 0 0 4 4h12a4 4 0 0 0 4-4V21c0-4-2-7-6-9V8" />
    <path d="M14 24h20v11H14" />
  </Svg>
);

export const IconoBowl: React.FC<P> = (p) => (
  <Svg {...p}>
    <path d="M5 23h38c0 10-8.5 17-19 17S5 33 5 23Z" />
    <path d="M17 40l-1 4h16l-1-4" />
    <path d="M12 23c1-4 4-6 7-5 1-3 5-4 7-2 3-2 7-1 8 2 3 0 5 2 5 5" />
  </Svg>
);

export const IconoEspiga: React.FC<P> = (p) => (
  <Svg {...p}>
    <path d="M24 44V10" />
    {[14, 21, 28].map((y) => (
      <React.Fragment key={y}>
        <path d={`M24 ${y + 6}c-6 0-9-4-9-8 5 0 9 3 9 8Z`} />
        <path d={`M24 ${y + 6}c6 0 9-4 9-8-5 0-9 3-9 8Z`} />
      </React.Fragment>
    ))}
    <path d="M24 10c-2-2-2-5 0-7 2 2 2 5 0 7Z" />
  </Svg>
);

export const IconoNuez: React.FC<P> = (p) => (
  <Svg {...p}>
    <path d="M24 6c-9 0-15 7-15 17 0 11 7 19 15 19s15-8 15-19C39 13 33 6 24 6Z" />
    <path d="M24 6v36" />
    <path d="M15 15c3 2 3 5 0 7 3 2 3 5 0 7M33 15c-3 2-3 5 0 7-3 2-3 5 0 7" />
  </Svg>
);

export const IconoHoja: React.FC<P> = (p) => (
  <Svg {...p}>
    <path d="M9 39C8 20 21 8 40 8c1 20-9 33-29 33Z" />
    <path d="M12 37C19 27 26 20 34 14" />
    <path d="M19 30l-1-8M25 24l-1-8M24 29l8-1" />
  </Svg>
);
