import { cloneElement, isValidElement, useId } from 'react'
import type { HTMLAttributes, ReactElement, ReactNode } from 'react'
import './Tooltip.css'

type TooltipPosition = 'top' | 'bottom' | 'left' | 'right'

interface TooltipProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'content'> {
  content: ReactNode
  position?: TooltipPosition
  children: ReactNode
}

export function Tooltip({
  content,
  position = 'top',
  children,
  className = '',
  ...props
}: TooltipProps) {
  const tooltipId = useId()

  const tooltipClasses = [
    'ui-tooltip',
    `ui-tooltip--${position}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const child = isValidElement(children)
    ? children as ReactElement<HTMLAttributes<HTMLElement>>
    : null

  const existingDescribedBy = child?.props['aria-describedby']

  const accessibleChild = child
    ? cloneElement(child, {
        'aria-describedby': [
          existingDescribedBy,
          tooltipId,
        ]
          .filter(Boolean)
          .join(' '),
      })
    : children

  return (
    <span
      {...props}
      className={tooltipClasses}
    >
      {accessibleChild}

      <span
        id={tooltipId}
        className="ui-tooltip__content"
        role="tooltip"
      >
        {content}
      </span>
    </span>
  )
}