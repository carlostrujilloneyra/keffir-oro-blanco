'use client';

import { bestSellersCollection } from '@/features/products';
import { ProductShowcaseCard } from '@/features/products/components/ProductShowcaseCard';
import { CoverflowCarousel } from '@/components/ui/CoverflowCarousel/CoverflowCarousel';
import { Eyebrow } from '@/components/ui/Eyebrow/Eyebrow';
import { SectionTitle } from '@/components/ui/SectionTitle/SectionTitle';

export const BestSellingProducts = () => {
  return (
    <section aria-labelledby='mas-vendidos-titulo' className='w-full py-6 tablet:py-8 lg:py-10'>
      <div className='flex flex-col items-center'>
        <div className='mb-10 flex flex-col items-center gap-2 text-center lg:mb-12'>
          <Eyebrow>Favoritos de la casa</Eyebrow>

          <SectionTitle size='lg' id='mas-vendidos-titulo'>
            Productos más vendidos
          </SectionTitle>
        </div>

        <CoverflowCarousel
          items={bestSellersCollection}
          renderItem={(product, isCenter) => (
            <ProductShowcaseCard product={product} highlighted={isCenter} asLink={false} />
          )}
        />
      </div>
    </section>
  );
};
