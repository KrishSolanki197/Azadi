import React from 'react'

export default function Footer() {
  return (
    <footer className="w-full bg-nearBlack text-white/50 py-12 px-6 md:px-24 flex flex-col md:flex-row justify-between items-center border-t border-white/5 text-sm font-sans tracking-wider uppercase">
      
      <div className="mb-6 md:mb-0 text-center md:text-left">
        <span className="font-serif text-2xl text-ivory tracking-widest block mb-2">AZADI</span>
        An independent digital storytelling project.
      </div>
      
      <div className="flex flex-wrap justify-center gap-6 md:gap-12">
        <a href="#" className="hover:text-ivory transition-colors">Credits</a>
        <a href="#" className="hover:text-ivory transition-colors">Sources</a>
        <a href="#" className="hover:text-ivory transition-colors">Image Attribution</a>
        <a href="#" className="hover:text-ivory transition-colors">Accessibility</a>
      </div>

    </footer>
  )
}
