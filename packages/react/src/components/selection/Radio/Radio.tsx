import { Indicator, type IndicatorProps } from "../Indicator"
export type RadioProps = IndicatorProps
export function Radio(props: RadioProps) {
  return <Indicator {...props} kind="radio" />
}
