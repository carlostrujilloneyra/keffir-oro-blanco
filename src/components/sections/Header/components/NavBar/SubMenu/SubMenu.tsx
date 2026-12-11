import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Eyebrow } from '@/components/ui/Eyebrow/Eyebrow';
import { NAV_ITEMS, NavSlug, SUB_MENUS } from '@/components/sections/Header/data/navItems';
import { PackCard } from '@/features/products/components/PackCard';
import { SubMenuEntryItem } from '../../SubMenuEntryItem';

type ClickHandler = (e: React.MouseEvent<HTMLElement>) => void;

type SubMenuProps = { slug: NavSlug; closed?: boolean; onNavigate?: () => void };

export const SubMenu = ({ slug, closed = false, onNavigate }: SubMenuProps) => {
  const parent = NAV_ITEMS.find((item) => item.slug === slug);

  /* Quita el foco al clicar: el panel también abre por :focus-within. */
  const handleClick: ClickHandler = (e) => {
    e.currentTarget.blur();
    onNavigate?.();
  };
  const { columns: groupColumns, pack, total } = SUB_MENUS[slug];
  const columns = groupColumns.length + (pack ? 1 : 0);

  return (
    /* Se centra respecto del <ul> del NavBar (no del ítem) para que un panel ancho no se salga. */
    <div
      className={cn(
        'invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200',
        !closed &&
          'group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100',
      )}
    >
      <div
        className={cn(
          'rounded-card border border-papel-sombra bg-papel shadow-[0_18px_45px_-12px_theme(colors.tinta.DEFAULT/28%)]',
          columns > 1 ? 'w-[min(960px,calc(100vw-4rem))]' : 'w-[460px]',
        )}
      >
        <div
          className={cn(
            'grid gap-6 p-5',
            columns === 3 && 'grid-cols-[1fr_1fr_0.85fr]',
            columns === 2 && 'grid-cols-2',
          )}
        >
          {groupColumns.map((column, columnIndex) => (
            <div key={columnIndex} className='flex flex-col gap-6'>
              {column.map((group, index) => (
                <div key={group.title ?? index} className='flex flex-col gap-2'>
                  {group.title && <Eyebrow className='mb-1 ml-3'>{group.title}</Eyebrow>}
                  <ul className='flex flex-col gap-1'>
                    {group.entries.map((entry) => (
                      <SubMenuEntryItem key={entry.href} {...entry} variant='desktop' onClick={handleClick} />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}

          {pack && <PackCard pack={pack} />}
        </div>

        {parent && (
          <div className='border-t border-papel-sombra/70 px-5 py-3'>
            <Link
              href={parent.href}
              onClick={handleClick}
              className='text-sm font-semibold text-fucsia-oscuro underline decoration-fucsia/30 underline-offset-4 transition-colors hover:decoration-fucsia focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fucsia'
            >
              Ver los {total} productos de {parent.label}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};
