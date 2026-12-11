import { badgeVariants } from '@/components/ui/Badge/Badge';
import type { VariantProps } from 'class-variance-authority';
import type { Product } from '../types/product.type';
import { isComingSoon } from '../lib/productAvailability';

/* Tipo de variante inferido del Badge: si se agrega una variante allí, aquí ya existe. */
type BadgeVariant = VariantProps<typeof badgeVariants>['variant'];

export interface BadgeConfig {
  label: string;
  variant?: BadgeVariant;
  /* Franja de luz al entrar en pantalla (ShimmerBadge). */
  shimmer?: boolean;
}

/* Variantes (ver Badge): 'alert' para urgencia/novedad, 'category' para
  curaduría, 'neutral' para atributos descriptivos. Solo claims verificables:
  los atributos salen en la ficha bajo "Lo que dice su etiqueta". */
export const badgeConfig = {
  /* No es un tag: lo agrega getDisplayTags() cuando availability es 'coming-soon'. */
  'coming-soon': {
    label: 'Próximamente',
    /* Siempre va sobre el panel oscuro del sabor (ComingSoonArt): contorno papel. */
    variant: 'soon-inverse',
    shimmer: true,
  },
  /* Novedad / urgencia → alert (fucsia, con moderación) */
  new: { label: 'Nuevo', variant: 'alert' },
  limited: { label: 'Edición limitada', variant: 'alert' },

  /* Curaduría / categoría → category (tinta) */
  'best-seller': { label: 'Más vendido', variant: 'category', shimmer: true },
  recommended: { label: 'Recomendado', variant: 'category' },
  discover: { label: 'Descubre', variant: 'category' },

  /* Atributos descriptivos → neutral (chip discreto) */
  probiotic: { label: 'Alto en probióticos', variant: 'neutral' },
  natural: { label: '100% natural', variant: 'neutral' },
  'sugar-free': { label: 'Sin azúcar añadida', variant: 'neutral' },
  vegan: { label: 'Vegano', variant: 'neutral' },
  artisan: { label: 'Artesanal', variant: 'neutral' },
} as const satisfies Record<string, BadgeConfig>;

/* BadgeType sale de las claves de badgeConfig: un tag nuevo se declara solo aquí. */
export type BadgeType = keyof typeof badgeConfig;

/* Tags visibles de un producto: 'Próximamente' sustituye a 'Nuevo' y va primero. */
export const getDisplayTags = (product: Pick<Product, 'tags' | 'availability'>): BadgeType[] => {
  const tags = product.tags ?? [];
  if (!isComingSoon(product)) return tags;
  return ['coming-soon', ...tags.filter((tag) => tag !== 'new')];
};

/* Atributos del producto (variante neutral): van en la ficha como cintas de etiqueta. */
export const isAttributeTag = (tag: BadgeType) => badgeConfig[tag].variant === 'neutral';
