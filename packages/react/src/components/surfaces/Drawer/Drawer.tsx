"use client"
import { Root, Trigger, Close, Modal, type PanelProps, type ModalProps } from "../Modal"
import s from "./Drawer.module.css"
export type DrawerProps = ModalProps
export type DrawerContentProps = PanelProps & { placement?: "left" | "right" | "bottom" }
function Content({ className, placement = "right", ...props }: DrawerContentProps) {
  return (
    <Modal
      {...props}
      placement={placement}
      className={[s.content, className].filter(Boolean).join(" ")}
    />
  )
}
export const Drawer = { Root, Trigger, Content, Close }
