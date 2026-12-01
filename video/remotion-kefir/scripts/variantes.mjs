// Variantes registradas en src/Root.tsx: composición y voz de cada una. Los scripts aceptan cualquiera de estas claves.
export const VARIANTES = {
  natural: {id: 'KefirNatural', voz: 'voz-kefir-natural-v2'},
  frutado: {id: 'KefirFrutado', voz: 'voz-kefir-frutado-v2'},
  'natural-ecocultivo': {id: 'KefirNaturalEcocultivo', voz: 'voz-kefir-natural-ecocultivo'},
  'frutado-ecocultivo': {id: 'KefirFrutadoEcocultivo', voz: 'voz-kefir-frutado-ecocultivo'},
  // composición propia (KefirFrutosBosque.tsx): la mezcla toma sus efectos y niveles de los props, no de las escenas;
  // `still`: fotograma que el render final exporta como PNG (la ficha completa, FOTO_FICHA en datos/frutos-bosque.ts)
  'frutos-bosque': {id: 'KefirFrutosBosque', voz: 'voz-frutos-bosque-v2-espaciada', still: {segundo: 30.0, salida: 'out/frutos-bosque-ficha.png', props: {subtitulos: false}}},
};
export const NOMBRES = Object.keys(VARIANTES).join('|');
