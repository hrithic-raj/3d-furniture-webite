'use client'

import { useEffect, useState } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const GALLERY_ITEMS = [
  { emoji: '🪑', bg: 'from-[#5a3420] to-[#432A1C]', title: 'Executive Office Suite', category: 'Office Fitout', location: 'Dubai', span: 'row-span-2' },
  { emoji: '🛍️', bg: 'from-[#7a4f30] to-[#5a3420]', title: 'Luxury Retail Kiosk', category: 'Kiosk', location: 'Mall of Emirates', span: '' },
  { emoji: '🏛️', bg: 'from-[#432A1C] to-[#6b4232]', title: 'Exhibition Stand', category: 'Exhibition', location: 'Dubai World Trade Centre', span: '' },
  { emoji: '🪵', bg: 'from-[#5a3420] to-[#7a4f30]', title: 'Villa Interior', category: 'Residential', location: 'Palm Jumeirah', span: 'col-span-2' },
  { emoji: '✨', bg: 'from-[#432A1C] to-[#3a2015]', title: 'Antique Restoration', category: 'Restoration', location: 'Abu Dhabi', span: '' },
  { emoji: '🍽️', bg: 'from-[#7a4f30] to-[#432A1C]', title: 'Restaurant Interior', category: 'Commercial', location: 'JBR, Dubai', span: '' },
  { emoji: '🛋️', bg: 'from-[#5a3420] to-[#2A1A10]', title: 'Custom Sofa Unit', category: 'Custom Furniture', location: 'Sharjah', span: '' },
  { emoji: '🚪', bg: 'from-[#6b4232] to-[#432A1C]', title: 'Carved Door Units', category: 'Carpentry', location: 'Abu Dhabi', span: 'row-span-2' },
  { emoji: '📚', bg: 'from-[#432A1C] to-[#5a3420]', title: 'Library Shelving', category: 'Custom Furniture', location: 'Dubai', span: '' },
  { emoji: '🪟', bg: 'from-[#5a3420] to-[#7a4f30]', title: 'Window Surrounds', category: 'Carpentry', location: 'Ajman', span: '' },
  { emoji: '🏨', bg: 'from-[#7a4f30] to-[#5a3420]', title: 'Hotel Lobby', category: 'Commercial Fitout', location: 'Downtown Dubai', span: 'col-span-2' },
  { emoji: '🪞', bg: 'from-[#432A1C] to-[#6b4232]', title: 'Dressing Room', category: 'Residential', location: 'Jumeirah', span: '' },
]

const CATEGORIES = ['All', 'Residential', 'Commercial', 'Office Fitout', 'Kiosk', 'Exhibition', 'Custom Furniture', 'Carpentry', 'Restoration']

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category.toLowerCase().includes(activeCategory.toLowerCase()) || item.category === activeCategory)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.gallery-item').forEach((el, i) => {
        gsap.fromTo(el,
          { opacity: 0, y: 40, scale: 0.97 },
          {
            opacity: 1, y: 0, scale: 1, duration: 0.7, delay: (i % 5) * 0.08,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none none' },
          }
        )
      })
    })
    return () => ctx.revert()
  }, [filtered])

  return (
    <>
      <Navbar />

      {/* Hero */}
      <div
        className="relative pt-44 pb-24 px-20 overflow-hidden"
        style={{ background: 'linear-gradient(135deg,#432A1C 0%,#2A1A10 100%)' }}
      >
        <p className="font-jost text-[11px] tracking-[4px] uppercase text-gold mb-4 relative z-10">Our Work</p>
        <h1 className="font-playfair text-[68px] text-cream relative z-10">
          Project <em className="text-gold italic">Gallery</em>
        </h1>
        <p className="font-cormorant text-[22px] text-cream/55 mt-3 relative z-10">
          A selection of our finest work across the UAE
        </p>
      </div>

      {/* Filter tabs */}
      <div className="bg-cream sticky top-[56px] z-40 border-b border-brown/10 px-20 py-5 overflow-x-auto">
        <div className="flex gap-3 min-w-max">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`font-jost text-[10px] tracking-[2px] uppercase px-5 py-2.5 transition-all duration-300 border ${
                activeCategory === cat
                  ? 'bg-brown text-cream border-brown'
                  : 'bg-transparent text-brown/60 border-brown/20 hover:border-brown/50 hover:text-brown'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="bg-cream px-20 py-16">
        <div className="grid grid-cols-3 auto-rows-[280px] gap-4">
          {filtered.map(({ emoji, bg, title, category, location, span }, i) => (
            <div
              key={`${title}-${i}`}
              className={`gallery-item relative overflow-hidden cursor-pointer group ${span}`}
            >
              <div
                className={`w-full h-full bg-gradient-to-br ${bg} flex items-center justify-center text-6xl transition-transform duration-700 group-hover:scale-105 relative`}
              >
                {/* Wood grain texture */}
                <div
                  className="absolute inset-0 opacity-[0.06]"
                  style={{ backgroundImage: 'repeating-linear-gradient(168deg,transparent,transparent 3px,rgba(0,0,0,0.3) 3px,rgba(0,0,0,0.3) 6px)' }}
                />
                <span className="relative z-10">{emoji}</span>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[#2A1A10]/0 group-hover:bg-[#2A1A10]/50 transition-all duration-400" />

              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-400"
                style={{ background: 'linear-gradient(to top,rgba(42,26,16,0.95),transparent)' }}
              >
                <div className="p-6 pt-12">
                  <h4 className="font-playfair text-[17px] text-cream mb-1">{title}</h4>
                  <p className="font-jost text-[10px] tracking-[2px] uppercase text-gold">{category} · {location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="font-cormorant text-[22px] text-[#8A7060]">No projects found in this category.</p>
          </div>
        )}
      </div>

      <Footer />
    </>
  )
}
