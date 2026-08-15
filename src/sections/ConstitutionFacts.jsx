import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ConstitutionFacts() {
  const containerRef = useRef(null)

  useGSAP(() => {
    // Reveal titles for each fact section
    const factTitles = gsap.utils.toArray('.fact-title')
    factTitles.forEach((title) => {
      gsap.from(title, {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: title,
          start: 'top 85%',
        }
      })
    })

    // Parallax effect for "Co-created with sagacity"
    const parallaxImages = gsap.utils.toArray('.parallax-portrait')
    parallaxImages.forEach((img, i) => {
      gsap.to(img, {
        yPercent: -30 * (i + 1),
        ease: 'none',
        scrollTrigger: {
          trigger: '.sagacity-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      })
    })

    // Handwriting pen reveal
    gsap.from('.handwriting-text', {
      clipPath: 'inset(0 100% 0 0)',
      opacity: 0,
      duration: 3,
      ease: 'power1.inOut',
      scrollTrigger: {
        trigger: '.handwritten-section',
        start: 'top 60%',
      }
    })

    // Fade up general paragraphs
    const paragraphs = gsap.utils.toArray('.fact-para')
    paragraphs.forEach((p) => {
      gsap.from(p, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: p,
          start: 'top 85%'
        }
      })
    })

  }, { scope: containerRef })

  return (
    <div ref={containerRef} className="w-full bg-[#f4f1eb] text-[#2b2b2b] overflow-hidden">
      
      {/* Intro Header */}
      <div className="w-full py-24 px-6 md:px-24 flex flex-col items-center border-t border-[#2b2b2b]/10">
        <h2 className="text-3xl md:text-5xl font-serif text-center uppercase tracking-widest mb-6 text-[#8b4513]">
          9 Amazing Facts
        </h2>
        <p className="text-xl md:text-2xl font-sans text-center max-w-2xl text-[#2b2b2b]/80">
          About the Indian Constitution, a miracle by design that guides the world's largest democracy.
        </p>
      </div>

      {/* Fact 1: The Longest */}
      <section className="min-h-screen py-24 px-6 md:px-24 flex flex-col items-center justify-center text-center">
        <h3 className="fact-title text-6xl md:text-[8rem] font-serif uppercase tracking-tighter mb-12 text-[#2b2b2b]">
          The Longest
        </h3>
        <div className="w-full max-w-4xl mx-auto flex flex-col md:flex-row gap-12 items-center">
          <div className="w-full md:w-1/2">
            <img loading="lazy" decoding="async" src="https://images.unsplash.com/photo-1585829365295-ab7cd400c167?q=80&w=1470&auto=format&fit=crop" alt="Stacks of paper" className="w-full aspect-[4/3] object-cover grayscale opacity-80 mix-blend-multiply" />
          </div>
          <div className="w-full md:w-1/2 text-left space-y-6">
            <p className="fact-para text-xl leading-relaxed">
              India's Constitution is the longest in the world, containing 1.46 lakh words. The Constituent Assembly took exactly 2 years, 11 months, and 18 days to come up with the final draft.
            </p>
            <p className="fact-para text-xl leading-relaxed">
              With 395 articles, 22 parts, and 8 schedules in its original form, over 2,000 amendments were debated before it was finalized on 26 November 1949.
            </p>
          </div>
        </div>
      </section>

      {/* Fact 2: Co-created with sagacity */}
      <section className="sagacity-section relative min-h-[120vh] py-24 px-6 md:px-24 bg-[#e8e4db] flex flex-col items-center overflow-hidden">
        <h3 className="fact-title text-5xl md:text-7xl font-serif text-center mb-24 z-10">
          CO-CREATED WITH SAGACITY
        </h3>
        
        {/* Parallax Portraits */}
        <div className="relative w-full max-w-5xl h-[60vh] flex justify-center items-center">
          <img loading="lazy" decoding="async" src="https://upload.wikimedia.org/wikipedia/commons/c/c3/Dr._Bhimrao_Ambedkar.jpg" alt="Dr. BR Ambedkar" className="parallax-portrait absolute left-0 md:left-12 w-48 md:w-64 grayscale mix-blend-multiply opacity-80 z-20" />
          <img loading="lazy" decoding="async" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQy0CsqJsF5NeUV6GKFZaJq7cS-PtZSxYLFCWE_ocmhRw&s=10" alt="B N Rau" className="parallax-portrait absolute right-0 md:right-12 w-48 md:w-64 grayscale mix-blend-multiply opacity-80 z-10" />
          <img loading="lazy" decoding="async" src="https://upload.wikimedia.org/wikipedia/commons/4/45/Indian_Constituent_Assembly.JPG?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original" alt="Assembly members" className="parallax-portrait absolute top-1/2 w-64 md:w-96 grayscale mix-blend-multiply opacity-60 z-0" />
        </div>

        <div className="w-full max-w-3xl mx-auto text-center mt-24 z-10 space-y-6">
          <p className="fact-para text-xl leading-relaxed">
            The Drafting Committee had seven illustrious members, elected under the chairmanship of Dr. B.R. Ambedkar on 30 August 1947.
          </p>
          <p className="fact-para text-xl leading-relaxed">
            Sir Benegal Narsing Rau served as the Constitutional Advisor, helping craft a robust framework that incorporated the best democratic ideals from around the world.
          </p>
        </div>
      </section>

      {/* Fact 3: Handwritten */}
      <section className="handwritten-section min-h-screen py-24 px-6 md:px-24 flex flex-col items-center justify-center">
        <h3 className="fact-title text-5xl md:text-7xl font-serif text-center mb-16 text-[#8b4513]">
          HANDWRITTEN
        </h3>
        <div className="w-full max-w-5xl mx-auto flex flex-col md:flex-row gap-16 items-center">
          <div className="w-full md:w-1/2 flex flex-col items-center">
            <img loading="lazy" decoding="async" src="/prem-behari.jpg" alt="Calligraphy pen" className="w-48 aspect-square object-cover rounded-full mix-blend-multiply grayscale mb-8" />
            <div className="handwriting-text font-script text-4xl text-[#2b2b2b]/80 leading-relaxed text-center">
              Prem Behari Narain Raizada
            </div>
          </div>
          <div className="w-full md:w-1/2 space-y-6">
            <p className="fact-para text-xl leading-relaxed font-bold">
              The Constitution wasn't printed or typed out!
            </p>
            <p className="fact-para text-xl leading-relaxed">
              It was handwritten by the noted calligrapher Prem Behari Narain Raizada in a flowing italic style. Jawaharlal Nehru approached him to write the first copy.
            </p>
            <p className="fact-para text-xl leading-relaxed">
              When asked for his fee, he requested nothing but to sign his name on every page and his grandfather's name on the last. He used No. 303 nibs for English and Hindu nibs for the Hindi calligraphy.
            </p>
          </div>
        </div>
      </section>

      {/* Fact 4: Illustrated & illustrious */}
      <section className="min-h-screen py-24 px-6 md:px-24 bg-[#e8e4db] flex flex-col items-center justify-center">
        <h3 className="fact-title text-5xl md:text-7xl font-serif text-center mb-16">
          ILLUSTRATED & ILLUSTRIOUS
        </h3>
        <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="space-y-6">
            <p className="fact-para text-xl leading-relaxed">
              Each page of the handwritten document was decorated by artists led by <span className="font-bold">Nandalal Bose</span> from Shantiniketan, along with Beohar Rammanohar Sinha.
            </p>
            <p className="fact-para text-xl leading-relaxed">
              Dinanath Bhargava, a 21-year-old student of Nandalal Bose, sketched the National Emblem, the Lion Capital of Ashoka, which features on the cover and key pages.
            </p>
          </div>
          <div className="flex justify-center items-center">
            <img loading="lazy" decoding="async" src="https://images.squarespace-cdn.com/content/v1/61a76dee225b8d381c48c4f4/992587e5-e564-496c-b546-ddcf50084abb/Nandalal+Bose.jpg" alt="Nandalal Bose" className="w-64 opacity-80 mix-blend-multiply sepia rounded-full object-cover aspect-square" />
          </div>
        </div>
      </section>

      {/* Fact 5: Designed around diversity */}
      <section className="min-h-screen py-24 px-6 md:px-24 flex flex-col items-center">
        <h3 className="fact-title text-5xl md:text-7xl font-serif text-center mb-24">
          DESIGNED AROUND DIVERSITY
        </h3>
        <div className="w-full max-w-5xl mx-auto space-y-24">
          
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <img loading="lazy" decoding="async" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwRdlizX86u750tMlBa_Q9Lhcd8cnxPDAqpX1iD7nIRDP6neaD1IoNe1P1&s=10" alt="Indus Bull" className="w-64 grayscale mix-blend-multiply opacity-80" />
            <p className="fact-para text-xl leading-relaxed md:w-2/3">
              The original document starts with the popular Indus Valley seal-mark, the humped bull. 
              The Directive Principles begin with Lord Krishna and Arjuna, while other parts feature Lord Buddha's Enlightenment, Emperor Akbar's court, and Chhatrapati Shivaji Maharaj.
            </p>
          </div>
          
          <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
            <img loading="lazy" decoding="async" src="https://getbengal.com/wp-content/uploads/2022/04/Constitution_Nandalal_2022.jpg" alt="Diverse India" className="w-64 aspect-square object-cover grayscale mix-blend-multiply opacity-80" />
            <p className="fact-para text-xl leading-relaxed md:w-2/3">
              It borrows cherished features from the Constitutions of France, the US, Germany, and others, adapting them to the Indian context—embodying true design thinking and a principle of accommodation.
            </p>
          </div>

        </div>
      </section>

      {/* Fact 6: Foundation of a Republic */}
      <section className="min-h-[80vh] py-24 px-6 md:px-24 bg-[#e8e4db] flex flex-col items-center justify-center text-center">
        <h3 className="fact-title text-5xl md:text-7xl font-serif mb-12 text-[#8b4513]">
          FOUNDATION OF A REPUBLIC
        </h3>
        <div className="w-full max-w-4xl mx-auto">
          <p className="fact-para text-2xl font-serif italic mb-8 text-[#2b2b2b]/80">
            "The Constitution is not a mere lawyers' document, it is a vehicle of life, and its spirit is always the spirit of age." <br/>— Dr. B.R. Ambedkar
          </p>
          <p className="fact-para text-xl leading-relaxed mt-12">
            On 24 January 1950, 284 members signed the Indian Constitution. It came into effect on 26 January, a date deliberately chosen to commemorate the declaration of Poorna Swaraj (complete Independence) made in 1930.
          </p>
        </div>
      </section>

      {/* Fact 7: Preserved & treasured */}
      <section className="min-h-screen py-24 px-6 md:px-24 flex flex-col md:flex-row items-center justify-center gap-16">
        <div className="w-full md:w-1/2">
          <img loading="lazy" decoding="async" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv-dmaZ6uhV3NMhKdTxgOswQA85y4JgyOHXB-KcrwePEFIlaX6bveqGzs&s=10" alt="Vault" className="w-full aspect-[4/3] object-cover grayscale mix-blend-multiply opacity-90" />
        </div>
        <div className="w-full md:w-1/2 space-y-6">
          <h3 className="fact-title text-5xl md:text-6xl font-serif mb-8">
            PRESERVED & TREASURED
          </h3>
          <p className="fact-para text-xl leading-relaxed">
            Within a vault-like room in the Parliament Library in New Delhi sit helium-filled cases. The temperature is fixed at 20°C and 30% relative humidity.
          </p>
          <p className="fact-para text-xl leading-relaxed">
            Within these nitrogen-laden, hermetically sealed cases lie the original 251-page bound manuscripts, wrapped in black leather with beautiful gold patterns.
          </p>
        </div>
      </section>

      {/* Fact 8: Living institution */}
      <section className="min-h-[80vh] py-24 px-6 md:px-24 bg-[#e8e4db] flex flex-col items-center text-center">
        <h3 className="fact-title text-5xl md:text-7xl font-serif mb-16">
          LIVING INSTITUTION
        </h3>
        <div className="w-full max-w-4xl space-y-8">
          <p className="fact-para text-xl leading-relaxed font-bold">
            The Constitution is a living guide.
          </p>
          <p className="fact-para text-xl leading-relaxed">
            Those who crafted it understood the need for amendments. The document has undergone over 105 amendments, adapting to the citizens' evolving aspirations.
          </p>
          <p className="fact-para text-xl leading-relaxed">
            While most national Constitutions globally have lasted an average of only 17 years, India's Constitution continues to endure and thrive due to its remarkable flexibility and principle of accommodation.
          </p>
        </div>
      </section>

      {/* Fact 9: Resolute & reassuring */}
      <section className="min-h-screen py-24 px-6 md:px-24 flex flex-col items-center justify-center text-center border-b border-[#2b2b2b]/20">
        <h3 className="fact-title text-5xl md:text-7xl font-serif mb-12 text-[#8b4513]">
          RESOLUTE & REASSURING
        </h3>
        <div className="w-full max-w-4xl space-y-8">
          <p className="fact-para text-2xl font-serif text-[#2b2b2b]/90 mb-12">
            "Sovereign, Socialist, Secular, Democratic Republic"
          </p>
          <p className="fact-para text-xl leading-relaxed">
            India's Constitutional flexibility was a deliberate strategy. However, the basic framework is resolute and unwavering.
          </p>
          <p className="fact-para text-xl leading-relaxed font-bold">
            In the historic Kesavananda Bharati case, the Supreme Court ruled that while Parliament has wide powers, it cannot alter the "Basic Structure" of the Constitution.
          </p>
          <p className="fact-para text-xl leading-relaxed">
            A promise made to the people, safeguarded for eternity.
          </p>
        </div>
      </section>

    </div>
  )
}
