import React from 'react'

export default function FinalSection() {
  return (
    <section className="relative w-full bg-charcoal text-paper py-32 px-6 md:px-24 flex flex-col items-center justify-center min-h-[80vh]">
      
      <div className="text-center mb-16">
        <h2 className="text-5xl md:text-8xl font-serif mb-6 text-ivory">THE STORY CONTINUES.</h2>
        <p className="text-xl md:text-2xl font-serif italic text-white/50">Freedom is not only a date. It's a responsibility.</p>
      </div>

      <div className="w-full max-w-4xl mx-auto mb-24 relative">
        <div className="absolute -inset-4 border border-white/5 bg-white/5 backdrop-blur-sm -z-10"></div>
        <div className="p-8 md:p-12 text-center flex flex-col items-center">
          <svg className="w-8 h-8 text-saffron/50 mb-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          <p className="text-lg md:text-2xl leading-relaxed text-ivory/90 font-serif italic mb-8">
            I created this experience specifically for August 15th—our Independence Day—to highlight our history, 
            the profound reasons behind our freedom, and the ultimate sacrifices made to achieve it. 
            As a frontend developer, I built this project so everyone could journey back in time, feel the weight of our legacy, and learn about the titans who gave us our tomorrow.
          </p>
          <p className="text-saffron font-script text-3xl md:text-4xl">
            Happy Independence Day
          </p>
          <p className="text-white/40 tracking-widest text-sm mt-2 uppercase">
            A Developer's Tribute
          </p>
        </div>
      </div>

      
      
    </section>
  )
}
