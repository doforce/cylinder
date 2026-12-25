import { Suspense, lazy, useSyncExternalStore } from "react"

const Toaster = lazy(() =>
  import("@/components/ui/sonner").then(module => ({ default: module.Toaster })),
)

let requested = false
const listeners = new Set<() => void>()

export function requestToaster() {
  if (requested) return
  requested = true
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function getSnapshot() {
  return requested
}

function getServerSnapshot() {
  return false
}

export function LazyToaster() {
  const show = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  if (!show) return null
  return (
    <Suspense fallback={null}>
      <Toaster />
    </Suspense>
  )
}
