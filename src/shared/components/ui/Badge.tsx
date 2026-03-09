/**
 * Badge component for status indicators and counts.
 */

import clsx from 'clsx';

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-inspector-border text-inspector-muted',
  success: 'bg-inspector-success/20 text-inspector-success',
  warning: 'bg-inspector-warning/20 text-inspector-warning',
  danger: 'bg-inspector-danger/20 text-inspector-danger',
};

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded px-2 py-0.5 font-mono text-xs font-medium',
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
