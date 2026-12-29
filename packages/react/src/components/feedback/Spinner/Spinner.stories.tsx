import { Spinner } from "@johnlocke117/compass-ui"

export default { title: "Components/Feedback/Spinner", component: Spinner }
export const Examples = {
  render: () => (
    <div className="examples fields">
      {(["default", "inverse"] as const).map((surface) => (
        <div
          key={surface}
          style={{
            padding: 16,
            background: surface === "inverse" ? "var(--compass-color-bg-inverse)" : undefined,
          }}
        >
          {(["sm", "md", "lg"] as const).map((size) => (
            <Spinner key={size} surface={surface} size={size} />
          ))}
        </div>
      ))}
    </div>
  ),
}
