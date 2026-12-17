import './Progress.css'

export type ProgressVariant = 'primary' | 'success' | 'warning' | 'danger'
export type ProgressSize = 'sm' | 'md' | 'lg'

export interface ProgressProps {
  value: number
  max?: number
  variant?: ProgressVariant
  size?: ProgressSize
  showValue?: boolean
  label?: string
  ariaLabel?: string
  animated?: boolean
  className?: string
}

export function Progress({
  value,
  max = 100,
  variant = 'primary',
  size = 'md',
  showValue = false,
  label,
  ariaLabel,
  animated = false,
  className = '',
}: ProgressProps) {
  const safeMax = Number.isFinite(max) && max > 0 ? max : 100
  const safeValue = Number.isFinite(value) ? value : 0

  const percentage = Math.min(
    100,
    Math.max(0, (safeValue / safeMax) * 100),
  )

  const displayedValue = Math.round(percentage)

  return (
    <div className={`ui-progress-wrapper ${className}`}>
      {(label || showValue) && (
        <div className="ui-progress__header">
          {label && (
            <span className="ui-progress__label">
              {label}
            </span>
          )}

          {showValue && (
            <span className="ui-progress__value">
              {displayedValue}%
            </span>
          )}
        </div>
      )}

      <div
        className={`ui-progress ui-progress--${size}`}
        role="progressbar"
        aria-label={ariaLabel ?? label ?? 'Progress'}
        aria-valuenow={displayedValue}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`ui-progress__bar ui-progress__bar--${variant} ${
            animated ? 'ui-progress__bar--animated' : ''
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}