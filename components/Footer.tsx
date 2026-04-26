import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-[#2A1A10] px-20 py-14 border-t border-[#F0CB97]/10">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <Link href="/" className="font-playfair text-2xl font-bold text-cream">
          Al <span className="text-gold">Masader</span> Woodwork
        </Link>

        <nav className="flex gap-7">
          {['/', '/about', '/services', '/gallery', '/contact'].map((href, i) => (
            <Link
              key={href}
              href={href}
              className="font-jost text-[11px] tracking-[2px] uppercase text-cream/40 hover:text-gold transition-colors"
            >
              {['Home', 'About', 'Services', 'Gallery', 'Contact'][i]}
            </Link>
          ))}
        </nav>

        <p className="font-jost text-[11px] tracking-wide text-cream/25">
          © {new Date().getFullYear()} Al Masader. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
