import { DownIcon } from '@/shared/assets/icons';
import { cn } from '@/shared/utils/cn';
import type { ComponentProps } from 'react';

type ChipVariant = 'filter' | 'select';

interface ChipProps extends ComponentProps<'button'> {
  variant: ChipVariant;
  isSelected?: boolean;
}

const CHIP_VARIANT: Record<ChipVariant, string> = {
  filter:
    'min-h-9 inset-ring inset-ring-(--border-default) bg-surface py-1 pr-2 pl-3 gap-1',
  select: 'px-3 py-2 bg-default',
};

const Chip = ({
  variant,
  isSelected = false,
  children,
  className,
  ...props
}: ChipProps) => {
  return (
    <button
      type="button"
      aria-pressed={variant === 'select' ? isSelected : undefined}
      aria-haspopup={variant === 'filter' ? 'dialog' : undefined}
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full text-b2-medium whitespace-nowrap text-label',
        CHIP_VARIANT[variant],
        isSelected && 'bg-selected text-inverse inset-ring-0',
        className,
      )}
      {...props}
    >
      {children}
      {variant === 'filter' && <DownIcon className="size-4" aria-hidden />}
    </button>
  );
};

export default Chip;
