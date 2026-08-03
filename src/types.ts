import type { ReactNode } from "react"

export const APNA_NESTED_Z_POPOVER_OFFSET = 10
export const APNA_NESTED_Z_SELECT_OFFSET = 11

export const NESTED_Z_POPOVER_VAR = "--apna-overlay-nested-z-popover"
export const NESTED_Z_SELECT_VAR = "--apna-overlay-nested-z-select"

export type ApnaModalVariant = "modal" | "drawer"
export type ApnaModalSide = "top" | "bottom" | "left" | "right"
export type ApnaModalSize = "sm" | "md" | "lg" | "full"
export type ApnaConfirmVariant = "default" | "destructive"

export type ApnaModalClassNames = Partial<
  Record<
    | "overlay"
    | "content"
    | "header"
    | "headerTitle"
    | "headerClose"
    | "body"
    | "footer"
    | "dragHandle"
    | "confirm"
    | "confirmTitle"
    | "confirmDescription"
    | "confirmActions"
    | "confirmCancel"
    | "confirmButton",
    string
  >
>

export type ApnaModalProviderProps = {
  children: ReactNode
  baseZIndex?: number
  zIndexStep?: number
  maxStack?: number
}

export type ModalStackEntry = {
  id: string
  zIndex: number
  index: number
}

export type RegisterResult = {
  id: string
  zIndex: number
  index: number
}

export type ApnaModalProps = {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  variant?: ApnaModalVariant
  side?: ApnaModalSide
  size?: ApnaModalSize
  draggable?: boolean
  dismissThreshold?: number
  showDragHandle?: boolean
  className?: string
  overlayClassName?: string
  classNames?: ApnaModalClassNames
  children?: ReactNode
}

export type ApnaModalHeaderProps = {
  title?: ReactNode
  description?: ReactNode
  showClose?: boolean
  onClose?: () => void
  className?: string
  classNames?: ApnaModalClassNames
  children?: ReactNode
}

export type ApnaModalBodyProps = {
  className?: string
  classNames?: ApnaModalClassNames
  children?: ReactNode
}

export type ApnaModalFooterProps = {
  className?: string
  classNames?: ApnaModalClassNames
  children?: ReactNode
}

export type ApnaModalDragHandleProps = {
  className?: string
  classNames?: ApnaModalClassNames
  side?: ApnaModalSide
}

export type ApnaConfirmModalProps = {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  title?: ReactNode
  description?: ReactNode
  confirmLabel?: string
  cancelLabel?: string
  variant?: ApnaConfirmVariant
  onConfirm?: () => void
  onCancel?: () => void
  className?: string
  overlayClassName?: string
  classNames?: ApnaModalClassNames
}

export type ApnaModalOpenOptions = {
  variant?: ApnaModalVariant
  side?: ApnaModalSide
  size?: ApnaModalSize
  title?: ReactNode
  description?: ReactNode
  content?: ReactNode
  footer?: ReactNode
  draggable?: boolean
  dismissThreshold?: number
  className?: string
  overlayClassName?: string
  classNames?: ApnaModalClassNames
  onClose?: () => void
}

export type ApnaModalConfirmOptions = {
  title?: ReactNode
  description?: ReactNode
  confirmLabel?: string
  cancelLabel?: string
  variant?: ApnaConfirmVariant
  onConfirm?: () => void
  onCancel?: () => void
  className?: string
  overlayClassName?: string
  classNames?: ApnaModalClassNames
}

export type ImperativeModalEntry = {
  id: string
  type: "modal" | "confirm"
  open: boolean
  modalOptions?: ApnaModalOpenOptions
  confirmOptions?: ApnaModalConfirmOptions
}
