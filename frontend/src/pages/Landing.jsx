import { useNavigate, Link } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'

const features = [
  {
    icon: '🤖',
    title: 'AI-Powered Matching',
    desc: 'Our algorithm analyzes your skill set, past projects, and tech stack.',
  },
  {
    icon: '🎯',
    title: 'Skill-Based Discovery',
    desc: 'Browse projects filtered by technology and difficulty.',
  },
  {
    icon: '⚡',
    title: 'Real-time Collaboration',
    desc: 'Messaging, project boards, and tracking.',
  },
  {
    icon: '📊',
    title: 'Reputation System',
    desc: 'Build your portfolio with verified ratings.',
  },
  {
    icon: '🏫',
    title: 'Campus Networks',
    desc: 'Connect within or across institutions.',
  },
  {
    icon: '🔒',
    title: 'Verified Profiles',
    desc: 'Collaborate with real students you can trust.',
  },
]

export default function Landing() {
  const navigate = useNavigate()

  const routeMap = {
  Features: '/features',
  'How It Works': '/how-it-works',
  Pricing: '/pricing',
  Changelog: '/changelog',
  About: '/about',
  Blog: '/blog',
  Careers: '/careers',
  Press: '/press',
  Contact: '/contact',
  Privacy: '/privacy',
  Terms: '/terms',
}

  return (
    <div className="min-h-screen font-body text-white bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-[9999] bg-white/10 backdrop-blur-md border-b border-white/20 h-16 flex items-center justify-between px-6">
        <div
          className="font-display text-[22px] font-extrabold cursor-pointer"
          onClick={() => navigate('/')}
        >
          SkillNetAI
        </div>

        <ul className="hidden md:flex items-center gap-4">
          {[
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
            { name: 'Features', path: '/features' },
            { name: 'Blog', path: '/blog' },
          ].map((link) => (
            <li key={link.name}>
              <Link to={link.path} className="text-sm hover:opacity-80">
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            onClick={() => navigate('/login')}
            
          >
            Sign In
          </Button>
          <Button variant="secondary" onClick={() => navigate('/register')}>
            Get Started
          </Button>
        </div>
      </nav>

      {/* HERO */}
      <section className="min-h-screen flex items-center px-6 pt-[120px] pb-20 gap-10">

        {/* LEFT */}
        <div className="flex-1 max-w-[520px]">

          <div className="inline-flex px-4 py-1.5 bg-white/20 border border-white/30 rounded-full text-xs mb-6">
            AI-Powered Student Collaboration
          </div>

          <h1 className="text-[clamp(40px,5vw,64px)] font-extrabold leading-[1.1] mb-5">
            Collaborate Smarter.
            <br />
            Build Better.
          </h1>

          <p className="text-lg opacity-90 mb-9">
            SkillNetAI connects students by skills, tech stack, and ambition.
          </p>

          <div className="flex gap-3 flex-wrap">
            <Button
              variant="secondary"
              size="lg"
              onClick={() => navigate('/app/dashboard')}
            >
              🚀 Start Collaborating
            </Button>

            <Button
              variant="secondary"
              size="lg"
              onClick={() => navigate('/login')}
              
            >
              Sign In →
            </Button>
          </div>

        </div>

        

      </section>

      {/* FEATURES */}
      <section className="py-24 px-6">
        <h2 className="text-3xl font-extrabold text-center mb-14">
          Everything you need to build together
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-xl hover:scale-105 transition"
            >
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-bold mb-2">{f.title}</h3>
              <p className="text-sm opacity-80">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* DIVIDER */}
      <div className="h-[1px] bg-white/20 max-w-6xl mx-auto" />

      {/* FOOTER */}
      <footer className="px-6 pt-14 pb-8 bg-black/20 backdrop-blur-md">

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

    {/* BRAND */}
    <div>
      <div className="text-2xl font-bold mb-3">SkillNetAI</div>
      <p className="text-sm opacity-80 mb-5">
        The smartest way for students to collaborate and build real-world projects.
      </p>
    </div>

    {/* LINKS */}
    {[
      {
        title: 'Product',
        links: ['Features', 'How It Works'],
      },
     {
       title: 'Company',
       links: ['About', 'Blog'],
     },
      {
        title: 'Support',
        links: [ 'Contact'],
      },
    ].map((col) => (
      <div key={col.title}>
        <h4 className="text-sm font-bold mb-4">{col.title}</h4>

        <ul className="space-y-2">
          {col.links.map((l) => (
            <li key={l}>
              <Link
                to={routeMap[l] || '/'}
                className="text-sm opacity-80 hover:opacity-100 transition"
              >
                {l}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    ))}

  </div>

  {/* BOTTOM */}
  <div className="border-t border-white/20 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
    <p className="text-sm opacity-60">© 2025 SkillNetAI. All rights reserved.</p>
    <p className="text-sm opacity-60">Built by students, for students 🚀</p>
  </div>

</footer>
    </div>
  )
}