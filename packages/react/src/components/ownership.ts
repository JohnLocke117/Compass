/** A live prop and its initial value cannot own the same state. */
export type Ownership<Key extends string, Value> =
  | (Record<Key, Value> & { [K in `default${Capitalize<Key>}`]?: never })
  | ({ [K in Key]?: never } & { [K in `default${Capitalize<Key>}`]?: Value })
