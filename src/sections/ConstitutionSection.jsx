import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function ConstitutionSection() {
  const containerRef = useRef(null)
  
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 75%',
        toggleActions: 'play none none reverse'
      }
    })

    tl.from('.const-doc', {
      y: 150,
      scale: 0.92,
      rotation: -2,
      opacity: 0,
      duration: 1.5,
      ease: 'power3.out'
    }).from('.const-text', {
      opacity: 0,
      y: 30,
      duration: 1,
      stagger: 0.2,
      ease: 'power2.out'
    }, '-=0.5')
    
  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="relative min-h-[140vh] w-full bg-paper py-32 px-6 md:px-12 flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24">
      
      <div className="w-full md:w-1/2 flex justify-end">
        <div className="const-doc relative w-full max-w-lg aspect-[3/4] bg-white shadow-2xl p-8 md:p-12 border-4 border-double border-archivalBrown/30 flex flex-col items-center">
          <div className="absolute inset-0 opacity-20 bg-[url('https://www.legalbites.in/wp-content/uploads/2018/06/constitutional-history-of-india.jpg')] pointer-events-none bg-cover bg-center"></div>
          
          <img loading="lazy" decoding="async" 
            src="/constitution-cover.jpg" 
            alt="Constitution Cover"
            className="w-32 md:w-48 mb-8 opacity-80 mix-blend-multiply"
          />
          
          <h3 className="font-serif text-3xl md:text-4xl text-center text-charcoal mb-4 border-b border-charcoal/20 pb-4">
            THE CONSTITUTION OF INDIA
          </h3>
          
          <div className="text-center font-script text-2xl md:text-3xl text-charcoal/80 leading-relaxed">
            "We, the people of India..."
          </div>
        </div>
      </div>

      <div className="w-full md:w-1/2 flex flex-col gap-6 const-text">
        <p className="text-metadata text-mutedRed uppercase tracking-widest">
          26 January 1950
        </p>
        
        <h2 className="text-5xl md:text-7xl font-serif text-archivalBrown leading-none">
          FREEDOM BECAME<br/>RESPONSIBILITY.
        </h2>
        
        <p className="text-xl font-sans text-charcoal/80 max-w-md leading-relaxed">
          The struggle didn't end in 1947. The newly independent nation embarked on the greatest democratic experiment in human history, drafting a Constitution that guaranteed fundamental rights, equality, and justice for its immense diversity.
        </p>
      </div>

    </section>
  )
}
