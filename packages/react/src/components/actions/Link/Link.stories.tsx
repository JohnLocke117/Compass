import { Link } from "@johnlocke117/compass-ui"
export default { title: "Components/Actions/Link", component: Link }
export const Destinations = {
  render: () => (
    <div className="examples">
      <p>
        See the{" "}
        <Link href="#examples">
          examples for publishing a new document and sharing it with collaborators
        </Link>{" "}
        before continuing.
      </p>
      <p>
        <Link treatment="prominent" href="#examples">
          Get started
        </Link>
      </p>
      <p>
        <Link treatment="next" href="#examples">
          Next chapter
        </Link>
      </p>
      <p>
        <Link treatment="external" href="https://example.org">
          Reference
        </Link>
      </p>
      <p>
        <Link treatment="back" href="#examples">
          Library
        </Link>
      </p>
      {(["sm", "md", "lg"] as const).map((size) => (
        <p key={size}>
          <Link size={size} href="#examples">
            Read more
          </Link>
        </p>
      ))}
    </div>
  ),
}
