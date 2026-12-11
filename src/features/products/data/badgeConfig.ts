import { badgeVariants } from '@/components/ui/Badge/Badge';
import type { VariantProps } from 'class-variance-authority';
import type { Product } from '../types/product.type';
import { isComingSoon } from '../lib/productAvailability';

// Inferir el tipo de variante desde el Badge component para sincronización automática
type BadgeVariant = VariantProps<typeof badgeVariants>['variant'];

export interface BadgeConfig {
  label: string;
  variant?: BadgeVariant;
  description?: string;
  /* Franja de luz al entrar en pantalla (ShimmerBadge). */
  shimmer?: boolean;
}

/* Variantes (ver Badge): 'alert' para urgencia/novedad, 'category' para
  curaduría, 'neutral' para atributos descriptivos. */
export const badgeConfig = {
  /* No es un tag: lo agrega getDisplayTags() cuando availability es 'coming-soon'. */
  'coming-soon': {
    label: 'Próximamente',
    /* Siempre va sobre el panel oscuro del sabor (ComingSoonArt): contorno papel. */
    variant: 'soon-inverse',
    description: 'Todavía no está a la venta',
    shimmer: true,
  },
  // Novedad / urgencia → alert (fucsia, con moderación)
  new: {
    label: 'Nuevo',
    variant: 'alert',
    description: 'Producto recién agregado',
  },
  limited: {
    label: 'Edición limitada',
    variant: 'alert',
    description: 'Disponibilidad limitada',
  },

  // Curaduría / categoría → category (tinta)
  'best-seller': {
    label: 'Más vendido',
    variant: 'category',
    description: 'Uno de nuestros productos más populares',
    shimmer: true,
  },
  recommended: {
    label: 'Recomendado',
    variant: 'category',
    description: 'Recomendado por nuestros expertos',
  },
  'main-product': {
    label: 'Destacado',
    variant: 'category',
    description: 'Producto destacado',
  },
  discover: {
    label: 'Descubre',
    variant: 'category',
    description: 'Descubre este producto',
  },

  // Atributos descriptivos → neutral (chip discreto)
  fresh: {
    label: 'Producto fresco',
    variant: 'neutral',
    description: 'Producto fresco y de calidad',
  },
  probiotic: {
    label: 'Alto en probióticos',
    variant: 'neutral',
    description: 'Rico en probióticos beneficiosos',
  },
  healthy: {
    label: 'Saludable',
    variant: 'neutral',
    description: 'Opción saludable y nutritiva',
  },
  natural: {
    label: '100% natural',
    variant: 'neutral',
    description: 'Sin aditivos ni conservantes',
  },
  organic: {
    label: 'Orgánico',
    variant: 'neutral',
    description: 'Certificado orgánico',
  },
  'sugar-free': {
    label: 'Sin azúcar añadida',
    variant: 'neutral',
    description: 'Sin azúcares añadidos',
  },
  'lactose-free': {
    label: 'Fácil digestión',
    variant: 'neutral',
    description: 'Apto para intolerantes a la lactosa',
  },
  vegan: {
    label: 'Vegano',
    variant: 'neutral',
    description: 'Producto 100% vegano',
  },
  artisan: {
    label: 'Artesanal',
    variant: 'neutral',
    description: 'Elaborado artesanalmente',
  },
  local: {
    label: 'Producto local',
    variant: 'neutral',
    description: 'Producido localmente',
  },
  seasonal: {
    label: 'De temporada',
    variant: 'neutral',
    description: 'Producto de temporada',
  },
} as const satisfies Record<string, BadgeConfig>;

// Inferir BadgeType automáticamente desde las keys de badgeConfig
export type BadgeType = keyof typeof badgeConfig;

/* Tags visibles de un producto: 'Próximamente' sustituye a 'Nuevo' y va primero. */
export const getDisplayTags = (product: Pick<Product, 'tags' | 'availability'>): BadgeType[] => {
  const tags = product.tags ?? [];
  if (!isComingSoon(product)) return tags;
  return ['coming-soon', ...tags.filter((tag) => tag !== 'new')];
};

/* Atributos del producto (variante neutral): van en la ficha como cintas de etiqueta. */
export const isAttributeTag = (tag: BadgeType) => badgeConfig[tag].variant === 'neutral';
