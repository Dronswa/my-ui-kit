import { useEffect, useId, useRef, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import './Dropdown.css'

export interface DropdownItem {
  label: string
  value?: string
  disabled?: boolean
  divider?: boolean
  danger?: boolean
}

export interface DropdownProps {
  items: DropdownItem[]
  onSelect?: (value: string) => void
  trigger?: ReactNode
  placeholder?: string
  align?: 'left' | 'right'
  className?: string
}

export function Dropdown({
  items,
  onSelect,
  trigger,
  placeholder = 'Options',
  align = 'left',
  className = '',
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false)

  const dropdownRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const menuId = useId()

  useEffect(() => {
    if (!isOpen) return

    const firstItem = menuRef.current?.querySelector<HTMLButtonElement>(
      '[role="menuitem"]:not(:disabled)',
    )

    firstItem?.focus()

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  const handleSelect = (item: DropdownItem) => {
    if (item.disabled || item.divider || !item.value) return

    onSelect?.(item.value)
    setIsOpen(false)
    triggerRef.current?.focus()
  }

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const menuItems = Array.from(
      menuRef.current?.querySelectorAll<HTMLButtonElement>(
        '[role="menuitem"]:not(:disabled)',
      ) ?? [],
    )

    if (menuItems.length === 0) return

    const currentIndex = menuItems.indexOf(
      document.activeElement as HTMLButtonElement,
    )

    let nextIndex: number

    switch (event.key) {
      case 'ArrowDown':
        nextIndex = (currentIndex + 1) % menuItems.length
        break

      case 'ArrowUp':
        nextIndex =
          (currentIndex - 1 + menuItems.length) % menuItems.length
        break

      case 'Home':
        nextIndex = 0
        break

      case 'End':
        nextIndex = menuItems.length - 1
        break

      case 'Escape':
        event.preventDefault()
        event.stopPropagation()
        setIsOpen(false)
        triggerRef.current?.focus()
        return

      case 'Tab':
        setIsOpen(false)
        return

      default:
        return
    }

    event.preventDefault()
    menuItems[nextIndex].focus()
  }

  const handleTriggerKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
  ) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      setIsOpen(true)
    }
  }

  return (
    <div
      className={`ui-dropdown ${className}`}
      ref={dropdownRef}
    >
      <button
        ref={triggerRef}
        type="button"
        className="ui-dropdown__trigger"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((current) => !current)}
        onKeyDown={handleTriggerKeyDown}
      >
        {trigger ?? placeholder}

        <span
          className={`ui-dropdown__arrow ${
            isOpen ? 'ui-dropdown__arrow--open' : ''
          }`}
          aria-hidden="true"
        >
          {'\u25BE'}
        </span>
      </button>

      {isOpen && (
        <div
          ref={menuRef}
          id={menuId}
          className={`ui-dropdown__menu ui-dropdown__menu--${align}`}
          role="menu"
          aria-labelledby={undefined}
          onKeyDown={handleMenuKeyDown}
        >
          {items.map((item, index) => {
            if (item.divider) {
              return (
                <div
                  className="ui-dropdown__divider"
                  role="separator"
                  key={`divider-${index}`}
                />
              )
            }

            return (
              <button
                key={`${item.value ?? item.label}-${index}`}
                type="button"
                role="menuitem"
                className={`ui-dropdown__item ${
                  item.danger ? 'ui-dropdown__item--danger' : ''
                }`}
                disabled={item.disabled || !item.value}
                onClick={() => handleSelect(item)}
              >
                {item.label}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}