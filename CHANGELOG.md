# Changelog

## 0.1.2 — 2026-08-09

### Added

- `body-scroll-lock` utility — prevents background scroll when modal/drawer is open
- `ApnaModalDismissContext` and `ModalClose` component for nested dismiss control
- Exported dismiss context helpers from package entry

### Fixed

- Modal and drawer body scroll lock on open/close
- Confirm modal and imperative host dismiss behavior
- Modal header close button and controllable open state edge cases

## 0.1.1 — 2026-08-03

### Fixed

- Stacked z-index and drawer drag-to-dismiss improvements

## 0.1.0 — 2026-08-01

### Added

- `ApnaModal`, `ApnaDrawer`, `ApnaConfirmModal` with stacked z-index
- Imperative `modal.open()` API via `ApnaModalProvider`
- Vanilla CSS theming with shadcn token fallbacks
