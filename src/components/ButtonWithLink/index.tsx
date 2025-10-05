import Link from 'next/link';

import type { ButtonProps } from '@/components/Button';
import Button from '@/components/Button';
import { cn } from '@/utils/className';

interface Props extends ButtonProps {
  href: string;
}

export default function ButtonWithLink({ href, ...props }: Props) {
  return (
    <Link
      href={href}
      className={cn({
        'w-full': props.fullWidth,
      })}
    >
      <Button {...props} />
    </Link>
  );
}
