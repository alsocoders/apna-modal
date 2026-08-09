export function releaseBodyScrollLock() {
  if (typeof document === "undefined") return

  const body = document.body
  body.style.removeProperty("pointer-events")
  body.style.removeProperty("overflow")
  body.removeAttribute("data-scroll-locked")
  body.removeAttribute("data-radix-scroll-lock-disabled")
}
