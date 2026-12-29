import { Pagination } from "@johnlocke117/compass-ui"
export default { title: "Components/Navigation/Pagination" }
export const Examples = {
  render: () => (
    <div className="examples fields">
      <Pagination pages={[1, 2, 3, null, 12]} current={1} hrefForPage={(n) => "#" + n} next="#2" />
      <Pagination aria-label="Compact" position="2 of 12" previous="#1" next="#3" />
      <Pagination aria-label="Cursor" next="#after" />
    </div>
  ),
}
