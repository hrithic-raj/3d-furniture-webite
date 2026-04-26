'use client'

import { useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

gsap.registerPlugin(ScrollTrigger)

const HeroCanvas = dynamic(() => import('@/components/HeroCanvas'), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-transparent" />,
})

const WHY_ITEMS = [
  {
    num: '01',
    title: '30+ Years Industry Experience',
    text: 'Since 1996, we have been transforming spaces across the UAE with unmatched woodworking expertise passed through generations of skilled craftsmen.',
  },
  {
    num: '02',
    title: 'High-Quality Craftsmanship',
    text: 'Every joint, every finish, every detail is executed with precision. We source only the finest materials to ensure lasting beauty and exceptional durability.',
  },
  {
    num: '03',
    title: 'On-Time Project Delivery',
    text: "We respect your time as much as your space. Our structured project management ensures every job is completed on schedule — without compromise.",
  },
  {
    num: '04',
    title: 'Competitive Pricing',
    text: "Premium quality doesn't have to mean premium cost. We offer transparent, competitive pricing with no hidden fees — just honest craftsmanship.",
  },
]

const SERVICE_PREVIEW = [
  {
    emoji: '🪑',
    bg: 'from-[#5a3420] to-[#432A1C]',
    name: 'Custom Furniture',
    desc: 'Bespoke pieces designed and built to your exact vision and measurements.',
  },
  {
    emoji: '🏢',
    bg: 'from-[#7a4f30] to-[#5a3420]',
    name: 'Office Fitouts',
    desc: 'Complete workspace transformations that inspire productivity and reflect your brand.',
  },
  {
    emoji: '🔨',
    bg: 'from-[#432A1C] to-[#6b4232]',
    name: 'Renovation Works',
    desc: 'Full-scale interior renovations breathing new life into existing spaces.',
  },
]

