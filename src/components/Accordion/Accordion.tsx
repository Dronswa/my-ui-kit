import { useId, useState } from 'react'
import type { ReactNode } from 'react'
import './Accordion.css'

export interface AccordionItem {
  value: string
  title: string
  content: ReactNode
  disabled?: boolean
}

export interface AccordionProps {
  items: AccordionItem[]
  allowMultiple?: boolean
  defaultOpenItems?: string[]
  variant?: 'default' | 'bordered'
  className?: string
}

export function Accordion({
  items,
  allowMultiple = false,
  defaultOpenItems = [],
  variant = 'default',
  className = '',
}: AccordionProps) {
  const id = useId()
  const [openItems, setOpenItems] = useState<string[]>(defaultOpenItems)

  const toggleItem = (value: string) => {
    setOpenItems((current) => {
      const isOpen = current.includes(value)

      if (isOpen) {
        return current.filter((item) => item !== value)
      }

      if (allowMultiple) {
        return [...current, value]
      }

      return [value]
    })
  }

  return (
    <div className={`ui-accordion ui-accordion--${variant} ${className}`}>
      {items.map((item, index) => {
        const isOpen = openItems.includes(item.value)
        const triggerId = `${id}-trigger-${index}`
        const panelId = `${id}-panel-${index}`

        return (
          <div
            className={`ui-accordion__item ${
              isOpen ? 'ui-accordion__item--open' : ''
            } ${item.disabled ? 'ui-accordion__item--disabled' : ''}`}
            key={item.value}
          >
            <h3 className="ui-accordion__heading">
              <button
                className="ui-accordion__trigger"
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                disabled={item.disabled}
                onClick={() => toggleItem(item.value)}
              >
                <span className="ui-accordion__title">{item.title}</span>

                <span
                  className="ui-accordion__icon"
                  aria-hidden="true"
                >
                  {isOpen ? '\u2212' : '+'}
                </span>
              </button>
            </h3>

            <div
              className="ui-accordion__panel"
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
            >
              <div className="ui-accordion__content">
                {item.content}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}