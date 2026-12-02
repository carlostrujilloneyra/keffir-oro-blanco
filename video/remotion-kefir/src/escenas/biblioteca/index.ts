import type React from 'react';
import type {Transicion} from '../../datos/tipos';
import {CierreDuelo} from './CierreDuelo';
import {CierreTienda} from './CierreTienda';
import {FotoTarjetas} from './FotoTarjetas';
import {GanchoDuelo} from './GanchoDuelo';
import {GrillaOrbita} from './GrillaOrbita';
import {LineaProceso} from './LineaProceso';
import {MapaTienda} from './MapaTienda';
import {MedidorEscena} from './MedidorEscena';
import {PalabraDetras} from './PalabraDetras';
import {SelectorTapa} from './SelectorTapa';
import {SelloHeroe} from './SelloHeroe';
import {ServidoDiaNoche} from './ServidoDiaNoche';
import {TablaComparativa} from './TablaComparativa';

/*
  Biblioteca de escenas del secuenciador VideoEscenas: tipo → componente. Un video elige sus escenas por `tipo` en su
  archivo de datos (src/datos/productos/<video>.ts) y les pasa sus props; agregar una escena = crear el componente y
  registrarlo aquí (y en el catálogo de PATRON-VIDEOS-TRIALFERI.md §7).
*/
export const ESCENAS = {
  GanchoDuelo, PalabraDetras, SelectorTapa, GrillaOrbita, MedidorEscena, LineaProceso, TablaComparativa, ServidoDiaNoche, FotoTarjetas, SelloHeroe, CierreDuelo,
  MapaTienda, CierreTienda, // biotiendas: datos de la tienda en src/datos/tiendas/<tienda>.ts
};
type Registro = typeof ESCENAS;

// Además de los cortes de Corte: `leche` (ola de kéfir que cubre y descubre) y `franja` (una franja de color que se expande)
export type TransicionEscena = Transicion | 'leche' | 'franja';

export type EscenaDatos = {
  [K in keyof Registro]: {
    id: string;
    tipo: K;
    inicio: number; // segundo de la voz en que entra (el corte)
    transicion?: TransicionEscena; // cómo entra; sin indicar, corte seco
    color?: string; // color de la transición (ola, destello, franja)
    franja?: [number, number]; // `franja`: dónde empieza la franja [izquierda, derecha]
    props: React.ComponentProps<Registro[K]>;
  };
}[keyof Registro];
