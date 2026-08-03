import * as React from "react"
import { ApnaDatePicker } from "@alsocoder/apna-date-picker"
import {
  ApnaConfirmModal,
  ApnaModal,
  ApnaModalBody,
  ApnaModalFooter,
  ApnaModalHeader,
  ApnaModalProvider,
  useApnaModal,
} from "@alsocoder/apna-modal"
import { ApnaSelect } from "@alsocoder/apna-select"

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm">
      <h2 className="mb-3 text-sm font-semibold text-neutral-800">{title}</h2>
      {children}
    </section>
  )
}

function DemoButton({
  children,
  onClick,
  variant = "default",
}: {
  children: React.ReactNode
  onClick: () => void
  variant?: "default" | "danger"
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        variant === "danger"
          ? "rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700"
          : "rounded-lg bg-neutral-900 px-3 py-2 text-sm font-medium text-white hover:bg-neutral-800"
      }
    >
      {children}
    </button>
  )
}

function BasicModalDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <Section title="Basic modal">
      <DemoButton onClick={() => setOpen(true)}>Open modal</DemoButton>
      <ApnaModal open={open} onOpenChange={setOpen} size="md">
        <ApnaModalHeader
          title="Edit profile"
          description="Update your public information."
          onClose={() => setOpen(false)}
        />
        <ApnaModalBody>
          <p className="text-sm text-neutral-600">
            Modal with header, body, and footer using vanilla CSS from
            @alsocoder/apna-modal.
          </p>
        </ApnaModalBody>
        <ApnaModalFooter>
          <DemoButton onClick={() => setOpen(false)}>Cancel</DemoButton>
          <DemoButton onClick={() => setOpen(false)}>Save</DemoButton>
        </ApnaModalFooter>
      </ApnaModal>
    </Section>
  )
}

function StackedModalDemo() {
  const [openOuter, setOpenOuter] = React.useState(false)
  const [openInner, setOpenInner] = React.useState(false)

  return (
    <Section title="Stacked modals">
      <DemoButton onClick={() => setOpenOuter(true)}>Open outer modal</DemoButton>
      <ApnaModal open={openOuter} onOpenChange={setOpenOuter} size="md">
        <ApnaModalHeader
          title="Outer modal (z-index stack)"
          onClose={() => setOpenOuter(false)}
        />
        <ApnaModalBody>
          <p className="mb-3 text-sm text-neutral-600">
            Open another modal on top to verify z-index increments.
          </p>
          <DemoButton onClick={() => setOpenInner(true)}>Open inner modal</DemoButton>
        </ApnaModalBody>
      </ApnaModal>

      <ApnaModal open={openInner} onOpenChange={setOpenInner} size="sm">
        <ApnaModalHeader
          title="Inner modal"
          onClose={() => setOpenInner(false)}
        />
        <ApnaModalBody>
          <p className="text-sm text-neutral-600">
            This modal should appear above the outer overlay.
          </p>
        </ApnaModalBody>
      </ApnaModal>
    </Section>
  )
}

function ConfirmModalDemo() {
  const [openDefault, setOpenDefault] = React.useState(false)
  const [openDestructive, setOpenDestructive] = React.useState(false)

  return (
    <Section title="Confirmation modals">
      <div className="flex flex-wrap gap-2">
        <DemoButton onClick={() => setOpenDefault(true)}>Confirm default</DemoButton>
        <DemoButton variant="danger" onClick={() => setOpenDestructive(true)}>
          Confirm destructive
        </DemoButton>
      </div>

      <ApnaConfirmModal
        open={openDefault}
        onOpenChange={setOpenDefault}
        title="Save changes?"
        description="Your updates will be applied immediately."
        confirmLabel="Save"
        onConfirm={() => undefined}
      />

      <ApnaConfirmModal
        open={openDestructive}
        onOpenChange={setOpenDestructive}
        title="Delete item?"
        description="This action cannot be undone."
        confirmLabel="Delete"
        variant="destructive"
        onConfirm={() => undefined}
      />
    </Section>
  )
}

function DrawerDemo({
  side,
}: {
  side: "top" | "bottom" | "left" | "right"
}) {
  const [open, setOpen] = React.useState(false)
  const canDrag = side === "bottom" || side === "top"

  return (
    <>
      <DemoButton onClick={() => setOpen(true)}>{side} drawer</DemoButton>
      <ApnaModal
        open={open}
        onOpenChange={setOpen}
        variant="drawer"
        side={side}
        draggable={canDrag}
      >
        <ApnaModalHeader
          title={`${side} drawer`}
          description={
            canDrag
              ? "Drag the handle to dismiss."
              : "Close with the X button or overlay click."
          }
          onClose={() => setOpen(false)}
        />
        <ApnaModalBody>
          <p className="text-sm text-neutral-600">
            {canDrag
              ? `Drawer with drag-to-dismiss on the ${side} edge.`
              : `${side} drawer — no drag dismiss, use close button or overlay.`}
          </p>
        </ApnaModalBody>
      </ApnaModal>
    </>
  )
}

