import { FilterIcon } from '@/shared/assets/icons';
import { cn } from '@/shared/utils/cn';
import type { ComponentProps } from 'react';

const FilterButton = ({ className, ...props }: ComponentProps<'button'>) => {
  return (
    <button
      type="button"
      aria-label="필터"
      aria-haspopup="dialog"
      className={cn(
        'flex size-9 shrink-0 items-center justify-center rounded-full bg-surface text-icon-default inset-ring inset-ring-(--border-default)',
        className,
      )}
      {...props}
    >
      <FilterIcon className="size-5" aria-hidden />
    </button>
  );
};

export default FilterButton;
