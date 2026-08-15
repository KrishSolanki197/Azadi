import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function Independence1947() {
  const containerRef = useRef(null)
  
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: '+=200%',
        pin: true,
        scrub: 1
      }
    })

    // Climax sequence
    tl.from('.climax-text-1', { opacity: 0, duration: 1, ease: 'power2.out' })
      .to('.climax-text-1', { opacity: 0, duration: 1, ease: 'power2.in' }, '+=0.5')
      
      .from('.climax-date', { scale: 0.8, opacity: 0, filter: 'blur(10px)', duration: 2, ease: 'power3.out' })
      
      // Background transitions from dark to light sky
      .to('.climax-bg-overlay', { opacity: 0, duration: 2 }, '-=1')
      .to('.climax-date', { color: '#0B0B0A', duration: 1 }, '-=1.5')
      
      .from('.climax-text-2', { opacity: 0, y: 20, duration: 1, color: '#0B0B0A' }, '+=0.5')
      .from('.climax-text-3', { opacity: 0, y: 20, duration: 1, stagger: 0.5, color: '#0B0B0A' }, '+=1')
      
  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="relative h-screen w-full bg-nearBlack overflow-hidden flex items-center justify-center">
      
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <img loading="lazy" decoding="async" 
          src="/15 aug 1947.png" 
          alt="15 August 1947" 
          className="w-full h-full object-cover" 
        />
        <div className="climax-bg-overlay absolute inset-0 bg-nearBlack z-10 transition-colors"></div>
      </div>

      <div className="relative z-20 flex flex-col items-center justify-center text-center w-full">
        
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <h2 className="climax-text-1 text-4xl md:text-6xl font-sans font-bold tracking-widest text-white uppercase">
            And then...
          </h2>
        </div>

        <h1 className="climax-date text-[12vw] font-serif leading-none text-white drop-shadow-2xl">
          15 AUGUST 1947
        </h1>

        <div className="mt-8 relative h-24">
          <h2 className="climax-text-2 absolute top-0 left-1/2 -translate-x-1/2 text-3xl md:text-5xl font-serif text-white tracking-widest uppercase whitespace-nowrap">
            India is free.
          </h2>
        </div>

        <div className="mt-24 flex flex-col gap-4 text-lg md:text-xl font-sans tracking-widest uppercase">
          <span className="climax-text-3">Remember the people.</span>
          <span className="climax-text-3">Remember the price.</span>
          <span className="climax-text-3">Remember the freedom.</span>
        </div>

      </div>

    </section>
  )
}
