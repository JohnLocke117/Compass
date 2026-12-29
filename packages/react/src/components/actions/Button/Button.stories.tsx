import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { ArrowRight, Plus, Save } from "lucide-react"
import * as Dialog from "@radix-ui/react-dialog"
import { Button, CompassScope } from "@johnlocke117/compass-ui"
import story from "./Button.stories.module.css"

const appearances = ["primary", "secondary", "soft", "quiet"] as const
const intents = ["default", "accent", "destructive"] as const
const sizeNames = { sm: "Small", md: "Medium", lg: "Large" }
const sizes = ["sm", "md", "lg"] as const
const meta = {
  title: "Components/Actions/Button",
  component: Button,
  args: {
    children: "Save changes",
    appearance: "primary",
    intent: "default",
    size: "md",
    loading: false,
    disabled: false,
  },
  argTypes: {
    children: { control: "text" },
    appearance: { options: appearances, control: "radio" },
    intent: { options: intents, control: "radio" },
    size: { options: sizes, control: "radio" },
    loading: { control: "boolean" },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof Button>
export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  render: (args) => (
    <div className={story.page}>
      <Button {...args} />
    </div>
  ),
}

export const Variants: Story = {
  parameters: { controls: { include: ["loading", "disabled"] } },
  render: ({ loading = false, disabled }) => (
    <div className={story.page}>
      {sizes.map((size) => (
        <section key={size}>
          <h2>{sizeNames[size]}</h2>
          <div className={story.matrix} data-size={size}>
            {intents.map((intent) => (
              <div key={intent} className={story.row} role="group" aria-label={intent}>
                <span className={story.intent}>{intent}</span>
                {appearances.map((appearance) => (
                  <Button
                    key={appearance}
                    appearance={appearance}
                    intent={intent}
                    size={size}
                    disabled={disabled}
                    loading={loading}
                  >
                    {appearance.charAt(0).toUpperCase() + appearance.slice(1)}
                  </Button>
                ))}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  ),
}

function LoadingDemo() {
  const [busy, setBusy] = useState(false)
  return (
    <div className={story.row}>
      <Button onClick={() => setBusy(true)} loading={busy}>
        Save changes
      </Button>
      <Button onClick={() => setBusy(false)} appearance="quiet">
        Finish saving
      </Button>
    </div>
  )
}

export const Content: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className={story.page}>
      <h2>Icons and long labels</h2>
      <div className={story.row}>
        <Button leadingIcon={<Plus />}>Create</Button>
        <Button appearance="secondary" trailingIcon={<ArrowRight />}>
          Continue
        </Button>
        <Button appearance="soft" leadingIcon={<Save />} trailingIcon={<ArrowRight />}>
          Save configuration and continue
        </Button>
      </div>
      <h2>Disabled and loading</h2>
      {sizes.map((size) => (
        <div className={story.row} key={size}>
          <Button size={size} disabled>
            Save changes
          </Button>
          <Button size={size} loading leadingIcon={<Save />}>
            Saving…
          </Button>
          <Button size={size} loading appearance="secondary" trailingIcon={<ArrowRight />}>
            Next
          </Button>
        </div>
      ))}
      <h2>Loading without an icon</h2>
      <LoadingDemo />
    </div>
  ),
}

export const DialogTrigger: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className={story.page}>
      <Dialog.Root>
        <Dialog.Trigger asChild>
          <Button>Open details</Button>
        </Dialog.Trigger>
        <Dialog.Portal>
          <CompassScope>
            <Dialog.Overlay className={story.overlay} />
            <Dialog.Content className={story.dialog}>
              <Dialog.Title>Details</Dialog.Title>
              <Dialog.Description>This dialog inherits the trigger’s mode.</Dialog.Description>
              <Dialog.Close asChild>
                <Button>Close</Button>
              </Dialog.Close>
            </Dialog.Content>
          </CompassScope>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  ),
}
