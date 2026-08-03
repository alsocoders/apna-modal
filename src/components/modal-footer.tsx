import * as React from "react"

import type { ApnaModalFooterProps } from "../types"
import { defaultClassNames, mergeClassNames } from "../styles/default-class-names"
import { cn } from "../utils/cn"

export function ApnaModalFooter({
  className,
  classNames,
  children,
}: ApnaModalFooterProps) {
  const merged = mergeClassNames(defaultClassNames, classNames)

  return (
    <div data-slot="apna-modal-footer" className={cn(merged.footer, className)}>
      {children}
    </div>
  )
}
