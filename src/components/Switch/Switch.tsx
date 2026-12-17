import { useId, type InputHTMLAttributes } from 'react'
import './Switch.css'

interface SwitchProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
  helperText?: string
}

export function Switch({
  label,
  helperText,
  disabled = false,
  className = '',
  id,
  'aria-describedby': ariaDescribedBy,
  ...props
}: SwitchProps) {
  const generatedId = useId()
  const switchId = id ?? generatedId
  const helperId = `${switchId}-helper`

  const describedBy = [
    ariaDescribedBy,
    helperText ? helperId : '',
  ]
    .filter(Boolean)
    .join(' ') || undefined

  return (
    <div className={`ui-switch ${className}`}>
      <label
        className={`ui-switch__label ${
          disabled ? 'ui-switch__label--disabled' : ''
        }`}
        htmlFor={switchId}
      >
        <input
          {...props}
          id={switchId}
          type="checkbox"
          role="switch"
          className="ui-switch__input"
          disabled={disabled}
          aria-describedby={describedBy}
        />

        <span className="ui-switch__track" aria-hidden="true">
          <span className="ui-switch__thumb" />
        </span>

        {label && <span>{label}</span>}
      </label>

      {helperText && (
        <span id={helperId} className="ui-switch__helper">
          {helperText}
        </span>
      )}
    </div>
  )
}