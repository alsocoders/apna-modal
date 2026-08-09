import * as React from "react"

import type {
  ApnaModalConfirmOptions,
  ApnaModalOpenOptions,
  ImperativeModalEntry,
  ModalStackEntry,
} from "../types"
import {
  APNA_NESTED_Z_POPOVER_OFFSET,
  APNA_NESTED_Z_SELECT_OFFSET,
  NESTED_Z_POPOVER_VAR,
  NESTED_Z_SELECT_VAR,
} from "../types"
import { ApnaModalImperativeHost } from "../components/apna-modal-imperative-host"
import { releaseBodyScrollLock } from "../utils/body-scroll-lock"

const IMPERATIVE_CLOSE_MS = 200

type ApnaModalContextValue = {
  baseZIndex: number
  zIndexStep: number
  maxStack: number
  register: (id: string) => ModalStackEntry | null
  unregister: (id: string) => void
  imperativeModals: ImperativeModalEntry[]
  openImperativeModal: (options: ApnaModalOpenOptions) => string
  openImperativeConfirm: (options: ApnaModalConfirmOptions) => string
  closeImperative: (id: string) => void
  updateImperativeOpen: (id: string, open: boolean) => void
}

const ApnaModalContext = React.createContext<ApnaModalContextValue | null>(null)

function syncBodyNestedZ(stack: ModalStackEntry[], baseZIndex: number) {
  if (stack.length === 0) {
    document.body.style.removeProperty(NESTED_Z_POPOVER_VAR)
    document.body.style.removeProperty(NESTED_Z_SELECT_VAR)
    return
  }

  const topZ = stack[stack.length - 1].zIndex
  document.body.style.setProperty(
    NESTED_Z_POPOVER_VAR,
    String(topZ + APNA_NESTED_Z_POPOVER_OFFSET)
  )
  document.body.style.setProperty(
    NESTED_Z_SELECT_VAR,
    String(topZ + APNA_NESTED_Z_SELECT_OFFSET)
  )
}

export function useApnaModalContext() {
  const context = React.useContext(ApnaModalContext)
  if (!context) {
    throw new Error("useApnaModalContext must be used within ApnaModalProvider")
  }
  return context
}

export function useApnaModalContextOptional() {
  return React.useContext(ApnaModalContext)
}

export function ApnaModalProvider({
  children,
  baseZIndex = 500,
  zIndexStep = 1,
  maxStack = 10,
}: {
  children: React.ReactNode
  baseZIndex?: number
  zIndexStep?: number
  maxStack?: number
}) {
  const [stack, setStack] = React.useState<ModalStackEntry[]>([])
  const [imperativeModals, setImperativeModals] = React.useState<
    ImperativeModalEntry[]
  >([])
  const closeTimersRef = React.useRef<Map<string, number>>(new Map())

  const register = React.useCallback(
    (id: string): ModalStackEntry | null => {
      let result: ModalStackEntry | null = null

      setStack((prev) => {
        if (prev.some((entry) => entry.id === id)) {
          const existing = prev.find((entry) => entry.id === id)!
          result = existing
          return prev
        }

        if (prev.length >= maxStack) {
          return prev
        }

        const entry = {
          id,
          index: prev.length,
          zIndex: baseZIndex + prev.length * zIndexStep,
        }
        result = entry
        const next = [...prev, entry]
        syncBodyNestedZ(next, baseZIndex)
        return next
      })

      return result
    },
    [baseZIndex, zIndexStep, maxStack]
  )

  const unregister = React.useCallback(
    (id: string) => {
      setStack((prev) => {
        const filtered = prev.filter((entry) => entry.id !== id)
        const next = filtered.map((entry, index) => ({
          id: entry.id,
          index,
          zIndex: baseZIndex + index * zIndexStep,
        }))
        syncBodyNestedZ(next, baseZIndex)
        return next
      })
    },
    [baseZIndex, zIndexStep]
  )

  React.useEffect(() => {
    return () => {
      document.body.style.removeProperty(NESTED_Z_POPOVER_VAR)
      document.body.style.removeProperty(NESTED_Z_SELECT_VAR)
      for (const timer of closeTimersRef.current.values()) {
        window.clearTimeout(timer)
      }
      closeTimersRef.current.clear()
      releaseBodyScrollLock()
    }
  }, [])

  const openImperativeModal = React.useCallback(
    (options: ApnaModalOpenOptions) => {
      const id = `apna-modal-${crypto.randomUUID()}`
      setImperativeModals((prev) => [
        ...prev,
        { id, type: "modal", open: true, modalOptions: options },
      ])
      return id
    },
    []
  )

  const openImperativeConfirm = React.useCallback(
    (options: ApnaModalConfirmOptions) => {
      const id = `apna-modal-confirm-${crypto.randomUUID()}`
      setImperativeModals((prev) => [
        ...prev,
        { id, type: "confirm", open: true, confirmOptions: options },
      ])
      return id
    },
    []
  )

  const closeImperative = React.useCallback((id: string) => {
    const timer = closeTimersRef.current.get(id)
    if (timer) {
      window.clearTimeout(timer)
      closeTimersRef.current.delete(id)
    }

    setImperativeModals((prev) => {
      const next = prev.filter((entry) => entry.id !== id)
      if (next.length === 0) {
        releaseBodyScrollLock()
      }
      return next
    })
  }, [])

  const updateImperativeOpen = React.useCallback((id: string, open: boolean) => {
    if (!open) {
      setImperativeModals((prev) =>
        prev.map((entry) => (entry.id === id ? { ...entry, open: false } : entry))
      )

      const existing = closeTimersRef.current.get(id)
      if (existing) {
        window.clearTimeout(existing)
      }

      const timer = window.setTimeout(() => {
        closeTimersRef.current.delete(id)
        closeImperative(id)
      }, IMPERATIVE_CLOSE_MS)

      closeTimersRef.current.set(id, timer)
      return
    }

    setImperativeModals((prev) =>
      prev.map((entry) => (entry.id === id ? { ...entry, open } : entry))
    )
  }, [closeImperative])

  const value = React.useMemo(
    () => ({
      baseZIndex,
      zIndexStep,
      maxStack,
      register,
      unregister,
      imperativeModals,
      openImperativeModal,
      openImperativeConfirm,
      closeImperative,
      updateImperativeOpen,
    }),
    [
      baseZIndex,
      zIndexStep,
      maxStack,
      register,
      unregister,
      imperativeModals,
      openImperativeModal,
      openImperativeConfirm,
      closeImperative,
      updateImperativeOpen,
    ]
  )

  return (
    <ApnaModalContext.Provider value={value}>
      {children}
      <ApnaModalImperativeHost />
    </ApnaModalContext.Provider>
  )
}
