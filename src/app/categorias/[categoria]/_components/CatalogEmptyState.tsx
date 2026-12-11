/* Categoría o subcategoría sin productos publicados todavía. */
export const CatalogEmptyState = ({ message }: { message: string }) => (
  <div className='rounded-card bg-papel-hueso p-10 text-center'>
    <p className='text-tinta-media'>{message}</p>
  </div>
);
