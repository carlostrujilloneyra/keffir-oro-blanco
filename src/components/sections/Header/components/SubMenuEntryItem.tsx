import Link from 'next/link';
import { cn } from '@/lib/utils';
import type { SubMenuEntry } from '@/components/sections/Header/data/navItems';

/* Escritorio: fila con hover. Móvil (táctil, tablet incluida): chips más altos para el dedo. */
const VARIANT = {
  desktop: { item: 'p-3 hover:bg-papel-hueso', description: 'md:text-[13px]', chip: 'py-1' },
  mobile: { item: 'px-2 py-3', description: '', chip: 'py-1.5' },
} as const;

type Props = SubMenuEntry & {
  variant: keyof typeof VARIANT;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

/* Subcategoría del menú (escritorio y móvil) con sus chips de producto. */
export const SubMenuEntryItem = ({ label, href, description, icon, chips, variant, onClick }: Props) => {
  const styles = VARIANT[variant];

  return (
    /*
      Enlace estirado: el ::after del título cubre toda la fila, así que tocar en
      cualquier parte lleva a la subcategoría. Los chips quedan encima (z-10) con su
      propio enlace; no se anidan anclas.
    */
    <li className={cn('group/entry relative grid grid-cols-[auto_1fr] gap-3 rounded-chip', styles.item)}>
      <span className='flex h-6 w-6 items-center justify-center text-fucsia'>{icon}</span>

      <div className='min-w-0'>
        <Link
          href={href}
          onClick={onClick}
          className="text-sm font-semibold text-tinta transition-colors after:absolute after:inset-0 after:rounded-chip after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-fucsia group-hover/entry:text-fucsia-oscuro"
        >
          {label}
        </Link>

        {description && (
          <p className={cn('mt-0.5 line-clamp-2 text-xs leading-snug text-tinta-suave', styles.description)}>
            {description}
          </p>
        )}

        {chips.length > 0 && (
          /* Atajo directo al producto, sin abrir otro nivel de menú. */
          <ul className='mt-2 flex flex-wrap gap-1.5'>
            {chips.map((chip) => (
              <li key={chip.href}>
                <Link
                  href={chip.href}
                  onClick={onClick}
                  /* Velo de tinta: se apoya igual sobre papel (reposo) y papel-hueso (hover). */
                  className={cn(
                    'relative z-10 inline-flex rounded-badge bg-tinta/[0.06] px-2.5 text-xs font-medium text-tinta-media transition-colors hover:bg-fucsia/10 hover:text-fucsia-oscuro focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fucsia',
                    styles.chip,
                  )}
                >
                  {chip.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
};
