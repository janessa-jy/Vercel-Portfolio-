import { useState } from 'react'

export default function Hero() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    await navigator.clipboard.writeText('janessa.njy@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section
      className="relative min-h-screen flex items-center pt-16"
      style={{
        background:
          'radial-gradient(ellipse at 20% 30%, rgba(124,58,237,0.18) 0%, transparent 55%), radial-gradient(ellipse at 80% 70%, rgba(0,180,240,0.12) 0%, transparent 55%), #050510',
      }}
    >
      {/* Starfield dots */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            'radial-gradient(1px 1px at 20% 15%, rgba(255,255,255,0.4) 0%, transparent 100%), radial-gradient(1px 1px at 60% 25%, rgba(255,255,255,0.3) 0%, transparent 100%), radial-gradient(1px 1px at 85% 50%, rgba(255,255,255,0.3) 0%, transparent 100%), radial-gradient(1px 1px at 40% 70%, rgba(255,255,255,0.2) 0%, transparent 100%), radial-gradient(1px 1px at 70% 85%, rgba(255,255,255,0.3) 0%, transparent 100%)',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 flex flex-col md:flex-row items-center gap-12 md:gap-16">
        {/* Text side */}
        <div className="flex-1 text-center md:text-left order-2 md:order-1">
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span
              style={{
                background: 'linear-gradient(135deg, #E8E8F8 0%, #8B9CC8 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Janessa
            </span>
          </h1>

          <p className="text-[#8B9CC8] text-base sm:text-lg mb-10 max-w-lg mx-auto md:mx-0 leading-relaxed">
            Bridging business and technical execution in fintech. 3+ years experience in driving
            cross-functional fintech project
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 justify-center md:justify-start mb-8">
            <a
              href="https://www.linkedin.com/in/janessa-ng"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full text-sm font-semibold text-white transition-all duration-200 hover:scale-105"
              style={{ background: 'linear-gradient(135deg,#0077B5 0%,#004182 100%)', boxShadow: '0 4px 20px rgba(0,119,181,0.4)' }}
            >
              LinkedIn
            </a>

          </div>

          {/* Email + copy */}
          <div className="flex flex-wrap items-center gap-3 justify-center md:justify-start">
            <span className="text-[#8B9CC8] text-sm font-mono">janessa.njy@gmail.com</span>
            <button
              onClick={copyEmail}
              aria-label="Copy email"
              className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 border"
              style={{
                background: copied ? 'rgba(0,180,240,0.15)' : 'rgba(100,149,237,0.08)',
                borderColor: copied ? 'rgba(0,180,240,0.4)' : 'rgba(100,149,237,0.2)',
                color: copied ? '#00B4F0' : '#8B9CC8',
              }}
            >
              {copied ? 'Copied!' : 'Copy Email'}
            </button>
          </div>
        </div>

        {/* Portrait side */}
        <div className="order-1 md:order-2 flex-shrink-0">
          <div
            className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-full overflow-hidden"
            style={{
              boxShadow: '0 0 0 3px rgba(0,180,240,0.4), 0 0 40px rgba(124,58,237,0.3), 0 0 80px rgba(0,180,240,0.1)',
            }}
          >
            <img
              src="/images/display.png"
              alt="Janessa Ng portrait"
              width={288}
              height={288}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#5A6B9A] text-xs">
        <span>Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-[#5A6B9A] to-transparent" />
      </div>
    </section>
  )
}
