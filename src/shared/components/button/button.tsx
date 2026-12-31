import type { ComponentProps } from 'react';

import { cn } from '@/shared/utils/cn';

type ButtonSize = 'md' | 'lg';
type ButtonVariant = 'primary' | 'secondary';

interface ButtonProps extends ComponentProps<'button'> {
  size?: ButtonSize;
  variant?: ButtonVariant;
}

const BUTTON_SIZE: Record<ButtonSize, string> = {
  md: 'min-h-11 text-b2-bold',
  lg: 'min-h-13 text-t2',
};

const BUTTON_VARIANT: Record<ButtonVariant, string> = {
  primary: 'bg-main-fill text-main-on-fill active:bg-main-pressed',
  secondary:
    'bg-surface text-label active:bg-main-subtle inset-ring inset-ring-(--border-strong) disabled:inset-ring-0',
};

const Button = ({
  size = 'md',
  variant = 'primary',
  type = 'button',
  children,
  className,
  ...props
}: ButtonProps) => {
  return (
    <button
      type={type}
      className={cn(
        'flex items-center justify-center rounded-md px-6 py-3 disabled:cursor-not-allowed disabled:bg-muted disabled:text-disabled',
        BUTTON_SIZE[size],
        BUTTON_VARIANT[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
