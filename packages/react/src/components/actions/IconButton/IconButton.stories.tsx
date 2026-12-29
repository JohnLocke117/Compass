import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Copy, Plus, RefreshCw, Settings, Trash2 } from "lucide-react"
import { Button, IconButton } from "@johnlocke117/compass-ui"
import styles from "./IconButton.stories.module.css"

const appearances = ["primary", "secondary", "soft", "quiet"] as const
const intents = ["default", "accent", "destructive"] as const
const sizes = ["sm", "md", "lg"] as const
const examples = {
  default: { Glyph: Settings, label: "Settings" },
  accent: { Glyph: Plus, label: "Add" },
  destructive: { Glyph: Trash2, label: "Delete" },
}
const meta = {
  title: "Components/Actions/IconButton",
  component: IconButton,
  args: {
    "aria-label": "Copy",
    icon: <Copy strokeWidth={1.75} />,
    appearance: "quiet",
    intent: "default",
    size: "md",
    loading: false,
    disabled: false,
  },
  argTypes: {
    icon: { control: false },
    appearance: { control: "radio", options: appearances },
    intent: { control: "radio", options: intents },
    size: { control: "radio", options: sizes },
  },
} satisfies Meta<typeof IconButton>
export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {
  render: (args) => (
    <div className={styles.page}>
      <IconButton {...args} />
    </div>
  ),
}

export const Variants: Story = {
  parameters: { controls: { include: ["loading", "disabled"] } },
  render: ({ loading = false, disabled }) => (
    <div className={styles.page}>
      {sizes.map((size) => (
        <section key={size} data-size={size}>
          <h2>{{ sm: "Small", md: "Medium", lg: "Large" }[size]}</h2>
          {intents.map((intent) => {
            const { Glyph, label } = examples[intent]
            return (
              <div className={styles.row} key={intent} role="group" aria-label={intent}>
                <span>{intent}</span>
                {appearances.map((appearance) => (
                  <IconButton
                    key={appearance}
                    aria-label={label + " (" + appearance + ")"}
                    icon={<Glyph strokeWidth={1.75} />}
                    appearance={appearance}
                    intent={intent}
                    size={size}
                    loading={loading}
                    disabled={disabled}
                  />
                ))}
              </div>
            )
          })}
        </section>
      ))}
    </div>
  ),
}

function InteractionDemo() {
  const [loading, setLoading] = useState(false)
  return (
    <div className={styles.page}>
      <div className={styles.row} role="group" aria-label="Icon button states">
        <IconButton aria-label="Copy" icon={<Copy strokeWidth={1.75} />} />
        <IconButton aria-label="Add" appearance="primary" icon={<Plus strokeWidth={1.75} />} />
        <IconButton
          aria-label="Delete"
          disabled
          appearance="soft"
          intent="destructive"
          icon={<Trash2 strokeWidth={1.75} />}
        />
        <IconButton
          aria-label="Refresh"
          loading={loading}
          onClick={() => setLoading(true)}
          icon={<RefreshCw strokeWidth={1.75} />}
        />
      </div>
      <Button appearance="secondary" onClick={() => setLoading(false)}>
        Finish refresh
      </Button>
    </div>
  )
}
export const Interactions: Story = {
  parameters: { controls: { disable: true } },
  render: () => <InteractionDemo />,
}
