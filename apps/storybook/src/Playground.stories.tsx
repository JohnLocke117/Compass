import type { Meta, StoryObj } from "@storybook/react-vite"
import { typeNames, typeStyle } from "./tokens"

const meta = {
  title: "Playground",
  args: { copy: "A place for everything.", style: "type.heading.page" },
  argTypes: { style: { control: "select", options: typeNames }, copy: { control: "text" } },
  render: ({ copy, style }) => (
    <article className="guide">
      <h1>Type tester</h1>
      <p>Change the copy and style in Controls. Use the viewport toolbar to check wrapping.</p>
      <div className="surface">
        <code>{style}</code>
        <div style={typeStyle(style)}>{copy}</div>
      </div>
    </article>
  ),
} satisfies Meta<{ copy: string; style: string }>
export default meta
export const TypeTester: StoryObj<typeof meta> = {}
