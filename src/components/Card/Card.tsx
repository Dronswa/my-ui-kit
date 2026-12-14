import type { HTMLAttributes } from 'react'
import './Card.css'

type CardVariant = 'default' | 'outlined' | 'elevated'
type CardPadding = 'none' | 'sm' | 'md' | 'lg'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant
  padding?: CardPadding
  shadow?: boolean
  border?: boolean
}

export function Card({
  variant = 'default',
  padding = 'md',
  shadow = false,
  border = true,
  className = '',
  children,
  ...props
}: CardProps) {
  const cardClasses = [
    'ui-card',
    `ui-card--${variant}`,
    `ui-card--padding-${padding}`,
    shadow ? 'ui-card--shadow' : '',
    border ? 'ui-card--border' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={cardClasses} {...props}>
      {children}
    </div>
  )
}