import * as React from "react"

const ApnaModalDismissContext = React.createContext<(() => void) | null>(null)

export function ApnaModalDismissProvider({
  dismiss,
  children,
}: {
  dismiss: () => void
  children: React.ReactNode
}) {
  return (
    <ApnaModalDismissContext.Provider value={dismiss}>
      {children}
    </ApnaModalDismissContext.Provider>
  )
}

export function useApnaModalDismiss() {
  const dismiss = React.useContext(ApnaModalDismissContext)
  if (!dismiss) {
    throw new Error("useApnaModalDismiss must be used within ApnaModal")
  }
  return dismiss
}
