'use client'

import { useEffect } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import Link from 'next/link'

gsap.registerPlugin(ScrollTrigger)

const VALUES = [
  { title: 'Craftsmanship', text: 'Every detail matters. We never cut corners.' },
  { title: 'Integrity', text: 'Transparent pricing, honest timelines.' },
  { title: 'Innovation', text: 'Classic techniques meet contemporary design.' },
  { title: 'Partnership', text: 'We build long-term relationships, not just projects.' },
]

const REACH = [
  { icon: '🏠', title: 'Residential', text: 'Villas, apartments, palaces — custom woodwork for every home.' },
  { icon: '🏢', title: 'Commercial', text: 'Offices, hotels, restaurants that make lasting impressions.' },
  { icon: '🛍️', title: 'Retail', text: 'Kiosks, display stands, exhibition spaces designed to sell.' },
  { icon: '🏛️', title: 'Institutional', text: 'Schools, clinics, government buildings built to last.' },
]

export default function AboutPage() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal').forEach((el, i) => {
        gsap.fromTo(el,
          { opacity: 0, y: 50 },
          {
            opacity: 1, y: 0, duration: 0.9, delay: (i % 4) * 0.1,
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
        className="relative pt-40 pb-24 px-20 overflow-hidden"
        style={{ background: 'linear-gradient(135deg,#432A1C 0%,#2A1A10 100%)' }}
      >
        <div className="absolute right-[-80px] top-[-80px] w-[350px] h-[350px] rounded-full border border-[#F0CB97]/8" />
        <div className="absolute right-[-30px] top-[-30px] w-[200px] h-[200px] rounded-full border border-[#F0CB97]/5" />
        <p className="font-jost text-[11px] tracking-[4px] uppercase text-gold mb-4 relative z-10">Our Story</p>
        <h1 className="font-playfair text-[68px] text-cream relative z-10">
          About <em className="text-gold italic">Us</em>
        </h1>
      </div>

      {/* Main About */}
      <section className="bg-cream px-20 py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center max-w-[1400px] mx-auto">
          {/* Visual */}
          <div className="reveal relative">
            <div className="w-full h-[480px] bg-[#432A1C] relative overflow-hidden">
              <div
                className="absolute inset-4 flex items-center justify-center text-9xl"
                style={{ background: 'linear-gradient(160deg,#7a4f30,#432A1C)' }}
              >
                🪵
              </div>
            </div>
            {/* Badge */}
            <div className="absolute -bottom-5 -right-5 w-36 h-36 bg-gold flex flex-col items-center justify-center">
              <span className="font-playfair text-[40px] text-brown font-bold leading-none">30+</span>
              <span className="font-jost text-[9px] tracking-[2px] uppercase text-[#6B4230] text-center mt-1 leading-tight">Years of<br />Excellence</span>
            </div>
          </div>

          {/* Text */}
          <div>
            <p className="font-jost text-[11px] tracking-[4px] uppercase text-gold mb-4 reveal">Who We Are</p>
            <h2 className="font-playfair text-[46px] text-brown leading-tight mb-6 reveal">
              Building <em className="text-gold italic">Legacies</em>,<br />Not Just Furniture
            </h2>
            <p className="font-cormorant text-[19px] text-[#5a4030] leading-[1.9] mb-5 reveal">
              Founded in 1996, Al Masader Woodwork has grown from a small carpentry workshop into one of the UAE's most trusted names in interior fit-out and custom woodwork. With over three decades of experience, we blend traditional craftsmanship with modern design sensibility.
            </p>
            <p className="font-cormorant text-[19px] text-[#5a4030] leading-[1.9] mb-8 reveal">
              Our team of skilled artisans and designers work closely with every client — from homeowners seeking a single statement piece to developers completing entire retail fit-outs — bringing each vision to life with precision and care.
            </p>

            <div className="grid grid-cols-2 gap-5">
              {VALUES.map(({ title, text }) => (
                <div key={title} className="reveal pl-5 border-l-2 border-gold bg-[#F0CB97]/8 p-5">
                  <div className="font-jost text-[11px] font-semibold tracking-[1.5px] uppercase text-brown mb-2">{title}</div>
                  <div className="font-jost text-[13px] text-[#8A7060] leading-relaxed">{text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reach */}
      <section className="bg-[#432A1C] px-20 py-24">
        <p className="font-jost text-[11px] tracking-[4px] uppercase text-gold mb-4 reveal">Our Reach</p>
        <h2 className="font-playfair text-5xl text-cream leading-tight mb-14 reveal">
          Serving the <em className="text-gold italic">Emirates</em>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px">
          {REACH.map(({ icon, title, text }) => (
            <div key={title} className="reveal bg-white/[0.03] p-10 border border-[#F0CB97]/10 group hover:bg-[#F0CB97]/[0.05] transition-all duration-400 relative overflow-hidden">
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-400" />
              <div className="text-4xl mb-5">{icon}</div>
              <h3 className="font-playfair text-[19px] text-cream mb-3">{title}</h3>
              <p className="font-jost text-[13px] text-cream/50 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-cream px-20 py-20 text-center">
        <h2 className="font-playfair text-4xl text-brown mb-6 reveal">
          Ready to Start Your <em className="text-gold italic">Project?</em>
        </h2>
        <p className="font-cormorant text-[20px] text-[#5a4030] mb-10 reveal">
          Contact us today for a free consultation and quote.
        </p>
        <Link
          href="/contact"
          className="reveal inline-block bg-brown text-cream font-jost text-[11px] font-semibold tracking-[3px] uppercase px-12 py-4 transition-all duration-300 hover:bg-[#6B4230] hover:-translate-y-0.5"
        >
          Get in Touch
        </Link>
      </section>

      <Footer />
    </>
  )
}
