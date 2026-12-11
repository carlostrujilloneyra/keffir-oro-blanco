import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { WHATSAPP_URL } from '@/lib/site';
import { WhatsAppIcon } from '@/components/ui/icons';
import { Button } from '@/components/ui/Button/Button';

type Props = {
  className?: string;
  onClick?: () => void;
};

/* CTA principal de compra del header (desktop) y del menú mobile. */
export const WhatsAppOrderButton = ({ className, onClick }: Props) => (
  <Button asChild variant='primary' className={className}>
    <Link href={WHATSAPP_URL} target='_blank' rel='noopener noreferrer' onClick={onClick}>
      <WhatsAppIcon className='h-5 w-5' />
      Pedir por WhatsApp
      <ArrowUpRight className='h-4 w-4' />
    </Link>
  </Button>
);
