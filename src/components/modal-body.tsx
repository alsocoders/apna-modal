import * as React from "react"

import type { ApnaModalBodyProps } from "../types"
import { defaultClassNames, mergeClassNames } from "../styles/default-class-names"
import { cn } from "../utils/cn"

export function ApnaModalBody({
  className,
  classNames,
  children,
}: ApnaModalBodyProps) {
  const merged = mergeClassNames(defaultClassNames, classNames)

  return (
    <div data-slot="apna-modal-body" className={cn(merged.body, className)}>
      {children}
    </div>
  )
}
