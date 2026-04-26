'use client'

import { useEffect } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import Link from 'next/link'

gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
  {
    tag: 'Furniture',
    emoji: '🪑',
    bg: 'from-[#5a3420] to-[#432A1C]',
    title: 'Custom Furniture',
    description:
      'We design and craft bespoke furniture tailored to your exact specifications. From dining tables and wardrobes to reception desks and built-in cabinetry, every piece is engineered for beauty and longevity. Our craftsmen work with premium hardwoods, veneers, and engineered timbers to deliver furniture that lasts generations.',
    features: ['Wardrobes & Closets', 'Dining & Living Furniture', 'Reception Desks', 'Built-in Cabinetry'],
  },
  {
    tag: 'Commercial',
    emoji: '🏢',
    bg: 'from-[#7a4f30] to-[#5a3420]',
    title: 'Office Fitouts',
    description:
      'Transform your workspace with our complete office fitout service. We handle everything from partition systems and workstations to reception areas and executive suites with a keen eye for functionality and aesthetics. We work with architects and interior designers to bring complex commercial visions to life.',
    features: ['Workstation Systems', 'Executive Suites', 'Meeting Rooms', 'Reception Areas'],
  },
  {
    tag: 'Exhibitions',
    emoji: '🏛️',
    bg: 'from-[#432A1C] to-[#6b4232]',
    title: 'Exhibition Stands',
    description:
      'Make a powerful statement at trade shows and exhibitions with custom-built stands that capture attention and communicate your brand story effectively. We design and construct modular and fixed exhibition displays for GITEX, Arab Health, INDEX, and other major UAE trade events.',
    features: ['Modular Stands', 'Fixed Installations', 'Display Lighting', 'Branded Joinery'],
  },
  {
    tag: 'Retail',
    emoji: '🛍️',
    bg: 'from-[#5a3420] to-[#7a4f30]',
    title: 'Kiosks & Display Stands',
    description:
      'Retail-ready kiosks and display solutions designed to maximise product visibility and drive sales. We create everything from simple display shelves to fully equipped retail kiosks with integrated lighting, storage, and branding elements for malls across the UAE.',
    features: ['Mall Kiosks', 'Product Display Units', 'Checkout Counters', 'Retail Shelving'],
  },
  {
    tag: 'Carpentry',
    emoji: '🔧',
    bg: 'from-[#432A1C] to-[#3a2015]',
    title: 'General Carpentry',
    description:
      'From door frames and architraves to ceiling features and wall panelling, our carpentry work is the backbone of quality interior spaces. We offer expert carpentry for new builds, renovations, and commercial fit-outs with precise measurement and expert installation.',
    features: ['Doors & Frames', 'Wall Panelling', 'Ceiling Features', 'Staircase Joinery'],
  },
  {
    tag: 'Finishing',
    emoji: '✨',
    bg: 'from-[#7a4f30] to-[#432A1C]',
    title: 'Polishing & Finishing',
    description:
      'Our polishing and finishing service breathes new life into wooden surfaces. Using premium lacquers, stains, waxes, and oils, we restore the natural beauty of wood or apply a fresh new look entirely. Available as a standalone service or as part of a larger project.',
    features: ['Lacquering', 'Wood Staining', 'Natural Oil Finish', 'High-Gloss Polish'],
  },
  {
    tag: 'Renovation',
    emoji: '🔨',
    bg: 'from-[#5a3420] to-[#2A1A10]',
    title: 'Renovation Works',
    description:
      'From full interior renovations to targeted refurbishments, we manage every aspect of the woodwork and fit-out process. Our renovation teams are experienced in working within occupied residential and commercial spaces with minimal disruption to daily operations.',
    features: ['Kitchen Renovations', 'Bathroom Cabinetry', 'Commercial Refits', 'Space Planning'],
  },
  {
    tag: 'Restoration',
    emoji: '🪵',
    bg: 'from-[#6b4232] to-[#432A1C]',
    title: 'Restoration of Old Furniture',
    description:
      'Antique and heritage furniture holds irreplaceable value. Our restoration specialists bring damaged, worn, or aged pieces back to their original splendour using traditional techniques combined with modern conservation methods. We handle everything from structural repairs to full aesthetic restoration.',
    features: ['Antique Repair', 'Structural Reinforcement', 'Surface Restoration', 'Heritage Joinery'],
  },
]

