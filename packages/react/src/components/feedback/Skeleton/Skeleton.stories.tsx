import { Skeleton } from "@johnlocke117/compass-ui"

export default { title: "Components/Feedback/Skeleton", component: Skeleton }
export const Examples = {
  render: () => (
    <div className="examples fields">
      <Skeleton />
      <Skeleton shape="circle" />
      <Skeleton shape="rectangle" />
    </div>
  ),
}
