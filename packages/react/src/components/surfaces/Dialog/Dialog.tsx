"use client"
import { Root, Trigger, Close, Modal, type PanelProps, type ModalProps } from "../Modal"
import s from "./Dialog.module.css"
export type DialogProps = ModalProps
export type DialogContentProps = PanelProps & { confirmation?: boolean }
function Content({ className, ...props }: DialogContentProps) {
  return (
    <Modal
      {...props}
      placement={"center"}
      className={[s.content, className].filter(Boolean).join(" ")}
    />
  )
}
export const Dialog = { Root, Trigger, Content, Close }
