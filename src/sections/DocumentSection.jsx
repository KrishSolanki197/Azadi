import React, { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { X } from 'lucide-react'

export default function DocumentSection() {
  const containerRef = useRef(null)
  const [fullscreenDoc, setFullscreenDoc] = useState(false)

  useGSAP(() => {
    gsap.from('.archive-doc', {
      y: 100,
      opacity: 0,
      duration: 1.5,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 70%',
      }
    })
  }, { scope: containerRef })

  const handleDocumentClick = () => {
    setFullscreenDoc(true)
  }

  const closeFullscreen = () => {
    setFullscreenDoc(false)
  }

  return (
    <>
      <section ref={containerRef} className="relative min-h-[120vh] w-full bg-paper text-charcoal py-32 px-6 md:px-24 flex flex-col items-center">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-serif text-archivalBrown uppercase mb-4">The Archive</h2>
          <p className="text-lg md:text-xl font-sans text-charcoal/70">Original letters, manuscripts, and constitutional drafts.</p>
        </div>

        {/* Central Document Display */}
        <div 
          onClick={handleDocumentClick}
          className="archive-doc relative w-full max-w-3xl h-[60vh] md:h-[80vh] bg-white cursor-pointer group shadow-2xl transition-transform duration-700 hover:scale-[1.02]"
        >
          {/* Placeholder for actual archival document image */}
          <img loading="lazy" decoding="async" 
            src="https://bpscexamprep.com/media/2024/01/Constitution_of_India-1-1024x683.webp" 
            alt="Historical Document"
            className="w-full h-full object-cover sepia-[0.4] mix-blend-multiply" 
          />

          {/* Border details */}
          <div className="absolute inset-4 border border-charcoal/20 pointer-events-none"></div>
        </div>
      </section>

      {/* Fullscreen Document Viewer */}
      {fullscreenDoc && (
        <div className="fixed inset-0 z-50 bg-nearBlack/95 flex items-center justify-center p-4 md:p-12">
          <button 
            onClick={closeFullscreen}
            className="absolute top-8 right-8 text-ivory hover:text-saffron transition-colors mix-blend-difference z-50"
          >
            <X size={32} strokeWidth={1} />
          </button>
          
          <div className="relative w-full h-full max-w-6xl max-h-screen flex items-center justify-center overflow-auto cursor-zoom-in">
             <img loading="lazy" decoding="async" 
              src="https://bpscexamprep.com/media/2024/01/Constitution_of_India-1-1024x683.webp" 
              alt="Historical Document Full"
              className="w-auto h-auto max-w-full md:max-w-none md:w-full object-contain" 
            />
          </div>
        </div>
      )}
    </>
  )
}
