import React from 'react'
import RevealText from './RevealText'

export default function IntroStory() {
  return (
    <section className="relative w-full min-h-[120vh] bg-paper text-charcoal flex items-center justify-center py-32 px-6 md:px-24">
      {/* Decorative texture overlay */}
      <div className="absolute inset-0 opacity-40 pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/aged-paper.png")' }}></div>

      <div className="relative z-10 max-w-5xl mx-auto text-center md:text-left flex flex-col gap-12 md:gap-24">
        
        <div className="text-section font-serif italic tracking-tight">
          <RevealText text="Freedom was not given." className="justify-center md:justify-start" />
          <RevealText text="It was lived," className="justify-center md:justify-start text-charcoal/80 mt-4" />
          <RevealText text="lost," className="justify-center md:justify-start text-charcoal/70" />
          <RevealText text="fought for," className="justify-center md:justify-start text-charcoal/90" />
          <RevealText text="and finally won." className="justify-center md:justify-start text-mutedRed mt-4" />
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-start md:items-end w-full">
          <div className="md:w-1/2">
            <h2 className="text-[10rem] leading-none font-serif text-archivalBrown opacity-20">1857</h2>
          </div>
          <div className="md:w-1/2 md:pb-6 text-left">
            <h3 className="text-3xl md:text-5xl font-serif mb-6 text-charcoal">THE FIRST GREAT UPRISING</h3>
            <p className="text-lg md:text-xl font-sans text-charcoal/80 max-w-md leading-relaxed">
              Before the organized political movements, before the marches to the sea, there was the spark of 1857. It began in the barracks, spread to the streets, and awakened a continent to the possibility of self-rule.
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}
