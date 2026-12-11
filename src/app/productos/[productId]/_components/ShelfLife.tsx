import { AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/Accordion/Accordion';
import { PRODUCT_ACCORDION_TRIGGER_CLASS } from './productAccordion';

import { Clock } from 'lucide-react';

interface ShelfLifeProps {
  shelfLife?: string;
}

export const ShelfLife = ({ shelfLife }: ShelfLifeProps) => {
  if (!shelfLife) return null;

  return (
    <AccordionItem value='shelf-life'>
      <AccordionTrigger className={PRODUCT_ACCORDION_TRIGGER_CLASS}>Tiempo de vida</AccordionTrigger>

      <AccordionContent>
        <div className='flex items-center gap-2 text-tinta-media tablet:gap-3'>
          <Clock className='h-4 w-4 shrink-0 text-fucsia tablet:h-5 tablet:w-5' />
          <span className='text-sm font-medium tablet:text-base'>{shelfLife}</span>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};
