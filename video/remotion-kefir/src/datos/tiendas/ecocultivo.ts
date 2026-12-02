import type {PlanoTienda} from '../../escenas/biblioteca/MapaTienda';

/*
  Bio Tienda EcoCultivo (datos verificados por Carlos, dic 2026): los usan las escenas MapaTienda y CierreTienda de
  cualquier video. Plano: mundo de 3000 x 3000 px con las avenidas reales alrededor del Mercado San Felipe: Angamos
  Este arriba, República de Panamá a la izquierda, San Felipe a la derecha del destino, El Carmen bajo él.
  Para otra tienda: copiar este archivo con sus calles reales (verificar en Google Maps), su logo y su WhatsApp.
*/
const CALLE = {angamos: 1350, panama: 1250, sanFelipe: 1700, carmen: 1620, sanCarlos: 1500};
const TIENDA_XY: [number, number] = [1585, CALLE.carmen];

const PLANO: PlanoTienda = {
  mundo: 3000,
  general: [1570, 1760], // vista general centrada en Surquillo
  // Angamos → San Felipe → El Carmen → tienda
  ruta: [[1330, CALLE.angamos], [CALLE.sanFelipe, CALLE.angamos], [CALLE.sanFelipe, CALLE.carmen], TIENDA_XY],
  distritos: [
    {nombre: 'San Isidro', pts: '250,250 1550,250 1550,1340 250,1340', label: [900, 820]},
    {nombre: 'San Borja', pts: '1560,250 2750,250 2750,2300 2060,2300 2060,1340 1560,1340', label: [2300, 860]},
    {nombre: 'Miraflores', pts: '250,1350 1200,1350 1200,2750 250,2750', label: [860, 2080]},
    {nombre: 'Surquillo', pts: '1210,1350 2050,1350 2050,2300 1700,2700 1210,2750', label: [1630, 2120], activo: true},
  ],
  reticula: {h: {desde: 1300, paso: 72, n: 12, x: [1220, 2040]}, v: {desde: 1300, paso: 76, n: 11, y: [1360, 2200]}},
  // Vía Expresa y Tomás Marsano solo dan contexto en la vista general
  avenidas: [
    {de: [1040, 250], a: [1100, 2750], ancho: 48},
    {de: [1930, 250], a: [2300, 2750], ancho: 42},
    {de: [250, CALLE.angamos], a: [2750, CALLE.angamos], ancho: 44},
    {de: [CALLE.panama, 250], a: [CALLE.panama, 2750], ancho: 30},
    {de: [CALLE.sanFelipe, CALLE.angamos], a: [CALLE.sanFelipe, 2250], ancho: 24},
    {de: [1220, CALLE.carmen], a: [2040, CALLE.carmen], ancho: 20},
    {de: [CALLE.sanCarlos, CALLE.angamos], a: [CALLE.sanCarlos, CALLE.carmen], ancho: 12, opacidad: 0.8},
  ],
  calles: [
    {txt: 'Av. Angamos Este', x: 1150, y: CALLE.angamos - 26},
    {txt: 'Av. República de Panamá', x: CALLE.panama - 26, y: 1520, giro: -90},
    {txt: 'Av. San Felipe', x: CALLE.sanFelipe + 40, y: 1760, giro: 90},
    {txt: 'Ca. El Carmen', x: 1360, y: CALLE.carmen + 46},
    {txt: 'Prol. San Carlos', x: CALLE.sanCarlos - 18, y: 1490, giro: -90, tam: 22, color: '#A69D8C'},
  ],
  // solo junto a la ruta y el destino
  edificios: [
    [1560, 1150, 300, 130, 55], [1390, 1250, 90, 60, 70], [1750, 1400, 80, 70, 95], [1750, 1500, 70, 80, 70],
    [1600, 1400, 70, 70, 115], [1520, 1660, 170, 110, 38], [1620, 1540, 50, 45, 65],
  ],
  arboles: [
    [1420, 1320], [1480, 1320], [1560, 1380], [1660, 1310], [1735, 1320], [1730, 1380], [1730, 1460], [1665, 1470], [1730, 1580],
    [1665, 1560], [1650, 1650], [1450, 1595], [1400, 1650], [1520, 1590], [1760, 1650], [1330, 1390],
  ],
};

export const ECOCULTIVO = {
  nombre: 'Bio Tienda EcoCultivo',
  mercado: 'Mercado San Felipe · Surquillo',
  direccion: 'Ca. El Carmen 1159 · Tienda 577',
  calle: 'Ca. El Carmen 1159',
  tienda: 'Tienda 577',
  direccionCierre: 'Ca. El Carmen 1159 · Surquillo',
  numero: '950 172 732',
  logo: 'img/ecocultivo/logo.jpg',
  plano: PLANO,
  carteles: ['Av. San Felipe', 'Ca. El Carmen'], // un cartel por giro de la ruta
};
