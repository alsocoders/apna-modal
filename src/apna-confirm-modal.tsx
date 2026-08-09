import * as React from "react"

import { ApnaModal } from "./apna-modal"
import { ApnaModalFooter } from "./components/modal-footer"
import { ApnaModalHeader } from "./components/modal-header"
import { defaultClassNames, mergeClassNames } from "./styles/default-class-names"
import type { ApnaConfirmModalProps } from "./types"
import { cn } from "./utils/cn"
import { DialogTitle, DialogDescription } from "./ui/dialog"

export function ApnaConfirmModal({
  open,
  defaultOpen,
  onOpenChange,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  variant = "default",
  onConfirm,
  onCancel,
  className,
  overlayClassName,
  classNames,
}: ApnaConfirmModalProps) {
  const merged = mergeClassNames(defaultClassNames, classNames)
  const closeReasonRef = React.useRef<"confirm" | "cancel" | null>(null)

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      if (closeReasonRef.current === "confirm") {
        onConfirm?.()
      } else {
        onCancel?.()
      }
      closeReasonRef.current = null
    }
    onOpenChange?.(nextOpen)
  }

  const handleCancel = () => {
    closeReasonRef.current = "cancel"
    handleOpenChange(false)
  }

  const handleConfirm = () => {
    closeReasonRef.current = "confirm"
    handleOpenChange(false)
  }

  return (
    <ApnaModal
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={handleOpenChange}
      variant="modal"
      size="sm"
      className={cn(merged.confirm, className)}
      overlayClassName={overlayClassName}
      classNames={classNames}
    >
      <ApnaModalHeader showClose>
        {title ? (
          <DialogTitle className={merged.confirmTitle}>{title}</DialogTitle>
        ) : null}
        {description ? (
          <DialogDescription className={merged.confirmDescription}>
            {description}
          </DialogDescription>
        ) : null}
      </ApnaModalHeader>
      <ApnaModalFooter className={merged.confirmActions}>
        <button
          type="button"
          className={merged.confirmCancel}
          onClick={handleCancel}
        >
          {cancelLabel}
        </button>
        <button
          type="button"
          className={cn(
            merged.confirmButton,
            variant === "destructive" && "apna-modal-confirm-button--destructive"
          )}
          onClick={handleConfirm}
        >
          {confirmLabel}
        </button>
      </ApnaModalFooter>
    </ApnaModal>
  )
}
