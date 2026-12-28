export function releaseBodyScrollLock() {
  if (typeof document === "undefined") return

  const clean = () => {
    if (typeof document === "undefined") return

    // Do not remove locks if another dialog or drawer is currently open
    const hasOtherDialog = document.querySelector(
      "[role='dialog'], [aria-modal='true'], [data-slot='dialog-content'], [data-slot='apna-modal-content'], [data-vaul-drawer]"
    )
    if (hasOtherDialog) return

    const body = document.body
    if (body) {
      body.style.removeProperty("pointer-events")
      body.style.removeProperty("overflow")
      body.removeAttribute("data-scroll-locked")
      body.removeAttribute("data-radix-scroll-lock-disabled")
    }

    const html = document.documentElement
    if (html) {
      html.style.removeProperty("overflow")
      html.style.removeProperty("pointer-events")
    }

    const root = document.getElementById("root")
    if (root && root.getAttribute("aria-hidden") === "true") {
      root.removeAttribute("aria-hidden")
    }
  }

  // Run synchronously
  clean()

  // Run deferred to outlast Radix / Vaul unmount race conditions
  if (typeof window !== "undefined") {
    if (typeof window.requestAnimationFrame === "function") {
      window.requestAnimationFrame(clean)
    }
    window.setTimeout(clean, 0)
    window.setTimeout(clean, 50)
    window.setTimeout(clean, 150)
  }
}
