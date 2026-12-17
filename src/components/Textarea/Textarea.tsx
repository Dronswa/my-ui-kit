import { useId } from 'react'
import type { TextareaHTMLAttributes } from 'react'
import './Textarea.css'

type TextareaSize = 'sm' | 'md' | 'lg'

interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  helperText?: string
  error?: string
  size?: TextareaSize
  fullWidth?: boolean
}

export function Textarea({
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
}: TextareaProps) {
  const generatedId = useId()
  const textareaId = id ?? generatedId

  const textareaClasses = [
    'ui-textarea',
    `ui-textarea--${size}`,
    error ? 'ui-textarea--error' : '',
    disabled ? 'ui-textarea--disabled' : '',
    fullWidth ? 'ui-textarea--full-width' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const describedBy = [
    ariaDescribedBy,
    error ? `${textareaId}-error` : helperText ? `${textareaId}-helper` : '',
  ]
    .filter(Boolean)
    .join(' ') || undefined

  return (
    <div
      className={`ui-textarea-wrapper ${
        fullWidth ? 'ui-textarea-wrapper--full-width' : ''
      }`}
    >
      {label && (
        <label className="ui-textarea__label" htmlFor={textareaId}>
          {label}
        </label>
      )}

      <textarea
        {...props}
        id={textareaId}
        className={textareaClasses}
        disabled={disabled}
        aria-invalid={error ? true : ariaInvalid}
        aria-describedby={describedBy}
      />

      {error ? (
        <span id={`${textareaId}-error`} className="ui-textarea__error">
          {error}
        </span>
      ) : helperText ? (
        <span id={`${textareaId}-helper`} className="ui-textarea__helper">
          {helperText}
        </span>
      ) : null}
    </div>
  )
}