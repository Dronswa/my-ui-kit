import { useId, type InputHTMLAttributes } from 'react'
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
  'aria-describedby': ariaDescribedBy,
  ...props
}: CheckboxProps) {
  const generatedId = useId()
  const checkboxId = id ?? generatedId
  const helperId = `${checkboxId}-helper`

  const describedBy = [
    ariaDescribedBy,
    helperText ? helperId : '',
  ]
    .filter(Boolean)
    .join(' ') || undefined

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
          aria-describedby={describedBy}
        />

        {label && <span>{label}</span>}
      </label>

      {helperText && (
        <span id={helperId} className="ui-checkbox__helper">
          {helperText}
        </span>
      )}
    </div>
  )
}