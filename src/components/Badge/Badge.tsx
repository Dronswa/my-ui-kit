import type { HTMLAttributes } from 'react'
import './Badge.css'

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

export function Badge({
  variant = 'default',
  className = '',
  children,
  ...props
}: BadgeProps) {
  const badgeClasses = [
    'ui-badge',
    `ui-badge--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <span className={badgeClasses} {...props}>
      {children}
    </span>
  )
}