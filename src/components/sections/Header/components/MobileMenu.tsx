import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'motion/react';
import { ChevronDown, X } from 'lucide-react';
import { NAV_ITEMS, SUB_MENUS, type NavSlug } from '@/components/sections/Header/data/navItems';
import { Eyebrow } from '@/components/ui/Eyebrow/Eyebrow';
import { cn } from '@/lib/utils';
import { PackCard } from '@/features/products/components/PackCard';
import { SubMenuEntryItem } from './SubMenuEntryItem';
import { WhatsAppOrderButton } from './WhatsAppOrderButton';

type Props = {
  open: boolean;
  onClose: () => void;
  /* Botón que abrió el menú: recibe el foco al cerrar. */
  returnFocusRef: React.RefObject<HTMLElement>;
};

const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/* Tab y Shift+Tab dan la vuelta dentro del panel (aria-modal): el foco no sale a la página de atrás. */
const trapFocus = (e: KeyboardEvent, container: HTMLElement) => {
  /* Los submenús cerrados quedan `invisible`: sus enlaces no cuentan. */
  const focusables = [...container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)].filter(
    (el) => getComputedStyle(el).visibility !== 'hidden',
  );
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (!first || !last) return;

  const isOutside = !container.contains(document.activeElement);
  if (e.shiftKey && (document.activeElement === first || isOutside)) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && (document.activeElement === last || isOutside)) {
    e.preventDefault();
    first.focus();
  }
};

const overlayVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const panelVariants: Variants = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: {
      type: 'spring',
      stiffness: 400,
      damping: 34,
      when: 'beforeChildren',
      delayChildren: 0.05,
      staggerChildren: 0.045,
    },
  },
  exit: { x: '100%', transition: { duration: 0.2, ease: 'easeIn' } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: 24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.28, ease: 'easeOut' } },
};

export const MobileMenu = ({ open, onClose, returnFocusRef }: Props) => {
  const [expandedSlug, setExpandedSlug] = useState<NavSlug | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const panel: Variants = shouldReduceMotion
    ? { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { when: 'beforeChildren' } }, exit: { opacity: 0 } }
    : panelVariants;
  const item: Variants = shouldReduceMotion ? { hidden: { opacity: 0 }, visible: { opacity: 1 } } : itemVariants;

  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  /* Todo cierre pasa por aquí: el menú vuelve a abrir con las categorías plegadas. */
  const handleClose = useCallback(() => {
    setExpandedSlug(null);
    onClose();
  }, [onClose]);

  /* Al abrir: bloquea el scroll y lleva el foco al panel. Al cerrar: lo devuelve al botón que lo abrió. */
  useEffect(() => {
    if (!open) return;
    const returnFocusTarget = returnFocusRef.current;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = '';
      returnFocusTarget?.focus();
    };
  }, [open, returnFocusRef]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      else if (e.key === 'Tab' && panelRef.current) trapFocus(e, panelRef.current);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, handleClose]);

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.button
            key='overlay'
            type='button'
            aria-label='Cerrar menú'
            onClick={handleClose}
            variants={overlayVariants}
            initial='hidden'
            animate='visible'
            exit='hidden'
            transition={{ duration: 0.25 }}
            className='fixed inset-0 z-50 bg-tinta/50 backdrop-blur-sm lg:hidden'
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          /* Panel modal, no contenido tangencial: <div role='dialog'>, no <aside>. */
          <motion.div
            key='panel'
            ref={panelRef}
            variants={panel}
            initial='hidden'
            animate='visible'
            exit='exit'
            role='dialog'
            aria-modal='true'
            aria-label='Menú de navegación'
            className='fixed right-0 top-0 z-50 flex h-full w-[86%] max-w-sm flex-col bg-papel lg:hidden'
          >
            <motion.div
              variants={item}
              className='flex items-center justify-between border-b border-papel-sombra/60 px-6 py-5'
            >
              <span className='text-sm font-semibold text-tinta-suave'>Menú</span>
              <button
                ref={closeButtonRef}
                type='button'
                onClick={handleClose}
                aria-label='Cerrar menú'
                className='flex h-11 w-11 items-center justify-center rounded-full text-tinta transition-colors hover:bg-papel-hueso'
              >
                <X className='h-6 w-6' />
              </button>
            </motion.div>

            <nav aria-label='Principal (móvil)' className='flex-1 overflow-y-auto px-4 py-4'>
              <ul>
                {NAV_ITEMS.map(({ label, href, slug }) => {
                  const isOpen = expandedSlug === slug;
                  const subMenu = SUB_MENUS[slug];
                  const hasSub = subMenu.groups.some((group) => group.entries.length > 0);

                  return (
                    <motion.li key={slug} variants={item} className='border-b border-papel-sombra/50'>
                      {hasSub ? (
                        /* Con submenú: el tap NO navega, solo abre/cierra (evita salir sin querer). */
                        <button
                          type='button'
                          onClick={() => setExpandedSlug(isOpen ? null : slug)}
                          aria-expanded={isOpen}
                          aria-label={`Ver ${label}`}
                          className='flex w-full items-center justify-between gap-2 py-4 text-left'
                        >
                          <span className='font-display text-lg font-semibold text-tinta'>{label}</span>
                          <span className='flex h-10 w-10 items-center justify-center rounded-full text-tinta'>
                            <ChevronDown
                              className={cn('h-5 w-5 transition-transform duration-300', isOpen && 'rotate-180')}
                            />
                          </span>
                        </button>
                      ) : (
                        <Link
                          href={href}
                          onClick={handleClose}
                          className='block py-4 font-display text-lg font-semibold text-tinta'
                        >
                          {label}
                        </Link>
                      )}

                      {hasSub && (
                        <div
                          className={cn(
                            /* `invisible` al plegar: los enlaces ocultos salen del orden de Tab. La visibilidad
                               también transiciona, así que cambia recién al final del pliegue. */
                            'grid transition-[grid-template-rows,visibility] duration-300 ease-in-out',
                            isOpen ? 'grid-rows-[1fr]' : 'invisible grid-rows-[0fr]',
                          )}
                        >
                          <div className='overflow-hidden pb-3'>
                            {/* Enlace explícito a la categoría (la navegación intencional). */}
                            <Link
                              href={href}
                              onClick={handleClose}
                              className='block rounded-chip px-2 py-2.5 text-sm font-semibold text-fucsia-oscuro underline decoration-fucsia/30 underline-offset-4'
                            >
                              Ver los {subMenu.total} productos de {label}
                            </Link>

                            {subMenu.groups.map((group, groupIndex) => (
                              <div key={group.title ?? groupIndex} className='mt-2'>
                                {group.title && <Eyebrow className='mb-1 ml-2'>{group.title}</Eyebrow>}
                                <ul>
                                  {group.entries.map((entry) => (
                                    <SubMenuEntryItem
                                      key={entry.href}
                                      {...entry}
                                      variant='mobile'
                                      onClick={handleClose}
                                    />
                                  ))}
                                </ul>
                              </div>
                            ))}

                            {subMenu.pack && (
                              <div className='mt-3'>
                                <PackCard pack={subMenu.pack} onSelect={handleClose} />
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <motion.div variants={item} className='border-t border-papel-sombra/60 p-4'>
              <WhatsAppOrderButton className='w-full py-3' onClick={handleClose} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
