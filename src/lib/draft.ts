/* Contenido con `draft: true` (packs, slides del hero): se ve en `npm run dev`, nunca en producción. */
export const isDraftVisible = (item: { draft?: boolean }): boolean =>
  !item.draft || process.env.NODE_ENV !== 'production';
