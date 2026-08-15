import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function MassMovementSection() {
  const containerRef = useRef(null)

  const groups = [
    "STUDENTS", "FARMERS", "WORKERS", "WOMEN", 
    "WRITERS", "JOURNALISTS", "REVOLUTIONARIES", "MILLIONS"
  ]

  useGSAP(() => {
    gsap.from('.mass-group', {
      opacity: 0,
      y: 40,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 70%',
        toggleActions: 'play none none reverse'
      }
    })
  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="w-full min-h-screen bg-ivory text-charcoal py-32 px-6 md:px-24 flex flex-col justify-center">
      <h2 className="text-4xl md:text-7xl font-serif text-archivalBrown mb-12 md:mb-24 uppercase max-w-4xl">
        The movement was not just a few famous personalities. It was millions of people.
      </h2>

      <div className="flex flex-wrap gap-4 md:gap-8 max-w-6xl">
        {groups.map((group, i) => (
          <div key={i} className="mass-group border border-charcoal/20 rounded-full px-6 py-3 text-lg md:text-3xl font-sans text-charcoal/80 uppercase tracking-widest bg-paper hover:bg-charcoal hover:text-ivory transition-colors duration-500 cursor-default">
            {group}
          </div>
        ))}
      </div>
    </section>
  )
}
