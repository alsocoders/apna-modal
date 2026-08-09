import * as React from "react"

import { ApnaModalDragHandle } from "./components/modal-drag-handle"
import { ApnaModalDismissProvider } from "./context/apna-modal-dismiss-context"
import { useApnaModalContextOptional } from "./context/apna-modal-provider"
import { useControllableOpen } from "./hooks/use-controllable"
import { defaultClassNames, mergeClassNames } from "./styles/default-class-names"
import type { ApnaModalProps } from "./types"
import { cn } from "./utils/cn"
import { preventDismissOnNestedOverlay } from "./utils/nested-overlay"
import { releaseBodyScrollLock } from "./utils/body-scroll-lock"
import {
  Dialog,
  DialogContent,
  DialogOverlay,
  DialogPortal,
} from "./ui/dialog"
import {
  Drawer,
  DrawerContent,
  DrawerHandle,
  DrawerOverlay,
  DrawerPortal,
} from "./ui/drawer"

function useModalZIndex(modalId: string, open: boolean) {
  const context = useApnaModalContextOptional()
  const [zIndex, setZIndex] = React.useState(context?.baseZIndex ?? 500)

  React.useEffect(() => {
    if (!open || !context) return

    const entry = context.register(modalId)
    if (entry) {
      setZIndex(entry.zIndex)
    }

    return () => {
      context.unregister(modalId)
    }
  }, [open, modalId, context])

  return zIndex
}

function toVaulCloseThreshold(dismissThreshold: number) {
  return Math.min(0.95, Math.max(0.15, dismissThreshold / 500))
}

export function ApnaModal({
  open,
  defaultOpen,
  onOpenChange,
  variant = "modal",
  side = "bottom",
  size = "md",
  draggable: draggableProp = variant === "drawer",
  dismissThreshold = 120,
  showDragHandle = true,
  className,
  overlayClassName,
  classNames,
  children,
}: ApnaModalProps) {
  const modalId = React.useId()
  const isVerticalDrawer = side === "bottom" || side === "top"
  const drawerDraggable =
    variant === "drawer" && isVerticalDrawer && draggableProp
  const [currentOpen, setOpen] = useControllableOpen(
    open,
    defaultOpen,
    onOpenChange
  )
  const dismiss = React.useCallback(() => {
    setOpen(false)
  }, [setOpen])
  const zIndex = useModalZIndex(modalId, currentOpen)

  React.useEffect(() => {
    if (currentOpen || typeof document === "undefined") return
    releaseBodyScrollLock()
  }, [currentOpen])

  React.useEffect(() => {
    return () => {
      releaseBodyScrollLock()
    }
  }, [])

  const merged = mergeClassNames(defaultClassNames, classNames)

  const hasDragHandleChild = React.Children.toArray(children).some((child) => {
    if (!React.isValidElement(child)) return false
    const type = child.type as { displayName?: string; name?: string }
    return (
      child.type === ApnaModalDragHandle ||
      type?.displayName === "ApnaModalDragHandle" ||
      type?.name === "ApnaModalDragHandle"
    )
  })

  const showAutoHandle =
    variant === "drawer" &&
    drawerDraggable &&
    showDragHandle &&
    !hasDragHandleChild

  if (variant === "drawer") {
    const contentClassName = cn(
      merged.content,
      `apna-modal-content--drawer-${side}`,
      "apna-modal-content--vaul",
      className
    )

    return (
      <ApnaModalDismissProvider dismiss={dismiss}>
        <Drawer
          open={currentOpen}
          onOpenChange={setOpen}
          direction={side}
          dismissible
          handleOnly={drawerDraggable ? showDragHandle : true}
          closeThreshold={toVaulCloseThreshold(dismissThreshold)}
        >
          <DrawerPortal>
            <DrawerOverlay
              className={cn(merged.overlay, overlayClassName)}
              style={{ zIndex }}
            />
            <DrawerContent
              className={contentClassName}
              style={{ zIndex }}
              onPointerDownOutside={preventDismissOnNestedOverlay}
              onInteractOutside={preventDismissOnNestedOverlay}
              onFocusOutside={preventDismissOnNestedOverlay}
            >
              {showAutoHandle ? (
                <DrawerHandle
                  className={cn(
                    merged.dragHandle,
                    "apna-modal-drag-handle--horizontal",
                    side === "bottom" && "apna-modal-drag-handle--edge-bottom",
                    side === "top" && "apna-modal-drag-handle--edge-top"
                  )}
                />
              ) : null}
              {children}
            </DrawerContent>
          </DrawerPortal>
        </Drawer>
      </ApnaModalDismissProvider>
    )
  }

  const contentClassName = cn(
    merged.content,
    `apna-modal-content--size-${size}`,
    className
  )

  return (
    <ApnaModalDismissProvider dismiss={dismiss}>
      <Dialog open={currentOpen} onOpenChange={setOpen}>
        <DialogPortal>
          <DialogOverlay
            className={cn(merged.overlay, overlayClassName)}
            style={{ zIndex }}
          />
          <DialogContent
            className={contentClassName}
            style={{ zIndex }}
            onPointerDownOutside={preventDismissOnNestedOverlay}
            onInteractOutside={preventDismissOnNestedOverlay}
            onFocusOutside={preventDismissOnNestedOverlay}
          >
            {children}
          </DialogContent>
        </DialogPortal>
      </Dialog>
    </ApnaModalDismissProvider>
  )
}
