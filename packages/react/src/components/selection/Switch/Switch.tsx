import { Indicator, type IndicatorProps } from "../Indicator"
export type SwitchProps = IndicatorProps
export function Switch(props: SwitchProps) {
  return <Indicator {...props} kind="switch" />
}
