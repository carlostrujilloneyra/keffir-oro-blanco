import { type Product } from '@/features/products';
import { ProductGrid } from '@/features/products/components/ProductGrid';
import { Eyebrow } from '@/components/ui/Eyebrow/Eyebrow';
import { SectionTitle } from '@/components/ui/SectionTitle/SectionTitle';

interface RelatedProductsProps {
  products: Product[];
}

/* Productos relacionados al final de la ficha (misma categoría). */
export const RelatedProducts = ({ products }: RelatedProductsProps) => {
  if (!products || products.length === 0) return null;

  return (
    <section
      aria-labelledby='relacionados-titulo'
      className='mt-16 border-t border-papel-sombra pt-12 lg:mt-24 lg:pt-16'
    >
      <div className='mb-8 flex flex-col gap-2 lg:mb-10'>
        <Eyebrow>También te puede gustar</Eyebrow>
        <SectionTitle size='md' id='relacionados-titulo'>
          Descubre más
        </SectionTitle>
      </div>

      <ProductGrid products={products} />
    </section>
  );
};
