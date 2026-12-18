import React, { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

const TitleHeader = ({ title, sub }) => {
  const rootRef = useRef(null)
  const lineRef = useRef(null)

  useGSAP(() => {
    const root = rootRef.current
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    gsap.fromTo(
      root,
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: { trigger: root, start: 'top 88%', once: true },
      }
    )

    gsap.fromTo(
      lineRef.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 0.8,
        delay: 0.2,
        ease: 'power2.out',
        scrollTrigger: { trigger: root, start: 'top 88%', once: true },
      }
    )
  }, [])

  return (
    <div ref={rootRef} className='flex flex-col items-center gap-4'>
        <div className='hero-badge font-tech tracking-wider uppercase text-xs md:text-sm text-cyan-300 border border-cyan-500/25 bg-cyan-950/20 shadow-[0_0_12px_rgba(6,182,212,0.1)]'>
            <p>{sub}</p>
        </div>
        <h2 className="font-display font-bold md:text-5xl text-3xl text-center tracking-tight text-white">
            {title}
        </h2>
        <div ref={lineRef} className='title-line h-0.5 w-24 md:w-36 rounded-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent origin-center' />
    </div>
  )
}

export default TitleHeader
