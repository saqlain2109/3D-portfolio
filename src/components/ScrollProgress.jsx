import React, { useEffect, useRef } from 'react'

// Thin bar at the top that shows how far the page is scrolled.
const ScrollProgress = () => {
  const barRef = useRef(null)

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)

    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className="fixed top-0 left-0 h-[3px] w-full origin-left scale-x-0 z-[130] bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-400 pointer-events-none"
    />
  )
}

export default ScrollProgress
