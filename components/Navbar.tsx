'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#432A1C]/95 backdrop-blur-md py-3 shadow-2xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-12 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="font-playfair text-xl font-bold text-cream tracking-wide">
          Al <span className="text-gold">Masader</span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-9 list-none">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`font-jost text-[11px] tracking-[3px] uppercase transition-colors duration-300 ${
                  pathname === href
                    ? 'text-gold'
                    : 'text-cream/80 hover:text-gold'
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Link
          href="/contact"
          className="hidden md:inline-block bg-gold text-brown font-jost text-[11px] font-semibold tracking-[2.5px] uppercase px-7 py-3 transition-all duration-300 hover:bg-cream hover:-translate-y-0.5"
        >
          Get a Quote
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden flex flex-col gap-[5px] cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`w-6 h-px bg-cream block transition-all duration-300 ${
              menuOpen ? 'rotate-45 translate-y-[6px]' : ''
            }`}
          />
          <span
            className={`w-6 h-px bg-cream block transition-all duration-300 ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`w-6 h-px bg-cream block transition-all duration-300 ${
              menuOpen ? '-rotate-45 -translate-y-[6px]' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-[#2A1A10]/98 backdrop-blur-md overflow-hidden transition-all duration-500 ${
          menuOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col list-none px-12 py-6 gap-4">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setMenuOpen(false)}
                className="font-jost text-[11px] tracking-[3px] uppercase text-cream/80 hover:text-gold transition-colors"
              >
                {label}
              </Link>
            </li>
          ))}
          <li className="pt-4">
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="inline-block bg-gold text-brown font-jost text-[11px] font-semibold tracking-[2px] uppercase px-6 py-3"
            >
              Get a Quote
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}
