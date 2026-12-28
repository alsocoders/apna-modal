const NESTED_OVERLAY_SELECTORS = [
  "[data-slot='popover-content']",
  "[data-slot='popover-trigger']",
  "[data-slot='popover']",
  "[data-slot='apna-date-picker-popover-content']",
  "[data-slot='apna-date-picker-select-content']",
  "[data-radix-select-content]",
  "[data-radix-popper-content-wrapper]",
  ".apna-select-popover",
  ".apna-select-option",
  ".apna-select-trigger",
  ".apna-select-field",
  "[data-slot='apna-select']",
  ".apna-date-picker-popover",
  ".apna-date-picker-nav-select-content",
  ".apna-date-picker-nav-select-item",
  ".apna-date-picker-calendar-day-button",
  "[data-vaul-drawer]",
  "[data-slot='apna-media-library-content']",
  "[data-slot='apna-media-preview-content']",
  "[data-slot='apna-media-global-drop']",
  ".apna-media-library-modal",
  ".apna-media-global-drop",
] as const

export const APNA_NESTED_OVERLAY_SELECTOR = NESTED_OVERLAY_SELECTORS.join(",")

type OutsideDismissEvent = {
  preventDefault: () => void
  target?: EventTarget | null
  detail?: { originalEvent?: Event }
}

function resolveOutsideEventTarget(event: OutsideDismissEvent): Element | null {
  if (event.target instanceof Element) return event.target

  const originalTarget = event.detail?.originalEvent?.target
  if (originalTarget instanceof Element) return originalTarget

  return document.activeElement instanceof Element
    ? document.activeElement
    : null
}

function pathIncludesNestedOverlay(event: OutsideDismissEvent) {
  const originalEvent = event.detail?.originalEvent
  if (!originalEvent || !("composedPath" in originalEvent)) return false

  const path = originalEvent.composedPath()
  for (const node of path) {
    if (node instanceof Element && isInsideNestedOverlay(node)) {
      return true
    }
  }

  return false
}

export function isInsideNestedOverlay(target: EventTarget | null) {
  if (!(target instanceof Element)) return false
  return target.closest(APNA_NESTED_OVERLAY_SELECTOR) !== null
}

/** Keep modal/drawer open when interacting with portaled ApnaSelect / DatePicker overlays. */
export function preventDismissOnNestedOverlay(event: OutsideDismissEvent) {
  if (
    pathIncludesNestedOverlay(event) ||
    isInsideNestedOverlay(resolveOutsideEventTarget(event))
  ) {
    event.preventDefault()
  }
}
