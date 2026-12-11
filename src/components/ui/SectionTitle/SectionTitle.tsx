import { cn } from '@/lib/utils';

/* Mobile → desktop. `lg-stepped` sube en tres pasos para no ocupar tanto en mobile. */
const SIZE_CLASS = {
  md: 'text-3xl lg:text-4xl',
  lg: 'text-4xl lg:text-5xl',
  'lg-stepped': 'text-3xl tablet:text-4xl lg:text-5xl',
  xl: 'text-3xl tablet:text-4xl lg:text-6xl',
} as const;

type Props = {
  children: React.ReactNode;
  size: keyof typeof SIZE_CLASS;
  id?: string;
  as?: 'h1' | 'h2';
  className?: string;
};

/* Título de sección sobre papel. Va junto a un <Eyebrow> como hermano, no dentro: así
   `Stagger` los sigue animando por separado. */
export const SectionTitle = ({ children, size, id, as: Heading = 'h2', className }: Props) => (
  <Heading
    id={id}
    /* El leading va después del tamaño: twMerge descarta un leading anterior a `text-*`. */
    className={cn(
      'font-display font-semibold tracking-tight text-tinta',
      SIZE_CLASS[size],
      'leading-[1.05]',
      className,
    )}
  >
    {children}
  </Heading>
);
