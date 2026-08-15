import React, { useEffect, useState } from 'react'
import { ReactLenis } from 'lenis/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import ProgressBar from './components/ProgressBar'
import HeroSection from './sections/HeroSection'
import IntroStory from './components/IntroStory'
import TimelineSection from './sections/TimelineSection'
import FreedomFighters from './sections/FreedomFighters'
import DandiMarch from './sections/DandiMarch'
import MassMovementSection from './sections/MassMovementSection'
import RevolutionarySection from './sections/RevolutionarySection'
import DocumentSection from './sections/DocumentSection'
import Independence1947 from './sections/Independence1947'
import ConstitutionSection from './sections/ConstitutionSection'
import ConstitutionFacts from './sections/ConstitutionFacts'
import FinalSection from './sections/FinalSection'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Basic loading simulation
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <ReactLenis root options={{ lerp: 0.05, smoothWheel: true }}>
      {isLoading && <LoadingScreen />}
      <CustomCursor />
      
      <div className={`transition-opacity duration-1000 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        <div className="film-grain"></div>
        <Navbar />
        <ProgressBar />
        
        <main>
          <HeroSection />
          <IntroStory />
          <TimelineSection />
          <FreedomFighters />
          <DandiMarch />
          <MassMovementSection />
          <RevolutionarySection />
          <DocumentSection />
          <Independence1947 />
          <ConstitutionSection />
          <ConstitutionFacts />
          <FinalSection />
          <Footer />
        </main>
      </div>
    </ReactLenis>
  )
}

export default App
