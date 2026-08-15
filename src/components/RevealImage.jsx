import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function RevealImage({ src, alt, className = "", containerClassName = "" }) {
  const containerRef = useRef(null)
  const imageRef = useRef(null)

  useGSAP(() => {
    // Initial state setup for clip-path reveal
    gsap.set(containerRef.current, { clipPath: 'inset(10% 10% 10% 10%)' })
    gsap.set(imageRef.current, { scale: 1.15, opacity: 0, x: -20 })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 75%',
        toggleActions: 'play none none reverse'
      }
    })

    tl.to(containerRef.current, {
      clipPath: 'inset(0% 0% 0% 0%)',
      duration: 1.5,
      ease: 'power3.inOut'
    }, 0)
    
    tl.to(imageRef.current, {
      scale: 1,
      opacity: 1,
      x: 0,
      duration: 1.6,
      ease: 'power2.out'
    }, 0)

  }, { scope: containerRef })

  return (
    <div ref={containerRef} className={`overflow-hidden ${containerClassName}`}>
      <img ref={imageRef} src={src} alt={alt} className={`w-full h-full object-cover ${className}`} loading="lazy" />
    </div>
  )
}
