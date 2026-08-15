import React, { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

export default function FighterPortrait({ fighter, onClick }) {
  const containerRef = useRef(null)
  const imageRef = useRef(null)
  const textRef = useRef(null)
  
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2

    gsap.to(imageRef.current, {
      rotationY: x * 0.05,
      rotationX: -y * 0.05,
      x: x * 0.05,
      y: y * 0.05,
      scale: 1.04,
      duration: 0.5,
      ease: 'power2.out'
    })
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    gsap.to(imageRef.current, {
      rotationY: 0,
      rotationX: 0,
      x: 0,
      y: 0,
      scale: 1,
      duration: 0.7,
      ease: 'power3.out'
    })
  }

  return (
    <div 
      ref={containerRef}
      className="relative shrink-0 w-[80vw] md:w-[25vw] h-[60vh] md:h-[70vh] cursor-pointer group"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={() => onClick(fighter)}
      style={{ perspective: '1000px' }}
    >
      <div 
        ref={imageRef} 
        className="w-full h-full relative border border-white/10 overflow-hidden bg-nearBlack"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <img loading="lazy" decoding="async" 
          src={fighter.image} 
          alt={fighter.name}
          className={`w-full h-full object-cover object-top transition-all duration-700 ease-out ${isHovered ? 'sepia-0 filter-none opacity-90' : 'sepia mix-blend-multiply opacity-60'}`}
        />
        {/* Paper texture overlay */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/aged-paper.png')] opacity-40 mix-blend-overlay pointer-events-none"></div>
        {/* Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_50%,rgba(11,11,10,0.8)_100%)] pointer-events-none"></div>
      </div>

      <div 
        ref={textRef}
        className={`absolute -bottom-8 md:-bottom-12 left-0 transition-transform duration-500 ease-out ${isHovered ? 'translate-y-2' : 'translate-y-0'}`}
      >
        <h3 className="text-3xl md:text-4xl font-serif text-ivory mb-2 tracking-wide">{fighter.name}</h3>
        
        <div className={`overflow-hidden transition-all duration-500 ease-out ${isHovered ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'}`}>
          <p className="text-metadata text-saffron mb-1">{fighter.years}</p>
          <p className="text-metadata text-paper/70">{fighter.role}</p>
        </div>
      </div>
    </div>
  )
}
