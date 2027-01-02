import { BackIcon, CloseIcon, SearchIcon } from '@/shared/assets/icons';
import { cn } from '@/shared/utils/cn';
import type { ComponentProps } from 'react';

const ICONS = {
  back: { Icon: BackIcon, label: '뒤로 가기' },
  close: { Icon: CloseIcon, label: '닫기' },
  search: { Icon: SearchIcon, label: '검색' },
};

type IconButtonVariant = 'circle' | 'plain';

interface IconButtonProps extends Omit<ComponentProps<'button'>, 'children'> {
  icon: keyof typeof ICONS;
  variant?: IconButtonVariant;
}

const ICON_BUTTON_VARIANT: Record<IconButtonVariant, string> = {
  circle: 'bg-surface',
  plain: 'bg-transparent',
};

const IconButton = ({
  icon,
  variant = 'plain',
  className,
  ...props
}: IconButtonProps) => {
  const { Icon, label } = ICONS[icon];
  return (
    <button
      type="button"
      aria-label={label}
      className={cn(
        'flex size-11 shrink-0 items-center justify-center rounded-full text-icon-default',
        ICON_BUTTON_VARIANT[variant],
        className,
      )}
      {...props}
    >
      <Icon className="size-6" aria-hidden />
    </button>
  );
};

export default IconButton;
