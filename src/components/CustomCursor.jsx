import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function CustomCursor() {
  const cursorRef = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    // Only run on non-touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return
    // Respect reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const cursor = cursorRef.current
    const text = textRef.current

    // Set initial position off-screen
    gsap.set(cursor, { x: -100, y: -100, xPercent: -50, yPercent: -50 })

    // Use GSAP quickTo for highly performant mouse tracking
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.2, ease: "power3" })
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.2, ease: "power3" })

    const moveCursor = (e) => {
      xTo(e.clientX)
      yTo(e.clientY)
    }

    const handleHoverIn = (e) => {
      const target = e.target.closest('a, button, .cursor-pointer')
      if (target) {
        gsap.to(cursor, { 
          scale: 3, 
          backgroundColor: 'rgba(233, 138, 44, 0.2)', // saffron tint
          borderColor: 'transparent',
          duration: 0.3 
        })
        
        // Custom labels based on attributes (e.g. data-cursor="EXPLORE")
        const label = target.getAttribute('data-cursor')
        if (label) {
          text.innerText = label
          gsap.to(text, { opacity: 1, duration: 0.2 })
        }
      }
    }

    const handleHoverOut = () => {
      gsap.to(cursor, { 
        scale: 1, 
        backgroundColor: 'transparent', 
        borderColor: 'rgba(243, 235, 221, 0.5)', // ivory tint
        duration: 0.3 
      })
      gsap.to(text, { opacity: 0, duration: 0.2 })
      text.innerText = ""
    }

    window.addEventListener('mousemove', moveCursor)
    document.addEventListener('mouseover', handleHoverIn)
    document.addEventListener('mouseout', handleHoverOut)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      document.addEventListener('mouseover', handleHoverIn)
      document.addEventListener('mouseout', handleHoverOut)
    }
  }, [])

  return (
    <div 
      ref={cursorRef} 
      className="hidden md:flex pointer-events-none fixed top-0 left-0 w-6 h-6 rounded-full border border-ivory/50 z-[100] items-center justify-center mix-blend-difference"
    >
      <span ref={textRef} className="opacity-0 text-[6px] font-sans tracking-widest text-ivory font-bold uppercase"></span>
    </div>
  )
}
