import { useId, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import './Tabs.css'

export interface TabItem {
  label: string
  value: string
  content: ReactNode
  disabled?: boolean
}

type TabsVariant = 'line' | 'enclosed'

interface TabsProps {
  tabs: TabItem[]
  defaultValue?: string
  value?: string
  onChange?: (value: string) => void
  variant?: TabsVariant
  className?: string
}

export function Tabs({
  tabs,
  defaultValue,
  value,
  onChange,
  variant = 'line',
  className = '',
}: TabsProps) {
  const id = useId()

  const firstAvailableTab = tabs.find((tab) => !tab.disabled)?.value

  const [internalValue, setInternalValue] = useState(
    defaultValue ?? firstAvailableTab ?? '',
  )

  const isControlled = value !== undefined
  const requestedValue = isControlled ? value : internalValue

  const activeTab =
    tabs.find(
      (tab) => tab.value === requestedValue && !tab.disabled,
    ) ??
    tabs.find((tab) => !tab.disabled)

  const activeValue = activeTab?.value ?? ''

  const handleChange = (nextValue: string) => {
    if (!isControlled) {
      setInternalValue(nextValue)
    }

    onChange?.(nextValue)
  }

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) => {
    const enabledTabs = tabs
      .map((tab, index) => ({ tab, index }))
      .filter(({ tab }) => !tab.disabled)

    if (enabledTabs.length === 0) return

    const currentEnabledIndex = enabledTabs.findIndex(
      ({ index }) => index === currentIndex,
    )

    if (currentEnabledIndex === -1) return

    let nextIndex: number

    if (event.key === 'ArrowRight') {
      nextIndex = (currentEnabledIndex + 1) % enabledTabs.length
    } else if (event.key === 'ArrowLeft') {
      nextIndex =
        (currentEnabledIndex - 1 + enabledTabs.length) %
        enabledTabs.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = enabledTabs.length - 1
    } else {
      return
    }

    event.preventDefault()

    const nextTab = enabledTabs[nextIndex]
    handleChange(nextTab.tab.value)

    document.getElementById(
      `${id}-tab-${nextTab.index}`,
    )?.focus()
  }

  const tabsClasses = [
    'ui-tabs',
    `ui-tabs--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={tabsClasses}>
      <div
        className="ui-tabs__list"
        role="tablist"
        aria-label="Content tabs"
      >
        {tabs.map((tab, index) => {
          const isActive = tab.value === activeValue
          const tabId = `${id}-tab-${index}`
          const panelId = `${id}-panel-${index}`

          return (
            <button
              key={tab.value}
              id={tabId}
              type="button"
              role="tab"
              className={[
                'ui-tabs__tab',
                isActive ? 'ui-tabs__tab--active' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              aria-selected={isActive}
              aria-controls={panelId}
              tabIndex={isActive ? 0 : -1}
              disabled={tab.disabled}
              onClick={() => handleChange(tab.value)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      {tabs.map((tab, index) => {
        const isActive = tab.value === activeValue

        return (
          <div
            key={tab.value}
            id={`${id}-panel-${index}`}
            className="ui-tabs__panel"
            role="tabpanel"
            aria-labelledby={`${id}-tab-${index}`}
            hidden={!isActive}
            tabIndex={0}
          >
            {tab.content}
          </div>
        )
      })}
    </div>
  )
}