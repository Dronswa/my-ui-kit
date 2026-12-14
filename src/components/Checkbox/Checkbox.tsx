import type { InputHTMLAttributes } from 'react'
import './Checkbox.css'

interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
  helperText?: string
}

export function Checkbox({
  label,
  helperText,
  disabled = false,
  className = '',
  id,
  ...props
}: CheckboxProps) {
  const checkboxId = id || props.name

  return (
    <div className={`ui-checkbox ${className}`}>
      <label
        className={`ui-checkbox__label ${
          disabled ? 'ui-checkbox__label--disabled' : ''
        }`}
        htmlFor={checkboxId}
      >
        <input
          {...props}
          id={checkboxId}
          type="checkbox"
          className="ui-checkbox__input"
          disabled={disabled}
        />

        {label && <span>{label}</span>}
      </label>

      {helperText && (
        <span className="ui-checkbox__helper">
          {helperText}
        </span>
      )}
    </div>
  )
}