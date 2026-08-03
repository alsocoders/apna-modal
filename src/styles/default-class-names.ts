export const defaultClassNames = {
  overlay: "apna-modal-overlay",
  content: "apna-modal-content",
  header: "apna-modal-header",
  headerTitle: "apna-modal-header-title",
  headerClose: "apna-modal-header-close",
  body: "apna-modal-body",
  footer: "apna-modal-footer",
  dragHandle: "apna-modal-drag-handle",
  confirm: "apna-modal-confirm",
  confirmTitle: "apna-modal-confirm-title",
  confirmDescription: "apna-modal-confirm-description",
  confirmActions: "apna-modal-confirm-actions",
  confirmCancel: "apna-modal-confirm-cancel",
  confirmButton: "apna-modal-confirm-button",
} as const

export type DefaultClassNames = typeof defaultClassNames

export function mergeClassNames(
  defaults: Record<string, string>,
  overrides?: Partial<Record<string, string>>
): Record<string, string> {
  const merged = { ...defaults }

  if (overrides) {
    for (const key of Object.keys(overrides)) {
      const value = overrides[key]
      if (value) {
        merged[key] = `${merged[key] ?? ""} ${value}`.trim()
      }
    }
  }

  return merged
}