export default function ServicesPage() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal').forEach((el, i) => {
        gsap.fromTo(el,
          { opacity: 0, y: 50 },
          {
            opacity: 1, y: 0, duration: 0.9, delay: (i % 3) * 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
          }
        )
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <>
      <Navbar />

      {/* Hero */}
      <div
        className="relative pt-44 pb-24 px-20 overflow-hidden"
        style={{ background: 'linear-gradient(135deg,#432A1C 0%,#2A1A10 100%)' }}
      >
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'repeating-linear-gradient(45deg,transparent,transparent 28px,rgba(240,203,151,0.4) 28px,rgba(240,203,151,0.4) 30px)' }}
        />
        <p className="font-jost text-[11px] tracking-[4px] uppercase text-gold mb-4 relative z-10">What We Offer</p>
        <h1 className="font-playfair text-[68px] text-cream relative z-10">
          Our <em className="text-gold italic">Services</em>
        </h1>
        <p className="font-cormorant text-[22px] text-cream/55 mt-3 relative z-10">
          Complete interior fit-out and woodwork solutions across the UAE
        </p>
      </div>

      {/* Services List */}
      <div className="px-20 py-20 bg-cream">
        {SERVICES.map(({ tag, emoji, bg, title, description, features }, index) => (
          <div
            key={title}
            className={`reveal grid grid-cols-1 lg:grid-cols-2 gap-20 items-center py-20 border-b border-brown/10 ${
              index % 2 === 1 ? 'lg:[direction:rtl]' : ''
            }`}
          >
            <div className={index % 2 === 1 ? 'lg:[direction:ltr]' : ''}>
              <div
                className={`h-[380px] bg-gradient-to-br ${bg} flex items-center justify-center text-9xl relative overflow-hidden`}
              >
                <div className="absolute inset-0 opacity-[0.04]"
                  style={{ backgroundImage: 'repeating-linear-gradient(168deg,transparent,transparent 3px,rgba(0,0,0,0.2) 3px,rgba(0,0,0,0.2) 6px)' }}
                />
                <span className="relative z-10 text-8xl">{emoji}</span>
              </div>
            </div>

            <div className={index % 2 === 1 ? 'lg:[direction:ltr]' : ''}>
              <span className="inline-block bg-gold text-brown font-jost text-[10px] font-semibold tracking-[2.5px] uppercase px-4 py-2 mb-5">
                {tag}
              </span>
              <h2 className="font-playfair text-[38px] text-brown mb-5 leading-tight">{title}</h2>
              <p className="font-cormorant text-[18px] text-[#5a4030] leading-[1.9] mb-7">{description}</p>
              <ul className="grid grid-cols-2 gap-2 mb-8">
                {features.map((f) => (
                  <li key={f} className="flex items-center gap-2 font-jost text-[13px] text-[#8A7060]">
                    <span className="w-1.5 h-1.5 bg-gold inline-block flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="inline-block bg-brown text-cream font-jost text-[11px] font-semibold tracking-[2.5px] uppercase px-9 py-3.5 transition-all duration-300 hover:bg-[#6B4230] hover:-translate-y-0.5"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <section
        className="px-20 py-24 text-center"
        style={{ background: 'linear-gradient(135deg,#2A1A10,#432A1C)' }}
      >
        <p className="font-jost text-[11px] tracking-[4px] uppercase text-gold mb-5 reveal">Get Started</p>
        <h2 className="font-playfair text-5xl text-cream mb-6 reveal">
          Ready for Your <em className="text-gold italic">Project?</em>
        </h2>
        <p className="font-cormorant text-[21px] text-cream/60 mb-10 reveal">
          Contact our team for a free consultation and detailed quote.
        </p>
        <Link
          href="/contact"
          className="reveal inline-block bg-gold text-brown font-jost text-[11px] font-semibold tracking-[3px] uppercase px-12 py-4 transition-all duration-300 hover:bg-cream hover:-translate-y-0.5"
        >
          Contact Us Today
        </Link>
      </section>

      <Footer />
    </>
  )
}
