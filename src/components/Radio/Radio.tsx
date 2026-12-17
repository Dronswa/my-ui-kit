import { useId, type InputHTMLAttributes } from 'react'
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
  'aria-describedby': ariaDescribedBy,
  ...props
}: RadioProps) {
  const generatedId = useId()
  const radioId = id ?? generatedId
  const helperId = `${radioId}-helper`

  const describedBy = [
    ariaDescribedBy,
    helperText ? helperId : '',
  ]
    .filter(Boolean)
    .join(' ') || undefined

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
          aria-describedby={describedBy}
        />

        {label && <span>{label}</span>}
      </label>

      {helperText && (
        <span id={helperId} className="ui-radio__helper">
          {helperText}
        </span>
      )}
    </div>
  )
}