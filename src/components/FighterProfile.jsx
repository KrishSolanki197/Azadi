import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { X } from 'lucide-react'

export default function FighterProfile({ fighter, onClose }) {
  const overlayRef = useRef(null)
  const contentRef = useRef(null)
  const imgRef = useRef(null)

  useEffect(() => {
    // Mount animation
    const tl = gsap.timeline()
    
    tl.to(overlayRef.current, {
      opacity: 1,
      duration: 0.5,
      ease: 'power2.out'
    })
    
    tl.fromTo(imgRef.current, 
      { scale: 1.1, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1, ease: 'power3.out' },
      0.2
    )

    tl.fromTo('.profile-text',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' },
      0.3
    )
  }, [])

  const handleClose = () => {
    const tl = gsap.timeline({
      onComplete: onClose
    })
    tl.to(contentRef.current, { y: 20, opacity: 0, duration: 0.3, ease: 'power2.in' })
      .to(overlayRef.current, { opacity: 0, duration: 0.4, ease: 'power2.inOut' }, 0.1)
  }

  if (!fighter) return null

  return (
    <div 
      ref={overlayRef} 
      className="fixed inset-0 z-50 bg-nearBlack/95 backdrop-blur-md opacity-0 flex items-center justify-center p-6 md:p-12 overflow-y-auto"
    >
      <button 
        onClick={handleClose}
        className="fixed top-8 right-8 z-50 text-ivory hover:text-saffron transition-colors mix-blend-difference"
      >
        <X size={32} strokeWidth={1} />
      </button>

      <div ref={contentRef} className="w-full max-w-7xl flex flex-col md:flex-row gap-12 md:gap-24 my-auto">
        
        {/* Left: Image */}
        <div className="w-full md:w-5/12 h-[50vh] md:h-[80vh] relative border border-white/10 shrink-0">
          <img loading="lazy" decoding="async" 
            ref={imgRef}
            src={fighter.image} 
            alt={fighter.name}
            className="w-full h-full object-cover sepia-[0.2]"
          />
        </div>

        {/* Right: Info */}
        <div className="w-full md:w-7/12 flex flex-col justify-center text-ivory pb-12 md:pb-0">
          <div className="profile-text text-metadata text-saffron mb-4">
            {fighter.years} • {fighter.role}
          </div>
          
          <h2 className="profile-text text-5xl md:text-7xl font-serif mb-8 text-paper">{fighter.name}</h2>
          
          <div className="profile-text mb-8">
            <h4 className="text-metadata text-white/50 mb-3">BIOGRAPHY</h4>
            <p className="text-lg md:text-xl font-sans text-white/80 leading-relaxed">
              {fighter.summary}
            </p>
          </div>
          
          <div className="profile-text mb-8">
            <h4 className="text-metadata text-white/50 mb-3">CONTRIBUTION</h4>
            <p className="text-lg font-sans text-white/80 leading-relaxed">
              {fighter.contribution}
            </p>
          </div>

          <div className="profile-text mb-12">
            <h4 className="text-metadata text-white/50 mb-3">HISTORICAL CONTEXT</h4>
            <p className="text-lg font-sans text-white/80 leading-relaxed">
              {fighter.context}
            </p>
          </div>

          {fighter.quote && (
            <div className="profile-text border-l border-saffron pl-6 py-2">
              <p className="text-2xl md:text-3xl font-serif italic text-paper">"{fighter.quote}"</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
