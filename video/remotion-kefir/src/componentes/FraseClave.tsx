import React from 'react';
import {cl, EIO, EO, pulso, rampa} from '../anim';
import {FUENTE, PAPEL, SEGURA} from '../tema';

/*
  Frase en Anton (máx. 7 palabras) que ocupa el ancho de la zona segura y se parte sola en líneas. `resalta` son las
  frases clave tal como aparecen en `txt` ("en ayunas", "1 L"): van en el color de acento y cada una late en su `golpes[i]`.
  El latido solo agranda la palabra un 6 %: el espacio entre palabras (0.24 em) siempre lo absorbe.
  Ninguna máscara recorta el texto: en `modo` 'sube' cada palabra sube un poco mientras se aclara y se enfoca.
  `modo`: 'sube' o 'golpe' (la frase entra de una, grande y desenfocada, y se asienta).
  `sale`: se va con un desvanecido corto hacia arriba.
*/
export type Bloque = {
  txt: string; en: number; y: number; tam?: number; resalta?: string[]; golpes?: number[]; sale?: number;
  modo?: 'sube' | 'golpe'; centrada?: boolean; color?: string;
  ancho?: number; // ancho máximo de la caja (px): la frase se parte antes de llegar a la tapa o al cuello de una botella
};

const limpia = (w: string) => w.replace(/[¿?¡!.,]/g, '').toLowerCase();

// índice de la frase resaltada a la que pertenece cada palabra (−1 si ninguna)
const claves = (palabras: string[], resalta: string[]) => {
  const de = palabras.map(() => -1);
  resalta.forEach((frase, r) => {
    const f = frase.split(' ').map(limpia);
    for (let i = 0; i + f.length <= palabras.length; i++) {
      if (f.every((w, k) => limpia(palabras[i + k]) === w && de[i + k] === -1)) {
        f.forEach((_, k) => (de[i + k] = r));
        return;
      }
    }
  });
  return de;
};

export const FraseClave: React.FC<{t: number; b: Bloque; acento: string}> = ({t, b, acento}) => {
  const {txt, en, y, tam = 120, resalta = [], golpes = [], sale, modo = 'sube', centrada, color = PAPEL, ancho = SEGURA.x1 - SEGURA.x0} = b;
  const fuera = sale === undefined ? 0 : rampa(t, sale, sale + 0.24, 0, 1, EIO);
  if (t < en - 0.02 || fuera >= 1) return null;
  const palabras = txt.split(' ');
  const de = claves(palabras, resalta);
  const g = modo === 'golpe' ? rampa(t, en, en + 0.16, 0, 1, EO) : 1;
  return (
    <div style={{position: 'absolute', left: SEGURA.x0, top: y, width: ancho, textAlign: centrada ? 'center' : 'left', fontFamily: FUENTE.anton, fontSize: tam,
      lineHeight: 1.06, color, textTransform: 'uppercase', textShadow: '0 8px 34px rgba(0,0,0,.5)', opacity: (1 - fuera) * cl(g * 2.5), translate: `0 ${-fuera * 28}px`,
      scale: `${1.35 - g * 0.35}`, transformOrigin: centrada ? '50% 50%' : '0 50%', filter: fuera || g < 1 ? `blur(${fuera * 6 + (1 - g) * 10}px)` : undefined}}>
      {palabras.map((w, i) => {
        const p = modo === 'golpe' ? 1 : rampa(t, en + i * 0.07, en + i * 0.07 + 0.45);
        const r = de[i];
        const late = r >= 0 && golpes[r] !== undefined ? pulso(t, golpes[r], 0.07, 0.45) : 0;
        return (
          <span key={i} style={{display: 'inline-block', verticalAlign: 'top', margin: '0 0.24em 0 0', color: r >= 0 ? acento : undefined, opacity: cl(p * 2.2), translate: `0 ${(1 - p) * 0.32}em`,
            filter: p < 1 ? `blur(${(1 - p) * 6}px)` : undefined, scale: `${1 + late * 0.06}`, transformOrigin: '50% 70%'}}>{w}</span>
        );
      })}
    </div>
  );
};
