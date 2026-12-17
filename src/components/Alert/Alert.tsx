import { useState } from 'react'
import type { HTMLAttributes } from 'react'
import './Alert.css'

type AlertVariant = 'info' | 'success' | 'warning' | 'danger'

interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  variant?: AlertVariant
  title?: string
  dismissible?: boolean
  onClose?: () => void
}

const alertIcons: Record<AlertVariant, string> = {
  info: 'i',
  success: '\u2713',
  warning: '!',
  danger: '\u00D7',
}

export function Alert({
  variant = 'info',
  title,
  dismissible = false,
  onClose,
  children,
  className = '',
  ...props
}: AlertProps) {
  const [visible, setVisible] = useState(true)

  if (!visible) {
    return null
  }

  const alertClasses = [
    'ui-alert',
    `ui-alert--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const handleClose = () => {
    setVisible(false)
    onClose?.()
  }

  return (
    <div
      {...props}
      className={alertClasses}
      role={variant === 'danger' ? 'alert' : 'status'}
    >
      <span className="ui-alert__icon" aria-hidden="true">
        {alertIcons[variant]}
      </span>

      <div className="ui-alert__content">
        {title && (
          <div className="ui-alert__title">
            {title}
          </div>
        )}

        <div className="ui-alert__message">
          {children}
        </div>
      </div>

      {dismissible && (
        <button
          type="button"
          className="ui-alert__close"
          onClick={handleClose}
          aria-label="Close alert"
        >
          {'\u00D7'}
        </button>
      )}
    </div>
  )
}