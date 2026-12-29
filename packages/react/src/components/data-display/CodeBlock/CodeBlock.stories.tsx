import { CodeBlock } from "@johnlocke117/compass-ui"
export default { title: "Components/Data Display/CodeBlock", component: CodeBlock }
function Example() {
  return (
    <div className="examples fields">
      <CodeBlock label="Command" copyable>
        export --format csv
      </CodeBlock>
      <CodeBlock label="Example output">
        {'{"status":"ready","files":["summary.csv","activity.csv"]}\n'}
      </CodeBlock>
    </div>
  )
}
export const Overview = { render: () => <Example /> }
