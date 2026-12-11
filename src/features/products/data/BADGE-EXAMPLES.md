# Badges de producto

La configuración vive en `badgeConfig.ts`: cada tag tiene su `label`, su `variant` (inferida de `Badge`) y, si corresponde, `shimmer`. Solo se usan claims verificables: antes de agregar un tag nuevo, confirma que el producto lo cumple.

## Tags disponibles

### Novedad / urgencia (`alert`, fucsia)

- **new**: "Nuevo"
- **limited**: "Edición limitada"

### Curaduría (`category`, tinta)

- **best-seller**: "Más vendido" (con brillo). Además define la talla representativa del grupo: ver `getDefaultVariant()`.
- **recommended**: "Recomendado"
- **discover**: "Descubre" (también arma la colección `discover`)

### Atributos (`neutral`)

Salen en la ficha bajo "Lo que dice su etiqueta", no junto al título.

- **probiotic**: "Alto en probióticos"
- **natural**: "100% natural"
- **sugar-free**: "Sin azúcar añadida"
- **vegan**: "Vegano"
- **artisan**: "Artesanal"

### Próximamente

No es un tag: se activa con `availability: 'coming-soon'` en la variante. `getDisplayTags()` agrega "Próximamente" primero y quita "Nuevo" si lo tiene.

```typescript
{ id: 'kombucha-pitahaya', size: '355 ml', price: 14.0, tags: ['new', 'limited', 'vegan', 'probiotic'], availability: 'coming-soon' }
```

## Ejemplos

```typescript
/* Kéfir de leche de vaca 1 L → "Más vendido" + atributo "Alto en probióticos" */
{ id: 'kefir-vaca-1l', size: '1 L', price: 24.0, tags: ['probiotic', 'best-seller'] }

/* Chucrut morado → "Recomendado", "Descubre" + atributos "Vegano", "100% natural", "Alto en probióticos" */
{ id: 'chucrut-morado', price: 14, tags: ['recommended', 'discover', 'vegan', 'natural', 'probiotic'] }
```

## Cómo agregar un badge a un producto

1. Abre `src/features/products/data/products.tsx`.
2. Busca la familia del producto y su variante (talla) dentro de `variants`.
3. Agrega el tag al array `tags` de esa variante. Si el tag no existe, decláralo antes en `badgeConfig.ts` con su variante.