function DrawersDemo() {
  return (
    <Section title="Drawers (draggable)">
      <div className="flex flex-wrap gap-2">
        <DrawerDemo side="bottom" />
        <DrawerDemo side="top" />
        <DrawerDemo side="left" />
        <DrawerDemo side="right" />
      </div>
    </Section>
  )
}

function ImperativeModalDemo() {
  const modal = useApnaModal()

  return (
    <Section title="useApnaModal() imperative API">
      <div className="flex flex-wrap gap-2">
        <DemoButton
          onClick={() =>
            modal.open({
              title: "Imperative modal",
              description: "Opened via useApnaModal().open()",
              content: (
                <p className="text-sm text-neutral-600">
                  Content rendered by the imperative host inside ApnaModalProvider.
                </p>
              ),
              footer: (
                <DemoButton
                  onClick={() => {
                    const last = modal.modals[modal.modals.length - 1]
                    if (last) modal.close(last.id)
                  }}
                >
                  Close
                </DemoButton>
              ),
            })
          }
        >
          Open imperative modal
        </DemoButton>
        <DemoButton
          variant="danger"
          onClick={() =>
            modal.confirm({
              title: "Imperative confirm",
              description: "Opened via useApnaModal().confirm()",
              variant: "destructive",
              confirmLabel: "Yes, delete",
              onConfirm: () => undefined,
            })
          }
        >
          Open imperative confirm
        </DemoButton>
      </div>
    </Section>
  )
}

function DatePickerInModalDemo() {
  const [open, setOpen] = React.useState(false)
  const [date, setDate] = React.useState<string | undefined>(undefined)

  return (
    <Section title="DatePicker inside modal">
      <DemoButton onClick={() => setOpen(true)}>Open modal with DatePicker</DemoButton>
      <ApnaModal open={open} onOpenChange={setOpen} size="md">
        <ApnaModalHeader
          title="Schedule event"
          description="Calendar should appear above the modal overlay."
          onClose={() => setOpen(false)}
        />
        <ApnaModalBody>
          <ApnaDatePicker
            value={date}
            onValueChange={setDate}
            placeholder="Pick a date"
          />
        </ApnaModalBody>
        <ApnaModalFooter>
          <DemoButton onClick={() => setOpen(false)}>Done</DemoButton>
        </ApnaModalFooter>
      </ApnaModal>
    </Section>
  )
}

function DatePickerStackedModalDemo() {
  const [openOuter, setOpenOuter] = React.useState(false)
  const [openInner, setOpenInner] = React.useState(false)
  const [date, setDate] = React.useState<string | undefined>(undefined)

  return (
    <Section title="DatePicker inside stacked modal">
      <DemoButton onClick={() => setOpenOuter(true)}>Open stacked modal demo</DemoButton>
      <ApnaModal open={openOuter} onOpenChange={setOpenOuter} size="lg">
        <ApnaModalHeader title="Outer modal" onClose={() => setOpenOuter(false)} />
        <ApnaModalBody>
          <div className="flex flex-wrap gap-2">
            <DemoButton onClick={() => setOpenInner(true)}>Open inner modal</DemoButton>
          </div>
        </ApnaModalBody>
      </ApnaModal>

      <ApnaModal open={openInner} onOpenChange={setOpenInner} size="md">
        <ApnaModalHeader
          title="Inner modal + DatePicker"
          onClose={() => setOpenInner(false)}
        />
        <ApnaModalBody className="space-y-3">
          <ApnaDatePicker
            value={date}
            onValueChange={setDate}
            placeholder="Nested date picker"
          />
          <ApnaSelect
            options={[
              { value: "a", label: "Option A" },
              { value: "b", label: "Option B" },
            ]}
            placeholder="Nested select"
          />
        </ApnaModalBody>
      </ApnaModal>
    </Section>
  )
}

export default function App() {
  return (
    <ApnaModalProvider baseZIndex={500} zIndexStep={1} maxStack={10}>
      <div className="min-h-screen bg-neutral-50 px-4 py-8 font-sans text-neutral-900">
        <div className="mx-auto max-w-3xl space-y-4">
          <header className="mb-6">
            <h1 className="text-2xl font-bold">@alsocoder/apna-modal</h1>
            <p className="mt-1 text-sm text-neutral-600">
              Playground — vanilla CSS modals, drawers, stacked z-index, nested overlays.
            </p>
          </header>

          <BasicModalDemo />
          <StackedModalDemo />
          <ConfirmModalDemo />
          <DrawersDemo />
          <ImperativeModalDemo />
          <DatePickerInModalDemo />
          <DatePickerStackedModalDemo />
        </div>
      </div>
    </ApnaModalProvider>
  )
}
