import type { InputHTMLAttributes } from 'react'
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
  ...props
}: SwitchProps) {
  const switchId = id || props.name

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
        />

        <span className="ui-switch__track" aria-hidden="true">
          <span className="ui-switch__thumb" />
        </span>

        {label && <span>{label}</span>}
      </label>

      {helperText && (
        <span className="ui-switch__helper">
          {helperText}
        </span>
      )}
    </div>
  )
}