'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const CONTACT_INFO = [
  {
    label: 'Location',
    value: 'Industrial Area 3, Sharjah\nUnited Arab Emirates',
    icon: '📍',
  },
  {
    label: 'Phone',
    value: '+971 6 XXX XXXX',
    icon: '📞',
  },
  {
    label: 'Email',
    value: 'info@almasader.ae',
    icon: '✉️',
  },
  {
    label: 'Working Hours',
    value: 'Monday – Saturday\n8:00 AM – 6:00 PM',
    icon: '🕐',
  },
]

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', type: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <>
      <Navbar />

      {/* Hero */}
      <div
        className="relative pt-44 pb-20 px-20 overflow-hidden"
        style={{ background: 'linear-gradient(135deg,#432A1C 0%,#2A1A10 100%)' }}
      >
        <p className="font-jost text-[11px] tracking-[4px] uppercase text-gold mb-4">Get In Touch</p>
        <h1 className="font-playfair text-[68px] text-cream leading-tight">
          Let's Build<br />
          <em className="text-gold italic">Something</em>
        </h1>
        <p className="font-cormorant text-[22px] text-cream/55 mt-3">
          We'd love to hear about your project.
        </p>
      </div>

      {/* Contact Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[60vh]">
        {/* Info */}
        <div className="bg-[#432A1C] px-20 py-20 flex flex-col justify-center">
          {CONTACT_INFO.map(({ label, value, icon }) => (
            <div key={label} className="mb-12 pb-12 border-b border-[#F0CB97]/10 last:border-none last:mb-0 last:pb-0">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-base">{icon}</span>
                <p className="font-jost text-[10px] tracking-[4px] uppercase text-gold">{label}</p>
              </div>
              <p className="font-cormorant text-[22px] text-cream font-light whitespace-pre-line leading-relaxed">
                {value}
              </p>
            </div>
          ))}

          {/* Social links placeholder */}
          <div className="mt-12 pt-12 border-t border-[#F0CB97]/10">
            <p className="font-jost text-[10px] tracking-[3px] uppercase text-gold mb-5">Follow Our Work</p>
            <div className="flex gap-5">
              {['Instagram', 'LinkedIn', 'WhatsApp'].map((s) => (
                <span
                  key={s}
                  className="font-jost text-[11px] tracking-[1.5px] text-cream/40 hover:text-gold cursor-pointer transition-colors"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-cream px-20 py-20 flex flex-col justify-center">
          {sent ? (
            <div className="text-center py-20">
              <div className="text-5xl mb-6">✅</div>
              <h2 className="font-playfair text-3xl text-brown mb-4">Message Sent!</h2>
              <p className="font-cormorant text-[20px] text-[#5a4030]">
                Thank you for reaching out. We'll get back to you within 24 hours.
              </p>
            </div>
          ) : (
            <>
              <h2 className="font-playfair text-[34px] text-brown mb-10">Send a Message</h2>

              <div className="space-y-7">
                <div>
                  <label className="block font-jost text-[10px] tracking-[2.5px] uppercase text-[#8A7060] mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full border-b border-brown/20 bg-transparent font-jost text-[15px] text-brown py-3 outline-none focus:border-gold transition-colors placeholder:text-brown/30"
                  />
                </div>

                <div>
                  <label className="block font-jost text-[10px] tracking-[2.5px] uppercase text-[#8A7060] mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="w-full border-b border-brown/20 bg-transparent font-jost text-[15px] text-brown py-3 outline-none focus:border-gold transition-colors placeholder:text-brown/30"
                  />
                </div>

                <div>
                  <label className="block font-jost text-[10px] tracking-[2.5px] uppercase text-[#8A7060] mb-2">
                    Project Type
                  </label>
                  <select
                    name="type"
                    value={form.type}
                    onChange={handleChange}
                    className="w-full border-b border-brown/20 bg-transparent font-jost text-[15px] text-brown py-3 outline-none focus:border-gold transition-colors appearance-none cursor-pointer"
                  >
                    <option value="">Select a service...</option>
                    <option>Custom Furniture</option>
                    <option>Office Fitout</option>
                    <option>Exhibition Stand</option>
                    <option>Kiosk / Display Stand</option>
                    <option>Polishing & Finishing</option>
                    <option>Renovation Works</option>
                    <option>Furniture Restoration</option>
                    <option>General Carpentry</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block font-jost text-[10px] tracking-[2.5px] uppercase text-[#8A7060] mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project, timeline, and budget..."
                    rows={4}
                    className="w-full border-b border-brown/20 bg-transparent font-jost text-[15px] text-brown py-3 outline-none focus:border-gold transition-colors resize-none placeholder:text-brown/30"
                  />
                </div>

                <div className="pt-3">
                  <button
                    onClick={handleSubmit}
                    className="bg-brown text-cream font-jost text-[11px] font-semibold tracking-[3px] uppercase px-12 py-4 transition-all duration-300 hover:bg-gold hover:text-brown hover:-translate-y-0.5"
                  >
                    Send Message →
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Map placeholder */}
      <div
        className="h-64 flex items-center justify-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg,#2A1A10,#432A1C)' }}
      >
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'repeating-linear-gradient(0deg,transparent,transparent 30px,rgba(240,203,151,0.5) 30px,rgba(240,203,151,0.5) 31px),repeating-linear-gradient(90deg,transparent,transparent 30px,rgba(240,203,151,0.5) 30px,rgba(240,203,151,0.5) 31px)' }}
        />
        <div className="text-center relative z-10">
          <span className="text-3xl block mb-3">📍</span>
          <p className="font-playfair text-xl text-cream">Industrial Area 3, Sharjah, UAE</p>
          <p className="font-jost text-[11px] tracking-[2px] uppercase text-gold/70 mt-2">
            Click to view on Google Maps
          </p>
        </div>
      </div>

      <Footer />
    </>
  )
}
