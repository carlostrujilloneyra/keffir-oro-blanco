import { getProductAvailability, getProductBaseTitle, type Product } from '@/features/products';
import { formatPrice } from '@/lib/formatPrice';
import { buildWhatsAppUrl } from '@/lib/site';

/* Sin carrito: el pedido es por WhatsApp con el producto precargado; la talla va en su propia línea. */
const buildOrderMessage = (product: Product) => {
  const price = formatPrice(product.price);

  return [
    'Hola, quisiera pedir:',
    '',
    `*${getProductBaseTitle(product)}*`,
    product.size ? `Presentación: ${product.size} — ${price}` : `Precio: ${price}`,
    'Cantidad: 1',
    '',
    '¿Me confirmas y coordinamos la entrega?',
  ].join('\n');
};

/* shortName de las kombuchas de sabor es solo el sabor; si ya dice "Kombucha", no se repite. */
const buildComingSoonMessage = (product: Product) => {
  const flavor = (product.shortName ?? getProductBaseTitle(product)).toLowerCase();
  return `Hola, quiero que me avisen cuando salga ${flavor.startsWith('kombucha') ? 'la' : 'la kombucha de'} ${flavor}`;
};

const buildRestockMessage = (product: Product) =>
  `Hola, ¿cuándo vuelve a haber *${getProductBaseTitle(product)}*${product.size ? ` de ${product.size}` : ''}?`;

type ProductCta = {
  variant: 'primary' | 'dark';
  href: string;
  label: string;
  note: string;
};

/*
  El CTA sigue a `availability` para no contradecir al JSON-LD: si la página
  ofrece pedir, Google lee InStock; si no, PreOrder u OutOfStock.
*/
export const getProductCta = (product: Product): ProductCta => {
  switch (getProductAvailability(product)) {
    case 'coming-soon':
      return {
        variant: 'primary',
        href: buildWhatsAppUrl(buildComingSoonMessage(product)),
        label: 'Avísame por WhatsApp',
        note: 'Escríbenos y te avisamos cuando salga.',
      };
    case 'sold-out':
      return {
        variant: 'dark',
        href: buildWhatsAppUrl(buildRestockMessage(product)),
        label: 'Avísame cuando vuelva',
        note: 'Este lote está agotado. Escríbenos y te avisamos del siguiente.',
      };
    case 'available':
      return {
        variant: 'primary',
        href: buildWhatsAppUrl(buildOrderMessage(product)),
        label: 'Pedir por WhatsApp',
        note: 'Coordinamos entrega y pago por WhatsApp.',
      };
  }
};
