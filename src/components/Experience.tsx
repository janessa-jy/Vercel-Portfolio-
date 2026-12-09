const bullets = [
  'Collaborated with cross functional stakeholders and technical teams to conceptualize requirements and specifications achieving 95% of project deadline',
  'Partnered with stakeholders to design and implement solutions, ensuring alignment with business objectives (Vietnam NAPAS Consolidated Debit, Indonesia BIFAST, QRIS Cashline and Crossborder)',
  'Translated business process requirements into end-to-end flow diagrams and user stories improving stakeholder alignment',
  'Analyzed server and application logs using Linux to identify errors and performance bottlenecks',
  'Facilitated Agile progress tracking using JIRA and Confluence documentation resulting in efficient collaboration and timely delivery',
  'Wrote SQL queries to analyze and validate payment transactions data from database (MariaDB)',
  'Performed UAT, APIs testing and resolved critical defects ensure reliability of digital payment products',
]

export default function Experience() {
  return (
    <section id="experience" className="py-24" style={{ background: 'linear-gradient(180deg, #050510 0%, #0D0B2A 100%)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="mb-16 text-center">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#00B4F0] mb-3 block">Career</span>
          <h2
            className="font-display text-4xl sm:text-5xl font-bold"
            style={{
              background: 'linear-gradient(135deg, #E8E8F8 0%, #8B9CC8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Work Experience
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-10 items-start">
          {/* Main card */}
          <div
            className="flex-1 rounded-2xl p-8 sm:p-10"
            style={{
              background: 'linear-gradient(135deg, rgba(26,21,53,0.95) 0%, rgba(13,11,42,0.98) 100%)',
              border: '1px solid rgba(100,149,237,0.15)',
              boxShadow: '0 4px 40px rgba(0,0,0,0.5)',
            }}
          >
            {/* Role header */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#E8E8F8] mb-1">DBS Bank Ltd</h3>
                <p
                  className="text-lg font-semibold"
                  style={{
                    background: 'linear-gradient(135deg,#00B4F0 0%,#7C3AED 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Business Analyst (Payments)
                </p>
              </div>
              <div
                className="shrink-0 px-4 py-2 rounded-full text-sm font-medium text-[#8B9CC8] whitespace-nowrap"
                style={{ background: 'rgba(100,149,237,0.08)', border: '1px solid rgba(100,149,237,0.2)' }}
              >
                Jul 2022 – April 2026
              </div>
            </div>

            {/* Bullets */}
            <ul className="space-y-4">
              {bullets.map((bullet, i) => (
                <li key={i} className="flex gap-3 text-[#8B9CC8] text-sm sm:text-base leading-relaxed">
                  <span
                    className="shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full"
                    style={{ background: 'linear-gradient(135deg,#00B4F0 0%,#7C3AED 100%)' }}
                  />
                  {bullet}
                </li>
              ))}
            </ul>
          </div>

          {/* Secondary portrait */}
          <div className="lg:w-64 flex flex-col items-center gap-4">
            <div
              className="w-48 h-48 lg:w-56 lg:h-56 rounded-2xl overflow-hidden"
              style={{
                boxShadow: '0 0 0 2px rgba(124,58,237,0.4), 0 0 30px rgba(124,58,237,0.2)',
              }}
            >
              <img
                src="/images/secondary.png"
                alt="Janessa Ng secondary portrait"
                width={224}
                height={224}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
