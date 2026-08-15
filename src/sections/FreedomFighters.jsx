import React, { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { freedomFighters } from '../data/freedomFighters'
import FighterPortrait from '../components/FighterPortrait'
import FighterProfile from '../components/FighterProfile'

gsap.registerPlugin(ScrollTrigger)

export default function FreedomFighters() {
  const containerRef = useRef(null)
  const scrollWrapperRef = useRef(null)
  
  const [selectedFighter, setSelectedFighter] = useState(null)

  useGSAP(() => {
    // Horizontal scroll for the portraits gallery
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        pin: true,
        scrub: 1,
        start: 'top top',
        end: () => `+=${scrollWrapperRef.current.scrollWidth - window.innerWidth}`,
      }
    })

    tl.to(scrollWrapperRef.current, {
      x: () => -(scrollWrapperRef.current.scrollWidth - window.innerWidth),
      ease: 'none'
    })
    
    // Animate title
    gsap.from('.fighters-title', {
      opacity: 0,
      y: 50,
      duration: 1,
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
        toggleActions: 'play none none reverse'
      }
    })

  }, { scope: containerRef })

  return (
    <>
      <section ref={containerRef} className="relative h-screen w-full bg-archivalBrown overflow-hidden flex flex-col justify-center">
        
        <div className="absolute top-12 md:top-24 left-6 md:left-24 z-20">
          <h2 className="fighters-title text-4xl md:text-6xl font-serif text-paper">
            THE PEOPLE WHO<br />REFUSED TO BEND
          </h2>
        </div>

        <div className="relative w-full overflow-visible mt-24">
          <div ref={scrollWrapperRef} className="flex gap-12 md:gap-24 px-6 md:px-24 w-max items-center">
            {freedomFighters.map((fighter) => (
              <FighterPortrait 
                key={fighter.id} 
                fighter={fighter} 
                onClick={setSelectedFighter} 
              />
            ))}
            
            {/* Spacer at the end so the last portrait isn't flush against the right edge */}
            <div className="w-[10vw] shrink-0"></div>
          </div>
        </div>

      </section>

      {/* Render Full Screen Profile if a fighter is selected */}
      {selectedFighter && (
        <FighterProfile 
          fighter={selectedFighter} 
          onClose={() => setSelectedFighter(null)} 
        />
      )}
    </>
  )
}
