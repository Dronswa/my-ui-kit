import type { InputHTMLAttributes } from 'react'
import './Radio.css'

interface RadioProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
  helperText?: string
}

export function Radio({
  label,
  helperText,
  disabled = false,
  className = '',
  id,
  ...props
}: RadioProps) {
  const radioId = id || props.name

  return (
    <div className={`ui-radio ${className}`}>
      <label
        className={`ui-radio__label ${
          disabled ? 'ui-radio__label--disabled' : ''
        }`}
        htmlFor={radioId}
      >
        <input
          {...props}
          id={radioId}
          type="radio"
          className="ui-radio__input"
          disabled={disabled}
        />

        {label && <span>{label}</span>}
      </label>

      {helperText && (
        <span className="ui-radio__helper">
          {helperText}
        </span>
      )}
    </div>
  )
}