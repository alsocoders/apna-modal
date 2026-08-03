import type { ModalStackEntry } from "../types"

export function createStackEntry(
  id: string,
  index: number,
  baseZIndex: number,
  zIndexStep: number
): ModalStackEntry {
  return {
    id,
    index,
    zIndex: baseZIndex + index * zIndexStep,
  }
}

export function registerInStack(
  stack: ModalStackEntry[],
  id: string,
  baseZIndex: number,
  zIndexStep: number,
  maxStack: number
): ModalStackEntry | null {
  if (stack.length >= maxStack) {
    return null
  }

  return createStackEntry(id, stack.length, baseZIndex, zIndexStep)
}

export function unregisterFromStack(
  stack: ModalStackEntry[],
  id: string,
  baseZIndex: number,
  zIndexStep: number
): ModalStackEntry[] {
  const filtered = stack.filter((entry) => entry.id !== id)
  return reindexStack(filtered, baseZIndex, zIndexStep)
}

export function reindexStack(
  stack: ModalStackEntry[],
  baseZIndex: number,
  zIndexStep: number
): ModalStackEntry[] {
  return stack.map((entry, index) =>
    createStackEntry(entry.id, index, baseZIndex, zIndexStep)
  )
}

export function getTopZIndex(
  stack: ModalStackEntry[],
  baseZIndex: number
): number {
  if (stack.length === 0) return baseZIndex
  return stack[stack.length - 1].zIndex
}
