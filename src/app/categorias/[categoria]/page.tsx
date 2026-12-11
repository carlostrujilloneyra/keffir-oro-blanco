import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  allProducts,
  bestSellersCollection,
  categoryDetails,
  getCategorySubcategorySummaries,
  getProductGroups,
  isProductCategory,
  ProductCategory,
  subcategoryDetails,
} from '@/features/products';
import { ProductGrid } from '@/features/products/components/ProductGrid';
import { Eyebrow } from '@/components/ui/Eyebrow/Eyebrow';
import { SectionTitle } from '@/components/ui/SectionTitle/SectionTitle';
import { Reveal, Stagger } from '@/components/ui/Motion/Motion';
import { ValuesBento } from '@/components/sections/ValuesBento/ValuesBento';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbJsonLd } from '@/lib/jsonLd';
import { buildPageMetadata } from '@/lib/metadata';
import { CategoryHero, type HeroChipNav } from './_components/CategoryHero';
import { formatFromPrice } from '@/lib/formatPrice';
import { SubcategoryCard } from './_components/SubcategoryCard';
import { getCategoryUrl, getSubcategoryUrl } from '@/lib/routes';
import { cn } from '@/lib/utils';

type Params = { categoria: string };

const LG_COLS: Record<number, string> = { 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4' };

export function generateStaticParams(): Params[] {
  return Object.values(ProductCategory).map((categoria) => ({ categoria }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const { categoria } = params;
  if (!isProductCategory(categoria)) return {};

  const details = categoryDetails[categoria];

  return buildPageMetadata({
    title: details.title,
    description: details.description,
    path: getCategoryUrl(details.slug),
  });
}

export default function CategoriaPage({ params }: { params: Params }) {
  const { categoria } = params;
  if (!isProductCategory(categoria)) notFound();

  const details = categoryDetails[categoria];
  const subcategories = getCategorySubcategorySummaries(categoria);

  /* Fondo "etiqueta" de la categoría: el de su primera subcategoría. */
  const panel = subcategoryDetails.find((sub) => sub.category === categoria)?.panel;
  if (!panel) throw new Error(`Categoría "${categoria}" sin subcategorías`);

  const count = subcategories.reduce((total, sub) => total + sub.count, 0);

  /* Sin precio "Desde" = nada disponible aún en esa subcategoría: el chip va solo con el nombre. */
  const chipNav: HeroChipNav | undefined =
    subcategories.length > 0
      ? {
          ariaLabel: `Tipos de ${details.title}`,
          title: `Elige por tipo · ${count} productos`,
          items: subcategories.map(({ sub, fromPrice }) => ({
            label: sub.title,
            href: getSubcategoryUrl(sub.category, sub.slug),
            priceLabel: fromPrice === undefined ? undefined : formatFromPrice(fromPrice),
          })),
          isSubcategoryNav: true,
        }
      : undefined;

  /* Agrupa con todas las tallas del producto, no solo las marcadas best-seller. */
  const bestSellerNames = new Set(bestSellersCollection.filter((p) => p.category === categoria).map((p) => p.name));
  const bestSellers = getProductGroups(allProducts.filter((p) => bestSellerNames.has(p.name))).slice(0, 4);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Inicio', path: '/' },
    { name: details.title, path: getCategoryUrl(details.slug) },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <CategoryHero
        title={details.title}
        eyebrow={details.eyebrow}
        description={details.description}
        imageUrl={details.imageUrl}
        imageAlt={details.imageAlt}
        count={count}
        panel={panel}
        chipNav={chipNav}
      />

      <section aria-label={`Tipos de ${details.title}`} className='w-full py-8 md:py-12'>
        {subcategories.length > 0 ? (
          <Reveal inView y={24}>
            <ul className={cn('grid gap-4 tablet:grid-cols-2 tablet:gap-5', LG_COLS[subcategories.length])}>
              {subcategories.map(({ sub, fromPrice, count }) => (
                <li key={sub.slug}>
                  <SubcategoryCard subcategory={sub} fromPrice={fromPrice} count={count} />
                </li>
              ))}
            </ul>
          </Reveal>
        ) : (
          <div className='rounded-card bg-papel-hueso p-10 text-center'>
            <p className='text-tinta-media'>Pronto tendremos productos en esta categoría.</p>
          </div>
        )}
      </section>

      {bestSellers.length > 0 && (
        <section aria-labelledby='mas-pedidos-titulo' className='flex w-full flex-col gap-8 pb-8 md:pb-12'>
          <Stagger inView className='flex flex-col gap-3'>
            <Eyebrow>Favoritos de la casa</Eyebrow>
            <SectionTitle size='md' id='mas-pedidos-titulo'>
              Los más pedidos
            </SectionTitle>
          </Stagger>

          <ProductGrid groups={bestSellers} context='category' />
        </section>
      )}

      <ValuesBento />
    </>
  );
}
