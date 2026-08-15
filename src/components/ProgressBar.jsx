import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function ProgressBar() {
  const progressRef = useRef(null)
  
  useGSAP(() => {
    gsap.to(progressRef.current, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.1,
      }
    })
  }, [])

  return (
    <>
      {/* Scroll indicator - Bottom Left */}
      <div className="fixed bottom-8 left-6 md:bottom-10 md:left-12 z-40 mix-blend-difference text-ivory text-metadata flex flex-col gap-2">
        <span>1857</span>
        <div className="w-[1px] h-12 bg-white/30 mx-auto"></div>
        <span>1947</span>
      </div>
      
      {/* Progress Bar - Right Side */}
      <div className="fixed right-6 md:right-12 top-1/2 -translate-y-1/2 h-1/3 w-[1px] bg-white/20 z-40 mix-blend-difference">
        <div 
          ref={progressRef} 
          className="w-full h-full bg-ivory origin-top scale-y-0"
        ></div>
      </div>
    </>
  )
}
