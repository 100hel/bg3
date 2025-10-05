import type { ButtonHTMLAttributes } from 'react';

import { cn } from '@/utils/className';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  fullWidth?: boolean;
  className?: string;
  variant?: 'normal' | 'reverse';
  size?: 'medium' | 'small';
}

export default function Button({ children, className, fullWidth, variant, size, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={cn(
        'cursor-pointer rounded-md border-1 px-5 py-2 text-center text-lg transition-colors',
        'bg-button-background text-button-text hover:bg-button-background-hover',
        'border-button-text hover:border-button-border-hover',
        {
          'w-full': fullWidth,
          'bg-button-background-hover text-button-text hover:bg-button-background': variant === 'reverse',
          'px-2.5 py-0.5 text-sm': size === 'small',
        },
        className,
      )}
    >
      {children}
    </button>
  );
}
