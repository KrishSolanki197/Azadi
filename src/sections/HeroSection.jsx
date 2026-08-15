import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

export default function HeroSection() {
  const containerRef = useRef(null)
  const imageRef = useRef(null)
  const titleRef = useRef(null)

  useGSAP(() => {
    const tl = gsap.timeline({ delay: 2.8 }) // wait for loading screen

    // Entry animation
    tl.to(imageRef.current, {
      filter: 'blur(0px)',
      scale: 1,
      duration: 2.5,
      ease: 'power2.out'
    }, 0)
    
    tl.to('.hero-title', {
      y: 0,
      opacity: 1,
      duration: 1.5,
      ease: 'power3.out',
      stagger: 0.2
    }, 0.5)
    
    tl.to('.hero-metadata', {
      opacity: 1,
      duration: 1
    }, 1.5)

    // Scroll parallax
    gsap.to(imageRef.current, {
      yPercent: 15,
      scale: 1.1,
      opacity: 0.35,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    })
  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-nearBlack flex items-center justify-center">
      {/* Background Image Layer */}
      <div className="absolute inset-0 w-full h-full">
        <img 
          ref={imageRef}
          src="https://img.magnific.com/premium-photo/celebrate-indias-independence-day-august-15-with-tribute-th-e-indian-gate-adorned-with_881299-80266.jpg?semt=ais_test_b&w=740&q=80" 
          alt="Historical India texture" 
          className="w-full h-full object-cover scale-110 blur-sm opacity-60 sepia-[0.3]"
        />
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-nearBlack via-transparent to-nearBlack/60"></div>
        <div className="absolute inset-0 bg-black/30 mix-blend-multiply"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center flex flex-col items-center pt-20">
        <div className="hero-metadata opacity-0 text-metadata text-saffron mb-6">
          INDIA • 1857 — 1947
        </div>
        
        <div className="overflow-hidden">
          <h1 className="hero-title opacity-0 translate-y-24 text-hero font-serif tracking-tight text-ivory drop-shadow-lg">
            AZADI
          </h1>
        </div>
        
        <div className="overflow-hidden mt-4">
          <p className="hero-title opacity-0 translate-y-12 text-supporting text-paper font-serif italic">
            THE STORY OF FREEDOM
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-metadata opacity-0 absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-metadata text-paper/80">
        <span>Scroll to enter history</span>
        <div className="w-[1px] h-12 bg-current overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full bg-ivory animate-[scroll-down_2s_ease-in-out_infinite]"></div>
        </div>
      </div>
      
      {/* Inline animation for scroll indicator */}
      <style>{`
        @keyframes scroll-down {
          0% { transform: translateY(-100%); }
          50% { transform: translateY(0); }
          100% { transform: translateY(100%); }
        }
      `}</style>
    </section>
  )
}
