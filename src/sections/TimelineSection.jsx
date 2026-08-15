import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { timelineData } from '../data/timelineData'

gsap.registerPlugin(ScrollTrigger)

export default function TimelineSection() {
  const containerRef = useRef(null)
  const wrapperRef = useRef(null)

  useGSAP(() => {
    const sections = gsap.utils.toArray('.timeline-event')
    
    // Horizontal scroll timeline pinning
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        pin: true,
        scrub: 1,
        start: 'top top',
        end: () => `+=${wrapperRef.current.offsetWidth}`, // Scroll length based on horizontal width
      }
    })

    tl.to(sections, {
      xPercent: -100 * (sections.length - 1),
      ease: 'none'
    })

    // Removed individual section animations to keep images static on scroll

  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="relative h-screen w-full bg-nearBlack text-ivory overflow-hidden flex items-center">
      {/* Horizontal Line background */}
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/10 z-0"></div>

      <div ref={wrapperRef} className="flex h-full w-[600vw] relative z-10 pl-24 md:pl-48">
        {timelineData.map((event, index) => (
          <div key={event.year} className="timeline-event h-full w-screen flex flex-col md:flex-row items-center justify-center md:justify-start gap-12 md:gap-24 shrink-0 px-6 md:px-0 pr-24 md:pr-48">
            
            {/* Image Column */}
            <div className="w-full md:w-[45vw] h-[40vh] md:h-[65vh] relative">
              <img 
                src={event.image} 
                alt={event.title} 
                className="w-full h-full object-cover sepia-[0.3]"
                loading="lazy"
              />
              {/* Year large watermark */}
              <div className="absolute -bottom-10 md:-bottom-20 -left-6 md:-left-12 text-[8rem] md:text-[15rem] font-serif leading-none opacity-20 text-saffron mix-blend-screen pointer-events-none z-10">
                {event.year}
              </div>
            </div>

            {/* Content Column */}
            <div className="timeline-content w-full md:w-[35vw] flex flex-col gap-6 relative z-20">
              <div className="flex items-center gap-4 text-metadata text-saffron">
                <span>{event.year}</span>
                <div className="w-4 h-[1px] bg-current"></div>
                <span>{event.category}</span>
                <div className="w-4 h-[1px] bg-current"></div>
                <span>{event.location}</span>
              </div>
              
              <h2 className="text-4xl md:text-6xl font-serif text-paper leading-tight">{event.title}</h2>
              
              <p className="text-lg text-ivory/70 font-sans max-w-lg leading-relaxed">
                {event.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
