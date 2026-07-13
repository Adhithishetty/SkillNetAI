import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import LandingNav from '../components/layout/LandingNav.jsx'

const stats = [
  { value: '12,000+', label: 'Student Builders' },
  { value: '3,400+', label: 'Projects Launched' },
  { value: '94%', label: 'Match Accuracy' },
  { value: '180+', label: 'Colleges Connected' },
]

const testimonials = [
  {
    quote: 'Found my co-founder in 48 hours. SkillNetAI matched us on React + ML — we shipped our startup MVP within a month.',
    name: 'Priya Sharma',
    role: 'IIT Madras · Full-Stack Developer',
    initials: 'PS',
    gradient: 'linear-gradient(135deg,#4F46E5,#7C3AED)',
  },
  {
    quote: 'The AI match score was spot-on. My team had exactly the Python + NLP skills we needed to win the national hackathon.',
    name: 'Arjun Mehta',
    role: 'IIT Kharagpur · ML Engineer',
    initials: 'AM',
    gradient: 'linear-gradient(135deg,#0891B2,#06B6D4)',
  },
  {
    quote: 'Three projects, three incredible teams. The reputation system really motivates everyone to give their best work.',
    name: 'Sneha Rajan',
    role: 'IIT Bombay · Product Designer',
    initials: 'SR',
    gradient: 'linear-gradient(135deg,#059669,#10B981)',
  },
]

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="bg-bg min-h-screen font-body">
      <LandingNav />

      {/* ── HERO ── */}
      <section className="min-h-screen flex items-center px-6 md:px-[max(24px,calc(50%-560px))] pt-[120px] pb-20 relative overflow-hidden">
        {/* blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute w-[600px] h-[600px] bg-primary rounded-full blur-[80px] opacity-15 -top-24 -right-24 animate-float" />
          <div className="absolute w-[400px] h-[400px] bg-secondary rounded-full blur-[80px] opacity-15 bottom-0 -left-24 animate-float-reverse" />
        </div>

        {/* text side */}
        <div className="flex-1 max-w-[520px] relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white border border-indigo-200 rounded-full text-xs font-semibold text-primary mb-6 shadow-sm">
            <span className="w-1.5 h-1.5 bg-success rounded-full animate-pulse2" />
            AI-Powered Student Collaboration
          </div>

          <h1 className="font-display text-[clamp(40px,5vw,64px)] font-extrabold leading-[1.1] mb-5 text-text-primary">
            Collaborate{' '}
            <span className="text-gradient">Smarter.</span>
            <br />
            Build Better.
          </h1>

          <p className="text-[17px] text-text-secondary mb-9 leading-[1.7] font-light">
            SkillNetAI connects students by skills, tech stack, and ambition.
            Find your perfect project team — powered by AI matching.
          </p>

          <div className="flex gap-3 flex-wrap">
            <Button
              variant="primary"
              size="lg"
              onClick={() => {
                sessionStorage.setItem('skillnet_auth', 'true')
                navigate('/app/dashboard')
              }}
            >
              🚀 Start Collaborating
            </Button>
            <Button variant="secondary" size="lg" onClick={() => navigate('/login')}>
              Sign In →
            </Button>
          </div>
        </div>

        {/* visual side */}
        <div className="hidden lg:block flex-1 max-w-[500px] ml-16 relative z-10">
          <div className="bg-white rounded-xl shadow-lg border border-border-light p-5 relative">
            {/* window chrome */}
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-border-light">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#28CA41]" />
              </div>
              <div className="flex-1 h-7 bg-surface-2 rounded flex items-center px-2.5">
                <span className="text-[11px] text-text-muted">skillnetai.app/dashboard</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 mb-3">
              {[
                { title: 'AI Resume Analyzer', tags: ['React', 'Python', 'NLP'], avatars: ['SR', 'AM'], colors: ['#4F46E5', '#0891B2'] },
                { title: 'Campus EV Tracker', tags: ['Node.js', 'Maps'], avatars: ['PR', 'KR'], colors: ['#059669', '#D97706'] },
              ].map((card) => (
                <div key={card.title} className="bg-bg rounded-sm p-3 border border-border-light">
                  <div className="font-display text-xs font-bold text-text-primary mb-1">{card.title}</div>
                  <div className="flex gap-1 flex-wrap mt-1.5">
                    {card.tags.map((t) => (
                      <span key={t} className="bg-indigo-50 text-primary text-[9px] px-1.5 py-0.5 rounded font-semibold">{t}</span>
                    ))}
                  </div>
                  <div className="flex mt-2">
                    {card.avatars.map((av, i) => (
                      <div
                        key={av}
                        className="w-[22px] h-[22px] rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold text-white -mr-2"
                        style={{ background: card.colors[i] }}
                      >
                        {av}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-indigo-50 rounded-sm p-2.5 border border-indigo-100 flex items-center gap-2">
              <span className="text-lg">🤖</span>
              <div>
                <div className="text-[11px] font-bold text-primary">AI Match Found</div>
                <div className="text-[10px] text-text-muted">Arjun Mehta · 94% skill overlap</div>
              </div>
              <div className="ml-auto">
                <span className="bg-gradient text-white text-[9px] font-bold px-2 py-0.5 rounded-full">94%</span>
              </div>
            </div>

            <div className="absolute -top-5 -right-5 bg-white rounded-sm px-3 py-2 shadow-lg border border-border-light flex items-center gap-2 text-xs font-medium animate-float-fast">
              <div className="w-7 h-7 rounded bg-gradient flex items-center justify-center text-sm">🎯</div>
              3 new matches!
            </div>
            <div
              className="absolute -bottom-5 -left-5 bg-white rounded-sm px-3 py-2 shadow-lg border border-border-light flex items-center gap-2 text-xs font-medium animate-float"
              style={{ animationDelay: '-1s' }}
            >
              <div className="w-7 h-7 rounded bg-emerald-50 flex items-center justify-center text-sm">✅</div>
              Collab request sent
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAND ── */}
      <section className="bg-white border-y border-border-light py-14 px-6 md:px-[max(24px,calc(50%-560px))]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-[clamp(28px,3.5vw,40px)] font-extrabold text-gradient mb-1">{s.value}</div>
              <div className="text-sm text-text-muted font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24 px-6 md:px-[max(24px,calc(50%-560px))] bg-bg">
        <p className="text-center text-xs font-bold tracking-[0.1em] uppercase text-primary mb-3">Simple Process</p>
        <h2 className="font-display text-[clamp(26px,3.5vw,40px)] font-extrabold text-center mb-3.5 text-text-primary">
          Up and running in{' '}
          <span className="text-gradient">3 steps</span>
        </h2>
        <p className="text-center text-text-secondary text-base max-w-[460px] mx-auto mb-14 leading-[1.7]">
          No complicated setup. Just post your project, let AI do the matching, and start building.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[
            { step: '01', icon: '📝', title: 'Post Your Project', desc: 'Describe your idea, add required skills and your preferred tech stack. Takes under 2 minutes.' },
            { step: '02', icon: '🤖', title: 'AI Finds Your Team', desc: 'Our algorithm scans profiles across colleges and ranks collaborators by skill match, availability, and ratings.' },
            { step: '03', icon: '🚀', title: 'Build Together', desc: 'Connect, chat, and ship. Use built-in tools to track progress and rate each other when you\'re done.' },
          ].map((item) => (
            <div key={item.step} className="relative bg-white rounded-lg border border-border-light p-8 shadow-sm group hover:-translate-y-1 hover:shadow hover:border-indigo-200 transition-all duration-300">
              <div className="absolute top-6 right-6 font-display text-[48px] font-extrabold text-text-primary opacity-[0.04] leading-none select-none">{item.step}</div>
              <div className="w-12 h-12 rounded-sm bg-gradient-soft border border-indigo-200 flex items-center justify-center text-2xl mb-5">{item.icon}</div>
              <div className="text-[10px] font-bold tracking-widest uppercase text-primary mb-2">Step {item.step}</div>
              <h3 className="font-display text-[17px] font-bold mb-2 text-text-primary">{item.title}</h3>
              <p className="text-sm text-text-secondary leading-[1.7]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 bg-white px-6 md:px-[max(24px,calc(50%-560px))]">
        <p className="text-center text-xs font-bold tracking-[0.1em] uppercase text-primary mb-3">Testimonials</p>
        <h2 className="font-display text-[clamp(26px,3.5vw,40px)] font-extrabold text-center mb-14 text-text-primary">
          Loved by student builders
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-bg rounded-lg border border-border-light p-7 hover:shadow hover:border-indigo-200 transition-all duration-300">
              <div className="text-warning text-base tracking-wide mb-4">★★★★★</div>
              <p className="text-sm text-text-secondary leading-[1.8] mb-6 italic">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-display font-bold text-sm flex-shrink-0" style={{ background: t.gradient }}>
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-text-primary">{t.name}</div>
                  <div className="text-xs text-text-muted">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-20 px-6 md:px-[max(24px,calc(50%-560px))] bg-bg">
        <div className="bg-gradient rounded-xl p-12 md:p-16 text-center relative overflow-hidden max-w-4xl mx-auto">
          <div className="absolute w-96 h-96 bg-white rounded-full blur-[120px] opacity-10 -top-24 -right-24 pointer-events-none" />
          <div className="absolute w-64 h-64 bg-white rounded-full blur-[100px] opacity-10 bottom-0 -left-16 pointer-events-none" />
          <div className="relative z-10">
            <h2 className="font-display text-[clamp(24px,3vw,38px)] font-extrabold text-white mb-4">
              Ready to build something great?
            </h2>
            <p className="text-indigo-200 text-base mb-8 max-w-[420px] mx-auto leading-[1.7]">
              Join 12,000+ student builders already shipping real projects with the right teammates.
            </p>
            <div className="flex gap-3 justify-center flex-wrap">
              <Button
                variant="secondary"
                size="lg"
                onClick={() => {
                  sessionStorage.setItem('skillnet_auth', 'true')
                  navigate('/app/dashboard')
                }}
              >
                🚀 Get Started Free
              </Button>
              <Button variant="ghost" size="lg" onClick={() => navigate('/features')} className="text-white hover:bg-white/10 hover:text-white">
                See Features →
              </Button>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
