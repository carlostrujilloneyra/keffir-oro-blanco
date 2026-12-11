import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import {
  allProducts,
  categoryDetails,
  getDefaultVariant,
  getProductBySlug,
  getRelatedProducts,
  getSizeVariants,
  getProductImage,
  buildProductMetaDescription,
  isAttributeTag,
  getDisplayTags,
  badgeConfig,
  accentFor,
  tonePanelBackground,
} from '@/features/products';
import { ProductImageGallery } from '@/features/products/components/ProductImageGallery/ProductImageGallery';
import { COMING_SOON_PRICE_CLASS, ComingSoonArt, isPhotoPending } from '@/features/products/components/ComingSoonArt';
import { ShimmerBadge } from '@/components/ui/Badge/ShimmerBadge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/Accordion/Accordion';
import { PRODUCT_ACCORDION_TRIGGER_CLASS } from './_components/productAccordion';
import { formatPrice } from '@/lib/formatPrice';
import { buildBreadcrumbJsonLd, buildProductJsonLd } from '@/lib/jsonLd';
import { buildPageMetadata } from '@/lib/metadata';
import { JsonLd } from '@/components/JsonLd';
import { Reveal, Stagger } from '@/components/ui/Motion/Motion';
import {
  BenefitsList,
  Breadcrumbs,
  LabelClaims,
  ProductTags,
  RelatedProducts,
  ShelfLife,
  SizeSelector,
  UsageInstructions,
} from './_components';
import { getCategoryUrl, getProductUrl } from '@/lib/routes';
import { Button } from '@/components/ui/Button/Button';
import { keepUnitsTogether } from '@/lib/keepUnitsTogether';
import { getProductCta } from './_lib/productCta';

interface ProductPageProps {
  params: {
    productId: string;
  };
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = getProductBySlug(params.productId);

  if (!product) {
    return {
      title: 'Producto no encontrado',
      robots: { index: false, follow: false },
    };
  }

  /* Todas las tallas existen y se pre-renderizan, pero la canónica es la talla representativa del grupo. */
  const canonical = getDefaultVariant(getSizeVariants(product));

  return buildPageMetadata({
    title: product.title,
    description: buildProductMetaDescription(product),
    path: getProductUrl(canonical.slug),
    image: product.shareImage ?? product.thumbnailImage,
  });
}

export async function generateStaticParams() {
  return allProducts.map((product) => ({
    productId: product.slug,
  }));
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.productId);

  if (!product) {
    notFound();
  }

  const galleryImages = [getProductImage(product), ...(product.galleryImages || [])].filter(Boolean);

  const category = categoryDetails[product.category];
  const tags = getDisplayTags(product);
  const curationTags = tags.filter((tag) => !isAttributeTag(tag));
  const attributeTags = tags.filter(isAttributeTag);
  const sizeVariants = getSizeVariants(product);
  const relatedProducts = getRelatedProducts(product);

  const cta = getProductCta(product);

  const jsonLd = buildProductJsonLd(product, category.title);

  const breadcrumbTrail = [
    { name: 'Inicio', path: '/' },
    { name: category.title, path: getCategoryUrl(category.slug) },
  ];
  /* Refleja las migas visibles, para que Google muestre la ruta. */
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    ...breadcrumbTrail,
    { name: product.title, path: getProductUrl(product.slug) },
  ]);

  return (
    <div className='py-6 tablet:py-8 lg:py-10'>
      <JsonLd data={jsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <Breadcrumbs trail={breadcrumbTrail} current={product.title} />

      <article className='grid gap-8 lg:grid-cols-2 lg:gap-14'>
        {/* min-w-0: sin esto el grid dimensiona la columna por el max-content
            del carrusel y se dispara el ancho (scroll horizontal en móvil). */}
        <div className='min-w-0 lg:sticky lg:top-24 lg:self-start'>
          <Reveal x={-18}>
            {/* PROVISIONAL: sin foto propia, el color del sabor en vez de la botella (ver ComingSoonArt). */}
            {isPhotoPending(product) ? (
              <div className='relative aspect-[4/5] w-full overflow-hidden rounded-panel'>
                <ComingSoonArt product={product} />
                <div className='absolute left-5 top-5 flex flex-col items-start gap-1.5 tablet:left-6 tablet:top-6'>
                  <span
                    className={`rounded-badge px-2.5 py-1 font-display text-sm font-semibold tracking-tight ${COMING_SOON_PRICE_CLASS}`}
                  >
                    {formatPrice(product.price)}
                  </span>
                  <ShimmerBadge variant={badgeConfig['coming-soon'].variant}>
                    {badgeConfig['coming-soon'].label}
                  </ShimmerBadge>
                </div>
              </div>
            ) : (
              <ProductImageGallery
                images={galleryImages}
                productTitle={product.title}
                panelBackground={tonePanelBackground[accentFor(product)]}
              />
            )}
          </Reveal>
        </div>

        {/* Columna de información (entrada en cascada) */}
        <Stagger delay={0.1} className='flex flex-col gap-8'>
          {/* Lo esencial primero: curaduría, nombre, precio y talla. */}
          <div className='flex flex-col gap-4'>
            <ProductTags tags={curationTags} />
            <div className='flex flex-col gap-2'>
              <h1 className='font-display text-3xl font-semibold leading-[1.05] tracking-tight text-tinta lg:text-5xl'>
                {keepUnitsTogether(product.title)}
              </h1>
              <p className='font-display text-3xl font-bold tracking-tight text-tinta'>{formatPrice(product.price)}</p>
            </div>
            <SizeSelector variants={sizeVariants} currentSlug={product.slug} />
          </div>

          <div className='flex flex-col gap-2'>
            <Button asChild variant={cta.variant} className='w-full py-4 text-base lg:py-4'>
              <Link href={cta.href} target='_blank' rel='noopener noreferrer'>
                {cta.label}
                <ArrowUpRight className='h-4 w-4' />
              </Link>
            </Button>
            <p className='text-center text-xs text-tinta-suave'>{cta.note}</p>
          </div>

          <LabelClaims tags={attributeTags} />

          <BenefitsList benefits={product.benefits} />

          {/* Detalles en acordeón (descripción abierta por defecto) */}
          <Accordion type='single' collapsible defaultValue='description' className='mt-1'>
            {product.longDescription && (
              <AccordionItem value='description' className='w-full'>
                <AccordionTrigger className={PRODUCT_ACCORDION_TRIGGER_CLASS}>Descripción</AccordionTrigger>
                <AccordionContent>
                  <div className='flex flex-col gap-3 text-sm leading-relaxed text-tinta-media tablet:text-base'>
                    {product.longDescription}
                  </div>
                </AccordionContent>
              </AccordionItem>
            )}

            <UsageInstructions howToUse={product.howToUse} />
            <ShelfLife shelfLife={product.shelfLife} />
          </Accordion>
        </Stagger>
      </article>

      <Reveal inView y={24}>
        <RelatedProducts products={relatedProducts} />
      </Reveal>
    </div>
  );
}
