// Variantes registradas en src/Root.tsx: composición y voz de cada una. Los scripts aceptan cualquiera de estas claves.
export const VARIANTES = {
  natural: {id: 'KefirNatural', voz: 'voz-kefir-natural-v2'},
  frutado: {id: 'KefirFrutado', voz: 'voz-kefir-frutado-v2'},
  'natural-ecocultivo': {id: 'KefirNaturalEcocultivo', voz: 'voz-kefir-natural-ecocultivo'},
  'frutado-ecocultivo': {id: 'KefirFrutadoEcocultivo', voz: 'voz-kefir-frutado-ecocultivo'},
  // plantilla VideoProducto (src/VideoProducto.tsx): la mezcla toma sus efectos y niveles de los props, no de las escenas;
  // `still`: fotograma que el render final exporta como PNG (la ficha completa, `fotoFicha` en src/datos/productos/<producto>.ts)
  'frutos-bosque': {id: 'KefirFrutosBosque', voz: 'voz-frutos-bosque-v2-espaciada', still: {segundo: 30.4, salida: 'out/frutos-bosque-ficha.png', props: {subtitulos: false}}},
  // secuenciador VideoEscenas (src/VideoEscenas.tsx); el still es la tabla comparativa (portada y estado de WhatsApp)
  'natural-vaca-cabra': {id: 'KefirNaturalVacaCabra', voz: 'voz-natural-vaca-cabra-espaciada', still: {segundo: 41.6, salida: 'out/natural-vaca-cabra-tabla.png', props: {subtitulos: false}}},
  // variante EcoCultivo (final con mapa y cierre de la tienda); la tabla es la misma del video base
  'natural-vaca-cabra-ecocultivo': {id: 'KefirNaturalVacaCabraEcocultivo', voz: 'voz-natural-vaca-cabra-ecocultivo-espaciada'},
  // secuenciador VideoEscenas; el still es la portada: "¿PRIMERA VEZ CON KÉFIR?" con la botella grande (gancho)
  'como-tomar-kefir': {id: 'KefirComoTomar', voz: 'voz-como-tomar-kefir-espaciada', still: {segundo: 1.6, salida: 'out/como-tomar-kefir-portada.png', props: {subtitulos: false}}},
};
export const NOMBRES = Object.keys(VARIANTES).join('|');
