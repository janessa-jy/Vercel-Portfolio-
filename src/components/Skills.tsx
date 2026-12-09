const skills = [
  { name: 'Microsoft Office Suite', icon: '📊', color: '#00B4F0' },
  { name: 'Excel', icon: '📈', color: '#00D4E8' },
  { name: 'Python', icon: '🐍', color: '#7C3AED' },
  { name: 'SQL', icon: '🗃️', color: '#EC4899' },
  { name: 'PowerBI', icon: '📉', color: '#00B4F0' },
  { name: 'Linux', icon: '🐧', color: '#7C3AED' },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24" style={{ background: 'linear-gradient(180deg, #0D0B2A 0%, #050510 100%)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-16 text-center">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#7C3AED] mb-3 block">Toolkit</span>
          <h2
            className="font-display text-4xl sm:text-5xl font-bold"
            style={{
              background: 'linear-gradient(135deg, #E8E8F8 0%, #8B9CC8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Skills
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="rounded-2xl p-6 flex flex-col items-center gap-3 text-center transition-transform duration-200 hover:scale-105 cursor-default"
              style={{
                background: 'linear-gradient(135deg, rgba(26,21,53,0.95) 0%, rgba(13,11,42,0.98) 100%)',
                border: `1px solid ${skill.color}30`,
                boxShadow: `0 4px 20px rgba(0,0,0,0.4), 0 0 20px ${skill.color}10`,
              }}
            >
              <span className="text-3xl" role="img" aria-hidden="true">{skill.icon}</span>
              <span
                className="text-sm font-semibold"
                style={{ color: skill.color }}
              >
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
