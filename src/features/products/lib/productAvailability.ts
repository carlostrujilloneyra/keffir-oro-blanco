import type { Product, ProductAvailability } from '../types/product.type';

/* `availability` ausente = a la venta. */
export const getProductAvailability = (product: Pick<Product, 'availability'>): ProductAvailability =>
  product.availability ?? 'available';

export const isAvailable = (product: Pick<Product, 'availability'>): boolean =>
  getProductAvailability(product) === 'available';

export const isComingSoon = (product: Pick<Product, 'availability'>): boolean =>
  getProductAvailability(product) === 'coming-soon';
