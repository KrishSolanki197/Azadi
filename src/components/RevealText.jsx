import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function RevealText({ text, className = "", as: Component = "div" }) {
  const containerRef = useRef(null)

  // A simple word splitter since SplitType isn't installed
  const words = text.split(' ')

  useGSAP(() => {
    gsap.fromTo('.reveal-word', 
      {
        opacity: 0,
        y: 60,
        filter: 'blur(8px)'
      },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 1.2,
        ease: 'power3.out',
        stagger: 0.05,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    )
  }, { scope: containerRef })

  return (
    <Component ref={containerRef} className={`${className} flex flex-wrap gap-x-2 gap-y-1`}>
      {words.map((word, i) => (
        <span key={i} className="reveal-word inline-block opacity-0 translate-y-10">
          {word}
        </span>
      ))}
    </Component>
  )
}
