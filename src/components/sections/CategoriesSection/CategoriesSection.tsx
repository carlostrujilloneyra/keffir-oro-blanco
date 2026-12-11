import Image from 'next/image';
import Link from 'next/link';
import { Leaf, Sparkles, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { inlineMarkdown } from '@/lib/inlineMarkdown';
import { Eyebrow } from '@/components/ui/Eyebrow/Eyebrow';
import { Reveal, Stagger } from '@/components/ui/Motion/Motion';
import { categoryDetails, ProductCategory, sectionPanelBackground, type SectionTone } from '@/features/products';
import { getCategoryUrl } from '@/lib/routes';
import { Button } from '@/components/ui/Button/Button';

/* Halo detrás de la foto; más intenso que el de productAccent porque va sobre el panel oscuro. */
const categoryHaloClass: Record<SectionTone, string> = {
  verde: 'bg-verde/40',
  miel: 'bg-miel/30',
};

/* Solo lo propio de la home (sello). Texto, imagen y tono vienen de categoryDetails. */
const homeExtras: Record<ProductCategory, { tag: string; tagIcon: LucideIcon }> = {
  [ProductCategory.PROBIOTICOS]: { tag: 'Alto en probióticos', tagIcon: Sparkles },
  [ProductCategory.TRADICIONALES]: { tag: '100% artesanal', tagIcon: Leaf },
};

const categories = Object.values(ProductCategory).map((category) => ({
  ...categoryDetails[category],
  ...homeExtras[category],
}));

export const CategoriesSection = () => {
  return (
    <section aria-labelledby='categorias-titulo' className='w-full py-8 lg:py-10'>
      <Stagger inView className='mb-10 flex flex-col gap-2 lg:mb-12'>
        <Eyebrow>Explora por categoría</Eyebrow>

        <h2
          id='categorias-titulo'
          className='font-display text-4xl font-semibold leading-[1.05] tracking-tight text-tinta lg:text-5xl'
        >
          Dos mundos, un mismo cuidado
        </h2>
      </Stagger>

      {/* Las categorías son un conjunto de hermanas equivalentes → lista. */}
      <Reveal inView y={24}>
        <ul className='grid gap-5 tablet:gap-6 lg:grid-cols-2'>
          {categories.map((category) => {
            const TagIcon = category.tagIcon;

            return (
              <li
                key={category.slug}
                style={{ background: sectionPanelBackground[category.tone] }}
                className='group relative flex flex-col overflow-hidden rounded-panel'
              >
                <div className='relative h-80 tablet:h-[360px] lg:h-[480px]'>
                  <div
                    className={cn(
                      'absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-transform duration-500 ease-out group-hover:scale-110',
                      categoryHaloClass[category.tone],
                    )}
                  />
                  <Image
                    src={category.imageUrl}
                    alt={category.imageAlt}
                    fill
                    sizes='(min-width: 1024px) 45vw, 92vw'
                    className='object-contain px-8 pb-4 pt-20 transition-transform duration-500 ease-out group-hover:scale-105 tablet:p-6 tablet:pt-20'
                  />

                  <span className='absolute left-5 top-5 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-papel shadow-sm backdrop-blur-md'>
                    <TagIcon className='h-3.5 w-3.5' />
                    {category.tag}
                  </span>
                </div>

                <div className='flex flex-1 flex-col gap-4 px-7 pb-9 pt-6 tablet:px-8 tablet:py-8 lg:p-10'>
                  <Eyebrow variant='light'>{category.eyebrow}</Eyebrow>

                  <h3 className='font-display text-3xl font-semibold leading-[1.05] tracking-tight text-papel lg:text-[40px]'>
                    {category.title}
                  </h3>

                  <p className='mb-2 max-w-prose text-sm leading-relaxed text-papel/85 md:text-justify md:text-[17px]'>
                    {inlineMarkdown(category.description)}
                  </p>

                  {/* mt-auto: el botón va al fondo, así queda alineado entre cards aunque el texto mida distinto. */}
                  <Button asChild variant='primary' className='mt-auto'>
                    <Link href={getCategoryUrl(category.slug)}>Ver categoría</Link>
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
};
