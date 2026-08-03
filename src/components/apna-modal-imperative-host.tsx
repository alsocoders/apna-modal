import * as React from "react"

import { ApnaConfirmModal } from "../apna-confirm-modal"
import { ApnaModal } from "../apna-modal"
import { ApnaModalBody } from "./modal-body"
import { ApnaModalFooter } from "./modal-footer"
import { ApnaModalHeader } from "./modal-header"
import { useApnaModalContext } from "../context/apna-modal-provider"

export function ApnaModalImperativeHost() {
  const { imperativeModals, updateImperativeOpen } = useApnaModalContext()

  return (
    <>
      {imperativeModals.map((entry) => {
        if (entry.type === "confirm" && entry.confirmOptions) {
          const options = entry.confirmOptions
          return (
            <ApnaConfirmModal
              key={entry.id}
              open={entry.open}
              onOpenChange={(nextOpen) => {
                if (!nextOpen) {
                  options.onCancel?.()
                }
                updateImperativeOpen(entry.id, nextOpen)
              }}
              title={options.title}
              description={options.description}
              confirmLabel={options.confirmLabel}
              cancelLabel={options.cancelLabel}
              variant={options.variant}
              onConfirm={options.onConfirm}
              onCancel={options.onCancel}
              className={options.className}
              overlayClassName={options.overlayClassName}
              classNames={options.classNames}
            />
          )
        }

        if (entry.type === "modal" && entry.modalOptions) {
          const options = entry.modalOptions
          return (
            <ApnaModal
              key={entry.id}
              open={entry.open}
              onOpenChange={(nextOpen) => {
                if (!nextOpen) {
                  options.onClose?.()
                }
                updateImperativeOpen(entry.id, nextOpen)
              }}
              variant={options.variant}
              side={options.side}
              size={options.size}
              draggable={options.draggable}
              dismissThreshold={options.dismissThreshold}
              className={options.className}
              overlayClassName={options.overlayClassName}
              classNames={options.classNames}
            >
              {(options.title || options.description) && (
                <ApnaModalHeader
                  title={options.title}
                  description={options.description}
                  onClose={() => updateImperativeOpen(entry.id, false)}
                />
              )}
              {options.content ? (
                <ApnaModalBody>{options.content}</ApnaModalBody>
              ) : null}
              {options.footer ? (
                <ApnaModalFooter>{options.footer}</ApnaModalFooter>
              ) : null}
            </ApnaModal>
          )
        }

        return null
      })}
    </>
  )
}
