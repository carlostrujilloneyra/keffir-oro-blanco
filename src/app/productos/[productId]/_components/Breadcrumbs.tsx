import { Fragment } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { BreadcrumbItem } from '@/lib/jsonLd';

type Props = {
  /* Del inicio al padre de la página; la página actual va en `current`. */
  trail: BreadcrumbItem[];
  current: string;
};

/* Mobile: solo "volver" al padre. Desde tablet: la ruta completa. */
export const Breadcrumbs = ({ trail, current }: Props) => {
  const parent = trail[trail.length - 1];

  return (
    <nav aria-label='Migas de pan' className='mb-8 text-sm text-tinta-suave lg:mb-10'>
      <Link
        href={parent.path}
        className='-ml-1 inline-flex min-h-11 items-center gap-1 pr-2 font-medium transition-colors hover:text-fucsia-oscuro tablet:hidden'
      >
        <ChevronLeft className='h-4 w-4' />
        {parent.name}
      </Link>

      <div className='hidden flex-wrap items-center gap-x-2.5 gap-y-1 tablet:flex'>
        {trail.map(({ name, path }) => (
          <Fragment key={path}>
            <Link href={path} className='font-medium transition-colors hover:text-fucsia-oscuro'>
              {name}
            </Link>
            <ChevronRight className='h-4 w-4 text-tinta-suave/50' />
          </Fragment>
        ))}
        <span className='font-semibold text-tinta'>{current}</span>
      </div>
    </nav>
  );
};
