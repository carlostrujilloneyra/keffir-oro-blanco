import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { IconButton } from '@/components/ui/IconButton/IconButton';

type Props = {
  activeIndex: number;
  total: number;
  paused: boolean;
  userPaused: boolean;
  onTogglePause: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onAutoAdvance: () => void;
};

const pad = (value: number) => String(value).padStart(2, '0');

export const CarouselControls = ({
  activeIndex,
  total,
  paused,
  userPaused,
  onTogglePause,
  onPrevious,
  onNext,
  onAutoAdvance,
}: Props) => (
  /* Todo a la izquierda, junto al contador: nada queda encima del producto. */
  <div className='flex flex-wrap items-center gap-x-6 gap-y-3 px-6 tablet:px-10 lg:px-0'>
    <div aria-hidden className='flex items-center gap-3 font-display text-sm font-semibold text-papel'>
      <span className='tabular-nums'>{pad(activeIndex + 1)}</span>
      <span className='h-0.5 w-24 overflow-hidden rounded-full bg-papel/25'>
        {/* Único temporizador del autoplay. Sin animación (reduced motion) no hay autoplay y la barra indica la posición. */}
        <span
          key={activeIndex}
          onAnimationEnd={onAutoAdvance}
          style={{
            transform: `scaleX(${(activeIndex + 1) / total})`,
            animationPlayState: paused ? 'paused' : 'running',
          }}
          className='block h-full origin-left bg-miel motion-safe:animate-hero-progress'
        />
      </span>
      <span className='tabular-nums'>{pad(total)}</span>
    </div>

    <div className='flex items-center gap-2'>
      <IconButton
        variant='glass'
        aria-label={userPaused ? 'Reanudar carrusel' : 'Pausar carrusel'}
        onClick={onTogglePause}
        onPointerDown={(e) => e.stopPropagation()}
        className='motion-reduce:hidden'
      >
        {userPaused ? <Play className='h-5 w-5' /> : <Pause className='h-5 w-5' />}
      </IconButton>
      <IconButton variant='glass' aria-label='Sabor anterior' onClick={onPrevious}>
        <ChevronLeft className='h-5 w-5' />
      </IconButton>
      <IconButton variant='glass' aria-label='Sabor siguiente' onClick={onNext}>
        <ChevronRight className='h-5 w-5' />
      </IconButton>
    </div>
  </div>
);
