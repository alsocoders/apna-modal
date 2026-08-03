import * as React from "react"

import type { ApnaModalDragHandleProps, ApnaModalSide } from "../types"
import { defaultClassNames, mergeClassNames } from "../styles/default-class-names"
import { cn } from "../utils/cn"
import { DrawerHandle } from "../ui/drawer"

export function ApnaModalDragHandle({
  className,
  classNames,
  side = "bottom",
  ...props
}: ApnaModalDragHandleProps &
  Omit<React.ComponentProps<"div">, keyof ApnaModalDragHandleProps>) {
  const merged = mergeClassNames(defaultClassNames, classNames)

  if (side === "left" || side === "right") {
    return null
  }

  return (
    <DrawerHandle
      data-side={side}
      className={cn(
        merged.dragHandle,
        "apna-modal-drag-handle--horizontal",
        side === "bottom" && "apna-modal-drag-handle--edge-bottom",
        side === "top" && "apna-modal-drag-handle--edge-top",
        className
      )}
      {...props}
    />
  )
}

ApnaModalDragHandle.displayName = "ApnaModalDragHandle"
