import * as React from "react"

import { useApnaModalContext } from "../context/apna-modal-provider"
import type { ApnaModalConfirmOptions, ApnaModalOpenOptions } from "../types"

export function useApnaModal() {
  const {
    openImperativeModal,
    openImperativeConfirm,
    closeImperative,
    imperativeModals,
  } = useApnaModalContext()

  const open = React.useCallback(
    (options: ApnaModalOpenOptions) => openImperativeModal(options),
    [openImperativeModal]
  )

  const confirm = React.useCallback(
    (options: ApnaModalConfirmOptions) => openImperativeConfirm(options),
    [openImperativeConfirm]
  )

  const close = React.useCallback(
    (id: string) => closeImperative(id),
    [closeImperative]
  )

  return { open, confirm, close, modals: imperativeModals }
}
