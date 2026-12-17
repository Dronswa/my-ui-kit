import type { HTMLAttributes } from 'react'
import './Divider.css'

type DividerOrientation = 'horizontal' | 'vertical'
type DividerSpacing = 'none' | 'sm' | 'md' | 'lg'

interface DividerProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: DividerOrientation
  spacing?: DividerSpacing
}

export function Divider({
  orientation = 'horizontal',
  spacing = 'md',
  className = '',
  ...props
}: DividerProps) {
  const dividerClasses = [
    'ui-divider',
    `ui-divider--${orientation}`,
    `ui-divider--spacing-${spacing}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      {...props}
      className={dividerClasses}
      role="separator"
      aria-orientation={orientation}
    />
  )
}