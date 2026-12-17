import { useEffect } from 'react'
import type { ReactNode } from 'react'
import './Toast.css'

export type ToastVariant = 'info' | 'success' | 'warning' | 'danger'

export type ToastPosition =
  | 'top-right'
  | 'top-left'
  | 'bottom-right'
  | 'bottom-left'

export interface ToastItem {
  id: string
  message: ReactNode
  title?: string
  variant?: ToastVariant
  duration?: number
}

interface ToastProps {
  toast: ToastItem
  onClose: (id: string) => void
}

interface ToastContainerProps {
  toasts: ToastItem[]
  position?: ToastPosition
  onClose: (id: string) => void
}

const toastIcons: Record<ToastVariant, string> = {
  info: 'i',
  success: '\u2713',
  warning: '!',
  danger: '\u00D7',
}

function Toast({ toast, onClose }: ToastProps) {
  const {
    id,
    message,
    title,
    variant = 'info',
    duration = 3000,
  } = toast

  useEffect(() => {
    if (duration <= 0) return

    const timer = window.setTimeout(() => {
      onClose(id)
    }, duration)

    return () => window.clearTimeout(timer)
  }, [duration, id, onClose])

  return (
    <div
      className={`ui-toast ui-toast--${variant}`}
      role={variant === 'danger' ? 'alert' : 'status'}
    >
      <span className="ui-toast__icon" aria-hidden="true">
        {toastIcons[variant]}
      </span>

      <div className="ui-toast__content">
        {title && (
          <div className="ui-toast__title">
            {title}
          </div>
        )}

        <div className="ui-toast__message">
          {message}
        </div>
      </div>

      <button
        type="button"
        className="ui-toast__close"
        onClick={() => onClose(id)}
        aria-label="Close notification"
      >
        {'\u00D7'}
      </button>
    </div>
  )
}

export function ToastContainer({
  toasts,
  position = 'top-right',
  onClose,
}: ToastContainerProps) {
  if (toasts.length === 0) return null

  return (
    <div
      className={`ui-toast-container ui-toast-container--${position}`}
    >
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          toast={toast}
          onClose={onClose}
        />
      ))}
    </div>
  )
}