import { AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/Accordion/Accordion';
import { PRODUCT_ACCORDION_TRIGGER_CLASS } from './productAccordion';

interface UsageInstructionsProps {
  howToUse?: React.ReactNode;
}

export const UsageInstructions = ({ howToUse }: UsageInstructionsProps) => {
  if (!howToUse) return null;

  return (
    <AccordionItem value='usage'>
      <AccordionTrigger className={PRODUCT_ACCORDION_TRIGGER_CLASS}>Modo de uso</AccordionTrigger>

      <AccordionContent>
        <div className='flex flex-col gap-3 text-sm leading-relaxed text-tinta-media tablet:gap-4 tablet:text-base'>
          {howToUse}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};
