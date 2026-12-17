import { useId, type InputHTMLAttributes } from 'react'
import './Input.css'

type InputSize = 'sm' | 'md' | 'lg'

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string
  helperText?: string
  error?: string
  size?: InputSize
  fullWidth?: boolean
}

export function Input({
  label,
  helperText,
  error,
  size = 'md',
  fullWidth = false,
  disabled = false,
  className = '',
  id,
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  ...props
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  const inputClasses = [
    'ui-input',
    `ui-input--${size}`,
    error ? 'ui-input--error' : '',
    fullWidth ? 'ui-input--full-width' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const describedBy = [
    ariaDescribedBy,
    error ? `${inputId}-error` : helperText ? `${inputId}-helper` : '',
  ]
    .filter(Boolean)
    .join(' ') || undefined

  return (
    <div
      className={`ui-input-wrapper ${
        fullWidth ? 'ui-input-wrapper--full-width' : ''
      }`}
    >
      {label && (
        <label className="ui-input__label" htmlFor={inputId}>
          {label}
        </label>
      )}

      <input
        {...props}
        id={inputId}
        className={inputClasses}
        disabled={disabled}
        aria-invalid={error ? true : ariaInvalid}
        aria-describedby={describedBy}
      />

      {error ? (
        <span id={`${inputId}-error`} className="ui-input__error">
          {error}
        </span>
      ) : helperText ? (
        <span id={`${inputId}-helper`} className="ui-input__helper">
          {helperText}
        </span>
      ) : null}
    </div>
  )
}