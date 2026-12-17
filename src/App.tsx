import { Button } from './components/Button/Button'
import { Input } from './components/Input/Input'
import { Card } from './components/Card/Card'
import { Badge } from './components/Badge/Badge'
import { Checkbox } from './components/Checkbox/Checkbox'
import { Radio } from './components/Radio/Radio'
import { Switch } from './components/Switch/Switch'
import { Textarea } from './components/Textarea/Textarea'
import { Select } from './components/Select/Select'
import { Avatar } from './components/Avatar/Avatar'
import { Divider } from './components/Divider/Divider'
import { Alert } from './components/Alert/Alert'
import { Tooltip } from './components/Tooltip/Tooltip'
import { Modal } from './components/Modal/Modal'
import { useCallback, useEffect, useState } from 'react'
import {
  ToastContainer,
  type ToastItem,
  type ToastVariant,
} from './components/Toast/Toast'
import { Tabs } from './components/Tabs/Tabs'
import { Accordion } from './components/Accordion/Accordion'
import { Dropdown } from './components/Dropdown/Dropdown'
import { Progress } from './components/Progress/Progress'
import { Skeleton, SkeletonCard } from './components/Skeleton/Skeleton'
import './App.css'

function ModalShowcase() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button
        className="showcase__modal-button"
        onClick={() => setIsOpen(true)}
      >
        Open modal
      </button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Example modal"
        size="md"
      >
        <p>
          This is an example of a modal window.
          You can close it using the close button,
          clicking outside the modal or pressing Escape.
        </p>

        <div className="showcase__modal-actions">
          <button
            className="showcase__modal-button"
            onClick={() => setIsOpen(false)}
          >
            Cancel
          </button>

          <button
            className="showcase__modal-button showcase__modal-button--primary"
            onClick={() => setIsOpen(false)}
          >
            Confirm
          </button>
        </div>
      </Modal>
    </>
  )
}

function ToastShowcase() {
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const removeToast = useCallback((id: string) => {
    setToasts((current) =>
      current.filter((toast) => toast.id !== id),
    )
  }, [])

  const addToast = (variant: ToastVariant) => {
    const messages: Record<ToastVariant, string> = {
      info: 'Here is some useful information.',
      success: 'Your changes have been saved.',
      warning: 'Please review your information.',
      danger: 'Something went wrong.',
    }

    const titles: Record<ToastVariant, string> = {
      info: 'Information',
      success: 'Success',
      warning: 'Warning',
      danger: 'Error',
    }

    setToasts((current) => [
      ...current,
      {
        id: `${Date.now()}-${Math.random()}`,
        title: titles[variant],
        message: messages[variant],
        variant,
        duration: 4000,
      },
    ])
  }

  return (
    <>
      <div className="showcase__row">
        <button
          className="showcase__toast-button"
          onClick={() => addToast('info')}
        >
          Info
        </button>

        <button
          className="showcase__toast-button"
          onClick={() => addToast('success')}
        >
          Success
        </button>

        <button
          className="showcase__toast-button"
          onClick={() => addToast('warning')}
        >
          Warning
        </button>

        <button
          className="showcase__toast-button"
          onClick={() => addToast('danger')}
        >
          Danger
        </button>
      </div>

      <ToastContainer
        toasts={toasts}
        position="top-right"
        onClose={removeToast}
      />
    </>
  )
}

