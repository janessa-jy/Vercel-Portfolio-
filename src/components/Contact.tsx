import { useState } from 'react'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    await navigator.clipboard.writeText('janessa.njy@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="py-24" style={{ background: '#050510' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#EC4899] mb-3 block">Get in Touch</span>
          <h2
            className="font-display text-4xl sm:text-5xl font-bold mb-6"
            style={{
              background: 'linear-gradient(135deg, #E8E8F8 0%, #8B9CC8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Let's Connect
          </h2>
        </div>

        <div
          className="max-w-xl mx-auto rounded-2xl p-8 sm:p-10 text-center"
          style={{
            background: 'linear-gradient(135deg, rgba(26,21,53,0.95) 0%, rgba(13,11,42,0.98) 100%)',
            border: '1px solid rgba(236,72,153,0.2)',
            boxShadow: '0 4px 40px rgba(0,0,0,0.5)',
          }}
        >
          <p className="text-[#8B9CC8] mb-2 text-sm">Email</p>
          <p className="text-[#E8E8F8] font-mono text-lg mb-6">janessa.njy@gmail.com</p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="mailto:janessa.njy@gmail.com?subject=Opportunity%20for%20Janessa%20Ng"
              className="px-6 py-3 rounded-full text-sm font-semibold text-white transition-all duration-200 hover:scale-105 inline-block"
              style={{ background: 'linear-gradient(135deg,#EC4899 0%,#7C3AED 100%)', boxShadow: '0 4px 20px rgba(236,72,153,0.3)' }}
              aria-label="Contact me via email"
            >
              Contact Me
            </a>

            <button
              onClick={copyEmail}
              aria-label="Copy email"
              className="px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200 hover:scale-105 border"
              style={{
                background: copied ? 'rgba(0,180,240,0.15)' : 'transparent',
                borderColor: copied ? 'rgba(0,180,240,0.4)' : 'rgba(100,149,237,0.3)',
                color: copied ? '#00B4F0' : '#8B9CC8',
              }}
            >
              {copied ? 'Copied!' : 'Copy Email'}
            </button>

            <a
              href="https://www.linkedin.com/in/janessa-ng"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full text-sm font-semibold text-white transition-all duration-200 hover:scale-105 inline-block"
              style={{ background: 'linear-gradient(135deg,#0077B5 0%,#004182 100%)', boxShadow: '0 4px 20px rgba(0,119,181,0.3)' }}
            >
              LinkedIn
            </a>
          </div>
        </div>

        <p className="text-center text-[#5A6B9A] text-xs mt-12">
          © {new Date().getFullYear()} Janessa Ng · All rights reserved
        </p>
      </div>
    </section>
  )
}
