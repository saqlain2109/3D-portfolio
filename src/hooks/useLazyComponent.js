import { useEffect, useState } from 'react'

// Loads a React component from a dynamic import only when `active` is true.
// Unlike React.lazy + Suspense, it never hides the page content or shows a broken fallback image.
export default function useLazyComponent(loader, active) {
  const [Component, setComponent] = useState(null)

  useEffect(() => {
    if (!active || Component) return
    let cancelled = false
    loader()
      .then((mod) => {
        if (!cancelled) setComponent(() => mod.default)
      })
      .catch(() => {
        // ignore load error; the placeholder stays visible
      })
    return () => {
      cancelled = true
    }
  }, [active, Component, loader])

  return Component
}
