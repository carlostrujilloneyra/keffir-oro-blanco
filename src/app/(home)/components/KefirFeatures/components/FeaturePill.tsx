import { forwardRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EASE_SUAVE } from '@/components/ui/Motion/Motion';
import { cn } from '@/lib/utils';
import type { Feature } from '../data/features';

type Props = {
  feature: Feature;
  active: boolean;
  tabId: string;
  panelId: string;
  onSelect: () => void;
  onKeyDown: React.KeyboardEventHandler<HTMLButtonElement>;
};

const LAYOUT_TRANSITION = { duration: 0.4, ease: EASE_SUAVE };

export const FeaturePill = forwardRef<HTMLButtonElement, Props>(
  ({ feature, active, tabId, panelId, onSelect, onKeyDown }, ref) => {
    const shouldReduceMotion = useReducedMotion();

    return (
      <motion.div
        layout={!shouldReduceMotion}
        transition={LAYOUT_TRANSITION}
        role='presentation'
        /* Radio inline y no `rounded-card`: motion solo corrige la deformación del radio
           durante la animación `layout` si está en `style`. */
        style={{ borderRadius: 12 }}
        /* Sobre papel en mobile y sobre el panel oscuro desde lg: la inactiva cambia de fondo para seguir viéndose. */
        className={cn(
          'backdrop-blur-md',
          active
            ? 'bg-papel-hueso text-tinta'
            : 'bg-tinta/80 text-papel hover:bg-tinta lg:bg-papel/10 lg:hover:bg-papel/20',
        )}
      >
        <button
          ref={ref}
          id={tabId}
          type='button'
          role='tab'
          aria-selected={active}
          aria-controls={panelId}
          tabIndex={active ? 0 : -1}
          onClick={onSelect}
          onKeyDown={onKeyDown}
          className='block min-h-11 w-full rounded-card px-4 py-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-miel'
        >
          <motion.span
            layout={shouldReduceMotion ? false : 'position'}
            transition={LAYOUT_TRANSITION}
            className={cn(
              'block font-display text-[17px] leading-6 tracking-tight',
              active ? 'font-semibold' : 'font-medium text-papel/85',
            )}
          >
            {feature.title}
          </motion.span>

          {active && (
            <motion.span
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
              className='mt-0.5 block text-balance pb-0.5 text-[15px] leading-[1.45] text-tinta-media'
            >
              {feature.description}
            </motion.span>
          )}
        </button>
      </motion.div>
    );
  },
);

FeaturePill.displayName = 'FeaturePill';
