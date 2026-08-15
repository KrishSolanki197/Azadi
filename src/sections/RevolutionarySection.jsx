import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function RevolutionarySection() {
  const containerRef = useRef(null)

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 60%',
        toggleActions: 'play none none reverse'
      }
    })

    tl.from('.rev-paper', {
      rotation: gsap.utils.random(-15, 15, true),
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'back.out(1.5)'
    })
  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="relative min-h-screen w-full bg-[#0a0a0a] text-paper py-32 px-6 md:px-24 overflow-hidden">
      {/* Background Grid/Noise */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/black-paper.png')] pointer-events-none"></div>

      <div className="relative z-10 max-w-2xl mb-24">
        <h2 className="text-5xl md:text-7xl font-serif text-mutedRed mb-6">THE UNDERGROUND</h2>
        <p className="text-xl font-sans text-white/70">
          While millions marched peacefully, a parallel movement of armed resistance and radical thought took root. They faced immediate execution, censorship, and exile.
        </p>
      </div>

      <div className="relative w-full h-auto min-h-[60vh] flex flex-col md:flex-row flex-wrap gap-8 justify-center items-center">
        
        {/* Newspaper clipping 1 */}
        <div className="rev-paper w-full md:w-[350px] bg-[#E8DDC9] text-charcoal p-6 transform -rotate-2 shadow-2xl">
          <div className="border-b-2 border-charcoal/50 pb-4 mb-4">
            <h4 className="font-serif text-3xl text-center uppercase tracking-tighter leading-none">THE HINDUSTAN TIMES</h4>
            <p className="text-[10px] text-center mt-2 font-sans tracking-widest">LAHORE • MARCH 24, 1931</p>
          </div>
          <h3 className="font-serif text-4xl mb-4 leading-none">BHAGAT SINGH EXECUTED</h3>
          <p className="font-sans text-sm leading-relaxed text-charcoal/80 text-justify">
            The executions were carried out quietly in the evening... despite widespread protests. His last words reportedly remained defiant to the end, cementing his ideology across the youth of the nation.
          </p>
        </div>

        {/* Secret Document */}
        <div className="rev-paper w-full md:w-[400px] bg-white/5 border border-white/20 p-8 backdrop-blur-sm transform rotate-3">
          <div className="font-mono text-mutedRed text-xs tracking-widest mb-6">CONFIDENTIAL - C.I.D REPORT</div>
          <h3 className="font-serif text-2xl text-white mb-4">H.S.R.A MANIFESTO</h3>
          <p className="font-mono text-sm leading-relaxed text-white/70 typewriter-effect">
            "The romance of revolution... it is not the cult of the bomb and pistol. It is the blood of the youth that will water the roots of freedom."
          </p>
        </div>

        {/* Bhagat Singh Photo */}
        <div className="rev-paper w-[250px] md:w-[300px] bg-[#E8DDC9] p-3 pb-12 transform -rotate-6 shadow-2xl relative">
          <img loading="lazy" decoding="async" src="https://images.indianexpress.com/2022/03/Bhagat-Singh-3.jpg" alt="Bhagat Singh" className="w-full h-auto grayscale contrast-125 mix-blend-multiply" />
          <p className="absolute bottom-4 left-0 w-full text-center font-script text-2xl text-charcoal/80">Shaheed Bhagat Singh</p>
        </div>

      </div>
    </section>
  )
}
