export default function Education() {
  return (
    <section id="education" className="py-24" style={{ background: '#0D0B2A' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-16 text-center">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#EC4899] mb-3 block">Academic</span>
          <h2
            className="font-display text-4xl sm:text-5xl font-bold"
            style={{
              background: 'linear-gradient(135deg, #E8E8F8 0%, #8B9CC8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Education
          </h2>
        </div>

        <div
          className="max-w-3xl mx-auto rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row gap-6 items-start"
          style={{
            background: 'linear-gradient(135deg, rgba(26,21,53,0.95) 0%, rgba(13,11,42,0.98) 100%)',
            border: '1px solid rgba(236,72,153,0.2)',
            boxShadow: '0 4px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(236,72,153,0.05)',
          }}
        >
          {/* NUS logo placeholder */}
          <div
            className="shrink-0 w-16 h-16 rounded-xl flex items-center justify-center text-2xl font-bold font-display text-white"
            style={{
              background: 'linear-gradient(135deg,#EC4899 0%,#7C3AED 100%)',
              boxShadow: '0 4px 16px rgba(236,72,153,0.3)',
            }}
            aria-label="NUS"
          >
            NUS
          </div>

          <div className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
              <div>
                <h3 className="font-display text-xl font-bold text-[#E8E8F8] mb-1">
                  National University of Singapore
                </h3>
                <p className="text-[#8B9CC8] text-sm">
                  Bachelor of Engineering (Honours), Mechanical Engineering, 2nd Upper Class
                </p>
              </div>
              <div
                className="shrink-0 px-4 py-2 rounded-full text-sm font-medium text-[#8B9CC8] whitespace-nowrap self-start"
                style={{ background: 'rgba(236,72,153,0.08)', border: '1px solid rgba(236,72,153,0.2)' }}
              >
                Aug 2018 – Jun 2022
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-4">
              {['Engineering', 'Honours', 'Mechanical Engineering', '2nd Upper Class'].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs font-medium text-[#EC4899]"
                  style={{ background: 'rgba(236,72,153,0.1)', border: '1px solid rgba(236,72,153,0.2)' }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
