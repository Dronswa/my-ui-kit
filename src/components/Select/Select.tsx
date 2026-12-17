import { useId } from 'react'
import type { SelectHTMLAttributes } from 'react'
import './Select.css'

interface SelectOption {
  label: string
  value: string
  disabled?: boolean
}

interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?: string
  helperText?: string
  error?: string
  options: SelectOption[]
  fullWidth?: boolean
}

export function Select({
  label,
  helperText,
  error,
  options,
  fullWidth = false,
  disabled = false,
  className = '',
  id,
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  ...props
}: SelectProps) {
  const generatedId = useId()
  const selectId = id ?? generatedId

  const selectClasses = [
    'ui-select',
    error ? 'ui-select--error' : '',
    disabled ? 'ui-select--disabled' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const describedBy = [
    ariaDescribedBy,
    error ? `${selectId}-error` : helperText ? `${selectId}-helper` : '',
  ]
    .filter(Boolean)
    .join(' ') || undefined

  return (
    <div
      className={`ui-select-wrapper ${
        fullWidth ? 'ui-select-wrapper--full-width' : ''
      }`}
    >
      {label && (
        <label className="ui-select__label" htmlFor={selectId}>
          {label}
        </label>
      )}

      <select
        {...props}
        id={selectId}
        className={selectClasses}
        disabled={disabled}
        aria-invalid={error ? true : ariaInvalid}
        aria-describedby={describedBy}
      >
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </option>
        ))}
      </select>

      {error ? (
        <span id={`${selectId}-error`} className="ui-select__error">
          {error}
        </span>
      ) : helperText ? (
        <span id={`${selectId}-helper`} className="ui-select__helper">
          {helperText}
        </span>
      ) : null}
    </div>
  )
}