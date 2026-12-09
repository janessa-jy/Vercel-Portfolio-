import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#050510]/95 backdrop-blur-md border-b border-[rgba(100,149,237,0.15)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <span
          className="font-display font-bold text-lg"
          style={{ background: 'linear-gradient(135deg,#00B4F0 0%,#7C3AED 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
        >
          Janessa Ng
        </span>

        <div className="hidden md:flex items-center gap-6">
          {['Experience', 'Education', 'Skills', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[#8B9CC8] hover:text-[#00B4F0] text-sm font-medium transition-colors duration-200"
            >
              {item}
            </a>
          ))}
          <a
            href="https://www.linkedin.com/in/janessa-ng"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 text-white"
            style={{ background: 'linear-gradient(135deg,#0077B5 0%,#004182 100%)', boxShadow: '0 2px 12px rgba(0,119,181,0.4)' }}
          >
            LinkedIn
          </a>
        </div>

        {/* Mobile nav links – visually present but hidden from a11y tree (duplicates desktop) */}
        <div className="md:hidden flex items-center gap-3" aria-hidden="true">
          {['Experience', 'Education', 'Skills', 'Contact'].map((item) => (
            <a
              key={item}
              tabIndex={-1}
              href={`#${item.toLowerCase()}`}
              className="text-[#8B9CC8] hover:text-[#00B4F0] text-xs font-medium transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}
