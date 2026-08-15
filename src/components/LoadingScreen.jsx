import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

export default function LoadingScreen() {
  const containerRef = useRef(null)
  
  useGSAP(() => {
    const tl = gsap.timeline()
    
    tl.to('.loading-progress', {
      width: '100%',
      duration: 2,
      ease: 'power3.inOut'
    }).to('.loading-text', {
      opacity: 0,
      duration: 0.4
    }, "-=0.2").to('.loading-logo', {
      y: -20,
      opacity: 0,
      duration: 0.5
    }, "-=0.1").to(containerRef.current, {
      opacity: 0,
      duration: 0.6,
      ease: 'power2.inOut'
    })
    
  }, { scope: containerRef })
  
  return (
    <div ref={containerRef} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-nearBlack text-ivory">
      <h1 className="loading-logo text-4xl md:text-6xl font-serif tracking-widest mb-4">AZADI</h1>
      <p className="loading-text text-metadata mb-8 text-paper/70">Loading the Archive</p>
      <div className="w-48 md:w-64 h-[1px] bg-white/20">
        <div className="loading-progress h-full bg-ivory w-0"></div>
      </div>
    </div>
  )
}
