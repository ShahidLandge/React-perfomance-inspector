/**
 * Reusable Card component for dashboard layout.
 * Provides consistent styling for content blocks.
 */

import { type ReactNode } from 'react';
import clsx from 'clsx';

interface CardProps {
  children: ReactNode;
  className?: string;
  /** Optional title for the card header */
  title?: string;
  /** Optional subtitle or description */
  subtitle?: string;
}

export function Card({ children, className, title, subtitle }: CardProps) {
  return (
    <div
      className={clsx(
        'rounded-lg border border-inspector-border bg-inspector-surface p-4 shadow-lg',
        className
      )}
    >
      {(title || subtitle) && (
        <div className="mb-4 border-b border-inspector-border pb-3">
          {title && (
            <h3 className="font-mono text-sm font-semibold text-white">
              {title}
            </h3>
          )}
          {subtitle && (
            <p className="mt-1 font-mono text-xs text-inspector-muted">
              {subtitle}
            </p>
          )}
        </div>
      )}
      {children}
    </div>
  );
}