function DropdownShowcase() {
  const [selected, setSelected] = useState('')

  return (
    <div className="showcase__dropdown-demo">
      <Dropdown
        placeholder="Choose an action"
        items={[
          { label: 'Edit profile', value: 'edit' },
          { label: 'Account settings', value: 'settings' },
          { divider: true, label: '' },
          { label: 'Disabled option', value: 'disabled', disabled: true },
          { label: 'Delete account', value: 'delete', danger: true },
        ]}
        onSelect={setSelected}
      />

      <p className="showcase__dropdown-result">
        Selected: <strong>{selected || 'Nothing selected'}</strong>
      </p>
    </div>
  )
}

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const savedTheme = localStorage.getItem('ui-kit-theme')

    return savedTheme === 'dark' ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('ui-kit-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === 'light' ? 'dark' : 'light',
    )
  }

  return (
    <main className="showcase">
      <header className="showcase__header">
        <div>
          <span className="showcase__label">DESIGN SYSTEM</span>
          <h1>My UI Kit</h1>
          <p>Reusable React components library</p>
        </div>

        <div className="showcase__header-actions">
          <button
            className="showcase__theme-button"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            aria-pressed={theme === 'dark'}
          >
            {theme === 'light' ? 'Dark mode' : 'Light mode'}
          </button>

          <span className="showcase__version">v1.0.0</span>
        </div>
      </header>

      <section className="showcase__section">
        <h2>Buttons</h2>
        <p className="showcase__description">
          Different button variants and sizes.
        </p>

        <div className="showcase__group">
          <h3>Variants</h3>

          <div className="showcase__row">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
          </div>
        </div>

        <div className="showcase__group">
          <h3>Sizes</h3>

          <div className="showcase__row">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </div>
        </div>

        <div className="showcase__group">
          <h3>States</h3>

          <div className="showcase__row">
            <Button>Default</Button>
            <Button disabled>Disabled</Button>
            <Button loading>Loading</Button>
          </div>
        </div>

        <div className="showcase__group">
          <h3>Full width</h3>

          <Button fullWidth>Full width button</Button>
        </div>
      </section>

      <section className="showcase__section">
        <h2>Inputs</h2>
        <p className="showcase__description">
          Different input variants and states.
        </p>

        <div className="showcase__group">
          <h3>Sizes</h3>

          <div className="showcase__inputs">
            <Input size="sm" label="Small" placeholder="Small input" />
            <Input size="md" label="Medium" placeholder="Medium input" />
            <Input size="lg" label="Large" placeholder="Large input" />
          </div>
        </div>

        <div className="showcase__group">
          <h3>States</h3>

          <div className="showcase__inputs">
            <Input label="Default" placeholder="Enter your name" />

            <Input
              label="With helper text"
              placeholder="Enter your email"
              helperText="We will never share your email."
            />

            <Input
              label="With error"
              placeholder="Enter your email"
              error="Please enter a valid email address."
            />

            <Input
              label="Disabled"
              placeholder="Disabled input"
              disabled
            />
          </div>
        </div>
      </section>

      <section className="showcase__section">
        <h2>Cards</h2>
        <p className="showcase__description">
          Different card variants and styles.
        </p>

        <div className="showcase__cards">
          <Card>
            <h3>Default Card</h3>
            <p>Basic card with default styling.</p>
          </Card>

          <Card variant="outlined">
            <h3>Outlined Card</h3>
            <p>Card with a visible border.</p>
          </Card>

          <Card variant="elevated">
            <h3>Elevated Card</h3>
            <p>Card with a shadow effect.</p>
          </Card>

          <Card padding="lg" shadow>
            <h3>Large Card</h3>
            <p>Card with increased padding and shadow.</p>
            <Button size="sm">Learn more</Button>
          </Card>
        </div>
      </section>

      <section className="showcase__section">
        <h2>Badges</h2>
        <p className="showcase__description">
          Small labels for statuses and categories.
        </p>

        <div className="showcase__row">
          <Badge variant="default">Default</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="danger">Danger</Badge>
          <Badge variant="info">Info</Badge>
        </div>
      </section>

      <section className="showcase__section">
        <h2>Checkboxes</h2>
        <p className="showcase__description">
          Selectable options with different states.
        </p>

        <div className="showcase__row">
          <Checkbox label="Default checkbox" />
          <Checkbox label="Checked checkbox" defaultChecked />
          <Checkbox
            label="With helper text"
            helperText="This is additional information."
          />
          <Checkbox label="Disabled checkbox" disabled />
          <Checkbox label="Disabled checked" disabled defaultChecked />
        </div>
      </section>

      <section className="showcase__section">
        <h2>Radio Buttons</h2>
        <p className="showcase__description">
          Select one option from a group.
        </p>

        <div className="showcase__row">
          <Radio name="delivery" value="standard" label="Standard delivery" defaultChecked />
          <Radio name="delivery" value="express" label="Express delivery" />
          <Radio name="delivery" value="pickup" label="Pickup" />
        </div>

        <div className="showcase__row">
          <Radio name="disabled" label="Disabled option" disabled />
          <Radio name="disabled-checked" label="Disabled checked" disabled defaultChecked />
        </div>
      </section>

      <section className="showcase__section">
        <h2>Switches</h2>
        <p className="showcase__description">
          Toggle settings on and off.
        </p>

        <div className="showcase__row">
          <Switch label="Default switch" />
          <Switch label="Enabled switch" defaultChecked />
          <Switch
            label="With helper text"
            helperText="Enable email notifications."
            defaultChecked
          />
          <Switch label="Disabled switch" disabled />
          <Switch label="Disabled enabled" disabled defaultChecked />
        </div>
      </section>

      <section className="showcase__section">
        <h2>Textareas</h2>
        <p className="showcase__description">
          Multi-line text input fields with different states.
        </p>

        <div className="showcase__row">
          <Textarea label="Default" placeholder="Enter your message..." />
          <Textarea
            label="With helper text"
            placeholder="Write a description..."
            helperText="Maximum 500 characters."
          />
          <Textarea
            label="With error"
            placeholder="Enter your message..."
            error="This field is required."
          />
          <Textarea
            label="Disabled"
            placeholder="This field is disabled"
            disabled
          />
        </div>

        <div className="showcase__row">
          <Textarea size="sm" placeholder="Small textarea" />
          <Textarea size="md" placeholder="Medium textarea" />
          <Textarea size="lg" placeholder="Large textarea" />
        </div>
      </section>

      <section className="showcase__section">
        <h2>Selects</h2>
        <p className="showcase__description">
          Dropdown menus for selecting options.
        </p>

        <div className="showcase__row">
          <Select
            label="Country"
            options={[
              { label: 'Select a country', value: '' },
              { label: 'Russia', value: 'ru' },
              { label: 'United States', value: 'us' },
              { label: 'Germany', value: 'de' },
            ]}
          />

          <Select
            label="With helper text"
            helperText="Choose your preferred language."
            defaultValue="ru"
            options={[
              { label: 'Russian', value: 'ru' },
              { label: 'English', value: 'en' },
              { label: 'German', value: 'de' },
            ]}
          />

          <Select
            label="With error"
            error="Please select an option."
            options={[
              { label: 'Choose an option', value: '' },
              { label: 'Option 1', value: '1' },
              { label: 'Option 2', value: '2' },
            ]}
          />

          <Select
            label="Disabled"
            disabled
            options={[
              { label: 'Unavailable', value: 'none' },
            ]}
          />
        </div>
      </section>

      <section className="showcase__section">
        <h2>Avatars</h2>
        <p className="showcase__description">
          User avatars with image and initials support.
        </p>

        <div className="showcase__row">
          <Avatar name="Andrey Kulakov" size="sm" />
          <Avatar name="John Smith" size="md" />
          <Avatar name="Alex Morgan" size="lg" />

          <Avatar
            name="Jane Doe"
            src="https://i.pravatar.cc/150?img=47"
            size="lg"
          />

          <Avatar size="md" />
        </div>
      </section>

      <section className="showcase__section">
        <h2>Divider</h2>
        <p className="showcase__description">
          Separators for dividing content into sections.
        </p>

        <div>
          <p>Content above</p>
          <Divider />
          <p>Content below</p>
        </div>

        <div className="showcase__row">
          <span>Left content</span>
          <Divider orientation="vertical" spacing="sm" />
          <span>Center content</span>
          <Divider orientation="vertical" spacing="sm" />
          <span>Right content</span>
        </div>
      </section>

      <section className="showcase__section">
        <h2>Alerts</h2>
        <p className="showcase__description">
          Informational messages for different situations.
        </p>

        <div className="showcase__row">
          <div style={{ width: '100%' }}>
            <Alert variant="info" title="Information">
              This is an informational message.
            </Alert>
          </div>
        </div>

        <div className="showcase__row">
          <div style={{ width: '100%' }}>
            <Alert variant="success" title="Success">
              Your changes have been saved successfully.
            </Alert>
          </div>
        </div>

        <div className="showcase__row">
          <div style={{ width: '100%' }}>
            <Alert variant="warning" title="Warning">
              Please review your information before continuing.
            </Alert>
          </div>
        </div>

        <div className="showcase__row">
          <div style={{ width: '100%' }}>
            <Alert variant="danger" title="Error">
              Something went wrong. Please try again.
            </Alert>
          </div>
        </div>

        <div className="showcase__row">
          <div style={{ width: '100%' }}>
            <Alert
              variant="info"
              title="Dismissible alert"
              dismissible
            >
              You can close this notification using the × button.
            </Alert>
          </div>
        </div>
      </section>

      <section className="showcase__section">
        <h2>Tooltips</h2>
        <p className="showcase__description">
          Small contextual hints displayed when hovering over elements.
        </p>

        <div className="showcase__row">
          <Tooltip content="This tooltip appears above the element.">
            <button className="showcase__tooltip-button">
              Top tooltip
            </button>
          </Tooltip>

          <Tooltip
            content="This tooltip appears below the element."
            position="bottom"
          >
            <button className="showcase__tooltip-button">
              Bottom tooltip
            </button>
          </Tooltip>

          <Tooltip
            content="This tooltip appears on the left."
            position="left"
          >
            <button className="showcase__tooltip-button">
              Left tooltip
            </button>
          </Tooltip>

          <Tooltip
            content="This tooltip appears on the right."
            position="right"
          >
            <button className="showcase__tooltip-button">
              Right tooltip
            </button>
          </Tooltip>
        </div>
      </section>

      <section className="showcase__section">
        <h2>Modals</h2>

        <p className="showcase__description">
          Dialog windows for additional content and user interactions.
        </p>

        <div className="showcase__row">
          <ModalShowcase />
        </div>
      </section>

      <section className="showcase__section">
        <h2>Toasts</h2>

        <p className="showcase__description">
          Temporary notifications with automatic dismissal.
        </p>

        <ToastShowcase />
      </section>

      <section className="showcase__section">
        <h2>Tabs</h2>

        <p className="showcase__description">
          Navigation tabs for switching between different content sections.
        </p>

        <div className="showcase__tabs-example">
          <h3>Line variant</h3>

          <Tabs
            variant="line"
            tabs={[
              {
                label: 'Overview',
                value: 'overview',
                content: (
                  <p>
                    This is the overview tab content.
                  </p>
                ),
              },
              {
                label: 'Details',
                value: 'details',
                content: (
                  <p>
                    Here you can find additional details.
                  </p>
                ),
              },
              {
                label: 'Settings',
                value: 'settings',
                content: (
                  <p>
                    Manage your preferences and settings here.
                  </p>
                ),
              },
            ]}
          />

          <h3>Enclosed variant</h3>

          <Tabs
            variant="enclosed"
            tabs={[
              {
                label: 'Profile',
                value: 'profile',
                content: <p>Your profile information.</p>,
              },
              {
                label: 'Security',
                value: 'security',
                content: <p>Your security settings.</p>,
              },
              {
                label: 'Disabled',
                value: 'disabled',
                content: <p>This tab is disabled.</p>,
                disabled: true,
              },
            ]}
          />
        </div>
      </section>

      <section className="showcase__section">
        <h2>Accordion</h2>
        <p className="showcase__description">
          Expandable content sections with single or multiple open items.
        </p>

        <h3>Default</h3>

        <div className="showcase__demo">
          <Accordion
            items={[
              {
                value: 'first',
                title: 'What is this UI Kit?',
                content:
                  'A reusable collection of React components built with TypeScript.',
              },
              {
                value: 'second',
                title: 'Can I customize the components?',
                content:
                  'Yes. Components support variants and can be customized with CSS.',
              },
              {
                value: 'third',
                title: 'Is it suitable for production?',
                content:
                  'The components provide a foundation that can be extended and tested for production use.',
              },
            ]}
          />
        </div>

        <h3>Bordered · Multiple open items</h3>

        <div className="showcase__demo">
          <Accordion
            variant="bordered"
            allowMultiple
            defaultOpenItems={['profile']}
            items={[
              {
                value: 'profile',
                title: 'Profile settings',
                content: 'Manage your name, email address and profile information.',
              },
              {
                value: 'security',
                title: 'Security settings',
                content: 'Configure your password and account security options.',
              },
              {
                value: 'notifications',
                title: 'Notifications',
                content: 'Choose which notifications you want to receive.',
              },
              {
                value: 'disabled',
                title: 'Disabled section',
                content: 'This section cannot be opened.',
                disabled: true,
              },
            ]}
          />
        </div>
      </section>

      <section className="showcase__section">
        <h2>Dropdown</h2>
        <p className="showcase__description">
          Custom dropdown menu with selectable, disabled and destructive actions.
        </p>

        <h3>Default</h3>

        <div className="showcase__row">
          <DropdownShowcase />
        </div>

        <h3>Alignment</h3>

        <div className="showcase__row">
          <Dropdown
            placeholder="Align left"
            align="left"
            items={[
              { label: 'First option', value: 'first' },
              { label: 'Second option', value: 'second' },
            ]}
          />

          <Dropdown
            placeholder="Align right"
            align="right"
            items={[
              { label: 'First option', value: 'first' },
              { label: 'Second option', value: 'second' },
            ]}
          />
        </div>
      </section>

      <section className="showcase__section">
        <h2>Progress</h2>
        <p className="showcase__description">
          Progress indicators with different colors, sizes and animation states.
        </p>

        <h3>Variants</h3>

        <div className="showcase__progress-list">
          <Progress value={75} label="Primary" showValue />
          <Progress value={60} label="Success" showValue variant="success" />
          <Progress value={45} label="Warning" showValue variant="warning" />
          <Progress value={25} label="Danger" showValue variant="danger" />
        </div>

        <h3>Sizes</h3>

        <div className="showcase__progress-list">
          <Progress value={65} label="Small" size="sm" showValue />
          <Progress value={65} label="Medium" size="md" showValue />
          <Progress value={65} label="Large" size="lg" showValue />
        </div>

        <h3>States</h3>

        <div className="showcase__progress-list">
          <Progress value={0} label="Not started" showValue />
          <Progress value={100} label="Completed" showValue variant="success" />
          <Progress value={55} label="Animated" showValue animated />
          <Progress value={40} label="Without value" />
        </div>
      </section>

      <section className="showcase__section">
        <h2>Skeleton</h2>
        <p className="showcase__description">
          Loading placeholders for text, images, avatars and cards.
        </p>

        <h3>Variants</h3>

        <div className="showcase__skeleton-variants">
          <div className="showcase__skeleton-item">
            <span>Text</span>
            <Skeleton variant="text" width={180} />
          </div>

          <div className="showcase__skeleton-item">
            <span>Circular</span>
            <Skeleton variant="circular" width={48} height={48} />
          </div>

          <div className="showcase__skeleton-item">
            <span>Rectangular</span>
            <Skeleton variant="rectangular" width={180} height={100} />
          </div>
        </div>

        <h3>Animations</h3>

        <div className="showcase__skeleton-animations">
          <div>
            <p>Pulse</p>
            <Skeleton variant="rectangular" width="100%" height={48} animation="pulse" />
          </div>

          <div>
            <p>Wave</p>
            <Skeleton variant="rectangular" width="100%" height={48} animation="wave" />
          </div>

          <div>
            <p>None</p>
            <Skeleton variant="rectangular" width="100%" height={48} animation="none" />
          </div>
        </div>

        <h3>Card skeleton</h3>

        <div className="showcase__row">
          <SkeletonCard />
        </div>
      </section>
    </main>
  )
}

export default App