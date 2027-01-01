import { cn } from '@/shared/utils/cn';

const BADGE_STYLE = {
  onImage: 'bg-status-neutral text-inverse',
  mint: 'bg-mint-subtle text-mint-text',
  orange: 'bg-orange-subtle text-orange-text',
  main: 'bg-main-subtle text-main-text',
  muted: 'bg-status-neutral-subtle text-tertiary',
} as const;

type BadgeVariant = keyof typeof BADGE_STYLE;

interface BadgeProps {
  variant: BadgeVariant;
  children: string;
  className?: string;
}

const Badge = ({ variant, children, className }: BadgeProps) => {
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center rounded-full px-2 py-0.5 text-b2-medium whitespace-nowrap',
        BADGE_STYLE[variant],
        className,
      )}
    >
      {children}
    </span>
  );
};

export default Badge;
