import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import type { MouseEvent, ReactNode } from 'react'
import './Modal.css'

type ModalSize = 'sm' | 'md' | 'lg'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: ReactNode
  size?: ModalSize
  closeOnOverlayClick?: boolean
  showCloseButton?: boolean
}

const focusableSelector = [
  'a[href]',
  'area[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
  '[contenteditable="true"]',
].join(', ')

export function Modal({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  closeOnOverlayClick = true,
  showCloseButton = true,
}: ModalProps) {
  const modalId = useId()
const modalRef = useRef<HTMLDivElement>(null)
const onCloseRef = useRef(onClose)

useEffect(() => {
  onCloseRef.current = onClose
}, [onClose])

  useEffect(() => {
    if (!isOpen) return

    const previousActiveElement = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    const previousPaddingRight = document.body.style.paddingRight

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth

    document.body.style.overflow = 'hidden'

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }

    modalRef.current?.focus()

    const getFocusableElements = () => {
      const elements = modalRef.current?.querySelectorAll<HTMLElement>(
        focusableSelector,
      )

      return Array.from(elements ?? []).filter(
        (element) =>
          element.getAttribute('aria-hidden') !== 'true' &&
          element.getClientRects().length > 0,
      )
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
        return
      }

      if (event.key !== 'Tab') return

      const focusableElements = getFocusableElements()

      if (focusableElements.length === 0) {
        event.preventDefault()
        modalRef.current?.focus()
        return
      }

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]
      const activeElement = document.activeElement

      if (
        event.shiftKey &&
        (activeElement === firstElement ||
          !modalRef.current?.contains(activeElement))
      ) {
        event.preventDefault()
        lastElement.focus()
      } else if (
        !event.shiftKey &&
        (activeElement === lastElement ||
          !modalRef.current?.contains(activeElement))
      ) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)

      document.body.style.overflow = previousOverflow
      document.body.style.paddingRight = previousPaddingRight

      if (previousActiveElement?.isConnected) {
        previousActiveElement.focus()
      }
    }
  }, [isOpen])

  if (!isOpen) {
    return null
  }

  const modalClasses = [
    'ui-modal',
    `ui-modal--${size}`,
  ].join(' ')

  const handleOverlayClick = (event: MouseEvent<HTMLDivElement>) => {
    if (
      closeOnOverlayClick &&
      event.target === event.currentTarget
    ) {
      onClose()
    }
  }

  return createPortal(
    <div
      className="ui-modal-overlay"
      onMouseDown={handleOverlayClick}
    >
      <div
        ref={modalRef}
        className={modalClasses}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? `${modalId}-title` : undefined}
        aria-label={title ? undefined : 'Modal dialog'}
        tabIndex={-1}
      >
        {(title || showCloseButton) && (
          <div className="ui-modal__header">
            {title && (
              <h2
                id={`${modalId}-title`}
                className="ui-modal__title"
              >
                {title}
              </h2>
            )}

            {showCloseButton && (
              <button
                type="button"
                className="ui-modal__close"
                onClick={onClose}
                aria-label="Close modal"
              >
                {'\u00D7'}
              </button>
            )}
          </div>
        )}

        <div className="ui-modal__body">
          {children}
        </div>
      </div>
    </div>,
    document.body,
  )
}