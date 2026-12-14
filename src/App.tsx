import { Button } from './components/Button/Button'
import { Input } from './components/Input/Input'
import { Card } from './components/Card/Card'
import { Badge } from './components/Badge/Badge'
import { Checkbox } from './components/Checkbox/Checkbox'
import { Radio } from './components/Radio/Radio'
import { Switch } from './components/Switch/Switch'
import './App.css'

function App() {
  return (
    <main className="showcase">
      <header className="showcase__header">
        <div>
          <span className="showcase__label">DESIGN SYSTEM</span>
          <h1>My UI Kit</h1>
          <p>Reusable React components library</p>
        </div>

        <span className="showcase__version">v1.0.0</span>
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
    </main>
  )
}

export default App