import * as React from "react"

export function useControllableOpen(
  open: boolean | undefined,
  defaultOpen: boolean | undefined,
  onOpenChange: ((open: boolean) => void) | undefined
) {
  const isControlled = open !== undefined
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(
    defaultOpen ?? false
  )
  const [controlledOpen, setControlledOpen] = React.useState(open ?? false)

  React.useEffect(() => {
    if (isControlled) {
      setControlledOpen(open ?? false)
    }
  }, [isControlled, open])

  const currentOpen = isControlled ? controlledOpen : uncontrolledOpen

  const setOpen = React.useCallback(
    (nextOpen: boolean) => {
      if (isControlled) {
        setControlledOpen(nextOpen)
      } else {
        setUncontrolledOpen(nextOpen)
      }
      onOpenChange?.(nextOpen)
    },
    [isControlled, onOpenChange]
  )

  return [currentOpen, setOpen] as const
}
