import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function DandiMarch() {
  const containerRef = useRef(null)
  const pathRef = useRef(null)

  useGSAP(() => {
    // Get total length of SVG path
    const length = pathRef.current.getTotalLength()
    
    // Set initial dash states
    gsap.set(pathRef.current, {
      strokeDasharray: length,
      strokeDashoffset: length
    })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: '+=150%',
        pin: true,
        scrub: 1
      }
    })

    // Animate the path drawing
    tl.to(pathRef.current, {
      strokeDashoffset: 0,
      ease: 'none',
      duration: 2
    }, 0)

    // Fade in markers as the line passes them
    const markers = gsap.utils.toArray('.map-marker')
    markers.forEach((marker, i) => {
      tl.fromTo(marker, {
        scale: 0,
        opacity: 0
      }, {
        scale: 1,
        opacity: 1,
        duration: 0.1,
        ease: 'back.out(2)'
      }, (i / markers.length) * 2) // Staggered over the 2s timeline
    })

    // Date label changes based on progress
    tl.to('.date-label-1', { opacity: 0, duration: 0.1 }, 0.5)
      .to('.date-label-2', { opacity: 1, duration: 0.1 }, 0.5)
      .to('.date-label-2', { opacity: 0, duration: 0.1 }, 1.5)
      .to('.date-label-3', { opacity: 1, duration: 0.1 }, 1.5)

    // Final climax reveal
    tl.from('.dandi-climax', {
      opacity: 0,
      y: 20,
      duration: 0.3
    }, 2)

  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="relative h-screen w-full bg-[#D4C3A3] text-charcoal flex flex-col md:flex-row items-center justify-center p-6 md:p-12 overflow-hidden">
      
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-30 mix-blend-multiply pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/old-map.png')]"></div>

      <div className="w-full md:w-1/2 flex flex-col gap-8 relative z-10 p-6 md:p-12">
        <h2 className="text-5xl md:text-7xl font-serif leading-none text-archivalBrown">THE MARCH<br/>TO THE SEA</h2>
        
        <div className="relative h-16 text-2xl md:text-3xl font-serif text-charcoal/80">
          <div className="date-label-1 absolute inset-0 opacity-100">12 MARCH 1930 — SABARMATI</div>
          <div className="date-label-2 absolute inset-0 opacity-0">26 MARCH 1930 — BHARUCH</div>
          <div className="date-label-3 absolute inset-0 opacity-0">6 APRIL 1930 — DANDI</div>
        </div>

        <p className="text-lg md:text-xl font-sans text-charcoal/70 max-w-md">
          A 24-day march covering 240 miles. What began with 78 volunteers swelled into a massive movement that shook the foundations of the British Empire.
        </p>
        
        <div className="dandi-climax opacity-100 md:mt-8">
          <h3 className="text-3xl md:text-4xl font-serif text-mutedRed uppercase">The Salt Law was broken.</h3>
        </div>
      </div>

      <div className="w-full md:w-1/2 h-full flex items-center justify-center relative z-10">
        {/* Simple Abstract SVG representing the route from Sabarmati to Dandi */}
        <svg viewBox="0 0 500 800" className="w-full h-[70vh] max-h-full stroke-archivalBrown fill-none overflow-visible">
          {/* Base map outline (abstracted) */}
          <path d="M 100,50 Q 200,100 300,150 T 400,400 T 250,700" className="stroke-charcoal/10" strokeWidth="4" />
          
          {/* Animated Route Line */}
          <path 
            ref={pathRef}
            d="M 100,50 Q 200,100 300,150 T 400,400 T 250,700" 
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* Markers */}
          <g className="map-marker" transform="translate(100, 50)">
            <circle r="8" className="fill-mutedRed stroke-none" />
            <text x="15" y="5" className="fill-charcoal stroke-none font-sans text-sm tracking-wider uppercase">Sabarmati</text>
          </g>

          <g className="map-marker" transform="translate(250, 125)">
            <circle r="6" className="fill-charcoal stroke-none" />
            <text x="15" y="5" className="fill-charcoal stroke-none font-sans text-xs tracking-wider uppercase">Anand</text>
          </g>

          <g className="map-marker" transform="translate(400, 400)">
            <circle r="6" className="fill-charcoal stroke-none" />
            <text x="15" y="5" className="fill-charcoal stroke-none font-sans text-xs tracking-wider uppercase">Bharuch</text>
          </g>

          <g className="map-marker" transform="translate(325, 550)">
            <circle r="6" className="fill-charcoal stroke-none" />
            <text x="15" y="5" className="fill-charcoal stroke-none font-sans text-xs tracking-wider uppercase">Surat</text>
          </g>

          <g className="map-marker" transform="translate(250, 700)">
            <circle r="10" className="fill-mutedRed stroke-none" />
            <circle r="14" className="stroke-mutedRed stroke-[2px]" />
            <text x="25" y="5" className="fill-charcoal stroke-none font-sans text-sm font-bold tracking-wider uppercase">Dandi</text>
          </g>
        </svg>
      </div>

    </section>
  )
}