export default function HomePage() {
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    // Hero entrance animations
    const tl = gsap.timeline({ delay: 0.3 })
    tl.fromTo('#hero-tag', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
      .fromTo('#hero-title', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }, '-=0.4')
      .fromTo('#hero-sub', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
      .fromTo('#hero-btns', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4')
      .fromTo('#hero-stats > *', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: 'power3.out' }, '-=0.3')
      .fromTo('#scroll-hint', { opacity: 0 }, { opacity: 1, duration: 0.8 }, '-=0.2')

    // Scroll-triggered reveals
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal').forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 50 },
          {
            opacity: 1, y: 0, duration: 0.9, delay: (i % 4) * 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
          }
        )
      })

      // Why cards line underline on hover handled by CSS
      // Stats count-up
      document.querySelectorAll<HTMLElement>('.count-up').forEach((el) => {
        const target = parseInt(el.dataset.target || '0', 10)
        const obj = { val: 0 }
        gsap.to(obj, {
          val: target, duration: 2, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          onUpdate() { el.textContent = Math.round(obj.val).toString() },
        })
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section
        ref={heroRef}
        className="relative h-screen flex items-center overflow-hidden"
        style={{ background: 'linear-gradient(135deg,#432A1C 0%,#2A1A10 60%,#1a0f08 100%)' }}
      >
        {/* Texture overlay */}
        <div
          className="absolute inset-0 z-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(240,203,151,0.4) 2px,rgba(240,203,151,0.4) 4px),repeating-linear-gradient(90deg,transparent,transparent 22px,rgba(240,203,151,0.12) 22px,rgba(240,203,151,0.12) 23px)',
          }}
        />

        {/* Decorative rings */}
        <div className="absolute right-[30%] top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-[#F0CB97]/5 z-0" />
        <div className="absolute right-[34%] top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-[#F0CB97]/4 z-0" />

        {/* 3D Canvas */}
        <div className="absolute right-0 top-0 w-[58%] h-full z-10">
          <HeroCanvas />
        </div>

        {/* Content */}
        <div className="relative z-20 pl-20 max-w-[580px]">
          <p
            id="hero-tag"
            className="font-jost text-[11px] tracking-[5px] uppercase text-gold mb-6 opacity-0"
          >
            Est. 1996 · Dubai, UAE
          </p>
          <h1
            id="hero-title"
            className="font-playfair text-[66px] leading-[1.05] text-cream mb-6 opacity-0"
          >
            Interior Fit-Out<br />
            &amp; <em className="text-gold not-italic italic">Custom</em><br />
            Woodwork
          </h1>
          <p
            id="hero-sub"
            className="font-cormorant text-xl text-cream/60 leading-[1.8] mb-10 opacity-0"
          >
            Crafting timeless interiors for residential, commercial &amp; retail
            spaces across the Emirates. Every piece tells a story.
          </p>
          <div id="hero-btns" className="flex gap-5 opacity-0">
            <Link
              href="/services"
              className="bg-gold text-brown font-jost text-[11px] font-semibold tracking-[3px] uppercase px-10 py-4 transition-all duration-300 hover:bg-cream hover:-translate-y-0.5"
            >
              Our Services
            </Link>
            <Link
              href="/gallery"
              className="text-cream border border-cream/25 font-jost text-[11px] tracking-[3px] uppercase px-10 py-4 transition-all duration-300 hover:border-gold hover:text-gold"
            >
              View Projects
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div id="hero-stats" className="absolute bottom-16 left-20 flex gap-16 z-20">
          {[
            { num: '30', suffix: '+', label: 'Years Experience' },
            { num: '500', suffix: '+', label: 'Projects Completed' },
            { num: '100', suffix: '%', label: 'Client Satisfaction' },
          ].map(({ num, suffix, label }) => (
            <div key={label} className="opacity-0">
              <div className="font-playfair text-[38px] text-gold font-bold leading-none">
                <span className="count-up" data-target={num}>{num}</span>
                {suffix}
              </div>
              <div className="font-jost text-[10px] tracking-[2px] uppercase text-cream/45 mt-1">
                {label}
              </div>
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        <div
          id="scroll-hint"
          className="absolute bottom-10 right-16 z-20 flex flex-col items-center gap-2 opacity-0"
        >
          <span className="font-jost text-[9px] tracking-[3px] uppercase text-cream/35">Scroll</span>
          <div
            className="w-px h-12 scroll-line"
            style={{ background: 'linear-gradient(to bottom,#F0CB97,transparent)' }}
          />
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-[#432A1C] px-20 py-28">
        <p className="font-jost text-[11px] tracking-[4px] uppercase text-gold mb-4 reveal">
          Why Choose Us
        </p>
        <h2 className="font-playfair text-5xl text-cream leading-tight mb-14 reveal">
          Craftsmanship You <em className="text-gold italic">Trust</em>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px">
          {WHY_ITEMS.map(({ num, title, text }, i) => (
            <div
              key={num}
              className="reveal bg-white/[0.03] p-12 border border-[#F0CB97]/10 relative overflow-hidden group transition-all duration-400 hover:bg-[#F0CB97]/[0.05]"
            >
              <div
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-400"
              />
              <div className="font-playfair text-6xl text-[#F0CB97]/12 font-bold leading-none mb-4">
                {num}
              </div>
              <h3 className="font-playfair text-[19px] text-cream mb-3">{title}</h3>
              <p className="font-jost text-[13px] text-cream/50 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="bg-cream px-20 py-28">
        <p className="font-jost text-[11px] tracking-[4px] uppercase text-gold mb-4 reveal">
          What We Do
        </p>
        <h2 className="font-playfair text-5xl text-brown leading-tight mb-14 reveal">
          Featured <em className="text-gold italic">Services</em>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {SERVICE_PREVIEW.map(({ emoji, bg, name, desc }) => (
            <Link href="/services" key={name} className="group cursor-pointer">
              <div className="overflow-hidden">
                <div
                  className={`h-64 bg-gradient-to-br ${bg} flex items-center justify-center text-6xl transition-transform duration-700 group-hover:scale-105`}
                >
                  {emoji}
                </div>
              </div>
              <div className="pt-7">
                <h3 className="font-playfair text-xl text-brown mb-2">{name}</h3>
                <p className="font-jost text-[13px] text-[#8A7060] leading-relaxed">{desc}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-14 reveal">
          <Link
            href="/services"
            className="bg-brown text-cream font-jost text-[11px] font-semibold tracking-[3px] uppercase px-12 py-4 transition-all duration-300 hover:bg-[#6B4230] hover:-translate-y-0.5 inline-block"
          >
            All Services
          </Link>
        </div>
      </section>

      {/* TESTIMONIAL / CTA BAND */}
      <section
        className="px-20 py-24 text-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg,#2A1A10,#432A1C)' }}
      >
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'repeating-linear-gradient(45deg,transparent,transparent 30px,rgba(240,203,151,0.5) 30px,rgba(240,203,151,0.5) 32px)',
          }}
        />
        <p className="font-cormorant text-[28px] text-cream/70 leading-relaxed max-w-2xl mx-auto mb-10 reveal font-light italic">
          "From the first sketch to the final polish, Al Masader brings extraordinary craftsmanship to every single project."
        </p>
        <p className="font-jost text-[11px] tracking-[3px] uppercase text-gold reveal mb-10">
          Customer Satisfaction Guaranteed
        </p>
        <Link
          href="/contact"
          className="reveal inline-block bg-gold text-brown font-jost text-[11px] font-semibold tracking-[3px] uppercase px-12 py-4 transition-all duration-300 hover:bg-cream hover:-translate-y-0.5"
        >
          Start Your Project
        </Link>
      </section>

      <Footer />
    </>
  )
}
