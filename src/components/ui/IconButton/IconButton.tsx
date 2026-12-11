import { cn } from '@/lib/utils';

const VARIANT = {
  /* Sobre foto o video (hero): vidrio oscuro con borde claro para separarse de la imagen. */
  glass: 'bg-tinta/55 ring-1 ring-inset ring-papel/15 hover:bg-tinta/70',
  /* Sobre papel en mobile (oscuro) y sobre un panel oscuro desde lg (claro). */
  'glass-adaptive': 'bg-tinta/80 hover:bg-tinta lg:bg-papel/10 lg:hover:bg-papel/20',
} as const;

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant: keyof typeof VARIANT;
  /* Sin texto visible: el nombre accesible es obligatorio. */
  'aria-label': string;
}

/* Botón cuadrado de 44px solo con ícono (flechas, pausa) para controles de carrusel. */
export const IconButton = ({ variant, className, type = 'button', ...props }: IconButtonProps) => (
  <button
    type={type}
    className={cn(
      'flex h-11 w-11 items-center justify-center rounded-button text-papel backdrop-blur-md transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-miel active:scale-90 disabled:pointer-events-none disabled:opacity-40',
      VARIANT[variant],
      className,
    )}
    {...props}
  />
);
