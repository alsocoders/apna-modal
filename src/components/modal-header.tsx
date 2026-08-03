import * as React from "react"

import type { ApnaModalHeaderProps } from "../types"
import { defaultClassNames, mergeClassNames } from "../styles/default-class-names"
import { cn } from "../utils/cn"
import { DialogTitle, DialogDescription, DialogClose } from "../ui/dialog"

function IconClose() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 4l8 8M12 4l-8 8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function ApnaModalHeader({
  title,
  description,
  showClose = true,
  onClose,
  className,
  classNames,
  children,
}: ApnaModalHeaderProps) {
  const merged = mergeClassNames(defaultClassNames, classNames)

  return (
    <div
      data-slot="apna-modal-header"
      className={cn(merged.header, className)}
    >
      {title ? (
        <DialogTitle className={merged.headerTitle}>{title}</DialogTitle>
      ) : null}
      {description ? (
        <DialogDescription className="apna-modal-header-description">
          {description}
        </DialogDescription>
      ) : null}
      {children}
      {showClose ? (
        <DialogClose
          type="button"
          className={merged.headerClose}
          aria-label="Close"
          onClick={onClose}
        >
          <IconClose />
        </DialogClose>
      ) : null}
    </div>
  )
}

ApnaModalHeader.displayName = "ApnaModalHeader"
