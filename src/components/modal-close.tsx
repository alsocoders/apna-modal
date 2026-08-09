import * as React from "react"

import { useApnaModalDismiss } from "../context/apna-modal-dismiss-context"
import { cn } from "../utils/cn"

export type ApnaModalCloseProps = {
  asChild?: boolean
  className?: string
  children?: React.ReactNode
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children">

export function ApnaModalClose({
  asChild,
  className,
  children,
  onClick,
  type = "button",
  ...props
}: ApnaModalCloseProps) {
  const dismiss = useApnaModalDismiss()

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event)
    if (!event.defaultPrevented) {
      dismiss()
    }
  }

  if (asChild && React.isValidElement(children)) {
    const child = children as React.ReactElement<{
      onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void
      className?: string
    }>

    return React.cloneElement(child, {
      onClick: (event: React.MouseEvent<HTMLButtonElement>) => {
        child.props.onClick?.(event)
        if (!event.defaultPrevented) {
          dismiss()
        }
      },
      className: cn(child.props.className, className),
    })
  }

  return (
    <button type={type} className={className} onClick={handleClick} {...props}>
      {children}
    </button>
  )
}

ApnaModalClose.displayName = "ApnaModalClose"
